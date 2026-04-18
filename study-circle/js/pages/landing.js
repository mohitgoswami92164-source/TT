/* ===== STUDY CIRCLE — LANDING PAGE (REDESIGNED) ===== */
window.SC = window.SC || {};

SC.renderLanding = function() {
  return `
  <div class="landing-page">
    <!-- TOP BAR -->
    <header class="topbar">
      <div class="topbar-logo">
        <div class="topbar-logo-icon" style="font-size:1.1rem">◎</div>
        <div class="topbar-logo-name">StudyCircle</div>
      </div>
      <nav class="topbar-nav">
        <span class="topbar-link" onclick="SC.navigate('sessions')">Sessions</span>
        <span class="topbar-link" onclick="SC.navigate('groups')">Groups</span>
        <span class="topbar-link" onclick="SC.navigate('institute')">For Institutes</span>
      </nav>
      <div class="topbar-actions">
        <button class="btn btn-ghost btn-sm" onclick="SC.navigate('auth')">Sign In</button>
        <button class="btn btn-primary btn-sm" onclick="SC.navigate('auth')">Get Started →</button>
      </div>
    </header>

    <!-- HERO -->
    <section class="landing-hero">
      <!-- Floating study icons -->
      <div class="hero-float-icons">
        <span class="float-icon" style="--x:10%;--y:20%;--delay:0s;--dur:6s">📚</span>
        <span class="float-icon" style="--x:85%;--y:15%;--delay:1s;--dur:7s">✏️</span>
        <span class="float-icon" style="--x:5%;--y:65%;--delay:2s;--dur:5.5s">🧠</span>
        <span class="float-icon" style="--x:90%;--y:60%;--delay:0.5s;--dur:8s">💡</span>
        <span class="float-icon" style="--x:20%;--y:80%;--delay:1.5s;--dur:6.5s">⚛️</span>
        <span class="float-icon" style="--x:75%;--y:80%;--delay:2.5s;--dur:7s">🔬</span>
        <span class="float-icon" style="--x:50%;--y:10%;--delay:3s;--dur:5s">🎯</span>
        <span class="float-icon" style="--x:40%;--y:88%;--delay:0.8s;--dur:6.8s">📖</span>
      </div>

      <!-- Glow orbs -->
      <div class="hero-orb hero-orb-1"></div>
      <div class="hero-orb hero-orb-2"></div>
      <div class="hero-orb hero-orb-3"></div>

      <div class="hero-content">
        <!-- Live badge -->
        <div class="hero-live-badge">
          <span class="live-pulse"></span>
          <span>${SC.data.activeSessions.length} sessions live right now</span>
        </div>

        <!-- App name -->
        <div class="hero-appname">StudyCircle</div>

        <!-- Tagline -->
        <h1 class="hero-tagline">
          Study together.<br>
          <span class="gradient-text">Stay focused.</span>
        </h1>

        <!-- One-liner -->
        <p class="hero-oneliner">
          Small groups. One topic. Zero distractions.<br>
          Powered by AI summaries built for real results.
        </p>

        <!-- CTAs -->
        <div class="hero-ctas">
          <button class="btn btn-primary btn-lg hero-cta-main" onclick="SC.navigate('auth')">
            Create a Session →
          </button>
          <button class="btn btn-secondary btn-lg" onclick="SC.navigate('sessions')">
            Browse Sessions
          </button>
        </div>

        <!-- Stats row -->
        <div class="hero-stats">
          ${[['4,200+','Students'],['340+','Sessions/week'],['92%','Focus Rate'],['AI','Summaries']].map(([n,l])=>`
            <div class="hero-stat">
              <div class="hero-stat-value">${n}</div>
              <div class="hero-stat-label">${l}</div>
            </div>
          `).join('<div class="hero-stat-divider"></div>')}
        </div>
      </div>

      <!-- Session preview cards floating below hero -->
      <div class="hero-preview-strip">
        ${SC.data.activeSessions.slice(0,3).map(s=>`
          <div class="hero-preview-card" onclick="SC.navigate('auth')">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
              <div class="badge badge-live" style="font-size:0.6rem">◉ LIVE</div>
              <span style="font-size:0.7rem;color:var(--text-muted)">${s.category}</span>
            </div>
            <div style="font-size:0.82rem;font-weight:600;margin-bottom:8px;line-height:1.3">${s.title}</div>
            <div style="display:flex;align-items:center;gap:8px">
              <div class="avatar-stack">
                ${s.memberAvatars.slice(0,3).map(m=>`<div class="avatar" style="width:22px;height:22px;font-size:0.6rem;background:var(--grad-blue-purple)">${m}</div>`).join('')}
              </div>
              <span style="font-size:0.72rem;color:var(--text-muted)">${s.members}/${s.maxMembers} · ${s.timeLeft}m left</span>
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- HOW IT WORKS -->
    <section class="landing-section" style="background:var(--bg-secondary)">
      <div class="landing-section-inner">
        <div class="section-label">How it works</div>
        <h2 style="text-align:center;margin-bottom:48px">Four steps to focused learning</h2>
        <div class="grid-4">
          ${[
            {step:'01',icon:'◈',title:'Create or Join',desc:'Pick a topic. Start a session or join one. Max 6 people per room.'},
            {step:'02',icon:'🔒',title:'Study Focused',desc:'Topic-locked chat. AI moderation. Rules enforced. Zero off-topic noise.'},
            {step:'03',icon:'✦',title:'AI Summarizes',desc:'Session ends → AI generates structured notes, doubts, and next steps.'},
            {step:'04',icon:'◷',title:'Keep Going',desc:'Rejoin. Form long-term groups. Build on previous sessions.'},
          ].map(s=>`
            <div class="card card-hover" style="padding:24px;text-align:center">
              <div style="font-size:0.65rem;font-weight:800;letter-spacing:0.18em;color:var(--text-muted);margin-bottom:12px">${s.step}</div>
              <div style="font-size:1.8rem;margin-bottom:12px">${s.icon}</div>
              <h4 style="margin-bottom:8px">${s.title}</h4>
              <p style="font-size:0.82rem;line-height:1.6">${s.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- KEY FEATURES -->
    <section class="landing-section">
      <div class="landing-section-inner">
        <div class="section-label">Features</div>
        <h2 style="text-align:center;margin-bottom:48px">Built for serious students</h2>
        <div class="grid-3" style="gap:18px">
          ${[
            {icon:'🔒',title:'Topic-Locked Chat',desc:'Every session stays on one subject. Off-topic messages are automatically flagged.',c:'rgba(59,130,246,0.1)',b:'rgba(59,130,246,0.2)'},
            {icon:'✦',title:'AI Session Summary',desc:'Structured notes, unresolved doubts, and action items generated after every session.',c:'rgba(139,92,246,0.1)',b:'rgba(139,92,246,0.2)'},
            {icon:'◈',title:'Long-Term Groups',desc:'Keep your circle together across weeks. Pick up exactly where you left off.',c:'rgba(6,182,212,0.1)',b:'rgba(6,182,212,0.2)'},
            {icon:'⚡',title:'Focus Tracking',desc:'Streak counter, focus score, and session history so you can see yourself improve.',c:'rgba(16,185,129,0.1)',b:'rgba(16,185,129,0.2)'},
            {icon:'🎯',title:'Smart Matching',desc:'AI recommends sessions based on your subjects, level, and availability.',c:'rgba(245,158,11,0.1)',b:'rgba(245,158,11,0.2)'},
            {icon:'⊙',title:'Institute Dashboard',desc:'Admins get full analytics: attendance, focus scores, AI reports, batch management.',c:'rgba(244,63,94,0.1)',b:'rgba(244,63,94,0.2)'},
          ].map(f=>`
            <div class="card card-hover" style="background:${f.c};border-color:${f.b}">
              <div style="font-size:1.5rem;margin-bottom:12px">${f.icon}</div>
              <h4 style="margin-bottom:8px">${f.title}</h4>
              <p style="font-size:0.83rem;line-height:1.6">${f.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- TESTIMONIALS -->
    <section class="landing-section" style="background:var(--bg-secondary)">
      <div class="landing-section-inner">
        <div class="section-label">From students</div>
        <h2 style="text-align:center;margin-bottom:48px">What they say</h2>
        <div class="grid-3">
          ${[
            {name:'Priya Sharma',role:'JEE 2025 · AIR 1847',text:'The topic-lock is a game changer. 90 mins of actual focused study — not 90 mins of half-study half-chat.',av:'PS',g:'linear-gradient(135deg,#ec4899,#a855f7)'},
            {name:'Rahul Verma',role:'B.Tech CSE, IIT Bombay',text:'Used it for our DSA prep. Focus score and streak make you accountable without anyone policing you.',av:'RV',g:'linear-gradient(135deg,#10b981,#3b82f6)'},
            {name:'Dr. Anita Kulkarni',role:'Director, Zenith IIT Academy',text:'Rolled it out for our JEE batch. Institute dashboard gives us clear visibility. Students are more engaged.',av:'AK',g:'linear-gradient(135deg,#f59e0b,#ef4444)'},
          ].map(t=>`
            <div class="card" style="padding:24px">
              <div style="color:var(--accent-amber);font-size:1rem;margin-bottom:12px">★★★★★</div>
              <p style="font-size:0.87rem;line-height:1.7;margin-bottom:18px">"${t.text}"</p>
              <div style="display:flex;gap:10px;align-items:center">
                <div class="avatar avatar-md" style="background:${t.g}">${t.av}</div>
                <div>
                  <div style="font-size:0.85rem;font-weight:600">${t.name}</div>
                  <div style="font-size:0.73rem;color:var(--text-muted)">${t.role}</div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- BOTTOM CTA -->
    <section class="landing-section">
      <div class="landing-section-inner" style="text-align:center;max-width:600px">
        <div class="section-label">Get started</div>
        <h2 style="margin-bottom:16px">Ready to study smarter?</h2>
        <p style="font-size:0.95rem;margin-bottom:36px">Join thousands of students already using StudyCircle to study better, together.</p>
        <div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap">
          <button class="btn btn-primary btn-lg" onclick="SC.navigate('auth')">Create Free Account →</button>
          <button class="btn btn-secondary btn-lg" onclick="SC.navigate('institute')">For Institutes</button>
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="landing-footer">
      <div class="landing-footer-inner">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px">
          <div class="topbar-logo-icon" style="width:28px;height:28px;border-radius:8px;background:var(--grad-blue-purple);display:flex;align-items:center;justify-content:center;font-size:0.9rem">◎</div>
          <span style="font-weight:700">StudyCircle</span>
        </div>
        <p style="font-size:0.8rem;color:var(--text-muted)">Focused group learning for serious students.</p>
        <div style="margin-top:20px;font-size:0.75rem;color:var(--text-muted)">© 2026 StudyCircle · Privacy · Terms</div>
      </div>
    </footer>
  </div>
  `;
};
