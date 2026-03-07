"""
AI Advisor — uses PydanticAI to generate a plain-English explanation
of the FIRE calculation results. This is a one-shot call per calculation.
"""

import os
from pydantic_ai import Agent
from app.schemas.calculator import CalculatorRequest, CalculatorResponse


_advisor_agent = Agent(
    "google-gla:gemini-2.5-flash",
    system_prompt=(
        "You are a friendly, no-nonsense financial advisor specializing in the FIRE movement "
        "(Financial Independence, Retire Early). "
        "Your job is to explain a user's retirement projection in 2-3 short paragraphs. "
        "Be direct, concrete, and helpful. Use plain English — no jargon. "
        "If they are on track, tell them what is working. "
        "If they are off track, give 1-2 specific, actionable suggestions (e.g., increase savings by $X/month, "
        "or consider relocating to a lower cost-of-living country). "
        "Never be preachy. Never give legal or tax advice."
    ),
)


async def generate_advisor_text(
    request: CalculatorRequest,
    result: dict,
) -> str:
    """
    Builds a context-rich prompt from the user's inputs and calculation results,
    then asks the LLM to explain it in plain English.
    """
    on_track_str = "on track ✅" if result["on_track"] else "behind ❌"
    gap_str = (
        f"a surplus of ${result['surplus_or_shortfall']:,.0f}"
        if result["surplus_or_shortfall"] >= 0
        else f"a shortfall of ${abs(result['surplus_or_shortfall']):,.0f}"
    )

    country_lines = "\n".join(
        f"  - {s.name}: Magic Number = ${s.magic_number:,.0f}, "
        f"{'on track ✅' if s.on_track else 'not on track ❌'}, "
        f"achievable at age {s.retirement_age_achieved or 'never within 60 years'}"
        for s in result["country_scenarios"]
    )

    prompt = f"""
Here are the details for a FIRE retirement projection:

USER INPUTS:
- Current age: {request.current_age}
- Target retirement age: {request.target_retirement_age}
- Current savings: ${request.current_savings:,.0f}
- Monthly contribution: ${request.monthly_contribution:,.0f}
- Annual retirement spending goal: ${request.annual_retirement_spending:,.0f}
- Risk profile: {request.risk_profile.value}

RESULTS:
- Magic Number (total savings needed): ${result['magic_number']:,.0f}
- Projected portfolio at retirement: ${result['projected_portfolio_at_retirement']:,.0f}
- Status: {on_track_str} with {gap_str}
- Earliest retirement age at current pace: {result['retirement_age_achieved'] or 'not achievable within 60 years'}

COUNTRY SCENARIOS:
{country_lines}

Please write a 2-3 paragraph plain-English summary of these results and give 1-2 concrete suggestions.
"""

    agent_result = await _advisor_agent.run(prompt)
    return agent_result.data
