import { useState } from "react";
import { type CalculatorRequest, type CalculatorResponse, calculateFIRE } from "./api/client";
import { InputForm } from "./components/InputForm";
import { ResultsDashboard } from "./components/ResultsDashboard";
import { Sparkles, Map } from "lucide-react";

export default function App() {
  const [results, setResults] = useState<CalculatorResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (data: CalculatorRequest) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await calculateFIRE(data);
      setResults(res);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResults(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-50 relative selection:bg-indigo-500/30">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-blue-100/50 via-indigo-50/20 to-transparent pointer-events-none -z-10" />
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-300/20 blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-[10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-300/20 blur-[120px] pointer-events-none -z-10" />

      <header className="bg-white/70 backdrop-blur-xl border-b border-white/50 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-2.5 rounded-xl shadow-lg shadow-blue-500/20 transform hover:scale-105 transition-transform cursor-pointer">
              <Map className="text-white w-6 h-6" />
            </div>
            <h1 className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 tracking-tight">
              FIRE Scenario Explorer
            </h1>
          </div>
          <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-slate-100/80 rounded-full border border-slate-200/50">
            <Sparkles className="w-4 h-4 text-indigo-500" />
            <span className="text-sm font-semibold text-slate-600">AI-Powered Insights</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 relative z-10 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
        {error && (
          <div className="mb-8 p-6 bg-red-50/90 backdrop-blur-md text-red-700 border border-red-200/50 rounded-2xl shadow-xl shadow-red-500/10 flex items-start gap-4 animate-in slide-in-from-top-4">
            <div className="bg-red-100 p-2 rounded-full mt-0.5">
              <svg className="w-5 h-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-red-800 text-lg mb-1">Calculation Error</h3>
              <p className="opacity-90 leading-relaxed">{error}</p>
            </div>
          </div>
        )}

        {!results ? (
          <div className="max-w-4xl mx-auto mt-8">
            <div className="mb-12 text-center group cursor-default">
              <h2 className="text-5xl md:text-6xl font-black text-slate-800 mb-6 tracking-tight leading-tight group-hover:scale-[1.01] transition-transform duration-500">
                When can you <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">retire?</span>
              </h2>
              <p className="text-slate-500 text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
                Discover your Financial Independence Magic Number, project your portfolio growth with AI,
                and see how geo-arbitrage could accelerate your timeline.
              </p>
            </div>
            <InputForm onSubmit={handleSubmit} isLoading={isLoading} />
          </div>
        ) : (
          <ResultsDashboard data={results} onReset={handleReset} />
        )}
      </main>
    </div>
  );
}
