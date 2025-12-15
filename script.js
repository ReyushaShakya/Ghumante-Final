import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyC0XycKc1NmNIiv--ZwmszSofRCSktEB3o",
  authDomain: "mobile-programming-be30e.firebaseapp.com",
  databaseURL: "https://mobile-programming-be30e-default-rtdb.firebaseio.com",
  projectId: "mobile-programming-be30e",
  storageBucket: "mobile-programming-be30e.appspot.com",
  messagingSenderId: "229119335004",
  appId: "1:229119335004:web:e66255134e38531476a499",
  measurementId: "G-1G6QS1RXYD",
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);