# Timor Shop — Agent Guide

Stack, architecture, conventions, build and run. When this doc and the code disagree, the code wins.

Deep-dive references (read on demand, kept out of this file to stay under the size limit):

- `docs/architecture.md` — images/R2 pipeline, checkout + payment-verification detail
- `docs/supabase-setup.md` — fresh-backend setup steps
- `docs/security.md` — auth model, RLS posture, trust boundaries
- `docs/staging-setup.md` — staging environment runbook
- `docs/telegram-mini-app.md` — Telegram Mini App runbook

---

## Project overview

**Timor Shop** is a cross-platform mobile app built with **Expo SDK 54** and **React Native**. A student shopping MVP: browse school supplies, cart, checkout, order history. An admin mode manages products, categories, and orders.

The admin layer is tenant-based: a single **super admin** manages categories and tenant admins; each **tenant admin** only uploads products and picks from existing categories. Admins log in by typing their **username** into the home-screen search bar. Default super admin username: `santa2024`.

Key facts:

- **Supabase** is the source of truth; AsyncStorage is a local cache for instant UI.
- Reads are cache-first; writes are optimistic (update UI, then sync). Realtime subscriptions keep clients in sync.
- No real authentication or payment gateway in this phase: RLS allows public read/write; shoppers pay tenants by direct bank transfer, then either type a transaction reference or upload a proof photo.
- Supports **iOS**, **Android**, and **web** through Expo.
- One web build serves **two surfaces**: the standalone website and a **Telegram Mini App**. TMA-specific code is gated behind `isTelegramMiniApp()` and no-ops elsewhere. See `docs/telegram-mini-app.md`.
- Web has dedicated headers (`WebHeader`, `AdminHeader`); the bottom tab bar is the chrome on native and narrow web/TMA.

---

## Technology stack

| Layer | Technology | Version / Notes |
|-------|------------|-----------------|
| Framework | Expo SDK | `~54.0.36` (managed workflow) |
| UI library | React Native | `0.81.5` |
| Web runtime | react-native-web | `^0.21.0` |
| React | react / react-dom | `19.1.0` |
| Language | TypeScript | `~5.9.2`, strict mode |
| Navigation | React Navigation v7 | native-stack + bottom-tabs |
| State | React Context + `useReducer` | `src/context/AppContext.tsx` |
| Backend / DB | Supabase | `@supabase/supabase-js` — Postgres + Realtime |
| Local cache | AsyncStorage | `2.2.0` |
| File storage | Cloudflare R2 | `timor-shop-images` bucket (public, `img.timor.et`) + `timor-shop-proofs` bucket (private, presigned access only) |
| Styling | RN `StyleSheet` | tokens in `src/constants/theme.ts` |
| UI helpers | `@expo/vector-icons` (Ionicons), `expo-image-picker`, `expo-image-manipulator` | icons, admin uploads |
| Receipt OCR | Tesseract.js + PP-OCRv5 (`ppu-paddle-ocr` / ONNX Runtime) | web/TMA only; pinned models in `public/ocr-models/` |

---

## Project structure

```
.
├── App.tsx / index.ts               # root (AppProvider + AppNavigator) / Expo registration
├── app.json / package.json / tsconfig.json
├── assets/                          # icons, splash, favicon
├── supabase/
│   ├── functions/
│   │   ├── telegram-auth/           # validates Telegram initData, upserts shoppers (1h replay window)
│   │   ├── telegram-order-notify/   # one message per order to each shop's group; verification state rides
│   │   │                            # inline; rate-limited (10/order/hr + 300/IP/hr) — key ships in the bundle
│   │   ├── verify-order-payment/    # DB-triggered verify.et check of payment proofs
│   │   ├── verify-payment-reference/ # pre-order read-only reference check (checkout calls it)
│   │   ├── r2-upload-sign/          # presigned R2 access: tenant-namespaced, capability-gated PUT/delete
│   │   │                            # (061) + scoped proof GET (052/068) + rate-limited anon proof PUT
│   │   │                            # (061/068) + book GET (order id + phone, 062)
│   │   ├── verify-et-webhook/       # completes queued verifications (signed, idempotent)
│   │   └── manual-verify-reference/ # staff-authd (financial OR branch, 073) live verify.et + claims-ledger
│   │                                # check of a typed reference; on pass records it (key 'manual'),
│   │                                # verifies, claims tenant-wide, auto-pays (branch: scoped items only),
│   │                                # clears the warning, flips the Telegram message; definitive
│   │                                # failed/needs_review verdicts persist as the current attempt
│   └── migrations/                  # 001–078, in order; header comments document each
├── docs/
│   ├── architecture.md              # images + checkout/payment-verification deep-dive
│   ├── staging-setup.md             # staging env runbook (dev branch → preview → staging Supabase)
│   ├── supabase-setup.md            # fresh-backend setup steps
│   ├── security.md                  # auth model, RLS posture, trust boundaries
│   └── telegram-mini-app.md         # TMA runbook
├── .github/workflows/deploy-web.yml # CI: web export -> gh-pages on push to main
├── scripts/                         # prep-dist.js, setup-admin.js, reset-data.js, clean-database.js,
│                                    # prod-health-check.ps1, query-logs.ps1 / rest-query.ps1 /
│                                    # staging-sql.ps1 (read-only diagnostics via the Management API),
│                                    # resend-order-notifications.js, test-reference-verification.js,
│                                    # test-telegram-media.mjs, test-receipt-ocr.mjs +
│                                    # receipt-fixtures/ (PII-redacted corpora + regression tests)
└── src/
    ├── components/                  # shared UI (Screen, Button, EmptyState, ProductCard,
    │                                # ProductImage, SearchBar, WebHeader, AdminHeader,
    │                                # OrderStatusBadge, Chip, DashedUploadButton, StatCard,
    │                                # ErrorBoundary, …)
    ├── constants/                   # categories.ts, landmarks.ts, orderStatus.ts, theme.ts
    ├── context/AppContext.tsx       # global state, reducer, actions, persistence
    ├── data/seedProducts.ts
    ├── hooks/useResponsive.ts
    ├── lib/                         # debounce, image-web, ocr (receipt reference
    │                                # extraction: jsQR QR decode first, then
    │                                # Tesseract.js full-page + word/line-crop
    │                                # refinement; Telebirr also uses receiptCrops
    │                                # + PP-OCRv5 (paddleOcr), telebirrGlyphs
    │                                # (0/O width geometry) and receiptArbitration
    │                                # for two-engine agreement — web-only, lazy),
    │                                # supabase client, telegram SDK wrapper
    ├── navigation/                  # AppNavigator (root, role routing, lazy splitting),
    │                                # AdminStackNavigator, UserTabNavigator
    ├── screens/
    │   ├── admin/                   # AdminDashboard, AdminOrders (merged orders +
    │   │                            # analysis table, 070), AdminReports,
    │   │                            # AddEditItem, TenantManagement
    │   └── user/                    # Home, ProductDetail, Cart, Checkout, Orders, OrderDetail
    ├── services/                    # cache, categories, images, orders, orderLines (070),
    │                                # reportStats (071), products, tenants,
    │                                # paymentVerifications (040),
    │                                # paymentVerificationCheckout (041), settings (042),
    │                                # telegramAuth, telegramOrderNotify, productFiles (044)
    ├── types/                       # index.ts (domain), navigation.ts (param lists)
    └── utils/                       # format, images, storage, validation, variants,
                                     # checkoutFields, notify (cross-platform toast),
                                     # reports (Reports period helpers)
```

---

## Build and run commands

Requirements: Node.js `22+`, npm `10+`, Expo Go on a physical device or an emulator.

```bash
npm install
npm start

npm run android   # Android emulator or connected device
npm run ios       # iOS simulator (macOS only)
npm run web       # Web browser

npm run build:web   # static web export to dist/ (website + Telegram Mini App share it)
```

The production deploy target is **Vercel**: `vercel.json` builds with `expo export --platform web`, serves `dist/`, rewrites all paths to `index.html`. Deploy with `vercel deploy --prod`; `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY` must be set as Vercel env vars (inlined at build time).

The legacy GitHub Pages pipeline still exists: `npm run deploy:web` publishes `dist/` to `gh-pages`, and `.github/workflows/deploy-web.yml` does the same on push to `main`.

---

## Staging and release workflow

Production has live users, so day-to-day work never touches it. Develop on the `dev` branch against the staging stack (staging Supabase project `timor-shop-staging`, staging R2 buckets, test Telegram bot) and deploy previews with `npm run deploy:staging` — a Vercel preview build (Preview-scoped env vars point it at staging) plus re-aliasing `https://timor-shop-staging.vercel.app`, which the test bot serves. Release only after staging passes: merge `dev` → `main`, apply new migrations to prod **first** (`supabase db push` — the CLI stays linked to prod; staging pushes always use `--db-url` with the staging pooler URL), redeploy any changed edge functions, then `npm run deploy:prod`. Full setup, credentials, and gotchas: `docs/staging-setup.md`.

---

## Architecture notes

Images and checkout/payment-verification deep-dives live in `docs/architecture.md`.

### State management

All shared state lives in `src/context/AppContext.tsx`:

- A single `useReducer` manages `role`, `products`, `cart`, `orders`, `categories`.
- On mount the app loads the AsyncStorage cache so the UI renders offline, then a background sync fetches from Supabase.
- Mutations are optimistic: reducer → cache → Supabase; failures roll back.
- Realtime subscriptions refresh state + cache on product/order/category changes (refetches debounced). Exception: anonymous shoppers get no order realtime (062 needs SELECT to deliver events), so guest and Mini App order lists poll every 15s instead (`subscribeToOrdersByIds` / `subscribeToShopperOrders` in `src/services/orders.ts`).
- Orders are admin-only: the table has no public read policy (062 — the 016 world-readable policy was dropped; 065 also dropped the 002-era `is_admin()`-only read that bypassed tenant scoping). Guests re-fetch the orders their device placed via `get_order_for_shopper(order_id, phone)` — phone is required at checkout since 063, so the id+phone pair is the capability; since 068 both shopper RPCs (`get_order_for_shopper`, `get_orders_by_telegram_id`) return a safe column projection (no `payment_proofs`/`payment_references`/`payment_warnings`/`telegram_notifications` — the shopper UI never renders those). Super admin fetches all; financial staff read the table directly (tenant-scoped). Non-financial staff get NO context order cache (the 064 `get_scoped_orders()` per-order loop times out on large shops and is no longer called client-side; the function still exists in the DB) — their Orders page (070), Reports (071), and OrderDetail (scoped fallback fetch; status updates go straight to the server RPC even when the order isn't in context) all work without it. Tenant staff see only their line items in mixed orders. Sign-out clears orders from memory and cache.
- Admin Orders (`AdminOrdersScreen`, merged orders + analysis since 070): a server-paginated flat table — one row per visible line item — driven by the `get_scoped_order_lines` RPC (`src/services/orderLines.ts`), so filtering (status chips; Paid and Needs review are financial-only, plus branch staff since 077 — money still stripped for them), search (debounced, server-side; matches order code/phone/location, product + variant names, checkout-question labels/answers, 076), date range, scoping and money stripping all happen in SQL, never over a client-side full-history download. Newest first, keyset-paginated BY ORDER (~100 orders/page, lines of one order stay together) with a "Load more" button; the first page re-polls every 15s (non-financial staff have no order realtime). Columns: order code, date, phone, Telegram name (the RPC joins the public-read `shoppers` table), product, qty, unit price + line total (financial only), per-line status badge, one column per checkout-question label, branch, location. Super admin picks a tenant first. Rows open `OrderDetail`, which falls back to a single-order fetch when the order isn't in context (direct table read for super admin/financial, the `get_scoped_order` RPC otherwise). Web exports `.xlsx` of the current filters by chunking through the same RPC (`src/utils/exportAnalysis.ts`, SheetJS lazy — installed from the SheetJS CDN tarball, not npm; the npm registry version is unmaintained and carries known CVEs).
- Reports (`AdminReportsScreen`): server-aggregated shop analytics via the `get_scoped_order_stats` RPC (071, `src/services/reportStats.ts`) — one call per period change returns everything; `src/utils/reports.ts` keeps only the local-time period math for the RPC params (incl. the custom date range). Sales snapshot with previous-period deltas, trend chart, hot sellers, units per product, slow movers (context `products` × sold units), status counts, repeat-customer rate, locations, peak times. Same scoping and money stripping as the admin orders page, applied in SQL. Bar charts are plain RN views (no chart dependency). The period selector stays sticky above the scrollable report body.
- In the Mini App, a validated `shopper` (from `telegram-auth`, cached at `@schoolshop_shopper`) gives server-side order history by `telegram_id` across devices via `get_orders_by_telegram_id(telegram_id, token)` — the token is an HMAC of the telegram id keyed by the vault secret, issued by `telegram-auth` only after initData validation (062). Skipped while an admin is signed in.
- The Supabase client persists auth sessions via AsyncStorage, so admin sign-in survives restarts.
- Derived values (`cartTotal`, `cartCount`) are computed at render time.

Actions (full list in the reducer): `SET_ROLE`, product/cart/order/category CRUD (`SET_*` / `ADD_*` / `UPDATE_*` / `DELETE_*` / `REMOVE_*`), `CLEAR_CART`.

### Navigation

`AppNavigator.tsx` switches the root navigator on `role`:

- `user` → `UserTabs` + `ProductDetail`, `Checkout`, `OrderDetail`, hidden `AdminLogin`
- `admin` / `super_admin` → `AdminStack` + shared `ProductDetail`, `OrderDetail`

The app starts as a shopper. Typing an admin **username** into the home search bar resolves its accounts (045's `get_accounts_by_username`) and opens the login screen.

Tenant admins are created in-app from **Tenant Management**: super admin enters username, password (minimum 12 characters since 063 — `admin_set_tenant_password` enforces it and deletes the account's refresh tokens on rotation, so live sessions die), shop name; the app derives `<username>@tenant.schoolshop.app` and calls `supabase.auth.signUp()` with a secondary in-memory client so the super admin's session survives. Since 058, the signup trigger always creates `role='user'` (client-controlled metadata must never grant roles) and the app promotes the account via the super-admin-only `admin_promote_to_tenant` RPC. Deletion uses `delete_tenant_user`; migration 026 also deletes the tenant's products.

Within the admin stack:
- `super_admin`: categories, tenants, all products — never posts items (Add Item hidden/blocked). Orders screen lists tenants; tapping a shop shows its server-paginated line-item table (070), scoped to its line items.
- `admin` (tenant): only own products; picks from existing categories.

Param lists in `src/types/navigation.ts`. Web has a `linking` config (`product/:productId`, `cart`, `orders`, `checkout`, `order/:orderId`) anchored at the domain root (`WEB_BASE_PATH`). The RN header never shows on web (screens render `WebHeader`/`AdminHeader` plus in-page back links instead — showing both shifted the layout between pages); on native it's hidden in the Mini App when Telegram's BackButton is available, driven from navigation state.

### Data model

- `Product`: `id`, `name`, `description`, `price`, `compareAtPrice` (optional "original" price for discount display), `category`, `images` (string array), `detailImages` (extra photos under description, 027), `priceHidden` ("price on request", 029 — no price/cart; ordered via the shop's Telegram chat, price 0), `isHidden` (075 — hidden from the shopper catalog via `fetch_products_with_shop`, which still returns the row to its owner shop + super admin; staff toggle it with the eye button in Manage Items, where hidden rows render dimmed; shopper screens filter defensively and ProductDetail shows "not found" to shoppers), `orderCount` (server-maintained, 030 — Popular sort), `coverImageIndex`, `createdAt`, `ownerId`, `shopName` (via `fetch_products_with_shop`), `ownerShopLogoUrl` (023) / `ownerShopDescription` (024) / `ownerTelegramUsername` (025) (same RPC; Store filter), `ownerBankAccounts` (`{ accountNumber, bankName?, qrImageUrl? }[]`, 031), `ownerShippingFee` (flat fee once per order per shop, 031; 0/undefined = free), `variantGroups` (`{ name, affectsPrice, options: { name, price?, imageIndex? }[] }[]`, 035 — exactly one group sets the price; `imageIndex` points into `images`), `checkoutFields` (`{ label, type: 'text'|'dropdown', required, options? }[]`, 036 — tenant-defined checkout questions)
- `CartItem`: `{ product, quantity, selectedImageIndex, selectedOptions?, unitPrice?, fieldAnswers?, branchId?, branchName? }` — `selectedOptions` is the chosen variant (`{ group, option }[]`), `unitPrice` snapshots the variant price at add-to-cart (cart/order lines keyed by `productId:selectedImageIndex[:variantKey]`, see `utils/variants.ts`), `fieldAnswers` snapshots checkout answers (`{ label, value }[]`, 036), `branchId`/`branchName` snapshot the checkout branch choice (045, server re-validated)
- `Order`: `id` (short random code like `K7QX-9M2R`; sequential numbers would leak volume), `items` (snapshots stamped server-side with `owner_id`/`shop_name` by `stamp_order_tenants` — SECURITY DEFINER since 054, when it also began forcing `status='pending'` and wiping `item_statuses` on insert so a crafted insert can't skip the staff lifecycle), `total`, `paymentMethod`, `status`, `location` (optional since 034), `phoneNumber` (required since 063 — the order id + phone pair is the shopper-lookup capability, so the insert trigger rejects phone-less orders; the trigger also recomputes all money server-side and wipes `telegram_notifications`/`item_statuses`), `studentName` (legacy only — not collected since 036), `createdAt` (server-forced to `now()` on insert, 041), `telegramId`, `tenantIds`, `paymentProofs` (jsonb: tenant owner id → optional proof URL; required for verification-disabled shops), `paymentReferences` (jsonb: tenant owner id → verified `{ provider, reference, key }`, 041; since 078 accepted only with a tenant- and amount-bound verified precheck; or recorded manually by financial staff via `set_order_payment_reference`, 067 — key `'manual'`, duplicate-checked against `payment_claims` on save; the `manual-verify-reference` edge function goes further: it checks the typed reference live against verify.et + the claims ledger and, on a clean pass, records it, marks the attempt verified, clears the warning, and auto-pays the shop's items — branch callers since 073, auto-paying only their branch's scoped items and clearing the warning only when nothing stays pending/received), `shippingFees` (jsonb: tenant owner id → fee, 031; in `total`), `itemStatuses` (jsonb: line key → per-item status, 022/038; missing entries fall back to `status`), `paymentWarnings` (jsonb: tenant owner id → `{ reason: 'unreadable'|'not_found'|'unavailable', detail? }`, 056 — legacy warning orders only; 078 blocks new unverified orders and wipes warnings on insert; tag shows while the tenant still has pending/received items, the admin orders screen has a finance-only "Needs review" filter for them, and since 072 a `paid` transition in `update_order_item_status` deletes the tenant's entry outright — the same thing manual-verify-reference does), `cancelRemarks` (jsonb: line key → `{ reason, detail?, at }`, 072 — cancelling REQUIRES a reason; presets in `CANCEL_REASONS`, 'Other' requires the free-text detail; un-cancel removes the entry; included in the shopper safe projections so shoppers see why), `telegram_notifications` (jsonb column, server-only — tenant owner id → `{ chat_id, message_id, kind, text }`, 057: locator + exact text of the caption-bearing Telegram order message so a late verification can edit it in place; not mapped client-side)
- `Shopper`: `telegramId`, `firstName`, optional `lastName`/`username` (validated via `telegram-auth`)
- `ProductFile` (table `product_files`, 044): downloadable PDFs attached to a product post, stored in the public R2 bucket under `books/`. Price-0 posts = free downloads (anon-readable via RLS, listed on ProductDetail; no cart/checkout — `addToCart` ignores price-0 products). Priced posts = paid: files are hidden from anon clients and revealed by the anonymous `sign-book-get` action of `r2-upload-sign` only when the caller presents the order id AND the order's phone number and the buyer's order item reached `paid` (062); the shopper's OrderDetail then shows download buttons. Uploaded from AddEditItem's "Digital books (PDF)" section (web: `pickPdfWeb`; native: `expo-document-picker`), bytes PUT straight to R2 via the `sign` action.
- `Category`: arbitrary string; defaults `School Uniform`, `Stationery`, `Books`, `Sports`, `Electronics`, `Accessories`
- `Profile`: `id`, `role`, `email`, `username`, `shopName`, `telegramChatId` (per-tenant group for `telegram-order-notify`), `bankAccounts` (031; ≥1 required for tenants), `shippingFee` (031), `shopLogoUrl` (required for tenants, 023), `shopDescription` (024), `telegramUsername` (025 — shoppers DM `https://t.me/<username>`), `isActive` (037 — super admin switch; off = products vanish from `fetch_products_with_shop`, tenant cannot log in, live sessions signed out via realtime profile subscription), `paymentVerificationEnabled` (043 — super admin switch; off = shop excluded from payment verification), `paymentVerificationStartedAt` (069 — stamped `now() − 30min` on every off→on flip and backfill; receipts dated before it hard-fail with the `too_old` verdict since the claims ledger can't detect pre-era reuse, while in-era receipts have no maximum age (078)), plus staff columns (045): `parentTenantId`, `staffFinancial` / `staffShop` / `staffBranch` capability toggles, `branchId`, `staffLabel`
- **Staff accounts and branches (045–048).** Each shop is run by separate logins sharing one gateway username: the owner plus staff accounts with `parent_tenant_id` → the owner and any combination of the `staff_*` toggles — Financial (marks `paid`, sees all money + payment proofs + verification actions), Shop (product CRUD; sees orders/analysis but no money totals, no proofs), Branch (marks `received`/`shipped`/`completed`, cancels from pending/received, and since 073 also marks `paid` — scoped to their branch's items; sees proofs; sees the Payment Verification card read-only since 074 when the order has a scoped item — retry/approve/record-reference stay financial). **The owner is management-only by default (048):** it manages the shop's staff and settings (Account & Security — the owner always gets in; `MERCHANT_ACCOUNT_EDITING_ENABLED` freezes only staff, but every admin can always change their own password), but can flip its own toggles via `update_own_capabilities` — a one-man shop turns all three on (= the old full tenant admin; pre-048 owners were grandfathered all-on). Login: the search-bar gateway calls `get_accounts_by_username` → the login screen tries each account email with the typed password — the password picks the account. Scoping uses `effective_tenant_id()` = `COALESCE(parent_tenant_id, auth.uid())` server-side and `staffSession`/`effectiveTenantId` from `useApp()` client-side. Staff are managed with the shared `StaffManager` component — by the super admin from Tenant Detail and by the owner from Account & Security (048–050 widened `admin_delete_staff`/`admin_set_tenant_password`, the profiles guard trigger, and branches/products RLS to the owner, scoped to its own shop; signups are promoted via the `promote_staff_account` RPC (RLS-safe, branch id validated); product writes need `staff_shop`). Staff are listed nested under their shop in Tenant Management. Since 052: order statuses move only through `update_order_item_status` (direct orders UPDATE/DELETE are super-admin-only), payment-verification retry/approve need `staff_financial`, shop-settings RPCs (`update_own_bank_accounts`/`update_own_shipping_fee`/description/telegram username) are owner-only, the guard trigger also protects `is_active`/`payment_verification_enabled` from owner self-edits (`branch_selection_enabled` stays the shop's own call), and deactivated shops are refused product/status writes server-side.
- **Branches are branch admins (046).** There is no standalone branches UI: creating a staff account with the Branch toggle on creates the branch (name = the account's label, so renaming the label renames the branch); toggling it off or removing the account deletes the branch. `profiles.branch_selection_enabled` (super-admin switch on Tenant Detail, default on) gives shoppers a per-shop branch dropdown at checkout (under the location/phone fields, required when visible); the choice is stamped on each order item (`branchId`/`branchName`, re-validated by `stamp_order_tenants`). Off = no dropdown, orders arrive unstamped, and branch admins see the whole shop (client-side in `getOrderItemsForScope`, server-side in `update_order_item_status`, 047). Unstamped items (orders from before the shop had branches) are shop-wide for branch staff even when the toggle is on (053). Shops without branch admins behave exactly as before. Cancelled orders surface via the Cancelled filter chip on the orders screen — never deleted.
- `Branch` (045): `id`, `tenantId`, `name`, `deliveryLocation`, `phone`, `position` (location/phone unused since 046 — branches are just names)
- `PaymentMethod`: `bank_transfer` (the only method)
- `OrderStatus`: `pending` | `received` | `paid` | `on_the_way` | `completed` | `cancelled` (045; labels in `src/constants/orderStatus.ts`: `received` = "Order Received", `on_the_way` = "Shipped"; `cancelled` is a terminal side-exit kept out of the linear `ORDER_STATUSES`). Old `paid` orders backfilled to `received`. Set **per line item** via `update_order_item_status` (022; variant-aware keys since 038; capability-gated since 045: branch staff set received/shipped/completed/cancelled, financial staff set paid, forward-only transitions for non-super-admins; the only status path for tenants — direct orders UPDATE/DELETE became super-admin-only in 052; since 067 a `paid` transition atomically claims the order's stored payment reference in `payment_claims`, refusing the transition when another order already used it; 072 relaxations: financial staff may go **pending → paid directly**, **cancelled → pending (un-cancel)** is the one backward step allowed to the same callers who may cancel, cancelling **requires a reason** stored in `cancel_remarks`, and a `paid` transition deletes the tenant's `payment_warnings` entry; 073 widens `paid` to branch staff too — scoped to their branch's items by the same item lookup, including direct pending → paid); the RPC recomputes the order-level `status` as the least-advanced non-cancelled item status (all items cancelled ⇒ order cancelled).
- Prices are plain numbers; always display with `formatPrice` from `src/utils/format.ts` (whole Birr, e.g. `1,250 ETB`) — never hard-code `$` or `.toFixed(2)`.

### Persistence keys

- `@schoolshop_products` / `@schoolshop_orders` / `@schoolshop_categories` (caches)
- `@schoolshop_cart` (cart)
- `@schoolshop_shopper` (validated Telegram shopper)
- `@onlineshop_theme`

---

## Supabase setup

See `docs/supabase-setup.md` (10 steps: project, env, migrations, email auto-confirm, super admin, Telegram bot, order notifications, payment verification, R2 storage).

---

## Code style guidelines

- TypeScript `"strict": true`. Avoid implicit `any`; keep types explicit.
- Named exports (`export function Foo()`); functional components and hooks only.
- Components live in `src/components/` or `src/screens/`.
- Styles colocated with `StyleSheet.create()`, referencing `src/constants/theme.ts` tokens.
- Import order: React / navigation hooks, components, context, types, constants.
- `colors.surface` for white/card backgrounds, `colors.background` for page backgrounds.
- Use `SafeAreaView` via the `Screen` component; reuse `Screen`, `Button`, `EmptyState`.
- User feedback: `notify()` from `src/utils/notify.ts` (toast on web, Alert on native) — never raw `Alert.alert`, which is a silent no-op on react-native-web. Destructive confirms use `confirmAction`.
- Order statuses render through `OrderStatusBadge`; filter pills through `Chip`; dashed upload/pick buttons through `DashedUploadButton`; summary numbers through `StatCard`. Don't hand-roll new copies.
- Content max-widths come from `pageWidth` in theme.ts (`form` 800 / `data` 1200) — not per-screen constants.
- Money styling: red `colors.price` only for selling prices on product surfaces; totals are bold `colors.text`; line-item unit prices `colors.textSecondary`.
- Web-specific UI is gated with `Platform.OS === 'web'` checks.

---

## Testing instructions

No test framework is configured. Before adding tests, choose a stack consistent with Expo (e.g. Jest with `jest-expo` + React Native Testing Library). Type check with:

```bash
npx tsc --noEmit
```

Targeted guards exist outside a framework:

- `node scripts/test-telegram-media.mjs` — regression tests for the Telegram proof-routing logic (imports the real `supabase/functions/telegram-order-notify/media.ts`; run after touching that function).
- `node scripts/test-verify-evaluation.mjs` — regression tests for the verify.et response parser (imports the real `supabase/functions/_shared/verifyEvaluation.ts`; asserts both captured envelope shapes — flat `data` array and nested `data.result` — plus `bankSpecific` field fallbacks and date handling; run after touching that shared module, which all four verification functions use). Fixtures are PII-redacted prod captures — keep real names/accounts out when adding new ones.
- `node scripts/test-receipt-ocr.mjs` — regression tests for the receipt reference extractor (compiles the real `src/lib/ocr.ts` + crop/arbitration modules and runs QR, Tesseract and PP-OCR over the redacted fixture corpus in `scripts/receipt-fixtures/`; run after touching any of them). Reports exact automatic, wrong automatic, and shopper/manual outcomes separately; Telebirr confusion variants are not exact matches. `node scripts/test-telebirr-arbitration.mjs` covers the pure agreement, 0/O glyph-geometry, and crop guards. The dev-only `onnxruntime-node` dependency is aliased to `onnxruntime-web` so benchmarks use the same WASM runtime without a ~93 MB native download. Fixtures are PII-redacted screenshots — keep names/accounts/amounts blacked out when adding new ones.
- Real Telebirr proof benchmarking is private and offline: `node scripts/export-telebirr-proofs-local.js` (balanced mixed outcomes using existing local service/R2 credentials; raw proofs stay in gitignored `.tmp-audit/telebirr-real/`), or `powershell -NoProfile -ExecutionPolicy Bypass -File scripts/export-telebirr-proofs.ps1` when using a super-admin token instead. Label with `node scripts/label-telebirr-proofs.mjs`, or arrange `images/development/` and `images/holdout/` with an `id.txt` in each (`proof-0001: DK…`; `QRCODE`, `CBE`, and dashed no-ID markers are excluded). Server-verified references may disambiguate human 0/O transcription, but submitted OCR text is never ground truth. Run `node scripts/benchmark-telebirr-real.mjs --split=development` (or `holdout`); it keeps only the first image per transaction reference so duplicate uploads cannot inflate scores. Never benchmark verified receipts only, never commit raw exports/labels, and keep at least 50 examples untouched as holdout. `node scripts/build-ocr-web.mjs` rebuilds the self-hosted browser bundle and checksums after an OCR SDK/model upgrade.
- `powershell -NoProfile -File scripts/prod-health-check.ps1 [-WindowHours N]` — read-only prod checks: realtime publication membership, Telegram failure lines, order→notify coverage, deployed function version. Run after every migration/deploy.

No ESLint or Prettier config exists; if you add one, keep rules aligned with the existing style.

---

## Security considerations

See `docs/security.md` — admin auth + credential management, public-read/authenticated-write RLS posture, payment-verification trust boundary, Telegram initData HMAC gotcha, unencrypted local cache.
