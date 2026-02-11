/* ═══════════════════════════════════════════════════════════════════════════
   WORM ANIMATION SYSTEM
   A glowing spline that weaves randomly through content
   ═══════════════════════════════════════════════════════════════════════════ */

class WormSystem {
    constructor() {
        this.container = document.getElementById('worm-container');
        this.path = document.getElementById('worm-path');
        this.head = document.getElementById('worm-head');

        if (!this.container || !this.path) return;

        this.points = [];
        this.pathLength = 0;

        this.init();
    }

    init() {
        // Wait for layout
        setTimeout(() => {
            this.generateRandomPath();
            this.updateWorm();
        }, 100);

        window.addEventListener('resize', () => {
            this.generateRandomPath();
            this.updateWorm();
        });

        // Scroll listener
        window.addEventListener('scroll', () => {
            this.updateWorm();
        }, { passive: true });
    }

    generateRandomPath() {
        // Start below Hero
        const hero = document.querySelector('.hero');
        const startY = hero ? (hero.offsetTop + hero.offsetHeight) : 0;
        const endY = document.documentElement.scrollHeight;

        const centerX = window.innerWidth / 2;

        this.points = [];

        // Start point
        this.points.push({ x: centerX, y: startY });

        // Generate random control points down the page
        // Use fewer points to create large, sweeping curves
        const step = 400; // Vertical distance between main turns

        for (let y = startY + step; y < endY; y += step) {
            // Random horizontal position within 80% of width
            // Avoid extreme edges
            const margin = window.innerWidth * 0.1;
            const width = window.innerWidth * 0.8;
            const x = margin + Math.random() * width;

            // Add point
            this.points.push({ x, y });
        }

        // End point
        this.points.push({ x: centerX, y: endY });

        // Create Smooth Cubic Bezier Path from points
        if (this.points.length > 1) {
            let d = `M ${this.points[0].x} ${this.points[0].y}`;

            // Catmull-Rom spline to Bezier conversion or similar smoothing
            // Simple smoothing: Use midpoints as control points?
            // Actually, to get "circular/curvy" look, we need control points.
            // Let's use a technique to smooth through points.

            for (let i = 0; i < this.points.length - 1; i++) {
                const p0 = (i > 0) ? this.points[i - 1] : this.points[0];
                const p1 = this.points[i];
                const p2 = this.points[i + 1];
                const p3 = (i < this.points.length - 2) ? this.points[i + 2] : p2;

                // Catmull-Rom to Cubic Bezier conversion math
                const cp1x = p1.x + (p2.x - p0.x) / 6;
                const cp1y = p1.y + (p2.y - p0.y) / 6;

                const cp2x = p2.x - (p3.x - p1.x) / 6;
                const cp2y = p2.y - (p3.y - p1.y) / 6;

                d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
            }

            this.path.setAttribute('d', d);
            this.pathLength = this.path.getTotalLength();

            this.path.style.strokeDasharray = this.pathLength;
            this.path.style.strokeDashoffset = this.pathLength;
        }
    }

    updateWorm() {
        if (!this.pathLength) return;

        // "Head" stays in viewport center
        const viewportCenterY = window.scrollY + (window.innerHeight / 2);
        const hero = document.querySelector('.hero');
        const startY = hero ? (hero.offsetTop + hero.offsetHeight) : 0;

        if (viewportCenterY < startY) {
            this.path.style.strokeDashoffset = this.pathLength;
            this.head.style.opacity = 0;
            return;
        }

        const totalDist = document.documentElement.scrollHeight - startY;
        const currentDist = viewportCenterY - startY;
        const ratio = Math.max(0, Math.min(1, currentDist / totalDist));

        const drawLen = this.pathLength * ratio;
        this.path.style.strokeDashoffset = this.pathLength - drawLen;

        try {
            const point = this.path.getPointAtLength(drawLen);
            this.head.setAttribute('cx', point.x);
            this.head.setAttribute('cy', point.y);
            this.head.style.opacity = 1;
        } catch (e) { }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new WormSystem();
});
