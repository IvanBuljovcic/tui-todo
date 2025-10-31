# Watch debug log in real-time
# Usage: .\watch-debug.ps1

$logFile = Join-Path $PSScriptRoot "debug.log"

Write-Host "Watching debug.log for changes..." -ForegroundColor Green
Write-Host "Press Ctrl+C to stop" -ForegroundColor Yellow
Write-Host ""

# Create the file if it doesn't exist
if (-not (Test-Path $logFile)) {
    New-Item -Path $logFile -ItemType File -Force | Out-Null
    Write-Host "Created debug.log" -ForegroundColor Cyan
}

# Watch the file
Get-Content $logFile -Wait -Tail 20
