/* ===== STUDY CIRCLE — GROUPS PAGE ===== */
window.SC = window.SC || {};

SC.renderGroups = function() {
  return `
  <div class="page-header">
    <div>
      <div class="page-title">My Study Groups</div>
      <div class="page-subtitle">Long-term circles for continued learning</div>
    </div>
    <button class="btn btn-primary" onclick="SC.navigate('create')">+ Create Group</button>
  </div>
  <div class="page-body">
    <div class="grid-3" style="margin-bottom:var(--space-lg)">
      ${SC.data.groups.map(g => `
        <div class="card card-hover" style="background:${g.color};border-color:${g.borderColor}">
          <div class="group-card-header">
            <div class="group-icon" style="background:${g.color};border:1px solid ${g.borderColor}">${g.icon}</div>
            <div style="flex:1">
              <div style="font-size:0.95rem;font-weight:700;margin-bottom:4px">${g.name}</div>
              <div style="font-size:0.78rem;color:var(--text-muted)">${g.subject}</div>
            </div>
          </div>
          <p style="font-size:0.82rem;margin-bottom:14px;line-height:1.5">${g.description}</p>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
            <div class="avatar-stack">
              ${g.members.map(m=>`<div class="avatar avatar-sm">${m}</div>`).join('')}
            </div>
            <span style="font-size:0.75rem;color:var(--text-muted)">${g.members.length} members</span>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:var(--text-muted);margin-bottom:14px">
            <span>◎ ${g.sessions} sessions</span>
            <span>📅 Next: ${g.nextSession}</span>
          </div>
          <div style="display:flex;gap:8px">
            <button class="btn btn-primary btn-sm" style="flex:1;justify-content:center" onclick="SC.navigate('live')">▶ Join Session</button>
            <button class="btn btn-secondary btn-sm">View Group</button>
          </div>
        </div>
      `).join('')}
    </div>

    <!-- GROUP TIMELINE -->
    <div class="grid-2" style="gap:var(--space-lg)">
      <div class="card">
        <div class="card-title" style="margin-bottom:18px">JEE Physics Circle — Activity</div>
        <div class="group-timeline">
          ${[
            {icon:'⚡',title:'Electrostatics Session',date:'Today · 8 PM',note:'Gauss Law & Field Lines'},
            {icon:'◎',title:'Waves & Sound',date:'17 Apr · 7 PM',note:'Superposition, Doppler Effect'},
            {icon:'◎',title:'Modern Physics',date:'15 Apr · 8 PM',note:'Photoelectric Effect, Bohr Model'},
            {icon:'✓',title:'Group Created',date:'1 Mar 2026',note:'Started JEE Physics journey'},
          ].map(t=>`
            <div class="timeline-item">
              <div class="timeline-dot">${t.icon}</div>
              <div class="timeline-content">
                <div class="timeline-title">${t.title}</div>
                <div class="timeline-date">${t.date}</div>
                <div style="font-size:0.75rem;color:var(--text-muted);margin-top:2px">${t.note}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:var(--space-md)">
        <div class="card">
          <div class="card-title" style="margin-bottom:14px">Group Milestones</div>
          ${[
            {icon:'🏆',label:'10 Sessions Completed',done:true},
            {icon:'📚',label:'20 Hours Studied Together',done:true},
            {icon:'⚡',label:'JEE Mock Test Score >90%',done:false},
            {icon:'🎯',label:'Cover Full Electrostatics Syllabus',done:false},
          ].map(m=>`
            <div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border)">
              <span style="font-size:1.1rem;${!m.done?'filter:grayscale(1);opacity:0.4':''}">${m.icon}</span>
              <span style="font-size:0.83rem;color:${m.done?'var(--text-primary)':'var(--text-muted)'};${m.done?'':'text-decoration:none'}">${m.label}</span>
              ${m.done?'<span style="margin-left:auto;color:var(--accent-green);font-size:0.8rem">✓</span>':''}
            </div>
          `).join('')}
        </div>
        <div class="card">
          <div class="card-title" style="margin-bottom:14px">📌 Pinned Resources</div>
          ${['NCERT Electrostatics PDF','JEE PYQ 2010–2024','Formula Sheet'].map(r=>`
            <div style="display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid var(--border);font-size:0.82rem;color:var(--text-secondary)">
              <span>📎</span>${r}
            </div>
          `).join('')}
          <button class="btn btn-ghost btn-sm" style="margin-top:10px">+ Add Resource</button>
        </div>
      </div>
    </div>
  </div>
  `;
};
