 import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
    getFirestore,
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";
 
const firebaseConfig = {
  apiKey: "AIzaSyCysy1-JgrjbXeZp3hlVyoHm0VEcYXaQKg",
  authDomain: "yehulu-b52b0.firebaseapp.com",
  projectId: "yehulu-b52b0",
  storageBucket: "yehulu-b52b0.firebasestorage.app",
  messagingSenderId: "105730618580",
  appId: "1:105730618580:web:413a05fdfebecf6c423741",
  measurementId: "G-JRNQ5C9PHK"
};


const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
    
let employeeId = window.location.hash.substring(1);

 
if (!employeeId) {
    employeeId = "biruk";
}
 
async function loadEmployee() {

    const docRef = doc(db, "employees", employeeId);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
        document.body.innerHTML =
            "<h1 style='text-align:center'>Employee Not Found</h1>";
        return;
    }

    const data = docSnap.data();

    document.getElementById("name").textContent = data.name;
    document.getElementById("position").textContent = data.position;
   const phoneElement = document.getElementById("phone");

phoneElement.innerHTML = `
    <img src="https://img.icons8.com/ios-filled/50/26e07f/phone.png" alt="Phone">
    <span>${data.phone}</span>
`;

phoneElement.href = `tel:${data.phone}`;
   if (data.profileImage) {
    document.getElementById("profileImage").src = data.profileImage;
}
}

loadEmployee();
 
window.addEventListener("hashchange", () => {

    employeeId = window.location.hash.substring(1);

    loadEmployee();

});