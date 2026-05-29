import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAGt1Cdn1lStDcCjH6v_WgStT32ZQstvFw",
  authDomain: "canhcutmongmo-465d0.firebaseapp.com",
  projectId: "canhcutmongmo-465d0",
  storageBucket: "canhcutmongmo-465d0.firebasestorage.app",
  messagingSenderId: "1038842810310",
  appId: "1:1038842810310:web:029044f6884ec58976ecc7"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();