/* ==========================================
   RideEase Bike Details
   bike-details.js - Part 1
========================================== */

// ==========================================
// DOM Elements
// ==========================================

const mainImage = document.getElementById("mainBikeImage");

const thumbnails = document.querySelectorAll(".thumbnail");

const year = document.getElementById("year");

// ==========================================
// Thumbnail Image Switching
// ==========================================

if (mainImage && thumbnails.length > 0) {

    thumbnails.forEach(thumbnail => {

        thumbnail.addEventListener("click", () => {

            // Change main image
            mainImage.src = thumbnail.src;

            // Remove active class
            thumbnails.forEach(img => {

                img.classList.remove("active-thumb");

            });

            // Add active class
            thumbnail.classList.add("active-thumb");

        });

    });

}

// ==========================================
// Image Zoom Hover Effect
// ==========================================

if (mainImage) {

    mainImage.addEventListener("mouseenter", () => {

        mainImage.style.transform = "scale(1.05)";

        mainImage.style.transition = ".35s";

    });

    mainImage.addEventListener("mouseleave", () => {

        mainImage.style.transform = "scale(1)";

    });

}

// ==========================================
// Current Year
// ==========================================

if (year) {

    year.textContent = new Date().getFullYear();

}

// ==========================================
// Smooth Scroll
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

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
// Page Load Animation
// ==========================================

window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    document.body.style.transition = "opacity .5s ease";

    requestAnimationFrame(() => {

        document.body.style.opacity = "1";

    });

});

// ==========================================
// Console Log
// ==========================================

console.log("================================");

console.log("RideEase Bike Details");

console.log("bike-details.js Part 1 Loaded");

console.log("================================");

/* ==========================================
   RideEase Bike Details
   bike-details.js - Part 2
========================================== */

// ==========================================
// Wishlist Toggle
// ==========================================

const wishlistButton = document.querySelector(
    ".btn-outline-danger"
);

if (wishlistButton) {

    let isWishlisted = false;

    wishlistButton.addEventListener("click", () => {

        isWishlisted = !isWishlisted;

        const icon = wishlistButton.querySelector("i");

        if (isWishlisted) {

            icon.classList.remove("fa-heart");

            icon.classList.add("fa-heart-circle-check");

            wishlistButton.classList.remove("btn-outline-danger");

            wishlistButton.classList.add("btn-danger");

            wishlistButton.innerHTML =
                '<i class="fa-solid fa-heart-circle-check"></i> Added';

        } else {

            wishlistButton.classList.remove("btn-danger");

            wishlistButton.classList.add("btn-outline-danger");

            wishlistButton.innerHTML =
                '<i class="fa-solid fa-heart"></i> Wishlist';

        }

    });

}

// ==========================================
// Share Button
// ==========================================

const shareButton = document.querySelector(
    ".btn-outline-primary"
);

if (shareButton) {

    shareButton.addEventListener("click", async () => {

        const shareData = {

            title: document.title,

            text: "Check out this bike on RideEase!",

            url: window.location.href

        };

        try {

            if (navigator.share) {

                await navigator.share(shareData);

            } else {

                await navigator.clipboard.writeText(window.location.href);

                alert("Bike link copied to clipboard.");

            }

        } catch (error) {

            console.error(error);

        }

    });

}

// ==========================================
// Review Card Animation
// ==========================================

const reviewCards =
document.querySelectorAll(".review-card");

reviewCards.forEach((card, index) => {

    card.style.opacity = "0";

    card.style.transform = "translateY(40px)";

    setTimeout(() => {

        card.style.transition = ".6s ease";

        card.style.opacity = "1";

        card.style.transform = "translateY(0)";

    }, index * 250);

});

// ==========================================
// Scroll Reveal
// ==========================================

const revealItems = document.querySelectorAll(

".bike-info,\
.price-card,\
.specs-list,\
.feature-list,\
.review-card,\
.info-card,\
.policy-list li,\
.bike-card"

);

function revealOnScroll() {

    revealItems.forEach(item => {

        const top = item.getBoundingClientRect().top;

        const visible = window.innerHeight - 100;

        if (top < visible) {

            item.classList.add("fade-up");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

window.addEventListener("load", revealOnScroll);

// ==========================================
// Similar Bike Hover Effect
// ==========================================

const bikeCards = document.querySelectorAll(".bike-card");

bikeCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-10px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0)";

    });

});

// ==========================================
// Console
// ==========================================

console.log("bike-details.js Part 2 Loaded");

/* ==========================================
   RideEase Bike Details
   bike-details.js - Part 3
========================================== */

// ==========================================
// Book Now Button
// ==========================================

const bookButtons = document.querySelectorAll(
    'a[href="booking.html"]'
);

bookButtons.forEach(button => {

    button.addEventListener("click", (event) => {

        event.preventDefault();

        const bikeName =
            document.querySelector(".bike-title")?.textContent.trim();

        const bikePrice =
            document.querySelector(".price-card h3")?.textContent.trim();

        // Store bike details for booking page
        sessionStorage.setItem("selectedBike", bikeName || "");

        sessionStorage.setItem("selectedPrice", bikePrice || "");

        alert("Redirecting to booking page...");

        window.location.href = "booking.html";

    });

});

// ==========================================
// Similar Bike Navigation
// ==========================================

const similarBikeLinks =
document.querySelectorAll(".bike-card a");

similarBikeLinks.forEach(link => {

    link.addEventListener("click", () => {

        console.log("Loading selected bike...");

    });

});

// ==========================================
// FAQ Enhancement
// ==========================================

const faqButtons =
document.querySelectorAll(".accordion-button");

faqButtons.forEach(button => {

    button.addEventListener("click", () => {

        console.log(

            "FAQ:",

            button.innerText

        );

    });

});

// ==========================================
// Utility Functions
// ==========================================

function showMessage(message) {

    alert(message);

}

function formatPrice(price) {

    return new Intl.NumberFormat("en-IN", {

        style: "currency",

        currency: "INR"

    }).format(price);

}

// ==========================================
// Scroll To Top Button
// ==========================================

const scrollButton = document.createElement("button");

scrollButton.innerHTML =
'<i class="fa-solid fa-arrow-up"></i>';

scrollButton.className = "scroll-top-btn";

document.body.appendChild(scrollButton);

scrollButton.style.cssText = `

position:fixed;
bottom:25px;
right:25px;
width:50px;
height:50px;
border:none;
border-radius:50%;
background:#2563EB;
color:#fff;
font-size:18px;
cursor:pointer;
display:none;
z-index:9999;
box-shadow:0 10px 25px rgba(0,0,0,.2);

`;

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        scrollButton.style.display = "block";

    } else {

        scrollButton.style.display = "none";

    }

});

scrollButton.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// ==========================================
// Console
// ==========================================

console.log("bike-details.js Part 3 Loaded");

/* ==========================================
   RideEase Bike Details
   bike-details.js - Part 4
========================================== */

// ==========================================
// API Configuration
// ==========================================

const API_BASE_URL = "/api";

// ==========================================
// Helper Functions
// ==========================================

function getToken() {

    return localStorage.getItem("rideeaseToken");

}

function getHeaders() {

    return {

        "Content-Type": "application/json",

        "Authorization": "Bearer " + getToken()

    };

}

// ==========================================
// Load Bike Details
// ==========================================

async function loadBikeDetails(bikeId) {

    try {

        /*
        const response = await fetch(

            `${API_BASE_URL}/bikes/${bikeId}`,

            {

                headers: getHeaders()

            }

        );

        if (!response.ok) {

            throw new Error("Unable to load bike details.");

        }

        const bike = await response.json();

        console.log(bike);

        // Example:
        // document.querySelector(".bike-title").textContent = bike.name;
        // document.querySelector(".price-card h3").innerHTML =
        // `₹${bike.price} <span>/ Day</span>`;

        */

    }

    catch (error) {

        console.error(error);

    }

}

// ==========================================
// Load Reviews
// ==========================================

async function loadReviews(bikeId) {

    try {

        /*
        const response = await fetch(

            `${API_BASE_URL}/bikes/${bikeId}/reviews`

        );

        const reviews = await response.json();

        console.log(reviews);

        */

    }

    catch (error) {

        console.error(error);

    }

}

// ==========================================
// Wishlist API
// ==========================================

async function addToWishlist(bikeId) {

    try {

        /*
        await fetch(

            `${API_BASE_URL}/wishlist`,

            {

                method:"POST",

                headers:getHeaders(),

                body:JSON.stringify({

                    bikeId:bikeId

                })

            }

        );

        */

        console.log("Wishlist API ready.");

    }

    catch (error) {

        console.error(error);

    }

}

// ==========================================
// Related Bikes
// ==========================================

async function loadRelatedBikes(bikeId) {

    try {

        /*
        const response = await fetch(

            `${API_BASE_URL}/bikes/${bikeId}/related`

        );

        const bikes = await response.json();

        console.log(bikes);

        */

    }

    catch (error) {

        console.error(error);

    }

}

// ==========================================
// Performance Logging
// ==========================================

window.addEventListener("load", () => {

    console.log(

        "Bike Details loaded in",

        Math.round(performance.now()),

        "ms"

    );

});

// ==========================================
// Initialize Page
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("Initializing RideEase Bike Details...");

    // Demo Bike ID
    const bikeId = 1;

    loadBikeDetails(bikeId);

    loadReviews(bikeId);

    loadRelatedBikes(bikeId);

});

// ==========================================
// Footer Log
// ==========================================

console.log("================================");

console.log("RideEase Bike Rental System");

console.log("Bike Details Page Ready");

console.log("Spring Boot Integration Ready");

console.log("================================");