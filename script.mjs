import { auth } from "./firebase.mjs"; // Apni file se auth mangwaya
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-auth.js";

const getCurrentUser = () => {
  try {
    // const auth = getAuth();
    onAuthStateChanged(auth, (user) => {
      if (user) {
        window.location.href = "./post/index.html";
        console.log(user);
      } else {
        window.location.href = "./login/index.html";
      }
    });
  } catch (error) {
    console.error(error);
  }
};
getCurrentUser();
