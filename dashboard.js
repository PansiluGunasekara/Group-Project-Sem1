
// Dashboard page interactions.
// The shared navigation, top header and sidebar footer are kept in dashboard.html.

document.addEventListener("DOMContentLoaded", function () {
    // Highlight Dashboard in the existing sidebar navigation.
    const navLinks = document.querySelectorAll(".nav a");
    navLinks.forEach(function (link) {
        link.classList.remove("active");
        if (link.textContent.trim().toLowerCase().includes("dashboard")) {
            link.classList.add("active");
        }
    });

    // Keep the search field useful by filtering dashboard cards and quick links.
    const searchInput = document.querySelector(".search-input");
    if (searchInput) {
        searchInput.addEventListener("input", function () {
            const query = this.value.trim().toLowerCase();
            document.querySelectorAll(".feature-card, .quick-links-card > a, .about-card")
                .forEach(function (item) {
                    item.style.display = item.textContent.toLowerCase().includes(query) ? "" : "none";
                });
        });
    }

    // Notification icon feedback (demo interaction).
    const notification = document.querySelector(".notification");
    if (notification) {
        notification.addEventListener("click", function () {
            alert("You are all caught up! No new notifications.");
        });
    }
});
