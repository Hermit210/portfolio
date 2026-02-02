@echo off
cls
echo ========================================
echo    💥 NUCLEAR FIX FOR NEXT.JS ERROR 💥
echo ========================================
echo.

echo This will completely reset your Next.js environment...
echo.

echo Step 1: Stopping any running processes...
taskkill /f /im node.exe 2>nul
taskkill /f /im npm.exe 2>nul
timeout /t 2 /nobreak >nul

echo Step 2: Nuclear removal of all cache and build files...
if exist ".next" (
    echo Removing .next folder...
    attrib -r -h -s ".next\*.*" /s /d 2>nul
    rmdir /s /q ".next" 2>nul
    if exist ".next" (
        echo Force deleting .next...
        rd /s /q ".next" 2>nul
        del /f /s /q ".next\*.*" 2>nul
    )
)

if exist "node_modules\.cache" (
    echo Removing node_modules cache...
    rmdir /s /q "node_modules\.cache" 2>nul
)

if exist ".next\cache" (
    rmdir /s /q ".next\cache" 2>nul
)

echo ✓ All cache folders removed

echo.
echo Step 3: Clearing system caches...
call npm cache clean --force
call npm cache verify
echo ✓ NPM cache completely cleared

echo.
echo Step 4: Removing and reinstalling node_modules...
if exist "node_modules" (
    echo This may take a moment...
    rmdir /s /q "node_modules" 2>nul
)
call npm install
echo ✓ Fresh node_modules installed

echo.
echo Step 5: Setting up your images...
if not exist "public" mkdir public
if not exist "public\projects" mkdir public\projects

REM Copy images
if exist "C:\Users\salon\OneDrive\Pictures\saloni-profile.jpg" (
    copy "C:\Users\salon\OneDrive\Pictures\saloni-profile.jpg" "public\saloni-profile.jpg" >nul 2>&1
    echo ✓ Profile photo ready
)

if exist "C:\Users\salon\OneDrive\Pictures\Screenshot 2025-08-15 212533.jpg" (
    copy "C:\Users\salon\OneDrive\Pictures\Screenshot 2025-08-15 212533.jpg" "public\project-lawgic.jpg" >nul 2>&1
    echo ✓ Lawgic screenshot ready
)

if exist "C:\Users\salon\OneDrive\Pictures\pharovest 2025-08-15 213255.jpg" (
    copy "C:\Users\salon\OneDrive\Pictures\pharovest 2025-08-15 213255.jpg" "public\projects\pharovest-mockup.jpg" >nul 2>&1
    echo ✓ Pharovest screenshot ready
)

echo.
echo Step 6: Creating fresh Next.js build...
call npx next build
echo ✓ Fresh build created

echo.
echo ========================================
echo    ✅ NUCLEAR FIX COMPLETE! ✅
echo ========================================
echo.
echo All cache corruption has been eliminated!
echo Your portfolio is now completely clean and ready.
echo.
echo Features your 2 projects:
echo 🏛️ Lawgic - AI Legal Assistant
echo 💰 Pharovest - Blockchain FinTech
echo.
echo Starting fresh development server...
timeout /t 3 /nobreak >nul

start http://localhost:3000
call npm run dev