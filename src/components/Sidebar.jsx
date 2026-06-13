import React from 'react';
import { 
  LayoutDashboard, 
  ClipboardCheck, 
  MapPin, 
  Activity, 
  Flame, 
  ShieldAlert, 
  History, 
  FileText, 
  User, 
  X,
  Compass
} from 'lucide-react';

const Sidebar = ({ activePage, setActivePage, isOpen, setIsOpen }) => {
  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'inspect', name: 'New Inspection', icon: ClipboardCheck },
    { id: 'mapping', name: 'Location & Map', icon: MapPin },
    { id: 'results', name: 'AI Analysis', icon: Activity },
    { id: 'heatmap', name: 'Defect Heatmap', icon: Flame },
    { id: 'risk', name: 'Risk Assessment', icon: ShieldAlert },
    { id: 'history', name: 'Inspection History', icon: History },
    { id: 'report', name: 'Report Generator', icon: FileText },
    { id: 'profile', name: 'Profile & Settings', icon: User },
  ];

  return (
    <>
      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside 
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-slate-900 text-slate-100 border-r border-slate-800 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:static lg:h-screen`}
      >
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <Compass className="h-8 w-8 text-blue-500 animate-spin-slow" />
            <div>
              <h1 className="text-md font-bold tracking-tight text-white font-sans leading-tight">CivicScanner</h1>
              <p className="text-[10px] text-slate-400 font-sans uppercase tracking-widest font-semibold">Defect AI Platform</p>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="lg:hidden text-slate-400 hover:text-white p-1 rounded-lg focus:outline-none"
            aria-label="Close Sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActivePage(item.id);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg font-sans font-medium text-sm transition-all duration-200 ${
                  isActive 
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20' 
                    : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-100'
                }`}
              >
                <Icon className={`h-5 w-5 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-100'}`} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer Info */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/40 text-center">
          <p className="text-[11px] text-slate-500 font-medium font-sans">
            Inspector Portal v1.2.0
          </p>
          <p className="text-[10px] text-slate-600 font-sans mt-0.5">
            © 2026 MCIA Structural Systems
          </p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
