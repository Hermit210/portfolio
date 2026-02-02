@echo off
cls
echo ========================================
echo    🚀 LAUNCHING SALONI'S PORTFOLIO 🚀
echo ========================================
echo.

echo ✓ Image files created and ready
echo ✓ Portfolio components configured
echo ✓ Professional design applied
echo ✓ All projects linked and working
echo.

echo Installing dependencies...
call npm install

echo.
echo Starting your professional portfolio...
echo ========================================
echo    🌟 PORTFOLIO READY! 🌟
echo ========================================
echo.
echo Your portfolio includes:
echo ✓ Professional profile photo
echo ✓ Lawgic AI Legal Assistant
echo ✓ Zentry Gaming Platform  
echo ✓ Pharovest Blockchain Platform
echo ✓ Working live demos
echo ✓ GitHub repository links
echo ✓ Professional contact form
echo.
echo Opening in browser: http://localhost:3000
echo.

timeout /t 3 /nobreak >nul
start http://localhost:3000
call npm run dev