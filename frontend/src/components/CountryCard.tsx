import type { CountryScenario } from "../api/client";
import { CheckCircle2, XCircle } from "lucide-react";

interface Props {
    scenario: CountryScenario;
}

export function CountryCard({ scenario }: Props) {
    return (
        <div className={`p-5 rounded-xl border transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg ${scenario.on_track
                ? 'bg-emerald-50/50 border-emerald-200/60 hover:border-emerald-300'
                : 'bg-slate-50 border-slate-200 hover:border-slate-300'
            }`}>
            <div className="flex justify-between items-start mb-3">
                <h3 className="font-bold text-slate-800 text-lg tracking-tight">{scenario.name}</h3>
                {scenario.on_track ? (
                    <div className="bg-emerald-100 p-1 rounded-full">
                        <CheckCircle2 className="text-emerald-600 w-5 h-5" />
                    </div>
                ) : (
                    <div className="bg-slate-200 p-1 rounded-full">
                        <XCircle className="text-slate-500 w-5 h-5" />
                    </div>
                )}
            </div>

            <div className="space-y-2 mt-4">
                <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-500 font-medium">Est. Annual Cost:</span>
                    <span className="font-bold text-slate-700">${scenario.annual_cost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-500 font-medium">Magic Number:</span>
                    <span className="font-bold text-slate-700">${scenario.magic_number.toLocaleString()}</span>
                </div>

                <div className="pt-4 mt-2 border-t border-slate-200/60">
                    {scenario.on_track ? (
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100/80 text-emerald-800 rounded-lg text-sm font-bold shadow-sm">
                            Retire at Age {scenario.retirement_age_achieved}
                        </div>
                    ) : (
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-200/80 text-slate-600 rounded-lg text-sm font-semibold">
                            Not achievable within 60 years
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
