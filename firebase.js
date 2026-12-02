import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDOpuDieNvWZG4pD7aJI8VaVuSlDRTiWPo",
  authDomain: "simple-health-assistant.firebaseapp.com",
  projectId: "simple-health-assistant",
  storageBucket: "simple-health-assistant.firebasestorage.app",
  messagingSenderId: "790289305754",
  appId: "1:790289305754:web:cecee3314bccf70838cf23",
  measurementId: "G-M961ZBTVW8"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
