import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import DashboardView from './components/DashboardView';
import InspectionForm from './components/InspectionForm';
import AIResultsView from './components/AIResultsView';
import DefectHeatmap from './components/DefectHeatmap';
import RiskDashboard from './components/RiskDashboard';
import HistoryView from './components/HistoryView';
import ReportView from './components/ReportView';
import ProfileView from './components/ProfileView';
import MapSelector from './components/MapSelector';
import { mockInspections, mockNotifications } from './data/mockData';
import { AlertCircle, X } from 'lucide-react';

function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState('dark');
  
  // Database state
  const [inspections, setInspections] = useState(mockInspections);
  const [selectedInspection, setSelectedInspection] = useState(mockInspections[0]);
  const [notifications, setNotifications] = useState(mockNotifications);

  // Sync theme to document body class
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Mark all notifications as read
  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  // Add a newly processed inspection from form
  const handleAddInspection = (newInspection) => {
    setInspections(prev => [newInspection, ...prev]);
    setSelectedInspection(newInspection);
    
    // Auto-create a notification alert
    const newNotif = {
      id: `NOT-${Date.now()}`,
      type: 'alert',
      title: 'NEW SCAN READY',
      message: `AI Facade scan completed for ${newInspection.buildingName}. Safety Verdict: ${newInspection.status}.`,
      time: 'Just now',
      read: false,
      severity: newInspection.status === 'Safe' ? 'success' : newInspection.status === 'Moderate-Risk' ? 'info' : 'critical'
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  // Render sub views based on active nav selection
  const renderActiveView = () => {
    switch (activePage) {
      case 'dashboard':
        return (
          <DashboardView 
            setActivePage={setActivePage} 
            setSelectedInspection={setSelectedInspection} 
          />
        );
      case 'inspect':
        return (
          <InspectionForm 
            onAddInspection={handleAddInspection} 
            setActivePage={setActivePage} 
          />
        );
      case 'mapping':
        return (
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 p-6 rounded-xl shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 font-sans border-b border-slate-100 dark:border-slate-700 pb-3">
              Geospatial Structural Mapping Workspace
            </h3>
            <MapSelector 
              lat={selectedInspection.gps.lat} 
              lng={selectedInspection.gps.lng} 
              address={selectedInspection.address} 
              onLocationChange={() => {}} 
              readOnly={true} 
            />
          </div>
        );
      case 'results':
        return (
          <AIResultsView 
            inspection={selectedInspection} 
            setActivePage={setActivePage} 
          />
        );
      case 'heatmap':
        return (
          <DefectHeatmap 
            inspection={selectedInspection} 
          />
        );
      case 'risk':
        return (
          <RiskDashboard 
            inspection={selectedInspection} 
            setActivePage={setActivePage} 
          />
        );
      case 'history':
        return (
          <HistoryView 
            setActivePage={setActivePage} 
            setSelectedInspection={setSelectedInspection} 
          />
        );
      case 'report':
        return (
          <ReportView 
            inspection={selectedInspection} 
          />
        );
      case 'profile':
        return (
          <ProfileView 
            theme={theme} 
            setTheme={setTheme} 
          />
        );
      default:
        return <DashboardView setActivePage={setActivePage} setSelectedInspection={setSelectedInspection} />;
    }
  };

  // Find if there is a critical status currently selected
  const hasCriticalWarning = selectedInspection?.status === 'Critical';

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-900/95 transition-colors duration-200 text-slate-800 dark:text-slate-100 antialiased">
      
      {/* Sidebar Drawers */}
      <Sidebar 
        activePage={activePage} 
        setActivePage={setActivePage} 
        isOpen={sidebarOpen} 
        setIsOpen={setSidebarOpen} 
      />

      {/* Main Core Frame */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto print:h-auto print:overflow-visible">
        
        {/* Top Navbar */}
        <Navbar 
          activePage={activePage} 
          setSidebarOpen={setSidebarOpen} 
          theme={theme} 
          setTheme={setTheme} 
          notifications={notifications}
          markAllNotificationsRead={markAllNotificationsRead}
          setActivePage={setActivePage}
        />

        {/* Global Warning Banner for Critical Buildings */}
        {hasCriticalWarning && activePage !== 'risk' && (
          <div className="bg-red-500/10 border-b border-red-500/20 px-6 py-2 flex items-center justify-between text-xs text-red-500 font-sans print:hidden animate-fade-in">
            <div className="flex items-center space-x-2">
              <AlertCircle className="h-4 w-4 animate-pulse" />
              <span>
                <strong>Warning:</strong> Selected Building (<em>{selectedInspection.buildingName}</em>) is tagged as <strong>Critical Risk</strong>. Evacuate affected structural sectors immediately.
              </span>
            </div>
            <button 
              onClick={() => setActivePage('risk')} 
              className="text-[10px] font-bold underline uppercase hover:text-red-600"
            >
              Analyze Risk Index
            </button>
          </div>
        )}

        {/* Page View Wrapper with Fluid Motion Transitions */}
        <main className="flex-1 p-6 max-w-[1600px] w-full mx-auto print:p-0 print:max-w-none">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage + (selectedInspection ? selectedInspection.id : '')}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full flex flex-col justify-between"
            >
              {renderActiveView()}
              
              {/* Common view footer */}
              <footer className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 text-center text-[10px] text-slate-400 font-sans flex flex-col sm:flex-row justify-between items-center print:hidden">
                <span>Civil Security Monitoring Network (CSMN)</span>
                <span className="mt-1 sm:mt-0">Node Signature: TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384</span>
              </footer>
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

    </div>
  );
}

export default App;
