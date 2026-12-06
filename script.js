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
    nav.innerHTML = '<a onclick="showPage(\'home\')">Home</a>' +
                    '<a onclick="showPage(\'login\')">Sign in</a>' +
                    '<a onclick="showPage(\'register\')">Sign up</a>';
}

// ---------- USERS (saved in the browser with localStorage) ----------
function getUsers() {
  var data = localStorage.getItem("users");
  if (data) {
    return JSON.parse(data);
  }
  return [];
}

function getLoggedUser() {
  return localStorage.getItem("loggedUser");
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

  if (name === "" || role ==="" || number === "" || email === "" || password === "") {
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
  users.push({ name: name, role: role, number: number, email: email, password: password });
  localStorage.setItem("users", JSON.stringify(users));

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
      localStorage.setItem("loggedUser", users[i].name);
      error.innerText = "";
      openDashboard();
      return;
    }
  }
  error.innerText = "Wrong email or password.";
}

// ---------- WHEN THE PAGE OPENS ----------
showPage("home");

