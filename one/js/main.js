document.addEventListener('DOMContentLoaded', () => {
  
  // --- Setup Elements ---
  const header = document.getElementById('header');
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const backToTopBtn = document.getElementById('back-to-top');
  
  // --- Header Scroll Effect ---
  const handleScrollHeader = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScrollHeader);
  handleScrollHeader(); // Run initially in case page is refreshed partway down

  // --- Mobile Navigation Toggle ---
  hamburger.addEventListener('click', () => {
    const isOpen = navMenu.classList.contains('open');
    hamburger.classList.toggle('open');
    navMenu.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', !isOpen);
  });

  // Close mobile navigation when a menu link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // --- Active Nav Link Scroll Spy ---
  const sections = document.querySelectorAll('section[id]');
  const handleScrollSpy = () => {
    const scrollPosition = window.scrollY + 120; // offset for nav height

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };
  window.addEventListener('scroll', handleScrollSpy);
  handleScrollSpy();

  // --- Portfolio Project Filtering ---
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active button state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const projectCategory = card.getAttribute('data-category');
        
        if (filterValue === 'all' || projectCategory === filterValue) {
          // Temporarily show with animation
          card.classList.remove('hidden');
          // Trigger browser layout pass to run animation
          void card.offsetWidth;
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.9)';
          // Add hidden class after fade-out transition completes (300ms)
          setTimeout(() => {
            if (card.style.opacity === '0') {
              card.classList.add('hidden');
            }
          }, 300);
        }
      });
    });
  });

  // --- Testimonial Slider Carousel ---
  const testimonialTrack = document.getElementById('testimonials-track');
  const testimonialSlides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.getElementById('testimonial-prev');
  const nextBtn = document.getElementById('testimonial-next');
  const dotsContainer = document.getElementById('slider-dots');
  
  let currentSlide = 0;
  const slideCount = testimonialSlides.length;
  let autoplayInterval;

  // Create pagination dots dynamically
  if (dotsContainer && slideCount > 0) {
    for (let i = 0; i < slideCount; i++) {
      const dot = document.createElement('div');
      dot.classList.add('slider-dot');
      if (i === 0) dot.classList.add('active');
      dot.setAttribute('aria-label', `Go to testimonial slide ${i + 1}`);
      dot.addEventListener('click', () => {
        goToSlide(i);
        resetAutoplay();
      });
      dotsContainer.appendChild(dot);
    }
  }

  const updateDots = () => {
    const dots = document.querySelectorAll('.slider-dot');
    dots.forEach((dot, index) => {
      if (index === currentSlide) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  };

  const goToSlide = (slideIndex) => {
    currentSlide = (slideIndex + slideCount) % slideCount;
    
    // Position translation mapping
    testimonialTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    // Active class mapping
    testimonialSlides.forEach((slide, idx) => {
      if (idx === currentSlide) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });
    
    updateDots();
  };

  const nextSlide = () => {
    goToSlide(currentSlide + 1);
  };

  const prevSlide = () => {
    goToSlide(currentSlide - 1);
  };

  if (nextBtn && prevBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      resetAutoplay();
    });
    prevBtn.addEventListener('click', () => {
      prevSlide();
      resetAutoplay();
    });
  }

  // Autoplay functionality
  const startAutoplay = () => {
    autoplayInterval = setInterval(nextSlide, 5000);
  };

  const resetAutoplay = () => {
    clearInterval(autoplayInterval);
    startAutoplay();
  };

  if (slideCount > 0) {
    startAutoplay();
    
    // Pause autoplay when user hovers over the slider
    const sliderContainer = document.querySelector('.testimonials-slider');
    sliderContainer.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
    sliderContainer.addEventListener('mouseleave', startAutoplay);
  }

  // --- Scroll Reveal Animation with Intersection Observer ---
  const revealElements = document.querySelectorAll('.reveal, .reveal-fade, .reveal-left, .reveal-right');
  
  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // Custom animation for skill progress bars inside category when revealed
        if (entry.target.classList.contains('skills-category')) {
          const progressBars = entry.target.querySelectorAll('.skill-progress');
          progressBars.forEach(bar => {
            const widthVal = bar.getAttribute('data-width');
            bar.style.width = widthVal;
          });
        }
        
        // Stop observing once animated
        observer.unobserve(entry.target);
      }
    });
  };

  const revealObserver = new IntersectionObserver(revealCallback, {
    root: null, // viewport
    threshold: 0.15, // 15% of element visible
    rootMargin: '0px 0px -50px 0px' // offset bottom triggers early
  });

  revealElements.forEach(elem => {
    revealObserver.observe(elem);
  });

  // --- Contact Form Interactive Handler ---
  const contactForm = document.getElementById('contact-form');
  const formOverlay = document.getElementById('form-overlay');
  const stateLoading = document.getElementById('state-loading');
  const stateSuccess = document.getElementById('state-success');
  const btnSuccessClose = document.getElementById('btn-success-close');

  const validateEmail = (email) => {
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-h0-9\-]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  };

  const checkInputValidity = (inputElement) => {
    const formGroup = inputElement.closest('.form-group');
    const value = inputElement.value.trim();
    let isValid = true;

    if (inputElement.required && !value) {
      isValid = false;
    }

    if (isValid && inputElement.type === 'email') {
      isValid = validateEmail(value);
    }

    if (!isValid) {
      formGroup.classList.add('has-error');
    } else {
      formGroup.classList.remove('has-error');
    }

    return isValid;
  };

  // Run validation indicators on blur
  const formInputs = contactForm.querySelectorAll('.form-input');
  formInputs.forEach(input => {
    input.addEventListener('blur', () => {
      checkInputValidity(input);
    });
    
    // Clear error states on type/input change
    input.addEventListener('input', () => {
      const formGroup = input.closest('.form-group');
      formGroup.classList.remove('has-error');
    });
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isFormValid = true;
    formInputs.forEach(input => {
      const isValid = checkInputValidity(input);
      if (!isValid) {
        isFormValid = false;
      }
    });

    if (isFormValid) {
      // Show Loader state
      formOverlay.classList.add('active');
      stateLoading.style.display = 'block';
      stateSuccess.style.display = 'none';

      // Realistic visual mock transmission delivery (2.0 seconds)
      setTimeout(() => {
        // Switch to Success state
        stateLoading.style.display = 'none';
        stateSuccess.style.display = 'block';
        
        // Clear all inputs
        contactForm.reset();
      }, 2000);
    }
  });

  // Handle dismiss success popup click
  btnSuccessClose.addEventListener('click', () => {
    formOverlay.classList.remove('active');
    setTimeout(() => {
      stateSuccess.style.display = 'none';
    }, 400); // Wait for transition fade duration
  });

  // --- Back to Top Controls ---
  const handleScrollBackToTop = () => {
    if (window.scrollY > 600) {
      backToTopBtn.style.opacity = '1';
      backToTopBtn.style.pointerEvents = 'auto';
    } else {
      backToTopBtn.style.opacity = '0';
      backToTopBtn.style.pointerEvents = 'none';
    }
  };
  
  // Set initial state
  backToTopBtn.style.opacity = '0';
  backToTopBtn.style.pointerEvents = 'none';
  backToTopBtn.style.transition = 'opacity 0.3s ease';

  window.addEventListener('scroll', handleScrollBackToTop);
  
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

});
