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

// type: "table" | "room" | "both" | "cafe"
// hasMenu: true to show digital menu button and manager menu tab
// physicalMenu: false to hide Physical Menu button for restaurant/cafe
export const CLIENTS = {
  spicegarden: {
    name: "Spice Garden Restaurant",
    type: "table",
    hasMenu: true,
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

  saipalace: {
    name: "Sai Palace Hotel",
    type: "room",
    hasMenu: false,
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

  shree: {
    name: "Shree Family Restaurant",
    type: "both",
    hasMenu: true,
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
  },

  brewhouse: {
    name: "Brew House Cafe",
    type: "cafe",
    hasMenu: true,
    googleReviewUrl: "https://www.google.com",
    social: {
      instagram: "https://www.instagram.com/",
      whatsapp: "https://wa.me/919999999999",
      facebook: "https://www.facebook.com/",
      maps: "https://maps.google.com/"
    },
    wifi: {
      ssid: "BrewHouse_WiFi",
      password: "coffee123"
    }
  }
};
