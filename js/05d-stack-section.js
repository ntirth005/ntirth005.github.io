/* ----- 5D. STACK INSIDE WORLD (STATIC 6-SECTION TACTILE BENTO GRID) ----- */
function getTechIconSVG(name) {
  const icons = {
    "Python": `<svg viewBox="0 0 24 24" fill="none">
      <path d="M11.9 2.5C7.6 2.5 7.9 4.4 7.9 4.4V6.4H12.1V7H6.2C6.2 7 3.4 6.7 3.4 11.1C3.4 15.5 5.9 15.3 5.9 15.3H7.4V13.2C7.4 13.2 7.3 10.7 9.9 10.7H14.1C14.1 10.7 16.4 10.7 16.4 8.4V4.7C16.4 4.7 16.8 2.5 11.9 2.5ZM9.6 3.8C10 3.8 10.4 4.1 10.4 4.6C10.4 5 10 5.4 9.6 5.4C9.2 5.4 8.8 5 8.8 4.6C8.8 4.1 9.2 3.8 9.6 3.8Z" fill="#3776AB"/>
      <path d="M12.1 21.5C16.4 21.5 16.1 19.6 16.1 19.6V17.6H11.9V17H17.8C17.8 17 20.6 17.3 20.6 12.9C20.6 8.5 18.1 8.7 18.1 8.7H16.6V10.8C16.6 10.8 16.7 13.3 14.1 13.3H9.9C9.9 13.3 7.6 13.3 7.6 15.6V19.3C7.6 19.3 7.2 21.5 12.1 21.5ZM14.4 20.2C14 20.2 13.6 19.9 13.6 19.4C13.6 19 14 18.6 14.4 18.6C14.8 18.6 15.2 19 15.2 19.4C15.2 19.9 14.8 20.2 14.4 20.2Z" fill="#FFD43B"/>
    </svg>`,
    "SQL": `<svg viewBox="0 0 24 24" fill="none">
      <ellipse cx="12" cy="6" rx="7.5" ry="3" fill="#38BDF8" fill-opacity="0.22" stroke="#38BDF8" stroke-width="1.7"/>
      <path d="M4.5 6V12C4.5 13.66 7.86 15 12 15C16.14 15 19.5 13.66 19.5 12V6" stroke="#38BDF8" stroke-width="1.7"/>
      <path d="M4.5 12V18C4.5 19.66 7.86 21 12 21C16.14 21 19.5 19.66 19.5 18V12" stroke="#38BDF8" stroke-width="1.7"/>
    </svg>`,
    "C++": `<svg viewBox="0 0 24 24" fill="none">
      <path d="M12 2.4L20.3 7.2V16.8L12 21.6L3.7 16.8V7.2L12 2.4Z" fill="#00599C" fill-opacity="0.22" stroke="#3B82F6" stroke-width="1.6"/>
      <text x="12" y="14.5" text-anchor="middle" fill="#60A5FA" font-family="JetBrains Mono, monospace" font-size="7.4" font-weight="700">C++</text>
    </svg>`,
    "C": `<svg viewBox="0 0 24 24" fill="none">
      <path d="M12 2.4L20.3 7.2V16.8L12 21.6L3.7 16.8V7.2L12 2.4Z" fill="#64748B" fill-opacity="0.24" stroke="#94A3B8" stroke-width="1.6"/>
      <text x="12" y="15.2" text-anchor="middle" fill="#CBD5E1" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">C</text>
    </svg>`,
    "Pandas": `<svg viewBox="0 0 24 24" fill="none">
      <rect x="6.5" y="4" width="2.4" height="5.5" rx="0.7" fill="#818CF8"/>
      <rect x="6.5" y="11" width="2.4" height="2.4" rx="0.7" fill="#F43F5E"/>
      <rect x="6.5" y="15" width="2.4" height="5" rx="0.7" fill="#818CF8"/>
      <rect x="11" y="7" width="2.4" height="12.5" rx="0.7" fill="#6366F1"/>
      <rect x="15.5" y="4" width="2.4" height="5" rx="0.7" fill="#818CF8"/>
      <rect x="15.5" y="10.5" width="2.4" height="2.4" rx="0.7" fill="#FACC15"/>
      <rect x="15.5" y="14.5" width="2.4" height="5.5" rx="0.7" fill="#818CF8"/>
    </svg>`,
    "NumPy": `<svg viewBox="0 0 24 24" fill="none">
      <path d="M12 2.8L20 7.3V16.7L12 21.2L4 16.7V7.3L12 2.8Z" stroke="#38BDF8" stroke-width="1.6" fill="#0EA5E9" fill-opacity="0.16"/>
      <path d="M12 12L20 7.3M12 12L4 7.3M12 12V21.2" stroke="#38BDF8" stroke-width="1.5"/>
      <path d="M8 5L16 9.6M16 5L8 9.6" stroke="#7DD3FC" stroke-width="1.1" stroke-opacity="0.7"/>
    </svg>`,
    "Scikit-learn": `<svg viewBox="0 0 24 24" fill="none">
      <circle cx="9.6" cy="12" r="5.6" fill="#F7931E" fill-opacity="0.25" stroke="#F7931E" stroke-width="1.7"/>
      <circle cx="14.8" cy="12" r="5.2" fill="#3499CD" fill-opacity="0.24" stroke="#38BDF8" stroke-width="1.7"/>
    </svg>`,
    "Matplotlib": `<svg viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="8.5" stroke="#94A3B8" stroke-width="1.3" stroke-opacity="0.6"/>
      <circle cx="12" cy="12" r="4.5" stroke="#94A3B8" stroke-width="1.1" stroke-opacity="0.45"/>
      <path d="M12 12L17.5 6.8A8 8 0 0 1 19.6 13.5L12 12Z" fill="#38BDF8" fill-opacity="0.85"/>
      <path d="M12 12L7.5 18.2A8 8 0 0 1 4.5 10.5L12 12Z" fill="#F97316" fill-opacity="0.85"/>
      <path d="M12 12L12 4A8 8 0 0 1 16 5.4L12 12Z" fill="#34D399" fill-opacity="0.85"/>
    </svg>`,
    "Plotly": `<svg viewBox="0 0 24 24" fill="none">
      <circle cx="6.5" cy="7" r="1.6" fill="#6366F1"/>
      <circle cx="12" cy="7" r="1.6" fill="#38BDF8"/>
      <circle cx="17.5" cy="7" r="1.6" fill="#6366F1"/>
      <rect x="5.2" y="13.5" width="2.6" height="5.5" rx="1.2" fill="#818CF8"/>
      <rect x="10.7" y="10.5" width="2.6" height="8.5" rx="1.2" fill="#38BDF8"/>
      <rect x="16.2" y="12" width="2.6" height="7" rx="1.2" fill="#A78BFA"/>
    </svg>`,
    "PyTorch": `<svg viewBox="0 0 24 24" fill="none">
      <path d="M16.2 7.8C18.5 10.1 18.5 13.9 16.2 16.2C13.9 18.5 10.1 18.5 7.8 16.2C5.5 13.9 5.5 10.1 7.8 7.8L12 3.6" stroke="#EE4C2C" stroke-width="2.1" stroke-linecap="round"/>
      <circle cx="14.5" cy="5.8" r="1.4" fill="#EE4C2C"/>
    </svg>`,
    "TensorFlow": `<svg viewBox="0 0 24 24" fill="none">
      <path d="M12 3L20 7.5V11L14.5 7.9V11.3L17.5 13V16L14.5 14.3V20.5L12 21.8V3Z" fill="#FF6F00"/>
      <path d="M12 3L4 7.5V11L9.5 7.9V20.5L12 21.8V3Z" fill="#FFA726"/>
    </svg>`,
    "XGBoost": `<svg viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="5.5" r="2.2" fill="#38BDF8"/>
      <circle cx="6.5" cy="12" r="2" fill="#22D3EE"/>
      <circle cx="17.5" cy="12" r="2" fill="#0EA5E9"/>
      <circle cx="4.5" cy="18.5" r="1.7" fill="#34D399"/>
      <circle cx="9.5" cy="18.5" r="1.7" fill="#38BDF8"/>
      <circle cx="17.5" cy="18.5" r="1.7" fill="#34D399"/>
      <path d="M10.5 7.2L7.8 10.3M13.5 7.2L16.2 10.3M5.8 13.9L4.9 16.8M7.5 13.9L8.9 16.8M17.5 14V16.8" stroke="#7DD3FC" stroke-width="1.4" stroke-linecap="round"/>
    </svg>`,
    "Hugging Face Transformers": `<svg viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="8.2" fill="#FACC15" fill-opacity="0.22" stroke="#FACC15" stroke-width="1.7"/>
      <circle cx="9.3" cy="10.2" r="1.15" fill="#FACC15"/>
      <circle cx="14.7" cy="10.2" r="1.15" fill="#FACC15"/>
      <path d="M8.8 13.6C9.6 15.1 10.8 15.8 12 15.8C13.2 15.8 14.4 15.1 15.2 13.6" stroke="#FACC15" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M5.2 15.6C6.4 15.2 7.2 16 7.5 17.2M18.8 15.6C17.6 15.2 16.8 16 16.5 17.2" stroke="#FDE047" stroke-width="1.5" stroke-linecap="round"/>
    </svg>`,
    "LangChain": `<svg viewBox="0 0 24 24" fill="none">
      <path d="M10 13.5L14 9.5" stroke="#34D399" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M8.5 15L6.7 16.8C5.5 18 5.5 19.9 6.7 21C7.9 22.1 9.8 22.1 11 21L12.8 19.2" stroke="#10B981" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M15.5 8.5L17.3 6.7C18.5 5.5 18.5 3.6 17.3 2.5C16.1 1.4 14.2 1.4 13 2.5L11.2 4.3" stroke="#34D399" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="7.2" cy="7.2" r="2.2" fill="#34D399" fill-opacity="0.25" stroke="#34D399" stroke-width="1.5"/>
      <circle cx="16.8" cy="16.8" r="2.2" fill="#10B981" fill-opacity="0.25" stroke="#10B981" stroke-width="1.5"/>
    </svg>`,
    "LangGraph": `<svg viewBox="0 0 24 24" fill="none">
      <circle cx="6.5" cy="7" r="2.3" fill="#34D399" fill-opacity="0.24" stroke="#34D399" stroke-width="1.6"/>
      <circle cx="17.5" cy="7" r="2.3" fill="#2DD4BF" fill-opacity="0.24" stroke="#2DD4BF" stroke-width="1.6"/>
      <circle cx="12" cy="17.5" r="2.4" fill="#10B981" fill-opacity="0.28" stroke="#10B981" stroke-width="1.6"/>
      <path d="M8.8 7H15.2M16.3 9.1L13.2 15.3M10.8 15.3L7.7 9.1" stroke="#34D399" stroke-width="1.5" stroke-linecap="round"/>
    </svg>`,
    "Ollama": `<svg viewBox="0 0 24 24" fill="none">
      <path d="M8.2 9.5V5.2C8.2 4.3 9.4 4.1 9.8 4.9L11 7.6H13L14.2 4.9C14.6 4.1 15.8 4.3 15.8 5.2V9.5C17.2 10.6 18 12.3 18 14.2C18 17.5 15.3 20 12 20C8.7 20 6 17.5 6 14.2C6 12.3 6.8 10.6 8.2 9.5Z" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
      <circle cx="9.8" cy="13.2" r="1" fill="currentColor"/>
      <circle cx="14.2" cy="13.2" r="1" fill="currentColor"/>
      <path d="M10.8 16C11.4 16.6 12.6 16.6 13.2 16" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
    </svg>`,
    "Retrieval-Augmented Generation (RAG)": `<svg viewBox="0 0 24 24" fill="none">
      <rect x="4" y="4" width="10.5" height="14" rx="2" fill="#34D399" fill-opacity="0.15" stroke="#34D399" stroke-width="1.6"/>
      <path d="M7 8.5H11.5M7 11.5H10.5" stroke="#34D399" stroke-width="1.5" stroke-linecap="round"/>
      <circle cx="15.5" cy="14.5" r="3.6" fill="#0F172A" fill-opacity="0.55" stroke="#38BDF8" stroke-width="1.7"/>
      <path d="M18.2 17.2L20.5 19.5" stroke="#38BDF8" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M18.5 4.2L19.1 5.8L20.7 6.4L19.1 7L18.5 8.6L17.9 7L16.3 6.4L17.9 5.8L18.5 4.2Z" fill="#34D399"/>
    </svg>`,
    "PostgreSQL": `<svg viewBox="0 0 24 24" fill="none">
      <path d="M6.2 9.8C5.8 6.4 8.5 4 12 4C15.5 4 18.2 6.4 17.8 9.8C17.6 12 16.6 13.8 16.2 16C15.9 17.8 14.5 19.8 13.2 19.8C12.3 19.8 12 18.8 12 17.5V14.5" stroke="#3B82F6" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M6.2 9.8C5.2 10.6 4.8 12.2 5.4 13.6C6.1 15.1 7.8 15.4 9 14.4" stroke="#60A5FA" stroke-width="1.7" stroke-linecap="round"/>
      <circle cx="10" cy="9.2" r="1.1" fill="#60A5FA"/>
      <circle cx="14" cy="9.2" r="1.1" fill="#60A5FA"/>
    </svg>`,
    "SQLite": `<svg viewBox="0 0 24 24" fill="none">
      <rect x="4.5" y="4.5" width="15" height="15" rx="3.5" fill="#0EA5E9" fill-opacity="0.18" stroke="#38BDF8" stroke-width="1.6"/>
      <path d="M16.5 6.8C12.5 8.2 9.8 11.4 8.2 17.2C11.4 15.6 14.4 12.5 16.5 6.8Z" fill="#38BDF8" fill-opacity="0.35" stroke="#7DD3FC" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M8.2 17.2L13.5 11.5" stroke="#E0F2FE" stroke-width="1.3" stroke-linecap="round"/>
    </svg>`,
    "SQLAlchemy": `<svg viewBox="0 0 24 24" fill="none">
      <path d="M12 3.8L20 18.2H4L12 3.8Z" fill="#EF4444" fill-opacity="0.18" stroke="#F87171" stroke-width="1.7" stroke-linejoin="round"/>
      <circle cx="12" cy="13.4" r="2.2" stroke="#FCA5A5" stroke-width="1.5"/>
      <path d="M8.2 15.4H15.8" stroke="#F87171" stroke-width="1.4" stroke-linecap="round"/>
    </svg>`,
    "Git": `<svg viewBox="0 0 24 24" fill="none">
      <rect x="4.8" y="4.8" width="14.4" height="14.4" rx="2.6" transform="rotate(45 12 12)" fill="#F05032" fill-opacity="0.18" stroke="#F05032" stroke-width="1.6"/>
      <circle cx="12" cy="8.2" r="1.4" fill="#F05032"/>
      <circle cx="12" cy="15.8" r="1.4" fill="#F05032"/>
      <circle cx="15.4" cy="11.8" r="1.4" fill="#F05032"/>
      <path d="M12 9.6V14.4M12 9.6L14.5 11.2" stroke="#F05032" stroke-width="1.5" stroke-linecap="round"/>
    </svg>`,
    "Docker": `<svg viewBox="0 0 24 24" fill="none">
      <rect x="6" y="9.2" width="2.5" height="2.3" rx="0.4" fill="#2496ED"/>
      <rect x="9.2" y="9.2" width="2.5" height="2.3" rx="0.4" fill="#2496ED"/>
      <rect x="12.4" y="9.2" width="2.5" height="2.3" rx="0.4" fill="#2496ED"/>
      <rect x="9.2" y="6.2" width="2.5" height="2.3" rx="0.4" fill="#2496ED"/>
      <rect x="12.4" y="6.2" width="2.5" height="2.3" rx="0.4" fill="#2496ED"/>
      <path d="M3.2 12.6H17.3C18.3 12.6 19.3 12 19.9 11.1C20.5 11.7 21.4 11.9 22 11.7C21.6 13.1 20.5 13.8 19.6 14C18.7 16.9 15.8 18.8 11.4 18.8C6.5 18.8 3.2 16.3 3.2 12.6Z" fill="#2496ED"/>
    </svg>`,
    "Linux": `<svg viewBox="0 0 24 24" fill="none">
      <path d="M12 3.5C9.5 3.5 8 5.4 8 8.2C8 9.8 7 11.4 6.5 13.4C6 15.6 7.5 18.5 12 18.5C16.5 18.5 18 15.6 17.5 13.4C17 11.4 16 9.8 16 8.2C16 5.4 14.5 3.5 12 3.5Z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="1.5"/>
      <ellipse cx="12" cy="14" rx="3.4" ry="3.8" fill="currentColor" fill-opacity="0.12"/>
      <circle cx="10.4" cy="7.6" r="0.9" fill="currentColor"/>
      <circle cx="13.6" cy="7.6" r="0.9" fill="currentColor"/>
      <path d="M10.4 9.7L12 10.8L13.6 9.7" stroke="#F59E0B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M8.5 19.5H10.5M13.5 19.5H15.5" stroke="#F59E0B" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`,
    "FastAPI": `<svg viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="8.6" fill="#009688" fill-opacity="0.2" stroke="#14B8A6" stroke-width="1.7"/>
      <path d="M13.2 6.5L7.8 13H12L10.8 17.5L16.2 11H12L13.2 6.5Z" fill="#2DD4BF"/>
    </svg>`,
    "Kaggle": `<svg viewBox="0 0 24 24" fill="none">
      <path d="M7.5 4.5V19.5" stroke="#20BEFF" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M16.5 9L10.2 14.5M12.2 12.8L17 19.5" stroke="#20BEFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  };

  return icons[name] || `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="6" stroke="currentColor" stroke-width="1.8"/></svg>`;
}

function getStackBentoSpans(items) {
  const n = items.length;
  if (n === 4 && items[3].length > 18) {
    return ["span-2", "span-2", "span-2", "span-6"];
  }
  if (n === 4) {
    return ["span-3", "span-3", "span-3", "span-3"];
  }
  if (n === 5) {
    const firstThreeCompact = items.slice(0, 3).every(item => item.length <= 8);
    return firstThreeCompact
      ? ["span-2", "span-2", "span-2", "span-3", "span-3"]
      : ["span-3", "span-3", "span-2", "span-2", "span-2"];
  }
  if (n === 3) {
    return ["span-3", "span-3", "span-6"];
  }
  return items.map(item => (item.length > 18 ? "span-6" : "span-3"));
}

function renderExpandedStack(container) {
  destroyActive3DStage();
  const { skills } = PORTFOLIO_DATA;
  const totalTools = skills.reduce((sum, g) => sum + g.items.length, 0);

  container.innerHTML = `
    <div class="stack-bento-workspace" onclick="event.stopPropagation()">
      <div class="inside-bento-card px-4 sm:px-5 py-3.5 shrink-0 flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span class="bento-eyebrow">STACK I USE</span>
          <span class="text-xs sm:text-sm font-medium" style="color: var(--text-secondary);">Core languages, ML frameworks, LLM orchestration &amp; infrastructure</span>
        </div>
        <span class="px-3 py-1 rounded-full inside-meta shrink-0" style="background: var(--bg-subtile); color: var(--text-secondary); border: 1px solid var(--border-card-hover);">
          ${skills.length} sections • ${totalTools} tools
        </span>
      </div>

      <div class="stack-bento-grid">
        ${skills.map((group) => {
          const spans = getStackBentoSpans(group.items);
          return `
            <section class="inside-bento-card stack-category-card">
              <div class="flex items-center justify-between gap-2 pb-3 shrink-0" style="border-bottom: 1px solid var(--border-card);">
                <div class="flex items-center gap-2.5 min-w-0">
                  <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background-color: ${group.accent || '#34d399'}; box-shadow: 0 0 10px ${group.accent || '#34d399'}77;"></span>
                  <h3 class="stack-category-title truncate">${group.category}</h3>
                </div>
                <span class="px-2.5 py-0.5 rounded-lg inside-meta shrink-0" style="background: var(--bg-subtile); color: var(--text-muted); border: 1px solid var(--border-card-hover);">
                  0${group.items.length}
                </span>
              </div>

              <div class="stack-tech-list">
                ${group.items.map((item, idx) => `
                  <div class="stack-tech-card ${spans[idx] || 'span-3'}" title="${item}">
                    <span class="stack-tech-icon" aria-hidden="true">
                      ${getTechIconSVG(item)}
                    </span>
                    <span class="stack-tech-name">${item}</span>
                  </div>
                `).join("")}
              </div>
            </section>`;
        }).join("")}
      </div>
    </div>`;

  attachInsideSpotlights(container);
}
