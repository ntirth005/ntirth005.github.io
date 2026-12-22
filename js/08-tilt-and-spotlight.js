/* =======================================================================
   8. PHYSICS-DAMPED 3D PERSPECTIVE TILT & SPECULAR SPOTLIGHT
   ======================================================================= */
function init3DTilt() {
  const states = [];
  document.querySelectorAll(".bento-tile").forEach(tile => {
    const s = { el: tile, tx: 0, ty: 0, cx: 0, cy: 0, active: false };
    states.push(s);

    tile.addEventListener("pointermove", (e) => {
      const maxTilt = DEPTH_MODES[depthModeIdx].tilt;
      if (maxTilt === 0 || e.pointerType === "touch" || activeTileId) return;
      const r = tile.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;

      tile.style.setProperty("--mx", `${x}px`);
      tile.style.setProperty("--my", `${y}px`);
      tile.style.setProperty("--spot", "1");

      const nx = (x / r.width) - 0.5;
      const ny = (y / r.height) - 0.5;
      s.ty = nx * maxTilt;
      s.tx = -ny * maxTilt;
      s.active = true;
    });

    tile.addEventListener("pointerleave", () => {
      tile.style.setProperty("--spot", "0");
      s.tx = 0;
      s.ty = 0;
      s.active = false;
    });
  });

  function tick() {
    const enabled = DEPTH_MODES[depthModeIdx].tilt > 0;
    for (let i = 0; i < states.length; i++) {
      const s = states[i];
      if (!enabled || activeTileId) {
        s.cx = 0; s.cy = 0; s.tx = 0; s.ty = 0;
        continue;
      }
      s.cx += (s.tx - s.cx) * 0.12;
      s.cy += (s.ty - s.cy) * 0.12;
      if (Math.abs(s.cx) > 0.01 || Math.abs(s.cy) > 0.01 || s.active) {
        s.el.style.transform = `perspective(1000px) rotateX(${s.cx.toFixed(3)}deg) rotateY(${s.cy.toFixed(3)}deg)`;
      } else if (s.el.style.transform) {
        s.el.style.transform = "";
      }
    }
    requestAnimationFrame(tick);
  }
  tick();
}
