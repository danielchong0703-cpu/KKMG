import { DASSQuestion, SeverityLevel, CrisisResource } from '../types';

export const DASS_QUESTIONS: DASSQuestion[] = [
  {
    id: 1,
    category: 'stress',
    textMs: 'Saya dapati diri saya sukar untuk bertenang / relaks.',
    textEn: 'I found it hard to wind down.',
    textSwk: 'Kamek rasa susah na bertenang atau rilek.'
  },
  {
    id: 2,
    category: 'anxiety',
    textMs: 'Saya sedar mulut saya terasa kering.',
    textEn: 'I was aware of dryness of my mouth.',
    textSwk: 'Kamek perasan mulut kamek rasa kering kontang.'
  },
  {
    id: 3,
    category: 'depression',
    textMs: 'Saya langsung tidak dapat merasakan perasaan positif atau gembira.',
    textEn: 'I couldn’t seem to experience any positive feeling at all.',
    textSwk: 'Kamek langsung sik dapat rasa gembira atau positif.'
  },
  {
    id: 4,
    category: 'anxiety',
    textMs: 'Saya mengalami kesukaran bernafas (contohnya bernafas terlalu cepat, tercungap-cungap tanpa sebab fizikal).',
    textEn: 'I experienced breathing difficulty (e.g. excessively rapid breathing, breathlessness in the absence of physical exertion).',
    textSwk: 'Kamek rasa semput atau susah nak bernafas walhal sik buat kerja berat.'
  },
  {
    id: 5,
    category: 'depression',
    textMs: 'Saya dapati sukar untuk mendapatkan inisiatif atau semangat bagi memulakan sesuatu.',
    textEn: 'I found it difficult to work up the initiative to do things.',
    textSwk: 'Kamek rasa berat na nak mulakan apa-apa aktiviti atau kerja.'
  },
  {
    id: 6,
    category: 'stress',
    textMs: 'Saya cenderung untuk bertindak balas secara berlebihan terhadap sesuatu situasi.',
    textEn: 'I tended to over-react to situations.',
    textSwk: 'Kamek mudah melatah atau terlebih reaksi bila ada benda berlaku.'
  },
  {
    id: 7,
    category: 'anxiety',
    textMs: 'Saya berasa gementar / anggota badan menggeletar (contohnya tangan menggigil).',
    textEn: 'I experienced trembling (e.g. in the hands).',
    textSwk: 'Kamek rasa ketar atau tangan menggigil.'
  },
  {
    id: 8,
    category: 'stress',
    textMs: 'Saya rasa saya menggunakan banyak tenaga kerana terlalu cemas atau gelisah.',
    textEn: 'I felt that I was using a lot of nervous energy.',
    textSwk: 'Kamek rasa banyak guna tenaga sebab asyik gelisah sik tentu pasal.'
  },
  {
    id: 9,
    category: 'anxiety',
    textMs: 'Saya risau tentang situasi di mana saya mungkin panik dan memalukan diri sendiri.',
    textEn: 'I was worried about situations in which I might panic and make a fool of myself.',
    textSwk: 'Kamek takut mun kamek panik dan buat malu diri depan orang ramai.'
  },
  {
    id: 10,
    category: 'depression',
    textMs: 'Saya rasa saya tidak mempunyai apa-apa untuk diharapkan pada masa hadapan.',
    textEn: 'I felt that I had nothing to look forward to.',
    textSwk: 'Kamek rasa sikda apa-apa harapan atau masa depan yang cerah.'
  },
  {
    id: 11,
    category: 'stress',
    textMs: 'Saya dapati diri saya mudah berasa gelisah dan resah.',
    textEn: 'I found myself getting agitated.',
    textSwk: 'Kamek dapati diri kamek cepat gelisah dan rimas.'
  },
  {
    id: 12,
    category: 'stress',
    textMs: 'Saya dapati sukar untuk bertenang / relaks apabila ada masa terluang.',
    textEn: 'I found it difficult to relax.',
    textSwk: 'Kamek rasa payah na nak rehat dan tenangkan fikiran.'
  },
  {
    id: 13,
    category: 'depression',
    textMs: 'Saya berasa sedih, muram dan hilang semangat (down).',
    textEn: 'I felt down-hearted and blue.',
    textSwk: 'Kamek rasa tedah, murung dan tumpas semangat.'
  },
  {
    id: 14,
    category: 'stress',
    textMs: 'Saya tidak dapat bertolak ansur dengan apa jua perkara yang menghalang apa yang saya sedang lakukan.',
    textEn: 'I was intolerant of anything that kept me from getting on with what I was doing.',
    textSwk: 'Kamek sik tahan mun ada benda atau orang kacau kerja kamek.'
  },
  {
    id: 15,
    category: 'anxiety',
    textMs: 'Saya rasa hampir panik atau cemas secara tiba-tiba.',
    textEn: 'I felt I was close to panic.',
    textSwk: 'Kamek rasa macam nak panik tiba-tiba.'
  },
  {
    id: 16,
    category: 'depression',
    textMs: 'Saya tidak bersemangat untuk melakukan apa-apa perkara langsung.',
    textEn: 'I was unable to become enthusiastic about anything.',
    textSwk: 'Kamek sikda mood langsung nak enjoy apa-apa hobi.'
  },
  {
    id: 17,
    category: 'depression',
    textMs: 'Saya rasa diri saya tidak berharga atau tidak berguna sebagai seorang insan.',
    textEn: 'I felt I wasn’t worth much as a person.',
    textSwk: 'Kamek rasa diri kamek sik berguna langsung.'
  },
  {
    id: 18,
    category: 'stress',
    textMs: 'Saya berasa agak sensitif dan mudah tersinggung.',
    textEn: 'I felt that I was rather touchy.',
    textSwk: 'Kamek rasa cepat sentap dan hati mudah terusik.'
  },
  {
    id: 19,
    category: 'anxiety',
    textMs: 'Saya sedar degupan jantung saya laju tanpa sebab senaman fizikal.',
    textEn: 'I was aware of the action of my heart in the absence of physical exertion (e.g. sense of heart rate increase).',
    textSwk: 'Kamek perasan jantung kamek berdegup laju berdebar-debar.'
  },
  {
    id: 20,
    category: 'anxiety',
    textMs: 'Saya berasa takut tanpa sebarang sebab yang munasabah.',
    textEn: 'I felt scared without any good reason.',
    textSwk: 'Kamek rasa takut walhal sikda apa-apa berlaku pun.'
  },
  {
    id: 21,
    category: 'depression',
    textMs: 'Saya rasa hidup ini langsung tidak bermakna lagi.',
    textEn: 'I felt that life was meaningless.',
    textSwk: 'Kamek rasa hidup tok macam sikda erti lagi.'
  }
];

export const RESPONSE_OPTIONS = [
  { value: 0, label: '0', labelMs: 'Tidak pernah langsung', desc: 'Langsung tidak menggambarkan saya sepanjang minggu lepas.' },
  { value: 1, label: '1', labelMs: 'Kadang-kadang', desc: 'Sedikit sebanyak atau ada ketikanya berlaku sepanjang minggu lepas.' },
  { value: 2, label: '2', labelMs: 'Kerap / Banyak kali', desc: 'Kerap berlaku sepanjang minggu lepas.' },
  { value: 3, label: '3', labelMs: 'Sangat kerap / Hampir selalu', desc: 'Sangat kerap atau hampir sepanjang masa minggu lepas.' }
];

export function calculateDepressionSeverity(score: number): SeverityLevel {
  if (score <= 9) return 'Normal';
  if (score <= 13) return 'Ringan (Mild)';
  if (score <= 20) return 'Sederhana (Moderate)';
  if (score <= 27) return 'Teruk (Severe)';
  return 'Sangat Teruk (Extremely Severe)';
}

export function calculateAnxietySeverity(score: number): SeverityLevel {
  if (score <= 7) return 'Normal';
  if (score <= 9) return 'Ringan (Mild)';
  if (score <= 14) return 'Sederhana (Moderate)';
  if (score <= 19) return 'Teruk (Severe)';
  return 'Sangat Teruk (Extremely Severe)';
}

export function calculateStressSeverity(score: number): SeverityLevel {
  if (score <= 14) return 'Normal';
  if (score <= 18) return 'Ringan (Mild)';
  if (score <= 25) return 'Sederhana (Moderate)';
  if (score <= 33) return 'Teruk (Severe)';
  return 'Sangat Teruk (Extremely Severe)';
}

export const CRISIS_RESOURCES: CrisisResource[] = [
  {
    id: 'heal',
    name: 'Talian HEAL 15555 (KKM)',
    tagline: 'Talian Bantuan Sokongan Kesihatan Mental Kebangsaan',
    phoneNumber: '15555',
    operatingHours: '24 Jam Setiap Hari (Percuma)',
    location: 'Seluruh Malaysia (Kementerian Kesihatan Malaysia)',
    isEmergency: true,
    description: 'Dikelola oleh Pegawai Psikologi KKM untuk sokongan krisis emosi, intervensi bunuh diri, dan rundingan kesihatan mental.'
  },
  {
    id: 'befrienders-kuching',
    name: 'Befrienders Kuching',
    tagline: 'Sokongan Emosi & Pencegahan Bunuh Diri Sarawak',
    phoneNumber: '082-242800',
    operatingHours: '6:30 PM – 9:30 PM (Setiap Hari)',
    location: 'Kuching, Sarawak',
    isEmergency: true,
    description: 'Khidmat pendengaran empati percuma dan rahsia untuk warga Sarawak yang menghadapi tekanan perasaan, kesunyian atau krisis emosi.'
  },
  {
    id: 'befrienders-kl',
    name: 'Befrienders KL',
    tagline: 'Sokongan Emosi 24 Jam',
    phoneNumber: '03-76272929',
    operatingHours: '24 Jam Setiap Hari',
    location: 'Kuala Lumpur / Seluruh Malaysia',
    isEmergency: true,
    description: 'Talian sokongan emosi 24 jam untuk sesiapa yang mengalami kesedihan melampau, krisis psikologi, atau niat mencederakan diri.'
  },
  {
    id: 'talian-kasih',
    name: 'Talian Kasih (KPWKM)',
    tagline: 'Sokongan Kebajikan, Kaunseling & Perlindungan',
    phoneNumber: '15999',
    whatsappNumber: '019-2615999',
    operatingHours: '24 Jam Setiap Hari',
    location: 'Seluruh Malaysia',
    isEmergency: false,
    description: 'Perkhidmatan kaunseling dan bantuan kecemasan kebajikan, keganasan rumah tangga, dan krisis keluarga di bawah KPWKM.'
  },
  {
    id: 'emergency-999',
    name: 'Talian Kecemasan Malaysia (MERS 999)',
    tagline: 'Ambulans, Polis & Penyelamat Kecemasan',
    phoneNumber: '999',
    operatingHours: '24 Jam Setiap Hari',
    location: 'Seluruh Malaysia',
    isEmergency: true,
    description: 'Jika anda atau seseorang berada dalam bahaya fizikal serta-merta atau kecederaan kritikal, hubungi 999 tanpa berlengah.'
  },
  {
    id: 'hus-kuching',
    name: 'Jabatan Psikiatri Hospital Umum Sarawak (HUS)',
    tagline: 'Rawatan Pakar Kesihatan Mental Sarawak',
    phoneNumber: '082-276666',
    operatingHours: 'Waktu Pejabat (Kecemasan 24 Jam di A&E)',
    location: 'Jalan Hospital, 93586 Kuching, Sarawak',
    isEmergency: false,
    description: 'Pusat rujukan utama perubatan psikiatri dan psikologi klinikal di negeri Sarawak.'
  }
];

export const SARAWAK_PROVERBS = [
  {
    swk: "Ikan di lubuk jangan disangka jinak, jiwa di dada perlu dijaga elok.",
    meaning: "Hati dan minda kita berhak diberi ruang tenang dan rehat yang mencukupi."
  },
  {
    swk: "Kamek sentiasa ada untuk mendengar kitak.",
    meaning: "Anda tidak perlu menanggung beban ini berseorangan."
  },
  {
    swk: "Biar ribut di Batang Lupar, dalam hati kita bina ketenangan.",
    meaning: "Kekuatan dalaman dibina selangkah demi selangkah."
  }
];
