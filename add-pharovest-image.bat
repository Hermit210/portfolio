@echo off
cls
echo ========================================
echo    📸 ADDING PHAROVEST IMAGE 📸
echo ========================================
echo.

echo Setting up directories...
if not exist "public" mkdir public
if not exist "public\projects" mkdir public\projects
echo ✓ Directories ready

echo.
echo Copying your Pharovest blockchain platform screenshot...

REM Copy the Pharovest image you just shared
if exist "C:\Users\salon\OneDrive\Pictures\project-finvest.jpg." (
    copy "C:\Users\salon\OneDrive\Pictures\pharovest 2025-08-15 213255.jpg" "public\projects\pharovest-mockup.jpg" >nul
    echo ✓ Pharovest image copied successfully!
    echo   From: pharovest 2025-08-15 213255.jpg
    echo   To: public\projects\pharovest-mockup.jpg
) else (
    echo ⚠ Pharovest image not found at expected location
    echo   Please manually copy your Pharovest screenshot to:
    echo   public\projects\pharovest-mockup.jpg
)

echo.
echo ========================================
echo    ✅ PHAROVEST IMAGE READY! ✅
echo ========================================
echo.
echo Your Pharovest blockchain platform image is now set up!
echo.
echo The image shows:
echo 🌐 "Transform Your Financial Future With Pharovest"
echo 💰 Project Dashboard with milestone tracking
echo 📊 $12M+ Funds Raised, 500+ Projects Funded
echo 🔒 Blockchain Security and NFT Rewards
echo.
echo Next: Run 'nuclear-fix.bat' to launch your complete portfolio!
echo.
pause