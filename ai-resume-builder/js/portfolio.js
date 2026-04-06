/* ═══════════════════════════════════════════════════════════
   ResuMatee AI — Portfolio Generator
   ═══════════════════════════════════════════════════════════ */

function generatePortfolioHTML(d) {
  const name = d.fullName || 'Your Name';
  const title = d.jobTitle || 'Professional';
  const allSkills = [...(d.technicalSkills || []), ...(d.softSkills || [])];

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${name} — Portfolio</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body { font-family: 'Inter', sans-serif; background: #06080f; color: #f0f0f5; line-height: 1.6; }

    /* Nav */
    .p-nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 100;
      background: rgba(6,8,15,0.85); backdrop-filter: blur(16px);
      border-bottom: 1px solid rgba(79,70,229,0.1);
      padding: 16px 32px; display: flex; align-items: center; justify-content: space-between;
    }
    .p-nav-name { font-family: 'Outfit', sans-serif; font-size: 1.2rem; font-weight: 700; }
    .p-nav-name span { background: linear-gradient(135deg, #4f46e5, #06b6d4); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .p-nav-links { display: flex; gap: 24px; }
    .p-nav-links a { color: #9ca3c0; font-size: 0.88rem; font-weight: 500; transition: 0.3s; }
    .p-nav-links a:hover { color: #f0f0f5; }
    a { text-decoration: none; color: inherit; }

    /* Hero */
    .p-hero {
      min-height: 100vh; display: flex; flex-direction: column;
      align-items: center; justify-content: center; text-align: center;
      padding: 120px 24px 80px; position: relative; overflow: hidden;
    }
    .p-hero::before {
      content: ''; position: absolute; width: 600px; height: 600px;
      background: radial-gradient(circle, rgba(79,70,229,0.15), transparent 70%);
      top: -100px; left: -100px; border-radius: 50%;
    }
    .p-hero::after {
      content: ''; position: absolute; width: 500px; height: 500px;
      background: radial-gradient(circle, rgba(6,182,212,0.1), transparent 70%);
      bottom: -100px; right: -100px; border-radius: 50%;
    }
    .p-hero > * { position: relative; z-index: 1; }
    .p-avatar {
      width: 120px; height: 120px; border-radius: 50%;
      background: linear-gradient(135deg, #4f46e5, #7c3aed, #06b6d4);
      display: flex; align-items: center; justify-content: center;
      font-family: 'Outfit', sans-serif; font-size: 2.5rem; font-weight: 800;
      color: #fff; margin-bottom: 28px;
      box-shadow: 0 0 40px rgba(79,70,229,0.3);
    }
    .p-hero h1 { font-family: 'Outfit', sans-serif; font-size: 3rem; font-weight: 800; margin-bottom: 8px; }
    .p-hero h1 span { background: linear-gradient(135deg, #4f46e5, #7c3aed, #06b6d4); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .p-hero-title { font-size: 1.15rem; color: #9ca3c0; margin-bottom: 24px; }
    .p-hero-links { display: flex; gap: 16px; flex-wrap: wrap; justify-content: center; }
    .p-hero-link {
      display: flex; align-items: center; gap: 8px;
      background: rgba(79,70,229,0.1); border: 1px solid rgba(79,70,229,0.2);
      padding: 10px 22px; border-radius: 50px; font-size: 0.85rem; color: #a5b4fc;
      transition: 0.3s;
    }
    .p-hero-link:hover { background: rgba(79,70,229,0.2); border-color: #4f46e5; color: #fff; transform: translateY(-2px); }

    /* Sections */
    .p-section { padding: 80px 24px; max-width: 1000px; margin: 0 auto; }
    .p-section-title {
      font-family: 'Outfit', sans-serif; font-size: 2rem; font-weight: 700;
      margin-bottom: 40px; text-align: center;
    }
    .p-section-title span { background: linear-gradient(135deg, #4f46e5, #06b6d4); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }

    /* About */
    .p-about {
      background: rgba(15,20,45,0.5); border: 1px solid rgba(79,70,229,0.12);
      border-radius: 20px; padding: 40px; font-size: 1.05rem; color: #c0c4d8;
      line-height: 1.8; text-align: center; max-width: 750px; margin: 0 auto;
    }

    /* Skills */
    .p-skills-grid { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; }
    .p-skill {
      background: rgba(79,70,229,0.08); border: 1px solid rgba(79,70,229,0.15);
      padding: 10px 24px; border-radius: 50px; font-size: 0.88rem; font-weight: 500;
      color: #a5b4fc; transition: 0.3s;
    }
    .p-skill:hover { background: rgba(79,70,229,0.18); border-color: #4f46e5; transform: translateY(-2px); }

    /* Experience Timeline */
    .p-timeline { position: relative; padding-left: 32px; }
    .p-timeline::before { content: ''; position: absolute; left: 8px; top: 0; bottom: 0; width: 2px; background: linear-gradient(180deg, #4f46e5, #06b6d4, rgba(6,182,212,0.1)); }
    .p-timeline-item { position: relative; margin-bottom: 40px; }
    .p-timeline-item::before {
      content: ''; position: absolute; left: -32px; top: 6px;
      width: 18px; height: 18px; border-radius: 50%;
      background: linear-gradient(135deg, #4f46e5, #06b6d4);
      border: 3px solid #06080f;
    }
    .p-timeline-role { font-family: 'Outfit', sans-serif; font-size: 1.2rem; font-weight: 700; }
    .p-timeline-company { color: #818cf8; font-weight: 500; font-size: 0.95rem; }
    .p-timeline-date { color: #636b8a; font-size: 0.82rem; margin: 4px 0 8px; }
    .p-timeline-desc { color: #9ca3c0; font-size: 0.9rem; line-height: 1.7; }

    /* Projects */
    .p-projects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 24px; }
    .p-project-card {
      background: rgba(15,20,45,0.5); border: 1px solid rgba(79,70,229,0.12);
      border-radius: 16px; padding: 28px; transition: 0.3s; position: relative; overflow: hidden;
    }
    .p-project-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px; background: linear-gradient(90deg, #4f46e5, #06b6d4); opacity: 0; transition: 0.3s; }
    .p-project-card:hover { transform: translateY(-4px); border-color: rgba(79,70,229,0.3); box-shadow: 0 12px 40px rgba(0,0,0,0.3); }
    .p-project-card:hover::before { opacity: 1; }
    .p-project-name { font-family: 'Outfit', sans-serif; font-size: 1.15rem; font-weight: 700; margin-bottom: 8px; }
    .p-project-tech { color: #818cf8; font-size: 0.8rem; font-weight: 500; margin-bottom: 12px; }
    .p-project-desc { color: #9ca3c0; font-size: 0.88rem; line-height: 1.7; margin-bottom: 16px; }
    .p-project-link {
      display: inline-flex; align-items: center; gap: 6px;
      color: #06b6d4; font-size: 0.85rem; font-weight: 600; transition: 0.3s;
    }
    .p-project-link:hover { color: #22d3ee; }

    /* Contact */
    .p-contact { text-align: center; }
    .p-contact-grid { display: flex; flex-wrap: wrap; gap: 16px; justify-content: center; margin-top: 24px; }
    .p-contact-item {
      background: rgba(15,20,45,0.5); border: 1px solid rgba(79,70,229,0.12);
      padding: 16px 28px; border-radius: 12px; display: flex; align-items: center;
      gap: 12px; font-size: 0.9rem; color: #c0c4d8; transition: 0.3s;
    }
    .p-contact-item i { color: #818cf8; font-size: 1.1rem; }
    .p-contact-item:hover { border-color: rgba(79,70,229,0.3); transform: translateY(-2px); }

    /* Footer */
    .p-footer {
      text-align: center; padding: 40px 24px; border-top: 1px solid rgba(79,70,229,0.08);
      color: #636b8a; font-size: 0.8rem;
    }

    @media (max-width: 768px) {
      .p-hero h1 { font-size: 2rem; }
      .p-nav-links { display: none; }
      .p-projects-grid { grid-template-columns: 1fr; }
      .p-about { padding: 28px 20px; }
    }
  </style>
</head>
<body>
  <nav class="p-nav">
    <div class="p-nav-name"><span>${name.split(' ')[0]}</span></div>
    <div class="p-nav-links">
      <a href="#about">About</a>
      <a href="#skills">Skills</a>
      <a href="#experience">Experience</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
    </div>
  </nav>

  <section class="p-hero">
    <div class="p-avatar">${name.split(' ').map(w=>w[0]).join('').toUpperCase().substring(0,2)}</div>
    <h1>Hi, I'm <span>${name}</span></h1>
    <p class="p-hero-title">${title}</p>
    <div class="p-hero-links">
      ${d.email ? `<a href="mailto:${d.email}" class="p-hero-link"><i class="fas fa-envelope"></i> Email</a>` : ''}
      ${d.linkedin ? `<a href="${d.linkedin}" target="_blank" class="p-hero-link"><i class="fab fa-linkedin"></i> LinkedIn</a>` : ''}
      ${d.github ? `<a href="${d.github}" target="_blank" class="p-hero-link"><i class="fab fa-github"></i> GitHub</a>` : ''}
      ${d.website ? `<a href="${d.website}" target="_blank" class="p-hero-link"><i class="fas fa-globe"></i> Website</a>` : ''}
    </div>
  </section>

  ${d.summary ? `<section class="p-section" id="about">
    <div class="p-section-title">About <span>Me</span></div>
    <div class="p-about">${d.summary.replace(/\n/g, '<br>')}</div>
  </section>` : ''}

  ${allSkills.length ? `<section class="p-section" id="skills">
    <div class="p-section-title">My <span>Skills</span></div>
    <div class="p-skills-grid">
      ${allSkills.map(s => `<span class="p-skill">${s}</span>`).join('')}
    </div>
  </section>` : ''}

  ${d.experience && d.experience.length ? `<section class="p-section" id="experience">
    <div class="p-section-title">Work <span>Experience</span></div>
    <div class="p-timeline">
      ${d.experience.map(e => `<div class="p-timeline-item">
        <div class="p-timeline-role">${e.role || ''}</div>
        <div class="p-timeline-company">${e.company || ''}${e.location ? ` · ${e.location}` : ''}</div>
        <div class="p-timeline-date">${e.duration || ''}</div>
        ${e.description ? `<div class="p-timeline-desc">${e.description.replace(/\n/g, '<br>')}</div>` : ''}
      </div>`).join('')}
    </div>
  </section>` : ''}

  ${d.projects && d.projects.length ? `<section class="p-section" id="projects">
    <div class="p-section-title">My <span>Projects</span></div>
    <div class="p-projects-grid">
      ${d.projects.map(p => `<div class="p-project-card">
        <div class="p-project-name">${p.name || ''}</div>
        ${p.tech ? `<div class="p-project-tech">${p.tech}</div>` : ''}
        ${p.description ? `<div class="p-project-desc">${p.description.replace(/\n/g, '<br>')}</div>` : ''}
        ${p.link ? `<a href="${p.link}" target="_blank" class="p-project-link"><i class="fas fa-arrow-up-right-from-square"></i> View Project</a>` : ''}
      </div>`).join('')}
    </div>
  </section>` : ''}

  ${d.education && d.education.length ? `<section class="p-section">
    <div class="p-section-title"><span>Education</span></div>
    <div class="p-timeline">
      ${d.education.map(e => `<div class="p-timeline-item">
        <div class="p-timeline-role">${e.degree || ''}</div>
        <div class="p-timeline-company">${e.institution || ''}</div>
        <div class="p-timeline-date">${e.year || ''}${e.gpa ? ` — GPA: ${e.gpa}` : ''}</div>
      </div>`).join('')}
    </div>
  </section>` : ''}

  <section class="p-section p-contact" id="contact">
    <div class="p-section-title">Get In <span>Touch</span></div>
    <div class="p-contact-grid">
      ${d.email ? `<a href="mailto:${d.email}" class="p-contact-item"><i class="fas fa-envelope"></i> ${d.email}</a>` : ''}
      ${d.phone ? `<div class="p-contact-item"><i class="fas fa-phone"></i> ${d.phone}</div>` : ''}
      ${d.location ? `<div class="p-contact-item"><i class="fas fa-location-dot"></i> ${d.location}</div>` : ''}
      ${d.linkedin ? `<a href="${d.linkedin}" target="_blank" class="p-contact-item"><i class="fab fa-linkedin"></i> LinkedIn</a>` : ''}
      ${d.github ? `<a href="${d.github}" target="_blank" class="p-contact-item"><i class="fab fa-github"></i> GitHub</a>` : ''}
    </div>
  </section>

  <footer class="p-footer">
    <p>© ${new Date().getFullYear()} ${name}. Built with ResuMatee AI.</p>
  </footer>
</body>
</html>`;
}

function downloadPortfolioHTML() {
  const html = generatePortfolioHTML(resumeData);
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${(resumeData.fullName || 'portfolio').replace(/\\s+/g, '_')}_Portfolio.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('Portfolio HTML downloaded!');
}
