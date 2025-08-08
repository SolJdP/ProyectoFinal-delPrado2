import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBKGKCXO4mv-CN1anb6nPW8t8pb6PQWPS8",
  authDomain: "ecommerce-artsupplies-final.firebaseapp.com",
  projectId: "ecommerce-artsupplies-final",
  storageBucket: "ecommerce-artsupplies-final.firebasestorage.app",
  messagingSenderId: "408866908079",
  appId: "1:408866908079:web:aa0aec154dbcb57791f15a",
  measurementId: "G-WJ1BWPP5N5"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
