
// GET REGISTERED LECTURERS FROM LOCAL STORAGE

function getTutors() {

    let tutors = JSON.parse(localStorage.getItem("tutors")) || [];

    return tutors;
}


// DISPLAY TUTORS

function displayTutors(tutors) {

    const tutorList = document.getElementById("tutorList");

    tutorList.innerHTML = "";

    if (tutors.length === 0) {

        tutorList.innerHTML = "<p>No tutors found.</p>";

        return;
    }

    tutors.forEach(function(tutor) {

        let initials = tutor.name
            .split(" ")
            .map(word => word[0])
            .join("")
            .toUpperCase();

        let card = document.createElement("div");

        card.className = "tutor-card";

        card.innerHTML = `
        
            <div class="tutor-header">

                <div class="avatar">${initials}</div>

                <div class="tutor-info">
                    <h3>${tutor.name}</h3>
                    <p>${tutor.university}</p>
                </div>

            </div>

            <div class="no-rating">
                No ratings yet
            </div>

            <div class="subjects">

                ${tutor.subjects.map(subject =>
                    `<span class="subject-tag">${subject}</span>`
                ).join("")}

            </div>

            <div class="card-footer">

                <a href="#" class="profile-btn">
                    View Profile
                </a>

                <a href="https://wa.me/${tutor.whatsapp}"
                   target="_blank"
                   class="whatsapp-btn">

                    Chat on WhatsApp

                </a>

            </div>
        
        `;

        tutorList.appendChild(card);

    });

}


// SEARCH TUTORS

function searchTutors() {

    let searchValue = document
        .getElementById("searchInput")
        .value
        .toLowerCase()
        .trim();

    let tutors = getTutors();

    let filteredTutors = tutors.filter(function(tutor) {

        let name = tutor.name.toLowerCase();

        let university = tutor.university.toLowerCase();

        let subjects = tutor.subjects.join(" ").toLowerCase();

        return name.includes(searchValue) ||
               university.includes(searchValue) ||
               subjects.includes(searchValue);

    });

    displayTutors(filteredTutors);

}


// LOAD TUTORS WHEN PAGE OPENS

document.addEventListener("DOMContentLoaded", function() {

    displayTutors(getTutors());

});
