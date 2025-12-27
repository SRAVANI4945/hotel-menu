import { db } from "./firebase.js";
import {
  collection,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const menuDiv = document.getElementById("menu");

window.loadMenu = () => {
  menuDiv.innerHTML = "";
};

onSnapshot(collection(db, "menu"), (snapshot) => {
  menuDiv.innerHTML = "";

  const lang = document.getElementById("lang").value;

  snapshot.forEach((doc) => {
    const data = doc.data();
    if (!data.available) return;

    const div = document.createElement("div");
    const name = data.language?.[lang] || data.item_name;

    div.innerHTML = `
      <h3>${name}</h3>
      <p>₹${data.price}</p>
      <p>${data.offer || ""}</p>
      <hr>
    `;

    menuDiv.appendChild(div);
  });
});
