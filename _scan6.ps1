$lines = Get-Content -LiteralPath "src\react\pages\Profile.tsx"
$div=0
for ($i=0; $i -lt $lines.Count; $i++){
  $line=$lines[$i]
  $div += ([regex]::Matches($line,'<div\b')).Count - ([regex]::Matches($line,'</div>')).Count
}
"divBal=$div"
