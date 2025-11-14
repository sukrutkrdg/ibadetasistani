import { Goal, Feedback } from '../types';

// Kullanıcının geçmiş performansına göre hedef optimizasyonu
export const YZ_Simulated_Goal_Optimizer = (
  baseGoals: Goal[],
  pastPerformance = 0.7
): Goal[] => {
  return baseGoals.map(goal => {
    let newTarget = goal.dailyTarget;
    let suggestion = "Mevcut hedefini korumanı öneririm. Devam et!";
    let trend: 'up' | 'down' | 'neutral' = 'neutral';

    if (pastPerformance < 0.65 && goal.dailyTarget > 1) {
      newTarget = Math.max(1, goal.dailyTarget - 1);
      suggestion = `Geçen hafta düşük başarı nedeniyle, yavaş başlamak için hedefi ${newTarget} ${goal.unit} olarak düşürdük. İstikrar en önemlisidir.`;
      trend = 'down';
    } else if (pastPerformance > 0.85) {
      newTarget = goal.dailyTarget + 1;
      suggestion = `Mükemmel! Üstün başarını sürdürmen için hedefi ${newTarget} ${goal.unit} olarak yükselttik. Seni zorlamak istiyoruz.`;
      trend = 'up';
    }

    return {
      ...goal,
      dailyTarget: newTarget,
      yzSuggestion: suggestion,
      yzTrend: trend,
    };
  });
};

// Hedef tamamlama durumuna göre YZ geri bildirimi üretir
export const generateYZFeedback = (
  goalName: string,
  newCount: number,
  target: number
): Feedback => {
  if (newCount === target) {
    return {
      message: `Elhamdülillah! ${goalName} hedefini bugün tamamladın. İstikrarın en büyük anahtardır. Bir sonraki hedefine geçelim mi?`,
      icon: 'Smi
