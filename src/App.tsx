import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { ChatRoom } from './components/ChatRoom';
import { DASS21Assessment } from './components/DASS21Assessment';
import { CBTThoughtJournal } from './components/CBTThoughtJournal';
import { BoxBreathingVisualizer } from './components/BoxBreathingVisualizer';
import { HelplineCrisisHub } from './components/HelplineCrisisHub';
import { CrisisModal } from './components/CrisisModal';
import { AppTab } from './types';
import { toggleRainforestAmbience } from './utils/audioSynthesizer';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('chat');
  const [isCrisisModalOpen, setIsCrisisModalOpen] = useState<boolean>(false);
  const [isAmbientPlaying, setIsAmbientPlaying] = useState<boolean>(false);
  const [dialectMode, setDialectMode] = useState<'sarawak' | 'standard'>('sarawak');

  const handleToggleAmbient = () => {
    const nextState = !isAmbientPlaying;
    const success = toggleRainforestAmbience(nextState);
    if (success !== undefined) {
      setIsAmbientPlaying(nextState);
    }
  };

  return (
    <div className="min-h-screen bg-[#07090F] text-[#E2E8F0] flex flex-col font-sans selection:bg-teal-500/30 selection:text-teal-200 relative overflow-x-hidden">
      {/* Background Ambient Glows */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="fixed bottom-10 right-1/4 w-[30rem] h-[30rem] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none -z-10"></div>

      {/* Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenCrisisModal={() => setIsCrisisModalOpen(true)}
        isAmbientPlaying={isAmbientPlaying}
        onToggleAmbient={handleToggleAmbient}
        dialectMode={dialectMode}
        setDialectMode={setDialectMode}
      />

      {/* Main Content Area based on Tab */}
      <main className="flex-1 w-full max-w-7xl mx-auto py-2 sm:py-4 px-2 sm:px-4">
        {activeTab === 'chat' && (
          <ChatRoom
            onNavigateTab={setActiveTab}
            onOpenCrisisModal={() => setIsCrisisModalOpen(true)}
            dialectMode={dialectMode}
          />
        )}

        {activeTab === 'dass' && (
          <DASS21Assessment
            onNavigateTab={setActiveTab}
            onOpenCrisisModal={() => setIsCrisisModalOpen(true)}
            dialectMode={dialectMode}
          />
        )}

        {activeTab === 'cbt' && (
          <CBTThoughtJournal
            onNavigateTab={setActiveTab}
            dialectMode={dialectMode}
          />
        )}

        {activeTab === 'breathing' && (
          <BoxBreathingVisualizer
            onNavigateTab={setActiveTab}
            dialectMode={dialectMode}
          />
        )}

        {activeTab === 'helpline' && (
          <HelplineCrisisHub
            onOpenCrisisModal={() => setIsCrisisModalOpen(true)}
          />
        )}
      </main>

      {/* Footer Bar */}
      <footer className="h-12 px-4 sm:px-12 border-t border-white/5 bg-[#02040A]/80 backdrop-blur-md flex items-center justify-between text-[11px] text-white/30 tracking-wider">
        <span className="font-mono">© 2026 MINDA-RESILIEN SARAWAK (MRS-AI)</span>
        <span className="hidden sm:inline">PEKA BUDAYA • MESRA JIWA • EMPATI</span>
      </footer>

      {/* Emergency Crisis Modal */}
      <CrisisModal
        isOpen={isCrisisModalOpen}
        onClose={() => setIsCrisisModalOpen(false)}
      />
    </div>
  );
}
