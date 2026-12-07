/* =====================================
   SEARCH TUTORS
   Hides the lecturer cards that do not
   match the name, email or subject typed
===================================== */

function searchTutors() {

    var searchValue = document
        .getElementById("searchInput")
        .value
        .toLowerCase()
        .trim();

    var cards = document.querySelectorAll(".tutor-card");
    var found = 0;

    cards.forEach(function (card) {

        var name = card.querySelector("h3").textContent.toLowerCase();
        var email = card.getAttribute("data-email").toLowerCase();
        var subjects = card.querySelector(".subjects").textContent.toLowerCase();

        if (name.includes(searchValue) ||
            email.includes(searchValue) ||
            subjects.includes(searchValue)) {

            card.style.display = "";      // show
            found++;

        } else {

            card.style.display = "none";  // hide
        }
    });

    // show or hide the "No tutors found" message
    document.getElementById("noResult").style.display =
        (found === 0) ? "block" : "none";
}


/* =====================================
   LIVE SEARCH + ENTER KEY
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    var input = document.getElementById("searchInput");

    input.addEventListener("input", searchTutors);

    input.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
            searchTutors();
        }
    });
});
