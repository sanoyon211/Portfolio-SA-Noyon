// ===========================
// MENU TOGGLE
// ===========================
const menuButton = document.getElementById('menuButton');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');

function openSidebar() {
  sidebar.classList.add('open');
  overlay.classList.add('active');
  menuButton.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeSidebar() {
  sidebar.classList.remove('open');
  overlay.classList.remove('active');
  menuButton.classList.remove('open');
  document.body.style.overflow = '';
}

menuButton.addEventListener('click', () => {
  if (sidebar.classList.contains('open')) {
    closeSidebar();
  } else {
    openSidebar();
  }
});

overlay.addEventListener('click', closeSidebar);

// ===========================
// SMOOTH SCROLL + ACTIVE NAV
// ===========================
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    const target = document.querySelector(targetId);
    if (target) {
      const offset = window.innerWidth <= 768 ? 70 : 0;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    // Close sidebar on mobile after click
    if (window.innerWidth <= 768) closeSidebar();
  });
});

// Active section highlight on scroll
function updateActiveNav() {
  const scrollY = window.scrollY;
  const offset = window.innerWidth <= 768 ? 80 : 60;

  let currentSection = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - offset;
    const sectionBottom = sectionTop + section.offsetHeight;
    if (scrollY >= sectionTop && scrollY < sectionBottom) {
      currentSection = section.id;
    }
  });

  // Fallback: শেষ section এর পরে গেলে সেটাকেই active রাখো
  if (!currentSection && sections.length > 0) {
    const last = sections[sections.length - 1];
    if (scrollY >= last.offsetTop - offset) {
      currentSection = last.id;
    }
  }

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('data-section') === currentSection) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav(); // পেজ লোড হলে সাথে সাথে চেক করো

// ===========================
// SCROLL REVEAL ANIMATIONS
// ===========================
const revealElements = document.querySelectorAll(
  '.info-card, .skill-card, .project-card, .edu-content, .contact-card',
);

revealElements.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 },
);

revealElements.forEach(el => revealObserver.observe(el));

// ===========================
// TYPING EFFECT (hero subtitle)
// ===========================
const subtitleEl = document.querySelector('.hero-subtitle');
if (subtitleEl) {
  const texts = ['Front-End Developer', 'React.js Developer', 'UI Builder'];
  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let fullText = '';

  function typeEffect() {
    fullText = texts[textIndex];
    if (!isDeleting) {
      subtitleEl.textContent = fullText.substring(0, charIndex + 1);
      charIndex++;
      if (charIndex === fullText.length) {
        isDeleting = true;
        setTimeout(typeEffect, 1800);
        return;
      }
    } else {
      subtitleEl.textContent = fullText.substring(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
      }
    }
    const speed = isDeleting ? 60 : 100;
    setTimeout(typeEffect, speed);
  }

  setTimeout(typeEffect, 1000);
}

// ===========================
// CLOSE SIDEBAR ON RESIZE
// ===========================
window.addEventListener('resize', () => {
  if (window.innerWidth > 768) closeSidebar();
});

// ===========================
// CONTACT FORM
// ===========================
const sendBtn = document.getElementById('sendBtn');
const formSuccess = document.getElementById('formSuccess');

if (sendBtn) {
  sendBtn.addEventListener('click', () => {
    const name = document.getElementById('msg-name').value.trim();
    const email = document.getElementById('msg-email').value.trim();
    const subject = document.getElementById('msg-subject').value.trim();
    const body = document.getElementById('msg-body').value.trim();

    // Simple validation
    if (!name || !email || !subject || !body) {
      // Shake empty fields
      [
        document.getElementById('msg-name'),
        document.getElementById('msg-email'),
        document.getElementById('msg-subject'),
        document.getElementById('msg-body'),
      ].forEach(el => {
        if (!el.value.trim()) {
          el.style.borderColor = '#f87171';
          el.style.boxShadow = '0 0 0 3px rgba(248,113,113,0.15)';
          setTimeout(() => {
            el.style.borderColor = '';
            el.style.boxShadow = '';
          }, 2000);
        }
      });
      return;
    }

    // Open mailto link
    const mailtoLink = `mailto:sanoyon211@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${body}`)}`;
    window.location.href = mailtoLink;

    // Show success message
    formSuccess.classList.add('show');
    sendBtn.disabled = true;
    sendBtn.style.opacity = '0.6';

    // Reset after 4s
    setTimeout(() => {
      formSuccess.classList.remove('show');
      sendBtn.disabled = false;
      sendBtn.style.opacity = '1';
      document.getElementById('msg-name').value = '';
      document.getElementById('msg-email').value = '';
      document.getElementById('msg-subject').value = '';
      document.getElementById('msg-body').value = '';
    }, 4000);
  });
}
