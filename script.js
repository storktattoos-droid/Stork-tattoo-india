console.log("✅ script.js is connected and running");

document.addEventListener("DOMContentLoaded", () => {

  /* =========================
     BOOKING FORM
  ========================= */
  console.log("✅ script.js connected");

/* =========================
   BOOKING FORM (Netlify-safe)
========================= */

const bookingForm = document.querySelector('form[name="studio-booking"]');

if (bookingForm) {

  bookingForm.addEventListener("submit", () => {

    const btn = bookingForm.querySelector("button[type='submit']");

    if (btn) {
      btn.innerText = "Submitting...";
      btn.disabled = true;
      btn.style.opacity = "0.7";
    }

    // IMPORTANT:
    // Do NOT prevent default.
    // Do NOT open WhatsApp here.
    // Netlify will handle submission and redirect.
  });

}


  /* =========================
     MODAL + SWIPE (SAFE)
  ========================= */
  const modal = document.getElementById("modal");
  let startX = 0;

  if (modal) {
    modal.addEventListener("touchstart", e => {
      startX = e.touches[0].clientX;
    });

    modal.addEventListener("touchend", e => {
      const endX = e.changedTouches[0].clientX;
      if (startX - endX > 50) changeSlide?.(1);
      if (endX - startX > 50) changeSlide?.(-1);
    });
  }

  /* ===============================
     PIERCING AUTO SLIDER
  ================================ */
  const slides = document.querySelectorAll(".piercing-slider .slide");
  const dots = document.querySelectorAll(".piercing-slider .dot");

  if (slides.length) {
    let currentSlide = 0;
    let slideTimer;
    const DELAY = 4000;

    function showSlide(index) {
      slides.forEach(s => s.classList.remove("active"));
      dots.forEach(d => d.classList.remove("active"));

      slides[index].classList.add("active");
      dots[index]?.classList.add("active");

      currentSlide = index;
    }

    function nextSlide() {
      showSlide((currentSlide + 1) % slides.length);
    }

    function startSlider() {
      slideTimer = setInterval(nextSlide, DELAY);
    }

    function stopSlider() {
      clearInterval(slideTimer);
    }

    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        stopSlider();
        showSlide(i);
        startSlider();
      });
    });

    startSlider();
  }

});

/* HERO BACKGROUND SLIDER */
const heroSlides = document.querySelectorAll(".hero-bg");
let heroIndex = 0;

if (heroSlides.length > 1) {
  setInterval(() => {
    heroSlides[heroIndex].classList.remove("active");
    heroIndex = (heroIndex + 1) % heroSlides.length;
    heroSlides[heroIndex].classList.add("active");
  }, 5000);
}

/* ===============================
   PING-PONG AUTO GALLERY SLIDER
================================ */

document.addEventListener("DOMContentLoaded", () => {

  const track = document.querySelector(".auto-track");
  if(!track) return;

  let position = 0;
  let direction = -1; // -1 = left, 1 = right
  const speed = 0.3; // lower = slower (premium feel)

  const slider = document.querySelector(".auto-slider");

  function animate(){
    const maxScroll =
      track.scrollWidth - slider.offsetWidth;

    position += speed * direction;

    if(position <= -maxScroll){
      direction = 1; // reverse → right
    }

    if(position >= 0){
      direction = -1; // reverse → left
    }

    track.style.transform = `translateX(${position}px)`;
    requestAnimationFrame(animate);
  }

  animate();
});

/*==========
    BUTTON
============*/

document.getElementById("bookConsultBtn")?.addEventListener("click", function (e) {
  e.preventDefault();

  const bookingSection = document.getElementById("booking");
  if (bookingSection) {
    bookingSection.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
});

/*==================
Scroll Reveal Animation
===================*/

const revealElements = document.querySelectorAll(".reveal");

const revealOnScroll = () => {
  const windowHeight = window.innerHeight;

  revealElements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      el.classList.add("active");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);

/*======================
Animated Booking
=======================*/

const serviceSelect = document.getElementById("service");
const tattooFields = document.getElementById("tattooFields");
const piercingFields = document.getElementById("piercingFields");

const style = document.getElementById("style");
const placement = document.getElementById("placement");
const size = document.getElementById("size");
const color = document.getElementById("color");
const budget = document.getElementById("budget");
const piercingType = document.getElementById("piercingType");

serviceSelect.addEventListener("change", () => {

  if(serviceSelect.value === "Tattoo"){

    tattooFields.classList.add("show");
    piercingFields.classList.remove("show");

    style.required = true;
    placement.required = true;
    size.required = true;
    budget.required = true;
    piercingType.required = false;

  }

  else if(serviceSelect.value === "Piercing"){

    piercingFields.classList.add("show");
    tattooFields.classList.remove("show");

    piercingType.required = true;

    style.required = false;
    placement.required = false;
    size.required = false;
    budget.required = false;

  }

  else{

    tattooFields.classList.remove("show");
    piercingFields.classList.remove("show");

  }

});


function toggleAssistant(){
  const panel = document.getElementById("storkAssistant");
  panel.classList.toggle("active");
}

/* =========================
   AUTO OPEN AFTER 6 SEC
========================= */

window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("storkAssistant").classList.add("active");
    startAssistantIntro();
  }, 6000);
});

/* =========================
   TYPING + CHAT SIMULATION
========================= */

function startAssistantIntro(){
  const chat = document.getElementById("assistantChat");

  const messages = [
    "Welcome to Stork Tattoo India.",
    "We craft meaningful tattoos with precision.",
    "How can we assist you today?"
  ];

  let i = 0;

  function showNextMessage(){
    if(i < messages.length){
      const bubble = document.createElement("div");
      bubble.classList.add("chat-bubble");
      bubble.innerText = messages[i];
      chat.appendChild(bubble);
      i++;
      setTimeout(showNextMessage, 1200);
    } else {
      document.getElementById("assistantActions").style.display = "block";
    }
  }

  showNextMessage();
}






/* =========================
   PREMIUM MOBILE NAVIGATION
========================= */

document.addEventListener("DOMContentLoaded", function () {

  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");
  const closeBtn = document.getElementById("closeMenu");

  // Open menu
  hamburger.addEventListener("click", function () {
    mobileMenu.classList.add("active");
  });

  // Close button
  closeBtn.addEventListener("click", function () {
    mobileMenu.classList.remove("active");
  });

  // Auto close when clicking ANY link
  document.querySelectorAll("#mobileMenu a").forEach(function (link) {
    link.addEventListener("click", function () {
      mobileMenu.classList.remove("active");
    });
  });

});


/*==========================
BUTTON
====================*/

document.getElementById("bookConsultBtn").addEventListener("click", function(e) {
  e.preventDefault();

  const target = document.querySelector("#booking");

  if (target) {
    target.scrollIntoView({
      behavior: "smooth"
    });
  }
});
