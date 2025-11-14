import React from 'react';
import { ScrollView, View, Text, TouchableOpacity } from 'react-native';
import { Goal } from '../types';

interface KazaTakibiProps {
  kazaGoals: { id: string; name: string }[];
  saveKaza: (kazaId: string, count: number) => void;
  totalKazaCount: number;
}

export const KazaTakibi: React.FC<KazaTakibiProps> = ({ kazaGoals, saveKaza, totalKazaCount }) => {
  return (
    <ScrollView className="flex-1 bg-gray-50 p-4">
      <Text className="text-2xl font-bold text-gray-800 mb-4">📜 Kaza Takibi Modülü</Text>

      <View className="bg-red-100 p-4 rounded-xl shadow-md mb-4 border-l-4 border-red-500">
        <Text className="text-lg font-semibold text-red-700">Toplam Kaza Borcu</Text>
        <Text className="text-4xl font-extrabold text-red-600 mt-1">{totalKazaCount}</Text>
        <Text className="text-sm text-gray-600 mt-1">Bu borçları planlayarak kapatabilirsiniz.</Text>
      </View>

      <Text className="text-xl font-bold text-gray-800 mb-3">Kaza Girişi (Simülasyon)</Text>
      <View className="space-y-3">
        {kazaGoals.map(goal => (
          <View key={goal.id} className="bg-white p-3 rounded-lg flex-row justify-between items-center shadow-sm border border-gray-200">
            <Text className="text-lg text-gray-700">{goal.name} (+1 Vakit)</Text>
            <TouchableOpacity
              onPress={() => saveKaza(goal.id, 1)}
              className="bg-red-500 px-4 py-2 rounded-full shadow-md"
            >
              <Text className="text-white font-semibold">Kaydet</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};
