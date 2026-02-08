/* ═══════════════════════════════════════════════════════════════════════════
   SCROLL-BASED ANIMATION ENGINE
   GSAP ScrollTrigger powered scroll effects
   ═══════════════════════════════════════════════════════════════════════════ */

export class ScrollEngine {
    constructor() {
        this.sections = [];
        this.flyElements = [];
        this.transitionZones = [];
        this.textElements = [];
        this.skillBars = [];

        // Wait for DOM and GSAP
        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);
            this.init();
        } else {
            console.warn('GSAP or ScrollTrigger not loaded');
        }
    }

    init() {
        this.collectElements();
        this.setupSectionAnimations();
        this.setupFlyingElements();
        this.setupTextAnimations();
        this.setupSkillBars();
        this.setupTransitionZones();
        this.setupParallax();
    }

    collectElements() {
        // Collect all sections
        this.sections = gsap.utils.toArray('.section');

        // Collect flying elements
        this.flyElements = gsap.utils.toArray('.fly-element');

        // Collect transition zones
        this.transitionZones = gsap.utils.toArray('.transition-zone');

        // Collect text elements
        this.textElements = gsap.utils.toArray('.text-animate');

        // Collect skill bars
        this.skillBars = gsap.utils.toArray('.skill-card__progress');
    }

    setupSectionAnimations() {
        this.sections.forEach((section, index) => {
            const effect = section.dataset.effect || 'fade-up';

            // Section entrance animation
            ScrollTrigger.create({
                trigger: section,
                start: 'top 80%',
                end: 'bottom 20%',
                onEnter: () => this.animateSectionIn(section, effect),
                onLeaveBack: () => this.animateSectionOut(section, effect)
            });

            // Parallax for section background
            gsap.to(section, {
                scrollTrigger: {
                    trigger: section,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1
                },
                backgroundPosition: `50% ${50 + (index * 10)}%`,
                ease: 'none'
            });
        });
    }

    animateSectionIn(section, effect) {
        const content = section.querySelector('.section__content');
        if (!content) return;

        const animations = {
            'fade-up': {
                from: { opacity: 0, y: 60 },
                to: { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
            },
            'fly-in-left': {
                from: { opacity: 0, x: -100, rotate: -5 },
                to: { opacity: 1, x: 0, rotate: 0, duration: 1.2, ease: 'power3.out' }
            },
            'fly-in-right': {
                from: { opacity: 0, x: 100, rotate: 5 },
                to: { opacity: 1, x: 0, rotate: 0, duration: 1.2, ease: 'power3.out' }
            },
            'stagger-up': {
                from: { opacity: 0, y: 80, scale: 0.9 },
                to: { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'back.out(1.7)' }
            }
        };

        const anim = animations[effect] || animations['fade-up'];
        gsap.fromTo(content, anim.from, anim.to);
    }

    animateSectionOut(section, effect) {
        const content = section.querySelector('.section__content');
        if (!content) return;

        gsap.to(content, {
            opacity: 0.5,
            y: -30,
            duration: 0.5,
            ease: 'power2.in'
        });
    }

    setupFlyingElements() {
        this.flyElements.forEach((element, index) => {
            const direction = element.dataset.flyDirection || 'up';
            const delay = index * 0.05; // Faster stagger

            const startPos = {
                'left': { x: -150, y: 0, rotation: -15 },
                'right': { x: 150, y: 0, rotation: 15 },
                'up': { x: 0, y: 150, rotation: 0 },
                'down': { x: 0, y: -150, rotation: 0 }
            };

            const start = startPos[direction] || startPos['up'];

            gsap.set(element, {
                x: start.x,
                y: start.y,
                rotation: start.rotation,
                opacity: 0
            });

            ScrollTrigger.create({
                trigger: element,
                start: 'top 90%',
                onEnter: () => {
                    gsap.to(element, {
                        x: 0,
                        y: 0,
                        rotation: 0,
                        opacity: 1,
                        duration: 0.5,
                        delay: delay,
                        ease: 'power2.out',
                        onComplete: () => element.classList.add('visible')
                    });
                },
                onLeaveBack: () => {
                    gsap.to(element, {
                        x: start.x * 0.5,
                        y: start.y * 0.5,
                        opacity: 0,
                        duration: 0.5,
                        ease: 'power2.in',
                        onComplete: () => element.classList.remove('visible')
                    });
                }
            });
        });
    }

    setupTextAnimations() {
        this.textElements.forEach((element, index) => {
            const delay = parseFloat(element.dataset.delay) || index * 0.1;

            gsap.set(element, { opacity: 0, y: 30 });

            ScrollTrigger.create({
                trigger: element,
                start: 'top 90%',
                onEnter: () => {
                    gsap.to(element, {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        delay: delay,
                        ease: 'power3.out',
                        onComplete: () => element.classList.add('visible')
                    });
                }
            });
        });
    }

    setupSkillBars() {
        this.skillBars.forEach((bar) => {
            const level = bar.dataset.level || 50;

            gsap.set(bar, { width: '0%' });

            ScrollTrigger.create({
                trigger: bar,
                start: 'top 85%',
                onEnter: () => {
                    gsap.to(bar, {
                        width: `${level}%`,
                        duration: 1.5,
                        ease: 'power3.out'
                    });
                    bar.classList.add('animate');
                }
            });
        });
    }

    setupTransitionZones() {
        this.transitionZones.forEach((zone) => {
            const effect = zone.dataset.effect || 'fly-right';
            const flyEls = zone.querySelectorAll('.fly-el');

            ScrollTrigger.create({
                trigger: zone,
                start: 'top 80%',
                end: 'bottom 20%',
                onEnter: () => this.playTransitionEffect(flyEls, effect),
                onLeaveBack: () => this.resetTransitionEffect(flyEls)
            });
        });
    }

    playTransitionEffect(elements, effect) {
        const effects = {
            'fly-right': (el, i) => ({
                x: ['-200%', '200%'],
                y: [(Math.random() - 0.5) * 100, (Math.random() - 0.5) * 100],
                scale: [0.5, 1.5, 0.5],
                opacity: [0, 1, 0],
                duration: 2,
                delay: i * 0.15,
                ease: 'power2.inOut'
            }),
            'fly-up': (el, i) => ({
                y: ['200%', '-200%'],
                x: [(Math.random() - 0.5) * 100, (Math.random() - 0.5) * 100],
                scale: [0.5, 1.5, 0.5],
                opacity: [0, 1, 0],
                duration: 2,
                delay: i * 0.12,
                ease: 'power2.inOut'
            }),
            'fly-scatter': (el, i) => ({
                x: (Math.random() - 0.5) * 300,
                y: (Math.random() - 0.5) * 200,
                scale: [0, 1.5, 0],
                rotation: (Math.random() - 0.5) * 360,
                opacity: [0, 1, 0],
                duration: 2.5,
                delay: i * 0.1,
                ease: 'power2.inOut'
            }),
            'fly-converge': (el, i) => {
                const angle = (i / 5) * Math.PI * 2;
                const radius = 200;
                return {
                    x: [Math.cos(angle) * radius, 0],
                    y: [Math.sin(angle) * radius, 0],
                    scale: [0.3, 1.2, 0],
                    opacity: [0, 1, 0],
                    duration: 2,
                    delay: i * 0.1,
                    ease: 'power3.inOut'
                };
            }
        };

        elements.forEach((el, i) => {
            const effectFn = effects[effect] || effects['fly-right'];
            const anim = effectFn(el, i);
            el.classList.add('animating');
            gsap.to(el, anim);
        });
    }

    resetTransitionEffect(elements) {
        elements.forEach((el) => {
            el.classList.remove('animating');
            gsap.set(el, { opacity: 0, x: 0, y: 0, scale: 1, rotation: 0 });
        });
    }

    setupParallax() {
        // Parallax for shapes
        const shapes = gsap.utils.toArray('.shape');
        shapes.forEach((shape, index) => {
            gsap.to(shape, {
                scrollTrigger: {
                    trigger: '.section--hero',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: 1
                },
                y: (index + 1) * 100,
                rotation: (index + 1) * 20,
                ease: 'none'
            });
        });
    }

    // Public API: Add custom effect to any section
    addEffect(sectionId, effectType, options = {}) {
        const section = document.getElementById(sectionId);
        if (!section) return;

        section.dataset.effect = effectType;

        // Re-setup if needed
        ScrollTrigger.create({
            trigger: section,
            start: options.start || 'top 80%',
            end: options.end || 'bottom 20%',
            onEnter: () => this.animateSectionIn(section, effectType),
            onLeaveBack: () => this.animateSectionOut(section, effectType)
        });
    }

    // Refresh all triggers (call after DOM changes)
    refresh() {
        ScrollTrigger.refresh();
    }
}
