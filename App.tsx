import React, { useState, useEffect, useCallback } from 'react';
import { ScrollView, View, Text, SafeAreaView, ActivityIndicator, Alert, Button } from 'react-native';
import PrayerTimes from './src/components/PrayerTimes';
import { GoalCard } from './src/components/GoalCard'; 
import { EditGoalModal } from './src/components/EditGoalModal'; 
import { COLORS } from './src/utils/colors';
import { Goal } from './src/types'; 
import { auth, db } from './src/firebase/init'; // db ve auth'u import et
import { 
  collection, 
  doc, 
  query, 
  onSnapshot, 
  setDoc, 
  getDoc,
} from 'firebase/firestore';
import { onAuthStateChanged, signInAnonymously, User } from 'firebase/auth';
import { initialGoals } from './src/data/initialGoals'; // Başlangıç hedeflerini kullanacağız
import { updateProgress } from './src/utils/PrayerProgress'; // Geliştirilmiş ilerleme mantığını kullan

// Goal tipinin genişletilmiş hali (Streak ve Progress alanları ile)
type GoalWithProgress = Goal; 

// Firestore'da hedeflerin depolanacağı yer: users/{uid}/goals/{goalId}
const getUserGoalsCollection = (uid: string) => collection(db, 'users', uid, 'goals');

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [goals, setGoals] = useState<GoalWithProgress[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<GoalWithProgress | null>(null);

  // Kullanıcı konumu simülasyonu (İstanbul)
  const latitude = 41.0082; 
  const longitude = 28.9784;

  // --- 1. Kullanıcı Durumu (Authentication) Yönetimi ---
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // --- 2. Hedef Verilerini (Firestore) Okuma/Dinleme ---
  const setupInitialGoals = useCallback(async () => {
    if (!user) return;
    
    // initialGoals'u Firestore'a kaydet (İlk kez kullanan kullanıcı için)
    await Promise.all(
        initialGoals.map(async (goalData) => {
            const goalRef = doc(getUserGoalsCollection(user.uid), goalData.id);
            const newGoal: GoalWithProgress = {
                ...goalData,
                // Başlangıç değerlerini set et:
                lastUpdated: new Date().toISOString().split('T')[0],
                streak: 0,
                missedCount: 0,
                completed: goalData.currentCount >= goalData.dailyTarget,
            };
            await setDoc(goalRef, newGoal);
        })
    );
  }, [user]);

  useEffect(() => {
    if (!user) {
      setGoals([]);
      return;
    }
    
    const goalsCollectionRef = getUserGoalsCollection(user.uid);
    const goalsQuery = query(goalsCollectionRef);

    const unsubscribe = onSnapshot(goalsQuery, (snapshot) => {
      const fetchedGoals: GoalWithProgress[] = [];
      snapshot.forEach((doc) => {
        fetchedGoals.push(doc.data() as GoalWithProgress);
      });

      if (fetchedGoals.length === 0) {
        // Kullanıcının hiç hedefi yoksa, başlangıç hedeflerini otomatik olarak ekle.
        setupInitialGoals();
      } else {
        setGoals(fetchedGoals);
      }
    }, (error) => {
      console.error("Firestore hedefleri çekerken hata:", error);
      Alert.alert("Hata", "Hedefler yüklenemedi: " + error.message);
    });

    return () => unsubscribe();
  }, [user, setupInitialGoals]);


  // --- 3. Anonim Giriş Yapma (Geliştirme Amaçlı) ---
  const handleAnonymousSignIn = useCallback(async () => {
    try {
      setIsLoading(true);
      await signInAnonymously(auth);
      // Başarılı girişten sonra useEffect tetiklenir ve hedefler yüklenir.
    } catch (error: any) {
      Alert.alert("Giriş Hatası", "Anonim giriş yapılamadı: " + error.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // --- 4. Hedefi Güncelleme (Firestore Yazma İşlemi) ---
  const handleGoalToggle = useCallback(async (goalId: string) => {
    if (!user) return Alert.alert("Hata", "Giriş yapmanız gerekiyor.");
    
    const goalRef = doc(getUserGoalsCollection(user.uid), goalId);
    const goalSnap = await getDoc(goalRef);
    
    if (goalSnap.exists()) {
        const currentGoal = goalSnap.data() as GoalWithProgress;
        
        // Geliştirilmiş ilerleme mantığını kullanarak yeni durumu hesapla
        const newGoal = updateProgress(currentGoal); 
        
        // Firestore'da güncelle
        await setDoc(goalRef, newGoal as object, { merge: true });
    }
  }, [user]);

  // --- 5. Hedef Hedefini Kaydetme (Firestore Yazma İşlemi) ---
  const handleSaveGoalTarget = useCallback(async (goalId: string, newTarget: number) => {
    if (!user) return Alert.alert("Hata", "Giriş yapmanız gerekiyor.");

    const goalRef = doc(getUserGoalsCollection(user.uid), goalId);
    
    const goalSnap = await getDoc(goalRef);
    if (goalSnap.exists()) {
        const currentCount = goalSnap.data().currentCount || 0;
        
        // Hedefi güncelle, mevcut sayının hedefi aşmadığından emin ol
        await setDoc(goalRef, {
            dailyTarget: newTarget,
            currentCount: Math.min(currentCount, newTarget),
        }, { merge: true });
    }

    setIsModalVisible(false);
    setSelectedGoal(null);
  }, [user]);

  // Modal fonksiyonu
  const handleEditGoal = useCallback((goal: GoalWithProgress) => {
    setSelectedGoal(goal);
    setIsModalVisible(true);
  }, []);


  // --- Render (Ekranda Görünüm) ---
  if (isLoading) {
    return (
      <SafeAreaView className={`flex-1 justify-center items-center ${COLORS.background}`}>
        <ActivityIndicator size="large" color="#10B981" />
        <Text className="text-gray-500 mt-4">Uygulama yükleniyor...</Text>
      </SafeAreaView>
    );
  }

  // Eğer kullanıcı giriş yapmadıysa (Anonim bile olsa)
  if (!user) {
    return (
      <SafeAreaView className={`flex-1 justify-center items-center ${COLORS.background}`}>
        <Text className="text-xl font-bold text-gray-800 mb-6">İbadet Asistanı</Text>
        <Text className="text-gray-600 mb-8 text-center px-6">
          Devam etmek için giriş yapmalısınız. Anonim giriş yapın:
        </Text>
        <Button title="Anonim Giriş Yap" onPress={handleAnonymousSignIn} color="#10B981" />
      </SafeAreaView>
    );
  }

  // Kullanıcı giriş yaptıktan sonra ana ekran
  return (
    <SafeAreaView className={`flex-1 ${COLORS.background}`}>
      <ScrollView className="p-4">
        {/* Namaz Vakitleri */}
        <Text className="text-2xl font-bold mb-2 text-green-700">Bugünkü Namaz Vakitleri</Text>
        <PrayerTimes latitude={latitude} longitude={longitude} />

        {/* YZ Hedef Önerisi */}
        <View className={`p-4 mb-4 rounded-xl ${COLORS.card} shadow-md`}>
          <Text className="text-blue-700 font-bold mb-1">🤖 YZ Koçluk Önerisi</Text>
          <Text>Bugün hedeflerinize odaklanın; istikrar en büyük anahtardır.</Text>
        </View>

        {/* Hedef Kartları */}
        <Text className="text-xl font-bold mb-2">Güncel Hedefler</Text>
        {goals.length === 0 ? (
            <Text className="text-gray-500">Hedefleriniz yükleniyor veya ayarlanıyor...</Text>
        ) : (
          goals.map(goal => (
            <GoalCard 
              key={goal.id} 
              goal={goal}
              onToggle={handleGoalToggle}
              onEdit={handleEditGoal}
            />
          ))
        )}
      </ScrollView>
      
      {/* Düzenleme Modalı */}
      <EditGoalModal
        goal={selectedGoal}
        onClose={() => {
            setIsModalVisible(false);
            setSelectedGoal(null);
        }}
        onSave={handleSaveGoalTarget}
        // EditGoalModal'a visible prop'u eklenmemişti,
        // ancak React Native'de Modal'ın görünürlüğü 'visible' prop'u ile yönetilir:
        visible={isModalVisible}
      />
    </SafeAreaView>
  );
}