$lines = Get-Content -LiteralPath "src\react\pages\Profile.tsx"
$p = 0; $b = 0
for ($i = 0; $i -lt $lines.Count; $i++) {
  $line = $lines[$i]
  $p += ([regex]::Matches($line, '\(')).Count - ([regex]::Matches($line, '\)')).Count
  $b += ([regex]::Matches($line, '\{')).Count - ([regex]::Matches($line, '\}')).Count
  if ($p -lt 0 -or $b -lt 0) { Write-Output "NEG at $($i+1): p=$p b=$b :: $line" }
}
Write-Output "END p=$p b=$b"
