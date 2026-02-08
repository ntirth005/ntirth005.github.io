/* ═══════════════════════════════════════════════════════════════════════════
   THREE.JS BACKGROUND SETUP
   Animated particle field with mouse interaction
   ═══════════════════════════════════════════════════════════════════════════ */

export class ThreeBackground {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;

        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.particles = null;
        this.geometricShapes = [];
        this.mouse = { x: 0, y: 0 };
        this.targetMouse = { x: 0, y: 0 };
        this.clock = new THREE.Clock();

        this.init();
    }

    init() {
        // Scene
        this.scene = new THREE.Scene();

        // Camera
        this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        this.camera.position.z = 50;

        // Renderer
        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            antialias: true,
            alpha: true
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.setClearColor(0x000000, 0);

        // Create elements
        this.createParticles();
        this.createGeometricShapes();

        // Event listeners
        this.bindEvents();

        // Start animation loop
        this.animate();
    }

    createParticles() {
        const particleCount = 200;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);
        const sizes = new Float32Array(particleCount);

        const colorPalette = [
            { r: 0.545, g: 0.361, b: 0.965 },  // Purple
            { r: 0.024, g: 0.714, b: 0.831 },  // Cyan
            { r: 0.063, g: 0.725, b: 0.506 }   // Emerald
        ];

        for (let i = 0; i < particleCount; i++) {
            // Random position in 3D space
            positions[i * 3] = (Math.random() - 0.5) * 100;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 100;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 50;

            // Random color from palette
            const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
            colors[i * 3] = color.r;
            colors[i * 3 + 1] = color.g;
            colors[i * 3 + 2] = color.b;

            // Random size
            sizes[i] = Math.random() * 2 + 0.5;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

        // Custom shader material for particles
        const material = new THREE.PointsMaterial({
            size: 1.5,
            vertexColors: true,
            transparent: true,
            opacity: 0.25,
            blending: THREE.AdditiveBlending,
            sizeAttenuation: true
        });

        this.particles = new THREE.Points(geometry, material);
        this.scene.add(this.particles);

        // Store initial positions for animation
        this.particlePositions = positions.slice();
    }

    createGeometricShapes() {
        const shapes = [
            { geometry: new THREE.IcosahedronGeometry(3, 0), position: { x: 30, y: 15, z: -20 } },
            { geometry: new THREE.OctahedronGeometry(2, 0), position: { x: -25, y: -10, z: -15 } },
            { geometry: new THREE.TetrahedronGeometry(2.5, 0), position: { x: 20, y: -20, z: -10 } },
            { geometry: new THREE.TorusGeometry(2, 0.5, 8, 16), position: { x: -30, y: 20, z: -25 } }
        ];

        const colors = [0x8b5cf6, 0x06b6d4, 0x10b981, 0xa855f7];

        shapes.forEach((shapeData, index) => {
            const material = new THREE.MeshBasicMaterial({
                color: colors[index],
                wireframe: true,
                transparent: true,
                opacity: 0.3
            });

            const mesh = new THREE.Mesh(shapeData.geometry, material);
            mesh.position.set(
                shapeData.position.x,
                shapeData.position.y,
                shapeData.position.z
            );

            // Store rotation speeds
            mesh.userData.rotationSpeed = {
                x: (Math.random() - 0.5) * 0.01,
                y: (Math.random() - 0.5) * 0.01,
                z: (Math.random() - 0.5) * 0.01
            };

            this.scene.add(mesh);
            this.geometricShapes.push(mesh);
        });
    }

    bindEvents() {
        // Mouse move
        window.addEventListener('mousemove', (e) => {
            this.targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
            this.targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
        });

        // Resize
        window.addEventListener('resize', () => this.onResize());
    }

    onResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        const time = this.clock.getElapsedTime();

        // Smooth mouse follow
        this.mouse.x += (this.targetMouse.x - this.mouse.x) * 0.05;
        this.mouse.y += (this.targetMouse.y - this.mouse.y) * 0.05;

        // Animate particles
        if (this.particles) {
            const positions = this.particles.geometry.attributes.position.array;

            for (let i = 0; i < positions.length; i += 3) {
                // Subtle floating motion
                positions[i + 1] = this.particlePositions[i + 1] +
                    Math.sin(time * 0.5 + i * 0.01) * 2;

                // Mouse influence
                const dx = this.mouse.x * 5;
                const dy = this.mouse.y * 5;
                positions[i] = this.particlePositions[i] + dx * 0.5;
                positions[i + 1] += dy * 0.5;
            }

            this.particles.geometry.attributes.position.needsUpdate = true;
            this.particles.rotation.y = time * 0.05;
        }

        // Animate geometric shapes
        this.geometricShapes.forEach((shape, index) => {
            shape.rotation.x += shape.userData.rotationSpeed.x;
            shape.rotation.y += shape.userData.rotationSpeed.y;
            shape.rotation.z += shape.userData.rotationSpeed.z;

            // Floating motion
            shape.position.y += Math.sin(time + index) * 0.02;

            // Mouse influence
            shape.position.x += (this.mouse.x - shape.position.x * 0.01) * 0.1;
        });

        // Camera subtle movement
        this.camera.position.x += (this.mouse.x * 5 - this.camera.position.x) * 0.02;
        this.camera.position.y += (this.mouse.y * 3 - this.camera.position.y) * 0.02;
        this.camera.lookAt(this.scene.position);

        this.renderer.render(this.scene, this.camera);
    }

    // Method to update intensity based on scroll position
    setIntensity(value) {
        if (this.particles) {
            this.particles.material.opacity = 0.3 + value * 0.3;
        }
    }
}
