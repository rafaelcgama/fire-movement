"""
FIRE Calculator — Pure math functions.

All functions here are stateless and free of side effects,
which makes them easy to unit test with Pytest.
"""

from app.schemas.calculator import (
    CalculatorRequest,
    CountryCode,
    CountryScenario,
    RiskProfile,
    YearlySnapshot,
)
from app.services.country_data import COUNTRY_DATA

# Real (after inflation) annual return rates by risk profile
RETURN_RATES: dict[RiskProfile, float] = {
    RiskProfile.conservative: 0.04,
    RiskProfile.moderate: 0.06,
    RiskProfile.aggressive: 0.08,
}

WITHDRAWAL_RATE = 0.04  # The 4% rule


def calculate_magic_number(annual_spending: float) -> float:
    """
    The 'Magic Number': how much you need saved to retire.
    Based on the 4% safe withdrawal rate rule.
    """
    return annual_spending / WITHDRAWAL_RATE


def project_portfolio(
    current_savings: float,
    monthly_contribution: float,
    annual_return_rate: float,
    years: int,
) -> float:
    """
    Future Value of a portfolio using the standard FV formula:
    FV = PV * (1+r)^n + PMT * [((1+r)^n - 1) / r]

    Where:
    - PV  = Present Value (current savings)
    - PMT = Annual contribution (monthly * 12)
    - r   = Annual return rate
    - n   = Number of years
    """
    if years <= 0:
        return current_savings

    r = annual_return_rate
    n = years
    pmt = monthly_contribution * 12

    future_value_savings = current_savings * ((1 + r) ** n)
    if r == 0:
        future_value_contributions = pmt * n
    else:
        future_value_contributions = pmt * (((1 + r) ** n - 1) / r)

    return round(future_value_savings + future_value_contributions, 2)


def build_timeline(
    current_age: int,
    target_retirement_age: int,
    current_savings: float,
    monthly_contribution: float,
    annual_return_rate: float,
) -> list[YearlySnapshot]:
    """
    Builds a year-by-year portfolio snapshot from current age to retirement age.
    This is what drives the chart on the frontend.
    """
    snapshots = []
    # project 10 years past target to show trajectory even if short
    max_age = target_retirement_age + 10
    for age in range(current_age, max_age + 1):
        years = age - current_age
        value = project_portfolio(current_savings, monthly_contribution, annual_return_rate, years)
        snapshots.append(YearlySnapshot(age=age, portfolio_value=round(value, 2)))
    return snapshots


def find_retirement_age(
    current_age: int,
    target_retirement_age: int,
    current_savings: float,
    monthly_contribution: float,
    annual_return_rate: float,
    magic_number: float,
) -> int | None:
    """
    Returns the first age at which the portfolio hits the magic number.
    Returns None if it doesn't happen within 60 years.
    """
    for age in range(current_age, current_age + 61):
        years = age - current_age
        value = project_portfolio(current_savings, monthly_contribution, annual_return_rate, years)
        if value >= magic_number:
            return age
    return None


def build_country_scenarios(
    request: CalculatorRequest,
    current_savings: float,
    monthly_contribution: float,
    annual_return_rate: float,
) -> list[CountryScenario]:
    """
    For each selected country, recalculate the magic number using that
    country's annual cost of living, then check if the user is on track.
    """
    scenarios = []
    for country_code in request.countries:
        data = COUNTRY_DATA[country_code]
        annual_cost = data["annual_cost"]
        magic_number = calculate_magic_number(annual_cost)

        projected = project_portfolio(
            current_savings,
            monthly_contribution,
            annual_return_rate,
            request.target_retirement_age - request.current_age,
        )
        on_track = projected >= magic_number

        retirement_age = find_retirement_age(
            request.current_age,
            request.target_retirement_age,
            current_savings,
            monthly_contribution,
            annual_return_rate,
            magic_number,
        )

        scenarios.append(
            CountryScenario(
                country=country_code,
                name=data["name"],
                annual_cost=annual_cost,
                magic_number=round(magic_number, 2),
                on_track=on_track,
                retirement_age_achieved=retirement_age,
            )
        )
    return scenarios


def run_calculation(request: CalculatorRequest):
    """
    Master function. Orchestrates all sub-calculations and returns
    the full data payload for the API response.
    """
    rate = RETURN_RATES[request.risk_profile]
    years = request.target_retirement_age - request.current_age

    magic_number = calculate_magic_number(request.annual_retirement_spending)
    projected = project_portfolio(request.current_savings, request.monthly_contribution, rate, years)
    on_track = projected >= magic_number
    surplus_or_shortfall = round(projected - magic_number, 2)

    retirement_age = find_retirement_age(
        request.current_age,
        request.target_retirement_age,
        request.current_savings,
        request.monthly_contribution,
        rate,
        magic_number,
    )

    timeline = build_timeline(
        request.current_age,
        request.target_retirement_age,
        request.current_savings,
        request.monthly_contribution,
        rate,
    )

    country_scenarios = build_country_scenarios(
        request,
        request.current_savings,
        request.monthly_contribution,
        rate,
    )

    return {
        "magic_number": round(magic_number, 2),
        "projected_portfolio_at_retirement": projected,
        "on_track": on_track,
        "surplus_or_shortfall": surplus_or_shortfall,
        "retirement_age_achieved": retirement_age,
        "timeline": timeline,
        "country_scenarios": country_scenarios,
    }
