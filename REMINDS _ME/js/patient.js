import {db} from "./firebase.js";
import{collection,addDoc} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

window.sendSOS=()=>{

navigator.geolocation.getCurrentPosition(async(pos)=>{

await addDoc(collection(db,"sos"),{

lat:pos.coords.latitude,
lng:pos.coords.longitude,
time:Date.now()

});

alert("SOS SENT");

});

}
