
document.addEventListener('DOMContentLoaded', () => {
    loadContent();
});

async function loadContent() {
    try {
        // Determine path to data.yaml
        // If we are in a subdirectory (like /leetcode/ or /kaggle/), we need to go up one level.
        // Simple check: if pathname has more than 1 segment (excluding empty ones), assuming structure is root -> subfolders
        const pathSegments = window.location.pathname.split('/').filter(segment => segment.length > 0);

        // This heuristic depends on how the server is run. 
        // For localhost: /index.html -> segments ['index.html']
        // /leetcode/index.html -> segments ['leetcode', 'index.html']
        // If we are deep, use ../data.yaml

        let yamlPath = 'data.yaml';
        if (window.location.pathname.includes('/leetcode/') || window.location.pathname.includes('/kaggle/')) {
            yamlPath = '../data.yaml';
        }

        const response = await fetch(yamlPath);
        if (!response.ok) throw new Error(`Failed to load YAML file from ${yamlPath}`);

        const yamlText = await response.text();
        const data = jsyaml.load(yamlText);

        if (data) {

            // Check if we are on a specific stats page
            if (document.querySelector('.leet-section')) {
                // Determine if LeetCode or Kaggle based on path or body class
                if (window.location.pathname.includes('leetcode')) {
                    populateStatsPage(data.leetcode);
                } else if (window.location.pathname.includes('kaggle')) {
                    populateStatsPage(data.kaggle);
                }
            } else {
                // Main Page
                populateNav(data.nav);
                populateHero(data.hero);
                populateAbout(data.about);
                populateProjects(data.projects);
                populateTextReveal(data.text_reveal);
                populateContact(data.contact);

                // Initialize Card Effects
                if (window.initProjectCards) window.initProjectCards();
            }

            // Re-initialize animations after content load
            if (window.initAnimations) {
                setTimeout(() => {
                    window.initAnimations();
                    if (window.hideLoader) window.hideLoader();
                }, 100);
            }
        }
    } catch (error) {
        console.error('Error loading content:', error);
    }
    console.error('Error loading content:', error);
}


function populateNav(nav) {
    if (!nav) return;

    // Logo
    updateText('.logo', nav.logo);

    // Nav Items
    const navRight = document.querySelector('.nav-right');
    if (navRight && nav.items) {
        navRight.innerHTML = nav.items.map(item => {
            if (item.type === 'button') {
                // Check if it's the specific "Let's Talk" button that needs scroll behavior
                // or just a generic button
                let onclick = '';
                if (item.link === '#contact') {
                    onclick = `onclick="document.getElementById('contact').scrollIntoView({behavior: 'smooth'})"`;
                }
                return `<button class="nav-btn" ${onclick}>${item.text}</button>`;
            } else {
                return `<a href="${item.link}" class="nav-btn" style="text-decoration: none;">${item.text}</a>`;
            }
        }).join('');
    }
}

function populateHero(hero) {
    if (!hero) return;

    // Title Lines
    const titleContainer = document.querySelector('.hero h1');
    if (titleContainer && hero.title_lines) {
        titleContainer.innerHTML = hero.title_lines
            .map(line => `<span class="line">${line}</span>`)
            .join('');
    }

    // Subtitle
    updateText('.hero-subtitle', hero.subtitle);

    // CTAs
    const ctaContainer = document.querySelector('.hero-cta');
    if (ctaContainer && hero.ctas) {
        ctaContainer.innerHTML = hero.ctas.map(cta => {
            const isResume = cta.link.endsWith('.pdf') || cta.link.includes('drive.google.com') || cta.text.toLowerCase() === 'resume';
            const isTargetBlank = cta.target === '_blank' || isResume;
            const targetAttr = isTargetBlank ? 'target="_blank" rel="noopener noreferrer"' : '';
            const onclickAttr = isResume ? `onclick="openResumeModal(event, '${cta.link}')"` : '';
            return `<a href="${cta.link}" class="${cta.style === 'primary' ? 'cta-primary' : 'cta-secondary'}" ${targetAttr} ${onclickAttr}>${cta.text}</a>`;
        }).join('');
    }
}

// Modal helper functions for viewing Resume without downloading
window.openResumeModal = function (e, pdfUrl) {
    if (e) e.preventDefault();
    const modal = document.getElementById('resume-modal');
    const iframe = document.getElementById('resume-iframe');
    const externalLink = modal ? modal.querySelector('.modal-external-link') : null;
    const downloadBtn = modal ? document.getElementById('resume-download-btn') : null;

    if (modal && iframe) {
        iframe.src = pdfUrl;

        // Dynamically compute view and download URLs for Google Drive or local files
        if (pdfUrl.includes('drive.google.com')) {
            const driveIdMatch = pdfUrl.match(/\/d\/([^\/]+)/);
            if (driveIdMatch && driveIdMatch[1]) {
                const driveId = driveIdMatch[1];
                if (externalLink) externalLink.href = `https://drive.google.com/file/d/${driveId}/view`;
                if (downloadBtn) downloadBtn.href = `https://drive.google.com/uc?export=download&id=${driveId}`;
            }
        } else {
            if (externalLink) externalLink.href = pdfUrl;
            if (downloadBtn) downloadBtn.href = pdfUrl;
        }

        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    } else {
        // Fallback: open in new tab inline
        window.open(pdfUrl, '_blank', 'noopener,noreferrer');
    }
};

window.closeResumeModal = function () {
    const modal = document.getElementById('resume-modal');
    const iframe = document.getElementById('resume-iframe');
    if (modal) {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (iframe) iframe.src = 'about:blank';
    }
};

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        window.closeResumeModal();
    }
});

function populateAbout(about) {
    if (!about) return;
    updateText('.about-content h2', about.header);

    // Description Paragraphs
    const descContainer = document.querySelector('.about-content-text'); // We will add this class to the container div in HTML
    if (descContainer && about.description_paragraphs) {
        descContainer.innerHTML = about.description_paragraphs
            .map(p => `<p>${p}</p>`)
            .join('');
    }

    // Stats
    const statsContainer = document.querySelector('.stats');
    if (statsContainer && about.stats) {
        statsContainer.innerHTML = about.stats.map(stat => `
            <div class="stat-item">
                <h3 class="counter" data-target="${stat.value === '∞' ? 0 : stat.value}">${stat.value === '∞' ? '∞' : '0'}</h3>
                <p>${stat.label}</p>
            </div>
        `).join('');
    }
}

function populateProjects(projects) {
    if (!projects) return;

    updateText('.section-header h2', projects.header);
    updateText('.section-header p', projects.subheader);

    const grid = document.querySelector('.projects-grid');
    if (grid && projects.items) {
        grid.innerHTML = projects.items.map(item => `
            <article class="project-card">
                <div class="project-image" style="background: ${item.gradient};">
                    <div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 4rem; color: white; opacity: 0.3;">
                        ${item.icon}
                    </div>
                </div>
                <div class="project-content">
                    <div class="project-tags">
                        ${item.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                </div>
            </article>
        `).join('');

        // Re-attach glare effect event listeners to new cards
        if (window.initProjectCards) window.initProjectCards();

        // Re-run the GSAP animation init for projects if it was already run
        // We might need to expose an init function in main.js or just trigger a custom event
        document.dispatchEvent(new Event('projectsLoaded'));
    }
}

function populateTextReveal(reveal) {
    if (!reveal) return;
    const h2 = document.querySelector('.text-reveal-content h2');
    if (h2) h2.innerHTML = reveal.main_text;
    updateText('.text-reveal-content p', reveal.sub_text);
}

function populateContact(contact) {
    if (!contact) return;
    updateText('.contact h2', contact.header);
    updateText('.contact p', contact.text);
    const btn = document.querySelector('.contact-btn');
    if (btn) {
        btn.textContent = contact.button_text;
        btn.href = contact.email_link;
    }
}

function updateText(selector, text) {
    const el = document.querySelector(selector);
    if (el && text) el.innerHTML = text; // innerHTML to support <strong> etc
}

function updateLink(selector, linkObj) {
    const el = document.querySelector(selector);
    if (el && linkObj) {
        if (linkObj.text) el.textContent = linkObj.text;
        if (linkObj.link) el.href = linkObj.link;
    }
}

function populateStatsPage(config) {
    if (!config) return;

    updateText('.leet-title', config.title);
    updateText('.leet-subtitle', config.subtitle);

    // Some stats pages might have stats-img class
    const img = document.querySelector('.stats-img');
    if (img && config.stats_img) {
        img.src = config.stats_img;
        if (config.stats_img_style) {
            img.style.cssText = config.stats_img_style;
        }
    }

    const actionButtons = document.querySelector('.action-buttons');
    if (actionButtons && config.ctas) {
        actionButtons.innerHTML = config.ctas.map(cta => `
            <a href="${cta.link}" class="${cta.style === 'primary' ? 'cta-primary' : 'cta-secondary'}">${cta.text}</a>
        `).join('');
    }
}
