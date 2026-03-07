import type { CountryScenario } from "../api/client";
import { CheckCircle, XCircle } from "lucide-react";

interface Props {
    scenario: CountryScenario;
}

export function CountryCard({ scenario }: Props) {
    return (
        <div className={`p-4 rounded-xl border ${scenario.on_track ? 'bg-emerald-50 border-emerald-200' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-slate-800 text-lg">{scenario.name}</h3>
                {scenario.on_track ? (
                    <CheckCircle className="text-emerald-500" size={20} />
                ) : (
                    <XCircle className="text-slate-400" size={20} />
                )}
            </div>

            <div className="space-y-1 mt-4">
                <p className="text-sm text-slate-600 flex justify-between">
                    <span>Est. Annual Cost:</span>
                    <span className="font-medium">${scenario.annual_cost.toLocaleString()}</span>
                </p>
                <p className="text-sm text-slate-600 flex justify-between">
                    <span>Required Magic Number:</span>
                    <span className="font-medium">${scenario.magic_number.toLocaleString()}</span>
                </p>

                <div className="pt-3 mt-3 border-t border-slate-200/60">
                    {scenario.on_track ? (
                        <p className="text-sm font-medium text-emerald-700">
                            Retire at Age {scenario.retirement_age_achieved}
                        </p>
                    ) : (
                        <p className="text-sm font-medium text-slate-500">
                            Not achievable at current pace
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}
