import React from "react";
import type { CalculatorRequest, CountryCode } from "../api/client";

interface Props {
    onSubmit: (data: CalculatorRequest) => void;
    isLoading: boolean;
}

export function InputForm({ onSubmit, isLoading }: Props) {
    const [formData, setFormData] = React.useState<CalculatorRequest>({
        current_age: 30,
        target_retirement_age: 50,
        current_savings: 50000,
        monthly_contribution: 1500,
        annual_retirement_spending: 50000,
        risk_profile: "moderate",
        countries: ["usa", "thailand", "portugal"],
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: name === "risk_profile" ? value : Number(value),
        }));
    };

    const handleCountryToggle = (country: CountryCode) => {
        setFormData((prev) => {
            const isSelected = prev.countries.includes(country);
            if (isSelected && prev.countries.length === 1) return prev; // must have at least 1

            const newCountries = isSelected
                ? prev.countries.filter((c) => c !== country)
                : [...prev.countries, country].slice(0, 3); // Max 3

            return { ...prev, countries: newCountries };
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    const ALL_COUNTRIES: { code: CountryCode; label: string }[] = [
        { code: "usa", label: "US" },
        { code: "brazil", label: "Brazil" },
        { code: "thailand", label: "Thailand" },
        { code: "portugal", label: "Portugal" },
        { code: "mexico", label: "Mexico" },
    ];

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h2 className="text-xl font-bold mb-6 text-slate-800">Your Financial Context</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Current Age</label>
                        <input
                            type="number"
                            name="current_age"
                            value={formData.current_age}
                            onChange={handleChange}
                            min="18"
                            className="w-full rounded-md border-slate-300 border p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Target Retirement Age</label>
                        <input
                            type="number"
                            name="target_retirement_age"
                            value={formData.target_retirement_age}
                            onChange={handleChange}
                            min={formData.current_age + 1}
                            className="w-full rounded-md border-slate-300 border p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Current Savings ($)</label>
                        <input
                            type="number"
                            name="current_savings"
                            value={formData.current_savings}
                            onChange={handleChange}
                            className="w-full rounded-md border-slate-300 border p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Monthly Catch-up / Savings ($)</label>
                        <input
                            type="number"
                            name="monthly_contribution"
                            value={formData.monthly_contribution}
                            onChange={handleChange}
                            className="w-full rounded-md border-slate-300 border p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Target Annual Spend in Retirement ($)</label>
                        <input
                            type="number"
                            name="annual_retirement_spending"
                            value={formData.annual_retirement_spending}
                            onChange={handleChange}
                            className="w-full rounded-md border-slate-300 border p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Risk Profile (Est. Returns)</label>
                        <select
                            name="risk_profile"
                            value={formData.risk_profile}
                            onChange={handleChange}
                            className="w-full rounded-md border-slate-300 border p-2 bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                        >
                            <option value="conservative">Conservative (4% inflation-adjusted)</option>
                            <option value="moderate">Moderate (6% inflation-adjusted)</option>
                            <option value="aggressive">Aggressive (8% inflation-adjusted)</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Compare Countries (Pick up to 3)</label>
                    <div className="flex flex-wrap gap-2">
                        {ALL_COUNTRIES.map((c) => (
                            <button
                                key={c.code}
                                type="button"
                                onClick={() => handleCountryToggle(c.code)}
                                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${formData.countries.includes(c.code)
                                    ? "bg-blue-600 text-white"
                                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                    }`}
                            >
                                {c.label}
                            </button>
                        ))}
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors flex justify-center items-center h-12"
                >
                    {isLoading ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                        "Calculate FIRE Scenarios"
                    )}
                </button>
            </form>
        </div>
    );
}
