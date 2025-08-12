// Portfolio JavaScript Functionality

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavigation();
    initThemeToggle();
    initScrollAnimations();
    initStatCounters();
    initProjectModals();
    initContactForm();
    initBackToTop();
    initScrollspy();
});

// Navigation functionality
function initNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Close mobile menu
            if (navToggle && navMenu) {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            }
            
            // Get target section
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (navToggle && navMenu && !navToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    // Handle hero CTA buttons
    const viewWorkBtn = document.querySelector('.hero-buttons a[href="#projects"]');
    const downloadResumeBtn = document.querySelector('.hero-buttons a[href="#contact"]');

    if (viewWorkBtn) {
        viewWorkBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const projectsSection = document.querySelector('#projects');
            if (projectsSection) {
                const offsetTop = projectsSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    }

    if (downloadResumeBtn) {
        downloadResumeBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const contactSection = document.querySelector('#contact');
            if (contactSection) {
                const offsetTop = contactSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    }
}
// Hero section animations
class HeroAnimations {
    constructor() {
        this.dynamicTitle = document.getElementById('dynamic-title');
        this.titles = ['Software Engineer', 'React Developer', 'Node.js Expert', 'AWS Specialist', 'Python Developer', 'Full-Stack Developer'];
        this.currentIndex = 0;
        this.init();
    }

    init() {
        this.startTitleRotation();
        this.animateHeroElements();
    }

    startTitleRotation() {
        setInterval(() => {
            this.currentIndex = (this.currentIndex + 1) % this.titles.length;
            this.animateTitle(this.titles[this.currentIndex]);
        }, 3000);
    }

    animateTitle(newTitle) {
        this.dynamicTitle.style.opacity = '0';
        this.dynamicTitle.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            this.dynamicTitle.textContent = newTitle;
            this.dynamicTitle.style.opacity = '1';
            this.dynamicTitle.style.transform = 'translateY(0)';
        }, 300);
    }

    animateHeroElements() {
        const heroElements = [
            document.querySelector('.profile-image'),
            document.querySelector('.hero-name'),
            document.querySelector('.hero-title-container'),
            document.querySelector('.hero-subtitle'),
            document.querySelector('.hero-buttons'),
            document.querySelector('.social-links')
        ];

        heroElements.forEach((element, index) => {
            if (element) {
                element.style.opacity = '0';
                element.style.transform = 'translateY(50px)';
                
                setTimeout(() => {
                    element.style.transition = 'all 1s cubic-bezier(0.16, 1, 0.3, 1)';
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, index * 200);
            }
        });
    }
}
const titles = [
    'Software Engineer',
    'Full-Stack Developer',
    'React Developer',
    'Node.js Expert',
    'AWS Specialist',
    'Python Developer',
    'MERN Stack Developer',
    'Java & Spring Boot Developer',
    'REST API Architect',
    'Cloud Solutions Engineer'
    // 'Software Engineer',
    // 'React Developer',
    // 'Node.js Expert',
    // 'AWS Specialist',
    // 'Python Developer',
    // 'Full-Stack Developer'
];

let index = 0;
const heroTitle = document.querySelector('.hero-title');

setInterval(() => {
    heroTitle.textContent = titles[index];
    index = (index + 1) % titles.length; // loop back to first title
}, 2000); 
// Theme toggle functionality
function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    if (!themeToggle) return;
    
    const themeIcon = themeToggle.querySelector('.theme-icon');
    
    // Get saved theme or default to light
    const savedTheme = getStoredTheme() || 'light';
    setTheme(savedTheme);

    themeToggle.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        const currentTheme = document.documentElement.getAttribute('data-color-scheme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
    });

    function setTheme(theme) {
        document.documentElement.setAttribute('data-color-scheme', theme);
        if (themeIcon) {
            themeIcon.textContent = theme === 'light' ? '🌙' : '☀️';
        }
        storeTheme(theme);
    }

    function getStoredTheme() {
        try {
            return localStorage.getItem('theme');
        } catch (e) {
            return null;
        }
    }

    function storeTheme(theme) {
        try {
            localStorage.setItem('theme', theme);
        } catch (e) {
            // Storage not available, continue without storing
        }
    }
}

// Scroll animations
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.stat-card, .skill-category, .project-card, .cert-card, .timeline-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Animated counters for statistics
function initStatCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    let hasAnimated = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-target'));
                    const increment = target / 50;
                    let current = 0;

                    const updateCounter = () => {
                        if (current < target) {
                            current += increment;
                            stat.textContent = Math.ceil(current) + '+';
                            setTimeout(updateCounter, 50);
                        } else {
                            stat.textContent = target + '+';
                        }
                    };

                    updateCounter();
                });
            }
        });
    }, {
        threshold: 0.5
    });

    const statsSection = document.querySelector('.stats-grid');
    if (statsSection) {
        observer.observe(statsSection);
    }
}

// Project modal functionality
function initProjectModals() {
    const projectCards = document.querySelectorAll('.project-card');
    const modal = document.getElementById('project-modal');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalClose = document.getElementById('modal-close');
    const modalTitle = document.getElementById('modal-title');
    const modalDuration = document.getElementById('modal-duration');
    const modalDescription = document.getElementById('modal-description');
    const modalHighlightsList = document.getElementById('modal-highlights-list');
    const modalTechTags = document.getElementById('modal-tech-tags');

    if (!modal) return;

    // Project data
    const projectsData = [
        {
            name: "E-Commerce with MERN Stack",
            duration: "01/2024 – 03/2024",
            description: "Developed and deployed a full-stack e-commerce application using React.js on the frontend and Node.js, Express.js on the backend, handling 50+ products and 100+ transactions during user testing.",
            tech_stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Stripe", "Vercel"],
            highlights: [
                "Built and secured REST APIs for product browsing, order processing, and payment integration using Stripe",
                "Deployed on Vercel, achieving 99.9% uptime and high performance"
            ]
        },
        {
            name: "Lung Cancer Detection System",
            duration: "09/2023 – 12/2023",
            description: "Designed and implemented a transfer learning pipeline using the Xception model to detect lung cancer from 1,000+ X-ray images, achieving over 85% accuracy.",
            tech_stack: ["Python", "TensorFlow", "Xception", "Flask", "React.js"],
            highlights: [
                "Developed a Flask back-end API to expose model predictions",
                "Integrated with a React.js front-end for real-time diagnosis with prediction latency under 2 seconds per image",
                "Applied preprocessing, enhancement, and evaluation to ensure performance and security of sensitive medical data"
            ]
        },
        {
            name: "Employee Management System",
            duration: "01/2024 – 06/2024",
            description: "Developed a user-friendly web platform for booking and managing tickets, supporting up to 200+ users with concurrent seat selection and secure payment integration.",
            tech_stack: ["Angular", "Spring Boot", "MySQL"],
            highlights: [
                "Automated backend processes for 500+ bookings, cancellations, and refunds",
                "Ensured high performance through rigorous testing and seamless deployment"
            ]
        },
        {
            name: "Real-time Chatting Application",
            duration: "11/2023 – 03/2024",
            description: "Designed and developed a responsive and interactive chat interface using React.js, supporting real-time updates powered by Socket.io for 50+ simultaneous users.",
            tech_stack: ["React.js", "Socket.io", "Node.js"],
            highlights: [
                "Integrated UI components for private messaging, user status, and authentication feedback",
                "Achieved chat update latency under 500ms"
            ]
        },
        {
            name: "LMS Platform",
            duration: "06/2023 – 12/2023",
            description: "Developed and optimized RESTful APIs for user authentication, course management, and video streaming using Node.js and Express, managing 100+ courses and 1,000+ users.",
            tech_stack: ["Node.js", "Express", "MongoDB", "React"],
            highlights: [
                "Applied MongoDB indexing for performance improvements and managed secure user and course data",
                "Backend API response time under 1 second",
                "Worked closely with frontend developers for API integration and deployed backend services on Vercel"
            ]
        }
    ];

    // Add click handlers to project cards
    projectCards.forEach((card, index) => {
        const detailsBtn = card.querySelector('.project-details-btn');
        
        if (detailsBtn) {
            detailsBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                e.preventDefault();
                showProjectModal(index);
            });
        }

        // Also make the entire card clickable
        card.addEventListener('click', function(e) {
            e.preventDefault();
            showProjectModal(index);
        });
    });

    // Modal close handlers
    if (modalClose) {
        modalClose.addEventListener('click', function(e) {
            e.preventDefault();
            closeModal();
        });
    }
    
    if (modalOverlay) {
        modalOverlay.addEventListener('click', function(e) {
            e.preventDefault();
            closeModal();
        });
    }
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });

    function showProjectModal(index) {
        const project = projectsData[index];
        if (!project) return;

        if (modalTitle) modalTitle.textContent = project.name;
        if (modalDuration) modalDuration.textContent = project.duration;
        if (modalDescription) modalDescription.textContent = project.description;

        // Clear and populate highlights
        if (modalHighlightsList) {
            modalHighlightsList.innerHTML = '';
            project.highlights.forEach(highlight => {
                const li = document.createElement('li');
                li.textContent = highlight;
                modalHighlightsList.appendChild(li);
            });
        }

        // Clear and populate tech tags
        if (modalTechTags) {
            modalTechTags.innerHTML = '';
            project.tech_stack.forEach(tech => {
                const span = document.createElement('span');
                span.className = 'tech-tag';
                span.textContent = tech;
                modalTechTags.appendChild(span);
            });
        }

        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
    }
}
//new
const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filter = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
// Contact form functionality
function initContactForm() {
    const form = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Clear previous errors and status
        clearErrors();
        clearStatus();

        // Validate form
        const isValid = validateForm();

        if (isValid) {
            submitForm();
        }
    });

    function validateForm() {
        let isValid = true;
        const fields = [
            { name: 'name', label: 'Name' },
            { name: 'email', label: 'Email' },
            { name: 'subject', label: 'Subject' },
            { name: 'message', label: 'Message' }
        ];

        fields.forEach(field => {
            const input = document.getElementById(field.name);
            const errorElement = document.getElementById(`${field.name}-error`);

            if (!input || !input.value.trim()) {
                if (errorElement) {
                    showError(errorElement, `${field.label} is required`);
                }
                isValid = false;
            } else if (field.name === 'email' && !isValidEmail(input.value)) {
                if (errorElement) {
                    showError(errorElement, 'Please enter a valid email address');
                }
                isValid = false;
            }
        });

        return isValid;
    }

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function showError(element, message) {
        element.textContent = message;
        element.style.display = 'block';
    }

    function clearErrors() {
        const errorElements = document.querySelectorAll('.error-message');
        errorElements.forEach(element => {
            element.textContent = '';
            element.style.display = 'none';
        });
    }

    function clearStatus() {
        if (formStatus) {
            formStatus.className = 'form-status';
            formStatus.textContent = '';
        }
    }

    function submitForm() {
        const submitBtn = form.querySelector('button[type="submit"]');
        if (!submitBtn) return;
        
        const originalText = submitBtn.textContent;
        
        // Show loading state
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        // Simulate form submission
        setTimeout(() => {
            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;

            // Show success message
            if (formStatus) {
                formStatus.className = 'form-status success';
                formStatus.textContent = 'Thank you! Your message has been sent successfully.';
            }

            // Reset form
            form.reset();

            // Hide success message after 5 seconds
            setTimeout(() => {
                if (formStatus) {
                    formStatus.className = 'form-status';
                    formStatus.textContent = '';
                }
            }, 5000);
        }, 1500);
    }
}

// Back to top functionality
function initBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top');
    if (!backToTopBtn) return;

    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Scrollspy for navigation
function initScrollspy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    if (sections.length === 0 || navLinks.length === 0) return;

    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (current && link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Handle resize events for responsive design
window.addEventListener('resize', function() {
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    
    if (window.innerWidth > 768) {
        if (navMenu) navMenu.classList.remove('active');
        if (navToggle) navToggle.classList.remove('active');
    }
});

// Enhanced keyboard navigation
document.addEventListener('keydown', function(e) {
    // Enable keyboard navigation for project cards
    if (e.key === 'Enter' || e.key === ' ') {
        const focusedElement = document.activeElement;
        if (focusedElement && focusedElement.classList.contains('project-card')) {
            e.preventDefault();
            focusedElement.click();
        }
    }
});

// Add loading states for better UX
function showLoading(element) {
    if (element) element.classList.add('loading');
}

function hideLoading(element) {
    if (element) element.classList.remove('loading');
}

// Error handling for failed resource loads
window.addEventListener('error', function(e) {
    if (e.target && e.target.tagName === 'IMG') {
        console.warn('Failed to load image:', e.target.src);
    }
});

// Initialize touch gestures for mobile
function initTouchGestures() {
    let startY = 0;
    let startX = 0;

    document.addEventListener('touchstart', function(e) {
        if (e.touches && e.touches[0]) {
            startY = e.touches[0].clientY;
            startX = e.touches[0].clientX;
        }
    }, { passive: true });

    document.addEventListener('touchmove', function(e) {
        // Handle custom touch gestures if needed
    }, { passive: true });
}

// Initialize touch gestures
initTouchGestures();

// Smooth scrolling fallback for browsers that don't support CSS scroll-behavior
if (!CSS.supports('scroll-behavior', 'smooth')) {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}