/* ----- 5A. ABOUT INSIDE WORLD (tactile bento grid, one screen, no scrolling on desktop) ----- */
function aboutEsc(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function renderExpandedAbout(container) {
  const about = PORTFOLIO_DATA.about;
  const dl = about.downloads;

  const snapshot = (about.snapshot || []).map(item => `
    <div class="about-snap-row">
      <div class="about-snap-key">
        <span class="about-snap-dot" aria-hidden="true"></span>
        <span class="about-snap-label">${aboutEsc(item.label)}</span>
      </div>
      <div class="about-snap-right">
        <div class="about-snap-val">${aboutEsc(item.value)}</div>
        <div class="about-snap-sub">${aboutEsc(item.sub)}</div>
      </div>
    </div>`).join("");

  const principles = (about.principles || []).map(r => `
    <article class="about-rule-mini">
      <div class="about-rule-head"><span class="about-rule-num">${aboutEsc(r.num)}</span><h4 class="about-rule-title">${aboutEsc(r.title)}</h4></div>
      <p class="about-rule-motto">${aboutEsc(r.text)}</p>
    </article>`).join("");

  const timeline = about.timeline.map(t => `
    <li class="about-tl-item">
      <span class="about-tl-dot" aria-hidden="true"></span>
      <span class="about-tl-when">${aboutEsc(t.when)}</span>
      <h4 class="about-tl-title">${aboutEsc(t.title)}</h4>
      <p class="about-tl-text">${aboutEsc(t.text)}</p>
    </li>`).join("") + `
    <li class="about-tl-item is-next">
      <span class="about-tl-dot" aria-hidden="true"></span>
      <span class="about-tl-when">${aboutEsc(about.timelineNext)}</span>
    </li>`;

  const skillsIcon = `
    <svg class="about-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" rx="1.5"/>
      <rect x="14" y="3" width="7" height="7" rx="1.5"/>
      <rect x="3" y="14" width="7" height="7" rx="1.5"/>
      <path d="M14 17.5h7M17.5 14v7"/>
    </svg>`;

  container.innerHTML = `
    <div class="about-page" onclick="event.stopPropagation()">
      <div class="about-bento">

        <section class="inside-bento-card about-cell about-hero">
          <span class="bento-eyebrow">ABOUT ME</span>
          <h3 class="about-title">${aboutEsc(about.aboutTitle)}</h3>
          <p class="about-meta">${aboutEsc(PORTFOLIO_DATA.profile.greeting.replace(/^Hi,\s*I'm\s*/i, ""))} · ${aboutEsc(about.identityBadge)}</p>
          ${about.aboutParagraphs.map(t => `<p class="about-body">${aboutEsc(t)}</p>`).join("")}
          <div class="about-tags">${about.focusTags.map(t => `<span class="about-tag">${aboutEsc(t)}</span>`).join("")}</div>
        </section>

        <section class="inside-bento-card about-cell about-flow-card">
          <span class="bento-eyebrow">PROFILE SNAPSHOT</span>
          <div class="about-snapshot-list">${snapshot}</div>
        </section>

        <section class="inside-bento-card about-cell about-rules-card">
          <span class="bento-eyebrow">HOW I ENGINEER</span>
          <div class="about-rules-grid">${principles}</div>
        </section>

        <section class="inside-bento-card about-cell about-timeline-card">
          <span class="bento-eyebrow">TIMELINE</span>
          <ol class="about-tl">${timeline}</ol>
        </section>

        <section class="inside-bento-card about-cell about-links">
          <span class="bento-eyebrow">EXPLORE MY WORK</span>
          <div class="about-links-row">
            <button type="button" class="about-link" onclick="switchExpandedSection('core')">Core engineering <span aria-hidden="true">&rarr;</span></button>
            <button type="button" class="about-link" onclick="switchExpandedSection('vibe')">Vibe Coded <span aria-hidden="true">&rarr;</span></button>
            <button type="button" class="about-link" onclick="switchExpandedSection('stack')">Tech Stack <span aria-hidden="true">&rarr;</span></button>
          </div>
        </section>

        <section class="inside-bento-card about-cell about-download">
          <div class="about-download-info">
            <span class="bento-eyebrow">PROTOCOL &amp; DOCS</span>
            <h4 class="about-download-title">${aboutEsc(dl.title)}</h4>
            <p class="about-download-text">${aboutEsc(dl.text)}</p>
          </div>
          <div class="about-download-actions">
            ${dl.files.map((f, idx) => `
              <a class="about-btn ${idx === 0 ? "is-primary" : ""}"
                href="${aboutEsc(f.readerUrl)}"
                target="_blank"
                rel="opener"
                onclick="if (typeof syncThemeToStorage === 'function') syncThemeToStorage();">
                <svg class="about-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                  <line x1="8" y1="13" x2="16" y2="13"/>
                  <line x1="8" y1="17" x2="13" y2="17"/>
                </svg>
                <span>${aboutEsc(f.label)}</span>
              </a>`).join("")}
            <a class="about-btn about-repo-btn"
              href="${aboutEsc(dl.repoUrl || "https://github.com/ntirth005/skills")}"
              target="_blank"
              rel="noopener noreferrer"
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

      </div>
    </div>`;

  attachInsideSpotlights(container);
  destroyActive3DStage();
}

/* ----- 5A-2. MARKDOWN DOCUMENT READER (OPENED IN NEW TAB: doc.html) ----- */
let activeDocId = "protocol";
let activeDocRawMarkdown = "";
let docScrollSpyObserver = null;

function formatDocInline(text) {
  const codeTokens = [];
  const withCodePlaceholders = String(text).replace(/`([^`]+)`/g, (_, code) => {
    const idx = codeTokens.length;
    codeTokens.push(`<code class="doc-inline-code">${aboutEsc(code)}</code>`);
    return `\u0000DOC_CODE_${idx}\u0000`;
  });

  let escaped = aboutEsc(withCodePlaceholders).replace(/"/g, "&quot;");

  escaped = escaped.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, rawHref) => {
    const href = rawHref.trim();
    const lower = href.toLowerCase();
    if (lower === "agents.md" || lower === "./agents.md") {
      return `<button type="button" class="doc-inline-link" onclick="switchDocInReader('agents')">${label}</button>`;
    }
    if (lower === "ai-engineering-protocol.md" || lower === "./ai-engineering-protocol.md") {
      return `<button type="button" class="doc-inline-link" onclick="switchDocInReader('protocol')">${label}</button>`;
    }
    if (/^(https?:|mailto:)/i.test(href)) {
      return `<a class="doc-inline-link" href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`;
    }
    return label;
  });

  escaped = escaped.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  escaped = escaped.replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>");

  return escaped.replace(/\u0000DOC_CODE_(\d+)\u0000/g, (_, idx) => codeTokens[Number(idx)] || "");
}

function splitMarkdownTableRow(line) {
  const trimmed = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  return trimmed.split("|").map(cell => cell.trim());
}

function isMarkdownTableSeparator(line) {
  return /^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?$/.test(line.trim());
}

function parseMarkdownBlocks(lines) {
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    if (/^```/.test(trimmed)) {
      const lang = trimmed.slice(3).trim();
      const codeLines = [];
      i += 1;
      while (i < lines.length && !/^```/.test(lines[i].trim())) {
        codeLines.push(lines[i]);
        i += 1;
      }
      if (i < lines.length) i += 1;
      blocks.push({ type: "code", lang, text: codeLines.join("\n") });
      continue;
    }

    if (/^(\*{3,}|-{3,}|_{3,})$/.test(trimmed)) {
      blocks.push({ type: "hr" });
      i += 1;
      continue;
    }

    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      blocks.push({ type: "heading", level: headingMatch[1].length, text: headingMatch[2].trim() });
      i += 1;
      continue;
    }

    if (trimmed.startsWith("|") && i + 1 < lines.length && isMarkdownTableSeparator(lines[i + 1])) {
      const headers = splitMarkdownTableRow(trimmed);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(splitMarkdownTableRow(lines[i]));
        i += 1;
      }
      blocks.push({ type: "table", headers, rows });
      continue;
    }

    if (trimmed.startsWith(">")) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i += 1;
      }
      blocks.push({ type: "blockquote", text: quoteLines.join(" ") });
      continue;
    }

    const ulMatch = line.match(/^\s*[-*]\s+(.+)$/);
    const olMatch = line.match(/^\s*(\d+)\.\s+(.+)$/);
    if (ulMatch || olMatch) {
      const ordered = Boolean(olMatch);
      const startNum = olMatch ? Number(olMatch[1]) : 1;
      const items = [];
      while (i < lines.length) {
        const cur = lines[i];
        const curTrim = cur.trim();
        if (!curTrim) break;
        const m = ordered
          ? cur.match(/^\s*(\d+)\.\s+(.+)$/)
          : cur.match(/^\s*([-*])\s+(.+)$/);
        if (m) {
          items.push({ num: ordered ? Number(m[1]) : items.length + 1, text: m[2].trim() });
          i += 1;
        } else if (
          items.length > 0 &&
          !/^\s*(#{1,4}\s|\||>|```|[-*]\s+|\d+\.\s+|(\*{3,}|-{3,}|_{3,})$)/.test(cur)
        ) {
          items[items.length - 1].text += " " + curTrim;
          i += 1;
        } else {
          break;
        }
      }
      blocks.push({ type: ordered ? "ol" : "ul", start: startNum, items });
      continue;
    }

    const paraLines = [];
    while (i < lines.length) {
      const cur = lines[i];
      const curTrim = cur.trim();
      if (
        !curTrim ||
        /^(#{1,4}\s|>|```|[-*]\s+|\d+\.\s+|(\*{3,}|-{3,}|_{3,})$)/.test(curTrim) ||
        (curTrim.startsWith("|") && i + 1 < lines.length && isMarkdownTableSeparator(lines[i + 1]))
      ) {
        break;
      }
      paraLines.push(curTrim);
      i += 1;
    }
    if (paraLines.length > 0) {
      blocks.push({ type: "paragraph", text: paraLines.join(" ") });
    } else {
      i += 1;
    }
  }

  return blocks;
}

function renderDocBlockHTML(block) {
  if (block.type === "heading") {
    const tag = block.level === 1 ? "h1" : `h${Math.min(block.level, 4)}`;
    return `<${tag} class="doc-h${block.level}">${formatDocInline(block.text)}</${tag}>`;
  }

  if (block.type === "paragraph") {
    const isMeta = /^\*\*Author:\*\*/.test(block.text);
    const isCallout = /^\*\*(In practice|The idea in one line|How to use this):\*\*/.test(block.text);
    if (isMeta) {
      return `<p class="doc-meta-strip">${formatDocInline(block.text)}</p>`;
    }
    if (isCallout) {
      return `<div class="doc-callout"><p class="doc-p">${formatDocInline(block.text)}</p></div>`;
    }
    return `<p class="doc-p">${formatDocInline(block.text)}</p>`;
  }

  if (block.type === "blockquote") {
    return `<blockquote class="doc-blockquote">${formatDocInline(block.text)}</blockquote>`;
  }

  if (block.type === "code") {
    return `<pre class="doc-code-block"><code>${aboutEsc(block.text)}</code></pre>`;
  }

  if (block.type === "table") {
    const headCells = block.headers
      .map(h => `<th scope="col">${formatDocInline(h)}</th>`)
      .join("");
    const bodyRows = block.rows.map(row => {
      const cells = block.headers.map((h, idx) => {
        const val = row[idx] || "";
        return `<td data-label="${aboutEsc(h)}">${formatDocInline(val)}</td>`;
      }).join("");
      return `<tr>${cells}</tr>`;
    }).join("");
    return `
      <div class="doc-table-wrap">
        <table class="doc-table">
          <thead><tr>${headCells}</tr></thead>
          <tbody>${bodyRows}</tbody>
        </table>
      </div>`;
  }

  if (block.type === "ol") {
    const itemsHTML = block.items.map(item => `
      <li class="doc-list-item">
        <span class="doc-list-num" aria-hidden="true">${String(item.num).padStart(2, "0")}</span>
        <span class="doc-list-body">${formatDocInline(item.text)}</span>
      </li>`).join("");
    return `<ol class="doc-ol" start="${block.start}">${itemsHTML}</ol>`;
  }

  if (block.type === "ul") {
    const itemsHTML = block.items.map(item => `
      <li class="doc-list-item">
        <span class="doc-list-bullet" aria-hidden="true"></span>
        <span class="doc-list-body">${formatDocInline(item.text)}</span>
      </li>`).join("");
    return `<ul class="doc-ul">${itemsHTML}</ul>`;
  }

  return "";
}

function getSectionStepBadge(title, idx) {
  const protocolMatch = title.match(/^Protocol\s+(\d+)/i);
  if (protocolMatch) return String(Number(protocolMatch[1])).padStart(2, "0");
  const numMatch = title.match(/^(\d+)\./);
  if (numMatch) return String(Number(numMatch[1])).padStart(2, "0");
  if (/never/i.test(title)) return "NEVER";
  if (/^Project\b/i.test(title)) return "SETUP";
  return String(idx + 1).padStart(2, "0");
}

function parseMarkdownToBentoModel(markdownText, docMeta) {
  const codeProtected = [];
  let source = String(markdownText).replace(/\r\n?/g, "\n");
  source = source.replace(/```[\s\S]*?```/g, (block) => {
    const idx = codeProtected.length;
    codeProtected.push(block);
    return `\u0000FENCED_CODE_${idx}\u0000`;
  });
  source = source.replace(/<!--[\s\S]*?-->/g, "");
  source = source.replace(/\u0000FENCED_CODE_(\d+)\u0000/g, (_, idx) => codeProtected[Number(idx)] || "");

  const lines = source.split("\n");
  const allBlocks = parseMarkdownBlocks(lines);

  const heroBlocks = [];
  const sections = [];
  let currentSection = null;
  let trailingBlocks = [];
  let seenFinalHrAfterLastSection = false;

  for (const block of allBlocks) {
    if (block.type === "heading" && block.level === 2) {
      if (currentSection && trailingBlocks.length > 0) {
        currentSection.blocks.push({ type: "hr" }, ...trailingBlocks);
        trailingBlocks = [];
      }
      seenFinalHrAfterLastSection = false;
      const idx = sections.length;
      currentSection = {
        id: `doc-sec-${idx}`,
        title: block.text,
        badge: getSectionStepBadge(block.text, idx),
        isNever: /never/i.test(block.text),
        blocks: []
      };
      sections.push(currentSection);
      continue;
    }

    if (!currentSection) {
      if (block.type !== "hr") heroBlocks.push(block);
    } else if (block.type === "hr") {
      seenFinalHrAfterLastSection = true;
    } else if (seenFinalHrAfterLastSection) {
      trailingBlocks.push(block);
    } else {
      currentSection.blocks.push(block);
    }
  }

  const h1Block = heroBlocks.find(b => b.type === "heading" && b.level === 1);
  const remainingHero = heroBlocks.filter(b => b !== h1Block);

  const heroHTML = `
    <section class="inside-bento-card doc-hero-card">
      <div class="doc-hero-top">
        <span class="bento-eyebrow">${aboutEsc(docMeta.eyebrow || "DOCUMENT")}</span>
        <span class="doc-file-pill">${aboutEsc(docMeta.name)}</span>
      </div>
      ${h1Block ? `<h1 class="doc-h1">${formatDocInline(h1Block.text)}</h1>` : ""}
      <div class="doc-hero-body">
        ${remainingHero.map(renderDocBlockHTML).join("")}
      </div>
    </section>`;

  const sectionsHTML = sections.map(sec => `
    <section id="${sec.id}" class="inside-bento-card doc-section-card ${sec.isNever ? "is-never" : ""}">
      <div class="doc-section-head">
        <span class="doc-sec-badge ${sec.isNever ? "is-never" : ""}">${aboutEsc(sec.badge)}</span>
        <h2 class="doc-h2">${formatDocInline(sec.title)}</h2>
      </div>
      <div class="doc-section-body">
        ${sec.blocks.map(renderDocBlockHTML).join("")}
      </div>
    </section>`).join("");

  const footerHTML = trailingBlocks.length > 0
    ? `<section class="inside-bento-card doc-footer-card">${trailingBlocks.map(renderDocBlockHTML).join("")}</section>`
    : "";

  return {
    title: h1Block ? h1Block.text : docMeta.title,
    sections,
    contentHTML: heroHTML + sectionsHTML + footerHTML
  };
}

function getDocMetaById(docId) {
  const files = PORTFOLIO_DATA.about.downloads.files || [];
  const found = files.find(f => f.id === docId);
  return found || files[0];
}

function setupDocScrollSpy(scrollRoot, sections) {
  if (docScrollSpyObserver) {
    docScrollSpyObserver.disconnect();
    docScrollSpyObserver = null;
  }
  const tocButtons = Array.from(document.querySelectorAll(".doc-toc-item"));
  if (!tocButtons.length || !sections.length) return;

  const setActive = (secId) => {
    tocButtons.forEach(btn => {
      btn.classList.toggle("is-active", btn.dataset.target === secId);
    });
  };
  setActive(sections[0].id);

  if (typeof IntersectionObserver !== "undefined") {
    docScrollSpyObserver = new IntersectionObserver((entries) => {
      const visible = entries
        .filter(e => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length > 0) {
        setActive(visible[0].target.id);
      }
    }, {
      root: window.innerWidth >= 1024 ? scrollRoot : null,
      rootMargin: "-12% 0px -65% 0px",
      threshold: 0.05
    });

    sections.forEach(s => {
      const el = document.getElementById(s.id);
      if (el) docScrollSpyObserver.observe(el);
    });
  }
}

function scrollToDocSection(secId) {
  const el = document.getElementById(secId);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  document.querySelectorAll(".doc-toc-item").forEach(btn => {
    btn.classList.toggle("is-active", btn.dataset.target === secId);
  });
}

function updateDocSwitcherUI(currentDocId) {
  const files = PORTFOLIO_DATA.about.downloads.files || [];
  const switcher = document.getElementById("doc-switcher");
  const mobileSwitcher = document.getElementById("doc-mobile-switcher");
  const html = files.map(f => {
    const active = f.id === currentDocId;
    return `
      <button type="button"
        data-doc-id="${aboutEsc(f.id)}"
        onclick="switchDocInReader('${aboutEsc(f.id)}')"
        class="nav-pill px-3 py-1.5 rounded-xl text-xs font-medium transition-colors"
        style="background: ${active ? "var(--text-primary)" : "transparent"}; color: ${active ? "var(--bg-canvas)" : "var(--text-secondary)"};">
        ${aboutEsc(f.shortLabel || f.label)}
      </button>`;
  }).join("");

  if (switcher) switcher.innerHTML = html;
  if (mobileSwitcher) mobileSwitcher.innerHTML = html;
}

async function loadDocInReader(docId, replaceHistory = false) {
  const docMeta = getDocMetaById(docId);
  if (!docMeta) return;
  activeDocId = docMeta.id;
  updateDocSwitcherUI(activeDocId);

  if (replaceHistory && window.history && window.history.replaceState) {
    try {
      window.history.replaceState(null, "", `?doc=${encodeURIComponent(docMeta.id)}`);
    } catch (_) {}
  }

  const dlBtn = document.getElementById("doc-download-btn");
  const mobileDlBtn = document.getElementById("doc-mobile-download-btn");
  [dlBtn, mobileDlBtn].forEach(btn => {
    if (btn) {
      btn.href = docMeta.url;
      btn.setAttribute("download", docMeta.name);
    }
  });

  const bodySlot = document.getElementById("doc-reader-scroll");
  const tocSlot = document.getElementById("doc-toc-list");
  const countEl = document.getElementById("doc-sec-count");
  if (!bodySlot) return;

  bodySlot.innerHTML = `
    <section class="inside-bento-card doc-hero-card">
      <span class="bento-eyebrow">LOADING</span>
      <p class="doc-p">Loading ${aboutEsc(docMeta.name)}...</p>
    </section>`;

  try {
    const res = await fetch(docMeta.url, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const markdown = await res.text();
    activeDocRawMarkdown = markdown;

    const model = parseMarkdownToBentoModel(markdown, docMeta);
    document.title = `${model.title} — ${PORTFOLIO_DATA.profile.name}`;
    bodySlot.innerHTML = model.contentHTML;
    bodySlot.scrollTop = 0;
    if (window.innerWidth < 1024) window.scrollTo(0, 0);

    if (countEl) countEl.textContent = `${model.sections.length} sections`;
    if (tocSlot) {
      tocSlot.innerHTML = model.sections.map(s => `
        <button type="button" class="doc-toc-item" data-target="${aboutEsc(s.id)}" onclick="scrollToDocSection('${aboutEsc(s.id)}')">
          <span class="doc-toc-badge ${s.isNever ? "is-never" : ""}">${aboutEsc(s.badge)}</span>
          <span class="doc-toc-title">${aboutEsc(s.title)}</span>
        </button>`).join("");
    }

    attachInsideSpotlights(bodySlot);
    setupDocScrollSpy(bodySlot, model.sections);
  } catch (err) {
    activeDocRawMarkdown = "";
    const isFileProto = window.location.protocol === "file:";
    bodySlot.innerHTML = `
      <section class="inside-bento-card doc-hero-card">
        <span class="bento-eyebrow">DOCUMENT NOTICE</span>
        <h1 class="doc-h1">${aboutEsc(docMeta.title)}</h1>
        <p class="doc-p">
          ${isFileProto
            ? "Browser security blocks reading local .md files directly over file:// URLs. Open this site via GitHub Pages or a local HTTP server (for example: python3 -m http.server)."
            : `Unable to load ${aboutEsc(docMeta.name)} (${aboutEsc(err.message || "fetch error")}).`}
        </p>
        <div class="doc-error-actions">
          <a class="about-btn is-primary" href="${aboutEsc(docMeta.url)}" target="_blank" rel="noopener">Open raw ${aboutEsc(docMeta.name)}</a>
          <a class="about-btn" href="${aboutEsc(docMeta.url)}" download="${aboutEsc(docMeta.name)}">Download ${aboutEsc(docMeta.name)}</a>
        </div>
      </section>`;
  }
}

function switchDocInReader(docId) {
  if (docId === activeDocId) return;
  loadDocInReader(docId, true);
}

function copyCurrentDocMarkdown() {
  if (!activeDocRawMarkdown) {
    if (typeof showToast === "function") showToast("Document not loaded");
    return;
  }
  const finishCopy = (ok) => {
    const label = document.getElementById("doc-copy-label");
    if (ok && label) {
      label.textContent = "Copied ✓";
      setTimeout(() => { label.textContent = "Copy .md"; }, 1800);
    }
    if (typeof showToast === "function") {
      showToast(ok ? "Copied Markdown" : "Unable to copy");
    }
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(activeDocRawMarkdown).then(() => finishCopy(true)).catch(() => finishCopy(false));
    return;
  }

  const ta = document.createElement("textarea");
  ta.value = activeDocRawMarkdown;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    finishCopy(document.execCommand("copy"));
  } catch (_) {
    finishCopy(false);
  }
  document.body.removeChild(ta);
}

function backToWebsite() {
  try {
    if (window.opener && !window.opener.closed) {
      window.opener.focus();
    }
  } catch (_) {}

  window.close();

  setTimeout(() => {
    if (!window.closed) {
      window.location.href = "index.html";
    }
  }, 160);
}

function initDocReaderPage() {
  if (typeof getPreferredTheme === "function" && typeof applyThemeMode === "function") {
    applyThemeMode(getPreferredTheme());
  }

  const { profile, about } = PORTFOLIO_DATA;
  const dl = about.downloads;

  const avatarSlot = document.getElementById("doc-avatar-slot");
  if (avatarSlot && typeof buildPhotoHTML === "function") {
    avatarSlot.innerHTML = buildPhotoHTML();
  }

  const fullNameEl = document.getElementById("doc-profile-fullname");
  const shortNameEl = document.getElementById("doc-profile-shortname");
  const roleEl = document.getElementById("doc-profile-role");
  if (fullNameEl) fullNameEl.textContent = profile.greeting;
  if (shortNameEl) shortNameEl.textContent = `Hi, I'm ${profile.name}`;
  if (roleEl) roleEl.textContent = profile.shortRole;

  const repoLinks = [document.getElementById("doc-repo-btn"), document.getElementById("doc-mobile-repo-btn")];
  repoLinks.forEach(link => {
    if (!link) return;
    link.href = dl.repoUrl || "https://github.com/ntirth005/skills";
    const lbl = link.querySelector(".doc-repo-label");
    if (lbl) lbl.textContent = dl.repoLabel || "Skills";
  });

  const params = new URLSearchParams(window.location.search);
  const requestedDoc = params.get("doc") || "protocol";
  loadDocInReader(requestedDoc, false);
}
