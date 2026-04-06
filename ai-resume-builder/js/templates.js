/* ═══════════════════════════════════════════════════════════
   ResuMatee AI — Resume Templates
   ═══════════════════════════════════════════════════════════ */

function escHtml(str) {
  if (!str) return '';
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
function nl2br(str) { return str ? str.replace(/\n/g, '<br>') : ''; }

// ═══════════════ CLASSIC TEMPLATE ═══════════════
function classicTemplate(d) {
  return `<div class="resume-classic">
    <div class="rc-header">
      <div class="rc-name">${escHtml(d.fullName) || 'Your Name'}</div>
      <div class="rc-title">${escHtml(d.jobTitle) || 'Professional Title'}</div>
      <div class="rc-contact">
        ${d.email ? `<span><i class="fas fa-envelope"></i> ${escHtml(d.email)}</span>` : ''}
        ${d.phone ? `<span><i class="fas fa-phone"></i> ${escHtml(d.phone)}</span>` : ''}
        ${d.location ? `<span><i class="fas fa-location-dot"></i> ${escHtml(d.location)}</span>` : ''}
        ${d.linkedin ? `<a href="${escHtml(d.linkedin)}" target="_blank"><i class="fab fa-linkedin"></i> LinkedIn</a>` : ''}
        ${d.github ? `<a href="${escHtml(d.github)}" target="_blank"><i class="fab fa-github"></i> GitHub</a>` : ''}
        ${d.website ? `<a href="${escHtml(d.website)}" target="_blank"><i class="fas fa-globe"></i> Website</a>` : ''}
      </div>
    </div>

    ${d.summary ? `<div class="rc-section"><div class="rc-section-title">Professional Summary</div><div class="rc-summary">${nl2br(escHtml(d.summary))}</div></div>` : ''}

    ${d.experience && d.experience.length ? `<div class="rc-section"><div class="rc-section-title">Work Experience</div>
      ${d.experience.map(e => `<div class="rc-entry">
        <div class="rc-entry-header">
          <div><span class="rc-entry-title">${escHtml(e.role)}</span> ${e.company ? `<span class="rc-entry-sub"> — ${escHtml(e.company)}</span>` : ''}</div>
          <span class="rc-entry-date">${escHtml(e.duration)}</span>
        </div>
        ${e.description ? `<div class="rc-entry-desc">${nl2br(escHtml(e.description))}</div>` : ''}
      </div>`).join('')}
    </div>` : ''}

    ${d.education && d.education.length ? `<div class="rc-section"><div class="rc-section-title">Education</div>
      ${d.education.map(e => `<div class="rc-entry">
        <div class="rc-entry-header">
          <div><span class="rc-entry-title">${escHtml(e.degree)}</span> ${e.institution ? `<span class="rc-entry-sub"> — ${escHtml(e.institution)}</span>` : ''}</div>
          <span class="rc-entry-date">${escHtml(e.year)}</span>
        </div>
        ${e.gpa ? `<div class="rc-entry-desc">GPA: ${escHtml(e.gpa)}</div>` : ''}
      </div>`).join('')}
    </div>` : ''}

    ${d.technicalSkills && d.technicalSkills.length ? `<div class="rc-section"><div class="rc-section-title">Skills</div>
      <div class="rc-skills">
        ${d.technicalSkills.map(s => `<span class="rc-skill">${escHtml(s)}</span>`).join('')}
        ${(d.softSkills || []).map(s => `<span class="rc-skill">${escHtml(s)}</span>`).join('')}
      </div>
    </div>` : ''}

    ${d.projects && d.projects.length ? `<div class="rc-section"><div class="rc-section-title">Projects</div>
      ${d.projects.map(p => `<div class="rc-entry">
        <div class="rc-entry-header">
          <span class="rc-entry-title">${escHtml(p.name)}</span>
          ${p.tech ? `<span class="rc-entry-date">${escHtml(p.tech)}</span>` : ''}
        </div>
        ${p.description ? `<div class="rc-entry-desc">${nl2br(escHtml(p.description))}</div>` : ''}
        ${p.link ? `<div class="rc-entry-desc"><a href="${escHtml(p.link)}" target="_blank" style="color:#1e3a5f;">${escHtml(p.link)}</a></div>` : ''}
      </div>`).join('')}
    </div>` : ''}

    ${d.certifications && d.certifications.length ? `<div class="rc-section"><div class="rc-section-title">Certifications</div>
      ${d.certifications.map(c => `<div class="rc-entry">
        <div class="rc-entry-header">
          <span class="rc-entry-title">${escHtml(c.name)}</span>
          <span class="rc-entry-date">${escHtml(c.issuer)} ${c.year ? `(${escHtml(c.year)})` : ''}</span>
        </div>
      </div>`).join('')}
    </div>` : ''}

    ${d.achievements && d.achievements.length ? `<div class="rc-section"><div class="rc-section-title">Achievements</div>
      <ul class="rc-achievements">${d.achievements.map(a => `<li>${escHtml(a.description)}</li>`).join('')}</ul>
    </div>` : ''}

    ${d.languages && d.languages.length ? `<div class="rc-section"><div class="rc-section-title">Languages</div>
      <div class="rc-skills">${d.languages.map(l => `<span class="rc-skill">${escHtml(l)}</span>`).join('')}</div>
    </div>` : ''}
  </div>`;
}

// ═══════════════ MODERN TEMPLATE ═══════════════
function modernTemplate(d) {
  const allSkills = [...(d.technicalSkills || []), ...(d.softSkills || [])];
  return `<div class="resume-modern">
    <div class="rm-sidebar">
      <div class="rm-name">${escHtml(d.fullName) || 'Your Name'}</div>
      <div class="rm-title">${escHtml(d.jobTitle) || 'Professional Title'}</div>

      <div class="rm-side-section">
        <div class="rm-side-title">Contact</div>
        ${d.email ? `<div class="rm-contact-item"><i class="fas fa-envelope"></i> ${escHtml(d.email)}</div>` : ''}
        ${d.phone ? `<div class="rm-contact-item"><i class="fas fa-phone"></i> ${escHtml(d.phone)}</div>` : ''}
        ${d.location ? `<div class="rm-contact-item"><i class="fas fa-location-dot"></i> ${escHtml(d.location)}</div>` : ''}
        ${d.linkedin ? `<div class="rm-contact-item"><i class="fab fa-linkedin"></i> <a href="${escHtml(d.linkedin)}" target="_blank" style="color:#c7d2fe;">LinkedIn</a></div>` : ''}
        ${d.github ? `<div class="rm-contact-item"><i class="fab fa-github"></i> <a href="${escHtml(d.github)}" target="_blank" style="color:#c7d2fe;">GitHub</a></div>` : ''}
        ${d.website ? `<div class="rm-contact-item"><i class="fas fa-globe"></i> <a href="${escHtml(d.website)}" target="_blank" style="color:#c7d2fe;">Website</a></div>` : ''}
      </div>

      ${allSkills.length ? `<div class="rm-side-section"><div class="rm-side-title">Skills</div>
        ${allSkills.map(s => `<div class="rm-skill-bar"><div class="rm-skill-name">${escHtml(s)}</div><div class="rm-skill-track"><div class="rm-skill-fill" style="width:${70 + Math.floor(Math.random() * 25)}%"></div></div></div>`).join('')}
      </div>` : ''}

      ${d.languages && d.languages.length ? `<div class="rm-side-section"><div class="rm-side-title">Languages</div>
        ${d.languages.map(l => `<div class="rm-lang">• ${escHtml(l)}</div>`).join('')}
      </div>` : ''}

      ${d.certifications && d.certifications.length ? `<div class="rm-side-section"><div class="rm-side-title">Certifications</div>
        ${d.certifications.map(c => `<div class="rm-lang">• ${escHtml(c.name)}${c.year ? ` (${escHtml(c.year)})` : ''}</div>`).join('')}
      </div>` : ''}
    </div>

    <div class="rm-main">
      ${d.summary ? `<div class="rm-section"><div class="rm-section-title">About Me</div><div class="rm-summary">${nl2br(escHtml(d.summary))}</div></div>` : ''}

      ${d.experience && d.experience.length ? `<div class="rm-section"><div class="rm-section-title">Experience</div>
        ${d.experience.map(e => `<div class="rm-entry">
          <div class="rm-entry-header"><span class="rm-entry-title">${escHtml(e.role)}</span><span class="rm-entry-date">${escHtml(e.duration)}</span></div>
          <div class="rm-entry-sub">${escHtml(e.company)}${e.location ? ` · ${escHtml(e.location)}` : ''}</div>
          ${e.description ? `<div class="rm-entry-desc">${nl2br(escHtml(e.description))}</div>` : ''}
        </div>`).join('')}
      </div>` : ''}

      ${d.education && d.education.length ? `<div class="rm-section"><div class="rm-section-title">Education</div>
        ${d.education.map(e => `<div class="rm-entry">
          <div class="rm-entry-header"><span class="rm-entry-title">${escHtml(e.degree)}</span><span class="rm-entry-date">${escHtml(e.year)}</span></div>
          <div class="rm-entry-sub">${escHtml(e.institution)}${e.gpa ? ` — GPA: ${escHtml(e.gpa)}` : ''}</div>
        </div>`).join('')}
      </div>` : ''}

      ${d.projects && d.projects.length ? `<div class="rm-section"><div class="rm-section-title">Projects</div>
        ${d.projects.map(p => `<div class="rm-entry">
          <div class="rm-entry-title">${escHtml(p.name)}</div>
          ${p.description ? `<div class="rm-entry-desc">${nl2br(escHtml(p.description))}</div>` : ''}
          ${p.tech ? `<div class="rm-proj-tech">${escHtml(p.tech)}</div>` : ''}
          ${p.link ? `<div class="rm-entry-desc"><a href="${escHtml(p.link)}" target="_blank" style="color:#6366f1;">${escHtml(p.link)}</a></div>` : ''}
        </div>`).join('')}
      </div>` : ''}

      ${d.achievements && d.achievements.length ? `<div class="rm-section"><div class="rm-section-title">Achievements</div>
        ${d.achievements.map(a => `<div class="rm-entry-desc" style="margin-bottom:6px;">▸ ${escHtml(a.description)}</div>`).join('')}
      </div>` : ''}
    </div>
  </div>`;
}

// ═══════════════ MINIMAL TEMPLATE ═══════════════
function minimalTemplate(d) {
  return `<div class="resume-minimal">
    <div class="rmin-name">${escHtml(d.fullName) || 'Your Name'}</div>
    <div class="rmin-title">${escHtml(d.jobTitle) || 'Professional Title'}</div>
    <div class="rmin-contact">
      ${d.email ? `<span>${escHtml(d.email)}</span>` : ''}
      ${d.phone ? `<span>${escHtml(d.phone)}</span>` : ''}
      ${d.location ? `<span>${escHtml(d.location)}</span>` : ''}
      ${d.linkedin ? `<a href="${escHtml(d.linkedin)}" target="_blank">LinkedIn</a>` : ''}
      ${d.github ? `<a href="${escHtml(d.github)}" target="_blank">GitHub</a>` : ''}
      ${d.website ? `<a href="${escHtml(d.website)}" target="_blank">Website</a>` : ''}
    </div>

    ${d.summary ? `<div class="rmin-section"><div class="rmin-section-title">Summary</div><div class="rmin-summary">${nl2br(escHtml(d.summary))}</div></div><div class="rmin-divider"></div>` : ''}

    ${d.experience && d.experience.length ? `<div class="rmin-section"><div class="rmin-section-title">Experience</div>
      ${d.experience.map(e => `<div class="rmin-entry">
        <div class="rmin-entry-row"><span class="rmin-entry-title">${escHtml(e.role)}${e.company ? `, ${escHtml(e.company)}` : ''}</span><span class="rmin-entry-date">${escHtml(e.duration)}</span></div>
        ${e.location ? `<div class="rmin-entry-sub">${escHtml(e.location)}</div>` : ''}
        ${e.description ? `<div class="rmin-entry-desc">${nl2br(escHtml(e.description))}</div>` : ''}
      </div>`).join('')}
    </div><div class="rmin-divider"></div>` : ''}

    ${d.education && d.education.length ? `<div class="rmin-section"><div class="rmin-section-title">Education</div>
      ${d.education.map(e => `<div class="rmin-entry">
        <div class="rmin-entry-row"><span class="rmin-entry-title">${escHtml(e.degree)}</span><span class="rmin-entry-date">${escHtml(e.year)}</span></div>
        <div class="rmin-entry-sub">${escHtml(e.institution)}${e.gpa ? ` — ${escHtml(e.gpa)}` : ''}</div>
      </div>`).join('')}
    </div><div class="rmin-divider"></div>` : ''}

    ${d.technicalSkills && d.technicalSkills.length ? `<div class="rmin-section"><div class="rmin-section-title">Skills</div>
      <div class="rmin-skills">
        ${[...(d.technicalSkills || []), ...(d.softSkills || [])].map(s => `<span class="rmin-skill">${escHtml(s)}</span>`).join('')}
      </div>
    </div><div class="rmin-divider"></div>` : ''}

    ${d.projects && d.projects.length ? `<div class="rmin-section"><div class="rmin-section-title">Projects</div>
      ${d.projects.map(p => `<div class="rmin-entry">
        <div class="rmin-entry-row"><span class="rmin-entry-title">${escHtml(p.name)}</span></div>
        ${p.tech ? `<div class="rmin-entry-sub">${escHtml(p.tech)}</div>` : ''}
        ${p.description ? `<div class="rmin-entry-desc">${nl2br(escHtml(p.description))}</div>` : ''}
        ${p.link ? `<div class="rmin-entry-desc"><a href="${escHtml(p.link)}" target="_blank" style="color:#555;">${escHtml(p.link)}</a></div>` : ''}
      </div>`).join('')}
    </div><div class="rmin-divider"></div>` : ''}

    ${d.certifications && d.certifications.length ? `<div class="rmin-section"><div class="rmin-section-title">Certifications</div>
      ${d.certifications.map(c => `<div class="rmin-entry"><div class="rmin-entry-row"><span class="rmin-entry-title">${escHtml(c.name)}</span><span class="rmin-entry-date">${escHtml(c.issuer)} ${c.year ? `(${escHtml(c.year)})` : ''}</span></div></div>`).join('')}
    </div><div class="rmin-divider"></div>` : ''}

    ${d.achievements && d.achievements.length ? `<div class="rmin-section"><div class="rmin-section-title">Achievements</div>
      ${d.achievements.map(a => `<div class="rmin-entry-desc" style="margin-bottom:6px;">— ${escHtml(a.description)}</div>`).join('')}
    </div><div class="rmin-divider"></div>` : ''}

    ${d.languages && d.languages.length ? `<div class="rmin-section"><div class="rmin-section-title">Languages</div>
      <div class="rmin-skills">${d.languages.map(l => `<span class="rmin-skill">${escHtml(l)}</span>`).join('')}</div>
    </div>` : ''}
  </div>`;
}

// ═══════════════ CREATIVE TEMPLATE ═══════════════
function creativeTemplate(d) {
  return `<div class="resume-creative">
    <div class="rcr-header">
      <div class="rcr-name">${escHtml(d.fullName) || 'Your Name'}</div>
      <div class="rcr-title">${escHtml(d.jobTitle) || 'Professional Title'}</div>
      <div class="rcr-contact">
        ${d.email ? `<span>✉ ${escHtml(d.email)}</span>` : ''}
        ${d.phone ? `<span>☎ ${escHtml(d.phone)}</span>` : ''}
        ${d.location ? `<span>📍 ${escHtml(d.location)}</span>` : ''}
        ${d.linkedin ? `<a href="${escHtml(d.linkedin)}" target="_blank">🔗 LinkedIn</a>` : ''}
        ${d.github ? `<a href="${escHtml(d.github)}" target="_blank">💻 GitHub</a>` : ''}
      </div>
    </div>
    <div class="rcr-body">
      ${d.summary ? `<div class="rcr-section"><div class="rcr-section-title">About Me</div><div class="rcr-summary">${nl2br(escHtml(d.summary))}</div></div>` : ''}

      ${d.experience && d.experience.length ? `<div class="rcr-section"><div class="rcr-section-title">Experience</div>
        <div class="rcr-timeline">
          ${d.experience.map(e => `<div class="rcr-timeline-item">
            <div class="rcr-entry-title">${escHtml(e.role)}</div>
            <div class="rcr-entry-sub">${escHtml(e.company)}${e.location ? ` · ${escHtml(e.location)}` : ''}</div>
            <div class="rcr-entry-date">${escHtml(e.duration)}</div>
            ${e.description ? `<div class="rcr-entry-desc">${nl2br(escHtml(e.description))}</div>` : ''}
          </div>`).join('')}
        </div>
      </div>` : ''}

      ${d.education && d.education.length ? `<div class="rcr-section"><div class="rcr-section-title">Education</div>
        <div class="rcr-timeline">
          ${d.education.map(e => `<div class="rcr-timeline-item">
            <div class="rcr-entry-title">${escHtml(e.degree)}</div>
            <div class="rcr-entry-sub">${escHtml(e.institution)}</div>
            <div class="rcr-entry-date">${escHtml(e.year)}${e.gpa ? ` — GPA: ${escHtml(e.gpa)}` : ''}</div>
          </div>`).join('')}
        </div>
      </div>` : ''}

      ${d.technicalSkills && d.technicalSkills.length ? `<div class="rcr-section"><div class="rcr-section-title">Skills</div>
        <div class="rcr-skills">
          ${[...(d.technicalSkills || []), ...(d.softSkills || [])].map(s => `<span class="rcr-skill">${escHtml(s)}</span>`).join('')}
        </div>
      </div>` : ''}

      ${d.projects && d.projects.length ? `<div class="rcr-section"><div class="rcr-section-title">Projects</div>
        <div class="rcr-timeline">
          ${d.projects.map(p => `<div class="rcr-timeline-item">
            <div class="rcr-entry-title">${escHtml(p.name)}</div>
            ${p.tech ? `<div class="rcr-entry-sub">${escHtml(p.tech)}</div>` : ''}
            ${p.description ? `<div class="rcr-entry-desc">${nl2br(escHtml(p.description))}</div>` : ''}
            ${p.link ? `<div class="rcr-entry-desc"><a href="${escHtml(p.link)}" target="_blank" style="color:#ef4444;">${escHtml(p.link)}</a></div>` : ''}
          </div>`).join('')}
        </div>
      </div>` : ''}

      ${d.certifications && d.certifications.length ? `<div class="rcr-section"><div class="rcr-section-title">Certifications</div>
        ${d.certifications.map(c => `<div style="margin-bottom:8px;font-size:0.88rem;"><strong>${escHtml(c.name)}</strong> — ${escHtml(c.issuer)} ${c.year ? `(${escHtml(c.year)})` : ''}</div>`).join('')}
      </div>` : ''}

      ${d.achievements && d.achievements.length ? `<div class="rcr-section"><div class="rcr-section-title">Achievements</div>
        <ul class="rcr-achievements">${d.achievements.map(a => `<li>${escHtml(a.description)}</li>`).join('')}</ul>
      </div>` : ''}

      ${d.languages && d.languages.length ? `<div class="rcr-section"><div class="rcr-section-title">Languages</div>
        <div class="rcr-skills">${d.languages.map(l => `<span class="rcr-skill">${escHtml(l)}</span>`).join('')}</div>
      </div>` : ''}
    </div>
  </div>`;
}
