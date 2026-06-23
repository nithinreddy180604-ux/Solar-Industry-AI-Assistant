import React, { useState } from 'react';
import { Search, MapPin, Image as ImageIcon, CheckCircle2 } from 'lucide-react';

const AnalysisForm = ({ onAnalyze, isLoading }) => {
  const [imageUrl, setImageUrl] = useState('');
  const [isMock, setIsMock] = useState(true);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!imageUrl.trim()) {
      setError('Please provide a valid image URL.');
      return;
    }

    try {
      new URL(imageUrl);
    } catch (_) {
      setError('Invalid URL format. Please enter a full web address (e.g., https://...).');
      return;
    }

    onAnalyze(imageUrl, isMock);
  };

  return (
    <div className="glass-card p-6 md:p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-[var(--color-text-main)] flex items-center gap-2 mb-2">
          <MapPin className="text-[var(--color-primary-600)]" />
          Location Assessment
        </h2>
        <p className="text-[var(--color-text-muted)] leading-relaxed">
          Enter a satellite image URL of a rooftop to generate a comprehensive solar feasibility report. Our AI evaluates roof dimensions, orientation, and potential energy yield.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label htmlFor="imageUrl" className="block text-sm font-semibold text-[var(--color-text-main)]">
            Satellite Image URL
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <ImageIcon size={18} className="text-slate-400" />
            </div>
            <input
              type="text"
              id="imageUrl"
              className="input-field pl-10"
              placeholder="https://example.com/satellite-roof-image.jpg"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              disabled={isLoading}
            />
          </div>
          {error && <p className="text-sm text-red-500 mt-1 flex items-center gap-1"><span className="w-1 h-1 rounded-full bg-red-500 inline-block"></span>{error}</p>}
        </div>

        <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-lg border border-slate-100">
          <div className="relative flex items-start">
            <div className="flex h-6 items-center">
              <input
                id="isMock"
                name="isMock"
                type="checkbox"
                className="h-5 w-5 rounded border-slate-300 text-[var(--color-primary-600)] focus:ring-[var(--color-primary-600)] bg-white cursor-pointer"
                checked={isMock}
                onChange={(e) => setIsMock(e.target.checked)}
                disabled={isLoading}
              />
            </div>
            <div className="ml-3 text-sm leading-6">
              <label htmlFor="isMock" className="font-medium text-[var(--color-text-main)] cursor-pointer">
                Use Demonstration Data
              </label>
              <p className="text-[var(--color-text-muted)]">Check this box to return mock results instantly without consuming AI API credits.</p>
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="btn-primary w-full md:w-auto"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing Assessment...
            </>
          ) : (
            <>
              <Search size={18} />
              Analyze Rooftop Potential
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default AnalysisForm;
