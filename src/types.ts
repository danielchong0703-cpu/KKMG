export type Role = 'user' | 'assistant';

export interface ChatMessage {
  id: string;
  role: Role;
  content: string;
  timestamp: string;
  isCrisis?: boolean;
  actionPrompt?: 'dass' | 'breathing' | 'cbt' | 'crisis';
}

export type DASSCategory = 'depression' | 'anxiety' | 'stress';
export type SeverityLevel = 'Normal' | 'Ringan (Mild)' | 'Sederhana (Moderate)' | 'Teruk (Severe)' | 'Sangat Teruk (Extremely Severe)';

export interface DASSQuestion {
  id: number;
  textMs: string;
  textEn: string;
  textSwk?: string;
  category: DASSCategory;
}

export interface DASSScoreSummary {
  depressionRaw: number;
  depressionScore: number;
  depressionLevel: SeverityLevel;
  anxietyRaw: number;
  anxietyScore: number;
  anxietyLevel: SeverityLevel;
  stressRaw: number;
  stressScore: number;
  stressLevel: SeverityLevel;
  completedAt: string;
  aiInsights?: {
    summary: string;
    compassionateNote: string;
    recommendedSteps: string[];
    sarawakWarmQuote?: string;
  };
}

export interface CBTRecord {
  id: string;
  timestamp: string;
  situation: string;
  automaticThought: string;
  emotion: string;
  emotionIntensity: number; // 0 - 100
  cognitiveDistortions: string[];
  challengingQuestions?: string[];
  evidenceFor?: string;
  evidenceAgainst?: string;
  balancedThought: string;
  reRatedIntensity: number; // 0 - 100
}

export interface CrisisResource {
  id: string;
  name: string;
  tagline: string;
  phoneNumber?: string;
  whatsappNumber?: string;
  operatingHours: string;
  location: string;
  isEmergency?: boolean;
  description: string;
}

export type AppTab = 'chat' | 'dass' | 'cbt' | 'breathing' | 'helpline' | 'about';
