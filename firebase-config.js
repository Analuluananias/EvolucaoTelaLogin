// Importa as funções necessárias do Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-analytics.js";

// Configuração do projeto Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBWi0d64uBEp14MkkQTm5F9UVIRjR4eimc",
  authDomain: "evolucaotelalogin.firebaseapp.com",
  projectId: "evolucaotelalogin",
  storageBucket: "evolucaotelalogin.firebasestorage.app",
  messagingSenderId: "649707567289",
  appId: "1:649707567289:web:0b2f8e00fdf2592a058368"
};

// Inicializa o Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

console.log("Firebase inicializado:", app);

export { app };
