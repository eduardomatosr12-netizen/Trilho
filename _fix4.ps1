$lines = Get-Content -LiteralPath "src\react\pages\Profile.tsx"
$fixed = @()
for ($i=0; $i -lt $lines.Count; $i++){
  if ($i -eq 553 -and $lines[$i].Trim() -eq "<div style={{ marginBottom: '32px' }}>") {
    # skip duplicate
    continue
  }
  $fixed += $lines[$i]
}
$fixed | Set-Content -LiteralPath "src\react\pages\Profile.tsx" -Encoding UTF8
"ok"
