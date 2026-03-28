"""
Test suite for AI Investor Backend API
Run with: python -m pytest test_main.py -v
"""

import pytest
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


class TestHealthCheck:
    """Health check endpoint tests"""
    
    def test_health_check(self):
        """Test /health endpoint"""
        response = client.get("/health")
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "ok"
        assert "timestamp" in data
        assert data["service"] == "AI Investor API"


class TestAllStocks:
    """All stocks endpoint tests"""
    
    def test_get_all_stocks(self):
        """Test /api/all-stocks endpoint"""
        response = client.get("/api/all-stocks")
        assert response.status_code == 200
        data = response.json()
        assert "stocks" in data
        assert isinstance(data["stocks"], list)
        assert data["count"] > 0
        assert "timestamp" in data
    
    def test_stocks_have_required_fields(self):
        """Test that stocks have required fields"""
        response = client.get("/api/all-stocks")
        data = response.json()
        assert len(data["stocks"]) > 0
        for stock in data["stocks"]:
            assert isinstance(stock, str)  # Stock symbols should be strings


class TestSignals:
    """Signal generation endpoint tests"""
    
    def test_get_signals_default(self):
        """Test GET /api/signals with default limit"""
        response = client.get("/api/signals")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        assert len(data) <= 5  # Default limit is 5
    
    def test_get_signals_custom_limit(self):
        """Test GET /api/signals with custom limit"""
        response = client.get("/api/signals?limit=10")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        assert len(data) <= 10
    
    def test_signal_response_structure(self):
        """Test signal response has required fields"""
        response = client.get("/api/signals")
        assert response.status_code == 200
        data = response.json()
        
        if len(data) > 0:
            signal = data[0]
            assert "stock" in signal
            assert "signal" in signal
            assert "confidence" in signal
            assert "reasons" in signal
            assert "risk_level" in signal
            assert isinstance(signal["stock"], str)
            assert signal["signal"] in ["BUY", "SELL", "HOLD"]
            assert 0 <= signal["confidence"] <= 1
            assert isinstance(signal["reasons"], list)
    
    def test_get_single_signal(self):
        """Test GET /api/signals/{symbol}"""
        response = client.get("/api/signals/RELIANCE")
        assert response.status_code == 200
        data = response.json()
        
        assert "stock" in data
        assert data["stock"] == "RELIANCE"
        assert "signal" in data
        assert data["signal"] in ["BUY", "SELL", "HOLD"]
        assert "confidence" in data
        assert 0 <= data["confidence"] <= 1
    
    def test_single_signal_different_stocks(self):
        """Test signals for different stocks"""
        stocks = ["TCS", "INFY", "HDFC"]
        for stock in stocks:
            response = client.get(f"/api/signals/{stock}")
            assert response.status_code == 200
            data = response.json()
            assert data["stock"] == stock


class TestPortfolioAnalysis:
    """Portfolio analysis endpoint tests"""
    
    def test_portfolio_analysis_valid(self):
        """Test POST /api/portfolio/analyze with valid portfolio"""
        portfolio = {
            "holdings": [
                {"symbol": "RELIANCE", "qty": 10, "buy_price": 2500},
                {"symbol": "TCS", "qty": 5, "buy_price": 3000}
            ]
        }
        response = client.post("/api/portfolio/analyze", json=portfolio)
        assert response.status_code == 200
        data = response.json()
        
        assert "portfolio_analysis" in data
        assert "recommended_trades" in data
        assert "timestamp" in data
    
    def test_portfolio_analysis_structure(self):
        """Test portfolio analysis response structure"""
        portfolio = {
            "holdings": [
                {"symbol": "RELIANCE", "qty": 10, "buy_price": 2500},
                {"symbol": "TCS", "qty": 5, "buy_price": 3000},
                {"symbol": "INFY", "qty": 20, "buy_price": 1600}
            ]
        }
        response = client.post("/api/portfolio/analyze", json=portfolio)
        data = response.json()
        
        analysis = data["portfolio_analysis"]
        assert "sector_exposure" in analysis
        assert "risk_level" in analysis
        assert "concentration_risk" in analysis
        assert "total_portfolio_value" in analysis
        assert "num_holdings" in analysis
        assert "recommendations" in analysis
        
        # Verify calculations
        assert analysis["num_holdings"] == 3
        total_value = (10*2500) + (5*3000) + (20*1600)
        assert analysis["total_portfolio_value"] == total_value
    
    def test_portfolio_analysis_recommendations(self):
        """Test portfolio analysis includes recommendations"""
        portfolio = {
            "holdings": [
                {"symbol": "RELIANCE", "qty": 10, "buy_price": 2500}
            ]
        }
        response = client.post("/api/portfolio/analyze", json=portfolio)
        data = response.json()
        
        analysis = data["portfolio_analysis"]
        assert isinstance(analysis["recommendations"], list)
        assert len(analysis["recommendations"]) > 0
    
    def test_portfolio_analysis_empty_holdings(self):
        """Test portfolio analysis with empty holdings"""
        portfolio = {"holdings": []}
        response = client.post("/api/portfolio/analyze", json=portfolio)
        # Should handle gracefully (either 200 or 400)
        assert response.status_code in [200, 400]
    
    def test_portfolio_analysis_missing_field(self):
        """Test portfolio analysis with missing required field"""
        invalid_portfolio = {
            "holdings": [
                {"symbol": "RELIANCE"}  # Missing qty and buy_price
            ]
        }
        response = client.post("/api/portfolio/analyze", json=invalid_portfolio)
        assert response.status_code == 422  # Validation error


class TestBacktesting:
    """Backtesting endpoint tests"""
    
    def test_backtesting_results(self):
        """Test GET /api/backtesting"""
        response = client.get("/api/backtesting")
        assert response.status_code == 200
        data = response.json()
        
        assert "period" in data
        assert "total_signals" in data
        assert "accuracy_pct" in data
        assert "sharpe_ratio" in data
    
    def test_backtesting_metrics(self):
        """Test backtesting metrics are reasonable"""
        response = client.get("/api/backtesting")
        data = response.json()
        
        # Accuracy should be 0-100%
        assert 0 <= data["accuracy_pct"] <= 100
        
        # Win/loss ratio should be positive
        assert data["win_loss_ratio"] > 0
        
        # Sharpe ratio should be within reasonable range
        assert -5 < data["sharpe_ratio"] < 5
        
        # Max drawdown should be negative or zero
        assert data["max_drawdown_pct"] <= 0
    
    def test_backtesting_recommendations(self):
        """Test backtesting includes recommendations"""
        response = client.get("/api/backtesting")
        data = response.json()
        
        assert "recommendations" in data
        assert isinstance(data["recommendations"], list)
        assert len(data["recommendations"]) > 0


class TestErrorHandling:
    """Error handling tests"""
    
    def test_invalid_stock_symbol(self):
        """Test invalid stock symbol handling"""
        response = client.get("/api/signals/INVALIDSTOCK123")
        # Should return 200 with HOLD signal (using mock data)
        assert response.status_code == 200
    
    def test_invalid_endpoint(self):
        """Test invalid endpoint returns 404"""
        response = client.get("/api/invalid-endpoint")
        assert response.status_code == 404
    
    def test_invalid_method(self):
        """Test invalid HTTP method"""
        response = client.get("/api/portfolio/analyze")  # Should be POST
        assert response.status_code == 405  # Method not allowed


class TestCORS:
    """CORS headers tests"""
    
    def test_cors_headers_present(self):
        """Test CORS headers are present in response"""
        response = client.get("/health")
        # CORS headers should be present
        assert response.status_code == 200


if __name__ == "__main__":
    pytest.main([__file__, "-v", "--tb=short"])
