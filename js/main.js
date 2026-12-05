
/* ========================================
   AGSUR: ANCESTRAL VOICES
   MAIN JAVASCRIPT
======================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* ========================================
       1. MOBILE NAVIGATION
    ======================================== */

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        // Open and close the mobile navigation
        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

            menuToggle.textContent = isOpen ? "✕" : "☰";

        });

        // Close navigation after selecting a link
        const navigationItems = navLinks.querySelectorAll("a");

        navigationItems.forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation");

                menuToggle.textContent = "☰";

            });

        });

        // Close navigation when clicking outside the menu
        document.addEventListener("click", function (event) {

            const clickedInsideMenu = navLinks.contains(event.target);
            const clickedToggle = menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {

                navLinks.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation");

                menuToggle.textContent = "☰";

            }

        });

        // Close mobile navigation when switching to desktop
        window.addEventListener("resize", function () {

            if (window.innerWidth > 768) {

                navLinks.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation");

                menuToggle.textContent = "☰";

            }

        });

    }


    /* ========================================
       2. ACTIVE NAVIGATION LINK
    ======================================== */

    if (navLinks) {

        const navigationItems = navLinks.querySelectorAll("a");

        const currentPath = window.location.pathname;

        const currentPage = currentPath.split("/").pop() || "index.html";

        navigationItems.forEach(function (link) {

            const linkPath = new URL(link.href).pathname;

            const linkPage = linkPath.split("/").pop() || "index.html";

            // Remove previously assigned active class
            link.classList.remove("active");

            // Assign active class to the current page
            if (linkPage === currentPage) {

                link.classList.add("active");

            }

        });

    }


    /* ========================================
       3. FOOTER COPYRIGHT YEAR
    ======================================== */

    const copyrightYear = document.getElementById("copyrightYear");

    if (copyrightYear) {

        copyrightYear.textContent = new Date().getFullYear();

    }

});
