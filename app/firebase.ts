import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDrLhZRb8f5oMt8N3rE_79O60oAUu8RWh0",
  authDomain: "disaster-sense-efcf2.firebaseapp.com",
  projectId: "disaster-sense-efcf2",
  storageBucket: "disaster-sense-efcf2.firebasestorage.app",
  messagingSenderId: "861303932425",
  appId: "1:861303932425:web:026edeec29a31d3e9cdad8"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider, signInWithPopup, signOut };
