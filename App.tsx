import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LandingNavbar } from './components/landing/LandingNavbar';
import { HeroSection } from './components/landing/HeroSection';
import { ToolsGridSection } from './components/landing/ToolsGridSection';
import { BeforeAfterGallerySection } from './components/landing/BeforeAfterGallerySection';
import { FeaturesSection } from './components/landing/FeaturesSection';
import { HowItWorksSection } from './components/landing/HowItWorksSection';
import { PricingSection } from './components/landing/PricingSection';
import { LandingFooter } from './components/landing/LandingFooter';
import { DashboardLayout } from './components/dashboard/DashboardLayout';
import { AuthModal } from './components/auth/AuthModal';
import { AIToolWorkspaceModal } from './components/dashboard/AIToolWorkspaceModal';

const AppContent: React.FC = () => {
  const { currentView, selectedTool, setSelectedTool } = useAuth();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-pink-500 selection:text-white">
      {currentView === 'landing' ? (
        <div id="landing-page-root" className="flex min-h-screen flex-col">
          <LandingNavbar />
          <main className="flex-1">
            <HeroSection />
            <ToolsGridSection />
            <BeforeAfterGallerySection />
            <FeaturesSection />
            <HowItWorksSection />
            <PricingSection />
          </main>
          <LandingFooter />

          {/* Interactive Tool Modal if launched from landing */}
          {selectedTool && (
            <AIToolWorkspaceModal
              tool={selectedTool}
              onClose={() => setSelectedTool(null)}
            />
          )}
        </div>
      ) : (
        <DashboardLayout />
      )}

      {/* Global Auth Modal */}
      <AuthModal />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
