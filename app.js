// Portfolio JavaScript functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initLoader();
    initNavigation();
    initThemeToggle();
    initScrollAnimations();
    initCounterAnimations();
    initSkillBars();
    initContactForm();
    initBackToTop();
    initMobileMenu();
});

// Loading Animation
function initLoader() {
    const loader = document.getElementById('loader');
    
    // Hide loader after page loads
    window.addEventListener('load', function() {
        setTimeout(() => {
            if (loader) {
                loader.classList.add('hidden');
                // Remove loader from DOM after animation
                setTimeout(() => {
                    if (loader.parentNode) {
                        loader.parentNode.removeChild(loader);
                    }
                }, 500);
            }
        }, 1000);
    });
}

// Navigation Functionality - Fixed
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const navbarHeight = navbar ? navbar.offsetHeight : 80;
                    const offsetTop = targetSection.offsetTop - navbarHeight;
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });

                    // Close mobile menu if open
                    const navbarCollapse = document.getElementById('navbarNav');
                    if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                        const navbarToggler = document.querySelector('.navbar-toggler');
                        if (navbarToggler) {
                            navbarToggler.click();
                        }
                    }
                }
            }
        });
    });

    // Update active nav link and navbar background on scroll
    function updateNavigation() {
        const scrollPosition = window.scrollY + 100;

        // Change navbar background on scroll
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }

        // Update active nav link
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active'));
                const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }

    window.addEventListener('scroll', debounce(updateNavigation, 10));
    updateNavigation(); // Initial call
}

// Theme Toggle Functionality - Fixed
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) {
        console.warn('Theme toggle button not found');
        return;
    }
    
    const themeIcon = themeToggle.querySelector('i');
    
    // Check for saved theme or default to light
    const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
    applyTheme(savedTheme);
    updateThemeIcon(savedTheme);

    themeToggle.addEventListener('click', function(e) {
        e.preventDefault();
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        applyTheme(newTheme);
        localStorage.setItem('portfolio-theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        document.body.setAttribute('data-theme', theme);
    }

    function updateThemeIcon(theme) {
        if (themeIcon) {
            themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        }
    }
}

// Scroll Animations
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.card, .skill-item, .contact-info, .about-content, .hero-content');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in', 'visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(element => {
        element.classList.add('fade-in');
        observer.observe(element);
    });
}

// Counter Animations
function initCounterAnimations() {
    const counters = document.querySelectorAll('[data-count]');
    let countersAnimated = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersAnimated) {
                countersAnimated = true;
                animateCounters();
            }
        });
    }, {
        threshold: 0.5
    });

    const heroStats = document.querySelector('.hero-stats');
    if (heroStats && counters.length > 0) {
        observer.observe(heroStats);
    }

    function animateCounters() {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'));
            const duration = 2000; // 2 seconds
            const start = performance.now();
            
            function updateCounter(currentTime) {
                const elapsed = currentTime - start;
                const progress = Math.min(elapsed / duration, 1);
                
                // Easing function for smooth animation
                const easeOutCubic = 1 - Math.pow(1 - progress, 3);
                const currentValue = Math.floor(easeOutCubic * target);
                
                counter.textContent = currentValue;
                
                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            }
            
            requestAnimationFrame(updateCounter);
        });
    }
}

// Skill Bars Animation
function initSkillBars() {
    const skillItems = document.querySelectorAll('.skill-item');
    let skillsAnimated = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !skillsAnimated) {
                skillsAnimated = true;
                animateSkillBars();
            }
        });
    }, {
        threshold: 0.3
    });

    const skillsSection = document.getElementById('skills');
    if (skillsSection && skillItems.length > 0) {
        observer.observe(skillsSection);
    }

    function animateSkillBars() {
        skillItems.forEach((item, index) => {
            const skillLevel = item.getAttribute('data-skill');
            const progressBar = item.querySelector('.skill-progress');
            
            if (progressBar && skillLevel) {
                setTimeout(() => {
                    progressBar.style.width = skillLevel + '%';
                }, index * 200);
            }
        });
    }
}

// Contact Form Functionality - Enhanced
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) {
        console.warn('Contact form not found');
        return;
    }
    
    const inputs = form.querySelectorAll('input, textarea');

    // Form validation
    function validateField(field) {
        const value = field.value.trim();
        const errorElement = field.parentNode.querySelector('.form-error');
        let isValid = true;
        let errorMessage = '';

        // Remove previous validation classes
        field.classList.remove('error', 'success');

        // Get field label
        const label = field.previousElementSibling;
        const fieldName = label ? label.textContent.replace('*', '').trim() : 'Field';

        // Validation rules
        if (value === '') {
            errorMessage = `${fieldName} is required`;
            isValid = false;
        } else {
            switch (field.type) {
                case 'email':
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(value)) {
                        errorMessage = 'Please enter a valid email address';
                        isValid = false;
                    }
                    break;
                case 'text':
                    if (field.id === 'name' && value.length < 2) {
                        errorMessage = 'Name must be at least 2 characters';
                        isValid = false;
                    } else if (field.id === 'subject' && value.length < 3) {
                        errorMessage = 'Subject must be at least 3 characters';
                        isValid = false;
                    }
                    break;
                default:
                    if (field.tagName.toLowerCase() === 'textarea' && value.length < 10) {
                        errorMessage = 'Message must be at least 10 characters';
                        isValid = false;
                    }
                    break;
            }
        }

        // Show/hide error message
        if (errorElement) {
            if (isValid) {
                field.classList.add('success');
                errorElement.classList.remove('show');
                errorElement.textContent = '';
            } else {
                field.classList.add('error');
                errorElement.classList.add('show');
                errorElement.textContent = errorMessage;
            }
        }

        return isValid;
    }

    // Real-time validation
    inputs.forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => {
            if (input.classList.contains('error')) {
                validateField(input);
            }
        });
    });

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        let isFormValid = true;
        
        // Validate all fields
        inputs.forEach(input => {
            if (!validateField(input)) {
                isFormValid = false;
            }
        });

        if (isFormValid) {
            // Show success message (simulate form submission)
            showFormMessage('success', 'Thank you! Your message has been sent successfully. I\'ll get back to you soon!');
            form.reset();
            
            // Remove success classes
            inputs.forEach(input => {
                input.classList.remove('success');
            });
        } else {
            showFormMessage('error', 'Please fix the errors above and try again.');
        }
    });

    function showFormMessage(type, message) {
        // Remove existing messages
        const existingMessage = document.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Create message element
        const messageElement = document.createElement('div');
        messageElement.className = `form-message alert alert-${type === 'success' ? 'success' : 'danger'}`;
        messageElement.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'} me-2"></i>
            ${message}
        `;

        // Insert message before form
        form.parentNode.insertBefore(messageElement, form);

        // Auto-remove message after 5 seconds
        setTimeout(() => {
            if (messageElement.parentNode) {
                messageElement.remove();
            }
        }, 5000);

        // Scroll to message
        messageElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

// Back to Top Button
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    if (!backToTopBtn) return;

    function toggleBackToTop() {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    }

    window.addEventListener('scroll', debounce(toggleBackToTop, 100));

    backToTopBtn.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Mobile Menu Functionality
function initMobileMenu() {
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.getElementById('navbarNav');

    if (!navbarToggler || !navbarCollapse) return;

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navbarToggler.contains(e.target) && !navbarCollapse.contains(e.target)) {
            if (navbarCollapse.classList.contains('show')) {
                navbarToggler.click();
            }
        }
    });

    // Close mobile menu when window is resized to desktop
    window.addEventListener('resize', debounce(function() {
        if (window.innerWidth >= 992 && navbarCollapse.classList.contains('show')) {
            navbarToggler.click();
        }
    }, 250));

    // Close mobile menu when nav link is clicked
    const navLinks = navbarCollapse.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navbarCollapse.classList.contains('show')) {
                setTimeout(() => {
                    navbarToggler.click();
                }, 100);
            }
        });
    });
}

// Utility Functions

// Debounce function for scroll events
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

// Email functionality (opens default email client)
function sendEmail() {
    const email = 'kavyajyothula1@gmail.com';
    const subject = 'Portfolio Contact';
    const body = 'Hello Kavya,\n\nI would like to get in touch with you regarding...';
    
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

// Social media links (to be updated with actual URLs)
function openSocialLink(platform) {
    const links = {
        linkedin: '#',
        github: '#',
        twitter: '#'
    };
    
    if (links[platform] && links[platform] !== '#') {
        window.open(links[platform], '_blank');
    }
}

// Error handling for missing elements
function handleMissingElements() {
    const requiredElements = [
        { id: 'navbar', name: 'Navigation bar' },
        { id: 'themeToggle', name: 'Theme toggle button' },
        { id: 'contactForm', name: 'Contact form' },
        { id: 'backToTop', name: 'Back to top button' }
    ];
    
    requiredElements.forEach(element => {
        const el = document.getElementById(element.id);
        if (!el) {
            console.warn(`${element.name} (id: '${element.id}') not found`);
        }
    });
}

// Initialize error handling
handleMissingElements();

// Add custom styles for form messages and theme transitions
const customStyles = `
    .form-message {
        margin-bottom: 1rem;
        padding: 1rem;
        border-radius: 0.5rem;
        display: flex;
        align-items: center;
        animation: slideInDown 0.3s ease;
    }
    
    @keyframes slideInDown {
        from {
            opacity: 0;
            transform: translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .alert-success {
        background-color: rgba(var(--color-success-rgb), 0.1);
        color: var(--color-success);
        border: 1px solid rgba(var(--color-success-rgb), 0.2);
    }
    
    .alert-danger {
        background-color: rgba(var(--color-error-rgb), 0.1);
        color: var(--color-error);
        border: 1px solid rgba(var(--color-error-rgb), 0.2);
    }
    
    /* Theme transition */
    * {
        transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
    }
    
    /* Ensure theme toggle is visible */
    .theme-toggle {
        display: inline-flex !important;
        align-items: center;
        justify-content: center;
        width: 40px;
        height: 40px;
        margin-left: auto;
        margin-right: 1rem;
    }
    
    @media (max-width: 991px) {
        .theme-toggle {
            margin-right: 0.5rem;
        }
    }
`;

// Add styles to document
const styleSheet = document.createElement('style');
styleSheet.textContent = customStyles;
document.head.appendChild(styleSheet);

// Initialize theme on load
document.addEventListener('DOMContentLoaded', function() {
    const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    document.body.setAttribute('data-theme', savedTheme);
});