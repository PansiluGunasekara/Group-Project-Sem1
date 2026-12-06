// ---------- SHOW ONE PAGE AT A TIME ----------
function showPage(pageId) {
  var pages = document.getElementsByClassName("page");
  for (var i = 0; i < pages.length; i++) {
    pages[i].classList.remove("active");
  }
  document.getElementById(pageId).classList.add("active");
  window.scrollTo(0, 0);
}

// ---------- GET ALL USERS (saved in the browser with localStorage) ----------
function getUsers() {
  var data = localStorage.getItem("users");
  if (data) {
    return JSON.parse(data);
  }
  return [];
}

// ---------- SIGN UP ----------
function registerUser() {
  var name = document.getElementById("regName").value.trim();
  var role = document.getElementById("regRole").value;
  var number = document.getElementById("regNumber").value.trim();
  var specialty = document.getElementById("specialties").value.trim();
  var email = document.getElementById("regEmail").value.trim().toLowerCase();
  var password = document.getElementById("regPassword").value;
  var confirm = document.getElementById("regConfirm").value;
  var error = document.getElementById("regError");

  if (name === "" || number === "" || email === "" || password === "") {
    error.innerText = "Please fill in all the fields.";
    return;
  }
  // only lecturers must write their specialties
  if (role === "Lecturer" && specialty === "") {
    error.innerText = "Lecturers must enter their specialties.";
    return;
  }
  if (email.indexOf("@") === -1) {
    error.innerText = "Please enter a valid email.";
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

  // the same email cannot be used twice
  for (var i = 0; i < users.length; i++) {
    if (users[i].email === email) {
      error.innerText = "This email is already registered.";
      return;
    }
  }

  users.push({ name: name, role: role, number: number, email: email, specialty:specialty, password: password, about: "" });
  localStorage.setItem("users", JSON.stringify(users));

  // clear the form
  document.getElementById("regName").value = "";
  document.getElementById("regNumber").value = "";
  document.getElementById("specialties").value = "";
  document.getElementById("regEmail").value = "";
  document.getElementById("regPassword").value = "";
  document.getElementById("regConfirm").value = "";
  error.innerText = "";

  alert("Registration successful! Please sign in.");
  showPage("login");
}

// ---------- SIGN IN ----------
function loginUser() {
  var email = document.getElementById("loginEmail").value.trim().toLowerCase();
  var password = document.getElementById("loginPassword").value;
  var error = document.getElementById("loginError");
  var users = getUsers();

  for (var i = 0; i < users.length; i++) {
    if (users[i].email === email && users[i].password === password) {
      localStorage.setItem("loggedUser", users[i].email);  // remember who is signed in
      window.location.href = "dashboard.html";
      return;
    }
  }
  error.innerText = "Wrong email or password.";
}

// ---------- WHEN THE PAGE OPENS ----------
showPage("home");
