import React, { useState } from "react";
import type { CalculatorRequest, CountryCode } from "../api/client";

interface Props {
    onSubmit: (data: CalculatorRequest) => void;
    isLoading: boolean;
}

export function InputForm({ onSubmit, isLoading }: Props) {
    const [formData, setFormData] = useState<CalculatorRequest>({
        current_age: 30,
        target_retirement_age: 50,
        current_savings: 50000,
        monthly_contribution: 1500,
        annual_retirement_spending: 50000,
        risk_profile: "moderate",
        countries: ["usa", "thailand", "portugal"],
    });

    const [validationError, setValidationError] = useState<string | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: name === "risk_profile" ? value : Number(value),
        }));
        setValidationError(null);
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

    const validate = (): boolean => {
        if (formData.current_age < 18) {
            setValidationError("Current age must be at least 18.");
            return false;
        }
        if (formData.target_retirement_age <= formData.current_age) {
            setValidationError("Target retirement age must be greater than current age.");
            return false;
        }
        if (formData.current_savings < 0) {
            setValidationError("Current savings cannot be negative.");
            return false;
        }
        if (formData.monthly_contribution < 0) {
            setValidationError("Monthly contribution cannot be negative.");
            return false;
        }
        if (formData.annual_retirement_spending <= 0) {
            setValidationError("Annual retirement spending must be greater than 0.");
            return false;
        }
        return true;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            onSubmit(formData);
        }
    };

    const ALL_COUNTRIES: { code: CountryCode; label: string }[] = [
        { code: "usa", label: "US" },
        { code: "brazil", label: "Brazil" },
        { code: "thailand", label: "Thailand" },
        { code: "portugal", label: "Portugal" },
        { code: "mexico", label: "Mexico" },
    ];

    return (
        <div className="bg-white/70 backdrop-blur-xl p-8 rounded-2xl shadow-xl border border-white/50 relative overflow-hidden group hover:shadow-2xl transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-indigo-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <h2 className="text-2xl font-extrabold mb-8 text-slate-800 tracking-tight flex items-center gap-2">
                Your Financial Context
            </h2>

            {validationError && (
                <div role="alert" className="mb-6 p-4 bg-red-50/80 backdrop-blur-sm text-red-600 font-medium border border-red-200 rounded-xl animate-pulse">
                    {validationError}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="group/input">
                        <label htmlFor="current_age" className="block text-sm font-semibold text-slate-700 mb-2 transition-colors group-focus-within/input:text-blue-600">Current Age</label>
                        <input
                            id="current_age"
                            type="number"
                            name="current_age"
                            value={formData.current_age}
                            onChange={handleChange}
                            className="w-full rounded-xl border-slate-200 border-2 p-3 bg-white/50 backdrop-blur-sm focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-300"
                        />
                    </div>
                    <div className="group/input">
                        <label htmlFor="target_retirement_age" className="block text-sm font-semibold text-slate-700 mb-2 transition-colors group-focus-within/input:text-blue-600">Target Retirement Age</label>
                        <input
                            id="target_retirement_age"
                            type="number"
                            name="target_retirement_age"
                            value={formData.target_retirement_age}
                            onChange={handleChange}
                            className="w-full rounded-xl border-slate-200 border-2 p-3 bg-white/50 backdrop-blur-sm focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-300"
                        />
                    </div>
                    <div className="group/input">
                        <label htmlFor="current_savings" className="block text-sm font-semibold text-slate-700 mb-2 transition-colors group-focus-within/input:text-blue-600">Current Savings ($)</label>
                        <input
                            id="current_savings"
                            type="number"
                            name="current_savings"
                            value={formData.current_savings}
                            onChange={handleChange}
                            className="w-full rounded-xl border-slate-200 border-2 p-3 bg-white/50 backdrop-blur-sm focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-300"
                        />
                    </div>
                    <div className="group/input">
                        <label htmlFor="monthly_contribution" className="block text-sm font-semibold text-slate-700 mb-2 transition-colors group-focus-within/input:text-blue-600">Monthly Savings ($)</label>
                        <input
                            id="monthly_contribution"
                            type="number"
                            name="monthly_contribution"
                            value={formData.monthly_contribution}
                            onChange={handleChange}
                            className="w-full rounded-xl border-slate-200 border-2 p-3 bg-white/50 backdrop-blur-sm focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-300"
                        />
                    </div>
                    <div className="group/input md:col-span-2">
                        <label htmlFor="annual_retirement_spending" className="block text-sm font-semibold text-slate-700 mb-2 transition-colors group-focus-within/input:text-blue-600">Target Annual Spend in Retirement ($)</label>
                        <input
                            id="annual_retirement_spending"
                            type="number"
                            name="annual_retirement_spending"
                            value={formData.annual_retirement_spending}
                            onChange={handleChange}
                            className="w-full rounded-xl border-slate-200 border-2 p-3 bg-white/50 backdrop-blur-sm focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-300"
                        />
                    </div>
                    <div className="group/input md:col-span-2">
                        <label htmlFor="risk_profile" className="block text-sm font-semibold text-slate-700 mb-2 transition-colors group-focus-within/input:text-blue-600">Risk Profile (Est. Returns)</label>
                        <select
                            id="risk_profile"
                            name="risk_profile"
                            value={formData.risk_profile}
                            onChange={handleChange}
                            className="w-full rounded-xl border-slate-200 border-2 p-3 bg-white/50 backdrop-blur-sm focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-300 appearance-none"
                        >
                            <option value="conservative">Conservative (4% inflation-adjusted)</option>
                            <option value="moderate">Moderate (6% inflation-adjusted)</option>
                            <option value="aggressive">Aggressive (8% inflation-adjusted)</option>
                        </select>
                    </div>
                </div>

                <div className="pt-4 border-t border-slate-100">
                    <label className="block text-sm font-semibold text-slate-700 mb-4">Compare Countries (Pick up to 3)</label>
                    <div className="flex flex-wrap gap-3">
                        {ALL_COUNTRIES.map((c) => (
                            <button
                                key={c.code}
                                type="button"
                                onClick={() => handleCountryToggle(c.code)}
                                className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 transform hover:scale-105 active:scale-95 ${formData.countries.includes(c.code)
                                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30"
                                    : "bg-slate-100/80 text-slate-600 hover:bg-slate-200 hover:text-slate-900 border border-slate-200/50"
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
                    className="w-full bg-slate-900 hover:bg-black text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 flex justify-center items-center h-14 shadow-xl shadow-slate-900/20 hover:shadow-2xl hover:shadow-slate-900/40 transform hover:-translate-y-1 mt-8 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                >
                    {isLoading ? (
                        <div className="flex items-center gap-3">
                            <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
                            <span>Analyzing Scenarios...</span>
                        </div>
                    ) : (
                        "Calculate FIRE Scenarios"
                    )}
                </button>
            </form>
        </div>
    );
}
