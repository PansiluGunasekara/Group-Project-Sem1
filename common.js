// Shared code for dashboard, schedule, tutors and rating pages.

// ---------- FIND THE SIGNED IN USER ----------
var allUsers = [];
var savedUsers = localStorage.getItem("users");
if (savedUsers) {
  allUsers = JSON.parse(savedUsers);
}

var loggedEmail = localStorage.getItem("loggedUser");
var currentUser = null;

for (var i = 0; i < allUsers.length; i++) {
  if (allUsers[i].email === loggedEmail) {
    currentUser = allUsers[i];
  }
}

if (currentUser === null) {
  // nobody is signed in, go to the home page
  window.location.href = "index.html";
} else {
  // show the real name at the top of the page
  var nameBox = document.getElementById("userName");
  if (nameBox) {
    nameBox.innerText = currentUser.name;
  }
}