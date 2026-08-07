import { initializeApp } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-app.js";

import {
    getFirestore
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDNF_NW2aVc12daXOiRNs0N8POGepNZ4Bw",
    authDomain: "chat-proposal.firebaseapp.com",
    projectId: "chat-proposal",
    storageBucket: "chat-proposal.firebasestorage.app",
    messagingSenderId: "319517641781",
    appId: "1:319517641781:web:e223fa0f8de9a218c1f57c"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);