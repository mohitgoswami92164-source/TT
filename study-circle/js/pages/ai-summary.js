/* ===== STUDY CIRCLE — AI SUMMARY PAGE ===== */

window.SC = window.SC || {};

SC.renderSummaryDetail = function() {
  const s = SC.data.recentSummaries[0];
  return `
  <div class="page-header">
    <div>
      <div class="page-title">AI Session Summary</div>
      <div class="page-subtitle">Generated automatically after your session ended</div>
    </div>
    <div style="display:flex;gap:10px">
      <button class="btn btn-secondary btn-sm">⬇ Download PDF</button>
      <button class="btn btn-secondary btn-sm">↗ Share</button>
      <button class="btn btn-primary btn-sm" onclick="SC.navigate('sessions')">Start New Session →</button>
    </div>
  </div>
  <div class="page-body">
    <div style="display:grid;grid-template-columns:1.4fr 1fr;gap:24px;align-items:start">
      <!-- MAIN SUMMARY -->
      <div style="display:flex;flex-direction:column;gap:20px">
        <!-- Header Card -->
        <div class="summary-header-card">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;margin-bottom:18px">
            <div>
              <div class="badge badge-purple" style="margin-bottom:10px">✦ AI Generated Summary</div>
              <h2 style="font-size:1.25rem;margin-bottom:6px">JEE Physics — Electrostatics Deep Dive</h2>
              <div style="font-size:0.82rem;color:var(--text-muted)">
                17 Apr 2026 · 8:00 PM – 9:30 PM · 90 minutes
              </div>
            </div>
            <div style="text-align:center">
              <div style="font-size:2.5rem;font-weight:900;color:var(--accent-green)">92</div>
              <div style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.1em;color:var(--text-muted)">Focus Score</div>
            </div>
          </div>

          <!-- Session meta -->
          <div style="display:flex;gap:20px;flex-wrap:wrap">
            ${[
              ['Members','5/6 attended'],
              ['Category','JEE · Physics'],
              ['Coverage','Gauss\'s Law, E-Field'],
              ['Points','12 key points'],
              ['Doubts','3 unresolved'],
            ].map(([l,v])=>`
              <div>
                <div style="font-size:0.68rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--text-muted)">${l}</div>
                <div style="font-size:0.85rem;font-weight:600;margin-top:2px">${v}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Key Topics -->
        <div class="card">
          <div class="summary-section-title">Key Topics Covered</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px">
            ${['Coulomb\'s Law','Electric Field','Gauss\'s Law','Electric Flux','Superposition','Electric Potential','Conductors & Insulators'].map(t=>`
              <span class="badge badge-blue">${t}</span>
            `).join('')}
          </div>
        </div>

        <!-- Key Points -->
        <div class="card">
          <div class="summary-section-title">Important Points Discussed</div>
          ${[
            'Electric flux through a closed surface equals the enclosed charge divided by permittivity (Q_enc/ε₀ = Φ_E) — Gauss\'s Law.',
            'For a point charge at the centre of a sphere: E = Q/(4πε₀r²), derived elegantly using Gauss\'s Law.',
            'Gauss\'s Law is most useful for symmetric charge distributions: spherical, cylindrical, or planar.',
            'The electric field inside a conductor is always zero in electrostatic equilibrium.',
            'Charge always resides on the outer surface of a conductor. No charge accumulates inside.',
            'For an infinite sheet of charge, E = σ/2ε₀ — perpendicular to surface on both sides.',
            'Principle of superposition: total field = vector sum of individual field contributions.',
          ].map(p=>`
            <div class="summary-point">
              <div class="summary-point-dot"></div>
              <div class="summary-point-text">${p}</div>
            </div>
          `).join('')}
        </div>

        <!-- Unresolved Doubts -->
        <div class="card" style="background:rgba(245,158,11,0.06);border-color:rgba(245,158,11,0.2)">
          <div class="summary-section-title" style="color:var(--accent-amber)">⚠ Unresolved Doubts</div>
          ${[
            { q:'How does Gauss\'s Law apply to non-symmetric charge distributions?', asker:'Deepak T.' },
            { q:'What is the physical meaning of electric flux being negative?', asker:'Priya S.' },
            { q:'Can we apply Gauss\'s Law to find the field of a dipole?', asker:'Aryan M.' },
          ].map(d=>`
            <div style="padding:10px 0;border-bottom:1px solid rgba(245,158,11,0.1)">
              <div style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:3px">${d.q}</div>
              <div style="font-size:0.72rem;color:var(--text-muted)">Asked by ${d.asker}</div>
            </div>
          `).join('')}
          <div style="margin-top:12px">
            <button class="btn btn-secondary btn-sm">Carry to Next Session →</button>
          </div>
        </div>

        <!-- Action Items -->
        <div class="card" style="background:rgba(16,185,129,0.06);border-color:rgba(16,185,129,0.2)">
          <div class="summary-section-title" style="color:var(--accent-green)">✓ Action Items</div>
          ${[
            'Solve 15 PYQ problems on Gauss\'s Law (JEE 2015–2024)',
            'Watch NCERT Example 1.8 on electric field of an infinite line charge',
            'Revise conductor properties before next session',
            'Attempt: derive field inside a hollow spherical shell',
          ].map((a,i)=>`
            <div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid rgba(16,185,129,0.08)">
              <div style="width:20px;height:20px;border-radius:50%;border:1px solid var(--accent-green);display:flex;align-items:center;justify-content:center;font-size:0.65rem;color:var(--accent-green);flex-shrink:0">${i+1}</div>
              <div style="font-size:0.83rem;color:var(--text-secondary)">${a}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- RIGHT PANEL -->
      <div style="display:flex;flex-direction:column;gap:20px;position:sticky;top:24px">
        <!-- Attendance -->
        <div class="card">
          <div class="summary-section-title">Attendance (5/6)</div>
          ${[
            { name:'Priya Sharma',   avatar:'PS', grad:'linear-gradient(135deg,#ec4899,#a855f7)', status:'Present', focus:94 },
            { name:'Aryan Mehta',    avatar:'AM', grad:'linear-gradient(135deg,#3b82f6,#8b5cf6)', status:'Present', focus:92 },
            { name:'Rahul Kumar',    avatar:'RK', grad:'linear-gradient(135deg,#10b981,#3b82f6)', status:'Present', focus:89 },
            { name:'Deepak Tiwari',  avatar:'DT', grad:'linear-gradient(135deg,#f59e0b,#ef4444)', status:'Present', focus:88 },
            { name:'Vikram Nair',    avatar:'VN', grad:'linear-gradient(135deg,#6366f1,#8b5cf6)', status:'Late (20m)',focus:75 },
            { name:'Sneha Patel',    avatar:'SP', grad:'linear-gradient(135deg,#06b6d4,#3b82f6)', status:'Absent', focus:null },
          ].map(m=>`
            <div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border)">
              <div class="avatar avatar-sm" style="background:${m.grad}">${m.avatar}</div>
              <div style="flex:1">
                <div style="font-size:0.82rem;font-weight:500">${m.name}</div>
                <div style="font-size:0.7rem;color:${m.status==='Present'?'var(--accent-green)':m.status.startsWith('Late')?'var(--accent-amber)':'var(--text-muted)'}">${m.status}</div>
              </div>
              ${m.focus ? `<div style="font-size:0.78rem;font-weight:700;color:${m.focus>=85?'var(--accent-green)':'var(--accent-amber)'}">${m.focus}%</div>` : ''}
            </div>
          `).join('')}
        </div>

        <!-- Session Score -->
        <div class="card" style="text-align:center;padding:28px">
          <div style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.1em;color:var(--text-muted);margin-bottom:12px">Session Score</div>
          <div style="font-size:4rem;font-weight:900;color:var(--accent-green);letter-spacing:-0.04em">A</div>
          <div style="font-size:0.85rem;color:var(--text-secondary);margin-top:4px">Excellent Focus Session</div>
          <div style="margin-top:18px;display:flex;flex-direction:column;gap:10px">
            ${[['Focus',92,'var(--accent-blue)'],['Participation',85,'var(--accent-green)'],['On-topic',96,'var(--accent-purple)'],['Completion',100,'var(--accent-cyan)']].map(([l,v,c])=>`
              <div>
                <div style="display:flex;justify-content:space-between;font-size:0.75rem;margin-bottom:3px">
                  <span style="color:var(--text-muted)">${l}</span>
                  <span style="color:${c};font-weight:600">${v}%</span>
                </div>
                <div class="progress-bar">
                  <div class="progress-fill" style="width:${v}%;background:${c}"></div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Next Session Recommendation -->
        <div class="card" style="background:rgba(59,130,246,0.07);border-color:rgba(59,130,246,0.2)">
          <div class="summary-section-title" style="color:var(--accent-blue)">✦ AI Recommendation</div>
          <p style="font-size:0.83rem;color:var(--text-secondary);margin-bottom:14px">
            Based on your session, we recommend covering <b style="color:var(--text-primary)">Electric Potential & Capacitance</b> next, as it builds directly on today's topics.
          </p>
          <button class="btn btn-primary w-full" style="justify-content:center" onclick="SC.navigate('create')">
            Schedule Next Session →
          </button>
        </div>
      </div>
    </div>
  </div>
  `;
};

/* ===== AI SUMMARIES LIST PAGE ===== */
SC.renderSummaries = function() {
  return `
  <div class="page-header">
    <div>
      <div class="page-title">AI Summaries</div>
      <div class="page-subtitle">Structured summaries from all your past sessions</div>
    </div>
  </div>
  <div class="page-body">
    <div class="grid-auto">
      ${SC.data.recentSummaries.concat(SC.data.recentSummaries).map((s,i) => `
        <div class="card card-hover" onclick="SC.navigate('summary-detail')" style="cursor:pointer">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px">
            <div class="badge badge-purple">✦ AI Summary</div>
            <div style="font-size:0.75rem;color:var(--text-muted)">${s.date}</div>
          </div>
          <div style="font-size:0.9rem;font-weight:700;margin-bottom:10px;line-height:1.3">${s.sessionTitle}</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px">
            ${s.keyTopics.map(t=>`<span class="tag" style="font-size:0.7rem;padding:2px 8px">${t}</span>`).join('')}
          </div>
          <div class="progress-bar" style="margin-bottom:8px">
            <div class="progress-fill progress-green" style="width:${s.focusScore}%"></div>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:var(--text-muted)">
            <span>${s.duration} · ${s.points} points</span>
            <span style="color:${s.focusScore>=85?'var(--accent-green)':'var(--accent-amber)'}">Focus: ${s.focusScore}%</span>
          </div>
        </div>
      `).join('')}
    </div>
  </div>
  `;
};
