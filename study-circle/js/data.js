/* ===== STUDY CIRCLE — MOCK DATA ===== */

window.SC = window.SC || {};

SC.data = {
  currentUser: {
    id: 'u1',
    name: 'Aryan Mehta',
    email: 'aryan.mehta@gmail.com',
    role: 'student',
    avatar: 'AM',
    avatarGrad: 'linear-gradient(135deg,#3b82f6,#8b5cf6)',
    bio: 'JEE aspirant | Physics enthusiast | Loves problem-solving',
    subjects: ['Physics', 'Mathematics', 'Chemistry'],
    level: 'JEE Advanced',
    focusScore: 87,
    streak: 14,
    totalSessions: 42,
    totalHours: 68,
    badges: ['🔥 14-Day Streak', '⚡ Focus Master', '📚 100h Scholar'],
  },

  activeSessions: [
    {
      id: 's1', title: 'JEE Physics — Electrostatics Deep Dive',
      category: 'JEE', subject: 'Physics', level: 'Advanced',
      members: 4, maxMembers: 6, duration: 90, timeLeft: 48,
      language: 'English/Hindi', live: true,
      host: 'Priya S.', tags: ['Coulombs Law','Electric Field','Gauss'],
      memberAvatars: ['PS','AM','RK','DT'], color: 'var(--accent-blue)',
    },
    {
      id: 's2', title: 'NEET Biology — Cell Division & Genetics',
      category: 'NEET', subject: 'Biology', level: 'Intermediate',
      members: 3, maxMembers: 6, duration: 60, timeLeft: 22,
      language: 'English', live: true,
      host: 'Neha G.', tags: ['Mitosis','Meiosis','Mendelian'],
      memberAvatars: ['NG','VK','SR'], color: 'var(--accent-green)',
    },
    {
      id: 's3', title: 'DSA — Binary Trees & Graph Traversal',
      category: 'Coding', subject: 'Computer Science', level: 'Intermediate',
      members: 5, maxMembers: 6, duration: 120, timeLeft: 72,
      language: 'English', live: true,
      host: 'Rahul V.', tags: ['BFS','DFS','Heaps'],
      memberAvatars: ['RV','KP','AS','MB','TJ'], color: 'var(--accent-cyan)',
    },
  ],

  recommendedSessions: [
    {
      id: 'r1', title: 'Philosophy of Mind — Consciousness & Qualia',
      category: 'Philosophy', subject: 'Philosophy', level: 'Open',
      members: 2, maxMembers: 6, duration: 75, startsIn: '20 min',
      language: 'English', host: 'Kavya M.', tags: ['Mind-Body','Consciousness'],
      memberAvatars: ['KM','ZH'], color: 'var(--accent-purple)',
    },
    {
      id: 'r2', title: 'Organic Chemistry — Reaction Mechanisms',
      category: 'JEE', subject: 'Chemistry', level: 'Advanced',
      members: 3, maxMembers: 6, duration: 90, startsIn: '1 hr',
      language: 'English/Hindi', host: 'Siddharth R.', tags: ['SN1','SN2','Elimination'],
      memberAvatars: ['SR','AM'], color: 'var(--accent-amber)',
    },
    {
      id: 'r3', title: 'Psychology — Cognitive Biases & Decision Making',
      category: 'Psychology', subject: 'Psychology', level: 'Beginner',
      members: 1, maxMembers: 6, duration: 60, startsIn: '2 hr',
      language: 'English', host: 'Ananya T.', tags: ['Heuristics','Bias','Kahneman'],
      memberAvatars: ['AT'], color: 'var(--accent-rose)',
    },
    {
      id: 'r4', title: 'Indian History — Modern Period 1857–1947',
      category: 'UPSC', subject: 'History', level: 'Intermediate',
      members: 4, maxMembers: 6, duration: 60, startsIn: '3 hr',
      language: 'English/Hindi', host: 'Mohit K.', tags: ['Independence','Revolt','Gandhi'],
      memberAvatars: ['MK','RR','PD','YS'], color: 'var(--accent-green)',
    },
  ],

  groups: [
    {
      id: 'g1', name: 'JEE Physics Circle',
      subject: 'Physics', icon: '⚛️',
      members: ['AM','PS','RK','DT','VN'],
      sessions: 18, nextSession: 'Tomorrow 7PM',
      description: 'Long-term group for JEE Advanced Physics. Focus on conceptual clarity and PYQ solving.',
      color: 'rgba(59,130,246,0.15)',
      borderColor: 'rgba(59,130,246,0.25)',
    },
    {
      id: 'g2', name: 'DSA Mastery Group',
      subject: 'Computer Science', icon: '💻',
      members: ['RV','KP','AS','MB','TJ','AN'],
      sessions: 12, nextSession: 'Today 9PM',
      description: 'Competitive programming and DSA prep. LeetCode Hard → CP contests.',
      color: 'rgba(6,182,212,0.15)',
      borderColor: 'rgba(6,182,212,0.25)',
    },
    {
      id: 'g3', name: 'Philosophy Readers',
      subject: 'Philosophy', icon: '📖',
      members: ['KM','ZH','NP'],
      sessions: 7, nextSession: 'Saturday 5PM',
      description: 'Weekly philosophy reading circle. Currently reading: Descartes Meditations.',
      color: 'rgba(139,92,246,0.15)',
      borderColor: 'rgba(139,92,246,0.25)',
    },
  ],

  recentSummaries: [
    {
      id: 'sum1', sessionTitle: 'JEE Physics — Waves & Sound',
      date: '17 Apr 2026', focusScore: 92, duration: '90 min',
      keyTopics: ['Superposition','Standing Waves','Doppler Effect'],
      points: 8,
    },
    {
      id: 'sum2', sessionTitle: 'DSA — Dynamic Programming',
      date: '16 Apr 2026', focusScore: 85, duration: '120 min',
      keyTopics: ['Memoization','Tabulation','LCS Problem'],
      points: 11,
    },
    {
      id: 'sum3', sessionTitle: 'Organic Chemistry — Alcohols & Ethers',
      date: '15 Apr 2026', focusScore: 78, duration: '60 min',
      keyTopics: ['Lucas Test','Williamson Synthesis','Reactions'],
      points: 7,
    },
  ],

  history: [
    { id: 'h1', title: 'JEE Physics — Electrostatics', date: '17 Apr', duration: '90 min', members: 5, focusScore: 92, category: 'JEE', summary: true },
    { id: 'h2', title: 'DSA — Dynamic Programming', date: '16 Apr', duration: '120 min', members: 4, focusScore: 85, category: 'Coding', summary: true },
    { id: 'h3', title: 'Organic Chemistry — Aldehydes', date: '15 Apr', duration: '60 min', members: 3, focusScore: 78, category: 'JEE', summary: true },
    { id: 'h4', title: 'Philosophy of Mind', date: '13 Apr', duration: '75 min', members: 2, focusScore: 88, category: 'Philosophy', summary: true },
    { id: 'h5', title: 'NEET Biology — Genetics', date: '12 Apr', duration: '90 min', members: 6, focusScore: 91, category: 'NEET', summary: false },
    { id: 'h6', title: 'Python Basics — OOP Concepts', date: '10 Apr', duration: '60 min', members: 4, focusScore: 80, category: 'Coding', summary: false },
  ],

  chatMessages: [
    { user: 'Priya S.', avatar: 'PS', grad: 'linear-gradient(135deg,#ec4899,#a855f7)', time: '8:04 PM', text: 'Let\'s start with Gauss\'s Law — can someone explain the flux concept first?', offTopic: false },
    { user: 'Rahul K.', avatar: 'RK', grad: 'linear-gradient(135deg,#10b981,#3b82f6)', time: '8:05 PM', text: 'Electric flux is essentially how many field lines pass through a given surface. For a closed surface, it equals Q_enc/ε₀.', offTopic: false },
    { user: 'Deepak T.', avatar: 'DT', grad: 'linear-gradient(135deg,#f59e0b,#ef4444)', time: '8:06 PM', text: 'Quick question — what did everyone eat for dinner? 😄', offTopic: true },
    { user: 'Aryan M.', avatar: 'AM', grad: 'linear-gradient(135deg,#3b82f6,#8b5cf6)', time: '8:07 PM', text: 'Applying it to a sphere: if charge Q is at centre, field lines are symmetric radially, so E × 4πr² = Q/ε₀', offTopic: false },
    { user: 'Priya S.', avatar: 'PS', grad: 'linear-gradient(135deg,#ec4899,#a855f7)', time: '8:08 PM', text: 'That gives E = Q/(4πε₀r²) — same as Coulomb! Gauss just makes it elegant for symmetric cases.', offTopic: false },
  ],

  instituteStats: {
    totalGroups: 48,
    totalStudents: 312,
    activeSessions: 7,
    avgFocusScore: 84,
    avgAttendance: 82,
    sessionCompletion: 91,
    topTopics: ['JEE Physics','NEET Biology','DSA','Chemistry','History'],
    weeklyData: [62,78,54,88,71,95,83],
    dayLabels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
    batches: [
      { name: 'JEE 2026 Batch A', students: 28, sessions: 12, avgFocus: 88 },
      { name: 'NEET 2026 Batch B', students: 24, sessions: 10, avgFocus: 82 },
      { name: 'Foundation X-XII', students: 36, sessions: 18, avgFocus: 79 },
      { name: 'DSA Bootcamp', students: 20, sessions: 8, avgFocus: 91 },
    ],
  },

  notifications: [
    { id: 'n1', type: 'session', text: 'JEE Physics Circle starts in 30 min', time: '6:30 PM', read: false },
    { id: 'n2', type: 'summary', text: 'AI Summary for yesterday\'s session is ready', time: '9:00 AM', read: false },
    { id: 'n3', type: 'group', text: 'Rahul V. invited you to "DSA Mastery Group"', time: 'Yesterday', read: true },
    { id: 'n4', type: 'achievement', text: 'You\'ve unlocked "7-Day Streak" badge! 🔥', time: '2 days ago', read: true },
  ],
};
