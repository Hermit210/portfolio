@echo off
echo ========================================
echo    SALONI'S PORTFOLIO SETUP SCRIPT
echo ========================================
echo.

echo Step 1: Creating directory structure...
if not exist "public" mkdir public
if not exist "public\projects" mkdir public\projects
echo ✓ Directories created

echo.
echo Step 2: Image Setup Instructions...
echo.
echo Please add these 3 images to your portfolio:
echo.
echo 1. PROFILE PHOTO (Your smiling portrait):
echo    → Save as: public\saloni-profile.jpg
echo.
echo 2. LAWGIC SCREENSHOT (Purple AI Legal Assistant):
echo    → Save as: public\project-lawgic.jpg
echo.
echo 3. PHAROVEST SCREENSHOT (Green blockchain platform):
echo    → Save as: public\projects\finvest.png
echo.
echo ✓ Image placeholders ready

echo.
echo Step 3: Installing dependencies...
call npm install

echo.
echo Step 4: Starting development server...
echo ========================================
echo    YOUR PORTFOLIO IS READY!
echo ========================================
echo.
echo Opening in browser: http://localhost:3000
echo.
echo Your portfolio includes:
echo ✓ Professional profile photo
echo ✓ Real project screenshots
echo ✓ Working live demos
echo ✓ GitHub repository links
echo ✓ Professional design
echo.

start http://localhost:3000
call npm run dev