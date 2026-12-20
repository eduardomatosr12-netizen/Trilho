$content = Get-Content -LiteralPath "src\react\pages\Profile.tsx" -Raw
$openParen = ([regex]::Matches($content, '\(')).Count
$closeParen = ([regex]::Matches($content, '\)')).Count
$openBrace = ([regex]::Matches($content, '\{')).Count
$closeBrace = ([regex]::Matches($content, '\}')).Count
$divOpen = ([regex]::Matches($content, '<div\b')).Count
$divClose = ([regex]::Matches($content, '</div>')).Count
"parens: $openParen / $closeParen"
"braces: $openBrace / $closeBrace"
"divs: $divOpen / $divClose"
