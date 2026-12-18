/* ==========================================
   RideEase Bike Rental
   services.js
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    console.log("RideEase Services Page Loaded");

    // ==========================
    // Current Year
    // ==========================

    const year = document.getElementById("year");

    if (year) {

        year.textContent = new Date().getFullYear();

    }

});

/* ==========================================
   Smooth Scroll
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(e){

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            e.preventDefault();

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

/* ==========================================
   Service Card Hover Animation
========================================== */

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-10px)";

        card.style.transition = "0.3s";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0)";

    });

});

/* ==========================================
   Scroll Reveal Animation
========================================== */

const revealElements = document.querySelectorAll(

    ".card, .col-md-3, h2"

);

function revealOnScroll(){

    revealElements.forEach(element => {

        const top = element.getBoundingClientRect().top;

        const visible = window.innerHeight - 100;

        if(top < visible){

            element.style.opacity = "1";

            element.style.transform = "translateY(0)";

        }

    });

}

revealElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform = "translateY(40px)";

    element.style.transition = "all 0.6s ease";

});

window.addEventListener("scroll", revealOnScroll);

window.addEventListener("load", revealOnScroll);

/* ==========================================
   Scroll To Top Button
========================================== */

const topButton = document.createElement("button");

topButton.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';

topButton.style.cssText = `
position:fixed;
bottom:20px;
right:20px;
width:50px;
height:50px;
border:none;
border-radius:50%;
background:#ffc107;
color:#000;
font-size:20px;
cursor:pointer;
display:none;
box-shadow:0 5px 15px rgba(0,0,0,.2);
z-index:1000;
transition:.3s;
`;

document.body.appendChild(topButton);

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){

        topButton.style.display = "block";

    }else{

        topButton.style.display = "none";

    }

});

topButton.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

/* ==========================================
   Hero Button Animation
========================================== */

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "scale(1.05)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "scale(1)";

    });

});

/* ==========================================
   Welcome Message
========================================== */

setTimeout(() => {

    console.log("Welcome to RideEase Services!");

},1000);

/* ==========================================
   Console
========================================== */

console.log("services.js Loaded Successfully");