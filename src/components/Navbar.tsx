import React from 'react';
import { 
  HeartHandshake, 
  MessageSquareHeart, 
  ClipboardCheck, 
  BrainCircuit, 
  Wind, 
  PhoneCall, 
  ShieldAlert, 
  Volume2, 
  VolumeX, 
  Sparkles,
  Info
} from 'lucide-react';
import { AppTab } from '../types';

interface NavbarProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  onOpenCrisisModal: () => void;
  isAmbientPlaying: boolean;
  onToggleAmbient: () => void;
  dialectMode: 'sarawak' | 'standard';
  setDialectMode: (mode: 'sarawak' | 'standard') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenCrisisModal,
  isAmbientPlaying,
  onToggleAmbient,
  dialectMode,
  setDialectMode
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#02040A]/90 backdrop-blur-md border-b border-white/5">
      {/* Top Banner Notice */}
      <div className="bg-[#07090F] border-b border-white/5 text-slate-400 text-xs px-3 sm:px-6 py-1.5 flex items-center justify-between">
        <div className="flex items-center space-x-2 truncate">
          <span className="inline-block w-2 h-2 rounded-full bg-teal-400 animate-pulse shadow-[0_0_8px_rgba(45,212,191,0.8)]"></span>
          <span className="font-medium tracking-wide text-slate-300 text-[11px] sm:text-xs">
            <strong className="text-teal-400 font-semibold">MRS-AI</strong> • Minda-Resilien Sarawak: Ruang selamat & empati untuk kesejahteraan emosi kitak
          </span>
        </div>
        <div className="flex items-center space-x-2 text-slate-400 shrink-0">
          <button
            onClick={() => setDialectMode(dialectMode === 'sarawak' ? 'standard' : 'sarawak')}
            className="text-[11px] bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 px-2.5 py-0.5 rounded-full transition flex items-center gap-1 cursor-pointer"
            title="Tukar mod bahasa"
          >
            <Sparkles className="w-3 h-3 text-teal-400" />
            <span className="font-medium">
              {dialectMode === 'sarawak' ? 'Dialek: Sarawak' : 'Bahasa: Baku'}
            </span>
          </button>
          <button
            onClick={onToggleAmbient}
            className={`text-[11px] px-2.5 py-0.5 rounded-full flex items-center gap-1 transition cursor-pointer border ${
              isAmbientPlaying 
                ? 'bg-teal-500/20 text-teal-300 border-teal-500/40 shadow-[0_0_10px_rgba(45,212,191,0.3)]' 
                : 'bg-white/5 hover:bg-white/10 text-slate-400 border-white/10'
            }`}
            title="Bunyi Tenang Hutan Hujan"
          >
            {isAmbientPlaying ? <Volume2 className="w-3 h-3 text-teal-400 animate-pulse" /> : <VolumeX className="w-3 h-3" />}
            <span className="hidden sm:inline">Bunyi Hutan</span>
          </button>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div 
            onClick={() => setActiveTab('chat')} 
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400 shadow-[0_0_15px_rgba(45,212,191,0.25)] group-hover:border-teal-400/60 transition-all">
              <HeartHandshake className="w-5 h-5 text-teal-400 group-hover:scale-110 transition-transform" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-medium text-white tracking-widest text-lg sm:text-xl font-mono">
                  MRS-AI
                </h1>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] bg-teal-500/15 text-teal-300 px-2 py-0.5 rounded border border-teal-500/30">
                  Sarawak
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block tracking-wide">
                Minda-Resilien • Sokongan Emosi & Saringan DASS-21
              </p>
            </div>
          </div>

          {/* Desktop Nav Tabs */}
          <nav className="hidden md:flex items-center space-x-1">
            <button
              onClick={() => setActiveTab('chat')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium transition cursor-pointer ${
                activeTab === 'chat'
                  ? 'bg-teal-500/15 text-teal-300 font-semibold border border-teal-500/30 shadow-[0_0_12px_rgba(45,212,191,0.15)]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              <MessageSquareHeart className="w-4 h-4 text-teal-400" />
              <span>Sembang MRS-AI</span>
            </button>

            <button
              onClick={() => setActiveTab('dass')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium transition cursor-pointer ${
                activeTab === 'dass'
                  ? 'bg-teal-500/15 text-teal-300 font-semibold border border-teal-500/30 shadow-[0_0_12px_rgba(45,212,191,0.15)]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              <ClipboardCheck className="w-4 h-4 text-teal-400" />
              <span>Saringan DASS-21</span>
            </button>

            <button
              onClick={() => setActiveTab('cbt')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium transition cursor-pointer ${
                activeTab === 'cbt'
                  ? 'bg-indigo-500/15 text-indigo-300 font-semibold border border-indigo-500/30 shadow-[0_0_12px_rgba(99,102,241,0.15)]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              <BrainCircuit className="w-4 h-4 text-indigo-400" />
              <span>Jurnal CBT</span>
            </button>

            <button
              onClick={() => setActiveTab('breathing')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium transition cursor-pointer ${
                activeTab === 'breathing'
                  ? 'bg-teal-500/15 text-teal-300 font-semibold border border-teal-500/30 shadow-[0_0_12px_rgba(45,212,191,0.15)]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              <Wind className="w-4 h-4 text-teal-400" />
              <span>Kotak Nafas</span>
            </button>

            <button
              onClick={() => setActiveTab('helpline')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium transition cursor-pointer ${
                activeTab === 'helpline'
                  ? 'bg-teal-500/15 text-teal-300 font-semibold border border-teal-500/30 shadow-[0_0_12px_rgba(45,212,191,0.15)]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              <PhoneCall className="w-4 h-4 text-teal-400" />
              <span>Talian Bantuan</span>
            </button>
          </nav>

          {/* Emergency SOS Button */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenCrisisModal}
              id="sos-button"
              className="flex items-center gap-1.5 px-3.5 py-2 bg-[#3B0707]/60 hover:bg-red-950/80 text-red-300 hover:text-red-200 rounded-xl text-xs sm:text-sm font-semibold border border-red-900/50 shadow-[0_0_15px_rgba(239,68,68,0.2)] hover:shadow-[0_0_20px_rgba(239,68,68,0.35)] transition transform active:scale-95 cursor-pointer"
              title="Dapatkan bantuan krisis segera (Talian HEAL 15555 / Befrienders)"
            >
              <div className="w-2 h-2 rounded-full bg-red-500 animate-ping"></div>
              <ShieldAlert className="w-4 h-4 text-red-400" />
              <span className="tracking-wide">Bantuan SOS</span>
            </button>
          </div>
        </div>

        {/* Mobile Sub Navigation Tabs */}
        <div className="md:hidden flex items-center justify-between overflow-x-auto py-2 border-t border-white/5 gap-1 text-xs no-scrollbar">
          <button
            onClick={() => setActiveTab('chat')}
            className={`px-3 py-1.5 rounded-lg shrink-0 flex items-center gap-1 cursor-pointer transition ${
              activeTab === 'chat' 
                ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40 font-semibold' 
                : 'text-slate-400 hover:bg-white/5'
            }`}
          >
            <MessageSquareHeart className="w-3.5 h-3.5" />
            Sembang
          </button>

          <button
            onClick={() => setActiveTab('dass')}
            className={`px-3 py-1.5 rounded-lg shrink-0 flex items-center gap-1 cursor-pointer transition ${
              activeTab === 'dass' 
                ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40 font-semibold' 
                : 'text-slate-400 hover:bg-white/5'
            }`}
          >
            <ClipboardCheck className="w-3.5 h-3.5" />
            DASS-21
          </button>

          <button
            onClick={() => setActiveTab('cbt')}
            className={`px-3 py-1.5 rounded-lg shrink-0 flex items-center gap-1 cursor-pointer transition ${
              activeTab === 'cbt' 
                ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-semibold' 
                : 'text-slate-400 hover:bg-white/5'
            }`}
          >
            <BrainCircuit className="w-3.5 h-3.5" />
            CBT
          </button>

          <button
            onClick={() => setActiveTab('breathing')}
            className={`px-3 py-1.5 rounded-lg shrink-0 flex items-center gap-1 cursor-pointer transition ${
              activeTab === 'breathing' 
                ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40 font-semibold' 
                : 'text-slate-400 hover:bg-white/5'
            }`}
          >
            <Wind className="w-3.5 h-3.5" />
            Nafas
          </button>

          <button
            onClick={() => setActiveTab('helpline')}
            className={`px-3 py-1.5 rounded-lg shrink-0 flex items-center gap-1 cursor-pointer transition ${
              activeTab === 'helpline' 
                ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40 font-semibold' 
                : 'text-slate-400 hover:bg-white/5'
            }`}
          >
            <PhoneCall className="w-3.5 h-3.5" />
            Talian
          </button>
        </div>
      </div>
    </header>
  );
};
