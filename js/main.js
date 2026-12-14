/**
 * ============================================================================
 * BILINGUAL PORTFOLIO ENGINE & INTERACTIVE FEATURES
 * ============================================================================
 */
(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const STORAGE_LANG_KEY = "fs_portfolio_lang";
  const STORAGE_THEME_KEY = "fs_portfolio_theme";

  const state = {
    lang: localStorage.getItem(STORAGE_LANG_KEY) || DATA.config.defaultLang || "ar",
    theme: localStorage.getItem(STORAGE_THEME_KEY) || DATA.config.defaultTheme || "dark",
    activeFilter: "all"
  };

  // Cached DOM references
  const els = {
    html: document.documentElement,
    scrollProgress: document.getElementById("scrollProgress"),
    cursorGlow: document.getElementById("cursorGlow"),
    brandInitials: document.getElementById("brandInitials"),
    brandName: document.getElementById("brandName"),
    cmdTrigger: document.getElementById("cmdTrigger"),
    cmdHintText: document.getElementById("cmdHintText"),
    langToggle: document.getElementById("langToggle"),
    themeToggle: document.getElementById("themeToggle"),
    mobileMenuBtn: document.getElementById("mobileMenuBtn"),
    mobileDrawer: document.getElementById("mobileDrawer"),
    heroAvailability: document.getElementById("heroAvailability"),
    heroRoleBadge: document.getElementById("heroRoleBadge"),
    heroLine1: document.getElementById("heroLine1"),
    heroAccent: document.getElementById("heroAccent"),
    heroLine2: document.getElementById("heroLine2"),
    heroSubtitle: document.getElementById("heroSubtitle"),
    ctaPrimaryText: document.getElementById("ctaPrimaryText"),
    ctaSecondaryText: document.getElementById("ctaSecondaryText"),
    ctaResume: document.getElementById("ctaResume"),
    ctaResumeText: document.getElementById("ctaResumeText"),
    heroStats: document.getElementById("heroStats"),
    terminalTitle: document.getElementById("terminalTitle"),
    terminalOutput: document.getElementById("terminalOutput"),
    terminalForm: document.getElementById("terminalForm"),
    terminalInput: document.getElementById("terminalInput"),
    terminalRunBtn: document.getElementById("terminalRunBtn"),
    marqueeTrack: document.getElementById("marqueeTrack"),
    aboutTag: document.getElementById("aboutTag"),
    aboutHeading: document.getElementById("aboutHeading"),
    aboutHeadline: document.getElementById("aboutHeadline"),
    aboutParagraphs: document.getElementById("aboutParagraphs"),
    aboutHighlights: document.getElementById("aboutHighlights"),
    profileLocation: document.getElementById("profileLocation"),
    blueprintHeaderLabel: document.getElementById("blueprintHeaderLabel"),
    blueprintStatusTag: document.getElementById("blueprintStatusTag"),
    blueprintLayers: document.getElementById("blueprintLayers"),
    servicesTag: document.getElementById("servicesTag"),
    servicesHeading: document.getElementById("servicesHeading"),
    servicesGrid: document.getElementById("servicesGrid"),
    skillsTag: document.getElementById("skillsTag"),
    skillsHeading: document.getElementById("skillsHeading"),
    skillsSubheading: document.getElementById("skillsSubheading"),
    skillsBentoGrid: document.getElementById("skillsBentoGrid"),
    projectsTag: document.getElementById("projectsTag"),
    projectsHeading: document.getElementById("projectsHeading"),
    projectsSubheading: document.getElementById("projectsSubheading"),
    projectFilters: document.getElementById("projectFilters"),
    projectsGrid: document.getElementById("projectsGrid"),
    expTag: document.getElementById("expTag"),
    expHeading: document.getElementById("expHeading"),
    experienceTimeline: document.getElementById("experienceTimeline"),
    contactTag: document.getElementById("contactTag"),
    contactHeading: document.getElementById("contactHeading"),
    contactSubheading: document.getElementById("contactSubheading"),
    contactEmailDisplay: document.getElementById("contactEmailDisplay"),
    copyEmailBtn: document.getElementById("copyEmailBtn"),
    copyEmailText: document.getElementById("copyEmailText"),
    directTitle: document.getElementById("directTitle"),
    socialCards: document.getElementById("socialCards"),
    contactForm: document.getElementById("contactForm"),
    formTitle: document.getElementById("formTitle"),
    labelName: document.getElementById("labelName"),
    labelMessage: document.getElementById("labelMessage"),
    formName: document.getElementById("formName"),
    formMessage: document.getElementById("formMessage"),
    formSubmitText: document.getElementById("formSubmitText"),
    formFeedback: document.getElementById("formFeedback"),
    formNote: document.getElementById("formNote"),
    footerCopy: document.getElementById("footerCopy"),
    footerTech: document.getElementById("footerTech"),
    backTopText: document.getElementById("backTopText"),
    projectModalBackdrop: document.getElementById("projectModalBackdrop"),
    modalCloseBtn: document.getElementById("modalCloseBtn"),
    modalBody: document.getElementById("modalBody"),
    cmdModalBackdrop: document.getElementById("cmdModalBackdrop"),
    cmdSearchInput: document.getElementById("cmdSearchInput"),
    cmdDialogTitle: document.getElementById("cmdDialogTitle"),
    cmdList: document.getElementById("cmdList"),
    toast: document.getElementById("toast")
  };

  let toastTimer = null;
  let revealObserver = null;

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function showToast(message) {
    if (!els.toast) return;
    els.toast.textContent = message;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 2600);
  }

  /* ================= THEME & LANGUAGE ================= */
  function applyTheme(theme) {
    state.theme = theme;
    els.html.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_THEME_KEY, theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#09090d" : "#f5f4ef");
    }
  }

  function applyLanguage(lang) {
    state.lang = lang === "en" ? "en" : "ar";
    els.html.lang = state.lang;
    els.html.dir = state.lang === "ar" ? "rtl" : "ltr";
    localStorage.setItem(STORAGE_LANG_KEY, state.lang);

    document.querySelectorAll("[data-lang-opt]").forEach((opt) => {
      opt.classList.toggle("is-selected", opt.getAttribute("data-lang-opt") === state.lang);
    });

    renderAll();
  }

  /* ================= VECTOR ART PREVIEWS FOR PROJECTS ================= */
  function getProjectSvg(visualType, accent) {
    const palette = {
      lime: { main: "#d4ff33", sec: "#22d3ee" },
      violet: { main: "#8b5cf6", sec: "#d4ff33" },
      cyan: { main: "#22d3ee", sec: "#8b5cf6" },
      coral: { main: "#fb7185", sec: "#d4ff33" }
    }[accent] || { main: "#d4ff33", sec: "#22d3ee" };

    const visuals = {
      dashboard: `
        <svg viewBox="0 0 420 240" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="14" y="14" width="392" height="212" rx="14" fill="#131622" stroke="rgba(255,255,255,0.14)"/>
          <rect x="30" y="32" width="110" height="12" rx="6" fill="${palette.main}"/>
          <circle cx="378" cy="38" r="6" fill="#22c55e"/>
          <rect x="30" y="60" width="112" height="62" rx="10" fill="#1b1f30" stroke="rgba(255,255,255,0.08)"/>
          <rect x="154" y="60" width="112" height="62" rx="10" fill="#1b1f30" stroke="rgba(255,255,255,0.08)"/>
          <rect x="278" y="60" width="112" height="62" rx="10" fill="#1b1f30" stroke="rgba(255,255,255,0.08)"/>
          <rect x="44" y="76" width="46" height="8" rx="4" fill="#64748b"/>
          <rect x="44" y="94" width="70" height="14" rx="4" fill="${palette.main}"/>
          <rect x="168" y="76" width="52" height="8" rx="4" fill="#64748b"/>
          <rect x="168" y="94" width="66" height="14" rx="4" fill="${palette.sec}"/>
          <rect x="292" y="76" width="48" height="8" rx="4" fill="#64748b"/>
          <rect x="292" y="94" width="72" height="14" rx="4" fill="#f8fafc"/>
          <rect x="30" y="136" width="360" height="72" rx="10" fill="#171a29" stroke="rgba(255,255,255,0.08)"/>
          <path d="M46 190 L98 164 L148 176 L204 148 L258 166 L312 142 L374 156" stroke="${palette.main}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="204" cy="148" r="5" fill="${palette.sec}"/>
          <circle cx="312" cy="142" r="5" fill="${palette.main}"/>
        </svg>`,
      commerce: `
        <svg viewBox="0 0 420 240" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="14" y="14" width="392" height="212" rx="14" fill="#131622" stroke="rgba(255,255,255,0.14)"/>
          <rect x="32" y="42" width="102" height="64" rx="12" fill="#1d1b31" stroke="${palette.main}" stroke-width="1.8"/>
          <rect x="158" y="42" width="104" height="64" rx="12" fill="#1d1b31" stroke="${palette.sec}" stroke-width="1.8"/>
          <rect x="286" y="42" width="102" height="64" rx="12" fill="#1d1b31" stroke="rgba(255,255,255,0.2)"/>
          <path d="M134 74 H158 M262 74 H286" stroke="${palette.sec}" stroke-width="2.5" stroke-dasharray="4 4"/>
          <rect x="46" y="58" width="54" height="8" rx="4" fill="${palette.main}"/>
          <rect x="46" y="76" width="74" height="10" rx="5" fill="#94a3b8"/>
          <rect x="172" y="58" width="60" height="8" rx="4" fill="${palette.sec}"/>
          <rect x="172" y="76" width="72" height="10" rx="5" fill="#94a3b8"/>
          <rect x="300" y="58" width="58" height="8" rx="4" fill="#f8fafc"/>
          <rect x="300" y="76" width="68" height="10" rx="5" fill="#94a3b8"/>
          <rect x="32" y="130" width="356" height="74" rx="12" fill="#181b28" stroke="rgba(255,255,255,0.1)"/>
          <rect x="50" y="150" width="110" height="12" rx="6" fill="${palette.main}"/>
          <rect x="50" y="172" width="210" height="10" rx="5" fill="#64748b"/>
          <rect x="296" y="150" width="74" height="32" rx="8" fill="${palette.main}"/>
        </svg>`,
      canvas: `
        <svg viewBox="0 0 420 240" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="14" y="14" width="392" height="212" rx="14" fill="#101521" stroke="rgba(255,255,255,0.14)"/>
          <rect x="44" y="48" width="122" height="58" rx="12" fill="#172032" stroke="${palette.main}" stroke-width="2"/>
          <rect x="242" y="46" width="130" height="58" rx="12" fill="#172032" stroke="${palette.sec}" stroke-width="2"/>
          <rect x="144" y="142" width="136" height="58" rx="12" fill="#172032" stroke="#f8fafc" stroke-width="1.6"/>
          <path d="M166 77 C205 77, 205 75, 242 75" stroke="${palette.main}" stroke-width="2.5"/>
          <path d="M105 106 C105 148, 125 170, 144 170" stroke="${palette.sec}" stroke-width="2.5"/>
          <path d="M307 104 C307 148, 296 170, 280 170" stroke="#94a3b8" stroke-width="2.5"/>
          <polygon points="216,120 230,132 221,134 224,144 218,145 215,135 208,139" fill="${palette.main}"/>
          <rect x="62" y="70" width="84" height="10" rx="5" fill="${palette.main}"/>
          <rect x="260" y="69" width="90" height="10" rx="5" fill="${palette.sec}"/>
          <rect x="168" y="166" width="88" height="10" rx="5" fill="#f8fafc"/>
        </svg>`,
      pipeline: `
        <svg viewBox="0 0 420 240" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="14" y="14" width="392" height="212" rx="14" fill="#13141f" stroke="rgba(255,255,255,0.14)"/>
          <circle cx="76" cy="96" r="26" fill="#1d2030" stroke="${palette.main}" stroke-width="2.5"/>
          <circle cx="174" cy="96" r="26" fill="#1d2030" stroke="${palette.sec}" stroke-width="2.5"/>
          <circle cx="272" cy="96" r="26" fill="#1d2030" stroke="#22c55e" stroke-width="2.5"/>
          <circle cx="356" cy="96" r="20" fill="${palette.sec}"/>
          <path d="M102 96 H148 M200 96 H246 M298 96 H336" stroke="#94a3b8" stroke-width="2.5"/>
          <path d="M68 96 L74 102 L85 89" stroke="${palette.main}" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M166 96 L172 102 L183 89" stroke="${palette.sec}" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M264 96 L270 102 L281 89" stroke="#22c55e" stroke-width="2.8" stroke-linecap="round"/>
          <rect x="44" y="150" width="332" height="46" rx="10" fill="#1a1c2b" stroke="rgba(255,255,255,0.08)"/>
          <rect x="62" y="167" width="160" height="10" rx="5" fill="${palette.main}"/>
          <rect x="296" y="163" width="64" height="18" rx="9" fill="rgba(34,197,94,0.22)"/>
        </svg>`
    };

    return visuals[visualType] || visuals.dashboard;
  }

  function getSocialIcon(id) {
    const key = String(id || "").toLowerCase();
    const icons = {
      linkedin: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`,
      upwork: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.548-1.405-.002-2.543-1.143-2.545-2.548V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z"/></svg>`,
      whatsapp: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.32a8.188 8.188 0 0 1-1.26-4.38c.01-4.54 3.7-8.24 8.25-8.24M8.53 7.33c-.16 0-.43.06-.66.31-.22.25-.86.84-.86 2.05 0 1.21.88 2.37 1 2.54.13.16 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.51.59.19 1.13.16 1.55.1.47-.07 1.46-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.16.25-.64.8-.78.97-.14.16-.29.18-.53.06-.25-.12-1.04-.38-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.34-.76-1.84-.2-.48-.4-.42-.55-.43h-.47z"/></svg>`,
      instagram: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/></svg>`,
      facebook: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z"/></svg>`,
      github: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>`,
      x: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
      twitter: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
      email: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`
    };
    return icons[key] || `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`;
  }

  /* ================= RENDER SECTIONS ================= */
  function renderAll() {
    const lang = state.lang;
    const p = DATA.profile[lang];
    const ui = DATA.ui[lang];

    // Title & Brand
    document.title =
      lang === "ar"
        ? `${p.name} | البورتفوليو`
        : `${p.name} | Portfolio`;
    els.brandInitials.textContent = DATA.profile.initials;
    els.brandName.textContent = DATA.profile.brandName;

    // Navigation labels
    document.querySelectorAll("[data-nav]").forEach((link) => {
      const key = link.getAttribute("data-nav");
      if (ui.nav[key]) link.textContent = ui.nav[key];
    });
    els.cmdHintText.textContent = ui.nav.cmdHint;

    // Hero
    els.heroAvailability.textContent = p.availability;
    els.heroRoleBadge.textContent = p.roleBadge;
    els.heroLine1.textContent = p.heroLine1;
    els.heroAccent.textContent = p.heroAccent;
    els.heroLine2.textContent = p.heroLine2;
    els.heroSubtitle.textContent = p.heroSubtitle;
    els.ctaPrimaryText.textContent = ui.hero.ctaPrimary;
    els.ctaSecondaryText.textContent = ui.hero.ctaSecondary;
    els.ctaResumeText.textContent = ui.hero.ctaResume;
    els.ctaResume.href = DATA.config.resumeUrl || "#";

    els.heroStats.innerHTML = p.stats
      .map(
        (st) => `
        <div class="stat-item">
          <span class="stat-value">${escapeHtml(st.value)}</span>
          <span class="stat-label">${escapeHtml(st.label)}</span>
        </div>`
      )
      .join("");

    // Terminal UI strings
    els.terminalTitle.textContent = ui.hero.terminalTitle;
    els.terminalInput.placeholder = ui.hero.terminalPlaceholder;
    els.terminalRunBtn.textContent = ui.hero.terminalRun;
    resetTerminalGreeting();

    // Marquee
    const marqueeItems = DATA.marquee[lang];
    const marqueeHtml = marqueeItems
      .map(
        (item) =>
          `<span class="marquee-item">${escapeHtml(item)} <span class="marquee-sep">✦</span></span>`
      )
      .join("");
    els.marqueeTrack.innerHTML = marqueeHtml + marqueeHtml;

    // About & Services
    els.aboutTag.textContent = ui.about.tag;
    els.aboutHeading.textContent = ui.about.heading;
    els.aboutHeadline.textContent = p.aboutHeadline;
    els.aboutParagraphs.innerHTML = p.aboutParagraphs
      .map((para) => `<p>${escapeHtml(para)}</p>`)
      .join("");
    els.aboutHighlights.innerHTML = p.highlights
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");
    els.profileLocation.textContent = p.location;
    els.blueprintHeaderLabel.textContent = ui.about.blueprintTitle;
    els.blueprintStatusTag.textContent = ui.about.blueprintStatus;
    els.blueprintLayers.innerHTML = ui.about.blueprintNodes
      .map(
        (node) => `
        <div class="bp-node ${escapeHtml(node.accent)}">
          <span class="bp-step">${escapeHtml(node.step)}</span>
          <div>
            <strong>${escapeHtml(node.title)}</strong>
            <small>${escapeHtml(node.tech)}</small>
          </div>
        </div>
        ${node.connector ? `<div class="bp-connector" aria-hidden="true">${escapeHtml(node.connector)}</div>` : ""}`
      )
      .join("");

    els.servicesTag.textContent = ui.services.tag;
    els.servicesHeading.textContent = ui.services.heading;
    els.servicesGrid.innerHTML = DATA.services
      .map(
        (srv) => `
        <article class="service-card reveal is-visible">
          <span class="service-num">${escapeHtml(srv.num)}</span>
          <h4>${escapeHtml(srv[lang].title)}</h4>
          <p>${escapeHtml(srv[lang].desc)}</p>
        </article>`
      )
      .join("");

    // Skills Bento
    els.skillsTag.textContent = ui.skills.tag;
    els.skillsHeading.textContent = ui.skills.heading;
    els.skillsSubheading.textContent = ui.skills.subheading;
    els.skillsBentoGrid.innerHTML = DATA.skills
      .map(
        (cat) => `
        <article class="bento-card reveal is-visible" data-accent="${escapeHtml(cat.accent)}">
          <div class="bento-top">
            <h3 class="bento-title">${escapeHtml(cat[lang].title)}</h3>
            <span class="bento-badge">${escapeHtml(cat[lang].badge)}</span>
          </div>
          <p class="bento-subtitle">${escapeHtml(cat[lang].subtitle)}</p>
          <div class="skill-chip-list">
            ${cat.items
              .map(
                (sk) => `
              <div class="skill-chip">
                <span>${escapeHtml(sk.name)}</span>
                <span class="skill-level">${escapeHtml(sk.level)}</span>
              </div>`
              )
              .join("")}
          </div>
        </article>`
      )
      .join("");

    // Projects
    els.projectsTag.textContent = ui.projects.tag;
    els.projectsHeading.textContent = ui.projects.heading;
    els.projectsSubheading.textContent = ui.projects.subheading;
    renderProjectFilters();
    renderProjectsGrid();

    // Experience
    const ac = DATA.academic[lang];
    const set = (id, v) => (document.getElementById(id).textContent = v);
    set("acadTag", ui.academic.tag);
    set("acadHeading", ui.academic.heading);
    set("acadSchool", ac.institution);
    set("acadSummary", ac.summary);
    set("acadCourseTitle", ac.courseworkTitle);
    document.getElementById("acadCourses").innerHTML = ac.coursework.map((c) => `<li>${escapeHtml(c)}</li>`).join("");
    els.servicesGrid.parentElement.querySelectorAll("#servicesTag, #servicesHeading, #servicesGrid").forEach((e) => (e.hidden = !DATA.services.length));
    els.ctaResume.hidden = !DATA.config.resumeUrl;
    document.querySelector(".email-pill-box").hidden = !DATA.config.email;

    els.expTag.textContent = ui.experience.tag;
    els.expHeading.textContent = ui.experience.heading;
    els.experienceTimeline.innerHTML = DATA.experience
      .map(
        (exp) => `
        <article class="timeline-item reveal is-visible">
          <div class="timeline-meta">
            <span class="timeline-period">${escapeHtml(exp.period[lang])}</span>
            <span class="timeline-company">${escapeHtml(exp.company[lang])}</span>
          </div>
          ${exp.image ? `<img class="timeline-photo" src="${escapeHtml(exp.image)}" alt="${escapeHtml(exp.role[lang])}" loading="lazy" />` : ""}
          <h3 class="timeline-role">${escapeHtml(exp.role[lang])}</h3>
          <ul class="timeline-points">
            ${exp.points[lang].map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
          </ul>
        </article>`
      )
      .join("");

    // Contact
    els.contactTag.textContent = ui.contact.tag;
    els.contactHeading.textContent = ui.contact.heading;
    els.contactSubheading.textContent = ui.contact.subheading;
    els.contactEmailDisplay.textContent = DATA.config.email;
    els.copyEmailText.textContent = ui.contact.copyEmail;
    els.directTitle.textContent = ui.contact.directTitle;

    els.socialCards.innerHTML = DATA.config.socials
      .map(
        (s) => `
        <a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" class="social-card" data-platform="${escapeHtml(s.id)}">
          <div class="social-card-main">
            <span class="social-logo" aria-hidden="true">${getSocialIcon(s.id)}</span>
            <div>
              <strong>${escapeHtml(s.label)}</strong>
              <span>${escapeHtml(s.handle)}</span>
            </div>
          </div>
          <svg class="icon-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M5 12h14M13 5l7 7-7 7" />
          </svg>
        </a>`
      )
      .join("");

    if (els.formTitle) els.formTitle.textContent = ui.contact.formTitle;
    els.labelName.textContent = ui.contact.formName;
    els.formName.placeholder = ui.contact.formNamePh;
    els.labelMessage.textContent = ui.contact.formMessage;
    els.formMessage.placeholder = ui.contact.formMessagePh;
    els.formSubmitText.textContent = ui.contact.formSubmit;
    els.formNote.textContent = ui.contact.formNote;
    els.formFeedback.textContent = "";

    // Command Palette Title
    els.cmdDialogTitle.textContent = ui.cmd.title;
    els.cmdSearchInput.placeholder = ui.cmd.placeholder;

    // Footer
    const year = new Date().getFullYear();
    els.footerCopy.textContent = `© ${year} ${p.name}`;
    els.footerTech.textContent = ui.footer.builtWith;
    els.backTopText.textContent = ui.footer.backTop;
  }

  function renderProjectFilters() {
    const filters = DATA.ui[state.lang].projects.filters;
    els.projectFilters.innerHTML = Object.entries(filters)
      .map(
        ([key, label]) => `
        <button
          type="button"
          role="tab"
          aria-selected="${state.activeFilter === key}"
          class="filter-btn ${state.activeFilter === key ? "is-active" : ""}"
          data-filter="${escapeHtml(key)}"
        >${escapeHtml(label)}</button>`
      )
      .join("");
  }

  function renderProjectsGrid() {
    const lang = state.lang;
    const ui = DATA.ui[lang].projects;
    const filtered =
      state.activeFilter === "all"
        ? DATA.projects
        : DATA.projects.filter((pr) => pr.category === state.activeFilter);

    els.projectsGrid.innerHTML = filtered
      .map((proj, idx) => {
        const content = proj[lang];
        const isFeatured = proj.featured && state.activeFilter === "all" && idx === 0;
        const visualMarkup = proj.image
          ? `<img src="${escapeHtml(proj.image)}" alt="${escapeHtml(content.title)}" loading="lazy" />`
          : getProjectSvg(proj.visualType, proj.accent);

        return `
          <article class="project-card ${isFeatured ? "is-featured" : ""}">
            <div class="project-visual">
              <span class="project-year-pill">${escapeHtml(proj.year)}</span>
              ${visualMarkup}
            </div>
            <div class="project-body">
              <div>
                <p class="project-tagline">${escapeHtml(content.tagline)}</p>
                <h3 class="project-title">
                  <button type="button" class="project-title-btn" data-open-project="${escapeHtml(proj.id)}">
                    ${escapeHtml(content.title)}
                  </button>
                </h3>
                <p class="project-summary">${escapeHtml(content.summary)}</p>
              </div>

              <div class="project-tech">
                ${proj.tech.map((t) => `<span class="tech-pill">${escapeHtml(t)}</span>`).join("")}
              </div>

              <div class="project-actions">
                <button type="button" class="btn btn-primary btn-sm" data-open-project="${escapeHtml(proj.id)}">
                  <span>${escapeHtml(ui.viewCase)}</span>
                </button>
                <div class="project-links">
                  ${proj.links.live ? `<a href="${escapeHtml(proj.links.live)}" target="_blank" rel="noopener noreferrer" class="text-link">${escapeHtml(ui.liveDemo)} ↗</a>` : ""}
                  ${proj.links.github ? `<a href="${escapeHtml(proj.links.github)}" target="_blank" rel="noopener noreferrer" class="text-link">${escapeHtml(ui.sourceCode)} ↗</a>` : ""}
                </div>
              </div>
            </div>
          </article>`;
      })
      .join("");
  }

  /* ================= INTERACTIVE TERMINAL ================= */
  function appendTerminalLine(text, className) {
    const line = document.createElement("div");
    line.className = className;
    line.textContent = text;
    els.terminalOutput.appendChild(line);
    els.terminalOutput.scrollTop = els.terminalOutput.scrollHeight;
  }

  function resetTerminalGreeting() {
    if (!els.terminalOutput) return;
    els.terminalOutput.innerHTML = "";
    const lang = state.lang;
    const p = DATA.profile[lang];
    appendTerminalLine(`$ init --profile="${DATA.profile.brandName}"`, "term-line-cmd");
    appendTerminalLine(
      lang === "ar"
        ? `✓ تم التحميل: ${p.name} — مطور Full-Stack (${p.location})`
        : `✓ Loaded: ${p.name} — Full-Stack Developer (${p.location})`,
      "term-line-accent"
    );
    appendTerminalLine(DATA.ui[lang].hero.terminalPrompt, `term-line-out ${lang === "ar" ? "is-rtl-msg" : ""}`);
  }

  function runTerminalCommand(rawCmd) {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    const lang = state.lang;
    const isAr = lang === "ar";
    const p = DATA.profile[lang];
    const rtlClass = isAr ? "is-rtl-msg" : "";

    appendTerminalLine(`$ ${rawCmd.trim()}`, "term-line-cmd");

    if (cmd === "clear") {
      resetTerminalGreeting();
      return;
    }

    if (cmd === "whoami") {
      appendTerminalLine(
        isAr
          ? `${p.name} | ${p.roleBadge}\nالحالة: ${p.availability}`
          : `${p.name} | ${p.roleBadge}\nStatus: ${p.availability}`,
        `term-line-out ${rtlClass}`
      );
      return;
    }

    if (cmd === "stack") {
      const summary = DATA.skills
        .map((c) => `• ${c[lang].title}: ${c.items.slice(0, 4).map((i) => i.name).join(", ")}`)
        .join("\n");
      appendTerminalLine(summary, `term-line-out ${rtlClass}`);
      return;
    }

    if (cmd === "projects") {
      const list = DATA.projects
        .map((pr, i) => `[0${i + 1}] ${pr[lang].title} (${pr.year})`)
        .join("\n");
      appendTerminalLine(list, `term-line-out ${rtlClass}`);
      return;
    }

    if ((cmd === "hire" || cmd === "contact") && !DATA.config.email) {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    if (cmd === "hire" || cmd === "contact") {
      appendTerminalLine(
        isAr
          ? `البريد الإلكتروني: ${DATA.config.email}\nجاري الانتقال لقسم التواصل...`
          : `Email: ${DATA.config.email}\nScrolling to contact section...`,
        `term-line-accent ${rtlClass}`
      );
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    if (cmd === "lang") {
      applyLanguage(isAr ? "en" : "ar");
      return;
    }

    if (cmd === "theme") {
      applyTheme(state.theme === "dark" ? "light" : "dark");
      appendTerminalLine(`Theme switched to ${state.theme}.`, "term-line-accent");
      return;
    }

    if (cmd === "help") {
      appendTerminalLine(
        "Commands: whoami | stack | projects | hire | lang | theme | clear",
        "term-line-accent"
      );
      return;
    }

    appendTerminalLine(
      isAr
        ? `أمر غير معروف: "${cmd}". جرّب: help أو stack أو projects`
        : `Unknown command: "${cmd}". Try: help, stack, projects, hire`,
      `term-line-out ${rtlClass}`
    );
  }

  /* ================= PROJECT MODAL ================= */
  function openProjectModal(projectId) {
    const proj = DATA.projects.find((item) => item.id === projectId);
    if (!proj) return;

    const lang = state.lang;
    const content = proj[lang];
    const m = DATA.ui[lang].modal;
    const pUi = DATA.ui[lang].projects;

    els.modalBody.innerHTML = `
      <span class="section-tag">${escapeHtml(content.tagline)} · ${escapeHtml(proj.year)}</span>
      <h2 id="modalTitle">${escapeHtml(content.title)}</h2>
      <div class="modal-meta-row">
        <span class="modal-pill">${escapeHtml(m.role)}: ${escapeHtml(content.role)}</span>
        <span class="modal-pill">${escapeHtml(m.year)}: ${escapeHtml(proj.year)}</span>
      </div>
      <p style="color: var(--text-muted);">${escapeHtml(content.summary)}</p>

      <div class="modal-section">
        <h4>${escapeHtml(m.challenge)}</h4>
        <p>${escapeHtml(content.challenge)}</p>
      </div>

      <div class="modal-section">
        <h4>${escapeHtml(m.solution)}</h4>
        <p>${escapeHtml(content.solution)}</p>
      </div>

      <div class="modal-section">
        <h4>${escapeHtml(m.metrics)}</h4>
        <div class="modal-metrics">
          ${content.metrics.map((met) => `<span class="metric-chip">${escapeHtml(met)}</span>`).join("")}
        </div>
      </div>

      <div class="modal-section">
        <h4>${escapeHtml(m.stack)}</h4>
        <div class="project-tech" style="margin-top: 0.5rem;">
          ${proj.tech.map((t) => `<span class="tech-pill">${escapeHtml(t)}</span>`).join("")}
        </div>
      </div>

      <div style="display:flex; flex-wrap:wrap; gap:0.8rem; margin-top:1.4rem;">
        ${proj.links.live ? `<a href="${escapeHtml(proj.links.live)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${escapeHtml(pUi.liveDemo)} ↗</a>` : ""}
        ${proj.links.github ? `<a href="${escapeHtml(proj.links.github)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">${escapeHtml(pUi.sourceCode)} ↗</a>` : ""}
      </div>
    `;

    els.projectModalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    els.modalCloseBtn.focus();
  }

  function closeProjectModal() {
    els.projectModalBackdrop.hidden = true;
    if (els.cmdModalBackdrop.hidden) {
      document.body.style.overflow = "";
    }
  }

  /* ================= COMMAND PALETTE ================= */
  function getCommandItems() {
    const lang = state.lang;
    const isAr = lang === "ar";
    const nav = DATA.ui[lang].nav;

    const baseCommands = [
      { label: nav.about, tag: "#about", run: () => navigateTo("#about") },
      { label: nav.stack, tag: "#stack", run: () => navigateTo("#stack") },
      { label: nav.projects, tag: "#projects", run: () => navigateTo("#projects") },
      { label: nav.academic, tag: "#academic", run: () => navigateTo("#academic") },
      { label: nav.experience, tag: "#experience", run: () => navigateTo("#experience") },
      { label: nav.contact, tag: "#contact", run: () => navigateTo("#contact") },
      {
        label: isAr ? "تبديل اللغة إلى الإنجليزية (EN)" : "Switch Language to Arabic (AR)",
        tag: "LANG",
        run: () => applyLanguage(isAr ? "en" : "ar")
      },
      {
        label: isAr ? "تبديل المظهر (داكن / فاتح)" : "Toggle Theme (Dark / Light)",
        tag: "THEME",
        run: () => applyTheme(state.theme === "dark" ? "light" : "dark")
      },
      {
        label: isAr ? "نسخ البريد الإلكتروني" : "Copy Email Address",
        tag: "COPY",
        run: () => copyEmail()
      }
    ];

    const projectCommands = DATA.projects.map((pr) => ({
      label: pr[lang].title,
      tag: pr.year,
      run: () => openProjectModal(pr.id)
    }));

    return [...baseCommands, ...projectCommands];
  }

  function navigateTo(hash) {
    document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
  }

  function renderCommandList(query) {
    const items = getCommandItems();
    const q = query.trim().toLowerCase();
    const filtered = q
      ? items.filter(
          (item) =>
            item.label.toLowerCase().includes(q) || item.tag.toLowerCase().includes(q)
        )
      : items;

    if (!filtered.length) {
      els.cmdList.innerHTML = `<li style="padding: 1rem; color: var(--text-muted); text-align:center;">${escapeHtml(
        DATA.ui[state.lang].cmd.empty
      )}</li>`;
      return;
    }

    els.cmdList.innerHTML = filtered
      .map(
        (item, index) => `
        <li>
          <button type="button" class="cmd-item" data-cmd-idx="${index}">
            <span>${escapeHtml(item.label)}</span>
            <span class="cmd-item-tag">${escapeHtml(item.tag)}</span>
          </button>
        </li>`
      )
      .join("");

    els.cmdList.querySelectorAll("[data-cmd-idx]").forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        closeCommandPalette();
        filtered[idx].run();
      });
    });
  }

  function openCommandPalette() {
    els.cmdModalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    els.cmdSearchInput.value = "";
    renderCommandList("");
    setTimeout(() => els.cmdSearchInput.focus(), 20);
  }

  function closeCommandPalette() {
    els.cmdModalBackdrop.hidden = true;
    if (els.projectModalBackdrop.hidden) {
      document.body.style.overflow = "";
    }
  }

  /* ================= UTILITIES & EVENTS ================= */
  async function copyEmail() {
    const email = DATA.config.email;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(DATA.ui[state.lang].contact.copied);
  }

  function setupObservers() {
    if ("IntersectionObserver" in window) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );

      document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

      const sections = document.querySelectorAll("main section[id]");
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");
              document.querySelectorAll(".desktop-nav .nav-link").forEach((link) => {
                link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
              });
            }
          });
        },
        { rootMargin: "-40% 0px -50% 0px" }
      );
      sections.forEach((sec) => navObserver.observe(sec));
    } else {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
    }
  }

  function setupPointerEffects() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (reduced || !finePointer) return;

    window.addEventListener(
      "pointermove",
      (e) => {
        if (els.cursorGlow) {
          els.cursorGlow.style.opacity = "1";
          els.cursorGlow.style.left = `${e.clientX}px`;
          els.cursorGlow.style.top = `${e.clientY}px`;
        }
      },
      { passive: true }
    );

    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.14;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.14;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }

  function bindEvents() {
    // Scroll Progress
    window.addEventListener(
      "scroll",
      () => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        const pct = max > 0 ? (doc.scrollTop / max) * 100 : 0;
        if (els.scrollProgress) {
          els.scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
        }
      },
      { passive: true }
    );

    // Language & Theme Toggles
    els.langToggle.addEventListener("click", () => {
      applyLanguage(state.lang === "ar" ? "en" : "ar");
    });

    els.themeToggle.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    // Mobile Menu
    els.mobileMenuBtn.addEventListener("click", () => {
      const isOpen = !els.mobileDrawer.hidden;
      els.mobileDrawer.hidden = isOpen;
      els.mobileMenuBtn.setAttribute("aria-expanded", String(!isOpen));
    });

    els.mobileDrawer.addEventListener("click", (e) => {
      if (e.target.matches("a")) {
        els.mobileDrawer.hidden = true;
        els.mobileMenuBtn.setAttribute("aria-expanded", "false");
      }
    });

    // Resume Link Notice if unconfigured
    els.ctaResume.addEventListener("click", (e) => {
      if (!DATA.config.resumeUrl || DATA.config.resumeUrl === "#") {
        e.preventDefault();
        showToast(
          state.lang === "ar"
            ? "أضف رابط السيرة الذاتية في ملف js/data.js"
            : "Set your resumeUrl inside js/data.js"
        );
      }
    });

    // Terminal Chips & Form
    document.querySelectorAll(".term-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        runTerminalCommand(chip.getAttribute("data-cmd") || "");
      });
    });

    els.terminalForm.addEventListener("submit", (e) => {
      e.preventDefault();
      runTerminalCommand(els.terminalInput.value);
      els.terminalInput.value = "";
    });

    // Project Filters & Cards
    els.projectFilters.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      state.activeFilter = btn.getAttribute("data-filter");
      renderProjectFilters();
      renderProjectsGrid();
    });

    els.projectsGrid.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-open-project]");
      if (trigger) {
        openProjectModal(trigger.getAttribute("data-open-project"));
      }
    });

    // Modals
    els.modalCloseBtn.addEventListener("click", closeProjectModal);
    els.projectModalBackdrop.addEventListener("click", (e) => {
      if (e.target === els.projectModalBackdrop) closeProjectModal();
    });

    // Command Palette
    els.cmdTrigger.addEventListener("click", openCommandPalette);
    els.cmdModalBackdrop.addEventListener("click", (e) => {
      if (e.target === els.cmdModalBackdrop) closeCommandPalette();
    });
    els.cmdSearchInput.addEventListener("input", (e) => {
      renderCommandList(e.target.value);
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (els.cmdModalBackdrop.hidden) {
          openCommandPalette();
        } else {
          closeCommandPalette();
        }
      } else if (e.key === "Escape") {
        if (!els.projectModalBackdrop.hidden) closeProjectModal();
        if (!els.cmdModalBackdrop.hidden) closeCommandPalette();
      }
    });

    // Copy Email
    els.copyEmailBtn.addEventListener("click", copyEmail);

    // Contact Form Submission
    els.contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const ui = DATA.ui[state.lang].contact;
      const name = els.formName.value.trim();
      const message = els.formMessage.value.trim();

      if (!name || !message) {
        els.formFeedback.className = "form-feedback is-error";
        els.formFeedback.textContent = ui.formError;
        return;
      }

      if (DATA.config.formEndpoint) {
        try {
          const res = await fetch(DATA.config.formEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ name, message })
          });
          if (!res.ok) throw new Error("Submit failed");
          els.formFeedback.className = "form-feedback is-success";
          els.formFeedback.textContent = ui.formSuccess;
          els.contactForm.reset();
        } catch {
          els.formFeedback.className = "form-feedback is-error";
          els.formFeedback.textContent = ui.formError;
        }
        return;
      }

      const whatsappSocial = DATA.config.socials.find((s) => s.id === "whatsapp");
      const textPayload = encodeURIComponent(`Name: ${name}\n\n${message}`);
      if (whatsappSocial && whatsappSocial.url) {
        const sep = whatsappSocial.url.includes("?") ? "&" : "?";
        window.open(`${whatsappSocial.url}${sep}text=${textPayload}`, "_blank", "noopener,noreferrer");
      } else if (DATA.config.phone) {
        const cleanPhone = DATA.config.phone.replace(/\D/g, "");
        const intlPhone = cleanPhone.startsWith("0") ? `20${cleanPhone.slice(1)}` : cleanPhone;
        window.open(`https://wa.me/${intlPhone}?text=${textPayload}`, "_blank", "noopener,noreferrer");
      } else if (DATA.config.email) {
        const mailSubject = encodeURIComponent(`Portfolio Message from ${name}`);
        window.location.href = `mailto:${DATA.config.email}?subject=${mailSubject}&body=${textPayload}`;
      }

      els.formFeedback.className = "form-feedback is-success";
      els.formFeedback.textContent = ui.formSuccess;
      els.contactForm.reset();
    });
  }

  function init() {
    applyTheme(state.theme);
    applyLanguage(state.lang);
    bindEvents();
    setupObservers();
    setupPointerEffects();
  }

  init();
})();
