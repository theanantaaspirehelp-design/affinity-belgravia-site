// =========================
// Sticky Header
// =========================

window.addEventListener("scroll", function () {
    const header = document.querySelector(".header");

    if (window.scrollY > 50) {
        header.style.background = "#111";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.2)";
    } else {
        header.style.background = "rgba(0,0,0,.15)";
        header.style.boxShadow = "none";
    }
});

// =========================
// Mobile Menu
// =========================

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

menuBtn.addEventListener("click", () => {

    if (nav.style.display === "block") {
        nav.style.display = "none";
    } else {
        nav.style.display = "block";
    }

});

// =========================
// Popup
// =========================

const popup = document.getElementById("popup");

const unlockBtns = document.querySelectorAll(".unlock-btn");

const closePopup = document.querySelector(".close-popup");

unlockBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        popup.classList.add("active");

    });

});

closePopup.addEventListener("click", () => {

    popup.classList.remove("active");

});

window.addEventListener("click", (e) => {

    if (e.target == popup) {

        popup.classList.remove("active");

    }

});

// =========================
// Unlock Floor Plans
// =========================

const popupForm = document.querySelector(".popup form");

popupForm.addEventListener("submit", function(e){

e.preventDefault();

document.querySelectorAll(".blur-image img").forEach(img=>{

img.style.filter="blur(0px)";

});

popup.classList.remove("active");

alert("Floor Plans Unlocked!");

});

// =========================
// Smooth Scroll
// =========================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href")).scrollIntoView({

behavior:"smooth"

});

});

});

// =========================
// Counter Animation
// =========================

const counters=document.querySelectorAll(".stat-box h2");

let started=false;

window.addEventListener("scroll",()=>{

const stats=document.querySelector(".stats");

if(!started && window.scrollY>stats.offsetTop-500){

started=true;

counters.forEach(counter=>{

const target=parseInt(counter.innerText);

let count=0;

const speed=target/80;

const update=()=>{

count+=speed;

if(count<target){

counter.innerText=Math.floor(count)+"+";

requestAnimationFrame(update);

}else{

counter.innerText=target+"+";

}

};

update();

});

}

});
// ==========================
// Auto Lead Popup
// ==========================

const leadPopup = document.getElementById("leadPopup");
const leadClose = document.getElementById("closePopup");
const leadForm = leadPopup ? leadPopup.querySelector("form") : null;

if (leadPopup && leadClose && leadForm) {

    // Show popup on page load
    window.addEventListener("load", function () {
        if (!localStorage.getItem("leadSubmitted")) {
            leadPopup.style.display = "flex";
        }
    });

    // Close popup
    leadClose.addEventListener("click", function () {

        leadPopup.style.display = "none";

        if (!localStorage.getItem("leadSubmitted")) {

            setTimeout(function () {

                leadPopup.style.display = "flex";

            }, 10000);

        }

    });

    // Submit popup form
    leadForm.addEventListener("submit", function () {

        localStorage.setItem("leadSubmitted", "yes");

    });

}
// ===========================
// Google Ads Conversion Tracking
// ===========================

function fireGoogleAdsConversion() {

  gtag('event', 'conversion', {
    'send_to': 'AW-16903182070/TNmmCOej7MocEPatiPw-'
  });

}

// Hero Form
const heroForm = document.getElementById("heroForm");

if(heroForm){
heroForm.addEventListener("submit",function(){
fireGoogleAdsConversion();
});
}

// Contact Form
const contactForm = document.getElementById("contactForm");

if(contactForm){
contactForm.addEventListener("submit",function(){
fireGoogleAdsConversion();
});
}

// Popup Form
const popupFormAds = document.getElementById("popupForm");

if(popupFormAds){
popupFormAds.addEventListener("submit",function(){
fireGoogleAdsConversion();
});
}