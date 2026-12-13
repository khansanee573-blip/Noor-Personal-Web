/* =========================================
   1. PROJECT DATA
   Add or edit projects here in the future.
========================================= */
const projects = [
    {
        name: "Weather Dashboard",
        description: "A responsive weather dashboard with city search, current conditions and weather highlights.",
        image: "images/weather.png",
        technologies: ["HTML", "CSS", "JavaScript"],
        liveLink: "https://khansanee573-blip.github.io/Weather-Dashboard/"
    },
    {
        name: "FinTrack - Expense Tracker",
        description: "A personal finance dashboard for tracking balances, income, expenses and transactions.",
        image: "images/fintrack.png",
        technologies: ["HTML", "CSS", "JavaScript"],
        liveLink: "https://khansanee573-blip.github.io/FinTrack---Expense-Tracker/"
    },
    {
        name: "Hotel Booking",
        description: "A warm, elegant guest stay page with booking details and useful guest information.",
        image: "images/hotel-booking.png",
        technologies: ["HTML", "CSS", "JavaScript"],
        liveLink: "https://khansanee573-blip.github.io/hotel-booking/"
    },
    {
        name: "Quiz App",
        description: "An interactive quiz experience with a start screen, timed challenge and score-based questions.",
        image: "images/quiz-app.png",
        technologies: ["HTML", "CSS", "JavaScript"],
        liveLink: "https://khansanee573-blip.github.io/Quize-App/"
    },
    {
        name: "Recipe Page",
        description: "A clean recipe page layout presenting an omelette recipe and preparation information.",
        image: "images/recipe-page.png",
        technologies: ["HTML", "CSS"],
        liveLink: "https://khansanee573-blip.github.io/recipe-page-main/"
    }
];

/* =========================================
   2. DISPLAY PROJECTS
========================================= */
const projectsContainer = document.querySelector(".projects-container");

function displayProjects() {
    if (!projectsContainer) return;

    projectsContainer.innerHTML = projects.map((project, index) => `
        <article class="project-card reveal">
            <a class="project-image" href="${project.liveLink}" target="_blank" rel="noopener noreferrer" aria-label="Open ${project.name} live website">
                <img src="${project.image}" alt="${project.name} website screenshot" loading="lazy">
            </a>
            <div class="project-content">
                <div class="project-topline">
                    <a class="project-title" href="${project.liveLink}" target="_blank" rel="noopener noreferrer">${project.name}</a>
                    <span class="project-number">${String(index + 1).padStart(2, "0")}</span>
                </div>
                <p class="project-description">${project.description}</p>
                <div class="project-tech">
                    ${project.technologies.map(tech => `<span>${tech}</span>`).join("")}
                </div>
                <div class="project-links">
                    <a class="project-link primary" href="${project.liveLink}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>
                </div>
            </div>
        </article>
    `).join("");

    observeRevealElements();
}

/* =========================================
   3. MOBILE NAVIGATION
========================================= */
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

/* =========================================
   4. DARK / LIGHT THEME
========================================= */
const themeToggle = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("noor-portfolio-theme");

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    if (themeToggle) themeToggle.textContent = "☾";
}

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("light-theme");
        const isLight = document.body.classList.contains("light-theme");
        themeToggle.textContent = isLight ? "☾" : "☀";
        localStorage.setItem("noor-portfolio-theme", isLight ? "light" : "dark");
    });
}

/* =========================================
   5. TYPING ANIMATION
========================================= */
const typingText = document.querySelector(".typing-text");
const roles = ["HTML & CSS", "JavaScript", "Responsive Websites", "Frontend Development"];
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeAnimation() {
    if (!typingText) return;

    const currentRole = roles[roleIndex];
    charIndex += deleting ? -1 : 1;
    typingText.textContent = currentRole.substring(0, charIndex);

    let speed = deleting ? 45 : 90;

    if (!deleting && charIndex === currentRole.length) {
        deleting = true;
        speed = 1200;
    } else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 350;
    }

    window.setTimeout(typeAnimation, speed);
}

if (typingText) typeAnimation();

/* =========================================
   6. SCROLL REVEAL
========================================= */
function observeRevealElements() {
    const revealElements = document.querySelectorAll(".reveal:not(.show)");

    if (!("IntersectionObserver" in window)) {
        revealElements.forEach(element => element.classList.add("show"));
        return;
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                currentObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach(element => observer.observe(element));
}

/* =========================================
   7. ACTIVE NAVIGATION ON SCROLL
========================================= */
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-link");

if ("IntersectionObserver" in window && sections.length && navItems.length) {
    const sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navItems.forEach(link => {
                    link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
                });
            }
        });
    }, { rootMargin: "-35% 0px -55% 0px" });

    sections.forEach(section => sectionObserver.observe(section));
}

/* =========================================
   8. CURRENT YEAR & STARTUP
========================================= */
const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = new Date().getFullYear();

displayProjects();
observeRevealElements();

console.log("Noor's portfolio loaded successfully.");
