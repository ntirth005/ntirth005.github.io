/* ----- 5B & 5C. CORE PROJECTS & VIBE CODED (NON-SCROLL LAPTOP / SCROLL MOBILE) ----- */
function getProjectGridShape(count) {
  if (count <= 1) return { cols: 1, rows: 1 };
  if (count === 2) return { cols: 2, rows: 1 };
  if (count <= 4) return { cols: 2, rows: 2 };
  if (count <= 6) return { cols: 3, rows: 2 };
  if (count <= 9) return { cols: 3, rows: 3 };
  const cols = 4;
  return { cols, rows: Math.ceil(count / cols) };
}

function applyProjectGridTracks(gridEl, count, openSlotIndex) {
  if (!gridEl) return;
  const w = window.innerWidth;

  if (w < 640) {
    gridEl.style.gridTemplateColumns = "1fr";
    gridEl.style.gridTemplateRows = "";
    gridEl.querySelectorAll(".project-acc-card.is-same-row").forEach((card) => {
      card.classList.remove("is-same-row");
    });
    return;
  }

  const { cols, rows } = w < 1024
    ? (() => {
        const c = count <= 2 ? count : (count >= 7 && w >= 820 ? 3 : 2);
        return { cols: c, rows: Math.max(1, Math.ceil(count / c)) };
      })()
    : getProjectGridShape(count);

  const colWeights = Array.from({ length: cols }, () => "1fr");
  const rowWeights = Array.from({ length: rows }, () => "1fr");

  if (openSlotIndex >= 0 && openSlotIndex < count) {
    const activeCol = openSlotIndex % cols;
    const activeRow = Math.floor(openSlotIndex / cols);
    if (cols > 1) {
      for (let c = 0; c < cols; c++) {
        colWeights[c] = c === activeCol ? "1.85fr" : "0.65fr";
      }
    }
    if (rows > 1) {
      const inactiveMin = rows >= 3 ? "92px" : "100px";
      const activeFr = rows >= 3 ? "2.35fr" : "2.15fr";
      const inactiveFr = rows >= 3 ? "0.7fr" : "0.75fr";
      for (let r = 0; r < rows; r++) {
        rowWeights[r] = r === activeRow ? `minmax(0, ${activeFr})` : `minmax(${inactiveMin}, ${inactiveFr})`;
      }
    }

    const cards = gridEl.querySelectorAll(".project-acc-card");
    cards.forEach((card) => {
      const idx = Number(card.getAttribute("data-slot-idx"));
      card.classList.toggle("is-same-row", Math.floor(idx / cols) === activeRow && idx !== openSlotIndex);
    });
  } else {
    gridEl.querySelectorAll(".project-acc-card.is-same-row").forEach((card) => {
      card.classList.remove("is-same-row");
    });
  }

  gridEl.style.gridTemplateColumns = colWeights.join(" ");
  gridEl.style.gridTemplateRows = rowWeights.join(" ");
}

function buildProjectImagePreview(item) {
  const embedUrl = item.embedUrl || "";
  if (embedUrl) {
    return `<iframe src="${embedUrl}" title="${item.title} live preview" loading="lazy" onclick="event.stopPropagation()"></iframe>`;
  }

  const imgSrc = item.previewImage || item.imageUrl || "";
  if (imgSrc) {
    return `<img src="${imgSrc}" alt="${item.title} preview" />`;
  }

  const isLight = document.documentElement.classList.contains("light");
  const bgA = isLight ? "#f4f4f8" : "#121318";
  const bgB = isLight ? "#e6e7ef" : "#0b0c10";
  const panelBg = isLight ? "#ffffff" : "#17181f";
  const stroke = isLight ? "#d4d4df" : "#282a34";
  const txtMain = isLight ? "#181a1f" : "#eceef2";
  const txtMuted = isLight ? "#6b7280" : "#8b92a3";
  const badge = item.metricBadge || item.durationTag || "PREVIEW";
  const safeTitle = (item.title || "").slice(0, 34);
  const safeStack = (item.stack || []).slice(0, 3).join(" • ");

  return `
    <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${item.title} preview">
      <defs>
        <linearGradient id="bg-${item.id}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bgA}"/>
          <stop offset="100%" stop-color="${bgB}"/>
        </linearGradient>
        <radialGradient id="glow-${item.id}" cx="80%" cy="20%" r="55%">
          <stop offset="0%" stop-color="#34d399" stop-opacity="0.16"/>
          <stop offset="100%" stop-color="#34d399" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="640" height="360" fill="url(#bg-${item.id})"/>
      <rect width="640" height="360" fill="url(#glow-${item.id})"/>
      <rect x="0" y="0" width="640" height="34" fill="${panelBg}"/>
      <line x1="0" y1="34" x2="640" y2="34" stroke="${stroke}"/>
      <circle cx="20" cy="17" r="4.5" fill="#52525b"/>
      <circle cx="35" cy="17" r="4.5" fill="#52525b"/>
      <circle cx="50" cy="17" r="4.5" fill="#52525b"/>
      <rect x="210" y="9" width="220" height="16" rx="8" fill="${bgB}" stroke="${stroke}"/>
      <text x="320" y="20.5" text-anchor="middle" fill="${txtMuted}" font-family="JetBrains Mono, monospace" font-size="9.5">preview // ${item.id}</text>

      <rect x="22" y="52" width="388" height="286" rx="14" fill="${panelBg}" stroke="${stroke}"/>
      <text x="42" y="86" fill="${txtMain}" font-family="Plus Jakarta Sans, sans-serif" font-size="18" font-weight="600">${safeTitle}</text>
      <text x="42" y="108" fill="${txtMuted}" font-family="DM Sans, sans-serif" font-size="11.5">Set previewImage or embedUrl in PORTFOLIO_DATA</text>

      <rect x="42" y="132" width="348" height="184" rx="10" fill="${bgB}" stroke="${stroke}"/>
      <polyline points="62,286 118,236 174,254 234,192 296,214 368,162" fill="none" stroke="#34d399" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="234" cy="192" r="5" fill="#34d399"/>
      <circle cx="368" cy="162" r="5" fill="#38bdf8"/>

      <rect x="424" y="52" width="194" height="136" rx="14" fill="${panelBg}" stroke="${stroke}"/>
      <text x="442" y="82" fill="${txtMuted}" font-family="JetBrains Mono, monospace" font-size="10">HIGHLIGHT</text>
      <text x="442" y="122" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="22" font-weight="600">${badge}</text>
      <text x="442" y="156" fill="${txtMuted}" font-family="DM Sans, sans-serif" font-size="11">Live preview slot</text>

      <rect x="424" y="202" width="194" height="136" rx="14" fill="${panelBg}" stroke="${stroke}"/>
      <text x="442" y="232" fill="${txtMuted}" font-family="JetBrains Mono, monospace" font-size="10">STACK</text>
      <text x="442" y="264" fill="${txtMain}" font-family="JetBrains Mono, monospace" font-size="11.5">${safeStack}</text>
    </svg>`;
}

function hasProjectMedia(item) {
  return Boolean(
    item && (
      (item.embedUrl && item.embedUrl.trim()) ||
      (item.previewImage && item.previewImage.trim()) ||
      (item.imageUrl && item.imageUrl.trim())
    )
  );
}

function hasProjectDetails(item) {
  return Boolean(
    item && (
      (item.previewNote && item.previewNote.trim()) ||
      (Array.isArray(item.metrics) && item.metrics.length > 0)
    )
  );
}

function hasProjectPreview(item) {
  return hasProjectMedia(item) || hasProjectDetails(item);
}

function buildProjectCardHTML({ item, slotIdx, kind, metaLabel, badgeText, summaryText, isOpen }) {
  const canExpand = hasProjectPreview(item);
  const showMedia = hasProjectMedia(item);
  const showDetails = hasProjectDetails(item);
  const dataAttr = kind === "core" ? `data-proj-id="${item.id}"` : `data-vibe-id="${item.id}"`;
  const toggleFn = kind === "core" ? "toggleCoreAccordion" : "toggleVibeAccordion";
  const clickAttr = canExpand ? `onclick="event.stopPropagation(); ${toggleFn}('${item.id}')"` : "";
  const drawerLayoutClass = showMedia && !showDetails
    ? "is-media-only"
    : (!showMedia && showDetails ? "is-text-only" : "");

  const badgeHTML = kind === "core"
    ? `<span class="px-2 py-0.5 rounded-lg inside-meta text-emerald-400 bg-emerald-500/10 border border-emerald-500/20">${badgeText}</span>`
    : `<span class="px-2 py-0.5 rounded-lg inside-meta" style="background: var(--bg-subtile); color: var(--text-secondary); border: 1px solid var(--border-card-hover);">${badgeText}</span>`;

  return `
    <article ${dataAttr} data-slot-idx="${slotIdx}" ${clickAttr}
      class="project-acc-card ${canExpand ? (isOpen ? "is-open" : "") : "no-preview"}">
      <div class="space-y-1.5 shrink-0">
        <div class="flex flex-wrap items-center justify-between gap-1.5">
          <span class="inside-meta uppercase" style="color: var(--text-muted);">${metaLabel}</span>
          <div class="flex items-center gap-2 shrink-0">
            ${badgeText ? badgeHTML : ""}
            ${canExpand ? `
              <span class="acc-chevron-pill" aria-hidden="true">
                <svg class="acc-chevron-icon w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
              </span>` : ""}
          </div>
        </div>
        <h3 class="inside-card-title leading-snug">${item.title}</h3>
        <p class="proj-card-sub inside-card-body">${summaryText}</p>
        ${item.metrics && item.metrics.length ? `
          <div class="proj-same-row-metrics">
            ${item.metrics.slice(0, 2).map(m => `
              <div class="proj-same-row-metric">
                <span class="text-[10px] font-mono uppercase" style="color: var(--text-muted);">${m.label}</span>
                <span class="text-xs font-mono font-medium truncate" style="color: var(--text-secondary);">${m.value}</span>
              </div>
            `).join("")}
          </div>` : ""}
      </div>

      ${canExpand ? `
        <div class="proj-preview-drawer">
          <div class="proj-preview-drawer-inner ${drawerLayoutClass}">
            ${showMedia ? `
              <div class="proj-preview-image-frame">
                ${buildProjectImagePreview(item)}
              </div>` : ""}
            ${showDetails ? `
              <div class="proj-info-panel">
                ${item.metrics && item.metrics.length ? `
                  <div class="proj-metrics-list">
                    ${item.metrics.slice(0, 4).map(m => `
                      <div class="proj-metric-box">
                        <div class="text-[10px] font-mono uppercase" style="color: var(--text-muted);">${m.label}</div>
                        <div class="text-xs font-semibold font-mono">${m.value}</div>
                      </div>
                    `).join("")}
                  </div>` : ""}
                ${item.previewNote ? `<div class="proj-info-note">${item.previewNote}</div>` : ""}
                ${item.highlights && item.highlights.length ? `
                  <ul class="proj-highlights">
                    ${item.highlights.map(h => `
                      <li class="proj-highlight-item">
                        <span class="proj-highlight-bullet" aria-hidden="true">&bull;</span>
                        <span><strong>${h.label}:</strong> ${h.text}</span>
                      </li>
                    `).join("")}
                  </ul>` : ""}
              </div>` : ""}
          </div>
        </div>` : ""}

      <div class="proj-card-foot">
        <div class="proj-stack-pills">
          ${(item.stack || []).slice(0, 3).map(s => `<span class="proj-stack-pill px-2 py-0.5 rounded-md inside-meta" style="background: var(--bg-subtile); color: var(--text-secondary); border: 1px solid var(--border-card);">${s}</span>`).join("")}
        </div>
        <div class="proj-card-actions">
          ${item.liveUrl ? `
            <a href="${item.liveUrl}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()"
              class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-opacity hover:opacity-90 whitespace-nowrap" style="background: var(--text-primary); color: var(--bg-canvas);"><span class="proj-live-dot" aria-hidden="true"></span>Explore &nearr;</a>` : ""}
          ${item.repoUrl ? `
            <a href="${item.repoUrl}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()"
              class="px-2.5 py-1 rounded-lg text-xs font-medium transition-colors hover:opacity-90 whitespace-nowrap" style="background: var(--bg-subtile); color: var(--text-primary); border: 1px solid var(--border-card-hover);">Repo</a>` : (item.isPrivate ? `
            <span class="px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap" style="background: var(--bg-dock); color: var(--text-muted); border: 1px solid var(--border-card);">Private</span>` : "")}
        </div>
      </div>
    </article>`;
}

function buildEmptyProjectsCard({ eyebrow, title, text, showVibeButton = false }) {
  const githubUrl = (PORTFOLIO_DATA.socials.find(s => s.icon === "github") || {}).url || "https://github.com/ntirth005";
  return `
    <section class="inside-bento-card projects-empty-card">
      <div class="space-y-2.5 max-w-md">
        <span class="bento-eyebrow">${aboutEsc(eyebrow)}</span>
        <h3 class="inside-card-title">${aboutEsc(title)}</h3>
        <p class="inside-card-body">${aboutEsc(text)}</p>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <a href="${aboutEsc(githubUrl)}" target="_blank" rel="noopener noreferrer"
          onclick="event.stopPropagation()"
          class="about-btn is-primary">
          <span>View Public GitHub</span>
          <span aria-hidden="true">&nearr;</span>
        </a>
        ${showVibeButton ? `
          <button type="button" onclick="event.stopPropagation(); switchExpandedSection('vibe')" class="about-link">
            Vibe Coded &rarr;
          </button>` : `
          <button type="button" onclick="event.stopPropagation(); switchExpandedSection('about')" class="about-link">
            About Me &rarr;
          </button>`}
      </div>
    </section>`;
}

function renderExpandedCore(container) {
  destroyActive3DStage();
  const { coreProjects } = PORTFOLIO_DATA;
  const categories = ["All", "AI / ML", "Data Systems", "MLOps / Infra", "Platform"];
  const filtered = activeCoreCategory === "All"
    ? coreProjects
    : coreProjects.filter(p => p.category === activeCoreCategory);

  const openProj = filtered.find(p => p.id === openCoreId);
  if (!openProj || !hasProjectPreview(openProj)) {
    openCoreId = null;
  }

  const openSlotIdx = openCoreId ? filtered.findIndex(p => p.id === openCoreId) : -1;
  const hasAnyPreview = filtered.some(hasProjectPreview);
  const statusHint = filtered.length
    ? (hasAnyPreview ? `${filtered.length} projects • Click to preview` : `${filtered.length} projects`)
    : "Real projects coming next";

  container.innerHTML = `
    <div class="projects-full-workspace" onclick="event.stopPropagation()">
      <div class="inside-bento-card px-4 sm:px-5 py-3 shrink-0 flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2 flex-wrap">
          <span class="bento-eyebrow mr-1">CORE</span>
          ${categories.map(cat => {
            const active = cat === activeCoreCategory;
            return `
              <button type="button" onclick="event.stopPropagation(); setCoreCategory('${cat}')"
                class="px-3 py-1 rounded-xl text-xs sm:text-[13px] font-medium transition-colors"
                style="background: ${active ? 'var(--text-primary)' : 'var(--bg-subtile)'}; color: ${active ? 'var(--bg-canvas)' : 'var(--text-secondary)'}; border: 1px solid var(--border-card-hover);">
                ${cat}
              </button>`;
          }).join("")}
        </div>
        <span class="inside-meta hidden sm:inline" style="color: var(--text-muted);">${statusHint}</span>
      </div>

      <div class="projects-scroll-area">
        <div id="core-acc-grid" class="projects-acc-grid ${openCoreId ? 'has-open' : ''}" data-count="${Math.max(1, filtered.length)}">
          ${filtered.length ? filtered.map((p, slotIdx) => buildProjectCardHTML({
            item: p,
            slotIdx,
            kind: "core",
            metaLabel: p.category,
            badgeText: p.metricBadge,
            summaryText: p.subtitle,
            isOpen: p.id === openCoreId
          })).join("") : buildEmptyProjectsCard({
            eyebrow: "CORE ENGINEERING // REPOS PENDING",
            title: "Production systems & ML pipelines coming next.",
            text: "Selected public repositories for ML infrastructure, retrieval, and systems engineering are being curated here. Explore all public repos on GitHub in the meantime.",
            showVibeButton: true
          })}
        </div>
      </div>
    </div>`;

  const gridEl = container.querySelector("#core-acc-grid");
  applyProjectGridTracks(gridEl, Math.max(1, filtered.length), openSlotIdx);
  attachInsideSpotlights(container);
}

function setCoreCategory(cat) {
  activeCoreCategory = cat;
  openCoreId = null;
  if (!activeTileId) return;
  const exp = document.querySelector(`#${activeTileId} .tile-expanded`);
  if (exp) renderExpandedCore(exp);
}

function toggleCoreAccordion(projId) {
  const proj = PORTFOLIO_DATA.coreProjects.find(p => p.id === projId);
  if (!hasProjectPreview(proj)) return;
  openCoreId = openCoreId === projId ? null : projId;
  if (!activeTileId) return;
  const exp = document.querySelector(`#${activeTileId} .tile-expanded`);
  const grid = exp ? exp.querySelector("#core-acc-grid") : null;
  if (!grid) return;

  const count = parseInt(grid.dataset.count, 10) || 1;
  let openSlotIdx = -1;
  grid.classList.toggle("has-open", Boolean(openCoreId));
  grid.querySelectorAll(".project-acc-card").forEach(card => {
    const isOpen = card.dataset.projId === openCoreId;
    card.classList.toggle("is-open", isOpen);
    if (isOpen) openSlotIdx = parseInt(card.dataset.slotIdx, 10);
  });
  applyProjectGridTracks(grid, count, openSlotIdx);
}

function renderExpandedVibe(container) {
  destroyActive3DStage();
  const { vibeProjects, about } = PORTFOLIO_DATA;
  const dl = about.downloads;
  const vibeRules = about.vibeRules || [];
  const openVibe = vibeProjects.find(v => v.id === openVibeId);
  if (!openVibe || !hasProjectPreview(openVibe)) {
    openVibeId = null;
  }
  const openSlotIdx = openVibeId ? vibeProjects.findIndex(v => v.id === openVibeId) : -1;

  const skillsIcon = `
    <svg class="about-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" rx="1.5"/>
      <rect x="14" y="3" width="7" height="7" rx="1.5"/>
      <rect x="3" y="14" width="7" height="7" rx="1.5"/>
      <path d="M14 17.5h7M17.5 14v7"/>
    </svg>`;

  const countLabel = vibeProjects.length
    ? `${vibeProjects.length} ${vibeProjects.length === 1 ? "build" : "builds"}`
    : "Builds pending";
  const hasAnyPreview = vibeProjects.some(hasProjectPreview);
  const clickHint = vibeProjects.length
    ? (hasAnyPreview ? "Click a build to preview" : `${vibeProjects.length} ${vibeProjects.length === 1 ? "build" : "builds"}`)
    : "Real builds coming next";

  container.innerHTML = `
    <div class="vibe-split-workspace" onclick="event.stopPropagation()">
      <div class="vibe-left-col">
        <div class="inside-bento-card px-4 sm:px-5 py-3 shrink-0 flex items-center justify-between gap-2">
          <div class="flex items-center gap-3">
            <span class="bento-eyebrow">VIBE CODED</span>
            <span class="px-2.5 py-0.5 rounded-full inside-meta" style="background: var(--bg-pill); color: var(--text-secondary); border: 1px solid var(--border-card-hover);">${countLabel}</span>
          </div>
          <span class="inside-meta hidden sm:inline" style="color: var(--text-muted);">${clickHint}</span>
        </div>

        <div class="projects-scroll-area">
          <div id="vibe-acc-grid" class="projects-acc-grid ${openVibeId ? 'has-open' : ''}" data-count="${Math.max(1, vibeProjects.length)}">
            ${vibeProjects.length ? vibeProjects.map((v, idx) => buildProjectCardHTML({
              item: v,
              slotIdx: idx,
              kind: "vibe",
              metaLabel: `Build ${String(idx + 1).padStart(2, "0")}`,
              badgeText: v.durationTag,
              summaryText: v.description,
              isOpen: v.id === openVibeId
            })).join("") : buildEmptyProjectsCard({
              eyebrow: "VIBE CODED // REPOS PENDING",
              title: "Selected public AI-assisted builds coming next.",
              text: "Curated rapid builds and tools will appear here soon. On the right are the 6 rules every sprint follows.",
              showVibeButton: false
            })}
          </div>
        </div>
      </div>

      <aside class="vibe-right-col">
        <section class="inside-bento-card vibe-pipeline-card">
          <div class="vibe-pipeline-head">
            <span class="bento-eyebrow">HOW I VIBE CODE</span>
          </div>

          <ol class="vibe-pipeline-list">
            ${vibeRules.map(r => `
              <li class="vibe-pipe-step">
                <span class="vibe-pipe-num">${aboutEsc(r.num)}</span>
                <div class="vibe-pipe-main">
                  <div class="vibe-pipe-title">${aboutEsc(r.title)}</div>
                  <div class="vibe-pipe-desc">${aboutEsc(r.text)}</div>
                </div>
              </li>`).join("")}
          </ol>

          <div class="vibe-pipeline-foot">
            ${dl.files.map((f, idx) => `
              <a class="about-btn ${idx === 0 ? "is-primary" : ""}"
                href="${aboutEsc(f.readerUrl)}"
                target="_blank"
                rel="opener"
                onclick="event.stopPropagation(); if (typeof syncThemeToStorage === 'function') syncThemeToStorage();">
                <span>${aboutEsc(f.id === "protocol" ? "Protocol" : f.label)}</span>
              </a>`).join("")}
            <a class="about-btn about-repo-btn"
              href="${aboutEsc(dl.repoUrl || "https://github.com/ntirth005/skills")}"
              target="_blank"
              rel="noopener noreferrer"
              onclick="event.stopPropagation()"
              aria-label="Open Skills repository on GitHub"
              title="Skills — github.com/ntirth005/skills">
              ${skillsIcon}
              <span>${aboutEsc(dl.repoLabel || "Skills")}</span>
              <svg class="about-btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M7 17L17 7M17 7H8M17 7V16"/>
              </svg>
            </a>
          </div>
        </section>
      </aside>
    </div>`;

  const gridEl = container.querySelector("#vibe-acc-grid");
  applyProjectGridTracks(gridEl, Math.max(1, vibeProjects.length), openSlotIdx);
  attachInsideSpotlights(container);
}

function toggleVibeAccordion(vibeId) {
  const vibe = PORTFOLIO_DATA.vibeProjects.find(v => v.id === vibeId);
  if (!hasProjectPreview(vibe)) return;
  openVibeId = openVibeId === vibeId ? null : vibeId;
  if (!activeTileId) return;
  const exp = document.querySelector(`#${activeTileId} .tile-expanded`);
  const grid = exp ? exp.querySelector("#vibe-acc-grid") : null;
  if (!grid) return;

  const count = parseInt(grid.dataset.count, 10) || 1;
  let openSlotIdx = -1;
  grid.classList.toggle("has-open", Boolean(openVibeId));
  grid.querySelectorAll(".project-acc-card").forEach(card => {
    const isOpen = card.dataset.vibeId === openVibeId;
    card.classList.toggle("is-open", isOpen);
    if (isOpen) openSlotIdx = parseInt(card.dataset.slotIdx, 10);
  });
  applyProjectGridTracks(grid, count, openSlotIdx);
}
