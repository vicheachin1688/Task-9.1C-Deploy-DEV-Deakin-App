import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyBfTJAkZqlCqHEyJJ_YrpwDJcBg7h4WT5Q",
  authDomain: "deakin-7-1p.firebaseapp.com",
  projectId: "deakin-7-1p",
  storageBucket: "deakin-7-1p.firebasestorage.app",
  messagingSenderId: "596926166875",
  appId: "1:596926166875:web:cca777f693a6ba41264c7e",
  measurementId: "G-0TL55XK8T7"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);