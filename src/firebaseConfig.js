// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // Importa Firestore
//import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCPCWa4FDeRtEWRom8zQSpK1NhxxberOqg",
  authDomain: "fappwebdeliciav01-8eb72.firebaseapp.com",
  projectId: "fappwebdeliciav01-8eb72",
  storageBucket: "fappwebdeliciav01-8eb72.firebasestorage.app",
  messagingSenderId: "933392305605",
  appId: "1:933392305605:web:76818660412877f49f0fac",
  measurementId: "G-L03ENR5HQY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
//const analytics = getAnalytics(app);

// Exporta la instancia de Firestore
export const db = getFirestore(app);

console.log("Firebase inicializado correctamente:", app);