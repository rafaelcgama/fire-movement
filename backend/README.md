# Backend API - FIRE Scenario Explorer

This directory contains the Python FastAPI backend responsible for crunching the financial numbers and orchestrating the AI response.

## Technical Stack
- **FastAPI**: The core web framework acting as the REST API server.
- **Pydantic**: Used extensively for data validation, ensuring the frontend sends correctly typed numbers (e.g., preventing negative ages).
- **PydanticAI**: A framework that turns unstructured LLM calls into structured, reproducible tasks. It manages the system prompt and context injected into Google's Gemini model.
- **Pytest**: The unit testing framework used to validate the financial math.

---

## Data Flow & Calculations

### What Data it Consumes
The API exposes a single `POST /api/v1/calculate` endpoint. It expects a JSON payload matching the `CalculatorRequest` schema:
*   `current_age` (int)
*   `target_retirement_age` (int)
*   `current_savings` (float)
*   `monthly_contribution` (float)
*   `annual_retirement_spending` (float)
*   `risk_profile` (enum: conservative, moderate, aggressive)
*   `countries` (list of strings representing geo-arbitrage scenarios)

### How the Calculations are Done
The core logic resides in `app/services/fire_calculator.py`. 

1. **The Magic Number**: The system uses the widely accepted **4% Rule** (Safe Withdrawal Rate) to calculate the "Magic Number". 
   *   *Formula:* `Annual Retirement Spending * 25`. This represents the total portfolio size needed to safely withdraw the target amount indefinitely.
2. **Growth Projection**: A time-value-of-money loop simulates the portfolio's growth year over year from the user's current age to their target retirement age.
   *   It applies an inflation-adjusted ("real") annual return based on the `risk_profile` (e.g., 6% for moderate). Using *real* returns instead of *nominal* returns simplifies the math, allowing all future values to be expressed in "today's dollars" (purchasing power).
   *   Monthly contributions are annualized and added to the compounding growth.
3. **Geo-Arbitrage**: The system contains a hardcoded dictionary (`app/services/country_data.py`) of estimated relative living expenses for various countries (e.g., assuming living in Thailand costs 40% of living in the US). It recalculates the Magic Number for each selected country scenario.

### What Data it Produces
The endpoint returns a comprehensive JSON payload matching the `CalculatorResponse` schema:
*   `magic_number`: The target portfolio size.
*   `projected_portfolio_at_retirement`: What the user will actually have.
*   `on_track`: A boolean indicating if the projection meets or exceeds the magic number.
*   `surplus_or_shortfall`: The exact dollar difference.
*   `timeline`: An array of `YearlySnapshot` objects (`age`, `portfolio_value`) used by the frontend to render the Recharts graph.
*   `country_scenarios`: An array detailing the feasibility of retiring in the chosen international destinations.
*   `ai_advisor_text`: A 2-3 paragraph plain-English summary written by Gemini 2.5 Flash, explaining the math and offering concrete advice based on the shortfall/surplus.

---

## Development Setup

### Installation
```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

### Environment Variables
Create a `.env` file in this `/backend` directory:
```env
GEMINI_API_KEY="your_api_key_here"
```

### Running the Server
Start the auto-reloading development server:
```bash
uvicorn app.main:app --reload
```
Once running, you can view the interactive Swagger documentation and test the endpoint directly at `http://127.0.0.1:8000/docs`.

### Running Tests
The mathematical engine is heavily tested to ensure edge cases (like 0 monthly contributions or retiring in 1 year) calculate correctly.
```bash
pytest tests/
```
