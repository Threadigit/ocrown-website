import './style.css'

// ============ MOBILE NAVIGATION ============
const initMobileNav = () => {
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  
  if (!navToggle || !navMenu) return;
  
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
  });
  
  // Close menu when clicking a link
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });
};

// ============ NAVBAR SCROLL EFFECT ============
const initNavScroll = () => {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  
  let lastScroll = 0;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
  });
};

// ============ SMOOTH SCROLL ============
const initSmoothScroll = () => {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const target = document.querySelector(targetId);
      
      if (target) {
        const navHeight = document.querySelector('.nav')?.offsetHeight || 80;
        const targetPosition = target.offsetTop - navHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
};

// ============ SCROLL REVEAL ANIMATIONS ============
const initScrollReveal = () => {
  const revealElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  revealElements.forEach(el => revealObserver.observe(el));
};

// ============ ANIMATED COUNTERS ============
const initCounters = () => {
  const counters = document.querySelectorAll('[data-count]');
  
  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-count'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const updateCounter = () => {
      current += step;
      if (current < target) {
        el.textContent = Math.floor(current) + '+';
        requestAnimationFrame(updateCounter);
      } else {
        el.textContent = target + '+';
      }
    };
    
    updateCounter();
  };
  
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.5
  });
  
  counters.forEach(counter => counterObserver.observe(counter));
};

// ============ PARALLAX EFFECTS ============
const initParallax = () => {
  const heroImage = document.querySelector('.hero-image');
  const floatingCards = document.querySelectorAll('.floating-card');
  
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    if (heroImage && scrolled < window.innerHeight) {
      heroImage.style.transform = `scale(1.1) translateY(${scrolled * 0.1}px)`;
    }
    
    floatingCards.forEach((card, index) => {
      const speed = 0.05 * (index + 1);
      card.style.transform = `translateY(${-scrolled * speed}px)`;
    });
  });
};

// ============ CONTACT FORM HANDLING ============
const initContactForm = () => {
  const form = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  
  if (!form) return;
  
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Show loading state
    const submitBtn = form.querySelector('.btn-submit');
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Sending...</span>';
    formStatus.textContent = '';
    formStatus.className = 'form-status';
    
    // Get form data
    const formData = new FormData(form);
    
    try {
      // Submit to Web3Forms
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });
      
      const data = await response.json();
      
      if (data.success) {
        // Success
        formStatus.textContent = 'Thank you for your message! We\'ll get back to you within 24 hours.';
        formStatus.className = 'form-status success';
        form.reset();
        
        // Re-enable button
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          formStatus.className = 'form-status';
        }, 5000);
      } else {
        // Error from Web3Forms
        formStatus.textContent = data.message || 'Oops! There was a problem submitting your form. Please try again.';
        formStatus.className = 'form-status error';
        
        // Re-enable button
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
      }
    } catch (error) {
      console.error('Form submission error:', error);
      
      // Network error
      formStatus.textContent = 'Network error. Please check your connection and try again.';
      formStatus.className = 'form-status error';
      
      // Re-enable button
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
    }
  });
};

// ============ CURSOR GLOW EFFECT (Optional) ============
const initCursorGlow = () => {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  
  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    hero.style.setProperty('--mouse-x', `${x}%`);
    hero.style.setProperty('--mouse-y', `${y}%`);
  });
};

// ============ TYPEWRITER EFFECT FOR HERO ============
const initTypewriter = () => {
  const heroTitle = document.querySelector('.hero-title');
  if (!heroTitle) return;
  
  const highlight = heroTitle.querySelector('.highlight');
  if (!highlight) return;
  
  const words = ['Luxury Travel', 'Innovation', 'Excellence'];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 100;
  
  const type = () => {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
      highlight.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 50;
    } else {
      highlight.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 100;
    }
    
    if (!isDeleting && charIndex === currentWord.length) {
      setTimeout(() => {
        isDeleting = true;
        type();
      }, 2000);
      return;
    }
    
    if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
    
    setTimeout(type, typeSpeed);
  };
  
  // Start after a delay
  setTimeout(type, 1000);
};

// ============ IMAGE LOADING OPTIMIZATION ============
const initLazyLoading = () => {
  const images = document.querySelectorAll('img[data-src]');
  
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
  
  images.forEach(img => imageObserver.observe(img));
};

// ============ INITIALIZE ALL FUNCTIONS ============
document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initNavScroll();
  initSmoothScroll();
  initScrollReveal();
  initCounters();
  initParallax();
  initContactForm();
  initCursorGlow();
  initLazyLoading();
  
  // Optional: Enable typewriter effect
  // initTypewriter();
  
  console.log('✨ O\'crown Global Services V2 - Loaded Successfully');
});

// ============ PRELOADER (Optional) ============
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});
