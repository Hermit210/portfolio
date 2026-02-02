@echo off
echo ========================================
echo    COPYING SALONI'S IMAGES
echo ========================================
echo.

REM Create directories if they don't exist
if not exist "public" mkdir public
if not exist "public\projects" mkdir public\projects

echo Copying your images...
echo.

REM Copy profile photo
echo 1. Copying profile photo...
copy "C:\Users\salon\OneDrive\Pictures\saloni.jpg" "public\saloni-profile.jpg"
if %errorlevel% == 0 (
    echo ✓ Profile photo copied successfully
) else (
    echo ⚠ Could not copy profile photo
)

REM Copy Lawgic screenshot
echo.
echo 2. Copying Lawgic screenshot...
copy "C:\Users\salon\OneDrive\Pictures\Screenshot 2025-08-15 212533.jpg" "public\project-lawgic.jpg"
if %errorlevel% == 0 (
    echo ✓ Lawgic screenshot copied successfully
) else (
    echo ⚠ Could not copy Lawgic screenshot
)

REM Copy Pharovest screenshot
echo.
echo 3. Copying Pharovest screenshot...
copy "C:\Users\salon\OneDrive\Pictures\pharovest 2025-08-15 213255.jpg" "public\projects\finvest.png"
if %errorlevel% == 0 (
    echo ✓ Pharovest screenshot copied successfully
) else (
    echo ⚠ Could not copy Pharovest screenshot
)

echo.
echo ========================================
echo    IMAGE SETUP COMPLETE!
echo ========================================
echo.
echo Your images are now in:
echo ✓ public\saloni-profile.jpg (Profile photo)
echo ✓ public\project-lawgic.jpg (Lawgic screenshot)
echo ✓ public\projects\finvest.png (Pharovest screenshot)
echo.
echo Next steps:
echo 1. Run: npm run dev
echo 2. Open: http://localhost:3000
echo 3. Your portfolio with images will be ready!
echo.
pause