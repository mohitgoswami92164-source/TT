/* ===== STUDY CIRCLE — SESSIONS PAGE ===== */

window.SC = window.SC || {};

SC.renderSessions = function() {
  const liveSessions = [...SC.data.activeSessions, ...(SC.state.mySessions || [])];
  return `
  <div class="page-header">
    <div>
      <div class="page-title">Study Sessions</div>
      <div class="page-subtitle">Find and join focused study sessions or create your own</div>
    </div>
    <button class="btn btn-primary" onclick="SC.navigate('create')">+ Create Session</button>
  </div>
  <div class="page-body">

    <!-- SEARCH & FILTERS -->
    <div class="card" style="padding:16px;margin-bottom:20px">
      <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center">
        <div class="search-box" style="flex:1;min-width:200px">
          <span style="color:var(--text-muted)">🔍</span>
          <input placeholder="Search by topic, subject, host..." id="sessionSearch" oninput="SC.filterSessions(this.value)">
        </div>
        <select class="select-field" style="width:auto;padding:10px 14px" id="subjectFilter">
          <option>All Subjects</option>
          <option>Physics</option><option>Chemistry</option><option>Biology</option>
          <option>Mathematics</option><option>Computer Science</option>
          <option>Philosophy</option><option>Psychology</option><option>History</option>
        </select>
        <select class="select-field" style="width:auto;padding:10px 14px" id="levelFilter">
          <option>All Levels</option>
          <option>Beginner</option><option>Intermediate</option><option>Advanced</option><option>Open</option>
        </select>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
        ${['All','JEE','NEET','Coding','Philosophy','Psychology','UPSC','College Prep'].map((cat,i)=>`
          <div class="tag ${i===0?'active':''}" onclick="SC.setCategory(this,'${cat}')">${cat}</div>
        `).join('')}
      </div>
    </div>

    <!-- YOUR SESSIONS (if any created) -->
    ${(SC.state.mySessions||[]).length > 0 ? `
      <div style="margin-bottom:28px">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px">
          <h3>Your Sessions</h3>
          <div class="badge badge-blue">${SC.state.mySessions.length}</div>
        </div>
        <div class="grid-3" id="mySessionsGrid">
          ${SC.state.mySessions.map(s => SC.renderSessionCard(s, true)).join('')}
        </div>
      </div>
    ` : ''}

    <!-- LIVE NOW -->
    <div style="margin-bottom:28px">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px">
        <h3>Live Now</h3>
        <div class="badge badge-live">${SC.data.activeSessions.length} active</div>
      </div>
      <div class="grid-3" id="liveSessionsGrid">
        ${SC.data.activeSessions.map(s => SC.renderSessionCard(s, true)).join('')}
      </div>
    </div>

    <!-- UPCOMING -->
    <div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
        <h3>Upcoming Sessions</h3>
        <div class="tabs">
          <button class="tab-btn active">Today</button>
          <button class="tab-btn">Tomorrow</button>
          <button class="tab-btn">This Week</button>
        </div>
      </div>
      <div class="grid-auto" id="upcomingSessionsGrid">
        ${SC.data.recommendedSessions.map(s => SC.renderSessionCard(s, false)).join('')}
      </div>
    </div>
  </div>
  `;
};

SC.filterSessions = function(query) {
  // In a real app, this would filter. Here it's a demo.
};

SC.setCategory = function(el, cat) {
  document.querySelectorAll('.tag').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
};

SC.joinSession = function(sessionId) {
  SC.showToast('◎ Joining session...', 'info');
  setTimeout(() => {
    SC.navigate('live');
  }, 800);
};

/* ===== CREATE SESSION PAGE ===== */
SC.renderCreate = function() {
  return `
  <div class="page-header">
    <div>
      <div class="page-title">Create a Session</div>
      <div class="page-subtitle">Set up a focused study room — max 6 participants</div>
    </div>
  </div>
  <div class="page-body">
    <div style="display:grid;grid-template-columns:1.4fr 1fr;gap:28px;align-items:start">
      <!-- FORM -->
      <div style="display:flex;flex-direction:column;gap:20px">
        <div class="card">
          <div class="card-title" style="margin-bottom:18px">Session Details</div>
          <div style="display:flex;flex-direction:column;gap:16px">
            <div class="input-group">
              <label class="input-label">Session Title *</label>
              <input class="input-field" type="text" placeholder="e.g. JEE Physics — Electrostatics Deep Dive" id="sessionTitle" oninput="SC.updatePreview()">
            </div>
            <div class="grid-2" style="gap:12px">
              <div class="input-group">
                <label class="input-label">Category *</label>
                <select class="select-field" id="sessionCategory" onchange="SC.updatePreview()">
                  <option>JEE</option><option>NEET</option><option>Coding</option>
                  <option>Philosophy</option><option>Psychology</option><option>UPSC</option>
                  <option>College Prep</option><option>Language</option><option>Other</option>
                </select>
              </div>
              <div class="input-group">
                <label class="input-label">Subject *</label>
                <input class="input-field" type="text" placeholder="e.g. Physics" id="sessionSubject" oninput="SC.updatePreview()">
              </div>
            </div>
            <div class="input-group">
              <label class="input-label">Subtopic / Focus Area</label>
              <input class="input-field" type="text" placeholder="e.g. Gauss's Law, Electric Potential" id="sessionSubtopic">
            </div>
            <div class="grid-2" style="gap:12px">
              <div class="input-group">
                <label class="input-label">Difficulty Level</label>
                <select class="select-field" id="sessionLevel" onchange="SC.updatePreview()">
                  <option>Beginner</option><option>Intermediate</option>
                  <option value="Advanced" selected>Advanced</option><option>Open for All</option>
                </select>
              </div>
              <div class="input-group">
                <label class="input-label">Language</label>
                <select class="select-field">
                  <option>English</option><option>English/Hindi</option><option>Hindi</option>
                  <option>Tamil</option><option>Telugu</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-title" style="margin-bottom:18px">Scheduling</div>
          <div style="display:flex;flex-direction:column;gap:16px">
            <div class="grid-2" style="gap:12px">
              <div class="input-group">
                <label class="input-label">Start Date & Time</label>
                <input class="input-field" type="datetime-local" id="sessionStart">
              </div>
              <div class="input-group">
                <label class="input-label">Duration</label>
                <select class="select-field" id="sessionDuration" onchange="SC.updatePreview()">
                  <option>30 minutes</option><option>45 minutes</option><option>60 minutes</option>
                  <option selected>90 minutes</option><option>120 minutes</option>
                </select>
              </div>
            </div>
            <div class="input-group">
              <label class="input-label">Session Type</label>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:4px">
                <div class="card card-hover" id="typeShort" onclick="SC.selectSessionType('short')"
                     style="padding:14px;cursor:pointer;border-color:rgba(59,130,246,0.4);background:rgba(59,130,246,0.08)">
                  <div style="font-size:1.2rem;margin-bottom:6px">⚡</div>
                  <div style="font-size:0.85rem;font-weight:600">Short Session</div>
                  <div style="font-size:0.75rem;color:var(--text-muted)">One-time focused sprint</div>
                </div>
                <div class="card card-hover" id="typeLong" onclick="SC.selectSessionType('long')"
                     style="padding:14px;cursor:pointer">
                  <div style="font-size:1.2rem;margin-bottom:6px">◈</div>
                  <div style="font-size:0.85rem;font-weight:600">Long-term Group</div>
                  <div style="font-size:0.75rem;color:var(--text-muted)">Recurring study circle</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-title" style="margin-bottom:18px">Session Rules & Description</div>
          <div style="display:flex;flex-direction:column;gap:14px">
            <div style="padding:14px;background:rgba(16,185,129,0.06);border:1px solid rgba(16,185,129,0.15);border-radius:10px">
              <div style="font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.07em;color:var(--accent-green);margin-bottom:8px">Default Session Rules</div>
              ${['Max 6 participants','One topic only — no off-topic chat','Respect the time limit','No messaging outside session context','End with a recap or summary'].map(r=>`
                <div style="display:flex;gap:8px;align-items:center;font-size:0.8rem;color:var(--text-secondary);margin-bottom:4px">
                  <span style="color:var(--accent-green)">✓</span>${r}
                </div>
              `).join('')}
            </div>
            <div class="input-group">
              <label class="input-label">Additional rules or instructions (optional)</label>
              <textarea class="textarea-field" placeholder="Any extra rules for your session..."></textarea>
            </div>
            <div class="input-group">
              <label class="input-label">Description (optional)</label>
              <textarea class="textarea-field" placeholder="Describe what you'll cover in this session..."></textarea>
            </div>
          </div>
        </div>

        <div style="display:flex;gap:12px">
          <button class="btn btn-secondary" onclick="SC.navigate('sessions')">Cancel</button>
          <button class="btn btn-primary" style="flex:1;justify-content:center" onclick="SC.createSession()">
            ✦ Create Session
          </button>
        </div>
      </div>

      <!-- LIVE PREVIEW -->
      <div style="position:sticky;top:24px">
        <div style="font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:var(--text-muted);margin-bottom:14px">Session Preview</div>
        <div class="card" id="sessionPreview" style="background:rgba(59,130,246,0.06);border-color:rgba(59,130,246,0.2)">
          <div style="margin-bottom:12px">
            <div class="badge badge-blue" style="margin-bottom:8px" id="previewBadge">JEE</div>
            <div style="font-size:1rem;font-weight:700;line-height:1.3" id="previewTitle">Your session title will appear here</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;font-size:0.8rem;color:var(--text-secondary)">
            <div style="display:flex;align-items:center;gap:8px">
              <span>👤</span> Host: ${SC.data.currentUser.name}
            </div>
            <div style="display:flex;align-items:center;gap:8px">
              <span>👥</span> Max: 6 participants
            </div>
            <div style="display:flex;align-items:center;gap:8px">
              <span>⏱</span> <span id="previewDuration">90 minutes</span>
            </div>
            <div style="display:flex;align-items:center;gap:8px">
              <span>◉</span> <span id="previewLevel">Advanced</span>
            </div>
          </div>
          <div style="margin-top:16px;padding:12px;background:rgba(255,255,255,0.04);border-radius:8px">
            <div style="font-size:0.72rem;color:var(--text-muted);margin-bottom:6px">SESSION RULES</div>
            <div style="font-size:0.78rem;color:var(--text-secondary)">✓ Topic-locked · Max 6 people · AI moderation</div>
          </div>
          <div style="margin-top:16px">
            <div style="font-size:0.72rem;color:var(--text-muted);margin-bottom:8px">Members (0/6)</div>
            <div class="avatar-stack">
              <div class="avatar avatar-sm" style="background:var(--grad-blue-purple)">${SC.data.currentUser.avatar}</div>
              ${[1,2,3,4,5].map(()=>`<div class="avatar avatar-sm" style="background:rgba(255,255,255,0.05);border-style:dashed;color:var(--text-muted)">+</div>`).join('')}
            </div>
          </div>
        </div>

        <div class="card" style="margin-top:16px;padding:14px">
          <div style="font-size:0.75rem;font-weight:600;color:var(--text-muted);margin-bottom:10px">AFTER YOUR SESSION</div>
          <div style="display:flex;flex-direction:column;gap:8px">
            ${['AI generates a structured summary','Key points and doubts highlighted','Session score calculated','Invite group members to continue'].map(f=>`
              <div style="display:flex;gap:8px;align-items:center;font-size:0.8rem;color:var(--text-secondary)">
                <span style="color:var(--accent-purple)">✦</span>${f}
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  </div>
  `;
};

SC.selectSessionType = function(type) {
  const short = document.getElementById('typeShort');
  const long  = document.getElementById('typeLong');
  if (!short || !long) return;
  if (type === 'short') {
    short.style.borderColor = 'rgba(59,130,246,0.4)';
    short.style.background  = 'rgba(59,130,246,0.08)';
    long.style.borderColor  = 'var(--border)';
    long.style.background   = 'var(--bg-card)';
  } else {
    long.style.borderColor  = 'rgba(139,92,246,0.4)';
    long.style.background   = 'rgba(139,92,246,0.08)';
    short.style.borderColor = 'var(--border)';
    short.style.background  = 'var(--bg-card)';
  }
};

SC.updatePreview = function() {
  const title    = document.getElementById('sessionTitle')?.value;
  const dur      = document.getElementById('sessionDuration')?.value;
  const level    = document.getElementById('sessionLevel')?.value;
  const category = document.getElementById('sessionCategory')?.value;
  const subject  = document.getElementById('sessionSubject')?.value;

  const previewTitle    = document.getElementById('previewTitle');
  const previewDuration = document.getElementById('previewDuration');
  const previewLevel    = document.getElementById('previewLevel');
  const previewBadge    = document.getElementById('previewBadge');

  if (previewTitle)    previewTitle.textContent    = title || 'Your session title will appear here';
  if (previewDuration && dur) previewDuration.textContent = dur;
  if (previewLevel && level)  previewLevel.textContent    = level;
  if (previewBadge) {
    const cat = category || 'JEE';
    const sub = subject || '';
    previewBadge.textContent = sub ? `${cat} · ${sub}` : cat;
  }
};

SC.createSession = function() {
  // Read form values
  const title    = document.getElementById('sessionTitle')?.value?.trim();
  const category = document.getElementById('sessionCategory')?.value;
  const subject  = document.getElementById('sessionSubject')?.value?.trim();
  const level    = document.getElementById('sessionLevel')?.value;
  const duration = document.getElementById('sessionDuration')?.value;
  const startVal = document.getElementById('sessionStart')?.value;

  // Validate required fields
  if (!title) {
    SC.showToast('⚠ Please enter a session title', 'error');
    document.getElementById('sessionTitle')?.focus();
    return;
  }
  if (!subject) {
    SC.showToast('⚠ Please enter a subject', 'error');
    document.getElementById('sessionSubject')?.focus();
    return;
  }

  // Parse duration minutes from string like "90 minutes"
  const durationMin = parseInt(duration) || 90;

  // Build new session object
  const newSession = {
    id: 'my_' + Date.now(),
    title,
    category: category || 'Other',
    subject: subject || 'General',
    level: level || 'Open for All',
    duration: durationMin,
    timeLeft: durationMin,
    language: 'English',
    members: 1,
    maxMembers: 6,
    memberAvatars: [SC.data.currentUser.avatar],
    tags: [],
    host: SC.data.currentUser.name,
    live: true,
    color: SC.getCategoryAccent(category),
    isOwn: true,
    startTime: startVal || new Date().toISOString(),
  };

  // Store in state
  SC.state.mySessions = SC.state.mySessions || [];
  SC.state.mySessions.unshift(newSession);

  SC.showToast('✦ Session created! Starting now...', 'success');
  setTimeout(() => SC.navigate('live'), 700);
};
