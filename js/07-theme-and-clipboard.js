/* =======================================================================
   7. THEME SWITCHER, 3D DEPTH CYCLE & CLIPBOARD
   ======================================================================= */
function applyThemeMode(mode) {
  const html = document.documentElement;
  const isLight = mode === "light";
  html.classList.toggle("light", isLight);
  html.classList.toggle("dark", !isLight);

  const knob = document.getElementById("theme-knob-icon");
  if (knob) {
    knob.innerHTML = isLight
      ? `<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path stroke-linecap="round" d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/></svg>`
      : `<svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>`;
  }
}

function getPreferredTheme() {
  try {
    if (window.opener && !window.opener.closed) {
      const openerDoc = window.opener.document.documentElement;
      if (openerDoc.classList.contains("light")) return "light";
      if (openerDoc.classList.contains("dark")) return "dark";
    }
  } catch (_) {}
  try {
    const saved = localStorage.getItem("portfolio-theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch (_) {}
  return document.documentElement.classList.contains("light") ? "light" : "dark";
}

function syncThemeToStorage() {
  const mode = document.documentElement.classList.contains("light") ? "light" : "dark";
  try {
    localStorage.setItem("portfolio-theme", mode);
  } catch (_) {}
  return mode;
}

function toggleTheme() {
  const isLight = !document.documentElement.classList.contains("light");
  const mode = isLight ? "light" : "dark";
  applyThemeMode(mode);
  try {
    localStorage.setItem("portfolio-theme", mode);
  } catch (_) {}

  if (typeof activeTileId !== "undefined" && activeTileId) {
    setTimeout(() => populateExpandedTile(document.getElementById(activeTileId)), 40);
  }
}

function cycle3DDepth() {
  depthModeIdx = (depthModeIdx + 1) % DEPTH_MODES.length;
  const mode = DEPTH_MODES[depthModeIdx];
  document.getElementById("toggle-3d-btn").textContent = `3D Depth: ${mode.label}`;
  if (mode.tilt === 0) {
    document.querySelectorAll(".bento-tile").forEach(t => {
      t.style.transform = "";
      t.style.setProperty("--spot", "0");
    });
  }
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast-pill");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2000);
}

function copyEmail() {
  const email = PORTFOLIO_DATA.profile.email;
  const ta = document.createElement("textarea");
  ta.value = email;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    const label = document.getElementById("copy-email-label");
    if (label) {
      label.textContent = "Copied ✓";
      setTimeout(() => { label.textContent = "Copy email"; }, 1800);
    }
    showToast(`Copied ${email}`);
  } catch (_) {
    showToast("Unable to copy");
  }
  document.body.removeChild(ta);
}
