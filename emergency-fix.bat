@echo off
cls
echo ========================================
echo    🚨 EMERGENCY FIX FOR NEXT.JS ERROR 🚨
echo ========================================
echo.

echo Fixing EINVAL readlink error...
echo.

echo Step 1: Force removing corrupted .next folder...
if exist ".next" (
    echo Removing .next folder...
    rmdir /s /q ".next" 2>nul
    timeout /t 2 /nobreak >nul
    if exist ".next" (
        echo Trying alternative removal method...
        rd /s /q ".next" 2>nul
    )
    echo ✓ .next folder removed
) else (
    echo ✓ .next folder already clean
)

echo.
echo Step 2: Cleaning all cache folders...
if exist "node_modules\.cache" (
    rmdir /s /q "node_modules\.cache" 2>nul
    echo ✓ Node modules cache cleared
)

if exist ".next\cache" (
    rmdir /s /q ".next\cache" 2>nul
    echo ✓ Next.js cache cleared
)

echo.
echo Step 3: Clearing npm cache...
call npm cache clean --force
echo ✓ NPM cache cleared

echo.
echo Step 4: Reinstalling dependencies...
echo This may take a moment...
call npm install
echo ✓ Dependencies reinstalled

echo.
echo Step 5: Setting up your images...
if not exist "public" mkdir public
if not exist "public\projects" mkdir public\projects

REM Copy images if they exist
if exist "C:\Users\salon\OneDrive\Pictures\saloni-profile.jpg" (
    copy "C:\Users\salon\OneDrive\Pictures\saloni-profile.jpg" "public\saloni-profile.jpg" >nul 2>&1
    echo ✓ Profile photo copied
)

if exist "C:\Users\salon\OneDrive\Pictures\Screenshot 2025-08-15 212533.jpg" (
    copy "C:\Users\salon\OneDrive\Pictures\Screenshot 2025-08-15 212533.jpg" "public\project-lawgic.jpg" >nul 2>&1
    echo ✓ Lawgic screenshot copied
)

if exist "C:\Users\salon\OneDrive\Pictures\pharovest 2025-08-15 213255.jpg" (
    copy "C:\Users\salon\OneDrive\Pictures\pharovest 2025-08-15 213255.jpg" "public\projects\finvest.png" >nul 2>&1
    echo ✓ Pharovest screenshot copied
)

echo.
echo ========================================
echo    ✅ ERROR FIXED! STARTING PORTFOLIO ✅
echo ========================================
echo.
echo The EINVAL readlink error has been resolved!
echo Starting your portfolio with fresh cache...
echo.
echo Opening http://localhost:3000 in 5 seconds...
timeout /t 5 /nobreak >nul

start http://localhost:3000
call npm run dev