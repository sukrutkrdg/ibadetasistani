import { Goal } from '../types';

// Başlangıç hedefleri
export const initialGoals: Goal[] = [
  {
    id: 'fajr',
    name: 'Sabah Namazı',
    iconName: 'Sun',
    type: 'Prayer',
    completed: false,
    dailyTarget: 1,
    currentCount: 0,
    unit: 'Vakit',
  },
  {
    id: 'quran',
    name: "Kur'an Okuma",
    iconName: 'BookOpen',
    type: 'Reading',
    completed: false,
    dailyTarget: 2,
    currentCount: 0,
    unit: 'Sayfa',
  },
  {
    id: 'dua',
    name: 'Günlük Dua',
    iconName: 'Clock',
    type: 'Dhikr',
    completed: false,
    dailyTarget: 1,
    currentCount: 0,
    unit: 'Keze',
  },
];
