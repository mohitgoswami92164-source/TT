/* ===== STUDY CIRCLE — HISTORY PAGE ===== */
window.SC = window.SC || {};

SC.renderHistory = function() {
  return `
  <div class="page-header">
    <div>
      <div class="page-title">Session History</div>
      <div class="page-subtitle">All your past study sessions and their summaries</div>
    </div>
  </div>
  <div class="page-body">
    <!-- FILTERS -->
    <div class="card" style="padding:14px;margin-bottom:20px">
      <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center">
        <div class="search-box" style="flex:1;min-width:180px">
          <span style="color:var(--text-muted)">🔍</span>
          <input placeholder="Search sessions...">
        </div>
        <select class="select-field" style="width:auto;padding:10px 14px">
          <option>All Categories</option>
          <option>JEE</option><option>NEET</option><option>Coding</option><option>Philosophy</option>
        </select>
        <select class="select-field" style="width:auto;padding:10px 14px">
          <option>Any Duration</option>
          <option>≤ 60 min</option><option>60–90 min</option><option>90+ min</option>
        </select>
        <select class="select-field" style="width:auto;padding:10px 14px">
          <option>All Time</option>
          <option>This Week</option><option>This Month</option><option>Last 3 Months</option>
        </select>
      </div>
    </div>

    <!-- STATS ROW -->
    <div class="grid-4" style="margin-bottom:20px">
      ${[
        {label:'Total Sessions',value:'42',icon:'◎',color:'var(--accent-blue)'},
        {label:'Hours Studied',value:'68h',icon:'◷',color:'var(--accent-cyan)'},
        {label:'Avg Focus Score',value:'84%',icon:'⚡',color:'var(--accent-green)'},
        {label:'Summaries',value:'38',icon:'✦',color:'var(--accent-purple)'},
      ].map(s=>`
        <div class="card" style="padding:16px;background:rgba(255,255,255,0.02)">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <span style="font-size:0.7rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.07em">${s.label}</span>
            <span style="color:${s.color}">${s.icon}</span>
          </div>
          <div style="font-size:1.8rem;font-weight:800;color:${s.color};letter-spacing:-0.03em">${s.value}</div>
        </div>
      `).join('')}
    </div>

    <!-- HISTORY LIST -->
    <div class="history-list">
      ${SC.data.history.map(h => `
        <div class="history-item" onclick="SC.navigate('summary-detail')">
          <div style="width:52px;height:52px;border-radius:12px;background:${SC.getCategoryColor(h.category)};display:flex;align-items:center;justify-content:center;font-size:1.3rem;flex-shrink:0">
            ${SC.getCategoryIcon(h.category)}
          </div>
          <div style="flex:1;min-width:0">
            <div style="font-size:0.9rem;font-weight:600;margin-bottom:4px">${h.title}</div>
            <div style="display:flex;flex-wrap:wrap;gap:12px;font-size:0.77rem;color:var(--text-muted)">
              <span>📅 ${h.date}</span>
              <span>⏱ ${h.duration}</span>
              <span>👥 ${h.members} members</span>
              <span class="badge badge-glass" style="padding:2px 8px">${h.category}</span>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px">
            <div style="font-size:1rem;font-weight:800;color:${h.focusScore>=85?'var(--accent-green)':h.focusScore>=70?'var(--accent-amber)':'var(--accent-rose)'}">${h.focusScore}%</div>
            <div style="font-size:0.7rem;color:var(--text-muted)">focus</div>
            ${h.summary ? `<div class="badge badge-purple" style="font-size:0.65rem">✦ Summary</div>` : '<div class="badge badge-glass" style="font-size:0.65rem">No summary</div>'}
          </div>
        </div>
      `).join('')}
    </div>
  </div>
  `;
};
