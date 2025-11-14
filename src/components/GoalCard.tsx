// src/components/GoalCard.tsx
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Edit } from 'lucide-react-native';
import { Goal } from '../types';

interface GoalCardProps {
  goal: Goal;
  onToggle: (goalId: string) => void;
  onEdit: (goal: Goal) => void;
}

export const GoalCard: React.FC<GoalCardProps> = ({ goal, onToggle, onEdit }) => {
  const isCompleted = goal.currentCount >= goal.dailyTarget;
  
  return (
    <View className="bg-white p-4 rounded-lg shadow-sm mb-3 flex-row justify-between items-center border border-gray-200">
      <View>
        <Text className="text-lg font-semibold text-gray-800">{goal.name}</Text>
        <Text className="text-sm text-gray-500">{goal.currentCount} / {goal.dailyTarget} {goal.unit}</Text>
        {/* YZ Öneri Durumu (Opsiyonel) */}
        {goal.yzTrend && (
            <Text className={`text-xs mt-1 ${goal.yzTrend === 'up' ? 'text-blue-500' : goal.yzTrend === 'down' ? 'text-red-500' : 'text-gray-500'}`}>
                {goal.yzTrend === 'up' ? '📈 YZ Önerisi: Artır' : goal.yzTrend === 'down' ? '📉 YZ Önerisi: Azalt' : ''}
            </Text>
        )}
      </View>
      <View className="flex-row items-center space-x-2">
        {/* DÜZENLEME BUTONU */}
        <TouchableOpacity 
          onPress={() => onEdit(goal)} 
          className="p-2 border border-gray-300 rounded-lg bg-gray-50 active:bg-gray-100"
        >
          <Edit size={18} color="#4B5563" />
        </TouchableOpacity>
        
        {/* EKLE/SIFIRLA BUTONU */}
        <TouchableOpacity
          onPress={() => onToggle(goal.id)}
          className={`px-3 py-2 rounded-full shadow-md ${isCompleted ? 'bg-amber-500' : 'bg-emerald-600'}`}
        >
          <Text className="text-white font-semibold">{isCompleted ? 'Sıfırla' : 'Ekle'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};