$portNumber = 3003

# Find the process running on the specified port
$process = Get-NetTCPConnection -LocalPort $portNumber -ErrorAction SilentlyContinue

if ($process) {
    # Stop the process using the PID
    Stop-Process -Id $process.OwningProcess -Force

    Write-Host "Server running on 127.0.0.1:$portNumber has been stopped."
} else {
    Write-Host "No server found running on 127.0.0.1:$portNumber."
}
