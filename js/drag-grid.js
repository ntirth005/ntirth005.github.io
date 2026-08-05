/**
 * DragGrid — Draggable tiling grid with auto-spacing
 * Cards shift apart smoothly using CSS transitions (not GSAP)
 * to avoid conflicts with the tilt effect's style.transform.
 */

class DragGrid {
    constructor(gridSelector) {
        this.grid = document.querySelector(gridSelector);
        if (!this.grid) return;

        this.cards = [];
        this.dragCard = null;
        this.ghost = null;
        this.placeholder = null;
        this.offsetX = 0;
        this.offsetY = 0;
        this.isDragging = false;
        this.dragThreshold = 5;
        this.pointerStartX = 0;
        this.pointerStartY = 0;
        this.swapCooldown = false;

        this._init();
    }

    _init() {
        this.cards = Array.from(this.grid.querySelectorAll('.project-card'));

        this.cards.forEach(card => {
            card.style.cursor = 'grab';
            card.addEventListener('mousedown', (e) => this._onPointerDown(e, card));
            card.addEventListener('touchstart', (e) => this._onPointerDown(e, card), { passive: false });
        });

        document.addEventListener('mousemove', (e) => this._onPointerMove(e));
        document.addEventListener('mouseup', () => this._onPointerUp());
        document.addEventListener('touchmove', (e) => this._onPointerMove(e), { passive: false });
        document.addEventListener('touchend', () => this._onPointerUp());

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isDragging) this._cancelDrag();
        });
    }

    _getPointer(e) {
        if (e.touches && e.touches.length > 0) {
            return { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }
        return { x: e.clientX, y: e.clientY };
    }

    _onPointerDown(e, card) {
        // Disable drag grid on touch/mobile devices to keep page scrolling smooth
        if (window.innerWidth <= 768 || window.matchMedia('(hover: none)').matches) return;
        if (e.type && e.type.startsWith('touch')) return;
        if (e.button && e.button !== 0) return;
        if (this.isDragging) return;

        const pointer = this._getPointer(e);
        this.pointerStartX = pointer.x;
        this.pointerStartY = pointer.y;
        this.dragCard = card;

        const rect = card.getBoundingClientRect();
        this.offsetX = pointer.x - rect.left;
        this.offsetY = pointer.y - rect.top;
    }

    _onPointerMove(e) {
        if (!this.dragCard) return;

        const pointer = this._getPointer(e);

        if (!this.isDragging) {
            const dx = Math.abs(pointer.x - this.pointerStartX);
            const dy = Math.abs(pointer.y - this.pointerStartY);
            if (dx < this.dragThreshold && dy < this.dragThreshold) return;
            this._startDrag();
        }

        e.preventDefault();

        // Move ghost directly (no animation)
        this.ghost.style.left = (pointer.x - this.offsetX) + 'px';
        this.ghost.style.top = (pointer.y - this.offsetY) + 'px';

        // Find target card under pointer
        this.ghost.style.pointerEvents = 'none';
        const el = document.elementFromPoint(pointer.x, pointer.y);
        this.ghost.style.pointerEvents = '';

        const targetCard = el ? el.closest('.project-card') : null;

        if (targetCard && targetCard !== this.placeholder && this.grid.contains(targetCard) && !this.swapCooldown) {
            this._swapWithTarget(targetCard, pointer);
        }
    }

    _swapWithTarget(targetCard, pointer) {
        this.swapCooldown = true;

        const targetRect = targetCard.getBoundingClientRect();
        const targetCenterX = targetRect.left + targetRect.width / 2;
        const targetCenterY = targetRect.top + targetRect.height / 2;

        const afterTarget = (pointer.y > targetCenterY) ||
            (Math.abs(pointer.y - targetCenterY) < targetRect.height * 0.25 && pointer.x > targetCenterX);

        // Snapshot ALL card positions before DOM change
        const allCards = Array.from(this.grid.querySelectorAll('.project-card'));
        const snapshots = new Map();
        allCards.forEach(c => snapshots.set(c, c.getBoundingClientRect()));

        // Move placeholder in DOM
        if (afterTarget) {
            targetCard.after(this.placeholder);
        } else {
            targetCard.before(this.placeholder);
        }

        // FLIP animate using CSS transitions only (no GSAP x/y)
        allCards.forEach(c => {
            if (c === this.placeholder) return;

            const oldRect = snapshots.get(c);
            const newRect = c.getBoundingClientRect();
            if (!oldRect) return;

            const dx = oldRect.left - newRect.left;
            const dy = oldRect.top - newRect.top;

            if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
                // Jump to old position
                c.style.transition = 'none';
                c.style.transform = `translate(${dx}px, ${dy}px)`;

                // Force reflow so the browser registers the "from" position
                c.offsetHeight; // eslint-disable-line

                // Animate to new position
                c.style.transition = 'transform 0.3s cubic-bezier(0.25, 0.1, 0.25, 1)';
                c.style.transform = 'translate(0, 0)';
            }
        });

        // Cooldown to prevent rapid swaps
        setTimeout(() => {
            this.swapCooldown = false;
        }, 250);
    }

    _startDrag() {
        this.isDragging = true;
        window._dragGridActive = true;
        this.grid.classList.add('dragging-active');

        const card = this.dragCard;

        // Clear any tilt transform BEFORE measuring, so getBoundingClientRect
        // returns true card size (not the larger axis-aligned box of a rotated card)
        card.style.transition = 'none';
        card.style.transform = '';

        const rect = card.getBoundingClientRect();
        const cardWidth = rect.width;
        const cardHeight = rect.height;

        // Create ghost (fixed position, out of flow)
        this.ghost = card.cloneNode(true);
        this.ghost.classList.add('drag-ghost');
        this.ghost.style.cssText = `
            position: fixed;
            left: ${rect.left}px;
            top: ${rect.top}px;
            width: ${cardWidth}px;
            height: ${cardHeight}px;
            z-index: 10000;
            pointer-events: none;
            margin: 0;
            border-radius: 24px;
            overflow: hidden;
            opacity: 0.95;
            cursor: grabbing;
            box-shadow: 0 25px 60px rgba(0,0,0,0.3);
            transform: scale(1.04);
            transition: box-shadow 0.3s ease, transform 0.3s ease;
        `;
        document.body.appendChild(this.ghost);

        // Turn original into placeholder — LOCK its exact grid dimensions
        card.classList.add('drag-placeholder');
        card.style.width = cardWidth + 'px';
        card.style.height = cardHeight + 'px';
        this.placeholder = card;

        document.body.style.cursor = 'grabbing';
        document.body.style.userSelect = 'none';
    }

    _onPointerUp() {
        if (!this.dragCard) return;

        if (this.isDragging) {
            this._finishDrag();
        } else {
            this.dragCard = null;
        }
    }

    _finishDrag() {
        const ghost = this.ghost;
        const placeholder = this.placeholder;
        const placeholderRect = placeholder.getBoundingClientRect();

        // Animate ghost into the placeholder slot
        ghost.style.transition = 'left 0.3s cubic-bezier(0.25, 0.1, 0.25, 1), top 0.3s cubic-bezier(0.25, 0.1, 0.25, 1), transform 0.3s ease, box-shadow 0.3s ease, opacity 0.3s ease';
        ghost.style.left = placeholderRect.left + 'px';
        ghost.style.top = placeholderRect.top + 'px';
        ghost.style.transform = 'scale(1)';
        ghost.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)';
        ghost.style.opacity = '1';

        setTimeout(() => {
            if (ghost.parentNode) ghost.parentNode.removeChild(ghost);
            this._restoreCards(placeholder);
            this._cleanup();
        }, 320);
    }

    _cancelDrag() {
        if (!this.isDragging) return;

        const ghost = this.ghost;
        const placeholder = this.placeholder;
        const targetRect = placeholder.getBoundingClientRect();

        if (ghost) {
            ghost.style.transition = 'left 0.3s ease, top 0.3s ease, transform 0.3s ease, opacity 0.3s ease';
            ghost.style.left = targetRect.left + 'px';
            ghost.style.top = targetRect.top + 'px';
            ghost.style.transform = 'scale(1)';
            ghost.style.opacity = '1';

            setTimeout(() => {
                if (ghost.parentNode) ghost.parentNode.removeChild(ghost);
                this._restoreCards(placeholder);
                this._cleanup();
            }, 320);
        } else {
            this._restoreCards(placeholder);
            this._cleanup();
        }
    }

    _restoreCards(placeholder) {
        // Restore placeholder
        placeholder.classList.remove('drag-placeholder');
        placeholder.style.width = '';
        placeholder.style.height = '';

        // Clean all cards — clear any FLIP residue
        const allCards = Array.from(this.grid.querySelectorAll('.project-card'));
        allCards.forEach(card => {
            card.style.transform = '';
            card.style.transition = 'box-shadow 0.3s ease';
            card.style.cursor = 'grab';
        });
    }

    _cleanup() {
        this.isDragging = false;
        this.swapCooldown = false;
        this.ghost = null;
        this.placeholder = null;
        this.dragCard = null;
        this.grid.classList.remove('dragging-active');
        document.body.style.cursor = '';
        document.body.style.userSelect = '';

        // Delay clearing drag flag so tilt doesn't fire immediately
        setTimeout(() => {
            window._dragGridActive = false;
        }, 100);
    }
}

// Auto-initialize
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        new DragGrid('.projects-grid');
    }, 600);
});
