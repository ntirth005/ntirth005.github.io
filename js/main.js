/* ═══════════════════════════════════════════════════════════════════════════
   MAIN APPLICATION ENTRY POINT
   Initializes all modules and coordinates animations
   ═══════════════════════════════════════════════════════════════════════════ */

import { ThreeBackground } from './three-setup.js';
import { ScrollEngine } from './scroll-engine.js';
import { ThreadSystem } from './thread-system.js';
import { EffectsLibrary } from './effects-library.js';

class PortfolioApp {
    constructor() {
        this.threeBackground = null;
        this.scrollEngine = null;
        this.threadSystem = null;
        this.effects = null;

        // Wait for DOM
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.init());
        } else {
            this.init();
        }
    }

    init() {
        console.log('🚀 Portfolio initializing...');

        // Initialize modules
        this.initThreeBackground();
        this.initScrollEngine();
        this.initThreadSystem();
        this.initEffects();
        this.initInteractiveElements();
        this.setupSmoothScroll();

        console.log('✨ Portfolio ready!');
    }

    initThreeBackground() {
        try {
            this.threeBackground = new ThreeBackground('bg-canvas');
            console.log('✓ Three.js background initialized');
        } catch (e) {
            console.warn('Three.js background failed:', e);
        }
    }

    initScrollEngine() {
        try {
            this.scrollEngine = new ScrollEngine();
            console.log('✓ Scroll engine initialized');
        } catch (e) {
            console.warn('Scroll engine failed:', e);
        }
    }

    initThreadSystem() {
        try {
            this.threadSystem = new ThreadSystem('thread-container');
            console.log('✓ Thread system initialized');
        } catch (e) {
            console.warn('Thread system failed:', e);
        }
    }

    initEffects() {
        try {
            this.effects = new EffectsLibrary();

            // Initialize text displacement
            this.effects.initTextDisplacement();

            // Add tilt effect to project cards
            const projectCards = document.querySelectorAll('.project-card');
            projectCards.forEach(card => {
                this.effects.tiltEffect(card, { maxTilt: 10 });
            });

            // Add tilt to skill cards
            const skillCards = document.querySelectorAll('.skill-card');
            skillCards.forEach(card => {
                this.effects.tiltEffect(card, { maxTilt: 8, scale: 1.02 });
            });

            console.log('✓ Effects library initialized');
        } catch (e) {
            console.warn('Effects library failed:', e);
        }
    }

    initInteractiveElements() {
        // Add click effect to buttons
        const buttons = document.querySelectorAll('.btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                if (this.effects) {
                    this.effects.particleBurst(e.clientX, e.clientY, {
                        count: 15,
                        spread: 80
                    });
                }
            });
        });

        // Magnetic effect on contact links
        const contactLinks = document.querySelectorAll('.contact-link');
        contactLinks.forEach(link => {
            if (this.effects) {
                this.effects.magneticEffect(link, { strength: 0.2 });
            }
        });

        // Hero animation trigger
        this.animateHero();
    }

    animateHero() {
        // Stagger animate hero elements on load
        const heroElements = document.querySelectorAll('.hero__text-container .text-animate');

        if (typeof gsap !== 'undefined') {
            gsap.fromTo(heroElements,
                {
                    opacity: 0,
                    y: 40,
                    filter: 'blur(10px)'
                },
                {
                    opacity: 1,
                    y: 0,
                    filter: 'blur(0px)',
                    duration: 0.8,
                    stagger: 0.15,
                    ease: 'power3.out',
                    delay: 0.5,
                    onComplete: () => {
                        heroElements.forEach(el => el.classList.add('visible'));
                    }
                }
            );

            // Animate floating shapes
            const shapes = document.querySelectorAll('.shape');
            gsap.fromTo(shapes,
                { scale: 0, opacity: 0, rotation: -180 },
                {
                    scale: 1,
                    opacity: 0.6,
                    rotation: 0,
                    duration: 1,
                    stagger: 0.2,
                    ease: 'back.out(1.7)',
                    delay: 1
                }
            );
        }
    }

    setupSmoothScroll() {
        // Smooth scroll for anchor links
        const anchors = document.querySelectorAll('a[href^="#"]');

        anchors.forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = anchor.getAttribute('href');
                const target = document.querySelector(targetId);

                if (target) {
                    const offset = 50;
                    const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;

                    if (typeof gsap !== 'undefined') {
                        gsap.to(window, {
                            scrollTo: { y: targetPosition, autoKill: false },
                            duration: 1,
                            ease: 'power3.inOut'
                        });
                    } else {
                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                    }

                    // Pulse thread on navigation
                    if (this.threadSystem) {
                        this.threadSystem.pulseThread();
                    }
                }
            });
        });
    }

    // Public API for adding effects to new sections
    addSection(sectionId, options = {}) {
        const section = document.getElementById(sectionId);
        if (!section) return;

        // Add to scroll engine
        if (this.scrollEngine) {
            this.scrollEngine.addEffect(sectionId, options.effect || 'fade-up', options);
        }

        // Regenerate thread
        if (this.threadSystem) {
            this.threadSystem.generatePath();
        }

        // Refresh ScrollTrigger
        if (typeof ScrollTrigger !== 'undefined') {
            ScrollTrigger.refresh();
        }
    }

    // Connect sections with thread
    connectSectionThread(fromId, toId, style = 'curved') {
        if (this.threadSystem) {
            this.threadSystem.connectSections(fromId, toId, { style });
        }
    }
}

// Initialize app
const app = new PortfolioApp();

// Expose to window for manual control
window.portfolioApp = app;
