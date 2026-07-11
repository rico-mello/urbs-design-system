# ─────────────────────────────────────────────────────────────
# URBS Design System — sync-tokens.ps1
#
# Source of truth: design-system/src/styles/tokens.css
# Target:          ../urbs-totem/src/tokens.css
#
# Run from DS root:    npm run sync-tokens
# Or directly:         powershell -ExecutionPolicy Bypass -File scripts/sync-tokens.ps1
#
# Compares hashes; only writes when content differs. Idempotent.
# Assumes design-system/ and urbs-totem/ are siblings on disk.
# ─────────────────────────────────────────────────────────────

$ErrorActionPreference = 'Stop'

$dsRoot   = Split-Path -Parent $PSScriptRoot
$umbrella = Split-Path -Parent $dsRoot

$source = Join-Path $dsRoot 'src\styles\tokens.css'
$target = Join-Path $umbrella 'urbs-totem\src\tokens.css'

if (-not (Test-Path $source)) {
    Write-Error "Source not found: $source"
    exit 1
}

if (-not (Test-Path (Split-Path -Parent $target))) {
    Write-Warning "Target dir not found (urbs-totem missing?): $target"
    exit 0
}

$srcHash = (Get-FileHash -Path $source -Algorithm SHA256).Hash

if (Test-Path $target) {
    $tgtHash = (Get-FileHash -Path $target -Algorithm SHA256).Hash
    if ($srcHash -eq $tgtHash) {
        Write-Host "[sync-tokens] up-to-date. No changes." -ForegroundColor DarkGray
        exit 0
    }
}

Copy-Item -Path $source -Destination $target -Force

$relSrc = $source.Substring($umbrella.Length + 1)
$relTgt = $target.Substring($umbrella.Length + 1)
Write-Host "[sync-tokens] copied" -ForegroundColor Green
Write-Host "  from: $relSrc"
Write-Host "  to:   $relTgt"
Write-Host "  sha:  $($srcHash.Substring(0,12))..."
