@echo off
echo ========================================
echo Starting Local HTTP Server
echo ========================================
echo.
echo Server will start at: http://localhost:8080
echo Press Ctrl+C to stop the server
echo.
echo ========================================
echo.

REM Try Python 3
python -m http.server 8080 2>nul

REM If Python 3 fails, try Python 2
if errorlevel 1 (
    echo Python 3 not found, trying Python 2...
    python -m SimpleHTTPServer 8080 2>nul
)

REM If both fail
if errorlevel 1 (
    echo.
    echo ERROR: Python not found!
    echo.
    echo Please install Python from: https://www.python.org/downloads/
    echo Or use Node.js: npx http-server -p 8080
    echo.
    pause
)
