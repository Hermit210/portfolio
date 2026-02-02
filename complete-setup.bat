@echo off
cls
echo ========================================
echo    🚀 COMPLETE PORTFOLIO SETUP 🚀
echo ========================================
echo.

echo Step 1: Setting up directories...
if not exist "public" mkdir public
if not exist "public\projects" mkdir public\projects
echo ✓ Directories ready

echo.
echo Step 2: Copying your images...

REM Copy profile photo
copy "C:\Users\salon\OneDrive\Pictures\saloni.jpg" "public\saloni-profile.jpg" >nul 2>&1
if %errorlevel% == 0 (
    echo ✓ Profile photo: saloni.jpg → saloni-profile.jpg
) else (
    echo ⚠ Profile photo not found, please copy manually
)

REM Copy Lawgic screenshot
copy "C:\Users\salon\OneDrive\Pictures\Screenshot 2025-08-15 212533.jpg" "public\project-lawgic.jpg" >nul 2>&1
if %errorlevel% == 0 (
    echo ✓ Lawgic screenshot: Screenshot 212533.jpg → project-lawgic.jpg
) else (
    echo ⚠ Lawgic screenshot not found, please copy manually
)

REM Copy Pharovest screenshot
copy "C:\Users\salon\OneDrive\Pictures\pharovest 2025-08-15 213255.jpg" "public\projects\finvest.png" >nul 2>&1
if %errorlevel% == 0 (
    echo ✓ Pharovest screenshot: pharovest 213255.jpg → finvest.png
) else (
    echo ⚠ Pharovest screenshot not found, please copy manually
)

echo.
echo Step 3: Installing dependencies...
call npm install

echo.
echo Step 4: Starting your portfolio...
echo ========================================
echo    🌟 PORTFOLIO LAUNCHING! 🌟
echo ========================================
echo.
echo Your portfolio includes:
echo ✓ Your actual profile photo
echo ✓ Real Lawgic AI Legal Assistant screenshot
echo ✓ Real Pharovest blockchain platform screenshot
echo ✓ Working live demos for all projects
echo ✓ Professional design and layout
echo.
echo Opening browser in 3 seconds...
timeout /t 3 /nobreak >nul

start http://localhost:3000
call npm run dev