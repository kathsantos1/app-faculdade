import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyD2ckzuCMr1TKjcv7qkCqqkhKWBpaKYQsI",
    authDomain: "projeto-avaliativo-000012.firebaseapp.com",
    projectId: "projeto-avaliativo-000012",
    storageBucket: "projeto-avaliativo-000012.firebasestorage.app",
    messagingSenderId: "912826158650",
    appId: "1:912826158650:web:8aca3918164dbf65d7ef03"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);