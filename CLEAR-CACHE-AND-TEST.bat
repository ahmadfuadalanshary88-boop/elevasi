@echo off
echo ============================================
echo  CLEAR CACHE AND START TESTING
echo ============================================
echo.
echo Step 1: Killing all Chrome/Edge processes...
taskkill /F /IM chrome.exe 2>nul
taskkill /F /IM msedge.exe 2>nul
taskkill /F /IM firefox.exe 2>nul
echo.
echo Step 2: Starting HTTP Server...
echo.
echo Server URL: http://localhost:8080
echo.
echo IMPORTANT STEPS:
echo 1. Open browser in INCOGNITO/PRIVATE mode
echo 2. Go to: http://localhost:8080
echo 3. Press Ctrl+Shift+R for hard refresh
echo 4. Open Console (F12)
echo 5. Test Kabupaten Batang
echo.
echo Press Ctrl+C to stop server
echo.
cd /d "%~dp0"
python -m http.server 8080
pause
