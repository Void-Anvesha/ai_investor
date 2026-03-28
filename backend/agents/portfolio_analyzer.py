"""
Portfolio Intelligence Agent
Analyzes user portfolio for risk, diversification, and recommendations
"""

import json
from typing import List, Dict
import google.generativeai as genai
import os
from datetime import datetime


# Indian sector mapping
SECTOR_MAP = {
    # IT
    "TCS": "IT", "INFY": "IT", "WIPRO": "IT", "HCL": "IT", "MPHASIS": "IT",
    
    # Banking & Finance
    "HDFC": "BANKING", "ICICI": "BANKING", "AXIS": "BANKING", "KOTAK": "BANKING",
    "SBIN": "BANKING", "INDUSIND": "BANKING",
    
    # Energy
    "RELIANCE": "ENERGY", "ONGC": "ENERGY", "NTPC": "ENERGY", "COAL": "ENERGY",
    
    # Auto
    "MARUTI": "AUTO", "HERO": "AUTO", "BAJAJ": "AUTO", "TVS": "AUTO",
    "EICHER": "AUTO", "BOSCH": "AUTO",
    
    # Telecom
    "BHARATI": "TELECOM", "VODAFONE": "TELECOM", "JIOTOWER": "TELECOM",
    
    # Pharma
    "SUNPHARMA": "PHARMA", "LUPIN": "PHARMA", "CIPLA": "PHARMA", "DIVISLAB": "PHARMA",
    
    # FMCG
    "ITC": "FMCG", "NESTLEIND": "FMCG", "BRITANNIA": "FMCG", "MARICO": "FMCG",
    "COLPAL": "FMCG", "UNILEVER": "FMCG",
    
    # Cement
    "ULTRACECEM": "CEMENT", "SHREECEM": "CEMENT", "ACC": "CEMENT", "AMBUJA": "CEMENT",
    
    # Steel
    "TATASTEEL": "STEEL", "JSW": "STEEL", "SAIL": "STEEL",
    
    # Default
    "OTHER": "OTHER"
}


def get_sector(symbol: str) -> str:
    """Get sector for a stock"""
    return SECTOR_MAP.get(symbol, "OTHER")


def analyze_portfolio(holdings: List[Dict[str, any]], signals: List[Dict], use_mock: bool = True) -> Dict:
    """
    Analyze user portfolio for risk, concentration, and recommendations
    
    Args:
        holdings: [{"symbol": "TCS", "qty": 10, "buy_price": 3500}, ...]
        signals: List of latest BUY signals
        use_mock: Use mock analysis
    
    Returns:
        {
            "sector_exposure": {"IT": 35.5, "BANKING": 25.0, ...},
            "risk_level": "LOW|MEDIUM|HIGH",
            "concentration_risk": float (0-100),
            "recommendations": [str],
            "underexposed_sectors": [str],
            "perfectly_fit_trades": [str]
        }
    """
    
    try:
        # Calculate sector allocation
        sector_exposure = {}
        total_value = 0
        holdings_detail = []
        
        for holding in holdings:
            symbol = holding.get("symbol", "").upper()
            qty = holding.get("qty", 0)
            buy_price = holding.get("buy_price", 0)
            
            sector = get_sector(symbol)
            value = qty * buy_price
            
            sector_exposure[sector] = sector_exposure.get(sector, 0) + value
            total_value += value
            
            holdings_detail.append({
                "symbol": symbol,
                "sector": sector,
                "qty": qty,
                "buy_price": buy_price,
                "value": value
            })
        
        # Calculate percentages
        sector_pct = {}
        for sector, value in sector_exposure.items():
            if total_value > 0:
                sector_pct[sector] = round((value / total_value) * 100, 1)
            else:
                sector_pct[sector] = 0
        
        # Calculate concentration risk (higher = more concentrated)
        max_sector_pct = max(sector_pct.values()) if sector_pct else 0
        concentration_risk = max_sector_pct
        
        # Determine risk level
        if concentration_risk > 50:
            risk_level = "HIGH"
        elif concentration_risk > 35:
            risk_level = "MEDIUM"
        else:
            risk_level = "LOW"
        
        # Find underexposed sectors
        all_sectors = set(SECTOR_MAP.values())
        underexposed = [s for s in all_sectors if s not in sector_pct or sector_pct.get(s, 0) < 5]
        
        # Find best fitting trades from signals
        perfectly_fit_trades = []
        for signal in signals:
            sig_sector = get_sector(signal.get("stock", ""))
            if sig_sector in underexposed and signal.get("signal") == "BUY":
                perfectly_fit_trades.append({
                    "symbol": signal.get("stock"),
                    "reason": f"Adds exposure to {sig_sector} sector",
                    "confidence": signal.get("confidence", 0)
                })
        
        # Get Claude's analysis
        portfolio_summary = f"""
Portfolio Composition:
{json.dumps(holdings_detail, indent=2)}

Sector Allocation:
{json.dumps(sector_pct, indent=2)}

Total Portfolio Value: ₹{total_value:,.0f}
Concentration Risk: {concentration_risk:.1f}% (in largest sector)
Risk Level: {risk_level}

Underexposed Sectors: {', '.join(underexposed)}

Available High-Confidence BUY Signals:
{json.dumps(perfectly_fit_trades[:3], indent=2)}
"""
        
        recommendations = [
            f"Major concentration in {max(sector_pct.items(), key=lambda x: x[1])[0]}: {concentration_risk:.1f}%",
            f"Diversify into: {', '.join(underexposed[:3])}",
            f"Best fit trades: {', '.join([t['symbol'] for t in perfectly_fit_trades[:2]])} (adds sector balance)"
        ]
        
        return {
            "sector_exposure": sector_pct,
            "risk_level": risk_level,
            "concentration_risk": round(concentration_risk, 1),
            "total_portfolio_value": total_value,
            "num_holdings": len(holdings),
            "num_sectors": len([s for s in sector_pct.items() if s[1] > 0]),
            "recommendations": recommendations,
            "underexposed_sectors": underexposed,
            "perfectly_fit_trades": perfectly_fit_trades,
            "summary": portfolio_summary,
            "timestamp": datetime.now().isoformat()
        }
        
    except Exception as e:
        print(f"Error analyzing portfolio: {str(e)}")
        return {
            "sector_exposure": {},
            "risk_level": "MEDIUM",
            "concentration_risk": 50,
            "recommendations": ["Error analyzing portfolio. Please check data."],
            "underexposed_sectors": [],
            "perfectly_fit_trades": [],
            "error": str(e),
            "timestamp": datetime.now().isoformat()
        }


if __name__ == "__main__":
    # Test data
    sample_holdings = [
        {"symbol": "TCS", "qty": 10, "buy_price": 3500},
        {"symbol": "INFY", "qty": 15, "buy_price": 1600},
        {"symbol": "RELIANCE", "qty": 5, "buy_price": 2800},
    ]
    
    sample_signals = [
        {"stock": "HDFC", "signal": "BUY", "confidence": 0.85},
        {"stock": "ONGC", "signal": "BUY", "confidence": 0.72},
        {"stock": "BHARATI", "signal": "BUY", "confidence": 0.68},
    ]
    
    analysis = analyze_portfolio(sample_holdings, sample_signals)
    print(json.dumps(analysis, indent=2))
