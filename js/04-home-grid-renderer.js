/* =======================================================================
   4. OVERVIEW BENTO RENDERER (POPULATES FRONT PAGE FROM PORTFOLIO_DATA)
   ======================================================================= */
function renderOverview() {
  const { profile, socials, about, coreProjects, vibeProjects } = PORTFOLIO_DATA;

  const greetingEl = document.getElementById("intro-greeting");
  const taglineEl = document.getElementById("intro-tagline");
  const compactNameEl = document.getElementById("intro-compact-name");
  const compactRoleEl = document.getElementById("intro-compact-role");

  if (greetingEl) greetingEl.textContent = profile.greeting;
  if (taglineEl) taglineEl.textContent = profile.role;
  if (compactNameEl) compactNameEl.textContent = `Hi, I'm ${profile.name}`;
  if (compactRoleEl) compactRoleEl.textContent = profile.shortRole;

  const p1 = document.getElementById("preview-proj-1");
  const p2 = document.getElementById("preview-proj-2");
  const p3 = document.getElementById("preview-proj-3");
  if (p1) p1.innerHTML = buildTile1Visual(coreProjects[0]);
  if (p2) p2.innerHTML = buildTile2Visual(coreProjects[1]);
  if (p3) p3.innerHTML = buildTile3Visual(coreProjects[2]);

  const socialsEl = document.getElementById("socials-matrix");
  if (socialsEl) {
    socialsEl.innerHTML = socials.slice(0, 6).map(s => {
      if (s.icon === "resume") {
        return `
          <button type="button" id="social-btn-resume" onclick="openResumeView(event)"
            class="social-btn" aria-label="${s.label}">
            ${getSocialSVG(s.icon)}
            <span class="tooltip">${s.label}</span>
          </button>`;
      }
      return `
        <a href="${s.url}" target="${s.url.startsWith('mailto:') || s.url.startsWith('#') ? '_self' : '_blank'}" rel="noopener noreferrer"
          class="social-btn" aria-label="${s.label}">
          ${getSocialSVG(s.icon)}
          <span class="tooltip">${s.label}</span>
        </a>`;
    }).join("");
  }

  const photoEl = document.getElementById("photo-media");
  if (photoEl) photoEl.innerHTML = buildPhotoHTML();

  const aboutTextEl = document.getElementById("about-preview-text");
  if (aboutTextEl) aboutTextEl.textContent = about.headline;

  const vibePillEl = document.getElementById("vibe-count-pill");
  if (vibePillEl) {
    vibePillEl.textContent = vibeProjects.length
      ? `${vibeProjects.length} ${vibeProjects.length === 1 ? "build" : "builds"}`
      : "Protocol + Lab";
  }

  const stackEl = document.getElementById("stack-squircles");
  if (stackEl) {
    const badges = [
      {
        label: "Python",
        svg: `<svg viewBox="0 0 24 24" fill="none">
          <path d="M11.9 2.5C7.6 2.5 7.9 4.4 7.9 4.4V6.4H12.1V7H6.2C6.2 7 3.4 6.7 3.4 11.1C3.4 15.5 5.9 15.3 5.9 15.3H7.4V13.2C7.4 13.2 7.3 10.7 9.9 10.7H14.1C14.1 10.7 16.4 10.7 16.4 8.4V4.7C16.4 4.7 16.8 2.5 11.9 2.5ZM9.6 3.8C10 3.8 10.4 4.1 10.4 4.6C10.4 5 10 5.4 9.6 5.4C9.2 5.4 8.8 5 8.8 4.6C8.8 4.1 9.2 3.8 9.6 3.8Z" fill="#3776AB"/>
          <path d="M12.1 21.5C16.4 21.5 16.1 19.6 16.1 19.6V17.6H11.9V17H17.8C17.8 17 20.6 17.3 20.6 12.9C20.6 8.5 18.1 8.7 18.1 8.7H16.6V10.8C16.6 10.8 16.7 13.3 14.1 13.3H9.9C9.9 13.3 7.6 13.3 7.6 15.6V19.3C7.6 19.3 7.2 21.5 12.1 21.5ZM14.4 20.2C14 20.2 13.6 19.9 13.6 19.4C13.6 19 14 18.6 14.4 18.6C14.8 18.6 15.2 19 15.2 19.4C15.2 19.9 14.8 20.2 14.4 20.2Z" fill="#FFD43B"/>
        </svg>`
      },
      {
        label: "Rust",
        svg: `<svg viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="8.2" stroke="#F77F3E" stroke-width="1.8" stroke-dasharray="2.6 1.8"/>
          <circle cx="12" cy="12" r="5" stroke="#F77F3E" stroke-width="1.6"/>
          <path d="M10.2 14.5V9.5H12.7C13.6 9.5 14.2 10 14.2 10.9C14.2 11.7 13.7 12.2 12.9 12.3L14.4 14.5H12.9L11.6 12.4H11.3V14.5H10.2Z" fill="#F77F3E"/>
        </svg>`
      },
      {
        label: "Docker",
        svg: `<svg viewBox="0 0 24 24" fill="none">
          <rect x="6" y="9.2" width="2.5" height="2.3" rx="0.4" fill="#2496ED"/>
          <rect x="9.2" y="9.2" width="2.5" height="2.3" rx="0.4" fill="#2496ED"/>
          <rect x="12.4" y="9.2" width="2.5" height="2.3" rx="0.4" fill="#2496ED"/>
          <rect x="9.2" y="6.2" width="2.5" height="2.3" rx="0.4" fill="#2496ED"/>
          <rect x="12.4" y="6.2" width="2.5" height="2.3" rx="0.4" fill="#2496ED"/>
          <path d="M3.2 12.6H17.3C18.3 12.6 19.3 12 19.9 11.1C20.5 11.7 21.4 11.9 22 11.7C21.6 13.1 20.5 13.8 19.6 14C18.7 16.9 15.8 18.8 11.4 18.8C6.5 18.8 3.2 16.3 3.2 12.6Z" fill="#2496ED"/>
        </svg>`
      },
      {
        label: "PyTorch",
        svg: `<svg viewBox="0 0 24 24" fill="none">
          <path d="M16.2 7.8C18.5 10.1 18.5 13.9 16.2 16.2C13.9 18.5 10.1 18.5 7.8 16.2C5.5 13.9 5.5 10.1 7.8 7.8L12 3.6" stroke="#EE4C2C" stroke-width="2.1" stroke-linecap="round"/>
          <circle cx="14.5" cy="5.8" r="1.35" fill="#EE4C2C"/>
        </svg>`
      }
    ];

    stackEl.innerHTML = badges.map(b => `
      <div class="stack-squircle" title="${b.label}" aria-label="${b.label}">
        ${b.svg}
      </div>
    `).join("");
  }
}
