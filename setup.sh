#!/bin/bash

# Setup script for AI Investor hackathon project
# Run: bash setup.sh

echo "🚀 Setting up AI Investor Project..."

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Backend setup
echo
echo -e "${YELLOW}📦 Setting up Backend...${NC}"
cd backend

# Create virtual environment
if [ ! -d "venv" ]; then
    echo "Creating Python virtual environment..."
    python3 -m venv venv
fi

# Activate venv
echo "Activating virtual environment..."
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
echo "Installing Python dependencies..."
pip install -r requirements.txt

# Setup .env
if [ ! -f ".env" ]; then
    echo "Creating .env file..."
    cp .env.example .env
    echo -e "${YELLOW}⚠️  Please edit backend/.env with your API keys${NC}"
fi

cd ..

# Frontend setup
echo
echo -e "${YELLOW}📦 Setting up Frontend...${NC}"
cd frontend

# Install Node dependencies
if [ ! -d "node_modules" ]; then
    echo "Installing Node packages..."
    npm install
fi

# Setup .env.local if needed
if [ ! -f ".env.local" ]; then
    echo "Creating .env.local file..."
    cat > .env.local << EOF
NEXT_PUBLIC_API_URL=http://localhost:8000
EOF
    echo -e "${GREEN}✓ .env.local created${NC}"
fi

cd ..

echo
echo -e "${GREEN}✅ Setup complete!${NC}"
echo
echo -e "${YELLOW}Next steps:${NC}"
echo "1. Edit backend/.env with your API keys (optional for demo mode)"
echo "2. Start backend: cd backend && python main.py"
echo "3. Start frontend: cd frontend && npm run dev"
echo "4. Open http://localhost:3000"
echo
echo "Happy coding! 🚀"
