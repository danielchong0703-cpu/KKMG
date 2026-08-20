import React, { useState } from 'react';
import { 
  PhoneCall, 
  Phone, 
  MessageSquare, 
  ShieldAlert, 
  MapPin, 
  Clock, 
  Heart, 
  Eye, 
  Hand, 
  Ear, 
  Sparkles, 
  CheckCircle2, 
  ShieldCheck,
  Building2,
  FileText
} from 'lucide-react';
import { CRISIS_RESOURCES } from '../data/dassData';
import { playChime } from '../utils/audioSynthesizer';

interface HelplineCrisisHubProps {
  onOpenCrisisModal: () => void;
}

export const HelplineCrisisHub: React.FC<HelplineCrisisHubProps> = ({ onOpenCrisisModal }) => {
  // 5-4-3-2-1 Grounding interactive step
  const [groundingStep, setGroundingStep] = useState<number>(0);
  const groundingPrompts = [
    { count: 5, icon: Eye, title: '5 Benda Yang Boleh Dilihat', text: 'Perhatikan sekeliling anda. Namakan 5 objek fizikal yang ada (contoh: cawan, pokok di luar, corak dinding, pen, tangan anda).' },
    { count: 4, icon: Hand, title: '4 Benda Yang Boleh Disentuh', text: 'Sentuh permukaan di sekeliling anda. Rasakan teksturnya (contoh: fabrik baju, meja kayu yang sejuk, rambut anda, skrin telefon).' },
    { count: 3, icon: Ear, title: '3 Bunyi Yang Boleh Didengar', text: 'Tutup mata sekejap dan dengar. Namakan 3 bunyi (contoh: kipas angin, deruman kereta jauh, degupan nafas).' },
    { count: 2, icon: Sparkles, title: '2 Bau Yang Boleh Dihidu', text: 'Tarik nafas lembut. Cuba kenal pasti 2 bau (contoh: bau kopi, udara bilik, wangian sabun).' },
    { count: 1, icon: Heart, title: '1 Rasa Positif / Belas Ihsan', text: 'Ucapkan kata belas ihsan dalam hati: "Saya selamat saat ini. Saya berhak untuk tenang dan bernafas selesa."' }
  ];

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-[#0b0f19]/90 rounded-2xl border border-white/10 shadow-lg p-4 sm:p-6 flex flex-wrap items-center justify-between gap-4 backdrop-blur-md">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-400 flex items-center justify-center shadow-[0_0_15px_rgba(244,63,94,0.25)]">
            <PhoneCall className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg sm:text-xl font-bold text-white">
                Pusat Talian Bantuan & Sumber Krisis
              </h2>
              <span className="text-[11px] font-semibold bg-rose-500/15 text-rose-300 px-2.5 py-0.5 rounded-full border border-rose-500/30">
                Sarawak & Malaysia
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
              Talian sulit, percuma, dan profesional untuk sokongan emosi, kaunseling dan kecemasan.
            </p>
          </div>
        </div>

        <button
          onClick={onOpenCrisisModal}
          className="px-4 py-2.5 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition shadow-[0_0_15px_rgba(225,29,72,0.35)] cursor-pointer"
        >
          <ShieldAlert className="w-4 h-4" />
          Buka Protokol SOS
        </button>
      </div>

      {/* 5-4-3-2-1 Grounding Tool for Panic / Acute Anxiety */}
      <div className="bg-gradient-to-r from-teal-950/80 to-[#07090F] border border-teal-500/30 rounded-2xl p-5 sm:p-6 text-white shadow-xl space-y-4 backdrop-blur-md">
        <div className="flex items-center justify-between border-b border-teal-500/20 pb-3">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-teal-400" />
            <h3 className="font-bold text-sm sm:text-base text-white">
              Teknik Penstabilan Pantas: 5-4-3-2-1 Grounding (Jika Rasa Panik)
            </h3>
          </div>
          <span className="text-xs font-semibold text-teal-300 bg-teal-500/15 border border-teal-500/30 px-3 py-0.5 rounded-full">
            Langkah {groundingStep + 1} / 5
          </span>
        </div>

        <div className="py-2 space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-300 flex items-center justify-center shrink-0 border border-teal-400/30 shadow-[0_0_10px_rgba(45,212,191,0.2)]">
              <span className="text-lg font-black">{groundingPrompts[groundingStep].count}</span>
            </div>
            <div>
              <h4 className="font-bold text-base text-teal-200">
                {groundingPrompts[groundingStep].title}
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                {groundingPrompts[groundingStep].text}
              </p>
            </div>
          </div>

          {/* Step Selector Pills */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex gap-1.5">
              {groundingPrompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setGroundingStep(idx);
                    playChime(440 + idx * 50, 0.4);
                  }}
                  className={`w-7 h-7 rounded-full text-xs font-bold transition cursor-pointer flex items-center justify-center ${
                    groundingStep === idx
                      ? 'bg-teal-400 text-slate-950 font-black shadow-[0_0_10px_rgba(45,212,191,0.4)]'
                      : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {p.count}
                </button>
              ))}
            </div>

            <button
              onClick={() => {
                setGroundingStep((prev) => (prev + 1) % groundingPrompts.length);
                playChime(500, 0.5);
              }}
              className="px-4 py-1.5 bg-teal-400 hover:bg-teal-300 text-slate-950 font-bold rounded-xl text-xs transition cursor-pointer shadow-[0_0_10px_rgba(45,212,191,0.3)]"
            >
              {groundingStep === 4 ? 'Ulang Semula' : 'Langkah Seterusnya →'}
            </button>
          </div>
        </div>
      </div>

      {/* Directory of Helplines */}
      <div className="space-y-4">
        <h3 className="font-bold text-xs uppercase tracking-wider text-slate-400">
          Senarai Talian Bantuan Rasmi
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CRISIS_RESOURCES.map((res) => (
            <div
              key={res.id}
              className="bg-[#0b0f19]/90 rounded-2xl border border-white/10 p-5 shadow-lg hover:border-teal-500/40 transition flex flex-col justify-between backdrop-blur-md"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-bold text-white text-base">{res.name}</h4>
                    <p className="text-xs text-teal-400 font-medium">{res.tagline}</p>
                  </div>
                  {res.isEmergency && (
                    <span className="text-[10px] font-bold bg-rose-500/15 text-rose-300 border border-rose-500/30 px-2 py-0.5 rounded-full shrink-0">
                      Kecemasan
                    </span>
                  )}
                </div>

                <p className="text-xs text-slate-300 leading-relaxed pt-1">
                  {res.description}
                </p>

                <div className="text-[11px] text-slate-400 space-y-1 pt-2 border-t border-white/5">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-500" />
                    <span>{res.operatingHours}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    <span>{res.location}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-4 mt-2">
                {res.phoneNumber && (
                  <a
                    href={`tel:${res.phoneNumber.replace(/[^0-9]/g, '')}`}
                    className="flex-1 bg-teal-500/20 hover:bg-teal-500/30 text-teal-300 border border-teal-500/40 text-xs font-semibold py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 transition text-center shadow-xs"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Panggil {res.phoneNumber}</span>
                  </a>
                )}
                {res.whatsappNumber && (
                  <a
                    href={`https://wa.me/60${res.whatsappNumber.replace(/[^0-9]/g, '').substring(1)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-semibold py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 transition text-center shadow-xs"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hospital Psikiatri Sarawak Directory */}
      <div className="bg-[#0b0f19]/90 rounded-2xl border border-white/10 p-5 sm:p-6 shadow-lg space-y-4 backdrop-blur-md">
        <h3 className="font-bold text-white text-base flex items-center gap-2">
          <Building2 className="w-5 h-5 text-indigo-400" />
          <span>Kemudahan Psikiatri & Hospital Kerajaan di Sarawak</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
          <div className="p-3.5 bg-[#121829]/70 rounded-xl border border-white/5">
            <strong className="text-white block text-sm">Hospital Umum Sarawak (HUS) Kuching</strong>
            <span className="text-slate-400 block">Jalan Hospital, Kuching</span>
            <span className="text-teal-400 font-semibold block mt-1">Tel: 082-276666</span>
          </div>

          <div className="p-3.5 bg-[#121829]/70 rounded-xl border border-white/5">
            <strong className="text-white block text-sm">Hospital Sentosa Kuching (Pakar Psikiatri)</strong>
            <span className="text-slate-400 block">Batu 7, Jalan Penrissen, Kuching</span>
            <span className="text-teal-400 font-semibold block mt-1">Tel: 082-612321</span>
          </div>

          <div className="p-3.5 bg-[#121829]/70 rounded-xl border border-white/5">
            <strong className="text-white block text-sm">Hospital Sibu</strong>
            <span className="text-slate-400 block">Batu 5 1/2, Jalan Oya, Sibu</span>
            <span className="text-teal-400 font-semibold block mt-1">Tel: 084-343333</span>
          </div>

          <div className="p-3.5 bg-[#121829]/70 rounded-xl border border-white/5">
            <strong className="text-white block text-sm">Hospital Miri</strong>
            <span className="text-slate-400 block">Jalan Cahaya, Miri</span>
            <span className="text-teal-400 font-semibold block mt-1">Tel: 085-420033</span>
          </div>
        </div>
      </div>
    </div>
  );
};
