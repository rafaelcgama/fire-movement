from fastapi import APIRouter
from app.schemas.calculator import CalculatorRequest, CalculatorResponse
from app.services.fire_calculator import run_calculation
from app.services.ai_advisor import generate_advisor_text

router = APIRouter()


@router.post("/calculate", response_model=CalculatorResponse)
async def calculate(request: CalculatorRequest) -> CalculatorResponse:
    """
    The single endpoint that powers the entire app.
    1. Runs the FIRE math.
    2. Calls the AI advisor to generate a plain-English explanation.
    3. Returns the full result payload.
    """
    result = run_calculation(request)
    advisor_text = await generate_advisor_text(request, result)

    return CalculatorResponse(
        **result,
        ai_advisor_text=advisor_text,
    )
