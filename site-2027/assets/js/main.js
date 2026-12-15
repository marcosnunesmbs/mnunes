import { certifications } from './certifications.js';
import { skills } from './skills.js';
import { projects } from './projects.js';
import { experience, education, publications } from './experience.js';

import { initMotion } from './motion.js';

function resolveAssetPath(path) {
    return path.replace('./assets/img/', './img/');
}

/** Skill groups, mirroring the resume. Icons are looked up in skills.js by name. */
const skillGroups = [
    { scene: 'chip', title: 'AI & LLMs', items: ['AI Agents', 'MCP Servers', 'Google ADK', 'Agno', 'LangChain', 'Gemini API', 'OpenAI SDK', 'Anthropic API', 'GitHub Copilot'] },
    { scene: 'server', title: 'Backend', items: ['Node.js', 'NestJS', 'TypeScript', 'Python', 'FastAPI', 'PHP', 'Laravel', 'WordPress'] },
    { scene: 'browser', title: 'Frontend', items: ['React / PWA', 'Angular', 'Vue.js', 'JavaScript', 'HTML5', 'CSS3'] },
    { scene: 'cloud', title: 'Cloud & DevOps', items: ['Azure', 'Google Cloud', 'AWS S3', 'Docker', 'Kubernetes', 'Coolify', 'Traefik', 'Nginx', 'Linux', 'CI/CD', 'Git'] },
    { scene: 'database', title: 'Data', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'BullMQ', 'Prisma'] }
];

const skillAliases = {
    'mcp servers': 'mcp server',
    'langchain': 'langchain',
    'anthropic api': 'anthropic',
    'github copilot': 'github copilot',
    'react / pwa': 'react',
    'azure': 'azure cloud'
};

const skillIndex = new Map(skills.map(s => [s.name.toLowerCase(), s]));

const escapeAttr = (s) => String(s).replace(/"/g, '&quot;');

document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    renderStats();
    renderExperience();
    renderProjects();
    renderSkills();
    renderCertifications();
    renderEducation();
    renderPublications();
    initScrollAnimations();
    initNavbar();
    initMotion();
    initMobileMenu();
    initActiveNav();
    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
});

/* ===== Stats ===== */
function renderStats() {
    const projEl = document.getElementById('stat-projects');
    const certEl = document.getElementById('stat-certifications');
    if (projEl) projEl.textContent = projects.length;
    if (certEl) certEl.textContent = certifications.length;
}

/* ===== Experience ===== */
function renderExperience() {
    const container = document.getElementById('experience-container');
    if (!container) return;

    container.innerHTML = experience.map(job => `
        <article class="job animate-on-scroll${job.current ? ' current' : ''}">
            <div class="job-head">
                <h3 class="job-title">${job.title}</h3>
                <span class="job-date">${job.date}</span>
            </div>
            ${job.company ? `<p class="job-company">${job.company}</p>` : ''}
            ${job.roles ? `<p class="job-roles">${job.roles}</p>` : ''}
            ${job.summary ? `<p class="job-summary">${job.summary}</p>` : ''}
            <ul>${job.bullets.map(b => `<li>${b}</li>`).join('')}</ul>
            ${job.tags ? `<div class="job-tags">${job.tags.map(t => `<span class="chip chip-sm">${t}</span>`).join('')}</div>` : ''}
        </article>
    `).join('');
}

/* ===== Skills ===== */
function isDarkColor(hex) {
    const m = /^#?([0-9a-f]{6})$/i.exec(hex || '');
    if (!m) return false;
    const n = parseInt(m[1], 16);
    const lum = (0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255;
    return lum < 0.3;
}

function skillIcon(name) {
    const key = name.toLowerCase();
    const skill = skillIndex.get(skillAliases[key] || key);
    if (!skill?.image || skill.image.startsWith('http')) return '';

    const imgSrc = resolveAssetPath(skill.image);
    const isSvg = imgSrc.endsWith('.svg');

    if (isSvg && skill.brandColor) {
        const darkClass = (skill.darkInvert || isDarkColor(skill.brandColor)) ? ' skill-icon-dark-invert' : '';
        return `<span class="skill-icon${darkClass}" data-icon="${imgSrc.split("/").pop()}" style="--brand-color: ${skill.brandColor}" aria-hidden="true"></span>`;
    }
    return `<img src="${imgSrc}" alt="" width="16" height="16" loading="lazy">`;
}

function illustration(scene) {
    return `<div class="illustration" data-scene="${scene}" aria-hidden="true">
        <img src="./img/scenes/${scene}.webp" loading="lazy" alt="">
        <canvas></canvas>
    </div>`;
}

function renderSkills() {
    const container = document.getElementById('skills-container');
    if (!container) return;

    container.innerHTML = skillGroups.map(group => `
        <div class="skill-group">
            ${illustration(group.scene)}
            <div class="skill-copy">
                <h3>${group.title}</h3>
                <div class="stack-list">
                    ${group.items.map((name, i) => `<span class="chip" style="--order:${i}">${skillIcon(name)}${name}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');
}

/* ===== Projects ===== */
function projectCard(project) {
    const imgSrc = resolveAssetPath(project.imgSrc);
    return `
        <article class="project-card${project.featured ? ' featured' : ''}">
            ${illustration(project.scene)}
            <div class="project-copy">
                <div class="project-heading">
                    <img src="${imgSrc}" alt="${escapeAttr(project.alt)}" width="48" height="48" loading="lazy" class="project-logo">
                    <div>
                        <p class="project-tag">${project.tag}</p>
                        <h3 class="project-name">${project.name}</h3>
                    </div>
                </div>
                <p class="project-desc">${project.description}</p>
                ${project.stack ? `<p class="project-stack">${project.stack}</p>` : ''}
                <a href="${project.url}" target="_blank" rel="noopener noreferrer" class="project-link" aria-label="View ${escapeAttr(project.name)}">
                    View project
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="w-4 h-4" aria-hidden="true"><path fill-rule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clip-rule="evenodd"/></svg>
                </a>
            </div>
        </article>
    `;
}

function renderProjects() {
    const container = document.getElementById('projects-container');
    container.innerHTML = projects.map(projectCard).join('');
}

/* ===== Certifications ===== */
function renderCertifications() {
    const container = document.getElementById('certifications-container');
    if (!container) return;

    container.innerHTML = certifications.map(cert => `
        <div class="cert-item${cert.featured ? ' cert-featured' : ''}">
            <div class="medal">
                <img src="${resolveAssetPath(cert.imgSrc)}" alt="${escapeAttr(cert.alt)}" width="${cert.width}" height="${cert.height}" loading="lazy">
            </div>
            <div class="cert-copy">
                <h3 class="cert-name">${cert.name}</h3>
                ${cert.issuer ? `<p class="cert-issuer">${cert.issuer}</p>` : ''}
            </div>
        </div>
    `).join('');
}

/* ===== Education ===== */
function renderEducation() {
    const container = document.getElementById('education-container');
    if (!container) return;

    container.innerHTML = education.map(e => `
        <div class="edu-item animate-on-scroll">
            <p class="edu-title">${e.title}</p>
            <p class="edu-meta">${e.meta}</p>
        </div>
    `).join('');
}

/* ===== Publications ===== */
function renderPublications() {
    const container = document.getElementById('publications-container');
    if (!container) return;

    container.innerHTML = publications.map(p => `
        <li class="pub animate-on-scroll">
            ${p.text ? p.text : `<em>${p.title}</em> <span class="venue">— ${p.venue}</span>`}
        </li>
    `).join('');
}

/* ===== Scroll Animations ===== */
function initScrollAnimations() {
    const items = document.querySelectorAll('.animate-on-scroll');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        items.forEach(el => el.classList.add('animate-in'));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    items.forEach(el => observer.observe(el));
}

/* ===== Theme Toggle ===== */
function initThemeToggle() {
    const btn = document.getElementById('theme-toggle');
    const iconMoon = document.getElementById('icon-moon');
    const iconSun = document.getElementById('icon-sun');
    if (!btn) return;

    const updateIcon = (light) => {
        if (iconMoon && iconSun) {
            iconMoon.classList.toggle('hidden', light);
            iconSun.classList.toggle('hidden', !light);
        }
    };

    updateIcon(document.documentElement.classList.contains('light'));

    btn.addEventListener('click', () => {
        const light = document.documentElement.classList.toggle('light');
        try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch (e) { /* ignore */ }
        updateIcon(light);
    });
}

/* ===== Navbar Scroll Effect ===== */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    const onScroll = () => navbar.classList.toggle('navbar-scrolled', window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

/* ===== Active nav link ===== */
function initActiveNav() {
    const links = document.querySelectorAll('.nav-link[href^="#"]');
    if (!links.length || !('IntersectionObserver' in window)) return;

    const map = new Map([...links].map(l => [l.getAttribute('href').slice(1), l]));
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                links.forEach(l => l.classList.remove('active'));
                const link = map.get(entry.target.id);
                if (link) link.classList.add('active');
            }
        });
    }, { rootMargin: '-45% 0px -50% 0px' });

    map.forEach((_, id) => {
        const section = document.getElementById(id);
        if (section) observer.observe(section);
    });
}

/* ===== Mobile Menu ===== */
function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    const iconOpen = document.getElementById('menu-icon-open');
    const iconClose = document.getElementById('menu-icon-close');
    if (!btn || !menu) return;

    const setOpen = (open) => {
        menu.classList.toggle('hidden', !open);
        if (iconOpen) iconOpen.classList.toggle('hidden', open);
        if (iconClose) iconClose.classList.toggle('hidden', !open);
        btn.setAttribute('aria-expanded', String(open));
    };

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !menu.classList.contains('hidden')) {
            setOpen(false);
            btn.focus();
        }
    });
    btn.addEventListener('click', () => setOpen(menu.classList.contains('hidden')));
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setOpen(false)));
}
