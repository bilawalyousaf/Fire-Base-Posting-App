import { auth } from "../firebase.js"; // firebase file se auth import kiya
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-auth.js";



document.querySelector("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.querySelector("#email").value;
  const password = document.querySelector("#password").value;
  const confirmPassword = document.querySelector("#confirmPassword").value; // Confirm password uthaya

  //Logic check: Kya dono passwords match karte hain?
  if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return; // Code yahi rok do
  }


  //Ab account banayein (auth upar se aa raha hai asly neche wala comment kiya ha)

// const auth = getAuth();
createUserWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {

    const user = userCredential.user;
    alert("Account Created Successfully!");
    window.location.href = "../post/index.html";
    
  })
  .catch((error) => {
    // User ko error dikhaya (e.g. Email already in use)
      alert(error.message);
   console.error(error.message);
  });


});

