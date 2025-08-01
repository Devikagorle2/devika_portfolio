document.addEventListener('DOMContentLoaded', function() {
    // ========== Typing Animation Fix ==========
    function initializeTyping() {
        const typedElement = document.getElementById('typed-text');
        if (!typedElement) {
            console.error("Element with ID 'typed-text' not found!");
            return;
        }

        // First set a default text as fallback
        typedElement.textContent = 'AI/ML Enthusiast';

        // Check if Typed is available
        if (typeof Typed === 'undefined') {
            console.error("Typed.js not loaded!");
            return;
        }

        // Initialize with responsive settings
        new Typed(typedElement, {
            strings: [
                'AI/ML Enthusiast',
                'Web Developer',
                'Python Programmer',
                'Problem Solver'
            ],
            typeSpeed: 50,
            backSpeed: 30,
            startDelay: 300,
            loop: true,
            showCursor: true,
            cursorChar: '|',
            smartBackspace: true,
            onBegin: function() {
                console.log("Typing animation started");
            },
            onComplete: function() {
                console.log("Typing animation completed");
            }
        });
    }

    // ========== Mobile Menu ==========
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('nav ul');
    const backdrop = document.createElement('div');
    backdrop.className = 'mobile-menu-backdrop';
    document.body.appendChild(backdrop);

    function toggleMobileMenu() {
        nav.classList.toggle('active');
        mobileMenuBtn.classList.toggle('open');
        backdrop.classList.toggle('active');
    }

    function closeMobileMenu() {
        nav.classList.remove('active');
        mobileMenuBtn.classList.remove('open');
        backdrop.classList.remove('active');
    }

    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    backdrop.addEventListener('click', closeMobileMenu);
    document.querySelectorAll('nav ul li a').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // ========== Theme Toggle ==========
    const themeToggle = document.querySelector('.theme-toggle');
    const html = document.documentElement;

    function setTheme(theme) {
        html.setAttribute('data-theme', theme);
        const icon = themeToggle.querySelector('i');
        icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        localStorage.setItem('theme', theme);
    }

    themeToggle.addEventListener('click', function() {
        const currentTheme = html.getAttribute('data-theme');
        setTheme(currentTheme === 'light' ? 'dark' : 'light');
    });

    // Initialize theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);

    // ========== Sound Toggle ==========
    const soundToggle = document.querySelector('.sound-toggle') || document.createElement('div');
    soundToggle.className = 'sound-toggle';
    soundToggle.innerHTML = '<i class="fas fa-volume-up"></i>';
    if (!document.querySelector('.sound-toggle')) {
        document.body.appendChild(soundToggle);
    }

    const keySound = document.getElementById('keySound');
    let soundEnabled = true;

    soundToggle.addEventListener('click', function() {
        soundEnabled = !soundEnabled;
        this.classList.toggle('muted');
        const icon = this.querySelector('i');
        icon.className = soundEnabled ? 'fas fa-volume-up' : 'fas fa-volume-mute';
    });

    // ========== Smooth Scrolling ==========
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                closeMobileMenu();
                history.pushState(null, null, targetId);
            }
        });
    });

    // ========== Form Submission ==========
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(this);
            console.log('Form submitted:', Object.fromEntries(formData));
            alert('Thank you for your message! I will get back to you soon.');
            this.reset();
        });
    }

    // ========== Skill Bars Animation ==========
    const skillBars = document.querySelectorAll('.skill-level');
    function animateSkillBars() {
        skillBars.forEach(bar => {
            const rect = bar.getBoundingClientRect();
            if (rect.top <= window.innerHeight && rect.bottom >= 0 && !bar.style.width) {
                bar.style.width = bar.parentElement.previousElementSibling.textContent.trim();
            }
        });
    }
    animateSkillBars();
    window.addEventListener('scroll', animateSkillBars);

    // ========== Initialize Typing After Everything Else ==========
    // Small delay to ensure everything is ready
    setTimeout(initializeTyping, 300);
});