/* ===== STUDY CIRCLE — INSTITUTE DASHBOARD ===== */
window.SC = window.SC || {};

SC.renderInstitute = function() {
  const d = SC.data.instituteStats;
  const maxBar = Math.max(...d.weeklyData);
  return `
  <div class="page-header">
    <div>
      <div class="page-title">Institute Dashboard</div>
      <div class="page-subtitle">Zenith IIT Academy · Admin Panel</div>
    </div>
    <div style="display:flex;gap:10px">
      <button class="btn btn-secondary btn-sm">⬇ Export Report</button>
      <button class="btn btn-primary btn-sm" onclick="SC.navigate('create')">+ Create Batch Session</button>
    </div>
  </div>
  <div class="page-body">

    <!-- KPI CARDS -->
    <div class="institute-kpi" style="margin-bottom:var(--space-lg)">
      ${[
        {label:'Total Groups',     value:d.totalGroups,         icon:'◈', color:'var(--accent-blue)',   grad:'rgba(59,130,246,0.08)',  border:'rgba(59,130,246,0.18)', change:'+4 this month'},
        {label:'Active Students',  value:d.totalStudents,       icon:'◉', color:'var(--accent-cyan)',   grad:'rgba(6,182,212,0.08)',   border:'rgba(6,182,212,0.18)',  change:'+12 this week'},
        {label:'Live Sessions',    value:d.activeSessions,      icon:'▶', color:'var(--accent-green)',  grad:'rgba(16,185,129,0.08)',  border:'rgba(16,185,129,0.18)', change:'Right now', live:true},
        {label:'Avg Focus Score',  value:d.avgFocusScore+'%',   icon:'⚡', color:'var(--accent-purple)', grad:'rgba(139,92,246,0.08)', border:'rgba(139,92,246,0.18)', change:'+3% vs last month'},
        {label:'Avg Attendance',   value:d.avgAttendance+'%',   icon:'◷', color:'var(--accent-amber)',  grad:'rgba(245,158,11,0.08)', border:'rgba(245,158,11,0.18)', change:'-2% vs last month'},
        {label:'Session Completion',value:d.sessionCompletion+'%',icon:'✓',color:'var(--accent-green)', grad:'rgba(16,185,129,0.08)', border:'rgba(16,185,129,0.18)', change:'+1% vs last month'},
        {label:'AI Summaries',     value:'124',                 icon:'✦', color:'var(--accent-purple)', grad:'rgba(139,92,246,0.08)', border:'rgba(139,92,246,0.18)', change:'All sessions'},
        {label:'Reports Exported', value:'18',                  icon:'⬇', color:'var(--accent-blue)',   grad:'rgba(59,130,246,0.08)',  border:'rgba(59,130,246,0.18)', change:'This month'},
      ].map(k=>`
        <div class="card" style="background:${k.grad};border-color:${k.border};padding:16px">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px">
            <div style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.07em;color:var(--text-muted)">${k.label}</div>
            <span style="color:${k.color}">${k.icon}</span>
          </div>
          <div style="font-size:1.8rem;font-weight:800;color:${k.color};letter-spacing:-0.03em;margin-bottom:4px">${k.value}</div>
          <div style="font-size:0.72rem;color:var(--text-muted)">${k.live?`<span class="live-pulse"></span>`:''}${k.change}</div>
        </div>
      `).join('')}
    </div>

    <div class="analytics-row" style="margin-bottom:var(--space-lg)">
      <!-- Weekly Sessions Chart -->
      <div class="card">
        <div class="card-header">
          <div class="card-title">Weekly Session Activity</div>
          <div class="tabs">
            <button class="tab-btn active">Week</button>
            <button class="tab-btn">Month</button>
            <button class="tab-btn">Quarter</button>
          </div>
        </div>
        <div style="display:flex;align-items:flex-end;gap:8px;height:120px;margin:20px 0 10px">
          ${d.weeklyData.map((v,i)=>`
            <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:6px">
              <div style="font-size:0.7rem;color:var(--text-muted);font-weight:600">${v}</div>
              <div style="width:100%;border-radius:6px 6px 0 0;height:${Math.max(8,(v/maxBar)*90)}px;background:${i===6?'var(--accent-blue)':'rgba(59,130,246,0.3)'};transition:all 0.2s" onmouseover="this.style.background='rgba(59,130,246,0.7)'" onmouseout="this.style.background='${i===6?'var(--accent-blue)':'rgba(59,130,246,0.3)'}'"></div>
              <div style="font-size:0.65rem;color:var(--text-muted)">${d.dayLabels[i]}</div>
            </div>
          `).join('')}
        </div>
        <div style="display:flex;gap:24px;padding-top:12px;border-top:1px solid var(--border)">
          ${[['Total Sessions','531'],['Avg/Day','75.9'],['Peak Day','Sat (95)']].map(([l,v])=>`
            <div>
              <div style="font-size:0.68rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.07em">${l}</div>
              <div style="font-size:1rem;font-weight:700;color:var(--text-primary);margin-top:2px">${v}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Top Topics -->
      <div class="card">
        <div class="card-title" style="margin-bottom:18px">Top Discussion Topics</div>
        ${d.topTopics.map((t,i)=>{
          const pct = [88,76,64,58,44][i];
          const colors = ['var(--accent-blue)','var(--accent-cyan)','var(--accent-purple)','var(--accent-green)','var(--accent-amber)'];
          return `
            <div style="margin-bottom:14px">
              <div style="display:flex;justify-content:space-between;font-size:0.8rem;margin-bottom:5px">
                <span style="font-weight:500">${t}</span>
                <span style="color:${colors[i]};font-weight:600">${pct}%</span>
              </div>
              <div class="progress-bar">
                <div class="progress-fill" style="width:${pct}%;background:${colors[i]}"></div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <!-- BATCH TABLE -->
    <div class="card">
      <div class="card-header" style="margin-bottom:18px">
        <div class="card-title">Batch Overview</div>
        <div style="display:flex;gap:8px">
          <button class="btn btn-secondary btn-sm">Filter</button>
          <button class="btn btn-secondary btn-sm">⬇ Export</button>
        </div>
      </div>
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;font-size:0.83rem">
          <thead>
            <tr style="border-bottom:1px solid var(--border)">
              ${['Batch Name','Students','Sessions','Avg Focus','Attendance','Status','Action'].map(h=>`
                <th style="text-align:left;padding:10px 14px;font-size:0.72rem;text-transform:uppercase;letter-spacing:0.07em;color:var(--text-muted);font-weight:600">${h}</th>
              `).join('')}
            </tr>
          </thead>
          <tbody>
            ${d.batches.map(b=>`
              <tr style="border-bottom:1px solid var(--border);transition:background 0.15s" onmouseover="this.style.background='rgba(255,255,255,0.03)'" onmouseout="this.style.background='transparent'">
                <td style="padding:12px 14px;font-weight:600">${b.name}</td>
                <td style="padding:12px 14px;color:var(--text-secondary)">${b.students}</td>
                <td style="padding:12px 14px;color:var(--text-secondary)">${b.sessions}</td>
                <td style="padding:12px 14px">
                  <span style="color:${b.avgFocus>=85?'var(--accent-green)':'var(--accent-amber)'};font-weight:700">${b.avgFocus}%</span>
                </td>
                <td style="padding:12px 14px;color:var(--text-secondary)">82%</td>
                <td style="padding:12px 14px"><span class="badge badge-green">Active</span></td>
                <td style="padding:12px 14px">
                  <button class="btn btn-ghost btn-sm" onclick="SC.showToast('Viewing batch...','info')">View →</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>
  `;
};
