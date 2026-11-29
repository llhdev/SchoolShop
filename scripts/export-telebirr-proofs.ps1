# Read-only, privacy-minimized real-proof export for manual Telebirr labeling.
# Requires Supabase CLI credentials in Windows Credential Manager and an existing
# super-admin access token (TELEBIRR_EXPORT_ACCESS_TOKEN or a secure prompt).

$ErrorActionPreference = 'Stop'
$ProjectRef = 'mzdprnvazllhfaxteeyk'
$ProjectUrl = "https://$ProjectRef.supabase.co"
$ManagementUrl = "https://api.supabase.com/v1/projects/$ProjectRef"
$ProofKeyPattern = '^[a-z0-9][a-z0-9-]*\.jpg$'

# Fixed single SELECT: no input SQL, no provider/status filter, no PII columns,
# no raw verification payloads, and no production writes or verify.et calls.
$Sql = @'
WITH ranked_proofs AS (
  SELECT
    o.id AS order_id,
    o.created_at,
    proof.tenant_id,
    proof.value #>> '{}' AS proof_key,
    o.payment_references -> proof.tenant_id ->> 'provider' AS submitted_provider,
    o.payment_references -> proof.tenant_id ->> 'reference' AS submitted_reference,
    o.payment_references -> proof.tenant_id ->> 'key' AS submitted_key,
    v.provider AS verification_provider,
    v.reference AS verification_reference,
    v.status AS verification_status,
    COALESCE(
      o.payment_warnings -> proof.tenant_id ->> 'reason',
      v.status,
      'missing'
    ) AS verification_outcome,
    (v.checks ? 'manualApproval') AS manual_approval,
    ROW_NUMBER() OVER (
      PARTITION BY COALESCE(
        o.payment_warnings -> proof.tenant_id ->> 'reason',
        v.status,
        'missing'
      )
      ORDER BY o.created_at DESC, o.id DESC, proof.tenant_id ASC
    ) AS outcome_rank
  FROM public.orders AS o
  CROSS JOIN LATERAL jsonb_each(o.payment_proofs) AS proof(tenant_id, value)
  LEFT JOIN public.payment_verifications AS v
    ON v.order_id = o.id
   AND v.tenant_id::text = proof.tenant_id
   AND v.is_current = true
  WHERE o.payment_proofs IS NOT NULL
    AND jsonb_typeof(o.payment_proofs) = 'object'
    AND proof.value #>> '{}' ~ '^[a-z0-9][a-z0-9-]*\.jpg$'
)
SELECT
  order_id, created_at, tenant_id, proof_key,
  submitted_provider, submitted_reference, submitted_key,
  verification_provider, verification_reference, verification_status,
  verification_outcome, manual_approval
FROM ranked_proofs
WHERE outcome_rank <= 50
ORDER BY created_at DESC, order_id DESC, tenant_id ASC
LIMIT 300
'@

# Static guard against accidentally turning this exporter into a general query
# runner. The statement above is one fixed read-only CTE + SELECT, with at most
# 50 rows per verification outcome and a hard 300-row cap.
if (
  $Sql -notmatch '(?s)^\s*WITH\s+ranked_proofs\s+AS\s*\(.*\bLIMIT\s+300\s*$' -or
  $Sql -match ';' -or
  $Sql -match '(?i)\b(INSERT|UPDATE|DELETE|MERGE|DROP|ALTER|TRUNCATE|CREATE|GRANT|REVOKE|CALL|DO|COPY|VACUUM|ANALYZE)\b'
) {
  throw 'Internal safety check failed: the export SQL is not the fixed read-only SELECT.'
}

Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
public class TelebirrExportCredReadHelper {
  [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
  public struct CREDENTIAL {
    public uint Flags;
    public uint Type;
    public string TargetName;
    public string Comment;
    public System.Runtime.InteropServices.ComTypes.FILETIME LastWritten;
    public uint CredentialBlobSize;
    public IntPtr CredentialBlob;
    public uint Persist;
    public uint AttributeCount;
    public IntPtr Attributes;
    public string TargetAlias;
    public string UserName;
  }
  [DllImport("advapi32.dll", CharSet = CharSet.Unicode, SetLastError = true)]
  public static extern bool CredRead(string target, uint type, uint flags, out IntPtr credential);
  [DllImport("advapi32.dll")]
  public static extern void CredFree(IntPtr credential);
}
'@

function Get-SupabaseCliToken {
  $ptr = [IntPtr]::Zero
  $blob = $null
  try {
    if (-not [TelebirrExportCredReadHelper]::CredRead('Supabase CLI:supabase', 1, 0, [ref]$ptr)) {
      throw 'CredRead failed for Supabase CLI:supabase. Run supabase login first.'
    }
    $cred = [Runtime.InteropServices.Marshal]::PtrToStructure($ptr, [type][TelebirrExportCredReadHelper+CREDENTIAL])
    $blob = New-Object byte[] $cred.CredentialBlobSize
    [Runtime.InteropServices.Marshal]::Copy($cred.CredentialBlob, $blob, 0, $cred.CredentialBlobSize)
    $value = [Text.Encoding]::UTF8.GetString($blob).Trim()
    if (-not $value) { throw 'The Supabase CLI credential is empty.' }
    return $value
  } finally {
    if ($null -ne $blob) { [Array]::Clear($blob, 0, $blob.Length) }
    if ($ptr -ne [IntPtr]::Zero) { [TelebirrExportCredReadHelper]::CredFree($ptr) }
  }
}

function Get-SuperAdminAccessToken {
  $fromEnvironment = [Environment]::GetEnvironmentVariable('TELEBIRR_EXPORT_ACCESS_TOKEN', 'Process')
  if (-not [string]::IsNullOrWhiteSpace($fromEnvironment)) { return $fromEnvironment.Trim() }

  $secure = Read-Host 'Existing super-admin access token (input hidden; not saved)' -AsSecureString
  $ptr = [IntPtr]::Zero
  try {
    $ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
    $value = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr)
    if ([string]::IsNullOrWhiteSpace($value)) { throw 'A super-admin access token is required.' }
    return $value.Trim()
  } finally {
    if ($ptr -ne [IntPtr]::Zero) { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr) }
  }
}

$managementToken = Get-SupabaseCliToken
$accessToken = Get-SuperAdminAccessToken
$managementHeaders = @{ Authorization = "Bearer $managementToken" }

$anonKey = ((Invoke-RestMethod `
  -Uri "$ManagementUrl/api-keys" `
  -Method Get `
  -Headers $managementHeaders) | Where-Object { $_.name -eq 'anon' } | Select-Object -First 1).api_key
$anonKey = "$anonKey".Trim()
if (-not $anonKey) { throw 'The Management API did not return a production anon key.' }

$queryBody = [Text.Encoding]::UTF8.GetBytes((@{ query = $Sql } | ConvertTo-Json -Compress))
$queryResponse = Invoke-RestMethod `
  -Uri "$ManagementUrl/database/query" `
  -Method Post `
  -Headers (@{ Authorization = "Bearer $managementToken"; 'Content-Type' = 'application/json' }) `
  -Body $queryBody

$root = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$outputDir = Join-Path $root '.tmp-audit/telebirr-real'
$imagesDir = Join-Path $outputDir 'images'
$null = New-Item -ItemType Directory -Path $imagesDir -Force

$items = New-Object 'System.Collections.Generic.List[object]'
$sequence = 0
foreach ($row in @($queryResponse)) {
  if ($null -eq $row) { continue }
  $proofKey = "$($row.proof_key)"
  if ($proofKey -notmatch $ProofKeyPattern) {
    Write-Warning 'Skipped a query row whose proof key did not match the bare-key policy.'
    continue
  }

  $sequence += 1
  $imageName = 'proof-{0:D4}.jpg' -f $sequence
  $items.Add([pscustomobject][ordered]@{
    id = "proof-{0:D4}" -f $sequence
    orderId = "$($row.order_id)"
    createdAt = "$($row.created_at)"
    tenantId = "$($row.tenant_id)"
    proofKey = $proofKey
    submittedProvider = $row.submitted_provider
    submittedReference = $row.submitted_reference
    submittedKey = $row.submitted_key
    verificationProvider = $row.verification_provider
    verificationReference = $row.verification_reference
    verificationStatus = $row.verification_status
    verificationOutcome = "$($row.verification_outcome)"
    manualApproval = [bool]$row.manual_approval
    image = $imageName
    downloadError = $null
  })
}

$signHeaders = @{
  apikey = $anonKey
  Authorization = "Bearer $accessToken"
  'Content-Type' = 'application/json'
}

for ($offset = 0; $offset -lt $items.Count; $offset += 20) {
  $batch = @($items | Select-Object -Skip $offset -First 20)
  $keys = @($batch | ForEach-Object { $_.proofKey })
  $signBody = [Text.Encoding]::UTF8.GetBytes((@{
    action = 'sign-proof-get'
    keys = $keys
  } | ConvertTo-Json -Compress -Depth 4))

  try {
    $signed = Invoke-RestMethod `
      -Uri "$ProjectUrl/functions/v1/r2-upload-sign" `
      -Method Post `
      -Headers $signHeaders `
      -Body $signBody
  } catch {
    foreach ($item in $batch) {
      $item.downloadError = 'proof signing failed'
      $item.image = $null
    }
    Write-Warning ("Signing failed for batch starting at image {0}; its {1} image(s) were skipped." -f $batch[0].id, $batch.Count)
    continue
  }

  $urlsByKey = @{}
  foreach ($proof in @($signed.proofs)) {
    if ($null -eq $proof) { continue }
    $key = "$($proof.key)"
    if ($key -match $ProofKeyPattern -and -not $urlsByKey.ContainsKey($key)) {
      $urlsByKey[$key] = $proof.url
    }
  }

  foreach ($item in $batch) {
    $url = "$($urlsByKey[$item.proofKey])".Trim()
    if (-not $url) {
      $item.downloadError = 'no signed URL returned'
      $item.image = $null
      Write-Warning "$($item.id): no proof URL was returned; skipped."
      continue
    }

    $parsedUri = $null
    $validUri = [Uri]::TryCreate($url, [UriKind]::Absolute, [ref]$parsedUri)
    $allowedHost = $validUri -and (
      $parsedUri.Host -eq "$ProjectRef.supabase.co" -or
      $parsedUri.Host.EndsWith('.r2.cloudflarestorage.com', [StringComparison]::OrdinalIgnoreCase)
    )
    if (-not $validUri -or $parsedUri.Scheme -ne 'https' -or -not $allowedHost) {
      $item.downloadError = 'signed URL failed the HTTPS/host policy'
      $item.image = $null
      Write-Warning "$($item.id): signed URL failed validation; skipped."
      continue
    }

    $destination = Join-Path $imagesDir $item.image
    $partial = "$destination.partial"
    try {
      Invoke-WebRequest -Uri $parsedUri -Method Get -OutFile $partial -UseBasicParsing
      if (-not (Test-Path -LiteralPath $partial) -or (Get-Item -LiteralPath $partial).Length -eq 0) {
        throw 'Empty download'
      }
      Move-Item -LiteralPath $partial -Destination $destination -Force
      Write-Output "Downloaded $($item.id)"
    } catch {
      if (Test-Path -LiteralPath $partial) { [IO.File]::Delete($partial) }
      $item.downloadError = 'image download failed'
      $item.image = $null
      # Deliberately do not print exception text: it can contain a presigned URL.
      Write-Warning "$($item.id): image download failed; skipped."
    }
  }
}

$metadata = [ordered]@{
  schemaVersion = 1
  exportedAt = [DateTime]::UtcNow.ToString('o')
  sourceProject = $ProjectRef
  selection = 'up to 50 newest bare-key proofs per verification outcome, capped at 300; all providers and mixed outcomes'
  rows = @($items)
}
$metadataPath = Join-Path $outputDir 'metadata.json'
$json = $metadata | ConvertTo-Json -Depth 8
[IO.File]::WriteAllText($metadataPath, $json, (New-Object Text.UTF8Encoding($false)))

$downloaded = @($items | Where-Object { $null -ne $_.image }).Count
$failed = $items.Count - $downloaded
Write-Output ''
Write-Output "Export complete: $downloaded image(s), $failed failure(s), $($items.Count) metadata row(s)."
Write-Output "Metadata: $metadataPath"
Write-Output 'Outcome counts (all selected rows):'
$items | Group-Object verificationOutcome | Sort-Object Name | ForEach-Object {
  Write-Output ("  {0}: {1}" -f $_.Name, $_.Count)
}
if ($failed -gt 0) { Write-Warning "$failed image(s) failed; their metadata rows retain a non-sensitive downloadError." }
Write-Output 'Keep .tmp-audit/telebirr-real local and do not publish the receipts or labels.'

$accessToken = $null
$managementToken = $null
$anonKey = $null
