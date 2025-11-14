// src/utils/PrayerProgress.ts
export interface GoalProgress {
  id: string;
  name: string;
  currentCount: number;
  dailyTarget: number;
  unit: string;
  lastUpdated: string; // YYYY-MM-DD
  streak: number;      // kesintisiz gün sayısı
  missed: number;      // kaçırılan gün sayısı
}

export const updateProgress = (goal: GoalProgress): GoalProgress => {
  const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
  let newStreak = goal.streak;
  let newMissed = goal.missed;

  if (goal.lastUpdated !== today) {
    // Gün değişmişse önceki gün eksik kaldıysa missed arttır
    if (goal.currentCount < goal.dailyTarget) {
      newMissed += 1;
      newStreak = 0;
    }
    // Yeni gün için currentCount sıfırla
    goal.currentCount = 0;
    goal.lastUpdated = today;
  }

  // Gün içinde ibadet ekleme
  if (goal.currentCount < goal.dailyTarget) {
    goal.currentCount += 1;
    if (goal.currentCount === goal.dailyTarget) {
      newStreak += 1; // hedef tamamlandı, streak artar
    }
  }

  return { ...goal, streak: newStreak, missed: newMissed };
};
