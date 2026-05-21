// ========================================
// Slider Functionality
// ========================================

const slides = document.querySelectorAll('.hero-slide');
const texts = document.querySelectorAll('.hero-text');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let currentSlide = 0;
const totalSlides = slides.length;

function goToSlide(index) {
  // Remove active class from current slide
  slides[currentSlide].classList.remove('active');
  texts[currentSlide].classList.remove('active');

  // Update current slide index
  currentSlide = index;

  // Add active class to new slide
  slides[currentSlide].classList.add('active');
  texts[currentSlide].classList.add('active');
}

function nextSlide() {
  const next = (currentSlide + 1) % totalSlides;
  goToSlide(next);
}

function prevSlide() {
  const prev = (currentSlide - 1 + totalSlides) % totalSlides;
  goToSlide(prev);
}

// Button click listeners
prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);

// Keyboard navigation (left/right arrows)
document.addEventListener('keydown', function (e) {
  if (e.key === 'ArrowLeft') {
    prevSlide();
  } else if (e.key === 'ArrowRight') {
    nextSlide();
  }
});

// ========================================
// Mobile Navigation
// ========================================

const navToggle = document.getElementById('navToggle');
const navClose = document.getElementById('navClose');
const navOverlay = document.getElementById('navOverlay');

function openNav() {
  document.body.classList.add('nav-open');
}

function closeNav() {
  document.body.classList.remove('nav-open');
}

navToggle.addEventListener('click', openNav);
navClose.addEventListener('click', closeNav);
navOverlay.addEventListener('click', closeNav);

// Close nav on Escape key
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    closeNav();
  }
});
