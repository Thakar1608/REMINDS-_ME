import {db} from "./firebase.js";

import{
collection,onSnapshot
}from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

onSnapshot(collection(db,"sos"),snap=>{

alerts.innerHTML="";

snap.forEach(doc=>{

const data=doc.data();

alerts.innerHTML+=`<p>SOS ALERT LAT:${data.lat}</p>`;

});

});
