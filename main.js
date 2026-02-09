// MasterBet777 - Main JavaScript File
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    const mobileOverlay = document.querySelector('.mobile-menu-overlay');
    
    mobileMenuToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        mainNav.classList.toggle('active');
        mobileOverlay.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        if (mainNav.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });
    
    // Close mobile menu when clicking overlay
    mobileOverlay.addEventListener('click', function() {
        mobileMenuToggle.classList.remove('active');
        mainNav.classList.remove('active');
        mobileOverlay.classList.remove('active');
        document.body.style.overflow = '';
    });
    
    // Close mobile menu when clicking nav links
    const mobileNavLinks = document.querySelectorAll('.nav-menu a');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenuToggle.classList.remove('active');
            mainNav.classList.remove('active');
            mobileOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // Login and Register button functionality
    const loginBtn = document.querySelector('.btn-login');
    const registerBtn = document.querySelector('.btn-register');
    
    loginBtn.addEventListener('click', function() {
        // Placeholder for login functionality
        alert('Login functionality will be implemented here');
        // Future: Open login modal or redirect to login page
    });
    
    registerBtn.addEventListener('click', function() {
        // Placeholder for register functionality
        alert('Register functionality will be implemented here');
        // Future: Open registration modal or redirect to registration page
    });

    // Table Games Carousel
    const tableCarousel = document.querySelector('.table-games-carousel');
    const tablePrevBtn = document.querySelectorAll('.prev-btn')[1]; // Second prev button (table games)
    const tableNextBtn = document.querySelectorAll('.next-btn')[1]; // Second next button (table games)
    
    if (tableCarousel && tablePrevBtn && tableNextBtn) {
        const cardWidth = 200;
        const gap = 20;
        const scrollAmount = cardWidth + gap;
        
        function updateTableCarouselButtons() {
            const currentScroll = tableCarousel.scrollLeft;
            const maxScroll = tableCarousel.scrollWidth - tableCarousel.clientWidth;
            
            // Disable/enable buttons based on scroll position
            tablePrevBtn.disabled = currentScroll <= 1;
            tableNextBtn.disabled = currentScroll >= maxScroll - 1;
        }
        
        tablePrevBtn.addEventListener('click', function() {
            if (!tablePrevBtn.disabled) {
                const newScroll = Math.max(0, tableCarousel.scrollLeft - scrollAmount);
                tableCarousel.scrollTo({
                    left: newScroll,
                    behavior: 'smooth'
                });
            }
        });
        
        tableNextBtn.addEventListener('click', function() {
            if (!tableNextBtn.disabled) {
                const newScroll = tableCarousel.scrollLeft + scrollAmount;
                tableCarousel.scrollTo({
                    left: newScroll,
                    behavior: 'smooth'
                });
            }
        });
        
        // Update buttons on scroll
        tableCarousel.addEventListener('scroll', updateTableCarouselButtons);
        
        // Initial button state after DOM is ready
        setTimeout(updateTableCarouselButtons, 100);
        
        // Debug log to verify table carousel is working
        console.log('Table carousel initialized with', tableCarousel.children.length, 'game cards');
    }



    // Smooth Scrolling for Navigation Links
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Update active nav link
                navLinks.forEach(nav => nav.classList.remove('active'));
                this.classList.add('active');
                
                // Close mobile menu
                mainNav.classList.remove('active');
                const menuIcon = mobileMenuToggle.querySelector('i');
                menuIcon.classList.add('fa-bars');
                menuIcon.classList.remove('fa-times');
            }
        });
    });


        });
    ;



    // Bet Slip Functionality


    // Favorite Games Toggle
    const favoriteBtns = document.querySelectorAll('.favorite-btn');
    favoriteBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const icon = this.querySelector('i');
            icon.classList.toggle('far');
            icon.classList.toggle('fas');
            this.classList.toggle('active');
            
            const gameName = this.closest('.game-details').querySelector('h4').textContent;
            if (this.classList.contains('active')) {
                showNotification(`${gameName} added to favorites!`);
            } else {
                showNotification(`${gameName} removed from favorites`);
            }
        });
    });

    // Game Play Buttons
    document.querySelectorAll('.play-game-btn, .play-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const gameName = this.closest('.game-item, .game-card').querySelector('h3, h4').textContent;
            
            if (this.classList.contains('demo-btn')) {
                showNotification(`Starting demo mode for ${gameName}...`);
            } else {
                // Show login/register modal if not logged in
                const modal = createModal(
                    'Login Required',
                    'Please login or register to play for real money.',
                    () => {
                        showNotification('Redirecting to login page...');
                        closeModal();
                    },
                    'Play Now'
                );
            }
        });
    });



    // Live Casino Join Buttons


    // Login and Register Buttons
    document.querySelector('.login-btn').addEventListener('click', function() {
        const modal = createLoginModal('Login');
    });

    document.querySelector('.register-btn').addEventListener('click', function() {
        const modal = createLoginModal('Register');
    });

    // Modal Functions
    function createModal(title, content, onConfirm, confirmText = 'Confirm') {
        // Remove existing modal
        const existingModal = document.querySelector('.modal-overlay');
        if (existingModal) {
            existingModal.remove();
        }

        const modalHTML = `
            <div class="modal-overlay">
                <div class="modal">
                    <div class="modal-header">
                        <h3>${title}</h3>
                        <button class="modal-close">&times;</button>
                    </div>
                    <div class="modal-body">
                        <p>${content}</p>
                    </div>
                    <div class="modal-footer">
                        <button class="modal-cancel">Cancel</button>
                        <button class="modal-confirm">${confirmText}</button>
                    </div>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        const modalOverlay = document.querySelector('.modal-overlay');
        const modalClose = document.querySelector('.modal-close');
        const modalCancel = document.querySelector('.modal-cancel');
        const modalConfirm = document.querySelector('.modal-confirm');

        function closeModal() {
            modalOverlay.remove();
        }

        modalClose.addEventListener('click', closeModal);
        modalCancel.addEventListener('click', closeModal);
        modalConfirm.addEventListener('click', onConfirm);
        modalOverlay.addEventListener('click', function(e) {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });

        return {
            close: closeModal
        };
    }

    function createLoginModal(type) {
        const modalHTML = `
            <div class="modal-overlay">
                <div class="modal login-modal">
                    <div class="modal-header">
                        <h3>${type}</h3>
                        <button class="modal-close">&times;</button>
                    </div>
                    <div class="modal-body">
                        <form class="auth-form">
                            <div class="form-group">
                                <label for="email">Email</label>
                                <input type="email" id="email" name="email" required>
                            </div>
                            <div class="form-group">
                                <label for="password">Password</label>
                                <input type="password" id="password" name="password" required>
                            </div>
                            ${type === 'Register' ? `
                                <div class="form-group">
                                    <label for="confirm-password">Confirm Password</label>
                                    <input type="password" id="confirm-password" name="confirm-password" required>
                                </div>
                                <div class="form-group">
                                    <label>
                                        <input type="checkbox" name="terms" required>
                                        I agree to the Terms & Conditions
                                    </label>
                                </div>
                            ` : ''}
                            <div class="form-actions">
                                <button type="submit" class="auth-submit-btn">${type}</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        const modalOverlay = document.querySelector('.modal-overlay');
        const modalClose = document.querySelector('.modal-close');
        const authForm = document.querySelector('.auth-form');

        function closeModal() {
            modalOverlay.remove();
        }

        modalClose.addEventListener('click', closeModal);
        modalOverlay.addEventListener('click', function(e) {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });

        authForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(this);
            
            // Simulate authentication
            showNotification(`${type} successful! Welcome to MasterBet777!`);
            
            // Update UI to show logged in state
            updateAuthUI(true);
            
            closeModal();
        });
    }

    function updateAuthUI(isLoggedIn) {
        const userArea = document.querySelector('.user-area');
        if (isLoggedIn) {
            userArea.innerHTML = `
                <div class="balance-display">
                    <i class="fas fa-wallet"></i>
                    <span>$500.00</span>
                </div>
                <div class="user-menu">
                    <button class="user-avatar">
                        <i class="fas fa-user"></i>
                    </button>
                </div>
                <button class="logout-btn">Logout</button>
                <button class="mobile-menu-toggle">
                    <i class="fas fa-bars"></i>
                </button>
            `;
            
            // Re-attach event listeners
            document.querySelector('.logout-btn').addEventListener('click', function() {
                updateAuthUI(false);
                showNotification('Logged out successfully');
            });
            
            // Re-attach mobile menu toggle
            const newMobileMenuToggle = document.querySelector('.mobile-menu-toggle');
            const newMainNav = document.querySelector('.main-nav ul');
            newMobileMenuToggle.addEventListener('click', function() {
                newMainNav.classList.toggle('active');
                const icon = this.querySelector('i');
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            });
        }
    }

    function closeModal() {
        const modal = document.querySelector('.modal-overlay');
        if (modal) {
            modal.remove();
        }
    }

    // Notification System
    function showNotification(message, type = 'success') {
        // Remove existing notifications
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        const notificationHTML = `
            <div class="notification ${type}">
                <div class="notification-content">
                    <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
                    <span>${message}</span>
                </div>
                <button class="notification-close">&times;</button>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', notificationHTML);
        
        const notification = document.querySelector('.notification');
        const closeBtn = notification.querySelector('.notification-close');

        // Auto-remove after 3 seconds
        setTimeout(() => {
            if (notification && notification.parentElement) {
                notification.remove();
            }
        }, 3000);

        closeBtn.addEventListener('click', () => {
            notification.remove();
        });

        // Entrance animation
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
    }

    // Scroll Effects
    let lastScroll = 0;
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // Hide/show header on scroll
        if (currentScroll > lastScroll && currentScroll > 100) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScroll = currentScroll;
        
        // Add shadow to header on scroll
        if (currentScroll > 10) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.game-card').forEach(el => {
        observer.observe(el);
    });

    // Keyboard Navigation
    document.addEventListener('keydown', function(e) {
        // Escape key to close modals
        if (e.key === 'Escape') {
            closeModal();
        }
        
        // Ctrl/Cmd + B to toggle bet slip
        if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
            e.preventDefault();
            betSlip.classList.toggle('minimized');
        }
    });

    // Initialize animations on page load
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);



    // Console welcome message
    console.log('%c🎰 Welcome to MasterBet777! 🎲', 'font-size: 20px; color: #FFD700; font-weight: bold;');
    console.log('%cYour premier sports betting and casino destination', 'color: #DC143C; font-size: 14px;');
