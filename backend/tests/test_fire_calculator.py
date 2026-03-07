"""
Unit tests for the FIRE calculator math.

These tests verify the pure math functions are correct.
No AI, no API, no external deps — just raw Python and Pytest.
"""

import pytest
from app.services.fire_calculator import (
    calculate_magic_number,
    project_portfolio,
    find_retirement_age,
    build_timeline,
)


class TestMagicNumber:
    def test_standard_case(self):
        # $40k/year spending → $1M needed (the classic FIRE math)
        assert calculate_magic_number(40000) == 1_000_000.0

    def test_low_spending(self):
        # $20k/year → $500k needed
        assert calculate_magic_number(20000) == 500_000.0

    def test_high_spending(self):
        # $100k/year → $2.5M needed
        assert calculate_magic_number(100000) == 2_500_000.0


class TestProjectPortfolio:
    def test_no_years(self):
        # Zero years should return current savings unchanged
        result = project_portfolio(100_000, 1000, 0.06, 0)
        assert result == 100_000

    def test_growth_with_no_contributions(self):
        # $100k at 6% for 10 years, no contributions
        result = project_portfolio(100_000, 0, 0.06, 10)
        expected = 100_000 * (1.06 ** 10)
        assert abs(result - expected) < 1  # allow rounding

    def test_contributions_grow_over_time(self):
        # With contributions, portfolio should be bigger after 20 years than 10
        result_10 = project_portfolio(50_000, 1000, 0.06, 10)
        result_20 = project_portfolio(50_000, 1000, 0.06, 20)
        assert result_20 > result_10

    def test_zero_return_rate(self):
        # No investment returns: just savings accumulation
        result = project_portfolio(10_000, 1000, 0.0, 5)
        expected = 10_000 + (1000 * 12 * 5)
        assert abs(result - expected) < 1


class TestFindRetirementAge:
    def test_already_funded(self):
        # User already has more than their magic number
        age = find_retirement_age(
            current_age=40,
            target_retirement_age=65,
            current_savings=2_000_000,
            monthly_contribution=0,
            annual_return_rate=0.06,
            magic_number=1_000_000,
        )
        assert age == 40  # Can retire immediately

    def test_never_reaches_goal(self):
        # Zero savings, zero contributions → never reaches a large magic number
        age = find_retirement_age(
            current_age=30,
            target_retirement_age=65,
            current_savings=0,
            monthly_contribution=0,
            annual_return_rate=0.0,
            magic_number=1_000_000,
        )
        assert age is None

    def test_reaches_goal_before_target(self):
        # High saver who should reach goal well before retirement target
        age = find_retirement_age(
            current_age=30,
            target_retirement_age=65,
            current_savings=500_000,
            monthly_contribution=3000,
            annual_return_rate=0.07,
            magic_number=1_000_000,
        )
        assert age is not None
        assert age < 65


class TestBuildTimeline:
    def test_timeline_starts_at_current_age(self):
        timeline = build_timeline(30, 50, 100_000, 1000, 0.06)
        assert timeline[0].age == 30

    def test_timeline_covers_past_retirement_age(self):
        timeline = build_timeline(30, 50, 100_000, 1000, 0.06)
        ages = [s.age for s in timeline]
        assert 60 in ages  # 10 years past target

    def test_portfolio_grows_over_time(self):
        timeline = build_timeline(30, 50, 100_000, 1000, 0.06)
        # Each year should be larger than the previous
        for i in range(1, len(timeline)):
            assert timeline[i].portfolio_value > timeline[i - 1].portfolio_value


class TestCountryScenarios:
    def test_build_country_scenarios_on_track(self):
        from app.schemas.calculator import CalculatorRequest, RiskProfile, CountryCode
        req = CalculatorRequest(
            current_age=30,
            target_retirement_age=65,
            current_savings=500_000,
            monthly_contribution=2000,
            annual_retirement_spending=50_000,
            risk_profile=RiskProfile.moderate,
            countries=[CountryCode.portugal, CountryCode.mexico]
        )
        
        from app.services.fire_calculator import build_country_scenarios
        scenarios = build_country_scenarios(req, 500_000, 2000, 0.06)
        
        assert len(scenarios) == 2
        # Portugal scenario
        pt = next(s for s in scenarios if s.country == CountryCode.portugal)
        assert pt.name == "Portugal"
        assert pt.magic_number == pt.annual_cost / 0.04
        assert pt.on_track is True

    def test_build_country_scenarios_off_track(self):
        from app.schemas.calculator import CalculatorRequest, RiskProfile, CountryCode
        req = CalculatorRequest(
            current_age=50,
            target_retirement_age=55,
            current_savings=10_000,
            monthly_contribution=100,
            annual_retirement_spending=100_000,
            risk_profile=RiskProfile.conservative,
            countries=[CountryCode.usa]
        )
        
        from app.services.fire_calculator import build_country_scenarios
        scenarios = build_country_scenarios(req, 10_000, 100, 0.04)
        
        ch = scenarios[0]
        assert ch.country == CountryCode.usa
        assert ch.on_track is False
        assert ch.retirement_age_achieved is None


class TestRunCalculation:
    def test_run_calculation_complete_flow(self):
        from app.schemas.calculator import CalculatorRequest, RiskProfile, CountryCode
        from app.services.fire_calculator import run_calculation
        
        req = CalculatorRequest(
            current_age=30,
            target_retirement_age=60,
            current_savings=100_000,
            monthly_contribution=1500,
            annual_retirement_spending=60_000,
            risk_profile=RiskProfile.moderate,
            countries=[CountryCode.thailand]
        )
        
        res = run_calculation(req)
        
        assert "magic_number" in res
        assert "projected_portfolio_at_retirement" in res
        assert "on_track" in res
        assert "surplus_or_shortfall" in res
        assert "retirement_age_achieved" in res
        assert "timeline" in res
        assert "country_scenarios" in res
        
        assert res["magic_number"] == 1_500_000.0  # 60k / 0.04
        assert len(res["timeline"]) == 41 # 30 to 70 inclusive
        assert len(res["country_scenarios"]) == 1
        assert res["country_scenarios"][0].country == CountryCode.thailand
