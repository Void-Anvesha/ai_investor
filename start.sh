#!/bin/bash

# Quick start script - runs both backend and frontend

echo "🚀 Starting AI Investor Project..."

# Start backend in background
echo "Starting backend..."
cd backend
source venv/bin/activate  # On Windows: venv\Scripts\activate
python main.py &
BACKEND_PID=$!

cd ..

# Wait for backend to start
sleep 3

# Start frontend
echo "Starting frontend..."
cd frontend
npm run dev &
FRONTEND_PID=$!

cd ..

echo
echo "✅ Both services started!"
echo "🌐 Frontend: http://localhost:3000"
echo "📚 Backend API Docs: http://localhost:8000/docs"
echo
echo "Press Ctrl+C to stop services."

wait $BACKEND_PID $FRONTEND_PID
