# Renders assets/og/og-image.html to assets/og-image.png (1200x630) and assets/apple-touch-icon.png (180x180).
# Needs Google Chrome and the local preview server (node .claude/serve.js) running on port 4173.
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$root = Resolve-Path (Join-Path $PSScriptRoot '..\..')
$chrome = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
$chromeProfile = Join-Path $env:TEMP 'smarthub-og-chrome'
$raw = Join-Path $env:TEMP 'smarthub-og-raw.png'

function Render($url, $w, $h, $out) {
  # Headless Chrome's viewport is shorter than --window-size, so render tall and crop.
  & $chrome --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 `
    --user-data-dir="$chromeProfile" --window-size="$w,$($h + 200)" --virtual-time-budget=8000 `
    --screenshot="$raw" $url 2>$null | Out-Null
  $src = [System.Drawing.Image]::FromFile($raw)
  $bmp = New-Object System.Drawing.Bitmap $w, $h
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.DrawImage($src, (New-Object System.Drawing.Rectangle 0, 0, $w, $h), (New-Object System.Drawing.Rectangle 0, 0, $w, $h), [System.Drawing.GraphicsUnit]::Pixel)
  $g.Dispose(); $src.Dispose()
  $bmp.Save($out, [System.Drawing.Imaging.ImageFormat]::Png); $bmp.Dispose()
  Remove-Item $raw
  Write-Host "wrote $out"
}

Render 'http://localhost:4173/assets/og/og-image.html' 1200 630 (Join-Path $root 'assets\og-image.png')
Render 'http://localhost:4173/assets/og/touch-icon.html' 180 180 (Join-Path $root 'assets\apple-touch-icon.png')
