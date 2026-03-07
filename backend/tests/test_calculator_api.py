import pytest
from fastapi.testclient import TestClient
from unittest.mock import patch

from app.main import app

client = TestClient(app)

@patch("app.api.v1.calculator.generate_advisor_text")
def test_calculate_endpoint(mock_advisor):
    mock_advisor.return_value = "This is a mocked AI response."
    
    payload = {
        "current_age": 30,
        "target_retirement_age": 60,
        "current_savings": 100000,
        "monthly_contribution": 1500,
        "annual_retirement_spending": 60000,
        "risk_profile": "moderate",
        "countries": ["portugal", "thailand"]
    }
    
    response = client.post("/api/v1/calculate", json=payload)
    
    assert response.status_code == 200
    data = response.json()
    
    assert "magic_number" in data
    assert "projected_portfolio_at_retirement" in data
    assert "on_track" in data
    assert "surplus_or_shortfall" in data
    assert "retirement_age_achieved" in data
    assert "timeline" in data
    assert "country_scenarios" in data
    assert "ai_advisor_text" in data
    
    assert data["ai_advisor_text"] == "This is a mocked AI response."

def test_calculate_endpoint_validation_error():
    # current_age > target_retirement_age -> validation error
    payload = {
        "current_age": 65,
        "target_retirement_age": 60,
        "current_savings": 100000,
        "monthly_contribution": 1500,
        "annual_retirement_spending": 60000,
        "risk_profile": "moderate",
        "countries": ["portugal", "thailand"]
    }
    
    response = client.post("/api/v1/calculate", json=payload)
    assert response.status_code == 422
