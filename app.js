/* HauntList — Halloween Party Planner (vanilla JS, no dependencies).
   State lives in localStorage under key "hauntlist-v1". */

'use strict';

var STORAGE_KEY = 'hauntlist-v1';

var COSTUMES = [
  'Vampire', 'Witch', 'Ghost Pirate', 'Zombie Chef', 'Mad Scientist',
  'Werewolf', 'Mummy', 'Skeleton DJ', 'Headless Horseman', 'Black Cat',
  'Pumpkin King', 'Grim Reaper', "Frankenstein's Monster",
  'Invisible Person', 'Haunted Doll', 'Vampire Bat', 'Swamp Monster',
  'Evil Clown', 'Ghostbuster', 'Candy Corn', 'Werewolf Barista',
  'Zombie Gardener', 'Phantom of the Opera', 'Cursed Librarian',
  'Skeleton Astronaut', 'Demon Barista', "Witch's Cat",
  'Haunted Scarecrow', 'Vampire Hunter', 'Ghost of Halloween Past'
];

var RSVP_ORDER = ['maybe', 'going', 'cant'];
var RSVP_LABEL = { going: 'Going ✓', maybe: 'Maybe ?', cant: "Can't come ✕" };

var currentFilter = 'all';
var state = null;

/* ---------- helpers ---------- */

function $(id) { return document.getElementById(id); }

function uid(prefix) {
  return prefix + '_' + Date.now().toString(36) +
    Math.random().toString(36).slice(2, 7);
}

function escapeHtml(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function nextHalloweenDate() {
  var now = new Date();
  var year = now.getFullYear();
  var halloween = new Date(year, 9, 31); // 31 Oct, local time
  if (halloween <= now) halloween = new Date(year + 1, 9, 31);
  return halloween;
}

function toISODate(d) {
  var m = String(d.getMonth() + 1).padStart(2, '0');
  var day = String(d.getDate()).padStart(2, '0');
  return d.getFullYear() + '-' + m + '-' + day;
}

function randomCostume(except) {
  var pick = COSTUMES[Math.floor(Math.random() * COSTUMES.length)];
  if (pick === except && COSTUMES.length > 1) {
    pick = COSTUMES[Math.floor(Math.random() * COSTUMES.length)];
  }
  return pick;
}

/* ---------- state ---------- */

function seedState() {
  return {
    version: 1,
    partyName: 'Malam Hantu di Rumah Yusuf',
    partyDate: toISODate(nextHalloweenDate()),
    guests: [
      { id: uid('g'), name: 'Maya', costume: 'Vampire', rsvp: 'going' },
      { id: uid('g'), name: 'Budi', costume: 'Ghost Pirate', rsvp: 'maybe' },
      { id: uid('g'), name: 'Sari', costume: 'Witch', rsvp: 'going' }
    ],
    tasks: [
      { id: uid('t'), text: 'Beli labu & lilin', done: false },
      { id: uid('t'), text: 'Siapkan playlist seram', done: false },
      { id: uid('t'), text: 'Beli permen untuk trick-or-treat', done: true },
      { id: uid('t'), text: 'Uji kostum hantu', done: false }
    ],
    lastCostumeIdea: null
  };
}

function isValidState(s) {
  return s && typeof s === 'object' &&
    Array.isArray(s.guests) && Array.isArray(s.tasks) &&
    typeof s.partyName === 'string' && typeof s.partyDate === 'string';
}

function load() {
  try {
    var raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedState();
    var parsed = JSON.parse(raw);
    if (!isValidState(parsed)) return seedState();
    if (parsed.lastCostumeIdea === undefined) parsed.lastCostumeIdea = null;
    return parsed;
  } catch (e) {
    return seedState(); // corrupt storage -> demo seed, never crash
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    /* private mode / quota: keep running in memory only */
  }
}

/* ---------- rendering ---------- */

function renderGuests() {
  var list = $('guest-list');
  var visible = state.guests.filter(function (g) {
    return currentFilter === 'all' || g.rsvp === currentFilter;
  });
  var html = visible.map(function (g) {
    return '<li data-id="' + escapeHtml(g.id) + '">' +
      '<span class="guest-name">' + escapeHtml(g.name) + '</span>' +
      '<input class="guest-costume" type="text" maxlength="40" ' +
        'value="' + escapeHtml(g.costume) + '" placeholder="Costume…" ' +
        'aria-label="Costume for ' + escapeHtml(g.name) + '" ' +
        'data-action="edit-costume" data-id="' + escapeHtml(g.id) + '">' +
      '<button type="button" class="dice" title="Random costume for ' +
        escapeHtml(g.name) + '" data-action="random-costume" data-id="' +
        escapeHtml(g.id) + '">🎲</button>' +
      '<button type="button" class="rsvp rsvp-' + g.rsvp + '" ' +
        'data-action="cycle-rsvp" data-id="' + escapeHtml(g.id) + '">' +
        RSVP_LABEL[g.rsvp] + '</button>' +
      '<button type="button" class="del" aria-label="Remove ' +
        escapeHtml(g.name) + '" data-action="delete-guest" data-id="' +
        escapeHtml(g.id) + '">✕</button>' +
      '</li>';
  }).join('');
  list.innerHTML = html;
  $('guest-empty').hidden = state.guests.length !== 0;
  if (state.guests.length === 0) $('guest-empty').hidden = false;

  var going = state.guests.filter(function (g) { return g.rsvp === 'going'; }).length;
  $('guest-count').textContent =
    state.guests.length + ' guest' + (state.guests.length === 1 ? '' : 's') +
    ' · ' + going + ' going';
}

function renderTasks() {
  var list = $('task-list');
  var html = state.tasks.map(function (t) {
    return '<li data-id="' + escapeHtml(t.id) + '"' + (t.done ? ' class="done"' : '') + '>' +
      '<input type="checkbox" class="task-check" ' + (t.done ? 'checked' : '') +
        ' aria-label="Mark done: ' + escapeHtml(t.text) + '" ' +
        'data-action="toggle-task" data-id="' + escapeHtml(t.id) + '">' +
      '<span class="task-text">' + escapeHtml(t.text) + '</span>' +
      '<button type="button" class="del" aria-label="Delete task" ' +
        'data-action="delete-task" data-id="' + escapeHtml(t.id) + '">✕</button>' +
      '</li>';
  }).join('');
  list.innerHTML = html;
  $('task-empty').hidden = state.tasks.length !== 0;

  var done = state.tasks.filter(function (t) { return t.done; }).length;
  var total = state.tasks.length;
  var pct = total === 0 ? 0 : Math.round((done / total) * 100);
  $('progress-fill').style.width = pct + '%';
  $('progress-label').textContent = total === 0
    ? 'No tasks yet'
    : done + ' of ' + total + ' done' + (done === total ? ' — all ready! 🎃' : '');
}

function renderCostumeResult() {
  var el = $('costume-result');
  if (state.lastCostumeIdea) {
    el.textContent = '🎃 ' + state.lastCostumeIdea + '!';
    el.classList.remove('pop');
    void el.offsetWidth; // restart animation
    el.classList.add('pop');
  } else {
    el.textContent = '';
  }
}

function render() {
  renderGuests();
  renderTasks();
  renderCostumeResult();
  updateCountdown();
  updateHalloweenChip();
}

/* ---------- export ---------- */

function exportList() {
  var RSVP_TEXT = { going: 'Going', maybe: 'Maybe', cant: "Can't come" };
  var lines = [];
  lines.push('HauntList — Party Summary');
  lines.push('=========================');
  lines.push('Party : ' + (state.partyName || 'Unnamed Party'));
  lines.push('Date  : ' + (state.partyDate || 'TBD'));
  lines.push('');

  lines.push('GUESTS (' + state.guests.length + ')');
  lines.push('-------');
  if (state.guests.length === 0) {
    lines.push('No guests yet');
  } else {
    state.guests.forEach(function (g, i) {
      var costume = g.costume ? g.costume : '(no costume)';
      lines.push(
        (i + 1) + '. ' + g.name +
        ' | Costume: ' + costume +
        ' | RSVP: ' + (RSVP_TEXT[g.rsvp] || g.rsvp)
      );
    });
  }
  lines.push('');

  lines.push('TASKS (' + state.tasks.length + ')');
  lines.push('------');
  if (state.tasks.length === 0) {
    lines.push('No tasks yet');
  } else {
    state.tasks.forEach(function (t, i) {
      lines.push((i + 1) + '. [' + (t.done ? 'x' : ' ') + '] ' + t.text);
    });
  }
  lines.push('');
  lines.push('Exported by HauntList \u2014 everything stays in your browser. \uD83C\uDF83');

  var blob = new Blob([lines.join('\n')], { type: 'text/plain' });
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url;
  a.download = 'hauntlist.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/* ---------- countdown ---------- */

function updateCountdown() {
  var target = new Date(state.partyDate + 'T00:00:00');
  var now = new Date();
  var diff = target - now;
  var msg = $('cd-message');

  if (isNaN(target.getTime())) {
    $('cd-days').textContent = '–';
    $('cd-hours').textContent = '–';
    $('cd-mins').textContent = '–';
    $('cd-secs').textContent = '–';
    msg.textContent = 'Pick a party date above.';
    return;
  }

  var todayStr = toISODate(now);
  if (diff <= 0) {
    $('cd-days').textContent = '0';
    $('cd-hours').textContent = '0';
    $('cd-mins').textContent = '0';
    $('cd-secs').textContent = '0';
    msg.textContent = state.partyDate === todayStr
      ? '🎃 PARTY TIME! Happy Halloween!'
      : 'That party already happened — pick a new date!';
    return;
  }

  var days = Math.floor(diff / 86400000);
  var hours = Math.floor((diff % 86400000) / 3600000);
  var mins = Math.floor((diff % 3600000) / 60000);
  var secs = Math.floor((diff % 60000) / 1000);
  $('cd-days').textContent = days;
  $('cd-hours').textContent = String(hours).padStart(2, '0');
  $('cd-mins').textContent = String(mins).padStart(2, '0');
  $('cd-secs').textContent = String(secs).padStart(2, '0');
  msg.textContent = '';
}

function updateHalloweenChip() {
  var now = new Date();
  var next = nextHalloweenDate();
  var days = Math.ceil((next - now) / 86400000);
  var todayStr = toISODate(now);
  $('halloween-count').textContent = todayStr === '2026-10-31' || days === 0
    ? 'Halloween is TODAY! 🎃'
    : days + ' day' + (days === 1 ? '' : 's') + ' until Halloween 🎃';
}

/* ---------- events ---------- */

function showHint(el) {
  el.hidden = false;
  setTimeout(function () { el.hidden = true; }, 2500);
}

function init() {
  state = load();

  // Party settings (set once from state; typing updates state on change)
  $('party-name').value = state.partyName;
  $('party-date').value = state.partyDate;

  $('party-name').addEventListener('change', function (e) {
    state.partyName = e.target.value.trim() || 'My Halloween Party';
    e.target.value = state.partyName;
    save();
  });
  $('party-date').addEventListener('change', function (e) {
    if (e.target.value) {
      state.partyDate = e.target.value;
      save();
      updateCountdown();
    } else {
      e.target.value = state.partyDate;
    }
  });

  // Add guest
  $('guest-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('guest-name').value.trim();
    if (!name) { showHint($('guest-hint')); $('guest-name').focus(); return; }
    state.guests.push({
      id: uid('g'),
      name: name,
      costume: $('guest-costume').value.trim(),
      rsvp: 'maybe'
    });
    $('guest-name').value = '';
    $('guest-costume').value = '';
    save();
    render();
    $('guest-name').focus();
  });

  // Guest list actions (delegated)
  $('guest-list').addEventListener('click', function (e) {
    var btn = e.target.closest('[data-action]');
    if (!btn) return;
    var id = btn.getAttribute('data-id');
    var guest = state.guests.find(function (g) { return g.id === id; });
    if (!guest) return;
    var action = btn.getAttribute('data-action');
    if (action === 'cycle-rsvp') {
      var i = RSVP_ORDER.indexOf(guest.rsvp);
      guest.rsvp = RSVP_ORDER[(i + 1) % RSVP_ORDER.length];
    } else if (action === 'delete-guest') {
      state.guests = state.guests.filter(function (g) { return g.id !== id; });
    } else if (action === 'random-costume') {
      guest.costume = randomCostume(guest.costume);
    } else {
      return;
    }
    save();
    render();
  });

  // Costume text edits (delegated, 'change' bubbles)
  $('guest-list').addEventListener('change', function (e) {
    var input = e.target.closest('[data-action="edit-costume"]');
    if (!input) return;
    var guest = state.guests.find(function (g) { return g.id === input.getAttribute('data-id'); });
    if (!guest) return;
    guest.costume = input.value.trim();
    save();
  });

  // RSVP filters
  document.querySelectorAll('.chip-filter').forEach(function (btn) {
    btn.addEventListener('click', function () {
      currentFilter = btn.getAttribute('data-filter');
      document.querySelectorAll('.chip-filter').forEach(function (b) {
        b.classList.toggle('active', b === btn);
      });
      renderGuests();
    });
  });

  // Costume randomizer
  $('summon-btn').addEventListener('click', function () {
    state.lastCostumeIdea = randomCostume(state.lastCostumeIdea);
    save();
    renderCostumeResult();
  });

  // Add task
  $('task-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var text = $('task-text').value.trim();
    if (!text) { showHint($('task-hint')); $('task-text').focus(); return; }
    state.tasks.push({ id: uid('t'), text: text, done: false });
    $('task-text').value = '';
    save();
    render();
    $('task-text').focus();
  });

  // Task list actions (delegated)
  $('task-list').addEventListener('click', function (e) {
    var btn = e.target.closest('[data-action]');
    if (!btn) return;
    var id = btn.getAttribute('data-id');
    var action = btn.getAttribute('data-action');
    if (action === 'toggle-task') {
      var task = state.tasks.find(function (t) { return t.id === id; });
      if (task) task.done = !task.done;
    } else if (action === 'delete-task') {
      state.tasks = state.tasks.filter(function (t) { return t.id !== id; });
    } else {
      return;
    }
    save();
    render();
  });

  // Reset demo data
  $('reset-btn').addEventListener('click', function () {
    if (!window.confirm('Reset HauntList to the demo party? Your guests and tasks will be replaced.')) return;
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) { /* ignore */ }
    state = seedState();
    save();
    $('party-name').value = state.partyName;
    $('party-date').value = state.partyDate;
    render();
  });

  // Export guest list
  $('export-btn').addEventListener('click', exportList);

  render();
  setInterval(updateCountdown, 1000);
}

document.addEventListener('DOMContentLoaded', init);
