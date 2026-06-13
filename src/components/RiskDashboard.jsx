import React from 'react';
import { 
  ShieldCheck, 
  ShieldAlert, 
  Clock, 
  FileText, 
  Wrench,
  AlertTriangle,
  ChevronRight
} from 'lucide-react';

const RiskDashboard = ({ inspection, setActivePage }) => {
  if (!inspection) {
    return (
      <div className="p-12 text-center text-slate-400 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
        Select an inspection record to display the risk assessment dashboard.
      </div>
    );
  }

  const { healthScore, riskScore, status, defects } = inspection;

  const isCritical = status === 'Critical';
  const isHighRisk = status === 'High-Risk' || isCritical;

  const getPriority = () => {
    if (isCritical) return { name: 'IMMEDIATE', color: 'text-red-650 bg-red-100 dark:bg-red-950/30' };
    if (status === 'High-Risk') return { name: 'HIGH', color: 'text-red-500 bg-red-50 dark:bg-red-950/20' };
    if (status === 'Moderate-Risk') return { name: 'SCHEDULED', color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/20' };
    return { name: 'ROUTINE', color: 'text-green-500 bg-green-50 dark:bg-green-950/20' };
  };

  const priority = getPriority();

  // Speedometer pointer math
  const rotationDegrees = (riskScore / 100) * 180 - 90; // scale 0-100 to -90 to +90 degrees

  return (
    <div className="w-full flex flex-col space-y-6">
      
      {/* Critical Alarm banner */}
      {isHighRisk && (
        <div className="bg-red-600 border border-red-700 text-white p-4 rounded-xl flex items-center justify-between shadow-lg">
          <div className="flex items-center space-x-3">
            <AlertTriangle className="h-6 w-6 animate-bounce" />
            <div>
              <h4 className="text-sm font-bold font-sans">Emergency Struct Safety Warning!</h4>
              <p className="text-xs text-red-100 font-sans mt-0.5">
                {isCritical 
                  ? 'Immediate shoring installation and evacuation recommended. Tilt/deformation exceeds safety envelope.' 
                  : 'Exposed structural steel and spalls logged. CFRP reinforcement recommended within 30 days.'}
              </p>
            </div>
          </div>
          <button 
            onClick={() => setActivePage('report')}
            className="bg-white hover:bg-slate-100 text-red-750 font-bold px-3 py-1.5 rounded-lg text-[10px] uppercase transition-colors"
          >
            Export Alert File
          </button>
        </div>
      )}

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Speedometer Risk Score Dial Card */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 p-5 rounded-xl shadow-sm flex flex-col items-center justify-between text-center min-h-[360px]">
          <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-700 pb-2 w-full">
            Safety Hazard Index
          </h3>

          {/* Semi-Circle SVG Dial */}
          <div className="relative w-48 h-24 overflow-hidden mt-6">
            {/* Background Arch */}
            <svg className="w-full h-full" viewBox="0 0 100 50">
              <path 
                d="M 10 50 A 40 40 0 0 1 90 50" 
                fill="none" 
                stroke="#e2e8f0" 
                strokeWidth="12" 
                strokeLinecap="round"
                className="dark:stroke-slate-700"
              />
              <path 
                d="M 10 50 A 40 40 0 0 1 90 50" 
                fill="none" 
                stroke="url(#dialGradient)" 
                strokeWidth="12" 
                strokeLinecap="round"
                strokeDasharray="125"
                strokeDashoffset={125 - (125 * (riskScore / 100))}
              />
              <defs>
                <linearGradient id="dialGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="60%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#ef4444" />
                </linearGradient>
              </defs>
            </svg>

            {/* Needle indicator */}
            <div 
              className="absolute bottom-0 left-1/2 w-1.5 h-16 bg-slate-900 dark:bg-slate-200 rounded-full origin-bottom -translate-x-1/2 transition-transform duration-1000 ease-out"
              style={{ transform: `translateX(-50%) rotate(${rotationDegrees}deg)` }}
            />
            {/* Center Pivot Pin */}
            <div className="absolute bottom-0 left-1/2 w-4 h-4 bg-slate-900 dark:bg-white rounded-full -translate-x-1/2 translate-y-1/2 border-2 border-white dark:border-slate-900" />
          </div>

          {/* Value display */}
          <div className="mt-4">
            <span className="text-[10px] text-slate-400 block font-sans">Hazard Risk Level</span>
            <span className="text-3xl font-black text-slate-800 dark:text-slate-100 font-mono tracking-tight leading-none mt-1">
              {riskScore} / 100
            </span>
          </div>

          {/* Status badge */}
          <div className="mt-3">
            <span className={`px-3.5 py-1 rounded-full text-xs font-bold font-sans uppercase ${
              isCritical ? 'bg-red-600 text-white' :
              status === 'High-Risk' ? 'bg-red-100 text-red-700 dark:bg-red-950/20 dark:text-red-400' :
              status === 'Moderate-Risk' ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400' :
              'bg-green-150 text-green-700 dark:bg-green-950/20 dark:text-green-400'
            }`}>
              {status} Verdict
            </span>
          </div>
        </div>

        {/* Structural Health Statistics Gauge Card */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 p-5 rounded-xl shadow-sm flex flex-col justify-between min-h-[360px]">
          <div>
            <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-700 pb-2">
              Structural Integrity Rating
            </h3>
            
            <div className="mt-6 flex justify-between items-center">
              <div>
                <span className="text-[10px] text-slate-400 block font-sans">Structural Health</span>
                <span className="text-2xl font-black text-slate-850 dark:text-slate-100 font-mono tracking-tight mt-1">
                  {healthScore}%
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block font-sans">Priority Level</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold block mt-1 uppercase ${priority.color}`}>
                  {priority.name}
                </span>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {/* Health progress bar */}
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between font-semibold">
                  <span className="text-slate-500">Integrity Health Limit</span>
                  <span>{healthScore}/100</span>
                </div>
                <div className="w-full bg-slate-150 dark:bg-slate-750 h-2.5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${
                      healthScore > 80 ? 'bg-green-500' :
                      healthScore > 60 ? 'bg-amber-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${healthScore}%` }}
                  />
                </div>
              </div>

              {/* Integrity status readouts */}
              <div className="grid grid-cols-2 gap-4 text-xs font-sans">
                <div className="bg-slate-50 dark:bg-slate-850 p-3 rounded-lg border border-slate-100 dark:border-slate-750">
                  <span className="text-[10px] text-slate-400 block">Total Defects Logged</span>
                  <span className="text-base font-bold text-slate-850 dark:text-slate-100 font-mono">{defects.length}</span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-850 p-3 rounded-lg border border-slate-100 dark:border-slate-750">
                  <span className="text-[10px] text-slate-400 block">Action Timelines</span>
                  <span className="text-xs font-bold text-slate-850 dark:text-slate-100 font-sans mt-0.5">
                    {isCritical ? 'Within 24 Hours' :
                     status === 'High-Risk' ? 'Within 30 Days' :
                     status === 'Moderate-Risk' ? 'Within 90 Days' : 'Routine Cycle'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
            <span className="text-[10px] text-slate-400 block mb-1">Last inspected date</span>
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-350">{inspection.date}</span>
          </div>
        </div>

        {/* Maintenance Recommendation & Guidelines */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 p-5 rounded-xl shadow-sm flex flex-col justify-between min-h-[360px]">
          <div>
            <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-700 pb-2">
              Maintenance Plan & Action Log
            </h3>
            
            <div className="mt-4 space-y-3">
              {defects.length === 0 ? (
                <div className="flex items-start space-x-3 text-xs">
                  <ShieldCheck className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-slate-700 dark:text-slate-200">System Fully Cleared</h4>
                    <p className="text-slate-500 leading-snug mt-0.5">
                      No structural defects found on building facades. Run routine inspections annually.
                    </p>
                  </div>
                </div>
              ) : (
                defects.slice(0, 2).map((def) => (
                  <div key={def.id} className="flex items-start space-x-3 text-xs border-b border-slate-100 dark:border-slate-700 pb-3 last:border-none last:pb-0">
                    <Wrench className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-slate-700 dark:text-slate-200">
                        Remedy for {def.id}
                      </h4>
                      <p className="text-slate-500 leading-snug mt-0.5 font-medium line-clamp-3">
                        {def.description} Use high-grade repair procedures.
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
            <button
              onClick={() => setActivePage('report')}
              className="w-full py-2.5 px-4 bg-slate-50 dark:bg-slate-850 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-750 rounded-lg text-xs font-bold transition-colors flex items-center justify-center space-x-1"
            >
              <span>Build Maintenance Schedule</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

      </div>
      
    </div>
  );
};

export default RiskDashboard;
