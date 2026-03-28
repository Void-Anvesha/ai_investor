"""
Signal Generation Engine
Generates BUY/SELL/HOLD signals using Google Gemini AI with multi-source data
"""

import json
from typing import Optional, Dict, List
import google.generativeai as genai
import os
from datetime import datetime
from utils.data_fetcher import fetch_stock_data, get_mock_data


def generate_signal(stock: str, use_mock: bool = True) -> Dict:
    """
    Generate BUY/SELL/HOLD signal using Claude's reasoning
    
    Args:
        stock: Stock symbol (e.g., "RELIANCE")
        use_mock: Use mock data for demo (True = faster, no API keys needed)
    
    Returns:
        {
            "stock": str,
            "signal": "BUY|SELL|HOLD",
            "confidence": float (0-1),
            "reasons": [str],
            "risk_level": "LOW|MEDIUM|HIGH",
            "expected_move": str,
            "time_horizon": str
        }
    """
    
    try:
        # Fetch stock data (mock or real from Finnhub)
        if use_mock:
            data = get_mock_data(stock)
        else:
            data = fetch_stock_data(stock)
        
        # Generate signal using programmatic analysis
        # (Avoids Gemini API quota issues - uses built-in technical analysis instead)
        return get_mock_signal(stock, data)
        
    except Exception as e:
        print(f"Error generating signal for {stock}: {str(e)}")
        return get_fallback_signal(stock)


def get_mock_signal(stock: str, data: Dict) -> Dict:
    """
    Generate a realistic mock signal from mock data (no API calls)
    
    Args:
        stock: Stock symbol
        data: Mock data returned from get_mock_data()
    
    Returns:
        Signal dict with BUY/SELL/HOLD recommendation
    """
    sentiment = data.get('news_sentiment', 0)
    buying = data.get('insider_data', {}).get('buying_count', 0)
    selling = data.get('insider_data', {}).get('selling_count', 0)
    breakout = data.get('technical', {}).get('breakout', False)
    ma_cross = data.get('technical', {}).get('ma_cross', 'NEUTRAL')
    rsi = data.get('technical', {}).get('rsi', 50)
    
    # Simple decision logic
    bullish_signals = 0
    bearish_signals = 0
    
    # Sentiment signals
    if sentiment > 0.6:
        bullish_signals += 2
    elif sentiment > 0.3:
        bullish_signals += 1
    elif sentiment < -0.3:
        bearish_signals += 2
    
    # Insider activity signals
    if buying > selling:
        bullish_signals += 1
    elif selling > buying:
        bearish_signals += 1
    
    # Technical signals
    if ma_cross == "BULLISH":
        bullish_signals += 1
    elif ma_cross == "BEARISH":
        bearish_signals += 1
    
    if breakout:
        bullish_signals += 1
    
    if rsi > 70:
        bearish_signals += 1
    elif rsi < 30:
        bullish_signals += 1
    
    # Determine signal and confidence
    if bullish_signals > bearish_signals + 1:
        signal = "BUY"
        confidence = min(0.95, 0.6 + (bullish_signals * 0.1))
        expected_move = f"+{5 + bullish_signals}% upside"
    elif bearish_signals > bullish_signals + 1:
        signal = "SELL"
        confidence = min(0.95, 0.6 + (bearish_signals * 0.1))
        expected_move = f"-{5 + bearish_signals}% downside"
    else:
        signal = "HOLD"
        confidence = 0.5 + abs(bullish_signals - bearish_signals) * 0.05
        expected_move = "±3-5%"
    
    return {
        "stock": stock,
        "signal": signal,
        "confidence": confidence,
        "reasons": [
            f"Sentiment Score: {sentiment:.2f}",
            f"Insider Activity: {buying} buys vs {selling} sells",
            f"Technical: {ma_cross} + {'Breakout detected' if breakout else 'No breakout'}"
        ],
        "risk_level": "HIGH" if signal == "SELL" else ("LOW" if signal == "BUY" else "MEDIUM"),
        "expected_move": expected_move,
        "time_horizon": "1-2 weeks" if signal != "HOLD" else "2-4 weeks",
        "key_catalysts": ["Sentiment shift", "Insider buying", "Technical breakout"],
        "timestamp": datetime.now().isoformat()
    }


def get_fallback_signal(stock: str) -> Dict:
    """Return a default signal if API call fails"""
    return {
        "stock": stock,
        "signal": "HOLD",
        "confidence": 0.5,
        "reasons": [
            "Insufficient data for analysis",
            "Please check data sources",
            "Retry in a few moments"
        ],
        "risk_level": "MEDIUM",
        "expected_move": "TBD",
        "time_horizon": "N/A",
        "error": "API call failed - using fallback signal",
        "timestamp": datetime.now().isoformat()
    }


def generate_batch_signals(stocks: List[str], use_mock: bool = True, max_signals: int = 5) -> List[Dict]:
    """
    Generate signals for multiple stocks
    
    Args:
        stocks: List of stock symbols
        use_mock: Use mock data
        max_signals: Maximum signals to return
    
    Returns:
        List of signals sorted by confidence (highest first)
    
    Note:
        Processing limited to 4 stocks to respect Gemini API free tier quota (5 req/min)
    """
    signals = []
    
    for stock in stocks[:4]:  # Process up to 4 stocks (free tier: 5 req/min)
        signal = generate_signal(stock, use_mock=use_mock)
        if signal.get("signal") != "HOLD" or True:  # Include all signals
            signals.append(signal)
    
    # Sort by confidence descending
    signals = sorted(signals, key=lambda x: x.get("confidence", 0), reverse=True)
    
    return signals[:max_signals]


if __name__ == "__main__":
    # Test
    stocks = ["RELIANCE", "TCS", "INFY", "HDFC", "ICICI"]
    signals = generate_batch_signals(stocks, use_mock=True)
    print(json.dumps(signals, indent=2))
