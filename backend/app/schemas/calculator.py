from pydantic import BaseModel, Field, field_validator
from typing import Literal
from enum import Enum


class RiskProfile(str, Enum):
    conservative = "conservative"
    moderate = "moderate"
    aggressive = "aggressive"


class CountryCode(str, Enum):
    usa = "usa"
    brazil = "brazil"
    thailand = "thailand"
    portugal = "portugal"
    mexico = "mexico"


# --- Request ---

class CalculatorRequest(BaseModel):
    current_age: int = Field(..., ge=18, le=80)
    target_retirement_age: int = Field(..., ge=25, le=90)
    current_savings: float = Field(..., ge=0)
    monthly_contribution: float = Field(..., ge=0)
    annual_retirement_spending: float = Field(..., gt=0)
    risk_profile: RiskProfile
    countries: list[CountryCode] = Field(..., min_length=1, max_length=3)

    @field_validator("target_retirement_age")
    @classmethod
    def retirement_age_must_be_after_current(cls, v, info):
        if "current_age" in info.data and v <= info.data["current_age"]:
            raise ValueError("target_retirement_age must be greater than current_age")
        return v


# --- Response ---

class YearlySnapshot(BaseModel):
    age: int
    portfolio_value: float


class CountryScenario(BaseModel):
    country: CountryCode
    name: str
    annual_cost: float
    magic_number: float
    on_track: bool
    retirement_age_achieved: int | None


class CalculatorResponse(BaseModel):
    magic_number: float
    projected_portfolio_at_retirement: float
    on_track: bool
    surplus_or_shortfall: float
    retirement_age_achieved: int | None
    timeline: list[YearlySnapshot]
    country_scenarios: list[CountryScenario]
    ai_advisor_text: str
