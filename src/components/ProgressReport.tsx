// src/components/ProgressReport.tsx
import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { GoalProgress } from '../utils/PrayerProgress';
import { BarChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';

interface ProgressReportProps {
  goals: GoalProgress[];
  period: 'weekly' | 'monthly';
}

const screenWidth = Dimensions.get('window').width - 32; // padding için

export const ProgressReport: React.FC<ProgressReportProps> = ({ goals, period }) => {
  const now = new Date();

  // Haftalık veya aylık hedeflere göre filtreleme
  const startDate = new Date();
  if (period === 'weekly') {
    startDate.setDate(now.getDate() - 6); // son 7 gün
  } else {
    startDate.setMonth(now.getMonth() - 1); // son 1 ay
  }

  // Her bir gün için toplam hedef ve tamamlanan sayıları hesapla
  const dailyData: { label: string; completed: number; target: number }[] = [];

  for (let i = 0; i <= (period === 'weekly' ? 6 : 29); i++) {
    const day = new Date(startDate);
    day.setDate(startDate.getDate() + i);
    const label = `${day.getDate()}/${day.getMonth() + 1}`;

    let completed = 0;
    let target = 0;

    goals.forEach(g => {
      target += g.dailyTarget;
      // Eğer lastUpdated = day ise currentCount ekle
      if (g.lastUpdated === day.toISOString().split('T')[0]) {
        completed += g.currentCount;
      }
    });

    dailyData.push({ label, completed, target });
  }

  // BarChart verisine çevir
  const chartData = {
    labels: dailyData.map(d => d.label),
    datasets: [
      {
        data: dailyData.map(d => (d.target === 0 ? 0 : (d.completed / d.target) * 100)),
      },
    ],
  };

  return (
    <ScrollView className="p-4 bg-gray-50">
      <Text className="text-xl font-bold text-gray-800 mb-4">
        {period === 'weekly' ? 'Haftalık İlerleme' : 'Aylık İlerleme'}
      </Text>

      <BarChart
        data={chartData}
        width={screenWidth}
        height={220}
        yAxisSuffix="%"
        chartConfig={{
          backgroundColor: '#fff',
          backgroundGradientFrom: '#f0fdf4',
          backgroundGradientTo: '#d1fae5',
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(5, 150, 105, ${opacity})`,
          labelColor: (opacity = 1) => `rgba(55, 65, 81, ${opacity})`,
        }}
        style={{ borderRadius: 16 }}
        verticalLabelRotation={-45}
      />

      <View className="mt-4">
        {goals.map(goal => (
          <View key={goal.id} className="mb-2 p-3 bg-white rounded-lg shadow">
            <Text className="font-semibold text-gray-700">{goal.name}</Text>
            <Text className="text-sm text-gray-500">
              Streak: {goal.streak} gün | Kaçırılan: {goal.missed} gün | Günlük Hedef: {goal.dailyTarget}{' '}
              {goal.unit}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};
