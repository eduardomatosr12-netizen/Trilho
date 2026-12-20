$lines = Get-Content -LiteralPath "src\react\pages\Profile.tsx"
# Replace from line 952 onward (index 951)
$before = $lines[0..951] # includes line 952 (index 951) which is "      </div>"
$after = @(
'        )}'
'      </div>'
''
'    </section>'
'  );'
'}'
)
($before + $after) | Set-Content -LiteralPath "src\react\pages\Profile.tsx" -Encoding UTF8
"ok"
