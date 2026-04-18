/* ===== STUDY CIRCLE — PROFILE PAGE ===== */
window.SC = window.SC || {};

SC.renderProfile = function() {
  const u = SC.data.currentUser;
  return `
  <div class="page-header">
    <div>
      <div class="page-title">My Profile</div>
      <div class="page-subtitle">Your academic identity and study stats</div>
    </div>
    <button class="btn btn-secondary btn-sm">✏ Edit Profile</button>
  </div>
  <div class="page-body">
    <!-- PROFILE HERO -->
    <div class="profile-hero" style="margin-bottom:var(--space-lg)">
      <div class="avatar avatar-xl" style="background:${u.avatarGrad};box-shadow:var(--glow-blue)">${u.avatar}</div>
      <div class="profile-info">
        <div class="profile-name">${u.name}</div>
        <div class="profile-role-tag">
          <span class="badge badge-blue">${u.level}</span>
        </div>
        <p style="font-size:0.875rem;margin-bottom:16px;max-width:480px">${u.bio}</p>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px">
          ${u.subjects.map(s=>`<span class="tag active">${s}</span>`).join('')}
        </div>
        <div class="profile-stats-row">
          ${[
            {value:u.totalSessions,label:'Sessions',color:'var(--accent-blue)'},
            {value:u.totalHours+'h',label:'Study Time',color:'var(--accent-cyan)'},
            {value:u.focusScore+'%',label:'Focus Score',color:'var(--accent-green)'},
            {value:u.streak,label:'Day Streak',color:'var(--accent-amber)'},
            {value:SC.data.groups.length,label:'Groups',color:'var(--accent-purple)'},
          ].map(s=>`
            <div class="profile-stat">
              <div class="profile-stat-value" style="color:${s.color}">${s.value}</div>
              <div class="profile-stat-label">${s.label}</div>
            </div>
          `).join('')}
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px">
        <a class="btn btn-secondary btn-sm" href="https://github.com" target="_blank">◆ GitHub</a>
        <a class="btn btn-secondary btn-sm" href="https://linkedin.com" target="_blank">in LinkedIn</a>
        <button class="btn btn-secondary btn-sm">🔗 Portfolio</button>
      </div>
    </div>

    <div class="grid-2" style="gap:var(--space-lg)">
      <!-- LEFT -->
      <div style="display:flex;flex-direction:column;gap:var(--space-lg)">
        <!-- Achievements -->
        <div class="card">
          <div class="card-title" style="margin-bottom:16px">Achievements & Badges</div>
          <div style="display:flex;flex-direction:column;gap:10px">
            ${[
              {icon:'🔥',name:'14-Day Streak',desc:'Studied 14 days in a row',color:'rgba(245,158,11,0.12)',border:'rgba(245,158,11,0.25)'},
              {icon:'⚡',name:'Focus Master',desc:'Achieved 90%+ focus score 5 times',color:'rgba(59,130,246,0.12)',border:'rgba(59,130,246,0.25)'},
              {icon:'📚',name:'Scholar',desc:'Completed 40+ study sessions',color:'rgba(139,92,246,0.12)',border:'rgba(139,92,246,0.25)'},
              {icon:'◈',name:'Group Leader',desc:'Hosted 10+ sessions as moderator',color:'rgba(16,185,129,0.12)',border:'rgba(16,185,129,0.25)'},
              {icon:'✦',name:'AI Explorer',desc:'Generated 20+ AI summaries',color:'rgba(6,182,212,0.12)',border:'rgba(6,182,212,0.25)'},
            ].map(a=>`
              <div class="achievement" style="background:${a.color};border-color:${a.border}">
                <div class="achievement-icon" style="background:${a.color}">${a.icon}</div>
                <div class="achievement-info">
                  <div class="achievement-name">${a.name}</div>
                  <div class="achievement-desc">${a.desc}</div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Recent Sessions -->
        <div class="card">
          <div class="card-title" style="margin-bottom:16px">Recent Sessions</div>
          ${SC.data.history.slice(0,4).map(h=>`
            <div style="display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--border)">
              <div style="font-size:1.1rem">${SC.getCategoryIcon(h.category)}</div>
              <div style="flex:1">
                <div style="font-size:0.83rem;font-weight:600">${h.title}</div>
                <div style="font-size:0.72rem;color:var(--text-muted)">${h.date} · ${h.duration}</div>
              </div>
              <div style="font-size:0.82rem;font-weight:700;color:${h.focusScore>=85?'var(--accent-green)':'var(--accent-amber)'}">${h.focusScore}%</div>
            </div>
          `).join('')}
          <button class="btn btn-ghost btn-sm" style="margin-top:12px" onclick="SC.navigate('history')">View all history →</button>
        </div>
      </div>

      <!-- RIGHT -->
      <div style="display:flex;flex-direction:column;gap:var(--space-lg)">
        <!-- Focus Trend -->
        <div class="card">
          <div class="card-title" style="margin-bottom:16px">Focus Score Trend</div>
          <div style="display:flex;align-items:flex-end;gap:5px;height:80px;margin-bottom:10px">
            ${[72,78,80,75,85,88,87,92,85,90,88,92].map((v,i)=>`
              <div style="flex:1;border-radius:3px 3px 0 0;height:${(v/100)*76}px;background:${i===11?'var(--accent-blue)':'rgba(59,130,246,0.3)'};transition:background 0.2s" title="${v}%"></div>
            `).join('')}
          </div>
          <div style="font-size:0.75rem;color:var(--text-muted)">Last 12 sessions · Avg: <b style="color:var(--text-primary)">84%</b></div>
        </div>

        <!-- Study Preferences -->
        <div class="card">
          <div class="card-title" style="margin-bottom:16px">Study Preferences</div>
          <div style="display:flex;flex-direction:column;gap:12px">
            ${[
              ['Study Level',u.level],
              ['Preferred Language','English / Hindi'],
              ['Availability','Evenings (5–9 PM)'],
              ['Session Type','Short sessions + Long-term groups'],
              ['Subjects',u.subjects.join(', ')],
            ].map(([l,v])=>`
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;padding:8px 0;border-bottom:1px solid var(--border)">
                <span style="font-size:0.78rem;color:var(--text-muted);flex-shrink:0">${l}</span>
                <span style="font-size:0.82rem;font-weight:500;text-align:right">${v}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Groups -->
        <div class="card">
          <div class="card-title" style="margin-bottom:16px">My Groups</div>
          ${SC.data.groups.map(g=>`
            <div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border)">
              <span style="font-size:1.2rem">${g.icon}</span>
              <div style="flex:1">
                <div style="font-size:0.83rem;font-weight:600">${g.name}</div>
                <div style="font-size:0.72rem;color:var(--text-muted)">${g.sessions} sessions</div>
              </div>
              <button class="btn btn-ghost btn-sm" onclick="SC.navigate('groups')">→</button>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  </div>
  `;
};
