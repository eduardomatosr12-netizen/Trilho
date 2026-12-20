$lines = Get-Content -LiteralPath "src\react\pages\Profile.tsx"
$p = 0; $b = 0
for ($i = 0; $i -lt $lines.Count; $i++) {
  $line = $lines[$i]
  $p += ([regex]::Matches($line, '\(')).Count - ([regex]::Matches($line, '\)')).Count
  $b += ([regex]::Matches($line, '\{')).Count - ([regex]::Matches($line, '\}')).Count
  if ($i -gt 600 -and $i -lt 700) { Write-Output "$($i+1): p=$p b=$b :: $($line.Trim().Substring(0, [Math]::Min(80, $line.Trim().Length)))" }
}
