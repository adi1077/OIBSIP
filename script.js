// Typing effect
const typingEffect = document.getElementById('typing-effect');
if (typingEffect) {
  const roles = [
    'Web Development Enthusiast',
    'Data Science Learner',
    'Problem Solver'
  ];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeRole() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      charIndex--;
    } else {
      charIndex++;
    }

    typingEffect.textContent = currentRole.substring(0, charIndex);

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentRole.length) {
      typeSpeed = 2000; // Pause before deleting
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typeSpeed = 500; // Pause before typing next role
    }

    setTimeout(typeRole, typeSpeed);
  }

  typeRole();
}

const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');
const currentYear = document.getElementById('current-year');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });
}

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
  });
});

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-menu a');

const observerOptions = {
  threshold: 0.55,
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const id = entry.target.id;
    const navItem = document.querySelector(`.nav-menu a[href="#${id}"]`);

    if (entry.isIntersecting) {
      navItems.forEach((item) => item.classList.remove('active'));
      if (navItem) {
        navItem.classList.add('active');
      }
    }
  });
}, observerOptions);

sections.forEach((section) => sectionObserver.observe(section));
