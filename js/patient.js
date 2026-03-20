import {db} from "./firebase.js";
import{collection,addDoc} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// Audio Recording Variables
let mediaRecorder;
let audioChunks = [];
let voiceBlobBase64 = null;

window.startRecording = async () => {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaRecorder = new MediaRecorder(stream);
        audioChunks = [];

        mediaRecorder.ondataavailable = event => {
            if (event.data.size > 0) audioChunks.push(event.data);
        };

        mediaRecorder.onstop = () => {
            const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
            
            // Convert Blob to Base64 to store easily in Firestore document
            const reader = new FileReader();
            reader.readAsDataURL(audioBlob);
            reader.onloadend = () => {
                voiceBlobBase64 = reader.result;
                const statusText = document.getElementById("voice-status");
                if (statusText) statusText.innerText = "Voice Note Attached ✓";
            };
        };

        mediaRecorder.start();
        const btn = document.getElementById("voice-record-btn");
        if(btn) {
            btn.style.background = "#fee2e2";
            btn.style.color = "#dc2626";
            btn.style.borderColor = "#fecdd3";
            btn.innerHTML = `
                <svg style="width:18px;height:18px;fill:currentColor;stroke:none;" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"></circle></svg>
                Recording... Release to attach
            `;
        }
    } catch (err) {
        console.error("Microphone access denied or error:", err);
        alert("Please allow microphone access to record voice notes.");
    }
};

window.stopRecording = () => {
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
        mediaRecorder.stop();
        mediaRecorder.stream.getTracks().forEach(track => track.stop());
        
        const btn = document.getElementById("voice-record-btn");
        if(btn) {
            btn.style.background = "#f0fdf4";
            btn.style.color = "#16a34a";
            btn.style.borderColor = "#bbf7d0";
            btn.innerHTML = `
                <svg style="width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;" viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                Voice Attached
            `;
        }
    }
};

window.sendSOS = () => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
        try {
            await addDoc(collection(db, "sos"), {
                lat: pos.coords.latitude,
                lng: pos.coords.longitude,
                time: Date.now(),
                voiceData: voiceBlobBase64 // Will be null if no voice recorded
            });
            alert("EMERGENCY SOS SENT\nCaregivers have been notified.");
            voiceBlobBase64 = null; // Clear after sending
            const statusText = document.getElementById("voice-status");
            if (statusText) statusText.innerText = "Add optional voice note:";
            const btn = document.getElementById("voice-record-btn");
            if(btn) {
                btn.style.background = "white";
                btn.style.color = "#4b5563";
                btn.style.borderColor = "var(--border)";
                btn.innerHTML = `
                    <svg style="width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;" viewBox="0 0 24 24"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3l0 0z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="22"></line><line x1="8" y1="22" x2="16" y2="22"></line></svg>
                    Hold to Record
                `;
            }
        } catch (error) {
            console.error("SOS sending error:", error);
            alert("Error sending SOS.");
        }
    });
}

window.markMedication = async (medName) => {
    try {
        await addDoc(collection(db, "medications"), {
            name: medName,
            status: "taken",
            time: Date.now()
        });
        console.log(`Notification sent to family for ${medName}`);
    } catch(err) {
        console.error("Error logging medication:", err);
    }
};
