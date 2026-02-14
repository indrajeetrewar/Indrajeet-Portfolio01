// Smooth scrolling for navbar links
document.querySelectorAll("nav ul li a").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();

        const targetId = this.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        targetSection.scrollIntoView({
            behavior: "smooth"
        });
    });
});


// Navbar background change on scroll
window.addEventListener("scroll", function() {
    const nav = document.querySelector("nav");

    if (window.scrollY > 50) {
        nav.style.background = "#020617";
        nav.style.boxShadow = "0 2px 10px rgba(0,0,0,0.5)";
    } else {
        nav.style.background = "transparent";
        nav.style.boxShadow = "none";
    }
});


// Active menu highlight
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.style.color = "white";
        if (link.getAttribute("href") === "#" + current) {
            link.style.color = "#38bdf8";
        }
    });
});


// Simple fade-in animation on scroll
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
});

document.querySelectorAll("section, .card").forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.6s ease";

    observer.observe(el);
});


// Hire Me button click alert
const hireBtn = document.querySelector(".btn");

hireBtn.addEventListener("click", () => {
    console.log("Hire Me button clicked");
});
