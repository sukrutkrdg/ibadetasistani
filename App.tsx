import React, { useState, useEffect, useCallback } from 'react';
import { ScrollView, View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import PrayerTimes from './src/components/PrayerTimes';
import { COLORS } from './src/utils/colors';

// Simüle edilmiş Goals
const initialGoals = [
  { id: 'fajr', name: 'Sabah Namazı', currentCount: 0, dailyTarget: 1, unit: 'Vakit' },
  { id: 'quran', name: "Kur'an Okuma", currentCount: 0, dailyTarget: 2, unit: 'Sayfa' },
  { id: 'dua', name: 'Günlük Dua', currentCount: 0, dailyTarget: 1, unit: 'Keze' },
];

export default function App() {
  const [goals, setGoals] = useState(initialGoals);

  const handleGoalToggle = useCallback((goalId: string) => {
    setGoals(prev =>
      prev.map(g =>
        g.id === goalId
          ? { ...g, currentCount: g.currentCount < g.dailyTarget ? g.currentCount + 1 : 0 }
          : g
      )
    );
  }, []);

  // Kullanıcı konumu simülasyonu
  const latitude = 41.0082; // İstanbul
  const longitude = 28.9784;

  return (
    <SafeAreaView className={`flex-1 ${COLORS.background}`}>
      <ScrollView className="p-4">
        {/* Namaz Vakitleri */}
        <PrayerTimes latitude={latitude} longitude={longitude} />

        {/* YZ Hedef Önerisi */}
        <View className={`p-4 mb-4 rounded-xl ${COLORS.card} shadow-md`}>
          <Text className="text-blue-700 font-bold mb-1">🤖 YZ Koçluk Önerisi</Text>
          <Text>Bugün hedeflerinize odaklanın; istikrar en büyük anahtardır.</Text>
        </View>

        {/* Hedef Butonları */}
        <Text className="text-xl font-bold mb-2">Bugünün Hedefleri</Text>
        {goals.map(goal => (
          <View key={goal.id} className={`p-4 mb-3 rounded-lg ${COLORS.card} shadow-sm flex-row justify-between items-center`}>
            <View>
              <Text className="font-semibold text-gray-800">{goal.name}</Text>
              <Text className="text-gray-600">{goal.currentCount} / {goal.dailyTarget} {goal.unit}</Text>
            </View>
            <TouchableOpacity
              onPress={() => handleGoalToggle(goal.id)}
              className="px-4 py-2 bg-emerald-600 rounded-full"
            >
              <Text className="text-white">{goal.currentCount >= goal.dailyTarget ? 'Sıfırla' : 'Ekle'}</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
