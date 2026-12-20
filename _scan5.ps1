$lines = Get-Content -LiteralPath "src\react\pages\Profile.tsx"
$div=0
for ($i = 0; $i -lt $lines.Count; $i++) {
  $line = $lines[$i]
  $opens = ([regex]::Matches($line, '<div\b')).Count
  $closes = ([regex]::Matches($line, '</div>')).Count
  $div += $opens - $closes
  if ($i -ge 657 -and $i -le 675) { Write-Output "$($i+1): divBal=$div :: $($line.Trim().Substring(0,[Math]::Min(75,$line.Trim().Length)))" }
}
