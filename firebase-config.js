// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-analytics.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDTE6kFiyxWwx6sluucK-o31ZNBTfPDEKg",
  authDomain: "perritos-de49c.firebaseapp.com",
  projectId: "perritos-de49c",
  storageBucket: "perritos-de49c.firebasestorage.app",
  messagingSenderId: "217223503434",
  appId: "1:217223503434:web:ea812c6fe302de984b50b3",
  measurementId: "G-JVKWKFDMD7"
};

import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };





