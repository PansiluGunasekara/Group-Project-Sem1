// Rating page: stars and submit button.

var chosenStars = 0;

// ---------- COLOUR THE STARS ----------
function rate(value) {
  chosenStars = value;

  for (var i = 1; i <= 5; i++) {
    var star = document.getElementById("star" + i);
    if (i <= value) {
      star.style.color = "gold";
    } else {
      star.style.color = "#b8adad";
    }
  }
}

// ---------- SUBMIT THE RATING ----------
function submitRating() {
  var subject = document.getElementById("course").value;
  var tutor = document.getElementById("tutor").value.trim();
  var quality = document.getElementById("quality").value;
  var communication = document.getElementById("communication").value;
  var feedback = document.getElementById("feedback").value.trim();
  var anonymous = document.getElementById("anonymous").checked;
  var error = document.getElementById("ratingError");
  var success = document.getElementById("ratingSuccess");

  error.innerText = "";
  success.innerText = "";

  if (subject === "") {
    error.innerText = "Please select a subject.";
    return false;
  }
  if (tutor === "") {
    error.innerText = "Please enter the tutor name.";
    return false;
  }
  if (chosenStars === 0) {
    error.innerText = "Please choose a star rating.";
    return false;
  }

  // get the old ratings, add the new one, save again
  var ratings = [];
  var saved = localStorage.getItem("ratings");
  if (saved) {
    ratings = JSON.parse(saved);
  }

  var who = currentUser.name;
  if (anonymous) {
    who = "Anonymous";
  }

  ratings.push({
    subject: subject,
    tutor: tutor,
    stars: chosenStars,
    quality: quality,
    communication: communication,
    feedback: feedback,
    by: who
  });
  localStorage.setItem("ratings", JSON.stringify(ratings));

  // clear the form
  document.getElementById("course").value = "";
  document.getElementById("tutor").value = "";
  document.getElementById("feedback").value = "";
  rate(0);

  success.innerText = "Thank you! Your rating was submitted.";

  // false = do not reload the page
  return false;
}
