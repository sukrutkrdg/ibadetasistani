// src/firebase/init.ts
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { firebaseConfig } from './config';

// 1. Firebase Uygulamasını Başlat
const app = initializeApp(firebaseConfig);

// 2. Authentication ve Firestore Servislerini Al
// Bu nesneler, kullanıcı girişi yapma ve veri tabanı işlemleri için kullanılacaktır.
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;