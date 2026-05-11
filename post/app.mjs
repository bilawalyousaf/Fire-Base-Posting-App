import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  doc,
  deleteDoc,
  updateDoc, // setDoc ki jagah updateDoc behtar hai
  query,     // Sorting ke liye
  orderBy,   // Sorting ke liye
} from "https://www.gstatic.com/firebasejs/12.12.1/firebase-firestore.js";
// Apni firebase config wali file se auth mangwaya
import { auth } from "../firebase.mjs";

import {
  onAuthStateChanged,
  signOut,
} from "https://www.gstatic.com/firebasejs/12.12.1/firebase-auth.js";

const db = getFirestore();

// create post function
const create_post = async (e) => {
  e.preventDefault();

  const title = document.querySelector("#title").value;
  const description = document.querySelector("#description").value;
  const user = auth.currentUser;

  if (!user) {
    alert("Please login first");
    return;
  }

  // const auth = getAuth();
  // const user = auth.currentUser;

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

// Delete Post
const delete_post = async (id) => {
  if (confirm("Are you sure you want to delete this post?")) {
  try {
    await deleteDoc(doc(db, "posts", id));
    get_data();
  } catch (error) {
    console.error("Error deleting document:", error);
  }
  }
};

// Edit Post
const edit_post = async (id, title, description) => {
  const newTitle = prompt("Enter new title", title);
  const newDescription = prompt("Enter new description", description);

  if (newTitle && newDescription) {
  try {
    await updateDoc(doc(db, "posts", id), {
      title: newTitle,
      description: newDescription,
    });
    get_data();
  } catch (error) {
    console.error("Error editing document:", error);
  }
}
};

// Get Data with Sorting (Newest First)
const get_data = async () => {

//  const auth = getAuth();

const result = document.querySelector(".result");
result.innerHTML = "Loading...";

  const currentUser = auth.currentUser;

  try {
    // FIX: Added query and orderBy to bring new posts to top
    const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));
    const querySnapshot = await getDocs(q);

    result.innerHTML = "";

    querySnapshot.forEach((docSnap) => {
      const singlePost = docSnap.data();

      const postCard = document.createElement("div");
      postCard.className = "post";

      const idElement = document.createElement("b");
      idElement.innerText = `ID: ${docSnap.id}`;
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
  btnContainer.style.marginTop = "10px";

  const editBtn = document.createElement("button");
  editBtn.innerText = "Edit Post";
  // FIX: Passing old values to prompt
  editBtn.onclick = () => edit_post(docSnap.id, singlePost.title, singlePost.description);
  btnContainer.appendChild(editBtn);

  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Delete Post";
  deleteBtn.style.marginLeft = "5px";
  deleteBtn.onclick = () => delete_post(docSnap.id);
  btnContainer.appendChild(deleteBtn);

  postCard.appendChild(btnContainer);
}

 result.appendChild(postCard);
    });
  } catch (error) {
    console.error(error);
  }
};
// get_data();

// authentication

const getCurrentUser = () => {
  try {
    // const auth = getAuth();
    onAuthStateChanged(auth, (user) => {
      if (user) {
        document.querySelector(".userEmail").innerText = user.email;
        get_data(); // Fetch data once auth is confirmed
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
  // const auth = getAuth();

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
