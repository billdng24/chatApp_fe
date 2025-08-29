import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBLapwC61xlmVktO8u_fplHS7JOf6x_0Gw",
  authDomain: "chatapp-87619.firebaseapp.com",
  projectId: "chatapp-87619",
  storageBucket: "chatapp-87619.firebasestorage.app",
  messagingSenderId: "102661082317",
  appId: "1:102661082317:web:89668d4703c405dfffad84",
  measurementId: "G-8D5JXV5T3N"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);