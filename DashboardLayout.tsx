import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Sidebar } from './Sidebar';
import { TopNavbar } from './TopNavbar';
import { DashboardPage } from './DashboardPage';
import { MyProjectsView } from './MyProjectsView';
import { TemplatesView } from './TemplatesView';
import { BillingView } from './BillingView';
import { AIToolWorkspaceModal } from './AIToolWorkspaceModal';

export const DashboardLayout: React.FC = () => {
  const { currentView, selectedTool, setSelectedTool } = useAuth();
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div id="dashboard-layout-container" className="flex min-h-screen bg-slate-950 text-slate-100">
      {/* Sidebar (Desktop fixed/static + Mobile drawer) */}
      <Sidebar
        isOpenMobile={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      {/* Backdrop for mobile drawer */}
      {isMobileSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-sm md:hidden"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col overflow-x-hidden min-w-0">
        {/* Top Header Navbar */}
        <TopNavbar onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)} />

        {/* Dynamic View Body */}
        <main className="flex-1">
          {currentView === 'dashboard' && <DashboardPage />}
          {currentView === 'projects' && <MyProjectsView />}
          {currentView === 'templates' && <TemplatesView />}
          {currentView === 'billing' && <BillingView />}
        </main>
      </div>

      {/* Interactive Tool Editor Modal (when a tool is selected) */}
      {selectedTool && (
        <AIToolWorkspaceModal
          tool={selectedTool}
          onClose={() => setSelectedTool(null)}
        />
      )}
    </div>
  );
};
