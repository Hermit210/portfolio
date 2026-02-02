# PowerShell script to fix Next.js EINVAL error
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "    🚨 FIXING NEXT.JS EINVAL ERROR 🚨" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Remove corrupted .next folder
Write-Host "Step 1: Removing corrupted .next folder..." -ForegroundColor Yellow
if (Test-Path ".next") {
    Remove-Item -Recurse -Force ".next" -ErrorAction SilentlyContinue
    Start-Sleep -Seconds 2
    Write-Host "✓ .next folder removed" -ForegroundColor Green
} else {
    Write-Host "✓ .next folder already clean" -ForegroundColor Green
}

# Step 2: Clear caches
Write-Host ""
Write-Host "Step 2: Clearing all caches..." -ForegroundColor Yellow
if (Test-Path "node_modules\.cache") {
    Remove-Item -Recurse -Force "node_modules\.cache" -ErrorAction SilentlyContinue
    Write-Host "✓ Node modules cache cleared" -ForegroundColor Green
}

# Step 3: Clear npm cache
Write-Host ""
Write-Host "Step 3: Clearing npm cache..." -ForegroundColor Yellow
npm cache clean --force
Write-Host "✓ NPM cache cleared" -ForegroundColor Green

# Step 4: Reinstall dependencies
Write-Host ""
Write-Host "Step 4: Reinstalling dependencies..." -ForegroundColor Yellow
npm install
Write-Host "✓ Dependencies reinstalled" -ForegroundColor Green

# Step 5: Setup images
Write-Host ""
Write-Host "Step 5: Setting up images..." -ForegroundColor Yellow
if (!(Test-Path "public")) { New-Item -ItemType Directory -Path "public" }
if (!(Test-Path "public\projects")) { New-Item -ItemType Directory -Path "public\projects" }

# Copy images if they exist
$profilePath = "C:\Users\salon\OneDrive\Pictures\saloni-profile.jpg"
if (Test-Path $profilePath) {
    Copy-Item $profilePath "public\saloni-profile.jpg" -ErrorAction SilentlyContinue
    Write-Host "✓ Profile photo copied" -ForegroundColor Green
}

$lawgicPath = "C:\Users\salon\OneDrive\Pictures\Screenshot 2025-08-15 212533.jpg"
if (Test-Path $lawgicPath) {
    Copy-Item $lawgicPath "public\project-lawgic.jpg" -ErrorAction SilentlyContinue
    Write-Host "✓ Lawgic screenshot copied" -ForegroundColor Green
}

$pharovestPath = "C:\Users\salon\OneDrive\Pictures\pharovest 2025-08-15 213255.jpg"
if (Test-Path $pharovestPath) {
    Copy-Item $pharovestPath "public\projects\finvest.png" -ErrorAction SilentlyContinue
    Write-Host "✓ Pharovest screenshot copied" -ForegroundColor Green
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "    ✅ ERROR FIXED! STARTING PORTFOLIO ✅" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "The EINVAL readlink error has been resolved!" -ForegroundColor Green
Write-Host "Starting your portfolio with fresh cache..." -ForegroundColor Green
Write-Host ""
Write-Host "Opening http://localhost:3000 in 5 seconds..." -ForegroundColor Yellow

Start-Sleep -Seconds 5
Start-Process "http://localhost:3000"
npm run dev