import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBTz4Tf03asxCtWy6I3hlWL11UQ52ApIu4",
  authDomain: "recipe-book-app-a6fdd.firebaseapp.com",
  projectId: "recipe-book-app-a6fdd",
  storageBucket: "recipe-book-app-a6fdd.firebasestorage.app",
  messagingSenderId: "189504719256",
  appId: "1:189504719256:web:2b74c99bc12cb059c803ed"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
