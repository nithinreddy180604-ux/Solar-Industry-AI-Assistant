import React from 'react';
import { Clock, Map, ChevronRight } from 'lucide-react';

// Mock history data
const mockHistory = [
  { id: '1029', date: 'Oct 14, 2026', location: '123 Main St, Springfield', roi: '6.8 yrs', yield: '9.6 MWh', status: 'Completed' },
  { id: '1028', date: 'Oct 12, 2026', location: '45 Industrial Pkwy, Tech City', roi: '5.2 yrs', yield: '45.2 MWh', status: 'Completed' },
  { id: '1027', date: 'Oct 08, 2026', location: '88 Oak Lane, Rivertown', roi: '7.1 yrs', yield: '8.4 MWh', status: 'Completed' },
  { id: '1026', date: 'Sep 30, 2026', location: '200 Corporate Blvd, Metro', roi: '--', yield: '--', status: 'Failed: Low Res' },
];

const History = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-[var(--color-text-main)] flex items-center gap-3">
            <Clock className="text-[var(--color-primary-600)]" size={28} />
            Assessment History
          </h1>
          <p className="text-[var(--color-text-muted)] mt-1">Review your previously generated solar potential reports.</p>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="py-4 px-6 font-semibold text-slate-600 text-sm uppercase tracking-wider">Report ID</th>
                <th className="py-4 px-6 font-semibold text-slate-600 text-sm uppercase tracking-wider">Location</th>
                <th className="py-4 px-6 font-semibold text-slate-600 text-sm uppercase tracking-wider">Date</th>
                <th className="py-4 px-6 font-semibold text-slate-600 text-sm uppercase tracking-wider">Est. Yield</th>
                <th className="py-4 px-6 font-semibold text-slate-600 text-sm uppercase tracking-wider">ROI</th>
                <th className="py-4 px-6 font-semibold text-slate-600 text-sm uppercase tracking-wider">Status</th>
                <th className="py-4 px-6 font-semibold text-slate-600 text-sm uppercase tracking-wider text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {mockHistory.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-4 px-6 text-sm font-medium text-slate-900">#{item.id}</td>
                  <td className="py-4 px-6 text-sm text-slate-600 flex items-center gap-2">
                    <Map size={14} className="text-slate-400" />
                    {item.location}
                  </td>
                  <td className="py-4 px-6 text-sm text-slate-600">{item.date}</td>
                  <td className="py-4 px-6 text-sm font-medium text-[var(--color-text-main)]">{item.yield}</td>
                  <td className="py-4 px-6 text-sm text-emerald-600 font-medium">{item.roi}</td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      item.status.includes('Failed') ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button className="text-[var(--color-primary-600)] hover:text-[var(--color-primary-700)] font-medium text-sm flex items-center justify-end gap-1 w-full" disabled={item.status.includes('Failed')}>
                      View <ChevronRight size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default History;
