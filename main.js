import './style.css'

// ============ SCROLL REVEAL ANIMATION ============
const revealElements = () => {
  const reveals = document.querySelectorAll('.about, .services, .testimonials, .contact');
  
  reveals.forEach(element => {
    element.classList.add('reveal');
  });
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  });
  
  reveals.forEach(element => observer.observe(element));
};

// ============ SMOOTH SCROLL FOR ANCHOR LINKS ============
const initSmoothScroll = () => {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      
      if (target) {
        const navHeight = document.querySelector('.nav').offsetHeight;
        const targetPosition = target.offsetTop - navHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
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
        formStatus.style.display = 'block';
        form.reset();
        
        // Re-enable button
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          formStatus.style.display = 'none';
        }, 5000);
      } else {
        // Error from Web3Forms
        formStatus.textContent = data.message || 'Oops! There was a problem submitting your form. Please try again.';
        formStatus.className = 'form-status error';
        formStatus.style.display = 'block';
        
        // Re-enable button
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
      }
    } catch (error) {
      console.error('Form submission error:', error);
      
      // Network error
      formStatus.textContent = 'Network error. Please check your connection and try again.';
      formStatus.className = 'form-status error';
      formStatus.style.display = 'block';
      
      // Re-enable button
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
    }
  });
};

// ============ NAVIGATION SCROLL EFFECT ============
const initNavScroll = () => {
  const nav = document.querySelector('.nav');
  let lastScroll = 0;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Add shadow when scrolled
    if (currentScroll > 100) {
      nav.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
      nav.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
  });
};

// ============ INITIALIZE ALL FUNCTIONS ============
document.addEventListener('DOMContentLoaded', () => {
  revealElements();
  initSmoothScroll();
  initContactForm();
  initNavScroll();
  
  console.log('✨ O\'crown Global Services - Elysian Design Loaded');
});
