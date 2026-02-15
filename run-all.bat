@echo off
title Supermarket POS System - Startup
set "ELECTRON_RUN_AS_NODE="
color 0b
echo ==========================================
echo Starting Supermarket POS System...
echo ==========================================

:: Check directories
if not exist backend (
    echo [ERROR] Backend folder not found!
    pause
    exit /b
)
if not exist frontend (
    echo [ERROR] Frontend folder not found!
    pause
    exit /b
)

:: Start Backend
echo [1/2] Starting Backend Service (Port 5000)...
start "POS Backend" cmd /k "cd backend && npm run dev"

:: Wait a moment
timeout /t 3 /nobreak > nul

:: Start Frontend
echo [2/2] Starting Frontend Service (Port 3000)...
start "POS Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo ==========================================
echo BOODSIII SYSTEM IS LIVE!
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo ==========================================
echo.
echo Please leave these windows open to keep the system running.
pause
