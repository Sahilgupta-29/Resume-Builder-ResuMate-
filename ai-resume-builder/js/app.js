/* ═══════════════════════════════════════════════════════════
   ResuMatee AI — Main Application Controller
   ═══════════════════════════════════════════════════════════ */

// ─── State ───
let currentStep = 1;
const totalSteps = 6;
let currentTemplate = 'classic';
let resumeData = {};

// ─── AI Enhancement Phrases ───
const aiPhrases = {
  summary: [
    "Results-driven {title} with a passion for building scalable, high-performance solutions. Bringing a strong foundation in modern technologies alongside excellent collaboration and problem-solving abilities. Committed to delivering clean, maintainable code and driving impactful outcomes in fast-paced environments.",
    "Highly motivated {title} with extensive experience in designing and implementing innovative solutions. Adept at translating complex requirements into elegant, user-centric applications. Passionate about continuous learning and staying at the forefront of emerging technologies.",
    "Dynamic and detail-oriented {title} dedicated to crafting exceptional digital experiences. Proven track record of delivering projects on time while maintaining the highest quality standards. Skilled in cross-functional collaboration and agile methodologies.",
    "Innovative {title} with a strong analytical mindset and a deep commitment to technical excellence. Experienced in full-cycle software development, from ideation to deployment. Known for writing clean, well-documented code and mentoring junior developers."
  ],
  experience: [
    "Spearheaded the development of key features that improved user engagement by 40%. Collaborated with cross-functional teams to define technical requirements and deliver high-quality solutions on schedule. Implemented best practices for code quality, including comprehensive testing and CI/CD pipelines.",
    "Led the architecture and implementation of scalable microservices, reducing system latency by 35%. Mentored a team of junior developers and conducted regular code reviews to maintain quality standards. Drove adoption of new technologies that improved development velocity by 25%.",
    "Designed and built responsive web applications serving over 100,000 daily active users. Optimized database queries and API endpoints, resulting in a 50% improvement in page load times. Actively contributed to sprint planning and retrospectives in an agile environment.",
    "Developed and maintained mission-critical applications with 99.9% uptime. Implemented automated testing frameworks that reduced bug regression by 60%. Partnered with product and design teams to deliver features aligned with business objectives."
  ],
  project: [
    "Engineered a full-stack application featuring real-time data synchronization, role-based access control, and responsive design. Utilized modern frameworks and cloud services to ensure scalability and performance. The project showcases clean architecture patterns and comprehensive test coverage.",
    "Built an end-to-end solution that streamlines workflow processes and enhances user productivity. Implemented advanced features including real-time notifications, data visualization dashboards, and third-party API integrations. Deployed using containerized infrastructure for seamless scalability.",
    "Developed an innovative platform that leverages modern web technologies to deliver a seamless user experience. Key features include intuitive UI design, efficient state management, and optimized performance across all devices. Documented thoroughly with a focus on maintainability."
  ]
};

// ─── Initialization ───
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollAnimations();
  initTagInputs();
  initStatCounters();
  loadFromLocalStorage();
});

// ─── Navbar ───
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('active');
  });

  // Close mobile menu on link click
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
    });
  });
}

// ─── Scroll Animations ───
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('[data-aos]').forEach(el => observer.observe(el));
}

// ─── Stat Counter Animation ───
function initStatCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-target'));
        animateCounter(el, target);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.stat-number').forEach(el => observer.observe(el));
}

function animateCounter(el, target) {
  let current = 0;
  const increment = target / 40;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current);
    }
  }, 30);
}

// ─── Navigation Helpers ───
function scrollToBuilder() {
  const builder = document.getElementById('builder');
  builder.style.display = 'block';
  setTimeout(() => builder.scrollIntoView({ behavior: 'smooth' }), 50);
}

// ─── Step Navigation ───
function updateProgressBar() {
  const fill = document.getElementById('progressFill');
  const percentage = ((currentStep - 1) / (totalSteps - 1)) * 100;
  fill.style.width = percentage + '%';

  document.querySelectorAll('.progress-step').forEach((step, i) => {
    const stepNum = i + 1;
    step.classList.remove('active', 'completed');
    if (stepNum === currentStep) step.classList.add('active');
    else if (stepNum < currentStep) step.classList.add('completed');
  });

  // Button visibility
  document.getElementById('prevBtn').style.visibility = currentStep === 1 ? 'hidden' : 'visible';
  const nextBtn = document.getElementById('nextBtn');
  if (currentStep === totalSteps) {
    nextBtn.innerHTML = '<i class="fas fa-eye"></i> Preview Resume';
  } else {
    nextBtn.innerHTML = 'Next <i class="fas fa-arrow-right"></i>';
  }
}

function nextStep() {
  if (currentStep === totalSteps) {
    generateResume();
    return;
  }
  // Hide current step
  document.getElementById(`step-${currentStep}`).classList.remove('active');
  currentStep++;
  document.getElementById(`step-${currentStep}`).classList.add('active');
  updateProgressBar();
  saveToLocalStorage();
  // scroll to top of form
  document.querySelector('.form-wrapper').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function prevStep() {
  if (currentStep === 1) return;
  document.getElementById(`step-${currentStep}`).classList.remove('active');
  currentStep--;
  document.getElementById(`step-${currentStep}`).classList.add('active');
  updateProgressBar();
  document.querySelector('.form-wrapper').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ─── Generate Resume ───
function generateResume() {
  collectFormData();
  saveToLocalStorage();

  // Show preview section
  document.getElementById('builder').style.display = 'none';
  const previewSection = document.getElementById('preview-section');
  previewSection.style.display = 'block';
  previewSection.scrollIntoView({ behavior: 'smooth' });

  renderTemplate(currentTemplate);
  showToast('Resume generated successfully!');
}

function goBackToForm() {
  document.getElementById('preview-section').style.display = 'none';
  document.getElementById('portfolio-section').style.display = 'none';
  document.getElementById('builder').style.display = 'block';
  document.getElementById('builder').scrollIntoView({ behavior: 'smooth' });
}

function selectTemplate(name) {
  currentTemplate = name;
  document.querySelectorAll('.template-option').forEach(el => {
    el.classList.toggle('active', el.dataset.template === name);
  });
  renderTemplate(name);
}

function renderTemplate(name) {
  const container = document.getElementById('resumePreview');
  switch (name) {
    case 'classic': container.innerHTML = classicTemplate(resumeData); break;
    case 'modern': container.innerHTML = modernTemplate(resumeData); break;
    case 'minimal': container.innerHTML = minimalTemplate(resumeData); break;
    case 'creative': container.innerHTML = creativeTemplate(resumeData); break;
  }
}

// ─── Portfolio ───
function showPortfolio() {
  document.getElementById('preview-section').style.display = 'none';
  const portfolioSection = document.getElementById('portfolio-section');
  portfolioSection.style.display = 'block';
  portfolioSection.scrollIntoView({ behavior: 'smooth' });

  const frame = document.getElementById('portfolioFrame');
  const html = generatePortfolioHTML(resumeData);
  frame.srcdoc = html;
}

function hidePortfolio() {
  document.getElementById('portfolio-section').style.display = 'none';
  const previewSection = document.getElementById('preview-section');
  previewSection.style.display = 'block';
  previewSection.scrollIntoView({ behavior: 'smooth' });
}

// ─── AI Enhancement ───
function enhanceText(fieldId) {
  const textarea = document.getElementById(fieldId);
  const btn = textarea.closest('.textarea-wrapper').querySelector('.ai-btn');
  const title = document.getElementById('jobTitle')?.value || 'professional';

  btn.classList.add('loading');
  btn.innerHTML = '<i class="fas fa-spinner"></i> Enhancing...';

  setTimeout(() => {
    let phrases;
    if (fieldId === 'summary') {
      phrases = aiPhrases.summary;
    } else {
      phrases = aiPhrases.experience;
    }

    const phrase = phrases[Math.floor(Math.random() * phrases.length)].replace('{title}', title);

    if (textarea.value.trim() === '') {
      textarea.value = phrase;
    } else {
      // Enhance existing text - prepend a power phrase
      const existing = textarea.value.trim();
      textarea.value = phrase;
    }

    btn.classList.remove('loading');
    btn.innerHTML = '<i class="fas fa-wand-magic-sparkles"></i> AI Enhance';
    showToast('Text enhanced with AI suggestion!');
  }, 800);
}

function enhanceTextarea(btn) {
  const textarea = btn.closest('.textarea-wrapper').querySelector('textarea');
  const isExperience = textarea.classList.contains('exp-description');
  const phrases = isExperience ? aiPhrases.experience : aiPhrases.project;

  btn.classList.add('loading');
  btn.innerHTML = '<i class="fas fa-spinner"></i>';

  setTimeout(() => {
    const phrase = phrases[Math.floor(Math.random() * phrases.length)];
    textarea.value = phrase;
    btn.classList.remove('loading');
    btn.innerHTML = '<i class="fas fa-wand-magic-sparkles"></i> AI';
    showToast('Text enhanced!');
  }, 600);
}

// ─── Toast ───
function showToast(message) {
  const toast = document.getElementById('toast');
  document.getElementById('toastMessage').textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ─── Tag Inputs ───
function initTagInputs() {
  setupTagInput('technicalSkills', 'techSkillsTags');
  setupTagInput('softSkills', 'softSkillsTags');
  setupTagInput('languages', 'languagesTags');
}

function setupTagInput(inputId, containerId) {
  const input = document.getElementById(inputId);
  const container = document.getElementById(containerId);

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const value = input.value.replace(',', '').trim();
      if (value) {
        addTag(container, value);
        input.value = '';
      }
    }
    if (e.key === 'Backspace' && input.value === '') {
      const tags = container.querySelectorAll('.skill-tag');
      if (tags.length > 0) tags[tags.length - 1].remove();
    }
  });
}

function addTag(container, text) {
  const tag = document.createElement('span');
  tag.className = 'skill-tag';
  tag.innerHTML = `${text}<button type="button" class="remove-tag" onclick="this.parentElement.remove()">×</button>`;
  container.appendChild(tag);
}

function getTagValues(containerId) {
  return Array.from(document.getElementById(containerId).querySelectorAll('.skill-tag'))
    .map(tag => tag.textContent.replace('×', '').trim());
}

// ─── Local Storage ───
function saveToLocalStorage() {
  collectFormData();
  try {
    localStorage.setItem('resuMateeData', JSON.stringify(resumeData));
  } catch (e) { /* ignore */ }
}

function loadFromLocalStorage() {
  try {
    const saved = localStorage.getItem('resuMateeData');
    if (!saved) return;
    const data = JSON.parse(saved);

    // Populate personal info
    if (data.fullName) document.getElementById('fullName').value = data.fullName;
    if (data.jobTitle) document.getElementById('jobTitle').value = data.jobTitle;
    if (data.email) document.getElementById('email').value = data.email;
    if (data.phone) document.getElementById('phone').value = data.phone;
    if (data.location) document.getElementById('location').value = data.location;
    if (data.linkedin) document.getElementById('linkedin').value = data.linkedin;
    if (data.github) document.getElementById('github').value = data.github;
    if (data.website) document.getElementById('website').value = data.website;
    if (data.summary) document.getElementById('summary').value = data.summary;

    // Populate skills as tags
    if (data.technicalSkills) data.technicalSkills.forEach(s => addTag(document.getElementById('techSkillsTags'), s));
    if (data.softSkills) data.softSkills.forEach(s => addTag(document.getElementById('softSkillsTags'), s));
    if (data.languages) data.languages.forEach(s => addTag(document.getElementById('languagesTags'), s));

    showToast('Previous data restored!');
  } catch (e) { /* ignore */ }
}

// ─── Collect Form Data ───
function collectFormData() {
  resumeData = {
    fullName: document.getElementById('fullName').value.trim(),
    jobTitle: document.getElementById('jobTitle').value.trim(),
    email: document.getElementById('email').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    location: document.getElementById('location').value.trim(),
    linkedin: document.getElementById('linkedin').value.trim(),
    github: document.getElementById('github').value.trim(),
    website: document.getElementById('website').value.trim(),
    summary: document.getElementById('summary').value.trim(),
    technicalSkills: getTagValues('techSkillsTags'),
    softSkills: getTagValues('softSkillsTags'),
    languages: getTagValues('languagesTags'),
    education: collectEntries('educationEntries', ['edu-degree', 'edu-institution', 'edu-year', 'edu-gpa'], ['degree', 'institution', 'year', 'gpa']),
    experience: collectEntries('experienceEntries', ['exp-company', 'exp-role', 'exp-duration', 'exp-location', 'exp-description'], ['company', 'role', 'duration', 'location', 'description']),
    projects: collectEntries('projectEntries', ['proj-name', 'proj-tech', 'proj-link', 'proj-description'], ['name', 'tech', 'link', 'description']),
    certifications: collectEntries('certEntries', ['cert-name', 'cert-issuer', 'cert-year'], ['name', 'issuer', 'year']),
    achievements: collectEntries('achievementEntries', ['ach-description'], ['description'])
  };

  // Filter empty entries
  resumeData.education = resumeData.education.filter(e => e.degree || e.institution);
  resumeData.experience = resumeData.experience.filter(e => e.company || e.role);
  resumeData.projects = resumeData.projects.filter(e => e.name);
  resumeData.certifications = resumeData.certifications.filter(e => e.name);
  resumeData.achievements = resumeData.achievements.filter(e => e.description);
}

function collectEntries(containerId, classNames, keys) {
  const entries = [];
  const cards = document.getElementById(containerId).querySelectorAll('.entry-card');
  cards.forEach(card => {
    const entry = {};
    classNames.forEach((cls, i) => {
      const el = card.querySelector(`.${cls}`);
      entry[keys[i]] = el ? el.value.trim() : '';
    });
    entries.push(entry);
  });
  return entries;
}
