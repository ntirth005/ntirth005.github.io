/* ═══════════════════════════════════════════════════════════════════════════
   EFFECTS LIBRARY
   Reusable animation effects for various elements
   ═══════════════════════════════════════════════════════════════════════════ */

export class EffectsLibrary {
    constructor() {
        this.activeEffects = new Map();
    }

    // ─────────────────────────────────────────────────────────────────────────
    // TEXT DISPLACEMENT EFFECT
    // Splits text into characters that scatter and reform
    // ─────────────────────────────────────────────────────────────────────────
    initTextDisplacement() {
        const elements = document.querySelectorAll('.text-displace');

        elements.forEach(element => {
            // Skip if already processed
            if (element.dataset.processed) return;

            const text = element.textContent;
            element.innerHTML = '';
            element.dataset.processed = 'true';

            // Split into characters
            [...text].forEach((char, index) => {
                const span = document.createElement('span');
                span.className = 'char';
                span.textContent = char === ' ' ? '\u00A0' : char; // Preserve spaces
                span.style.setProperty('--char-index', index);

                // Random displacement values
                span.style.setProperty('--displace-x', `${(Math.random() - 0.5) * 100}px`);
                span.style.setProperty('--displace-y', `${(Math.random() - 0.5) * 50}px`);
                span.style.setProperty('--displace-r', `${(Math.random() - 0.5) * 30}deg`);

                element.appendChild(span);
            });

            // Setup scroll trigger for displacement
            this.setupDisplacementTrigger(element);
        });
    }

    setupDisplacementTrigger(element) {
        if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

        const chars = element.querySelectorAll('.char');

        ScrollTrigger.create({
            trigger: element,
            start: 'top 90%',
            end: 'top 30%',
            onUpdate: (self) => {
                // Displacement decreases as element comes into view
                const displacement = 1 - self.progress;

                chars.forEach((char, index) => {
                    const delay = index * 0.02;
                    const adjustedDisplacement = Math.max(0, displacement - delay);

                    char.style.transform = `
                        translateX(calc(var(--displace-x) * ${adjustedDisplacement}))
                        translateY(calc(var(--displace-y) * ${adjustedDisplacement}))
                        rotate(calc(var(--displace-r) * ${adjustedDisplacement}))
                    `;
                    char.style.opacity = 1 - adjustedDisplacement * 0.7;
                });
            }
        });
    }

    // ─────────────────────────────────────────────────────────────────────────
    // FLYING TRANSITION EFFECT
    // Elements fly across the viewport during scroll
    // ─────────────────────────────────────────────────────────────────────────
    flyingTransition(element, options = {}) {
        const defaults = {
            direction: 'right',
            duration: 1,
            delay: 0,
            ease: 'power3.out',
            distance: 150
        };

        const config = { ...defaults, ...options };

        const directions = {
            'left': { x: -config.distance, y: 0 },
            'right': { x: config.distance, y: 0 },
            'up': { x: 0, y: -config.distance },
            'down': { x: 0, y: config.distance }
        };

        const from = directions[config.direction] || directions['right'];

        if (typeof gsap !== 'undefined') {
            return gsap.from(element, {
                x: from.x,
                y: from.y,
                opacity: 0,
                rotation: from.x !== 0 ? from.x / 10 : 0,
                duration: config.duration,
                delay: config.delay,
                ease: config.ease
            });
        }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // PARALLAX LAYER EFFECT
    // Multi-depth parallax scrolling
    // ─────────────────────────────────────────────────────────────────────────
    parallaxLayer(element, options = {}) {
        const defaults = {
            speed: 0.5,
            direction: 'vertical'
        };

        const config = { ...defaults, ...options };

        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
            const movement = config.direction === 'vertical'
                ? { y: `${100 * config.speed}%` }
                : { x: `${100 * config.speed}%` };

            return gsap.to(element, {
                ...movement,
                ease: 'none',
                scrollTrigger: {
                    trigger: element.parentElement || element,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true
                }
            });
        }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // PARTICLE BURST EFFECT
    // Creates particle explosion on trigger
    // ─────────────────────────────────────────────────────────────────────────
    particleBurst(x, y, options = {}) {
        const defaults = {
            count: 20,
            colors: ['#8b5cf6', '#06b6d4', '#10b981'],
            duration: 1.5,
            size: { min: 4, max: 12 },
            spread: 150
        };

        const config = { ...defaults, ...options };

        const container = document.createElement('div');
        container.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            pointer-events: none;
            z-index: 9999;
        `;
        document.body.appendChild(container);

        for (let i = 0; i < config.count; i++) {
            const particle = document.createElement('div');
            const size = Math.random() * (config.size.max - config.size.min) + config.size.min;
            const color = config.colors[Math.floor(Math.random() * config.colors.length)];

            particle.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: ${color};
                border-radius: 50%;
                pointer-events: none;
            `;

            container.appendChild(particle);

            // Animate particle
            if (typeof gsap !== 'undefined') {
                const angle = (i / config.count) * Math.PI * 2;
                const distance = Math.random() * config.spread;

                gsap.to(particle, {
                    x: Math.cos(angle) * distance,
                    y: Math.sin(angle) * distance,
                    opacity: 0,
                    scale: 0,
                    duration: config.duration,
                    ease: 'power2.out',
                    onComplete: () => {
                        if (i === config.count - 1) {
                            container.remove();
                        }
                    }
                });
            }
        }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // MAGNETIC EFFECT
    // Element follows cursor with magnetic pull
    // ─────────────────────────────────────────────────────────────────────────
    magneticEffect(element, options = {}) {
        const defaults = {
            strength: 0.3,
            ease: 0.1
        };

        const config = { ...defaults, ...options };

        let currentX = 0;
        let currentY = 0;
        let targetX = 0;
        let targetY = 0;

        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const handleMouseMove = (e) => {
            const distX = e.clientX - centerX;
            const distY = e.clientY - centerY;

            targetX = distX * config.strength;
            targetY = distY * config.strength;
        };

        const handleMouseLeave = () => {
            targetX = 0;
            targetY = 0;
        };

        const animate = () => {
            currentX += (targetX - currentX) * config.ease;
            currentY += (targetY - currentY) * config.ease;

            element.style.transform = `translate(${currentX}px, ${currentY}px)`;

            requestAnimationFrame(animate);
        };

        element.addEventListener('mousemove', handleMouseMove);
        element.addEventListener('mouseleave', handleMouseLeave);
        animate();

        // Return cleanup function
        return () => {
            element.removeEventListener('mousemove', handleMouseMove);
            element.removeEventListener('mouseleave', handleMouseLeave);
        };
    }

    // ─────────────────────────────────────────────────────────────────────────
    // TILT EFFECT
    // 3D tilt on hover
    // ─────────────────────────────────────────────────────────────────────────
    tiltEffect(element, options = {}) {
        const defaults = {
            maxTilt: 15,
            perspective: 1000,
            scale: 1.05
        };

        const config = { ...defaults, ...options };

        element.style.transformStyle = 'preserve-3d';
        element.style.transition = 'transform 0.3s ease';

        const handleMouseMove = (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -config.maxTilt;
            const rotateY = ((x - centerX) / centerX) * config.maxTilt;

            element.style.transform = `
                perspective(${config.perspective}px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                scale(${config.scale})
            `;
        };

        const handleMouseLeave = () => {
            element.style.transform = `
                perspective(${config.perspective}px)
                rotateX(0deg)
                rotateY(0deg)
                scale(1)
            `;
        };

        element.addEventListener('mousemove', handleMouseMove);
        element.addEventListener('mouseleave', handleMouseLeave);

        // Return cleanup function
        return () => {
            element.removeEventListener('mousemove', handleMouseMove);
            element.removeEventListener('mouseleave', handleMouseLeave);
        };
    }

    // ─────────────────────────────────────────────────────────────────────────
    // REVEAL ON SCROLL
    // Generic reveal animation for any element
    // ─────────────────────────────────────────────────────────────────────────
    revealOnScroll(elements, options = {}) {
        const defaults = {
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out'
        };

        const config = { ...defaults, ...options };

        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
            gsap.set(elements, { y: config.y, opacity: config.opacity });

            ScrollTrigger.batch(elements, {
                onEnter: (batch) => {
                    gsap.to(batch, {
                        y: 0,
                        opacity: 1,
                        duration: config.duration,
                        stagger: config.stagger,
                        ease: config.ease
                    });
                },
                start: 'top 85%'
            });
        }
    }
}
