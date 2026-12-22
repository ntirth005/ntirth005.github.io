/* =======================================================================
   6. SLOWER 820ms / 800ms IN-PLACE FLIP EXPANSION ENGINE
   ======================================================================= */
function getRelativeRect(el, stageRect) {
  const r = el.getBoundingClientRect();
  return {
    left: r.left - stageRect.left,
    top: r.top - stageRect.top,
    width: r.width,
    height: r.height
  };
}

function getUnscaledRectInStage(el, stage) {
  let left = 0;
  let top = 0;
  let cur = el;
  while (cur && cur !== stage) {
    left += cur.offsetLeft;
    top += cur.offsetTop;
    cur = cur.offsetParent;
  }
  return { left, top, width: el.offsetWidth, height: el.offsetHeight };
}

function createGhost(el) {
  const ghost = document.createElement("div");
  const cleanClasses = Array.from(el.classList).filter(
    c => !["is-expanding", "is-expanded", "is-collapsing", "is-docked", "is-recessed", "expandable"].includes(c)
  );
  ghost.className = cleanClasses.join(" ") + " bento-ghost";
  ghost.setAttribute("aria-hidden", "true");
  el.parentNode.insertBefore(ghost, el);
  return ghost;
}

function updateNavPills(activeSection) {
  document.querySelectorAll("#expanded-nav-bar .nav-pill").forEach(btn => {
    const isActive = btn.dataset.nav === activeSection;
    btn.style.background = isActive ? "var(--text-primary)" : "transparent";
    btn.style.color = isActive ? "var(--bg-canvas)" : "var(--text-secondary)";
  });
}

/* Docks Photo + Intro cleanly in the top row with zero overlap on mobile or desktop */
function applyExpandedGeometry() {
  if (!activeTileId) return;
  const stage = document.getElementById("bento-stage");
  const activeTile = document.getElementById(activeTileId);
  const introTile = document.getElementById("tile-intro");
  const photoTile = document.getElementById("tile-photo");
  const navBar = document.getElementById("expanded-nav-bar");
  if (!stage || !activeTile || !introTile || !photoTile) return;

  const isDesktop = window.innerWidth >= 1024;
  const stageW = stage.clientWidth;
  const stageH = stage.clientHeight;
  const topBarH = isDesktop ? 58 : 50;
  const gap = isDesktop ? 12 : 10;

  photoTile.style.left = "0px";
  photoTile.style.top = "0px";
  photoTile.style.width = `${topBarH}px`;
  photoTile.style.height = `${topBarH}px`;

  const navW = navBar ? navBar.offsetWidth : 88;
  const introW = isDesktop
    ? Math.min(268, Math.max(175, Math.floor(stageW * 0.23)))
    : Math.max(96, stageW - (topBarH + gap) - (navW + gap));

  introTile.style.left = `${topBarH + gap}px`;
  introTile.style.top = "0px";
  introTile.style.width = `${introW}px`;
  introTile.style.height = `${topBarH}px`;

  const workspaceTop = topBarH + gap;
  activeTile.style.left = "0px";
  activeTile.style.top = `${workspaceTop}px`;
  activeTile.style.width = `${stageW}px`;
  activeTile.style.height = `${Math.max(300, stageH - workspaceTop)}px`;
}

function expandTile(tileId) {
  if (isAnimating || activeTileId) return;

  const stage = document.getElementById("bento-stage");
  const tile = document.getElementById(tileId);
  const introTile = document.getElementById("tile-intro");
  const photoTile = document.getElementById("tile-photo");
  if (!stage || !tile || !introTile || !photoTile) return;

  isAnimating = true;
  activeTileId = tileId;
  stage.classList.add("has-expanded");
  if (window.innerWidth < 1024) {
    window.scrollTo(0, 0);
  }

  populateExpandedTile(tile);
  updateNavPills(tile.dataset.section);

  [introTile, photoTile, tile].forEach(el => {
    el.style.transform = "";
    el.style.setProperty("--spot", "0");
  });

  const stageRect = stage.getBoundingClientRect();
  const firstPhoto = getRelativeRect(photoTile, stageRect);
  const firstIntro = getRelativeRect(introTile, stageRect);
  const firstActive = getRelativeRect(tile, stageRect);

  ghostMap.clear();
  [photoTile, introTile, tile].forEach(el => {
    ghostMap.set(el.id, createGhost(el));
  });

  const lift = (el, r, z) => {
    el.style.position = "absolute";
    el.style.left = `${r.left}px`;
    el.style.top = `${r.top}px`;
    el.style.width = `${r.width}px`;
    el.style.height = `${r.height}px`;
    el.style.zIndex = z;
    el.style.margin = "0";
  };
  lift(photoTile, firstPhoto, 45);
  lift(introTile, firstIntro, 45);
  lift(tile, firstActive, 40);

  Array.from(document.getElementById("bento-grid").children).forEach(el => {
    if (el !== photoTile && el !== introTile && el !== tile && !el.classList.contains("bento-ghost")) {
      el.classList.add("is-recessed");
    }
  });

  void stage.offsetHeight;

  requestAnimationFrame(() => {
    photoTile.classList.add("is-expanding", "is-docked");
    introTile.classList.add("is-expanding", "is-docked");
    tile.classList.add("is-expanding", "is-expanded");

    applyExpandedGeometry();
    document.getElementById("expanded-nav-bar").classList.add("is-visible");

    setTimeout(() => {
      isAnimating = false;
    }, 840);
  });
}

function openResumeView(e) {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
  }
  if (isAnimating) return;

  if (activeTileId) {
    switchExpandedSection("resume");
    return;
  }

  const stage = document.getElementById("bento-stage");
  const resumeTile = document.getElementById("tile-resume");
  const resumeBtn = document.getElementById("social-btn-resume");
  const introTile = document.getElementById("tile-intro");
  const photoTile = document.getElementById("tile-photo");
  if (!resumeTile || !introTile || !photoTile) return;

  isAnimating = true;
  activeTileId = "tile-resume";
  stage.classList.add("has-expanded");
  if (window.innerWidth < 1024) {
    window.scrollTo(0, 0);
  }

  populateExpandedTile(resumeTile);
  updateNavPills("resume");

  [introTile, photoTile].forEach(el => {
    el.style.transform = "";
    el.style.setProperty("--spot", "0");
  });

  const stageRect = stage.getBoundingClientRect();
  const firstPhoto = getRelativeRect(photoTile, stageRect);
  const firstIntro = getRelativeRect(introTile, stageRect);
  const firstActive = resumeBtn
    ? getRelativeRect(resumeBtn, stageRect)
    : { left: stageRect.width - 90, top: 70, width: 76, height: 76 };

  ghostMap.clear();
  [photoTile, introTile].forEach(el => {
    ghostMap.set(el.id, createGhost(el));
  });

  const lift = (el, r, z) => {
    el.style.position = "absolute";
    el.style.left = `${r.left}px`;
    el.style.top = `${r.top}px`;
    el.style.width = `${r.width}px`;
    el.style.height = `${r.height}px`;
    el.style.zIndex = z;
    el.style.margin = "0";
  };
  lift(photoTile, firstPhoto, 45);
  lift(introTile, firstIntro, 45);

  resumeTile.style.display = "block";
  lift(resumeTile, firstActive, 40);

  Array.from(document.getElementById("bento-grid").children).forEach(el => {
    if (el !== photoTile && el !== introTile && !el.classList.contains("bento-ghost")) {
      el.classList.add("is-recessed");
    }
  });

  void stage.offsetHeight;

  requestAnimationFrame(() => {
    photoTile.classList.add("is-expanding", "is-docked");
    introTile.classList.add("is-expanding", "is-docked");
    resumeTile.classList.add("is-expanding", "is-expanded");

    applyExpandedGeometry();
    document.getElementById("expanded-nav-bar").classList.add("is-visible");

    setTimeout(() => {
      isAnimating = false;
    }, 840);
  });
}

function collapseActiveTile() {
  if (isAnimating || !activeTileId) return;
  isAnimating = true;

  destroyActive3DStage();

  const stage = document.getElementById("bento-stage");
  const activeTile = document.getElementById(activeTileId);
  const introTile = document.getElementById("tile-intro");
  const photoTile = document.getElementById("tile-photo");
  const stageRect = stage.getBoundingClientRect();

  document.getElementById("expanded-nav-bar").classList.remove("is-visible");

  [photoTile, introTile, activeTile].forEach(el => {
    el.classList.remove("is-expanding");
    el.classList.add("is-collapsing");
  });
  activeTile.classList.remove("is-expanded");
  photoTile.classList.remove("is-docked");
  introTile.classList.remove("is-docked");

  const targetPhoto = getRelativeRect(ghostMap.get("tile-photo"), stageRect);
  const targetIntro = getRelativeRect(ghostMap.get("tile-intro"), stageRect);
  let targetActive;
  if (activeTileId === "tile-resume") {
    const resumeBtn = document.getElementById("social-btn-resume");
    targetActive = resumeBtn
      ? getUnscaledRectInStage(resumeBtn, stage)
      : { left: stageRect.width - 90, top: 70, width: 76, height: 76 };
  } else {
    targetActive = getRelativeRect(ghostMap.get(activeTileId), stageRect);
  }

  requestAnimationFrame(() => {
    const applyRect = (el, r) => {
      el.style.left = `${r.left}px`;
      el.style.top = `${r.top}px`;
      el.style.width = `${r.width}px`;
      el.style.height = `${r.height}px`;
    };
    applyRect(photoTile, targetPhoto);
    applyRect(introTile, targetIntro);
    applyRect(activeTile, targetActive);

    document.querySelectorAll(".is-recessed").forEach(el => el.classList.remove("is-recessed"));

    setTimeout(() => {
      [photoTile, introTile, activeTile].forEach(el => {
        el.classList.remove("is-collapsing");
        el.style.position = "";
        el.style.left = "";
        el.style.top = "";
        el.style.width = "";
        el.style.height = "";
        el.style.zIndex = "";
        el.style.margin = "";
      });
      if (activeTileId === "tile-resume") {
        activeTile.style.display = "none";
      }
      ghostMap.forEach(ghost => ghost.remove());
      ghostMap.clear();

      stage.classList.remove("has-expanded");
      activeTileId = null;
      isAnimating = false;
    }, 820);
  });
}

function switchExpandedSection(section) {
  if (isAnimating) return;
  const map = {
    about: "tile-about",
    core: "tile-core",
    vibe: "tile-vibe",
    stack: "tile-stack",
    resume: "tile-resume",
    contact: "tile-contact"
  };
  const targetId = map[section];
  if (!targetId) return;

  if (activeTileId === targetId) {
    populateExpandedTile(document.getElementById(targetId));
    return;
  }

  const currentTile = document.getElementById(activeTileId);
  const nextTile = document.getElementById(targetId);
  if (!currentTile || !nextTile) return;

  destroyActive3DStage();

  currentTile.classList.remove("is-expanded", "is-expanding", "is-collapsing");
  currentTile.style.position = "";
  currentTile.style.left = "";
  currentTile.style.top = "";
  currentTile.style.width = "";
  currentTile.style.height = "";
  currentTile.style.zIndex = "";
  currentTile.style.margin = "";
  if (activeTileId === "tile-resume") {
    currentTile.style.display = "none";
  } else {
    currentTile.classList.add("is-recessed");
    const oldGhost = ghostMap.get(activeTileId);
    if (oldGhost) {
      oldGhost.remove();
      ghostMap.delete(activeTileId);
    }
  }

  activeTileId = targetId;
  if (targetId === "tile-resume") {
    nextTile.style.display = "block";
  } else {
    nextTile.classList.remove("is-recessed");
    ghostMap.set(targetId, createGhost(nextTile));
  }
  populateExpandedTile(nextTile);
  updateNavPills(section);

  nextTile.style.position = "absolute";
  nextTile.style.zIndex = 40;
  nextTile.style.margin = "0";
  nextTile.classList.add("is-expanding", "is-expanded");
  applyExpandedGeometry();
}

function handleIdentityClick() {
  if (activeTileId) collapseActiveTile();
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && activeTileId) collapseActiveTile();
});

window.addEventListener("resize", () => {
  if (activeTileId && !isAnimating) {
    applyExpandedGeometry();
    const exp = document.querySelector(`#${activeTileId} .tile-expanded`);
    if (exp) {
      const coreGrid = exp.querySelector("#core-acc-grid");
      if (coreGrid) {
        const count = parseInt(coreGrid.dataset.count, 10) || 1;
        const openCard = coreGrid.querySelector(".project-acc-card.is-open");
        applyProjectGridTracks(coreGrid, count, openCard ? parseInt(openCard.dataset.slotIdx, 10) : -1);
      }
      const vibeGrid = exp.querySelector("#vibe-acc-grid");
      if (vibeGrid) {
        const count = parseInt(vibeGrid.dataset.count, 10) || 1;
        const openCard = vibeGrid.querySelector(".project-acc-card.is-open");
        applyProjectGridTracks(vibeGrid, count, openCard ? parseInt(openCard.dataset.slotIdx, 10) : -1);
      }
    }
  }
});
