/* ===== STUDY CIRCLE — AUTH PAGE ===== */

window.SC = window.SC || {};

SC.renderAuth = function() {
  return `
  <div class="auth-page">
    <!-- LEFT PANEL -->
    <div class="auth-left">
      <div class="hero-bg-orb" style="width:400px;height:400px;top:-100px;right:-100px;background:radial-gradient(circle,rgba(59,130,246,1),transparent)"></div>
      <div class="hero-bg-orb" style="width:300px;height:300px;bottom:-50px;left:-50px;background:radial-gradient(circle,rgba(139,92,246,1),transparent)"></div>
      <div style="position:relative;z-index:1;text-align:center;max-width:400px">
        <div style="font-size:3rem;margin-bottom:20px">◎</div>
        <h2 style="margin-bottom:16px">Your <span class="gradient-text">focused</span> study workspace</h2>
        <p style="font-size:0.9rem;line-height:1.7;margin-bottom:40px">Join thousands of students who study in structured, distraction-free circles — powered by AI and built for real results.</p>
        <div style="display:flex;flex-direction:column;gap:14px">
          ${[
            { icon:'🔒', text:'Topic-locked sessions — stay on subject' },
            { icon:'✦', text:'AI summaries after every session' },
            { icon:'◈', text:'Long-term study groups for any subject' },
            { icon:'⚡', text:'Focus score & streak tracking' },
          ].map(f=>`
            <div style="display:flex;align-items:center;gap:12px;padding:12px 16px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.08);border-radius:10px;text-align:left">
              <span style="font-size:1.1rem">${f.icon}</span>
              <span style="font-size:0.85rem;color:var(--text-secondary)">${f.text}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>

    <!-- RIGHT PANEL -->
    <div class="auth-right">
      <div class="auth-form">
        <!-- TABS -->
        <div class="tabs" style="margin-bottom:32px">
          <button class="tab-btn active" id="signInTab" onclick="SC.authSwitchTab('signin')">Sign In</button>
          <button class="tab-btn" id="signUpTab" onclick="SC.authSwitchTab('signup')">Sign Up</button>
        </div>

        <!-- SIGN IN -->
        <div id="signinPanel">
          <div class="auth-form-title">Welcome back 👋</div>
          <div class="auth-form-subtitle">Sign in to continue your study sessions</div>
          <div class="auth-form-grid">
            <div class="input-group">
              <label class="input-label">Email address</label>
              <div class="input-with-icon">
                <span class="input-icon">✉</span>
                <input class="input-field" type="email" placeholder="you@example.com" id="loginEmail">
              </div>
            </div>
            <div class="input-group">
              <label class="input-label">Password</label>
              <div class="input-with-icon">
                <span class="input-icon">🔒</span>
                <input class="input-field" type="password" placeholder="••••••••" id="loginPassword">
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center">
              <label class="toggle" id="rememberToggle" onclick="this.classList.toggle('on')">
                <div class="toggle-track"><div class="toggle-thumb"></div></div>
                <span style="font-size:0.82rem;color:var(--text-secondary)">Remember me</span>
              </label>
              <span style="font-size:0.82rem;color:var(--accent-blue);cursor:pointer">Forgot password?</span>
            </div>
            <button class="btn btn-primary w-full" onclick="SC.handleLogin()" style="justify-content:center">
              Sign In →
            </button>
            <div class="divider-text">or continue with</div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
              <button class="btn btn-secondary" onclick="SC.handleLogin()" style="justify-content:center">
                <span>G</span> Google
              </button>
              <button class="btn btn-secondary" onclick="SC.handleLogin()" style="justify-content:center">
                <span>◆</span> GitHub
              </button>
            </div>
            <div style="text-align:center;font-size:0.83rem;color:var(--text-muted)">
              Don't have an account? 
              <span style="color:var(--accent-blue);cursor:pointer" onclick="SC.authSwitchTab('signup')">Sign up free</span>
            </div>
            <div class="divider-text">or</div>
            <button class="btn btn-ghost w-full" onclick="SC.navigate('institute')" style="justify-content:center;border:1px solid var(--border)">
              ⊙ Sign in as Institute / Admin
            </button>
          </div>
        </div>

        <!-- SIGN UP -->
        <div id="signupPanel" style="display:none">
          <div class="auth-form-title">Join StudyCircle ✦</div>
          <div class="auth-form-subtitle">Create your account and start studying smarter</div>
          
          <!-- Step indicator -->
          <div class="step-indicator" style="margin-bottom:28px" id="authStepIndicator">
            <div class="step-dot active" id="step1dot">1</div>
            <div class="step-line"></div>
            <div class="step-dot" id="step2dot">2</div>
            <div class="step-line"></div>
            <div class="step-dot" id="step3dot">3</div>
          </div>

          <!-- Step 1 -->
          <div id="authStep1">
            <div class="auth-form-grid">
              <div class="grid-2" style="gap:12px">
                <div class="input-group">
                  <label class="input-label">First Name</label>
                  <input class="input-field" type="text" placeholder="Aryan">
                </div>
                <div class="input-group">
                  <label class="input-label">Last Name</label>
                  <input class="input-field" type="text" placeholder="Mehta">
                </div>
              </div>
              <div class="input-group">
                <label class="input-label">Email address</label>
                <input class="input-field" type="email" placeholder="you@example.com">
              </div>
              <div class="input-group">
                <label class="input-label">Password</label>
                <input class="input-field" type="password" placeholder="Create a strong password">
              </div>
              <div class="input-group">
                <label class="input-label">I am a</label>
                <select class="select-field">
                  <option>Student</option>
                  <option>Teacher / Mentor</option>
                  <option>Institute Admin</option>
                </select>
              </div>
              <button class="btn btn-primary w-full" onclick="SC.authNextStep(2)" style="justify-content:center">
                Continue →
              </button>
            </div>
          </div>

          <!-- Step 2 -->
          <div id="authStep2" style="display:none">
            <div class="auth-form-grid">
              <div class="input-group">
                <label class="input-label">Study Level</label>
                <select class="select-field">
                  <option>JEE / NEET Aspirant</option>
                  <option>Class 9–10</option>
                  <option>Class 11–12</option>
                  <option>Undergraduate</option>
                  <option>Postgraduate</option>
                  <option>Self-learner / Skill Development</option>
                  <option>Competitive Exams (UPSC/CAT)</option>
                </select>
              </div>
              <div class="input-group">
                <label class="input-label">Subjects of Interest (select all that apply)</label>
                <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:4px">
                  ${['Physics','Chemistry','Biology','Mathematics','Computer Science','History','Psychology','Philosophy','English'].map(s=>`
                    <div class="tag" onclick="this.classList.toggle('active')">${s}</div>
                  `).join('')}
                </div>
              </div>
              <div class="input-group">
                <label class="input-label">Preferred Language</label>
                <select class="select-field">
                  <option>English</option>
                  <option>Hindi</option>
                  <option>English + Hindi</option>
                  <option>Tamil</option>
                  <option>Telugu</option>
                </select>
              </div>
              <div style="display:flex;gap:10px">
                <button class="btn btn-ghost w-full" onclick="SC.authNextStep(1)" style="justify-content:center">← Back</button>
                <button class="btn btn-primary w-full" onclick="SC.authNextStep(3)" style="justify-content:center">Continue →</button>
              </div>
            </div>
          </div>

          <!-- Step 3 -->
          <div id="authStep3" style="display:none">
            <div class="auth-form-grid">
              <div class="input-group">
                <label class="input-label">Study Availability</label>
                <select class="select-field">
                  <option>Mornings (6–10 AM)</option>
                  <option>Afternoons (12–4 PM)</option>
                  <option>Evenings (5–9 PM)</option>
                  <option>Nights (9 PM–12 AM)</option>
                  <option>Flexible / Anytime</option>
                </select>
              </div>
              <div class="input-group">
                <label class="input-label">Brief bio (optional)</label>
                <textarea class="textarea-field" placeholder="Tell your study circle about yourself..."></textarea>
              </div>
              <div style="padding:16px;background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.2);border-radius:10px">
                <div style="font-size:0.8rem;font-weight:600;color:var(--accent-green);margin-bottom:6px">✓ You're all set!</div>
                <p style="font-size:0.78rem;color:var(--text-muted)">Your StudyCircle account will be created and you'll be matched with relevant sessions.</p>
              </div>
              <div style="display:flex;gap:10px">
                <button class="btn btn-ghost w-full" onclick="SC.authNextStep(2)" style="justify-content:center">← Back</button>
                <button class="btn btn-green w-full" onclick="SC.handleLogin()" style="justify-content:center">Create Account ✓</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  `;
};

SC.authSwitchTab = function(tab) {
  const signin = document.getElementById('signinPanel');
  const signup = document.getElementById('signupPanel');
  const siTab = document.getElementById('signInTab');
  const suTab = document.getElementById('signUpTab');
  if (tab === 'signin') {
    signin.style.display = 'block';
    signup.style.display = 'none';
    siTab.classList.add('active');
    suTab.classList.remove('active');
  } else {
    signin.style.display = 'none';
    signup.style.display = 'block';
    suTab.classList.add('active');
    siTab.classList.remove('active');
  }
};

SC.authNextStep = function(step) {
  [1,2,3].forEach(s => {
    document.getElementById(`authStep${s}`).style.display = s===step ? 'block' : 'none';
    const dot = document.getElementById(`step${s}dot`);
    dot.classList.remove('active','done');
    if (s < step) dot.classList.add('done');
    if (s === step) dot.classList.add('active');
  });
};

SC.handleLogin = function() {
  SC.showToast('✓ Welcome to StudyCircle!', 'success');
  setTimeout(() => SC.navigate('dashboard'), 600);
};
