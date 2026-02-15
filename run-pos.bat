@echo off
cd /d "c:\Users\kce\Music\pos\pos-system"
echo [1/2] Nadiifinta system-ka...
taskkill /F /IM node.exe /T 2>nul
taskkill /F /IM electron.exe /T 2>nul

:: Clear the variable that kills Electron runtime
set ELECTRON_RUN_AS_NODE=

echo [2/2] Bilaabista POS System...
echo Fadlan sug waxyar...
start /b cmd /c "npm run dev-backend >nul 2>&1"
npm run electron:pos
