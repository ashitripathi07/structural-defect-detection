import React, { useState } from 'react';
import { 
  Menu, 
  Bell, 
  Sun, 
  Moon, 
  CloudSun,
  Search,
  CheckCircle2,
  AlertTriangle,
  Info
} from 'lucide-react';
import { inspectorProfile } from '../data/mockData';

const Navbar = ({ 
  activePage, 
  setSidebarOpen, 
  theme, 
  setTheme, 
  notifications, 
  markAllNotificationsRead, 
  setActivePage 
}) => {
  const [notifOpen, setNotifOpen] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  const pageTitles = {
    dashboard: 'Civil Inspection Dashboard',
    inspect: 'New Structural Inspection',
    mapping: 'Location & Mapping Module',
    results: 'AI Defect Analysis Results',
    heatmap: 'Interactive Defect Heatmap',
    risk: 'Structural Risk Assessment',
    history: 'Inspection Archive & Logs',
    report: 'Structural Report Builder',
    profile: 'Inspector Profile & Settings',
  };

  const getNotifIcon = (severity) => {
    switch (severity) {
      case 'critical':
      case 'high':
        return <AlertTriangle className="h-5 w-5 text-red-500 fill-red-100 dark:fill-red-950/20" />;
      case 'info':
        return <Info className="h-5 w-5 text-blue-500 fill-blue-100 dark:fill-blue-950/20" />;
      default:
        return <CheckCircle2 className="h-5 w-5 text-green-500 fill-green-100 dark:fill-green-950/20" />;
    }
  };

  return (
    <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-30 flex items-center justify-between px-6">
      {/* Left section: Drawer Toggle + Title */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => setSidebarOpen(prev => !prev)}
          className="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none"
          aria-label="Open Sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>
        <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 font-sans tracking-tight leading-none mb-0">
          {pageTitles[activePage] || 'Structural Inspection'}
        </h2>
      </div>

      {/* Right section: Widgets, Weather, Notifs, Profile */}
      <div className="flex items-center space-x-4">
        
        {/* Weather Indicator - Engineering context */}
        <div className="hidden md:flex items-center space-x-2 bg-slate-100 dark:bg-slate-800/80 border border-slate-200/50 dark:border-slate-700/50 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 font-sans">
          <CloudSun className="h-4 w-4 text-amber-500" />
          <span>NYC Site: 24°C / 62% RH</span>
        </div>

        {/* Theme Toggle Button */}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none transition-colors duration-200"
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? (
            <Sun className="h-5 w-5 text-amber-500" />
          ) : (
            <Moon className="h-5 w-5 text-slate-600" />
          )}
        </button>

        {/* Notifications Dropdown Container */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none transition-colors duration-200 relative"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 h-4 w-4 bg-red-500 text-[10px] font-bold text-white rounded-full flex items-center justify-center animate-pulse">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown Panel */}
          {notifOpen && (
            <>
              {/* Overlay to close notifications */}
              <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />
              
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl z-50 overflow-hidden animate-in fade-in duration-200">
                <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100 font-sans">
                    Inspection Alerts ({unreadCount} unread)
                  </h3>
                  {unreadCount > 0 && (
                    <button 
                      onClick={() => {
                        markAllNotificationsRead();
                      }}
                      className="text-xs text-blue-600 dark:text-blue-400 hover:underline font-medium"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-700">
                  {notifications.length === 0 ? (
                    <div className="p-6 text-center text-slate-400 dark:text-slate-500 text-sm font-sans">
                      No recent notifications.
                    </div>
                  ) : (
                    notifications.map((n) => (
                      <div 
                        key={n.id} 
                        className={`p-4 flex space-x-3 transition-colors duration-150 hover:bg-slate-50 dark:hover:bg-slate-750/30 ${
                          !n.read ? 'bg-blue-50/20 dark:bg-blue-900/10' : ''
                        }`}
                      >
                        <div className="flex-shrink-0 mt-0.5">
                          {getNotifIcon(n.severity)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate font-sans">
                            {n.title}
                          </p>
                          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-snug font-sans break-words">
                            {n.message}
                          </p>
                          <span className="text-[10px] text-slate-400 font-medium mt-2 block">
                            {n.time}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-700 text-center">
                  <button 
                    onClick={() => {
                      setNotifOpen(false);
                      setActivePage('profile');
                    }}
                    className="text-xs text-blue-600 dark:text-blue-400 font-semibold hover:underline"
                  >
                    View System Settings
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* User Profile Info */}
        <div 
          onClick={() => setActivePage('profile')}
          className="flex items-center space-x-3 pl-3 border-l border-slate-200 dark:border-slate-800 cursor-pointer group"
        >
          <img
            src={inspectorProfile.avatarUrl}
            alt={inspectorProfile.name}
            className="h-8 w-8 rounded-lg object-cover ring-2 ring-slate-100 dark:ring-slate-800 group-hover:ring-blue-500 transition-all duration-200"
          />
          <div className="hidden xl:block text-left">
            <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 font-sans group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
              {inspectorProfile.name}
            </p>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium font-sans">
              {inspectorProfile.license}
            </p>
          </div>
        </div>

      </div>
    </header>
  );
};

export default Navbar;
