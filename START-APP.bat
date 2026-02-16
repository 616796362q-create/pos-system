@echo off
echo ========================================
echo     STARTING POS SYSTEM
echo ========================================
echo.

cd /d "c:\Users\kce\Music\pos\pos-system"

echo [1/3] Stopping old processes...
taskkill /F /IM node.exe /T >nul 2>&1
taskkill /F /IM electron.exe /T >nul 2>&1
timeout /t 2 >nul

echo [2/3] Starting Backend (Port 5000)...
start "POS Backend" cmd /k "cd backend && npm run dev"
timeout /t 5 >nul

echo [3/3] Starting Frontend (Port 3000)...
start "POS Frontend" cmd /k "cd frontend && npm run dev"
timeout /t 8 >nul

echo.
echo ========================================
echo     POS SYSTEM READY!
echo ========================================
echo.
echo Dashboard: http://localhost:3000/dashboard
echo POS Page:  http://localhost:3000/pos
echo.
echo Opening dashboard in browser...
timeout /t 2 >nul
where chrome >nul 2>&1 && start chrome --app=http://localhost:3000/dashboard --start-maximized && goto :browser_launched
where msedge >nul 2>&1 && start msedge --app=http://localhost:3000/dashboard --start-maximized && goto :browser_launched
start http://localhost:3000/dashboard
:browser_launched

echo.
echo App is running! Do NOT close this window.
echo Press any key to STOP the app...
pause >nul

taskkill /F /IM node.exe /T >nul 2>&1
echo.
echo POS System stopped.
timeout /t 2 >nul
