import './style.css';

// =============== HEADER SCROLL EFFECT ===============
const header = document.querySelector('#header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// =============== PARALLAX SCROLLING ===============
const parallaxBg = document.querySelector('.parallax-bg');
if (parallaxBg) {
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxSpeed = 0.5;
    parallaxBg.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
  });
}

// =============== INTERSECTION OBSERVER ANIMATIONS ===============
const reveals = document.querySelectorAll('.reveal');
const revealOnScroll = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, { 
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
});

reveals.forEach(reveal => revealOnScroll.observe(reveal));

// =============== COUNTER ANIMATION ===============
const counters = document.querySelectorAll('.stat-number');
let hasAnimated = false;

const animateCounters = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !hasAnimated) {
      hasAnimated = true;
      counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;

        const updateCounter = () => {
          current += increment;
          if (current < target) {
            counter.textContent = Math.ceil(current);
            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = target + '+';
          }
        };

        updateCounter();
      });
    }
  });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats-section');
if (statsSection) {
  animateCounters.observe(statsSection);
}

// =============== SMOOTH SCROLLING FOR ANCHOR LINKS ===============
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      const headerHeight = header.offsetHeight;
      const targetPosition = targetElement.offsetTop - headerHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// =============== FORM SUBMISSION HANDLING ===============
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const submitBtn = contactForm.querySelector('.submit-btn');
    const originalBtnText = submitBtn.innerHTML;
    
    // UI Feedback
    submitBtn.innerHTML = '<span>Sending...</span>';
    submitBtn.disabled = true;
    formStatus.style.display = 'block';
    formStatus.textContent = 'Processing your enquiry...';
    formStatus.style.color = '#D4AF37';

    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        formStatus.textContent = '✓ Thank you! Your enquiry has been sent successfully. We\'ll respond within 24 hours.';
        formStatus.style.color = '#4BB543';
        contactForm.reset();
        
        // Reset form status after 5 seconds
        setTimeout(() => {
          formStatus.style.display = 'none';
          formStatus.textContent = '';
        }, 5000);
      } else {
        const data = await response.json();
        if (Object.hasOwnProperty.call(data, 'errors')) {
          formStatus.textContent = '✗ ' + data.errors.map(error => error.message).join(', ');
        } else {
          formStatus.textContent = '✗ Oops! There was a problem submitting your form. Please try again.';
        }
        formStatus.style.color = '#ff4b2b';
      }
    } catch (error) {
      formStatus.textContent = '✗ Network error. Please check your connection and try again.';
      formStatus.style.color = '#ff4b2b';
      console.error('Form submission error:', error);
    } finally {
      submitBtn.innerHTML = originalBtnText;
      submitBtn.disabled = false;
    }
  });
}

// =============== IMAGE LAZY LOADING OPTIMIZATION ===============
const images = document.querySelectorAll('img[loading="lazy"]');
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.classList.add('loaded');
        imageObserver.unobserve(img);
      }
    });
  });

  images.forEach(img => imageObserver.observe(img));
}

// =============== PERFORMANCE OPTIMIZATION ===============
// Throttle scroll events for better performance
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      // Scroll-based animations handled here
      ticking = false;
    });
    ticking = true;
  }
});

// =============== ACCESSIBILITY ENHANCEMENTS ===============
// Add focus visible for keyboard navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    document.body.classList.add('keyboard-nav');
  }
});

document.addEventListener('mousedown', () => {
  document.body.classList.remove('keyboard-nav');
});

// =============== PAGE LOAD ANIMATION ===============
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});

// Log console message for developers
console.log('%c🌟 O\'crown Global Services', 'color: #D4AF37; font-size: 24px; font-weight: bold;');
console.log('%cExcellence in Motion, Innovation in Every Solution', 'color: #8892B0; font-size: 14px;');
