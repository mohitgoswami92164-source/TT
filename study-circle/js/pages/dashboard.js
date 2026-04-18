/* ===== STUDY CIRCLE — DASHBOARD (SIMPLIFIED) ===== */
window.SC = window.SC || {};

SC.renderDashboard = function() {
  const u = SC.data.currentUser;
  // Merge mock sessions with any user-created ones
  const allSessions = [...SC.data.activeSessions, ...(SC.state.mySessions || [])];

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return `
  <div class="page-header">
    <div>
      <div class="page-title">${greeting}, ${u.name.split(' ')[0]} 👋</div>
      <div class="page-subtitle">${allSessions.length} live sessions right now</div>
    </div>
    <div style="display:flex;align-items:center;gap:10px">
      <div class="streak-flame">
        <span>🔥</span>
        <div>
          <div class="streak-number">${u.streak}</div>
          <div class="streak-label">Day streak</div>
        </div>
      </div>
      <button class="btn btn-primary" onclick="SC.navigate('create')">+ New Session</button>
    </div>
  </div>

  <div class="page-body">

    <!-- QUICK STATS: 3 cards only -->
    <div class="grid-3" style="margin-bottom:28px">
      ${[
        {label:'Focus Score',  value:u.focusScore+'%', sub:'↑ +4% this week',  color:'var(--accent-blue)',   bg:'rgba(59,130,246,0.07)',  border:'rgba(59,130,246,0.18)'},
        {label:'Study Hours',  value:u.totalHours+'h', sub:'↑ +8h this week',  color:'var(--accent-green)',  bg:'rgba(16,185,129,0.07)',  border:'rgba(16,185,129,0.18)'},
        {label:'Sessions Done',value:u.totalSessions,  sub:'All time total',   color:'var(--accent-purple)', bg:'rgba(139,92,246,0.07)', border:'rgba(139,92,246,0.18)'},
      ].map(k=>`
        <div class="card" style="background:${k.bg};border-color:${k.border}">
          <div style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--text-muted);margin-bottom:10px">${k.label}</div>
          <div style="font-size:2rem;font-weight:800;color:${k.color};letter-spacing:-0.03em;margin-bottom:4px">${k.value}</div>
          <div style="font-size:0.75rem;color:var(--accent-green)">${k.sub}</div>
        </div>
      `).join('')}
    </div>

    <!-- LIVE SESSIONS -->
    <div style="margin-bottom:28px">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
        <div style="display:flex;align-items:center;gap:10px">
          <h3 style="font-size:1.05rem">Live Sessions</h3>
          <div class="badge badge-live">${allSessions.length} active</div>
        </div>
        <button class="btn btn-ghost btn-sm" onclick="SC.navigate('sessions')">View all →</button>
      </div>
      ${allSessions.length === 0 ? `
        <div class="empty-state" style="padding:40px;background:var(--bg-glass);border:1px solid var(--border);border-radius:var(--radius-lg)">
          <div class="empty-state-icon">◎</div>
          <div class="empty-state-title">No live sessions right now</div>
          <div class="empty-state-desc">Create one or check back later</div>
          <button class="btn btn-primary btn-sm" style="margin-top:14px" onclick="SC.navigate('create')">+ Create Session</button>
        </div>
      ` : `
        <div class="grid-3">
          ${allSessions.map(s => SC.renderSessionCard(s, true)).join('')}
        </div>
      `}
    </div>

    <!-- MY GROUPS + RECENT SUMMARIES -->
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px">

      <!-- MY GROUPS -->
      <div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
          <h3 style="font-size:1.05rem">My Groups</h3>
          <button class="btn btn-ghost btn-sm" onclick="SC.navigate('groups')">View all →</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px">
          ${SC.data.groups.map(g=>`
            <div class="card card-hover" style="padding:14px;background:${g.color};border-color:${g.borderColor};cursor:pointer" onclick="SC.navigate('groups')">
              <div style="display:flex;align-items:center;gap:10px">
                <span style="font-size:1.3rem">${g.icon}</span>
                <div style="flex:1;min-width:0">
                  <div style="font-size:0.88rem;font-weight:600">${g.name}</div>
                  <div style="font-size:0.73rem;color:var(--text-muted);margin-top:1px">Next: ${g.nextSession}</div>
                </div>
                <div class="avatar-stack">
                  ${g.members.slice(0,3).map(m=>`<div class="avatar avatar-sm">${m}</div>`).join('')}
                </div>
              </div>
            </div>
          `).join('')}
          <button class="btn btn-ghost btn-sm" style="border:1px dashed var(--border);width:100%;justify-content:center" onclick="SC.navigate('create')">
            + Create New Group
          </button>
        </div>
      </div>

      <!-- RECENT SUMMARIES -->
      <div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
          <h3 style="font-size:1.05rem">Recent Summaries</h3>
          <button class="btn btn-ghost btn-sm" onclick="SC.navigate('summaries')">View all →</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px">
          ${SC.data.recentSummaries.map(s=>`
            <div class="card card-hover" style="padding:14px;cursor:pointer" onclick="SC.navigate('summary-detail')">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px">
                <div style="font-size:0.85rem;font-weight:600;line-height:1.3;flex:1;padding-right:8px">${s.sessionTitle}</div>
                <div style="font-size:0.82rem;font-weight:700;color:${s.focusScore>=85?'var(--accent-green)':'var(--accent-amber)';};flex-shrink:0">${s.focusScore}%</div>
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between">
                <div style="font-size:0.72rem;color:var(--text-muted)">${s.date} · ${s.duration}</div>
                <div class="badge badge-purple" style="font-size:0.6rem">✦ AI Summary</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

    </div>
  </div>
  `;
};
