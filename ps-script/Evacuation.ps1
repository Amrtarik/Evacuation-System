Set-Location -Path "C:\Program Files\Evacuation"
Start-Process -FilePath "C:\Program Files\Google\Chrome\Application\chrome.exe" -ArgumentList "127.0.0.1:3003/"
node server.js