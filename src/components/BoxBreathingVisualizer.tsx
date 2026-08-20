import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { 
  Wind, 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  Heart, 
  CheckCircle2, 
  Sparkles,
  Info
} from 'lucide-react';
import { playChime, toggleRainforestAmbience } from '../utils/audioSynthesizer';
import { AppTab } from '../types';

interface BoxBreathingVisualizerProps {
  onNavigateTab: (tab: AppTab) => void;
  dialectMode: 'sarawak' | 'standard';
}

type Phase = 'inhale' | 'hold1' | 'exhale' | 'hold2';

const PHASE_CONFIG: Record<Phase, {
  labelMs: string;
  labelSwk: string;
  subtext: string;
  next: Phase;
  color: string;
  scale: number;
  freq: number;
}> = {
  inhale: {
    labelMs: 'Tarik Nafas Perlahan-lahan...',
    labelSwk: 'Tarik Nafas Perlahan-lahan...',
    subtext: 'Rasakan udara segar memenuhi dada & perut anda (4 saat)',
    next: 'hold1',
    color: 'from-teal-500 to-emerald-600',
    scale: 1.4,
    freq: 432
  },
  hold1: {
    labelMs: 'Tahan Nafas...',
    labelSwk: 'Tahan Nafas...',
    subtext: 'Bertenang, relakskan bahu dan otot muka anda (4 saat)',
    next: 'exhale',
    color: 'from-emerald-600 to-cyan-600',
    scale: 1.4,
    freq: 528
  },
  exhale: {
    labelMs: 'Hembus Perlahan-lahan...',
    labelSwk: 'Lepaskan Nafas Perlahan-lahan...',
    subtext: 'Hembuskan segala ketegangan dan beban di dada (4 saat)',
    next: 'hold2',
    color: 'from-cyan-600 to-blue-600',
    scale: 1.0,
    freq: 396
  },
  hold2: {
    labelMs: 'Rehat & Kosongkan Fikiran...',
    labelSwk: 'Rehat & Tenangkan Diri...',
    subtext: 'Nikmati detik hening dan ketenangan (4 saat)',
    next: 'inhale',
    color: 'from-blue-600 to-teal-500',
    scale: 1.0,
    freq: 432
  }
};

export const BoxBreathingVisualizer: React.FC<BoxBreathingVisualizerProps> = ({
  onNavigateTab,
  dialectMode
}) => {
  const [isActive, setIsActive] = useState<boolean>(false);
  const [phase, setPhase] = useState<Phase>('inhale');
  const [countdown, setCountdown] = useState<number>(4);
  const [cyclesCompleted, setCyclesCompleted] = useState<number>(0);
  const [targetCycles, setTargetCycles] = useState<number>(4); // Default 4 cycles = ~1 minute
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isActive) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          // Switch phase
          const currentConfig = PHASE_CONFIG[phase];
          const nextPhase = currentConfig.next;
          setPhase(nextPhase);

          if (soundEnabled) {
            playChime(PHASE_CONFIG[nextPhase].freq, 1.2);
          }

          if (nextPhase === 'inhale') {
            setCyclesCompleted((c) => {
              const newCount = c + 1;
              if (targetCycles > 0 && newCount >= targetCycles) {
                setIsActive(false);
                setIsCompleted(true);
                confetti({ particleCount: 50, spread: 60 });
              }
              return newCount;
            });
          }
          return 4;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, phase, soundEnabled, targetCycles]);

  const handleTogglePlay = () => {
    if (!isActive) {
      setIsCompleted(false);
      setIsActive(true);
      if (soundEnabled) {
        playChime(432, 1.5);
      }
    } else {
      setIsActive(false);
    }
  };

  const handleReset = () => {
    setIsActive(false);
    setPhase('inhale');
    setCountdown(4);
    setCyclesCompleted(0);
    setIsCompleted(false);
  };

  const currentPhaseConfig = PHASE_CONFIG[phase];

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-[#0b0f19]/90 rounded-2xl border border-white/10 shadow-lg p-4 sm:p-6 flex flex-wrap items-center justify-between gap-4 backdrop-blur-md">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-teal-500/15 border border-teal-500/30 text-teal-400 flex items-center justify-center shadow-[0_0_15px_rgba(45,212,191,0.25)]">
            <Wind className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg sm:text-xl font-bold text-white">
                Latihan Kotak Nafas 4-4-4-4
              </h2>
              <span className="text-[11px] font-semibold bg-teal-500/15 text-teal-300 px-2.5 py-0.5 rounded-full border border-teal-500/30">
                Sokongan Relaksasi
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
              Teknik pernafasan parasimpatetik terbukti mengurangkan hormon kortisol, cemas, dan denyutan jantung.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`p-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${
              soundEnabled
                ? 'bg-teal-500/15 border-teal-500/30 text-teal-300 shadow-[0_0_12px_rgba(45,212,191,0.2)]'
                : 'bg-white/5 border-white/10 text-slate-400'
            }`}
            title="Nada Loceng Suara"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-teal-400" /> : <VolumeX className="w-4 h-4" />}
            <span>{soundEnabled ? 'Loceng Aktif' : 'Senyap'}</span>
          </button>

          <button
            onClick={handleReset}
            className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-xl border border-white/5 transition cursor-pointer"
            title="Mula Semula"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Breathing Stage Card */}
      <div className="bg-[#04060b] border border-white/10 rounded-3xl p-6 sm:p-10 text-white shadow-2xl relative overflow-hidden flex flex-col items-center justify-center min-h-[440px]">
        {/* Background Ambient Glows */}
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-teal-500/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none"></div>

        {/* Target Cycle Selector (when idle) */}
        {!isActive && !isCompleted && (
          <div className="mb-6 flex items-center gap-2 text-xs bg-white/5 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10">
            <span className="text-slate-400 font-medium">Tempoh Sesi:</span>
            {[
              { cycles: 4, label: '1 Minit (4 Pusingan)' },
              { cycles: 8, label: '2 Minit (8 Pusingan)' },
              { cycles: 12, label: '3 Minit' },
              { cycles: 0, label: 'Bebas' }
            ].map((dur) => (
              <button
                key={dur.cycles}
                onClick={() => setTargetCycles(dur.cycles)}
                className={`px-3 py-1 rounded-full font-semibold transition cursor-pointer ${
                  targetCycles === dur.cycles
                    ? 'bg-teal-400 text-slate-950 font-bold shadow-[0_0_10px_rgba(45,212,191,0.4)]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {dur.label}
              </button>
            ))}
          </div>
        )}

        {/* Breathing Animation Sphere & Box Guide */}
        <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center my-4">
          {/* Animated Outer Pulse Ring */}
          <div
            className={`absolute inset-0 rounded-full border-2 border-dashed border-teal-400/30 transition-transform duration-1000 ${
              isActive ? 'animate-spin [animation-duration:16s]' : ''
            }`}
          ></div>

          {/* Core Breathing Orb */}
          <div
            className={`w-44 h-44 sm:w-48 sm:h-48 rounded-full bg-gradient-to-br ${currentPhaseConfig.color} shadow-2xl flex flex-col items-center justify-center p-4 text-center transition-all duration-1000 ease-in-out`}
            style={{
              transform: `scale(${isActive ? (phase === 'inhale' || phase === 'hold1' ? 1.25 : 0.85) : 1})`,
              boxShadow: isActive
                ? '0 0 50px rgba(45, 212, 191, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.3)'
                : '0 10px 30px rgba(0, 0, 0, 0.5)'
            }}
          >
            <span className="text-4xl sm:text-5xl font-black tracking-tight text-white drop-shadow-md">
              {isActive ? countdown : '4-4-4-4'}
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-cyan-100 mt-1 opacity-90">
              {isActive ? phase.toUpperCase() : 'KOTAK NAFAS'}
            </span>
          </div>
        </div>

        {/* Phase Text Guide */}
        <div className="text-center space-y-1.5 max-w-md z-10">
          <h3 className="text-lg sm:text-xl font-bold text-teal-200">
            {isActive
              ? (dialectMode === 'sarawak' ? currentPhaseConfig.labelSwk : currentPhaseConfig.labelMs)
              : isCompleted
              ? 'Sesi Pernafasan Selesai!'
              : 'Bersedia untuk bertenang'}
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {isActive
              ? currentPhaseConfig.subtext
              : isCompleted
              ? 'Syabas! Sistem saraf anda kini lebih tenang dan seimbang.'
              : 'Duduk tegak dengan selesa, lepaskan ketegangan di bahu, dan tekan Mula.'}
          </p>
        </div>

        {/* Pusingan Counter */}
        <div className="mt-4 text-xs font-semibold text-teal-300 bg-white/5 border border-white/10 px-3.5 py-1 rounded-full">
          Pusingan Selesai: {cyclesCompleted} {targetCycles > 0 ? `/ ${targetCycles}` : ''}
        </div>

        {/* Play/Pause Control Button */}
        <div className="mt-6 flex items-center gap-4 z-10">
          <button
            onClick={handleTogglePlay}
            className={`px-8 py-3.5 rounded-2xl font-bold text-sm sm:text-base flex items-center gap-2.5 transition transform active:scale-95 cursor-pointer shadow-xl ${
              isActive
                ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-[0_0_20px_rgba(225,29,72,0.4)]'
                : 'bg-gradient-to-r from-teal-400 to-emerald-400 hover:from-teal-300 hover:to-emerald-300 text-slate-950 font-extrabold shadow-[0_0_20px_rgba(45,212,191,0.35)]'
            }`}
          >
            {isActive ? (
              <>
                <Pause className="w-5 h-5" />
                <span>Jeda / Pause</span>
              </>
            ) : (
              <>
                <Play className="w-5 h-5 fill-current" />
                <span>{cyclesCompleted > 0 ? 'Sambung Latihan' : 'Mula Bernafas'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Educational Note on 4-4-4-4 Box Breathing */}
      <div className="bg-[#0b0f19]/90 rounded-2xl border border-white/10 p-5 sm:p-6 shadow-lg space-y-3 backdrop-blur-md">
        <h4 className="font-bold text-white text-sm flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-teal-400" />
          <span>Bagaimanakah Pernafasan Kotak Membantu Minda Anda?</span>
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-400">
          <div className="p-3.5 bg-[#121829]/70 rounded-xl border border-white/5">
            <strong className="text-teal-300 block mb-1">Mengaktifkan Saraf Vagus:</strong>
            Menghantar isyarat selamat ke otak untuk menenangkan mod <em className="text-slate-300">"fight-or-flight"</em>.
          </div>
          <div className="p-3.5 bg-[#121829]/70 rounded-xl border border-white/5">
            <strong className="text-teal-300 block mb-1">Menurunkan Denyutan Jantung:</strong>
            Hembusan nafas 4 saat yang perlahan menstabilkan ritma kardiovaskular.
          </div>
          <div className="p-3.5 bg-[#121829]/70 rounded-xl border border-white/5">
            <strong className="text-teal-300 block mb-1">Fokus & Ketajaman Minda:</strong>
            Kiraan ritma 4 saat membantu mengalihkan perhatian dari pemikiran serabut.
          </div>
        </div>
      </div>
    </div>
  );
};
