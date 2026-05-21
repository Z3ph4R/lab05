// js/main.js
document.addEventListener('DOMContentLoaded', init);

function init() {
    initActiveNav();
    initMobileMenu();
    initThemeToggle();
    initBackToTop();
    initFooterYear();
    initTableFilters();
}

// ====================== АКТИВНА НАВІГАЦІЯ (ВИПРАВЛЕНО) ======================
function initActiveNav() {
    const currentPath = window.location.pathname.toLowerCase();
    
    document.querySelectorAll('.nav-list a').forEach(link => {
        const linkHref = link.getAttribute('href').toLowerCase();
        
        // Прибираємо підсвічування з усіх посилань
        link.classList.remove('active');
        
        // Логіка визначення активної сторінки
        if (
            (currentPath.includes('index.html') && linkHref.includes('index.html')) ||
            (currentPath.includes('about.html') && linkHref.includes('about.html')) ||
            (currentPath.includes('catalog.html') && linkHref.includes('catalog.html')) ||
            (currentPath.includes('contact.html') && linkHref.includes('contact.html')) ||
            // Для кореневої сторінки
            (currentPath.endsWith('/') && linkHref.includes('index.html'))
        ) {
            link.classList.add('active');
        }
    });
}

// ====================== МОБІЛЬНЕ МЕНЮ ======================
function initMobileMenu() {
    const burger = document.querySelector('.burger');
    const navList = document.querySelector('.nav-list');

    if (!burger || !navList) return;

    burger.addEventListener('click', () => {
        navList.classList.toggle('active');
        burger.setAttribute('aria-expanded', navList.classList.contains('active'));
    });

    navList.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navList.classList.remove('active');
            burger.setAttribute('aria-expanded', 'false');
        });
    });
}

// ====================== ПЕРЕМИКАЧ ТЕМИ ======================
function initThemeToggle() {
    const toggleBtn = document.querySelector('.theme-toggle');
    if (!toggleBtn) return;

    const savedTheme = localStorage.getItem('siteTheme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    }

    toggleBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = current === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('siteTheme', newTheme);
    });
}

// ====================== КНОПКА "ВГОРУ" + РІК ======================
function initBackToTop() {
    const btn = document.querySelector('.back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
        btn.classList.toggle('visible', window.scrollY > 400);
    });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

function initFooterYear() {
    const yearEl = document.querySelector('.current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
}

// ====================== ФІЛЬТРАЦІЯ ТАБЛИЦІ ======================
function initTableFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const rows = document.querySelectorAll('table tbody tr');

    if (!filterBtns.length || !rows.length) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;
            rows.forEach(row => {
                const text = row.cells[0]?.textContent.toLowerCase() || '';
                row.style.display = (filter === 'all' || text.includes(filter)) ? '' : 'none';
            });
        });
    });
}