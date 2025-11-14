// src/types/index.ts
// Tip tanımları
export type Goal = {
  id: string;
  name: string;
  iconName?: string; // opsiyonel, ikon eklenirse kullanılır
  type: 'Prayer' | 'Reading' | 'Dhikr' | 'Other';
  completed: boolean;
  dailyTarget: number;
  currentCount: number;
  unit: string;
  // İlerleme Takibi Alanları
  lastUpdated: string;      // YYYY-MM-DD
  streak: number;           // Kesintisiz gün sayısı
  missedCount: number;      // Kaçırılan gün sayısı
  // YZ Koçluk Alanları
  yzSuggestion?: string;
  yzTrend?: 'up' | 'down' | 'neutral';
};

export type Feedback = {
  message: string;
  icon?: string;
  color: string;
};

export type ProgressData = {
  label: string;       // Ocak, Şubat gibi
  successRate: number; // 0-1 arası değer
};

export type KazaGoal = {
  id: string;
  name: string;
  completed?: boolean;
};