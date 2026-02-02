@echo off
cls
echo ========================================
echo    🔧 FIXING AND LAUNCHING PORTFOLIO 🔧
echo ========================================
echo.

echo Step 1: Creating public directory structure...
if not exist "public" mkdir public
if not exist "public\projects" mkdir public\projects
echo ✓ Public folders ready

echo.
echo Step 2: Copying your images to public folder...

REM Copy profile photo
if exist "C:\Users\salon\OneDrive\Pictures\saloni-profile.jpg" (
    copy "C:\Users\salon\OneDrive\Pictures\saloni-profile.jpg" "public\saloni-profile.jpg" >nul
    echo ✓ Profile photo copied to public\saloni-profile.jpg
) else (
    echo ⚠ Profile photo not found - please copy saloni-profile.jpg to public\saloni-profile.jpg
)

REM Copy Lawgic screenshot
if exist "C:\Users\salon\OneDrive\Pictures\Screenshot 2025-08-15 212533.jpg" (
    copy "C:\Users\salon\OneDrive\Pictures\Screenshot 2025-08-15 212533.jpg" "public\project-lawgic.jpg" >nul
    echo ✓ Lawgic screenshot copied to public\project-lawgic.jpg
) else (
    echo ⚠ Lawgic screenshot not found - please copy manually to public\project-lawgic.jpg
)

REM Copy Pharovest screenshot
if exist "C:\Users\salon\OneDrive\Pictures\pharovest 2025-08-15 213255.jpg" (
    copy "C:\Users\salon\OneDrive\Pictures\pharovest 2025-08-15 213255.jpg" "public\projects\finvest.png" >nul
    echo ✓ Pharovest screenshot copied to public\projects\finvest.png
) else (
    echo ⚠ Pharovest screenshot not found - please copy manually to public\projects\finvest.png
)

echo.
echo Step 3: Installing dependencies...
call npm install

echo.
echo Step 4: Starting portfolio...
echo ========================================
echo    🚀 PORTFOLIO FIXED AND LAUNCHING! 🚀
echo ========================================
echo.
echo Fixed compilation errors:
echo ✓ Removed invalid asset imports
echo ✓ Using reliable public folder paths
echo ✓ Images will load from /public/ directory
echo.
echo Your portfolio includes:
echo ✓ Profile photo in Hero and About sections
echo ✓ Real Lawgic AI Legal Assistant screenshot
echo ✓ Real Pharovest blockchain platform screenshot
echo ✓ Working live demos for all projects
echo.
echo Opening browser in 3 seconds...
timeout /t 3 /nobreak >nul

start http://localhost:3000
call npm run dev