import React, { useState } from 'react';
import { 
  User, 
  Building2, 
  Settings, 
  Mail, 
  Phone, 
  ShieldCheck, 
  Sun, 
  Moon, 
  Sliders, 
  BellRing 
} from 'lucide-react';
import { inspectorProfile } from '../data/mockData';

const ProfileView = ({ theme, setTheme }) => {
  const [alertFrequency, setAlertFrequency] = useState('immediate');
  const [backupSync, setBackupSync] = useState(true);
  const [gpsLog, setGpsLog] = useState(true);

  return (
    <div className="w-full flex flex-col space-y-6">
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Profile Card Summary */}
        <div className="lg:col-span-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 p-6 rounded-xl shadow-sm flex flex-col justify-between items-center text-center">
          
          <div className="w-full flex flex-col items-center">
            {/* Avatar */}
            <div className="relative">
              <img
                src={inspectorProfile.avatarUrl}
                alt={inspectorProfile.name}
                className="h-28 w-28 rounded-2xl object-cover border-4 border-slate-50 dark:border-slate-850 shadow-md"
              />
              <span className="absolute bottom-1 right-1 h-5 w-5 bg-green-500 border-2 border-white dark:border-slate-800 rounded-full flex items-center justify-center" title="Active Account" />
            </div>

            {/* Inspector Identity */}
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 font-sans mt-4">
              {inspectorProfile.name}
            </h3>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold font-sans mt-0.5">
              {inspectorProfile.title}
            </span>
            <span className="text-[10px] font-mono text-blue-600 dark:text-blue-400 font-bold bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/50 px-2 py-0.5 rounded-full mt-2">
              PE License: {inspectorProfile.license}
            </span>

            {/* Visual breakdown details */}
            <div className="grid grid-cols-3 gap-2 w-full mt-6 text-center text-xs border-t border-b border-slate-100 dark:border-slate-700 py-4 font-sans">
              <div>
                <span className="text-[10px] text-slate-400 block font-semibold uppercase">Inspections</span>
                <span className="font-bold text-slate-800 dark:text-slate-200 text-sm mt-0.5 block">{inspectorProfile.stats.inspectionsCount}</span>
              </div>
              <div className="border-l border-r border-slate-100 dark:border-slate-700">
                <span className="text-[10px] text-slate-400 block font-semibold uppercase">Defects</span>
                <span className="font-bold text-slate-800 dark:text-slate-200 text-sm mt-0.5 block">{inspectorProfile.stats.defectsLogged}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block font-semibold uppercase">Saves</span>
                <span className="font-bold text-slate-800 dark:text-slate-200 text-sm mt-0.5 block">{inspectorProfile.stats.criticalSaves}</span>
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div className="w-full space-y-2.5 text-xs text-left mt-6 font-sans">
            <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-400">
              <Mail className="h-4 w-4" />
              <span className="truncate">{inspectorProfile.email}</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-400">
              <Phone className="h-4 w-4" />
              <span>{inspectorProfile.phone}</span>
            </div>
          </div>

        </div>

        {/* Configurations & System Settings */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Org specifications */}
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 p-5 rounded-xl shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-700 pb-3 flex items-center space-x-1.5">
              <Building2 className="h-4.5 w-4.5 text-slate-400" />
              <span>Organization Registry</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
              <div>
                <span className="text-[10px] text-slate-400 block font-semibold uppercase">Agency Authority</span>
                <span className="font-bold text-slate-800 dark:text-slate-100 mt-1 block">
                  {inspectorProfile.organization}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block font-semibold uppercase">Engineering Division</span>
                <span className="font-bold text-slate-800 dark:text-slate-100 mt-1 block">
                  {inspectorProfile.division}
                </span>
              </div>
            </div>
          </div>

          {/* Theme switcher & General options */}
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 p-5 rounded-xl shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-700 pb-3 flex items-center space-x-1.5">
              <Settings className="h-4.5 w-4.5 text-slate-400" />
              <span>Inspector Configurations</span>
            </h3>

            <div className="space-y-4 font-sans text-xs">
              
              {/* Theme Selector */}
              <div className="flex items-center justify-between border-b border-slate-50 dark:border-slate-700 pb-3">
                <div>
                  <span className="font-bold text-slate-700 dark:text-slate-200">Portal Visual Theme</span>
                  <p className="text-[10px] text-slate-400 mt-0.5">Toggle between dark cobalt metal and daylight clean layouts.</p>
                </div>
                <div className="flex bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-750 p-1 rounded-lg">
                  <button
                    onClick={() => setTheme('light')}
                    className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                      theme === 'light' 
                        ? 'bg-white text-slate-850 shadow-sm' 
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Sun className="h-3.5 w-3.5 text-amber-500" />
                    <span>Light</span>
                  </button>
                  <button
                    onClick={() => setTheme('dark')}
                    className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                      theme === 'dark' 
                        ? 'bg-slate-800 text-white shadow-sm' 
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Moon className="h-3.5 w-3.5 text-blue-400" />
                    <span>Dark</span>
                  </button>
                </div>
              </div>

              {/* Alert Frequencies */}
              <div className="flex items-center justify-between border-b border-slate-50 dark:border-slate-700 pb-3">
                <div>
                  <span className="font-bold text-slate-700 dark:text-slate-200">Critical Alert Frequency</span>
                  <p className="text-[10px] text-slate-400 mt-0.5">Define frequency for notifications regarding high-risk crack tags.</p>
                </div>
                <select
                  value={alertFrequency}
                  onChange={(e) => setAlertFrequency(e.target.value)}
                  className="px-3 py-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-750 rounded-lg text-xs font-bold text-slate-850 dark:text-slate-100 outline-none"
                >
                  <option value="immediate">Immediate Alerts</option>
                  <option value="hourly">Hourly Digest</option>
                  <option value="daily">Daily Summary</option>
                </select>
              </div>

              {/* Toggle Settings */}
              <div className="space-y-3 pt-1">
                {/* Cloud Sync */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-bold text-slate-700 dark:text-slate-200">Automatic Facade Cloud Backup</span>
                    <p className="text-[10px] text-slate-400 mt-0.5">Sync raw photography to central infrastructure safety vault.</p>
                  </div>
                  <button
                    onClick={() => setBackupSync(!backupSync)}
                    className={`w-11 h-6 rounded-full transition-colors relative ${
                      backupSync ? 'bg-blue-600' : 'bg-slate-200 dark:bg-slate-700'
                    }`}
                  >
                    <span className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${
                      backupSync ? 'translate-x-5' : 'translate-x-0'
                    }`} />
                  </button>
                </div>

                {/* GPS Log */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-bold text-slate-700 dark:text-slate-200">Track Inspection GPS Streams</span>
                    <p className="text-[10px] text-slate-400 mt-0.5">Embed spatial reference variables in metadata scan reports.</p>
                  </div>
                  <button
                    onClick={() => setGpsLog(!gpsLog)}
                    className={`w-11 h-6 rounded-full transition-colors relative ${
                      gpsLog ? 'bg-blue-600' : 'bg-slate-200 dark:bg-slate-700'
                    }`}
                  >
                    <span className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${
                      gpsLog ? 'translate-x-5' : 'translate-x-0'
                    }`} />
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default ProfileView;
