/* Modern ITI Institute — Complete App & Executive ERP Logic */
const STORE_KEY = 'modern_iti_erp_v2';

const TRADES_CATALOG = [
  { id: 'elec', name: 'Electrician', cat: 'Electrical', duration: '2 Years', qual: '10th Pass', seats: 40, fee: 18000, desc: 'Domestic & industrial wiring, motors, transformers, and solar electrical systems.' },
  { id: 'fitter', name: 'Fitter', cat: 'Mechanical', duration: '2 Years', qual: '10th Pass', seats: 40, fee: 17000, desc: 'Precision fitting, lathe operations, machine assembly, and industrial maintenance.' },
  { id: 'copa', name: 'COPA', cat: 'Computer', duration: '1 Year', qual: '10th Pass', seats: 48, fee: 14000, desc: 'Computer basics, MS Office, Tally, Web Design, Python fundamentals, and Cyber Safety.' },
  { id: 'welder', name: 'Welder', cat: 'Mechanical', duration: '1 Year', qual: '8th / 10th', seats: 32, fee: 13500, desc: 'Arc, TIG, MIG, and gas welding with industrial safety & fabrication skills.' },
  { id: 'diesel', name: 'Mechanic Diesel', cat: 'Mechanical', duration: '1 Year', qual: '10th Pass', seats: 32, fee: 15000, desc: 'Diesel engine diagnostics, fuel injection systems, and heavy vehicle servicing.' },
  { id: 'plumber', name: 'Plumber', cat: 'Mechanical', duration: '1 Year', qual: '8th / 10th', seats: 24, fee: 12000, desc: 'Sanitary fittings, modern pipe networks, water pumps, and residential plumbing.' }
];

const TEACHER_SECTIONS = [
  { key: 'attendance', icon: '✅', label: 'Daily Attendance', desc: 'Mark student Present/Absent' },
  { key: 'notes', icon: '📚', label: 'Study Notes', desc: 'Upload & manage study notes' },
  { key: 'students', icon: '👥', label: 'Students List', desc: 'View students directory' },
  { key: 'fees', icon: '💰', label: 'Fee Status', desc: 'View fees & printable receipts' },
  { key: 'notifs', icon: '🔔', label: 'Send Alerts', desc: 'Send student notifications' },
  { key: 'enquiries', icon: '📥', label: 'Enquiries', desc: 'View & follow-up admissions' }
];
function getDefaultTeacherPerms() {
  return { attendance: true, notes: true, students: true, fees: false, notifs: false, enquiries: false };
}

const CBT_QUESTIONS = {
  Electrician: [
    { q: 'What is the SI unit of electrical resistance?', opts: ['Volt', 'Ampere', 'Ohm', 'Watt'], ans: 2 },
    { q: 'Which instrument is used to measure insulation resistance?', opts: ['Ammeter', 'Megger', 'Voltmeter', 'Tachometer'], ans: 1 },
    { q: 'In India, standard domestic AC supply frequency is:', opts: ['60 Hz', '50 Hz', '100 Hz', '25 Hz'], ans: 1 },
    { q: 'What color wire is standard for Earthing in India?', opts: ['Red', 'Black', 'Green', 'Blue'], ans: 2 },
    { q: 'Ohm’s law states that V is equal to:', opts: ['I / R', 'I × R', 'R / I', 'I + R'], ans: 1 }
  ],
  COPA: [
    { q: 'Which shortcut key is used to copy selected text?', opts: ['Ctrl + V', 'Ctrl + X', 'Ctrl + C', 'Ctrl + Z'], ans: 2 },
    { q: 'What does HTML stand for?', opts: ['Hyper Text Markup Language', 'High Tech Machine Language', 'Home Tool Markup Logic', 'Hyperlink Text Management'], ans: 0 },
    { q: 'Which of the following is an Operating System?', opts: ['MS Word', 'Linux', 'Chrome', 'Tally'], ans: 1 },
    { q: '1 Kilobyte (KB) equals how many bytes in binary?', opts: ['1000', '512', '1024', '2048'], ans: 2 },
    { q: 'Which protocol is used for secure web browsing?', opts: ['HTTP', 'FTP', 'HTTPS', 'SMTP'], ans: 2 }
  ],
  Fitter: [
    { q: 'Which tool is used to check right angles (90 degrees)?', opts: ['Divider', 'Try Square', 'Scriber', 'Center Punch'], ans: 1 },
    { q: 'The least count of a standard metric Vernier Caliper is:', opts: ['0.1 mm', '0.02 mm', '0.5 mm', '1.0 mm'], ans: 1 },
    { q: 'Which file is used for finishing flat surfaces smoothly?', opts: ['Rough file', 'Smooth file', 'Rasp cut file', 'Bastard file'], ans: 1 },
    { q: 'What is the angle of a standard center punch?', opts: ['30°', '60°', '90°', '120°'], ans: 2 },
    { q: 'Hacksaw blades are commonly made of:', opts: ['Mild Steel', 'High Speed Steel', 'Copper', 'Aluminium'], ans: 1 }
  ]
};

function getDefaultData() {
  return {
    students: [
      { id: 'ITI202601', pass: 'stud123', name: 'Gurpreet Singh', trade: 'Electrician', phone: '9876543201', totalFee: 18000, paidFee: 18000, presentDays: 44, totalDays: 50, session: '2026-28' },
      { id: 'ITI202602', pass: 'stud123', name: 'Simranjeet Kaur', trade: 'COPA', phone: '9876543202', totalFee: 14000, paidFee: 9000, presentDays: 42, totalDays: 50, session: '2026-27' },
      { id: 'ITI202603', pass: 'stud123', name: 'Harman Deep', trade: 'Fitter', phone: '9876543203', totalFee: 17000, paidFee: 5000, presentDays: 36, totalDays: 50, session: '2026-28' },
      { id: 'ITI202604', pass: 'stud123', name: 'Manpreet Singh', trade: 'Electrician', phone: '9876543204', totalFee: 18000, paidFee: 12000, presentDays: 45, totalDays: 50, session: '2026-28' }
    ],
    courses: TRADES_CATALOG.map(c => ({ ...c, active: true })),
    appControls: { showMarquee: true, showAdmissions: true, showCbt: true, showHelpdesk: true, showNotices: true },
    backendConfig: { apiUrl: '', lastSync: '' },
    teachers: [
      { id: 'teacher1', pass: 'teach123', name: 'Er. Rajesh Kumar', trade: 'Electrician', phone: '9814011223', salary: 24000, permissions: { attendance: true, notes: true, students: true, fees: false, notifs: true, enquiries: false } },
      { id: 'teacher2', pass: 'teach123', name: 'Prof. Navjot Kaur', trade: 'COPA', phone: '9814044556', salary: 22000, permissions: { attendance: true, notes: true, students: true, fees: false, notifs: false, enquiries: false } }
    ],
    feeTxns: [
      { receiptNo: 'MITI-1001', studentId: 'ITI202601', studentName: 'Gurpreet Singh', trade: 'Electrician', amount: 18000, mode: 'UPI', date: '2026-10-12', remarks: 'Full Annual Fee' },
      { receiptNo: 'MITI-1002', studentId: 'ITI202602', studentName: 'Simranjeet Kaur', trade: 'COPA', amount: 9000, mode: 'Cash', date: '2026-10-20', remarks: '1st Installment' },
      { receiptNo: 'MITI-1003', studentId: 'ITI202603', studentName: 'Harman Deep', trade: 'Fitter', amount: 5000, mode: 'Bank Transfer', date: '2026-11-02', remarks: 'Admission Fee' },
      { receiptNo: 'MITI-1004', studentId: 'ITI202604', studentName: 'Manpreet Singh', trade: 'Electrician', amount: 12000, mode: 'UPI', date: '2026-11-15', remarks: 'Semester Fee' }
    ],
    expenses: [
      { id: 'EXP-1', category: 'Staff Salary', title: 'Monthly Faculty Salaries', amount: 22000, date: '2026-11-01' },
      { id: 'EXP-2', category: 'Electricity', title: 'Workshop & Lab Power Bill', amount: 4800, date: '2026-11-10' },
      { id: 'EXP-3', category: 'Workshop Tools', title: 'Multimeters & Safety Gear', amount: 3500, date: '2026-11-18' }
    ],
    notices: [
      { id: 1, text: 'Admissions Open 2026-27 (NCVT / SCVT Approved Trades) — Apply Online Today!', date: '2026-12-01' },
      { id: 2, text: 'CBT Mock Test Practice Portal is Live for Electrician, COPA & Fitter Students.', date: '2026-11-28' },
      { id: 3, text: '80% Minimum Attendance is Mandatory for Upcoming NCVT Practical & CBT Exams.', date: '2026-11-25' }
    ],
    notifications: [
      { id: 'N1', target: 'ALL', priority: 'Exam Alert', title: 'NCVT Practical Schedule', message: 'Practical files must be submitted to your trade instructor by Friday.', date: '2026-12-01', readBy: [] },
      { id: 'N2', target: 'ITI202602', priority: 'Fee Reminder', title: 'Installment Due Notice', message: 'Kindly clear your remaining balance fee before 15th December.', date: '2026-12-02', readBy: [] }
    ],
    notes: [
      { id: 'NT1', trade: 'Electrician', title: 'Ohm Law & Basic Circuits PDF Summary', content: 'V = I × R. Power P = V × I. Always verify earthing continuity before energizing industrial panels.', author: 'Er. Rajesh Kumar', date: '2026-11-24' },
      { id: 'NT2', trade: 'COPA', title: 'HTML5 & MS Excel Formula Sheet', content: 'Key Excel functions: SUM(), AVERAGE(), VLOOKUP(), IF(). Practice semantic HTML tags daily.', author: 'Prof. Navjot Kaur', date: '2026-11-29' }
    ],
    enquiries: [
      { id: 'ENQ-1', name: 'Jaspreet Singh', phone: '9877012345', trade: 'Electrician', qual: '10th Pass', status: 'New', date: '2026-12-01' },
      { id: 'ENQ-2', name: 'Komalpreet Kaur', phone: '9877098765', trade: 'COPA', qual: '12th Pass', status: 'Contacted', date: '2026-12-02' }
    ]
  };
}

let DB = loadDB();
let currentUser = null; // { role: 'principal'|'teacher'|'student', id, name, trade }
let principalSubTab = 'overview';
let teacherSubTab = 'attendance';
let studentSubTab = 'overview';
let feeFilterStatus = 'ALL';
let feeSearchQuery = '';
let selectedCbtTrade = 'Electrician';
let cbtState = { started: false, idx: 0, answers: [], timer: 300, interval: null, finished: false };
let deferredPwaPrompt = null;

function normalizeDB(data) {
  const def = getDefaultData();
  const db = Object.assign({}, def, data || {});
  db.courses = (Array.isArray(db.courses) && db.courses.length) ? db.courses.map(c => ({ active: true, ...c })) : TRADES_CATALOG.map(c => ({ ...c, active: true }));
  db.appControls = Object.assign({}, def.appControls, db.appControls || {});
  db.backendConfig = Object.assign({}, def.backendConfig, db.backendConfig || {});
  db.teachers = (db.teachers || []).map(t => ({ ...t, permissions: Object.assign(getDefaultTeacherPerms(), t.permissions || {}) }));
  return db;
}
function loadDB() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    const parsed = normalizeDB(raw ? JSON.parse(raw) : getDefaultData());
    localStorage.setItem(STORE_KEY, JSON.stringify(parsed));
    return parsed;
  } catch (e) { return normalizeDB(getDefaultData()); }
}
function getAllCourses() { return (DB && Array.isArray(DB.courses)) ? DB.courses : TRADES_CATALOG.map(c => ({ ...c, active: true })); }
function getActiveCourses() { return getAllCourses().filter(c => c.active !== false); }
window.API_BRIDGE = {
  async pushState() {
    const url = DB && DB.backendConfig && DB.backendConfig.apiUrl ? DB.backendConfig.apiUrl.trim() : '';
    if (!url) return false;
    try {
      await fetch(url.replace(/\/+$/, '') + '/sync', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(DB) });
      DB.backendConfig.lastSync = new Date().toLocaleString();
      localStorage.setItem(STORE_KEY, JSON.stringify(DB));
      return true;
    } catch (e) { return false; }
  },
  exportJson() {
    const blob = new Blob([JSON.stringify(DB, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'modern-iti-erp-backup-' + todayStr() + '.json'; a.click();
    showToast('Backup JSON downloaded!');
  },
  importJson(file) {
    if (!file) return;
    const r = new FileReader();
    r.onload = () => { try { DB = normalizeDB(JSON.parse(r.result)); saveDB(); if (currentUser) renderPortal(); showToast('Database imported!'); } catch (e) { showToast('Invalid JSON file'); } };
    r.readAsText(file);
  }
};
function saveDB() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(DB)); } catch (e) {}
  syncLiveUI();
  if (window.API_BRIDGE && DB.backendConfig && DB.backendConfig.apiUrl) window.API_BRIDGE.pushState();
}

function resetDemoData() {
  DB = getDefaultData();
  saveDB();
  showToast('Demo data reset to defaults!');
  if (currentUser) renderPortal();
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

function escapeHtml(str) {
  return String(str ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

function formatINR(num) {
  return '₹' + Number(num || 0).toLocaleString('en-IN');
}

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

/* ===== Navigation & Tabs ===== */
function switchTab(tabName) {
  document.querySelectorAll('.tab-view').forEach(el => el.classList.remove('active'));
  const target = document.getElementById('tab-' + tabName);
  if (target) target.classList.add('active');

  document.querySelectorAll('[data-nav]').forEach(b => b.classList.toggle('active', b.dataset.nav === tabName));
  document.querySelectorAll('[data-bnav]').forEach(b => b.classList.toggle('active', b.dataset.bnav === tabName));

  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (tabName === 'portal') renderPortal();
  if (tabName === 'cbt' && !cbtState.started) renderCbtStart();
}

/* ===== Sync Marquee, Notices & Bell Count ===== */
function syncLiveUI() {
  const marqueeEl = document.getElementById('liveMarquee');
  if (marqueeEl && DB.notices.length) {
    marqueeEl.innerHTML = DB.notices
      .map(n => escapeHtml(n.text))
      .join(' <span class="marquee-sep">★</span> ');
  }

  const noticeBox = document.getElementById('homeNoticeList');
  if (noticeBox) {
    noticeBox.innerHTML = DB.notices.slice(0, 4).map(n => `
      <div style="padding:10px 12px;border-radius:12px;background:var(--bg);border-left:4px solid var(--purple);margin-bottom:8px;">
        <div style="font-size:0.86rem;font-weight:700;color:var(--black);">${escapeHtml(n.text)}</div>
        <div style="font-size:0.72rem;color:var(--muted);margin-top:2px;">📅 ${escapeHtml(n.date)}</div>
      </div>
    `).join('');
  }

  const bellCount = document.getElementById('notifBellCount');
  if (bellCount) {
    let count = DB.notifications.length;
    if (currentUser && currentUser.role === 'student') {
      const stu = DB.students.find(s => s.id === currentUser.id);
      const mine = getStudentNotifications(stu);
      count = mine.filter(n => !(n.readBy || []).includes(currentUser.id)).length;
    }
    bellCount.textContent = count;
    bellCount.style.display = count > 0 ? 'flex' : 'none';
  }

  const topBtn = document.getElementById('topLoginBtn');
  if (topBtn) {
    topBtn.textContent = currentUser ? `${currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1)} ✓` : 'Portal Login';
  }
  syncCourseDropdowns();
  applyAppControls();
}
let activeTradeFilter = 'All';
function syncCourseDropdowns() {
  const courses = getActiveCourses();
  const optHtml = courses.map(c => `<option value="${escapeHtml(c.name)}">${escapeHtml(c.name)} (${escapeHtml(c.duration)})</option>`).join('');
  ['eqTrade', 'mEqTrade'].forEach(id => {
    const sel = document.getElementById(id);
    if (sel) { const prev = sel.value; sel.innerHTML = optHtml; if (courses.some(c => c.name === prev)) sel.value = prev; }
  });
  const st = document.getElementById('statTradesCount');
  if (st) { st.dataset.counter = String(courses.length); st.textContent = courses.length + '+'; }
  const fb = document.getElementById('tradeFilterBar');
  if (fb) {
    const cats = ['All', ...Array.from(new Set(courses.map(c => c.cat)))];
    if (!cats.includes(activeTradeFilter)) activeTradeFilter = 'All';
    fb.innerHTML = cats.map(cat => `<button class="pill ${activeTradeFilter === cat ? 'active' : ''}" onclick="filterTrades('${escapeHtml(cat)}', this)">${cat === 'All' ? 'All Trades' : escapeHtml(cat)}</button>`).join('');
  }
  renderTrades(activeTradeFilter);
}
function applyAppControls() {
  const ctrl = (DB && DB.appControls) ? DB.appControls : {};
  const m = document.querySelector('.marquee-bar'); if (m) m.style.display = ctrl.showMarquee === false ? 'none' : '';
  const f = document.getElementById('homeEnquiryForm') ? document.getElementById('homeEnquiryForm').closest('.card') : null; if (f) f.style.display = ctrl.showAdmissions === false ? 'none' : '';
  const n = document.getElementById('homeNoticeList') ? document.getElementById('homeNoticeList').closest('.card') : null; if (n) n.style.display = ctrl.showNotices === false ? 'none' : '';
  const c = document.querySelector('.chat-fab'); if (c) c.style.display = ctrl.showHelpdesk === false ? 'none' : '';
  document.querySelectorAll('[data-nav="cbt"], [data-bnav="cbt"]').forEach(el => { el.style.display = ctrl.showCbt === false ? 'none' : ''; });
}

function openNotificationsQuick() {
  if (!currentUser) {
    openLoginModal();
    showToast('Login to view personal & institute alerts');
    return;
  }
  switchTab('portal');
  if (currentUser.role === 'student') {
    studentSubTab = 'notifs';
    renderPortal();
  } else if (currentUser.role === 'principal') {
    principalSubTab = 'notifs';
    renderPortal();
  }
}

/* ===== Trades Catalog ===== */
function renderTrades(filter = 'All') {
  const wrap = document.getElementById('tradesContainer');
  if (!wrap) return;
  const activeList = getActiveCourses(); const list = filter === 'All' ? activeList : activeList.filter(t => t.cat === filter);
  wrap.innerHTML = list.map(t => `
    <div class="trade-card">
      <div>
        <div class="trade-top">
          <div style="font-size:1rem;font-weight:900;color:var(--black);">${escapeHtml(t.name)}</div>
          <span class="trade-badge">${escapeHtml(t.cat)}</span>
        </div>
        <p style="font-size:0.82rem;color:var(--muted);margin:8px 0;">${escapeHtml(t.desc)}</p>
        <div class="trade-meta">
          <span>⏱ ${t.duration}</span>
          <span>🎓 ${t.qual}</span>
          <span>💺 ${t.seats} Seats</span>
          <span>💰 ${formatINR(t.fee)}/yr</span>
        </div>
      </div>
      <div style="display:flex;gap:8px;margin-top:6px;">
        <button class="btn btn-primary btn-sm" style="flex:1;" onclick="openAdmissionModal('${escapeHtml(t.name)}')">Apply Now</button>
        <button class="btn btn-soft btn-sm" onclick="startTradeCbt('${escapeHtml(t.name)}')">CBT Quiz</button>
      </div>
    </div>
  `).join('');
}

function filterTrades(cat, btn) { activeTradeFilter = cat;
  document.querySelectorAll('#tradeFilterBar .pill').forEach(p => p.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderTrades(cat);
}

function startTradeCbt(tradeName) {
  const valid = CBT_QUESTIONS[tradeName] ? tradeName : 'Electrician';
  selectedCbtTrade = valid;
  switchTab('cbt');
  document.querySelectorAll('#cbtTradeBar .pill').forEach(p => {
    p.classList.toggle('active', p.textContent.trim() === valid);
  });
  startCbtQuiz();
}

/* ===== Admissions / Enquiries ===== */
function openAdmissionModal(trade) {
  const sel = document.getElementById('mEqTrade');
  if (trade && sel) {
    for (const opt of sel.options) {
      if (opt.value === trade) { sel.value = trade; break; }
    }
  }
  document.getElementById('admissionModal').classList.add('open');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

function saveEnquiry(name, phone, trade, qual) {
  DB.enquiries.unshift({
    id: 'ENQ-' + (DB.enquiries.length + 1),
    name: name.trim(),
    phone: phone.trim(),
    trade,
    qual,
    status: 'New',
    date: todayStr()
  });
  saveDB();
  showToast('Enquiry submitted! Admission desk will contact you soon.');
}

function submitModalAdmission(e) {
  e.preventDefault();
  saveEnquiry(
    document.getElementById('mEqName').value,
    document.getElementById('mEqPhone').value,
    document.getElementById('mEqTrade').value,
    document.getElementById('mEqQual').value
  );
  e.target.reset();
  closeModal('admissionModal');
}

/* ===== Authentication ===== */
function openLoginModal() {
  if (currentUser) {
    switchTab('portal');
    return;
  }
  document.getElementById('loginModal').classList.add('open');
}

function quickLogin(role) {
  if (role === 'principal') {
    currentUser = { role: 'principal', id: 'principal', name: 'Principal (Admin)' };
  } else if (role === 'teacher') {
    const t = DB.teachers[0];
    currentUser = { role: 'teacher', id: t.id, name: t.name, trade: t.trade };
  } else {
    const s = DB.students[0];
    currentUser = { role: 'student', id: s.id, name: s.name, trade: s.trade };
  }
  closeModal('loginModal');
  syncLiveUI();
  switchTab('portal');
  showToast(`Logged in as ${currentUser.name}`);
}

function handleManualLogin(e) {
  e.preventDefault();
  const role = document.getElementById('loginRole').value;
  const id = document.getElementById('loginId').value.trim();
  const pass = document.getElementById('loginPass').value.trim();

  if (role === 'principal') {
    if (id === 'principal' && pass === 'admin123') {
      currentUser = { role: 'principal', id: 'principal', name: 'Principal (Admin)' };
    } else {
      showToast('Invalid Principal credentials (try principal / admin123)');
      return;
    }
  } else if (role === 'teacher') {
    const t = DB.teachers.find(x => x.id.toLowerCase() === id.toLowerCase() && x.pass === pass);
    if (!t) { showToast('Invalid Teacher ID or Password'); return; }
    currentUser = { role: 'teacher', id: t.id, name: t.name, trade: t.trade };
  } else {
    const s = DB.students.find(x => x.id.toLowerCase() === id.toLowerCase() && x.pass === pass);
    if (!s) { showToast('Invalid Student Roll No or Password'); return; }
    currentUser = { role: 'student', id: s.id, name: s.name, trade: s.trade };
  }

  closeModal('loginModal');
  e.target.reset();
  syncLiveUI();
  switchTab('portal');
  showToast(`Welcome, ${currentUser.name}!`);
}

function logoutPortal() {
  currentUser = null;
  syncLiveUI();
  renderPortal();
  showToast('Logged out successfully');
}

/* ===== Portal Router ===== */
function renderPortal() {
  const root = document.getElementById('portalRoot');
  if (!root) return;

  if (!currentUser) {
    root.innerHTML = `
      <div class="card" style="text-align:center;padding:26px 18px;">
        <img src="./assets/logo.png" alt="Logo" style="width:76px;height:76px;margin:0 auto 12px;border-radius:18px;border:1px solid var(--border);padding:4px;" />
        <div class="section-title">Modern ITI Executive ERP Portal</div>
        <p class="section-sub" style="max-width:460px;margin:6px auto 18px;">
          Manage Fees, Printable Receipts, Institute Expenses, Attendance, Student/Teacher Accounts, and Live Notifications.
        </p>
        <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-bottom:14px;">
          <button class="btn btn-primary" onclick="quickLogin('principal')">1-Click Principal ERP</button>
          <button class="btn btn-dark" onclick="quickLogin('teacher')">1-Click Teacher</button>
          <button class="btn btn-outline" onclick="quickLogin('student')">1-Click Student</button>
        </div>
        <button class="btn btn-soft btn-sm" onclick="openLoginModal()">Login with Custom ID &amp; Password</button>
      </div>
    `;
    return;
  }

  if (currentUser.role === 'principal') renderPrincipalDashboard(root);
  else if (currentUser.role === 'teacher') renderTeacherDashboard(root);
  else renderStudentDashboard(root);
}

/* ==================== PRINCIPAL EXECUTIVE ERP ==================== */
function renderPrincipalDashboard(root) {
  const totalCollected = DB.feeTxns.reduce((s, x) => s + Number(x.amount), 0);
  const totalExpenses = DB.expenses.reduce((s, x) => s + Number(x.amount), 0);
  const netBalance = totalCollected - totalExpenses;
  const totalPending = DB.students.reduce((s, st) => s + Math.max(0, Number(st.totalFee) - Number(st.paidFee)), 0);

  const tabs = [
    ['overview', '📊 Overview'],
    ['courses', `📚 Courses (${getAllCourses().length})`],
    ['controls', '🔐 Dashboard Control'],
    ['fees', '💰 Fees Record'],
    ['expenses', '📉 Expenses'],
    ['people', '👥 Students & Staff'],
    ['notifs', '🔔 Alerts & Marquee'],
    ['enquiries', `📥 Enquiries (${DB.enquiries.length})`]
  ];

  let bodyHtml = '';

  if (principalSubTab === 'overview') {
    const maxVal = Math.max(totalCollected, totalExpenses, totalPending, 1);
    const tradeCounts = {};
    DB.students.forEach(s => { tradeCounts[s.trade] = (tradeCounts[s.trade] || 0) + 1; });

    bodyHtml = `
      <div class="erp-stats">
        <div class="erp-kpi"><div class="erp-kpi-label">Total Students</div><div class="erp-kpi-val purple">${DB.students.length}</div></div>
        <div class="erp-kpi"><div class="erp-kpi-label">Fees Collected</div><div class="erp-kpi-val green">${formatINR(totalCollected)}</div></div>
        <div class="erp-kpi"><div class="erp-kpi-label">Total Expenses</div><div class="erp-kpi-val red">${formatINR(totalExpenses)}</div></div>
        <div class="erp-kpi"><div class="erp-kpi-label">Net Balance</div><div class="erp-kpi-val ${netBalance >= 0 ? 'green' : 'red'}">${formatINR(netBalance)}</div></div>
      </div>

      <div class="card">
        <div class="section-title" style="margin-bottom:12px;">📈 Financial Summary</div>
        <div class="bar-row">
          <div class="bar-head"><span>Fees Collected</span><span>${formatINR(totalCollected)}</span></div>
          <div class="bar-track"><div class="bar-fill green" style="width:${Math.round((totalCollected / maxVal) * 100)}%"></div></div>
        </div>
        <div class="bar-row">
          <div class="bar-head"><span>Institute Expenses</span><span>${formatINR(totalExpenses)}</span></div>
          <div class="bar-track"><div class="bar-fill red" style="width:${Math.round((totalExpenses / maxVal) * 100)}%"></div></div>
        </div>
        <div class="bar-row">
          <div class="bar-head"><span>Pending Student Dues</span><span>${formatINR(totalPending)}</span></div>
          <div class="bar-track"><div class="bar-fill" style="width:${Math.round((totalPending / maxVal) * 100)}%"></div></div>
        </div>
      </div>

      <div class="card">
        <div class="section-title" style="margin-bottom:10px;">🛠️ Trade-wise Enrollment</div>
        ${Object.entries(tradeCounts).map(([tr, cnt]) => `
          <div class="bar-row">
            <div class="bar-head"><span>${escapeHtml(tr)}</span><span>${cnt} Students</span></div>
            <div class="bar-track"><div class="bar-fill" style="width:${Math.round((cnt / Math.max(DB.students.length, 1)) * 100)}%"></div></div>
          </div>
        `).join('')}
      </div>
    `;
  } else if (principalSubTab === 'courses') {
    const allCourses = getAllCourses();
    bodyHtml = `
      <div class="card">
        <div class="section-title" style="margin-bottom:10px;">➕ Add New Course / Trade</div>
        <form class="form-grid two-col" onsubmit="addCourseByPrincipal(event)">
          <div class="field"><label>Course / Trade Name *</label><input class="input" id="crsName" required placeholder="e.g. Solar Technician" /></div>
          <div class="field"><label>Category *</label><select class="select" id="crsCat"><option value="Electrical">Electrical</option><option value="Mechanical">Mechanical</option><option value="Computer">Computer &amp; IT</option><option value="Electronics">Electronics</option><option value="Civil">Civil</option><option value="Vocational">Vocational</option></select></div>
          <div class="field"><label>Duration *</label><select class="select" id="crsDuration"><option value="2 Years">2 Years</option><option value="1 Year">1 Year</option><option value="6 Months">6 Months</option><option value="3 Months">3 Months</option></select></div>
          <div class="field"><label>Eligibility</label><input class="input" id="crsQual" value="10th Pass" /></div>
          <div class="field"><label>Seats *</label><input class="input" type="number" min="1" id="crsSeats" value="40" required /></div>
          <div class="field"><label>Annual Fee (₹) *</label><input class="input" type="number" min="0" id="crsFee" value="15000" required /></div>
          <div class="field" style="grid-column:1 / -1;"><label>Description *</label><textarea class="textarea" rows="2" id="crsDesc" required placeholder="Skills &amp; job roles..."></textarea></div>
          <div class="field" style="grid-column:1 / -1;"><button type="submit" class="btn btn-primary" style="width:100%;">Add Course to Catalog →</button></div>
        </form>
      </div>
      <div class="card">
        <div class="section-title" style="margin-bottom:10px;">📚 Manage All Courses (${allCourses.length})</div>
        <div class="table-wrap"><table><thead><tr><th>Course</th><th>Cat</th><th>Duration</th><th>Seats / Fee</th><th>Status</th><th>Action</th></tr></thead><tbody>
          ${allCourses.map(c => `<tr><td><strong>${escapeHtml(c.name)}</strong><br><small>${escapeHtml(c.qual)}</small></td><td><span class="status-chip status-info">${escapeHtml(c.cat)}</span></td><td>${escapeHtml(c.duration)}</td><td>${c.seats} • <strong>${formatINR(c.fee)}</strong></td><td><span class="status-chip ${c.active !== false ? 'status-paid' : 'status-due'}">${c.active !== false ? 'Active' : 'Hidden'}</span></td><td><button class="btn btn-soft btn-sm" onclick="toggleCourseActive('${escapeHtml(c.id)}')">${c.active !== false ? 'Hide' : 'Show'}</button> <button class="btn btn-danger-soft" onclick="deleteCourseByPrincipal('${escapeHtml(c.id)}')">Del</button></td></tr>`).join('')}
        </tbody></table></div>
      </div>`;
  } else if (principalSubTab === 'controls') {
    const ctrl = DB.appControls || {}; const bcfg = DB.backendConfig || {};
    bodyHtml = `
      <div class="card">
        <div class="section-title" style="margin-bottom:6px;">🔐 Teacher Section Permissions (Principal Control)</div>
        <p class="section-sub" style="margin-bottom:10px;">Tap any section to Grant or Revoke access for each teacher</p>
        ${DB.teachers.map(t => {
          const p = Object.assign(getDefaultTeacherPerms(), t.permissions || {});
          return `<div class="teacher-perm-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div><strong>${escapeHtml(t.name)}</strong> <span class="trade-badge">${escapeHtml(t.trade)}</span> <small style="color:var(--muted);">(${escapeHtml(t.id)})</small></div>
              <div style="display:flex;gap:5px;"><button class="btn btn-soft btn-sm" onclick="setTeacherPresetPerms('${escapeHtml(t.id)}', true)">All ON</button><button class="btn btn-outline btn-sm" onclick="setTeacherPresetPerms('${escapeHtml(t.id)}', false)">Basic</button></div>
            </div>
            <div class="perm-grid">${TEACHER_SECTIONS.map(sec => `<button type="button" class="perm-chip ${p[sec.key] ? 'on' : ''}" onclick="toggleTeacherPermission('${escapeHtml(t.id)}', '${sec.key}')"><span>${sec.icon}</span><span>${sec.label}</span><strong>${p[sec.key] ? '✓' : '✕'}</strong></button>`).join('')}</div>
          </div>`;
        }).join('')}
      </div>
      <div class="card">
        <div class="section-title" style="margin-bottom:10px;">🎛️ Frontend App Master Controls</div>
        ${[['showMarquee','📢 Live Top Marquee Bar'],['showAdmissions','🎓 Admission Enquiry Form'],['showCbt','💻 CBT Mock Test Tab'],['showNotices','📌 Notice Board'],['showHelpdesk','💬 Helpdesk Chat']].map(([k,lbl]) => `
          <div class="ctrl-row"><strong style="font-size:0.84rem;">${lbl}</strong><button class="toggle-pill ${ctrl[k] !== false ? 'on' : 'off'}" onclick="toggleAppControl('${k}')">${ctrl[k] !== false ? 'ON ✓' : 'OFF'}</button></div>`).join('')}
      </div>
      <div class="card">
        <div class="section-title" style="margin-bottom:10px;">🔌 Backend API &amp; JSON Backup (Backend-Ready)</div>
        <form class="form-grid" onsubmit="saveBackendConfig(event)">
          <div class="field"><label>Backend API Base URL (Optional)</label><input class="input" id="backendApiUrl" value="${escapeHtml(bcfg.apiUrl || '')}" placeholder="https://api.moderniti.in/v1" /></div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button type="submit" class="btn btn-primary btn-sm">Save API URL</button>
            <button type="button" class="btn btn-dark btn-sm" onclick="window.API_BRIDGE.exportJson()">⬇ Export JSON</button>
            <label class="btn btn-outline btn-sm" style="margin:0;">⬆ Import JSON<input type="file" accept=".json" style="display:none;" onchange="window.API_BRIDGE.importJson(this.files[0])" /></label>
          </div>
        </form>
      </div>`;
  } else if (principalSubTab === 'fees') {
    const filteredStudents = DB.students.filter(s => {
      const due = Math.max(0, s.totalFee - s.paidFee);
      const st = due === 0 ? 'PAID' : (s.paidFee > 0 ? 'PARTIAL' : 'DUE');
      const matchStatus = feeFilterStatus === 'ALL' || st === feeFilterStatus;
      const matchQ = !feeSearchQuery || s.name.toLowerCase().includes(feeSearchQuery.toLowerCase()) || s.id.toLowerCase().includes(feeSearchQuery.toLowerCase());
      return matchStatus && matchQ;
    });

    bodyHtml = `
      <div class="card">
        <div class="section-title" style="margin-bottom:10px;">➕ Collect Student Fee</div>
        <form class="form-grid two-col" onsubmit="collectFee(event)">
          <div class="field">
            <label>Select Student *</label>
            <select class="select" id="feeStudentId" required>
              ${DB.students.map(s => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.name)} (${escapeHtml(s.id)}) — Due: ${formatINR(Math.max(0, s.totalFee - s.paidFee))}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label>Amount (₹) *</label>
            <input class="input" type="number" min="100" id="feeAmount" required placeholder="e.g. 5000" />
          </div>
          <div class="field">
            <label>Payment Mode</label>
            <select class="select" id="feeMode">
              <option value="UPI">UPI / QR</option>
              <option value="Cash">Cash</option>
              <option value="Bank Transfer">Bank Transfer</option>
            </select>
          </div>
          <div class="field">
            <label>Remarks</label>
            <input class="input" id="feeRemarks" placeholder="e.g. 2nd Installment" />
          </div>
          <div class="field" style="grid-column:1 / -1;">
            <button type="submit" class="btn btn-primary" style="width:100%;">Record Fee &amp; Generate Receipt</button>
          </div>
        </form>
      </div>

      <div class="card">
        <div class="section-head">
          <div class="section-title">📋 Student Fee Status</div>
          <input class="input" style="max-width:200px;padding:7px 10px;" placeholder="Search name/ID..." value="${escapeHtml(feeSearchQuery)}" oninput="feeSearchQuery=this.value;renderPortal();" />
        </div>
        <div class="pill-bar">
          ${['ALL', 'PAID', 'PARTIAL', 'DUE'].map(st => `<button class="pill ${feeFilterStatus === st ? 'active' : ''}" onclick="feeFilterStatus='${st}';renderPortal();">${st}</button>`).join('')}
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Student</th><th>Trade</th><th>Total</th><th>Paid</th><th>Due</th><th>Status</th></tr></thead>
            <tbody>
              ${filteredStudents.map(s => {
                const due = Math.max(0, s.totalFee - s.paidFee);
                const cls = due === 0 ? 'status-paid' : (s.paidFee > 0 ? 'status-partial' : 'status-due');
                const lbl = due === 0 ? 'Paid' : (s.paidFee > 0 ? 'Partial' : 'Due');
                return `<tr>
                  <td><strong>${escapeHtml(s.name)}</strong><br><small style="color:var(--muted);">${escapeHtml(s.id)}</small></td>
                  <td>${escapeHtml(s.trade)}</td>
                  <td>${formatINR(s.totalFee)}</td>
                  <td style="color:var(--success);font-weight:700;">${formatINR(s.paidFee)}</td>
                  <td style="color:var(--danger);font-weight:700;">${formatINR(due)}</td>
                  <td><span class="status-chip ${cls}">${lbl}</span></td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="section-title" style="margin-bottom:10px;">🧾 Recent Receipts</div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Receipt #</th><th>Student</th><th>Amount</th><th>Mode</th><th>Date</th><th>Action</th></tr></thead>
            <tbody>
              ${DB.feeTxns.map(tx => `<tr>
                <td><strong>${escapeHtml(tx.receiptNo)}</strong></td>
                <td>${escapeHtml(tx.studentName)}</td>
                <td style="font-weight:800;color:var(--success);">${formatINR(tx.amount)}</td>
                <td>${escapeHtml(tx.mode)}</td>
                <td>${escapeHtml(tx.date)}</td>
                <td><button class="btn btn-soft btn-sm" onclick="openReceipt('${escapeHtml(tx.receiptNo)}')">Receipt</button></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (principalSubTab === 'expenses') {
    const catTotals = {};
    DB.expenses.forEach(e => { catTotals[e.category] = (catTotals[e.category] || 0) + Number(e.amount); });
    const maxCat = Math.max(...Object.values(catTotals), 1);

    bodyHtml = `
      <div class="erp-stats">
        <div class="erp-kpi"><div class="erp-kpi-label">Fees Inflow</div><div class="erp-kpi-val green">${formatINR(totalCollected)}</div></div>
        <div class="erp-kpi"><div class="erp-kpi-label">Total Expenses</div><div class="erp-kpi-val red">${formatINR(totalExpenses)}</div></div>
        <div class="erp-kpi"><div class="erp-kpi-label">Net Balance</div><div class="erp-kpi-val purple">${formatINR(netBalance)}</div></div>
        <div class="erp-kpi"><div class="erp-kpi-label">Entries</div><div class="erp-kpi-val">${DB.expenses.length}</div></div>
      </div>

      <div class="card">
        <div class="section-title" style="margin-bottom:10px;">➕ Add Institute Expense</div>
        <form class="form-grid two-col" onsubmit="addExpense(event)">
          <div class="field">
            <label>Category</label>
            <select class="select" id="expCat">
              <option value="Staff Salary">Staff Salary</option>
              <option value="Electricity">Electricity / Bills</option>
              <option value="Workshop Tools">Workshop Tools &amp; Material</option>
              <option value="Maintenance">Campus Maintenance</option>
              <option value="Other">Other Expense</option>
            </select>
          </div>
          <div class="field">
            <label>Title / Description *</label>
            <input class="input" id="expTitle" required placeholder="e.g. Lab Equipment Purchase" />
          </div>
          <div class="field">
            <label>Amount (₹) *</label>
            <input class="input" type="number" min="1" id="expAmt" required placeholder="e.g. 2500" />
          </div>
          <div class="field">
            <label>Date</label>
            <input class="input" type="date" id="expDate" value="${todayStr()}" />
          </div>
          <div class="field" style="grid-column:1 / -1;">
            <button type="submit" class="btn btn-primary" style="width:100%;">Save Expense Entry</button>
          </div>
        </form>
      </div>

      <div class="card">
        <div class="section-title" style="margin-bottom:10px;">📊 Expense Breakdown</div>
        ${Object.entries(catTotals).map(([cat, amt]) => `
          <div class="bar-row">
            <div class="bar-head"><span>${escapeHtml(cat)}</span><span>${formatINR(amt)}</span></div>
            <div class="bar-track"><div class="bar-fill red" style="width:${Math.round((amt / maxCat) * 100)}%"></div></div>
          </div>
        `).join('')}
      </div>

      <div class="card">
        <div class="section-title" style="margin-bottom:10px;">📑 Expense Register</div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Date</th><th>Category</th><th>Description</th><th>Amount</th><th>Action</th></tr></thead>
            <tbody>
              ${DB.expenses.map(e => `<tr>
                <td>${escapeHtml(e.date)}</td>
                <td><span class="status-chip status-info">${escapeHtml(e.category)}</span></td>
                <td>${escapeHtml(e.title)}</td>
                <td style="font-weight:800;color:var(--danger);">${formatINR(e.amount)}</td>
                <td><button class="btn btn-danger-soft" onclick="deleteExpense('${escapeHtml(e.id)}')">Delete</button></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (principalSubTab === 'people') {
    bodyHtml = `
      <div class="card">
        <div class="section-title" style="margin-bottom:10px;">🎓 Add New Student (Instant Login)</div>
        <form class="form-grid two-col" onsubmit="addStudent(event)">
          <div class="field"><label>Full Name *</label><input class="input" id="stName" required placeholder="Student Name" /></div>
          <div class="field"><label>Roll No / Login ID *</label><input class="input" id="stId" required placeholder="e.g. ITI202605" /></div>
          <div class="field"><label>Password *</label><input class="input" id="stPass" required value="stud123" /></div>
          <div class="field"><label>Trade</label>
            <select class="select" id="stTrade">${getActiveCourses().map(t => `<option value="${escapeHtml(t.name)}">${escapeHtml(t.name)}</option>`).join('')}</select>
          </div>
          <div class="field"><label>Phone</label><input class="input" id="stPhone" placeholder="Mobile Number" /></div>
          <div class="field"><label>Annual Fee (₹)</label><input class="input" type="number" id="stFee" value="18000" /></div>
          <div class="field" style="grid-column:1 / -1;"><button type="submit" class="btn btn-primary" style="width:100%;">Add Student Account</button></div>
        </form>
      </div>

      <div class="card">
        <div class="section-title" style="margin-bottom:10px;">👨‍🏫 Add New Teacher (Instant Login)</div>
        <form class="form-grid two-col" onsubmit="addTeacher(event)">
          <div class="field"><label>Teacher Name *</label><input class="input" id="tcName" required placeholder="e.g. Er. Sukhdev Singh" /></div>
          <div class="field"><label>Login ID *</label><input class="input" id="tcId" required placeholder="e.g. teacher3" /></div>
          <div class="field"><label>Password *</label><input class="input" id="tcPass" required value="teach123" /></div>
          <div class="field"><label>Trade</label>
            <select class="select" id="tcTrade">${getActiveCourses().map(t => `<option value="${escapeHtml(t.name)}">${escapeHtml(t.name)}</option>`).join('')}</select>
          </div>
          <div class="field"><label>Phone</label><input class="input" id="tcPhone" placeholder="Mobile Number" /></div>
          <div class="field"><label>Monthly Salary (₹)</label><input class="input" type="number" id="tcSalary" value="22000" /></div>
          <div class="field" style="grid-column:1 / -1;"><button type="submit" class="btn btn-dark" style="width:100%;">Add Teacher Account</button></div>
        </form>
      </div>

      <div class="card">
        <div class="section-title" style="margin-bottom:10px;">👥 Students Directory (${DB.students.length})</div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Name</th><th>Login ID / Pass</th><th>Trade</th><th>Attendance</th><th>Action</th></tr></thead>
            <tbody>
              ${DB.students.map(s => {
                const pct = Math.round((s.presentDays / Math.max(s.totalDays, 1)) * 100);
                return `<tr>
                  <td><strong>${escapeHtml(s.name)}</strong><br><small>${escapeHtml(s.phone)}</small></td>
                  <td><code>${escapeHtml(s.id)}</code> / <code>${escapeHtml(s.pass)}</code></td>
                  <td>${escapeHtml(s.trade)}</td>
                  <td><span class="status-chip ${pct >= 80 ? 'status-paid' : 'status-due'}">${pct}%</span></td>
                  <td><button class="btn btn-danger-soft" onclick="deleteStudent('${escapeHtml(s.id)}')">Remove</button></td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="section-title" style="margin-bottom:10px;">👨‍🏫 Teachers Directory (${DB.teachers.length})</div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Name</th><th>Login ID / Pass</th><th>Trade</th><th>Salary</th><th>Action</th></tr></thead>
            <tbody>
              ${DB.teachers.map(t => `<tr>
                <td><strong>${escapeHtml(t.name)}</strong><br><small>${escapeHtml(t.phone)}</small></td>
                <td><code>${escapeHtml(t.id)}</code> / <code>${escapeHtml(t.pass)}</code></td>
                <td>${escapeHtml(t.trade)}</td>
                <td>${formatINR(t.salary)}</td>
                <td><button class="btn btn-danger-soft" onclick="deleteTeacher('${escapeHtml(t.id)}')">Remove</button></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (principalSubTab === 'notifs') {
    bodyHtml = `
      <div class="card">
        <div class="section-title" style="margin-bottom:10px;">📢 Post Live Marquee Notice</div>
        <form class="form-grid" onsubmit="addMarqueeNotice(event)">
          <div class="field">
            <label>Notice Text (scrolls immediately in top header marquee)</label>
            <input class="input" id="newNoticeText" required placeholder="e.g. Scholarship Form Last Date Extended to 20th Dec!" />
          </div>
          <button type="submit" class="btn btn-primary">Publish to Live Marquee</button>
        </form>
      </div>

      <div class="card">
        <div class="section-title" style="margin-bottom:10px;">🔔 Send Targeted Student Notification</div>
        <form class="form-grid two-col" onsubmit="sendTargetedNotif(event)">
          <div class="field">
            <label>Recipient</label>
            <select class="select" id="notifTarget">
              <option value="ALL">All Students</option>
              <optgroup label="By Trade">
                ${getActiveCourses().map(t => `<option value="TRADE:${escapeHtml(t.name)}">Trade: ${escapeHtml(t.name)}</option>`).join('')}
              </optgroup>
              <optgroup label="Specific Student">
                ${DB.students.map(s => `<option value="${s.id}">${s.name} (${s.id})</option>`).join('')}
              </optgroup>
            </select>
          </div>
          <div class="field">
            <label>Priority</label>
            <select class="select" id="notifPriority">
              <option value="General">General</option>
              <option value="Fee Reminder">Fee Reminder</option>
              <option value="Exam Alert">Exam Alert</option>
              <option value="Urgent">Urgent</option>
            </select>
          </div>
          <div class="field" style="grid-column:1 / -1;">
            <label>Title *</label>
            <input class="input" id="notifTitle" required placeholder="Notification Heading" />
          </div>
          <div class="field" style="grid-column:1 / -1;">
            <label>Message *</label>
            <textarea class="textarea" rows="2" id="notifMsg" required placeholder="Write message for student..."></textarea>
          </div>
          <div class="field" style="grid-column:1 / -1;">
            <button type="submit" class="btn btn-dark" style="width:100%;">Send Notification Now</button>
          </div>
        </form>
      </div>

      <div class="card">
        <div class="section-title" style="margin-bottom:10px;">📨 Sent Notifications (${DB.notifications.length})</div>
        ${DB.notifications.map(n => `
          <div style="padding:10px;border:1px solid var(--border);border-radius:12px;margin-bottom:8px;">
            <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <strong>${escapeHtml(n.title)}</strong>
              <span class="status-chip status-info">${escapeHtml(n.priority)} • ${escapeHtml(n.target)}</span>
            </div>
            <div style="font-size:0.82rem;color:var(--muted);margin-top:4px;">${escapeHtml(n.message)}</div>
          </div>
        `).join('')}
      </div>
    `;
  } else if (principalSubTab === 'enquiries') {
    bodyHtml = `
      <div class="card">
        <div class="section-title" style="margin-bottom:10px;">📥 Admission Enquiries (${DB.enquiries.length})</div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Date</th><th>Name</th><th>Phone</th><th>Trade</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              ${DB.enquiries.map(eq => `<tr>
                <td>${escapeHtml(eq.date)}</td>
                <td><strong>${escapeHtml(eq.name)}</strong><br><small>${escapeHtml(eq.qual)}</small></td>
                <td><a href="tel:${escapeHtml(eq.phone)}" style="color:var(--purple);font-weight:700;">${escapeHtml(eq.phone)}</a></td>
                <td>${escapeHtml(eq.trade)}</td>
                <td><span class="status-chip ${eq.status === 'Admitted' ? 'status-paid' : (eq.status === 'Contacted' ? 'status-partial' : 'status-info')}">${escapeHtml(eq.status)}</span></td>
                <td><button class="btn btn-soft btn-sm" onclick="cycleEnquiryStatus('${escapeHtml(eq.id)}')">Next Status</button></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  root.innerHTML = `
    <div class="role-bar">
      <div>
        <div style="font-size:1rem;font-weight:900;">👑 Principal Executive ERP</div>
        <div style="font-size:0.76rem;color:#E2D4FF;">Full Institute Control • Modern ITI Institute</div>
      </div>
      <button class="btn btn-glass btn-sm" onclick="logoutPortal()">Logout</button>
    </div>
    <div class="pill-bar">
      ${tabs.map(([k, lbl]) => `<button class="pill ${principalSubTab === k ? 'active' : ''}" onclick="principalSubTab='${k}';renderPortal();">${lbl}</button>`).join('')}
    </div>
    ${bodyHtml}
  `;
}

/* Principal Actions */
function collectFee(e) {
  e.preventDefault();
  const sid = document.getElementById('feeStudentId').value;
  const amt = Number(document.getElementById('feeAmount').value);
  const mode = document.getElementById('feeMode').value;
  const remarks = document.getElementById('feeRemarks').value.trim() || 'Tuition Fee';
  const st = DB.students.find(s => s.id === sid);
  if (!st || amt <= 0) return;

  st.paidFee = Number(st.paidFee) + amt;
  const receiptNo = 'MITI-' + (1001 + DB.feeTxns.length);
  DB.feeTxns.unshift({
    receiptNo,
    studentId: st.id,
    studentName: st.name,
    trade: st.trade,
    amount: amt,
    mode,
    date: todayStr(),
    remarks
  });
  saveDB();
  renderPortal();
  openReceipt(receiptNo);
  showToast(`Fee ${formatINR(amt)} recorded! Receipt ${receiptNo} ready.`);
}

function openReceipt(receiptNo) {
  const tx = DB.feeTxns.find(t => t.receiptNo === receiptNo);
  if (!tx) return;
  const st = DB.students.find(s => s.id === tx.studentId);
  const balance = st ? Math.max(0, st.totalFee - st.paidFee) : 0;

  document.getElementById('receiptPrintArea').innerHTML = `
    <div class="receipt-box">
      <div style="display:flex;align-items:center;gap:10px;border-bottom:1.5px solid var(--border);padding-bottom:10px;margin-bottom:12px;">
        <img src="./assets/logo.png" alt="Logo" style="width:52px;height:52px;border-radius:12px;" />
        <div>
          <div style="font-weight:900;font-size:1.05rem;color:var(--black);">MODERN ITI INSTITUTE</div>
          <div style="font-size:0.74rem;color:var(--purple);font-weight:700;">Learn • Skill • Grow | Official Fee Receipt</div>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:0.82rem;margin-bottom:12px;">
        <div><strong>Receipt No:</strong> ${escapeHtml(tx.receiptNo)}</div>
        <div><strong>Date:</strong> ${escapeHtml(tx.date)}</div>
        <div><strong>Student:</strong> ${escapeHtml(tx.studentName)}</div>
        <div><strong>Roll ID:</strong> ${escapeHtml(tx.studentId)}</div>
        <div><strong>Trade:</strong> ${escapeHtml(tx.trade)}</div>
        <div><strong>Mode:</strong> ${escapeHtml(tx.mode)}</div>
      </div>
      <div style="background:var(--lavender);padding:10px 12px;border-radius:10px;display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <span style="font-weight:700;font-size:0.86rem;">Amount Paid (${escapeHtml(tx.remarks)})</span>
        <span style="font-weight:900;font-size:1.1rem;color:var(--purple);">${formatINR(tx.amount)}</span>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:0.76rem;color:var(--muted);">
        <span>Remaining Balance: <strong>${formatINR(balance)}</strong></span>
        <span>Authorized Signatory ✓</span>
      </div>
    </div>
  `;
  document.getElementById('receiptModal').classList.add('open');
}

function addExpense(e) {
  e.preventDefault();
  DB.expenses.unshift({
    id: 'EXP-' + Date.now().toString().slice(-4),
    category: document.getElementById('expCat').value,
    title: document.getElementById('expTitle').value.trim(),
    amount: Number(document.getElementById('expAmt').value),
    date: document.getElementById('expDate').value || todayStr()
  });
  saveDB();
  renderPortal();
  showToast('Expense added to register!');
}

function deleteExpense(id) {
  DB.expenses = DB.expenses.filter(e => e.id !== id);
  saveDB();
  renderPortal();
  showToast('Expense removed');
}

function addStudent(e) {
  e.preventDefault();
  const id = document.getElementById('stId').value.trim();
  if (DB.students.some(s => s.id.toLowerCase() === id.toLowerCase())) {
    showToast('Student ID already exists!');
    return;
  }
  DB.students.unshift({
    id,
    pass: document.getElementById('stPass').value.trim(),
    name: document.getElementById('stName').value.trim(),
    trade: document.getElementById('stTrade').value,
    phone: document.getElementById('stPhone').value.trim() || '9876500000',
    totalFee: Number(document.getElementById('stFee').value) || 18000,
    paidFee: 0,
    presentDays: 1,
    totalDays: 1,
    session: '2026-28'
  });
  saveDB();
  renderPortal();
  showToast(`Student ${id} created — can login immediately!`);
}

function deleteStudent(id) {
  DB.students = DB.students.filter(s => s.id !== id);
  saveDB();
  renderPortal();
  showToast('Student removed');
}

function addTeacher(e) {
  e.preventDefault();
  const id = document.getElementById('tcId').value.trim();
  if (DB.teachers.some(t => t.id.toLowerCase() === id.toLowerCase())) {
    showToast('Teacher ID already exists!');
    return;
  }
  DB.teachers.unshift({
    id,
    pass: document.getElementById('tcPass').value.trim(),
    name: document.getElementById('tcName').value.trim(),
    trade: document.getElementById('tcTrade').value,
    phone: document.getElementById('tcPhone').value.trim() || '9814000000',
    salary: Number(document.getElementById('tcSalary').value) || 22000
  });
  saveDB();
  renderPortal();
  showToast(`Teacher ${id} added — can login immediately!`);
}


function addCourseByPrincipal(e) {
  e.preventDefault();
  const name = document.getElementById('crsName').value.trim();
  if (!name || getAllCourses().some(c => c.name.toLowerCase() === name.toLowerCase())) { showToast('Course already exists!'); return; }
  DB.courses.push({ id: 'crs_' + Date.now().toString().slice(-5), name, cat: document.getElementById('crsCat').value, duration: document.getElementById('crsDuration').value, qual: document.getElementById('crsQual').value.trim() || '10th Pass', seats: Number(document.getElementById('crsSeats').value) || 30, fee: Number(document.getElementById('crsFee').value) || 12000, desc: document.getElementById('crsDesc').value.trim(), active: true });
  saveDB(); renderPortal(); showToast(`Course "${name}" added!`);
}
function toggleCourseActive(id) { const c = getAllCourses().find(x => x.id === id); if (!c) return; c.active = c.active === false ? true : false; saveDB(); renderPortal(); showToast(`${c.name} ${c.active ? 'Shown' : 'Hidden'}`); }
function deleteCourseByPrincipal(id) { if (getAllCourses().length <= 1) return; DB.courses = getAllCourses().filter(x => x.id !== id); saveDB(); renderPortal(); showToast('Course deleted'); }
function toggleTeacherPermission(tid, key) { const t = DB.teachers.find(x => x.id === tid); if (!t) return; if (!t.permissions) t.permissions = getDefaultTeacherPerms(); t.permissions[key] = !t.permissions[key]; saveDB(); renderPortal(); showToast(`${t.name}: ${key} ${t.permissions[key] ? 'ON' : 'OFF'}`); }
function setTeacherPresetPerms(tid, allOn) { const t = DB.teachers.find(x => x.id === tid); if (!t) return; t.permissions = allOn ? { attendance:true, notes:true, students:true, fees:true, notifs:true, enquiries:true } : getDefaultTeacherPerms(); saveDB(); renderPortal(); showToast('Permissions updated!'); }
function toggleAppControl(k) { if (!DB.appControls) DB.appControls = getDefaultData().appControls; DB.appControls[k] = DB.appControls[k] === false ? true : false; saveDB(); renderPortal(); }
function saveBackendConfig(e) { e.preventDefault(); if (!DB.backendConfig) DB.backendConfig = { apiUrl:'', lastSync:'' }; DB.backendConfig.apiUrl = document.getElementById('backendApiUrl').value.trim(); saveDB(); renderPortal(); showToast('Backend config saved!'); }

function deleteTeacher(id) {
  DB.teachers = DB.teachers.filter(t => t.id !== id);
  saveDB();
  renderPortal();
  showToast('Teacher removed');
}

function addMarqueeNotice(e) {
  e.preventDefault();
  const txt = document.getElementById('newNoticeText').value.trim();
  if (!txt) return;
  DB.notices.unshift({ id: Date.now(), text: txt, date: todayStr() });
  saveDB();
  renderPortal();
  showToast('Live Marquee & Notice Board updated!');
}

function sendTargetedNotif(e) {
  e.preventDefault();
  DB.notifications.unshift({
    id: 'N' + Date.now().toString().slice(-4),
    target: document.getElementById('notifTarget').value,
    priority: document.getElementById('notifPriority').value,
    title: document.getElementById('notifTitle').value.trim(),
    message: document.getElementById('notifMsg').value.trim(),
    date: todayStr(),
    readBy: []
  });
  saveDB();
  renderPortal();
  showToast('Notification delivered to students!');
}

function cycleEnquiryStatus(id) {
  const eq = DB.enquiries.find(x => x.id === id);
  if (!eq) return;
  const order = ['New', 'Contacted', 'Admitted'];
  eq.status = order[(order.indexOf(eq.status) + 1) % order.length];
  saveDB();
  renderPortal();
}

/* ==================== TEACHER DASHBOARD (PRINCIPAL-CONTROLLED) ==================== */
function renderTeacherDashboard(root) {
  const teacherObj = DB.teachers.find(t => t.id === currentUser.id) || DB.teachers[0];
  const perms = Object.assign(getDefaultTeacherPerms(), (teacherObj && teacherObj.permissions) ? teacherObj.permissions : {});
  const allowedTabs = TEACHER_SECTIONS.filter(sec => perms[sec.key]);
  if (!allowedTabs.length) {
    root.innerHTML = `<div class="role-bar"><div><div style="font-size:1rem;font-weight:900;">👨‍🏫 ${escapeHtml(currentUser.name)}</div></div><button class="btn btn-glass btn-sm" onclick="logoutPortal()">Logout</button></div><div class="card" style="text-align:center;padding:24px;"><div class="section-title">🔒 No Sections Assigned</div><p class="section-sub">Contact Principal to enable your dashboard sections.</p></div>`;
    return;
  }
  if (!allowedTabs.some(t => t.key === teacherSubTab)) teacherSubTab = allowedTabs[0].key;
  let bodyHtml = '';
  if (teacherSubTab === 'attendance') {
    bodyHtml = `<div class="card"><div class="section-head"><div class="section-title">✅ Mark Daily Attendance</div><span class="trade-badge">${todayStr()}</span></div>${DB.students.map(s => { const pct = Math.round((s.presentDays / Math.max(s.totalDays, 1)) * 100); return `<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 0;border-bottom:1px solid var(--border);flex-wrap:wrap;"><div><strong>${escapeHtml(s.name)}</strong> <small>(${escapeHtml(s.id)} • ${escapeHtml(s.trade)})</small><div style="font-size:0.75rem;color:${pct>=80?'var(--success)':'var(--danger)'};font-weight:700;">Attendance: ${pct}% (${s.presentDays}/${s.totalDays})</div></div><div class="att-toggle"><button class="att-btn present" onclick="markAttendance('${escapeHtml(s.id)}', true)">Present</button><button class="att-btn absent" onclick="markAttendance('${escapeHtml(s.id)}', false)">Absent</button></div></div>`; }).join('')}</div>`;
  } else if (teacherSubTab === 'notes') {
    bodyHtml = `<div class="card"><div class="section-title" style="margin-bottom:10px;">📚 Upload Study Notes</div><form class="form-grid" onsubmit="uploadNote(event)"><div class="field"><label>Course / Trade</label><select class="select" id="noteTrade">${getActiveCourses().map(t => `<option value="${escapeHtml(t.name)}">${escapeHtml(t.name)}</option>`).join('')}</select></div><div class="field"><label>Title *</label><input class="input" id="noteTitle" required /></div><div class="field"><label>Notes Content *</label><textarea class="textarea" rows="3" id="noteContent" required></textarea></div><button type="submit" class="btn btn-primary">Publish Notes</button></form></div>`;
  } else if (teacherSubTab === 'students') {
    bodyHtml = `<div class="card"><div class="section-title" style="margin-bottom:10px;">👥 Students (${DB.students.length})</div><div class="table-wrap"><table><thead><tr><th>Name</th><th>ID</th><th>Trade</th><th>Phone</th><th>Att%</th></tr></thead><tbody>${DB.students.map(s => `<tr><td><strong>${escapeHtml(s.name)}</strong></td><td><code>${escapeHtml(s.id)}</code></td><td>${escapeHtml(s.trade)}</td><td>${escapeHtml(s.phone)}</td><td>${Math.round((s.presentDays/Math.max(s.totalDays,1))*100)}%</td></tr>`).join('')}</tbody></table></div></div>`;
  } else if (teacherSubTab === 'fees') {
    bodyHtml = `<div class="card"><div class="section-title" style="margin-bottom:10px;">💰 Student Fee Status</div><div class="table-wrap"><table><thead><tr><th>Student</th><th>Trade</th><th>Total</th><th>Paid</th><th>Due</th></tr></thead><tbody>${DB.students.map(s => `<tr><td><strong>${escapeHtml(s.name)}</strong></td><td>${escapeHtml(s.trade)}</td><td>${formatINR(s.totalFee)}</td><td>${formatINR(s.paidFee)}</td><td>${formatINR(Math.max(0, s.totalFee - s.paidFee))}</td></tr>`).join('')}</tbody></table></div></div>`;
  } else if (teacherSubTab === 'notifs') {
    bodyHtml = `<div class="card"><div class="section-title" style="margin-bottom:10px;">🔔 Send Student Alert</div><form class="form-grid" onsubmit="sendTargetedNotif(event)"><div class="field"><label>Recipient</label><select class="select" id="notifTarget"><option value="ALL">All Students</option>${getActiveCourses().map(t => `<option value="TRADE:${escapeHtml(t.name)}">Trade: ${escapeHtml(t.name)}</option>`).join('')}</select></div><div class="field"><label>Priority</label><select class="select" id="notifPriority"><option value="General">General</option><option value="Exam Alert">Exam Alert</option><option value="Urgent">Urgent</option></select></div><div class="field"><label>Title *</label><input class="input" id="notifTitle" required /></div><div class="field"><label>Message *</label><textarea class="textarea" rows="2" id="notifMsg" required></textarea></div><button type="submit" class="btn btn-primary">Send Alert</button></form></div>`;
  } else if (teacherSubTab === 'enquiries') {
    bodyHtml = `<div class="card"><div class="section-title" style="margin-bottom:10px;">📥 Enquiries (${DB.enquiries.length})</div><div class="table-wrap"><table><thead><tr><th>Date</th><th>Name</th><th>Phone</th><th>Trade</th><th>Status</th><th>Action</th></tr></thead><tbody>${DB.enquiries.map(eq => `<tr><td>${escapeHtml(eq.date)}</td><td><strong>${escapeHtml(eq.name)}</strong></td><td>${escapeHtml(eq.phone)}</td><td>${escapeHtml(eq.trade)}</td><td>${escapeHtml(eq.status)}</td><td><button class="btn btn-soft btn-sm" onclick="cycleEnquiryStatus('${escapeHtml(eq.id)}')">Next</button></td></tr>`).join('')}</tbody></table></div></div>`;
  }
  root.innerHTML = `<div class="role-bar"><div><div style="font-size:1rem;font-weight:900;">👨‍🏫 ${escapeHtml(currentUser.name)}</div><div style="font-size:0.76rem;color:#E2D4FF;">${escapeHtml(currentUser.trade || 'Faculty')} • ${allowedTabs.length} Sections Active</div></div><button class="btn btn-glass btn-sm" onclick="logoutPortal()">Logout</button></div><div class="pill-bar">${allowedTabs.map(t => `<button class="pill ${teacherSubTab === t.key ? 'active' : ''}" onclick="teacherSubTab='${t.key}';renderPortal();">${t.icon} ${t.label}</button>`).join('')}</div>${bodyHtml}`;
}
function markAttendance(studentId, isPresent) { const s = DB.students.find(x => x.id === studentId); if (!s) return; s.totalDays += 1; if (isPresent) s.presentDays += 1; saveDB(); renderPortal(); showToast(`${s.name} marked ${isPresent ? 'Present ✓' : 'Absent ✕'}`); }
function uploadNote(e) { e.preventDefault(); DB.notes.unshift({ id: 'NT' + Date.now().toString().slice(-4), trade: document.getElementById('noteTrade').value, title: document.getElementById('noteTitle').value.trim(), content: document.getElementById('noteContent').value.trim(), author: currentUser.name, date: todayStr() }); saveDB(); renderPortal(); showToast('Study notes published!'); }
/* ==================== STUDENT DASHBOARD ==================== */
function getStudentNotifications(student) {
  if (!student) return [];
  return DB.notifications.filter(n =>
    n.target === 'ALL' ||
    n.target === student.id ||
    n.target === 'TRADE:' + student.trade
  );
}

function renderStudentDashboard(root) {
  const stu = DB.students.find(s => s.id === currentUser.id) || DB.students[0];
  const pct = Math.round((stu.presentDays / Math.max(stu.totalDays, 1)) * 100);
  const due = Math.max(0, stu.totalFee - stu.paidFee);
  const myNotifs = getStudentNotifications(stu);
  const unread = myNotifs.filter(n => !(n.readBy || []).includes(stu.id)).length;
  const myTxns = DB.feeTxns.filter(t => t.studentId === stu.id);
  const myNotes = DB.notes.filter(n => n.trade === stu.trade);

  let bodyHtml = '';

  if (studentSubTab === 'overview') {
    bodyHtml = `
      <div class="id-card">
        <div class="id-card-head">
          <img src="./assets/logo.png" alt="Logo" />
          <div>
            <div style="font-weight:900;font-size:0.95rem;">MODERN ITI INSTITUTE</div>
            <div style="font-size:0.7rem;color:#E2D4FF;">STUDENT DIGITAL IDENTITY CARD</div>
          </div>
        </div>
        <div class="id-card-body">
          <div class="id-avatar">${escapeHtml(stu.name.charAt(0))}</div>
          <div style="font-size:0.82rem;">
            <div style="font-size:1rem;font-weight:900;color:var(--black);">${escapeHtml(stu.name)}</div>
            <div><strong>Roll ID:</strong> ${escapeHtml(stu.id)}</div>
            <div><strong>Trade:</strong> ${escapeHtml(stu.trade)}</div>
            <div><strong>Session:</strong> ${escapeHtml(stu.session || '2026-28')}</div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="section-head">
          <div class="section-title">📅 Attendance Tracker</div>
          <span class="status-chip ${pct >= 80 ? 'status-paid' : 'status-due'}">${pct}% ${pct >= 80 ? 'Exam Eligible ✓' : 'Below 80% ⚠'}</span>
        </div>
        <div class="bar-track" style="height:12px;">
          <div class="bar-fill ${pct >= 80 ? 'green' : 'red'}" style="width:${pct}%"></div>
        </div>
        <div style="font-size:0.78rem;color:var(--muted);margin-top:6px;">
          Present: <strong>${stu.presentDays}</strong> / ${stu.totalDays} Working Days (80% required for NCVT exams)
        </div>
      </div>

      <div class="card" style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
        <div>
          <div class="section-title">💻 Practice CBT Exam</div>
          <div class="section-sub">Attempt ${escapeHtml(stu.trade)} MCQ test now</div>
        </div>
        <button class="btn btn-primary btn-sm" onclick="startTradeCbt('${escapeHtml(stu.trade)}')">Start CBT Test →</button>
      </div>
    `;
  } else if (studentSubTab === 'fees') {
    bodyHtml = `
      <div class="erp-stats">
        <div class="erp-kpi"><div class="erp-kpi-label">Annual Fee</div><div class="erp-kpi-val">${formatINR(stu.totalFee)}</div></div>
        <div class="erp-kpi"><div class="erp-kpi-label">Paid</div><div class="erp-kpi-val green">${formatINR(stu.paidFee)}</div></div>
        <div class="erp-kpi"><div class="erp-kpi-label">Balance Due</div><div class="erp-kpi-val ${due > 0 ? 'red' : 'green'}">${formatINR(due)}</div></div>
        <div class="erp-kpi"><div class="erp-kpi-label">Receipts</div><div class="erp-kpi-val purple">${myTxns.length}</div></div>
      </div>
      <div class="card">
        <div class="section-title" style="margin-bottom:10px;">🧾 My Payment Receipts</div>
        ${myTxns.length ? myTxns.map(tx => `
          <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border);gap:8px;">
            <div>
              <strong>${escapeHtml(tx.receiptNo)}</strong> • ${formatINR(tx.amount)}
              <div style="font-size:0.74rem;color:var(--muted);">${escapeHtml(tx.date)} • ${escapeHtml(tx.mode)} • ${escapeHtml(tx.remarks)}</div>
            </div>
            <button class="btn btn-soft btn-sm" onclick="openReceipt('${escapeHtml(tx.receiptNo)}')">View Receipt</button>
          </div>
        `).join('') : '<div style="font-size:0.84rem;color:var(--muted);">No payments recorded yet.</div>'}
      </div>
    `;
  } else if (studentSubTab === 'notifs') {
    myNotifs.forEach(n => {
      if (!n.readBy) n.readBy = [];
      if (!n.readBy.includes(stu.id)) n.readBy.push(stu.id);
    });
    saveDB();
    bodyHtml = `
      <div class="card">
        <div class="section-title" style="margin-bottom:10px;">🔔 My Notifications (${myNotifs.length})</div>
        ${myNotifs.length ? myNotifs.map(n => `
          <div style="padding:12px;border:1px solid var(--border);border-left:4px solid var(--purple);border-radius:12px;margin-bottom:8px;">
            <div style="display:flex;justify-content:space-between;gap:8px;">
              <strong>${escapeHtml(n.title)}</strong>
              <span class="status-chip status-info">${escapeHtml(n.priority)}</span>
            </div>
            <p style="font-size:0.84rem;color:var(--ink);margin:4px 0;">${escapeHtml(n.message)}</p>
            <div style="font-size:0.72rem;color:var(--muted);">📅 ${escapeHtml(n.date)}</div>
          </div>
        `).join('') : '<div style="font-size:0.84rem;color:var(--muted);">No notifications yet.</div>'}
      </div>
    `;
  } else if (studentSubTab === 'notes') {
    bodyHtml = `
      <div class="card">
        <div class="section-title" style="margin-bottom:10px;">📚 ${escapeHtml(stu.trade)} Study Notes</div>
        ${myNotes.length ? myNotes.map(n => `
          <div style="padding:12px;border:1px solid var(--border);border-radius:12px;margin-bottom:8px;">
            <div style="font-weight:800;color:var(--black);">${escapeHtml(n.title)}</div>
            <p style="font-size:0.84rem;color:var(--ink);margin:6px 0;">${escapeHtml(n.content)}</p>
            <div style="font-size:0.72rem;color:var(--muted);">By ${escapeHtml(n.author)} • ${escapeHtml(n.date)}</div>
          </div>
        `).join('') : '<div style="font-size:0.84rem;color:var(--muted);">No notes uploaded for your trade yet.</div>'}
      </div>
    `;
  }

  root.innerHTML = `
    <div class="role-bar">
      <div>
        <div style="font-size:1rem;font-weight:900;">🎓 ${escapeHtml(stu.name)}</div>
        <div style="font-size:0.76rem;color:#E2D4FF;">${escapeHtml(stu.id)} • ${escapeHtml(stu.trade)}</div>
      </div>
      <button class="btn btn-glass btn-sm" onclick="logoutPortal()">Logout</button>
    </div>
    <div class="pill-bar">
      <button class="pill ${studentSubTab === 'overview' ? 'active' : ''}" onclick="studentSubTab='overview';renderPortal();">🪪 ID &amp; Attendance</button>
      <button class="pill ${studentSubTab === 'fees' ? 'active' : ''}" onclick="studentSubTab='fees';renderPortal();">💰 My Fees</button>
      <button class="pill ${studentSubTab === 'notifs' ? 'active' : ''}" onclick="studentSubTab='notifs';renderPortal();">🔔 Alerts ${unread ? `(${unread})` : ''}</button>
      <button class="pill ${studentSubTab === 'notes' ? 'active' : ''}" onclick="studentSubTab='notes';renderPortal();">📚 Notes</button>
    </div>
    ${bodyHtml}
  `;
}

/* ==================== CBT MOCK TEST ENGINE ==================== */
function selectCbtTrade(trade, btn) {
  selectedCbtTrade = trade;
  document.querySelectorAll('#cbtTradeBar .pill').forEach(p => p.classList.remove('active'));
  if (btn) btn.classList.add('active');
  clearInterval(cbtState.interval);
  cbtState.started = false;
  cbtState.finished = false;
  renderCbtStart();
}

function renderCbtStart() {
  const qs = CBT_QUESTIONS[selectedCbtTrade] || CBT_QUESTIONS.Electrician;
  document.getElementById('cbtTimerBadge').textContent = 'Ready';
  document.getElementById('cbtArea').innerHTML = `
    <div style="text-align:center;padding:18px 8px;">
      <div style="font-size:2.4rem;margin-bottom:8px;">🖥️</div>
      <div class="section-title">${escapeHtml(selectedCbtTrade)} — NCVT CBT Practice</div>
      <p class="section-sub" style="margin:6px 0 16px;">${qs.length} Multiple Choice Questions • 5 Minutes Timer • Instant Score &amp; Review</p>
      <button class="btn btn-primary" onclick="startCbtQuiz()">Start Mock Test →</button>
    </div>
  `;
}

function startCbtQuiz() {
  const qs = CBT_QUESTIONS[selectedCbtTrade] || CBT_QUESTIONS.Electrician;
  clearInterval(cbtState.interval);
  cbtState = { started: true, idx: 0, answers: new Array(qs.length).fill(null), timer: 300, interval: null, finished: false };
  updateCbtTimer();
  cbtState.interval = setInterval(() => {
    cbtState.timer -= 1;
    updateCbtTimer();
    if (cbtState.timer <= 0) finishCbtQuiz();
  }, 1000);
  renderCbtQuestion();
}

function updateCbtTimer() {
  const m = String(Math.floor(cbtState.timer / 60)).padStart(2, '0');
  const s = String(cbtState.timer % 60).padStart(2, '0');
  document.getElementById('cbtTimerBadge').textContent = `⏱ ${m}:${s}`;
}

function renderCbtQuestion() {
  const qs = CBT_QUESTIONS[selectedCbtTrade];
  const q = qs[cbtState.idx];
  const chosen = cbtState.answers[cbtState.idx];

  document.getElementById('cbtArea').innerHTML = `
    <div style="margin-bottom:12px;">
      <div style="display:flex;justify-content:space-between;font-size:0.78rem;font-weight:700;color:var(--muted);margin-bottom:6px;">
        <span>Question ${cbtState.idx + 1} of ${qs.length}</span>
        <span>${escapeHtml(selectedCbtTrade)}</span>
      </div>
      <div class="bar-track"><div class="bar-fill" style="width:${((cbtState.idx + 1) / qs.length) * 100}%"></div></div>
    </div>
    <div style="font-size:1rem;font-weight:800;color:var(--black);margin-bottom:12px;">${escapeHtml(q.q)}</div>
    <div>
      ${q.opts.map((opt, i) => `
        <button class="cbt-option ${chosen === i ? 'selected' : ''}" onclick="chooseCbtOpt(${i})">
          ${String.fromCharCode(65 + i)}. ${escapeHtml(opt)}
        </button>
      `).join('')}
    </div>
    <div style="display:flex;justify-content:space-between;gap:8px;margin-top:12px;">
      <button class="btn btn-outline btn-sm" ${cbtState.idx === 0 ? 'disabled style="opacity:0.45;"' : ''} onclick="cbtState.idx--;renderCbtQuestion();">← Prev</button>
      ${cbtState.idx < qs.length - 1
        ? `<button class="btn btn-primary btn-sm" onclick="cbtState.idx++;renderCbtQuestion();">Next →</button>`
        : `<button class="btn btn-primary btn-sm" onclick="finishCbtQuiz()">Submit Exam ✓</button>`}
    </div>
  `;
}

function chooseCbtOpt(i) {
  cbtState.answers[cbtState.idx] = i;
  renderCbtQuestion();
}

function finishCbtQuiz() {
  clearInterval(cbtState.interval);
  cbtState.finished = true;
  const qs = CBT_QUESTIONS[selectedCbtTrade];
  let score = 0;
  qs.forEach((q, i) => { if (cbtState.answers[i] === q.ans) score++; });
  const pct = Math.round((score / qs.length) * 100);
  document.getElementById('cbtTimerBadge').textContent = `Score: ${pct}%`;

  document.getElementById('cbtArea').innerHTML = `
    <div style="text-align:center;padding:14px;background:var(--lavender);border-radius:16px;margin-bottom:14px;">
      <div style="font-size:2rem;font-weight:900;color:var(--purple);">${score} / ${qs.length} (${pct}%)</div>
      <div style="font-weight:800;color:${pct >= 40 ? 'var(--success)' : 'var(--danger)'};margin-top:4px;">
        ${pct >= 40 ? '🎉 Passed — Great Job!' : 'Keep Practicing — Try Again!'}
      </div>
      <button class="btn btn-primary btn-sm" style="margin-top:10px;" onclick="startCbtQuiz()">Retry Mock Test</button>
    </div>
    ${qs.map((q, i) => {
      const ok = cbtState.answers[i] === q.ans;
      return `
        <div style="padding:10px;border:1px solid var(--border);border-left:4px solid ${ok ? 'var(--success)' : 'var(--danger)'};border-radius:10px;margin-bottom:8px;font-size:0.82rem;">
          <div style="font-weight:700;">Q${i + 1}. ${escapeHtml(q.q)}</div>
          <div style="color:${ok ? 'var(--success)' : 'var(--danger)'};margin-top:3px;">
            Your Answer: ${cbtState.answers[i] !== null ? escapeHtml(q.opts[cbtState.answers[i]]) : 'Not Answered'}
          </div>
          ${!ok ? `<div style="color:var(--success);font-weight:700;">Correct Answer: ${escapeHtml(q.opts[q.ans])}</div>` : ''}
        </div>
      `;
    }).join('')}
  `;
}

/* ==================== ROYAL PURPLE HELPDESK CHAT ==================== */
function toggleChatDrawer() {
  document.getElementById('chatDrawer').classList.toggle('open');
}

function openChatDrawer() {
  document.getElementById('chatDrawer').classList.add('open');
}

function appendChat(text, sender) {
  const body = document.getElementById('chatBody');
  const div = document.createElement('div');
  div.className = 'chat-msg ' + sender;
  div.innerHTML = text;
  body.appendChild(div);
  body.scrollTop = body.scrollHeight;
}

function getBotReply(msg) {
  const m = msg.toLowerCase();
  if (m.includes('admission') || m.includes('apply')) {
    return 'Admissions for 2026-27 are open! Click <strong>Apply Now</strong> or submit the form on Home with your 10th/8th marksheet & Aadhaar.';
  }
  if (m.includes('fee') || m.includes('trade') || m.includes('course')) {
    return 'We offer <strong>Electrician (₹18k), Fitter (₹17k), COPA (₹14k), Welder (₹13.5k), Diesel Mechanic (₹15k) & Plumber (₹12k)</strong>. Installments & scholarships available!';
  }
  if (m.includes('cbt') || m.includes('exam') || m.includes('test')) {
    return 'Open the <strong>CBT Test</strong> tab to practice free Electrician, COPA & Fitter MCQ mock tests with instant scorecards.';
  }
  if (m.includes('contact') || m.includes('phone') || m.includes('office') || m.includes('location')) {
    return 'Call Admission Desk at <strong>+91 98765-43210</strong> (Mon–Sat, 9 AM–4 PM) or visit RCGW+HP7, Ferozepur - Fazilka Road, Village Lakho Ke Behram (ITI), Punjab 152023 (ਫਿਰੋਜ਼ਪੁਰ-ਫਾਜ਼ਿਲਕਾ ਰੋਡ, ਪਿੰਡ ਲੱਖੋ ਕੇ ਬਰਾਮ ਆਈਟੀਆਈ) — <a href="https://maps.app.goo.gl/9aEE69wPVbUoUUjW8?g_st=ac" target="_blank" rel="noopener noreferrer" style="color:var(--purple);font-weight:700;">📍 Open Google Maps</a>.';
  }
  return 'Thank you for reaching out! Our Admission Counselor is available at <strong>+91 98765-43210</strong>, or you can tap <strong>Apply Now</strong> for a callback.';
}

function sendQuickChat(label) {
  appendChat(escapeHtml(label), 'user');
  setTimeout(() => appendChat(getBotReply(label), 'bot'), 260);
}

function handleChatSubmit(e) {
  e.preventDefault();
  const inp = document.getElementById('chatInput');
  const txt = inp.value.trim();
  if (!txt) return;
  inp.value = '';
  appendChat(escapeHtml(txt), 'user');
  setTimeout(() => appendChat(getBotReply(txt), 'bot'), 280);
}

/* ==================== SCROLL REVEAL & COUNTERS ==================== */
function initScrollAnimations() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('visible'));
    return;
  }
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        entry.target.querySelectorAll('[data-counter]').forEach(animateCounter);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => obs.observe(el));
}

function animateCounter(el) {
  if (el.dataset.done) return;
  el.dataset.done = '1';
  const target = Number(el.dataset.counter || 0);
  const suffix = el.dataset.suffix || '';
  let cur = 0;
  const step = Math.max(1, Math.ceil(target / 28));
  const timer = setInterval(() => {
    cur += step;
    if (cur >= target) {
      el.textContent = target + suffix;
      clearInterval(timer);
    } else {
      el.textContent = cur + suffix;
    }
  }, 24);
}

/* ==================== PWA INSTALL & SERVICE WORKER ==================== */
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPwaPrompt = e;
  const btn = document.getElementById('pwaInstallBtn');
  if (btn) btn.style.display = 'inline-flex';
});

function installPwa() {
  if (!deferredPwaPrompt) return;
  deferredPwaPrompt.prompt();
  deferredPwaPrompt.userChoice.finally(() => {
    deferredPwaPrompt = null;
    const btn = document.getElementById('pwaInstallBtn');
    if (btn) btn.style.display = 'none';
  });
}

/* ==================== INIT ==================== */
document.addEventListener('DOMContentLoaded', () => {
  const homeForm = document.getElementById('homeEnquiryForm');
  if (homeForm) {
    homeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      saveEnquiry(
        document.getElementById('eqName').value,
        document.getElementById('eqPhone').value,
        document.getElementById('eqTrade').value,
        document.getElementById('eqQual').value
      );
      homeForm.reset();
    });
  }

  renderTrades('All');
  syncLiveUI();
  renderCbtStart();
  initScrollAnimations();

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
});


/* PWA_INSTALL_V5 */
(function() {
  window.__pwaPrompt = null;
  window.__pwaDismissed = false;
  window.isAppInstalled = function() {
    return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  };
  window.showTopInstallBanner = function() {
    if (window.isAppInstalled() || window.__pwaDismissed) return;
    var b = document.getElementById('topInstallBanner');
    if (b) b.classList.add('show');
  };
  window.dismissInstallBanner = function() {
    window.__pwaDismissed = true;
    var b = document.getElementById('topInstallBanner');
    if (b) b.classList.remove('show');
  };
  window.openInstallGuideModal = function() {
    var ua = navigator.userAgent || '';
    var isIOS = /iPhone|iPad|iPod/i.test(ua);
    var body = document.getElementById('installGuideBody');
    if (!body) return;
    body.innerHTML = isIOS
      ? '<div class="install-step-list"><div class="install-step-item"><span class="install-step-num">1</span><span>Safari ਵਿੱਚ ਹੇਠਾਂ <strong>Share (⬆️)</strong> ਦਬਾਓ।</span></div><div class="install-step-item"><span class="install-step-num">2</span><span><strong>Add to Home Screen</strong> ਚੁਣੋ ਅਤੇ <strong>Add</strong> ਦਬਾਓ।</span></div></div>'
      : '<div class="install-step-list"><div class="install-step-item"><span class="install-step-num">1</span><span>Chrome ਵਿੱਚ ਉੱਪਰ ਸੱਜੇ <strong>⋮ (3 Dots)</strong> ਦਬਾਓ।</span></div><div class="install-step-item"><span class="install-step-num">2</span><span><strong>Install app</strong> ਜਾਂ <strong>Add to Home screen</strong> ਚੁਣੋ।</span></div></div>';
    var m = document.getElementById('installGuideModal');
    if (m) m.classList.add('open');
  };
  window.installPwa = async function() {
    if (window.__pwaPrompt) {
      window.__pwaPrompt.prompt();
      var res = await window.__pwaPrompt.userChoice;
      if (res && res.outcome === 'accepted') window.dismissInstallBanner();
      window.__pwaPrompt = null;
    } else {
      window.openInstallGuideModal();
    }
  };
  window.addEventListener('beforeinstallprompt', function(e) {
    e.preventDefault();
    window.__pwaPrompt = e;
    window.showTopInstallBanner();
  });
  window.addEventListener('appinstalled', function() {
    window.__pwaPrompt = null;
    window.dismissInstallBanner();
  });
  function bootPwa() {
    if (!window.isAppInstalled()) setTimeout(window.showTopInstallBanner, 1350);
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').then(function(r){ if(r && r.update) r.update(); }).catch(function(){});
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootPwa);
  else bootPwa();
})();

/* ==================== ADAPTIVE EYE-COMFORT & AUTO-LIGHT SYSTEM ==================== */
(function initAdaptiveEyeComfort() {
  let sensorActive = false;
  function ensureVeils() {
    if (!document.getElementById('eyeComfortVeil')) {
      const v = document.createElement('div');
      v.id = 'eyeComfortVeil'; v.className = 'eye-comfort-veil';
      document.body.appendChild(v);
    }
    if (!document.getElementById('eyeComfortWarm')) {
      const w = document.createElement('div');
      w.id = 'eyeComfortWarm'; w.className = 'eye-comfort-warm';
      document.body.appendChild(w);
    }
  }
  function applyLightLevel(level) {
    ensureVeils();
    const v = document.getElementById('eyeComfortVeil');
    const w = document.getElementById('eyeComfortWarm');
    document.body.classList.remove('light-bright','light-normal','light-soft','light-dim');
    document.body.classList.add('light-' + level);
    if (level === 'dim') { v.style.background = 'rgba(14,10,26,0.28)'; w.style.background = 'rgba(255,178,92,0.08)'; }
    else if (level === 'soft') { v.style.background = 'rgba(14,10,26,0.13)'; w.style.background = 'rgba(255,178,92,0.04)'; }
    else if (level === 'bright') { v.style.background = 'rgba(14,10,26,0)'; w.style.background = 'rgba(255,178,92,0)'; }
    else { v.style.background = 'rgba(14,10,26,0.04)'; w.style.background = 'rgba(255,178,92,0.02)'; }
  }
  function evaluateFallback() {
    if (sensorActive) return;
    const dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const hr = new Date().getHours();
    if (dark || hr >= 20 || hr < 6) applyLightLevel('dim');
    else if (hr >= 18 || hr < 8) applyLightLevel('soft');
    else if (hr >= 10 && hr <= 16) applyLightLevel('bright');
    else applyLightLevel('normal');
  }
  function startSensor() {
    if (!('AmbientLightSensor' in window)) return;
    try {
      const s = new window.AmbientLightSensor({ frequency: 1 });
      s.addEventListener('reading', () => {
        sensorActive = true;
        const lux = s.illuminance;
        if (lux < 25) applyLightLevel('dim');
        else if (lux < 120) applyLightLevel('soft');
        else if (lux < 450) applyLightLevel('normal');
        else applyLightLevel('bright');
      });
      s.addEventListener('error', () => { sensorActive = false; evaluateFallback(); });
      s.start();
    } catch (e) { sensorActive = false; }
  }
  document.addEventListener('DOMContentLoaded', () => {
    evaluateFallback();
    startSensor();
    if (window.matchMedia) {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      if (mq.addEventListener) mq.addEventListener('change', evaluateFallback);
    }
    setInterval(evaluateFallback, 300000);
  });
})();
