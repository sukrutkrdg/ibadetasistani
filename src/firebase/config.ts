// src/firebase/config.ts
// Kullanıcının sağladığı gerçek Firebase yapılandırma değerleri.

export const firebaseConfig = {
  apiKey: "AIzaSyBUiaH4pQ4UpeGul0G1Og5kUrH1ZG-OOCw",
  authDomain: "ibadetasistani.firebaseapp.com",
  projectId: "ibadetasistani",
  storageBucket: "ibadetasistani.firebasestorage.app",
  messagingSenderId: "911673698084",
  appId: "1:911673698084:web:0a5a7273261bf4cbc175b1",
};

// Not: React Native Firebase SDK'larında Analytics (getAnalytics) genellikle farklı şekilde kurulur.
// Bu yüzden yalnızca temel yapılandırma değerlerini (API key, project ID vb.) tutuyoruz.