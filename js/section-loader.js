/**
 * Section Loader - Dynamically loads HTML sections
 * This allows editing sections independently in separate files
 */

class SectionLoader {
    constructor() {
        this.sections = [
            { id: 'hero-section', file: 'sections/hero.html' },
            { id: 'about-section', file: 'sections/about.html' },
            { id: 'skills-section', file: 'sections/skills.html' },
            { id: 'projects-section', file: 'sections/projects.html' },
            { id: 'contact-section', file: 'sections/contact.html' }
        ];
    }

    async loadAllSections() {
        console.log('📦 Loading sections...');

        for (const section of this.sections) {
            await this.loadSection(section.id, section.file);
        }

        console.log('✅ All sections loaded!');

        // Dispatch event when all sections are loaded
        window.dispatchEvent(new CustomEvent('sectionsLoaded'));
    }

    async loadSection(containerId, filePath) {
        try {
            const response = await fetch(filePath);
            if (!response.ok) {
                throw new Error(`Failed to load ${filePath}`);
            }
            const html = await response.text();
            const container = document.getElementById(containerId);
            if (container) {
                container.innerHTML = html;
            }
        } catch (error) {
            console.error(`Error loading section ${filePath}:`, error);
        }
    }
}

// Initialize and load sections
const sectionLoader = new SectionLoader();
export { sectionLoader };
