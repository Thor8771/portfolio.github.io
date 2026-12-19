/**
 * Shubham Kushwaha — Portfolio Interactivity & Configuration
 * Pure Vanilla JavaScript (ES6+, zero external frameworks)
 */

'use strict';

/* ==========================================================================
   1. EDITABLE PORTFOLIO CONFIGURATION
   Update URLs, certificate file paths, and EmailJS public credentials here.
   ========================================================================== */
const PORTFOLIO_CONFIG = {
  // GitHub profile URL (from resume)
  githubProfileUrl: 'https://github.com/shubhamquantum',

  // Preferred resume path (checks primary path, then root assets fallback)
  resumePaths: [
    'assets/resume/Shubham_Kushwaha_Resume.pdf',
    'assets/Shubham_Kushwaha_Resume.pdf'
  ],

  // Replace '' with actual GitHub repository URLs when available
  projectRepos: {
    insurance: '',
    banking: '',
    chatbot: ''
  },

  // EmailJS Public Configuration (safe for frontend; never put private/secret keys here)
  emailjs: {
    serviceId: 'service_9u2hiwd',
    templateId: 'template_y73md1v',
    publicKey: 'yaxCe2diOknf2LTnz'
  },

  // Certificate Preview Data (all entries use JPG previewImage for 100% cross-browser compatibility)
  certificates: {
    java: {
      title: 'Java Programming Certificate',
      issuer: 'Sololearn',
      date: 'December 14, 2022',
      credentialId: 'CT-E5G4SLHU',
      previewImage: 'assets/certificates/sololearn-java.jpg',
      file: 'assets/certificates/sololearn-java.pdf',
      expectedFilename: 'assets/certificates/sololearn-java.pdf'
    },
    python: {
      title: 'Python Programming Certificate (Python for Beginners)',
      issuer: 'Sololearn',
      date: 'January 3, 2023',
      credentialId: 'CT-QPO4IIPI',
      previewImage: 'assets/certificates/sololearn-python.jpg',
      file: 'assets/certificates/sololearn-python.pdf',
      expectedFilename: 'assets/certificates/sololearn-python.pdf'
    },
    'google-python': {
      title: 'Google Python Certificate (Coursera) — Crash Course on Python',
      issuer: 'Google / Coursera',
      date: 'February 15, 2023',
      verifyUrl: 'https://coursera.org/verify/V4HYGBVNJQ5H',
      previewImage: 'assets/certificates/coursera-google-python.jpg',
      file: 'assets/certificates/coursera-google-python.pdf',
      expectedFilename: 'assets/certificates/coursera-google-python.pdf'
    },
    'hackerrank-python': {
      title: 'Python (Basic) Skill Certificate',
      issuer: 'HackerRank',
      date: 'January 3, 2023',
      credentialId: '833FFA1D6E3A',
      previewImage: 'assets/certificates/hackerrank-python-basic.jpg',
      file: 'assets/certificates/hackerrank-python-basic.jpg',
      expectedFilename: 'assets/certificates/hackerrank-python-basic.jpg'
    },
    'wix-website': {
      title: 'Develop a Company Website with Wix',
      issuer: 'Coursera Project Network (Coursera)',
      date: 'June 6, 2023',
      verifyUrl: 'https://coursera.org/verify/UJUYKWU6TBPR',
      previewImage: 'assets/certificates/coursera-wix-website.jpg',
      file: 'assets/certificates/coursera-wix-website.pdf',
      expectedFilename: 'assets/certificates/coursera-wix-website.pdf'
    },
    'cyber-security': {
      title: 'Cyber Security Awareness Programme',
      issuer: 'NIELIT Gorakhpur (MeitY, Govt. of India)',
      date: 'January 15 – 19, 2024 (Issued March 1, 2024)',
      credentialId: 'NIELIT/GKP/CSAP/2024/000001856',
      previewImage: 'assets/certificates/nielit-cyber-security.jpg',
      file: 'assets/certificates/nielit-cyber-security.pdf',
      expectedFilename: 'assets/certificates/nielit-cyber-security.pdf'
    },
    'cranes-internship': {
      title: 'Certificate of Internship — Data Science with AI & ML',
      issuer: 'Cranes Varsity (Bengaluru) & Acharya Institute of Graduate Studies',
      date: 'March 27, 2024 – April 21, 2024',
      credentialId: 'Ref. No. A/IN/216/24-25',
      previewImage: 'assets/certificates/cranes-varsity-internship.jpg',
      file: 'assets/certificates/cranes-varsity-internship.pdf',
      expectedFilename: 'assets/certificates/cranes-varsity-internship.pdf'
    },
    'bca-provisional': {
      title: 'BCA Provisional Degree Certificate',
      issuer: 'Bengaluru City University (DigiLocker Verified)',
      date: 'Result: September 5, 2024 (Exam: July 2024)',
      credentialId: 'Reg. No. U18AJ21S0300 | 87.10% (8.87 CGPA)',
      previewImage: 'assets/certificates/bca-provisional-degree.jpg',
      file: 'assets/certificates/bca-provisional-degree.pdf',
      expectedFilename: 'assets/certificates/bca-provisional-degree.pdf'
    }
  }
};

/* ==========================================================================
   2. SKILLS & PROJECTS DATA
   ========================================================================== */
const SKILLS_DATA = {
  // Data Management & Office Tools
  'data-entry-doc': {
    title: 'Data Entry & Documentation',
    category: 'Data Management & Office Tools',
    level: 'Working Knowledge',
    description:
      'Accurate recording, verification, formatting, and structured archiving of daily operational records, registers, and business documents.',
    usage:
      'Applied across daily operational records, production & inventory logs, and compliance documentation workflows.'
  },
  'ms-excel': {
    title: 'Microsoft Excel',
    category: 'Data Management & Office Tools',
    level: 'Working Knowledge',
    description:
      'Spreadsheet organization, structured tables, data validation, sorting/filtering, and operational reporting.',
    usage:
      'Used for maintaining MIS-style trackers, Excel-based operational records, and daily reporting sheets.'
  },
  'ms-word': {
    title: 'Microsoft Word',
    category: 'Data Management & Office Tools',
    level: 'Working Knowledge',
    description:
      'Drafting, formatting, and standardizing professional office documents, reports, and compliance records.',
    usage:
      'Supporting office documentation, formal records preparation, and administrative reporting.'
  },
  'mis-reporting': {
    title: 'MIS & Reporting',
    category: 'Data Management & Office Tools',
    level: 'Working Knowledge',
    description:
      'Collecting, organizing, and summarizing operational data into clear periodic reports for tracking and review.',
    usage:
      'Experience in MIS-related activities, operational data consistency checks, and structured record maintenance.'
  },
  'data-management': {
    title: 'Data Management',
    category: 'Data Management & Office Tools',
    level: 'Working Knowledge',
    description:
      'Maintaining clean, consistent, and accessible datasets and documentation across day-to-day business operations.',
    usage:
      'Core focus across roles at Welspun World and current project-related information management at NHAI.'
  },
  'sql-data-handling': {
    title: 'SQL & Data Handling',
    category: 'Data Management & Office Tools',
    level: 'Basic',
    description:
      'Understanding relational tables, structured queries, filtering, and organizing tabular datasets cleanly.',
    usage:
      'Practiced during BCA coursework, database projects, and ongoing data analytics skill development.'
  },
  'e-office': {
    title: 'e-Office',
    category: 'Data Management & Office Tools',
    level: 'Working Knowledge',
    description:
      'Digital file tracking, electronic document movement, and official correspondence workflows.',
    usage:
      'Used in daily digital file and record management at NHAI (PIU Gandhidham).'
  },
  'ms-powerpoint': {
    title: 'Microsoft PowerPoint',
    category: 'Data Management & Office Tools',
    level: 'Working Knowledge',
    description:
      'Preparing clear structured slide decks, operational summaries, and visual presentations.',
    usage:
      'Used for academic presentations and administrative/MIS summary briefings.'
  },

  // SAP & ERP
  'sap-s4hana': {
    title: 'SAP S/4HANA (Learning)',
    category: 'SAP & ERP',
    level: 'Learning',
    description:
      'Enterprise Resource Planning suite exposure covering core business process flows and operational record navigation.',
    usage:
      'Gained practical exposure during tenure at Welspun World while actively continuing structured SAP learning.'
  },
  'sap-mm': {
    title: 'SAP MM',
    category: 'SAP & ERP',
    level: 'Basic Knowledge',
    description:
      'Materials Management module fundamentals covering procurement, inventory records, and material movement tracking.',
    usage:
      'Applied basic knowledge alongside hands-on inventory and material movement record handling.'
  },
  'erp-systems': {
    title: 'ERP Systems',
    category: 'SAP & ERP',
    level: 'Basic',
    description:
      'Understanding how integrated enterprise software connects inventory, production, documentation, and compliance.',
    usage:
      'Continuous learning focused on combining computer applications knowledge with practical ERP workflows.'
  },
  'excise-compliance': {
    title: 'Excise & Compliance Records',
    category: 'SAP & ERP',
    level: 'Working Knowledge',
    description:
      'Handling structured excise-related documentation, verification logs, and compliance-supporting records.',
    usage:
      'Handled excise-related documentation and compliance record support at Welspun World.'
  },
  'production-inventory': {
    title: 'Production & Inventory Data',
    category: 'SAP & ERP',
    level: 'Working Knowledge',
    description:
      'Tracking daily production outputs, stock balances, and material movement entries with high accuracy.',
    usage:
      'Maintained production, inventory, and material movement records in full-time operations.'
  },

  // Programming & Analytics
  html5: {
    title: 'HTML5',
    category: 'Programming & Analytics',
    level: 'Working Knowledge',
    description:
      'Semantic markup, accessible document structure, forms, and SEO-friendly web page architecture.',
    usage:
      'Used in BCA web coursework and building clean, maintainable web interfaces.'
  },
  css3: {
    title: 'CSS3',
    category: 'Programming & Analytics',
    level: 'Working Knowledge',
    description:
      'Responsive layouts using Flexbox and CSS Grid, custom properties, transitions, and mobile-first media queries.',
    usage:
      'Applied in designing modern, responsive layouts without relying on external CSS frameworks.'
  },
  javascript: {
    title: 'JavaScript',
    category: 'Programming & Analytics',
    level: 'Basic',
    description:
      'DOM manipulation, event handling, form validation, interactive UI state, and core ES6+ scripting.',
    usage:
      'Used for interactive web components and exploring chatbot/frontend project concepts.'
  },
  python: {
    title: 'Python',
    category: 'Programming & Analytics',
    level: 'Basic',
    description:
      'Core Python syntax, scripting, data handling with Pandas, and introductory machine learning workflows.',
    usage:
      'Applied in the Insurance Cost Prediction project, Google Python course, and Cranes Varsity internship.'
  },
  java: {
    title: 'Java',
    category: 'Programming & Analytics',
    level: 'Basic',
    description:
      'Object-oriented programming fundamentals, classes, control flow, and database-connected console/desktop applications.',
    usage:
      'Used in BCA coursework and the Banking Management System project.'
  },
  'power-bi': {
    title: 'Power BI (Basics)',
    category: 'Programming & Analytics',
    level: 'Beginner',
    description:
      'Introductory business intelligence concepts including loading tables, basic visuals, and KPI dashboards.',
    usage:
      'Currently developing skills to complement Excel and SQL for MIS & data analytics.'
  },
  sql: {
    title: 'SQL',
    category: 'Programming & Analytics',
    level: 'Basic',
    description:
      'Writing SELECT, INSERT, UPDATE, JOIN, and aggregation queries for relational database management.',
    usage:
      'Applied in the Banking Management System project and ongoing analytics practice.'
  },
  'c-programming': {
    title: 'C Programming',
    category: 'Programming & Analytics',
    level: 'Basic',
    description:
      'Core procedural programming fundamentals including pointers, arrays, functions, and structured problem solving.',
    usage:
      'Studied during BCA coursework as a foundation for system programming and logic building.'
  },
  'data-structures': {
    title: 'Data Structures',
    category: 'Programming & Analytics',
    level: 'Basic',
    description:
      'Understanding arrays, linked lists, stacks, queues, trees, and algorithmic problem solving.',
    usage:
      'Studied during BCA computer science curriculum for structured application design.'
  },

  // AI & Productivity Tools
  chatgpt: {
    title: 'ChatGPT',
    category: 'AI & Productivity Tools',
    level: 'Working Knowledge',
    description:
      'Using conversational AI to accelerate research, draft structured documents, and explore technical concepts.',
    usage:
      'Used daily as a productivity companion for learning formulas, code concepts, and documentation clarity.'
  },
  claude: {
    title: 'Claude',
    category: 'AI & Productivity Tools',
    level: 'Working Knowledge',
    description:
      'Leveraging AI assistance for structured writing, analytical breakdowns, and clear documentation review.',
    usage:
      'Used for refining written workflows, summarizing technical topics, and productivity support.'
  },
  'google-gemini': {
    title: 'Google Gemini',
    category: 'AI & Productivity Tools',
    level: 'Working Knowledge',
    description:
      'Using Google Gemini for fast technical exploration, learning assistance, and structured productivity tasks.',
    usage:
      'Part of my modern AI toolkit for continuous skill growth in analytics and IT.'
  },
  'ai-research': {
    title: 'AI-Assisted Research',
    category: 'AI & Productivity Tools',
    level: 'Working Knowledge',
    description:
      'Synthesizing unfamiliar technical or operational topics efficiently while verifying facts against primary sources.',
    usage:
      'Supports self-paced learning across SAP S/4HANA modules, Python libraries, and reporting workflows.'
  },
  'prompt-engineering': {
    title: 'Prompt Engineering',
    category: 'AI & Productivity Tools',
    level: 'Learning',
    description:
      'Structuring clear context, constraints, and examples to obtain reliable and well-formatted AI outputs.',
    usage:
      'Continuously practicing structured prompting for documentation and data analysis tasks.'
  },
  'ai-documentation': {
    title: 'AI-Based Documentation',
    category: 'AI & Productivity Tools',
    level: 'Working Knowledge',
    description:
      'Drafting, organizing, and polishing SOPs, summaries, and structured reports with AI-assisted workflows.',
    usage:
      'Enhances clarity and turnaround speed while maintaining human verification for accuracy.'
  },

  // Professional Skills
  'attention-to-detail': {
    title: 'Attention to Detail',
    category: 'Professional Skills',
    level: 'Working Knowledge',
    description:
      'Checking figures, dates, identifiers, and entries carefully to prevent discrepancies in operational records.',
    usage:
      'Essential across daily data entry, inventory tracking, and compliance documentation.'
  },
  'team-collaboration': {
    title: 'Team Collaboration',
    category: 'Professional Skills',
    level: 'Working Knowledge',
    description:
      'Coordinating smoothly with cross-functional operations, administrative, and technical team members.',
    usage:
      'Practiced daily when gathering operational inputs and supporting documentation teams.'
  },
  'problem-solving': {
    title: 'Problem Solving',
    category: 'Professional Skills',
    level: 'Working Knowledge',
    description:
      'Identifying missing data, record mismatches, or workflow bottlenecks and resolving them systematically.',
    usage:
      'Applied across operational record reconciliation and software debugging during BCA projects.'
  },
  communication: {
    title: 'Communication',
    category: 'Professional Skills',
    level: 'Working Knowledge',
    description:
      'Conveying record updates, status reports, and documentation requirements clearly in written and verbal form.',
    usage:
      'Used in daily operational coordination and administrative reporting.'
  },
  'time-management': {
    title: 'Time Management',
    category: 'Professional Skills',
    level: 'Working Knowledge',
    description:
      'Prioritizing daily data entry queues, compliance deadlines, and continuous technical learning.',
    usage:
      'Maintained timely daily record updates in fast-paced operational environments.'
  },
  'documentation-management': {
    title: 'Documentation Management',
    category: 'Professional Skills',
    level: 'Working Knowledge',
    description:
      'Categorizing, indexing, and maintaining physical and digital records for quick retrieval and audits.',
    usage:
      'Core responsibility across Welspun World and NHAI project documentation activities.'
  },
  'analytical-thinking': {
    title: 'Analytical Thinking',
    category: 'Professional Skills',
    level: 'Working Knowledge',
    description:
      'Breaking down operational metrics, patterns, and software requirements into logical, structured components.',
    usage:
      'Supports MIS reporting, data quality verification, and aspiring data analyst growth.'
  }
};

const PROJECTS_DATA = {
  insurance: {
    title: 'Insurance Cost Prediction Using Linear Regression',
    category: 'Data & ML',
    image: 'assets/images/project-insurance.jpg',
    description:
      'A machine learning project to estimate insurance costs using customer attributes such as age, gender, BMI, dependents, smoking habits, and region.',
    highlights: [
      'Data exploration, preprocessing, and feature inspection using Pandas.',
      'Linear regression modeling workflow built with Scikit-learn.',
      'Analyzed factors affecting insurance charges to predict medical insurance costs.'
    ],
    technologies: ['Python', 'Machine Learning', 'Data Analysis', 'Pandas', 'Scikit-learn'],
    repoKey: 'insurance'
  },
  banking: {
    title: 'Banking Management System',
    category: 'Software & Database',
    image: 'assets/images/project-banking.jpg',
    description:
      'A banking management application designed to manage basic banking operations and customer information.',
    highlights: [
      'Structured customer account creation and record retrieval.',
      'Core banking operations backed by relational SQL tables.',
      'Built to practice Java application logic alongside database management.'
    ],
    technologies: ['Java', 'SQL', 'Database Management'],
    repoKey: 'banking'
  },
  chatbot: {
    title: 'Lead Generation Chatbot',
    category: 'AI & Chatbot',
    image: 'assets/images/project-chatbot.jpg',
    description:
      'A chatbot concept designed to interact with users and support lead collection and information gathering.',
    highlights: [
      'Conversational prompt flow for capturing visitor inquiries and contact details.',
      'Designed around structured information gathering and user engagement.',
      'Implementation stack kept flexible/editable (Python or JavaScript).'
    ],
    technologies: ['Python / JavaScript', 'AI Concepts', 'Chatbot Development'],
    repoKey: 'chatbot'
  }
};

/* ==========================================================================
   3. DOM INITIALIZATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initYear();
  initTheme();
  initNavigation();
  initTypingEffect();
  initScrollReveal();
  initCounters();
  initSkillInspector();
  initProjectFilters();
  initModals();
  initResumeDownload();
  initPlaceholders();
  initContactForm();
  initCursorGlow();
});

/* Set dynamic footer year */
function initYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* ==========================================================================
   4. DARK / LIGHT THEME TOGGLE
   ========================================================================== */
function initTheme() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById('theme-toggle');
  const sunIcon = document.getElementById('theme-icon-sun');
  const moonIcon = document.getElementById('theme-icon-moon');

  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    if (sunIcon && moonIcon) {
      sunIcon.style.display = theme === 'dark' ? 'block' : 'none';
      moonIcon.style.display = theme === 'light' ? 'block' : 'none';
    }
    try {
      localStorage.setItem('sk-portfolio-theme', theme);
    } catch (_) {
      // Ignore storage errors in restricted environments
    }
  };

  let savedTheme = 'dark';
  try {
    const stored = localStorage.getItem('sk-portfolio-theme');
    if (stored === 'light' || stored === 'dark') {
      savedTheme = stored;
    }
  } catch (_) {
    savedTheme = 'dark';
  }

  applyTheme(savedTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
      showToast(`Switched to ${nextTheme} mode`);
    });
  }
}

/* ==========================================================================
   5. NAVIGATION, STICKY HEADER, ACTIVE LINK & BACK TO TOP
   ========================================================================== */
function initNavigation() {
  const header = document.getElementById('site-header');
  const navMenu = document.getElementById('nav-menu');
  const hamburger = document.getElementById('hamburger-btn');
  const backdrop = document.getElementById('mobile-nav-backdrop');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const backToTop = document.getElementById('back-to-top');
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  const setMenuOpen = (isOpen) => {
    if (!navMenu || !hamburger || !backdrop) return;
    navMenu.classList.toggle('is-open', isOpen);
    backdrop.classList.toggle('is-open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      const expanded = hamburger.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!expanded);
    });
  }

  if (backdrop) {
    backdrop.addEventListener('click', () => setMenuOpen(false));
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      setMenuOpen(false);
      if (targetId && targetId.startsWith('#')) {
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: 'smooth' });
          if (window.history && typeof window.history.replaceState === 'function') {
            window.history.replaceState(null, '', targetId);
          }
        }
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu && navMenu.classList.contains('is-open')) {
      setMenuOpen(false);
    }
  });

  // Sticky header & Back-to-top visibility on scroll
  const handleScroll = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 18);
    }
    if (backToTop) {
      backToTop.classList.toggle('is-visible', scrollY > 420);
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Active navigation indicator using IntersectionObserver
  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0
      }
    );

    sections.forEach((sec) => observer.observe(sec));
  }
}

/* ==========================================================================
   6. HERO ANIMATED TYPING EFFECT
   ========================================================================== */
function initTypingEffect() {
  const target = document.getElementById('typing-text');
  if (!target) return;

  const titles = [
    'BCA Graduate',
    'MIS & Data Management Professional',
    'Data Entry & Documentation Specialist',
    'SAP S/4HANA Learner',
    'Aspiring Data Analyst',
    'Java & Python Developer'
  ];

  // Respect reduced-motion preference
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    target.textContent = titles[0];
    return;
  }

  let titleIndex = 0;
  let charIndex = titles[0].length;
  let isDeleting = true;
  let pauseTimer = 1500;

  function tick() {
    const current = titles[titleIndex];

    if (isDeleting) {
      charIndex -= 1;
      target.textContent = current.substring(0, charIndex);

      if (charIndex <= 0) {
        isDeleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        setTimeout(tick, 320);
        return;
      }
      setTimeout(tick, 38);
    } else {
      charIndex += 1;
      target.textContent = current.substring(0, charIndex);

      if (charIndex >= current.length) {
        isDeleting = true;
        setTimeout(tick, pauseTimer);
        return;
      }
      setTimeout(tick, 68);
    }
  }

  setTimeout(tick, 1800);
}

/* ==========================================================================
   7. SCROLL REVEAL & VERIFIED METRIC COUNTERS
   ========================================================================== */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const animateValue = (el) => {
    const target = parseFloat(el.dataset.counter);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const suffix = el.dataset.suffix || '';
    const duration = 900;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      el.textContent = `${current.toFixed(decimals)}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = `${target.toFixed(decimals)}${suffix}`;
      }
    };

    requestAnimationFrame(step);
  };

  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateValue(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((c) => observer.observe(c));
}

/* ==========================================================================
   8. INTERACTIVE SKILLS PANEL
   ========================================================================== */
function initSkillInspector() {
  const skillButtons = Array.from(document.querySelectorAll('.skill-btn'));
  const catEl = document.getElementById('skill-inspector-category');
  const titleEl = document.getElementById('skill-inspector-title');
  const levelEl = document.getElementById('skill-inspector-level');
  const descEl = document.getElementById('skill-inspector-desc');
  const usageEl = document.getElementById('skill-inspector-usage');
  const inspector = document.getElementById('skill-inspector');

  if (!skillButtons.length || !titleEl) return;

  const selectSkill = (btn, shouldScrollOnMobile = false) => {
    const key = btn.dataset.skill;
    const info = SKILLS_DATA[key];
    if (!info) return;

    skillButtons.forEach((b) => b.classList.remove('is-selected'));
    btn.classList.add('is-selected');

    catEl.textContent = info.category;
    titleEl.textContent = info.title;
    levelEl.textContent = info.level;
    descEl.textContent = info.description;
    usageEl.textContent = info.usage;

    if (shouldScrollOnMobile && window.innerWidth <= 960 && inspector) {
      inspector.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  skillButtons.forEach((btn) => {
    btn.addEventListener('click', () => selectSkill(btn, true));
  });
}

/* ==========================================================================
   9. PROJECT CATEGORY FILTERING
   ========================================================================== */
function initProjectFilters() {
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));

  if (!filterButtons.length || !projectCards.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      projectCards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });
}

/* ==========================================================================
   10. REUSABLE MODAL (PROJECTS, CERTIFICATES, GUIDES)
   ========================================================================== */
let lastFocusedElement = null;

function openModal(title, htmlContent) {
  const overlay = document.getElementById('app-modal');
  const titleEl = document.getElementById('modal-title');
  const bodyEl = document.getElementById('modal-body');
  const closeBtn = document.getElementById('modal-close-btn');

  if (!overlay || !titleEl || !bodyEl) return;

  lastFocusedElement = document.activeElement;
  titleEl.textContent = title;
  bodyEl.innerHTML = htmlContent;
  overlay.classList.add('is-open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  if (closeBtn) closeBtn.focus();
}

function closeModal() {
  const overlay = document.getElementById('app-modal');
  if (!overlay) return;

  overlay.classList.remove('is-open');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';

  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

function initModals() {
  const overlay = document.getElementById('app-modal');
  const closeBtn = document.getElementById('modal-close-btn');

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay && overlay.classList.contains('is-open')) {
      closeModal();
    }
  });

  // Project Details Modal
  document.querySelectorAll('[data-project-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.projectModal;
      const project = PROJECTS_DATA[key];
      if (!project) return;

      const repoUrl = PORTFOLIO_CONFIG.projectRepos[project.repoKey];
      const tagsHtml = project.technologies
        .map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`)
        .join('');
      const highlightsHtml = project.highlights
        .map((h) => `<li style="margin-bottom:6px;">&bull; ${escapeHtml(h)}</li>`)
        .join('');

      const profileLink = PORTFOLIO_CONFIG.githubProfileUrl || 'https://github.com/shubhamquantum';
      const repoSection = repoUrl
        ? `<a href="${escapeHtml(repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">Open GitHub Repository</a>`
        : `<div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:14px;">
            <a href="${escapeHtml(profileLink)}" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--sm">Visit GitHub Profile</a>
            <a href="#contact" class="btn btn--secondary btn--sm" onclick="document.getElementById('modal-close-btn').click()">Request Walkthrough</a>
          </div>`;

      openModal(
        project.title,
        `
        <div class="modal-preview-box">
          <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)} preview" />
        </div>
        <p>${escapeHtml(project.description)}</p>
        <p><strong>Key Highlights:</strong></p>
        <ul style="color:var(--text-secondary); margin-bottom:16px; padding-left:4px;">
          ${highlightsHtml}
        </ul>
        <div class="project-tags" style="margin-bottom:14px;">${tagsHtml}</div>
        ${repoSection}
        `
      );
    });
  });

  // Certificate Preview Modal
  document.querySelectorAll('[data-cert-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.certModal;
      const cert = PORTFOLIO_CONFIG.certificates[key];
      if (!cert) return;

      const verifyBtnHtml = cert.verifyUrl
        ? `<a href="${escapeHtml(cert.verifyUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">Verify Certificate Online</a>`
        : '';
      const credentialHtml = cert.credentialId
        ? `<p><strong>Certificate ID:</strong> <code>${escapeHtml(cert.credentialId)}</code></p>`
        : '';

      if (cert.file || cert.previewImage) {
        const displaySrc = cert.previewImage || cert.file;
        const isPdf = displaySrc.toLowerCase().endsWith('.pdf');
        const previewHtml = isPdf
          ? `<div class="modal-preview-box"><iframe src="${escapeHtml(displaySrc)}" title="${escapeHtml(cert.title)}" style="height:400px; border:0;"></iframe></div>`
          : `<div class="modal-preview-box"><img src="${escapeHtml(displaySrc)}" alt="${escapeHtml(cert.title)}" /></div>`;

        openModal(
          cert.title,
          `
          ${previewHtml}
          <p><strong>Issuing Organization:</strong> ${escapeHtml(cert.issuer)}</p>
          <p><strong>Completion Date:</strong> ${escapeHtml(cert.date)}</p>
          ${credentialHtml}
          <div style="display:flex; flex-wrap:wrap; gap:10px;">
            ${cert.file ? `<a href="${escapeHtml(cert.file)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">Open Certificate File</a>` : ''}
            ${verifyBtnHtml}
          </div>
          `
        );
      } else {
        openModal(
          cert.title,
          `
          <div class="modal-placeholder-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
            <p style="margin-bottom:8px;"><strong>${cert.verifyUrl ? 'Verified Credential Available Online' : 'Certificate Preview Slot Ready'}</strong></p>
            <p style="font-size:0.9rem; color:var(--text-muted); margin-bottom:0;">
              No local certificate PDF or image has been attached yet.
            </p>
          </div>
          <p><strong>Issuing Organization:</strong> ${escapeHtml(cert.issuer)}</p>
          <p><strong>Completion Date:</strong> ${escapeHtml(cert.date)}</p>
          ${credentialHtml}
          ${verifyBtnHtml ? `<div style="margin-bottom:14px;">${verifyBtnHtml}</div>` : ''}
          <p style="font-size:0.9rem; color:var(--text-muted);">
            <strong>How to attach your local certificate file:</strong><br />
            1. Place your certificate PDF or image inside <code>assets/certificates/</code> (for example: <code>${escapeHtml(cert.expectedFilename)}</code>).<br />
            2. Set <code>PORTFOLIO_CONFIG.certificates['${escapeHtml(key)}'].file</code> in <code>js/script.js</code> to that file path.
          </p>
          `
        );
      }
    });
  });
}

/* ==========================================================================
   11. RESUME DOWNLOAD HANDLER
   ========================================================================== */
function initResumeDownload() {
  const buttons = document.querySelectorAll('[data-resume-trigger]');
  if (!buttons.length) return;

  const triggerFileDownload = (path) => {
    const link = document.createElement('a');
    link.href = path;
    link.setAttribute('download', 'Shubham_Kushwaha_Resume.pdf');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const showMissingResumeGuide = () => {
    openModal(
      'Resume File Not Added Yet',
      `
      <div class="modal-placeholder-box">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
        <p style="margin-bottom:6px;"><strong>Ready for Your Official Resume PDF</strong></p>
        <p style="font-size:0.9rem; color:var(--text-muted); margin-bottom:0;">
          To enable one-click downloads, place your PDF resume at <code>assets/resume/Shubham_Kushwaha_Resume.pdf</code> (or <code>assets/Shubham_Kushwaha_Resume.pdf</code>).
        </p>
      </div>
      <p style="font-size:0.9rem; color:var(--text-muted);">
        A placeholder PDF was intentionally not generated so recruiters only receive your authentic resume.
      </p>
      `
    );
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      // On HTTP/HTTPS, verify file existence before triggering download to prevent 404 downloads
      if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
        for (const path of PORTFOLIO_CONFIG.resumePaths) {
          try {
            const response = await fetch(path, { method: 'HEAD' });
            if (response.ok) {
              triggerFileDownload(path);
              showToast('Downloading Shubham_Kushwaha_Resume.pdf');
              return;
            }
          } catch (_) {
            // Continue checking next fallback path
          }
        }
        showMissingResumeGuide();
      } else {
        // When opened directly via file://, attempt download and remind user if missing
        triggerFileDownload(PORTFOLIO_CONFIG.resumePaths[0]);
        showMissingResumeGuide();
      }
    });
  });
}

/* ==========================================================================
   12. EDITABLE PLACEHOLDER HANDLERS (GITHUB PROFILE & PROJECT REPOS)
   ========================================================================== */
function initPlaceholders() {
  // GitHub profile links
  document.querySelectorAll('[data-github-link]').forEach((link) => {
    if (PORTFOLIO_CONFIG.githubProfileUrl) {
      link.setAttribute('href', PORTFOLIO_CONFIG.githubProfileUrl);
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
      if (link.textContent.includes('Editable GitHub Profile Placeholder')) {
        link.textContent = PORTFOLIO_CONFIG.githubProfileUrl;
      }
    } else {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        openModal(
          'GitHub Profile Placeholder',
          `
          <p>No GitHub profile URL has been configured yet.</p>
          <p>
            To connect your GitHub profile across the hero and contact sections, open <code>js/script.js</code> and update:
          </p>
          <p><code>PORTFOLIO_CONFIG.githubProfileUrl = 'https://github.com/your-username';</code></p>
          `
        );
      });
    }
  });

  // Project GitHub repository buttons
  document.querySelectorAll('[data-project-repo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.projectRepo;
      const project = PROJECTS_DATA[key];
      const url = PORTFOLIO_CONFIG.projectRepos[key];
      if (url) {
        window.open(url, '_blank', 'noopener,noreferrer');
      } else {
        const profileLink = PORTFOLIO_CONFIG.githubProfileUrl || 'https://github.com/shubhamquantum';
        openModal(
          project ? `${project.title} — Source Code` : 'Source Code',
          `
          <p>The public GitHub repository for this project is currently being prepared for release.</p>
          <p style="color:var(--text-muted);">
            You can visit my GitHub profile or reach out through the contact form for a code walkthrough or project details.
          </p>
          <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:14px;">
            <a href="${escapeHtml(profileLink)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">Visit GitHub Profile</a>
            <a href="#contact" class="btn btn--outline btn--sm" onclick="document.getElementById('modal-close-btn').click()">Contact Me</a>
          </div>
          `
        );
      }
    });
  });
}

/* ==========================================================================
   13. CONTACT FORM WITH EMAILJS INTEGRATION
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');
  const submitBtn = document.getElementById('contact-submit-btn');

  if (!form || !statusEl || !submitBtn) return;

  const setStatus = (type, messageHtml) => {
    statusEl.className = `form-status is-visible form-status--${type}`;
    statusEl.innerHTML = messageHtml;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const fullName = form.from_name.value.trim();
    const email = form.reply_to.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    // Basic validation
    if (!fullName || !email || !subject || !message) {
      setStatus('error', 'Please fill in all fields before sending your message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus('error', 'Please enter a valid email address.');
      return;
    }

    const { serviceId, templateId, publicKey } = PORTFOLIO_CONFIG.emailjs;
    const isPlaceholderConfig =
      !serviceId ||
      !templateId ||
      !publicKey ||
      serviceId.startsWith('YOUR_') ||
      templateId.startsWith('YOUR_') ||
      publicKey.startsWith('YOUR_');

    if (isPlaceholderConfig) {
      const mailtoHref = `mailto:shubhamsumahi2004@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${fullName} (${email})\n\n${message}`)}`;
      setStatus(
        'info',
        `EmailJS placeholders are not configured yet (see <code>README.md</code>). You can still <a href="${mailtoHref}" style="text-decoration:underline; font-weight:600;">send this message via your email app</a>.`
      );
      return;
    }

    const btnTextSpan = submitBtn.querySelector('span');
    submitBtn.disabled = true;
    if (btnTextSpan) btnTextSpan.textContent = 'Sending...';

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: {
            from_name: fullName,
            name: fullName,
            reply_to: email,
            email,
            subject,
            title: subject,
            message
          }
        })
      });

      if (!response.ok) {
        const errorDetail = (await response.text()).trim();
        throw new Error(errorDetail ? `${response.status}: ${errorDetail}` : `HTTP ${response.status}`);
      }

      form.reset();
      setStatus('success', 'Thank you! Your message has been sent successfully.');
      showToast('Message sent successfully');
    } catch (err) {
      const reason = err && err.message ? escapeHtml(err.message) : 'Network error';
      const mailtoHref = `mailto:shubhamsumahi2004@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${fullName} (${email})\n\n${message}`)}`;
      setStatus(
        'error',
        `Unable to send message right now (${reason}). Please try again later or <a href="${mailtoHref}" style="text-decoration:underline; font-weight:600;">email directly at shubhamsumahi2004@gmail.com</a>.`
      );
    } finally {
      submitBtn.disabled = false;
      if (btnTextSpan) btnTextSpan.textContent = 'Send Message';
    }
  });
}

/* ==========================================================================
   14. DESKTOP-ONLY CURSOR GLOW & UTILITIES
   ========================================================================== */
function initCursorGlow() {
  const glow = document.getElementById('cursor-glow');
  if (!glow) return;

  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!isFinePointer || prefersReduced) return;

  window.addEventListener(
    'mousemove',
    (e) => {
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
      glow.style.opacity = '1';
    },
    { passive: true }
  );

  document.addEventListener('mouseleave', () => {
    glow.style.opacity = '0';
  });
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('is-visible');

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2600);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
