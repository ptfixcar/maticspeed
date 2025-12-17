// ================================
// PRELOADER
// ================================
window.addEventListener('load', function() {
  const preloader = document.querySelector('.preloader');
  if (preloader) {
    setTimeout(() => {
      preloader.style.opacity = '0';
      setTimeout(() => {
        preloader.style.display = 'none';
      }, 500);
    }, 1000);
  }
});

// ================================
// NAVBAR FUNCTIONALITY WITH LOGO FIX
// ================================
document.addEventListener("DOMContentLoaded", function () {
  const navbar = document.querySelector(".navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const mobileToggle = document.querySelector(".mobile-toggle");
  const navLinksContainer = document.querySelector(".nav-links");
  const navLogo = document.querySelector(".nav-logo");
  
  // Highlight active navigation
  const currentLocation = location.pathname;
  navLinks.forEach(link => {
    if (link.getAttribute('href') === currentLocation || 
        (currentLocation === '/' && link.getAttribute('href') === 'index.html')) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  // Sticky navbar with scroll effect and logo always visible
  let lastScrollTop = 0;
  window.addEventListener("scroll", () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Add scrolled class
    if (scrollTop > 100) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
    
    // Hide/show only nav-links on scroll (desktop only)
    if (window.innerWidth > 768) {
      if (scrollTop > lastScrollTop && scrollTop > 200) {
        // Scroll down: hide nav-links container only
        if (navLinksContainer) navLinksContainer.style.transform = 'translateY(-100%)';
        // Keep logo visible
        if (navLogo) navLogo.style.transform = 'translateY(0)';
      } else {
        // Scroll up: show nav-links container
        if (navLinksContainer) navLinksContainer.style.transform = 'translateY(0)';
        if (navLogo) navLogo.style.transform = 'translateY(0)';
      }
    } else {
      // On mobile, reset transforms
      if (navLinksContainer) navLinksContainer.style.transform = '';
      if (navLogo) navLogo.style.transform = '';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; // For Mobile or negative scrolling
  });

  // Mobile menu toggle
  if (mobileToggle && navLinksContainer) {
    mobileToggle.addEventListener('click', () => {
      navLinksContainer.classList.toggle('active');
      
      // Animate hamburger icon
      const spans = mobileToggle.querySelectorAll('span');
      if (navLinksContainer.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '1';
        spans[2].style.transform = '';
      }
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target)) {
        navLinksContainer.classList.remove('active');
        const spans = mobileToggle.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '1';
        spans[2].style.transform = '';
      }
    });
  }

  // Smooth scrolling for anchor links
  navLinks.forEach(link => {
    if (link.getAttribute('href').startsWith('#')) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
          targetSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
        
        // Close mobile menu
        if (navLinksContainer) {
          navLinksContainer.classList.remove('active');
        }
      });
    }
  });
});

// ================================
// INTERSECTION OBSERVER ANIMATIONS
// ================================
document.addEventListener("DOMContentLoaded", () => {
  // Intersection Observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("appear");
        
        // Special handling for benefit boxes
        if (entry.target.classList.contains('benefit-box')) {
          const index = Array.from(entry.target.parentNode.children).indexOf(entry.target);
          entry.target.style.animationDelay = `${index * 0.2}s`;
        }
        
        // Special handling for service cards
        if (entry.target.classList.contains('service-card')) {
          const index = Array.from(entry.target.parentNode.children).indexOf(entry.target);
          entry.target.style.animationDelay = `${index * 0.15}s`;
        }
        
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all animated elements
  const animatedElements = document.querySelectorAll(
    ".fade-in, .fade-in-delay, .slide-left, .slide-right, .benefit-box, .service-card"
  );
  
  animatedElements.forEach(el => observer.observe(el));
});

// ================================
// SERVICE CARDS TOGGLE FUNCTIONALITY
// ================================
document.addEventListener("DOMContentLoaded", () => {
  const serviceCards = document.querySelectorAll(".service-card");

  serviceCards.forEach((card) => {
    const btn = card.querySelector(".toggle-btn");
    const moreText = card.querySelector(".more-text");

    if (btn && moreText) {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();

        // Close all other cards with smooth animation
        serviceCards.forEach((otherCard) => {
          if (otherCard !== card) {
            otherCard.classList.remove("active");
            const otherBtn = otherCard.querySelector(".toggle-btn");
            if (otherBtn) otherBtn.textContent = "+";
          }
        });

        // Toggle current card
        const isActive = card.classList.contains("active");
        
        if (isActive) {
          card.classList.remove("active");
          btn.textContent = "+";
        } else {
          card.classList.add("active");
          btn.textContent = "−";
        }

        // Smooth scroll to card if opening
        if (!isActive) {
          setTimeout(() => {
            card.scrollIntoView({
              behavior: 'smooth',
              block: 'center'
            });
          }, 100);
        }
      });

      // Add hover effects
      card.addEventListener('mouseenter', () => {
        if (!card.classList.contains('active')) {
          btn.style.transform = 'scale(1.1) rotate(90deg)';
        }
      });

      card.addEventListener('mouseleave', () => {
        if (!card.classList.contains('active')) {
          btn.style.transform = '';
        }
      });
    }
  });
});

// ================================
// REVIEW SLIDER FUNCTIONALITY
// ================================
let currentReviewIndex = 0;
let isScrolling = false;

function scrollReview(direction) {
  if (isScrolling) return;
  
  const container = document.getElementById("reviewScroll");
  if (!container) return;
  
  const cards = container.querySelectorAll(".review-card");
  const cardWidth = cards[0].offsetWidth + 30; // card width + gap
  const maxIndex = cards.length - Math.floor(container.offsetWidth / cardWidth);
  
  isScrolling = true;
  
  currentReviewIndex += direction;
  
  // Loop around
  if (currentReviewIndex < 0) {
    currentReviewIndex = maxIndex;
  } else if (currentReviewIndex > maxIndex) {
    currentReviewIndex = 0;
  }
  
  container.scrollTo({
    left: currentReviewIndex * cardWidth,
    behavior: "smooth"
  });
  
  setTimeout(() => {
    isScrolling = false;
  }, 500);
}

// Auto-scroll reviews
document.addEventListener("DOMContentLoaded", () => {
  const reviewContainer = document.getElementById("reviewScroll");
  if (reviewContainer) {
    setInterval(() => {
      if (!document.querySelector('.reviews-wrapper:hover')) {
        scrollReview(1);
      }
    }, 5000);
  }
});

// Touch/swipe support for reviews
document.addEventListener("DOMContentLoaded", () => {
  const reviewContainer = document.getElementById("reviewScroll");
  if (!reviewContainer) return;
  
  let startX = 0;
  let scrollLeft = 0;
  let isDown = false;

  reviewContainer.addEventListener('mousedown', (e) => {
    isDown = true;
    startX = e.pageX - reviewContainer.offsetLeft;
    scrollLeft = reviewContainer.scrollLeft;
    reviewContainer.style.cursor = 'grabbing';
  });

  reviewContainer.addEventListener('mouseleave', () => {
    isDown = false;
    reviewContainer.style.cursor = 'grab';
  });

  reviewContainer.addEventListener('mouseup', () => {
    isDown = false;
    reviewContainer.style.cursor = 'grab';
  });

  reviewContainer.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - reviewContainer.offsetLeft;
    const walk = (x - startX) * 2;
    reviewContainer.scrollLeft = scrollLeft - walk;
  });

  // Touch events for mobile
  reviewContainer.addEventListener('touchstart', (e) => {
    startX = e.touches[0].pageX;
    scrollLeft = reviewContainer.scrollLeft;
  });

  reviewContainer.addEventListener('touchmove', (e) => {
    if (!startX) return;
    const x = e.touches[0].pageX;
    const walk = (startX - x) * 2;
    reviewContainer.scrollLeft = scrollLeft + walk;
  });
});

// ================================
// WHATSAPP FORM FUNCTIONALITY
// ================================
document.addEventListener("DOMContentLoaded", () => {
  const waForm = document.getElementById("waForm");
  
  if (waForm) {
    waForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const nameField = document.getElementById("name");
      const messageField = document.getElementById("message");
      const submitBtn = waForm.querySelector('button[type="submit"]');
      
      const name = nameField.value.trim();
      const message = messageField.value.trim();

      if (!name || !message) {
        showNotification("Mohon isi semua field sebelum mengirim pesan.", "error");
        return;
      }

      // Show loading state
      const originalText = submitBtn.textContent;
      submitBtn.innerHTML = '<span class="loading"></span> Mengirim...';
      submitBtn.disabled = true;

      // Simulate loading delay
      setTimeout(() => {
        const waNumber = "6285640621068";
        const waMessage = `Halo, saya ${name}.%0A%0A${message}%0A%0ADikirim dari MaticSpeedShop website`;
        const waUrl = `https://wa.me/${waNumber}?text=${waMessage}`;

        window.open(waUrl, "_blank");

        // Reset form
        nameField.value = "";
        messageField.value = "";
        
        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;

        showNotification("Pesan berhasil dikirim ke WhatsApp!", "success");
      }, 1000);
    });

    // Add focus effects to form inputs
    const inputs = waForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
      input.addEventListener('focus', function() {
        this.parentNode.style.transform = 'scale(1.02)';
      });

      input.addEventListener('blur', function() {
        this.parentNode.style.transform = '';
      });
    });
  }
});

// ================================
// NOTIFICATION SYSTEM
// ================================
function showNotification(message, type = 'info') {
  // Remove existing notifications
  const existing = document.querySelectorAll('.notification');
  existing.forEach(n => n.remove());

  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.innerHTML = `
    <span>${message}</span>
    <button onclick="this.parentNode.remove()">×</button>
  `;

  // Add notification styles
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${type === 'success' ? '#25d366' : type === 'error' ? '#e63946' : '#004080'};
    color: white;
    padding: 15px 20px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    gap: 15px;
    z-index: 10000;
    animation: slideInRight 0.3s ease-out;
    box-shadow: 0 8px 25px rgba(0,0,0,0.2);
  `;

  notification.querySelector('button').style.cssText = `
    background: none;
    border: none;
    color: white;
    font-size: 20px;
    cursor: pointer;
    padding: 0;
    width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
  `;

  document.body.appendChild(notification);

  // Auto remove after 5 seconds
  setTimeout(() => {
    if (notification.parentNode) {
      notification.style.animation = 'slideOutRight 0.3s ease-out';
      setTimeout(() => notification.remove(), 300);
    }
  }, 5000);
}

// Add notification animations to document head
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
  @keyframes slideInRight {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  @keyframes slideOutRight {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }
`;
document.head.appendChild(notificationStyles);

// ================================
// BACK TO TOP BUTTON
// ================================
document.addEventListener("DOMContentLoaded", () => {
  // Create back to top button if it doesn't exist
  let backToTop = document.getElementById('backToTop');
  if (!backToTop) {
    backToTop = document.createElement('button');
    backToTop.id = 'backToTop';
    backToTop.innerHTML = '↑';
    backToTop.setAttribute('aria-label', 'Kembali ke atas');
    document.body.appendChild(backToTop);
  }

  // Show/hide back to top button
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  });

  // Smooth scroll to top
  backToTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
});

// ================================
// LAZY LOADING IMAGES
// ================================
document.addEventListener("DOMContentLoaded", () => {
  const images = document.querySelectorAll('img[src]');
  
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
        
        img.onload = () => {
          img.style.opacity = '1';
        };
        
        observer.unobserve(img);
      }
    });
  });

  images.forEach(img => imageObserver.observe(img));
});

// ================================
// PERFORMANCE OPTIMIZATIONS
// ================================
// Throttle scroll events
function throttle(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Debounce resize events
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Optimize scroll listeners
const optimizedScrollHandler = throttle(() => {
  // Any scroll-based animations or calculations
}, 16); // ~60fps

window.addEventListener('scroll', optimizedScrollHandler);

// Optimize resize listeners
const optimizedResizeHandler = debounce(() => {
  // Handle responsive adjustments
  if (window.innerWidth <= 768) {
    document.body.classList.add('mobile');
  } else {
    document.body.classList.remove('mobile');
  }
}, 250);

window.addEventListener('resize', optimizedResizeHandler);

// ================================
// ACCESSIBILITY IMPROVEMENTS
// ================================
document.addEventListener("DOMContentLoaded", () => {
  // Add focus indicators for keyboard navigation
  const focusableElements = document.querySelectorAll(
    'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
  );

  focusableElements.forEach(element => {
    element.addEventListener('focus', function() {
      this.style.outline = '2px solid #e41c06';
      this.style.outlineOffset = '2px';
    });

    element.addEventListener('blur', function() {
      this.style.outline = '';
      this.style.outlineOffset = '';
    });
  });

  // Add ARIA labels where missing
  const buttons = document.querySelectorAll('button:not([aria-label])');
  buttons.forEach(button => {
    if (button.textContent.trim()) {
      button.setAttribute('aria-label', button.textContent.trim());
    }
  });
});

// ================================
//