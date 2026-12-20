$lines = Get-Content -LiteralPath "src\react\pages\Profile.tsx"
# Find which section is missing a closing div by tracking stack roughly
$stack = New-Object System.Collections.Generic.Stack[int]
for ($i=0; $i -lt $lines.Count; $i++){
  $line=$lines[$i]
  $opens = ([regex]::Matches($line,'<div\b')).Count
  $closes = ([regex]::Matches($line,'</div>')).Count
  for($k=0;$k -lt $opens;$k++){ $stack.Push($i+1) }
  for($k=0;$k -lt $closes;$k++){ if($stack.Count -gt 0){ [void]$stack.Pop() } }
}
"Unclosed divs opened at lines:"
$stack.ToArray() | Sort-Object | ForEach-Object { "  line $_ : $($lines[$_-1].Trim().Substring(0,[Math]::Min(90,$lines[$_-1].Trim().Length)))" }
