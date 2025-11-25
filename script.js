// ===========================
// Theme Toggle
// ===========================
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', currentTheme);

themeToggle.addEventListener('click', () => {
    const theme = html.getAttribute('data-theme');
    const newTheme = theme === 'light' ? 'dark' : 'light';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});

// ===========================
// Mobile Navigation
// ===========================
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');

mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ===========================
// Navbar Scroll Effect
// ===========================
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ===========================
// Smooth Scrolling
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 70; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===========================
// Intersection Observer for Animations
// ===========================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all sections for fade-in animation
const sections = document.querySelectorAll('section');
sections.forEach(section => {
    section.classList.add('fade-in-element');
    observer.observe(section);
});

// Observe service cards with stagger
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach((card, index) => {
    card.classList.add('fade-in-element', `fade-in-stagger-${Math.min(index + 1, 6)}`);
    observer.observe(card);
});

// Observe portfolio items with stagger
const portfolioItems = document.querySelectorAll('.portfolio-item');
portfolioItems.forEach((item, index) => {
    item.classList.add('fade-in-element', `fade-in-stagger-${Math.min(index + 1, 6)}`);
    observer.observe(item);
});

// Observe testimonial cards with stagger
const testimonialCards = document.querySelectorAll('.testimonial-card');
testimonialCards.forEach((card, index) => {
    card.classList.add('fade-in-element', `fade-in-stagger-${Math.min(index + 1, 6)}`);
    observer.observe(card);
});

// ===========================
// EmailJS Configuration
// ===========================
// Initialize EmailJS with public key
// NOTE: Replace these with your own EmailJS credentials from https://www.emailjs.com/
emailjs.init('3b4JM8Db3tFznH0Y8'); // You'll need to create a free account and replace this

// ===========================
// Contact Form Handling
// ===========================
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Show loading state
    const submitBtn = contactForm.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = 'Sending...';
    submitBtn.disabled = true;
    
    try {
        // Send email using EmailJS
        // Template parameters - these will be available in your EmailJS template
        const templateParams = {
            from_name: document.getElementById('name').value,
            from_email: document.getElementById('email').value,
            project_type: document.getElementById('project').value,
            budget: document.getElementById('budget').value,
            message: document.getElementById('message').value,
            to_email: 'sachan724aryan@gmail.com'
        };
        
        // Send the email
        // NOTE: Replace 'YOUR_SERVICE_ID' and 'YOUR_TEMPLATE_ID' with your actual IDs from EmailJS
        await emailjs.send('service_9nx606p', 'template_2x9ysqp', templateParams);
        
        // Show success message
        formMessage.textContent = 'Thank you! Your message has been sent successfully. I\'ll get back to you soon!';
        formMessage.className = 'form-message success';
        
        // Reset form
        contactForm.reset();
        
    } catch (error) {
        console.error('EmailJS Error:', error);
        
        // Show error message
        formMessage.textContent = 'Oops! Something went wrong. Please try again or contact me directly at sachan724aryan@gmail.com';
        formMessage.className = 'form-message error';
    }
    
    // Reset button
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;
    
    // Hide message after 5 seconds
    setTimeout(() => {
        formMessage.className = 'form-message';
    }, 5000);
});

// ===========================
// Form Validation
// ===========================
const formInputs = contactForm.querySelectorAll('input, select, textarea');

formInputs.forEach(input => {
    input.addEventListener('blur', () => {
        if (input.hasAttribute('required') && !input.value.trim()) {
            input.classList.add('form-input-error');
            input.classList.remove('form-input-valid', 'form-input-focus');
        } else {
            input.classList.add('form-input-valid');
            input.classList.remove('form-input-error', 'form-input-focus');
        }
    });
    
    input.addEventListener('focus', () => {
        input.classList.add('form-input-focus');
        input.classList.remove('form-input-error', 'form-input-valid');
    });
});

// Email validation
const emailInput = document.getElementById('email');
emailInput.addEventListener('blur', () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput.value && !emailRegex.test(emailInput.value)) {
        emailInput.classList.add('form-input-error');
        emailInput.classList.remove('form-input-valid');
    }
});

// ===========================
// Dynamic Stats Counter
// ===========================
const stats = document.querySelectorAll('.stat-number');

const animateStats = () => {
    stats.forEach(stat => {
        const target = stat.textContent;
        const isNumber = /^\d+$/.test(target);
        
        if (isNumber) {
            const targetValue = parseInt(target);
            let current = 0;
            const increment = targetValue / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= targetValue) {
                    stat.textContent = targetValue + '+';
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(current) + '+';
                }
            }, 30);
        }
    });
};

// Trigger stats animation when hero section is visible
const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateStats();
            heroObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    heroObserver.observe(heroStats);
}

// ===========================
// Active Navigation Link
// ===========================
const updateActiveLink = () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) {
                navLink.classList.add('active');
            }
        }
    });
};

window.addEventListener('scroll', updateActiveLink);

// ===========================
// Parallax Effect for Hero Orbs (using CSS variables)
// ===========================
const orbs = document.querySelectorAll('.gradient-orb');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    orbs.forEach((orb, index) => {
        const speed = 0.5 + (index * 0.1);
        const translateY = scrolled * speed;
        orb.style.setProperty('--parallax-y', `${translateY}px`);
    });
});

// ===========================
// Initialize
// ===========================
document.addEventListener('DOMContentLoaded', () => {
    // Add loaded class for page fade-in
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
    
    // Log welcome message
    console.log('%c👋 Welcome to my portfolio!', 'font-size: 20px; font-weight: bold; color: #6366f1;');
    console.log('%cInterested in working together? Let\'s chat!', 'font-size: 14px; color: #64748b;');
});
