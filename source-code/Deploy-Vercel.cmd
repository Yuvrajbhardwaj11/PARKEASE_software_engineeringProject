@echo off
cd /d "%~dp0"
node scripts\check-deployment.cjs
if errorlevel 1 goto finish
call npx.cmd vercel --prod
:finish
pause
