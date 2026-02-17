// ===============================
// PIERCING AUTO SLIDER
// ===============================

const slides = document.querySelectorAll(".piercing-slider .slide");
const dots = document.querySelectorAll(".piercing-slider .dot");

let currentSlide = 0;
let slideTimer;
const SLIDE_DELAY = 4000;

function showSlide(index){
  slides.forEach(slide => slide.classList.remove("active"));
  dots.forEach(dot => dot.classList.remove("active"));

  slides[index].classList.add("active");
  dots[index].classList.add("active");

  currentSlide = index;
}

function nextSlide(){
  let next = currentSlide + 1;
  if(next >= slides.length) next = 0;
  showSlide(next);
}

function startSlider(){
  slideTimer = setInterval(nextSlide, SLIDE_DELAY);
}

function stopSlider(){
  clearInterval(slideTimer);
}

// DOT CLICK
dots.forEach((dot,index)=>{
  dot.addEventListener("click",()=>{
    stopSlider();
    showSlide(index);
    startSlider();
  });
});

// INIT
startSlider();
