// src/lib/firebase.ts
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCbKV1UubtZNBng5ze7-Lp3FdjhSxV1ipM",
  authDomain: "londryjanjiw.firebaseapp.com",
  projectId: "londryjanjiw",  
  storageBucket: "londryjanjiw.firebasestorage.app",
  messagingSenderId: "850591326387",
  appId: "1:850591326387:web:c2444048a86c37a30810c6",
  measurementId: "G-H5CR6FLSRD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Export default app instance
export default app;