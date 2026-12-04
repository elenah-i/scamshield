// Firebase setup. Spark (free) plan only: Authentication now, Firestore in weeks 11 and 12.
// Never upgrade to Blaze and never add a card (see 7.4).
import { initializeApp, getApps, getApp } from "firebase/app";
import { initializeAuth, getAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Paste the values from Firebase console > Project settings > Your apps > Web app.
// These values are not secret passwords; they only tell the app which project to talk to.
const firebaseConfig = {
  apiKey: "AIzaSyBsUlSmrehPN2GuVpJ23P61Oa7pcPb3Zl4",
  authDomain: "scamshield-5d6dd.firebaseapp.com",
  projectId: "scamshield-5d6dd",
  storageBucket: "scamshield-5d6dd.firebasestorage.app",
  messagingSenderId: "1081033515418",
  appId: "1:1081033515418:web:cd9f5f968faebf4cdb1a23",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// Saving the login session in AsyncStorage keeps the user logged in after the app closes (6.2).
// The try/catch stops a crash when the app reloads during development and auth already exists.
let auth;
try {
  auth = initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) });
} catch (e) {
  auth = getAuth(app);
}

export { app, auth };
