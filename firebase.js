// firebase.js
// Importamos los módulos directamente desde los servidores de Google (CDN)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// Tu objeto de configuración (Copia el tuyo exacto desde la consola de Firebase)
const firebaseConfig = {
  apiKey: "AIzaSyBrVTMkT8n4EGgTB4lcSqCYaTDX4y91VVY",
  authDomain: "cba-task-manager.firebaseapp.com",
  projectId: "cba-task-manager",
  storageBucket: "cba-task-manager.firebasestorage.app",
  messagingSenderId: "346661843288",
  appId: "1:346661843288:web:0c6e34e398a0bbd5ea352d",
  measurementId: "G-JYNCKBEZPD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Exportamos las herramientas para usarlas en el Login, Registro y Dashboard
export const auth = getAuth(app);
export const db = getFirestore(app);