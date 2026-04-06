/* ═══════════════════════════════════════════════════════════
   ResuMatee AI — Authentication System
   ═══════════════════════════════════════════════════════════ */

// ─── Auth State ───
let currentUser = null;

// ─── Init ───
function initAuth() {
  currentUser = getSession();
  updateAuthUI();
}

// ─── Storage Helpers ───
function getUsers() {
  try { return JSON.parse(localStorage.getItem('rf_users') || '{}'); } catch { return {}; }
}
function saveUsers(users) {
  localStorage.setItem('rf_users', JSON.stringify(users));
}
function setSession(user) {
  currentUser = user;
  localStorage.setItem('rf_session', JSON.stringify(user));
}
function getSession() {
  try { return JSON.parse(localStorage.getItem('rf_session')); } catch { return null; }
}
function clearSession() {
  currentUser = null;
  localStorage.removeItem('rf_session');
}

// ─── Register ───
function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim().toLowerCase();
  const password = document.getElementById('regPassword').value;
  const confirmPassword = document.getElementById('regConfirmPassword').value;

  // Validation
  if (!name || !email || !password || !confirmPassword) {
    showAuthError('register', 'Please fill in all fields.');
    return;
  }
  if (password.length < 6) {
    showAuthError('register', 'Password must be at least 6 characters.');
    return;
  }
  if (password !== confirmPassword) {
    showAuthError('register', 'Passwords do not match.');
    return;
  }

  const users = getUsers();
  if (users[email]) {
    showAuthError('register', 'An account with this email already exists.');
    return;
  }

  // Create user (hash password in production — this is a client-side demo)
  const user = {
    name,
    email,
    password: btoa(password), // basic encoding for demo
    createdAt: new Date().toISOString()
  };
  users[email] = user;
  saveUsers(users);

  // Auto login
  setSession({ name: user.name, email: user.email });
  updateAuthUI();
  showAuthSuccess('register', 'Account created! Redirecting...');

  setTimeout(() => {
    hideAuth();
    showToast(`Welcome, ${user.name}! 🎉`);
  }, 800);
}

// ─── Login ───
function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const password = document.getElementById('loginPassword').value;

  if (!email || !password) {
    showAuthError('login', 'Please enter email and password.');
    return;
  }

  const users = getUsers();
  const user = users[email];

  if (!user || atob(user.password) !== password) {
    showAuthError('login', 'Invalid email or password.');
    return;
  }

  setSession({ name: user.name, email: user.email });
  updateAuthUI();
  showAuthSuccess('login', 'Login successful! Redirecting...');

  setTimeout(() => {
    hideAuth();
    showToast(`Welcome back, ${user.name}! 👋`);
  }, 800);
}

// ─── Logout ───
function handleLogout() {
  clearSession();
  updateAuthUI();
  // Go to home
  document.getElementById('preview-section').style.display = 'none';
  document.getElementById('portfolio-section').style.display = 'none';
  document.getElementById('builder').style.display = 'none';
  document.getElementById('hero').scrollIntoView({ behavior: 'smooth' });
  showToast('Logged out successfully.');
}

// ─── UI Updates ───
function updateAuthUI() {
  const navAuth = document.getElementById('navAuthArea');
  const heroButtons = document.querySelector('.hero-buttons');

  if (currentUser) {
    navAuth.innerHTML = `
      <div class="nav-user">
        <div class="nav-avatar">${currentUser.name.split(' ').map(w => w[0]).join('').toUpperCase().substring(0, 2)}</div>
        <span class="nav-username">${currentUser.name.split(' ')[0]}</span>
        <button class="nav-logout" onclick="handleLogout()" title="Logout"><i class="fas fa-right-from-bracket"></i></button>
      </div>
    `;
  } else {
    navAuth.innerHTML = `
      <button class="nav-cta" onclick="showAuth('login')">Sign In <i class="fas fa-arrow-right"></i></button>
    `;
  }
}

// ─── Show/Hide Auth ───
function showAuth(mode) {
  const overlay = document.getElementById('authOverlay');
  overlay.style.display = 'flex';
  requestAnimationFrame(() => overlay.classList.add('visible'));
  switchAuthMode(mode || 'login');
  document.body.style.overflow = 'hidden';
}

function hideAuth() {
  const overlay = document.getElementById('authOverlay');
  overlay.classList.remove('visible');
  setTimeout(() => {
    overlay.style.display = 'none';
    document.body.style.overflow = '';
    clearAuthErrors();
  }, 300);
}

function switchAuthMode(mode) {
  const loginPanel = document.getElementById('authLoginPanel');
  const registerPanel = document.getElementById('authRegisterPanel');

  if (mode === 'register') {
    loginPanel.classList.remove('active');
    registerPanel.classList.add('active');
  } else {
    registerPanel.classList.remove('active');
    loginPanel.classList.add('active');
  }
  clearAuthErrors();
}

// ─── Auth Errors ───
function showAuthError(panel, message) {
  const el = document.getElementById(panel === 'login' ? 'loginError' : 'registerError');
  el.textContent = message;
  el.classList.add('visible');
}
function showAuthSuccess(panel, message) {
  const el = document.getElementById(panel === 'login' ? 'loginSuccess' : 'registerSuccess');
  el.textContent = message;
  el.classList.add('visible');
}
function clearAuthErrors() {
  document.querySelectorAll('.auth-error, .auth-success').forEach(el => {
    el.classList.remove('visible');
    el.textContent = '';
  });
}

// ─── Gate Builder ───
function requireAuth(callback) {
  if (currentUser) {
    callback();
  } else {
    showAuth('login');
  }
}

// ─── Password Toggle ───
function togglePasswordVisibility(btn) {
  const input = btn.previousElementSibling;
  const icon = btn.querySelector('i');
  if (input.type === 'password') {
    input.type = 'text';
    icon.classList.replace('fa-eye', 'fa-eye-slash');
  } else {
    input.type = 'password';
    icon.classList.replace('fa-eye-slash', 'fa-eye');
  }
}

// Init on load
document.addEventListener('DOMContentLoaded', initAuth);
