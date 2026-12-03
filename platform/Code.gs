/**
 * Course platform for "Creating Your Own Custom Digital Tools" (Erie 1 BOCES Technology Integrator's Forum edition).
 *
 * A self-paced course site built with Apps Script, for technology integrators from many districts.
 * Participants sign in with their name and email (honor system), because Google can't tell this
 * app who people from other districts are. Everything is stored in the Google Sheet this script is
 * attached to, one tab per kind of data:
 *
 *   Modules        the course content (edit from the Instructor tab)
 *   People         everyone who has signed in
 *   Progress       each person's progress on each module
 *   Questions      private questions to the instructor, and replies
 *   Posts          the discussion board (threads and replies)
 *   Announcements  news shown on the home page
 *   Settings       the welcome page message and video
 *
 * SETUP: see SETUP.md.
 */

const COURSE_TITLE = 'Creating Your Own Custom Digital Tools';
const SCHOOL_NAME = "Erie 1 BOCES Technology Integrator's Forum";
const INSTRUCTOR_NAME = 'Chris';
// The account that deploys the app is always an admin. Add co-instructors here.
// Admin access is checked against the real Google account, never a typed email.
const ADMIN_EMAILS = [];

// The TIF logo: shown in the top bar, on the welcome page and in the browser tab.
const LOGO_URL = 'https://files.smartsites.parentsquare.com/4898/TIFLogo_1796262204.jpg';
// The browser-tab icon. Apps Script only accepts a .png (or .ico) here, so this is a round PNG copy
// of the logo (platform/tif-favicon.png), served straight from the public GitHub repo.
const FAVICON_URL = 'https://raw.githubusercontent.com/csgitspace/tif-custom-digital-tools/main/platform/tif-favicon.png';

const DEFAULT_WELCOME = 'Welcome, integrators! Over five short modules, you will build real classroom tools with ' +
  'Google Apps Script and an AI assistant like Gemini. No programming experience needed. Each module takes about ' +
  '15 minutes: watch the video, follow the steps, and finish with a working tool you can show the teachers you ' +
  'support. The next module unlocks when you finish the one before it, and an optional final project lets you ' +
  'design a tool of your own. Ask me a question from any module page, and trade ideas with integrators from ' +
  'other districts on the discussion board.';

const TABS = {
  // bonus = a mini-module participants can do any time: it never locks, never blocks the next module, and isn't required.
  Modules: ['number', 'title', 'summary', 'minutes', 'videoUrl', 'slidesUrl', 'steps', 'lessonFile', 'optional', 'published', 'bonus'],
  People: ['email', 'name', 'firstSeen', 'lastSeen', 'notifyEmail', 'emailUpdates'],
  Progress: ['email', 'module', 'status', 'steps', 'projectUrl', 'startedAt', 'completedAt', 'updatedAt'],
  Questions: ['id', 'module', 'email', 'question', 'askedAt', 'reply', 'repliedAt', 'status'],
  Posts: ['id', 'parentId', 'module', 'email', 'title', 'body', 'createdAt', 'hidden'],
  // link and linkText: an optional button under the announcement (so long web addresses don't break the layout).
  Announcements: ['id', 'title', 'body', 'createdAt', 'link', 'linkText'],
  Settings: ['key', 'value']
};

// number, title, summary, minutes, steps, lessonFile, optional, bonus
const STARTER_MODULES = [
  [1, 'Your First Apps Script App', 'Learn how an Apps Script app is put together, then build a "Tell Me About Yourself" form that saves to your own Google Sheet.', 15, 6, 'Lesson1', false],
  [2, 'A Teacher Dashboard for Your Form', 'Add a private reports page to your Module 1 form that only you can open, with a summary of how students answered.', 15, 6, 'Lesson2', false],
  [3, 'A Classroom Picker Wheel', 'Build a spinning name picker that reads class lists from a Sheet, with a tab for each class.', 15, 6, 'Lesson3', false],
  [4, 'A Custom Unit Timer', 'Build a timer for a classroom interactive panel, themed to a unit of study, with presets you can change from the page.', 15, 7, 'Lesson4', false],
  [5, 'Classroom Scavenger Hunt', 'Build a team scavenger hunt game with a live leaderboard for the interactive panel, and learn to organize a bigger app into several files.', 15, 8, 'Lesson5', false],
  [6, 'Final Project: Build Your Own Classroom Tool', 'Optional capstone. Pick a real problem from a classroom you support, plan a tool to solve it, build it, and share it with integrators from other districts. Work at your own pace over a week or two.', 60, 7, 'Lesson6', true],
  [7, 'Bonus: A Professional HTML Email', "Do this one any time. Have Gemini design a polished email in your district's colors, then open it in Chrome and paste it into Gmail for newsletters, tech tips and announcements.", 10, 6, 'Lesson7', false, true]
];


/* ============ Web app entry point ============ */

function doGet() {
  const page = HtmlService.createTemplateFromFile('Index');
  page.courseTitle = COURSE_TITLE;
  page.schoolName = SCHOOL_NAME;
  page.logoUrl = LOGO_URL;
  const output = page.evaluate()
    .setTitle(COURSE_TITLE)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
  // The TIF logo in the browser tab. If Google ever refuses the image, the page still loads without it.
  try { output.setFaviconUrl(FAVICON_URL); } catch (err) { /* no favicon */ }
  return output;
}

// Lets Index.html pull in Styles.html and Script.html.
function include(name) {
  return HtmlService.createHtmlOutputFromFile(name).getContent();
}


/* ============ One-time setup (runs automatically on first visit) ============ */

function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(TABS).forEach(function (name) {
    let sh = ss.getSheetByName(name);
    if (!sh) sh = ss.insertSheet(name);
    if (sh.getLastRow() === 0) {
      sh.appendRow(TABS[name]);
      sh.setFrozenRows(1);
      sh.getRange(1, 1, 1, TABS[name].length).setFontWeight('bold');
    }
  });

  const modules = ss.getSheetByName('Modules');
  if (modules.getLastRow() === 1) {
    // Only Module 1 starts open. Open the others from the Instructor tab as you finish building them.
    STARTER_MODULES.forEach(function (m) {
      modules.appendRow([m[0], m[1], m[2], m[3], '', '', m[4], m[5], m[6], m[0] === 1, !!m[7]]);
    });
  }

  const settings = ss.getSheetByName('Settings');
  if (settings.getLastRow() === 1) {
    settings.appendRow(['welcomeMessage', DEFAULT_WELCOME]);
    settings.appendRow(['welcomeVideoUrl', '']);
  }

  // Remove the empty "Sheet1" a new spreadsheet starts with.
  const blank = ss.getSheetByName('Sheet1');
  if (blank && blank.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(blank);
}


/* ============ Who is using the app ============ */

// The real Google account, when Google shares it. That happens for the instructor and for anyone
// in the same Google Workspace as the instructor. For everyone else it's blank.
function sessionEmail_() {
  try { return String(Session.getActiveUser().getEmail() || '').toLowerCase(); }
  catch (err) { return ''; }
}

function validEmail_(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Who is calling: the real Google account if we have one, otherwise the email the participant
// signed in with on this browser (sent by the page as `who`). Honor system: we trust the email.
function me_(who) {
  const real = sessionEmail_();
  if (real) return real;
  const email = clean_(who, 120).toLowerCase();
  const known = validEmail_(email) && table_('People').rows.some(function (p) { return p.email === email; });
  if (!known) throw new Error('SIGN_IN: Please sign in with your name and email to continue.');
  return email;
}

// Admin access only ever comes from the real Google account, never from a typed email.
function isAdmin_() {
  return isAdminEmail_(sessionEmail_());
}

function isAdminEmail_(email) {
  if (!email) return false;
  const owner = Session.getEffectiveUser().getEmail().toLowerCase();
  return email === owner || ADMIN_EMAILS.map(function (e) { return e.toLowerCase(); }).indexOf(email) >= 0;
}

function requireAdmin_() {
  if (!isAdmin_()) throw new Error('Only the course instructor can do that.');
  return sessionEmail_();
}

function adminEmails_() {
  return [Session.getEffectiveUser().getEmail()].concat(ADMIN_EMAILS);
}


/* ============ Reading and writing the Sheet ============ */

// Reads a whole tab as a list of objects, e.g. { email: 'pat@district.org', name: 'Pat', _row: 2 }.
function table_(name) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
  if (!sh) throw new Error('The "' + name + '" tab is missing. Run setup() from the Apps Script editor.');
  const values = sh.getDataRange().getValues();
  const headers = values.shift().map(String);
  const rows = values.map(function (r, i) {
    const row = { _row: i + 2 };
    headers.forEach(function (h, j) { row[h] = isDate_(r[j]) ? r[j].toISOString() : r[j]; });
    return row;
  });
  return { sh: sh, headers: headers, rows: rows };
}

function isDate_(value) {
  return Object.prototype.toString.call(value) === '[object Date]' && !isNaN(value.getTime());
}

function append_(t, obj) {
  t.sh.appendRow(t.headers.map(function (h) { return safe_(obj[h]); }));
}

function update_(t, row, changes) {
  const values = t.headers.map(function (h) { return safe_(h in changes ? changes[h] : row[h]); });
  t.sh.getRange(row._row, 1, 1, values.length).setValues([values]);
}

// Text that starts with = + - @ would be treated as a formula, so mark it as plain text.
function safe_(value) {
  if (value === undefined || value === null) return '';
  if (typeof value === 'string' && /^[=+\-@]/.test(value)) return "'" + value;
  return value;
}

function clean_(value, max) {
  return String(value || '').replace(/\r\n/g, '\n').trim().substring(0, max || 2000);
}

function withLock_(fn) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try { return fn(); } finally { lock.releaseLock(); }
}

function now_() { return new Date().toISOString(); }
function newId_() { return Utilities.getUuid().replace(/-/g, '').substring(0, 12); }

function namesByEmail_() {
  const map = {};
  table_('People').rows.forEach(function (p) { map[p.email] = p.name; });
  return map;
}

function nameOf_(names, email) {
  return names[email] || String(email).split('@')[0];
}

function appUrl_(hash) {
  return ScriptApp.getService().getUrl() + (hash ? '#' + hash : '');
}

function notify_(to, subject, body) {
  try {
    if (to && to.length) MailApp.sendEmail({ to: [].concat(to).join(','), subject: subject, body: body });
  } catch (err) { /* email is a nice-to-have; the course still works without it */ }
}


/* ============ Modules ============ */

// The course modules, in order. For a participant, a module is open once you have published it
// (switched on "Open to participants") AND they have completed the module before it.
// Admins can open everything. `progress` is the participant's progress keyed by module number.
function modules_(admin, progress) {
  const yes = function (v) { return v === true || String(v).toUpperCase() === 'TRUE'; };
  const list = table_('Modules').rows
    .filter(function (m) { return m.number !== '' && m.title; })
    .map(function (m) {
      return {
        number: Number(m.number),
        title: String(m.title),
        summary: String(m.summary || ''),
        minutes: Number(m.minutes) || 15,
        published: yes(m.published),
        videoUrl: String(m.videoUrl || ''),
        slidesUrl: String(m.slidesUrl || ''),
        steps: Number(m.steps) || 0,
        lessonFile: String(m.lessonFile || ''),
        optional: yes(m.optional),
        bonus: yes(m.bonus)
      };
    })
    .sort(function (a, b) { return a.number - b.number; });

  // Modules unfold one at a time: each waits for the one before it.
  // A bonus module is open as soon as it's published, and doesn't hold up the module after it.
  let previousDone = true;
  list.forEach(function (m) {
    m.lockedBy = !m.published ? 'notReady' : !previousDone && !m.bonus ? 'previous' : '';
    m.open = admin || !m.lockedBy;
    if (!m.bonus) previousDone = !!(progress && progress[m.number] && progress[m.number].status === 'complete');
  });
  return list;
}

// Brings a Sheet that was set up by an earlier version of the course up to date.
// Each change only happens if it's still needed, so your own edits are never overwritten.
function updateCourseSheet_() {
  // Adds any columns a tab is missing (People: email settings; Announcements: the optional link).
  ['People', 'Announcements'].forEach(function (name) {
    const tab = table_(name);
    const missing = TABS[name].filter(function (h) { return tab.headers.indexOf(h) < 0; });
    if (missing.length) {
      withLock_(function () {
        tab.sh.getRange(1, tab.headers.length + 1, 1, missing.length).setValues([missing]).setFontWeight('bold');
      });
    }
  });

  // December 2026: the lessons are written, so each module gets its step count.
  // Only a count that is still 0 (the starting value) changes; one you set yourself is kept.
  const counts = table_('Modules');
  const noSteps = counts.rows.filter(function (m) {
    const starter = STARTER_MODULES[Number(m.number) - 1];
    return starter && starter[4] && !Number(m.steps);
  });
  if (noSteps.length) {
    withLock_(function () {
      noSteps.forEach(function (m) { update_(counts, m, { steps: STARTER_MODULES[Number(m.number) - 1][4] }); });
    });
  }

  // December 2026: added the "bonus" column and the bonus HTML email mini-module (not open yet).
  let t = table_('Modules');
  const needsBonus = t.headers.indexOf('bonus') < 0;
  const has7 = t.rows.some(function (m) { return Number(m.number) === 7; });
  if (!needsBonus && has7) return;
  withLock_(function () {
    if (needsBonus) {
      t.sh.getRange(1, t.headers.length + 1).setValue('bonus').setFontWeight('bold');
      t = table_('Modules');
    }
    if (!has7) {
      const b = STARTER_MODULES[6];
      append_(t, { number: b[0], title: b[1], summary: b[2], minutes: b[3], videoUrl: '', slidesUrl: '',
                   steps: b[4], lessonFile: b[5], optional: b[6], published: false, bonus: true });
    }
  });
}

function myProgress_(email) {
  const progress = {};
  table_('Progress').rows.forEach(function (p) {
    if (p.email === email) progress[p.module] = progressView_(p);
  });
  return progress;
}

function settings_() {
  const map = { welcomeMessage: DEFAULT_WELCOME, welcomeVideoUrl: '' };
  table_('Settings').rows.forEach(function (s) { if (s.key) map[s.key] = String(s.value); });
  return map;
}

function announcements_() {
  return table_('Announcements').rows
    .sort(function (a, b) { return a.createdAt < b.createdAt ? 1 : -1; })
    .slice(0, 5)
    .map(function (a) {
      return { id: a.id, title: a.title, body: a.body, createdAt: a.createdAt,
               link: String(a.link || ''), linkText: String(a.linkText || '') };
    });
}

function progressView_(p) {
  return {
    status: p.status,
    steps: p.steps ? JSON.parse(p.steps) : [],
    projectUrl: p.projectUrl || '',
    startedAt: p.startedAt || '',
    completedAt: p.completedAt || ''
  };
}


/* ============ API: everyone ============ */
// Every participant function takes `who` first: the email this browser signed in with.

// Everything the home page needs, in one trip. If we don't know who this is yet, the page
// shows the welcome page with the sign-in form.
function getBootstrap(who) {
  // First visit after deploying: create the tabs automatically (same as running setup()).
  if (!SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Settings')) withLock_(setup);
  updateCourseSheet_();

  const settings = settings_();
  const course = { title: COURSE_TITLE, school: SCHOOL_NAME, instructor: INSTRUCTOR_NAME, logoUrl: LOGO_URL };
  const welcome = { message: settings.welcomeMessage, videoUrl: settings.welcomeVideoUrl };

  const real = sessionEmail_();
  let email = real;
  if (!email) {
    try { email = me_(who); } catch (err) { email = ''; }
  }
  if (!email) {
    return { needsSignIn: true, course: course, welcome: welcome, modules: modules_(false, {}),
             me: { email: '', name: '', isAdmin: false, emailUpdates: true, signedInByEmail: true },
             progress: {}, announcements: [], openQuestions: 0 };
  }

  const admin = isAdmin_();
  const person = withLock_(function () {
    const people = table_('People');
    const row = people.rows.filter(function (p) { return p.email === email; })[0];
    if (row) { update_(people, row, { lastSeen: now_() }); return row; }
    // Only real Google accounts (like the instructor's) get here without signing in first.
    const fresh = { email: email, name: '', firstSeen: now_(), lastSeen: now_(), notifyEmail: email, emailUpdates: true };
    append_(people, fresh);
    return fresh;
  });

  const progress = myProgress_(email);
  return {
    me: { email: email, name: person.name || '', isAdmin: admin, emailUpdates: wantsUpdates_(person),
          signedInByEmail: !real },
    course: course,
    welcome: welcome,
    modules: modules_(admin, progress),
    progress: progress,
    announcements: announcements_(),
    openQuestions: admin ? table_('Questions').rows.filter(function (q) { return q.status === 'open'; }).length : 0
  };
}

// Sign-in from the welcome page: name and email, honor system. Signing in with an email that's
// already here picks up that person's progress (so it works on a new computer too).
function signIn(name, email, emailUpdates) {
  const cleanName = clean_(name, 60);
  const cleanEmail = sessionEmail_() || clean_(email, 120).toLowerCase();
  if (!cleanName) throw new Error('Please enter your name.');
  if (!validEmail_(cleanEmail)) throw new Error('Please enter a valid email address.');
  withLock_(function () {
    const people = table_('People');
    const row = people.rows.filter(function (p) { return p.email === cleanEmail; })[0];
    const changes = { name: cleanName, notifyEmail: cleanEmail, emailUpdates: emailUpdates !== false, lastSeen: now_() };
    if (row) update_(people, row, changes);
    else append_(people, Object.assign({ email: cleanEmail, firstSeen: now_() }, changes));
  });
  return cleanEmail;
}

// Saves changes to your name and email preference (from the welcome page).
function saveMyProfile(who, name, emailUpdates) {
  const email = me_(who);
  const cleanName = clean_(name, 60);
  if (!cleanName) throw new Error('Please enter your name.');
  const changes = { name: cleanName, notifyEmail: email, emailUpdates: emailUpdates !== false };
  withLock_(function () {
    const people = table_('People');
    const row = people.rows.filter(function (p) { return p.email === email; })[0];
    if (row) update_(people, row, changes);
    else append_(people, Object.assign({ email: email, firstSeen: now_(), lastSeen: now_() }, changes));
  });
  return { name: cleanName, emailUpdates: changes.emailUpdates };
}

// Blank means they still get updates.
function wantsUpdates_(person) {
  return !(person.emailUpdates === false || String(person.emailUpdates).toUpperCase() === 'FALSE');
}

// Where to send someone course email.
function contactEmail_(person) {
  return person.notifyEmail || person.email;
}

function contactFor_(email) {
  const person = table_('People').rows.filter(function (p) { return p.email === email; })[0];
  return person ? contactEmail_(person) : email;
}

// Opens a module: its content, your progress, and your questions about it.
function getModule(who, number) {
  const email = me_(who);
  const admin = isAdmin_();
  const module = modules_(admin, myProgress_(email)).filter(function (m) { return m.number === Number(number); })[0];
  if (!module) throw new Error('That module does not exist.');
  if (module.lockedBy === 'notReady' && !admin) {
    throw new Error('This module is coming soon. ' + INSTRUCTOR_NAME + ' will post an announcement when it opens.');
  }
  if (module.lockedBy === 'previous' && !admin) {
    throw new Error('Finish Module ' + (module.number - 1) + ' first. This module unlocks when you mark it complete.');
  }

  let lessonHtml = '';
  if (module.lessonFile) {
    try { lessonHtml = HtmlService.createHtmlOutputFromFile(module.lessonFile).getContent(); }
    catch (err) { lessonHtml = ''; }
  }

  // Opening a module for the first time counts as starting it.
  const progress = withLock_(function () {
    const t = table_('Progress');
    const row = t.rows.filter(function (p) { return p.email === email && Number(p.module) === module.number; })[0];
    if (row) return progressView_(row);
    const fresh = { email: email, module: module.number, status: 'started', steps: '[]', projectUrl: '',
                    startedAt: now_(), completedAt: '', updatedAt: now_() };
    append_(t, fresh);
    return progressView_(fresh);
  });

  return {
    module: module,
    lessonHtml: lessonHtml,
    progress: progress,
    questions: myQuestions_(email).filter(function (q) { return q.module === module.number; })
  };
}

// Saves which lesson steps are ticked off.
function saveSteps(who, number, steps) {
  const email = me_(who);
  const list = (steps || []).map(String).filter(function (s) { return /^[\w-]{1,20}$/.test(s); }).slice(0, 50);
  return upsertProgress_(email, Number(number), { steps: JSON.stringify(list) });
}

function setModuleComplete(who, number, complete, projectUrl) {
  const email = me_(who);
  const url = clean_(projectUrl, 500);
  if (url && !/^https:\/\//.test(url)) throw new Error('The project link should start with https://');
  return upsertProgress_(email, Number(number), complete
    ? { status: 'complete', completedAt: now_(), projectUrl: url }
    : { status: 'started', completedAt: '' });
}

function upsertProgress_(email, number, changes) {
  return withLock_(function () {
    const t = table_('Progress');
    const row = t.rows.filter(function (p) { return p.email === email && Number(p.module) === number; })[0];
    changes.updatedAt = now_();
    if (row) {
      update_(t, row, changes);
      return progressView_(Object.assign({}, row, changes));
    }
    const fresh = Object.assign({ email: email, module: number, status: 'started', steps: '[]', projectUrl: '',
                                  startedAt: now_(), completedAt: '' }, changes);
    append_(t, fresh);
    return progressView_(fresh);
  });
}


/* ============ API: questions for the instructor ============ */

function askQuestion(who, number, text) {
  const email = me_(who);
  const question = clean_(text, 2000);
  if (!question) throw new Error('Please type your question.');
  const names = namesByEmail_();
  withLock_(function () {
    append_(table_('Questions'), { id: newId_(), module: Number(number) || '', email: email, question: question,
                                   askedAt: now_(), reply: '', repliedAt: '', status: 'open' });
  });
  notify_(adminEmails_(), 'Course question from ' + nameOf_(names, email),
    nameOf_(names, email) + ' (' + email + ') asked a question' + (number ? ' about Module ' + number : '') + ':\n\n' +
    question + '\n\nReply here: ' + appUrl_('admin/questions'));
  return myQuestions_(email);
}

function getMyQuestions(who) {
  return myQuestions_(me_(who));
}

function myQuestions_(email) {
  return table_('Questions').rows
    .filter(function (q) { return q.email === email; })
    .map(function (q) {
      return { id: q.id, module: Number(q.module) || 0, question: q.question, askedAt: q.askedAt,
               reply: q.reply, repliedAt: q.repliedAt, status: q.status };
    })
    .sort(function (a, b) { return a.askedAt < b.askedAt ? 1 : -1; });
}


/* ============ API: discussion board ============ */

function listThreads(who) {
  me_(who);
  const admin = isAdmin_();
  const names = namesByEmail_();
  const posts = table_('Posts').rows.filter(function (p) { return p.hidden !== true && p.hidden !== 'TRUE'; });
  const threads = posts.filter(function (p) { return !p.parentId; });
  return threads.map(function (t) {
    const replies = posts.filter(function (p) { return p.parentId === t.id; });
    const last = replies.reduce(function (latest, r) { return r.createdAt > latest ? r.createdAt : latest; }, t.createdAt);
    return {
      id: t.id, title: t.title, module: Number(t.module) || 0, author: nameOf_(names, t.email),
      createdAt: t.createdAt, replies: replies.length, lastActivity: last,
      preview: String(t.body).substring(0, 160), canHide: admin
    };
  }).sort(function (a, b) { return a.lastActivity < b.lastActivity ? 1 : -1; });
}

function getThread(who, id) {
  const email = me_(who);
  const admin = isAdmin_();
  const names = namesByEmail_();
  const posts = table_('Posts').rows.filter(function (p) { return p.hidden !== true && p.hidden !== 'TRUE'; });
  const thread = posts.filter(function (p) { return p.id === id && !p.parentId; })[0];
  if (!thread) throw new Error('That discussion was not found. It may have been removed.');
  const view = function (p) {
    return { id: p.id, title: p.title, body: p.body, module: Number(p.module) || 0, createdAt: p.createdAt,
             author: nameOf_(names, p.email), mine: p.email === email, canHide: admin };
  };
  return {
    thread: view(thread),
    replies: posts.filter(function (p) { return p.parentId === id; })
      .sort(function (a, b) { return a.createdAt > b.createdAt ? 1 : -1; })
      .map(view)
  };
}

function createThread(who, title, body, number) {
  const email = me_(who);
  const cleanTitle = clean_(title, 120);
  const cleanBody = clean_(body, 4000);
  if (!cleanTitle || !cleanBody) throw new Error('Please add a title and a message.');
  const id = newId_();
  withLock_(function () {
    append_(table_('Posts'), { id: id, parentId: '', module: Number(number) || '', email: email,
                               title: cleanTitle, body: cleanBody, createdAt: now_(), hidden: false });
  });
  return id;
}

function replyToThread(who, threadId, body) {
  const email = me_(who);
  const cleanBody = clean_(body, 4000);
  if (!cleanBody) throw new Error('Please type a reply.');
  withLock_(function () {
    const t = table_('Posts');
    const thread = t.rows.filter(function (p) { return p.id === threadId && !p.parentId; })[0];
    if (!thread) throw new Error('That discussion was not found.');
    append_(t, { id: newId_(), parentId: threadId, module: thread.module, email: email,
                 title: '', body: cleanBody, createdAt: now_(), hidden: false });
  });
  return getThread(who, threadId);
}


/* ============ API: instructor only ============ */

function getAdminData() {
  requireAdmin_();
  const names = namesByEmail_();
  const people = table_('People').rows.map(function (p) {
    return { email: p.email, name: nameOf_(names, p.email), firstSeen: p.firstSeen, lastSeen: p.lastSeen,
             isAdmin: isAdminEmail_(p.email), contactEmail: contactEmail_(p), emailUpdates: wantsUpdates_(p) };
  }).sort(function (a, b) { return String(a.name).localeCompare(String(b.name)); });

  const progress = table_('Progress').rows.map(function (p) {
    return Object.assign({ email: p.email, module: Number(p.module) }, progressView_(p));
  });

  const questions = table_('Questions').rows.map(function (q) {
    return { id: q.id, module: Number(q.module) || 0, author: nameOf_(names, q.email), email: q.email,
             question: q.question, askedAt: q.askedAt, reply: q.reply, repliedAt: q.repliedAt, status: q.status };
  }).sort(function (a, b) {
    if (a.status !== b.status) return a.status === 'open' ? -1 : 1;
    return a.askedAt < b.askedAt ? 1 : -1;
  });

  const settings = settings_();
  return { people: people, progress: progress, questions: questions, modules: modules_(true),
           welcome: { message: settings.welcomeMessage, videoUrl: settings.welcomeVideoUrl },
           sheetUrl: SpreadsheetApp.getActiveSpreadsheet().getUrl() };
}

// Saves a module's title, summary, video link, slides link and open/closed switch from the Instructor tab.
function updateModule(number, fields) {
  requireAdmin_();
  const title = clean_(fields.title, 120);
  const summary = clean_(fields.summary, 600);
  if (!title) throw new Error('Please give the module a title.');
  const videoUrl = checkUrl_(fields.videoUrl, 'video');
  const slidesUrl = checkUrl_(fields.slidesUrl, 'slides');
  const published = fields.published === true;
  const wasPublished = withLock_(function () {
    const t = table_('Modules');
    const row = t.rows.filter(function (m) { return Number(m.number) === Number(number); })[0];
    if (!row) throw new Error('That module does not exist.');
    update_(t, row, { title: title, summary: summary, videoUrl: videoUrl, slidesUrl: slidesUrl, published: published });
    return row.published === true || String(row.published).toUpperCase() === 'TRUE';
  });

  // Just opened it, and asked to tell everyone? Post an announcement (and email it, if chosen).
  if (published && !wasPublished && fields.announce) {
    postAnnouncement('Module ' + number + ' is open: ' + title,
      summary + '\n\nFinish the module before it and you can start this one right away.', !!fields.emailAnnouncement);
  }
  return getAdminData();
}

// Saves the welcome page's message and video from the Instructor tab.
function updateWelcome(message, videoUrl) {
  requireAdmin_();
  const values = { welcomeMessage: clean_(message, 3000) || DEFAULT_WELCOME, welcomeVideoUrl: checkUrl_(videoUrl, 'video') };
  withLock_(function () {
    const t = table_('Settings');
    Object.keys(values).forEach(function (key) {
      const row = t.rows.filter(function (s) { return s.key === key; })[0];
      if (row) update_(t, row, { value: values[key] });
      else append_(t, { key: key, value: values[key] });
    });
  });
  return getAdminData();
}

function checkUrl_(value, label) {
  const url = clean_(value, 500);
  if (url && !/^https:\/\//.test(url)) throw new Error('The ' + label + ' link should start with https://');
  return url;
}

function answerQuestion(id, replyText) {
  requireAdmin_();
  const reply = clean_(replyText, 4000);
  if (!reply) throw new Error('Please type a reply.');
  const q = withLock_(function () {
    const t = table_('Questions');
    const row = t.rows.filter(function (r) { return r.id === id; })[0];
    if (!row) throw new Error('That question was not found.');
    update_(t, row, { reply: reply, repliedAt: now_(), status: 'answered' });
    return row;
  });
  notify_(contactFor_(q.email), INSTRUCTOR_NAME + ' answered your course question',
    'You asked:\n' + q.question + '\n\n' + INSTRUCTOR_NAME + ' replied:\n' + reply +
    '\n\nOpen the course: ' + appUrl_(q.module ? 'module/' + q.module : 'questions'));
  return getAdminData();
}

// Posts an announcement on everyone's home page and, if asked, emails it to everyone who opted in.
// link (optional) shows as a button under the message; linkText is the button's words.
function postAnnouncement(title, body, sendEmail, link, linkText) {
  requireAdmin_();
  const cleanTitle = clean_(title, 120);
  const cleanBody = clean_(body, 2000);
  const cleanLink = String(link || '').trim().substring(0, 2000);
  const cleanLinkText = clean_(linkText, 60);
  if (!cleanTitle) throw new Error('Please add a title.');
  if (cleanLink && !/^https?:\/\/\S+$/i.test(cleanLink)) throw new Error('The link must be a web address starting with https://');
  withLock_(function () {
    append_(table_('Announcements'), { id: newId_(), title: cleanTitle, body: cleanBody, createdAt: now_(),
                                       link: cleanLink, linkText: cleanLink ? cleanLinkText : '' });
  });
  const emailBody = cleanBody + (cleanLink ? (cleanBody ? '\n\n' : '') + (cleanLinkText || 'Link') + ': ' + cleanLink : '');
  const emailed = sendEmail ? emailParticipants_(cleanTitle, emailBody) : 0;
  return { announcements: announcements_(), emailed: emailed };
}

// Emails everyone who asked for course updates. Addresses go in BCC so participants can't see each other's.
function emailParticipants_(subject, body) {
  const seen = {};
  const list = table_('People').rows
    .filter(wantsUpdates_)
    .map(contactEmail_)
    .filter(function (e) { return e && !seen[e] && (seen[e] = true); });
  if (!list.length) return 0;
  if (MailApp.getRemainingDailyQuota() < list.length) {
    throw new Error('The announcement was posted, but today\'s email limit is too low to reach everyone. ' +
                    'Use "Copy emails" on the Progress tab to send it from Gmail instead.');
  }
  const text = (body ? body + '\n\n' : '') + 'Open the course: ' + appUrl_('home') +
    '\n\nYou are getting this because you signed up for ' + COURSE_TITLE + ' updates. ' +
    'To stop, open the course, go to Home › Course welcome, and uncheck the email box.';
  for (let i = 0; i < list.length; i += 50) {
    MailApp.sendEmail({ to: Session.getEffectiveUser().getEmail(), bcc: list.slice(i, i + 50).join(','),
                        subject: '[' + COURSE_TITLE + '] ' + subject, body: text, name: INSTRUCTOR_NAME });
  }
  return list.length;
}

function deleteAnnouncement(id) {
  requireAdmin_();
  withLock_(function () {
    const t = table_('Announcements');
    const row = t.rows.filter(function (a) { return a.id === id; })[0];
    if (row) t.sh.deleteRow(row._row);
  });
  return announcements_();
}

function hidePost(id) {
  requireAdmin_();
  withLock_(function () {
    const t = table_('Posts');
    const row = t.rows.filter(function (p) { return p.id === id; })[0];
    if (row) update_(t, row, { hidden: true });
  });
  return true;
}


/* ============ Daily discussion digest (for the instructor) ============ */

// Emails you a summary of new discussion board posts since the last digest, if there are any.
// Runs once a day from a time-driven trigger. To turn it on: in the Apps Script editor, click
// Triggers (the clock icon) › Add Trigger › choose sendDiscussionDigest, "Time-driven",
// "Day timer", and a time like 7am to 8am › Save. Your own posts are left out.
function sendDiscussionDigest() {
  const props = PropertiesService.getScriptProperties();
  const now = new Date();
  const since = new Date(props.getProperty('digestSentAt') || now.getTime() - 24 * 60 * 60 * 1000);
  const admins = adminEmails_().map(function (e) { return String(e).toLowerCase(); });

  const posts = table_('Posts').rows.filter(function (p) { return p.id && p.hidden !== true && String(p.hidden).toUpperCase() !== 'TRUE'; });
  const titles = {};
  posts.forEach(function (p) { if (!p.parentId) titles[p.id] = p.title; });
  const fresh = posts.filter(function (p) {
    const t = new Date(p.createdAt).getTime();
    return t > since.getTime() && t <= now.getTime() && admins.indexOf(String(p.email).toLowerCase()) < 0;
  });
  props.setProperty('digestSentAt', now.toISOString());
  if (!fresh.length) return 0;   // a quiet day: no email

  const names = namesByEmail_();
  const short = function (text, n) { text = String(text || '').replace(/\s+/g, ' ').trim(); return text.length > n ? text.substring(0, n - 1) + '…' : text; };
  const threads = fresh.filter(function (p) { return !p.parentId; });
  const replies = fresh.filter(function (p) { return p.parentId; });
  const lines = [];
  if (threads.length) {
    lines.push('NEW THREADS (' + threads.length + ')');
    threads.forEach(function (p) {
      lines.push('• "' + p.title + '" by ' + nameOf_(names, p.email) + (p.module ? ' (Module ' + p.module + ')' : ''),
                 '  ' + short(p.body, 200), '  ' + appUrl_('thread/' + p.id), '');
    });
  }
  if (replies.length) {
    lines.push('REPLIES (' + replies.length + ')');
    replies.forEach(function (p) {
      lines.push('• ' + nameOf_(names, p.email) + ' replied to "' + (titles[p.parentId] || 'a thread') + '"',
                 '  ' + short(p.body, 160), '  ' + appUrl_('thread/' + p.parentId), '');
    });
  }
  const count = function (n, one, many) { return n + ' ' + (n === 1 ? one : many); };
  const summary = [threads.length ? count(threads.length, 'new thread', 'new threads') : '', replies.length ? count(replies.length, 'reply', 'replies') : '']
    .filter(String).join(', ');
  notify_(adminEmails_(), '[' + COURSE_TITLE + '] Discussion board: ' + summary,
    'Here’s what’s new on the discussion board since ' +
    Utilities.formatDate(since, Session.getScriptTimeZone(), 'EEE, MMM d \'at\' h:mm a') + ':\n\n' +
    lines.join('\n') + '\nOpen the discussion board: ' + appUrl_('discussion') +
    '\n\nThis daily digest is sent only on days with new posts.');
  return fresh.length;
}
