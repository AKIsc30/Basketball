// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDj7nf-PU_3jvOrYO0D7H_J7pXlinPPh3I",
  authDomain: "signinpro-f498f.firebaseapp.com",
  projectId: "signinpro-f498f",
  storageBucket: "signinpro-f498f.firebasestorage.app",
  messagingSenderId: "241830652188",
  appId: "1:241830652188:web:a61747fa01e3e5fcfb32d9",
  measurementId: "G-VD3XYDQZBG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth=getAuth();
export default app;
