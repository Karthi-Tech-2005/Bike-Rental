// Current Year

document.getElementById("year").textContent =
new Date().getFullYear();

// Smooth Scroll

document.querySelectorAll('a[href^="#"]').forEach(link=>{

link.addEventListener("click",function(e){

const target=document.querySelector(this.getAttribute("href"));

if(target){

e.preventDefault();

target.scrollIntoView({

behavior:"smooth"

});

}

});

});

// Welcome Message

console.log("Welcome to RideEase About Page");

// Scroll To Top Button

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
display:none;
cursor:pointer;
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