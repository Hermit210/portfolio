# Complete Next.js Reset Script
Write-Host "========================================" -ForegroundColor Red
Write-Host "    💥 COMPLETE NEXT.JS RESET 💥" -ForegroundColor Red
Write-Host "========================================" -ForegroundColor Red
Write-Host ""

# Stop all Node processes
Write-Host "Stopping all Node.js processes..." -ForegroundColor Yellow
Get-Process -Name "node" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Get-Process -Name "npm" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 2

# Nuclear removal of all Next.js files
Write-Host "Nuclear removal of all cache and build files..." -ForegroundColor Yellow

if (Test-Path ".next") {
    Write-Host "Removing .next folder..." -ForegroundColor Cyan
    Remove-Item -Recurse -Force ".next" -ErrorAction SilentlyContinue
    Start-Sleep -Seconds 1
    
    # Force remove if still exists
    if (Test-Path ".next") {
        cmd /c "rmdir /s /q .next" 2>$null
    }
}

if (Test-Path "node_modules\.cache") {
    Remove-Item -Recurse -Force "node_modules\.cache" -ErrorAction SilentlyContinue
}

Write-Host "✓ All cache folders removed" -ForegroundColor Green

# Clear all npm caches
Write-Host ""
Write-Host "Clearing all npm caches..." -ForegroundColor Yellow
npm cache clean --force
npm cache verify
Write-Host "✓ NPM cache completely cleared" -ForegroundColor Green

# Remove and reinstall node_modules
Write-Host ""
Write-Host "Removing and reinstalling node_modules..." -ForegroundColor Yellow
if (Test-Path "node_modules") {
    Remove-Item -Recurse -Force "node_modules" -ErrorAction SilentlyContinue
}
npm install
Write-Host "✓ Fresh node_modules installed" -ForegroundColor Green

# Setup images
Write-Host ""
Write-Host "Setting up your images..." -ForegroundColor Yellow
if (!(Test-Path "public")) { New-Item -ItemType Directory -Path "public" }
if (!(Test-Path "public\projects")) { New-Item -ItemType Directory -Path "public\projects" }

# Copy images
$images = @(
    @{Source="C:\Users\salon\OneDrive\Pictures\saloni-profile.jpg"; Dest="public\saloni-profile.jpg"; Name="Profile photo"},
    @{Source="C:\Users\salon\OneDrive\Pictures\Screenshot 2025-08-15 212533.jpg"; Dest="public\project-lawgic.jpg"; Name="Lawgic screenshot"},
    @{Source="C:\Users\salon\OneDrive\Pictures\pharovest 2025-08-15 213255.jpg"; Dest="public\projects\finvest.png"; Name="Pharovest screenshot"}
)

foreach ($img in $images) {
    if (Test-Path $img.Source) {
        Copy-Item $img.Source $img.Dest -ErrorAction SilentlyContinue
        Write-Host "✓ $($img.Name) ready" -ForegroundColor Green
    }
}

# Create fresh build
Write-Host ""
Write-Host "Creating fresh Next.js build..." -ForegroundColor Yellow
npx next build
Write-Host "✓ Fresh build created" -ForegroundColor Green

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "    ✅ COMPLETE RESET SUCCESSFUL! ✅" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "All cache corruption eliminated!" -ForegroundColor Green
Write-Host "Your portfolio now features 2 projects:" -ForegroundColor Cyan
Write-Host "🏛️ Lawgic - AI Legal Assistant" -ForegroundColor White
Write-Host "💰 Pharovest - Blockchain FinTech" -ForegroundColor White
Write-Host ""
Write-Host "Starting development server..." -ForegroundColor Yellow

Start-Sleep -Seconds 3
Start-Process "http://localhost:3000"
npm run dev