@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo [probe_stdict.py] 실행 중...
where py >nul 2>nul
if %errorlevel%==0 (
  py -3 probe_stdict.py
) else (
  python probe_stdict.py
)
echo.
echo 종료 코드: %errorlevel%
pause
