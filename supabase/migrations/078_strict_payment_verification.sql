-- 078: strict payment verification and reference-only checkout.
--
-- Verification-enabled shops now need a VERIFIED precheck bound to the shop
-- and to the server-recomputed slice total. Shops excluded by the global or
-- tenant switch keep their existing proof-only behavior. New orders never
-- carry payment_warnings; historical warning orders are unchanged.
--
-- payment_prechecks.tenant_id is nullable for existing rows. During the
-- function/web deploy transition, a legacy NULL-tenant precheck is accepted
-- only when that shop also uploaded a proof. New typed-only prechecks are
-- always tenant-bound by verify-payment-reference.

ALTER TABLE public.payment_prechecks
  -- Deliberately no FK: prechecks are audit history and must not block tenant deletion.
  ADD COLUMN IF NOT EXISTS tenant_id uuid;

CREATE INDEX IF NOT EXISTS payment_prechecks_tenant_id_idx
  ON public.payment_prechecks(tenant_id);

CREATE OR REPLACE FUNCTION public.stamp_order_tenants()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  v_unverified_shop uuid;
BEGIN
  -- 1. Phone required: order id + phone is the shopper-lookup capability.
  IF NEW.phone_number IS NULL OR btrim(NEW.phone_number) = '' THEN
    RAISE EXCEPTION 'A phone number is required to place an order.';
  END IF;

  -- New orders always enter the staff lifecycle at pending; a shopper must
  -- not be able to pre-set their own status or per-item statuses (054).
  NEW.status := 'pending';
  NEW.item_statuses := '{}'::jsonb;

  -- Server-only columns cannot be planted by an anonymous insert.
  NEW.telegram_notifications := '{}'::jsonb;
  NEW.payment_warnings := '{}'::jsonb;

  NEW.tenant_ids := COALESCE((
    SELECT array_agg(DISTINCT p.owner_id)
    FROM public.products p
    WHERE p.owner_id IS NOT NULL
      AND p.id IN (
        SELECT elem->'product'->>'id'
        FROM jsonb_array_elements(COALESCE(NEW.items, '[]'::jsonb)) AS elem
        WHERE elem->'product'->>'id' IS NOT NULL
      )
  ), '{}');

  -- Stamp ownership/branch data and resolve every line price server-side.
  NEW.items := COALESCE((
    SELECT jsonb_agg(
      CASE
        WHEN elem->'product'->>'id' IS NULL THEN elem
        WHEN b.id IS NOT NULL THEN
          jsonb_set(
            jsonb_set(base.it, '{branchId}', to_jsonb(b.id::text)),
            '{branchName}', to_jsonb(b.name))
        ELSE base.it - 'branchId' - 'branchName'
      END
    )
    FROM jsonb_array_elements(COALESCE(NEW.items, '[]'::jsonb)) AS elem
    LEFT JOIN public.products p ON p.id = elem->'product'->>'id'
    LEFT JOIN public.profiles pr ON pr.id = p.owner_id
    LEFT JOIN public.branches b
      ON b.id::text = elem->>'branchId' AND b.tenant_id = p.owner_id
    -- First price-affecting variant group (malformed groups skipped).
    LEFT JOIN LATERAL (
      SELECT g AS grp
      FROM jsonb_array_elements(
             CASE WHEN jsonb_typeof(p.variants) = 'array'
                  THEN p.variants ELSE '[]'::jsonb END) AS g
      WHERE jsonb_typeof(g->'name') = 'string'
        AND g->'affects_price' = 'true'::jsonb
      LIMIT 1
    ) AS price_group ON true
    -- The line's chosen option in that group.
    LEFT JOIN LATERAL (
      SELECT o->>'option' AS opt_name
      FROM jsonb_array_elements(
             CASE WHEN jsonb_typeof(elem->'selectedOptions') = 'array'
                  THEN elem->'selectedOptions' ELSE '[]'::jsonb END) AS o
      WHERE o->>'group' = (price_group.grp->>'name')
      LIMIT 1
    ) AS chosen ON true
    -- The chosen option's own price, when it carries one.
    LEFT JOIN LATERAL (
      SELECT (op->>'price')::numeric AS opt_price
      FROM jsonb_array_elements(
             CASE WHEN jsonb_typeof(price_group.grp->'options') = 'array'
                  THEN price_group.grp->'options' ELSE '[]'::jsonb END) AS op
      WHERE jsonb_typeof(op->'name') = 'string'
        AND op->'name' = chosen.opt_name
        AND jsonb_typeof(op->'price') = 'number'
      LIMIT 1
    ) AS opt ON true
    CROSS JOIN LATERAL (
      SELECT jsonb_set(
               jsonb_set(elem, '{product,owner_id}',
                 to_jsonb(COALESCE(p.owner_id::text, ''))),
               '{product,shop_name}',
                 to_jsonb(COALESCE(pr.shop_name, '')))
             AS it
    ) AS stamped
    -- Unknown products keep their sent prices; known products cannot have
    -- forged unitPrice/product.price snapshots.
    CROSS JOIN LATERAL (
      SELECT CASE
               WHEN p.id IS NULL THEN stamped.it
               ELSE jsonb_set(
                      jsonb_set(stamped.it, '{product,price}',
                        to_jsonb(COALESCE(opt.opt_price, p.price))),
                      '{unitPrice}',
                        to_jsonb(COALESCE(opt.opt_price, p.price)))
             END AS it
    ) AS base
  ), '[]'::jsonb);

  -- Rebuild per-shop shipping fees and the order total server-side.
  NEW.shipping_fees := COALESCE((
    SELECT jsonb_object_agg(owners.owner_id, shop.shipping_fee)
    FROM (
      SELECT DISTINCT it->'product'->>'owner_id' AS owner_id
      FROM jsonb_array_elements(NEW.items) AS it
    ) AS owners
    JOIN public.profiles shop ON shop.id::text = owners.owner_id
    WHERE owners.owner_id IS NOT NULL
      AND owners.owner_id <> ''
      AND COALESCE(shop.shipping_fee, 0) > 0
  ), '{}'::jsonb);

  NEW.total := COALESCE((
    SELECT sum(
             COALESCE((it->>'quantity')::numeric, 0)
             * COALESCE((it->>'unitPrice')::numeric,
                        (it->'product'->>'price')::numeric, 0))
    FROM jsonb_array_elements(NEW.items) AS it
  ), 0)
  + COALESCE((
    SELECT sum((fee.value)::numeric)
    FROM jsonb_each(NEW.shipping_fees) AS fee
  ), 0);

  -- Keep only verified references bound to the exact provider/reference/key,
  -- shop, and server-recomputed slice total. Legacy NULL-tenant rows require
  -- the shop's proof for backward compatibility during deployment.
  NEW.payment_references := COALESCE((
    SELECT jsonb_object_agg(ref.key, ref.value)
    FROM jsonb_each(COALESCE(NEW.payment_references, '{}'::jsonb)) AS ref
    WHERE jsonb_typeof(ref.value) = 'object'
      AND EXISTS (
        SELECT 1
        FROM public.payment_prechecks pp
        WHERE pp.provider = ref.value->>'provider'
          AND pp.reference = ref.value->>'reference'
          AND pp.idempotency_key = ref.value->>'key'
          AND pp.verdict->>'verdict' = 'verified'
          AND (
            pp.tenant_id::text = ref.key
            OR (pp.tenant_id IS NULL AND NEW.payment_proofs ? ref.key)
          )
          AND (pp.verdict->>'expectedAmount')::numeric = (
            SELECT COALESCE(sum(
                     COALESCE((it->>'quantity')::numeric, 0)
                     * COALESCE((it->>'unitPrice')::numeric,
                                (it->'product'->>'price')::numeric, 0)), 0)
                   + COALESCE((NEW.shipping_fees->>ref.key)::numeric, 0)
            FROM jsonb_array_elements(NEW.items) AS it
            WHERE it->'product'->>'owner_id' = ref.key
          )
      )
  ), '{}'::jsonb);

  -- Every owner with verification enabled must have survived the verified
  -- reference filter above. Global or per-shop opt-out keeps the old path.
  SELECT shop.id INTO v_unverified_shop
  FROM public.profiles shop
  WHERE COALESCE(shop.payment_verification_enabled, true)
    AND COALESCE((
      SELECT settings.value
      FROM public.platform_settings settings
      WHERE settings.key = 'payment_verification_enabled'
    ), 'true') = 'true'
    AND EXISTS (
      SELECT 1
      FROM jsonb_array_elements(NEW.items) AS it
      WHERE it->'product'->>'owner_id' = shop.id::text
    )
    AND NOT EXISTS (
      SELECT 1
      FROM jsonb_each(NEW.payment_references) AS ref
      WHERE ref.key = shop.id::text
    )
  LIMIT 1;

  IF v_unverified_shop IS NOT NULL THEN
    RAISE EXCEPTION 'Payment must be verified for shop % before placing the order.', v_unverified_shop;
  END IF;

  RETURN NEW;
END;
$function$;
