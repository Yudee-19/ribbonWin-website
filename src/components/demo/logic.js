// Shared state and behaviour for the hero demo and the messy-desktop demo.
// Ported from the Claude Design canvas; the same logic drives both islands.
import { Component } from 'preact';

export class DemoLogic extends Component {
  constructor(p) {
    super(p);
    this.H = 470; this.GAP = 14; this.M = 36;
    this.APPS = ['Mail','Browser','Code','Music','Photos','Chat','Notes'];
    this.HOME = { Mail:[.03,40,.40,340], Browser:[.20,0,.44,420], Code:[.50,60,.44,380], Music:[.66,120,.32,340], Chat:[.06,140,.32,320], Notes:[.62,10,.26,280], Photos:[.34,90,.34,340] };
    this.ZORD = ['Chat','Mail','Browser','Photos','Code','Notes','Music'];
    this.SONGS = [['Slow Morning',222],['Window Seat',245],['Long Way Round',198],['Low Tide',301]];
    this.AV = { Sam: '#0f6cbd', Ana: '#c239b3', Priya: '#ca5010' };
    this.CHAT0 = [{ who: 'Sam', text: 'Is the new header in the build yet?', time: '9:32' }, { who: 'me', text: 'Yes, pushed it ten minutes ago.', time: '9:33' }];
    this.TALK = [{ who: 'Sam', text: 'Found it. Looks great on the wide screen.', time: '9:41' }, { who: 'me', text: 'The strip keeps the browser at full width, which helps.', time: '9:42' }, { who: 'Ana', text: 'Can we see it with the music app stacked?', time: '9:42' }, { who: 'me', text: 'Sure, give me a second.', time: '9:43' }, { who: 'Sam', text: 'Nice. Ship it!', time: '9:44' }];
    this.INCOMING = [['Ana Silva','Lunch on Friday?','Thai place near the office at 12:30? I can book a table for four.','#c239b3'],['Calendar','Design review in 15 minutes','Room 4B, or join online.','#0f6cbd'],['Tomás Ortega','Dates confirmed','The lake house is ours for the 14th and 15th.','#038387']];
    this.TYPE = '        return Scroll; // already visible';
    var grid = function (name, key, cols, rows, areas) { return { name: name, key: key, cols: cols, rows: rows, cells: areas.map(function (a) { return { area: a }; }) }; };
    this.LAYOUTS = [
      grid('2 across', '2', '1fr 1fr', '1fr', ['1 / 1 / 2 / 2', '1 / 2 / 2 / 3']),
      grid('3 in a row', '3', '1fr 1fr 1fr', '1fr', ['1 / 1 / 2 / 2', '1 / 2 / 2 / 3', '1 / 3 / 2 / 4']),
      grid('Stack left', '[', '1fr 1fr', '1fr 1fr', ['1 / 1 / 2 / 2', '2 / 1 / 3 / 2', '1 / 2 / 3 / 3']),
      grid('Stack right', ']', '1fr 1fr', '1fr 1fr', ['1 / 1 / 3 / 2', '1 / 2 / 2 / 3', '2 / 2 / 3 / 3']),
      grid('4 grid', '4', '1fr 1fr', '1fr 1fr', ['1 / 1 / 2 / 2', '1 / 2 / 2 / 3', '2 / 1 / 3 / 2', '2 / 2 / 3 / 3']),
      grid('5 grid', '5', 'repeat(6, 1fr)', '1fr 1fr', ['1 / 1 / 2 / 3', '1 / 3 / 2 / 5', '1 / 5 / 2 / 7', '2 / 1 / 3 / 4', '2 / 4 / 3 / 7']),
      grid('6 grid', '6', '1fr 1fr 1fr', '1fr 1fr', ['1 / 1 / 2 / 2', '1 / 2 / 2 / 3', '1 / 3 / 2 / 4', '2 / 1 / 3 / 2', '2 / 2 / 3 / 3', '2 / 3 / 3 / 4']),
      grid('Back to the strip', 'Backspace', '0.7fr 1fr 0.8fr', '1fr', ['1 / 1 / 2 / 2', '1 / 2 / 2 / 3', '1 / 3 / 2 / 4'])
    ];
    var ks = function (list) { return list.map(function (k) { return { k: k }; }); };
    this.SHORTCUTS = [
      { keys: ks(['Ctrl', 'Alt', '\u2190 / \u2192']), what: 'Focus the previous or next window. The strip scrolls to show it.' },
      { keys: ks(['Ctrl', 'Alt', 'Shift', '\u2190 / \u2192']), what: 'Move the focused column left or right.' },
      { keys: ks(['Ctrl', 'Alt', 'Shift', '\u2191 / \u2193']), what: 'Focus the window above or below in a stack.' },
      { keys: ks(['Ctrl', 'Alt', 'R']), what: 'Change the width of the focused column.' },
      { keys: ks(['Ctrl', 'Alt', 'K']), what: 'Stack the focused window onto the column on its left.' },
      { keys: ks(['Ctrl', 'Alt', 'Shift', 'K']), what: 'Take the focused window out of its stack.' },
      { keys: ks(['Ctrl', 'Alt', 'Shift', 'N']), what: 'Send the focused window to the next monitor.' },
      { keys: ks(['Ctrl', 'Alt', 'P']), what: 'Pause or resume. Pausing puts every window back where it was.' }
    ];
    this.FAQS = [
      { q: 'Is RibbonWin free?', a: 'Yes. Get it from the Microsoft Store at no cost. Updates come through the Store too.' },
      { q: 'What happens to my windows if I quit?', a: 'They go back to where they were before RibbonWin started. The same happens when you pause it, and if something goes wrong, it puts them back straight away.' },
      { q: 'Do I need a touchpad?', a: 'No. Everything works with the keyboard, and you can slide the strip by holding Alt and turning the mouse wheel. The three-finger swipes need a Precision Touchpad.' },
      { q: 'Will it fight with Windows\u2019 own three-finger swipes?', a: 'The welcome tour checks this for you and opens the right Windows setting if needed. When you pause RibbonWin, your usual Windows swipes come back.' },
      { q: 'Do I have to edit a settings file?', a: 'No. There is a short welcome tour, a menu in the system tray and a Settings window. Everything is set from there.' },
      { q: 'Does it work with several monitors and virtual desktops?', a: 'Yes. Each monitor on each virtual desktop has its own strip, and you can send a window to the next monitor with a shortcut.' },
      { q: 'Which versions of Windows does it support?', a: 'Windows 11, version 22H2 or later.' },
      { q: 'Does RibbonWin collect any data?', a: 'No. It sends nothing over the internet and collects no data.' }
    ];
    this.NOTE = '- Call mum about Sunday lunch';
    this.TODOS = ['Reply to Priya about slide 6', 'Book the Vienna sleeper', 'Review the header with Sam', 'Pick up the library book', 'Water the plants'];
    this.SCRIPT = [
      [[], 'Your apps sit side by side on one strip, each at the width you chose.', null, 2600],
      [['Ctrl','Alt','→'], 'Focus the next window. The strip scrolls just enough to show it.', 'next', 2400],
      [['Ctrl','Alt','→'], 'And the next one. Nothing gets resized.', 'next', 2200],
      [[], 'Open an app: it slides in right next to the one you are using.', 'open', 3000],
      [['Ctrl','Alt','R'], 'Make the focused window wider. Its neighbours just move along.', 'wider', 2600],
      [['Ctrl','Alt','→'], 'Keep going along the strip.', 'next', 1700],
      [['Ctrl','Alt','→'], 'Keep going along the strip.', 'next', 1500],
      [['Ctrl','Alt','K'], 'Stack a window onto the column on its left. They share the height.', 'stack', 3000],
      [['touch'], 'Slide the whole strip with three fingers on your touchpad.', 'swipe', 2600],
      [['Ctrl','Alt','P'], 'Pause RibbonWin and every window goes back to where it was.', 'pause', 3400],
      [['Ctrl','Alt','P'], 'Resume, and they line up side by side again.', 'resume', 2600],
      [[], 'Close an app and the gap closes.', 'reset', 2400]
    ];
    var mails = [
      { f: 'Priya Nair', s: "Slides for Thursday's review", b: "Hi! I've put the draft in our shared folder. Could you check the numbers on slide 6 before lunch? The chart still shows last quarter.", time: '9:41', av: '#ca5010', unread: true },
      { f: 'Tomás Ortega', s: 'Re: venue for the offsite', b: 'The lake house can take all twelve of us. They need an answer by Friday, so tell me if the dates still work.', time: '9:12', av: '#038387', unread: true },
      { f: 'Build server', s: 'Nightly build passed (312 tests)', b: 'All 312 tests passed in 4 minutes 12 seconds. No new warnings.', time: '7:03', av: '#4f6bed' },
      { f: 'Mei Chen', s: 'Photos from Saturday', b: 'Here they are! The one by the water came out really well. More in the shared album.', time: 'Sat', av: '#8764b8' },
      { f: 'City Library', s: 'Your hold is ready to pick up', b: 'The book you reserved is waiting at the front desk until next Tuesday.', time: 'Fri', av: '#498205' },
      { f: 'Bright Smile Clinic', s: 'Reminder for Monday', b: 'See you on Monday at 10:30. Reply YES to confirm.', time: 'Thu', av: '#c19c00' }
    ].map(function (m, i) { return Object.assign({ id: 'm' + i }, m); });
    this.state = {
      cols: this.startCols(), focus: 'Browser', scroll: 0, paused: false,
      playing: null, step: 0, capKeys: [], capText: 'Your apps sit side by side on one strip, each at the width you chose.',
      fingers: { op: 0, x: 140, tr: 'none' },
      mails: mails, mailSel: 'm0', freshId: null, mi: 0,
      msgs: this.CHAT0.slice(), ti: 0,
      song: 0, pos: 0, typedN: 0, typeDir: 1, noteN: 0, noteDir: 1,
      todos: [true, true, false, false, false],
      clock: '9:41', date: '', W: 1440, Hs: 900, measured: false, animReady: false, tileMode: 'off', mdFocus: 'Code', mdScroll: 0, mdPair: 1, mdTop: 'Notes', mdDragging: false, mdIn: false
    };
    var self = this;
    this.stageRef = function (el) { self.stage = el; };
    this.chatRef = function (el) { self.chatEl = el; };
    this.mdRef = function (el) { self.mdEl = el; };
  }
  startCols() { return [{ apps: ['Mail'], w: .42 }, { apps: ['Browser'], w: .48 }, { apps: ['Code'], w: .46 }, { apps: ['Music'], w: .42 }, { apps: ['Chat'], w: .34 }, { apps: ['Notes'], w: .30 }]; }
  mdStrip() {
    var order = ['Mail', 'Browser', 'Code', 'Music', 'Notes'], widths = [32, 38, 34, 28, 24], x = -16, pos = {};
    order.forEach(function (a, i) { pos[a] = { x: x, w: widths[i] }; x += widths[i] + 1.2; });
    return { order: order, widths: widths, pos: pos, min: -18, max: x - 1.2 - 98 };
  }
  mdReveal(a, scroll) {
    var st = this.mdStrip(), p = st.pos[a];
    if (p.x < scroll + 1) scroll = p.x - 1; else if (p.x + p.w > scroll + 99) scroll = p.x + p.w - 99;
    return Math.max(st.min, Math.min(st.max, scroll));
  }
  // "2 across" shows two windows at a time; mdPair is the index of the left one (fractional while sliding).
  mdPairMax() { return this.mdStrip().order.length - 2; }
  mdPairFor(a, pair) {
    var i = this.mdStrip().order.indexOf(a);
    if (i < pair) pair = i; else if (i > pair + 1) pair = i - 1;
    return Math.max(0, Math.min(this.mdPairMax(), pair));
  }
  // Snap a slid pair to whole windows and keep the focus on screen.
  mdSnapPair() {
    var s = this.state, st = this.mdStrip(), p = Math.max(0, Math.min(this.mdPairMax(), Math.round(s.mdPair)));
    var i = st.order.indexOf(s.mdFocus);
    this.setState({ mdDragging: false, mdPair: p, mdFocus: i === p || i === p + 1 ? s.mdFocus : st.order[p] });
  }
  mdFocusApp(a) {
    var s = this.state;
    if (s.tileMode === 'off') { this.setState({ mdTop: a }); return; }
    if (s.tileMode === 'two') { this.setState({ mdFocus: a, mdPair: this.mdPairFor(a, Math.round(s.mdPair)) }); return; }
    if (s.tileMode !== 'strip') { this.setState({ tileMode: 'strip', mdFocus: a, mdScroll: this.mdReveal(a, s.mdScroll) }); return; }
    this.setState({ mdFocus: a, mdScroll: this.mdReveal(a, s.mdScroll) });
  }
  mdStep(dir) {
    var s = this.state, st = this.mdStrip(), i = st.order.indexOf(s.mdFocus);
    if (s.tileMode === 'off') { this.setState({ tileMode: 'strip' }); return; }
    var n = st.order[Math.max(0, Math.min(st.order.length - 1, i + dir))];
    if (s.tileMode === 'two') { this.setState({ mdFocus: n, mdPair: this.mdPairFor(n, Math.round(s.mdPair)) }); return; }
    this.setState({ tileMode: 'strip', mdFocus: n, mdScroll: this.mdReveal(n, s.mdScroll) });
  }
  mdPointerDown(e) {
    var s = this.state, self = this;
    var two = s.tileMode === 'two';
    if ((s.tileMode !== 'strip' && !two) || !this.mdEl || e.button > 0) return;
    var d = { x: e.clientX, s: s.mdScroll, p: s.mdPair, w: this.mdEl.clientWidth || 1000, moved: false };
    var st = this.mdStrip();
    var move = function (ev) {
      var dx = ev.clientX - d.x; if (Math.abs(dx) > 5) d.moved = true;
      if (!d.moved) return;
      if (two) { self.setState({ mdDragging: true, mdPair: Math.max(0, Math.min(self.mdPairMax(), d.p - dx / d.w * 100 / 50.6)) }); return; }
      self.setState({ mdDragging: true, mdScroll: Math.max(st.min, Math.min(st.max, d.s - dx / d.w * 100)) });
    };
    var up = function () {
      window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up);
      if (!d.moved) return;
      self.justDragged = true; setTimeout(function () { self.justDragged = false; }, 50);
      if (two) { self.mdSnapPair(); return; }
      var c = self.state.mdScroll + 50, best = st.order[0], bd = 1e9;
      st.order.forEach(function (a) { var p = st.pos[a], dd = Math.abs(p.x + p.w / 2 - c); if (dd < bd) { bd = dd; best = a; } });
      self.setState({ mdDragging: false, mdFocus: best, mdScroll: self.mdReveal(best, self.state.mdScroll) });
    };
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
  }
  miniWins(s) {
    var self = this, mode = s.tileMode, st = this.mdStrip();
    var APPS = {
      Mail: { title: 'Inbox \u2013 Outlook', bg: '#ffffff', bar: '#e9eef6', barText: '#242424', logo: '/logos/outlook.svg' },
      Browser: { title: 'Night trains across Europe', bg: '#ffffff', bar: '#e5e5e5', barText: '#1b1b1b', logo: '/logos/edge.svg' },
      Code: { title: 'StripPlanner.cs \u2013 RibbonWin', bg: '#1f1f1f', bar: '#181818', barText: '#cccccc', logo: '/logos/vscode.svg' },
      Music: { title: 'Slow Morning', bg: '#121212', bar: '#000000', barText: '#b3b3b3', logo: '/logos/spotify.svg' },
      Notes: { title: 'today.txt \u2013 Notepad', bg: '#ffffff', bar: '#f3f3f3', barText: '#1b1b1b', logo: '', icon: '#0f6cbd' }
    };
    var messy = { Browser: [6, 8, 44, 62, 2], Code: [32, 20, 40, 62, 4], Music: [60, 6, 32, 48, 3], Notes: [10, 40, 28, 50, 5], Mail: [50, 38, 36, 52, 1] };
    var park = function (i) { return [-st.widths[i] + 1.2, 3, st.widths[i], 92, 0]; };
    return st.order.map(function (a, i) {
      var p, z, foc = false;
      if (mode === 'off') { p = messy[a].slice(); z = a === s.mdTop ? 9 : p[4]; }
      else if (mode === 'strip') { var q = st.pos[a]; p = [q.x - s.mdScroll, 3, q.w, 92]; foc = a === s.mdFocus; z = foc ? 3 : 1; }
      else if (mode === 'two') { p = [1 + (i - s.mdPair) * 50.6, 3, 48.4, 92]; foc = a === s.mdFocus; z = foc ? 3 : 2; }
      else { p = a === 'Code' ? [1, 2, 48.4, 45] : a === 'Browser' ? [50.6, 2, 48.4, 45] : a === 'Music' ? [1, 50, 48.4, 45] : a === 'Mail' ? [50.6, 50, 48.4, 45] : park(i); foc = a === 'Code'; z = 2; }
      var d = APPS[a];
      return Object.assign({ l: p[0] + '%', t: p[1] + '%', w: p[2] + '%', h: p[3] + '%', z: z,
        tr: s.mdDragging ? 'none' : 'left 650ms cubic-bezier(.23,1,.32,1), top 650ms cubic-bezier(.23,1,.32,1), width 650ms cubic-bezier(.23,1,.32,1), height 650ms cubic-bezier(.23,1,.32,1), box-shadow 200ms ease',
        shadow: foc ? '0 0 0 2px #ffc233, 0 18px 40px -18px rgba(10,14,40,.7)' : '0 0 0 1px rgba(0,0,0,.18), 0 18px 40px -18px rgba(10,14,40,.7)',
        hasLogo: !!d.logo, noLogo: !d.logo,
        pick: function () { if (self.justDragged) return; self.mdFocusApp(a); },
        op: s.mdIn ? 1 : 0,
        ent: s.mdIn ? 'rwwinin 760ms cubic-bezier(.22,1,.36,1) ' + (80 + (messy[a][4] - 1) * 110) + 'ms backwards' : 'none',
        isBrowser: a === 'Browser', isCode: a === 'Code', isMusic: a === 'Music', isNotes: a === 'Notes', isMail: a === 'Mail' }, d);
    });
  }
  reduced() { return !!(typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }
  dims(st) { var dh = Math.min(470, Math.max(st.W <= 720 ? 220 : 240, st.Hs - (st.W <= 720 ? 580 : 500))), scale = Math.min(1, dh / this.H); return { dh: dh, scale: scale, VW: st.W / scale }; }
  colOf(cols, a) { for (var i = 0; i < cols.length; i++) if (cols[i].apps.indexOf(a) >= 0) return i; return -1; }
  geom(cols, VW) {
    var self = this, x = 0, g = {};
    var ref = Math.min(VW, 1280);
    var px = function (f) { return Math.round(Math.max(340, Math.min(900, f * ref))); };
    cols.forEach(function (c) { var w = px(c.w), n = c.apps.length, h = (self.H - self.GAP * (n - 1)) / n; c.x = x; c.px = w; c.apps.forEach(function (a, k) { g[a] = { x: x, y: k * (h + self.GAP), w: w, h: h }; }); x += w + self.GAP; });
    return g;
  }
  commit(patch) {
    var st = Object.assign({}, this.state, patch), d = this.dims(st), cols = st.cols.map(function (c) { return { apps: c.apps.slice(), w: c.w }; });
    this.geom(cols, d.VW);
    var ci = this.colOf(cols, st.focus), scroll = patch.scroll != null ? patch.scroll : st.scroll;
    if (ci >= 0 && !st.paused) { var c = cols[ci], l = c.x - this.M, r = c.x + c.px + this.M; if (l < scroll) scroll = l; else if (r > scroll + d.VW) scroll = r - d.VW; }
    this.setState(Object.assign({}, patch, { cols: cols, scroll: scroll }));
  }
  // The demo starts on the last window that fits on screen, so the first "focus the next window"
  // always scrolls the strip, whatever the screen width.
  startFocus(VW) {
    var cols = this.startCols(), M = this.M, f = cols[0].apps[0];
    this.geom(cols, VW);
    cols.forEach(function (c, i) { if (i < cols.length - 1 && c.x + c.px + M <= VW) f = c.apps[0]; });
    return f;
  }
  focusStep(dir) { var cols = this.state.cols, i = this.colOf(cols, this.state.focus), n = Math.max(0, Math.min(cols.length - 1, i + dir)); this.commit({ focus: cols[n].apps[0] }); }
  act(name) {
    var s = this.state, self = this, cols = s.cols.map(function (c) { return { apps: c.apps.slice(), w: c.w }; }), i;
    if (name === 'next') return this.focusStep(1);
    if (name === 'open') { cols.splice(this.colOf(cols, s.focus) + 1, 0, { apps: ['Photos'], w: .5 }); this.commit({ cols: cols }); this.t2 = setTimeout(function () { self.commit({ focus: 'Photos' }); }, 60); return; }
    if (name === 'wider') { i = this.colOf(cols, s.focus); cols[i].w = cols[i].w < .6 ? 2 / 3 : 1 / 3; return this.commit({ cols: cols }); }
    if (name === 'stack') { i = this.colOf(cols, s.focus); if (i < 1) return; cols[i - 1].apps.push(s.focus); cols[i].apps = cols[i].apps.filter(function (a) { return a !== s.focus; }); if (!cols[i].apps.length) cols.splice(i, 1); return this.commit({ cols: cols }); }
    if (name === 'swipe') {
      this.setState({ fingers: { op: 1, x: 140, tr: 'none' } });
      this.t2 = setTimeout(function () { self.setState({ fingers: { op: 1, x: -160, tr: 'opacity 200ms ease, transform 1100ms cubic-bezier(.23,1,.32,1)' } }); self.commit({ focus: 'Mail', scroll: 0 }); }, 40);
      this.t3 = setTimeout(function () { self.setState({ fingers: { op: 0, x: -160, tr: 'opacity 200ms ease' } }); }, 1000);
      return;
    }
    if (name === 'pause') return this.setState({ paused: true });
    if (name === 'resume') return this.commit({ paused: false, focus: this.startFocus(this.dims(s).VW) });
    if (name === 'reset') return this.commit({ cols: this.startCols(), focus: this.startFocus(this.dims(s).VW), scroll: 0, paused: false });
  }
  runStep() {
    var self = this, s = this.state; if (!s.playing) return;
    var row = this.SCRIPT[s.step];
    this.setState({ capKeys: row[0], capText: row[1] });
    if (row[2]) this.act(row[2]);
    this.demoT = setTimeout(function () { if (!self.state.playing) return; self.setState({ step: (self.state.step + 1) % self.SCRIPT.length }, function () { self.runStep(); }); }, row[3]);
  }
  setPlaying(p) { clearTimeout(this.demoT); var self = this; this.setState({ playing: p }, function () { if (p) { if (self.state.paused) self.commit({ paused: false }); self.runStep(); } }); }
  takeOver() { if (!this.state.playing) return; clearTimeout(this.demoT); this.setState({ playing: false, step: 0, capKeys: [], capText: "You're driving now. Click a window, use the ← → keys, or press Play demo." }); if (this.state.paused) this.commit({ paused: false }); }
  measure() {
    var el = this.stage, self = this;
    var W = el ? el.clientWidth : window.innerWidth, Hs = el ? el.clientHeight : window.innerHeight;
    if (!W || !Hs) return;
    var first = !this.state.measured, patch = { W: W, Hs: Hs, measured: true };
    if (first) { patch.focus = this.startFocus(this.dims(Object.assign({}, this.state, patch)).VW); patch.scroll = 0; }
    this.commit(patch);
    // On the first measure the windows jump straight to their real size (no animation),
    // fade in, and only then start animating their moves.
    if (first) requestAnimationFrame(function () { requestAnimationFrame(function () { self.setState({ animReady: true }); }); });
  }
  componentDidMount() {
    var self = this, reduce = this.reduced();
    this.measure(); this.onResize = function () { self.measure(); }; window.addEventListener('resize', this.onResize);
    var tick = function () { var d = new Date(); self.setState({ clock: d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }), date: d.toLocaleDateString() }); };
    tick(); this.iv = [setInterval(tick, 15000)];
    var auto = (this.props.autoplay ?? true) && !reduce;
    if (auto) { this.demoT = setTimeout(function () { self.setPlaying(true); }, 900); } else { this.setState({ playing: false, capText: 'Click a window, use the ← → keys, or press Play demo.' }); }
    if (reduce) return;
    this.iv.push(setInterval(function () { var s = self.state, len = self.SONGS[s.song][1], pos = s.pos + 1.2; if (pos >= len) self.setState({ song: (s.song + 1) % self.SONGS.length, pos: 0 }); else self.setState({ pos: pos }); }, 200));
    this.iv.push(setInterval(function () { var s = self.state; if (s.ti >= self.TALK.length) { self.setState({ msgs: self.CHAT0.slice(), ti: 0 }); return; } self.setState({ msgs: s.msgs.concat([self.TALK[s.ti]]), ti: s.ti + 1 }); }, 4200));
    this.iv.push(setInterval(function () { var s = self.state, n = s.typedN + s.typeDir, d = s.typeDir; if (n > self.TYPE.length + 25) d = -1; if (n <= 0) { d = 1; n = 0; } var m = s.noteN + s.noteDir, e = s.noteDir; if (m > self.NOTE.length + 30) e = -1; if (m <= 0) { e = 1; m = 0; } self.setState({ typedN: n, typeDir: d, noteN: m, noteDir: e }); }, 95));
    this.iv.push(setInterval(function () { var s = self.state, m = self.INCOMING[s.mi % self.INCOMING.length], id = 'n' + s.mi; var list = [{ id: id, f: m[0], s: m[1], b: m[2], av: m[3], time: 'Now', unread: true }].concat(s.mails).slice(0, 8); self.setState({ mails: list, mi: s.mi + 1, freshId: id }); }, 11000));
  }
  componentDidUpdate(pp, ps) { if (this.chatEl && ps.msgs !== this.state.msgs) { this.chatEl.scrollTo({ top: this.chatEl.scrollHeight, behavior: 'smooth' }); } }
  componentWillUnmount() { clearTimeout(this.demoT); clearTimeout(this.t2); clearTimeout(this.t3); (this.iv || []).forEach(clearInterval); window.removeEventListener('resize', this.onResize); }
  renderVals() {
    var self = this, s = this.state, accent = this.props.accent ?? '#ffc233', d = this.dims(s);
    var cols = s.cols.map(function (c) { return { apps: c.apps.slice(), w: c.w }; }), g = this.geom(cols, d.VW);
    var mmss = function (x) { return Math.floor(x / 60) + ':' + String(Math.floor(x % 60)).padStart(2, '0'); };
    var initials = function (n) { return n.split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2).toUpperCase(); };
    var win = {}, dock = {}, startOrder = ['Mail', 'Browser', 'Code', 'Music', 'Chat', 'Notes'];
    this.APPS.forEach(function (a) {
      var open = self.colOf(cols, a) >= 0, r, z = 1, foc = a === s.focus && open;
      if (!open) { var f = g[s.focus] || { x: 0, w: 400 }; r = { x: f.x + f.w + self.GAP, y: 40, w: Math.round(d.VW * .4), h: self.H - 40 }; }
      else if (s.paused) { var h = self.HOME[a]; r = { x: s.scroll + h[0] * d.VW, y: h[1], w: h[2] * d.VW, h: h[3] }; z = self.ZORD.indexOf(a) + 1 + (foc ? 10 : 0); }
      else { r = g[a]; z = foc ? 3 : 1; }
      var pick = function () { self.takeOver(); if (open) self.commit({ focus: a, paused: false }); };
      win[a] = {
        t: 'translate(' + Math.round(r.x - s.scroll) + 'px, ' + Math.round(r.y) + 'px)', w: Math.round(r.w) + 'px', h: Math.round(r.h) + 'px', z: z,
        op: open ? 1 : 0, pe: open ? 'auto' : 'none',
        filter: foc ? 'none' : 'saturate(.9) brightness(.94)',
        shadow: foc ? '0 0 0 1.5px ' + accent + ', 0 30px 70px -20px rgba(8,10,30,.85)' : '0 0 0 1px rgba(0,0,0,.25), 0 18px 50px -18px rgba(8,10,30,.7)',
        pick: pick,
        anim: (s.measured && open && startOrder.indexOf(a) >= 0) ? 'rwwinin 760ms cubic-bezier(.22,1,.36,1) ' + (260 + startOrder.indexOf(a) * 90) + 'ms backwards' : 'none'
      };
      dock[a] = { show: open, bg: foc ? 'rgba(255,255,255,0.12)' : 'transparent', barW: foc ? '16px' : (open ? '6px' : '0px'), barBg: foc ? accent : 'rgba(255,255,255,0.55)', pick: pick };
    });
    var sel = s.mails.filter(function (m) { return m.id === s.mailSel; })[0] || s.mails[0];
    var song = this.SONGS[s.song], stopped = s.playing === false;
    var todoLines = this.TODOS.map(function (t, i) { return (s.todos[i] ? '[x] ' : '[ ] ') + t; });
    var noteTyped = this.NOTE.slice(0, Math.min(s.noteN, this.NOTE.length));
    var noteChars = 6 + todoLines.join('').length + noteTyped.length;
    return {
      accent: accent, stageRef: this.stageRef, chatRef: this.chatRef,
      onKey: function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); self.takeOver(); self.focusStep(e.key === 'ArrowRight' ? 1 : -1); } },
      deskH: d.dh + 'px', deskOp: s.measured ? 1 : 0, capAnim: s.measured ? 'rwblurin 800ms cubic-bezier(.22,1,.36,1) 900ms backwards' : 'none', capBottom: (d.dh + 92) + 'px', spaceW: Math.round(d.VW) + 'px', scale: d.scale,
      tr: (this.reduced() || !s.animReady) ? 'none' : 'transform 620ms cubic-bezier(.23,1,.32,1), width 620ms cubic-bezier(.23,1,.32,1), height 620ms cubic-bezier(.23,1,.32,1), opacity 320ms ease, filter 260ms ease, box-shadow 260ms ease',
      win: win, dock: dock, fingers: s.fingers,
      capKeys: s.capKeys.map(function (k) { return { touch: k === 'touch', key: k !== 'touch', label: k }; }),
      capText: s.capText,
      noKeys: s.capKeys.length === 0, progEven: !!s.playing && s.step % 2 === 0, progOdd: !!s.playing && s.step % 2 === 1, holdMs: this.SCRIPT[s.step][3],
      faqs: this.FAQS,
      mini: this.miniWins(s), mdRef: this.mdRef,
      mdKey: function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); self.mdStep(e.key === 'ArrowRight' ? 1 : -1); } },
      mdDown: function (e) { self.mdPointerDown(e); },
      mdWheel: function (e) {
        if (s.tileMode !== 'strip' && s.tileMode !== 'two') return;
        var dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.altKey ? e.deltaY : 0); if (!dx) return;
        if (s.tileMode === 'two') {
          self.setState({ mdDragging: true, mdPair: Math.max(0, Math.min(self.mdPairMax(), self.state.mdPair + dx * 0.0012)) });
          clearTimeout(self.pairSnap); self.pairSnap = setTimeout(function () { self.mdSnapPair(); }, 160);
          return;
        }
        var st = self.mdStrip(); self.setState({ mdScroll: Math.max(st.min, Math.min(st.max, s.mdScroll + dx * 0.06)) }); },
      mdOp: s.mdIn ? 1 : 0, mdTrayAnim: s.mdIn ? 'rwblurin 800ms cubic-bezier(.22,1,.36,1) 650ms backwards' : 'none',
      mdCursor: s.tileMode === 'strip' || s.tileMode === 'two' ? (s.mdDragging ? 'grabbing' : 'grab') : 'default',
      mdHint: { off: 'Messy on purpose. Open the RibbonWin menu in the corner and turn tiling on.', strip: 'Drag sideways to slide the strip. Click a window, or press \u2190 \u2192.', two: 'Two windows side by side. Drag sideways to page through the others, or pick Strip to go back.', four: 'A layout is on. Pick Strip to go back, or click the taskbar.' }[s.tileMode],
      mdDock: ['Mail', 'Browser', 'Code', 'Music', 'Notes'].map(function (a) { var logos = { Mail: '/logos/outlook.svg', Browser: '/logos/edge.svg', Code: '/logos/vscode.svg', Music: '/logos/spotify.svg', Notes: '' }; var on = s.tileMode === 'off' ? a === s.mdTop : (s.tileMode === 'strip' || s.tileMode === 'two' ? a === s.mdFocus : a === 'Code'); return { name: a === 'Mail' ? 'Outlook' : a === 'Browser' ? 'Edge' : a === 'Code' ? 'VS Code' : a === 'Music' ? 'Spotify' : 'Notepad', logo: logos[a], hasLogo: !!logos[a], noLogo: !logos[a], bg: on ? 'rgba(255,255,255,0.14)' : 'transparent', barW: on ? '14px' : '6px', barBg: on ? '#ffc233' : 'rgba(255,255,255,0.55)', pick: function () { self.mdFocusApp(a); } }; }), layoutsMini: this.LAYOUTS.slice(0, 6).map(function (l) { return Object.assign({ bg: '#26305e', cell: '#ffffff' }, l); }),
      trayStatus: { off: 'Paused \u00b7 5 windows', strip: 'Tiling 5 windows', two: 'Layout: 2 across', four: 'Layout: 4 grid' }[s.tileMode],
      tileOnStr: s.tileMode === 'off' ? 'false' : 'true',
      switchBg: s.tileMode === 'off' ? 'transparent' : '#0f6cbd', switchBorder: s.tileMode === 'off' ? '#5c5c5c' : '#0f6cbd',
      knobBg: s.tileMode === 'off' ? '#5c5c5c' : '#ffffff', knobLeft: s.tileMode === 'off' ? '4px' : '25px',
      trayIcon: s.tileMode === 'off' ? '#8a8a8a' : '#0f6cbd', trayIcon2: s.tileMode === 'off' ? '#9a9a9a' : '#4cc2ff',
      toggleTile: function () { var on = self.state.tileMode === 'off'; self.setState({ tileMode: on ? 'strip' : 'off', mdScroll: on ? self.mdReveal(self.state.mdFocus, 0) : self.state.mdScroll }); },
      trayLayouts: [['strip', 'Strip', '1fr 1fr 1fr', '1fr', 3], ['two', '2 across', '1fr 1fr', '1fr', 2], ['four', '4 grid', '1fr 1fr', '1fr 1fr', 4]].map(function (b) { var on = s.tileMode === b[0]; var cells = []; for (var i = 0; i < b[4]; i++) cells.push({ i: i }); return { name: b[1], cols: b[2], rows: b[3], cells: cells, pressed: on ? 'true' : 'false', bg: on ? '#e5f1fb' : '#fbfbfb', border: on ? '#0f6cbd' : '#e0e0e0', pick: function () { var f = self.state.mdFocus; self.setState({ tileMode: b[0], mdPair: self.mdPairFor(f, self.mdStrip().order.indexOf(f)) }); } }; }),
      playing: !stopped, stopped: stopped, playLabel: stopped ? 'Play demo' : 'Pause demo', playPressed: stopped ? 'true' : 'false',
      togglePlay: function () { self.setPlaying(stopped); if (!stopped) self.setState({ capKeys: [], capText: 'Demo paused. Click a window or use the ← → keys.' }); },
      mails: s.mails.map(function (m) { var on = m.id === sel.id; return { f: m.f, s: m.s, prev: m.b, time: m.time, ini: initials(m.f), av: m.av, weight: m.unread && !on ? 600 : 400, subColor: m.unread && !on ? '#0f6cbd' : '#242424', bg: on ? '#cfe4fa' : 'transparent', bar: m.unread && !on ? 'inset 3px 0 #0f6cbd' : 'none', anim: m.id === s.freshId ? 'rwfresh 1.6s ease' : 'none', pick: function () { var list = s.mails.map(function (x) { return x.id === m.id ? Object.assign({}, x, { unread: false }) : x; }); self.setState({ mailSel: m.id, mails: list }); } }; }),
      mailOpen: { f: sel.f, s: sel.s, b: sel.b, time: sel.time, ini: initials(sel.f), av: sel.av },
      typed: this.TYPE.slice(0, Math.min(s.typedN, this.TYPE.length)), typedCol: Math.min(s.typedN, this.TYPE.length) + 1,
      songTitle: song[0], songHue: s.song * 70, tNow: mmss(s.pos), tLen: mmss(song[1]), tBar: (s.pos / song[1] * 100).toFixed(1) + '%', musicOn: true,
      songs: this.SONGS.map(function (x, i) { var on = i === s.song; return { n: i + 1, t: x[0], len: mmss(x[1]), on: on, off: !on, bg: on ? 'rgba(255,255,255,0.1)' : 'transparent', color: on ? '#1ed760' : '#ffffff', pick: function () { self.setState({ song: i, pos: 0 }); } }; }),
      msgs: s.msgs.map(function (c) { var me = c.who === 'me'; return { who: c.who, text: c.text, time: c.time, me: me, them: !me, ini: initials(c.who), av: self.AV[c.who] || '#616161' }; }),
      todos: todoLines.map(function (line, i) { return { line: line, toggle: function () { var n = s.todos.slice(); n[i] = !n[i]; self.setState({ todos: n }); } }; }),
      noteTyped: noteTyped, noteLn: this.TODOS.length + 2, noteCol: noteTyped.length + 1, noteChars: noteChars,
      clock: s.clock, date: s.date
    };
  }
}
