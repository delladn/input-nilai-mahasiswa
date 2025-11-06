// Import Firebase dari CDN
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-firestore.js";

// Konfigurasi Firebase kamu
const firebaseConfig = {
  apiKey: "AIzaSyCQZa4rEmTQEdDboEybMDoldBSbQpgfYGk",
  authDomain: "aplikasi-input-nilai-2a119.firebaseapp.com",
  projectId: "aplikasi-input-nilai-2a119",
  storageBucket: "aplikasi-input-nilai-2a119.firebasestorage.app",
  messagingSenderId: "479031514387",
  appId: "1:479031514387:web:22154e6d978b54dc8d36e6"
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
