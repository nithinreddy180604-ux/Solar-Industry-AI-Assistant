import React from 'react';
import { LayoutGrid, Zap, DollarSign, Leaf, TrendingUp, AlertCircle, RefreshCw, Download, Cpu, TreePine } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';

const MetricCard = ({ title, value, unit, icon: Icon, trend, colorClass }) => (
  <div className="glass-card p-5">
    <div className="flex items-start justify-between mb-4">
      <div className={`p-2.5 rounded-lg ${colorClass}`}>
        <Icon size={20} />
      </div>
      {trend && (
        <span className="flex items-center text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
          <TrendingUp size={12} className="mr-1" />
          {trend}
        </span>
      )}
    </div>
    <h3 className="text-sm font-medium text-[var(--color-text-muted)] mb-1">{title}</h3>
    <div className="flex items-baseline gap-1">
      <span className="text-2xl font-bold text-[var(--color-text-main)]">{value}</span>
      {unit && <span className="text-sm font-medium text-slate-500">{unit}</span>}
    </div>
  </div>
);

const ResultsDisplay = ({ results, onReset }) => {
  if (!results) return null;

  const panelsCount = results.recommendations?.length > 0 ? results.recommendations[0].estimated_count : 0;
  const energyYield = results.additional_metrics?.estimated_annual_energy_production_kwh || 0;
  const cost = results.roi_analysis?.total_investment_usd || 0;
  const savings = results.roi_analysis?.estimated_savings_annual_usd || 0;
  const warnings = results.warnings || [];
  const co2 = results.additional_metrics?.co2_emissions_saved_kg_annually || 0;
  
  const recommendation = results.recommendations?.length > 0 ? results.recommendations[0] : null;

  // Generate 10-year projection data for the chart
  const currentUtilityYearly = savings * 1.3; // Rough estimate of utility bill without solar
  const chartData = Array.from({ length: 10 }, (_, i) => {
    const year = new Date().getFullYear() + i;
    const solarCumulativeCost = i === 0 ? cost - savings : -savings; 
    return {
      year: year.toString(),
      'Utility Cost (No Solar)': Math.round(currentUtilityYearly),
      'Solar Net Impact': Math.round(solarCumulativeCost)
    };
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-[var(--color-text-main)]">Comprehensive Assessment</h2>
          <p className="text-[var(--color-text-muted)] mt-1">
            Generated AI analysis for the specified rooftop location.
          </p>
        </div>
        <div className="flex gap-3 no-print">
          <button onClick={handlePrint} className="btn-secondary text-sm h-10 flex-1 sm:flex-none">
            <Download size={16} />
            Export PDF
          </button>
          <button onClick={onReset} className="btn-primary text-sm h-10 flex-1 sm:flex-none">
            <RefreshCw size={16} />
            New Scan
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <MetricCard
          title="Optimal Panel Count"
          value={panelsCount}
          unit="panels"
          icon={LayoutGrid}
          colorClass="bg-blue-50 text-blue-600"
        />
        <MetricCard
          title="Annual Energy Yield"
          value={energyYield.toLocaleString()}
          unit="kWh/yr"
          icon={Zap}
          trend={`+${results.sunlight_exposure_hours_avg_daily}h Avg Sun/Day`}
          colorClass="bg-amber-50 text-amber-600"
        />
        <MetricCard
          title="Est. Installation Cost"
          value={`$${cost.toLocaleString()}`}
          icon={DollarSign}
          colorClass="bg-indigo-50 text-indigo-600"
        />
        <MetricCard
          title="Annual Savings"
          value={`$${savings.toLocaleString()}`}
          unit="/yr"
          icon={Leaf}
          trend={results.roi_analysis?.payback_period_years ? `Payback: ~${results.roi_analysis.payback_period_years} yrs` : null}
          colorClass="bg-emerald-50 text-emerald-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* Hardware Recommendation */}
        <div className="glass-card p-6 lg:col-span-1 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-[var(--color-text-main)] flex items-center gap-2 mb-4">
              <Cpu size={20} className="text-[var(--color-primary-600)]" />
              Hardware Profile
            </h3>
            {recommendation ? (
              <div className="space-y-4">
                <div className="border-b border-slate-100 pb-3">
                  <p className="text-sm text-[var(--color-text-muted)] mb-1">Recommended Cell Tech</p>
                  <p className="font-semibold text-slate-800">{recommendation.panel_type}</p>
                </div>
                <div className="border-b border-slate-100 pb-3">
                  <p className="text-sm text-[var(--color-text-muted)] mb-1">Module Capacity</p>
                  <p className="font-semibold text-slate-800">{recommendation.capacity_kw * 1000} Watts</p>
                </div>
                <div>
                  <p className="text-sm text-[var(--color-text-muted)] mb-1">Est. Conversion Efficiency</p>
                  <p className="font-semibold text-emerald-600">{recommendation.efficiency * 100}%</p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-slate-500">No specific hardware recommendations provided.</p>
            )}
          </div>
          
          <div className="mt-6 pt-6 border-t border-slate-200">
            <h4 className="text-sm font-semibold text-[var(--color-text-main)] mb-2 flex items-center gap-2">
              <TreePine size={16} className="text-emerald-500" /> Environmental Impact
            </h4>
            <p className="text-2xl font-bold text-slate-800">{co2.toLocaleString()} <span className="text-sm font-medium text-slate-500">kg CO2/yr offset</span></p>
          </div>
        </div>

        {/* ROI Chart */}
        <div className="glass-card p-6 lg:col-span-2">
           <h3 className="text-lg font-bold text-[var(--color-text-main)] mb-6">10-Year Financial Projection</h3>
           <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} tickFormatter={(val) => `$${val}`} />
                <RechartsTooltip 
                  cursor={{fill: '#f1f5f9'}} 
                  contentStyle={{borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                  formatter={(value) => [`$${value.toLocaleString()}`, undefined]}
                />
                <Legend iconType="circle" wrapperStyle={{paddingTop: '20px'}} />
                <ReferenceLine y={0} stroke="#cbd5e1" />
                <Bar dataKey="Utility Cost (No Solar)" fill="#94a3b8" radius={[4, 4, 0, 0]} maxBarSize={40} />
                <Bar dataKey="Solar Net Impact" fill="var(--color-primary-500)" radius={[4, 4, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
           </div>
        </div>
      </div>

      {warnings && warnings.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mt-6">
          <h3 className="flex items-center gap-2 text-amber-800 font-semibold mb-3">
            <AlertCircle size={18} />
            Detected Considerations
          </h3>
          <ul className="list-disc list-inside space-y-1 text-amber-700 text-sm">
            {warnings.map((issue, idx) => (
              <li key={idx}>{issue}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ResultsDisplay;
