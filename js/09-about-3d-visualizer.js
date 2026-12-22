/* =======================================================================
   9. INTERACTIVE 3D SYSTEM VISUALIZER ENGINE (THREE.JS — ABOUT JOURNEY)
   ======================================================================= */
function destroyActive3DStage() {
  if (active3DStage && active3DStage.destroy) {
    active3DStage.destroy();
  }
  active3DStage = null;
}

function initExpanded3DStage(canvas, config) {
  if (typeof THREE === "undefined" || !canvas || !canvas.parentElement) return;
  destroyActive3DStage();

  const parent = canvas.parentElement;
  const isLight = document.documentElement.classList.contains("light");

  const palette = {
    primary: isLight ? 0x18181b : 0xe4e4e7,
    secondary: isLight ? 0x52525b : 0x71717a,
    muted: isLight ? 0xa1a1aa : 0x3f3f46,
    accent: 0x34d399,
    accentAlt: 0x38bdf8
  };

  const scene = new THREE.Scene();
  const width = parent.clientWidth || 560;
  const height = parent.clientHeight || 420;
  const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
  const defaultCamZ = 6.4;
  camera.position.set(0, 1.05, defaultCamZ);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height, false);

  const ambient = new THREE.AmbientLight(0xffffff, isLight ? 0.95 : 0.7);
  const keyLight = new THREE.DirectionalLight(0xffffff, 0.95);
  keyLight.position.set(5, 7, 6);
  const rimLight = new THREE.DirectionalLight(palette.accentAlt, 0.5);
  rimLight.position.set(-5, -3, -4);
  scene.add(ambient, keyLight, rimLight);

  const root = new THREE.Group();
  scene.add(root);

  const solidMat = (color, opacity = 0.88) => new THREE.MeshStandardMaterial({
    color,
    roughness: 0.35,
    metalness: 0.25,
    transparent: opacity < 1,
    opacity,
    wireframe: stageWireframe
  });

  let pulseEnergy = 0;
  const focusIdx = config.focusIndex ?? 0;
  const tiers = [];

  [1.15, 0, -1.15].forEach((y, idx) => {
    const isFocus = idx === focusIdx;
    const group = new THREE.Group();
    group.position.y = y;

    const plate = new THREE.Mesh(
      new THREE.CylinderGeometry(1.45 - idx * 0.12, 1.45 - idx * 0.12, 0.22, 6),
      solidMat(isFocus ? palette.accent : palette.secondary, isFocus ? 0.9 : 0.45)
    );
    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(1.75 - idx * 0.1, isFocus ? 0.028 : 0.015, 10, 60),
      solidMat(isFocus ? palette.primary : palette.muted, isFocus ? 0.9 : 0.4)
    );
    rim.rotation.x = Math.PI / 2;

    group.add(plate, rim);
    for (let n = 0; n < 4; n++) {
      const a = (n / 4) * Math.PI * 2;
      const sat = new THREE.Mesh(
        new THREE.SphereGeometry(isFocus ? 0.09 : 0.06, 10, 10),
        new THREE.MeshBasicMaterial({ color: isFocus ? palette.accentAlt : palette.muted })
      );
      sat.position.set(Math.cos(a) * (1.75 - idx * 0.1), 0, Math.sin(a) * (1.75 - idx * 0.1));
      group.add(sat);
    }
    root.add(group);
    tiers.push({ group, isFocus, baseY: y });
  });

  const spine = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.8, 12), solidMat(palette.primary, 0.5));
  root.add(spine);

  let dragging = false, px = 0, py = 0;
  let rotX = 0.14, rotY = 0;
  let velX = 0, velY = 0.0045;
  let targetZ = defaultCamZ;

  const onDown = (e) => {
    dragging = true;
    px = e.clientX;
    py = e.clientY;
    try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
  };
  const onMove = (e) => {
    if (!dragging) return;
    velY = (e.clientX - px) * 0.0075;
    velX = (e.clientY - py) * 0.0075;
    rotY += velY;
    rotX = Math.max(-1.15, Math.min(1.15, rotX + velX));
    px = e.clientX;
    py = e.clientY;
  };
  const onUp = () => { dragging = false; };
  const onWheel = (e) => {
    e.preventDefault();
    targetZ = Math.max(3.6, Math.min(9.5, targetZ + e.deltaY * 0.0035));
  };

  const resize = () => {
    if (!parent) return;
    const w = parent.clientWidth || 400;
    const h = parent.clientHeight || 360;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };

  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onUp);
  canvas.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("resize", resize);

  let ro = null;
  if (typeof ResizeObserver !== "undefined") {
    ro = new ResizeObserver(resize);
    ro.observe(parent);
  }

  const clock = new THREE.Clock();
  let rafId = null;
  function animate() {
    rafId = requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    if (!dragging) {
      velY += (0.0035 - velY) * 0.04;
      velX *= 0.92;
      rotY += velY;
      rotX = Math.max(-1.15, Math.min(1.15, rotX + velX));
    }

    pulseEnergy *= 0.94;
    camera.position.z += (targetZ - camera.position.z) * 0.1;
    root.rotation.y = rotY;
    root.rotation.x = rotX;

    tiers.forEach((tier, i) => {
      tier.group.rotation.y = t * (tier.isFocus ? 0.85 : 0.3) * (i % 2 === 0 ? 1 : -1);
      tier.group.position.y = tier.baseY + Math.sin(t * 2 + i) * (tier.isFocus ? 0.08 : 0.03);
      if (tier.isFocus) tier.group.scale.setScalar(1 + pulseEnergy * 0.15);
    });

    renderer.render(scene, camera);
  }
  animate();

  active3DStage = {
    resize,
    pulse: () => { pulseEnergy = 1; },
    resetCamera: () => { rotX = 0.14; rotY = 0; velX = 0; velY = 0.004; targetZ = defaultCamZ; },
    destroy: () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      if (ro) ro.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("wheel", onWheel);
      renderer.dispose();
    }
  };
}
