/**
 * Module 6: Build Your Own Classroom Tool (optional final project), copied from module-06-final-project/deck.
 * Run buildModule6Deck. The shared building blocks are in Common.gs.
 */

function buildModule6Deck() {
  return makeDeck_('Module 6: Build Your Own Classroom Tool', 'Module 6 · Build Your Own Classroom Tool',
    [m6Cover_, m6Toolbox_, m6Problem_, m6Ideas_, m6Brief_, m6Fit_, m6SmallFirst_, m6Prompt_, m6Test_, m6Share_, m6Finish_]);
}

function m6Cover_(s) {
  background_(s, C.dark);
  shape_(s, SlidesApp.ShapeType.ELLIPSE, 128, 128, 120, 120, C.card);
  try { s.insertImage(LOGO_URL, 143 * P, 143 * P, 90 * P, 90 * P); } catch (e) { /* the logo is optional */ }
  text_(s, 'CREATING YOUR OWN CUSTOM DIGITAL TOOLS', 280, 164, 1300, 50, { size: 24, bold: true, color: C.lav });
  text_(s, 'Module 6 · Final project', 128, 480, 600, 60, { size: 32, color: C.pale, middle: true });
  pill_(s, 'Optional', 560, 484, 180, 52, C.lav, C.dark, null, 24);
  text_(s, 'Build Your Own Classroom Tool', 128, 560, 1664, 160, { size: 110, bold: true, font: F.display, color: C.bg });
  text_(s, 'Pick a real problem in your classroom, plan a tool to solve it, build it with Gemini, and share it with your colleagues.',
        128, 740, 1500, 110, { size: 32, color: C.paler });
  text_(s, 'Erie 1 BOCES TIF · At your own pace, over a week or two', 128, 940, 1400, 40, { size: 24, color: C.pale });
  notes_(s, "You've finished the course. This last module is optional and open-ended: your idea, your classroom. There's no single right answer, and you can take as long as you need.");
}

function m6Toolbox_(s) {
  page_(s, 'YOUR TOOLBOX', 'You already know how to build these parts');
  [['Module 1', 'A form that saves to a Sheet'], ['Module 2', 'A private page only you can open'],
   ['Module 3', 'Lists from tabs, and things that move'], ['Module 4', 'Settings you can save from the page'],
   ['Module 5', 'Many files, secrets and live updates'], ['Module 6', 'Put them together your way']
  ].forEach(function (c, i) {
    const x = 128 + (i % 3) * 565, y = 320 + Math.floor(i / 3) * 250;
    const last = i === 5;
    shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, x, y, 533, 220, last ? C.main : C.card, last ? null : C.line);
    text_(s, c[0], x + 36, y + 30, 461, 50, { size: 28, bold: true, font: F.mono, color: last ? C.lav : C.main });
    text_(s, c[1], x + 36, y + 90, 461, 110, { size: 32, bold: true, color: last ? C.bg : C.ink });
  });
  notes_(s, 'Almost any classroom tool is a mix of these pieces. A hall pass log is Module 1 plus Module 2. A vocabulary game is Module 3 plus Module 5. Your idea probably is too.');
}

function m6Problem_(s) {
  page_(s, 'STEP 1', 'Start with a problem, not an app.', { bg: C.tint, eyebrow: C.dark, footer: C.body });
  ['What do I still do on paper every week?', 'What do students ask me over and over?', 'What am I keeping track of in my head?']
    .forEach(function (q, i) {
      const x = 128 + i * 565;
      shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, x, 360, 533, 380, C.card);
      text_(s, '?', x + 40, 390, 100, 90, { size: 72, bold: true, font: F.display, color: C.main });
      text_(s, q, x + 40, 500, 453, 210, { size: 44, bold: true, font: F.display, color: C.ink, line: 105 });
    });
  notes_(s, 'The best tools come from small, annoying, repeated tasks. Spend a few days noticing them before you pick one. Write down three, then choose the one that would save you the most time or help students the most.');
}

function m6Ideas_(s) {
  page_(s, 'NEED A SPARK?', 'Ideas other teachers might build');
  grid_(s, 128, 300, [1100, 564], 58, [
    ['Idea', 'Builds on'],
    ['Hall pass log', 'Modules 1 + 2'],
    ['Classroom library checkout', 'Modules 1 + 4'],
    ['Reading log with streaks', 'Modules 1 + 2'],
    ['Lab station rotation', 'Modules 3 + 4'],
    ['Vocabulary flashcard game', 'Modules 3 + 5'],
    ['Exit tickets with a class summary', 'Modules 1 + 2'],
    ['Seating chart shuffler', 'Module 3'],
    ['Review quiz with a live scoreboard', 'Modules 4 + 5']
  ]);
  notes_(s, 'These are starting points, not assignments. Each one shows which modules it builds on. Your own idea is always better than one from this list, because you know exactly what your classroom needs.');
}

function m6Brief_(s) {
  page_(s, 'STEP 2', 'Plan it with five questions');
  grid_(s, 128, 320, [560, 1104], 82, [
    ['Question', 'Example: a hall pass log'],
    ['Who uses it?', 'Students leaving the room, and me'],
    ['What do they do?', 'Tap “Sign out,” then “I’m back”'],
    ['What gets saved?', 'Name, destination, time out, time back'],
    ['Who can open it?', 'Anyone in the district; the log is teacher-only'],
    ['Smallest useful version?', 'Sign out and back in. Reports later.']
  ]);
  notes_(s, 'Write your answers before you open Gemini. They become your prompt. "What gets saved" becomes your Sheet\'s columns. Post your plan on the discussion board if you\'d like feedback before you build.');
}

function m6Fit_(s) {
  page_(s, 'STEP 3', 'Check that it’s a good fit');
  ['It stays inside Google, with no outside websites or services', 'Access is the smallest group that needs it',
   'No real student information goes into Gemini', 'The first version could be built in an afternoon']
    .forEach(function (t, i) {
      text_(s, '✓', 128, 320 + i * 80, 70, 70, { size: 40, bold: true, color: C.main });
      text_(s, t, 210, 320 + i * 80, 1580, 70, { size: 36, color: C.ink });
    });
  shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, 128, 680, 1664, 120, '#fff6e0', '#e8c977');
  text_(s, 'Grades, health, IEP or 504, or discipline information? Talk with Chris before you build.',
        168, 680, 1584, 120, { size: 32, bold: true, color: '#5c4300', middle: true });
  notes_(s, "Staying inside Google Workspace is what keeps this simple and covered by our existing agreement. Sensitive records need extra care, so check in first. Usually there's a way to do it safely.");
}

function m6SmallFirst_(s) {
  page_(s, 'STEP 4', 'Build the smallest useful version first');
  [['VERSION 1', 'It works', 'The one main action, saved to the Sheet', C.main, C.bg, C.paler],
   ['VERSION 2', 'It’s nice', 'District style, clearer screens, friendly messages', C.tint, C.ink, C.body],
   ['VERSION 3', 'Extras', 'Reports, settings, sounds, a teacher page', C.card, C.ink, C.body]
  ].forEach(function (c, i) {
    const x = 128 + i * 565;
    shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, x, 320, 533, 400, c[3], i === 2 ? C.line : null);
    text_(s, c[0], x + 40, 356, 453, 40, { size: 24, bold: true, color: i === 0 ? C.lav : C.main });
    text_(s, c[1], x + 40, 410, 453, 80, { size: 56, bold: true, font: F.display, color: c[4] });
    text_(s, c[2], x + 40, 510, 453, 180, { size: 32, color: c[5] });
  });
  text_(s, 'Test and deploy a new version after each step. Keep a copy of working code in a Google Doc before each big change.',
        128, 770, 1664, 110, { size: 32, color: C.body });
  notes_(s, "This is the two-pass habit from Module 4, stretched to three. A small tool that works is worth more than a big one that's half-finished.");
}

function m6Prompt_(s) {
  promptSlide_(s, 'STEP 5', 'Turn your plan into a prompt', 'Prompt template (on the course site)',
    ['Build a Google Apps Script web app attached to my Google Sheet. Who uses it: [ ]  What they do: [ ]  What gets saved: [ ]  Who can open it: [ ]',
     'Start with only this: [ ]. I’ll ask for more later. Give me each file in its own block with its exact name.'],
    ['Your five answers fill the blanks', 'That’s why you planned first.'],
    ['Add the Brand Kit prompt', 'So it looks like your district from version 1.']);
  notes_(s, 'For a bigger idea, also tell Gemini which files to use, like Module 5. If Gemini asks you questions back, answer them. That usually means a better result.');
}

function m6Test_(s) {
  page_(s, 'STEP 6', 'Test it with real people');
  [['🙋', 'You', 'Try every button, and type wrong answers on purpose.'],
   ['🧑‍🏫', 'A colleague', 'Can they use it without you explaining anything?'],
   ['🎒', 'A few students', 'Watch where they get stuck. That’s your next fix.']
  ].forEach(function (c, i) {
    const x = 128 + i * 565;
    shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, x, 330, 533, 420, C.card, C.line);
    text_(s, c[0], x + 40, 360, 120, 80, { size: 56, color: C.main });
    text_(s, c[1], x + 40, 450, 453, 70, { size: 44, bold: true, font: F.display, color: C.ink });
    text_(s, c[2], x + 40, 530, 453, 190, { size: 32, color: C.body });
  });
  text_(s, 'Fix, deploy a new version, and try again. Two or three rounds is normal.', 128, 800, 1664, 60, { size: 32, color: C.body });
  notes_(s, "Watching someone use your tool without help is the fastest way to find what's confusing. Write down where they pause, then describe it to Gemini.");
}

function m6Share_(s) {
  page_(s, 'STEP 7', 'Share what you built');
  shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, 128, 320, 880, 520, C.card, C.line);
  text_(s, 'On the discussion board', 168, 356, 800, 64, { size: 44, bold: true, font: F.display, color: C.ink });
  text_(s, '•  The problem it solves\n•  Who uses it\n•  A screenshot\n•  What you’d add next', 168, 440, 800, 360, { size: 36, color: C.body, line: 150 });
  shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, 1056, 320, 736, 245, C.tint, C.lav);
  text_(s, 'Mark Module 6 complete', 1096, 350, 656, 60, { size: 36, bold: true, color: C.dark });
  text_(s, 'Paste your project link so Chris can see it.', 1096, 420, 656, 120, { size: 30, color: C.body });
  shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, 1056, 595, 736, 245, C.card, C.line);
  text_(s, 'Try a colleague’s tool', 1096, 625, 656, 60, { size: 36, bold: true, color: C.ink });
  text_(s, 'Reply with one thing you liked and one idea.', 1096, 695, 656, 120, { size: 30, color: C.body });
  notes_(s, 'Sharing is how a good idea in one classroom spreads to ten. Use screenshots, not real student data, in your post.');
}

function m6Finish_(s) {
  background_(s, C.dark);
  text_(s, 'Thank you for building with us.', 128, 300, 1664, 300, { size: 110, bold: true, font: F.display, color: C.bg });
  text_(s, 'Keep going: your next idea, a colleague’s project, or a question for Chris. The course stays open.',
        128, 660, 1500, 120, { size: 36, color: C.paler });
  text_(s, footer_, 128, 990, 1664, 40, { size: 24, color: C.pale });
  notes_(s, 'That\'s the end of the course. Everything stays available: the modules, the Brand Kit, the discussion board, and Ask Chris. Thank you for taking the time to build something for your students.');
}
