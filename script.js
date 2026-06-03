/* Typing Effect */
const words = [
"Frontend Developer",
"Creative Designer",
"Social Media Strategist",
"Future Entrepreneur"
];

let i=0;
let j=0;
let currentWord="";
let isDeleting=false;

function type(){

currentWord = words[i];

if(isDeleting){
j--;
}else{
j++;
}

document.getElementById("typing").innerHTML =
currentWord.substring(0,j);

if(!isDeleting && j==currentWord.length){
isDeleting=true;
setTimeout(type,1000);
return;
}

if(isDeleting && j==0){
isDeleting=false;
i++;
if(i==words.length){
i=0;
}
}

setTimeout(type,isDeleting?60:120);
}

type();

// ==========================
// REVEAL ON SCROLL
// ==========================

function revealSections() {
let reveals = document.querySelectorAll(".reveal");

for (let i = 0; i < reveals.length; i++) {

let windowHeight = window.innerHeight;
let elementTop = reveals[i].getBoundingClientRect().top;
let elementVisible = 100;

if (elementTop < windowHeight - elementVisible) {
reveals[i].classList.add("active");
}

}
}

window.addEventListener("scroll", revealSections);


// ==========================
// ACTIVE NAV LINK
// ==========================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

let current = "";

sections.forEach(section => {

const sectionTop = section.offsetTop;
const sectionHeight = section.clientHeight;

if (pageYOffset >= sectionTop - 200) {
current = section.getAttribute("id");
}

});

navLinks.forEach(link => {
link.classList.remove("active");

if (link.getAttribute("href") == "#" + current) {
link.classList.add("active");
}

});

});


// ==========================
// TYPE WRITER (if not added)
// ==========================

const words = [
"Frontend Developer",
"Creative Designer",
"Problem Solver",
"Future Entrepreneur"
];

let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;

function type() {

currentWord = words[i];

if (isDeleting) {
j--;
} else {
j++;
}

document.getElementById("typing").innerHTML =
currentWord.substring(0, j);

if (!isDeleting && j === currentWord.length) {
isDeleting = true;
setTimeout(type, 1000);
return;
}

if (isDeleting && j === 0) {
isDeleting = false;
i++;

if (i === words.length) {
i = 0;
}
}

setTimeout(type, isDeleting ? 60 : 120);
}

type();