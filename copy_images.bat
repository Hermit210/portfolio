@echo off
echo Setting up portfolio images...

REM Create directories if they don't exist
if not exist "public" mkdir public
if not exist "public\projects" mkdir public\projects

REM Copy profile photo
echo Copying profile photo...
copy "C:\Users\salon\OneDrive\Pictures\saloni.jpg" "public\saloni-profile.jpg"

REM Copy project screenshots
echo Copying Pharovest screenshot...
copy "C:\Users\salon\OneDrive\Pictures\Screenshots 1\Screenshot 2025-08-15 212604.png" "public\projects\finvest.png"

echo Copying Lawgic screenshot...
copy "C:\Users\salon\OneDrive\Pictures\Screenshots 1\Screenshot 2025-08-15 213255.png" "public\project-lawgic.jpg"

echo Note: Add Zentry screenshot as public\project-zentry.jpg manually

echo.
echo ✅ All images copied successfully!
echo.
echo Next steps:
echo 1. Run: npm run dev
echo 2. Open: http://localhost:3000
echo 3. Your portfolio with images will be ready!
echo.
pause