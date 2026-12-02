@echo off
title JUST FOR YOU - Local Server
cd /d "%~dp0"
echo.
echo  ==========================================
echo       JUST FOR YOU - PHASE 1
echo  ==========================================
echo.
where python >nul 2>nul
if %errorlevel%==0 (
  echo Server starting at http://localhost:8000
  echo Keep this window open while using the website.
  echo Press Ctrl+C to stop the server.
  echo.
  start "" http://localhost:8000
  python -m http.server 8000
  pause
  exit /b
)
where py >nul 2>nul
if %errorlevel%==0 (
  echo Server starting at http://localhost:8000
  start "" http://localhost:8000
  py -m http.server 8000
  pause
  exit /b
)
echo Python was not found.
echo Install Python 3 from https://www.python.org/downloads/
echo During installation, enable "Add Python to PATH".
echo Or open index.html directly in your browser.
pause
