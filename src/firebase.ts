import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCifjx3b5gG4YwvmInYSNpALodxg1FBkVg",
  authDomain: "malnad-stay.firebaseapp.com",
  projectId: "malnad-stay",
  storageBucket: "malnad-stay.firebasestorage.app",
  messagingSenderId: "644943329448",
  appId: "1:644943329448:web:b07c86e59f5dfab928ea9d",
  measurementId: "G-2VS9Z9BHD9"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
