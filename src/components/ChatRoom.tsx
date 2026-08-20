import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { 
  Send, 
  Sparkles, 
  HeartHandshake, 
  Bot, 
  User, 
  RotateCcw, 
  Wind, 
  ClipboardCheck, 
  BrainCircuit, 
  ShieldAlert, 
  MessageSquareHeart,
  HelpCircle
} from 'lucide-react';
import { ChatMessage, AppTab } from '../types';
import { playChime } from '../utils/audioSynthesizer';

interface ChatRoomProps {
  onNavigateTab: (tab: AppTab) => void;
  onOpenCrisisModal: () => void;
  dialectMode: 'sarawak' | 'standard';
}

const INITIAL_GREETING: ChatMessage = {
  id: 'welcome-1',
  role: 'assistant',
  content: `Hai dan salam sejahtera! Kamek ialah **MRS-AI (Minda-Resilien Sarawak)**, teman sokongan emosi kitak.\n\nDi sini adalah ruang selamat, tenang dan **tidak menghakimi**. Kitak boleh meluahkan apa sahaja yang membebankan fikiran atau perasaan kitak hari tok.\n\n*Mun rasa serabut, penat atau pening palak, kamek ada di sisi untuk mendengar. Apa khabar kitak hari tok?*`,
  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
};

const SUGGESTED_STARTERS = [
  { text: "Kamek stres gilak minggu tok, penat rasa badan & otak.", label: "Stres & Penat" },
  { text: "Kamek rasa risau tak tentu arah pasal masa depan.", label: "Cemas / Anxiety" },
  { text: "Boleh bantu kamek cabar pemikiran negatif dengan teknik CBT?", label: "Teknik CBT" },
  { text: "Jom buat latihan pernafasan kotak 4-4-4-4 untuk tenangkan diri.", label: "Kotak Nafas" },
  { text: "Kamek nak tahu cara buat saringan DASS-21.", label: "Saringan DASS-21" },
  { text: "Kamek rasa sunyi dan perlukan orang untuk mendengar luahan.", label: "Luahan Rasa" }
];

export const ChatRoom: React.FC<ChatRoomProps> = ({
  onNavigateTab,
  onOpenCrisisModal,
  dialectMode
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_GREETING]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isCrisisAlert, setIsCrisisAlert] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages.map(m => ({ role: m.role, content: m.content })),
          userPreferences: { dialectMode }
        })
      });

      if (!response.ok) {
        throw new Error('Ralat menghubungi pelayan MRS-AI');
      }

      const data = await response.json();

      if (data.isCrisis) {
        setIsCrisisAlert(true);
      }

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isCrisis: data.isCrisis
      };

      setMessages(prev => [...prev, assistantMsg]);
      playChime(528, 1.2);
    } catch (err: any) {
      console.error(err);
      const errorMsg: ChatMessage = {
        id: `error-${Date.now()}`,
        role: 'assistant',
        content: `Minta maaf, talian sambungan terganggu sekejap. Tapi kamek tetap di sini. Boleh kitak cuba hantar mesej sekali lagi?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleResetChat = () => {
    if (window.confirm('Mulakan sesi perbualan baru bersama MRS-AI?')) {
      setMessages([INITIAL_GREETING]);
      setIsCrisisAlert(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-7rem)] max-w-5xl mx-auto w-full px-2 sm:px-4 py-2 sm:py-3">
      {/* Top Info & Quick Actions Bar */}
      <div className="bg-[#0b0f19]/90 border border-white/10 rounded-2xl p-3 sm:p-4 mb-3 flex flex-wrap items-center justify-between gap-3 shadow-sm backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-500/15 border border-teal-500/30 text-teal-400 flex items-center justify-center shadow-[0_0_15px_rgba(45,212,191,0.2)]">
            <HeartHandshake className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-semibold text-white flex items-center gap-2">
              <span>Sembang Mesra MRS-AI</span>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-teal-500/15 text-teal-300 px-2 py-0.5 rounded-full border border-teal-500/30">
                Peka Budaya Sarawak
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Sokongan emosi berstruktur: <em className="text-teal-300/80">Akui → Fahami → Sokong → Langkah Kecil</em>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
          <button
            onClick={() => onNavigateTab('dass')}
            className="px-3 py-1.5 text-xs font-medium bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white rounded-xl border border-white/10 flex items-center gap-1.5 transition cursor-pointer"
          >
            <ClipboardCheck className="w-3.5 h-3.5 text-teal-400" />
            <span>Saringan DASS-21</span>
          </button>
          <button
            onClick={() => onNavigateTab('cbt')}
            className="px-3 py-1.5 text-xs font-medium bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white rounded-xl border border-white/10 flex items-center gap-1.5 transition cursor-pointer"
          >
            <BrainCircuit className="w-3.5 h-3.5 text-indigo-400" />
            <span>Jurnal CBT</span>
          </button>
          <button
            onClick={() => onNavigateTab('breathing')}
            className="px-3 py-1.5 text-xs font-medium bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white rounded-xl border border-white/10 flex items-center gap-1.5 transition cursor-pointer"
          >
            <Wind className="w-3.5 h-3.5 text-teal-400" />
            <span>Kotak Nafas</span>
          </button>
          <button
            onClick={handleResetChat}
            className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition cursor-pointer border border-transparent hover:border-white/10"
            title="Padam & Mulakan Sesi Baru"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Crisis Warning Notification Banner (if detected) */}
      {isCrisisAlert && (
        <div className="mb-3 bg-[#3B0707]/60 border border-red-800/80 rounded-2xl p-3.5 sm:p-4 text-red-200 flex items-start justify-between gap-3 shadow-lg animate-pulse">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm">
              <strong className="block font-bold text-red-300">Protokol Keselamatan Aktif:</strong>
              <span className="text-red-200/90">Jika kitak atau orang terdekat berada dalam bahaya kecederaan, sila hubungi <strong>Talian HEAL (15555)</strong> atau <strong>Befrienders Kuching (082-242800)</strong> serta-merta.</span>
            </div>
          </div>
          <button
            onClick={onOpenCrisisModal}
            className="px-3 py-1.5 bg-red-600 hover:bg-red-500 text-white rounded-xl text-xs font-bold shrink-0 transition cursor-pointer shadow-[0_0_12px_rgba(239,68,68,0.4)]"
          >
            Buka Talian Krisis
          </button>
        </div>
      )}

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto rounded-2xl bg-[#0b0f19]/70 backdrop-blur-md border border-white/10 p-3 sm:p-5 space-y-4 shadow-inner">
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 sm:gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {/* Avatar */}
              <div
                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center shrink-0 shadow-sm border ${
                  isUser
                    ? 'bg-white/10 border-white/20 text-slate-200'
                    : msg.isCrisis
                    ? 'bg-red-600 border-red-400 text-white animate-bounce'
                    : 'bg-teal-500/20 border-teal-500/40 text-teal-300 shadow-[0_0_12px_rgba(45,212,191,0.3)]'
                }`}
              >
                {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              {/* Message Bubble */}
              <div
                className={`max-w-[88%] sm:max-w-[78%] rounded-2xl p-3.5 sm:p-4 text-sm leading-relaxed ${
                  isUser
                    ? 'bg-gradient-to-r from-teal-500 to-teal-400 text-slate-950 font-medium rounded-tr-xs shadow-[0_0_15px_rgba(45,212,191,0.25)]'
                    : msg.isCrisis
                    ? 'bg-[#3B0707]/70 border border-red-700/80 text-red-100 rounded-tl-xs'
                    : 'bg-[#121829]/90 border border-white/10 text-slate-200 rounded-tl-xs shadow-sm'
                }`}
              >
                {/* Assistant Label / Timestamp */}
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className={`text-[11px] font-bold uppercase tracking-wider ${isUser ? 'text-slate-900' : 'text-teal-400'}`}>
                    {isUser ? 'Kitak (Anda)' : 'MRS-AI'}
                  </span>
                  <span className={`text-[10px] ${isUser ? 'text-slate-800' : 'text-slate-500'}`}>
                    {msg.timestamp}
                  </span>
                </div>

                {/* Content */}
                <div className={`prose prose-sm max-w-none break-words ${isUser ? 'text-slate-950 font-medium' : 'text-slate-200 prose-invert'}`}>
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>

                {/* Crisis Quick Link inside message if flagged */}
                {msg.isCrisis && (
                  <div className="mt-3 pt-3 border-t border-red-800/60 flex flex-wrap gap-2">
                    <button
                      onClick={onOpenCrisisModal}
                      className="px-3 py-1.5 bg-red-600 hover:bg-red-500 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 transition cursor-pointer shadow-sm"
                    >
                      <ShieldAlert className="w-3.5 h-3.5" />
                      Hubungi Bantuan Krisis Sekarang
                    </button>
                    <a
                      href="tel:15555"
                      className="px-3 py-1.5 bg-white/10 border border-red-500/40 text-red-200 hover:text-white hover:bg-white/20 text-xs font-semibold rounded-lg transition"
                    >
                      Dail Talian HEAL: 15555
                    </a>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-teal-500/20 border border-teal-500/40 text-teal-300 flex items-center justify-center shadow-[0_0_12px_rgba(45,212,191,0.25)]">
              <Bot className="w-4 h-4 animate-spin" />
            </div>
            <div className="bg-[#121829]/90 border border-white/10 rounded-2xl rounded-tl-xs p-4 shadow-sm flex items-center gap-2 text-xs text-slate-400">
              <span className="inline-block w-2 h-2 rounded-full bg-teal-400 animate-bounce"></span>
              <span className="inline-block w-2 h-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.2s]"></span>
              <span className="inline-block w-2 h-2 rounded-full bg-indigo-400 animate-bounce [animation-delay:0.4s]"></span>
              <span className="ml-1 text-slate-300 font-medium">MRS-AI sedang menyusun kata empati...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Prompt Starters */}
      {messages.length <= 2 && (
        <div className="py-2 overflow-x-auto flex items-center gap-2 no-scrollbar">
          <span className="text-[11px] font-semibold text-slate-400 flex items-center gap-1 shrink-0 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-teal-400" /> Cadangan Luahan:
          </span>
          {SUGGESTED_STARTERS.map((s, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(s.text)}
              className="text-xs bg-white/5 hover:bg-teal-500/15 text-slate-300 hover:text-teal-200 border border-white/10 hover:border-teal-500/30 rounded-full px-3.5 py-1.5 shrink-0 transition cursor-pointer"
            >
              {s.label}
            </button>
          ))}
        </div>
      )}

      {/* Input Composer Box */}
      <div className="mt-2 bg-[#0b0f19] rounded-2xl border border-white/10 shadow-lg p-2 sm:p-2.5 focus-within:border-teal-500/50 focus-within:ring-2 focus-within:ring-teal-500/20 transition">
        <div className="flex items-end gap-2">
          <textarea
            ref={inputRef}
            rows={2}
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Luahkan apa yang tersirat di hati atau tanya soalan pada MRS-AI... (Tekan Enter untuk hantar)"
            className="w-full text-xs sm:text-sm bg-transparent border-0 focus:ring-0 p-1.5 resize-none text-slate-100 placeholder-slate-500 outline-hidden max-h-32"
          />

          <button
            onClick={() => handleSendMessage()}
            disabled={!inputMessage.trim() || isLoading}
            className={`p-2.5 rounded-xl font-semibold transition flex items-center justify-center cursor-pointer shrink-0 ${
              inputMessage.trim() && !isLoading
                ? 'bg-teal-400 hover:bg-teal-300 text-slate-950 shadow-[0_0_15px_rgba(45,212,191,0.4)]'
                : 'bg-white/5 text-slate-600 border border-white/5 cursor-not-allowed'
            }`}
            aria-label="Hantar mesej"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

        {/* Disclaimer Footer */}
        <div className="px-1 pt-1 flex items-center justify-between text-[11px] text-slate-500">
          <span className="flex items-center gap-1">
            <HelpCircle className="w-3 h-3 text-slate-500" />
            MRS-AI ialah ejen sokongan emosi kecerdasan buatan, bukan kaunselor berlesen.
          </span>
          <span className="hidden sm:inline text-slate-600 font-mono text-[10px]">
            Shift + Enter untuk baris baru
          </span>
        </div>
      </div>
    </div>
  );
};
