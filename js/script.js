document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // 1. Language Switcher (i18n)
    // ==========================================================================
    const langBtn = document.getElementById('lang-btn');
    const langText = document.getElementById('lang-text');
    const htmlTag = document.documentElement;
    
    // Check local storage for language preference, default to 'en'
    let currentLang = localStorage.getItem('portfolio_lang') || 'en';
    
    const setLanguage = (lang) => {
        // Update HTML attributes
        htmlTag.setAttribute('lang', lang);
        htmlTag.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
        
        // Update Button Text
        if(langText) {
            langText.textContent = lang === 'en' ? 'عربي' : 'EN';
        }
        
        // Update all translation strings
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations && translations[lang] && translations[lang][key]) {
                // If it contains HTML (like spans), use innerHTML, else textContent
                if (translations[lang][key].includes('<')) {
                    element.innerHTML = translations[lang][key];
                } else {
                    element.textContent = translations[lang][key];
                }
            }
        });
        
        // Specific adjustments for Arabic font if needed
        if (lang === 'ar') {
            document.body.style.fontFamily = "'Cairo', 'Outfit', sans-serif";
        } else {
            document.body.style.fontFamily = "'Outfit', 'Cairo', sans-serif";
        }
        
        // Save preference
        localStorage.setItem('portfolio_lang', lang);
    };
    
    // Initialize Language
    if (typeof translations !== 'undefined') {
        setLanguage(currentLang);
    }
    
    // Toggle Language on Click
    if (langBtn) {
        langBtn.addEventListener('click', () => {
            currentLang = currentLang === 'en' ? 'ar' : 'en';
            setLanguage(currentLang);
        });
    }

    // ==========================================================================
    // 2. Mobile Navigation Toggle
    // ==========================================================================
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links a:not(.lang-btn)'); // exclude lang btn

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Toggle hamburger icon between bars and times
            const icon = hamburger.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close mobile menu when a link is clicked
    navLinksItems.forEach(item => {
        item.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                const icon = hamburger.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    // ==========================================================================
    // 3. Navbar Styling on Scroll
    // ==========================================================================
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        // Only apply if not already forced scrolled (like in fahrasse.html)
        if (!navbar.classList.contains('forced-scrolled')) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    });
    
    // Ensure project page navbar is always scrolled style
    if (document.body.classList.contains('project-page')) {
        navbar.classList.add('scrolled', 'forced-scrolled');
    }

    // ==========================================================================
    // 4. Active Link Highlighting on Scroll
    // ==========================================================================
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinksItems.forEach(item => {
            if (item.getAttribute('href') && item.getAttribute('href').startsWith('#')) {
                item.classList.remove('active');
                if (item.getAttribute('href').includes(current) && current !== '') {
                    item.classList.add('active');
                }
            }
        });
    });

    // ==========================================================================
    // 5. Reveal Animations on Scroll
    // ==========================================================================
    const revealElements = document.querySelectorAll('.skill-category, .trait-card, .timeline-item, .project-card, .contact-item, .screenshot-card');
    
    // Initial style for reveal elements
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
    });

    const reveal = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;
        
        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            
            if (elementTop < windowHeight - elementVisible) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        });
    };

    window.addEventListener('scroll', reveal);
    reveal(); // Trigger on load

    // ==========================================================================
    // 6. Set Current Year in Footer
    // ==========================================================================
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});
