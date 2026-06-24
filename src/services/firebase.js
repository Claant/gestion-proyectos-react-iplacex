// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDWfJezX_xYOp4zdmhwDmWTpCvl566xSBc",
  authDomain: "gestion-proyectos-23355.firebaseapp.com",
  projectId: "gestion-proyectos-23355",
  storageBucket: "gestion-proyectos-23355.firebasestorage.app",
  messagingSenderId: "290423305689",
  appId: "1:290423305689:web:13cb09f071d72a7a1ad5c8",
  measurementId: "G-3523W0NPY6"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Exportar servicios
export const db = getFirestore(app);
export const auth = getAuth(app);
