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
  Sunrise: string; // Güneşin doğuşu
  Dhuhr: string;
  Asr: string;
  Sunset: string; // Güneşin batışı
  Maghrib: string;
  Isha: string;
}

// Namaz vakti isimlerinin Türkçeleştirilmesi ve sıralanması
const PRAYER_NAMES = {
  Fajr: 'İmsak',
  Sunrise: 'Güneş',
  Dhuhr: 'Öğle',
  Asr: 'İkindi',
  Maghrib: 'Akşam',
  Isha: 'Yatsı',
};

const PrayerTimes: React.FC<PrayerTimesProps> = ({ latitude, longitude }) => {
  const [timings, setTimings] = useState<Timings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPrayerTimes = async () => {
      setLoading(true);
      setError(null);
      try {
        const date = new Date();
        const year = date.getFullYear();
        const month = date.getMonth() + 1;
        
        // Aladhan API Endpoint: Hesaplama metodu 2 (ISNA) kullanıldı.
        const apiUrl = `https://api.aladhan.com/v1/calendar?latitude=${latitude}&longitude=${longitude}&method=2&month=${month}&year=${year}`;

        const res = await axios.get(apiUrl);
        
        if (res.data.data && res.data.data.length > 0) {
          // Bugünün vakitlerini al (index 0 bugünü temsil eder)
          const todayTimings = res.data.data[date.getDate() - 1].timings;
          
          // Sadece gerekli vakitleri seçip state'e kaydet
          setTimings({
            Fajr: todayTimings.Fajr,
            Sunrise: todayTimings.Sunrise,
            Dhuhr: todayTimings.Dhuhr,
            Asr: todayTimings.Asr,
            Maghrib: todayTimings.Maghrib,
            Isha: todayTimings.Isha,
            // Sunset (Güneşin batışı) genelde Maghrib ile aynıdır, ancak bu API'de mevcuttur.
            Sunset: todayTimings.Sunset,
          });
        } else {
          setError('API’den geçerli veri alınamadı.');
        }
      } catch (e) {
        console.error('Namaz vakitleri alınamadı:', e);
        setError('Namaz vakitlerini çekerken bir hata oluştu.');
      } finally {
        setLoading(false);
      }
    };

    fetchPrayerTimes();
    
    // Günde bir kez (veya uygulama açıldığında) çalışması yeterli
    // isterseniz setInterval ile düzenli güncelleme ekleyebilirsiniz.
  }, [latitude, longitude]);

  if (loading) {
    return <ActivityIndicator size="small" color="#10B981" className="my-4" />;
  }

  if (error) {
    return <Text className="text-red-500 text-center p-4">{error}</Text>;
  }

  if (!timings) return <Text className="text-gray-500 text-center p-4">Namaz vakitleri yüklenemedi.</Text>;

  return (
    <View className={`p-4 rounded-xl ${COLORS.card} mb-4 shadow-md`}>
      <Text className="text-lg font-bold text-gray-800 mb-2">🕌 Bugünkü Namaz Vakitleri</Text>
      {Object.entries(PRAYER_NAMES).map(([key, name]) => {
        const time = timings[key as keyof Timings];
        
        // Maghrib ve Sunset bazen karıştırıldığı için Sunset'i atlayıp
        // sadece ana vakitleri göstermeyi tercih edebiliriz.
        if (key === 'Sunset') return null;

        return (
          <View key={key} className="flex-row justify-between mb-1">
            <Text className="text-gray-700 font-medium">{name}</Text>
            <Text className="text-gray-600 font-bold">{time?.replace(' (CEST)', '').replace(' (CET)', '')}</Text>
          </View>
        );
      })}
    </View>
  );
};

export default PrayerTimes;

// NOT: App.tsx içinde PrayerTimes componentine times prop'u yerine
// latitude ve longitude prop'larını gönderdiğinizden emin olun. (Zaten öyleydi)
// Örneğin: <PrayerTimes latitude={41.0082} longitude={28.9784} />