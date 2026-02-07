@echo off
cd /d "%~dp0"
echo Starting restaurant website...
echo.

REM Try npx serve first (works without Python)
where npx >nul 2>nul
if %errorlevel% equ 0 (
  echo Server running at:  http://localhost:8080
  echo Open this address in your browser. Closing this window will stop the server.
  echo.
  start "" "http://localhost:8080"
  npx --yes serve -l 8080
  goto :eof
)

REM Fallback to Python
where python >nul 2>nul
if %errorlevel% equ 0 (
  echo Server running at:  http://localhost:8080
  echo Open this address in your browser. Press Ctrl+C to stop.
  echo.
  start "" "http://localhost:8080"
  python -m http.server 8080
  goto :eof
)

echo Error: Need Node.js (npx) or Python to run the server.
echo Install Node from https://nodejs.org or Python from https://python.org
echo.
echo You can also try opening index.html directly in your browser.
pause
