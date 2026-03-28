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
        # Fetch stock data
        if use_mock:
            data = get_mock_data(stock)
        else:
            data = fetch_stock_data(stock)
        
        # Build context for Claude
        context = f"""
Stock Analysis Request:

Stock Symbol: {stock}
Date: {datetime.now().strftime('%Y-%m-%d')}

DATA SIGNALS:
- News Sentiment Score: {data['news_sentiment']:.2f} (range: -1.0 to 1.0)
  * -1.0 = Extremely negative (bearish)
  * 0.0 = Neutral
  * 1.0 = Extremely positive (bullish)

- Price Action:
  * Current Price: ₹{data['price_action']['current']:.2f}
  * 52-Week High: ₹{data['price_action']['high_52w']:.2f}
  * 52-Week Low: ₹{data['price_action']['low_52w']:.2f}
  * Percentage from High: {((data['price_action']['current'] / data['price_action']['high_52w']) - 1) * 100:.2f}%
  * Volume Change: {data['price_action']['vol_change']:.0f}%

- Insider Activity:
  * Insider Buying (last 30 days): {data['insider_data']['buying_count']} transactions
  * Insider Selling (last 30 days): {data['insider_data']['selling_count']} transactions

- Technical Signals:
  * 50-day MA Cross: {data['technical']['ma_cross']}
  * Breakout Status: {'YES - Above resistance' if data['technical']['breakout'] else 'NO'}
  * RSI Level: {data['technical']['rsi']:.0f} (50=neutral, <30=oversold, >70=overbought)

TASK:
You are an expert stock analyst for the NSE (National Stock Exchange of India). 
Analyze all signals and provide an investment recommendation.

Be CONCISE and ACTIONABLE. Return response in this EXACT JSON format:
{{
    "signal": "BUY|SELL|HOLD",
    "confidence": 0.75,
    "reasons": [
        "Reason 1 (max 15 words)",
        "Reason 2 (max 15 words)",
        "Reason 3 (max 15 words)"
    ],
    "risk_level": "LOW|MEDIUM|HIGH",
    "expected_move": "+8-12% upside" or "-10% downside",
    "time_horizon": "2-4 weeks" or "1-3 months",
    "key_catalysts": ["catalyst1", "catalyst2"]
}}

Rules:
- BUY: Positive sentiment + technical strength + insider buying
- SELL: Negative sentiment + breakdown + insider selling
- HOLD: Mixed signals
- Confidence reflects conviction (0.5=low, 0.85=high)
- Risk should match price volatility and sector stability
"""
        
        # Call Gemini API
        genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))
        model = genai.GenerativeModel("gemini-2.5-flash")
        
        response = model.generate_content(context)
        response_text = response.text
        
        # Parse response
        json_start = response_text.find("{")
        json_end = response_text.rfind("}") + 1
        
        if json_start == -1 or json_end == 0:
            # Fallback if JSON parsing fails
            return get_fallback_signal(stock)
        
        signal_json = json.loads(response_text[json_start:json_end])
        
        # Add stock symbol and timestamp
        signal_json["stock"] = stock
        signal_json["timestamp"] = datetime.now().isoformat()
        
        return signal_json
        
    except Exception as e:
        print(f"Error generating signal for {stock}: {str(e)}")
        return get_fallback_signal(stock)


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
    """
    signals = []
    
    for stock in stocks[:10]:  # Process up to 10 stocks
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
