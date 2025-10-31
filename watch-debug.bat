@echo off
REM Watch debug log in real-time
REM Usage: watch-debug.bat

echo Watching debug.log for changes...
echo Press Ctrl+C to stop
echo.

if not exist debug.log (
    type nul > debug.log
    echo Created debug.log
)

powershell -Command "Get-Content debug.log -Wait -Tail 20"
