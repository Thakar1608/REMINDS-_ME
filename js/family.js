import {db} from "./firebase.js";
import { collection, onSnapshot, query, orderBy, limit } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const alertsDiv = document.getElementById('alerts');

// Listen for SOS
onSnapshot(collection(db,"sos"), snap => {
    alertsDiv.innerHTML = "";
    snap.forEach(doc => {
        const data = doc.data();
        let voiceHtml = "";
        if (data.voiceData) {
            voiceHtml = `
            <div style="margin-top: 12px;">
                <p style="font-size: 13px; font-weight: 600; color: #9f1239; margin-bottom: 4px;">Voice Note Attached:</p>
                <audio controls src="${data.voiceData}" style="height: 36px; width: 100%; border-radius: 8px;"></audio>
            </div>`;
        }
        
        alertsDiv.innerHTML += `
        <div class="activity-item" style="border-left: 4px solid #e11d48; padding-left: 12px; margin-bottom: 12px; background: #fff1f2; padding: 12px; border-radius: 8px;">
            <div class="activity-content">
                <h4 style="color: #be123c;">🚨 SOS ALERT TRIGGERED</h4>
                <p>Location Lat: ${data.lat}</p>
                ${voiceHtml}
            </div>
        </div>`;
    });
});

// Listen for Medication updates
const qMeds = query(collection(db, "medications"), orderBy("time", "desc"), limit(10));
onSnapshot(qMeds, snap => {
    // Keep SOS intact if any, append Meds below
    let medsHtml = "";
    snap.forEach(doc => {
        const data = doc.data();
        const dateStr = new Date(data.time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        medsHtml += `
        <div class="activity-item">
            <div class="activity-dot"></div>
            <div class="activity-content">
                <h4>${data.name} Taken</h4>
                <p>${dateStr}</p>
            </div>
        </div>`;
    });
    
    // We append the medication history into the alerts container without destroying SOS alerts completely
    if (alertsDiv) {
        // Find existing SOS nodes by their red border inline style signature to preserve them
        const sosItems = Array.from(alertsDiv.children).filter(child => child.style.borderLeftColor === 'rgb(225, 29, 72)');
        alertsDiv.innerHTML = "";
        sosItems.forEach(item => alertsDiv.appendChild(item));
        alertsDiv.insertAdjacentHTML('beforeend', medsHtml);
    }
});
