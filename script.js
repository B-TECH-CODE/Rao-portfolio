// ===== TYPING ANIMATION =====
const typingText = document.getElementById("typing");
const words = ["Web Developer", "Frontend Developer", "UI Designer", "Problem Solver"];
let wordIndex = 0, charIndex = 0, deleting = false;

function typeEffect() {
    const word = words[wordIndex];
    charIndex += deleting ? -1 : 1;
    typingText.textContent = word.substring(0, charIndex);
    let delay = 100;

    if (charIndex === word.length) {
        deleting = true;
        delay = 1000;
    } else if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
    }
    setTimeout(typeEffect, delay);
}
typeEffect();

// ===== DARK / LIGHT MODE =====
const themeBtn = document.getElementById("theme-btn");
themeBtn.addEventListener("click", () => {
    const light = document.body.classList.toggle("light-mode");
    themeBtn.textContent = light ? "☀️" : "🌙";
});

// ===== SCROLL ANIMATION =====
const sections = document.querySelectorAll("section");
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target);
        }
    });
});

sections.forEach(section => {
    section.style.opacity = "0";
    section.style.transform = "translateY(50px)";
    section.style.transition = "0.8s ease";
    observer.observe(section);
});

// ===== ACTIVE NAVIGATION =====
const navLinks = document.querySelectorAll(".navbar a");

function setActiveLink() {
    let current = "";
    sections.forEach(section => {
        if (scrollY >= section.offsetTop - 150) current = section.id;
    });
    navLinks.forEach(link => {
        link.style.color = link.getAttribute("href") === "#" + current ? "#00ff88" : "";
    });
}
window.addEventListener("scroll", setActiveLink);
setActiveLink();

// ===== BUTTON GLOW =====
document.querySelectorAll(".btn").forEach(button => {
    button.addEventListener("mouseenter", () => button.style.boxShadow = "0 0 20px white");
    button.addEventListener("mouseleave", () => button.style.boxShadow = "");
});
