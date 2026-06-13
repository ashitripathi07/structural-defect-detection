import React from 'react';
import { 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldAlert, 
  Info, 
  Percent,
  Gauge
} from 'lucide-react';
import { defectTypes } from '../data/mockData';

const AIResultsView = ({ inspection, setActivePage }) => {
  if (!inspection) {
    return (
      <div className="p-12 text-center text-slate-400 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
        Please select an inspection to review the AI analysis diagnostics.
      </div>
    );
  }

  // Six standard categories
  const categories = [
    { key: 'CRACK', name: 'Crack Detection' },
    { key: 'CORROSION', name: 'Corrosion Detection' },
    { key: 'DAMAGE', name: 'Surface Damage Detection' },
    { key: 'SPALLING', name: 'Spalling Detection' },
    { key: 'LEAKAGE', name: 'Water Leakage Detection' },
    { key: 'DEFORMATION', name: 'Structural Deformation Detection' }
  ];

  // Helper to map severity
  const getSeverityBadge = (severity) => {
    switch (severity.toLowerCase()) {
      case 'critical':
        return 'bg-red-650 text-white border-red-700 animate-pulse';
      case 'high':
        return 'bg-red-100 text-red-700 border-red-200 dark:bg-red-950/20 dark:text-red-400 dark:border-red-900/50';
      case 'medium':
        return 'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/50';
      default:
        return 'bg-green-150 text-green-700 border-green-200 dark:bg-green-950/20 dark:text-green-400 dark:border-green-900/50';
    }
  };

  return (
    <div className="w-full flex flex-col space-y-6">
      
      {/* Overview stats bar */}
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 p-5 rounded-xl shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
            AI Scan Results Summary
          </span>
          <h3 className="text-base font-bold text-slate-850 dark:text-slate-100 font-sans mt-1">
            {inspection.buildingName} - Facade Scan Archive ({inspection.date})
          </h3>
        </div>
        
        {/* Overall Confidence Indicator */}
        <div className="flex items-center space-x-3 bg-slate-50 dark:bg-slate-850 border border-slate-150 dark:border-slate-750 px-4 py-2 rounded-xl text-xs">
          <Gauge className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          <div>
            <span className="text-[10px] text-slate-400 block font-semibold uppercase">Scanner Confidence</span>
            <span className="font-bold text-slate-800 dark:text-slate-100 font-mono">
              Avg. 94.6% Acc.
            </span>
          </div>
        </div>
      </div>

      {/* Six Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => {
          // Check if defect is flagged in current inspection record
          const defect = inspection.defects.find(d => d.type === cat.key);
          const isFlagged = !!defect;

          return (
            <div 
              key={cat.key}
              className={`border rounded-xl p-5 shadow-sm transition-all duration-200 flex flex-col justify-between h-[280px] bg-white dark:bg-slate-800 ${
                isFlagged 
                  ? 'border-red-200 dark:border-red-900/50 hover:border-red-500/50 dark:hover:border-red-400/40 ring-1 ring-red-50 dark:ring-red-950/20' 
                  : 'border-slate-200 dark:border-slate-800 hover:border-blue-500/30 dark:hover:border-blue-400/20'
              }`}
            >
              <div>
                {/* Header: Title and checkmark/warning badge */}
                <div className="flex justify-between items-start">
                  <h4 className="text-sm font-bold text-slate-850 dark:text-slate-100 font-sans leading-tight">
                    {cat.name}
                  </h4>
                  {isFlagged ? (
                    <span className="flex-shrink-0 p-1.5 rounded-lg bg-red-50 dark:bg-red-950/30 text-red-500">
                      <ShieldAlert className="h-4.5 w-4.5" />
                    </span>
                  ) : (
                    <span className="flex-shrink-0 p-1.5 rounded-lg bg-green-50 dark:bg-green-950/30 text-green-500">
                      <CheckCircle2 className="h-4.5 w-4.5" />
                    </span>
                  )}
                </div>

                {/* Subtitle description */}
                <p className="text-[11px] text-slate-450 dark:text-slate-400 font-sans mt-2.5 leading-relaxed line-clamp-2">
                  {defectTypes[cat.key]?.description}
                </p>

                {/* Body Details: Severity & Confidence if detected */}
                {isFlagged ? (
                  <div className="mt-4 flex space-x-3 text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 block font-sans">Severity</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${getSeverityBadge(defect.severity)}`}>
                        {defect.severity}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block font-sans">Confidence</span>
                      <span className="font-bold text-slate-800 dark:text-slate-100 font-mono inline-flex items-center space-x-0.5 mt-0.5">
                        <Percent className="h-3 w-3 text-slate-400" />
                        <span>{(defect.confidence * 100).toFixed(1)}%</span>
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 text-[11px] text-green-600 dark:text-green-400 font-medium font-sans flex items-center space-x-1.5">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>No anomaly detected (Acc. 99.8%)</span>
                  </div>
                )}
              </div>

              {/* Recommended Action / Safe guidelines */}
              <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-700">
                <span className="text-[9px] uppercase tracking-widest text-slate-400 font-bold block mb-1">
                  Engineers Recommendation
                </span>
                <p className="text-[11px] font-sans text-slate-650 dark:text-slate-300 leading-snug line-clamp-2">
                  {isFlagged 
                    ? defectTypes[cat.key]?.actions[defect.severity.toLowerCase()]
                    : 'Maintain regular field observations during scheduled audits.'
                  }
                </p>
              </div>

            </div>
          );
        })}
      </div>

      {/* Workspace Shortcut Navigation */}
      <div className="bg-blue-50/20 dark:bg-blue-950/10 border border-blue-100 dark:border-blue-900/40 p-4 rounded-xl flex flex-col sm:flex-row justify-between items-center text-xs gap-3">
        <span className="text-slate-600 dark:text-slate-350 font-medium font-sans">
          Would you like to analyze these defects localized on the high-resolution image?
        </span>
        <button
          onClick={() => setActivePage('heatmap')}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-lg text-xs transition-colors shadow-sm"
        >
          View Heatmap Overlay
        </button>
      </div>

    </div>
  );
};

export default AIResultsView;
