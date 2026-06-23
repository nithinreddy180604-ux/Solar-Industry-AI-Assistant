import React, { useState } from 'react';
import AnalysisForm from '../components/AnalysisForm';
import ResultsDisplay from '../components/ResultsDisplay';

const Home = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');

  const handleAnalyze = async (imageUrl, isMock) => {
    setIsLoading(true);
    setError('');
    setResults(null);

    try {
      if (isMock) {
        console.log("Simulating mock response locally.");
        setTimeout(() => {
          setResults({
            image_url: imageUrl,
            usable_rooftop_area_sqm: 150.5,
            solar_potential_kw: 25.0,
            sunlight_exposure_hours_avg_daily: 5.5,
            recommendations: [{
              panel_type: "Monocrystalline",
              capacity_kw: 0.400,
              estimated_count: 24,
              efficiency: 0.22,
              estimated_cost_usd: 250.00
            }],
            roi_analysis: {
              payback_period_years: 6.8,
              estimated_savings_annual_usd: 1450,
              total_investment_usd: 18500
            },
            additional_metrics: {
              estimated_annual_energy_production_kwh: 9600,
              co2_emissions_saved_kg_annually: 4500
            },
            warnings: ["Minor shading from a nearby tree on the east side", "Roof age might require inspection prior to installation"]
          });
          setIsLoading(false);
        }, 1500);
        return;
      }

      const response = await fetch('http://localhost:8000/analyze_rooftop/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          image_url: imageUrl,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData?.detail?.message || errorData?.detail || `Server responded with ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      setResults(data);
    } catch (err) {
      console.error("Error during analysis:", err);
      setError(err.message || 'An unexpected error occurred while analyzing the image.');
    } finally {
      if (!isMock) {
        setIsLoading(false);
      }
    }
  };

  const handleReset = () => {
    setResults(null);
    setError('');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="text-center space-y-4 mb-10 no-print">
        <h1 className="text-4xl md:text-5xl font-extrabold text-[var(--color-text-main)] tracking-tight">
          Solar Assessment <span className="text-[var(--color-primary-600)]">Platform</span>
        </h1>
        <p className="text-lg text-[var(--color-text-muted)] max-w-2xl mx-auto">
          Professional-grade tools for precise rooftop solar potential evaluation, 
          delivering actionable insights and robust financial forecasting.
        </p>
      </div>

      {!results && (
        <div className="no-print">
          <AnalysisForm onAnalyze={handleAnalyze} isLoading={isLoading} />
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl flex items-start gap-3 no-print">
          <svg className="w-5 h-5 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <h4 className="font-semibold text-red-800">Analysis Failed</h4>
            <p className="text-sm mt-1">{error}</p>
            <p className="text-sm mt-2 font-medium opacity-80">Make sure the FastAPI backend is running on http://localhost:8000</p>
          </div>
        </div>
      )}

      <ResultsDisplay results={results} onReset={handleReset} />
    </div>
  );
};

export default Home;
