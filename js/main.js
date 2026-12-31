/**
 * DeveloperFolio-Inspired Interactive Portfolio Engine
 * Author: Nithin Pathikonda
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Theme Toggle Functionality (Dark / Light Mode)
  initTheme();

  // 2. Dynamic Typewriter Effect for Hero
  initTypewriter();

  // 3. Mobile Navigation Toggle
  initMobileNav();

  // 4. Scroll Active Navigation Highlight
  initScrollSpy();

  // 5. Copy Email to Clipboard
  initCopyEmail();

  // 6. Check URL for direct deep-link to Kanso Showcase
  checkUrlForKanso();

  // 7. Ensure clicking any section anchor closes modal
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
      const href = link.getAttribute('href');
      if (href && href !== '#kanso-showcase' && href !== '#kanso') {
        const modal = document.getElementById('kansoModal');
        if (modal && modal.classList.contains('open')) {
          closeKansoModal();
        }
      }
    });
  });
});

window.addEventListener('hashchange', () => {
  const hash = (window.location.hash || '').toLowerCase();
  if (hash === '#kanso-showcase' || hash === '#kanso') {
    openKansoModal();
  } else {
    const modal = document.getElementById('kansoModal');
    if (modal && modal.classList.contains('open')) {
      closeKansoModal();
    }
  }
});

/* --------------------------------------------------------------------------
   THEME TOGGLE
   -------------------------------------------------------------------------- */
function initTheme() {
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;

  // Retrieve stored theme or default to system preference (or dark)
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const currentTheme = savedTheme || (prefersDark ? 'dark' : 'dark');

  root.setAttribute('data-theme', currentTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const activeTheme = root.getAttribute('data-theme');
      const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
    });
  }
}

/* --------------------------------------------------------------------------
   TYPEWRITER EFFECT
   -------------------------------------------------------------------------- */
function initTypewriter() {
  const typedTextSpan = document.getElementById('typedText');
  if (!typedTextSpan) return;
  // Keep the static role text for people who prefer less motion
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const roles = [
    'Software Developer (SDE 1) @ HPE',
    'High-Throughput Go Microservices',
    'Enterprise Agentic AI & MCP Systems',
    'Distributed Systems & Cloud Engineer',
    'Kubernetes & Platform Reliability'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typingSpeed = 80;
  const deletingSpeed = 40;
  const delayBetweenRoles = 1800;

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typedTextSpan.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typedTextSpan.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    let currentSpeed = isDeleting ? deletingSpeed : typingSpeed;

    if (!isDeleting && charIndex === currentRole.length) {
      currentSpeed = delayBetweenRoles;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      currentSpeed = 300;
    }

    setTimeout(type, currentSpeed);
  }

  type();
}

/* --------------------------------------------------------------------------
   MOBILE NAV TOGGLE
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('active');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

/* --------------------------------------------------------------------------
   SCROLL SPY (ACTIVE NAV LINK)
   -------------------------------------------------------------------------- */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = sectionId;
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   COPY EMAIL
   -------------------------------------------------------------------------- */
function initCopyEmail() {
  const copyBtn = document.getElementById('copyEmailBtn');
  const emailText = document.getElementById('emailText');

  if (copyBtn && emailText) {
    copyBtn.addEventListener('click', () => {
      const email = emailText.textContent.trim();
      navigator.clipboard.writeText(email).then(() => {
        const icon = copyBtn.querySelector('i');
        icon.className = 'fa-solid fa-check text-green';
        setTimeout(() => {
          icon.className = 'fa-regular fa-copy';
        }, 2000);
      }).catch(err => {
        console.error('Failed to copy email:', err);
      });
    });
  }
}

/* --------------------------------------------------------------------------
   CONTACT FORM SUBMISSION HANDLER
   -------------------------------------------------------------------------- */
function handleFormSubmit(event) {
  event.preventDefault();

  const name = document.getElementById('senderName').value;
  const email = document.getElementById('senderEmail').value;
  const subject = document.getElementById('senderSubject').value;
  const message = document.getElementById('senderMessage').value;

  const mailtoBody = encodeURIComponent(
    `Hi Nithin,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n`
  );
  const mailtoSubject = encodeURIComponent(subject);
  const mailtoLink = `mailto:nithinpathikonda360@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

  const toast = document.getElementById('formSuccessToast');
  if (toast) {
    toast.style.display = 'block';
    setTimeout(() => {
      toast.style.display = 'none';
    }, 4500);
  }

  // Open default email client
  window.location.href = mailtoLink;
}

/* --------------------------------------------------------------------------
   REWOVE (FORMERLY KANSO) SHOWCASE MODAL CONTROLLER
   -------------------------------------------------------------------------- */
const kansoSlides = [
  {
    img: 'assets/rewove/routines.jpg',
    badge: 'Daily Routines',
    title: 'Miss a Day, Keep Your Streak',
    desc: 'Miss one day and a grace shield keeps your streak alive. Miss two in a row and it resets. The rule comes from Atomic Habits, and it takes the guilt out of an off day.',
    bullets: [
      'One-tap check-ins, plus a weekly strip to correct past days',
      'Priorities on a list or a four-quadrant Eisenhower matrix',
      'Works fully offline, with no account needed'
    ]
  },
  {
    img: 'assets/rewove/matrix.jpg',
    badge: 'Never Miss Twice Calendar',
    title: 'Your Whole Month at a Glance',
    desc: 'A calendar of dots shows which days were done, which were saved by a shield, and which were missed.',
    bullets: [
      'Week, month and year views',
      'Filter by a single routine',
      'Tap a day to see what was completed and the time focused'
    ]
  },
  {
    img: 'assets/rewove/analytics.jpg',
    badge: 'Analytics',
    title: 'See What Is Really Working',
    desc: 'A 30-day consistency ring and per-routine history show how each habit is going, including how often you bounce back after a miss.',
    bullets: [
      'Bounce-back rate after missed days',
      '14-day dot chain for every routine',
      'Charts drawn with react-native-svg, with no charting library'
    ]
  },
  {
    img: 'assets/rewove/focus.jpg',
    badge: 'Focus Timer',
    title: 'Calm, Timed Focus Sessions',
    desc: 'Pomodoro-style sessions with a guided breathing rhythm and ambient sound, linked to the routine you are working on.',
    bullets: [
      'Presets, plus hour targets such as 10h, 50h or 100h',
      'Lock in pins the app to the screen on Android',
      'Optional Do Not Disturb while a session runs on Android'
    ]
  },
  {
    img: 'assets/rewove/widgets.jpg',
    badge: 'Home Screen Widgets',
    title: 'Check In From Your Home Screen',
    desc: 'See today\'s routines and check them off without opening the app.',
    bullets: [
      'Today widget with one-tap check-in',
      'Spotlight widget for a single routine and its recent days',
      'Android widgets built as a local native Expo module'
    ]
  }
];

let currentKansoIndex = 0;

function openKansoModal() {
  const modal = document.getElementById('kansoModal');
  if (modal) {
    modal.classList.add('open');
    modal.style.display = 'flex';
    modal.style.opacity = '1';
    modal.style.pointerEvents = 'auto';
    document.body.style.overflow = 'hidden';
    if (typeof switchKansoSlide === 'function') {
      switchKansoSlide(0);
    }
    const cleanUrl = window.location.protocol + '//' + window.location.host + window.location.pathname + '#kanso-showcase';
    if (window.location.href !== cleanUrl) {
      window.history.replaceState(null, '', cleanUrl);
    }
  }
}

function closeKansoModal() {
  const modal = document.getElementById('kansoModal');
  if (modal) {
    modal.classList.remove('open');
    modal.style.display = 'none';
    modal.style.opacity = '0';
    modal.style.pointerEvents = 'none';
    document.body.style.overflow = '';
  }
  const currentHash = window.location.hash;
  const targetHash = (currentHash === '#kanso-showcase' || currentHash === '#kanso') ? '#projects' : (currentHash || '#projects');
  const cleanUrl = window.location.protocol + '//' + window.location.host + window.location.pathname + targetHash;
  window.history.replaceState(null, '', cleanUrl);
}

let kansoInitialChecked = false;
function checkUrlForKanso() {
  if (kansoInitialChecked) return;
  const hash = (window.location.hash || '').toLowerCase();
  const search = (window.location.search || '').toLowerCase();
  if (hash === '#kanso-showcase' || hash === '#kanso' || search.indexOf('kanso') !== -1) {
    kansoInitialChecked = true;
    setTimeout(() => {
      const card = document.getElementById('kanso-showcase') || document.getElementById('projects');
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      openKansoModal();
    }, 120);
  }
}

function handleKansoModalBackdrop(event) {
  if (event && event.target && event.target.id === 'kansoModal') {
    closeKansoModal();
  }
}

function switchKansoSlide(index) {
  currentKansoIndex = index;
  const slide = kansoSlides[index];
  if (!slide) return;

  const img = document.getElementById('kansoSlideImg');
  const badge = document.getElementById('kansoSlideBadge');
  const title = document.getElementById('kansoSlideTitle');
  const desc = document.getElementById('kansoSlideDesc');
  const bullets = document.getElementById('kansoSlideBullets');

  if (img) img.src = slide.img;
  if (badge) badge.textContent = slide.badge;
  if (title) title.textContent = slide.title;
  if (desc) desc.textContent = slide.desc;
  if (bullets) {
    bullets.innerHTML = slide.bullets
      .map(b => `<li><i class="fa-solid fa-circle-check"></i> ${b}</li>`)
      .join('');
  }

  for (let i = 0; i < kansoSlides.length; i++) {
    const tab = document.getElementById(`kansoTab${i}`);
    if (tab) {
      if (i === index) {
        tab.classList.add('active');
      } else {
        tab.classList.remove('active');
      }
    }
  }
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' || e.key === 'Esc') {
    closeKansoModal();
  }
});

// Expose modal controller globally for inline event handlers and tests
window.openKansoModal = openKansoModal;
window.closeKansoModal = closeKansoModal;
window.handleKansoModalBackdrop = handleKansoModalBackdrop;
window.switchKansoSlide = switchKansoSlide;
window.checkUrlForKanso = checkUrlForKanso;

