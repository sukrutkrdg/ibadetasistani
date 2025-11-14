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
  return (
    <View className="bg-white p-4 rounded-lg shadow-sm mb-3 flex-row justify-between items-center border border-gray-200">
      <View>
        <Text className="text-lg font-semibold text-gray-800">{goal.name}</Text>
        <Text className="text-sm text-gray-500">{goal.currentCount} / {goal.dailyTarget} {goal.unit}</Text>
      </View>
      <View className="flex-row items-center space-x-2">
        <TouchableOpacity onPress={() => onEdit(goal)} className="p-2">
          <Edit size={18} color="#4B5563" />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => onToggle(goal.id)}
          className="px-3 py-2 bg-emerald-600 rounded-full"
        >
          <Text className="text-white">{goal.currentCount >= goal.dailyTarget ? 'Sıfırla' : 'Ekle'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
