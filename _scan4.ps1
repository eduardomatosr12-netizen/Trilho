$lines = Get-Content -LiteralPath "src\react\pages\Profile.tsx"
$p = 0; $b = 0; $div=0
for ($i = 0; $i -lt $lines.Count; $i++) {
  $line = $lines[$i]
  $opens = ([regex]::Matches($line, '<div\b')).Count
  $closes = ([regex]::Matches($line, '</div>')).Count
  $div += $opens - $closes
  if ($i -in 493,552,553,617,618,654,655,859,860,953,954,955) { Write-Output "$($i+1): divBal=$div :: $($line.Trim().Substring(0,[Math]::Min(70,$line.Trim().Length)))" }
}
Write-Output "END divBal=$div"
