/* ----- 5E. CONTACT INSIDE WORLD (CENTERED, MINIMAL, NO 3D ANIMATION) ----- */
function renderExpandedContact(container) {
  destroyActive3DStage();
  const { profile, socials } = PORTFOLIO_DATA;

  container.innerHTML = `
    <div class="contact-bento-workspace" onclick="event.stopPropagation()">
      <div class="contact-top-grid">
        <section class="inside-bento-card p-6 flex flex-col justify-between gap-4 min-h-0">
          <div class="space-y-3">
            <div class="flex items-center justify-between gap-2">
              <span class="bento-eyebrow">CONTACT</span>
              <span class="px-2.5 py-0.5 rounded-full inside-meta bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Available</span>
            </div>
            <h3 class="contact-inside-title">Have a project in mind?</h3>
            <p class="contact-inside-body">${profile.status}.</p>
          </div>

          <button type="button" onclick="event.stopPropagation(); copyEmail();"
            class="contact-inside-email w-full py-2.5 px-4 rounded-xl font-mono flex items-center justify-between gap-2 transition-colors hover:opacity-90"
            style="background: var(--bg-dock); color: var(--text-primary); border: 1px solid var(--border-card-hover);">
            <span class="truncate">${profile.email}</span>
            <span class="shrink-0 inside-meta px-2 py-0.5 rounded-md" style="background: var(--bg-subtile); color: var(--text-secondary);">Copy</span>
          </button>
        </section>

        <section class="inside-bento-card p-4 sm:p-5 flex flex-col gap-2.5 min-h-0">
          <div class="flex items-center justify-between gap-2 shrink-0">
            <span class="bento-eyebrow">SOCIALS</span>
            <span class="inside-meta" style="color: var(--text-muted);">06 Links</span>
          </div>
          <div class="contact-socials-list">
            ${socials.slice(0, 6).map(s => {
              if (s.icon === "resume") {
                return `
                  <button type="button" onclick="openResumeView(event)"
                    class="contact-social-row" aria-label="${s.label}">
                    <span class="contact-social-row-left">
                      <span class="contact-social-icon-slot">${getSocialSVG(s.icon)}</span>
                      <span class="contact-social-name">${s.label}</span>
                    </span>
                    <span class="text-xs shrink-0" style="color: var(--text-muted);">&nearr;</span>
                  </button>`;
              }
              return `
                <a href="${s.url}" target="${s.url.startsWith('mailto:') || s.url.startsWith('#') ? '_self' : '_blank'}" rel="noopener noreferrer"
                  onclick="event.stopPropagation()" class="contact-social-row" aria-label="${s.label}">
                  <span class="contact-social-row-left">
                    <span class="contact-social-icon-slot">${getSocialSVG(s.icon)}</span>
                    <span class="contact-social-name">${s.label}</span>
                  </span>
                  <span class="text-xs shrink-0" style="color: var(--text-muted);">&nearr;</span>
                </a>`;
            }).join("")}
          </div>
        </section>
      </div>

      <section class="inside-bento-card p-5 sm:p-6 flex flex-col justify-between min-h-0">
        <div class="flex items-center justify-between mb-3 shrink-0">
          <span class="bento-eyebrow">DIRECT MESSAGE</span>
          <span class="inside-meta" style="color: var(--text-muted);">Replies within 24h</span>
        </div>
        <form onsubmit="handleContactSubmit(event)" onclick="event.stopPropagation()" class="flex-1 flex flex-col gap-3 min-h-0">
          <input id="contact-honey" type="text" name="_honey" tabindex="-1" autocomplete="off" style="display:none" />
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 shrink-0">
            <input id="contact-name" type="text" required placeholder="Your name"
              class="w-full px-4 py-2.5 rounded-xl text-[15px] outline-none"
              style="background: var(--bg-subtile); border: 1px solid var(--border-card-hover); color: var(--text-primary);" />
            <input id="contact-email" type="email" required placeholder="Your email"
              class="w-full px-4 py-2.5 rounded-xl text-[15px] outline-none"
              style="background: var(--bg-subtile); border: 1px solid var(--border-card-hover); color: var(--text-primary);" />
          </div>
          <textarea id="contact-msg" required placeholder="Tell me about the system, pipeline, or idea..."
            class="w-full flex-1 min-h-[84px] px-4 py-3 rounded-xl text-[15px] outline-none resize-none"
            style="background: var(--bg-subtile); border: 1px solid var(--border-card-hover); color: var(--text-primary);"></textarea>
          <div class="flex items-center justify-between gap-2 pt-1 shrink-0">
            <div id="contact-feedback" class="hidden text-sm font-medium px-3 py-1.5 rounded-xl truncate"></div>
            <button id="contact-submit-btn" type="submit" class="ml-auto px-5 py-2.5 rounded-xl text-sm font-semibold shrink-0 transition-opacity disabled:opacity-60" style="background: var(--text-primary); color: var(--bg-canvas);">
              Send Message &rarr;
            </button>
          </div>
        </form>
      </section>
    </div>`;

  attachInsideSpotlights(container);
}

async function handleContactSubmit(e) {
  e.preventDefault();
  e.stopPropagation();

  const name = document.getElementById("contact-name").value.trim();
  const senderEmail = document.getElementById("contact-email").value.trim();
  const message = document.getElementById("contact-msg").value.trim();
  const honey = (document.getElementById("contact-honey") || {}).value || "";
  const fb = document.getElementById("contact-feedback");
  const btn = document.getElementById("contact-submit-btn");
  const targetEmail = PORTFOLIO_DATA.profile.email;

  if (honey) return;

  btn.disabled = true;
  btn.textContent = "Sending...";
  fb.classList.add("hidden");

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);

  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`, {
      method: "POST",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        name,
        email: senderEmail,
        message,
        _subject: `Portfolio message from ${name}`,
        _replyto: senderEmail
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || (data.success !== true && data.success !== "true")) {
      throw new Error(data.message || "Delivery failed");
    }

    fb.classList.remove("hidden");
    fb.style.background = "rgba(16, 185, 129, 0.14)";
    fb.style.color = "#34d399";
    fb.textContent = `Thanks, ${name}! Your message has been sent.`;
    e.target.reset();
    showToast("Message sent");
  } catch (err) {
    const mailtoHref = `mailto:${targetEmail}?subject=${encodeURIComponent(`Portfolio message from ${name}`)}&body=${encodeURIComponent(`From: ${name} (${senderEmail})\n\n${message}`)}`;
    fb.classList.remove("hidden");
    fb.style.background = "rgba(239, 68, 68, 0.14)";
    fb.style.color = "#f87171";
    fb.innerHTML = `Relay timed out or blocked — <a href="${mailtoHref}" class="underline font-semibold">open in mail app</a> instead.`;
    showToast("Couldn't reach mail relay");
  } finally {
    clearTimeout(timer);
    btn.disabled = false;
    btn.innerHTML = "Send Message &rarr;";
  }
}
