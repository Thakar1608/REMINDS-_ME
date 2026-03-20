import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAjk_lldE6bdava2HQ5QC_Dd6aftcyznNs",
  authDomain: "remind-me-7348c.firebaseapp.com",
  projectId: "remind-me-7348c",
  storageBucket: "remind-me-7348c.firebasestorage.app",
  messagingSenderId: "970477960827",
  appId: "1:970477960827:web:9f99bcdae72c6b8bb0ecde",
  measurementId: "G-00Q5480GQ9"
};
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

window.logout = function() {
    import("https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js").then((mod) => {
        mod.signOut(auth).then(() => {
            window.location = "index.html";
        }).catch((error) => {
            console.error("Logout error:", error);
            window.location = "index.html";
        });
    });
};
