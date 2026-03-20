import {auth,db} from "./firebase.js";

import{
createUserWithEmailAndPassword,
signInWithEmailAndPassword,
onAuthStateChanged
}from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

import{
doc,setDoc,getDoc
}from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

window.signup=async()=>{

const email=document.getElementById("email").value;
const password=document.getElementById("password").value;
const role=document.getElementById("role").value;

const user=await createUserWithEmailAndPassword(auth,email,password);

await setDoc(doc(db,"users",user.user.uid),{email,role});

alert("Account created");

}

window.login=async()=>{

const email=document.getElementById("email").value;
const password=document.getElementById("password").value;

await signInWithEmailAndPassword(auth,email,password);

}

onAuthStateChanged(auth,async(user)=>{

if(user){

const snap=await getDoc(doc(db,"users",user.uid));
const role=snap.data().role;

if(role==="patient"){
window.location="patient.html";
}else{
window.location="family.html";
}

}

});
