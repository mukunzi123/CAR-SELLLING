    
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

// Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyCBvCU8jn_MQH9XDaoG3Pfk4Xr-61ZZkhQ",
  authDomain: "fabien-flims.firebaseapp.com",
  projectId: "fabien-flims",
  storageBucket: "fabien-flims.appspot.com",
  messagingSenderId: "624637679008",
  appId: "1:624637679008:web:feba79bfe196293b0880c5"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

// DOM Elements
const authModal = document.getElementById("authModal");
const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");
const authForm = document.getElementById("authForm");
const toggleAuth = document.getElementById("toggleAuth");
const displayNameInput = document.getElementById("displayName");

// Hide website until login
document.body.style.display = "none";

onAuthStateChanged(auth, (user) => {
  if (user) {
    document.body.style.display = "block";
    authModal.style.display = "none";
  } else {
    document.body.style.display = "none";
    authModal.style.display = "block";
  }
});

// Signup
async function signup(email, password, displayName) {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    await setDoc(doc(db, "users", user.uid), { displayName, email });
    alert("Signup successful!");
    authModal.style.display = "none";
  } catch (err) {
    alert(err.message);
  }
}

// Login
async function login(email, password) {
  try {
    await signInWithEmailAndPassword(auth, email, password);
    alert("Login successful!");
    authModal.style.display = "none";
  } catch (err) {
    alert(err.message);
  }
}

// Logout (optional)
window.logout = async () => signOut(auth);

// Modal Mode
function setMode(mode) {
  const isLogin = mode === "Login";
  document.getElementById("modalTitle").textContent = mode;
  document.getElementById("submitAuth").textContent = mode;
  displayNameInput.style.display = isLogin ? "none" : "block";
  toggleAuth.textContent = isLogin ? "create account" : "Login";
}

// Button Listeners
loginBtn.addEventListener("click", () => setMode("Login"));
signupBtn.addEventListener("click", () => setMode("Signup"));

// Toggle link
toggleAuth.addEventListener("click", (e) => {
  e.preventDefault();
  const isLogin = document.getElementById("modalTitle").textContent === "Login";
  setMode(isLogin ? "Signup" : "Login");
});

// Form submit
authForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const displayName = displayNameInput.value;
  const isSignup = document.getElementById("modalTitle").textContent === "Signup";

  if (isSignup) {
    await signup(email, password, displayName);
  } else {
    await login(email, password);
  }

  authForm.reset();
});





// Function to open video popup
function openVideo(videoSrc) {
    const videoPopup = document.createElement('div');
    videoPopup.classList.add('video-popup');
    videoPopup.innerHTML = `
        <div class="close-btn" onclick="closeVideo()">×</div>
        <video src="${videoSrc}" controls autoplay></video>
    `;
    document.body.appendChild(videoPopup);
    videoPopup.style.display = 'flex';
}
// Function to close video popup
function closeVideo() {
    const videoPopup = document.querySelector('.video-popup');
    if (videoPopup) {
        document.body.removeChild(videoPopup);
    }
}
  function playMovie() {
        window.location.href = "What Happened To Monday 2020.mp4";  // URL ya video
    }

    function downloadMovie() {
        const link = document.createElement('a');
        link.href = "What Happened To Monday 2020.mp4"; // URL ya movie
        link.download = "What Happened To Monday 2020.mp4"; // Izina yo kuzikira
        link.click();
    }
   
function downloadMovie() {
    fetch("movies/best life (3).mp4")
        .then(response => response.blob())
        .then(blob => {
            const fileURL = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = fileURL;
            a.download = "BLACK FOX COMANDO.mp4"; // Izina yo kuzikira
            document.body.appendChild(a);
            a.click();
            a.remove();
        })
        .catch(err => alert("Error downloading file"));
}
async function downloadMovie() {
    try {

        const fileUrl = "movies/What Happened To Monday 2020.mp4"; 
        const response = await fetch(fileUrl);
        if (!response.ok) throw new Error("File not found");

        const blob = await response.blob();
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "BABY JOHN B.mp4"; //
        a.click();
    } catch (e) {
        alert("DOWNLOAD FAILED — File not found or blocked");
    }
}
function sendComment() {
    let comment = document.getElementById("commentInput").value;
    
    if (comment.trim() === "") {
        alert("Plase enter your comment!");
        return;
    }
    
    let commentBox = document.createElement("p");
    commentBox.textContent = comment;
    commentBox.style =
        "background:#f1f1f1;padding:10px;border-radius:6px;margin-top:5px;font-size:16px;";
    
    document.getElementById("commentList").appendChild(commentBox);
    document.getElementById("commentInput").value = ""; // gusiba ubusanzwe
}




