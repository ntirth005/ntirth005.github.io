/* =======================================================================
   5. INSIDE WORLD BENTO RENDERERS
   ======================================================================= */
function attachInsideSpotlights(container) {
  if (!container) return;
  container.querySelectorAll(".hover-bento-card, .inside-bento-card, .project-acc-card").forEach(card => {
    card.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
      card.style.setProperty("--spot", "1");
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--spot", "0");
    });
  });
}

function buildRightStageHTML({ badge, title, caption }) {
  return `
    <div class="stage-3d-shell" onclick="event.stopPropagation()">
      <div class="stage-hud-bar">
        <div class="stage-hud-pill px-3 py-1.5 rounded-xl flex items-center gap-2 min-w-0">
          <span class="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)] shrink-0"></span>
          <div class="min-w-0">
            <div class="text-[10px] font-mono uppercase tracking-wider truncate" style="color: var(--text-muted);">${badge}</div>
            <div class="text-xs font-semibold font-heading truncate">${title}</div>
          </div>
        </div>
        <div class="stage-hud-pill px-2.5 py-1.5 rounded-xl text-[10px] font-mono uppercase shrink-0" style="color: var(--text-secondary);">
          3D Live
        </div>
      </div>

      <canvas class="stage-3d-canvas"></canvas>

      <div class="stage-hud-bar mt-auto">
        <div class="stage-hud-pill px-2.5 py-1.5 rounded-xl text-[10px] font-mono truncate max-w-[54%]" style="color: var(--text-secondary);">
          ${caption}
        </div>
        <div class="stage-hud-pill p-1 rounded-xl flex items-center gap-1 shrink-0">
          <button type="button" onclick="event.stopPropagation(); triggerStagePulse()"
            class="px-2 py-1 rounded-lg text-[10px] font-medium transition-colors hover:opacity-85"
            style="background: var(--bg-pill); color: var(--text-primary);">
            Pulse
          </button>
          <button type="button" onclick="event.stopPropagation(); toggleStageWireframe()"
            class="px-2 py-1 rounded-lg text-[10px] font-medium transition-colors"
            style="background: ${stageWireframe ? 'var(--text-primary)' : 'transparent'}; color: ${stageWireframe ? 'var(--bg-canvas)' : 'var(--text-secondary)'};">
            Wire
          </button>
          <button type="button" onclick="event.stopPropagation(); resetStageCamera()"
            class="px-2 py-1 rounded-lg text-[10px] font-medium transition-colors hover:opacity-85"
            style="color: var(--text-secondary);">
            Reset
          </button>
        </div>
      </div>
    </div>`;
}

function updateRightStageOnly(container, stageHTMLConfig, threeConfig) {
  const rightSlot = container.querySelector(".inside-right");
  if (!rightSlot) return;
  rightSlot.innerHTML = buildRightStageHTML(stageHTMLConfig);
  mountStageOnContainer(rightSlot, threeConfig);
}

function triggerStagePulse() {
  if (active3DStage && active3DStage.pulse) active3DStage.pulse();
}

function toggleStageWireframe() {
  stageWireframe = !stageWireframe;
  if (!activeTileId) return;
  populateExpandedTile(document.getElementById(activeTileId));
}

function resetStageCamera() {
  if (active3DStage && active3DStage.resetCamera) active3DStage.resetCamera();
}

function mountStageOnContainer(container, config) {
  destroyActive3DStage();
  setTimeout(() => {
    const canvas = container.querySelector(".stage-3d-canvas");
    if (canvas) initExpanded3DStage(canvas, config);
  }, 60);
}
