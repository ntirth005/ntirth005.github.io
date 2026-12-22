/* ----- 5F. RESUME INSIDE WORLD (GOOGLE DRIVE BENTO 3D VIEWER) ----- */
function parseGoogleDriveUrls(rawUrl) {
  const fallback = rawUrl || "";
  const match = fallback.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || fallback.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (!match) {
    return { fileId: null, previewUrl: fallback, viewUrl: fallback, downloadUrl: fallback };
  }
  const fileId = match[1];
  return {
    fileId,
    previewUrl: `https://drive.google.com/file/d/${fileId}/preview`,
    viewUrl: `https://drive.google.com/file/d/${fileId}/view?usp=drive_link`,
    downloadUrl: `https://drive.google.com/uc?export=download&id=${fileId}`
  };
}

function attachResume3DTilt(container) {
  if (!container) return;
  container.querySelectorAll(".resume-tilt-card").forEach(card => {
    card.addEventListener("pointermove", (e) => {
      const maxTilt = DEPTH_MODES[depthModeIdx].tilt;
      if (maxTilt === 0 || e.pointerType === "touch") return;
      const r = card.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width) - 0.5;
      const ny = ((e.clientY - r.top) / r.height) - 0.5;
      const tiltScale = Math.min(maxTilt, 5);
      card.style.transform = `perspective(900px) rotateX(${(-ny * tiltScale).toFixed(2)}deg) rotateY(${(nx * tiltScale).toFixed(2)}deg)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

function renderExpandedResume(container) {
  destroyActive3DStage();
  const { profile } = PORTFOLIO_DATA;
  const drive = parseGoogleDriveUrls(profile.resumeUrl);

  container.innerHTML = `
    <div id="resume-bento-workspace" class="resume-bento-workspace ${resumeFocusMode ? 'is-focused' : ''}" onclick="event.stopPropagation()">
      <div class="resume-left-col">
        <section class="inside-bento-card resume-tilt-card p-6 sm:p-7 flex flex-col justify-between gap-4 min-h-0">
          <div class="flex items-center justify-between gap-2">
            <span class="bento-eyebrow">RESUME // CV</span>
            <span class="px-2.5 py-0.5 rounded-full inside-meta bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Google Drive Live</span>
          </div>
          <div class="space-y-3 my-auto">
            <h3 class="contact-inside-title">Curriculum Vitae</h3>
            <p class="contact-inside-body">
              Full engineering experience, ML &amp; AI systems work, MLOps infrastructure, and education.
            </p>
          </div>
          <div class="flex items-center justify-between gap-2 pt-3 inside-meta" style="border-top: 1px solid var(--border-card); color: var(--text-muted);">
            <span>Synced A4 PDF</span>
            <span>Interactive Preview &rarr;</span>
          </div>
        </section>

        <section class="inside-bento-card resume-tilt-card p-5 sm:p-6 flex flex-col gap-3 shrink-0">
          <div class="flex items-center justify-between gap-2 mb-0.5">
            <span class="bento-eyebrow">ACTIONS</span>
            <span class="inside-meta" style="color: var(--text-muted);">Direct Access</span>
          </div>

          <a href="${drive.downloadUrl}" target="_blank" rel="noopener noreferrer"
            class="w-full py-3 px-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
            style="background: var(--text-primary); color: var(--bg-canvas);">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3"/></svg>
            <span>Download PDF</span>
          </a>

          <div class="grid grid-cols-2 gap-2.5">
            <a href="${drive.viewUrl}" target="_blank" rel="noopener noreferrer"
              class="py-2.5 px-3 rounded-xl text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 transition-colors hover:opacity-90"
              style="background: var(--bg-subtile); color: var(--text-primary); border: 1px solid var(--border-card-hover);">
              <span>Google Drive</span>
              <span>&nearr;</span>
            </a>
            <button type="button" onclick="copyResumeLink()"
              class="py-2.5 px-3 rounded-xl text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 transition-colors hover:opacity-90"
              style="background: var(--bg-subtile); color: var(--text-primary); border: 1px solid var(--border-card-hover);">
              <span id="copy-resume-label">Copy Link</span>
            </button>
          </div>
        </section>
      </div>

      <section class="inside-bento-card resume-viewer-shell">
        <div class="px-4 py-3 flex items-center justify-between gap-2 shrink-0">
          <div class="flex items-center gap-2.5 min-w-0">
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)] shrink-0"></span>
            <span class="inside-meta truncate" style="color: var(--text-secondary);">resume.pdf // drive.google.com</span>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" onclick="toggleResumeFocusMode()"
              class="hidden lg:inline-block px-2.5 py-1 rounded-lg inside-meta transition-colors hover:opacity-90"
              style="background: var(--bg-subtile); color: var(--text-primary); border: 1px solid var(--border-card-hover);">
              ${resumeFocusMode ? 'Split View' : 'Full Width'}
            </button>
            <button type="button" onclick="reloadResumeIframe()"
              class="px-2.5 py-1 rounded-lg inside-meta transition-colors hover:opacity-90"
              style="background: var(--bg-subtile); color: var(--text-secondary); border: 1px solid var(--border-card-hover);">
              Reload
            </button>
            <a href="${drive.viewUrl}" target="_blank" rel="noopener noreferrer"
              class="px-2.5 py-1 rounded-lg inside-meta transition-colors hover:opacity-90"
              style="background: var(--bg-pill); color: var(--text-primary); border: 1px solid var(--border-card-hover);">
              Open &nearr;
            </a>
          </div>
        </div>

        <div class="resume-iframe-stage">
          <div id="resume-iframe-loader" class="resume-iframe-loader">
            <span class="w-6 h-6 rounded-full border-2 border-t-transparent animate-spin" style="border-color: var(--text-muted); border-top-color: transparent;"></span>
            <span class="inside-meta">Loading Resume from Google Drive...</span>
          </div>
          <iframe
            id="resume-drive-iframe"
            src="${drive.previewUrl}"
            title="Resume Preview"
            allow="autoplay"
            onload="const l = document.getElementById('resume-iframe-loader'); if (l) l.classList.add('is-loaded');"
            class="relative z-[3] w-full h-full border-0 bg-transparent">
          </iframe>
        </div>
      </section>
    </div>`;

  attachInsideSpotlights(container);
  attachResume3DTilt(container);
}

function toggleResumeFocusMode() {
  resumeFocusMode = !resumeFocusMode;
  const exp = document.querySelector("#tile-resume .tile-expanded");
  if (exp) renderExpandedResume(exp);
}

function reloadResumeIframe() {
  const iframe = document.getElementById("resume-drive-iframe");
  const loader = document.getElementById("resume-iframe-loader");
  if (loader) loader.classList.remove("is-loaded");
  if (iframe) {
    const src = iframe.src;
    iframe.src = src;
  }
}

function copyResumeLink() {
  const url = PORTFOLIO_DATA.profile.resumeUrl;
  const ta = document.createElement("textarea");
  ta.value = url;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    const label = document.getElementById("copy-resume-label");
    if (label) {
      label.textContent = "Copied ✓";
      setTimeout(() => { label.textContent = "Copy Link"; }, 1800);
    }
    showToast("Copied Resume link");
  } catch (_) {
    showToast("Unable to copy");
  }
  document.body.removeChild(ta);
}

function populateExpandedTile(tileEl) {
  const section = tileEl.dataset.section;
  const exp = tileEl.querySelector(".tile-expanded");
  if (!exp) return;

  if (tileEl.dataset.projectIndex !== undefined) {
    const idx = parseInt(tileEl.dataset.projectIndex, 10) || 0;
    const proj = PORTFOLIO_DATA.coreProjects[idx];
    openCoreId = proj ? proj.id : null;
    activeCoreCategory = "All";
  } else if (section === "core") {
    openCoreId = null;
  } else if (section === "vibe") {
    openVibeId = null;
  }

  if (section === "about") renderExpandedAbout(exp);
  else if (section === "core") renderExpandedCore(exp);
  else if (section === "vibe") renderExpandedVibe(exp);
  else if (section === "stack") renderExpandedStack(exp);
  else if (section === "contact") renderExpandedContact(exp);
  else if (section === "resume") renderExpandedResume(exp);
}
