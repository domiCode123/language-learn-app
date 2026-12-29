# Erzeugt einen sauberen dist/-Ordner mit genau den 7 PWA-Dateien für Netlify Drop / GitHub Pages / Cloudflare Pages.
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$dist = Join-Path $root 'dist'
$files = @(
  'index.html',
  'lang-en.js',
  'en-vocab.js',
  'en-content1.js',
  'en-content2.js',
  'manifest.webmanifest',
  'sw.js',
  'icon.svg',
  'icon-180.png',
  'icon-192.png',
  'icon-512.png'
)

if (Test-Path $dist) {
  Remove-Item -Path $dist -Recurse -Force
}
New-Item -ItemType Directory -Path $dist | Out-Null

foreach ($f in $files) {
  $src = Join-Path $root $f
  if (-not (Test-Path $src)) {
    throw "Fehlende PWA-Datei: $f"
  }
  if ($f -eq 'index.html') {
    $raw = [System.IO.File]::ReadAllText($src, [System.Text.Encoding]::UTF8)
    $clean = [regex]::Replace($raw, '/\*DEV_TEST_START\*/[\s\S]*?/\*DEV_TEST_END\*/\r?\n?', '')
    $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
    [System.IO.File]::WriteAllText((Join-Path $dist $f), $clean, $utf8NoBom)
  } else {
    Copy-Item -Path $src -Destination (Join-Path $dist $f) -Force
  }
}

Write-Host "Fertig! $($files.Count) PWA-Dateien in: $dist" -ForegroundColor Green
Get-ChildItem $dist | Select-Object Name, Length | Format-Table -AutoSize
Write-Host "Naechster Schritt (HTTPS-Deployment):"
Write-Host "  - Schnellste Option (30 Sek.): Den Ordner 'dist' auf https://app.netlify.com/drop ziehen."
Write-Host "  - Dauerhafte Option: Inhalt von 'dist' in ein GitHub-Pages-Repo laden (Updates kommen automatisch per Update-Banner)."
