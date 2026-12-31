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

// type: "table" (फक्त रेस्टॉरंट) | "room" (फक्त हॉटेल रूम) | "both" (दोन्ही)
// wifi: ssid रिकामा ठेवल्यास Free Wi-Fi बटण दिसणार नाही
export const CLIENTS = {
  // १. फक्त रेस्टॉरंटसाठी (Tables Only)
  spicegarden: {
    name: "स्पाईस गार्डन रेस्टॉरंट",
    type: "table",
    googleReviewUrl: "https://www.google.com",
    social: {
      instagram: "https://www.instagram.com/",
      whatsapp: "https://wa.me/919999999999",
      facebook: "https://www.facebook.com/",
      maps: "https://maps.google.com/"
    },
    wifi: {
      ssid: "",
      password: ""
    }
  },

  // २. फक्त हॉटेल रूमसाठी (Rooms Only)
  saipalace: {
    name: "साई पॅलेस हॉटेल",
    type: "room",
    googleReviewUrl: "https://www.google.com",
    social: {
      instagram: "https://www.instagram.com/",
      whatsapp: "https://wa.me/919999999999",
      facebook: "https://www.facebook.com/",
      maps: "https://maps.google.com/"
    },
    wifi: {
      ssid: "SaiPalace_Guest",
      password: "saipalace123"
    }
  },

  // ३. दोन्हीसाठी डेमो (Restaurant + Hotel Rooms)
  shree: {
    name: "श्री फॅमिली रेस्टॉरंट",
    type: "both",
    googleReviewUrl: "https://www.google.com",
    social: {
      instagram: "https://www.instagram.com/",
      whatsapp: "https://wa.me/919999999999",
      facebook: "https://www.facebook.com/",
      maps: "https://maps.google.com/"
    },
    wifi: {
      ssid: "Shree_Guest_WiFi",
      password: "shree1234"
    }
  }
};
