
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDOhbllTndihgslNiih7iUeAZZdA91jwe4",
  authDomain: "web-project-9c18d.firebaseapp.com",
  projectId: "web-project-9c18d",
  storageBucket: "web-project-9c18d.firebasestorage.app",
  messagingSenderId: "82477817369",
  appId: "1:82477817369:web:995e7a9624b45a62675488",
  measurementId: "G-2XZFVJD621"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);