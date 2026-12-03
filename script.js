// ---------- SHOW ONE PAGE AT A TIME ----------
function showPage(pageId) {
  var pages = document.getElementsByClassName("page");
  for (var i = 0; i < pages.length; i++) {
    pages[i].classList.remove("active");
  }
  document.getElementById(pageId).classList.add("active");
  window.scrollTo(0, 0);
  updateNavbar();
}

// ---------- LOGO CLICK GOES TO HOME ----------
function goHome() {
  showPage("home");
}

// ---------- NAVBAR LINKS ----------
function updateNavbar() {
  var nav = document.getElementById("navLinks");
  var user = getCurrentUser();
  if (user) {
    nav.innerHTML = '<a onclick="showPage(\'home\')">Home</a>' +
                    '<a onclick="openDashboard()">Dashboard</a>' +
                    '<a onclick="logout()">Logout (' + safe(user.name) + ')</a>';
  } else {
    nav.innerHTML = '<a onclick="showPage(\'home\')">Home</a>' +
                    '<a onclick="showPage(\'login\')">Sign in</a>' +
                    '<a onclick="showPage(\'register\')">Sign up</a>';
  }
}

// ---------- SMALL HELPER: make text safe to show in HTML ----------
function safe(text) {
  var div = document.createElement("div");
  div.innerText = text;
  return div.innerHTML;
}

// ---------- USERS (saved in the browser with localStorage) ----------
function getUsers() {
  var data = localStorage.getItem("users");
  if (data) {
    return JSON.parse(data);
  }
  // first time: add two sample lecturers so the search has something to show
  var sample = [
    { name: "Kasun Perera", role: "Lecturer", number: "LEC/001", email: "kasun@ruh.ac.lk", password: "123456",
      speciality: "Java, Databases, Web Development", whatsapp: "94771234567", qr: "" },
    { name: "Nimali Silva", role: "Lecturer", number: "LEC/002", email: "nimali@ruh.ac.lk", password: "123456",
      speciality: "Mathematics, Statistics", whatsapp: "94712345678", qr: "" }
  ];
  localStorage.setItem("users", JSON.stringify(sample));
  return sample;
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

// the logged in user (we save the email of the user)
function getCurrentUser() {
  var email = localStorage.getItem("loggedUser");
  if (!email) {
    return null;
  }
  var users = getUsers();
  for (var i = 0; i < users.length; i++) {
    if (users[i].email === email) {
      return users[i];
    }
  }
  return null;
}

// ---------- REGISTER ----------
function registerUser() {
  var name = document.getElementById("regName").value.trim();
  var role = document.getElementById("role").value;
  var number = document.getElementById("regNumber").value.trim();
  var email = document.getElementById("regEmail").value.trim();
  var password = document.getElementById("regPassword").value;
  var confirm = document.getElementById("regConfirm").value;
  var error = document.getElementById("regError");

  if (name === "" || role === "" || number === "" || email === "" || password === "") {
    error.innerText = "Please fill in all the fields.";
    return;
  }
  if (password.length < 6) {
    error.innerText = "Password must have at least 6 characters.";
    return;
  }
  if (password !== confirm) {
    error.innerText = "Passwords do not match.";
    return;
  }

  var users = getUsers();
  for (var i = 0; i < users.length; i++) {
    if (users[i].email === email) {
      error.innerText = "This email is already registered.";
      return;
    }
  }

  users.push({ name: name, role: role, number: number, email: email, password: password,
               speciality: "", whatsapp: "", qr: "" });
  saveUsers(users);

  error.innerText = "";
  alert("Registration successful! Please sign in.");
  showPage("login");
}

// ---------- LOGIN ----------
function loginUser() {
  var email = document.getElementById("loginEmail").value.trim();
  var password = document.getElementById("loginPassword").value;
  var error = document.getElementById("loginError");
  var users = getUsers();

  for (var i = 0; i < users.length; i++) {
    if (users[i].email === email && users[i].password === password) {
      localStorage.setItem("loggedUser", users[i].email);
      error.innerText = "";
      openDashboard();
      return;
    }
  }
  error.innerText = "Wrong email or password.";
}

// ---------- LOGOUT ----------
function logout() {
  localStorage.removeItem("loggedUser");
  showPage("home");
}

// ---------- DASHBOARD (sidebar pages) ----------
function openDashboard() {
  showPage("app");
  showSection("find");
}

function showSection(sectionId) {
  // hide all sections and remove the active look from sidebar links
  var sections = document.getElementsByClassName("section");
  for (var i = 0; i < sections.length; i++) {
    sections[i].classList.remove("active");
  }
  document.getElementById("link-find").classList.remove("active");
  document.getElementById("link-rate").classList.remove("active");
  document.getElementById("link-profile").classList.remove("active");

  // show the chosen one
  document.getElementById(sectionId).classList.add("active");
  document.getElementById("link-" + sectionId).classList.add("active");

  if (sectionId === "find") {
    showTutors();
  }
  if (sectionId === "rate") {
    fillTutorSelect();
  }
  if (sectionId === "profile") {
    loadProfile();
  }
}

// ---------- RATINGS ----------
function getRatings() {
  var data = localStorage.getItem("ratings");
  if (data) {
    return JSON.parse(data);
  }
  return [];
}

// average stars of one tutor (returns text)
function getAverageText(email) {
  var ratings = getRatings();
  var total = 0;
  var count = 0;
  for (var i = 0; i < ratings.length; i++) {
    if (ratings[i].tutor === email) {
      total = total + ratings[i].stars;
      count++;
    }
  }
  if (count === 0) {
    return "No ratings yet";
  }
  return "★ " + (total / count).toFixed(1) + " (" + count + " ratings)";
}

// ---------- FIND TUTORS (search) ----------
function showTutors() {
  var text = document.getElementById("searchBox").value.toLowerCase();
  var users = getUsers();
  var list = document.getElementById("tutorList");
  var html = "";
  var count = 0;

  for (var i = 0; i < users.length; i++) {
    var u = users[i];
    if (u.role !== "Lecturer") {
      continue;
    }
    // search in name and specialities
    var searchable = (u.name + " " + u.speciality).toLowerCase();
    if (searchable.indexOf(text) === -1) {
      continue;
    }
    count++;

    html += '<div class="tutor-card">';
    html += '<h3>' + safe(u.name) + '</h3>';
    html += '<p class="spec">' + (u.speciality ? safe(u.speciality) : "No specialities added yet") + '</p>';
    html += '<p class="rating-text">' + getAverageText(u.email) + '</p>';

    if (u.whatsapp) {
      html += '<a class="btn btn-purple" href="https://wa.me/' + u.whatsapp + '" target="_blank">Chat on WhatsApp</a>';
    }
    if (u.qr) {
      html += '<button class="btn btn-outline" onclick="toggleQR(' + i + ')">Show QR code</button>';
      html += '<div class="qr-box" id="qr' + i + '"><img class="qr-img" src="' + u.qr + '" alt="WhatsApp QR code"></div>';
    }
    if (!u.whatsapp && !u.qr) {
      html += '<p class="small">This tutor has not added contact details yet.</p>';
    }
    html += '</div>';
  }

  if (count === 0) {
    html = '<p class="no-result">No tutors found.</p>';
  }
  list.innerHTML = html;
}

function toggleQR(index) {
  var box = document.getElementById("qr" + index);
  if (box.style.display === "block") {
    box.style.display = "none";
  } else {
    box.style.display = "block";
  }
}

// ---------- RATE A TUTOR ----------
var currentStars = 0;

function fillTutorSelect() {
  var users = getUsers();
  var select = document.getElementById("rateTutor");
  var html = "";
  for (var i = 0; i < users.length; i++) {
    if (users[i].role === "Lecturer") {
      html += '<option value="' + users[i].email + '">' + safe(users[i].name) + '</option>';
    }
  }
  select.innerHTML = html;
  setStars(0);
}

function setStars(n) {
  currentStars = n;
  var stars = document.getElementById("stars").getElementsByTagName("span");
  for (var i = 0; i < stars.length; i++) {
    if (i < n) {
      stars[i].classList.add("on");
    } else {
      stars[i].classList.remove("on");
    }
  }
}

function submitRating() {
  var error = document.getElementById("rateError");
  var tutor = document.getElementById("rateTutor").value;

  if (tutor === "") {
    error.innerText = "There are no tutors to rate yet.";
    return;
  }
  if (currentStars === 0) {
    error.innerText = "Please choose the stars.";
    return;
  }

  var ratings = getRatings();
  ratings.push({
    tutor: tutor,
    stars: currentStars,
    teaching: document.getElementById("rateTeaching").value,
    comm: document.getElementById("rateComm").value,
    feedback: document.getElementById("rateFeedback").value.trim(),
    by: getCurrentUser().email
  });
  localStorage.setItem("ratings", JSON.stringify(ratings));

  error.innerText = "";
  document.getElementById("rateFeedback").value = "";
  setStars(0);
  alert("Thank you for your feedback!");
  showSection("find");
}

// ---------- MY PROFILE (lecturers add speciality, whatsapp, QR) ----------
function loadProfile() {
  var user = getCurrentUser();
  var info = document.getElementById("profileInfo");
  var form = document.getElementById("lecturerForm");

  if (user.role !== "Lecturer") {
    info.innerText = user.name + " (Student) - " + user.email;
    form.style.display = "none";
    return;
  }

  info.innerText = user.name + " (Lecturer) - add your details so students can find you.";
  form.style.display = "block";
  document.getElementById("profSpeciality").value = user.speciality;
  document.getElementById("profWhatsapp").value = user.whatsapp;
  document.getElementById("profError").innerText = "";

  var preview = document.getElementById("profQRPreview");
  if (user.qr) {
    preview.src = user.qr;
    preview.style.display = "block";
  } else {
    preview.style.display = "none";
  }
}

function saveProfile() {
  var file = document.getElementById("profQR").files[0];

  if (file) {
    // read the picture and turn it into text so we can save it
    var reader = new FileReader();
    reader.onload = function () {
      updateProfile(reader.result);
    };
    reader.readAsDataURL(file);
  } else {
    updateProfile(null);
  }
}

function updateProfile(qrData) {
  var speciality = document.getElementById("profSpeciality").value.trim();
  var whatsapp = document.getElementById("profWhatsapp").value.replace(/[^0-9]/g, "");
  var error = document.getElementById("profError");

  // Sri Lankan number 0771234567 -> 94771234567
  if (whatsapp.charAt(0) === "0") {
    whatsapp = "94" + whatsapp.substring(1);
  }

  var users = getUsers();
  var email = localStorage.getItem("loggedUser");
  for (var i = 0; i < users.length; i++) {
    if (users[i].email === email) {
      users[i].speciality = speciality;
      users[i].whatsapp = whatsapp;
      if (qrData) {
        users[i].qr = qrData;
      }
    }
  }
  saveUsers(users);

  error.innerText = "";
  alert("Profile saved!");
  loadProfile();
}

// ---------- WHEN THE PAGE OPENS ----------
if (getCurrentUser()) {
  openDashboard();
} else {
  showPage("home");
}
