import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyC-WUG6PMs0SsiFbVfKurxchfNv5NmAVeI",
  authDomain: "tapngrow-service.firebaseapp.com",
  projectId: "tapngrow-service",
  storageBucket: "tapngrow-service.firebasestorage.app",
  messagingSenderId: "945032168891",
  appId: "1:945032168891:web:5503643241ae6d525c709e",
  measurementId: "G-CB4T2H9W7T"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// नवीन क्लायंट्स फक्त इथे ॲड करा
// type: "table" (फक्त रेस्टॉरंट) | "room" (फक्त हॉटेल रूम) | "both" (दोन्ही)
export const CLIENTS = {
  shree: {
    name: "श्री फॅमिली रेस्टॉरंट",
    type: "both"
  },
  demo: {
    name: "Demo Restaurant & Stay",
    type: "both"
  }
};
