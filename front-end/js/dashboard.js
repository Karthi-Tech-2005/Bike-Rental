/* ==========================================
   RideEase Dashboard
   dashboard.js - Part 1
========================================== */

// ==========================================
// DOM Elements
// ==========================================

const sidebar = document.querySelector(".sidebar");

const menuToggle = document.getElementById("menuToggle");

const topbar = document.querySelector(".topbar");

const year = document.getElementById("year");

// ==========================================
// Sidebar Toggle
// ==========================================

if (menuToggle) {

    menuToggle.addEventListener("click", () => {

        sidebar.classList.toggle("active");

    });

}

// ==========================================
// Current Year
// ==========================================

if (year) {

    year.textContent = new Date().getFullYear();

}

// ==========================================
// Sticky Topbar
// ==========================================

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        topbar.style.boxShadow =
            "0 12px 25px rgba(0,0,0,.12)";

    } else {

        topbar.style.boxShadow =
            "0 8px 20px rgba(0,0,0,.05)";

    }

});

// ==========================================
// Smooth Scroll
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

        const target =
            document.querySelector(this.getAttribute("href"));

        if (!target) return;

        e.preventDefault();

        target.scrollIntoView({

            behavior: "smooth"

        });

    });

});

// ==========================================
// Close Sidebar on Mobile
// ==========================================

document.querySelectorAll(".sidebar a").forEach(link => {

    link.addEventListener("click", () => {

        if (window.innerWidth < 992) {

            sidebar.classList.remove("active");

        }

    });

});

// ==========================================
// Resize Handler
// ==========================================

window.addEventListener("resize", () => {

    if (window.innerWidth >= 992) {

        sidebar.classList.remove("active");

    }

});

// ==========================================
// Initial Load
// ==========================================

window.addEventListener("load", () => {

    console.log("RideEase Dashboard Loaded");

});

// ==========================================
// Console
// ==========================================

console.log("================================");

console.log("RideEase Bike Rental");

console.log("dashboard.js Part 1 Loaded");

console.log("================================");

/* ==========================================
   RideEase Dashboard
   dashboard.js - Part 2
========================================== */

// ==========================================
// Dashboard Statistics Counter
// ==========================================

const counters = document.querySelectorAll(".card-content h3");

function animateCounter(counter) {

    const target = parseInt(counter.innerText);

    let current = 0;

    const increment = Math.ceil(target / 50);

    const timer = setInterval(() => {

        current += increment;

        if (current >= target) {

            counter.innerText = target;

            clearInterval(timer);

        } else {

            counter.innerText = current;

        }

    }, 30);

}

window.addEventListener("load", () => {

    counters.forEach(counter => {

        animateCounter(counter);

    });

});

// ==========================================
// Welcome Banner Animation
// ==========================================

const welcomeBanner =
document.querySelector(".welcome-banner");

if (welcomeBanner) {

    welcomeBanner.style.opacity = "0";

    welcomeBanner.style.transform = "translateY(40px)";

    window.addEventListener("load", () => {

        setTimeout(() => {

            welcomeBanner.style.transition = "all .8s ease";

            welcomeBanner.style.opacity = "1";

            welcomeBanner.style.transform = "translateY(0)";

        }, 300);

    });

}

// ==========================================
// Notification Button
// ==========================================

const notificationBtn =
document.querySelector(".notification-btn");

if (notificationBtn) {

    notificationBtn.addEventListener("click", () => {

        alert("You have 3 new notifications.");

    });

}

// ==========================================
// Dashboard Card Hover Effects
// ==========================================

const dashboardCards =
document.querySelectorAll(

    ".dashboard-card, .profile-card, .quick-actions"

);

dashboardCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-8px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0)";

    });

});

// ==========================================
// Offer Banner Animation
// ==========================================

const offerBanner =
document.querySelector(".offer-banner");

if (offerBanner) {

    offerBanner.addEventListener("mouseenter", () => {

        offerBanner.style.transform = "scale(1.02)";

    });

    offerBanner.addEventListener("mouseleave", () => {

        offerBanner.style.transform = "scale(1)";

    });

}

// ==========================================
// Console
// ==========================================

console.log("dashboard.js Part 2 Loaded");

/* ==========================================
   RideEase Dashboard
   dashboard.js - Part 3
========================================== */

// ==========================================
// Dark Mode Toggle
// ==========================================

const darkModeSwitch = document.querySelector(
    ".form-switch input"
);

if (darkModeSwitch) {

    darkModeSwitch.addEventListener("change", () => {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {

            localStorage.setItem("dashboardTheme", "dark");

        } else {

            localStorage.setItem("dashboardTheme", "light");

        }

    });

}

// ==========================================
// Load Saved Theme
// ==========================================

window.addEventListener("load", () => {

    const savedTheme = localStorage.getItem("dashboardTheme");

    if (savedTheme === "dark") {

        document.body.classList.add("dark-mode");

        if (darkModeSwitch) {

            darkModeSwitch.checked = true;

        }

    }

});

// ==========================================
// Logout Confirmation
// ==========================================

const logoutLinks = document.querySelectorAll(
    'a[href="login.html"]'
);

logoutLinks.forEach(link => {

    link.addEventListener("click", function (e) {

        const confirmLogout = confirm(

            "Are you sure you want to logout?"

        );

        if (!confirmLogout) {

            e.preventDefault();

        }

    });

});

// ==========================================
// Profile Image Animation
// ==========================================

const profileImage =
document.querySelector(".profile-img");

if (profileImage) {

    profileImage.addEventListener("mouseenter", () => {

        profileImage.style.transform = "scale(1.1)";

        profileImage.style.transition = ".3s";

    });

    profileImage.addEventListener("mouseleave", () => {

        profileImage.style.transform = "scale(1)";

    });

}

// ==========================================
// Scroll Reveal Animation
// ==========================================

const revealElements = document.querySelectorAll(

    ".dashboard-card,\
     .profile-card,\
     .quick-actions,\
     .offer-banner,\
     .dashboard-table,\
     .notification-card,\
     .wishlist-card,\
     .recommended-card,\
     .settings-card,\
     .timeline-card"

);

function revealOnScroll() {

    revealElements.forEach(element => {

        const top = element.getBoundingClientRect().top;

        const trigger = window.innerHeight - 100;

        if (top < trigger) {

            element.classList.add("fade-up");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

window.addEventListener("load", revealOnScroll);

// ==========================================
// Welcome Text Animation
// ==========================================

const welcomeTitle =
document.querySelector(".welcome-banner h2");

if (welcomeTitle) {

    welcomeTitle.style.opacity = "0";

    setTimeout(() => {

        welcomeTitle.style.transition = "1s";

        welcomeTitle.style.opacity = "1";

    }, 500);

}

// ==========================================
// Console
// ==========================================

console.log("dashboard.js Part 3 Loaded");

/* ==========================================
   RideEase Dashboard
   dashboard.js - Part 4
========================================== */

// ==========================================
// Utility Functions
// ==========================================

function showToast(message) {

    alert(message);

}

function formatCurrency(amount) {

    return new Intl.NumberFormat("en-IN", {

        style: "currency",

        currency: "INR"

    }).format(amount);

}

// ==========================================
// Spring Boot API Template
// ==========================================

const API_BASE_URL = "/api";

// ==========================================
// Load User Profile
// ==========================================

async function loadUserProfile() {

    try {

        /*
        const response = await fetch(
            `${API_BASE_URL}/users/profile`,
            {
                headers: {
                    Authorization:
                        "Bearer " + localStorage.getItem("rideeaseToken")
                }
            }
        );

        if (!response.ok) {

            throw new Error("Unable to load profile");

        }

        const user = await response.json();

        console.log(user);

        document.querySelector(".profile-card h3").textContent =
            user.fullName;

        */

    }

    catch (error) {

        console.error(error);

    }

}

// ==========================================
// Load Dashboard Statistics
// ==========================================

async function loadDashboardStats() {

    try {

        /*
        const response = await fetch(
            `${API_BASE_URL}/dashboard`,
            {
                headers: {
                    Authorization:
                        "Bearer " + localStorage.getItem("rideeaseToken")
                }
            }
        );

        const stats = await response.json();

        console.log(stats);

        */

    }

    catch (error) {

        console.error(error);

    }

}

// ==========================================
// Load Notifications
// ==========================================

async function loadNotifications() {

    try {

        /*
        const response = await fetch(
            `${API_BASE_URL}/notifications`,
            {
                headers: {
                    Authorization:
                        "Bearer " + localStorage.getItem("rideeaseToken")
                }
            }
        );

        const notifications =
            await response.json();

        console.log(notifications);

        */

    }

    catch (error) {

        console.error(error);

    }

}

// ==========================================
// Refresh Dashboard
// ==========================================

function refreshDashboard() {

    console.log("Refreshing dashboard...");

    loadUserProfile();

    loadDashboardStats();

    loadNotifications();

}

// ==========================================
// Window Focus
// ==========================================

window.addEventListener("focus", () => {

    console.log("Dashboard Active");

});

// ==========================================
// Performance
// ==========================================

window.addEventListener("load", () => {

    console.log(

        "Dashboard Loaded in",

        Math.round(performance.now()),

        "ms"

    );

});

// ==========================================
// Initialize Dashboard
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("Initializing RideEase Dashboard...");

    refreshDashboard();

});

// ==========================================
// Footer
// ==========================================

console.log("================================");

console.log("RideEase Bike Rental");

console.log("Professional Dashboard");

console.log("Frontend Ready");

console.log("Waiting for Spring Boot Backend");

console.log("================================");