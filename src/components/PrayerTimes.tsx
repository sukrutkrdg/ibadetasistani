import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import axios from 'axios';
import { COLORS } from '../utils/colors';

interface PrayerTimesProps {
  latitude: number;
  longitude: number;
}

interface Timings {
  Fajr: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
}

const PrayerTimes: React.FC<PrayerTimesProps> = ({ latitude, longitude }) => {
  const [timings, setTimings] = useState<Timings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPrayerTimes = async () => {
      try {
        // Simülasyon için statik veri, istersen gerçek API (Aladhan) ile değiştirilebilir
        const simulatedData: Timings = {
          Fajr: '05:15',
          Dhuhr: '12:30',
          Asr: '16:00',
          Maghrib: '18:45',
          Isha: '20:00'
        };
        setTimings(simulatedData);

        // Gerçek API örneği:
        // const res = await axios.get(`https://api.aladhan.com/v1/timings?latitude=${latitude}&longitude=${longitude}&method=2`);
        // setTimings(res.data.data.timings);
      } catch (error) {
        console.error('Namaz vakitleri alınamadı:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPrayerTimes();
  }, [latitude, longitude]);

  if (loading) {
    return <ActivityIndicator size="small" color="#4B5563" />;
  }

  if (!timings) return <Text>Namaz vakitleri yüklenemedi.</Text>;

  return (
    <View className={`p-4 rounded-xl ${COLORS.card} mb-4 shadow-md`}>
      <Text className="text-lg font-bold text-gray-800 mb-2">🕌 Bugünkü Namaz Vakitleri</Text>
      {Object.entries(timings).map(([name, time]) => (
        <View key={name} className="flex-row justify-between mb-1">
          <Text className="text-gray-700 font-medium">{name}</Text>
          <Text className="text-gray-600">{time}</Text>
        </View>
      ))}
    </View>
  );
};

export default PrayerTimes;
