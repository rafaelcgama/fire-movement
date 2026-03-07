import type { CalculatorResponse } from "../api/client";
import { TimelineChart } from "./TimelineChart";
import { CountryCard } from "./CountryCard";
import { Sparkles, TrendingUp, AlertCircle } from "lucide-react";

interface Props {
    data: CalculatorResponse;
    onReset: () => void;
}

export function ResultsDashboard({ data, onReset }: Props) {
    return (
        <div className="space-y-8 animate-in slide-in-from-bottom-8 duration-700 ease-out fill-mode-both">
            {/* Top Banner */}
            <div className={`p-8 rounded-2xl shadow-2xl relative overflow-hidden flex flex-col sm:flex-row justify-between items-center gap-6 sm:gap-4 transition-all duration-500 transform hover:-translate-y-1 ${data.on_track
                    ? 'bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-emerald-500/30'
                    : 'bg-gradient-to-br from-rose-500 to-rose-700 text-white shadow-rose-500/30'
                }`}>
                <div className="absolute inset-0 bg-white/10 mix-blend-overlay pointer-events-none" />

                <div className="relative z-10 flex items-center gap-4 text-center sm:text-left">
                    <div className="bg-white/20 p-3 rounded-full hidden sm:block">
                        {data.on_track ? <TrendingUp className="w-8 h-8" /> : <AlertCircle className="w-8 h-8" />}
                    </div>
                    <div>
                        <h2 className="text-3xl md:text-4xl font-black mb-1 tracking-tight">
                            {data.on_track
                                ? `You can retire at ${data.retirement_age_achieved} 🎉`
                                : `You're ${Math.abs(data.surplus_or_shortfall).toLocaleString()} short`}
                        </h2>
                        <p className="text-white/90 text-lg font-medium">
                            Magic Number Needed: <span className="font-bold">${data.magic_number.toLocaleString()}</span>
                        </p>
                    </div>
                </div>

                <button
                    onClick={onReset}
                    className="relative z-10 px-6 py-3 bg-white/20 hover:bg-white/30 rounded-xl text-white font-bold backdrop-blur-md transition-all duration-300 w-full sm:w-auto hover:scale-105 active:scale-95 shadow-lg border border-white/20"
                >
                    Change Variables
                </button>
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

                {/* Left Col: Chart & AI */}
                <div className="xl:col-span-2 space-y-8">
                    <div className="bg-white/70 backdrop-blur-xl p-8 rounded-2xl border border-white/50 shadow-xl shadow-slate-200/50 hover:shadow-2xl transition-shadow duration-500">
                        <div className="mb-6">
                            <h3 className="font-extrabold text-slate-800 text-2xl tracking-tight">Projected Wealth Growth</h3>
                            <p className="text-slate-500 font-medium">Your timeline toward financial independence</p>
                        </div>
                        <div className="h-[400px] w-full">
                            <TimelineChart data={data.timeline} magicNumber={data.magic_number} />
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-indigo-50/90 to-purple-50/90 backdrop-blur-xl p-8 rounded-2xl border border-indigo-100 shadow-xl shadow-indigo-100/50 hover:shadow-2xl transition-shadow duration-500 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl group-hover:bg-indigo-500/10 transition-colors duration-500 pointer-events-none" />

                        <div className="flex items-center gap-3 mb-6 relative z-10">
                            <div className="bg-white p-2.5 rounded-xl shadow-sm">
                                <Sparkles className="text-indigo-600 w-6 h-6" />
                            </div>
                            <h3 className="font-extrabold text-indigo-950 text-2xl tracking-tight">AI Financial Advisor</h3>
                        </div>

                        <div className="relative z-10 prose prose-lg prose-indigo max-w-none text-slate-700 leading-relaxed font-medium">
                            {data.ai_advisor_text.split('\n\n').map((paragraph, i) => (
                                <p key={i} className="mb-4">{paragraph}</p>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Col: Countries */}
                <div className="space-y-6">
                    <div className="bg-white/70 backdrop-blur-xl p-8 rounded-2xl border border-white/50 shadow-xl shadow-slate-200/50">
                        <div className="mb-6">
                            <h3 className="font-extrabold text-slate-800 text-2xl tracking-tight">Global Scenarios</h3>
                            <p className="text-slate-500 font-medium">Geo-arbitrage timeline</p>
                        </div>

                        <div className="grid grid-cols-1 gap-4">
                            {data.country_scenarios.map((scen, index) => (
                                <div key={scen.country} className={`animate-in slide-in-from-right-8 fade-in duration-500 fill-mode-both delay-[${index * 150}ms]`}>
                                    <CountryCard scenario={scen} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
