# Quick Start Script for RAG Application

Write-Host "🚀 Starting RAG Document Q&A Application..." -ForegroundColor Cyan
Write-Host ""

# Check if .env file exists in backend
if (-not (Test-Path ".\backend\.env")) {
    Write-Host "⚠️  .env file not found in backend directory" -ForegroundColor Yellow
    Write-Host "Creating .env from .env.example..." -ForegroundColor Yellow
    Copy-Item ".\backend\.env.example" ".\backend\.env"
    Write-Host ""
    Write-Host "❗ IMPORTANT: Please edit backend\.env and add your GOOGLE_API_KEY" -ForegroundColor Red
    Write-Host "Get your API key from: https://makersuite.google.com/app/apikey" -ForegroundColor Yellow
    Write-Host ""
    $continue = Read-Host "Press Enter after you've added your API key (or type 'skip' to continue anyway)"
    if ($continue -eq 'skip') {
        Write-Host "⚠️  Continuing without API key - backend may fail" -ForegroundColor Yellow
    }
}

Write-Host ""
Write-Host "📦 Installing dependencies..." -ForegroundColor Cyan
Write-Host ""

# Install backend dependencies
Write-Host "Installing Python dependencies..." -ForegroundColor Yellow
Set-Location backend
if (Test-Path "venv") {
    Write-Host "Virtual environment already exists, activating..." -ForegroundColor Green
    .\venv\Scripts\Activate.ps1
} else {
    Write-Host "Creating virtual environment..." -ForegroundColor Yellow
    python -m venv venv
    .\venv\Scripts\Activate.ps1
}
pip install -r requirements.txt
Set-Location ..

Write-Host ""

# Install frontend dependencies
Write-Host "Installing Node.js dependencies..." -ForegroundColor Yellow
Set-Location frontend
if (-not (Test-Path "node_modules")) {
    npm install
} else {
    Write-Host "Node modules already installed" -ForegroundColor Green
}
Set-Location ..

Write-Host ""
Write-Host "✅ Dependencies installed successfully!" -ForegroundColor Green
Write-Host ""

# Start services
Write-Host "🚀 Starting services..." -ForegroundColor Cyan
Write-Host ""

# Start backend in new window
Write-Host "Starting backend server on port 8000..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\backend'; .\venv\Scripts\Activate.ps1; python api_server.py"

# Wait a bit for backend to start
Start-Sleep -Seconds 3

# Start frontend in new window
Write-Host "Starting frontend server on port 5173..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\frontend'; npm run dev"

Write-Host ""
Write-Host "✅ Services started!" -ForegroundColor Green
Write-Host ""
Write-Host "📊 Access the application:" -ForegroundColor Cyan
Write-Host "   Frontend: http://localhost:5173" -ForegroundColor White
Write-Host "   Backend:  http://localhost:8000" -ForegroundColor White
Write-Host "   API Docs: http://localhost:8000/docs" -ForegroundColor White
Write-Host ""
Write-Host "Press any key to open the application in your browser..." -ForegroundColor Yellow
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

Start-Process "http://localhost:5173"

Write-Host ""
Write-Host "🎉 Application is running! Check the new terminal windows." -ForegroundColor Green
Write-Host "To stop the application, close the terminal windows or press Ctrl+C in each." -ForegroundColor Yellow
