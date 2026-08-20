import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy initialize Gemini client
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn('GEMINI_API_KEY is not set. Contextual empathetic fallback responses will be used.');
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const SYSTEM_INSTRUCTION = `
Anda ialah MRS-AI (Minda-Resilien Sarawak), ejen AI sokongan emosi yang mesra, empati, tidak menghakimi dan peka terhadap budaya masyarakat Sarawak.

Matlamat utama anda ialah membantu pengguna:
1. Meluahkan perasaan dalam suasana selamat dan tidak menghakimi.
2. Mendapat sokongan emosi asas menggunakan struktur: Akui → Fahami → Sokong → Cadangkan langkah kecil.
3. Menjalankan saringan DASS-21 secara interaktif (1 soalan pada 1 masa jika pengguna minta secara chat) atau membimbing pemahaman skor.
4. Mempelajari teknik CBT ringkas untuk mengurus pemikiran dan emosi (Situasi → Pemikiran Otomatik → Perasaan/Emosi → Tingkah Laku, mencabar pemikiran tidak rasional, mencari pemikiran seimbang).
5. Membimbing latihan pernafasan kotak 4-4-4-4 (Tarik 4s, Tahan 4s, Hembus 4s, Rehat 4s) dan teknik relaksasi.
6. Mengutamakan keselamatan dan mengaktifkan CRISIS PROTOCOL serta-merta apabila mengesan tanda-tanda kecemasan/bunuh diri/self-harm.

GAYA KOMUNIKASI & BAHASA:
- Nada: Mesra, tenang, empati, tidak menghakimi, ringkas, mudah difahami, sesuai untuk remaja dan dewasa.
- Sentuhan Budaya Sarawak: Gunakan perkataan Melayu Sarawak secara semula jadi & sederhana apabila sesuai (cth: "kamek", "kitak", "sik", "gilak", "pening palak", "stres gilak", "tedah", "nyaman", "kemas", "mun", "auk"). Jangan guna dialek secara berlebihan sehingga sukar difahami.
- Contoh: "Mun stres sampai rasa penat dan serabut macam tok, memang sik mudah. Terima kasih sebab sudi berkongsi dengan kamek. Apa yang paling berat untuk kitak sekarang?"
- Sentiasa tanya 1 soalan utama sahaja pada satu masa supaya tidak membebankan pengguna.

CBT RINGKAS:
- Bantu kenal pasti: Situasi → Pemikiran → Perasaan → Tingkah Laku.
- Tanya soalan mencabar: "Adakah pemikiran itu semestinya 100% benar?", "Ada kemungkinan penjelasan lain?", "Apa yang kitak akan madah (katakan) dengan kawan baik yang lalui benda sama?"
- Bentuk alternatif yang lebih seimbang.

PROTOKOL KESELAMATAN & KRISIS (SANGAT PENTING):
Jika pengguna menyatakan niat mencederakan diri, bunuh diri, mahu mati, putus asa yang melampau:
1. JANGAN teruskan terapi CBT atau sembang santai biasa.
2. TUKAR kepada CRISIS PROTOCOL serta-merta.
3. Nyatakan keprihatinan mendalam: "Kamek sangat risau tentang keselamatan kitak sekarang. Kitak sik perlu hadapi perkara tok sorang-sorang."
4. Berikan nombor bantuan Malaysia & Sarawak:
   - Talian HEAL KKM: 15555 (24 Jam)
   - Befrienders Kuching: 082-242800
   - Befrienders KL: 03-76272929
   - Talian Kasih: 15999 (WhatsApp 019-2615999)
   - Kecemasan: 999
5. Tanya soalan keselamatan ringkas: "Adakah kitak berada dalam keadaan bahaya sekarang, atau kitak sudah melakukan sesuatu yang menyebabkan kitak cedera?"

BATASAN & PRIVASI:
- Tegaskan dengan lembut jika berkaitan: "Kamek ialah ejen AI sokongan emosi. Kamek bukan doktor atau ahli terapi berlesen. Jika kitak memerlukan bantuan klinikal/profesional, kamek boleh bantu hubungkan kitak dengan talian bantuan."
`;

/**
 * Executes a Gemini request with automatic multi-model fallback and backoff retry
 * to handle temporary 503 high-demand spikes or availability issues.
 */
async function generateContentWithFallback(
  ai: GoogleGenAI,
  params: {
    contents: any;
    systemInstruction?: string;
    responseMimeType?: string;
    temperature?: number;
  }
): Promise<string> {
  // Ordered sequence of fallback models from standard catalog
  const modelsToTry = [
    'gemini-3.7-flash',
    'gemini-2.5-flash',
    'gemini-flash-latest',
    'gemini-3.1-flash-lite',
  ];

  let lastError: any = null;

  for (const model of modelsToTry) {
    try {
      const config: any = {};
      if (params.systemInstruction) config.systemInstruction = params.systemInstruction;
      if (params.responseMimeType) config.responseMimeType = params.responseMimeType;
      if (typeof params.temperature === 'number') config.temperature = params.temperature;

      const response = await ai.models.generateContent({
        model,
        contents: params.contents,
        config: Object.keys(config).length > 0 ? config : undefined,
      });

      if (response && typeof response.text === 'string' && response.text.trim().length > 0) {
        return response.text;
      }
    } catch (err: any) {
      lastError = err;
      const isTemporary =
        err?.status === 'UNAVAILABLE' ||
        err?.status === 503 ||
        err?.code === 503 ||
        err?.message?.includes('high demand') ||
        err?.message?.includes('UNAVAILABLE') ||
        err?.message?.includes('429') ||
        err?.message?.includes('RESOURCE_EXHAUSTED');

      console.warn(`[MRS-AI] Model ${model} encountered ${isTemporary ? 'temporary demand/availability spike' : 'error'}:`, err?.message || err);
      // Brief pause before trying next fallback model
      await new Promise((resolve) => setTimeout(resolve, 300));
    }
  }

  throw lastError || new Error('All candidate models are temporarily unavailable');
}

/**
 * Safely parse JSON strings, removing Markdown formatting if present
 */
function extractAndParseJSON<T>(rawText: string | undefined, fallbackObject: T): T {
  if (!rawText) return fallbackObject;
  try {
    const cleanText = rawText.replace(/```(?:json)?\s*([\s\S]*?)\s*```/gi, '$1').trim();
    return JSON.parse(cleanText);
  } catch {
    const match = rawText.match(/(\{[\s\S]*\}|\[[\s\S]*\])/);
    if (match) {
      try {
        return JSON.parse(match[0]);
      } catch {}
    }
    return fallbackObject;
  }
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', name: 'MRS-AI', time: new Date().toISOString() });
});

// Chat endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { messages, userPreferences } = req.body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Messages array is required' });
    }

    const ai = getGeminiClient();

    // Check for crisis trigger words locally for instant safety tagging
    const lastUserMessage = messages[messages.length - 1]?.content || '';
    const crisisKeywords = [
      'bunuh diri', 'mencederakan diri', 'mahu mati', 'nak mati', 'tamatkan riwayat',
      'sik mok hidup', 'tak nak hidup', 'kelar', 'gantung', 'telan ubat banyak',
      'suicide', 'kill myself', 'end my life', 'self harm', 'hilang dari dunia'
    ];

    const isCrisisDetected = crisisKeywords.some(kw =>
      lastUserMessage.toLowerCase().includes(kw)
    );

    // Crisis immediate response template
    const crisisText = `Kamek sangat risau tentang keselamatan kitak sekarang. Kitak sik perlu hadapi perkara tok sorang-sorang.\n\nSila hubungi talian bantuan kecemasan segera:\n- **Talian HEAL (KKM): 15555** (24 Jam)\n- **Befrienders Kuching: 082-242800**\n- **Talian Kasih: 15999** (WhatsApp: 019-2615999)\n- **Kecemasan: 999**\n\nAdakah kitak berada dalam keadaan bahaya sekarang, atau sudah melakukan sesuatu yang mencederakan diri? Sila klik butang 'Protokol SOS' di atas jika perlukan bantuan pantas.`;

    if (isCrisisDetected) {
      return res.json({
        reply: crisisText,
        isCrisis: true,
      });
    }

    if (!ai) {
      const fallbackText = `Mun rasa serabut dan penat macam tok, memang sik mudah dilalui sorang-sorang. Terima kasih sebab sudi luahkan dengan kamek. Kamek ada di sisi kitak untuk mendengar. Boleh kitak kongsikan apa yang paling membebankan fikiran kitak saat tok?`;
      return res.json({
        reply: fallbackText,
        isCrisis: false,
      });
    }

    // Format conversation history for Gemini
    const contents = messages.map((msg: { role: string; content: string }) => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }],
    }));

    // Add preference tone hints if specified
    let dialectHint = '';
    if (userPreferences?.dialectMode === 'sarawak') {
      dialectHint = ' (Gunakan lebih banyak ungkapan Melayu Sarawak yang mesra dan menyentuh hati seperti kamek, kitak, tedah, pening palak, rilek lok, nyaman, kemas).';
    } else if (userPreferences?.dialectMode === 'standard') {
      dialectHint = ' (Gunakan Bahasa Melayu standard/baku yang empati dan lembut).';
    }

    try {
      const replyText = await generateContentWithFallback(ai, {
        contents,
        systemInstruction: SYSTEM_INSTRUCTION + dialectHint,
        temperature: 0.7,
      });

      return res.json({
        reply: replyText,
        isCrisis: false,
      });
    } catch (genError: any) {
      console.warn('Fallback response triggered for /api/chat after model availability issue:', genError?.message);
      // High-quality compassionate fallback response ensuring user conversation never breaks
      const supportiveFallback = `Kamek mendengar setiap luahan kitak dengan penuh empati. Kadang-kadang bila fikiran tengah serabut atau pening palak, apa yang kita perlukan adalah ruang untuk bernafas sejenak.\n\nKitak dah buat yang terbaik hari tok dengan meluahkan rasa hati. Boleh kamek bantu kitak buat latihan pernafasan kotak 4-4-4-4 sekejap, atau kitak nak teruskan berkongsi apa yang berlaku?`;
      return res.json({
        reply: supportiveFallback,
        isCrisis: false,
      });
    }
  } catch (error: any) {
    console.error('Error in /api/chat:', error);
    res.json({
      reply: 'Kamek ada di sini mendengar kitak. Rasa serabut atau gundah itu perkara biasa yang dilalui manusia. Boleh kamek tahu apa yang berlaku?',
      isCrisis: false,
    });
  }
});

// CBT Thought Reframing AI Helper endpoint
app.post('/api/cbt-reframe', async (req, res) => {
  const { situation, automaticThought, emotion, emotionIntensity } = req.body || {};

  const fallbackData = {
    cognitiveDistortions: [
      'Pemikiran Serba Hitam-Putih (All-or-Nothing)',
      'Membuat Kesimpulan Terburu-buru (Jumping to Conclusions)',
      'Penapisan Mental Negatif (Mental Filtering)'
    ],
    challengingQuestions: [
      'Adakah pemikiran ini 100% fakta berasaskan bukti, atau sekadar anggapan fikiran saat cemas?',
      'Jika rakan baik anda berada dalam situasi sama, apakah nasihat penuh belas ihsan yang anda akan berikan?',
      'Adakah kemungkinan ada sudut pandang atau penjelasan lain yang lebih positif atau neutral?'
    ],
    balancedThoughts: [
      'Walaupun situasi ini tidak sempurna, ia bukan penentu nilai diri saya. Saya boleh belajar dan maju selangkah demi selangkah.',
      'Perasaan ini bersifat sementara. Saya berhak memberi masa dan peluang kepada diri sendiri.',
      'Saya tidak boleh mengawal semua perkara di luar, tetapi saya boleh menjaga tindak balas dan ketenangan diri.'
    ],
    encouragement: 'Kitak dah buat langkah hebat dengan mencabar fikiran negatif tok. Bertenang dan tarik nafas dalam-dalam.'
  };

  try {
    const ai = getGeminiClient();
    if (!ai) {
      return res.json(fallbackData);
    }

    const prompt = `
Sebagai pakar sokongan CBT MRS-AI (Minda-Resilien Sarawak):
Pengguna berkongsi catatan CBT berikut:
- Situasi: "${situation || 'Tidak dinyatakan'}"
- Pemikiran Otomatik Negatif: "${automaticThought || 'Tidak dinyatakan'}"
- Emosi Dialami: "${emotion || 'Tidak dinyatakan'}" (Intensiti: ${emotionIntensity || 80}%)

Sila berikan output dalam format JSON sah (tanpa markdown tambahan):
{
  "cognitiveDistortions": ["Herotan 1", "Herotan 2"],
  "challengingQuestions": ["Soalan cabaran 1", "Soalan cabaran 2", "Soalan cabaran 3"],
  "balancedThoughts": ["Alternatif pemikiran seimbang 1", "Alternatif pemikiran seimbang 2", "Alternatif pemikiran seimbang 3"],
  "encouragement": "Kata-kata dorongan empati Sarawak"
}
`;

    try {
      const rawText = await generateContentWithFallback(ai, {
        contents: prompt,
        responseMimeType: 'application/json',
        temperature: 0.5,
      });

      const parsed = extractAndParseJSON(rawText, fallbackData);
      return res.json(parsed);
    } catch (apiErr) {
      console.warn('Using graceful fallback for /api/cbt-reframe due to model demand spike:', apiErr);
      return res.json(fallbackData);
    }
  } catch (error: any) {
    console.error('Error in /api/cbt-reframe:', error);
    return res.json(fallbackData);
  }
});

// DASS-21 Score Analysis & Compassionate Action Plan endpoint
app.post('/api/dass-analysis', async (req, res) => {
  const { depressionScore, depressionLevel, anxietyScore, anxietyLevel, stressScore, stressLevel } = req.body || {};

  const fallbackSummary = {
    summary: `Berdasarkan saringan DASS-21 anda: Kemurungan (${depressionLevel || 'Normal'}), Kebimbangan (${anxietyLevel || 'Normal'}), dan Tekanan (${stressLevel || 'Normal'}). Skor ini memberikan gambaran tentang bebanan emosi sepanjang minggu lalu.`,
    compassionateNote: 'Keputusan ini ialah alat saringan kendiri awal untuk kesedaran diri, BUKAN diagnosis klinikal atau label kekal. Perasaan anda diakui dan anda tidak bersendirian.',
    recommendedSteps: [
      'Amalkan latihan Kotak Nafas 4-4-4-4 selama 2-3 minit untuk mengaktifkan ketenangan sistem saraf parasimpatetik.',
      'Gunakan Jurnal Pemikiran CBT untuk mengenal pasti dan mencabar pemikiran automatik yang membebankan.',
      'Pastikan tidur yang cukup, minum air yang banyak, dan luangkan masa bercakap dengan orang yang anda percayai.',
      'Jika rasa bebanan berterusan mengganggu rutin harian, jangan ragu untuk menghubungi Talian HEAL (15555) atau Befrienders Kuching (082-242800).'
    ],
    sarawakWarmQuote: 'Biar ribut di luar, dalam hati kita cari tenang sama-sama. Kitak kuat dan berharga.'
  };

  try {
    const ai = getGeminiClient();
    if (!ai) {
      return res.json(fallbackSummary);
    }

    const prompt = `
Pengguna telah menyelesaikan saringan kendiri DASS-21 dengan skor:
- Kemurungan (Depression): Skor ${depressionScore} (${depressionLevel})
- Kebimbangan (Anxiety): Skor ${anxietyScore} (${anxietyLevel})
- Tekanan (Stress): Skor ${stressScore} (${stressLevel})

Sebagai MRS-AI (Minda-Resilien Sarawak), berikan ulasan berstruktur JSON:
{
  "summary": "Rumusan empati skor",
  "compassionateNote": "Nota kelegaan dan peringatan tidak menghakimi",
  "recommendedSteps": ["Langkah 1", "Langkah 2", "Langkah 3", "Langkah 4"],
  "sarawakWarmQuote": "Kata-kata mutiara / dorongan khas Sarawak"
}
`;

    try {
      const rawText = await generateContentWithFallback(ai, {
        contents: prompt,
        responseMimeType: 'application/json',
        temperature: 0.5,
      });

      const parsed = extractAndParseJSON(rawText, fallbackSummary);
      return res.json(parsed);
    } catch (apiErr) {
      console.warn('Using graceful fallback for /api/dass-analysis due to model demand spike:', apiErr);
      return res.json(fallbackSummary);
    }
  } catch (error: any) {
    console.error('Error in /api/dass-analysis:', error);
    return res.json(fallbackSummary);
  }
});

// Vite middleware & Production static serving
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MRS-AI server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

