// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAeNv0mjOEtqtwzjregFa4eicRD9dIEzyA",
  authDomain: "travelo-9507a.firebaseapp.com",
  databaseURL: "https://travelo-9507a-default-rtdb.firebaseio.com",
  projectId: "travelo-9507a",
  storageBucket: "travelo-9507a.firebasestorage.app",
  messagingSenderId: "608594508234",
  appId: "1:608594508234:web:3bb1cb24aaef3fde893733"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db=getDatabase(app);