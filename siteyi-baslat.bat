@echo off
title ITU Matrix - site
cd /d "%~dp0"
if not exist node_modules (
  echo Paketler kuruluyor...
  call npm install
)
start "" http://localhost:3000
echo Site baslatiliyor. Kapatmak icin bu pencereyi kapatin.
call npm run dev
pause
