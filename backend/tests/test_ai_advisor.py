import pytest
from unittest.mock import AsyncMock, patch
from app.schemas.calculator import CalculatorRequest, RiskProfile, CountryCode, CountryScenario
from app.services.ai_advisor import generate_advisor_text

@pytest.mark.asyncio
@patch("app.services.ai_advisor._advisor_agent.run")
async def test_generate_advisor_text_on_track(mock_run):
    mock_run.return_value = AsyncMock()
    mock_run.return_value.data = "Great job! You are on track."
    
    req = CalculatorRequest(
        current_age=30,
        target_retirement_age=60,
        current_savings=100_000,
        monthly_contribution=1500,
        annual_retirement_spending=60_000,
        risk_profile=RiskProfile.moderate,
        countries=[CountryCode.portugal]
    )
    
    result = {
        "magic_number": 1_500_000,
        "projected_portfolio_at_retirement": 2_000_000,
        "on_track": True,
        "surplus_or_shortfall": 500_000,
        "retirement_age_achieved": 55,
        "country_scenarios": [
            CountryScenario(
                country=CountryCode.portugal,
                name="Portugal",
                annual_cost=30_000,
                magic_number=750_000,
                on_track=True,
                retirement_age_achieved=45
            )
        ]
    }
    
    text = await generate_advisor_text(req, result)
    assert text == "Great job! You are on track."
    
    mock_run.assert_called_once()
    called_prompt = mock_run.call_args[0][0]
    assert "on track ✅" in called_prompt
    assert "a surplus of $500,000" in called_prompt


@pytest.mark.asyncio
@patch("app.services.ai_advisor._advisor_agent.run")
async def test_generate_advisor_text_off_track(mock_run):
    mock_run.return_value = AsyncMock()
    mock_run.return_value.data = "Save more money."
    
    req = CalculatorRequest(
        current_age=50,
        target_retirement_age=60,
        current_savings=100_000,
        monthly_contribution=500,
        annual_retirement_spending=100_000,
        risk_profile=RiskProfile.conservative,
        countries=[CountryCode.usa]
    )
    
    result = {
        "magic_number": 2_500_000,
        "projected_portfolio_at_retirement": 300_000,
        "on_track": False,
        "surplus_or_shortfall": -2_200_000,
        "retirement_age_achieved": None,
        "country_scenarios": [
            CountryScenario(
                country=CountryCode.usa,
                name="United States",
                annual_cost=100_000,
                magic_number=2_500_000,
                on_track=False,
                retirement_age_achieved=None
            )
        ]
    }
    
    text = await generate_advisor_text(req, result)
    assert text == "Save more money."
    
    mock_run.assert_called_once()
    called_prompt = mock_run.call_args[0][0]
    assert "behind ❌" in called_prompt
    assert "a shortfall of $2,200,000" in called_prompt
    assert "not achievable within 60 years" in called_prompt
