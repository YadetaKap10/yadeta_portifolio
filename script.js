
// ===== NAVIGATION ACTIVE LINK =====

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});


// ===== SCROLL REVEAL ANIMATION =====

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.15
});

sections.forEach(function(section) {

    section.classList.add("hidden");

    observer.observe(section);

});


// ===== FOOTER YEAR =====

const year = new Date().getFullYear();

const footer = document.querySelector("footer p");

if (footer) {
    footer.innerHTML = `&copy; ${year} Yadeta Kapitano. All Rights Reserved.`;
}
