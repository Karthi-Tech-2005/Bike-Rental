/* ==========================================
   RideEase Bike Rental
   booking.js - Part 1
========================================== */

// ==========================================
// DOM Elements
// ==========================================

const navbar = document.querySelector(".navbar");

const topBtn = document.getElementById("topBtn");

const year = document.getElementById("year");

const navLinks = document.querySelectorAll(".nav-link");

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

    } else {

        navbar.style.background =
            "rgba(15,23,42,.88)";

        navbar.style.padding = "15px 0";

        navbar.style.boxShadow = "none";

    }

});

// ==========================================
// Back To Top Button
// ==========================================

window.addEventListener("scroll", () => {

    if (topBtn) {

        topBtn.style.display =
            window.scrollY > 300 ? "flex" : "none";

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
// Navbar State On Page Load
// ==========================================

window.addEventListener("load", () => {

    if (window.scrollY > 80) {

        navbar.style.background = "#0F172A";

        navbar.style.boxShadow =
            "0 10px 25px rgba(0,0,0,.25)";

    }

});

// ==========================================
// Console Log
// ==========================================

console.log("================================");

console.log("RideEase Bike Rental");

console.log("booking.js Part 1 Loaded");

console.log("================================");

/* ==========================================
   RideEase Bike Rental
   booking.js - Part 2
========================================== */

// ==========================================
// Booking Form
// ==========================================

const bookingForm =
document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", function (e) {

        e.preventDefault();

        // Form Fields
        const fullName =
            bookingForm.querySelector("input[type='text']");

        const email =
            bookingForm.querySelector("input[type='email']");

        const mobile =
            bookingForm.querySelector("input[type='tel']");

        const license =
            bookingForm.querySelectorAll("input[type='text']")[1];

        // ==================================
        // Full Name Validation
        // ==================================

        if (!fullName.value.trim()) {

            alert("Please enter your full name.");

            fullName.focus();

            return;

        }

        // ==================================
        // Email Validation
        // ==================================

        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email.value.trim())) {

            alert("Please enter a valid email address.");

            email.focus();

            return;

        }

        // ==================================
        // Mobile Validation
        // ==================================

        const mobileRegex = /^[6-9]\d{9}$/;

        if (!mobileRegex.test(mobile.value.trim())) {

            alert("Please enter a valid 10-digit mobile number.");

            mobile.focus();

            return;

        }

        // ==================================
        // Driving License Validation
        // ==================================

        if (license.value.trim().length < 8) {

            alert("Please enter a valid driving license number.");

            license.focus();

            return;

        }

        console.log("Customer Information Validated");

    });

}

// ==========================================
// Live Input Highlight
// ==========================================

const formInputs =
document.querySelectorAll(
".form-control, .form-select"
);

formInputs.forEach(input => {

    input.addEventListener("focus", () => {

        input.style.borderColor = "#2563EB";

    });

    input.addEventListener("blur", () => {

        input.style.borderColor = "";

    });

});

// ==========================================
// Character Counter
// ==========================================

const specialRequest =
document.querySelector("textarea");

if (specialRequest) {

    specialRequest.addEventListener("input", () => {

        console.log(

            "Characters:",

            specialRequest.value.length

        );

    });

}

// ==========================================
// Console
// ==========================================

console.log("booking.js Part 2 Loaded");

/* ==========================================
   RideEase Bike Rental
   booking.js - Part 3
========================================== */

// ==========================================
// Date Fields
// ==========================================

const pickupDate = document.querySelector(
    "input[type='date']"
);

const returnDate = document.querySelectorAll(
    "input[type='date']"
)[1];

// ==========================================
// Set Today's Date
// ==========================================

if (pickupDate) {

    const today = new Date().toISOString().split("T")[0];

    pickupDate.min = today;

    if (returnDate) {

        returnDate.min = today;

    }

}

// ==========================================
// Validate Rental Dates
// ==========================================

function validateRentalDates() {

    if (!pickupDate || !returnDate) return false;

    const start = new Date(pickupDate.value);

    const end = new Date(returnDate.value);

    if (pickupDate.value === "" ||
        returnDate.value === "") {

        alert("Please select pickup and return dates.");

        return false;

    }

    if (end <= start) {

        alert(
            "Return date must be after the pickup date."
        );

        return false;

    }

    return true;

}

// ==========================================
// Update Return Date Minimum
// ==========================================

if (pickupDate) {

    pickupDate.addEventListener("change", () => {

        returnDate.min = pickupDate.value;

    });

}

// ==========================================
// Price Calculation
// ==========================================

const bikePricePerDay = 999;

const paymentTotal =
document.querySelector(".payment-row.total span:last-child");

function calculateRentalPrice() {

    if (!pickupDate.value || !returnDate.value) return;

    const start = new Date(pickupDate.value);

    const end = new Date(returnDate.value);

    const difference =
        Math.ceil((end - start) / (1000 * 60 * 60 * 24));

    if (difference <= 0) return;

    const bikeRent = difference * bikePricePerDay;

    const helmet = 150;

    const insurance = 250;

    const service = 100;

    const total =
        bikeRent + helmet + insurance + service;

    if (paymentTotal) {

        paymentTotal.textContent =
            "₹" + total.toLocaleString("en-IN");

    }

}

pickupDate?.addEventListener(
    "change",
    calculateRentalPrice
);

returnDate?.addEventListener(
    "change",
    calculateRentalPrice
);

// ==========================================
// Terms & Conditions
// ==========================================

const agreeTerms =
document.getElementById("agreeTerms");

// ==========================================
// Confirm Booking
// ==========================================

const confirmButton =
document.querySelector(".confirm-btn");

if (confirmButton) {

    confirmButton.addEventListener("click", (e) => {

        e.preventDefault();

        if (!validateRentalDates()) {

            return;

        }

        if (!agreeTerms.checked) {

            alert(
                "Please accept the Terms & Conditions."
            );

            return;

        }

        alert(
            "Booking details verified successfully!"
        );

        console.log("Booking Ready");

        // Future:
        // Submit booking to Spring Boot API

    });

}

// ==========================================
// Console
// ==========================================

console.log("booking.js Part 3 Loaded");

/* ==========================================
   RideEase Bike Rental
   booking.js - Part 4
========================================== */

// ==========================================
// Success Notification
// ==========================================

function showSuccess(message) {

    alert(message);

}

// ==========================================
// Loading Animation
// ==========================================

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

    console.log("RideEase Booking Page Loaded");

});

// ==========================================
// Scroll Reveal Animation
// ==========================================

const revealItems = document.querySelectorAll(

    ".booking-card, .summary-card, .payment-card, .terms-card"

);

function revealOnScroll() {

    revealItems.forEach(item => {

        const position = item.getBoundingClientRect().top;

        const triggerPoint = window.innerHeight - 100;

        if (position < triggerPoint) {

            item.classList.add("fade-in");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

window.addEventListener("load", revealOnScroll);

// ==========================================
// Utility Functions
// ==========================================

function resetBookingForm() {

    if (bookingForm) {

        bookingForm.reset();

    }

}

function scrollToTop() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}

// ==========================================
// Spring Boot API Integration Template
// ==========================================

async function submitBooking() {

    /*
    Example:

    const bookingData = {

        fullName: "...",
        email: "...",
        mobile: "...",
        bikeId: 1,
        pickupDate: "...",
        returnDate: "...",
        pickupLocation: "...",
        specialRequest: "..."

    };

    try {

        const response = await fetch(
            "/api/bookings",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(bookingData)
            }
        );

        if (!response.ok) {
            throw new Error("Booking failed");
        }

        const result = await response.json();

        console.log(result);

        showSuccess("Booking Confirmed Successfully!");

        resetBookingForm();

    } catch (error) {

        console.error(error);

        alert("Unable to complete booking.");

    }
    */

}

// ==========================================
// Confirm Booking Integration
// ==========================================

if (confirmButton) {

    confirmButton.addEventListener("click", () => {

        if (agreeTerms.checked &&
            validateRentalDates()) {

            showSuccess(

                "🎉 Booking Confirmed Successfully!"

            );

            // Future:
            // submitBooking();

        }

    });

}

// ==========================================
// Keyboard Shortcut
// Press Escape to Scroll Top
// ==========================================

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        scrollToTop();

    }

});

// ==========================================
// Performance
// ==========================================

window.addEventListener("load", () => {

    console.log(

        "Page Loaded in",

        Math.round(performance.now()),

        "ms"

    );

});

// ==========================================
// Initialize Page
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("Initializing RideEase Booking...");

    // Future:
    // loadBikeDetails();
    // loadUserProfile();

});

// ==========================================
// Footer Log
// ==========================================

console.log("================================");

console.log("RideEase Bike Rental");

console.log("Professional Booking Page");

console.log("Frontend Ready");

console.log("Waiting for Spring Boot Backend");

console.log("================================");