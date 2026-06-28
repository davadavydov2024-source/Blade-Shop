import { initializeApp, getApps } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = { apiKey: "AIzaSyAF5IihdpySoQQS-cVoi5paTiHbJ2R-oJQ", authDomain: "blade-shoop.firebaseapp.com", projectId: "blade-shoop", storageBucket: "blade-shoop.firebasestorage.app", messagingSenderId: "482950290327", appId: "1:482950290327:web:469b993a8f947a9f9342d2", measurementId: "G-XSE66499ZD" };
export const firebaseApp = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
export const auth = getAuth(firebaseApp);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(firebaseApp);
export async function enableAnalytics(){ if(typeof window === "undefined") return null; return (await isSupported()) ? getAnalytics(firebaseApp) : null; }
