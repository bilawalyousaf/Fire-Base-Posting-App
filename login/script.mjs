import {
  getAuth,
  signInWithEmailAndPassword,
} from "https://www.gstatic.com/firebasejs/12.12.1/firebase-auth.js";

document.querySelector("form").addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.querySelector("#email").value;
  const password = document.querySelector("#password").value;

  const auth = getAuth();

  signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      console.log(userCredential.user);

       Swal.fire({
        icon: "success",
        title: "Login successful",
        text: "you have successfully logged in!",
      });
      
      setTimeout(() => {
        window.location.href = "../post/index.html";
      },2000 );

      
    })
    .catch((error) => {

     Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: "Wrong email or password",
      });

      console.error(error.message);
    });
});