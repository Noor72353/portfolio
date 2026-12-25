
// =========================================================
// PORTFOLIO WEBSITE JAVASCRIPT
// =========================================================


// =========================================================
// MOBILE MENU
// =========================================================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navigationLinks = document.querySelectorAll(".nav-links a");

if (menuToggle && navLinks) {

    function closeMenu() {
        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    }

    function openMenu() {
        navLinks.classList.add("active");
        menuToggle.classList.add("active");
        menuToggle.setAttribute("aria-expanded", "true");
    }

    menuToggle.addEventListener("click", function (event) {
        event.stopPropagation();

        if (navLinks.classList.contains("active")) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Close menu when a navigation link is clicked
    navigationLinks.forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

    // Close menu when clicking outside
    document.addEventListener("click", function (event) {
        if (
            navLinks.classList.contains("active") &&
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }
    });

    // Close menu with Escape key
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

}


// =========================================================
// ACTIVE NAVIGATION LINK ON SCROLL
// =========================================================

const sections = document.querySelectorAll("section[id]");

function updateActiveNavigation() {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 150) {
            currentSection = section.getAttribute("id");
        }

    });

    navigationLinks.forEach(function (link) {

        link.classList.remove("active");

        const linkTarget = link.getAttribute("href");

        if (linkTarget === "#" + currentSection) {
            link.classList.add("active");
        }

    });

}

window.addEventListener("scroll", updateActiveNavigation);
window.addEventListener("load", updateActiveNavigation);


// =========================================================
// SCROLL REVEAL ANIMATIONS
// =========================================================

const revealElements = document.querySelectorAll(
    ".education-item, .project-card, .certification-card, " +
    ".work-experience-item, .research-interest, .section-title, " +
    ".contact-content"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(function (element) {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });

} else {

    // Fallback for browsers without IntersectionObserver
    revealElements.forEach(function (element) {
        element.classList.add("visible");
    });

}


// =========================================================
// BACK TO TOP BUTTON
// =========================================================

const backToTopButton = document.querySelector(".back-to-top");

if (backToTopButton) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 400) {
            backToTopButton.classList.add("show");
        } else {
            backToTopButton.classList.remove("show");
        }

    });

    backToTopButton.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// =========================================================
// PAGE LOADER
// =========================================================

function hidePageLoader() {

    const loader = document.querySelector(".page-loader");

    if (loader) {

        loader.classList.add("hidden");

        // Remove loader after transition
        setTimeout(function () {

            if (loader.parentNode) {
                loader.parentNode.removeChild(loader);
            }

        }, 600);

    }

}

// Hide loader when page has fully loaded
window.addEventListener("load", hidePageLoader);

// Fallback in case the load event takes too long
setTimeout(hidePageLoader, 2000);


// =========================================================
// END OF PORTFOLIO JAVASCRIPT
// =========================================================
