import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  doc,
  deleteDoc,
  setDoc,
} from "https://www.gstatic.com/firebasejs/12.12.1/firebase-firestore.js";
import { app } from "../firebase.mjs";

import {
  getAuth,
  onAuthStateChanged,
  signOut,
} from "https://www.gstatic.com/firebasejs/12.12.1/firebase-auth.js";

const db = getFirestore(app);

// create post function
const create_post = async (e) => {
  e.preventDefault();

  const title = document.querySelector("#title").value;
  const description = document.querySelector("#description").value;

  const auth = getAuth();
  const user = auth.currentUser;

  try {
    await addDoc(collection(db, "posts"), {
      title: title,
      description: description,
      createdAt: new Date().getTime(),
      uid: user.uid,
    });

    e.target.reset();
    get_data();
  } catch (error) {
    console.log(error);
  }
};

document.querySelector("form").addEventListener("submit", create_post);

const delete_post = async (id) => {
  try {
    await deleteDoc(doc(db, "posts", id));
    get_data();
  } catch (error) {
    console.error("Error deleting document:", error);
  }
};

const edit_post = async (id, title, description) => {
  title = prompt("Enter new title", title);
  description = prompt("Enter new description", description);

  try {
    await setDoc(doc(db, "posts", id), {
      title,
      description,
    });
    get_data();
  } catch (error) {
    console.error("Error editing document:", error);
  }
};

const get_data = async () => {

 const auth = getAuth();
  const currentUser = auth.currentUser;

  const result = document.querySelector(".result");
  result.innerHTML = "";

  try {
    const querySnapshot = await getDocs(collection(db, "posts"));
    querySnapshot.forEach((doc) => {
      const singlePost = doc.data();

      const postCard = document.createElement("div");
      postCard.className = "post";

      const idElement = document.createElement("b");
      idElement.innerText = `ID: ${doc.id}`;
      postCard.appendChild(idElement);

      const h2Element = document.createElement("h2");
      h2Element.innerText = singlePost.title;
      postCard.appendChild(h2Element);

      const pElement = document.createElement("p");
      pElement.innerText = singlePost.description;
      postCard.appendChild(pElement);

      const bElement = document.createElement("b");
      bElement.innerText = moment(singlePost.createdAt).format(
        "MMMM Do YYYY, h:mm:ss a",
      );
      postCard.appendChild(bElement);

      if (currentUser && currentUser.uid === singlePost.uid) {
  const btnContainer = document.createElement("div");

  const editBtn = document.createElement("button");
  editBtn.innerText = "Edit Post";
  editBtn.onclick = () => edit_post(doc.id);
  btnContainer.appendChild(editBtn);

  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Delete Post";
  deleteBtn.onclick = () => delete_post(doc.id);
  btnContainer.appendChild(deleteBtn);

  postCard.appendChild(btnContainer);
}

 result.appendChild(postCard);
    });
  } catch (error) {}
};
get_data();

// authentication

const getCurrentUser = () => {
  try {
    const auth = getAuth();
    onAuthStateChanged(auth, (user) => {
      if (user) {
        document.querySelector(".userEmail").innerText = user.email;
      } else {
        window.location.href = "../login/index.html";
      }
    });
  } catch (error) {
    console.error(error);
  }
};
getCurrentUser();

// logout functionality

document.querySelector(".logout-btn").addEventListener("click", () => {
  const auth = getAuth();

  signOut(auth)
    .then(() => {
      Swal.fire({
        icon: "success",
        title: "Logout successful",
        text: "You have successfully logged out!",
        timer: 2000,
        showConfirmButton: false,
      });

      setTimeout(() => {
        window.location.href = "../login/index.html";
      }, 2000);
    })
    .catch((error) => {
      console.error("Logout error:", error);
    });
});
