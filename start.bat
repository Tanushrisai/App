@echo off
echo ╔══════════════════════════════════════╗
echo ║      ShopElite E-Commerce Setup      ║
echo ╚══════════════════════════════════════╝

where node >nul 2>&1
if %errorlevel% neq 0 (
  echo ERROR: Node.js not found. Install from https://nodejs.org
  pause
  exit /b 1
)

cd /d "%~dp0backend"

if not exist "node_modules" (
  echo Installing dependencies...
  npm install
)

if "%1"=="--seed" (
  echo Seeding database...
  node seed.js
)

echo.
echo Starting API server on http://localhost:5000
echo Open frontend\public\index.html in your browser
echo Press Ctrl+C to stop
echo.
node server.js
