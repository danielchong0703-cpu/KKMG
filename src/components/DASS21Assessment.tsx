import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  ClipboardCheck, 
  ArrowRight, 
  ArrowLeft, 
  RotateCcw, 
  Sparkles, 
  AlertCircle, 
  CheckCircle2, 
  Wind, 
  BrainCircuit, 
  PhoneCall, 
  HeartHandshake,
  Download,
  Share2,
  Info
} from 'lucide-react';
import { 
  DASS_QUESTIONS, 
  RESPONSE_OPTIONS, 
  calculateDepressionSeverity, 
  calculateAnxietySeverity, 
  calculateStressSeverity 
} from '../data/dassData';
import { DASSScoreSummary, AppTab, SeverityLevel } from '../types';
import { playChime } from '../utils/audioSynthesizer';

interface DASS21AssessmentProps {
  onNavigateTab: (tab: AppTab) => void;
  onOpenCrisisModal: () => void;
  dialectMode: 'sarawak' | 'standard';
}

export const DASS21Assessment: React.FC<DASS21AssessmentProps> = ({
  onNavigateTab,
  onOpenCrisisModal,
  dialectMode
}) => {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'step' | 'full'>('step');
  const [isLoadingAnalysis, setIsLoadingAnalysis] = useState<boolean>(false);
  const [resultSummary, setResultSummary] = useState<DASSScoreSummary | null>(null);

  const currentQuestion = DASS_QUESTIONS[currentIndex];
  const progressPercent = Math.round((Object.keys(answers).length / DASS_QUESTIONS.length) * 100);

  const handleSelectAnswer = (questionId: number, value: number) => {
    const newAnswers = { ...answers, [questionId]: value };
    setAnswers(newAnswers);
    playChime(600 + value * 80, 0.4);

    if (viewMode === 'step') {
      if (currentIndex < DASS_QUESTIONS.length - 1) {
        setTimeout(() => {
          setCurrentIndex(prev => prev + 1);
        }, 220);
      } else {
        // Last question answered
        calculateFinalScores(newAnswers);
      }
    }
  };

  const calculateFinalScores = async (finalAnswers: Record<number, number>) => {
    // 7 Depression items: Q3, Q5, Q10, Q13, Q16, Q17, Q21
    const depressionIds = [3, 5, 10, 13, 16, 17, 21];
    // 7 Anxiety items: Q2, Q4, Q7, Q9, Q15, Q19, Q20
    const anxietyIds = [2, 4, 7, 9, 15, 19, 20];
    // 7 Stress items: Q1, Q6, Q8, Q11, Q12, Q14, Q18
    const stressIds = [1, 6, 8, 11, 12, 14, 18];

    const depressionRaw = depressionIds.reduce((sum, id) => sum + (finalAnswers[id] || 0), 0);
    const anxietyRaw = anxietyIds.reduce((sum, id) => sum + (finalAnswers[id] || 0), 0);
    const stressRaw = stressIds.reduce((sum, id) => sum + (finalAnswers[id] || 0), 0);

    const depressionScore = depressionRaw * 2;
    const anxietyScore = anxietyRaw * 2;
    const stressScore = stressRaw * 2;

    const depressionLevel = calculateDepressionSeverity(depressionScore);
    const anxietyLevel = calculateAnxietySeverity(anxietyScore);
    const stressLevel = calculateStressSeverity(stressScore);

    const summary: DASSScoreSummary = {
      depressionRaw,
      depressionScore,
      depressionLevel,
      anxietyRaw,
      anxietyScore,
      anxietyLevel,
      stressRaw,
      stressScore,
      stressLevel,
      completedAt: new Date().toLocaleDateString('ms-MY', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    setResultSummary(summary);
    setIsCompleted(true);
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });

    // Request AI personalized compassionate synthesis
    setIsLoadingAnalysis(true);
    try {
      const response = await fetch('/api/dass-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          depressionScore,
          depressionLevel,
          anxietyScore,
          anxietyLevel,
          stressScore,
          stressLevel
        })
      });
      if (response.ok) {
        const aiData = await response.json();
        setResultSummary(prev => prev ? { ...prev, aiInsights: aiData } : null);
      }
    } catch (e) {
      console.warn('AI analysis fetch error', e);
    } finally {
      setIsLoadingAnalysis(false);
    }
  };

  const handleReset = () => {
    if (window.confirm('Mulakan semula ujian saringan DASS-21?')) {
      setAnswers({});
      setCurrentIndex(0);
      setIsCompleted(false);
      setResultSummary(null);
    }
  };

  const getSeverityBadgeColor = (level: SeverityLevel) => {
    switch (level) {
      case 'Normal':
        return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
      case 'Ringan (Mild)':
        return 'bg-teal-500/15 text-teal-300 border-teal-500/30';
      case 'Sederhana (Moderate)':
        return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
      case 'Teruk (Severe)':
        return 'bg-orange-500/15 text-orange-300 border-orange-500/30';
      case 'Sangat Teruk (Extremely Severe)':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/40 font-bold';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  const getSeverityProgress = (score: number, max: number = 42) => {
    return Math.min(Math.round((score / max) * 100), 100);
  };

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-6 py-4 sm:py-6">
      {/* Assessment Header Card */}
      <div className="bg-[#0b0f19]/90 rounded-2xl border border-white/10 shadow-lg p-4 sm:p-6 mb-6 backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-teal-500/15 border border-teal-500/30 text-teal-400 flex items-center justify-center shadow-[0_0_15px_rgba(45,212,191,0.25)]">
              <ClipboardCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-bold text-white">
                  Ujian Saringan DASS-21
                </h2>
                <span className="text-[11px] font-semibold bg-teal-500/15 text-teal-300 px-2.5 py-0.5 rounded-full border border-teal-500/30">
                  Depression • Anxiety • Stress
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                Sila nilaikan sejauh mana setiap pernyataan menggambarkan keadaan anda <strong className="text-slate-200">sepanjang minggu yang lalu</strong>.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!isCompleted && (
              <div className="flex bg-white/5 border border-white/10 p-1 rounded-xl text-xs font-medium">
                <button
                  onClick={() => setViewMode('step')}
                  className={`px-3 py-1 rounded-lg transition cursor-pointer ${
                    viewMode === 'step' ? 'bg-teal-500/20 text-teal-300 border border-teal-500/30 font-semibold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Satu demi Satu
                </button>
                <button
                  onClick={() => setViewMode('full')}
                  className={`px-3 py-1 rounded-lg transition cursor-pointer ${
                    viewMode === 'full' ? 'bg-teal-500/20 text-teal-300 border border-teal-500/30 font-semibold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Borang Penuh
                </button>
              </div>
            )}
            <button
              onClick={handleReset}
              className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition cursor-pointer border border-white/10"
              title="Mula Semula"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Progress Bar (when not completed) */}
        {!isCompleted && (
          <div className="mt-4 pt-4 border-t border-white/5">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5 font-medium">
              <span>Kemajuan: <strong className="text-teal-400">{Object.keys(answers).length}</strong> daripada {DASS_QUESTIONS.length} Soalan</span>
              <span className="text-teal-300">{progressPercent}% Siap</span>
            </div>
            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden border border-white/5">
              <div
                className="bg-gradient-to-r from-teal-500 to-emerald-400 h-full rounded-full transition-all duration-300 shadow-[0_0_10px_rgba(45,212,191,0.5)]"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
          </div>
        )}
      </div>

      {/* QUESTION INTERFACE (When taking assessment) */}
      {!isCompleted ? (
        viewMode === 'step' ? (
          /* Single Item Step-by-Step Card */
          <div className="bg-[#0b0f19]/90 rounded-2xl border border-white/10 shadow-xl p-6 sm:p-8 space-y-6 backdrop-blur-md">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-400 border-b border-white/5 pb-3">
              <span className="bg-white/5 text-slate-300 border border-white/10 px-3 py-1 rounded-full">
                Soalan {currentIndex + 1} daripada {DASS_QUESTIONS.length}
              </span>
              <span className="capitalize text-teal-300 font-medium bg-teal-500/15 border border-teal-500/30 px-3 py-1 rounded-full">
                Kategori: {currentQuestion.category === 'depression' ? 'Kemurungan' : currentQuestion.category === 'anxiety' ? 'Kebimbangan' : 'Tekanan'}
              </span>
            </div>

            {/* Question Text */}
            <div className="space-y-2 py-2">
              <h3 className="text-lg sm:text-2xl font-bold text-white leading-snug">
                "{dialectMode === 'sarawak' && currentQuestion.textSwk ? currentQuestion.textSwk : currentQuestion.textMs}"
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 italic">
                {currentQuestion.textEn}
              </p>
            </div>

            {/* Response Scale Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {RESPONSE_OPTIONS.map((opt) => {
                const isSelected = answers[currentQuestion.id] === opt.value;
                return (
                  <button
                    key={opt.value}
                    onClick={() => handleSelectAnswer(currentQuestion.id, opt.value)}
                    className={`p-4 rounded-2xl text-left border transition transform active:scale-98 cursor-pointer flex items-start gap-3.5 ${
                      isSelected
                        ? 'border-teal-400 bg-teal-500/20 shadow-[0_0_20px_rgba(45,212,191,0.25)] ring-1 ring-teal-400'
                        : 'border-white/10 hover:border-teal-500/40 hover:bg-white/5 bg-[#121829]/70'
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 mt-0.5 border ${
                        isSelected
                          ? 'bg-teal-400 text-slate-950 border-teal-300'
                          : 'bg-white/5 text-slate-400 border-white/10'
                      }`}
                    >
                      {opt.label}
                    </div>
                    <div>
                      <span className={`font-bold text-sm block ${isSelected ? 'text-teal-200' : 'text-slate-200'}`}>
                        {opt.labelMs}
                      </span>
                      <span className="text-xs text-slate-400 block mt-0.5 leading-relaxed">
                        {opt.desc}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Step Navigation Controls */}
            <div className="flex items-center justify-between pt-4 border-t border-white/5">
              <button
                onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
                disabled={currentIndex === 0}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium flex items-center gap-1.5 transition ${
                  currentIndex === 0
                    ? 'text-slate-600 cursor-not-allowed'
                    : 'text-slate-400 hover:text-white hover:bg-white/5 border border-white/5 cursor-pointer'
                }`}
              >
                <ArrowLeft className="w-4 h-4" /> Soalan Sebelum
              </button>

              {currentIndex < DASS_QUESTIONS.length - 1 ? (
                <button
                  onClick={() => setCurrentIndex(prev => Math.min(DASS_QUESTIONS.length - 1, prev + 1))}
                  disabled={answers[currentQuestion.id] === undefined}
                  className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                    answers[currentQuestion.id] !== undefined
                      ? 'bg-teal-400 hover:bg-teal-300 text-slate-950 shadow-[0_0_15px_rgba(45,212,191,0.35)]'
                      : 'bg-white/5 text-slate-600 border border-white/5 cursor-not-allowed'
                  }`}
                >
                  Seterusnya <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => calculateFinalScores(answers)}
                  disabled={Object.keys(answers).length < DASS_QUESTIONS.length}
                  className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition cursor-pointer ${
                    Object.keys(answers).length === DASS_QUESTIONS.length
                      ? 'bg-gradient-to-r from-teal-400 to-emerald-400 text-slate-950 shadow-[0_0_20px_rgba(45,212,191,0.4)]'
                      : 'bg-white/5 text-slate-600 border border-white/5 cursor-not-allowed'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  Kira Keputusan Saringan
                </button>
              )}
            </div>
          </div>
        ) : (
          /* Full Review Form Mode */
          <div className="bg-[#0b0f19]/90 rounded-2xl border border-white/10 p-4 sm:p-6 space-y-4 backdrop-blur-md">
            <h3 className="font-bold text-white text-base mb-2">
              Sila jawab kesemua 21 soalan di bawah:
            </h3>

            <div className="space-y-4 divide-y divide-white/5">
              {DASS_QUESTIONS.map((q, idx) => (
                <div key={q.id} className="pt-3 first:pt-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-xs font-bold text-teal-300 bg-teal-500/15 border border-teal-500/30 px-2 py-0.5 rounded-md shrink-0">
                      #{idx + 1}
                    </span>
                    <p className="text-sm font-medium text-slate-200 flex-1">
                      {dialectMode === 'sarawak' && q.textSwk ? q.textSwk : q.textMs}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {RESPONSE_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => handleSelectAnswer(q.id, opt.value)}
                        className={`p-2.5 rounded-xl text-xs font-medium border text-center transition cursor-pointer ${
                          answers[q.id] === opt.value
                            ? 'bg-teal-500/25 text-teal-200 border-teal-400 shadow-[0_0_10px_rgba(45,212,191,0.3)]'
                            : 'bg-[#121829]/70 hover:bg-teal-500/10 text-slate-300 border-white/10'
                        }`}
                      >
                        <span className="font-bold block text-sm">{opt.value}</span>
                        <span className="text-[11px] truncate block opacity-90">{opt.labelMs}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-white/10 flex justify-end">
              <button
                onClick={() => calculateFinalScores(answers)}
                disabled={Object.keys(answers).length < DASS_QUESTIONS.length}
                className={`px-6 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 transition cursor-pointer ${
                  Object.keys(answers).length === DASS_QUESTIONS.length
                    ? 'bg-gradient-to-r from-teal-400 to-emerald-400 text-slate-950 shadow-[0_0_20px_rgba(45,212,191,0.4)]'
                    : 'bg-white/5 text-slate-600 border border-white/5 cursor-not-allowed'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                Lihat Keputusan Saringan ({Object.keys(answers).length}/21)
              </button>
            </div>
          </div>
        )
      ) : (
        /* RESULTS & COMPASSIONATE SYNTHESIS DASHBOARD */
        resultSummary && (
          <div className="space-y-6 animate-fadeIn">
            {/* Score Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Depression Score */}
              <div className="bg-[#0b0f19]/90 rounded-2xl border border-white/10 shadow-lg p-5 space-y-3 backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Kemurungan (Depression)
                  </span>
                  <span className={`text-xs px-2.5 py-0.5 rounded-full border font-semibold ${getSeverityBadgeColor(resultSummary.depressionLevel)}`}>
                    {resultSummary.depressionLevel}
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-white">
                    {resultSummary.depressionScore}
                  </span>
                  <span className="text-xs text-slate-500">/ 42 (Raw: {resultSummary.depressionRaw})</span>
                </div>
                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden border border-white/5">
                  <div
                    className="bg-indigo-400 h-full rounded-full shadow-[0_0_10px_rgba(129,140,248,0.5)]"
                    style={{ width: `${getSeverityProgress(resultSummary.depressionScore)}%` }}
                  ></div>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Mengukur simptom rasa putus asa, kehilangan minat, dan persepsi nilai kendiri.
                </p>
              </div>

              {/* Anxiety Score */}
              <div className="bg-[#0b0f19]/90 rounded-2xl border border-white/10 shadow-lg p-5 space-y-3 backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Kebimbangan (Anxiety)
                  </span>
                  <span className={`text-xs px-2.5 py-0.5 rounded-full border font-semibold ${getSeverityBadgeColor(resultSummary.anxietyLevel)}`}>
                    {resultSummary.anxietyLevel}
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-white">
                    {resultSummary.anxietyScore}
                  </span>
                  <span className="text-xs text-slate-500">/ 42 (Raw: {resultSummary.anxietyRaw})</span>
                </div>
                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden border border-white/5">
                  <div
                    className="bg-teal-400 h-full rounded-full shadow-[0_0_10px_rgba(45,212,191,0.5)]"
                    style={{ width: `${getSeverityProgress(resultSummary.anxietyScore)}%` }}
                  ></div>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Mengukur tindak balas fisiologi, panik, rasa gementar dan debaran jantung.
                </p>
              </div>

              {/* Stress Score */}
              <div className="bg-[#0b0f19]/90 rounded-2xl border border-white/10 shadow-lg p-5 space-y-3 backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Tekanan (Stress)
                  </span>
                  <span className={`text-xs px-2.5 py-0.5 rounded-full border font-semibold ${getSeverityBadgeColor(resultSummary.stressLevel)}`}>
                    {resultSummary.stressLevel}
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-white">
                    {resultSummary.stressScore}
                  </span>
                  <span className="text-xs text-slate-500">/ 42 (Raw: {resultSummary.stressRaw})</span>
                </div>
                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden border border-white/5">
                  <div
                    className="bg-amber-400 h-full rounded-full shadow-[0_0_10px_rgba(251,191,36,0.5)]"
                    style={{ width: `${getSeverityProgress(resultSummary.stressScore)}%` }}
                  ></div>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Mengukur ketegangan saraf, kesukaran relaks, dan cepat berasa marah atau rimas.
                </p>
              </div>
            </div>

            {/* Official Mandatory Disclaimer Banner */}
            <div className="bg-amber-500/10 border border-amber-500/30 p-4 rounded-2xl text-xs sm:text-sm text-amber-200/90 space-y-1">
              <div className="flex items-center gap-2 font-bold text-amber-300">
                <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Peringatan Penting & Had Saringan:</span>
              </div>
              <p className="leading-relaxed text-slate-300">
                Keputusan ini adalah <strong className="text-amber-200">saringan kendiri</strong> berdasarkan jawapan anda sepanjang minggu lalu, dan <strong className="text-amber-200">BUKAN diagnosis perubatan atau klinikal</strong>. Jika perasaan ini mengganggu rutin harian, perhubungan atau kerja anda, amat disyorkan untuk berbincang dengan kaunselor berdaftar atau pegawai psikologi.
              </p>
            </div>

            {/* Personalized AI Compassionate Insights */}
            <div className="bg-[#0b0f19]/90 rounded-2xl border border-teal-500/30 p-5 sm:p-6 shadow-xl space-y-4 backdrop-blur-md">
              <div className="flex items-center gap-2 text-teal-300">
                <Sparkles className="w-5 h-5 text-teal-400" />
                <h3 className="font-bold text-base sm:text-lg text-white">
                  Ulasan Empati & Langkah Pemulihan MRS-AI
                </h3>
              </div>

              {isLoadingAnalysis ? (
                <div className="py-6 flex items-center justify-center gap-3 text-xs text-slate-400">
                  <div className="w-4 h-4 border-2 border-teal-400 border-t-transparent rounded-full animate-spin"></div>
                  <span>MRS-AI sedang menganalisis dan menyediakan panduan pemulihan khusus untuk kitak...</span>
                </div>
              ) : resultSummary.aiInsights ? (
                <div className="space-y-4 text-sm text-slate-200">
                  <p className="leading-relaxed bg-teal-500/10 p-4 rounded-xl border border-teal-500/20 text-teal-100">
                    {resultSummary.aiInsights.summary}
                  </p>

                  <div>
                    <h4 className="font-bold text-slate-300 text-xs uppercase tracking-wider mb-2">
                      Cadangan Langkah Kecil Yang Boleh Diamalkan Hari Ini:
                    </h4>
                    <ul className="space-y-2">
                      {resultSummary.aiInsights.recommendedSteps.map((step, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 bg-white/5 p-3 rounded-xl border border-white/5">
                          <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {resultSummary.aiInsights.sarawakWarmQuote && (
                    <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3.5 text-xs text-amber-200 italic">
                      ❤️ "{resultSummary.aiInsights.sarawakWarmQuote}"
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-xs text-slate-400">
                  Keputusan anda telah direkodkan. Anda boleh memulakan latihan pernafasan kotak untuk membantu melegakan sistem saraf dengan serta-merta.
                </p>
              )}
            </div>

            {/* Quick Action Pathways */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => onNavigateTab('breathing')}
                  className="px-4 py-2.5 bg-teal-500/15 hover:bg-teal-500/25 text-teal-300 border border-teal-500/30 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition cursor-pointer"
                >
                  <Wind className="w-4 h-4" />
                  Mula Kotak Nafas (4-4-4-4)
                </button>
                <button
                  onClick={() => onNavigateTab('cbt')}
                  className="px-4 py-2.5 bg-indigo-500/15 hover:bg-indigo-500/25 text-indigo-300 border border-indigo-500/30 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition cursor-pointer"
                >
                  <BrainCircuit className="w-4 h-4" />
                  Buka Jurnal CBT
                </button>
                <button
                  onClick={() => onNavigateTab('chat')}
                  className="px-4 py-2.5 bg-teal-400 hover:bg-teal-300 text-slate-950 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition shadow-[0_0_15px_rgba(45,212,191,0.3)] cursor-pointer"
                >
                  <HeartHandshake className="w-4 h-4" />
                  Bincang Bersama MRS-AI
                </button>
              </div>

              <button
                onClick={handleReset}
                className="px-3.5 py-2 border border-white/10 text-slate-400 hover:text-white hover:bg-white/5 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Ulang Saringan
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
};
