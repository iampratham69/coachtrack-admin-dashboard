import React, { useState } from 'react';
import { AuthProvider, useAuth } from './AuthContext';
import { Sidebar } from './components/layout/Sidebar';
import { Topbar } from './components/layout/Topbar';
import { Dashboard } from './pages/Dashboard';
import { Students } from './pages/Students';
import { Attendance } from './pages/Attendance';
import { Fees } from './pages/Fees';
import { Communication } from './pages/Communication';

function AppContent() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { role } = useAuth();

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'students':
        return <Students />;
      case 'attendance':
        return role === 'admin' ? <Attendance /> : <Dashboard />;
      case 'fees':
        return role === 'admin' ? <Fees /> : <Dashboard />;
      case 'communication':
        return <Communication />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        <Topbar />
        
        <main className="flex-1 p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>

        <footer className="px-8 py-4 bg-white border-t border-slate-200 text-center">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            © 2026 CoachTrack Management System • v1.2.0
          </p>
        </footer>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
