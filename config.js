// config.js - The Single Source of Truth (Master Hub)
// Updated with New Firebase Project: easyveg-official

const APP_CONFIG = {
  business: {
    name: "EasyVeg",
    tagline: "High-End Fresh Produce Delivery",
    whatsappNumber: "94716086853",
    billing: {
        bankName: "Nations Trust Bank",
        accountName: "S S Wickramathilake",
        accountNumber: "200530117416"
    }
  },
  theme: {
    // Nature-Luxe Palette
    primaryGreen: "#15803d", // Tailwind emerald-700
    accentGold: "#ca8a04", // Premium feel
    logoImage: "images/logo.png",
    heroBgImage: "images/heropage.png"
  },
  firebase: {
    apiKey: "AIzaSyC4i9ifgAmLTgqhLVV7CT0k55nmHpoycp8",
    authDomain: "easyveg-official.firebaseapp.com",
    projectId: "easyveg-official",
    storageBucket: "easyveg-official.firebasestorage.app",
    messagingSenderId: "109831815266",
    appId: "1:109831815266:web:060a6aad37dec4debcd13b"
  },
  translations: {
    en: { cartBtn: "View Quote", heroTitle: "Nature's Finest, Delivered.", productsTitle: "Premium Catalog" },
    si: { cartBtn: "මිල ගණන් (Quote)", heroTitle: "නැවුම් බව ඔබේ නිවසටම.", productsTitle: "අපේ නිෂ්පාදන" },
    ta: { cartBtn: "விலைப்பட்டியல்", heroTitle: "இயற்கையின் சிறந்தவை.", productsTitle: "தயாரிப்புகள்" }
  }
};