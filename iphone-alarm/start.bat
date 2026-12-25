@echo off
chcp 65001 >nul
cd /d "%~dp0"
set PY=py -3
where py >nul 2>nul || set PY=python
if not exist geheim.json (
  %PY% ebay_alarm.py einrichten
) else (
  %PY% ebay_alarm.py
)
pause
