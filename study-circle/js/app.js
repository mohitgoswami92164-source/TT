/* ===== STUDY CIRCLE — APP ROUTER ===== */
window.SC = window.SC || {};

SC.state = {
  currentPage: 'landing',
  isAuthenticated: false,
  notificationsOpen: false,
  mySessions: [],
};

// Pages that use the sidebar shell
const SHELL_PAGES = ['dashboard','sessions','create','groups','history','summaries','institute','profile','live','summary-detail'];
const LANDING_PAGES = ['landing','auth'];

SC.navigate = function(page) {
  SC.timer.destroy();
  SC.state.currentPage = page;
  SC.closeSidebar();
  const app = document.getElementById('app');
  if (!app) return;

  if (LANDING_PAGES.includes(page)) {
    if (page === 'landing') {
      app.innerHTML = SC.renderLanding();
    } else {
      app.innerHTML = SC.renderAuth();
    }
    return;
  }

  // Authenticated shell
  const shellHTML = `
    ${SC.renderSidebar(page)}
    <div class="main-content">
      ${SC.renderTopBar(page)}
      <div id="pageContent"></div>
    </div>
  `;
  app.innerHTML = `<div class="app-shell">${shellHTML}</div>`;

  const content = document.getElementById('pageContent');
  if (!content) return;

  switch(page) {
    case 'dashboard':       content.innerHTML = SC.renderDashboard(); break;
    case 'sessions':        content.innerHTML = SC.renderSessions();  break;
    case 'create':          content.innerHTML = SC.renderCreate();    break;
    case 'groups':          content.innerHTML = SC.renderGroups();    break;
    case 'history':         content.innerHTML = SC.renderHistory();   break;
    case 'summaries':       content.innerHTML = SC.renderSummaries(); break;
    case 'institute':       content.innerHTML = SC.renderInstitute(); break;
    case 'profile':         content.innerHTML = SC.renderProfile();   break;
    case 'live':
      content.innerHTML = SC.renderLive();
      setTimeout(() => SC.afterRenderLive(), 50);
      break;
    case 'summary-detail':  content.innerHTML = SC.renderSummaryDetail(); break;
    default:                content.innerHTML = SC.renderDashboard(); break;
  }

  // Scroll to top
  content.scrollTop = 0;
  window.scrollTo(0,0);
};

SC.renderTopBar = function(page) {
  if (page === 'live') return '';
  const pageLabels = {
    dashboard:'Dashboard', sessions:'Sessions', create:'Create Session',
    groups:'My Groups', history:'History', summaries:'AI Summaries',
    institute:'Institute', profile:'Profile', 'summary-detail':'AI Summary'
  };
  return `
    <div style="padding:16px 36px;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:14px;background:rgba(8,12,22,0.6);backdrop-filter:blur(20px);position:sticky;top:0;z-index:50">
      <button class="btn btn-ghost btn-icon mobile-menu-btn" onclick="SC.openSidebar()" style="display:none">☰</button>
      <div style="flex:1;font-size:0.8rem;color:var(--text-muted)">
        <span style="cursor:pointer;color:var(--text-muted)" onclick="SC.navigate('dashboard')">Home</span>
        <span style="margin:0 6px">›</span>
        <span style="color:var(--text-secondary)">${pageLabels[page]||page}</span>
      </div>
      <div class="search-box" style="width:240px">
        <span style="color:var(--text-muted);font-size:0.9rem">🔍</span>
        <input placeholder="Quick search...">
      </div>
      <button class="btn btn-icon btn-secondary" style="position:relative" onclick="SC.showNotifications()">
        🔔
        <span class="notif-dot"></span>
      </button>
    </div>
  `;
};

/* ── SHARED HELPERS ── */
SC.getCategoryIcon = function(cat) {
  const icons = {
    JEE:'⚛️', NEET:'🧬', Coding:'💻', Philosophy:'📖',
    Psychology:'🧠', UPSC:'🏛️', 'College Prep':'🎓',
    History:'📜', Physics:'⚡', Biology:'🌿', Chemistry:'🔬',
  };
  return icons[cat] || '📚';
};

SC.getCategoryColor = function(cat) {
  const colors = {
    JEE:'rgba(59,130,246,0.15)', NEET:'rgba(16,185,129,0.15)',
    Coding:'rgba(6,182,212,0.15)', Philosophy:'rgba(139,92,246,0.15)',
    Psychology:'rgba(244,63,94,0.15)', UPSC:'rgba(245,158,11,0.15)',
    History:'rgba(251,146,60,0.15)',
  };
  return colors[cat] || 'rgba(255,255,255,0.06)';
};

SC.getCategoryAccent = function(cat) {
  const accents = {
    JEE:'var(--accent-blue)', NEET:'var(--accent-green)',
    Coding:'var(--accent-cyan)', Philosophy:'var(--accent-purple)',
    Psychology:'var(--accent-rose)', UPSC:'var(--accent-amber)',
  };
  return accents[cat] || 'var(--accent-blue)';
};

/* ── SESSION CARD RENDERER (shared) ── */
SC.renderSessionCard = function(s, isLive) {
  const memberCount = s.members || 0;
  const spotsLeft = s.maxMembers - memberCount;
  const btnClass = isLive ? 'btn-primary' : 'btn-cyan';
  const btnLabel = isLive ? '▶ Join Now' : 'Reserve';
  return `
    <div class="card card-hover session-card" style="position:relative;overflow:hidden;cursor:pointer" onclick="SC.joinSession('${s.id}')">
      <div class="session-bg-accent" style="background:${s.color||'var(--accent-blue)'}"></div>
      <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px">
        <div style="flex:1;min-width:0;padding-right:8px">
          <div class="session-tag">${s.category} · ${s.subject}</div>
          <div class="session-title">${s.title}</div>
        </div>
        <span style="font-size:1.4rem;flex-shrink:0">${SC.getCategoryIcon(s.category)}</span>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">
        ${(s.tags||[]).slice(0,3).map(t=>`<span class="badge badge-glass" style="font-size:0.68rem">${t}</span>`).join('')}
      </div>
      <div class="session-meta" style="margin-bottom:12px">
        <span>👥 ${memberCount}/${s.maxMembers}</span>
        <span>⏱ ${s.duration}m</span>
        <span>🌐 ${(s.language||'English').split('/')[0]}</span>
        ${isLive ? SC.createMiniTimer(s.timeLeft||30, s.duration) : `<span style="color:var(--accent-amber);font-size:0.8rem">🕐 ${s.startsIn}</span>`}
      </div>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <div class="avatar-stack" style="flex-shrink:0">
          ${(s.memberAvatars||[]).slice(0,4).map(m=>`<div class="avatar avatar-sm">${m}</div>`).join('')}
        </div>
        <div style="font-size:0.72rem;color:var(--text-muted);flex-shrink:0">
          ${spotsLeft > 0 ? `${spotsLeft} left` : 'Full'}
        </div>
        <div style="margin-left:auto;display:flex;gap:6px;align-items:center;flex-shrink:0">
          ${isLive ? `<div class="badge badge-live" style="font-size:0.65rem">◉ LIVE</div>` : `<div class="badge badge-cyan" style="font-size:0.65rem">Soon</div>`}
          <button class="btn ${btnClass} btn-sm" onclick="event.stopPropagation();SC.joinSession('${s.id}')" style="white-space:nowrap">
            ${btnLabel}
          </button>
        </div>
      </div>
    </div>
  `;
};

/* ── TOAST NOTIFICATIONS ── */
SC.showToast = function(message, type='info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const icons = {success:'✓',error:'⚠',info:'◎'};
  const colors = {success:'var(--accent-green)',error:'var(--accent-rose)',info:'var(--accent-blue)'};
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-icon" style="color:${colors[type]}">${icons[type]}</span>
    <span style="font-size:0.85rem">${message}</span>
  `;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
};

/* ── NOTIFICATIONS PANEL ── */
SC.showNotifications = function() {
  const existing = document.getElementById('notifPanel');
  if (existing) { existing.remove(); return; }
  const panel = document.createElement('div');
  panel.id = 'notifPanel';
  panel.style.cssText = `
    position:fixed;top:64px;right:20px;z-index:500;
    width:340px;background:var(--bg-secondary);
    border:1px solid var(--border);border-radius:var(--radius-lg);
    box-shadow:var(--shadow-lg);animation:slideInModal 0.25s ease;
    overflow:hidden;
  `;
  panel.innerHTML = `
    <div style="padding:16px;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;align-items:center">
      <div style="font-size:0.9rem;font-weight:700">Notifications</div>
      <button class="btn btn-ghost btn-sm" onclick="document.getElementById('notifPanel')?.remove()">✕</button>
    </div>
    ${SC.data.notifications.map(n=>`
      <div style="padding:12px 16px;border-bottom:1px solid var(--border);display:flex;gap:10px;align-items:flex-start;${!n.read?'background:rgba(59,130,246,0.04)':''}">
        <div style="width:8px;height:8px;border-radius:50%;background:${n.read?'var(--text-muted)':'var(--accent-blue)'};margin-top:6px;flex-shrink:0"></div>
        <div style="flex:1">
          <div style="font-size:0.82rem;font-weight:${n.read?'400':'600'}">${n.text}</div>
          <div style="font-size:0.72rem;color:var(--text-muted);margin-top:2px">${n.time}</div>
        </div>
      </div>
    `).join('')}
    <div style="padding:12px 16px;text-align:center">
      <button class="btn btn-ghost btn-sm" style="width:100%;justify-content:center">Mark all as read</button>
    </div>
  `;
  document.body.appendChild(panel);
  setTimeout(() => {
    document.addEventListener('click', function closePanel(e) {
      if (!panel.contains(e.target)) { panel.remove(); document.removeEventListener('click', closePanel); }
    });
  }, 100);
};

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  SC.navigate('landing');
});
