/* ===== STUDY CIRCLE — LIVE SESSION PAGE ===== */

window.SC = window.SC || {};

SC.renderLive = function() {
  const session = SC.data.activeSessions[0];
  const msgs = SC.data.chatMessages;
  
  return `
  <div class="session-room" style="background:var(--bg-primary);min-height:100vh">
    <!-- SESSION HEADER -->
    <div class="session-header">
      <div style="display:flex;align-items:center;gap:14px;flex:1">
        <button class="btn btn-ghost btn-sm btn-icon" onclick="SC.navigate('dashboard')" title="Exit session">←</button>
        <div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
            <div class="badge badge-live">◉ LIVE</div>
            <h3 style="font-size:0.95rem;margin:0">${session.title}</h3>
          </div>
          <div style="font-size:0.75rem;color:var(--text-muted);margin-top:2px">
            ${session.category} · ${session.subject} · ${session.level}
          </div>
        </div>
      </div>

      <!-- TIMER -->
      <div id="sessionTimer"></div>

      <!-- MEMBERS -->
      <div style="display:flex;align-items:center;gap:10px">
        <div class="avatar-stack">
          ${session.memberAvatars.map((m,i)=>`
            <div class="avatar avatar-sm avatar-online" title="Member ${m}">${m}</div>
          `).join('')}
        </div>
        <div style="font-size:0.8rem;color:var(--text-muted)">${session.members}/6</div>
      </div>

      <div style="display:flex;gap:8px">
        <button class="btn btn-secondary btn-sm" onclick="SC.toggleNotes()">📝 Notes</button>
        <button class="btn btn-danger btn-sm" onclick="SC.endSession()">⊘ End Session</button>
      </div>
    </div>

    <!-- MAIN AREA -->
    <div class="session-main">
      <!-- FOCUS BANNER -->
      <div class="focus-banner">
        <span>🔒</span>
        <span>Focus Mode Active — Only topic-related discussion allowed</span>
        <span style="margin-left:auto;font-size:0.7rem;color:var(--text-muted)">AI moderation ON</span>
      </div>

      <!-- TOPIC LOCK -->
      <div class="card" style="padding:14px 18px">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
          <div>
            <div style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.1em;color:var(--text-muted);margin-bottom:4px">📌 Pinned Topic</div>
            <div style="font-size:0.92rem;font-weight:700">${session.title.split('—')[1]?.trim() || session.subject}</div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px">
            ${session.tags.map(t=>`<span class="badge badge-blue">${t}</span>`).join('')}
          </div>
          <div>
            <div style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--text-muted);margin-bottom:4px">Session Objective</div>
            <div style="font-size:0.82rem;color:var(--text-secondary)">Master Gauss's Law applications for closed surfaces</div>
          </div>
        </div>
      </div>

      <!-- CHAT AREA -->
      <div class="chat-area" style="flex:1">
        <div style="padding:12px 16px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between">
          <div style="font-size:0.82rem;font-weight:600">Discussion</div>
          <div style="display:flex;gap:6px">
            <button class="btn btn-ghost btn-sm">🔍</button>
            <button class="btn btn-ghost btn-sm">📌</button>
          </div>
        </div>
        <div class="chat-messages" id="chatMessages">
          ${msgs.map(m => SC.renderChatMessage(m)).join('')}
          <div style="display:flex;justify-content:flex-start;padding:4px 0">
            <div style="background:var(--bg-glass);border:1px solid var(--border);border-radius:10px;padding:6px 12px;display:inline-flex;align-items:center;gap:6px">
              <div class="avatar avatar-sm" style="width:20px;height:20px;font-size:0.6rem;background:linear-gradient(135deg,#10b981,#3b82f6)">RK</div>
              <div class="typing-dots">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
              </div>
            </div>
          </div>
        </div>
        <div class="chat-input-area">
          <textarea class="chat-input" rows="1" placeholder="Type your message (topic-related only)..." id="chatInput" 
                    onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();SC.sendMessage()}"></textarea>
          <button class="btn btn-primary btn-sm btn-icon" onclick="SC.sendMessage()" title="Send">→</button>
        </div>
      </div>
    </div>

    <!-- RIGHT PANEL -->
    <div class="session-panel">
      <!-- AI ASSISTANT -->
      <div class="card" style="background:rgba(139,92,246,0.08);border-color:rgba(139,92,246,0.2)">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:14px">
          <span style="font-size:1rem">✦</span>
          <div style="font-size:0.85rem;font-weight:700;color:#c4b5fd">AI Focus Assistant</div>
        </div>
        <div style="font-size:0.78rem;color:var(--text-muted);margin-bottom:10px">Suggested actions:</div>
        <div style="display:flex;flex-direction:column;gap:6px">
          ${['Summarize this point','Explain in simpler words','Generate next question','Highlight key terms','Find a related example'].map(s=>`
            <div class="ai-chip" onclick="SC.aiAction('${s}')">${s}</div>
          `).join('')}
        </div>
      </div>

      <!-- NOTES -->
      <div class="notes-area" id="notesPanel">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
          <div style="font-size:0.82rem;font-weight:600">📝 Notes</div>
          <button class="btn btn-ghost btn-sm">Save</button>
        </div>
        <textarea class="notes-textarea" id="sessionNotes" placeholder="Take notes during the session...&#10;&#10;• Key insight #1&#10;• Important formula&#10;• Question to follow up..."></textarea>
      </div>

      <!-- RESOURCES -->
      <div class="card" style="padding:14px">
        <div style="font-size:0.82rem;font-weight:600;margin-bottom:10px">📎 Resources</div>
        <div style="display:flex;flex-direction:column;gap:6px">
          ${[
            {name:'Gauss\'s Law PYQs.pdf',type:'PDF',size:'420 KB'},
            {name:'Electrostatics Notes.jpg',type:'IMG',size:'1.2 MB'},
          ].map(r=>`
            <div style="display:flex;align-items:center;gap:8px;padding:8px 10px;background:var(--bg-glass);border:1px solid var(--border);border-radius:8px">
              <span style="font-size:0.7rem;font-weight:700;color:var(--accent-blue);background:rgba(59,130,246,0.1);padding:2px 6px;border-radius:4px">${r.type}</span>
              <span style="font-size:0.78rem;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${r.name}</span>
              <span style="font-size:0.7rem;color:var(--text-muted)">${r.size}</span>
            </div>
          `).join('')}
          <button class="btn btn-ghost btn-sm" style="width:100%;justify-content:center;margin-top:4px">+ Add Resource</button>
        </div>
      </div>

      <!-- REACTIONS -->
      <div class="card" style="padding:12px 14px">
        <div style="font-size:0.82rem;font-weight:600;margin-bottom:10px">Quick Reactions</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          ${['✋ Raise Hand','👍 Got it','❓ Doubt','💡 Idea','⏸ Pause'].map(r=>`
            <button class="btn btn-secondary btn-sm" style="font-size:0.75rem" onclick="SC.sendReaction('${r.split(' ')[0]}')">${r}</button>
          `).join('')}
        </div>
      </div>
    </div>
  </div>
  `;
};

SC.renderChatMessage = function(m) {
  return `
    <div class="chat-msg">
      <div class="avatar avatar-sm" style="background:${m.grad};flex-shrink:0">${m.avatar}</div>
      <div class="chat-msg-content">
        <div class="chat-msg-header">
          <span class="chat-msg-name">${m.user}</span>
          <span class="chat-msg-time">${m.time}</span>
        </div>
        <div class="chat-msg-text ${m.offTopic?'off-topic':''}">${m.text}</div>
        ${m.offTopic ? `<div class="chat-off-topic-warning">⚠ Message flagged — off-topic content blocked by AI moderation</div>` : ''}
      </div>
    </div>
  `;
};

SC.sendMessage = function() {
  const input = document.getElementById('chatInput');
  const messages = document.getElementById('chatMessages');
  if (!input || !messages || !input.value.trim()) return;
  const text = input.value.trim();
  const isOffTopic = text.toLowerCase().includes('food') || text.toLowerCase().includes('movie') || text.toLowerCase().includes('game');
  const msg = {
    user: SC.data.currentUser.name,
    avatar: SC.data.currentUser.avatar,
    grad: SC.data.currentUser.avatarGrad,
    time: new Date().toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'}),
    text, offTopic: isOffTopic
  };
  messages.innerHTML += SC.renderChatMessage(msg);
  messages.scrollTop = messages.scrollHeight;
  input.value = '';
  if (isOffTopic) {
    SC.showToast('⚠ Off-topic message detected and flagged', 'error');
  }
};

SC.aiAction = function(action) {
  SC.showToast(`✦ AI: "${action}" — generating...`, 'info');
};

SC.sendReaction = function(emoji) {
  SC.showToast(`You sent ${emoji}`, 'info');
};

SC.endSession = function() {
  SC.showToast('Session ended! Generating AI summary...', 'success');
  setTimeout(() => SC.navigate('summary-detail'), 1200);
};

SC.toggleNotes = function() {
  // toggle notes panel visibility on mobile
  const notes = document.getElementById('notesPanel');
  if (notes) notes.style.display = notes.style.display === 'none' ? 'flex' : 'none';
};

// Initialize timer after render
SC.afterRenderLive = function() {
  const timerEl = document.getElementById('sessionTimer');
  if (timerEl) {
    const session = SC.data.activeSessions[0];
    SC.timer.init(session.timeLeft, 'sessionTimer');
  }
};
