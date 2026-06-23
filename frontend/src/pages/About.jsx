import React from 'react';
import { Shield, Brain, Globe, CheckCircle } from 'lucide-react';

const About = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in duration-500 py-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-extrabold text-[var(--color-text-main)] tracking-tight">
          About Solar<span className="text-[var(--color-primary-600)]">Insight</span>
        </h1>
        <p className="text-lg text-[var(--color-text-muted)] max-w-2xl mx-auto">
          We leverage advanced artificial intelligence to democratize solar energy assessments, making them instant, accurate, and accessible to everyone.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="glass-card p-6 flex flex-col items-center text-center">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl mb-4">
            <Brain size={32} />
          </div>
          <h3 className="text-xl font-bold text-[var(--color-text-main)] mb-2">AI-Powered Precision</h3>
          <p className="text-slate-600">Our computer vision models analyze satellite imagery to calculate optimal panel placement and shading impacts with high accuracy.</p>
        </div>
        <div className="glass-card p-6 flex flex-col items-center text-center">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl mb-4">
            <Globe size={32} />
          </div>
          <h3 className="text-xl font-bold text-[var(--color-text-main)] mb-2">Global Reach</h3>
          <p className="text-slate-600">Assess any rooftop worldwide. Our system integrates with global satellite providers to deliver insights wherever you are.</p>
        </div>
        <div className="glass-card p-6 flex flex-col items-center text-center">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl mb-4">
            <Shield size={32} />
          </div>
          <h3 className="text-xl font-bold text-[var(--color-text-main)] mb-2">Data Integrity</h3>
          <p className="text-slate-600">We prioritize data privacy and employ robust financial models to ensure your ROI calculations are transparent and reliable.</p>
        </div>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-[var(--color-text-main)] mb-4">Our Mission</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          The transition to renewable energy is the defining challenge of our generation. However, evaluating the feasibility of solar installations has historically been a slow, manual, and expensive process. SolarInsight was built to eliminate this friction. By automating the preliminary assessment phase, we empower homeowners to make informed decisions instantly and enable solar installers to dramatically reduce their customer acquisition costs.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <CheckCircle size={16} className="text-[var(--color-primary-500)]" /> Accurate Yield Forecasting
          </div>
          <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <CheckCircle size={16} className="text-[var(--color-primary-500)]" /> Transparent Financial Modeling
          </div>
          <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <CheckCircle size={16} className="text-[var(--color-primary-500)]" /> Actionable Insights
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
