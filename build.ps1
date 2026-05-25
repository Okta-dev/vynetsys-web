# Vynetsys Production Packaging & Minification Script (PowerShell)
# This script bundles and optimizes the site for deployment without requiring Node.js.

$ErrorActionPreference = "Stop"

Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "  VYNETSYS - INICIANDO EMPAQUETADO PROD   " -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan

# 1. Setup Directories
$srcDir = Get-Location
$distDir = Join-Path $srcDir "dist"

if (Test-Path $distDir) {
    Write-Host "Limpiando directorio dist/ existente..." -ForegroundColor Yellow
    Remove-Item -Path $distDir -Recurse -Force
}

New-Item -ItemType Directory -Path $distDir | Out-Null
New-Item -ItemType Directory -Path (Join-Path $distDir "assets") | Out-Null

Write-Host "Directorio dist/ creado correctamente." -ForegroundColor Green

# 2. Minify and Copy CSS
Write-Host "Minimizando y copiando style.css..." -ForegroundColor Gray
$cssContent = Get-Content -Path (Join-Path $srcDir "style.css") -Raw

# Remove CSS comments
$cssMin = $cssContent -replace '/\*[\s\S]*?\*/', ''
# Remove excess whitespace
$cssMin = $cssMin -replace '\s+', ' '
$cssMin = $cssMin -replace '\s*([\{\}:;])\s*', '$1'
$cssMin = $cssMin.Trim()

Set-Content -Path (Join-Path $distDir "style.css") -Value $cssMin

# 3. Minify and Copy JS
Write-Host "Minimizando y copiando app.js..." -ForegroundColor Gray
$jsContent = Get-Content -Path (Join-Path $srcDir "app.js") -Raw

# Remove JS multi-line comments
$jsMin = $jsContent -replace '/\*[\s\S]*?\*/', ''
# Remove JS single-line comments (ignoring URL schemes)
$jsMin = $jsMin -split "`r?`n" | ForEach-Object {
    $line = $_
    # Strip comments if they don't start inside a string (simplistic but safe for our code)
    if ($line -match "(?<!http:|https:)\/\/") {
        $line = $line -replace '\/\/.*$', ''
    }
    $line
} | Out-String

# Compress spaces safely
$jsMin = $jsMin -replace '\r\n', "`n"
$jsMin = $jsMin -replace '\n+', "`n"
$jsMin = $jsMin.Trim()

Set-Content -Path (Join-Path $distDir "app.js") -Value $jsMin

# 4. Clean and Copy HTML
Write-Host "Limpiando y copiando index.html..." -ForegroundColor Gray
$htmlContent = Get-Content -Path (Join-Path $srcDir "index.html") -Raw

# Remove HTML comments
$htmlMin = $htmlContent -replace '<!--(?!\[if)[\s\S]*?-->', ''
# Remove redundant blank lines
$htmlMin = $htmlMin -replace '(?m)^\s*$', ''
$htmlMin = $htmlMin.Trim()

Set-Content -Path (Join-Path $distDir "index.html") -Value $htmlMin

# 5. Copy Environment Variables & Assets
Write-Host "Copiando archivo de configuración .env..." -ForegroundColor Gray
Copy-Item -Path (Join-Path $srcDir ".env") -Destination (Join-Path $distDir ".env") -Force

Write-Host "Copiando recursos gráficos (assets)..." -ForegroundColor Gray
Copy-Item -Path (Join-Path $srcDir "assets\*") -Destination (Join-Path $distDir "assets\") -Force

Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "  EMPAQUETADO FINALIZADO CON ÉXITO!      " -ForegroundColor Green
Write-Host "  Verifica tu carpeta 'dist/'             " -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Cyan
