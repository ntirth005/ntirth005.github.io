/* ═══════════════════════════════════════════════════════════════════════════
   ANIMATED THREAD SYSTEM
   SVG path that draws progressively on scroll
   ═══════════════════════════════════════════════════════════════════════════ */

export class ThreadSystem {
    constructor(containerId = 'thread-container') {
        this.container = document.getElementById(containerId);
        this.path = document.getElementById('thread-path');
        this.dot = document.getElementById('thread-dot');

        if (!this.container || !this.path) {
            console.warn('Thread container or path not found');
            return;
        }

        this.sections = [];
        this.pathData = '';
        this.pathLength = 0;
        this.currentProgress = 0;

        this.init();
    }

    init() {
        this.collectSections();
        this.generatePath();
        this.setupScrollAnimation();
        this.setupDotAnimation();

        // Recalculate on resize
        window.addEventListener('resize', () => {
            this.generatePath();
            this.updatePathProgress(this.currentProgress);
        });
    }

    collectSections() {
        this.sections = Array.from(document.querySelectorAll('.section')).map(section => {
            const rect = section.getBoundingClientRect();
            return {
                id: section.id,
                element: section,
                top: rect.top + window.scrollY,
                height: rect.height,
                centerX: window.innerWidth / 2,
                centerY: rect.top + window.scrollY + rect.height / 2
            };
        });
    }

    generatePath() {
        // Recollect section positions
        this.collectSections();

        if (this.sections.length < 2) return;

        const points = [];
        const padding = 100;
        const curveIntensity = 150;

        // Generate connection points between sections
        this.sections.forEach((section, index) => {
            const isEven = index % 2 === 0;
            const xOffset = isEven ? -curveIntensity : curveIntensity;

            // Entry point for section
            points.push({
                x: window.innerWidth / 2 + xOffset,
                y: section.top + padding
            });

            // Exit point for section
            points.push({
                x: window.innerWidth / 2 - xOffset,
                y: section.top + section.height - padding
            });
        });

        // Generate SVG path
        if (points.length > 0) {
            this.pathData = this.createSmoothPath(points);
            this.path.setAttribute('d', this.pathData);
            this.pathLength = this.path.getTotalLength();

            // Set initial state (hidden)
            this.path.style.strokeDasharray = this.pathLength;
            this.path.style.strokeDashoffset = this.pathLength;
        }
    }

    createSmoothPath(points) {
        if (points.length < 2) return '';

        let path = `M ${points[0].x} ${points[0].y}`;

        for (let i = 1; i < points.length; i++) {
            const prev = points[i - 1];
            const curr = points[i];

            // Calculate control points for smooth curve
            const midY = (prev.y + curr.y) / 2;

            // Use cubic bezier for smooth curves
            path += ` C ${prev.x} ${midY}, ${curr.x} ${midY}, ${curr.x} ${curr.y}`;
        }

        return path;
    }

    setupScrollAnimation() {
        // Use GSAP ScrollTrigger if available
        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
            gsap.to(this, {
                scrollTrigger: {
                    trigger: document.body,
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: 1,
                    onUpdate: (self) => {
                        this.updatePathProgress(self.progress);
                    }
                },
                ease: 'none'
            });
        } else {
            // Fallback to vanilla scroll listener
            window.addEventListener('scroll', () => {
                const scrollProgress = window.scrollY / (document.body.scrollHeight - window.innerHeight);
                this.updatePathProgress(scrollProgress);
            });
        }
    }

    updatePathProgress(progress) {
        this.currentProgress = progress;

        if (!this.path || !this.pathLength) return;

        // Draw path based on scroll progress
        const drawLength = this.pathLength * progress;
        this.path.style.strokeDashoffset = this.pathLength - drawLength;

        // Update dot position
        this.updateDotPosition(progress);
    }

    setupDotAnimation() {
        if (!this.dot) return;

        // Initial hide
        this.dot.style.opacity = '0';
    }

    updateDotPosition(progress) {
        if (!this.dot || !this.path || progress === 0) {
            if (this.dot) this.dot.style.opacity = '0';
            return;
        }

        try {
            // Get point along path
            const point = this.path.getPointAtLength(this.pathLength * progress);

            this.dot.setAttribute('cx', point.x);
            this.dot.setAttribute('cy', point.y);
            this.dot.style.opacity = '1';
            this.dot.classList.add('active');
        } catch (e) {
            // Path might not be ready
        }
    }

    // Public API: Connect specific sections with custom style
    connectSections(fromId, toId, options = {}) {
        const fromSection = document.getElementById(fromId);
        const toSection = document.getElementById(toId);

        if (!fromSection || !toSection) {
            console.warn(`Sections not found: ${fromId}, ${toId}`);
            return;
        }

        const style = options.style || 'curved';

        // Update section order if needed
        const fromIndex = this.sections.findIndex(s => s.id === fromId);
        const toIndex = this.sections.findIndex(s => s.id === toId);

        if (fromIndex > -1 && toIndex > -1) {
            // Mark these as connected
            this.sections[fromIndex].connectedTo = toId;
            this.sections[toIndex].connectedFrom = fromId;
        }

        // Regenerate path with new connections
        this.generatePath();
    }

    // Add pulse effect to thread
    pulseThread() {
        if (!this.path) return;

        this.path.classList.add('pulsing');

        setTimeout(() => {
            this.path.classList.remove('pulsing');
        }, 2000);
    }

    // Set thread visibility
    setVisible(visible) {
        if (!this.container) return;

        this.container.style.opacity = visible ? '1' : '0';
        this.container.style.transition = 'opacity 0.5s ease';
    }

    // Set custom colors
    setColors(startColor, endColor) {
        const gradient = document.getElementById('thread-gradient');
        if (!gradient) return;

        const stops = gradient.querySelectorAll('stop');
        if (stops.length >= 2) {
            stops[0].style.stopColor = startColor;
            stops[stops.length - 1].style.stopColor = endColor;
        }
    }
}
