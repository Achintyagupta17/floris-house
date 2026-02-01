'use strict';

/**
 * FLORIS HOUSE - Luxury Restaurant & Perfume Boutique
 * JavaScript Functionality
 */

// ========== PRELOADER ==========
const preloader = document.querySelector('[data-preload]');

window.addEventListener('load', () => {
  setTimeout(() => {
    preloader.classList.add('loaded');
    document.body.classList.add('loaded');
  }, 1500);
});

// ========== HEADER SCROLL EFFECT ==========
const header = document.querySelector('[data-header]');
const backToTop = document.querySelector('[data-back-to-top]');

window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    header.classList.add('scrolled');
    if (backToTop) backToTop.classList.add('visible');
  } else {
    header.classList.remove('scrolled');
    if (backToTop) backToTop.classList.remove('visible');
  }
});

// ========== MOBILE NAVIGATION ==========
const navToggle = document.querySelector('[data-nav-toggle]');
const navClose = document.querySelector('[data-nav-close]');
const mobileNav = document.querySelector('[data-mobile-nav]');
const navOverlay = document.querySelector('[data-nav-overlay]');

const openMobileNav = () => {
  mobileNav.classList.add('active');
  navOverlay.classList.add('active');
  document.body.classList.add('nav-active');
};

const closeMobileNav = () => {
  mobileNav.classList.remove('active');
  navOverlay.classList.remove('active');
  document.body.classList.remove('nav-active');
};

if (navToggle) navToggle.addEventListener('click', openMobileNav);
if (navClose) navClose.addEventListener('click', closeMobileNav);
if (navOverlay) navOverlay.addEventListener('click', closeMobileNav);

// Close mobile nav on link click
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
mobileNavLinks.forEach(link => {
  link.addEventListener('click', closeMobileNav);
});

// ========== EXPERIENCES SLIDER ==========
const slider = document.querySelector('[data-slider]');
const sliderPrev = document.querySelector('[data-slider-prev]');
const sliderNext = document.querySelector('[data-slider-next]');

if (slider && sliderPrev && sliderNext) {
  const slideWidth = 380; // slide width + gap
  
  sliderNext.addEventListener('click', () => {
    slider.scrollBy({ left: slideWidth, behavior: 'smooth' });
  });
  
  sliderPrev.addEventListener('click', () => {
    slider.scrollBy({ left: -slideWidth, behavior: 'smooth' });
  });
}

// ========== SCROLL ANIMATIONS ==========
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const observerCallback = (entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
};

const observer = new IntersectionObserver(observerCallback, observerOptions);

// Observe all fade-in elements
document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right').forEach(el => {
  observer.observe(el);
});

// ========== SMOOTH SCROLL FOR ANCHOR LINKS ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#' || targetId === '#top') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      e.preventDefault();
      const headerHeight = header.offsetHeight;
      const targetPosition = targetElement.offsetTop - headerHeight;
      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    }
  });
});

// ========== ACTIVE NAV LINK HIGHLIGHTING ==========
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar-link');

window.addEventListener('scroll', () => {
  let current = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 200;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').includes(current)) {
      link.classList.add('active');
    }
  });
});

// ========== FORM HANDLING (Reservation Page) ==========
const reservationForm = document.querySelector('[data-reservation-form]');

if (reservationForm) {
  reservationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(reservationForm);
    const data = Object.fromEntries(formData);
    
    // Here you would typically send to a backend
    console.log('Reservation submitted:', data);
    
    // Show success message
    alert('Thank you for your reservation request. We will confirm shortly via email.');
    reservationForm.reset();
  });
}

// ========== PARALLAX EFFECT (Optional Enhancement) ==========
const parallaxElements = document.querySelectorAll('[data-parallax]');

if (parallaxElements.length > 0) {
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    
    parallaxElements.forEach(el => {
      const speed = el.dataset.parallax || 0.5;
      el.style.transform = `translateY(${scrolled * speed}px)`;
    });
  });
}

// ========== LAZY LOADING IMAGES ==========
const lazyImages = document.querySelectorAll('img[data-src]');

if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        imageObserver.unobserve(img);
      }
    });
  });
  
  lazyImages.forEach(img => imageObserver.observe(img));
}

// ========== CURRENT YEAR IN FOOTER ==========
const yearElements = document.querySelectorAll('[data-year]');
yearElements.forEach(el => {
  el.textContent = new Date().getFullYear();
});

// ========== KEYBOARD NAVIGATION ==========
document.addEventListener('keydown', (e) => {
  // Close mobile nav on Escape
  if (e.key === 'Escape' && mobileNav.classList.contains('active')) {
    closeMobileNav();
  }
});

// ========== PRINT STYLES HELPER ==========
window.addEventListener('beforeprint', () => {
  document.body.classList.add('printing');
});

window.addEventListener('afterprint', () => {
  document.body.classList.remove('printing');
});