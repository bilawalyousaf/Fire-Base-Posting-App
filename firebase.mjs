import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAM0HLAADqhUqcA26zHVp54YAyqTczRDS8",
  authDomain: "data-base-project-558ec.firebaseapp.com",
  projectId: "data-base-project-558ec",
  storageBucket: "data-base-project-558ec.firebasestorage.app",
  messagingSenderId: "159953789373",
  appId: "1:159953789373:web:d31877eab9b4302ac432d4",
  measurementId: "G-ME3BRZ3DS7",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth and usse export kiya taki hum usse apne dusre files mein use kar sakein
export const auth = getAuth(app);
