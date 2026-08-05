// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Hide loader
// Hide loader - Modified to be controlled by content-loader
// window.addEventListener('load', () => {
//     setTimeout(() => {
//         document.getElementById('loader').classList.add('hidden');
//         initAnimations();
//     }, 500);
// });

window.initAnimations = initAnimations;

function hideLoader() {
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader) loader.classList.add('hidden');
    }, 500);
}
window.hideLoader = hideLoader;

function initAnimations() {
    // Hero text reveal
    gsap.to('.hero h1 .line', {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.2,
        ease: 'power4.out',
        delay: 0.2
    });

    gsap.to('.hero-subtitle', {
        y: 0,
        opacity: 1,
        duration: 0.8,
        delay: 0.8,
        ease: 'power3.out'
    });

    gsap.to('.hero-cta', {
        y: 0,
        opacity: 1,
        duration: 0.8,
        delay: 1,
        ease: 'power3.out'
    });

    // Flowing lines animation
    gsap.to('.flow-line-1 path', {
        strokeDashoffset: 0,
        duration: 2,
        ease: 'power2.inOut',
        scrollTrigger: {
            trigger: '.hero',
            start: 'top center',
            end: 'bottom center',
            scrub: 1
        }
    });

    gsap.to('.flow-line-2 path', {
        strokeDashoffset: 0,
        duration: 2,
        ease: 'power2.inOut',
        scrollTrigger: {
            trigger: '.about',
            start: 'top 80%',
            end: 'center center',
            scrub: 1
        }
    });

    // About section
    gsap.to('.about-visual', {
        scale: 1,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.about',
            start: 'top 70%',
            toggleActions: 'play none none reverse'
        }
    });

    // Counter animation
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        gsap.to(counter, {
            innerHTML: target + '+',
            duration: 2,
            snap: { innerHTML: 1 },
            ease: 'power2.out',
            scrollTrigger: {
                trigger: counter,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            }
        });
    });

    // Section flow line
    gsap.to('.flow-svg path', {
        strokeDashoffset: 0,
        duration: 2,
        ease: 'power2.inOut',
        scrollTrigger: {
            trigger: '.projects',
            start: 'top 80%',
            end: 'bottom center',
            scrub: 1
        }
    });

    // Project cards entrance — set hidden via JS, then reveal once
    gsap.utils.toArray('.project-card').forEach((card, i) => {
        // Set initial hidden state via JS (not CSS, so resets don't revert to hidden)
        gsap.set(card, { y: 50, opacity: 0 });

        gsap.to(card, {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: i * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none none'  // play once, never reverse
            },
            onComplete: () => {
                // After reveal, clear GSAP transform so tilt has a clean slate
                gsap.set(card, { clearProps: 'y,opacity' });
                card.dataset.revealed = 'true';
            }
        });
    });

    // Text reveal parallax
    gsap.to('.reveal-line', {
        x: '20%',
        ease: 'none',
        scrollTrigger: {
            trigger: '.text-reveal',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
        }
    });

    // Parallax for about visual
    gsap.to('.about-visual', {
        y: -50,
        ease: 'none',
        scrollTrigger: {
            trigger: '.about',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
        }
    });
}

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Enhanced 3D tilt + glare effect for project cards (disabled during drag)
// ONLY uses rotateX, rotateY, and z — never x or y, to avoid conflicts
function initProjectCards() {
    if (window.innerWidth <= 768 || window.matchMedia('(hover: none)').matches) return;
    document.querySelectorAll('.project-card').forEach(card => {
        // Prevent double binding
        if (card.dataset.effectBound) return;
        card.dataset.effectBound = 'true';

        // Inject glare overlay if not present
        if (!card.querySelector('.card-glare')) {
            const glare = document.createElement('div');
            glare.classList.add('card-glare');
            card.appendChild(glare);
        }

        const glare = card.querySelector('.card-glare');

        card.addEventListener('mouseenter', () => {
            if (window._dragGridActive) return;
            glare.style.opacity = '1';
        });

        card.addEventListener('mousemove', (e) => {
            if (window._dragGridActive) return;

            const rect = card.getBoundingClientRect();
            const px = e.clientX - rect.left;
            const py = e.clientY - rect.top;
            const w = rect.width;
            const h = rect.height;

            // Normalized -1 to 1
            const nx = (px / w - 0.5) * 2;
            const ny = (py / h - 0.5) * 2;

            const tiltX = -ny * 10;   // tilt up/down
            const tiltY = nx * 10;    // tilt left/right

            card.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateZ(15px)`;

            // Move glare to cursor position
            glare.style.background = `radial-gradient(circle at ${px}px ${py}px, rgba(255,255,255,0.25) 0%, transparent 60%)`;
        });

        card.addEventListener('mouseleave', () => {
            if (window._dragGridActive) return;

            // Spring back — use direct style for consistency
            card.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
            card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateZ(0px)';

            // Remove transition after it completes so it doesn't interfere with mousemove
            setTimeout(() => {
                card.style.transition = 'box-shadow 0.3s ease';
            }, 450);

            glare.style.opacity = '0';
        });
    });
}

window.initProjectCards = initProjectCards;
// initProjectCards(); // No need to call here if content-loader calls it, or call it for safety?
// Actually, if we use content-loader, this runs before content is there, so it does nothing.
// But if user disables JS or something... well, JS is required.

