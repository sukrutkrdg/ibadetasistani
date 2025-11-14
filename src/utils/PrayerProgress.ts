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

// Tarih farkını gün olarak hesaplayan yardımcı fonksiyon
const daysBetween = (date1: Date, date2: Date): number => {
  const oneDay = 1000 * 60 * 60 * 24;
  const diffTime = date2.getTime() - date1.getTime();
  return Math.round(diffTime / oneDay);
};

export const updateProgress = (goal: GoalProgress): GoalProgress => {
  const todayDate = new Date();
  const today = todayDate.toISOString().split('T')[0]; // YYYY-MM-DD
  const lastUpdatedDate = new Date(goal.lastUpdated);
  
  let newStreak = goal.streak;
  let newMissed = goal.missed;
  let newCurrentCount = goal.currentCount;
  let newLastUpdated = goal.lastUpdated;

  // 1. Adım: Gün farkını hesapla
  const daysPassed = daysBetween(lastUpdatedDate, todayDate);

  if (daysPassed > 0) {
    // Önceki gün (ve varsa aradaki günler) için durumu kontrol et.
    if (daysPassed > 1) {
      // Eğer birden fazla gün geçmişse, streak sıfırlanır ve tüm ara günler kaçırıldı sayılır.
      // (Geçmiş günler için tamamlanma kontrolü yapmıyoruz, sadece bugüne kadar kaç gün atlandı.)
      newMissed += daysPassed - 1; 
      newStreak = 0;
    } else if (goal.currentCount < goal.dailyTarget) {
      // Sadece 1 gün geçtiyse ve önceki gün tamamlanmadıysa
      newMissed += 1;
      newStreak = 0;
    }
    
    // Yeni gün için sayacı sıfırla
    newCurrentCount = 0;
    newLastUpdated = today;
  }

  // 2. Adım: Gün içinde ibadet ekleme
  if (newCurrentCount < goal.dailyTarget) {
    newCurrentCount += 1;
    
    // Hedef tamamlandıysa ve bu ekleme günün ilk eklemesiyse (veya streak zaten sıfırlanmadıysa)
    if (newCurrentCount === goal.dailyTarget) {
        // Eğer hedef bugün tamamlandıysa (veya bir gün aradan sonra tamamlandıysa),
        // Streak'i eski değerinden 1 arttır. 
        // Eğer arada gün kaçırıldıysa (newStreak zaten 0 olduysa), şimdi 1 olur.
        newStreak = newStreak === 0 ? 1 : newStreak + 1; 
    }
  }

  // Eğer bu fonksiyon aynı gün içinde tekrar çağrılırsa ve hedef zaten tamamlanmışsa, 
  // currentCount güncellenmez (hedefi aşmaz). Streak de tekrar artmaz.
  
  return { 
    ...goal, 
    currentCount: newCurrentCount, 
    lastUpdated: newLastUpdated, 
    streak: newStreak, 
    missed: newMissed 
  };
};

// ... (Gerekli diğer export'lar)