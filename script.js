// typing effect
var typed = new Typed("#typing", { 
strings: ["DeadlyAnurag", "Creative Developer", "Website Creator"],
typeSpeed: 60,
backSpeed: 30,
backDelay: 1500,
loop: true
});

// active navbar on scroll
let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll(".nav-links a"); // FIXED

window.addEventListener("scroll", () => {

let scrollY = window.pageYOffset;

sections.forEach(sec => {

let sectionHeight = sec.offsetHeight;
let sectionTop = sec.offsetTop - 150;
let sectionId = sec.getAttribute("id");

if(scrollY >= sectionTop && scrollY < sectionTop + sectionHeight){

navLinks.forEach(link => link.classList.remove("active"));

let activeLink = document.querySelector('.nav-links a[href="#'+sectionId+'"]');

if(activeLink){
activeLink.classList.add("active");
}

}

});

});

// ================= IMAGE POPUP (FIXED) =================

// wait until page loads
document.addEventListener("DOMContentLoaded", function(){

let images = document.querySelectorAll(".gallery img");
let popup = document.getElementById("popup");
let popupImg = document.getElementById("popup-img");

// open image
images.forEach(img => {
img.addEventListener("click", function(){
popup.style.display = "flex";
popupImg.src = this.src;
});
});

// close popup
popup.addEventListener("click", function(){
popup.style.display = "none";
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
anchor.addEventListener('click', function(e) {
e.preventDefault();
document.querySelector(this.getAttribute('href')).scrollIntoView({
behavior: 'smooth'
});
});
});

});