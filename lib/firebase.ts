import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth"; 

const firebaseConfig = {
  apiKey: "AIzaSyCFEM_BCzUpBhtzx2LPvGDXiZ44g-NTyLY",
  authDomain: "wallet-4da85.firebaseapp.com",
  projectId: "wallet-4da85",
  storageBucket: "wallet-4da85.firebasestorage.app",
  messagingSenderId: "824717163561",
  appId: "1:824717163561:web:f6ea7c049a4d5a5c677038",
  measurementId: "G-N8GZPJ1RVM"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();