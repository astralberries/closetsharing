// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA61btro0qCr9TDYBqUifA6JmcEBew9ZAg",
  authDomain: "shared-closet.firebaseapp.com",
  projectId: "shared-closet",
  storageBucket: "shared-closet.firebasestorage.app",
  messagingSenderId: "198559210664",
  appId: "1:198559210664:web:d7ccdc17c320bf8c16f69d",
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();
