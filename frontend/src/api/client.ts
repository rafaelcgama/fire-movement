export type RiskProfile = "conservative" | "moderate" | "aggressive";
export type CountryCode = "usa" | "brazil" | "thailand" | "portugal" | "mexico";

export interface CalculatorRequest {
    current_age: number;
    target_retirement_age: number;
    current_savings: number;
    monthly_contribution: number;
    annual_retirement_spending: number;
    risk_profile: RiskProfile;
    countries: CountryCode[];
}

export interface YearlySnapshot {
    age: number;
    portfolio_value: number;
}

export interface CountryScenario {
    country: CountryCode;
    name: string;
    annual_cost: number;
    magic_number: number;
    on_track: boolean;
    retirement_age_achieved: number | null;
}

export interface CalculatorResponse {
    magic_number: number;
    projected_portfolio_at_retirement: number;
    on_track: boolean;
    surplus_or_shortfall: number;
    retirement_age_achieved: number | null;
    timeline: YearlySnapshot[];
    country_scenarios: CountryScenario[];
    ai_advisor_text: string;
}

export async function calculateFIRE(request: CalculatorRequest): Promise<CalculatorResponse> {
    const response = await fetch("/api/v1/calculate", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(request),
    });

    if (!response.ok) {
        const errorBody = await response.text();
        throw new Error(`API error: ${response.status} ${errorBody}`);
    }

    return response.json();
}
