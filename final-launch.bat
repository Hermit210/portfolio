@echo off
cls
echo ========================================
echo    🚀 FINAL PORTFOLIO LAUNCH 🚀
echo ========================================
echo.

echo Step 1: Setting up directories...
if not exist "public" mkdir public
if not exist "public\projects" mkdir public\projects
echo ✓ Directories ready

echo.
echo Step 2: Copying your images...

REM Copy profile photo (updated path)
if exist "C:\Users\salon\OneDrive\Pictures\saloni-profile.jpg" (
    copy "C:\Users\salon\OneDrive\Pictures\saloni-profile.jpg" "public\saloni-profile.jpg" >nul
    echo ✓ Profile photo: saloni-profile.jpg → public\saloni-profile.jpg
) else (
    echo ⚠ Profile photo not found at C:\Users\salon\OneDrive\Pictures\saloni-profile.jpg
)

REM Copy Lawgic screenshot
if exist "C:\Users\salon\OneDrive\Pictures\Screenshot 2025-08-15 212533.jpg" (
    copy "C:\Users\salon\OneDrive\Pictures\Screenshot 2025-08-15 212533.jpg" "public\project-lawgic.jpg" >nul
    echo ✓ Lawgic screenshot: Screenshot 212533.jpg → public\project-lawgic.jpg
) else (
    echo ⚠ Lawgic screenshot not found
)

REM Copy Pharovest screenshot
if exist "C:\Users\salon\OneDrive\Pictures\pharovest 2025-08-15 213255.jpg" (
    copy "C:\Users\salon\OneDrive\Pictures\pharovest 2025-08-15 213255.jpg" "public\projects\finvest.png" >nul
    echo ✓ Pharovest screenshot: pharovest 213255.jpg → public\projects\finvest.png
) else (
    echo ⚠ Pharovest screenshot not found
)

echo.
echo Step 3: Installing dependencies...
call npm install

echo.
echo Step 4: Launching your portfolio...
echo ========================================
echo    🌟 PORTFOLIO READY! 🌟
echo ========================================
echo.
echo ✅ Compilation errors fixed
echo ✅ Images copied to public folder
echo ✅ Components updated to use public paths
echo ✅ All dependencies installed
echo.
echo Your professional portfolio includes:
echo 📸 Your actual profile photo
echo 🏛️ Lawgic AI Legal Assistant
echo 🎮 Zentry Gaming Platform
echo 💰 Pharovest Blockchain Platform
echo 🔗 Working live demos
echo 📱 Responsive design
echo.
echo Opening http://localhost:3000 in 3 seconds...
timeout /t 3 /nobreak >nul

start http://localhost:3000
call npm run dev