@echo off
REM Setup script for AI Investor hackathon project (Windows)
REM Run: setup.bat

echo 🚀 Setting up AI Investor Project...

REM Backend setup
echo.
echo 📦 Setting up Backend...
cd backend

REM Create virtual environment
if not exist venv (
    echo Creating Python virtual environment...
    python -m venv venv
)

REM Activate venv
echo Activating virtual environment...
call venv\Scripts\activate.bat

REM Install dependencies
echo Installing Python dependencies...
pip install -r requirements.txt

REM Setup .env
if not exist .env (
    echo Creating .env file...
    copy .env.example .env
    echo ⚠️  Please edit backend\.env with your API keys
)

cd ..

REM Frontend setup
echo.
echo 📦 Setting up Frontend...
cd frontend

REM Install Node dependencies
if not exist node_modules (
    echo Installing Node packages...
    npm install
)

REM Setup .env.local
if not exist .env.local (
    echo Creating .env.local file...
    (
        echo NEXT_PUBLIC_API_URL=http://localhost:8000
    ) > .env.local
    echo ✓ .env.local created
)

cd ..

echo.
echo ✅ Setup complete!
echo.
echo Next steps:
echo 1. Edit backend\.env with your API keys (optional for demo mode)
echo 2. Start backend: cd backend ^&^& python main.py
echo 3. Start frontend: cd frontend ^&^& npm run dev
echo 4. Open http://localhost:3000
echo.
echo Happy coding! 🚀
