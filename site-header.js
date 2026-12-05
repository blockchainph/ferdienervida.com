/* Shared header, tabs and section motion for every page (Dec 2026). No dependencies. */
// ---------------------------------------------------------------------------
// Shared header (Dec 2026): sticky shadow, mobile menu, accessible dropdowns
// ---------------------------------------------------------------------------
(function () {
    const header = document.querySelector('.ds-header');
    if (!header) return;

    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 4);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const toggle = header.querySelector('.ds-header-toggle');
    const nav = header.querySelector('.ds-header-nav');
    if (toggle && nav) {
        toggle.addEventListener('click', () => {
            const open = nav.classList.toggle('is-open');
            toggle.setAttribute('aria-expanded', String(open));
            toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        });
    }

    const items = Array.from(header.querySelectorAll('.ds-menu > li.has-dd'));
    const setOpen = (li, open) => {
        li.classList.toggle('is-open', open);
        const trigger = li.querySelector('.ds-menu-trigger');
        if (trigger) trigger.setAttribute('aria-expanded', String(open));
    };
    const closeAll = (except) => items.forEach((li) => { if (li !== except) setOpen(li, false); });

    items.forEach((li) => {
        const trigger = li.querySelector('.ds-menu-trigger');
        const links = Array.from(li.querySelectorAll('.ds-dd a'));
        trigger.addEventListener('click', () => {
            const open = !li.classList.contains('is-open');
            closeAll(li);
            setOpen(li, open);
        });
        trigger.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown' && links.length) {
                e.preventDefault();
                e.stopPropagation();
                closeAll(li);
                setOpen(li, true);
                links[0].focus();
            }
        });
        li.addEventListener('keydown', (e) => {
            const i = links.indexOf(document.activeElement);
            if (e.key === 'Escape') {
                setOpen(li, false);
                trigger.focus();
            } else if (i > -1 && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
                e.preventDefault();
                const next = (i + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length;
                links[next].focus();
            }
        });
        // Keep hover state and aria-expanded in sync on desktop
        li.addEventListener('mouseenter', () => { if (window.matchMedia('(hover: hover) and (min-width: 1081px)').matches) trigger.setAttribute('aria-expanded', 'true'); });
        li.addEventListener('mouseleave', () => { if (window.matchMedia('(hover: hover) and (min-width: 1081px)').matches) setOpen(li, false); });
        li.addEventListener('focusout', (e) => { if (!li.contains(e.relatedTarget)) setOpen(li, false); });
    });

    document.addEventListener('click', (e) => { if (!header.contains(e.target)) closeAll(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(); });
})();

// ---------------------------------------------------------------------------
// Tabs (role="tablist"): click, arrow keys, Home/End. Without JS every panel shows.
// ---------------------------------------------------------------------------
document.querySelectorAll('[data-tabs]').forEach((root) => {
    const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
    const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')));
    if (!tabs.length || panels.some((p) => !p)) return;
    root.classList.add('js-tabs');

    const select = (index, focus) => {
        tabs.forEach((tab, i) => {
            const on = i === index;
            tab.setAttribute('aria-selected', String(on));
            tab.tabIndex = on ? 0 : -1;
            panels[i].hidden = !on;
        });
        if (focus) tabs[index].focus();
    };

    // A link to a panel (#organizations) or to a card inside one (#crypto-aml) opens that tab
    const panelForHash = () => {
        if (!location.hash) return -1;
        let target = null;
        try { target = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) { return -1; }
        return target ? panels.findIndex((p) => p === target || p.contains(target)) : -1;
    };
    const fromHash = () => {
        const i = panelForHash();
        if (i < 0) return false;
        select(i, false);
        const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (target) requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
        return true;
    };

    let start = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
    select(start > -1 ? start : 0, false);
    fromHash();
    window.addEventListener('hashchange', fromHash);

    tabs.forEach((tab, i) => {
        tab.addEventListener('click', () => select(i, false));
        tab.addEventListener('keydown', (e) => {
            let next = null;
            if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
            else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
            else if (e.key === 'Home') next = 0;
            else if (e.key === 'End') next = tabs.length - 1;
            if (next !== null) { e.preventDefault(); select(next, true); }
        });
    });
});

// ---------------------------------------------------------------------------
// Fade-up on section entry (skipped when the visitor prefers reduced motion)
// ---------------------------------------------------------------------------
(function () {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const targets = document.querySelectorAll('main > section:not(:first-child), main > div.ds-section-tight');
    if (!targets.length) return;
    document.documentElement.classList.add('ds-motion');
    const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                io.unobserve(entry.target);
            }
        });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    targets.forEach((t) => {
        if (t.getBoundingClientRect().top < window.innerHeight) t.classList.add('is-visible');
        else io.observe(t);
    });
})();
