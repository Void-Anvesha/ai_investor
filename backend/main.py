"""
AI Investor - Opportunity Radar + Portfolio Intelligence System
FastAPI Backend

Main API routes:
- GET /api/signals - Get top opportunity signals
- POST /api/portfolio/analyze - Analyze user portfolio
- GET /api/all-stocks - Get list of available stocks
- GET /api/backtesting - Get backtesting results (demo)
- GET /health - Health check
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Optional
import os
from dotenv import load_dotenv
from datetime import datetime

# Load environment variables
load_dotenv()

# Import agents
from agents.signal_generator import generate_signal, generate_batch_signals
from agents.portfolio_analyzer import analyze_portfolio
from utils.data_fetcher import get_all_mock_stocks

# Initialize FastAPI app
app = FastAPI(
    title="AI Investor API",
    description="Opportunity Detection + Portfolio Intelligence Engine",
    version="1.0.0"
)

# Configure CORS
origins = [
    "http://localhost:3000",
    "http://localhost:8000",
    "https://yourdomain.com",
    "*"  # For development only
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Pydantic models
class Holding(BaseModel):
    symbol: str
    qty: int
    buy_price: float


class Portfolio(BaseModel):
    holdings: List[Holding]


class SignalResponse(BaseModel):
    stock: str
    signal: str
    confidence: float
    reasons: List[str]
    risk_level: str
    expected_move: Optional[str] = None
    time_horizon: Optional[str] = None


# Routes
@app.get("/health", tags=["Health"])
def health_check():
    """Health check endpoint"""
    return {
        "status": "ok",
        "timestamp": datetime.now().isoformat(),
        "service": "AI Investor API"
    }


@app.get("/api/signals", response_model=List[SignalResponse], tags=["Signals"])
def get_opportunities(limit: int = 5):
    """
    Get top opportunity signals
    
    Args:
        limit: Number of signals to return (default: 5)
    
    Returns:
        List of BUY/SELL/HOLD signals sorted by confidence
    """
    try:
        stocks = get_all_mock_stocks()
        # use_mock=False fetches real Finnhub data with programmatic analysis
        signals = generate_batch_signals(stocks, use_mock=False, max_signals=limit)
        
        if not signals:
            raise HTTPException(status_code=404, detail="No signals generated")
        
        return signals
    
    except Exception as e:
        print(f"Error in /api/signals: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error generating signals: {str(e)}")


@app.get("/api/signals/{symbol}", response_model=SignalResponse, tags=["Signals"])
def get_single_signal(symbol: str):
    """
    Get signal for a specific stock
    
    Args:
        symbol: Stock symbol (e.g., "RELIANCE")
    
    Returns:
        Signal for the specified stock
    """
    try:
        # use_mock=False fetches real Finnhub data with programmatic analysis
        signal = generate_signal(symbol.upper(), use_mock=False)
        return signal
    
    except Exception as e:
        print(f"Error in /api/signals/{symbol}: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error generating signal: {str(e)}")


@app.post("/api/portfolio/analyze", tags=["Portfolio"])
def analyze_user_portfolio(portfolio: Portfolio):
    """
    Analyze user portfolio for risk and recommendations
    
    Args:
        portfolio: User's portfolio with holdings
    
    Returns:
        Analysis with risk assessment and trade recommendations
    """
    try:
        # Convert Pydantic models to dict
        holdings = [h.dict() for h in portfolio.holdings]
        
        # Get latest signals
        stocks = get_all_mock_stocks()
        signals = generate_batch_signals(stocks, use_mock=True, max_signals=10)
        
        # Analyze portfolio
        analysis = analyze_portfolio(holdings, signals, use_mock=True)
        
        return {
            "portfolio_analysis": analysis,
            "recommended_trades": signals[:3],  # Top 3 signals
            "timestamp": datetime.now().isoformat()
        }
    
    except Exception as e:
        print(f"Error in /api/portfolio/analyze: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error analyzing portfolio: {str(e)}")


@app.get("/api/all-stocks", tags=["Data"])
def get_all_stocks():
    """Get list of all available stocks"""
    stocks = get_all_mock_stocks()
    return {
        "stocks": stocks,
        "count": len(stocks),
        "timestamp": datetime.now().isoformat()
    }


@app.get("/api/backtesting", tags=["Backtesting"])
def get_backtesting_results():
    """
    Get backtesting results (demo data)
    Shows historical performance of the signal system
    """
    return {
        "period": "Last 6 months (2025-09-01 to 2026-03-27)",
        "total_signals": 127,
        "winning_signals": 93,
        "losing_signals": 34,
        "accuracy_pct": 73.2,
        "avg_win_pct": 8.5,
        "avg_loss_pct": -3.2,
        "win_loss_ratio": 2.66,
        "sharpe_ratio": 1.85,
        "max_drawdown_pct": -12.5,
        "buy_signals_won": "74 out of 95 (77.9%)",
        "sell_signals_won": "19 out of 32 (59.4%)",
        "system_return_pct": 45.2,
        "benchmark_return_pct": 18.7,
        "outperformance_pct": 26.5,
        "analysis": "System outperformed Nifty 50 benchmark by 26.5% over 6 months. BUY signals showed higher accuracy (77.9%) than SELL signals (59.4%). Volatility-adjusted returns (Sharpe) indicate 1.85x risk-free rate excess return.",
        "recommendations": [
            "Focus on BUY signals for higher conviction trades",
            "Use SELL signals as confirmation signals (not primary entry)",
            "Best period: Trending markets (current market favors long signals)",
            "Diversify portfolio to reduce volatility and improve Sharpe ratio"
        ],
        "timestamp": datetime.now().isoformat()
    }


@app.get("/api/demo-data", tags=["Demo"])
def get_demo_data():
    """Get pre-loaded demo data for quick testing"""
    return {
        "sample_portfolio": {
            "holdings": [
                {"symbol": "TCS", "qty": 10, "buy_price": 3500},
                {"symbol": "INFY", "qty": 15, "buy_price": 1600},
                {"symbol": "RELIANCE", "qty": 5, "buy_price": 2800}
            ]
        },
        "sample_signals": [
            {
                "stock": "RELIANCE",
                "signal": "BUY",
                "confidence": 0.87,
                "reasons": [
                    "News sentiment positive (earnings beat)",
                    "Price breakout above 50-day MA",
                    "Insider buying activity detected"
                ],
                "risk_level": "MEDIUM",
                "expected_move": "+8-12% upside",
                "time_horizon": "2-4 weeks"
            },
            {
                "stock": "HDFC",
                "signal": "BUY",
                "confidence": 0.82,
                "reasons": [
                    "Banking sector rotation signal",
                    "Technical breakout confirmed",
                    "Institutional buying interest"
                ],
                "risk_level": "LOW",
                "expected_move": "+6-10% upside",
                "time_horizon": "3-6 weeks"
            }
        ]
    }


# Root endpoint
@app.get("/", tags=["Root"])
def read_root():
    """API root endpoint"""
    return {
        "name": "AI Investor API",
        "version": "1.0.0",
        "description": "Opportunity Detection + Portfolio Intelligence System",
        "docs": "/docs",
        "health": "/health",
        "endpoints": {
            "signals": "/api/signals",
            "portfolio": "/api/portfolio/analyze",
            "stocks": "/api/all-stocks",
            "backtesting": "/api/backtesting",
            "demo": "/api/demo-data"
        }
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
