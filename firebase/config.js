// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDYBQhTAQi0WEIesqPZg92DelcjQmWTLdQ",
  authDomain: "parq-demo-35eeb.firebaseapp.com",
  projectId: "parq-demo-35eeb",
  storageBucket: "parq-demo-35eeb.firebasestorage.app",
  messagingSenderId: "635130152207",
  appId: "1:635130152207:web:093c7920b3f9d7fcebaa7a",
  measurementId: "G-YMXX0X67DX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);