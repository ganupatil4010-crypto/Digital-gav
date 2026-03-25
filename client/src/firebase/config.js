// ⚠️ Replace these placeholder values with your actual Firebase project config
// Go to: Firebase Console → Project Settings → Your Apps → Firebase SDK snippet

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB6UGr2X_Rkd8Wp8B9cZZswZpvM_1i7P38",
  authDomain: "digital-gav-766cf.firebaseapp.com",
  projectId: "digital-gav-766cf", // inferred from authDomain
  storageBucket: "digital-gav-766cf.appspot.com", // inferred
  messagingSenderId: "YOUR_SENDER_ID", // Non-critical for just Auth/Firestore
  appId: "YOUR_APP_ID", // Non-critical for just Auth/Firestore
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
