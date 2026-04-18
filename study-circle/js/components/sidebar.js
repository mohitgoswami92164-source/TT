/* ===== STUDY CIRCLE — SIDEBAR COMPONENT ===== */

window.SC = window.SC || {};

SC.renderSidebar = function(activePage) {
  const u = SC.data.currentUser;
  const navItems = [
    { id: 'dashboard',  icon: '⊞',  label: 'Dashboard',    badge: null },
    { id: 'sessions',   icon: '◎',  label: 'Sessions',     badge: '3' },
    { id: 'create',     icon: '+',  label: 'Create Session',badge: null, isSpecial: true },
    { id: 'groups',     icon: '◈',  label: 'My Groups',    badge: null },
    { id: 'history',    icon: '◷',  label: 'History',      badge: null },
    { id: 'summaries',  icon: '✦',  label: 'AI Summaries', badge: '3' },
    { id: 'institute',  icon: '⊙',  label: 'Institute',    badge: null },
    { id: 'profile',    icon: '◉',  label: 'Profile',      badge: null },
    { id: 'live',       icon: '▶',  label: 'Live Session', badge: null, hidden: true },
    { id: 'summary-detail',icon:'◆', label:'Session Summary',badge:null, hidden:true },
  ];

  return `
  <aside class="sidebar" id="sidebar">
    <div class="sidebar-logo">
      <div class="sidebar-logo-icon">◎</div>
      <div class="sidebar-logo-text">Study<span>Circle</span></div>
    </div>
    <nav class="sidebar-nav">
      <div class="nav-section-label">Navigation</div>
      ${navItems.filter(n => !n.hidden).map(n => `
        <div class="nav-item ${activePage===n.id?'active':''} ${n.isSpecial?'nav-create-btn':''}" 
             data-page="${n.id}" onclick="SC.navigate('${n.id}')">
          <span class="nav-icon">${n.icon}</span>
          <span>${n.label}</span>
          ${n.badge ? `<span class="nav-badge">${n.badge}</span>` : ''}
        </div>
      `).join('')}
    </nav>
    <div class="sidebar-footer">
      <div class="sidebar-user" onclick="SC.navigate('profile')">
        <div class="avatar avatar-sm" style="background:${u.avatarGrad}">${u.avatar}</div>
        <div class="sidebar-user-info">
          <div class="sidebar-user-name">${u.name}</div>
          <div class="sidebar-user-role">${u.level}</div>
        </div>
        <span style="color:var(--text-muted);font-size:0.8rem">⚙</span>
      </div>
    </div>
  </aside>
  <div class="sidebar-overlay" id="sidebarOverlay" onclick="SC.closeSidebar()"></div>
  `;
};

SC.openSidebar = function() {
  document.getElementById('sidebar')?.classList.add('open');
  document.getElementById('sidebarOverlay')?.classList.add('open');
};

SC.closeSidebar = function() {
  document.getElementById('sidebar')?.classList.remove('open');
  document.getElementById('sidebarOverlay')?.classList.remove('open');
};
