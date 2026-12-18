/* ==========================================
   RideEase Bike Rental
   bikes.js - Part 1
========================================== */

// ==========================================
// DOM Elements
// ==========================================

const navbar = document.querySelector(".navbar");

const topBtn = document.getElementById("topBtn");

const navLinks = document.querySelectorAll(".nav-link");

const year = document.getElementById("year");

// ==========================================
// Current Year
// ==========================================

if (year) {

    year.textContent = new Date().getFullYear();

}

// ==========================================
// Sticky Navbar
// ==========================================

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        navbar.style.background = "#0F172A";

        navbar.style.padding = "12px 0";

        navbar.style.boxShadow =
            "0 10px 25px rgba(0,0,0,.25)";

    }

    else {

        navbar.style.background =
            "rgba(15,23,42,.85)";

        navbar.style.padding = "15px 0";

        navbar.style.boxShadow = "none";

    }

});

// ==========================================
// Back To Top Button
// ==========================================

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "flex";

    }

    else {

        topBtn.style.display = "none";

    }

});

if (topBtn) {

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

// ==========================================
// Smooth Scroll
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (!target) return;

        e.preventDefault();

        target.scrollIntoView({

            behavior: "smooth"

        });

    });

});

// ==========================================
// Active Navigation
// ==========================================

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item => {

            item.classList.remove("active");

        });

        this.classList.add("active");

    });

});

// ==========================================
// Navbar State On Load
// ==========================================

window.addEventListener("load", () => {

    if (window.scrollY > 80) {

        navbar.style.background = "#0F172A";

        navbar.style.boxShadow =
            "0 10px 25px rgba(0,0,0,.25)";

    }

});

// ==========================================
// Console
// ==========================================

console.log("================================");

console.log("RideEase Bike Rental");

console.log("bikes.js Part 1 Loaded");

console.log("================================");

/* ==========================================
   RideEase Bike Rental
   bikes.js - Part 2
========================================== */

// ==========================================
// Wishlist Button
// ==========================================

const wishlistButtons =
document.querySelectorAll(".wishlist-btn");

wishlistButtons.forEach(button => {

    button.addEventListener("click", () => {

        const icon = button.querySelector("i");

        if (icon.classList.contains("fa-regular")) {

            icon.classList.remove("fa-regular");
            icon.classList.add("fa-solid");

            button.style.background = "#EF4444";
            button.style.color = "#FFFFFF";

        } else {

            icon.classList.remove("fa-solid");
            icon.classList.add("fa-regular");

            button.style.background = "#FFFFFF";
            button.style.color = "#EF4444";

        }

    });

});

// ==========================================
// Bike Card Hover Effect
// ==========================================

const bikeCards =
document.querySelectorAll(".bike-card");

bikeCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-10px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0)";

    });

});

// ==========================================
// Search Button
// ==========================================

const searchButton =
document.querySelector(".filter-box .btn");

if (searchButton) {

    searchButton.addEventListener("click", (e) => {

        e.preventDefault();

        const location =
        document.querySelector(
        ".filter-box input[type='text']"
        );

        if (!location.value.trim()) {

            alert("Please enter a pickup location.");

            location.focus();

            return;

        }

        alert("Searching available bikes...");

        // Future Spring Boot API Call
        // fetch('/api/bikes?...')

    });

}

// ==========================================
// Filter Change Events
// ==========================================

const filters =
document.querySelectorAll(".filter-box select");

filters.forEach(filter => {

    filter.addEventListener("change", () => {

        console.log(

            filter.previousElementSibling.innerText +

            " : " +

            filter.value

        );

        // Future:
        // Apply filters dynamically

    });

});

// ==========================================
// Rent Now Buttons
// ==========================================

const rentButtons =
document.querySelectorAll(".price-row .btn");

rentButtons.forEach(button => {

    button.addEventListener("click", () => {

        console.log("Redirecting to Booking Page...");

        // Future:
        // window.location.href = "booking.html";

    });

});

// ==========================================
// Console
// ==========================================

console.log("bikes.js Part 2 Loaded");

/* ==========================================
   RideEase Bike Rental
   bikes.js - Part 3
========================================== */

// ==========================================
// Scroll Reveal Animation
// ==========================================

const revealElements = document.querySelectorAll(
    ".bike-card, .feature-card, .cta-section, .accordion-item"
);

function revealOnScroll() {

    revealElements.forEach(element => {

        const top = element.getBoundingClientRect().top;

        const trigger = window.innerHeight - 100;

        if (top < trigger) {

            element.classList.add("fade-in");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

window.addEventListener("load", revealOnScroll);

// ==========================================
// CTA Button Animation
// ==========================================

const ctaButton =
document.querySelector(".cta-section .btn");

if (ctaButton) {

    ctaButton.addEventListener("mouseenter", () => {

        ctaButton.style.transform =
            "scale(1.05)";

    });

    ctaButton.addEventListener("mouseleave", () => {

        ctaButton.style.transform =
            "scale(1)";

    });

}

// ==========================================
// FAQ Interaction
// ==========================================

const faqButtons =
document.querySelectorAll(".accordion-button");

faqButtons.forEach(button => {

    button.addEventListener("click", () => {

        console.log(

            "FAQ Opened:",

            button.innerText

        );

    });

});

// ==========================================
// Pagination
// ==========================================

const pages =
document.querySelectorAll(".pagination .page-link");

pages.forEach(page => {

    page.addEventListener("click", function (e) {

        e.preventDefault();

        document
            .querySelectorAll(".pagination .page-item")
            .forEach(item => {

                item.classList.remove("active");

            });

        const parent = this.parentElement;

        if (!parent.classList.contains("disabled")) {

            parent.classList.add("active");

        }

        console.log(

            "Page:",

            this.innerText

        );

        // Future:
        // Load bikes for selected page

    });

});

// ==========================================
// Hover Effect for Feature Cards
// ==========================================

const featureCards =
document.querySelectorAll(".feature-card");

featureCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform =
            "translateY(-10px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "translateY(0)";

    });

});

// ==========================================
// Console
// ==========================================

console.log("bikes.js Part 3 Loaded");

/* ==========================================
   RideEase Bike Rental
   bikes.js - Part 4
========================================== */

// ==========================================
// Loading Animation
// ==========================================

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

    console.log("RideEase Bikes Page Loaded");

});

// ==========================================
// Bike Image Hover Effect
// ==========================================

const bikeImages =
document.querySelectorAll(".bike-image img");

bikeImages.forEach(image => {

    image.addEventListener("mouseenter", () => {

        image.style.transform = "scale(1.08)";

    });

    image.addEventListener("mouseleave", () => {

        image.style.transform = "scale(1)";

    });

});

// ==========================================
// Keyboard Shortcut
// Press '/' to focus search box
// ==========================================

document.addEventListener("keydown", (event) => {

    if (event.key === "/") {

        event.preventDefault();

        const searchInput =
        document.querySelector(".filter-box input");

        if (searchInput) {

            searchInput.focus();

        }

    }

});

// ==========================================
// Utility Functions
// ==========================================

function scrollTopPage() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}

function showNotification(message) {

    alert(message);

}

// ==========================================
// Window Resize
// ==========================================

window.addEventListener("resize", () => {

    console.log(

        "Window Width:",

        window.innerWidth

    );

});

// ==========================================
// Page Visibility
// ==========================================

document.addEventListener("visibilitychange", () => {

    if (document.hidden) {

        console.log("User left Bikes page");

    } else {

        console.log("User returned to Bikes page");

    }

});

// ==========================================
// Performance
// ==========================================

window.addEventListener("load", () => {

    const loadTime = performance.now();

    console.log(

        "Page Loaded in",

        Math.round(loadTime),

        "ms"

    );

});

// ==========================================
// Spring Boot API Placeholder
// ==========================================

async function loadBikes() {

    // Example for future backend integration

    /*
    try {

        const response =
        await fetch("/api/bikes");

        const bikes =
        await response.json();

        console.log(bikes);

        // Render bikes dynamically

    }

    catch(error){

        console.error(error);

    }
    */

}

// ==========================================
// Initialize Page
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("Initializing RideEase...");

    // Future:
    // loadBikes();

});

// ==========================================
// Footer
// ==========================================

console.log("================================");

console.log("RideEase Bike Rental");

console.log("Professional Bikes Page");

console.log("Frontend Ready");

console.log("Waiting for Spring Boot Backend");

console.log("================================");