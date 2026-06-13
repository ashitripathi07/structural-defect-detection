import React from 'react';
import { 
  Building, 
  Activity, 
  ShieldAlert, 
  FileText, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight,
  ClipboardList
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  Legend 
} from 'recharts';
import { mockInspections, mockTrendData } from '../data/mockData';

const DashboardView = ({ setActivePage, setSelectedInspection }) => {
  
  // Calculate aggregate stats
  const totalInspections = mockInspections.length;
  const uniqueBuildings = new Set(mockInspections.map(i => i.buildingName)).size;
  const totalDefects = mockInspections.reduce((acc, curr) => acc + curr.defects.length, 0);
  const highRiskCount = mockInspections.filter(i => i.status === 'High-Risk' || i.status === 'Critical').length;

  const stats = [
    {
      title: 'Total Inspections',
      value: totalInspections,
      change: '+14% this month',
      isIncrease: true,
      icon: ClipboardList,
      color: 'blue'
    },
    {
      title: 'Buildings Scanned',
      value: uniqueBuildings,
      change: '+3 new zones',
      isIncrease: true,
      icon: Building,
      color: 'indigo'
    },
    {
      title: 'Defects Logged',
      value: totalDefects,
      change: '+24 detections',
      isIncrease: true,
      icon: Activity,
      color: 'yellow'
    },
    {
      title: 'High-Risk Structures',
      value: highRiskCount,
      change: '-1 resolved',
      isIncrease: false,
      icon: ShieldAlert,
      color: 'red'
    }
  ];

  const handleRowClick = (inspection) => {
    setSelectedInspection(inspection);
    setActivePage('results');
  };

  return (
    <div className="w-full flex flex-col space-y-6">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-slate-900 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[url('https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&w=400&q=80')] bg-cover opacity-10 bg-center hidden md:block" />
        <div className="relative z-10 flex flex-col space-y-2">
          <h2 className="text-xl font-bold tracking-tight text-white mb-0 font-sans">
            Welcome Back, Inspector Vance
          </h2>
          <p className="text-xs text-blue-100 font-sans leading-relaxed max-w-lg">
            AI Scanners are operational. 4 building facades have active telemetry, and 12 structural nodes have been processed. Review high-priority safety verdicts below.
          </p>
          <div className="pt-2">
            <button 
              onClick={() => setActivePage('inspect')}
              className="bg-white hover:bg-slate-100 text-blue-700 font-bold px-4 py-2 rounded-lg text-xs transition-colors shadow-sm"
            >
              Initialize New Scan
            </button>
          </div>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          const isRed = stat.color === 'red';
          const isYellow = stat.color === 'yellow';
          const isIndigo = stat.color === 'indigo';
          return (
            <div 
              key={i} 
              className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 p-5 rounded-xl shadow-sm flex flex-col justify-between group hover:border-blue-500/50 dark:hover:border-blue-400/30 transition-all duration-200"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider font-sans">
                  {stat.title}
                </span>
                <div className={`p-2.5 rounded-lg ${
                  isRed ? 'bg-red-50 text-red-600 dark:bg-red-950/20 dark:text-red-400' :
                  isYellow ? 'bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400' :
                  isIndigo ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/20 dark:text-indigo-400' :
                  'bg-blue-50 text-blue-600 dark:bg-blue-950/20 dark:text-blue-400'
                }`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-2xl font-black text-slate-850 dark:text-slate-100 font-sans tracking-tight leading-none mb-2">
                  {stat.value}
                </h3>
                <div className="flex items-center space-x-1.5 text-xs">
                  {stat.isIncrease ? (
                    <ArrowUpRight className="h-3.5 w-3.5 text-green-500" />
                  ) : (
                    <ArrowDownRight className="h-3.5 w-3.5 text-red-500" />
                  )}
                  <span className={stat.isIncrease ? 'text-green-600 font-bold' : 'text-red-500 font-bold'}>
                    {stat.change}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Trend Area Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm flex flex-col">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-3 mb-4">
            <div>
              <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Defect Detection Trends
              </h3>
              <p className="text-[10px] text-slate-400 font-sans mt-0.5">
                Overview of logged defects vs total building inspections.
              </p>
            </div>
            <div className="flex items-center space-x-1 text-xs text-slate-500 font-semibold bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 px-2 py-1 rounded-lg">
              <TrendingUp className="h-3.5 w-3.5 text-blue-500" />
              <span>H1 Analytics</span>
            </div>
          </div>
          
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorDefects" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorHighRisk" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#dc2626" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#dc2626" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-slate-700" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1e293b', 
                    border: 'none', 
                    borderRadius: '8px', 
                    color: '#f8fafc',
                    fontSize: '12px'
                  }} 
                />
                <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '11px', fontWeight: 500 }} />
                <Area type="monotone" dataKey="defects" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorDefects)" name="Total Defects Logged" />
                <Area type="monotone" dataKey="highRisk" stroke="#dc2626" strokeWidth={2} fillOpacity={1} fill="url(#colorHighRisk)" name="High Risk Facades" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Severity Composition Bar Chart */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm flex flex-col">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-3 mb-4">
            <div>
              <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Inspection Efficiency
              </h3>
              <p className="text-[10px] text-slate-400 font-sans mt-0.5">
                Audit volumes and scanning velocity per month.
              </p>
            </div>
          </div>
          
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-slate-700" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1e293b', 
                    border: 'none', 
                    borderRadius: '8px', 
                    color: '#f8fafc',
                    fontSize: '12px'
                  }} 
                />
                <Legend verticalAlign="top" height={36} iconType="rect" wrapperStyle={{ fontSize: '11px', fontWeight: 500 }} />
                <Bar dataKey="inspections" fill="#6366f1" radius={[4, 4, 0, 0]} name="Audit Reports" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Recent Activity Table */}
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm flex flex-col">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-3 mb-4">
          <div>
            <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
              Recent Inspection Activity
            </h3>
            <p className="text-[10px] text-slate-400 font-sans mt-0.5">
              Click any structural record row to view dynamic diagnostic results.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse font-sans">
            <thead>
              <tr className="border-b border-slate-250 dark:border-slate-700 font-bold text-slate-500">
                <td className="py-2.5">Building Name</td>
                <td className="py-2.5">Structure Type</td>
                <td className="py-2.5">Inspector</td>
                <td className="py-2.5">Scan Date</td>
                <td className="py-2.5">Defects Found</td>
                <td className="py-2.5">Health Index</td>
                <td className="py-2.5 text-right">Safety Status</td>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {mockInspections.map((inspection) => (
                <tr 
                  key={inspection.id} 
                  onClick={() => handleRowClick(inspection)}
                  className="hover:bg-slate-50 dark:hover:bg-slate-750/30 cursor-pointer transition-colors duration-150"
                >
                  <td className="py-3.5 font-bold text-slate-850 dark:text-slate-200">
                    {inspection.buildingName}
                  </td>
                  <td className="py-3.5 text-slate-600 dark:text-slate-400 font-medium">
                    {inspection.buildingType}
                  </td>
                  <td className="py-3.5 text-slate-600 dark:text-slate-400">
                    {inspection.inspectorName}
                  </td>
                  <td className="py-3.5 font-mono text-slate-500">
                    {inspection.date}
                  </td>
                  <td className="py-3.5 font-mono font-bold text-slate-700 dark:text-slate-300">
                    {inspection.defects.length} detections
                  </td>
                  <td className="py-3.5">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold font-mono">{inspection.healthScore}%</span>
                      <div className="w-16 bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${
                            inspection.healthScore > 80 ? 'bg-green-500' :
                            inspection.healthScore > 60 ? 'bg-amber-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${inspection.healthScore}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 text-right">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase inline-block ${
                      inspection.status === 'Safe' ? 'bg-green-150 text-green-800 dark:bg-green-950/30 dark:text-green-400' :
                      inspection.status === 'Moderate-Risk' ? 'bg-amber-150 text-amber-800 dark:bg-amber-950/30 dark:text-amber-400' :
                      'bg-red-150 text-red-800 dark:bg-red-950/30 dark:text-red-450'
                    }`}>
                      {inspection.status}
                    </span>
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

export default DashboardView;
