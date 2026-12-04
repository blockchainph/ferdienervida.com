// Mobile Navigation Toggle
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');

        // Animate hamburger menu
        const bars = navToggle.querySelectorAll('.bar');
        bars.forEach((bar, index) => {
            if (navMenu.classList.contains('active')) {
                if (index === 0) bar.style.transform = 'rotate(45deg) translate(5px, 5px)';
                if (index === 1) bar.style.opacity = '0';
                if (index === 2) bar.style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                bar.style.transform = 'none';
                bar.style.opacity = '1';
            }
        });
    });
}

// Close mobile menu when clicking on a link
if (navToggle && navMenu) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const bars = navToggle.querySelectorAll('.bar');
            bars.forEach(bar => {
                bar.style.transform = 'none';
                bar.style.opacity = '1';
            });
        });
    });
}

// Mobile nav toggle for the ds-nav header (editorial pages)
document.querySelectorAll('.ds-nav').forEach((nav) => {
    const toggle = nav.querySelector('.ds-nav-toggle');
    const links = nav.querySelector('.ds-nav-links');
    if (!toggle || !links) return;

    toggle.addEventListener('click', () => {
        const isOpen = links.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(isOpen));
    });

    links.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            links.classList.remove('is-open');
            toggle.setAttribute('aria-expanded', 'false');
        });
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

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.service-card, .testimonial-card, .about-item, .stat');
    animateElements.forEach(el => {
        observer.observe(el);
    });
});

// Counter animation for stats
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Animate stats when they come into view
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target.querySelector('.stat-number');
            const text = statNumber.textContent;
            
            // Extract number from text (e.g., "$50M+" -> 50)
            const number = parseInt(text.replace(/[^\d]/g, ''));
            if (number && !statNumber.dataset.animated) {
                statNumber.dataset.animated = 'true';
                statNumber.textContent = '0';
                animateCounter(statNumber, number);
            }
        }
    });
}, { threshold: 0.5 });

// Observe stats for animation
document.addEventListener('DOMContentLoaded', () => {
    const stats = document.querySelectorAll('.stat');
    stats.forEach(stat => {
        statsObserver.observe(stat);
    });
});

// Add loading animation to buttons
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        if (this.classList.contains('btn-primary') && !this.disabled) {
            // Add ripple effect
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
        }
    });
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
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

// Emergency phone number click tracking
document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.addEventListener('click', function() {
        // Track emergency calls (you can add analytics here)
        console.log('Emergency call initiated:', this.href);
    });
});

// Email link tracking
document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
    link.addEventListener('click', function() {
        // Track email clicks (you can add analytics here)
        console.log('Email link clicked:', this.href);
    });
});

// Add scroll progress indicator
const progressBar = document.createElement('div');
progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 0%;
    height: 3px;
    background: linear-gradient(90deg, #3b82f6, #1d4ed8);
    z-index: 1001;
    transition: width 0.1s ease;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    progressBar.style.width = scrolled + '%';
});

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    // Escape key closes mobile menu
    if (e.key === 'Escape' && navMenu && navToggle && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        const bars = navToggle.querySelectorAll('.bar');
        bars.forEach(bar => {
            bar.style.transform = 'none';
            bar.style.opacity = '1';
        });
    }
});

// Performance optimization: Debounce scroll events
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

// Apply debouncing to scroll events
const debouncedScrollHandler = debounce(() => {
    // Navbar background logic
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 10, 10, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    }

    // Progress bar logic
    const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    progressBar.style.width = scrolled + '%';
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// Carousel Class
class Carousel {
    constructor(container) {
        this.container = container;
        this.track = container.querySelector('.carousel-track');
        this.slides = container.querySelectorAll('.carousel-slide');
        this.dots = container.querySelectorAll('.carousel-dot');
        this.prevBtn = container.querySelector('.carousel-prev');
        this.nextBtn = container.querySelector('.carousel-next');
        this.currentSlideElement = container.querySelector('#current-slide');
        this.totalSlidesElement = container.querySelector('#total-slides');
        
        this.currentSlide = 0;
        this.totalSlides = this.slides.length;
        this.autoPlayInterval = null;
        this.autoPlayDelay = 5000; // 5 seconds
        this.isPaused = false;
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.updateDots();
        this.updateCounter();
        this.startAutoPlay();
        this.setupTouchSupport();
        this.setupKeyboardSupport();
    }
    
    setupEventListeners() {
        // Navigation buttons
        this.prevBtn.addEventListener('click', () => this.prevSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());
        
        // Dot indicators
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => this.goToSlide(index));
        });
        
        // Pause on hover
        this.container.addEventListener('mouseenter', () => this.pauseAutoPlay());
        this.container.addEventListener('mouseleave', () => this.resumeAutoPlay());
        
        // Pause on focus (for accessibility)
        this.container.addEventListener('focusin', () => this.pauseAutoPlay());
        this.container.addEventListener('focusout', () => this.resumeAutoPlay());
    }
    
    setupTouchSupport() {
        let startX = 0;
        let endX = 0;
        let isDragging = false;
        
        this.track.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            isDragging = true;
            this.pauseAutoPlay();
        });
        
        this.track.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            e.preventDefault();
        });
        
        this.track.addEventListener('touchend', (e) => {
            if (!isDragging) return;
            endX = e.changedTouches[0].clientX;
            isDragging = false;
            
            const diffX = startX - endX;
            const threshold = 50;
            
            if (Math.abs(diffX) > threshold) {
                if (diffX > 0) {
                    this.nextSlide();
                } else {
                    this.prevSlide();
                }
            }
            
            this.resumeAutoPlay();
        });
    }
    
    setupKeyboardSupport() {
        document.addEventListener('keydown', (e) => {
            if (!this.container.contains(document.activeElement)) return;
            
            switch (e.key) {
                case 'ArrowLeft':
                    e.preventDefault();
                    this.prevSlide();
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    this.nextSlide();
                    break;
                case 'Home':
                    e.preventDefault();
                    this.goToSlide(0);
                    break;
                case 'End':
                    e.preventDefault();
                    this.goToSlide(this.totalSlides - 1);
                    break;
            }
        });
    }
    
    goToSlide(index) {
        if (index < 0 || index >= this.totalSlides) return;
        
        this.currentSlide = index;
        this.updateTrack();
        this.updateDots();
        this.updateCounter();
        this.resetAutoPlay();
    }
    
    nextSlide() {
        this.currentSlide = (this.currentSlide + 1) % this.totalSlides;
        this.updateTrack();
        this.updateDots();
        this.updateCounter();
        this.resetAutoPlay();
    }
    
    prevSlide() {
        this.currentSlide = this.currentSlide === 0 ? this.totalSlides - 1 : this.currentSlide - 1;
        this.updateTrack();
        this.updateDots();
        this.updateCounter();
        this.resetAutoPlay();
    }
    
    updateTrack() {
        const translateX = -this.currentSlide * 100;
        this.track.style.transform = `translateX(${translateX}%)`;
    }
    
    updateDots() {
        this.dots.forEach((dot, index) => {
            const isActive = index === this.currentSlide;
            dot.classList.toggle('active', isActive);
            dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
            dot.setAttribute('aria-current', isActive ? 'true' : 'false');
        });
    }
    
    updateCounter() {
        if (this.currentSlideElement) {
            this.currentSlideElement.textContent = this.currentSlide + 1;
        }
        if (this.totalSlidesElement) {
            this.totalSlidesElement.textContent = this.totalSlides;
        }
    }
    
    startAutoPlay() {
        if (this.autoPlayInterval) return;
        
        this.autoPlayInterval = setInterval(() => {
            if (!this.isPaused) {
                this.nextSlide();
            }
        }, this.autoPlayDelay);
    }
    
    pauseAutoPlay() {
        this.isPaused = true;
    }
    
    resumeAutoPlay() {
        this.isPaused = false;
    }
    
    resetAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
        this.startAutoPlay();
    }
    
    destroy() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
        }
    }
}

class MediaCarousel {
    constructor(container) {
        this.container = container;
        this.track = container.querySelector('.media-track');
        this.items = Array.from(container.querySelectorAll('.media-item'));
        this.prevBtn = container.querySelector('.media-carousel-prev');
        this.nextBtn = container.querySelector('.media-carousel-next');
        this.currentIndex = 0;

        if (!this.track || this.items.length <= 3 || !this.prevBtn || !this.nextBtn) {
            return;
        }

        this.maxIndex = this.items.length - this.getVisibleCount();
        this.bindEvents();
        this.update();
    }

    getVisibleCount() {
        if (window.innerWidth <= 768) return 1;
        if (window.innerWidth <= 1200) return 2;
        return 3;
    }

    getStepWidth() {
        if (this.items.length < 2) return this.items[0]?.offsetWidth || 0;
        const itemWidth = this.items[0].offsetWidth;
        const gap = this.items[1].offsetLeft - this.items[0].offsetLeft - itemWidth;
        return itemWidth + Math.max(gap, 0);
    }

    bindEvents() {
        this.prevBtn.addEventListener('click', () => {
            this.currentIndex = Math.max(0, this.currentIndex - 1);
            this.update();
        });

        this.nextBtn.addEventListener('click', () => {
            this.currentIndex = Math.min(this.maxIndex, this.currentIndex + 1);
            this.update();
        });

        window.addEventListener('resize', () => {
            this.maxIndex = Math.max(0, this.items.length - this.getVisibleCount());
            this.currentIndex = Math.min(this.currentIndex, this.maxIndex);
            this.update();
        });
    }

    update() {
        if (window.innerWidth <= 768) {
            this.track.style.transform = 'translateX(0)';
            this.prevBtn.disabled = true;
            this.nextBtn.disabled = true;
            return;
        }

        const translateX = this.currentIndex * this.getStepWidth();
        this.track.style.transform = `translateX(-${translateX}px)`;
        this.prevBtn.disabled = this.currentIndex === 0;
        this.nextBtn.disabled = this.currentIndex >= this.maxIndex;
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('Ferdie Nervida website loaded successfully!');
    
    // Initialize carousel
    const carouselContainer = document.querySelector('.carousel-container');
    if (carouselContainer) {
        window.carousel = new Carousel(carouselContainer);
    }

    const mediaCarouselContainer = document.querySelector('.media-carousel');
    if (mediaCarouselContainer) {
        window.mediaCarousel = new MediaCarousel(mediaCarouselContainer);
    }
    
    // Add loading animation to page
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
}); 

// ---------------------------------------------------------------------------
// Shared header (Dec 2026): sticky shadow, mobile menu, accessible dropdowns
// ---------------------------------------------------------------------------
(function () {
    const header = document.querySelector('.ds-header');
    if (!header) return;

    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 4);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const toggle = header.querySelector('.ds-header-toggle');
    const nav = header.querySelector('.ds-header-nav');
    if (toggle && nav) {
        toggle.addEventListener('click', () => {
            const open = nav.classList.toggle('is-open');
            toggle.setAttribute('aria-expanded', String(open));
            toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        });
    }

    const items = Array.from(header.querySelectorAll('.ds-menu > li.has-dd'));
    const setOpen = (li, open) => {
        li.classList.toggle('is-open', open);
        const trigger = li.querySelector('.ds-menu-trigger');
        if (trigger) trigger.setAttribute('aria-expanded', String(open));
    };
    const closeAll = (except) => items.forEach((li) => { if (li !== except) setOpen(li, false); });

    items.forEach((li) => {
        const trigger = li.querySelector('.ds-menu-trigger');
        const links = Array.from(li.querySelectorAll('.ds-dd a'));
        trigger.addEventListener('click', () => {
            const open = !li.classList.contains('is-open');
            closeAll(li);
            setOpen(li, open);
        });
        trigger.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown' && links.length) {
                e.preventDefault();
                e.stopPropagation();
                closeAll(li);
                setOpen(li, true);
                links[0].focus();
            }
        });
        li.addEventListener('keydown', (e) => {
            const i = links.indexOf(document.activeElement);
            if (e.key === 'Escape') {
                setOpen(li, false);
                trigger.focus();
            } else if (i > -1 && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
                e.preventDefault();
                const next = (i + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length;
                links[next].focus();
            }
        });
        // Keep hover state and aria-expanded in sync on desktop
        li.addEventListener('mouseenter', () => { if (window.matchMedia('(hover: hover) and (min-width: 1081px)').matches) trigger.setAttribute('aria-expanded', 'true'); });
        li.addEventListener('mouseleave', () => { if (window.matchMedia('(hover: hover) and (min-width: 1081px)').matches) setOpen(li, false); });
        li.addEventListener('focusout', (e) => { if (!li.contains(e.relatedTarget)) setOpen(li, false); });
    });

    document.addEventListener('click', (e) => { if (!header.contains(e.target)) closeAll(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(); });
})();

// ---------------------------------------------------------------------------
// Tabs (role="tablist"): click, arrow keys, Home/End. Without JS every panel shows.
// ---------------------------------------------------------------------------
document.querySelectorAll('[data-tabs]').forEach((root) => {
    const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
    const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')));
    if (!tabs.length || panels.some((p) => !p)) return;
    root.classList.add('js-tabs');

    const select = (index, focus) => {
        tabs.forEach((tab, i) => {
            const on = i === index;
            tab.setAttribute('aria-selected', String(on));
            tab.tabIndex = on ? 0 : -1;
            panels[i].hidden = !on;
        });
        if (focus) tabs[index].focus();
    };

    let start = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
    const hashIndex = panels.findIndex((p) => location.hash && p.id === location.hash.slice(1));
    if (hashIndex > -1) start = hashIndex;
    select(start > -1 ? start : 0, false);

    tabs.forEach((tab, i) => {
        tab.addEventListener('click', () => select(i, false));
        tab.addEventListener('keydown', (e) => {
            let next = null;
            if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
            else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
            else if (e.key === 'Home') next = 0;
            else if (e.key === 'End') next = tabs.length - 1;
            if (next !== null) { e.preventDefault(); select(next, true); }
        });
    });
});
