// Masterbook777 Interactive Features
document.addEventListener('DOMContentLoaded', function() {
    
    // Navigation items active state
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Scroll animations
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
    document.querySelectorAll('.feature-item, .card, .cta-content').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });

    // Card 3D tilt effect
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        });
    });

    // Button ripple effect
    function createRipple(event) {
        const button = event.currentTarget;
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        // Remove existing ripples
        const existingRipple = button.querySelector('.ripple');
        if (existingRipple) {
            existingRipple.remove();
        }

        button.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    // Add ripple effect to all buttons
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', createRipple);
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
    });

    // Add ripple styles dynamically
    const style = document.createElement('style');
    style.textContent = `
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple-animation 0.6s ease-out;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Header scroll effect
    let lastScroll = 0;
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });

    // Counter animation for stats
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        function updateCounter() {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        }
        
        updateCounter();
    }

    // Initialize counters when in viewport
    const counters = [
        { element: null, value: 1000, suffix: '+', label: 'Games' },
        { element: null, value: 50000, suffix: '+', label: 'Players' },
        { element: null, value: 99, suffix: '%', label: 'Satisfaction' }
    ];

    // Create counter section dynamically
    const heroSection = document.querySelector('.hero');
    const counterSection = document.createElement('div');
    counterSection.className = 'counter-section';
    counterSection.innerHTML = `
        <div class="counter-grid">
            ${counters.map((counter, index) => `
                <div class="counter-item">
                    <div class="counter-value" data-target="${counter.value}">0</div>
                    <div class="counter-suffix">${counter.suffix}</div>
                    <div class="counter-label">${counter.label}</div>
                </div>
            `).join('')}
        </div>
    `;
    
    // Add counter styles
    const counterStyle = document.createElement('style');
    counterStyle.textContent = `
        .counter-section {
            margin: var(--spacing-xl) 0;
            padding: var(--spacing-lg);
            background: rgba(153, 161, 177, 0.05);
            border-radius: var(--radius-xl);
        }
        
        .counter-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: var(--spacing-lg);
            text-align: center;
        }
        
        .counter-item {
            padding: var(--spacing-md);
        }
        
        .counter-value {
            font-size: 2.5rem;
            font-weight: bold;
            color: var(--accent-gold);
            margin-bottom: var(--spacing-xs);
        }
        
        .counter-suffix {
            font-size: 1.5rem;
            color: var(--icon-primary);
            margin-bottom: var(--spacing-sm);
        }
        
        .counter-label {
            font-size: 1rem;
            color: var(--icon-primary);
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        
        @media (max-width: 768px) {
            .counter-value {
                font-size: 2rem;
            }
            .counter-suffix {
                font-size: 1.2rem;
            }
        }
    `;
    document.head.appendChild(counterStyle);

    heroSection.appendChild(counterSection);

    // Animate counters when visible
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counterValues = entry.target.querySelectorAll('.counter-value');
                counterValues.forEach((counter, index) => {
                    const target = parseInt(counter.dataset.target);
                    setTimeout(() => {
                        animateCounter(counter, target);
                    }, index * 200);
                });
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counterObserver.observe(counterSection);

    // Mobile menu toggle
    const mobileMenuToggle = document.createElement('button');
    mobileMenuToggle.className = 'mobile-menu-toggle';
    mobileMenuToggle.innerHTML = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
        </svg>
    `;
    
    mobileMenuToggle.style.cssText = `
        display: none;
        background: none;
        border: none;
        color: var(--icon-primary);
        cursor: pointer;
        padding: var(--spacing-sm);
    `;

    const navContainer = document.querySelector('.nav-container');
    navContainer.insertBefore(mobileMenuToggle, navContainer.firstChild);

    // Mobile menu functionality
    function toggleMobileMenu() {
        const navMenu = document.querySelector('.nav-menu');
        const navActions = document.querySelector('.nav-actions');
        
        if (navMenu.style.display === 'flex') {
            navMenu.style.display = 'none';
            navActions.style.display = 'none';
        } else {
            navMenu.style.display = 'flex';
            navActions.style.display = 'flex';
            navMenu.style.flexDirection = 'column';
            navMenu.style.width = '100%';
            navActions.style.width = '100%';
            navActions.style.justifyContent = 'center';
            navActions.style.marginTop = 'var(--spacing-md)';
        }
    }

    mobileMenuToggle.addEventListener('click', toggleMobileMenu);

    // Show mobile menu toggle on small screens
    const mobileMediaQuery = window.matchMedia('(max-width: 768px)');
    
    function handleMobileChange(e) {
        if (e.matches) {
            mobileMenuToggle.style.display = 'block';
            document.querySelector('.nav-menu').style.display = 'none';
            document.querySelector('.nav-actions').style.display = 'none';
        } else {
            mobileMenuToggle.style.display = 'none';
            document.querySelector('.nav-menu').style.display = 'flex';
            document.querySelector('.nav-actions').style.display = 'flex';
        }
    }
    
    mobileMediaQuery.addListener(handleMobileChange);
    handleMobileChange(mobileMediaQuery);

    // Loading animation
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease-in';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });

    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
            heroContent.style.opacity = 1 - scrolled / 800;
        }
    });

    console.log('Masterbook777 - Interactive features loaded successfully!');
});