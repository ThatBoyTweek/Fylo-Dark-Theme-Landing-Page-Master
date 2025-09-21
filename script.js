// ===== FYLO DARK THEME LANDING PAGE JAVASCRIPT =====

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeEmailValidation();
    initializeSmoothScrolling();
    initializeScrollAnimations();
    initializeNavHighlight();
});

// ===== EMAIL VALIDATION =====
function initializeEmailValidation() {
    const form = document.getElementById('cta-form');
    const emailInput = document.getElementById('email');
    const errorMessage = document.getElementById('error-message');

    if (form && emailInput && errorMessage) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            validateEmail(emailInput, errorMessage);
        });

        // Real-time validation on input
        emailInput.addEventListener('blur', function() {
            if (emailInput.value.trim() !== '') {
                validateEmail(emailInput, errorMessage, false);
            }
        });

        // Clear error on focus
        emailInput.addEventListener('focus', function() {
            clearError(errorMessage);
        });
    }
}

function validateEmail(input, errorElement, showSuccess = true) {
    const email = input.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Clear previous errors
    clearError(errorElement);

    if (email === '') {
        showError(errorElement, 'Please enter an email address');
        return false;
    }

    if (!emailRegex.test(email)) {
        showError(errorElement, 'Please enter a valid email address');
        return false;
    }

    if (showSuccess) {
        showSuccess(input, errorElement);
    }

    return true;
}

function showError(errorElement, message) {
    errorElement.textContent = message;
    errorElement.classList.add('show');
    errorElement.style.color = 'hsl(0, 100%, 63%)'; // Red error color
}

function clearError(errorElement) {
    errorElement.textContent = '';
    errorElement.classList.remove('show');
}

function showSuccess(input, errorElement) {
    // Simulate form submission success
    const originalValue = input.value;
    
    // Show success state
    errorElement.textContent = 'Thank you! We\'ll be in touch soon.';
    errorElement.classList.add('show');
    errorElement.style.color = 'hsl(176, 68%, 64%)'; // Teal success color
    
    // Reset form after delay
    setTimeout(() => {
        input.value = '';
        clearError(errorElement);
    }, 3000);
}

// ===== SMOOTH SCROLLING =====
function initializeSmoothScrolling() {
    // Handle navigation links
    const navLinks = document.querySelectorAll('.nav__link[href^="#"]');
    const ctaButtons = document.querySelectorAll('.hero__cta[href^="#"]');
    
    [...navLinks, ...ctaButtons].forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed header
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== SCROLL ANIMATIONS =====
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for scroll animations
    const animatedElements = document.querySelectorAll('.feature, .testimonial, .cta__card');
    animatedElements.forEach(el => observer.observe(el));
}

// ===== NAVIGATION HIGHLIGHT =====
function initializeNavHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav__link');

    function updateActiveNavLink() {
        const scrollPosition = window.scrollY + 100;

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
    }

    // Throttled scroll event listener
    let ticking = false;
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(function() {
                updateActiveNavLink();
                ticking = false;
            });
            ticking = true;
        }
    });
}

// ===== UTILITY FUNCTIONS =====

// Debounce function for performance optimization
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

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Enhanced form validation with additional checks
function enhancedEmailValidation(email) {
    // Basic email regex
    const basicEmailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    // More comprehensive email validation
    const comprehensiveEmailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
    
    if (!basicEmailRegex.test(email)) {
        return { valid: false, message: 'Please enter a valid email address' };
    }
    
    if (!comprehensiveEmailRegex.test(email)) {
        return { valid: false, message: 'Email format is not quite right' };
    }
    
    // Check for common mistakes
    if (email.includes('..')) {
        return { valid: false, message: 'Email cannot contain consecutive dots' };
    }
    
    if (email.startsWith('.') || email.endsWith('.')) {
        return { valid: false, message: 'Email cannot start or end with a dot' };
    }
    
    return { valid: true, message: 'Valid email address' };
}

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Handle Enter key on CTA button
    if (e.key === 'Enter') {
        const activeElement = document.activeElement;
        if (activeElement && activeElement.classList.contains('btn')) {
            activeElement.click();
        }
    }
    
    // Handle Escape key to clear forms
    if (e.key === 'Escape') {
        const emailInput = document.getElementById('email');
        const errorMessage = document.getElementById('error-message');
        if (emailInput && emailInput === document.activeElement) {
            emailInput.blur();
            clearError(errorMessage);
        }
    }
});

// Add loading state for form submission
function addLoadingState(button, isLoading) {
    if (isLoading) {
        button.disabled = true;
        button.style.opacity = '0.7';
        button.style.cursor = 'not-allowed';
        button.textContent = 'Processing...';
    } else {
        button.disabled = false;
        button.style.opacity = '1';
        button.style.cursor = 'pointer';
        button.textContent = 'Get Started For Free';
    }
}

// Performance monitoring
function measurePerformance() {
    // Measure page load performance
    window.addEventListener('load', function() {
        const navigationTiming = performance.getEntriesByType('navigation')[0];
        const pageLoadTime = navigationTiming.loadEventEnd - navigationTiming.loadEventStart;
        
        // Log performance metrics (you can send this to analytics)
        console.log('Page Load Time:', pageLoadTime + 'ms');
    });
}

// Initialize performance monitoring
measurePerformance();

// Add visual feedback for interactive elements
function initializeVisualFeedback() {
    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Initialize visual feedback
initializeVisualFeedback();

// Add CSS for ripple effect
const rippleCSS = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;

// Inject ripple CSS
const style = document.createElement('style');
style.textContent = rippleCSS;
document.head.appendChild(style);