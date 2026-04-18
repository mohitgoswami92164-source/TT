/* ===== STUDY CIRCLE — TIMER COMPONENT ===== */

window.SC = window.SC || {};

SC.timer = {
  interval: null,
  totalSeconds: 0,
  remainingSeconds: 0,

  init(minutes, elementId) {
    this.totalSeconds = minutes * 60;
    this.remainingSeconds = minutes * 60;
    this.elementId = elementId;
    this.render();
    clearInterval(this.interval);
    this.interval = setInterval(() => this.tick(), 1000);
  },

  tick() {
    if (this.remainingSeconds > 0) {
      this.remainingSeconds--;
      this.render();
    } else {
      clearInterval(this.interval);
    }
  },

  render() {
    const el = document.getElementById(this.elementId);
    if (!el) return;
    const m = Math.floor(this.remainingSeconds / 60).toString().padStart(2,'0');
    const s = (this.remainingSeconds % 60).toString().padStart(2,'0');
    const pct = this.remainingSeconds / this.totalSeconds;
    const circumference = 2 * Math.PI * 45;
    const offset = circumference * (1 - pct);
    const color = pct > 0.5 ? 'var(--accent-blue)' : pct > 0.25 ? 'var(--accent-amber)' : 'var(--accent-rose)';
    el.innerHTML = `
      <div class="timer-ring-wrapper">
        <svg class="timer-ring-svg" width="100" height="100" viewBox="0 0 100 100">
          <circle class="timer-ring-track" cx="50" cy="50" r="45"/>
          <circle class="timer-ring-progress" cx="50" cy="50" r="45"
            stroke="${color}"
            stroke-dasharray="${circumference}"
            stroke-dashoffset="${offset}"
          />
        </svg>
        <div class="timer-center">
          <div class="timer-display">${m}:${s}</div>
          <div class="timer-label">remaining</div>
        </div>
      </div>
    `;
  },

  destroy() {
    clearInterval(this.interval);
  }
};

SC.createMiniTimer = function(minutesLeft, totalMinutes) {
  const pct = minutesLeft / totalMinutes;
  const color = pct > 0.5 ? 'var(--accent-blue)' : pct > 0.25 ? 'var(--accent-amber)' : 'var(--accent-rose)';
  const h = Math.floor(minutesLeft / 60);
  const m = minutesLeft % 60;
  const label = h > 0 ? `${h}h ${m}m left` : `${m}m left`;
  return `<span style="color:${color};font-size:0.8rem;font-weight:600;">⏱ ${label}</span>`;
};
