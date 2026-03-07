import { useState } from "react";
import { type CalculatorRequest, type CalculatorResponse, calculateFIRE } from "./api/client";
import { InputForm } from "./components/InputForm";
import { ResultsDashboard } from "./components/ResultsDashboard";
import { Wallet } from "lucide-react";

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
    <div className="min-h-screen bg-slate-50 font-sans">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Wallet className="text-white w-5 h-5" />
          </div>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight">
            FIRE Scenario Explorer
          </h1>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 text-red-700 border border-red-200 rounded-lg">
            <strong>Error:</strong> {error}
          </div>
        )}

        {!results ? (
          <div className="max-w-3xl mx-auto">
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold text-slate-800 mb-3">When can you retire?</h2>
              <p className="text-slate-600 text-lg max-w-2xl mx-auto">
                Discover your Financial Independence Magic Number, project your portfolio growth,
                and see how moving abroad could accelerate your timeline.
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
