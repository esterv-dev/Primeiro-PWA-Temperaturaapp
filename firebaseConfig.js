// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBkQK6Xi1SaaGCPtIkY4mIlNjeSQCg1SRY",
  authDomain: "temperatura-96965.firebaseapp.com",
  projectId: "temperatura-96965",
  storageBucket: "temperatura-96965.firebasestorage.app",
  messagingSenderId: "540637401236",
  appId: "1:540637401236:web:f6292d7ddf1d6aaca5a481",
  measurementId: "G-QYZ31YN40D"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);