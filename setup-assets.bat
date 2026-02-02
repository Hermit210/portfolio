@echo off
cls
echo ========================================
echo    🖼️ ASSETS-BASED IMAGE SETUP 🖼️
echo ========================================
echo.

echo Creating src/assets directory structure...
if not exist "src" mkdir src
if not exist "src\assets" mkdir src\assets
echo ✓ Assets folder ready

echo.
echo Copying your images to src/assets/...

REM Copy profile photo
if exist "C:\Users\salon\OneDrive\Pictures\saloni.jpg" (
    copy "C:\Users\salon\OneDrive\Pictures\saloni.jpg" "src\assets\saloni-profile.jpg" >nul
    echo ✓ Profile photo: saloni.jpg → src/assets/saloni-profile.jpg
) else (
    echo ⚠ Profile photo not found - please copy manually to src/assets/saloni-profile.jpg
)

REM Copy Lawgic screenshot
if exist "C:\Users\salon\OneDrive\Pictures\Screenshot 2025-08-15 212533.jpg" (
    copy "C:\Users\salon\OneDrive\Pictures\Screenshot 2025-08-15 212533.jpg" "src\assets\project-lawgic.jpg" >nul
    echo ✓ Lawgic screenshot: Screenshot 212533.jpg → src/assets/project-lawgic.jpg
) else (
    echo ⚠ Lawgic screenshot not found - please copy manually to src/assets/project-lawgic.jpg
)

REM Copy Pharovest screenshot
if exist "C:\Users\salon\OneDrive\Pictures\pharovest 2025-08-15 213255.jpg" (
    copy "C:\Users\salon\OneDrive\Pictures\pharovest 2025-08-15 213255.jpg" "src\assets\finvest.png" >nul
    echo ✓ Pharovest screenshot: pharovest 213255.jpg → src/assets/finvest.png
) else (
    echo ⚠ Pharovest screenshot not found - please copy manually to src/assets/finvest.png
)

echo.
echo Installing dependencies...
call npm install

echo.
echo ========================================
echo    🚀 LAUNCHING PORTFOLIO 🚀
echo ========================================
echo.
echo Your portfolio now uses reliable asset imports:
echo ✓ Hero: import profilePic from '../src/assets/saloni-profile.jpg'
echo ✓ About: import profilePic from '../src/assets/saloni-profile.jpg'
echo ✓ Projects: import lawgicImage from '../src/assets/project-lawgic.jpg'
echo ✓ Projects: import pharovestImage from '../src/assets/finvest.png'
echo.
echo Opening browser in 3 seconds...
timeout /t 3 /nobreak >nul

start http://localhost:3000
call npm run dev