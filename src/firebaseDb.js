import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyDuLKrXXqXOiLRf_Ci__zv0MJmToEvPn8E",
  authDomain: "subscriptions-118c0.firebaseapp.com",
  projectId: "subscriptions-118c0",
  storageBucket: "subscriptions-118c0.firebasestorage.app",
  messagingSenderId: "914005501439",
  appId: "1:914005501439:web:2e4812e307ba38bad7b3ca"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export const auth = getAuth(app);
export default db;