// src/screens/GoalsScreen.tsx
import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { PrayerTimes } from '../components/PrayerTimes';
import { ProgressReport } from '../components/ProgressReport';
import { getPrayerTimes } from '../utils/PrayerAPI';
import { GoalProgress, goalsData } from '../utils/PrayerProgress';
import { getAIRecommendations } from '../utils/AIAssistant';
import { useUser } from '../context/UserContext';

export const GoalsScreen: React.FC = () => {
  const { isPremium } = useUser();
  const [prayerTimes, setPrayerTimes] = useState<string[]>([]);
  const [goals, setGoals] = useState<GoalProgress[]>(goalsData);
  const [aiSuggestion, setAISuggestion] = useState<string>('');

  useEffect(() => {
    // Lokasyona göre namaz vakitlerini al
    getPrayerTimes()
      .then(times => setPrayerTimes(times))
      .catch(err => console.error(err));

    // YZ önerisi
    const suggestion = getAIRecommendations(goals);
    setAISuggestion(suggestion);
  }, []);

  const handleGoalPress = (goalId: string) => {
    setGoals(prev =>
      prev.map(g => {
        if (g.id === goalId) {
          const today = new Date().toISOString().split('T')[0];
          const updatedCount = g.lastUpdated === today ? g.currentCount + 1 : 1;
          const missed =
            g.lastUpdated !== today && g.currentCount < g.dailyTarget
              ? g.missedCount + 1
              : g.missedCount;

          return {
            ...g,
            currentCount: updatedCount,
            lastUpdated: today,
            streak: updatedCount >= g.dailyTarget ? g.streak + 1 : g.streak,
            missedCount: missed,
          };
        }
        return g;
      }),
    );
    Alert.alert('Başarıyla tamamlandı!', 'Hedefinizi işaretlediniz.');
  };

  return (
    <ScrollView className="flex-1 p-4 bg-gray-50">
      {/* Namaz Vakitleri */}
      <Text className="text-2xl font-bold mb-2 text-green-700">Bugünkü Namaz Vakitleri</Text>
      <PrayerTimes times={prayerTimes} />

      {/* Günlük Hedefler */}
      <Text className="text-xl font-semibold mt-4 mb-2 text-gray-800">Günlük Hedefler</Text>
      <View className="flex-row flex-wrap justify-around mb-4">
        {goals
          .filter((goal, idx) => isPremium || idx < 3) // Ücretsiz kullanıcı 3 hedefle sınırlı
          .map(goal => (
            <TouchableOpacity
              key={goal.id}
              className="bg-green-500 p-4 rounded-lg shadow m-1 w-40"
              onPress={() => handleGoalPress(goal.id)}
            >
              <Text className="text-white font-bold text-center">{goal.name}</Text>
              <Text className="text-xs text-gray-200 mt-1 text-center">
                Streak: {goal.streak} 🔥
              </Text>
              <Text className="text-xs text-gray-200 text-center">
                Kaçırılan: {goal.missedCount}
              </Text>
            </TouchableOpacity>
          ))}
      </View>

      {/* AI Önerisi */}
      {aiSuggestion ? (
        <View className="p-4 mb-4 bg-yellow-100 rounded-lg">
          <Text className="font-semibold text-gray-800">Öneri:</Text>
          <Text className="text-gray-700">{aiSuggestion}</Text>
        </View>
      ) : null}

      {/* Haftalık ve Aylık İlerleme */}
      <Text className="text-xl font-semibold mt-4 mb-2 text-gray-800">Haftalık İlerleme</Text>
      <ProgressReport goals={goals} period="weekly" />

      <Text className="text-xl font-semibold mt-4 mb-2 text-gray-800">Aylık İlerleme</Text>
      <ProgressReport goals={goals} period="monthly" />
    </ScrollView>
  );
};
