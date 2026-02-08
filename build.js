/**
 * Build script - Combines section files into index.html
 * Run with: node build.js
 */

const fs = require('fs');
const path = require('path');

// Section files in order
const sections = [
    'sections/hero.html',
    'sections/about.html',
    'sections/skills.html',
    'sections/projects.html',
    'sections/contact.html'
];

// Transition zones between sections
const transitions = {
    'hero-about': `
        <!-- Flying Transition Zone -->
        <div class="transition-zone" data-from="hero" data-to="about" data-effect="fly-right">
            <div class="flying-elements">
                <div class="fly-el fly-el--1"></div>
                <div class="fly-el fly-el--2"></div>
                <div class="fly-el fly-el--3"></div>
            </div>
        </div>
    `,
    'about-skills': `
        <!-- Flying Transition Zone -->
        <div class="transition-zone" data-from="about" data-to="skills" data-effect="fly-up">
            <div class="flying-elements">
                <div class="fly-el fly-el--4"></div>
                <div class="fly-el fly-el--5"></div>
            </div>
        </div>
    `,
    'skills-projects': `
        <!-- Flying Transition Zone -->
        <div class="transition-zone" data-from="skills" data-to="projects" data-effect="fly-scatter">
            <div class="flying-elements">
                <div class="fly-el fly-el--6"></div>
                <div class="fly-el fly-el--7"></div>
                <div class="fly-el fly-el--8"></div>
            </div>
        </div>
    `,
    'projects-contact': `
        <!-- Flying Transition Zone -->
        <div class="transition-zone" data-from="projects" data-to="contact" data-effect="fly-converge">
            <div class="flying-elements">
                <div class="fly-el fly-el--9"></div>
                <div class="fly-el fly-el--10"></div>
            </div>
        </div>
    `
};

// HTML template
const template = `<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Portfolio of a Machine Learning enthusiast - Projects, Skills, and Journey">
    <meta name="keywords" content="Machine Learning, ML, Portfolio, Python, TensorFlow, PyTorch, Data Science">
    <title>ML Portfolio | Naumisharanya Tirth</title>

    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
        rel="stylesheet">

    <!-- GSAP for scroll animations -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"></script>

    <!-- Three.js for 3D effects -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>

    <!-- Stylesheets -->
    <link rel="stylesheet" href="css/style.css">
    <link rel="stylesheet" href="css/animations.css">
</head>

<body>
    <!-- Three.js Canvas Background -->
    <canvas id="bg-canvas"></canvas>

    <!-- Animated Thread SVG Container -->
    <svg id="thread-container" class="thread-svg">
        <defs>
            <linearGradient id="thread-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style="stop-color:#8b5cf6;stop-opacity:1" />
                <stop offset="50%" style="stop-color:#06b6d4;stop-opacity:1" />
                <stop offset="100%" style="stop-color:#10b981;stop-opacity:1" />
            </linearGradient>
            <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                </feMerge>
            </filter>
        </defs>
        <path id="thread-path" class="thread-path" />
        <circle id="thread-dot" class="thread-dot" r="8" />
    </svg>

    <!-- Main Content -->
    <main id="smooth-wrapper">

{{SECTIONS}}

        <!-- Footer -->
        <footer class="footer">
            <div class="footer__content">
                <p class="footer__text">
                    Built with ☕ and curiosity
                </p>
                <p class="footer__copyright">
                    © 2024 ntirth005. All rights reserved.
                </p>
            </div>
        </footer>

    </main>

    <!-- JavaScript Modules -->
    <script type="module" src="js/main.js"></script>
</body>

</html>`;

// Build function
function build() {
    console.log('🔨 Building index.html from sections...\n');

    let sectionsHtml = '';
    const sectionNames = ['hero', 'about', 'skills', 'projects', 'contact'];

    sections.forEach((sectionFile, index) => {
        try {
            const content = fs.readFileSync(sectionFile, 'utf8');
            sectionsHtml += '\n        ' + content.trim().split('\n').join('\n        ') + '\n';
            console.log(`✓ Added ${sectionFile}`);

            // Add transition zone after section (except last)
            if (index < sections.length - 1) {
                const transitionKey = `${sectionNames[index]}-${sectionNames[index + 1]}`;
                if (transitions[transitionKey]) {
                    sectionsHtml += transitions[transitionKey];
                }
            }
        } catch (err) {
            console.error(`✗ Error reading ${sectionFile}:`, err.message);
        }
    });

    const finalHtml = template.replace('{{SECTIONS}}', sectionsHtml);

    fs.writeFileSync('index.html', finalHtml);
    console.log('\n✅ index.html built successfully!');
    console.log('   Refresh your browser to see changes.');
}

build();
