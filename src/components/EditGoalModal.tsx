import React, { useState } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity } from 'react-native';
import { X } from 'lucide-react-native';
import { Goal } from '../types';

interface EditGoalModalProps {
  goal: Goal | null;
  onClose: () => void;
  onSave: (goalId: string, newTarget: number) => void;
}

export const EditGoalModal: React.FC<EditGoalModalProps> = ({ goal, onClose, onSave }) => {
  const [target, setTarget] = useState(goal?.dailyTarget || 1);

  if (!goal) return null;

  const handleSave = () => {
    onSave(goal.id, Number(target));
    onClose();
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={!!goal}
      onRequestClose={onClose}
    >
      <View className="flex-1 justify-center items-center bg-black/50 p-4">
        <View className="w-full max-w-md bg-white p-6 rounded-xl shadow-2xl">
          <View className="flex-row justify-between items-center border-b pb-3 mb-4">
            <Text className="text-xl font-bold text-gray-800">{goal.name} Hedefini Düzenle</Text>
            <TouchableOpacity onPress={onClose} className="p-2">
              <X size={20} color="#9CA3AF" />
            </TouchableOpacity>
          </View>

          <View className="mb-4">
            <Text className="text-sm font-medium mb-2 text-gray-800">
              Günlük Hedef ({goal.unit}):
            </Text>
            <TextInput
              keyboardType="numeric"
              value={String(target)}
              onChangeText={(text) => {
                const n = Number(text || 0);
                setTarget(Math.max(1, isNaN(n) ? 1 : n));
              }}
              className="w-full p-3 border border-gray-300 rounded-lg text-lg focus:ring-emerald-500 focus:border-emerald-500"
            />
          </View>

          <Text className="text-xs text-gray-500 mb-6">
            Manevi yolculuğunuzda küçük adımlarla istikrarın daha önemli olduğunu unutmayın.
          </Text>

          <View className="flex-row justify-end space-x-3">
            <TouchableOpacity
              onPress={onClose}
              className="px-4 py-2 bg-gray-200 rounded-lg"
            >
              <Text className="text-gray-700">İptal</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleSave}
              className="bg-emerald-600 px-4 py-2 rounded-lg"
            >
              <Text className="text-white">Kaydet</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};
