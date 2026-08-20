import React, { useState } from 'react';
import { ShieldAlert, Phone, MessageSquare, AlertTriangle, X, CheckCircle2, HeartHandshake, ExternalLink } from 'lucide-react';
import { CRISIS_RESOURCES } from '../data/dassData';

interface CrisisModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialReason?: string;
}

export const CrisisModal: React.FC<CrisisModalProps> = ({ isOpen, onClose, initialReason }) => {
  const [safetyCheckAnswer, setSafetyCheckAnswer] = useState<'safe' | 'in_danger' | null>(null);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#07090F]/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fadeIn">
      <div className="bg-[#0b0f19] rounded-2xl max-w-2xl w-full overflow-hidden shadow-[0_0_50px_rgba(225,29,72,0.25)] border border-rose-500/40 my-8">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-rose-950 via-[#3B0707] to-[#1a0a0a] text-white p-5 sm:p-6 flex items-start justify-between border-b border-rose-500/30">
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 bg-rose-500/20 rounded-xl border border-rose-500/30 backdrop-blur-xs shrink-0 shadow-[0_0_15px_rgba(244,63,94,0.3)]">
              <ShieldAlert className="w-7 h-7 text-rose-300 animate-pulse" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest bg-rose-500/20 text-rose-200 px-2.5 py-0.5 rounded-full border border-rose-500/30 inline-block mb-1">
                Protokol Keselamatan & Bantuan Kecemasan
              </span>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                Anda Tidak Berseorangan. Kami Di Sini.
              </h2>
              <p className="text-xs sm:text-sm text-rose-200/90 mt-1">
                Kamek sangat risau tentang keselamatan kitak. Sila hubungi talian bantuan manusia di bawah sekarang.
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="text-rose-300 hover:text-white bg-white/5 hover:bg-white/10 p-2 rounded-xl transition cursor-pointer border border-white/5"
            aria-label="Tutup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mandatory Safety Check Question */}
        <div className="p-5 sm:p-6 space-y-6 bg-[#0b0f19]">
          <div className="bg-[#121829]/80 p-4 sm:p-5 rounded-2xl border border-rose-500/30 shadow-lg">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <div className="space-y-2 w-full">
                <h3 className="font-bold text-white text-sm sm:text-base">
                  Soalan Keselamatan Penting:
                </h3>
                <p className="text-sm text-slate-300 font-medium">
                  "Adakah anda berada dalam keadaan bahaya sekarang, atau anda sudah melakukan sesuatu yang menyebabkan anda cedera?"
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <button
                    onClick={() => setSafetyCheckAnswer('in_danger')}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-1.5 cursor-pointer ${
                      safetyCheckAnswer === 'in_danger'
                        ? 'bg-rose-600 text-white shadow-[0_0_15px_rgba(225,29,72,0.4)]'
                        : 'bg-rose-950/40 hover:bg-rose-900/50 text-rose-300 border border-rose-900/50'
                    }`}
                  >
                    <AlertTriangle className="w-4 h-4" />
                    Ya, Saya Dalam Bahaya / Cedera
                  </button>
                  <button
                    onClick={() => setSafetyCheckAnswer('safe')}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-1.5 cursor-pointer ${
                      safetyCheckAnswer === 'safe'
                        ? 'bg-teal-400 text-slate-950 shadow-[0_0_15px_rgba(45,212,191,0.4)]'
                        : 'bg-teal-950/40 hover:bg-teal-900/50 text-teal-300 border border-teal-500/30'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Tidak, Saya Selamat Buat Masa Ini
                  </button>
                </div>

                {safetyCheckAnswer === 'in_danger' && (
                  <div className="mt-3 p-3 bg-rose-950/60 border border-rose-500/40 rounded-xl text-xs text-rose-200 font-medium leading-relaxed">
                    ⚠️ Sila hubungi <strong className="text-white font-black underline">999</strong> atau terus ke Jabatan Kecemasan Hospital terdekat (contohnya Hospital Umum Sarawak, Hospital Sibu, Hospital Miri) sekarang juga. Berada bersama orang yang anda percayai.
                  </div>
                )}

                {safetyCheckAnswer === 'safe' && (
                  <div className="mt-3 p-3 bg-teal-950/50 border border-teal-500/40 rounded-xl text-xs text-teal-200 font-medium leading-relaxed">
                    Terima kasih atas kepastian anda. Sila gunakan talian kaunseling bebas di bawah untuk meluahkan apa yang membebankan fikiran anda.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Quick Direct Contacts Grid */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Talian Bantuan Percuma & Sulit (Sarawak & Malaysia)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CRISIS_RESOURCES.slice(0, 4).map((res) => (
                <div 
                  key={res.id}
                  className="bg-[#121829]/70 p-4 rounded-xl border border-white/10 hover:border-rose-500/30 transition shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-white text-sm">{res.name}</span>
                      {res.isEmergency && (
                        <span className="text-[10px] font-bold bg-rose-500/15 text-rose-300 border border-rose-500/30 px-2 py-0.5 rounded-full">
                          24 JAM
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-300 mb-2 leading-relaxed">{res.tagline}</p>
                    <p className="text-[11px] text-slate-400 flex items-center gap-1 mb-3">
                      <span>Waktu:</span> <strong className="text-slate-200">{res.operatingHours}</strong>
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-white/5">
                    {res.phoneNumber && (
                      <a
                        href={`tel:${res.phoneNumber.replace(/[^0-9]/g, '')}`}
                        className="flex-1 bg-teal-500/20 hover:bg-teal-500/30 text-teal-300 border border-teal-500/40 text-xs font-semibold py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 transition text-center shadow-xs"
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
                        className="bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-semibold py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 transition text-center shadow-xs"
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

          {/* Calming Reassurance */}
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4 flex items-start gap-3">
            <HeartHandshake className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="text-xs text-amber-200/90 space-y-1">
              <p className="font-semibold text-amber-300">Peringatan Dari MRS-AI:</p>
              <p className="leading-relaxed">
                "Perasaan sakit atau serabut saat ini adalah sementara, tetapi anda bernilai dan layak mendapat bantuan. Tolong jangan buat keputusan yang tidak boleh diubah saat emosi sedang memuncak."
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[#07090F] px-5 py-4 border-t border-white/5 flex items-center justify-between">
          <p className="text-xs text-slate-400">
            MRS-AI ialah ejen sokongan emosi kecerdasan buatan, bukan pengganti rawatan klinikal kecemasan.
          </p>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 rounded-xl text-xs font-semibold transition cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
