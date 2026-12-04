// Import the functions you need from the SDKs you need
// import { getFirestore } from "firebase/firestore";
import { initializeFirestore } from "firebase/firestore";
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional


const firebaseConfig = {
  apiKey: "AIzaSyDRL9AjFWNyPsQOcQsIpXyHWB0DKI4M0yI",
  authDomain: "restaurant-qr-menu-f90f2.firebaseapp.com",
  projectId: "restaurant-qr-menu-f90f2",
  storageBucket: "restaurant-qr-menu-f90f2.firebasestorage.app",
  messagingSenderId: "1025347790647",
  appId: "1:1025347790647:web:1f527b4dd3e2efe1bcdcb2",
  measurementId: "G-P1ZVZNWTKV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
const db = initializeFirestore(app, {
  experimentalForceLongPolling: true
});

export { db };