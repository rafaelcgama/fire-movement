import type { CalculatorResponse } from "../api/client";
import { TimelineChart } from "./TimelineChart";
import { CountryCard } from "./CountryCard";
import { Sparkles } from "lucide-react";

interface Props {
    data: CalculatorResponse;
    onReset: () => void;
}

export function ResultsDashboard({ data, onReset }: Props) {
    return (
        <div className="space-y-6">
            {/* Top Banner */}
            <div className={`p-6 rounded-xl border flex justify-between items-center ${data.on_track ? 'bg-emerald-500 border-emerald-600 text-white' : 'bg-rose-500 border-rose-600 text-white'
                }`}>
                <div>
                    <h2 className="text-2xl font-bold mb-1">
                        {data.on_track
                            ? `You can retire at ${data.retirement_age_achieved} ✅`
                            : `You're ${Math.abs(data.surplus_or_shortfall).toLocaleString()} short ❌`}
                    </h2>
                    <p className="opacity-90">
                        Magic Number Needed: ${data.magic_number.toLocaleString()}
                    </p>
                </div>
                <button
                    onClick={onReset}
                    className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-white font-medium backdrop-blur-sm transition-colors"
                >
                    Change Variables
                </button>
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Left Col: Chart & AI */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <h3 className="font-bold text-slate-800 text-lg mb-2">Projected Wealth Growth</h3>
                        <p className="text-sm text-slate-500 mb-4">Your timeline toward financial independence</p>
                        <TimelineChart data={data.timeline} magicNumber={data.magic_number} />
                    </div>

                    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-xl border border-indigo-100 shadow-sm">
                        <div className="flex items-center gap-2 mb-3">
                            <Sparkles className="text-indigo-500" size={20} />
                            <h3 className="font-bold text-indigo-900 text-lg">AI Financial Advisor</h3>
                        </div>
                        <div className="prose prose-sm prose-indigo whitespace-pre-line text-slate-700 leading-relaxed">
                            {data.ai_advisor_text}
                        </div>
                    </div>
                </div>

                {/* Right Col: Countries */}
                <div className="space-y-4">
                    <h3 className="font-bold text-slate-800 text-lg">Global Scenarios</h3>
                    <p className="text-sm text-slate-500 mb-4">How your numbers translate across the world.</p>
                    <div className="grid grid-cols-1 gap-4">
                        {data.country_scenarios.map(scen => (
                            <CountryCard key={scen.country} scenario={scen} />
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}
