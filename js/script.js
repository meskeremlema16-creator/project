const typingText = document.getElementById("typing-text");
const roles = [
    "Information Systems Student",
    "Aspiring Web Developer",
    "Creative Learner"
];
const motionToggle = document.getElementById("motion-toggle");
const reducedMotionQuery = typeof window.matchMedia === "function"
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;
const prefersReducedMotion = reducedMotionQuery ? reducedMotionQuery.matches : false;

function readPreference(key) {
    try {
        return window.localStorage.getItem(key);
    } catch (error) {
        if (error && error.name === "SecurityError") {
            console.warn("Preference could not be read; using the browser default.", error);
            return null;
        }
        throw error;
    }
}

function savePreference(key, value) {
    try {
        window.localStorage.setItem(key, value);
    } catch (error) {
        if (error && error.name === "SecurityError") {
            console.warn("Preference could not be saved in this browser.", error);
            return;
        }
        throw error;
    }
}

const savedMotion = readPreference("portfolio-motion");
let motionEnabled = savedMotion === "on" || (savedMotion !== "off" && !prefersReducedMotion);
let roleIndex = 0;
let characterIndex = 0;
let deleting = false;
let typingTimer = null;

function runTypingEffect() {
    if (!typingText || !motionEnabled) {
        typingTimer = null;
        return;
    }

    const currentRole = roles[roleIndex];
    characterIndex += deleting ? -1 : 1;
    typingText.textContent = currentRole.substring(0, characterIndex);

    if (characterIndex === currentRole.length) {
        deleting = true;
        typingTimer = window.setTimeout(runTypingEffect, 1300);
        return;
    }

    if (characterIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
    }

    typingTimer = window.setTimeout(runTypingEffect, deleting ? 45 : 85);
}

function startTypingEffect() {
    if (!typingText || typingTimer !== null || !motionEnabled) {
        return;
    }

    roleIndex = 0;
    characterIndex = 0;
    deleting = false;
    runTypingEffect();
}

function stopTypingEffect() {
    if (typingTimer !== null) {
        window.clearTimeout(typingTimer);
        typingTimer = null;
    }

    if (typingText) {
        typingText.textContent = roles[roleIndex];
        characterIndex = roles[roleIndex].length;
        deleting = false;
    }
}

function applyMotion(enabled) {
    motionEnabled = enabled;
    document.documentElement.classList.toggle("motion-enabled", enabled);
    document.documentElement.classList.toggle("motion-disabled", !enabled);
    document.body.classList.toggle("motion-enabled", enabled);
    document.body.classList.toggle("motion-disabled", !enabled);

    if (motionToggle) {
        motionToggle.hidden = false;
        motionToggle.setAttribute("aria-pressed", String(enabled));
        motionToggle.setAttribute("aria-label", enabled ? "Turn animations off" : "Turn animations on");
        motionToggle.setAttribute("title", enabled ? "Turn animations off" : "Turn animations on");
    }

    if (enabled) {
        startTypingEffect();
    } else {
        stopTypingEffect();
    }
}

applyMotion(motionEnabled);

if (motionToggle) {
    motionToggle.addEventListener("click", function () {
        const nextMotionState = !motionEnabled;
        applyMotion(nextMotionState);
        savePreference("portfolio-motion", nextMotionState ? "on" : "off");
    });
}

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {
    menuToggle.addEventListener("click", function () {
        const isOpen = navigation.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
        menuToggle.textContent = isOpen ? "×" : "☰";
    });

    navigation.querySelectorAll(".nav-link").forEach(function (link) {
        link.addEventListener("click", function () {
            navigation.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
            menuToggle.textContent = "☰";
        });
    });
}

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle && themeToggle.querySelector(".theme-icon");

if (themeToggle && themeIcon) {
    function applyTheme(theme) {
        const isLight = theme === "light";
        document.body.classList.toggle("light-theme", isLight);
        themeIcon.dataset.theme = isLight ? "light" : "dark";
        themeToggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
        themeToggle.setAttribute("title", isLight ? "Switch to dark mode" : "Switch to light mode");
    }

    applyTheme(readPreference("portfolio-theme") || "dark");

    themeToggle.addEventListener("click", function () {
        const nextTheme = document.body.classList.contains("light-theme") ? "dark" : "light";
        applyTheme(nextTheme);
        savePreference("portfolio-theme", nextTheme);
    });
}

const projectFilters = document.querySelectorAll(".project-filter");
const projectCards = document.querySelectorAll(".project-card");
const projectFilterStatus = document.getElementById("project-filter-status");

if (projectFilters.length && projectCards.length && projectFilterStatus) {
    function filterProjects(category) {
        let visibleCount = 0;

        projectCards.forEach(function (card) {
            const isVisible = category === "all" || card.dataset.category === category;
            card.hidden = !isVisible;
            if (isVisible) {
                visibleCount += 1;
            }
        });

        projectFilters.forEach(function (filter) {
            filter.setAttribute("aria-pressed", String(filter.dataset.filter === category));
        });

        projectFilterStatus.textContent = "Showing " + visibleCount + " "
            + (visibleCount === 1 ? "project" : "projects");
    }

    projectFilters.forEach(function (filter) {
        filter.addEventListener("click", function () {
            filterProjects(filter.dataset.filter);
        });
    });

    filterProjects("all");
}

const projectDialog = document.getElementById("project-dialog");
const projectDialogTitle = document.getElementById("project-dialog-title");
const projectDialogDescription = document.getElementById("project-dialog-description");
const projectDialogTechnologies = document.getElementById("project-dialog-technologies");
const projectDialogCloseButtons = document.querySelectorAll(
    "#project-dialog-close, #project-dialog-done"
);

if (projectDialog && projectDialogTitle && projectDialogDescription && projectDialogTechnologies) {
    document.querySelectorAll(".project-details-button").forEach(function (button) {
        button.addEventListener("click", function () {
            const card = button.closest(".project-card");
            if (!card) {
                return;
            }

            projectDialogTitle.textContent = card.querySelector("h3").textContent;
            projectDialogDescription.textContent = card.querySelector(".project-info > p").textContent;

            while (projectDialogTechnologies.firstChild) {
                projectDialogTechnologies.removeChild(projectDialogTechnologies.firstChild);
            }

            card.querySelectorAll(".tags span").forEach(function (technology) {
                const tag = document.createElement("span");
                tag.textContent = technology.textContent;
                projectDialogTechnologies.appendChild(tag);
            });

            projectDialog.showModal();
        });
    });

    projectDialogCloseButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            projectDialog.close();
        });
    });

    projectDialog.addEventListener("click", function (event) {
        if (event.target === projectDialog) {
            projectDialog.close();
        }
    });
}

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function updateActiveNavigation() {
    let currentSection = "home";

    sections.forEach(function (section) {
        if (window.scrollY >= section.offsetTop - 130) {
            currentSection = section.id;
        }
    });

    navLinks.forEach(function (link) {
        link.classList.toggle("active", link.getAttribute("href") === "#" + currentSection);
    });
}

window.addEventListener("scroll", updateActiveNavigation, { passive: true });
updateActiveNavigation();

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm && formStatus) {
    const textFields = [
        { field: document.getElementById("name"), label: "Name", minimum: 2 },
        { field: document.getElementById("subject"), label: "Subject", minimum: 3 },
        { field: document.getElementById("message"), label: "Message", minimum: 10 }
    ];

    contactForm.addEventListener("input", function (event) {
        event.target.setCustomValidity("");
        formStatus.textContent = "";
    });

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        textFields.forEach(function (item) {
            const value = item.field.value.trim();
            if (!value) {
                item.field.setCustomValidity("Please enter your " + item.label.toLowerCase() + ".");
            } else if (value.length < item.minimum) {
                item.field.setCustomValidity(item.label + " must be at least "
                    + item.minimum + " characters.");
            } else {
                item.field.setCustomValidity("");
            }
        });

        const emailField = document.getElementById("email");
        emailField.value = emailField.value.trim();

        if (!contactForm.reportValidity()) {
            formStatus.textContent = "Please correct the highlighted fields and try again.";
            return;
        }

        formStatus.textContent = "Thanks, " + document.getElementById("name").value.trim()
            + ". Your details are valid, but this demo form cannot send messages yet. "
            + "Please use the email link on this page to contact me.";
    });
}

const year = document.getElementById("year");
if (year) {
    year.textContent = new Date().getFullYear();
}

const revealTargets = document.querySelectorAll(
    ".hero-copy > *, .hero-visual, #about .section-heading, #about .about-card, " +
    "#skills .section-heading, #skills .skills-subheading, #skills .technical-skill, #skills .professional-skill, " +
    "#projects .section-heading, #projects .project-card, #education .section-heading, #education .education-card, " +
    "#interests .section-heading, #interests .highlight-panel, " +
    "#contact .contact-copy, #contact .contact-form"
);

revealTargets.forEach(function (element, index) {
    element.classList.add("motion-reveal");
    element.style.setProperty("--motion-delay", (index % 5) * 90 + "ms");
});

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("motion-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealTargets.forEach(function (element) {
        revealObserver.observe(element);
    });
} else {
    revealTargets.forEach(function (element) {
        element.classList.add("motion-visible");
    });
}

document.body.classList.add("motion-ready");
