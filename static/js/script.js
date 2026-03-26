// MOBILE MENU TOGGLE
function toggleMenu() {
    const nav = document.getElementById("nav-links");

    if (nav.classList.contains("active")) {
        nav.classList.remove("active");
    } else {
        nav.classList.add("active");
    }
}


// CLOSE MENU WHEN CLICKING A LINK (better UX)
document.querySelectorAll("#nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("nav-links").classList.remove("active");
    });
});


// CLOSE MENU WHEN CLICKING OUTSIDE (FIXED 🔥)
document.addEventListener("click", function (e) {
    const nav = document.getElementById("nav-links");
    const toggle = document.querySelector(".menu-toggle");

    // ✅ Prevent blocking links
    if (e.target.closest("a")) return;

    if (
        nav &&
        toggle &&
        !nav.contains(e.target) &&
        !toggle.contains(e.target)
    ) {
        nav.classList.remove("active");
    }
});


// NAVBAR SHADOW ON SCROLL
window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        navbar.style.boxShadow = "0 2px 10px rgba(0,0,0,0.5)";
    } else {
        navbar.style.boxShadow = "none";
    }
});


// SCROLL REVEAL (FIXED 🔥)
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
    reveals.forEach(section => {
        const windowHeight = window.innerHeight;
        const elementTop = section.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            section.classList.add("active");
        }
    });
});