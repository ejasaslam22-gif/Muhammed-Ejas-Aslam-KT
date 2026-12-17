/**
 * ============================================================================
 * EJAS PORTFOLIO — INTERACTIVE CONTROLLER
 * ============================================================================
 */

(function () {
  'use strict';

  const config = window.PORTFOLIO_CONFIG || { profile: {}, projects: [] };
  const projects = Array.isArray(config.projects) ? config.projects : [];

  // DOM References
  const header = document.getElementById('siteHeader');
  const scrollProgress = document.getElementById('scrollProgress');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  const navLinks = document.querySelectorAll('.nav-link');

  const worksGrid = document.getElementById('worksGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');

  // Cinema Modal Elements
  const cinemaModal = document.getElementById('cinemaModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');
  const modalMediaStage = document.getElementById('modalMediaStage');
  const modalCategory = document.getElementById('modalCategory');
  const modalYear = document.getElementById('modalYear');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalTools = document.getElementById('modalTools');
  const modalPrev = document.getElementById('modalPrev');
  const modalNext = document.getElementById('modalNext');

  // Skills Interactive Showcase Data
  const SKILLS_DATA = [
    {
      num: '01',
      badge: 'PRIMARY SPECIALITY',
      title: 'Video Editing',
      desc: 'Precision timeline assembly, rhythmic pacing, J/L-cuts, sound-driven transitions, and narrative flow that keeps viewers locked in from the opening second.',
      tags: ['Narrative Pacing', 'Sound Sync', 'Reels & Short Film'],
      svg: `
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="14" y="28" width="92" height="14" rx="3" stroke="rgba(255,255,255,0.28)" stroke-width="1.5"/>
          <rect x="18" y="31" width="38" height="8" rx="2" fill="#D99B4E" fill-opacity="0.85"/>
          <rect x="60" y="31" width="42" height="8" rx="2" fill="rgba(255,255,255,0.2)"/>
          <rect x="14" y="52" width="92" height="14" rx="3" stroke="rgba(255,255,255,0.28)" stroke-width="1.5"/>
          <rect x="26" y="55" width="48" height="8" rx="2" fill="rgba(153,153,255,0.65)"/>
          <rect x="14" y="76" width="92" height="14" rx="3" stroke="rgba(255,255,255,0.28)" stroke-width="1.5"/>
          <path d="M20 83H35L40 79L45 87L51 81L57 85L63 83H98" stroke="#D99B4E" stroke-width="1.6" stroke-linecap="round"/>
          <line x1="58" y1="16" x2="58" y2="104" stroke="#F4F4F0" stroke-width="1.5"/>
          <polygon points="54,16 62,16 58,23" fill="#F4F4F0"/>
        </svg>
      `
    },
    {
      num: '02',
      badge: 'MOOD & ATMOSPHERE',
      title: 'Cinematic Color Grading',
      desc: 'Balancing skin tones, sculpting shadow depth, and designing custom filmic color palettes that elevate digital footage into evocative cinema.',
      tags: ['Lumetri Scopes', 'Skin Tone Balance', 'Filmic LUTs'],
      svg: `
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="60" cy="60" r="40" stroke="rgba(255,255,255,0.25)" stroke-width="1.5"/>
          <circle cx="60" cy="60" r="24" stroke="rgba(255,255,255,0.16)" stroke-dasharray="3 4" stroke-width="1.2"/>
          <path d="M60 20A40 40 0 0 1 95 80" stroke="#D99B4E" stroke-width="3" stroke-linecap="round"/>
          <path d="M25 80A40 40 0 0 1 60 20" stroke="#9999FF" stroke-width="3" stroke-linecap="round"/>
          <path d="M95 80A40 40 0 0 1 25 80" stroke="#4FB8A8" stroke-width="3" stroke-linecap="round"/>
          <circle cx="68" cy="52" r="4" fill="#D99B4E"/>
          <line x1="60" y1="60" x2="68" y2="52" stroke="#F4F4F0" stroke-width="1.5"/>
        </svg>
      `
    },
    {
      num: '03',
      badge: 'VISUAL IDENTITY',
      title: 'Graphic Design',
      desc: 'Minimalist posters, key art, thumbnails, and editorial typography crafted with Swiss grid discipline, bold contrast, and intentional negative space.',
      tags: ['Poster Art', 'Typography', 'Visual Hierarchy'],
      svg: `
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="24" y="18" width="72" height="84" rx="4" stroke="rgba(255,255,255,0.35)" stroke-width="1.5"/>
          <line x1="24" y1="42" x2="96" y2="42" stroke="rgba(255,255,255,0.18)" stroke-width="1"/>
          <line x1="60" y1="42" x2="60" y2="102" stroke="rgba(255,255,255,0.18)" stroke-width="1"/>
          <circle cx="42" cy="70" r="11" stroke="#D99B4E" stroke-width="1.8"/>
          <rect x="68" y="54" width="20" height="36" rx="2" fill="rgba(255,255,255,0.14)"/>
          <line x1="32" y1="30" x2="76" y2="30" stroke="#F4F4F0" stroke-width="2.5" stroke-linecap="round"/>
        </svg>
      `
    },
    {
      num: '04',
      badge: 'NARRATIVE ARC',
      title: 'Visual Storytelling',
      desc: 'Seeing beyond individual clips to shape an emotional journey—combining shot selection, pacing dynamics, and visual contrast that resonates.',
      tags: ['Story Arc', 'Shot Sequencing', 'Emotional Flow'],
      svg: `
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="14" y="34" width="92" height="52" rx="3" stroke="rgba(255,255,255,0.32)" stroke-width="1.5"/>
          <line x1="14" y1="43" x2="106" y2="43" stroke="rgba(255,255,255,0.14)"/>
          <line x1="14" y1="77" x2="106" y2="77" stroke="rgba(255,255,255,0.14)"/>
          <path d="M24 68C36 68 42 50 56 50C70 50 76 66 96 54" stroke="#D99B4E" stroke-width="2" stroke-linecap="round"/>
          <circle cx="56" cy="50" r="3.5" fill="#F4F4F0"/>
          <circle cx="96" cy="54" r="3.5" fill="#D99B4E"/>
        </svg>
      `
    },
    {
      num: '05',
      badge: 'KINETIC DESIGN',
      title: 'Motion Graphics',
      desc: 'Fluid After Effects keyframe curves, clean kinetic typography, title sequences, and bespoke graphic overlays that elevate every edit.',
      tags: ['After Effects', 'Kinetic Type', 'Smooth Easing'],
      svg: `
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 88C46 88 42 32 100 32" stroke="#9999FF" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="20" y1="88" x2="54" y2="88" stroke="rgba(255,255,255,0.3)" stroke-dasharray="3 3"/>
          <line x1="66" y1="32" x2="100" y2="32" stroke="rgba(255,255,255,0.3)" stroke-dasharray="3 3"/>
          <rect x="16" y="84" width="8" height="8" transform="rotate(45 20 88)" fill="#D99B4E"/>
          <rect x="96" y="28" width="8" height="8" transform="rotate(45 100 32)" fill="#F4F4F0"/>
          <circle cx="54" cy="88" r="3" fill="rgba(255,255,255,0.7)"/>
          <circle cx="66" cy="32" r="3" fill="rgba(255,255,255,0.7)"/>
        </svg>
      `
    }
  ];

  let activeFilter = 'All';
  let currentFilteredList = [...projects];
  let currentModalIndex = 0;

  /* --------------------------------------------------------------------------
     1. Scroll Progress, Header Blur & Active Section Highlighting
  -------------------------------------------------------------------------- */
  function handleScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    }

    if (header) {
      header.classList.toggle('is-scrolled', scrollTop > 36);
    }

    // Active section nav highlight
    const sections = document.querySelectorAll('main section[id]');
    let currentId = '';
    sections.forEach((section) => {
      const top = section.offsetTop - 160;
      if (scrollTop >= top) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute('href').replace('#', '');
      link.classList.toggle('is-active', href === currentId);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* --------------------------------------------------------------------------
     2. Mobile Navigation Drawer
  -------------------------------------------------------------------------- */
  function setDrawerOpen(isOpen) {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.toggle('is-open', isOpen);
    menuToggle.classList.toggle('is-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.contains('is-open');
      setDrawerOpen(!isOpen);
    });
  }

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  /* --------------------------------------------------------------------------
     3. Reveal-on-Scroll Observer
  -------------------------------------------------------------------------- */
  const revealItems = document.querySelectorAll('.reveal-item');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  /* --------------------------------------------------------------------------
     4. Skills Interactive Dial Showcase
  -------------------------------------------------------------------------- */
  const skillButtons = document.querySelectorAll('.skill-list-item');
  const skillCounter = document.getElementById('skillCounter');
  const skillBadge = document.getElementById('skillBadge');
  const skillActiveTitle = document.getElementById('skillActiveTitle');
  const skillActiveDesc = document.getElementById('skillActiveDesc');
  const skillTags = document.getElementById('skillTags');
  const dialCoreVisual = document.getElementById('dialCoreVisual');

  function activateSkill(index) {
    const item = SKILLS_DATA[index];
    if (!item) return;

    skillButtons.forEach((btn, idx) => {
      const active = idx === index;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    if (skillCounter) {
      skillCounter.querySelector('.counter-current').textContent = item.num;
    }
    if (skillBadge) skillBadge.textContent = item.badge;
    if (skillActiveTitle) skillActiveTitle.textContent = item.title;
    if (skillActiveDesc) skillActiveDesc.textContent = item.desc;
    if (skillTags) {
      skillTags.innerHTML = item.tags.map((t) => `<span>${t}</span>`).join('');
    }
    if (dialCoreVisual) {
      dialCoreVisual.style.transform = 'scale(0.94)';
      dialCoreVisual.innerHTML = item.svg;
      requestAnimationFrame(() => {
        dialCoreVisual.style.transform = 'scale(1)';
      });
    }
  }

  skillButtons.forEach((btn) => {
    const idx = Number(btn.dataset.skillIndex);
    btn.addEventListener('click', () => activateSkill(idx));
    btn.addEventListener('mouseenter', () => activateSkill(idx));
  });

  activateSkill(0);

  /* --------------------------------------------------------------------------
     5. Portfolio Rendering, Filtering & Cinema Lightbox Modal
  -------------------------------------------------------------------------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderProjects(category) {
    if (!worksGrid) return;
    activeFilter = category;
    currentFilteredList =
      category === 'All' ? [...projects] : projects.filter((p) => p.category === category);

    worksGrid.innerHTML = '';

    currentFilteredList.forEach((project, idx) => {
      const card = document.createElement('article');
      const layoutClass =
        category === 'All'
          ? project.layout === 'wide'
            ? 'layout-wide'
            : 'layout-standard'
          : 'layout-wide';

      card.className = `work-card ${layoutClass}`;
      card.style.animationDelay = `${idx * 65}ms`;
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Open ${project.title}`);

      const actionLabel = project.videoUrl ? 'PLAY FILM' : 'VIEW PROJECT';
      const iconGlyph = project.videoUrl ? '▶' : '↗';

      card.innerHTML = `
        <div class="work-thumb-wrap">
          <img
            src="${escapeHtml(project.thumbnail)}"
            alt="${escapeHtml(project.title)}"
            class="work-thumb-img"
            loading="lazy"
          />
          <div class="work-overlay">
            <div class="work-overlay-top">
              <span class="work-cat-pill">${escapeHtml(project.category)}</span>
              <span class="work-duration">${escapeHtml(project.duration || project.year)}</span>
            </div>
            <div class="work-overlay-bottom">
              <span class="work-cta-label">${actionLabel}</span>
              <span class="work-play-circle" aria-hidden="true">${iconGlyph}</span>
            </div>
          </div>
        </div>
        <div class="work-caption">
          <h3 class="work-title">${escapeHtml(project.title)}</h3>
          <span class="work-year">${escapeHtml(project.year)}</span>
        </div>
      `;

      card.addEventListener('click', () => openModal(idx));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openModal(idx);
        }
      });

      worksGrid.appendChild(card);
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      renderProjects(btn.dataset.filter || 'All');
    });
  });

  renderProjects('All');

  /* Video URL Embed Helper (Supports Local MP4/WebM, YouTube, Vimeo, or Image) */
  function buildMediaElement(project) {
    const url = (project.videoUrl || '').trim();
    if (!url) {
      return `<img src="${escapeHtml(project.thumbnail)}" alt="${escapeHtml(project.title)}" />`;
    }

    // YouTube
    const ytMatch = url.match(
      /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
    );
    if (ytMatch) {
      return `<iframe src="https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0" title="${escapeHtml(
        project.title
      )}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
    }

    // Vimeo
    const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
    if (vimeoMatch) {
      return `<iframe src="https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1" title="${escapeHtml(
        project.title
      )}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
    }

    // Local / Direct Video File
    return `<video controls autoplay playsinline poster="${escapeHtml(project.thumbnail)}">
      <source src="${escapeHtml(url)}" />
      Your browser does not support video playback.
    </video>`;
  }

  function renderModalProject(index) {
    if (!currentFilteredList.length) return;
    currentModalIndex = (index + currentFilteredList.length) % currentFilteredList.length;
    const project = currentFilteredList[currentModalIndex];

    modalCategory.textContent = project.category.toUpperCase();
    modalYear.textContent = `${project.year}${project.duration ? ' · ' + project.duration : ''}`;
    modalTitle.textContent = project.title;
    modalDesc.textContent = project.summary || '';
    modalTools.innerHTML = (project.tools || [])
      .map((tool) => `<span>${escapeHtml(tool)}</span>`)
      .join('');
    modalMediaStage.innerHTML = buildMediaElement(project);
  }

  function openModal(index) {
    if (!cinemaModal) return;
    renderModalProject(index);
    cinemaModal.classList.add('is-open');
    cinemaModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!cinemaModal) return;
    cinemaModal.classList.remove('is-open');
    cinemaModal.setAttribute('aria-hidden', 'true');
    modalMediaStage.innerHTML = '';
    document.body.style.overflow = '';
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
  if (modalPrev) modalPrev.addEventListener('click', () => renderModalProject(currentModalIndex - 1));
  if (modalNext) modalNext.addEventListener('click', () => renderModalProject(currentModalIndex + 1));

  document.addEventListener('keydown', (e) => {
    if (!cinemaModal || !cinemaModal.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') renderModalProject(currentModalIndex - 1);
    if (e.key === 'ArrowRight') renderModalProject(currentModalIndex + 1);
  });

  /* --------------------------------------------------------------------------
     6. Contact Details Hydrate, Copy Email & Inquiry Form
  -------------------------------------------------------------------------- */
  const profile = config.profile || {};
  const displayEmail = document.getElementById('displayEmail');
  const mailtoLink = document.getElementById('mailtoLink');
  const displayInstagram = document.getElementById('displayInstagram');
  const instagramCard = document.getElementById('instagramCard');
  const displayBehance = document.getElementById('displayBehance');
  const behanceCard = document.getElementById('behanceCard');

  if (profile.email && displayEmail) displayEmail.textContent = profile.email;
  if (profile.email && mailtoLink) mailtoLink.href = `mailto:${profile.email}`;
  if (profile.instagramHandle && displayInstagram) displayInstagram.textContent = profile.instagramHandle;
  if (profile.instagramUrl && instagramCard) instagramCard.href = profile.instagramUrl;
  if (profile.behanceHandle && displayBehance) displayBehance.textContent = profile.behanceHandle;
  if (profile.behanceUrl && behanceCard) behanceCard.href = profile.behanceUrl;

  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2800);
  }

  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = profile.email || 'ejas.aslam@example.com';
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Email copied: ${email}`);
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  }

  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('clientName').value.trim();
      const email = document.getElementById('clientEmail').value.trim();
      const category = document.getElementById('projectType').value;
      const message = document.getElementById('projectMessage').value.trim();

      if (!name || !email || !message) {
        formStatus.textContent = 'Please complete all required fields.';
        return;
      }

      const subject = encodeURIComponent(`[Portfolio Inquiry] ${category} — ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nProject Type: ${category}\n\n${message}`);
      const targetEmail = profile.email || 'ejas.aslam@example.com';

      formStatus.textContent = 'Inquiry prepared! Opening your mail client...';
      showToast('Thank you! Launching mail client with your brief.');
      window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
      contactForm.reset();
    });
  }

  /* --------------------------------------------------------------------------
     7. Live Kerala IST Clock & Footer Year
  -------------------------------------------------------------------------- */
  const footerClock = document.getElementById('footerClock');
  const mobileTime = document.getElementById('mobileTime');
  const footerYear = document.getElementById('footerYear');

  if (footerYear) {
    footerYear.textContent = String(new Date().getFullYear());
  }

  function updateISTClock() {
    try {
      const timeStr = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }).format(new Date());
      const formatted = `${timeStr.toUpperCase()} IST`;
      if (footerClock) footerClock.textContent = formatted;
      if (mobileTime) mobileTime.textContent = formatted;
    } catch {
      if (footerClock) footerClock.textContent = 'KERALA, IST';
    }
  }

  updateISTClock();
  setInterval(updateISTClock, 30000);
})();
