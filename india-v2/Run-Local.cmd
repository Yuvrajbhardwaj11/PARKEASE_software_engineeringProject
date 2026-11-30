@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
 echo Node.js is missing. Install Node.js 22 and try again.
 pause
 exit /b 1
)
node scripts\run-local.cjs
if errorlevel 1 (
 echo.
 echo Copy the STARTUP ERROR shown above and send it in the chat.
)
pause
