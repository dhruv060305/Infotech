const toggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

toggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    // Toggle hamburger → close icon
    toggle.innerHTML = navLinks.classList.contains("active") ? "✖" : "☰";
});
