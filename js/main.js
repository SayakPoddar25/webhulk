/**
 * WebHulk - Architecture Core Engine Script
 * Handles Global States, Scroll Intersections, and Template Generation UI Elements
 */

 document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    renderTemplateCards();
    initScrollAnimations();
});

// Navigation Handling Engine
function initNavigation() {
    const header = document.querySelector('.site-header');
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky Scroll Logic
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        highlightActiveSection();
    });

    // Mobile Navigation Controls toggle
    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Smooth Scrolling Interactions mapping
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            e.preventDefault();
            
            // Close mobile menu if open
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');

            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Highlights active tracking state link indicators dynamically
    function highlightActiveSection() {
        const sections = document.querySelectorAll('section');
        const scrollPosition = window.scrollY + 150;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPosition >= top && scrollPosition < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
}

// Programmatic compilation routine generating exactly 10 fully premium visual mockups architecture cards
function renderTemplateCards() {
    const container = document.getElementById('templatesContainer');
    if(!container) return;

    // 10 Explicit distinct identity configurations with unique images and unique demo links
    const templatesData = [
        { 
            name: 'Classic Website', 
            demo: 'https://sayakpoddar25.github.io/classic-website/',
            desktopImg: 'images/classic_mobile.jpg',
            mobileImg: 'images/classic_desktop.jpg',
            emailImg: 'images/email-classic.jpg'
        },
        { 
            name: 'Elite Website', 
            demo: 'k: https://sayakpoddar25.github.io/elite-website/',
            desktopImg: 'images/Elite_desktop.jpg',
            mobileImg: 'images/Elite_mobile.jpg'
        },
        { 
            name: 'Grand Website', 
            demo: 'https://sayakpoddar25.github.io/grand-website/',
            desktopImg: 'images/Grand_desktop.jpg',
            mobileImg: 'images/Grand_mobile.jpg'
        },
        { 
            name: 'Royal Website', 
            demo: 'https://sayakpoddar25.github.io/royal-website/',
            desktopImg: 'images/Royal_desktop.jpg',
            mobileImg: 'images/Royal_mobile.jpg'
        },
        { 
            name: 'Prime Website', 
            demo: 'https://sayakpoddar25.github.io/prime-website/ ',
            desktopImg: 'images/Prime_desktop.jpg',
            mobileImg: 'images/Prime_mobile.jpg'
        },
        { 
            name: 'Prestige Website', 
            demo: 'https://sayakpoddar25.github.io/prestige-website/ ',
            desktopImg: 'images/Prestige_desktop.jpg',
            mobileImg: 'images/Prestige_mobile.jpg'
        },
        { 
            name: 'Urban Website', 
            demo: 'https://sayakpoddar25.github.io/urban-website/ ',
            desktopImg: 'images/Urban_desktop.jpg',
            mobileImg: 'images/Urban_mobile.jpg'
        },
        { 
            name: 'Luxury Website', 
            demo: 'https://sayakpoddar25.github.io/luxury-website/',
            desktopImg: 'images/Luxury_desktop.jpg',
            mobileImg: 'images/Luxury_mobile.jpg'
        },
        { 
            name: 'Primium Website', 
            demo: 'https://sayakpoddar25.github.io/primium-website/ ',
            desktopImg: 'images/Primium_desktop.jpg',
            mobileImg: 'images/Primium_mobile.jpg'
        },
        { 
            name: 'Modern Website', 
            demo: 'https://sayakpoddar25.github.io/modern-website/',
            desktopImg: 'images/Modern_desktop.jpg',
            mobileImg: 'images/Modern_mobile.jpg'
        }
    ];

    templatesData.forEach((tmpl, index) => {
        const card = document.createElement('div');
        card.className = 'template-card scroll-reveal fade-up';
        
        card.innerHTML = `
            <div class="mockup-container">
                <div class="desktop-mockup">
                    <div class="desktop-top-bar">
                        <span class="desktop-dot"></span>
                        <span class="desktop-dot"></span>
                        <span class="desktop-dot"></span>
                    </div>
                    <div class="mockup-inner-content" style="padding: 0; position: relative; height: calc(100% - 15px); width: 100%;">
                        <!-- Desktop Image Reference Location -->
                        <img src="${tmpl.desktopImg}" alt="${tmpl.name} Desktop View" style="width: 100%; height: 100%; object-fit: cover; display: block;" onerror="this.style.display='none'; this.parentElement.innerHTML='<div style=\'padding:20px; color:var(--text-muted); font-size:0.8rem;\'>${tmpl.name}<br>[Desktop Image Missing]</div>';">
                    </div>
                </div>
                <div class="mobile-mockup">
                    <div class="mobile-screen-content" style="width: 100%; height: 100%; position: relative;">
                        <!-- Mobile Image Reference Location -->
                        <img src="${tmpl.mobileImg}" alt="${tmpl.name} Mobile View" style="width: 100%; height: 100%; object-fit: cover; display: block;" onerror="this.style.display='none'; this.parentElement.innerHTML='<div style=\'font-size:0.5rem; text-align:center; padding-top:40px;\'>Mobile Image</div>';">
                    </div>
                </div>
            </div>
            <div class="template-card-info">
                <h3>${tmpl.name}</h3>
                <div class="template-pricing-box">
                    <span class="original-price">₹5,999</span>
                    <span class="offer-price">₹4,999</span>
                </div>
            </div>
            <button class="btn btn-outline btn-full email-demo-trigger-btn" data-template="${tmpl.name}" style="margin-bottom: 1rem;">Choose Template</button>
            <div class="template-action-row">
                <!-- Actionable Custom Redirection Vectors -->
                <a href="${tmpl.demo}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="padding:0.75rem 1rem; font-size:0.75rem;">View Demo</a>
                <button class="btn btn-outline open-features-modal-trigger" style="padding:0.75rem 1rem; font-size:0.75rem;">Features</button>
            </div>
        `;
        container.appendChild(card);
    });
}

// Scroll Intersection Reveal Engine Optimization
function initScrollAnimations() {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                // Unobserve after initial execution processing to ensure peak engine metrics performance
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.05,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
}

// Universal Global Toast System Component Logic Trigger
window.showToast = function(message, type = 'success') {
    const toast = document.getElementById('toastNotification');
    if(!toast) return;
    
    toast.className = `toast-notification ${type} active`;
    toast.innerText = message;
    
    setTimeout(() => {
        toast.classList.remove('active');
    }, 4000);
};