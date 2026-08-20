import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  BrainCircuit, 
  Sparkles, 
  HelpCircle, 
  CheckCircle2, 
  ArrowRight, 
  RotateCcw, 
  Trash2, 
  BookOpen, 
  Lightbulb, 
  TrendingDown,
  ShieldCheck,
  Plus
} from 'lucide-react';
import { CBTRecord, AppTab } from '../types';
import { playChime } from '../utils/audioSynthesizer';

interface CBTThoughtJournalProps {
  onNavigateTab: (tab: AppTab) => void;
  dialectMode: 'sarawak' | 'standard';
}

const COMMON_EMOTIONS = [
  'Malu & Segan',
  'Sedih & Kecewa',
  'Takut & Cemas',
  'Marah & Geram',
  'Rasa Bersalah',
  'Putus Harapan',
  'Pening Palak / Serabut'
];

export const CBTThoughtJournal: React.FC<CBTThoughtJournalProps> = ({
  onNavigateTab,
  dialectMode
}) => {
  const [step, setStep] = useState<number>(1);
  const [situation, setSituation] = useState('');
  const [automaticThought, setAutomaticThought] = useState('');
  const [emotion, setEmotion] = useState('Sedih & Kecewa');
  const [initialIntensity, setInitialIntensity] = useState<number>(80);
  const [evidenceFor, setEvidenceFor] = useState('');
  const [evidenceAgainst, setEvidenceAgainst] = useState('');
  const [balancedThought, setBalancedThought] = useState('');
  const [finalIntensity, setFinalIntensity] = useState<number>(40);

  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<{
    cognitiveDistortions?: string[];
    challengingQuestions?: string[];
    balancedThoughts?: string[];
    encouragement?: string;
  } | null>(null);

  const [savedRecords, setSavedRecords] = useState<CBTRecord[]>([]);

  // Load saved CBT entries from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('mrs_ai_cbt_records');
      if (stored) {
        setSavedRecords(JSON.parse(stored));
      }
    } catch (e) {
      console.warn('Failed to load CBT records from storage', e);
    }
  }, []);

  const handleAskAIReframer = async () => {
    if (!situation.trim() && !automaticThought.trim()) {
      alert('Sila masukkan situasi atau pemikiran otomatik anda terlebih dahulu.');
      return;
    }

    setIsLoadingAI(true);
    try {
      const response = await fetch('/api/cbt-reframe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          situation,
          automaticThought,
          emotion,
          emotionIntensity: initialIntensity
        })
      });

      if (response.ok) {
        const data = await response.json();
        setAiSuggestions(data);
        playChime(528, 1.5);
      }
    } catch (e) {
      console.warn(e);
    } finally {
      setIsLoadingAI(false);
    }
  };

  const handleSaveEntry = () => {
    if (!balancedThought.trim()) {
      alert('Sila tuliskan atau pilih satu pemikiran seimbang sebelum menyimpan.');
      return;
    }

    const newRecord: CBTRecord = {
      id: `cbt-${Date.now()}`,
      timestamp: new Date().toLocaleDateString('ms-MY', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      situation,
      automaticThought,
      emotion,
      emotionIntensity: initialIntensity,
      cognitiveDistortions: aiSuggestions?.cognitiveDistortions || [],
      challengingQuestions: aiSuggestions?.challengingQuestions || [],
      evidenceFor,
      evidenceAgainst,
      balancedThought,
      reRatedIntensity: finalIntensity
    };

    const updated = [newRecord, ...savedRecords];
    setSavedRecords(updated);
    try {
      localStorage.setItem('mrs_ai_cbt_records', JSON.stringify(updated));
    } catch (e) {}

    confetti({ particleCount: 40, spread: 50 });
    playChime(640, 1.8);
    setStep(4); // View completion summary
  };

  const handleResetForm = () => {
    setSituation('');
    setAutomaticThought('');
    setEmotion('Sedih & Kecewa');
    setInitialIntensity(80);
    setEvidenceFor('');
    setEvidenceAgainst('');
    setBalancedThought('');
    setFinalIntensity(40);
    setAiSuggestions(null);
    setStep(1);
  };

  const handleDeleteRecord = (id: string) => {
    if (window.confirm('Padam catatan CBT ini?')) {
      const updated = savedRecords.filter(r => r.id !== id);
      setSavedRecords(updated);
      try {
        localStorage.setItem('mrs_ai_cbt_records', JSON.stringify(updated));
      } catch (e) {}
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-[#0b0f19]/90 rounded-2xl border border-white/10 shadow-lg p-4 sm:p-6 backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.25)]">
              <BrainCircuit className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-bold text-white">
                  Jurnal Pemikiran CBT (Reframing)
                </h2>
                <span className="text-[11px] font-semibold bg-indigo-500/15 text-indigo-300 px-2.5 py-0.5 rounded-full border border-indigo-500/30">
                  Cognitive Behavioral Therapy
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                Kenal pasti perkaitan: <strong className="text-slate-200">Situasi → Pemikiran Otomatik → Emosi → Tingkah Laku</strong> dan bina pemikiran seimbang.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleResetForm}
              className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-indigo-300 border border-white/10 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Catatan Baru
            </button>
          </div>
        </div>

        {/* Step Progress Pills */}
        <div className="grid grid-cols-4 gap-2 mt-4 pt-4 border-t border-white/5 text-xs">
          {[
            { num: 1, title: '1. Situasi & Fikiran' },
            { num: 2, title: '2. Emosi & Intensiti' },
            { num: 3, title: '3. Cabar & Seimbang' },
            { num: 4, title: '4. Hasil & Refleksi' }
          ].map((s) => (
            <button
              key={s.num}
              onClick={() => setStep(s.num)}
              className={`py-2 px-2 rounded-xl text-center font-medium transition cursor-pointer border ${
                step === s.num
                  ? 'bg-indigo-500/20 text-indigo-200 border-indigo-400 font-bold shadow-[0_0_12px_rgba(99,102,241,0.25)]'
                  : 'bg-white/5 text-slate-400 hover:text-slate-200 border-white/5 hover:bg-white/10'
              }`}
            >
              <span className="truncate block">{s.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* STEP 1: Situasi & Pemikiran Otomatik */}
      {step === 1 && (
        <div className="bg-[#0b0f19]/90 rounded-2xl border border-white/10 p-5 sm:p-7 shadow-xl space-y-5 backdrop-blur-md animate-fadeIn">
          <div className="border-b border-white/5 pb-3">
            <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span>Langkah 1: Kenal Pasti Situasi & Pemikiran Otomatik</span>
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Apakah peristiwa atau pencetus yang berlaku, dan apa kata-kata pertama yang terlintas di fikiran anda?
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                Situasi / Peristiwa (Fakta Objekif):
              </label>
              <input
                type="text"
                value={situation}
                onChange={(e) => setSituation(e.target.value)}
                placeholder="Contoh: Pensyarah/bos menegur hasil laporan saya di hadapan rakan sekerja..."
                className="w-full text-sm bg-[#121829] border border-white/10 rounded-xl p-3 focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 outline-hidden text-slate-100 placeholder-slate-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                Pemikiran Otomatik Negatif (Apa yang fikiran anda katakan?):
              </label>
              <textarea
                rows={3}
                value={automaticThought}
                onChange={(e) => setAutomaticThought(e.target.value)}
                placeholder="Contoh: 'Saya memang bodoh dan tak pandai buat kerja. Semua orang pandang rendah pada saya.'"
                className="w-full text-sm bg-[#121829] border border-white/10 rounded-xl p-3 focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 outline-hidden text-slate-100 placeholder-slate-500"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={() => setStep(2)}
              disabled={!situation.trim() || !automaticThought.trim()}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition cursor-pointer ${
                situation.trim() && automaticThought.trim()
                  ? 'bg-indigo-500 hover:bg-indigo-400 text-slate-950 font-bold shadow-[0_0_15px_rgba(99,102,241,0.35)]'
                  : 'bg-white/5 text-slate-600 border border-white/5 cursor-not-allowed'
              }`}
            >
              Teruskan ke Emosi <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: Emosi & Intensiti */}
      {step === 2 && (
        <div className="bg-[#0b0f19]/90 rounded-2xl border border-white/10 p-5 sm:p-7 shadow-xl space-y-5 backdrop-blur-md animate-fadeIn">
          <div className="border-b border-white/5 pb-3">
            <h3 className="text-base sm:text-lg font-bold text-white">
              Langkah 2: Kenal Pasti Emosi & Intensiti Awal
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Apakah emosi yang paling dominan dirasai, dan berapa tahap kekuatannya (0% hingga 100%)?
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Pilih Emosi Utama:
              </label>
              <div className="flex flex-wrap gap-2">
                {COMMON_EMOTIONS.map((emo) => (
                  <button
                    key={emo}
                    onClick={() => setEmotion(emo)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                      emotion === emo
                        ? 'bg-indigo-500/25 text-indigo-200 border-indigo-400 shadow-[0_0_12px_rgba(99,102,241,0.3)]'
                        : 'bg-[#121829]/70 hover:bg-white/5 text-slate-300 border-white/10'
                    }`}
                  >
                    {emo}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-[#121829]/70 p-4 rounded-xl border border-white/10 space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Intensiti Emosi Awal:
                </label>
                <span className="text-base font-extrabold text-indigo-300">
                  {initialIntensity}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="5"
                value={initialIntensity}
                onChange={(e) => setInitialIntensity(Number(e.target.value))}
                className="w-full accent-indigo-400 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-medium">
                <span>0% (Ringan)</span>
                <span>50% (Sederhana)</span>
                <span>100% (Sangat Kuat / Menguasai)</span>
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-2">
            <button
              onClick={() => setStep(1)}
              className="px-4 py-2 text-xs sm:text-sm font-medium text-slate-400 hover:text-white hover:bg-white/5 rounded-xl border border-white/5 cursor-pointer"
            >
              Kembali
            </button>
            <button
              onClick={() => {
                setStep(3);
                handleAskAIReframer();
              }}
              className="px-5 py-2.5 bg-indigo-500 hover:bg-indigo-400 text-slate-950 font-bold rounded-xl text-xs sm:text-sm flex items-center gap-2 transition cursor-pointer shadow-[0_0_15px_rgba(99,102,241,0.35)]"
            >
              Cabar Pemikiran (Langkah 3) <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Cabar Pemikiran & Bina Pemikiran Seimbang */}
      {step === 3 && (
        <div className="bg-[#0b0f19]/90 rounded-2xl border border-white/10 p-5 sm:p-7 shadow-xl space-y-6 backdrop-blur-md animate-fadeIn">
          <div className="border-b border-white/5 pb-3 flex items-start justify-between">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                Langkah 3: Cabar Pemikiran & Bina Alternatif Seimbang
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Gunakan soalan mencabar untuk melihat situasi dari sudut fakta yang lebih adil dan belas ihsan.
              </p>
            </div>
            <button
              onClick={handleAskAIReframer}
              disabled={isLoadingAI}
              className="px-3 py-1.5 bg-teal-500/15 hover:bg-teal-500/25 text-teal-300 border border-teal-500/30 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-teal-400" />
              <span>{isLoadingAI ? 'Menganalisis...' : 'Bantuan AI MRS'}</span>
            </button>
          </div>

          {/* Context Reminder Card */}
          <div className="bg-indigo-950/30 p-3.5 rounded-xl border border-indigo-500/30 text-xs text-indigo-200 space-y-1">
            <span className="font-bold text-indigo-300">Fikiran Negatif Anda:</span>
            <p className="italic font-medium text-slate-200">"{automaticThought}"</p>
          </div>

          {/* AI Helper Box (Suggestions) */}
          {isLoadingAI ? (
            <div className="p-5 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center gap-3 text-xs text-slate-400">
              <div className="w-4 h-4 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin"></div>
              <span>MRS-AI sedang membantu mengesan herotan kognitif dan menyusun pemikiran seimbang...</span>
            </div>
          ) : aiSuggestions ? (
            <div className="bg-[#121829]/80 rounded-xl border border-white/10 p-4 space-y-4 text-xs">
              {/* Cognitive Distortions Tags */}
              {aiSuggestions.cognitiveDistortions && (
                <div>
                  <span className="font-bold text-slate-300 block mb-1.5">
                    Herotan Kognitif Yang Mungkin Terlibat:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {aiSuggestions.cognitiveDistortions.map((d, dIdx) => (
                      <span key={dIdx} className="bg-amber-500/15 text-amber-300 border border-amber-500/30 px-2.5 py-0.5 rounded-full font-medium">
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Challenging Questions */}
              {aiSuggestions.challengingQuestions && (
                <div>
                  <span className="font-bold text-slate-300 block mb-1.5">
                    Soalan Reflektif Untuk Diri:
                  </span>
                  <ul className="space-y-1.5 text-slate-300">
                    {aiSuggestions.challengingQuestions.map((q, qIdx) => (
                      <li key={qIdx} className="flex items-start gap-2">
                        <HelpCircle className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                        <span>{q}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Ready-to-Use Balanced Thoughts (Click to select) */}
              {aiSuggestions.balancedThoughts && (
                <div>
                  <span className="font-bold text-slate-300 block mb-1.5">
                    Cadangan Pemikiran Seimbang (Klik untuk guna):
                  </span>
                  <div className="space-y-2">
                    {aiSuggestions.balancedThoughts.map((bt, btIdx) => (
                      <div
                        key={btIdx}
                        onClick={() => setBalancedThought(bt)}
                        className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                          balancedThought === bt
                            ? 'bg-teal-500/20 border-teal-400 text-teal-100 font-medium shadow-[0_0_12px_rgba(45,212,191,0.25)]'
                            : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300'
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${balancedThought === bt ? 'text-teal-400' : 'text-slate-500'}`} />
                          <span>{bt}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : null}

          {/* Balanced Thought Textarea */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
              Pemikiran Seimbang & Realistik Anda:
            </label>
            <textarea
              rows={3}
              value={balancedThought}
              onChange={(e) => setBalancedThought(e.target.value)}
              placeholder="Tuliskan pemikiran seimbang anda atau pilih cadangan di atas..."
              className="w-full text-sm bg-[#121829] border border-white/10 rounded-xl p-3 focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 outline-hidden text-slate-100 placeholder-slate-500"
            />
          </div>

          {/* Re-rate Emotion Intensity */}
          <div className="bg-teal-950/20 p-4 rounded-xl border border-teal-500/30 space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-teal-300">
                Nilai Semula Intensiti Emosi Negatif Sekarang:
              </label>
              <span className="text-base font-extrabold text-teal-400">
                {finalIntensity}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={finalIntensity}
              onChange={(e) => setFinalIntensity(Number(e.target.value))}
              className="w-full accent-teal-400 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-teal-300/80 font-medium">
              <span>Awal: {initialIntensity}%</span>
              <span className="font-bold text-teal-300">
                Penurunan: -{Math.max(0, initialIntensity - finalIntensity)}%
              </span>
              <span>Sekarang: {finalIntensity}%</span>
            </div>
          </div>

          <div className="flex justify-between pt-2">
            <button
              onClick={() => setStep(2)}
              className="px-4 py-2 text-xs sm:text-sm font-medium text-slate-400 hover:text-white hover:bg-white/5 rounded-xl border border-white/5 cursor-pointer"
            >
              Kembali
            </button>
            <button
              onClick={handleSaveEntry}
              disabled={!balancedThought.trim()}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition cursor-pointer ${
                balancedThought.trim()
                  ? 'bg-teal-400 hover:bg-teal-300 text-slate-950 shadow-[0_0_15px_rgba(45,212,191,0.35)]'
                  : 'bg-white/5 text-slate-600 border border-white/5 cursor-not-allowed'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              Simpan & Lengkapkan Catatan
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: Completion Summary & History */}
      {step === 4 && (
        <div className="bg-[#0b0f19]/90 rounded-2xl border border-white/10 p-5 sm:p-7 shadow-xl space-y-6 backdrop-blur-md animate-fadeIn">
          <div className="bg-teal-950/30 border border-teal-500/40 rounded-2xl p-6 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-teal-500/20 border border-teal-500/40 text-teal-300 mx-auto flex items-center justify-center shadow-[0_0_15px_rgba(45,212,191,0.25)]">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold text-white">
              Tahniah! Anda Berjaya Mengurus Fikiran Anda
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
              Dengan mencabar pemikiran negatif dan mencari alternatif seimbang, anda sedang melatih otak untuk lebih berdaya tahan (resilien).
            </p>
            <div className="pt-2 flex justify-center gap-3">
              <button
                onClick={handleResetForm}
                className="px-4 py-2 bg-teal-400 hover:bg-teal-300 text-slate-950 rounded-xl text-xs font-bold transition cursor-pointer shadow-[0_0_12px_rgba(45,212,191,0.3)]"
              >
                Tulis Catatan Lain
              </button>
              <button
                onClick={() => onNavigateTab('breathing')}
                className="px-4 py-2 bg-white/5 border border-white/10 text-slate-200 rounded-xl text-xs font-semibold hover:bg-white/10 transition cursor-pointer"
              >
                Relaksasi Kotak Nafas
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Saved CBT Entries Log */}
      {savedRecords.length > 0 && (
        <div className="bg-[#0b0f19]/90 rounded-2xl border border-white/10 p-5 sm:p-6 shadow-lg space-y-4 backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <h3 className="font-bold text-white text-sm sm:text-base flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-indigo-400" />
              <span>Sejarah Catatan CBT Anda ({savedRecords.length})</span>
            </h3>
          </div>

          <div className="space-y-3 divide-y divide-white/5">
            {savedRecords.map((rec) => (
              <div key={rec.id} className="pt-3 first:pt-0 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-400">{rec.timestamp}</span>
                  <div className="flex items-center gap-2">
                    <span className="bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded-lg font-medium">
                      {rec.emotion} ({rec.emotionIntensity}% → {rec.reRatedIntensity}%)
                    </span>
                    <button
                      onClick={() => handleDeleteRecord(rec.id)}
                      className="text-slate-500 hover:text-red-400 p-1 transition cursor-pointer"
                      title="Padam Catatan"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="text-xs text-slate-200 space-y-1.5">
                  <p><strong className="text-slate-400">Situasi:</strong> {rec.situation}</p>
                  <p className="text-red-200 bg-[#3B0707]/40 p-2.5 rounded-xl border border-red-900/40">
                    <strong className="text-red-300">Fikiran Otomatik:</strong> "{rec.automaticThought}"
                  </p>
                  <p className="text-teal-200 bg-teal-950/30 p-2.5 rounded-xl border border-teal-500/30">
                    <strong className="text-teal-300">Pemikiran Seimbang:</strong> "{rec.balancedThought}"
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
