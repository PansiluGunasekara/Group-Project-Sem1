// ---------- GET ALL USERS ----------
function getUsers() {
  var data = localStorage.getItem("users");
  if (data) {
    return JSON.parse(data);
  }
  return [];
}

// ---------- FIND THE SIGNED IN USER ----------
var users = getUsers();
var loggedEmail = localStorage.getItem("loggedUser");
var userIndex = -1;

for (var i = 0; i < users.length; i++) {
  if (users[i].email === loggedEmail) {
    userIndex = i;
  }
}

// ---------- SHOW THE PROFILE ON THE PAGE ----------
function showProfile() {
  var user = users[userIndex];

  // summary at the top
  document.getElementById("avatar").innerText = user.name.charAt(0).toUpperCase();
  document.getElementById("showName").innerText = user.name;
  document.getElementById("showRole").innerText = user.role + " | " + user.number;
  document.getElementById("showEmail").innerText = user.email;

  // edit form
  document.getElementById("editName").value = user.name;
  document.getElementById("editRole").value = user.role;
  document.getElementById("editSpeciality").value = user.specialty || "";
  document.getElementById("editNumber").value = user.number;
  document.getElementById("editEmail").value = user.email;
  document.getElementById("editAbout").value = user.about || "";
}

// ---------- SAVE CHANGES ----------
function saveProfile() {
  var name = document.getElementById("editName").value.trim();
  var role = document.getElementById("editRole").value;
  var number = document.getElementById("editNumber").value.trim();
  var specialty = document.getElementById("editSpeciality").value.trim();
  var about = document.getElementById("editAbout").value.trim();
  var error = document.getElementById("errorMsg");
  var success = document.getElementById("successMsg");

  error.innerText = "";
  success.innerText = "";

  if (name === "" || number === "") {
    error.innerText = "Name and registration number cannot be empty.";
    return;
  }

  if (role === "Lecturer" && specialty === "") {
    error.innerText = "Lecturers must enter their specialties.";
    return;
  }

  users[userIndex].name = name;
  users[userIndex].role = role;
  users[userIndex].number = number;
  users[userIndex].specialty = specialty;
  users[userIndex].about = about;
  localStorage.setItem("users", JSON.stringify(users));

  showProfile();
  success.innerText = "Profile saved.";
}

// ---------- LOG OUT ----------
function logout() {
  localStorage.removeItem("loggedUser");
  window.location.href = "index.html";
}

// ---------- WHEN THE PAGE OPENS ----------
if (userIndex === -1) {
  // nobody is signed in, go to the sign in page
  window.location.href = "index.html";
} else {
  showProfile();
}
