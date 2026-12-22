/* =======================================================================
   3. INLINE SVG ICONS & EXACT REFERENCE VISUAL MOCKUPS
   ======================================================================= */
function getSocialSVG(key) {
  const icons = {
    github: `<svg class="w-[28px] h-[28px]" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`,
    linkedin: `<svg class="w-[28px] h-[28px]" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`,
    x: `<svg class="w-[26px] h-[26px]" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
    globe: `<svg class="w-[28px] h-[28px]" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/></svg>`,
    mail: `<svg class="w-[28px] h-[28px]" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>`,
    resume: `<svg class="w-[28px] h-[28px]" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>`
  };
  return icons[key] || icons.globe;
}

function buildTile1Visual(project) {
  if (project && project.imageUrl) {
    return `<img src="${project.imageUrl}" alt="${project.title}" class="w-full h-full object-cover" />`;
  }
  const title = project ? project.title : "Core 01";
  const category = project ? project.category : "Data Systems";
  const stack = project && project.stack ? project.stack.slice(0, 2) : ["Kafka", "Spark"];
  const badge = project ? project.metricBadge : "Core 01 · Soon";
  return `
    <div class="w-full h-full flex items-center justify-center relative overflow-hidden"
      style="background: radial-gradient(circle at 30% 20%, #d2d7e0 0%, #8e95a3 55%, #585f6d 100%);">
      <div class="visual-3d-layer w-[68%] h-[84%] rounded-[20px] bg-[#131418] border border-white/15 shadow-2xl p-3.5 flex flex-col justify-between transform -rotate-12 group-hover:-rotate-6">
        <div class="flex items-center justify-between gap-1">
          <span class="text-[8px] font-mono uppercase tracking-wider text-zinc-400 truncate">${category}</span>
          <span class="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)] shrink-0"></span>
        </div>
        <div class="space-y-1.5">
          <div class="text-[13px] font-semibold text-white leading-tight truncate">${title}</div>
          <div class="text-[9px] text-zinc-400 leading-snug">Real-time demand &amp; ad engine</div>
          <div class="grid grid-cols-2 gap-1.5 pt-1">
            <div class="px-1.5 py-1 rounded-lg bg-white/[0.06] border border-white/10 text-[8px] font-mono text-zinc-300 truncate">${stack[0] || ""}</div>
            <div class="px-1.5 py-1 rounded-lg bg-white/[0.06] border border-white/10 text-[8px] font-mono text-zinc-300 truncate">${stack[1] || ""}</div>
          </div>
        </div>
        <div class="px-2 py-1 rounded-lg bg-white/[0.07] border border-white/10 text-[8.5px] font-mono text-emerald-300 truncate">
          ${badge}
        </div>
      </div>
    </div>`;
}

function buildTile2Visual(project) {
  if (project && project.imageUrl) {
    return `<img src="${project.imageUrl}" alt="${project.title}" class="w-full h-full object-cover" />`;
  }
  const title = project ? project.title : "Core 02";
  const category = project ? project.category : "AI / ML";
  const badge = project ? project.metricBadge : "Core 02 · Soon";
  return `
    <div class="w-full h-full flex items-center justify-center relative overflow-hidden"
      style="background: radial-gradient(circle at 35% 20%, #eee2c9 0%, #cbb897 58%, #9e8a6c 100%);">
      <div class="visual-3d-layer w-[68%] h-[84%] rounded-[20px] bg-[#ffffff] border border-black/10 shadow-2xl p-3.5 flex flex-col justify-between transform rotate-6 group-hover:rotate-2">
        <div class="flex items-center justify-between gap-1">
          <div class="flex gap-1">
            <span class="w-1.5 h-1.5 rounded-full bg-zinc-300"></span>
            <span class="w-1.5 h-1.5 rounded-full bg-zinc-300"></span>
          </div>
          <span class="text-[8px] font-mono uppercase tracking-wider text-zinc-500">${category}</span>
        </div>
        <div class="space-y-1.5">
          <div class="text-[13px] font-semibold text-zinc-900 leading-tight truncate">${title}</div>
          <div class="text-[9px] text-zinc-500 leading-snug">Dense + BM25 &amp; Jina rerank</div>
          <div class="h-9 rounded-lg bg-zinc-100 border border-zinc-200/80 p-1.5 flex items-end gap-1">
            <span class="flex-1 h-2/5 bg-zinc-800 rounded-sm"></span>
            <span class="flex-1 h-3/5 bg-zinc-900 rounded-sm"></span>
            <span class="flex-1 h-4/5 bg-zinc-900 rounded-sm"></span>
            <span class="flex-1 h-full bg-zinc-950 rounded-sm"></span>
          </div>
        </div>
        <div class="text-[8.5px] font-mono font-medium text-zinc-600 truncate">
          ${badge}
        </div>
      </div>
    </div>`;
}

function buildTile3Visual(project) {
  if (project && project.imageUrl) {
    return `<img src="${project.imageUrl}" alt="${project.title}" class="w-full h-full object-cover" />`;
  }
  const title = project ? project.title : "Core 03";
  const badge = project ? project.metricBadge : "SOON";
  const repoSlug = project && project.repoUrl ? project.repoUrl.replace("https://github.com/", "") : "ntirth005";
  return `
    <div class="w-full h-full flex items-center justify-center relative overflow-hidden"
      style="background: linear-gradient(145deg, #e5e9f2 0%, #cdd4e3 55%, #b8c2d6 100%);">
      <div class="visual-3d-layer w-[76%] flex flex-col items-center transform -rotate-3 group-hover:rotate-0">
        <div class="w-full aspect-[16/10] rounded-t-xl bg-[#13151b] border border-black/25 p-3 shadow-2xl flex flex-col justify-between">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-1.5 min-w-0">
              <span class="w-1.5 h-1.5 rounded-full bg-zinc-600 shrink-0"></span>
              <span class="text-[10px] font-semibold text-white truncate">${title}</span>
            </div>
            <span class="text-[8px] font-mono text-emerald-400 shrink-0">${badge}</span>
          </div>
          <div class="grid grid-cols-3 gap-2 my-1">
            <div class="col-span-2 h-12 rounded-lg bg-white/[0.05] border border-white/10 p-1.5 flex items-end gap-1">
              <span class="flex-1 h-1/2 bg-white/30 rounded-sm"></span>
              <span class="flex-1 h-3/4 bg-white/50 rounded-sm"></span>
              <span class="flex-1 h-2/3 bg-white/40 rounded-sm"></span>
              <span class="flex-1 h-full bg-white/85 rounded-sm"></span>
            </div>
            <div class="h-12 rounded-lg bg-white/[0.05] border border-white/10 p-1.5 flex flex-col justify-between">
              <span class="text-[7.5px] font-mono text-zinc-300 truncate">Qwen3-1.7B</span>
              <span class="text-[7.5px] font-mono text-emerald-400 truncate">LoRA · JSON</span>
            </div>
          </div>
          <div class="text-[8px] font-mono text-zinc-400 truncate">${repoSlug}</div>
        </div>
        <div class="w-[112%] h-2.5 rounded-b-lg bg-gradient-to-b from-zinc-400 to-zinc-600 shadow-md"></div>
      </div>
    </div>`;
}

function buildPhotoHTML() {
  const { photoUrl, name } = PORTFOLIO_DATA.profile;
  if (photoUrl) {
    return `
      <img src="${photoUrl}" alt="${name}" class="w-full h-full object-cover" />
      <span class="portrait-badge absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-black/55 text-zinc-200 backdrop-blur-md border border-white/10 transition-opacity duration-200">Portrait</span>`;
  }
  return `
    <div class="w-full h-full flex items-end justify-center relative overflow-hidden"
      style="background: linear-gradient(180deg, #323946 0%, #1d212b 58%, #101218 100%);">
      <svg class="w-[78%] h-[78%] text-zinc-400/85 translate-y-1.5" viewBox="0 0 120 120" fill="none">
        <circle cx="60" cy="44" r="19" fill="currentColor"/>
        <path d="M22 114C22 88 39 74 60 74C81 74 98 88 98 114" fill="currentColor" fill-opacity="0.82"/>
      </svg>
      <span class="portrait-badge absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-black/55 text-zinc-200 backdrop-blur-md border border-white/10 transition-opacity duration-200">Portrait</span>
    </div>`;
}
