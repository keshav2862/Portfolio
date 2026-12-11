// ===== Project Category Filter =====
const filterTabs = document.querySelectorAll('.filter-tab');
const projectCards = document.querySelectorAll('#projectsGrid .project-card');
const projectsFooter = document.getElementById('projectsFooter');
const showAllBtn = document.getElementById('showAllProjectsBtn');

function applyProjectFilter(filter) {
    filterTabs.forEach((tab) => {
        const isActive = tab.dataset.filter === filter;
        tab.classList.toggle('active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
    });

    projectCards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        const visible = filter === 'all' || categories.includes(filter);
        card.classList.toggle('hidden', !visible);
    });

    if (projectsFooter) {
        projectsFooter.style.display = filter === 'featured' ? 'block' : 'none';
    }
}

filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => applyProjectFilter(tab.dataset.filter));
});

if (showAllBtn) {
    showAllBtn.addEventListener('click', () => applyProjectFilter('all'));
}

// Default to Featured so the page stays uncluttered on first load
applyProjectFilter('featured');

// ===== Subtle Active Nav Highlight on Scroll =====
const navLinks = document.querySelectorAll('.nav-link');
const trackedSections = Array.from(navLinks)
    .map((link) => {
        const id = link.getAttribute('href')?.slice(1);
        const el = id ? document.getElementById(id) : null;
        return el ? { link, el } : null;
    })
    .filter(Boolean);

function updateActiveNav() {
    const scrollY = window.scrollY + 120;
    let activeLink = null;

    for (const item of trackedSections) {
        if (scrollY >= item.el.offsetTop) {
            activeLink = item.link;
        }
    }

    navLinks.forEach((link) => {
        link.classList.toggle('active', link === activeLink);
    });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();
