/**
 * ==========================================================================
 * PORTFOLIO APPLICATION JAVASCRIPT
 * Core dynamic behaviors, micro-animations, and theme management.
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMobileMenu();
    initHeaderScroll();
    initTypewriter();
    initScrollReveal();
    initActiveNavOnScroll();
    initProjectFilter();
    initContactForm();
});

/* ==========================================================================
   1. SYSTEM THEME CONTROLLER (LIGHT/DARK)
   ========================================================================== */
function initTheme() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    if (!themeToggleBtn) return;

    // Set light as default always on load
    htmlElement.setAttribute('data-theme', 'light');

    // Toggle theme action
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        // Transition fade
        htmlElement.setAttribute('data-theme', newTheme);
    });
}

/* ==========================================================================
   2. MOBILE HEADER & NAVIGATION DRAWER
   ========================================================================== */
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle menu
    mobileMenuBtn.addEventListener('click', () => {
        const isOpen = navMenu.classList.contains('open');
        navMenu.classList.toggle('open');
        mobileMenuBtn.setAttribute('aria-expanded', !isOpen);
    });

    // Close when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
        });
    });

    // Close when clicking outside menu drawer on mobile
    document.addEventListener('click', (event) => {
        const isClickInsideMenu = navMenu.contains(event.target);
        const isClickBtn = mobileMenuBtn.contains(event.target);

        if (!isClickInsideMenu && !isClickBtn && navMenu.classList.contains('open')) {
            navMenu.classList.remove('open');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
        }
    });
}

/* ==========================================================================
   3. HEADER SHADOW & REDUCTION ON SCROLL
   ========================================================================== */
function initHeaderScroll() {
    const header = document.querySelector('.header');
    const backToTopBtn = document.getElementById('back-to-top');

    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Back to top button visibility
        if (backToTopBtn) {
            if (window.scrollY > 600) {
                backToTopBtn.style.opacity = '1';
                backToTopBtn.style.pointerEvents = 'all';
            } else {
                backToTopBtn.style.opacity = '0';
                backToTopBtn.style.pointerEvents = 'none';
            }
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initially

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

/* ==========================================================================
   4. DYNAMIC HERO TYPEWRITER EFFECT
   ========================================================================== */
function initTypewriter() {
    const targetElement = document.getElementById('typed-text');
    if (!targetElement) return;

    const words = ["APIs REST con NestJS", "Frontend con Next.js & Angular", "Arquitecturas modulares", "Código limpio y escalable"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const type = () => {
        const currentWord = words[wordIndex];

        if (isDeleting) {
            targetElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Deleting is faster
        } else {
            targetElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        // Typing logic checks
        if (!isDeleting && charIndex === currentWord.length) {
            typingSpeed = 2000; // Pause at end of word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // Small pause before typing next word
        }

        setTimeout(type, typingSpeed);
    };

    // Start
    setTimeout(type, 1000);
}

/* ==========================================================================
   5. SCROLL REVEAL (INTERSECTION OBSERVER)
   ========================================================================== */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');

    const observerOptions = {
        root: null,
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');

                // Animate child skill bars if it's the skills section
                if (entry.target.classList.contains('skill-category-card')) {
                    const bars = entry.target.querySelectorAll('.skill-bar-fill');
                    bars.forEach(bar => {
                        const targetWidth = bar.getAttribute('style').match(/\d+/)[0] + '%';
                        bar.style.width = targetWidth;
                    });
                }

                observer.unobserve(entry.target); // Reveal only once
            }
        });
    }, observerOptions);

    revealElements.forEach(element => {
        observer.observe(element);
    });
}

/* ==========================================================================
   6. ACTIVE NAV LINK ON SCROLL DETECTOR
   ========================================================================== */
function initActiveNavOnScroll() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const observerOptions = {
        root: null,
        threshold: 0.25, // Active when at least 25% on screen
        rootMargin: '-80px 0px -40% 0px' // Offset header height
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute('id');

                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${activeId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });
}

/* ==========================================================================
   7. PROJECTS PORTFOLIO FILTER ENGINE
   ========================================================================== */
function initProjectFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Toggle active buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');

                // Fade out transition
                card.style.opacity = '0';
                card.style.transform = 'translateY(10px) scale(0.95)';

                setTimeout(() => {
                    if (filterValue === 'all' || category === filterValue) {
                        card.style.display = 'flex';
                        // Re-trigger visual layout and fade in
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0) scale(1)';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                }, 300);
            });
        });
    });
}

/* ==========================================================================
   8. CONTACT FORM CONTROLLER & VALIDATIONS
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById('contact-form');
    const successModal = document.getElementById('success-modal');
    const closeModalBtn = document.getElementById('modal-close-btn');

    if (!form) return;

    // Direct input listeners to clear errors on fix
    const inputs = form.querySelectorAll('.form-input, .form-textarea');
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            const group = input.parentElement;
            if (group.classList.contains('invalid')) {
                validateField(input);
            }
        });
    });

    const validateField = (input) => {
        const group = input.parentElement;
        let isValid = true;

        if (input.required && !input.value.trim()) {
            isValid = false;
        } else if (input.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            isValid = emailRegex.test(input.value.trim());
        }

        if (isValid) {
            group.classList.remove('invalid');
        } else {
            group.classList.add('invalid');
        }

        return isValid;
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        let isFormValid = true;
        inputs.forEach(input => {
            const isFieldValid = validateField(input);
            if (!isFieldValid) {
                isFormValid = false;
            }
        });

        if (isFormValid) {
            const submitBtn = document.getElementById('btn-submit');
            const originalBtnHtml = submitBtn.innerHTML;

            // Show loading mockup
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';
            submitBtn.innerHTML = `
                <span>Enviando mensaje...</span>
                <div class="spinner" style="width: 16px; height: 16px; border: 2px solid rgba(255,255,255,0.3); border-top-color: #fff; border-radius: 50%; animation: spin 1s infinite linear;"></div>
            `;

            // Append spinner dynamic style if not exists
            if (!document.getElementById('spinner-style')) {
                const style = document.createElement('style');
                style.id = 'spinner-style';
                style.innerHTML = `@keyframes spin { to { transform: rotate(360deg); } }`;
                document.head.appendChild(style);
            }

            // Send form data to Formspree endpoint
            const formData = new FormData(form);
            const formEndpoint = 'https://formspree.io/f/mjgdvree'; // TODO: Reemplazar con el ID real

            fetch(formEndpoint, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            })
                .then(response => {
                    submitBtn.disabled = false;
                    submitBtn.style.opacity = '1';
                    submitBtn.innerHTML = originalBtnHtml;

                    if (response.ok) {
                        // Clear form and open success modal
                        form.reset();
                        successModal.classList.add('active');
                    } else {
                        response.json().then(data => {
                            if (Object.hasOwn(data, 'errors')) {
                                alert(data.errors.map(error => error.message).join(", "));
                            } else {
                                alert("Oops! Hubo un problema al enviar tu formulario.");
                            }
                        });
                    }
                })
                .catch(error => {
                    submitBtn.disabled = false;
                    submitBtn.style.opacity = '1';
                    submitBtn.innerHTML = originalBtnHtml;
                    alert("Oops! Ocurrió un error de conexión al enviar el formulario.");
                });
        }
    });

    // Close Success Modal Popup Window
    if (closeModalBtn && successModal) {
        closeModalBtn.addEventListener('click', () => {
            successModal.classList.remove('active');
        });

        // Close on clicking outside container
        successModal.addEventListener('click', (e) => {
            if (e.target === successModal) {
                successModal.classList.remove('active');
            }
        });

        // Escape key closes modal
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && successModal.classList.contains('active')) {
                successModal.classList.remove('active');
            }
        });
    }
}
