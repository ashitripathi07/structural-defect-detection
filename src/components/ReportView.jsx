import React, { useState } from 'react';
import { 
  Printer, 
  Download, 
  Share2, 
  FileCheck, 
  Compass, 
  MapPin, 
  Calendar, 
  User, 
  CheckCircle2 
} from 'lucide-react';
import { defectTypes } from '../data/mockData';

const ReportView = ({ inspection }) => {
  const [isSharing, setIsSharing] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  if (!inspection) {
    return (
      <div className="p-12 text-center text-slate-400 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
        Select an inspection record to display the report preview.
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      // Simulate file download by creating a mock JSON file and downloading it
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(inspection, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `structural_report_${inspection.id}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
    }, 1200);
  };

  const handleShare = () => {
    setIsSharing(true);
    navigator.clipboard.writeText(window.location.href);
    setTimeout(() => setIsSharing(false), 2000);
  };

  return (
    <div className="w-full flex flex-col space-y-6">
      
      {/* Action Header controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-200 dark:border-slate-800 gap-4 print:hidden">
        <div>
          <h3 className="text-sm font-bold text-slate-850 dark:text-slate-100 font-sans">
            Inspection Report Portal
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-sans mt-0.5">
            Export, download, or distribute signed digital inspection files.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {/* Share */}
          <button
            onClick={handleShare}
            className="flex items-center space-x-1.5 text-xs font-bold bg-white dark:bg-slate-850 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-750 transition-colors"
          >
            <Share2 className="h-4 w-4" />
            <span>{isSharing ? 'Copied URL!' : 'Share'}</span>
          </button>
          
          {/* Download JSON data */}
          <button
            onClick={handleDownload}
            className="flex items-center space-x-1.5 text-xs font-bold bg-white dark:bg-slate-850 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-750 transition-colors"
          >
            <Download className={`h-4 w-4 ${isDownloading ? 'animate-bounce' : ''}`} />
            <span>{isDownloading ? 'Bundling...' : 'Download JSON'}</span>
          </button>
          
          {/* Print / PDF Trigger */}
          <button
            onClick={handlePrint}
            className="flex items-center space-x-1.5 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-sm transition-colors"
          >
            <Printer className="h-4 w-4" />
            <span>Print / Export PDF</span>
          </button>
        </div>
      </div>

      {/* A4 Report Sheet visual container */}
      <div className="bg-white text-slate-850 border border-slate-350 shadow-xl rounded-xl p-8 max-w-4xl mx-auto w-full print:border-none print:shadow-none print:p-0 print:m-0 font-sans text-left">
        
        {/* Report Header Logo & Title */}
        <div className="flex justify-between items-start border-b-2 border-slate-900 pb-6">
          <div className="flex items-center space-x-3">
            <Compass className="h-10 w-10 text-blue-600" />
            <div>
              <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight font-sans">
                CivicScanner AI
              </h2>
              <span className="text-[9px] uppercase tracking-widest font-black text-slate-500 font-sans block -mt-1">
                Structural Systems Laboratory
              </span>
            </div>
          </div>
          <div className="text-right">
            <h1 className="text-lg font-black text-slate-950 font-sans uppercase">
              Inspection Diagnostic Report
            </h1>
            <p className="text-xs text-slate-500 font-mono mt-0.5 font-semibold">
              Ref ID: {inspection.id}
            </p>
          </div>
        </div>

        {/* Top summary row: Metadata and Safety status */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-6 border-b border-slate-200 text-xs">
          
          {/* Metadata Block */}
          <div className="space-y-2 col-span-2">
            <h4 className="font-bold text-slate-500 uppercase tracking-widest text-[9px] font-sans">
              Building Specifications
            </h4>
            <table className="w-full">
              <tbody>
                <tr className="border-b border-slate-100">
                  <td className="py-1 font-bold text-slate-500 w-1/3">Building Name:</td>
                  <td className="py-1 text-slate-850 font-semibold">{inspection.buildingName}</td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="py-1 font-bold text-slate-500">Structure Type:</td>
                  <td className="py-1 text-slate-850 font-semibold">{inspection.buildingType}</td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="py-1 font-bold text-slate-500">Vertical Floors:</td>
                  <td className="py-1 text-slate-850 font-semibold">{inspection.floors} storeys</td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="py-1 font-bold text-slate-500">Erection Year:</td>
                  <td className="py-1 text-slate-850 font-semibold">{inspection.constructionYear} ({2026 - inspection.constructionYear} years old)</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Health status block */}
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex flex-col justify-between">
            <h4 className="font-bold text-slate-500 uppercase tracking-widest text-[9px] font-sans">
              Overall Safety Verdict
            </h4>
            <div className="my-2 flex items-center space-x-2">
              <span className={`h-3 w-3 rounded-full ${
                inspection.status === 'Safe' ? 'bg-green-500' :
                inspection.status === 'Moderate-Risk' ? 'bg-amber-500' : 'bg-red-500'
              }`} />
              <span className="text-sm font-bold text-slate-900 font-sans uppercase">
                {inspection.status}
              </span>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-[10px]">
                <span className="text-slate-500">Structural Health:</span>
                <span className="font-bold text-slate-900">{inspection.healthScore}%</span>
              </div>
              <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full ${
                    inspection.healthScore > 80 ? 'bg-green-600' :
                    inspection.healthScore > 60 ? 'bg-amber-500' : 'bg-red-600'
                  }`}
                  style={{ width: `${inspection.healthScore}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Location & GPS Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-6 border-b border-slate-200 text-xs">
          <div className="flex items-start space-x-2.5">
            <MapPin className="h-5 w-5 text-slate-400 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-bold text-slate-500 uppercase tracking-widest text-[9px] font-sans">
                Inspection Coordinates
              </h4>
              <p className="font-bold text-slate-850 mt-1 font-mono">
                Lat: {inspection.gps.lat.toFixed(5)} / Lng: {inspection.gps.lng.toFixed(5)}
              </p>
              <p className="text-slate-500 mt-1 leading-snug font-medium">
                {inspection.address}
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-2.5">
            <Calendar className="h-5 w-5 text-slate-400 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-bold text-slate-500 uppercase tracking-widest text-[9px] font-sans">
                Timeline & Environment
              </h4>
              <p className="font-bold text-slate-850 mt-1 font-sans">
                Scan Date: {inspection.date}
              </p>
              <p className="text-slate-500 mt-1 leading-snug font-medium">
                Site Climate: {inspection.weather.temp}°C / {inspection.weather.humidity}% RH ({inspection.weather.condition})
              </p>
            </div>
          </div>
        </div>

        {/* AI defect inspection lists table */}
        <div className="py-6">
          <h4 className="font-bold text-slate-500 uppercase tracking-widest text-[9px] mb-3 font-sans">
            AI Detected Structural Defects Inventory
          </h4>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-slate-300 font-bold text-slate-500">
                  <td className="py-2.5 w-20">Defect ID</td>
                  <td className="py-2.5 w-36">Defect Type</td>
                  <td className="py-2.5 w-24">Severity</td>
                  <td className="py-2.5 w-24">Confidence</td>
                  <td className="py-2.5 w-32">Dimensions</td>
                  <td className="py-2.5">Description</td>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {inspection.defects.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="py-6 text-center text-slate-400 font-semibold font-sans">
                      No structural defects detected on building images.
                    </td>
                  </tr>
                ) : (
                  inspection.defects.map((defect) => (
                    <tr key={defect.id} className="align-top font-sans">
                      <td className="py-3 font-mono font-bold text-slate-500">{defect.id}</td>
                      <td className="py-3 font-bold text-slate-900">{defectTypes[defect.type]?.name || defect.type}</td>
                      <td className="py-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase inline-block ${
                          defect.severity === 'Critical' ? 'bg-red-100 text-red-800' :
                          defect.severity === 'High' ? 'bg-red-50/70 text-red-700' :
                          defect.severity === 'Medium' ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'
                        }`}>
                          {defect.severity}
                        </span>
                      </td>
                      <td className="py-3 font-mono text-slate-600">{(defect.confidence * 100).toFixed(1)}%</td>
                      <td className="py-3 font-mono text-slate-700">
                        W: {defect.width} <br /> D: {defect.depth}
                      </td>
                      <td className="py-3 text-slate-600 leading-snug">
                        {defect.description}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Action recommendations block */}
        <div className="py-4 bg-slate-50 border border-slate-200 rounded-lg p-4 text-xs mt-4">
          <h4 className="font-bold text-slate-700 uppercase tracking-widest text-[9px] mb-2.5 font-sans">
            Engineering Action Plan Recommendations
          </h4>
          <ol className="list-decimal list-inside space-y-2 text-slate-600 font-sans">
            {inspection.defects.map((defect) => (
              <li key={defect.id} className="leading-snug">
                <span className="font-bold text-slate-800">{defect.id} ({defectTypes[defect.type]?.name.split(' ')[0]}): </span>
                <span>{defectTypes[defect.type]?.actions[defect.severity.toLowerCase()]}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Report Footer / Signature Area */}
        <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 gap-8 text-xs font-sans">
          <div>
            <span className="text-[9px] uppercase tracking-widest text-slate-400 font-bold block mb-1">
              Field Inspector Credentials
            </span>
            <div className="flex items-center space-x-2.5 mt-2">
              <User className="h-6 w-6 text-slate-400 flex-shrink-0" />
              <div>
                <p className="font-bold text-slate-900">{inspection.inspectorName}</p>
                <p className="text-slate-500 font-semibold text-[10px]">{inspection.organization}</p>
              </div>
            </div>
          </div>
          <div className="text-right flex flex-col items-end">
            <span className="text-[9px] uppercase tracking-widest text-slate-400 font-bold block mb-1">
              Safety Engineering Approval
            </span>
            <div className="mt-2 text-center inline-block">
              {/* Stamp lookalike */}
              <div className="border-2 border-green-600 text-green-600 text-[10px] font-black uppercase tracking-wider px-3 py-1.5 rounded transform -rotate-2 select-none inline-flex items-center space-x-1">
                <FileCheck className="h-3.5 w-3.5" />
                <span>Digitally Signed - CIVIC SCANNER</span>
              </div>
              <p className="text-[9px] text-slate-400 font-mono mt-1.5 font-medium">
                Signed on: {inspection.date} / PE Lic: {inspection.id.slice(4)}
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ReportView;
