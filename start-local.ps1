param(
  [int]$Port = 8080,
  [switch]$TestMode,
  [switch]$NoBrowser
)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$prefix = "http://localhost:$Port/"

$mime = @{
  '.html'        = 'text/html; charset=utf-8'
  '.js'          = 'application/javascript; charset=utf-8'
  '.webmanifest' = 'application/manifest+json; charset=utf-8'
  '.json'        = 'application/json; charset=utf-8'
  '.svg'         = 'image/svg+xml'
  '.png'         = 'image/png'
  '.css'         = 'text/css; charset=utf-8'
  '.txt'         = 'text/plain; charset=utf-8'
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($prefix)
$listener.Start()
$openUrl = if ($TestMode) { "$prefix`?test=1" } else { $prefix }
Write-Host "Nihongo PWA laeuft lokal unter $openUrl (Beenden mit Strg+C)"
if (-not $NoBrowser) {
  try {
    Start-Process $openUrl | Out-Null
  } catch {
    Write-Warning "Browser konnte nicht geoeffnet werden: $($_.Exception.Message)"
  }
}

try {
  while ($listener.IsListening) {
    try {
      $ctx = $listener.GetContext()
    } catch [System.ObjectDisposedException] {
      break
    } catch [System.Net.HttpListenerException] {
      if (-not $listener.IsListening) { break }
      throw
    }
    try {
      $reqPath = $ctx.Request.Url.AbsolutePath.TrimStart('/')
      if ([string]::IsNullOrEmpty($reqPath)) { $reqPath = 'index.html' }
      $filePath = Join-Path $root $reqPath
      $resolvedRoot = [System.IO.Path]::GetFullPath($root).TrimEnd([System.IO.Path]::DirectorySeparatorChar, [System.IO.Path]::AltDirectorySeparatorChar)
      $resolvedFile = [System.IO.Path]::GetFullPath($filePath)
      $rootPrefix = $resolvedRoot + [System.IO.Path]::DirectorySeparatorChar
      $insideRoot = $resolvedFile.StartsWith($rootPrefix, [System.StringComparison]::OrdinalIgnoreCase)
      if (-not $insideRoot -or -not (Test-Path $resolvedFile -PathType Leaf)) {
        $ctx.Response.StatusCode = 404
        continue
      }
      $ext = [System.IO.Path]::GetExtension($resolvedFile).ToLowerInvariant()
      $ctx.Response.ContentType = if ($mime.ContainsKey($ext)) { $mime[$ext] } else { 'application/octet-stream' }
      $ctx.Response.Headers.Add('Cache-Control', 'no-cache')
      $bytes = [System.IO.File]::ReadAllBytes($resolvedFile)
      $ctx.Response.ContentLength64 = $bytes.Length
      try {
        $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
      } catch [System.IO.IOException] {
        Write-Warning "Client hat die Verbindung bei $reqPath geschlossen."
      } catch [System.ObjectDisposedException] {
        Write-Warning "Antwortstream fuer $reqPath wurde geschlossen."
      }
    } catch [System.Net.ProtocolViolationException] {
      Write-Warning "Ungueltige oder abgebrochene Antwort fuer $reqPath."
    } catch {
      Write-Warning "Fehler bei $reqPath`: $($_.Exception.Message)"
      try { $ctx.Response.StatusCode = 500 } catch {}
    } finally {
      try { $ctx.Response.Close() } catch {}
    }
  }
} finally {
  if ($listener.IsListening) { $listener.Stop() }
  $listener.Close()
}
