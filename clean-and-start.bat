@echo off
cls
echo ========================================
echo    🧹 CLEANING AND RESTARTING PORTFOLIO
echo ========================================
echo.

echo Step 1: Cleaning Next.js cache...
if exist ".next" (
    rmdir /s /q ".next"
    echo ✓ Removed .next cache folder
) else (
    echo ✓ .next folder already clean
)

if exist "node_modules\.cache" (
    rmdir /s /q "node_modules\.cache"
    echo ✓ Cleared node_modules cache
)

echo.
echo Step 2: Setting up directories...
if not exist "public" mkdir public
if not exist "public\projects" mkdir public\projects
echo ✓ Directories ready

echo.
echo Step 3: Copying your images...

REM Copy profile photo
if exist "C:\Users\salon\OneDrive\Pictures\saloni-profile.jpg" (
    copy "C:\Users\salon\OneDrive\Pictures\saloni-profile.jpg" "public\saloni-profile.jpg" >nul
    echo ✓ Profile photo copied
) else (
    echo ⚠ Profile photo not found
)

REM Copy Lawgic screenshot
if exist "C:\Users\salon\OneDrive\Pictures\Screenshot 2025-08-15 212533.jpg" (
    copy "C:\Users\salon\OneDrive\Pictures\Screenshot 2025-08-15 212533.jpg" "public\project-lawgic.jpg" >nul
    echo ✓ Lawgic screenshot copied
) else (
    echo ⚠ Lawgic screenshot not found
)

REM Copy Pharovest screenshot
if exist "C:\Users\salon\OneDrive\Pictures\pharovest 2025-08-15 213255.jpg" (
    copy "C:\Users\salon\OneDrive\Pictures\pharovest 2025-08-15 213255.jpg" "public\projects\finvest.png" >nul
    echo ✓ Pharovest screenshot copied
) else (
    echo ⚠ Pharovest screenshot not found
)

echo.
echo Step 4: Installing fresh dependencies...
call npm install

echo.
echo Step 5: Starting clean development server...
echo ========================================
echo    🚀 PORTFOLIO STARTING FRESH! 🚀
echo ========================================
echo.
echo ✅ Cache cleared
echo ✅ Images copied
echo ✅ Dependencies installed
echo ✅ Starting clean server
echo.
echo Opening http://localhost:3000 in 5 seconds...
timeout /t 5 /nobreak >nul

start http://localhost:3000
call npm run dev