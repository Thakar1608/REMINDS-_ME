import { auth, db } from "./firebase.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { collection, getDocs, query, orderBy, limit } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// Additional logic would go here to fetch real activities from Firestore
// For now, the visual structure of admin.html handles the display per requirements.

onAuthStateChanged(auth, (user) => {
    if (!user) {
        window.location = "index.html";
    }
});
