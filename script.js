/* ========================================
   DOCART — Main Script (Redesigned)
   ======================================== */

(function() {
    'use strict';

    // ========================================
    // DOM Elements
    // ========================================
    const header = document.getElementById('header');
    const nav = document.getElementById('nav');
    const burger = document.getElementById('burger');
    const navLinks = document.querySelectorAll('.header__nav-link');

    // ========================================
    // Header Scroll Effect
    // ========================================
    function handleHeaderScroll() {
        if (window.scrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    // Throttled scroll handler
    let scrollTicking = false;
    function onScroll() {
        if (!scrollTicking) {
            requestAnimationFrame(() => {
                handleHeaderScroll();
                scrollTicking = false;
            });
            scrollTicking = true;
        }
    }

    // ========================================
    // Mobile Menu
    // ========================================
    function toggleMenu() {
        const isExpanded = burger.getAttribute('aria-expanded') === 'true';
        burger.setAttribute('aria-expanded', !isExpanded);
        nav.classList.toggle('is-open');
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = isExpanded ? '' : 'hidden';
    }

    function closeMenu() {
        burger.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
        document.body.style.overflow = '';
    }

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close menu on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && nav.classList.contains('is-open')) {
            closeMenu();
            burger.focus();
        }
    });

    // Close menu on click outside
    document.addEventListener('click', (e) => {
        if (nav.classList.contains('is-open') && 
            !nav.contains(e.target) && 
            !burger.contains(e.target)) {
            closeMenu();
        }
    });

    // ========================================
    // Smooth Scroll for Anchor Links
    // ========================================
    function handleAnchorClick(e) {
        const href = this.getAttribute('href');
        
        if (href && href.startsWith('#')) {
            const targetId = href.slice(1);
            const target = document.getElementById(targetId);
            
            if (target) {
                e.preventDefault();
                
                const headerHeight = header.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Focus target for accessibility
                target.setAttribute('tabindex', '-1');
                target.focus({ preventScroll: true });
            }
        }
    }

    // ========================================
    // Intersection Observer for Animations
    // ========================================
    function initScrollAnimations() {
        // Check for reduced motion preference
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        
        if (prefersReducedMotion) {
            // Show all elements immediately
            document.querySelectorAll('[class*="animate-"]:not(.is-visible)').forEach(el => {
                el.classList.add('is-visible');
            });
            return;
        }

        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -10% 0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe all animated elements
        const animatedElements = document.querySelectorAll('[class*="animate-"]:not(.is-visible)');
        animatedElements.forEach(el => {
            observer.observe(el);
        });

        // Fallback: immediately show elements already in viewport
        const checkVisibility = () => {
            const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
            animatedElements.forEach(el => {
                const rect = el.getBoundingClientRect();
                if (rect.top < viewportHeight * 0.9 && rect.bottom > 0) {
                    el.classList.add('is-visible');
                    observer.unobserve(el);
                }
            });
        };

        // Run immediately
        checkVisibility();
        
        // Also run after a frame
        requestAnimationFrame(checkVisibility);
        
        // Safety net: force-show all animated elements after 1.5s
        setTimeout(() => {
            animatedElements.forEach(el => {
                if (!el.classList.contains('is-visible')) {
                    el.classList.add('is-visible');
                    observer.unobserve(el);
                }
            });
        }, 1500);
    }

    // ========================================
    // Add animation classes to elements
    // ========================================
    function addAnimationClasses() {
        // Hero section
        const heroContent = document.querySelector('.hero__content');
        if (heroContent) {
            heroContent.classList.add('animate-fade-up');
        }
        
        const heroVisual = document.querySelector('.hero__visual');
        if (heroVisual) {
            heroVisual.classList.add('animate-slide-right');
        }

        // Services section
        const servicesGrid = document.querySelector('.services__grid');
        if (servicesGrid) {
            servicesGrid.setAttribute('data-stagger', '');
            servicesGrid.querySelectorAll('.service-card').forEach((el, i) => {
                el.classList.add('animate-fade-up');
                el.style.transitionDelay = `${i * 100}ms`;
            });
        }

        // About section
        const aboutVisual = document.querySelector('.about__visual');
        if (aboutVisual) {
            aboutVisual.classList.add('animate-slide-left');
        }
        
        const aboutContent = document.querySelector('.about__content');
        if (aboutContent) {
            aboutContent.classList.add('animate-fade-up');
        }

        // Advantages section
        const advantagesList = document.querySelector('.advantages__list');
        if (advantagesList) {
            advantagesList.setAttribute('data-stagger', '');
            advantagesList.querySelectorAll('.advantage-item').forEach((el, i) => {
                el.classList.add('animate-fade-up');
                el.style.transitionDelay = `${i * 100}ms`;
            });
        }

        // Reviews section
        const reviewsTrack = document.querySelector('.reviews__track');
        if (reviewsTrack) {
            reviewsTrack.setAttribute('data-stagger', '');
            reviewsTrack.querySelectorAll('.review-card').forEach((el, i) => {
                el.classList.add('animate-fade-up');
                el.style.transitionDelay = `${i * 100}ms`;
            });
        }

        // Contacts section
        const contactsInfo = document.querySelector('.contacts__info');
        if (contactsInfo) {
            contactsInfo.classList.add('animate-slide-left');
        }
        
        const contactsMap = document.querySelector('.contacts__map-wrapper');
        if (contactsMap) {
            contactsMap.classList.add('animate-slide-right');
        }

        // Footer
        const footerMain = document.querySelector('.footer__main');
        if (footerMain) {
            footerMain.setAttribute('data-stagger', '');
            footerMain.querySelectorAll('.footer__brand, .footer__nav, .footer__contacts').forEach((el, i) => {
                el.classList.add('animate-fade-up');
                el.style.transitionDelay = `${i * 100}ms`;
            });
        }
    }

    // ========================================
    // Reviews Slider
    // ========================================
    function initReviewsSlider() {
        const slider = document.querySelector('[data-reviews]');
        if (!slider) return;

        const track = slider.querySelector('.reviews__track');
        const cards = slider.querySelectorAll('.review-card');
        const prevBtn = slider.querySelector('.reviews__btn--prev');
        const nextBtn = slider.querySelector('.reviews__btn--next');
        const dotsContainer = slider.querySelector('.reviews__dots');

        if (!track || cards.length === 0) return;

        let currentIndex = 0;
        const cardsPerView = getCardsPerView();
        const maxIndex = Math.max(0, cards.length - cardsPerView);

        // Create dots
        function createDots() {
            dotsContainer.innerHTML = '';
            for (let i = 0; i <= maxIndex; i++) {
                const dot = document.createElement('button');
                dot.className = 'reviews__dot';
                dot.setAttribute('aria-label', `Отзыв ${i + 1}`);
                dot.setAttribute('type', 'button');
                dot.addEventListener('click', () => goToSlide(i));
                dotsContainer.appendChild(dot);
            }
            updateDots();
        }

        function getCardsPerView() {
            if (window.innerWidth < 768) return 1;
            return 2;
        }

        function goToSlide(index) {
            currentIndex = Math.max(0, Math.min(index, maxIndex));
            const cardWidth = cards[0].offsetWidth + 24; // card + gap
            track.scrollTo({
                left: currentIndex * cardWidth,
                behavior: 'smooth'
            });
            updateControls();
        }

        function updateControls() {
            prevBtn.disabled = currentIndex === 0;
            nextBtn.disabled = currentIndex >= maxIndex;
            updateDots();
        }

        function updateDots() {
            const dots = dotsContainer.querySelectorAll('.reviews__dot');
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentIndex);
            });
        }

        function handleResize() {
            const newCardsPerView = getCardsPerView();
            const newMaxIndex = Math.max(0, cards.length - newCardsPerView);
            if (currentIndex > newMaxIndex) {
                currentIndex = newMaxIndex;
            }
            createDots();
            goToSlide(currentIndex);
        }

        // Event listeners
        prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
        nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

        // Keyboard navigation
        track.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                goToSlide(currentIndex - 1);
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                goToSlide(currentIndex + 1);
            }
        });

        // Sync dots on scroll
        let scrollTimeout;
        track.addEventListener('scroll', () => {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                const cardWidth = cards[0].offsetWidth + 24;
                const newIndex = Math.round(track.scrollLeft / cardWidth);
                if (newIndex !== currentIndex && newIndex >= 0 && newIndex <= maxIndex) {
                    currentIndex = newIndex;
                    updateControls();
                }
            }, 100);
        }, { passive: true });

        // Handle resize
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(handleResize, 100);
        });

        // Initialize
        createDots();
        updateControls();

        // Make track focusable for keyboard
        track.setAttribute('tabindex', '0');
    }

    // ========================================
    // Lazy Loading for Images
    // ========================================
    function initLazyLoading() {
        if ('loading' in HTMLImageElement.prototype) {
            // Native lazy loading supported
            document.querySelectorAll('img[loading="lazy"]').forEach(img => {
                img.loading = 'lazy';
            });
        } else {
            // Fallback for browsers without native lazy loading
            const lazyImages = document.querySelectorAll('img[loading="lazy"]');
            
            if ('IntersectionObserver' in window) {
                const imageObserver = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            const img = entry.target;
                            img.src = img.dataset.src || img.src;
                            img.removeAttribute('loading');
                            imageObserver.unobserve(img);
                        }
                    });
                });

                lazyImages.forEach(img => imageObserver.observe(img));
            }
        }
    }

    // ========================================
    // Phone Link Tracking (optional analytics)
    // ========================================
    function initPhoneTracking() {
        const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
        
        phoneLinks.forEach(link => {
            link.addEventListener('click', () => {
                console.log('Phone link clicked:', link.href);
            });
        });
    }

    // ========================================
    // Email Link Tracking
    // ========================================
    function initEmailTracking() {
        const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
        
        emailLinks.forEach(link => {
            link.addEventListener('click', () => {
                console.log('Email link clicked:', link.href);
            });
        });
    }

    // ========================================
    // Map Link Tracking
    // ========================================
    function initMapTracking() {
        const mapLinks = document.querySelectorAll('a[href*="yandex.ru/maps"], a[href*="2gis.ru"]');
        
        mapLinks.forEach(link => {
            link.addEventListener('click', () => {
                console.log('Map link clicked:', link.href);
            });
        });
    }

    // ========================================
    // Performance: Preload Critical Images
    // ========================================
    function preloadCriticalImages() {
        const criticalImages = [
            './assets/logo.jpg',
            './assets/engineer.jpg'
        ];

        criticalImages.forEach(src => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'image';
            link.href = src;
            document.head.appendChild(link);
        });
    }

    // ========================================
    // Initialize Everything
    // ========================================
    function init() {
        // Header scroll effect
        window.addEventListener('scroll', onScroll, { passive: true });
        handleHeaderScroll(); // Initial check

        // Mobile menu
        burger.addEventListener('click', toggleMenu);

        // Smooth scroll for all anchor links
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', handleAnchorClick);
        });

        // Animations
        addAnimationClasses();
        initScrollAnimations();

        // Reviews slider
        initReviewsSlider();

        // Lazy loading
        initLazyLoading();

        // Tracking
        initPhoneTracking();
        initEmailTracking();
        initMapTracking();

        // Preload critical images
        preloadCriticalImages();

        // Log initialization
        console.log('DocArt website initialized');
    }

    // Run initialization when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();