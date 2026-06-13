import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Calendar, 
  Building, 
  ChevronRight, 
  Clock, 
  ShieldCheck, 
  ShieldAlert,
  ArrowRight
} from 'lucide-react';
import { mockInspections } from '../data/mockData';

const HistoryView = ({ setActivePage, setSelectedInspection }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [buildingType, setBuildingType] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  // Filter logic
  const filteredInspections = mockInspections.filter((inspection) => {
    const matchesSearch = 
      inspection.buildingName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inspection.inspectorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inspection.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesType = buildingType === 'All' || inspection.buildingType === buildingType;
    const matchesStatus = statusFilter === 'All' || inspection.status === statusFilter;

    return matchesSearch && matchesType && matchesStatus;
  });

  const handleInspectDetails = (inspection) => {
    setSelectedInspection(inspection);
    setActivePage('results');
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Safe':
        return 'bg-green-100 text-green-800 dark:bg-green-950/20 dark:text-green-400 border-green-200 dark:border-green-900/50';
      case 'Moderate-Risk':
        return 'bg-amber-100 text-amber-800 dark:bg-amber-950/20 dark:text-amber-400 border-amber-200 dark:border-amber-900/50';
      default:
        return 'bg-red-100 text-red-800 dark:bg-red-950/20 dark:text-red-400 border-red-200 dark:border-red-900/50';
    }
  };

  return (
    <div className="w-full flex flex-col space-y-6">
      
      {/* Filtering Actions Panel */}
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 p-4 rounded-xl shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        {/* Search */}
        <div className="relative">
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 font-sans">
            Search Inspections
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by ID, building or inspector..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-850/50 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 font-sans"
            />
          </div>
        </div>

        {/* Building Type Filter */}
        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 font-sans">
            Building Type
          </label>
          <div className="relative">
            <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <select
              value={buildingType}
              onChange={(e) => setBuildingType(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-850/50 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-850 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 font-sans appearance-none"
            >
              <option value="All">All Types</option>
              <option value="Commercial">Commercial</option>
              <option value="Residential">Residential</option>
              <option value="Industrial">Industrial</option>
              <option value="Infrastructure">Infrastructure</option>
            </select>
          </div>
        </div>

        {/* Safety Status Filter */}
        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 font-sans">
            Safety Status
          </label>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-850/50 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-850 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 font-sans appearance-none"
            >
              <option value="All">All Statuses</option>
              <option value="Safe">Safe</option>
              <option value="Moderate-Risk">Moderate-Risk</option>
              <option value="High-Risk">High-Risk</option>
              <option value="Critical">Critical</option>
            </select>
          </div>
        </div>

      </div>

      {/* Timeline Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Vertical Timeline Activity Log */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 p-5 rounded-xl shadow-sm">
            <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-700 pb-3 mb-6">
              Inspections Activity Timeline
            </h3>

            <div className="relative border-l border-slate-200 dark:border-slate-700 ml-4 pl-6 space-y-8 py-2">
              {filteredInspections.map((inspection) => (
                <div key={inspection.id} className="relative group">
                  
                  {/* Timeline dot */}
                  <span className={`absolute -left-[31px] top-1 h-4 w-4 rounded-full border-4 border-white dark:border-slate-800 ${
                    inspection.status === 'Safe' ? 'bg-green-500' :
                    inspection.status === 'Moderate-Risk' ? 'bg-amber-500' : 'bg-red-500'
                  }`} />

                  {/* Log details */}
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2.5">
                      <span className="text-[10px] font-mono font-bold text-slate-400">{inspection.id}</span>
                      <span className="text-xs text-slate-400 font-semibold flex items-center space-x-1">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{inspection.date}</span>
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 font-sans leading-tight">
                      {inspection.buildingName}
                    </h4>

                    <div className="flex items-center space-x-3 text-xs">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold border uppercase ${getStatusBadge(inspection.status)}`}>
                        {inspection.status}
                      </span>
                      <span className="text-slate-500 font-medium">Health: {inspection.healthScore}%</span>
                      <span className="text-slate-400">|</span>
                      <span className="text-slate-500 font-medium">{inspection.defects.length} defects logged</span>
                    </div>

                    <p className="text-xs text-slate-500 dark:text-slate-400 font-sans leading-relaxed pt-1">
                      Facade scanning executed under {inspection.weather.condition} conditions. Structural analysis completed with {inspection.defects.filter(d => d.severity === 'High' || d.severity === 'Critical').length} critical alerts.
                    </p>

                    <div className="pt-2">
                      <button
                        onClick={() => handleInspectDetails(inspection)}
                        className="text-xs text-blue-600 dark:text-blue-400 font-bold hover:underline inline-flex items-center space-x-1"
                      >
                        <span>Open Details Diagnostics</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {filteredInspections.length === 0 && (
                <div className="p-6 text-center text-slate-400 text-xs font-sans">
                  No inspection logs found matching the filter criteria.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Summary Sidebar */}
        <div className="space-y-6">
          
          {/* Quick Statistics details */}
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 p-5 rounded-xl shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-700 pb-3">
              Archive Metrics Summary
            </h3>
            <div className="space-y-3 font-sans text-xs">
              <div className="flex justify-between py-1.5 border-b border-slate-50 dark:border-slate-700">
                <span className="text-slate-500">Searched Inspections</span>
                <span className="font-bold text-slate-800 dark:text-slate-100">{filteredInspections.length} logs</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-50 dark:border-slate-700">
                <span className="text-slate-500">High Risk & Critical</span>
                <span className="font-bold text-red-500">
                  {filteredInspections.filter(i => i.status === 'High-Risk' || i.status === 'Critical').length} flags
                </span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-slate-500">Safe Clearances</span>
                <span className="font-bold text-green-600">
                  {filteredInspections.filter(i => i.status === 'Safe').length} items
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default HistoryView;
