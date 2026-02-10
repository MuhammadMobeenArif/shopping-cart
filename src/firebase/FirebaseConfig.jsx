import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";



const firebaseConfig = {
  apiKey: "AIzaSyDFURxobwINj9Swsnz1sjfuNso8yYjsHRQ",
  authDomain: "shopping-cart-9a65e.firebaseapp.com",
  projectId: "shopping-cart-9a65e",
  storageBucket: "shopping-cart-9a65e.firebasestorage.app",
  messagingSenderId: "862124338137",
  appId: "1:862124338137:web:421c20d079b4a87f1447c8",
  measurementId: "G-2R3L6NEJT4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
 const auth = getAuth(app);
const fireDB = getFirestore(app);
export {auth, fireDB};
