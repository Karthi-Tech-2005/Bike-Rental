// Current Year

document.getElementById("year").textContent =
new Date().getFullYear();

// Contact Form

document
.getElementById("contactForm")
.addEventListener("submit",function(e){

e.preventDefault();

const name=document.getElementById("name").value;

alert(

"Thank you "+name+

"! Your message has been sent."

);

this.reset();

});

// Scroll To Top

const btn=document.createElement("button");

btn.innerHTML="↑";

btn.style.cssText=`
position:fixed;
bottom:20px;
right:20px;
width:45px;
height:45px;
border:none;
border-radius:50%;
background:#ffc107;
font-size:20px;
cursor:pointer;
display:none;
`;

document.body.appendChild(btn);

window.addEventListener("scroll",()=>{

btn.style.display=
window.scrollY>300?"block":"none";

});

btn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

console.log("RideEase Contact Page Loaded");