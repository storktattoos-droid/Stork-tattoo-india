const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if(top < window.innerHeight - 100){
      el.classList.add("active");
    }
  });
});


  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });


  

function toggleMenu(){
  document.getElementById("mobileMenu").classList.toggle("active");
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
