import React, { useState } from 'react';
import { 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  AlertOctagon, 
  Layers, 
  Info, 
  Ruler 
} from 'lucide-react';
import { defectTypes } from '../data/mockData';

const DefectHeatmap = ({ inspection }) => {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [selectedDefect, setSelectedDefect] = useState(inspection?.defects[0] || null);
  const [visibleLayers, setVisibleLayers] = useState({
    CRACK: true,
    CORROSION: true,
    DAMAGE: true,
    SPALLING: true,
    LEAKAGE: true,
    DEFORMATION: true,
  });

  if (!inspection) {
    return (
      <div className="p-12 text-center text-slate-400 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
        Select or upload an inspection to view defect heatmap overlay.
      </div>
    );
  }

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.25, 3));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.25, 1));
  const handleReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const toggleLayer = (type) => {
    setVisibleLayers(prev => ({
      ...prev,
      [type]: !prev[type]
    }));
  };

  const getSeverityColor = (severity) => {
    switch (severity.toLowerCase()) {
      case 'critical': return 'bg-red-600 text-white';
      case 'high': return 'bg-red-500 text-white';
      case 'medium': return 'bg-amber-500 text-slate-900';
      default: return 'bg-green-500 text-white';
    }
  };

  const getSeverityBorder = (severity) => {
    switch (severity.toLowerCase()) {
      case 'critical': return 'border-red-600 shadow-red-500/50 ring-red-500/30';
      case 'high': return 'border-red-500 shadow-red-400/50 ring-red-500/30';
      case 'medium': return 'border-amber-500 shadow-amber-400/50 ring-amber-500/30';
      default: return 'border-green-500 shadow-green-400/50 ring-green-500/30';
    }
  };

  const activeDefects = inspection.defects.filter(d => visibleLayers[d.type]);

  return (
    <div className="w-full flex flex-col space-y-6">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-200 dark:border-slate-800 gap-4">
        <div>
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 font-sans">
            Facial Scanning Overlay: {inspection.buildingName}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-sans mt-1">
            Analyze spatial distribution of structural defects. Click pin markers for diagnostics.
          </p>
        </div>
        
        {/* Layer Filters */}
        <div className="flex flex-wrap gap-2">
          {Object.keys(visibleLayers).map((type) => {
            const hasDefect = inspection.defects.some(d => d.type === type);
            if (!hasDefect) return null;
            return (
              <button
                key={type}
                onClick={() => toggleLayer(type)}
                className={`text-[10px] font-bold px-2.5 py-1.5 rounded-full transition-all duration-200 border ${
                  visibleLayers[type]
                    ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'
                }`}
              >
                {defectTypes[type]?.name.split(' ')[0]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Viewer Workspace */}
        <div className="lg:col-span-2 relative bg-slate-900 rounded-xl overflow-hidden shadow-lg border border-slate-800 h-[480px] flex items-center justify-center group">
          
          {/* Zoom/Pan viewport wrapping */}
          <div 
            className="w-full h-full relative flex items-center justify-center transition-transform duration-200 origin-center select-none"
            style={{ transform: `scale(${zoom}) translate(${pan.x}px, ${pan.y}px)` }}
          >
            {/* Base facade image */}
            <img
              src={inspection.imageUrl}
              alt="Building facade"
              className="max-w-full max-h-full object-contain pointer-events-none"
            />

            {/* Facade grid pattern simulating LIDAR/depth scan */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,24,38,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(18,24,38,0.1)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none opacity-40" />

            {/* Interactive Defect Regions Pins */}
            {activeDefects.map((defect) => {
              const isSelected = selectedDefect?.id === defect.id;
              return (
                <button
                  key={defect.id}
                  onClick={() => setSelectedDefect(defect)}
                  className={`absolute w-7 h-7 -mt-3.5 -ml-3.5 rounded-full flex items-center justify-center border-2 shadow-lg hover:scale-125 hover:z-20 transition-all duration-150 ring-4 ${
                    isSelected ? 'scale-125 z-10 animate-pulse' : ''
                  } ${getSeverityBorder(defect.severity)}`}
                  style={{ left: `${defect.x}%`, top: `${defect.y}%` }}
                >
                  <span className={`w-3.5 h-3.5 rounded-full ${
                    defect.severity.toLowerCase() === 'critical' ? 'bg-red-600' :
                    defect.severity.toLowerCase() === 'high' ? 'bg-red-500' :
                    defect.severity.toLowerCase() === 'medium' ? 'bg-amber-500' : 'bg-green-500'
                  }`} />
                </button>
              );
            })}
          </div>

          {/* Zoom and Overlay floating Controls */}
          <div className="absolute bottom-4 left-4 z-10 flex items-center space-x-1 bg-slate-950/80 backdrop-blur border border-slate-800 px-3 py-1.5 rounded-lg">
            <button
              onClick={handleZoomIn}
              className="p-1 text-slate-400 hover:text-white rounded"
              title="Zoom In"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            <button
              onClick={handleZoomOut}
              className="p-1 text-slate-400 hover:text-white rounded"
              title="Zoom Out"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <div className="w-px h-4 bg-slate-800 mx-1" />
            <button
              onClick={handleReset}
              className="p-1 text-slate-400 hover:text-white rounded"
              title="Reset Zoom"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
            <span className="text-[10px] font-mono font-semibold text-slate-500 pl-2">
              {(zoom * 100).toFixed(0)}%
            </span>
          </div>

          {/* Emergency overlay banner if critical defect is selected */}
          {selectedDefect?.severity.toLowerCase() === 'critical' && (
            <div className="absolute top-4 left-4 right-4 bg-red-600/90 border border-red-700 text-white font-sans text-xs font-semibold px-4 py-2.5 rounded-lg backdrop-blur shadow-md flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <AlertOctagon className="h-4 w-4 animate-bounce" />
                <span>CRITICAL DANGER: Urgent Shoring Recommended for Selected Zone!</span>
              </div>
              <span className="text-[10px] bg-white text-red-700 px-2 py-0.5 rounded font-bold uppercase">
                Red Alert
              </span>
            </div>
          )}
        </div>

        {/* Diagnostic Panel Sidebar */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm flex flex-col h-[480px]">
          <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-700 pb-3 mb-4">
            AI Defect Diagnostics
          </h3>

          {selectedDefect ? (
            <div className="flex-1 flex flex-col justify-between overflow-y-auto pr-1">
              <div className="space-y-4">
                {/* Defect Header & Badges */}
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-slate-400 font-semibold">{selectedDefect.id}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${getSeverityColor(selectedDefect.severity)}`}>
                      {selectedDefect.severity} Severity
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-slate-800 dark:text-slate-100 font-sans mt-2">
                    {defectTypes[selectedDefect.type]?.name || selectedDefect.type}
                  </h4>
                </div>

                {/* AI Statistics Gauges */}
                <div className="grid grid-cols-2 gap-3 bg-slate-50 dark:bg-slate-850 p-3 rounded-lg border border-slate-100 dark:border-slate-750">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-sans">Confidence</span>
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-100 font-mono">
                      {(selectedDefect.confidence * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-sans">GPS Grid Ref</span>
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-100 font-mono">
                      X: {selectedDefect.x} / Y: {selectedDefect.y}
                    </span>
                  </div>
                </div>

                {/* Dimensions measurements */}
                {(selectedDefect.width !== 'N/A' || selectedDefect.depth !== 'N/A') && (
                  <div className="space-y-2">
                    <div className="flex items-center space-x-1.5 text-xs text-slate-500 dark:text-slate-400 font-semibold">
                      <Ruler className="h-3.5 w-3.5" />
                      <span>Defect Dimensions</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs font-sans">
                      {selectedDefect.width !== 'N/A' && (
                        <div className="bg-slate-100 dark:bg-slate-900 p-2 rounded">
                          <span className="text-[10px] text-slate-500 block">Est. Width</span>
                          <span className="font-bold font-mono text-slate-800 dark:text-slate-200">{selectedDefect.width}</span>
                        </div>
                      )}
                      {selectedDefect.depth !== 'N/A' && (
                        <div className="bg-slate-100 dark:bg-slate-900 p-2 rounded">
                          <span className="text-[10px] text-slate-500 block">Est. Penetration</span>
                          <span className="font-bold font-mono text-slate-800 dark:text-slate-200">{selectedDefect.depth}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Description */}
                <div>
                  <div className="flex items-center space-x-1.5 text-xs text-slate-500 dark:text-slate-400 font-semibold mb-1">
                    <Info className="h-3.5 w-3.5" />
                    <span>Observation Logs</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 font-sans leading-relaxed">
                    {selectedDefect.description}
                  </p>
                </div>
              </div>

              {/* Maintenance Recommended Action */}
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700">
                <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold block mb-2 font-sans">
                  Recommended Action (PE Guideline)
                </span>
                <p className="text-xs text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/50 p-3 rounded-lg leading-relaxed font-sans">
                  {defectTypes[selectedDefect.type]?.actions[selectedDefect.severity.toLowerCase()] || 
                    'Monitor regularly during inspection rounds.'}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center text-center text-slate-400 text-xs font-sans">
              Click on a pin coordinate on the scanning viewer to display visual defect details.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DefectHeatmap;
