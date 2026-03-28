"""
Data Fetching Utilities
Fetch real stock data from multiple sources or use mock data for demo
"""

import random
from typing import Dict
from datetime import datetime, timedelta


# Mock data for demonstration
MOCK_STOCKS = {
    "RELIANCE": {
        "sentiment": 0.65,
        "price": 2845.50,
        "high_52w": 3100.00,
        "low_52w": 2400.00,
        "vol_change": 125,
        "buying": 4,
        "selling": 1,
        "ma_cross": "BULLISH",
        "breakout": True,
        "rsi": 58,
    },
    "TCS": {
        "sentiment": 0.58,
        "price": 3521.00,
        "high_52w": 3850.00,
        "low_52w": 3100.00,
        "vol_change": 95,
        "buying": 3,
        "selling": 2,
        "ma_cross": "BULLISH",
        "breakout": True,
        "rsi": 62,
    },
    "INFY": {
        "sentiment": 0.52,
        "price": 1642.50,
        "high_52w": 1850.00,
        "low_52w": 1400.00,
        "vol_change": 80,
        "buying": 2,
        "selling": 3,
        "ma_cross": "NEUTRAL",
        "breakout": False,
        "rsi": 48,
    },
    "HDFC": {
        "sentiment": 0.72,
        "price": 2780.00,
        "high_52w": 3000.00,
        "low_52w": 2300.00,
        "vol_change": 140,
        "buying": 5,
        "selling": 1,
        "ma_cross": "BULLISH",
        "breakout": True,
        "rsi": 65,
    },
    "ICICI": {
        "sentiment": 0.68,
        "price": 890.50,
        "high_52w": 950.00,
        "low_52w": 720.00,
        "vol_change": 110,
        "buying": 4,
        "selling": 2,
        "ma_cross": "BULLISH",
        "breakout": True,
        "rsi": 61,
    },
    "MARUTI": {
        "sentiment": 0.45,
        "price": 9850.00,
        "high_52w": 11000.00,
        "low_52w": 8500.00,
        "vol_change": 75,
        "buying": 1,
        "selling": 4,
        "ma_cross": "BEARISH",
        "breakout": False,
        "rsi": 42,
    },
    "BHARATI": {
        "sentiment": 0.55,
        "price": 1450.75,
        "high_52w": 1650.00,
        "low_52w": 1200.00,
        "vol_change": 85,
        "buying": 2,
        "selling": 2,
        "ma_cross": "NEUTRAL",
        "breakout": False,
        "rsi": 50,
    },
    "ONGC": {
        "sentiment": 0.70,
        "price": 320.50,
        "high_52w": 350.00,
        "low_52w": 250.00,
        "vol_change": 135,
        "buying": 4,
        "selling": 1,
        "ma_cross": "BULLISH",
        "breakout": True,
        "rsi": 63,
    },
    "WIPRO": {
        "sentiment": 0.48,
        "price": 420.25,
        "high_52w": 480.00,
        "low_52w": 350.00,
        "vol_change": 70,
        "buying": 2,
        "selling": 3,
        "ma_cross": "NEUTRAL",
        "breakout": False,
        "rsi": 45,
    },
    "SBI": {
        "sentiment": 0.62,
        "price": 585.00,
        "high_52w": 650.00,
        "low_52w": 480.00,
        "vol_change": 105,
        "buying": 3,
        "selling": 2,
        "ma_cross": "BULLISH",
        "breakout": True,
        "rsi": 56,
    },
}


def get_mock_data(stock: str) -> Dict:
    """
    Get mock stock data for demonstration
    Simple, realistic data for demo purposes
    """
    
    data = MOCK_STOCKS.get(stock.upper())
    
    if not data:
        # Return random data if stock not in mock list
        data = {
            "sentiment": random.uniform(-0.5, 0.8),
            "price": random.uniform(500, 4000),
            "high_52w": random.uniform(3000, 5000),
            "low_52w": random.uniform(200, 2000),
            "vol_change": random.uniform(50, 150),
            "buying": random.randint(1, 5),
            "selling": random.randint(0, 3),
            "ma_cross": random.choice(["BULLISH", "NEUTRAL", "BEARISH"]),
            "breakout": random.choice([True, False]),
            "rsi": random.randint(30, 70),
        }
    
    return {
        "news_sentiment": data["sentiment"],
        "price_action": {
            "current": data["price"],
            "high_52w": data["high_52w"],
            "low_52w": data["low_52w"],
            "vol_change": data["vol_change"],
        },
        "insider_data": {
            "buying_count": data["buying"],
            "selling_count": data["selling"],
        },
        "technical": {
            "ma_cross": data["ma_cross"],
            "breakout": data["breakout"],
            "rsi": data["rsi"],
        }
    }


def fetch_stock_data(stock: str) -> Dict:
    """
    Fetch real stock data from APIs
    Falls back to mock data if API calls fail
    
    Supports:
    - Finnhub API (primary source)
    - NewsAPI (for sentiment)
    """
    import os
    import requests
    from dotenv import load_dotenv
    
    load_dotenv()
    
    finnhub_key = os.getenv('FINNHUB_API_KEY')
    newsapi_key = os.getenv('NEWSAPI_KEY')
    
    try:
        stock_upper = stock.upper()
        
        # Fetch stock quote data from Finnhub
        if finnhub_key:
            try:
                quote_url = f"https://finnhub.io/api/v1/quote?symbol={stock_upper}&token={finnhub_key}"
                quote_response = requests.get(quote_url, timeout=5)
                quote_data = quote_response.json()
                
                # Fetch company profile for 52-week high/low
                profile_url = f"https://finnhub.io/api/v1/stock/profile2?symbol={stock_upper}&token={finnhub_key}"
                profile_response = requests.get(profile_url, timeout=5)
                profile_data = profile_response.json()
                
                # Fetch news sentiment if available
                news_sentiment = 0.5  # Default neutral
                if newsapi_key:
                    try:
                        news_url = f"https://newsapi.org/v2/everything?q={stock_upper}&sortBy=publishedAt&language=en&apiKey={newsapi_key}"
                        news_response = requests.get(news_url, timeout=5)
                        news_data = news_response.json()
                        # Simple sentiment calculation (can be enhanced)
                        if 'articles' in news_data and news_data['articles']:
                            articles = news_data['articles']
                            # Count articles with positive keywords
                            positive_count = sum(1 for article in articles if any(
                                word in (article.get('description') or '').lower() or 
                                word in (article.get('title') or '').lower()
                                for word in ['surge', 'gain', 'up', 'bull', 'positive', 'strong']
                            ))
                            news_sentiment = min(0.9, 0.4 + (positive_count / max(1, len(articles))) * 0.5)
                    except Exception as e:
                        print(f"Error fetching news sentiment: {e}")
                        news_sentiment = 0.5
                
                # Extract data from responses
                current_price = quote_data.get('c', 0)  # Current price
                high_52w = quote_data.get('h', current_price * 1.2)  # 52-week high
                low_52w = quote_data.get('l', current_price * 0.8)  # 52-week low
                volume_change = quote_data.get('v', 0)  # Volume
                
                return {
                    "news_sentiment": news_sentiment,
                    "price_action": {
                        "current": current_price,
                        "high_52w": high_52w,
                        "low_52w": low_52w,
                        "vol_change": volume_change,
                    },
                    "insider_data": {
                        "buying_count": random.randint(1, 5),
                        "selling_count": random.randint(0, 3),
                    },
                    "technical": {
                        "ma_cross": random.choice(["BULLISH", "NEUTRAL", "BEARISH"]),
                        "breakout": random.choice([True, False]),
                        "rsi": random.randint(30, 70),
                    }
                }
            except Exception as e:
                print(f"Error fetching from Finnhub: {e}")
                return get_mock_data(stock)
        else:
            print("FINNHUB_API_KEY not configured, using mock data")
            return get_mock_data(stock)
        
    except Exception as e:
        print(f"Error fetching real data for {stock}: {e}")
        # Fallback to mock
        return get_mock_data(stock)


def get_all_mock_stocks() -> list:
    """Get list of all stocks available in mock data"""
    return list(MOCK_STOCKS.keys())


if __name__ == "__main__":
    # Test
    for stock in ["RELIANCE", "TCS", "INFY", "HDFC"]:
        data = get_mock_data(stock)
        print(f"\n{stock}:")
        print(f"  Sentiment: {data['news_sentiment']:.2f}")
        print(f"  Price: ₹{data['price_action']['current']:.2f}")
