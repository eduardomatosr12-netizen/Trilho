$lines = Get-Content -LiteralPath "src\react\pages\Profile.tsx"
$p = 0; $b = 0
# scan from end
for ($i = $lines.Count - 1; $i -ge 0; $i--) {
  $line = $lines[$i]
  $p += ([regex]::Matches($line, '\)')).Count - ([regex]::Matches($line, '\(')).Count
  $b += ([regex]::Matches($line, '\}')).Count - ([regex]::Matches($line, '\{')).Count
  if ($i -lt 960 -and $i -gt 900) { Write-Output "$($i+1): p=$p b=$b :: $($line.Trim())" }
}
