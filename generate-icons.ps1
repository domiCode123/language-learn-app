# Generates static preset app icons (180, 192, 512 PNG) and matching Web App Manifests
# into ./icons/ using Windows .NET System.Drawing so Android (Chrome/Pixel) and iOS (Safari)
# can install PWAs directly with the selected preset icon.
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$iconsDir = Join-Path $root 'icons'
if (-not (Test-Path $iconsDir)) {
  New-Item -ItemType Directory -Path $iconsDir | Out-Null
}

function ConvertFrom-HexColor {
  param([string]$Hex, [int]$Alpha = 255)
  $h = $Hex.TrimStart('#')
  $r = [Convert]::ToInt32($h.Substring(0, 2), 16)
  $g = [Convert]::ToInt32($h.Substring(2, 2), 16)
  $b = [Convert]::ToInt32($h.Substring(4, 2), 16)
  return [System.Drawing.Color]::FromArgb($Alpha, $r, $g, $b)
}

function Resolve-GlyphFont {
  param([float]$EmSize)
  $installed = (New-Object System.Drawing.Text.InstalledFontCollection).Families | ForEach-Object { $_.Name }
  foreach ($candidate in @('Yu Gothic UI', 'Meiryo', 'Hiragino Sans', 'Noto Sans JP', 'MS Gothic', 'Arial')) {
    if ($installed -contains $candidate) {
      return New-Object System.Drawing.Font($candidate, $EmSize, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
    }
  }
  return New-Object System.Drawing.Font([System.Drawing.FontFamily]::GenericSansSerif, $EmSize, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
}

function New-PresetIconPng {
  param(
    [string]$OutPath,
    [int]$Size,
    [string]$C1,
    [string]$C2,
    [string]$C3,
    [bool]$Soft
  )
  $bmp = New-Object System.Drawing.Bitmap($Size, $Size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  try {
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAlias

    # Full-bleed diagonal linear gradient (0.0 -> c1, 0.55 -> c2, 1.0 -> c3)
    $rect = New-Object System.Drawing.RectangleF(0, 0, $Size, $Size)
    $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
      (New-Object System.Drawing.PointF(0, 0)),
      (New-Object System.Drawing.PointF($Size, $Size)),
      (ConvertFrom-HexColor $C1),
      (ConvertFrom-HexColor $C3)
    )
    $cb = New-Object System.Drawing.Drawing2D.ColorBlend
    $cb.Positions = [float[]]@(0.0, 0.55, 1.0)
    $cb.Colors = [System.Drawing.Color[]]@(
      (ConvertFrom-HexColor $C1),
      (ConvertFrom-HexColor $C2),
      (ConvertFrom-HexColor $C3)
    )
    $brush.InterpolationColors = $cb
    $g.FillRectangle($brush, $rect)
    $brush.Dispose()

    # Subtle translucent center circle: radius (158/512)*size, alpha 41 (~0.16)
    $circleR = (158.0 / 512.0) * $Size
    $circleBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(41, 255, 255, 255))
    $g.FillEllipse($circleBrush, [float](($Size / 2.0) - $circleR), [float](($Size / 2.0) - $circleR), [float]($circleR * 2.0), [float]($circleR * 2.0))
    $circleBrush.Dispose()

    # 5-petal sakura flower at (size/2, (128/512)*size)
    $flowerAlpha = if ($Soft) { 77 } else { 71 }
    $petalBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb($flowerAlpha, 255, 255, 255))
    $rx = (14.0 / 512.0) * $Size
    $ry = (26.0 / 512.0) * $Size
    $cy = (-22.0 / 512.0) * $Size
    for ($i = 0; $i -lt 5; $i++) {
      $state = $g.Save()
      $g.TranslateTransform([float]($Size / 2.0), [float]((128.0 / 512.0) * $Size))
      $g.RotateTransform([float]($i * 72))
      $g.FillEllipse($petalBrush, [float](-$rx), [float]($cy - $ry), [float]($rx * 2.0), [float]($ry * 2.0))
      $g.Restore($state)
    }
    $petalBrush.Dispose()

    # Centered Hiragana 'あ' (\u3042)
    $glyph = [string][char]0x3042
    $emSize = [float]((220.0 / 512.0) * $Size)
    $font = Resolve-GlyphFont -EmSize $emSize
    $sf = New-Object System.Drawing.StringFormat([System.Drawing.StringFormat]::GenericTypographic)
    $sf.Alignment = [System.Drawing.StringAlignment]::Center
    $sf.LineAlignment = [System.Drawing.StringAlignment]::Near

    # Align baseline to y = (325/512)*size using font ascent ratio
    $ff = $font.FontFamily
    $style = [System.Drawing.FontStyle]::Bold
    $ascentPx = $emSize * ($ff.GetCellAscent($style) / [double]$ff.GetEmHeight($style))
    $targetBaseline = (325.0 / 512.0) * $Size
    $drawX = [float]($Size / 2.0)
    $drawY = [float]($targetBaseline - $ascentPx)

    if ($Soft) {
      $shadowOffset = [float]($Size * 0.012)
      $shadowBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(41, 0, 0, 0))
      $g.DrawString($glyph, $font, $shadowBrush, $drawX, [float]($drawY + $shadowOffset), $sf)
      $shadowBrush.Dispose()
    }

    $whiteBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
    $g.DrawString($glyph, $font, $whiteBrush, $drawX, $drawY, $sf)
    $whiteBrush.Dispose()
    $sf.Dispose()
    $font.Dispose()

    $bmp.Save($OutPath, [System.Drawing.Imaging.ImageFormat]::Png)
  } finally {
    $g.Dispose()
    $bmp.Dispose()
  }
}

$baseManifest = Get-Content -Path (Join-Path $root 'manifest.webmanifest') -Raw -Encoding UTF8 | ConvertFrom-Json

$presets = @(
  @{ id = 'pastelPink'; c1 = '#f6bfca'; c2 = '#f6bfca'; c3 = '#f2b3c0'; soft = $true },
  @{ id = 'sakura';     c1 = '#d6457b'; c2 = '#e86c9a'; c3 = '#f48fb1'; soft = $false },
  @{ id = 'matcha';     c1 = '#357a52'; c2 = '#559c6d'; c3 = '#74b987'; soft = $false },
  @{ id = 'lavender';   c1 = '#cbbef6'; c2 = '#c1b1f4'; c3 = '#b39ef0'; soft = $true },
  @{ id = 'sky';        c1 = '#a5d0fb'; c2 = '#91c4f9'; c3 = '#7ab6f6'; soft = $true },
  @{ id = 'peach';      c1 = '#fbc7b2'; c2 = '#f9b89f'; c3 = '#f6a68a'; soft = $true },
  @{ id = 'midnight';   c1 = '#1e293b'; c2 = '#334155'; c3 = '#475569'; soft = $false }
)

$utf8NoBom = New-Object System.Text.UTF8Encoding($false)

foreach ($p in $presets) {
  $id = $p.id
  foreach ($sz in @(180, 192, 512)) {
    $pngPath = Join-Path $iconsDir "icon-$id-$sz.png"
    New-PresetIconPng -OutPath $pngPath -Size $sz -C1 $p.c1 -C2 $p.c2 -C3 $p.c3 -Soft $p.soft
  }

  $manifestObj = [ordered]@{
    name             = $baseManifest.name
    short_name       = $baseManifest.short_name
    description      = $baseManifest.description
    lang             = $baseManifest.lang
    start_url        = '../'
    scope            = '../'
    display          = $baseManifest.display
    orientation      = $baseManifest.orientation
    theme_color      = $p.c1
    background_color = $baseManifest.background_color
    icons            = @(
      [ordered]@{ src = "./icon-$id-192.png"; sizes = '192x192'; type = 'image/png'; purpose = 'any' },
      [ordered]@{ src = "./icon-$id-192.png"; sizes = '192x192'; type = 'image/png'; purpose = 'maskable' },
      [ordered]@{ src = "./icon-$id-512.png"; sizes = '512x512'; type = 'image/png'; purpose = 'any' },
      [ordered]@{ src = "./icon-$id-512.png"; sizes = '512x512'; type = 'image/png'; purpose = 'maskable' }
    )
  }
  $json = $manifestObj | ConvertTo-Json -Depth 5
  $manPath = Join-Path $iconsDir "manifest-$id.webmanifest"
  [System.IO.File]::WriteAllText($manPath, $json, $utf8NoBom)
}

$count = (Get-ChildItem -Path $iconsDir -File).Count
Write-Host "Generated $count files in $iconsDir" -ForegroundColor Green
