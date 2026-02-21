// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const mobileThemeToggle = document.getElementById('mobile-theme-toggle');
const sunIcon = document.getElementById('sun-icon');
const moonIcon = document.getElementById('moon-icon');
const themeText = document.getElementById('theme-text');
const mobileSunIcon = document.getElementById('mobile-sun-icon');
const mobileMoonIcon = document.getElementById('mobile-moon-icon');
const mobileThemeText = document.getElementById('mobile-theme-text');
const html = document.documentElement;

// Check for saved theme preference or default to dark
const savedTheme = localStorage.getItem('theme') || 'dark';
if (savedTheme === 'dark') {
  html.classList.add('dark');
  updateThemeIcons('dark');
} else {
  updateThemeIcons('light');
}

function updateThemeIcons(theme) {
  if (theme === 'dark') {
    sunIcon.classList.remove('hidden');
    moonIcon.classList.add('hidden');
    themeText.textContent = 'Light Mode';
    mobileSunIcon.classList.remove('hidden');
    mobileMoonIcon.classList.add('hidden');
    mobileThemeText.textContent = 'Light Mode';
  } else {
    sunIcon.classList.add('hidden');
    moonIcon.classList.remove('hidden');
    themeText.textContent = 'Dark Mode';
    mobileSunIcon.classList.add('hidden');
    mobileMoonIcon.classList.remove('hidden');
    mobileThemeText.textContent = 'Dark Mode';
  }
}

function toggleTheme() {
  if (html.classList.contains('dark')) {
    html.classList.remove('dark');
    localStorage.setItem('theme', 'light');
    updateThemeIcons('light');
  } else {
    html.classList.add('dark');
    localStorage.setItem('theme', 'dark');
    updateThemeIcons('dark');
  }
}

themeToggle.addEventListener('click', toggleTheme);
mobileThemeToggle.addEventListener('click', toggleTheme);

// Mobile Menu
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuClose = document.getElementById('mobile-menu-close');
const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
const menuIcon = document.getElementById('menu-icon');
const closeIcon = document.getElementById('close-icon');

function openMobileMenu() {
  mobileMenu.classList.add('open');
  menuIcon.classList.add('hidden');
  closeIcon.classList.remove('hidden');
}

function closeMobileMenu() {
  mobileMenu.classList.remove('open');
  menuIcon.classList.remove('hidden');
  closeIcon.classList.add('hidden');
}

mobileMenuBtn.addEventListener('click', () => {
  if (mobileMenu.classList.contains('open')) {
    closeMobileMenu();
  } else {
    openMobileMenu();
  }
});

mobileMenuClose.addEventListener('click', closeMobileMenu);
mobileMenuOverlay.addEventListener('click', closeMobileMenu);

// Close mobile menu when clicking on nav links
document.querySelectorAll('#mobile-menu .nav-link').forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});

// Active Navigation Link
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveNav() {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollY >= sectionTop - sectionHeight / 3) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('data-section') === current) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveNav);

// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

function reveal() {
  revealElements.forEach(element => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;

    if (elementTop < windowHeight - elementVisible) {
      element.classList.add('visible');
    }
  });
}

// Counter animation for stat numbers
function animateValue(el, start, end, duration) {
  if (start === end) {
    el.textContent = end;
    el.dataset.animated = 'true';
    return;
  }
  let startTime = null;
  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    const value = Math.floor(progress * (end - start) + start);
    el.textContent = value;
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = end;
      el.dataset.animated = 'true';
    }
  }
  requestAnimationFrame(step);
}

function animateCounters() {
  const counters = document.querySelectorAll('.stat-number');
  counters.forEach(counter => {
    if (counter.dataset.animated) return;
    const rect = counter.getBoundingClientRect();
    if (rect.top < window.innerHeight - 150) {
      const target = parseInt(counter.getAttribute('data-target') || counter.textContent.replace(/\D/g, ''), 10) || 0;
      animateValue(counter, 0, target, 1400);
    }
  });
}

window.addEventListener('scroll', reveal);
// Trigger reveal on load
reveal();
// Trigger counters check on load and on scroll
animateCounters();
window.addEventListener('scroll', animateCounters);

// Typing Effect
const typedTextElement = document.getElementById('typed-text');
const fullText = 'Web Developer | IT Service Desk Analyst | Network Support';
let charIndex = 0;

function typeText() {
  if (charIndex < fullText.length) {
    typedTextElement.textContent += fullText.charAt(charIndex);
    charIndex++;
    setTimeout(typeText, 50);
  }
}

// Start typing after a short delay
setTimeout(typeText, 500);

// Download Resume Function
function downloadResume() {
  // Create a simple text file as resume
  const resumeContent = `KEVIN GANGOSO
IT Service Desk Analyst | Web Developer | Network Support
Philippines | kevin@email.com

PROFESSIONAL SUMMARY
Enthusiastic IT professional with a strong background in providing helpdesk support and troubleshooting a wide range of hardware, software, and network issues.

EXPERIENCE
H2 Software - IT Service Desk Analyst (Contract) | April 2025 - Present
• Resolve technical issues including hardware, software, and network problems
• Assist users in troubleshooting to minimize downtime

Conti's Specialty Food Inc. - Network Support Intern
• Reduced network downtime by 40%
• Developed network mapping for 100+ locations

Conti's Specialty Food Inc. - Web Developer Intern
• Implemented payment systems for 70+ store locations
• Developed unique store code system

TECHNICAL SKILLS
HTML, CSS, JavaScript, React, Bootstrap, Tailwind CSS, PHP, MySQL, GitHub, Microsoft Office 365, Software/Hardware Troubleshooting, Network Troubleshooting, Ivanti, PRTG, Zabbix

EDUCATION
Bachelor's Degree in Information Systems
`;
  const blob = new Blob([resumeContent], { type: 'text/plain' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'KevinGangoso_Resume.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);
}
