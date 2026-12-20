$lines = Get-Content -LiteralPath "src\react\pages\Profile.tsx"
# Replace lines 952-956 (1-based) -> indices 951-955
$before = $lines[0..950]
$after = @(
'      </div>'
'    )}'
'  </div>'
''
'    </section>'
'  );'
'}'
)
($before + $after) | Set-Content -LiteralPath "src\react\pages\Profile.tsx" -Encoding UTF8
"ok"
