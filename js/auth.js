import {auth,db} from "./firebase.js";

import{
createUserWithEmailAndPassword,
signInWithEmailAndPassword,
onAuthStateChanged
}from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

import{
doc,setDoc,getDoc
}from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

export const signup=async()=>{

const email=document.getElementById("email").value;
const password=document.getElementById("password").value;
const role=document.getElementById("role").value;

const user=await createUserWithEmailAndPassword(auth,email,password);

await setDoc(doc(db,"users",user.user.uid),{email,role});

alert("Account created");

}

export const login=async()=>{
    try {
        const email=document.getElementById("email").value;
        const password=document.getElementById("password").value;
        
        const userCred = await signInWithEmailAndPassword(auth,email,password);
        
        // Fetch role and redirect immediately
        const snap = await getDoc(doc(db,"users",userCred.user.uid));
        if (snap.exists()) {
            const role = snap.data().role;
            if(role === "admin"){
                window.location="admin.html";
            } else if(role === "patient"){
                window.location="patient.html";
            } else {
                window.location="family.html";
            }
        } else {
            alert("Login successful, but user role not found in database.");
        }
        
    } catch (error) {
        alert("Firebase Authentication Failed: " + error.message);
        console.error("Login Error:", error);
    }
}


