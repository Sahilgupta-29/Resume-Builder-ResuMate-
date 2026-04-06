/* ═══════════════════════════════════════════════════════════
   ResuMatee AI — Form Wizard (Add/Remove Entries)
   ═══════════════════════════════════════════════════════════ */

// ─── Education ───
function addEducation() {
  const container = document.getElementById('educationEntries');
  const index = container.querySelectorAll('.entry-card').length;
  const card = document.createElement('div');
  card.className = 'entry-card';
  card.dataset.index = index;
  card.innerHTML = `
    <div class="entry-header">
      <span class="entry-number">Education #${index + 1}</span>
      <button type="button" class="remove-entry-btn" onclick="removeEntry(this,'educationEntries')"><i class="fas fa-trash"></i></button>
    </div>
    <div class="form-grid">
      <div class="form-group"><label>Degree</label><input type="text" class="edu-degree" placeholder="e.g. B.Sc. Computer Science" /></div>
      <div class="form-group"><label>Institution</label><input type="text" class="edu-institution" placeholder="e.g. MIT" /></div>
      <div class="form-group"><label>Duration</label><input type="text" class="edu-year" placeholder="e.g. 2019 – 2023" /></div>
      <div class="form-group"><label>GPA / Grade</label><input type="text" class="edu-gpa" placeholder="e.g. 3.85 / 4.0" /></div>
    </div>`;
  container.appendChild(card);
  card.style.animation = 'fadeIn 0.3s ease';
  updateRemoveButtons('educationEntries');
}

// ─── Experience ───
function addExperience() {
  const container = document.getElementById('experienceEntries');
  const index = container.querySelectorAll('.entry-card').length;
  const card = document.createElement('div');
  card.className = 'entry-card';
  card.dataset.index = index;
  card.innerHTML = `
    <div class="entry-header">
      <span class="entry-number">Experience #${index + 1}</span>
      <button type="button" class="remove-entry-btn" onclick="removeEntry(this,'experienceEntries')"><i class="fas fa-trash"></i></button>
    </div>
    <div class="form-grid">
      <div class="form-group"><label>Company</label><input type="text" class="exp-company" placeholder="e.g. Google" /></div>
      <div class="form-group"><label>Role / Title</label><input type="text" class="exp-role" placeholder="e.g. Software Engineer" /></div>
      <div class="form-group"><label>Duration</label><input type="text" class="exp-duration" placeholder="e.g. Jan 2022 – Present" /></div>
      <div class="form-group"><label>Location</label><input type="text" class="exp-location" placeholder="e.g. Mountain View, CA" /></div>
    </div>
    <div class="form-group full-width">
      <label>Description</label>
      <div class="textarea-wrapper">
        <textarea class="exp-description" rows="3" placeholder="Describe your responsibilities and achievements..."></textarea>
        <button type="button" class="ai-btn" onclick="enhanceTextarea(this)" title="Enhance with AI"><i class="fas fa-wand-magic-sparkles"></i> AI</button>
      </div>
    </div>`;
  container.appendChild(card);
  card.style.animation = 'fadeIn 0.3s ease';
  updateRemoveButtons('experienceEntries');
}

// ─── Projects ───
function addProject() {
  const container = document.getElementById('projectEntries');
  const index = container.querySelectorAll('.entry-card').length;
  const card = document.createElement('div');
  card.className = 'entry-card';
  card.dataset.index = index;
  card.innerHTML = `
    <div class="entry-header">
      <span class="entry-number">Project #${index + 1}</span>
      <button type="button" class="remove-entry-btn" onclick="removeEntry(this,'projectEntries')"><i class="fas fa-trash"></i></button>
    </div>
    <div class="form-grid">
      <div class="form-group"><label>Project Name</label><input type="text" class="proj-name" placeholder="e.g. E-Commerce Platform" /></div>
      <div class="form-group"><label>Technologies</label><input type="text" class="proj-tech" placeholder="e.g. React, Node.js, MongoDB" /></div>
      <div class="form-group full-width"><label>Project Link</label><input type="url" class="proj-link" placeholder="https://github.com/user/project" /></div>
    </div>
    <div class="form-group full-width">
      <label>Description</label>
      <div class="textarea-wrapper">
        <textarea class="proj-description" rows="3" placeholder="Briefly describe what the project does and your role..."></textarea>
        <button type="button" class="ai-btn" onclick="enhanceTextarea(this)" title="Enhance with AI"><i class="fas fa-wand-magic-sparkles"></i> AI</button>
      </div>
    </div>`;
  container.appendChild(card);
  card.style.animation = 'fadeIn 0.3s ease';
  updateRemoveButtons('projectEntries');
}

// ─── Certifications ───
function addCertification() {
  const container = document.getElementById('certEntries');
  const index = container.querySelectorAll('.entry-card').length;
  const card = document.createElement('div');
  card.className = 'entry-card';
  card.dataset.index = index;
  card.innerHTML = `
    <div class="entry-header">
      <span class="entry-number">Certification #${index + 1}</span>
      <button type="button" class="remove-entry-btn" onclick="removeEntry(this,'certEntries')"><i class="fas fa-trash"></i></button>
    </div>
    <div class="form-grid cols-3">
      <div class="form-group"><label>Certification Name</label><input type="text" class="cert-name" placeholder="e.g. AWS Certified Developer" /></div>
      <div class="form-group"><label>Issuing Organization</label><input type="text" class="cert-issuer" placeholder="e.g. Amazon" /></div>
      <div class="form-group"><label>Year</label><input type="text" class="cert-year" placeholder="e.g. 2024" /></div>
    </div>`;
  container.appendChild(card);
  card.style.animation = 'fadeIn 0.3s ease';
  updateRemoveButtons('certEntries');
}

// ─── Achievements ───
function addAchievement() {
  const container = document.getElementById('achievementEntries');
  const index = container.querySelectorAll('.entry-card').length;
  const card = document.createElement('div');
  card.className = 'entry-card';
  card.dataset.index = index;
  card.innerHTML = `
    <div class="entry-header">
      <span class="entry-number">Achievement #${index + 1}</span>
      <button type="button" class="remove-entry-btn" onclick="removeEntry(this,'achievementEntries')"><i class="fas fa-trash"></i></button>
    </div>
    <div class="form-group full-width">
      <label>Achievement</label>
      <input type="text" class="ach-description" placeholder="e.g. Winner of XYZ Hackathon 2024" />
    </div>`;
  container.appendChild(card);
  card.style.animation = 'fadeIn 0.3s ease';
  updateRemoveButtons('achievementEntries');
}

// ─── Remove Entry ───
function removeEntry(btn, containerId) {
  const card = btn.closest('.entry-card');
  card.style.animation = 'fadeIn 0.2s ease reverse';
  setTimeout(() => {
    card.remove();
    renumberEntries(containerId);
    updateRemoveButtons(containerId);
  }, 200);
}

// ─── Renumber entries after removal ───
function renumberEntries(containerId) {
  const container = document.getElementById(containerId);
  const cards = container.querySelectorAll('.entry-card');
  const labels = {
    educationEntries: 'Education',
    experienceEntries: 'Experience',
    projectEntries: 'Project',
    certEntries: 'Certification',
    achievementEntries: 'Achievement'
  };
  const label = labels[containerId] || 'Entry';
  cards.forEach((card, i) => {
    card.dataset.index = i;
    card.querySelector('.entry-number').textContent = `${label} #${i + 1}`;
  });
}

// ─── Show/hide remove buttons ───
function updateRemoveButtons(containerId) {
  const container = document.getElementById(containerId);
  const cards = container.querySelectorAll('.entry-card');
  cards.forEach(card => {
    const btn = card.querySelector('.remove-entry-btn');
    if (cards.length > 1) {
      btn.classList.remove('hidden');
    } else {
      btn.classList.add('hidden');
    }
  });
}
