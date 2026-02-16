import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBukwsgITlRH6BGee36y0N2DkxuStwWVcc",
  authDomain: "test-7fbe8.firebaseapp.com",
  projectId: "test-7fbe8",
  storageBucket: "test-7fbe8.firebasestorage.app",
  messagingSenderId: "419005533779",
  appId: "1:419005533779:web:125f7d37dfd6934d9000a6"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
