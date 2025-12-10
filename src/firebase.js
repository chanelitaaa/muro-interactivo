import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
 
const firebaseConfig = {
  apiKey: "AIzaSyBC5tftRyJkoXzirCK7BhMO-EYncRxxhWs",
  authDomain: "mundointeractivo-ee827.firebaseapp.com",
  projectId: "mundointeractivo-ee827",
  storageBucket: "mundointeractivo-ee827.firebasestorage.app",
  messagingSenderId: "71637353376",
  appId: "1:71637353376:web:6981f90fd98a7eb090dac5"
}
 
const app = initializeApp(firebaseConfig);
 
export const auth = getAuth(app);
export const db = getFirestore(app);