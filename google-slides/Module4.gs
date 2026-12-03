/**
 * Module 4: A Custom Unit Timer, copied from module-04-unit-timer/deck.
 * Run buildModule4Deck. The shared building blocks are in Common.gs.
 */

function buildModule4Deck() {
  return makeDeck_('Module 4: A Custom Unit Timer', 'Module 4 · A Custom Unit Timer',
    [m4Cover_, m4Build_, m4Settings_, m4TwoWay_, m4Passes_, m4Prompt1_, m4Prompt2_, m4Details_, m4Troubleshoot_, m4Done_]);
}

// The sample unit's green, used on the "What you'll build" slide.
const GREEN = { bg: '#2E6B4F', ink: '#F7FBF8', soft: '#DDEFE4' };

function m4Cover_(s) {
  background_(s, C.dark);
  shape_(s, SlidesApp.ShapeType.ELLIPSE, 128, 128, 120, 120, C.card);
  try { s.insertImage(LOGO_URL, 143 * P, 143 * P, 90 * P, 90 * P); } catch (e) { /* the logo is optional */ }
  text_(s, 'CREATING YOUR OWN CUSTOM DIGITAL TOOLS', 280, 164, 1300, 50, { size: 24, bold: true, color: C.lav });
  text_(s, 'Module 4', 128, 500, 800, 50, { size: 32, color: C.pale });
  text_(s, 'A Custom Unit Timer', 128, 560, 1664, 160, { size: 120, bold: true, font: F.display, color: C.bg });
  text_(s, 'Build a timer for your interactive panel, themed to the unit you’re teaching, with presets you can change from the page.',
        128, 740, 1500, 110, { size: 32, color: C.paler });
  text_(s, 'Erie 1 BOCES TIF · About 15 minutes', 128, 940, 1200, 40, { size: 24, color: C.pale });
  notes_(s, 'This is the most complex build so far. The new skill is building in two passes: get it working, then add to it.');
}

function m4Build_(s) {
  page_(s, 'WHAT YOU’LL BUILD', 'A timer that matches your unit');
  shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, 128, 330, 960, 560, GREEN.bg);
  text_(s, 'UNIT 3 · ECOSYSTEMS', 128, 380, 960, 40, { size: 24, bold: true, color: GREEN.soft, center: true });
  text_(s, '04:59', 128, 440, 960, 160, { size: 120, bold: true, font: F.mono, color: GREEN.ink, center: true });
  text_(s, 'Lab time', 128, 620, 960, 50, { size: 32, bold: true, color: GREEN.ink, center: true });
  pill_(s, 'Warm-up · 5', 260, 740, 220, 60, GREEN.ink, GREEN.bg, null, 24);
  pill_(s, 'Lab · 20', 492, 740, 180, 60, null, GREEN.ink, GREEN.ink, 24);
  pill_(s, 'Exit ticket · 3', 684, 740, 260, 60, null, GREEN.ink, GREEN.ink, 24);
  text_(s, '•  Your unit’s title and color\n•  Your own presets\n•  Readable from the back row\n•  A chime when time is up',
        1144, 340, 648, 300, { size: 32, color: C.ink, line: 150 });
  text_(s, 'Sample screen', 1144, 660, 600, 40, { size: 24, color: C.grey });
  notes_(s, "Generic timers work, but this one is yours: it shows the unit you're teaching, uses that unit's color, and has buttons for the activities you actually do.");
}

function m4Settings_(s) {
  page_(s, 'NEW IDEA 1', 'Your Sheet is the settings panel');
  text_(s, 'Settings tab', 128, 330, 800, 40, { size: 24, bold: true, color: C.grey });
  grid_(s, 128, 380, [368, 448], 84, [
    ['Setting', 'Value'], ['Unit title', 'Unit 3: Ecosystems'], ['Theme color', '#2E6B4F'], ['Sound', 'Chime']
  ]);
  text_(s, 'Presets tab', 976, 330, 800, 40, { size: 24, bold: true, color: C.grey });
  grid_(s, 976, 380, [490, 326], 84, [
    ['Name', 'Minutes'], ['Warm-up', '5'], ['Lab', '20'], ['Exit ticket', '3']
  ]);
  text_(s, 'Next unit? Change the Sheet, not the code.', 128, 780, 1664, 70, { size: 44, color: C.dark });
  notes_(s, 'Anything you might want to change later goes in the Sheet: the unit title, the color, the presets. Then you never have to touch the code to switch units.');
}

function m4TwoWay_(s) {
  page_(s, 'NEW IDEA 2', 'Read and save, both ways');
  [[340, 'When it opens', C.grey, ['Sheet', 'Code.gs', 'Timer page'], C.card, C.line, '#7FB2DA'],
   [480, 'When you edit', C.main, ['Timer page', 'Code.gs', 'Sheet'], C.tint, C.lav, C.main]
  ].forEach(function (r) {
    const y = r[0];
    text_(s, r[1], 128, y, 360, 90, { size: 32, bold: true, color: r[2], middle: true });
    r[3].forEach(function (label, i) {
      const x = 512 + i * 464;
      pill_(s, label, x, y, 352, 90, r[4], C.ink, r[5]);
      if (i < 2) shape_(s, SlidesApp.ShapeType.RIGHT_ARROW, x + 376, y + 27, 64, 36, r[6]);
    });
  });
  text_(s, 'A small settings panel on the timer page lets you add or change a preset without opening the Sheet. Code.gs saves it for next time.',
        128, 640, 1664, 110, { size: 32, color: C.body });
  notes_(s, 'Module 1 wrote to the Sheet. Module 2 read from it. This app does both. That two-way pattern is behind most useful classroom tools.');
}

function m4Passes_(s) {
  page_(s, 'THE BIG SKILL IN THIS MODULE', 'Build big apps in small passes',
        { bg: C.main, eyebrow: C.paler, title: C.bg, footer: C.paler });
  [[128, 'PASS 1', 'A timer that works', 'Reads your settings and presets, counts down, and chimes. Test it.'],
   [984, 'PASS 2', 'Add the settings panel', 'Edit and save presets from the page. Test it again.']
  ].forEach(function (c) {
    shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, c[0], 330, 808, 400, C.dark);
    text_(s, c[1], c[0] + 48, 370, 712, 40, { size: 24, bold: true, color: C.lav });
    text_(s, c[2], c[0] + 48, 420, 712, 70, { size: 44, bold: true, font: F.display, color: C.bg });
    text_(s, c[3], c[0] + 48, 504, 712, 180, { size: 32, color: C.paler });
  });
  text_(s, 'Before pass 2, copy your working code into a Google Doc. If something breaks, you can go back.',
        128, 790, 1664, 110, { size: 32, color: C.tint });
  notes_(s, 'Asking for everything at once makes it harder to find what went wrong. Two smaller asks, each tested, is faster overall. This is the habit that lets you build bigger tools after the course.');
}

function m4Prompt1_(s) {
  promptSlide_(s, 'PASS 1', 'Ask for a timer that works', 'Prompt for Gemini (full version on the course site)',
    ['Build a classroom timer web app attached to my Google Sheet. The Settings tab has a unit title, a theme color and a sound. The Presets tab has a name and minutes on each row.',
     'Show the unit title, huge numbers, a button for each preset, and Start, Pause and Reset.'],
    ['Set up the Sheet first', 'Make the Settings and Presets tabs shown on the earlier slide.'],
    ['Deploy and test', 'Who has access: Only myself. Run a one-minute preset all the way to zero.']);
  notes_(s, "Don't move on until pass 1 works. Run a short preset to zero and make sure the chime plays.");
}

function m4Prompt2_(s) {
  promptSlide_(s, 'PASS 2', 'Ask for the settings panel', 'Same Gemini chat',
    ['The timer works. Here are my current Code.gs and Index.html: [paste both]. Now add a settings panel that opens from a gear button.',
     'Let me add, rename, delete and reorder presets, and save them back to the Presets tab. Don’t change anything else.'],
    ['“Don’t change anything else”', 'This one sentence keeps Gemini from rewriting the parts that already work.'],
    ['Then a new version', 'Manage deployments › pencil › New version.']);
  notes_(s, 'Paste both files this time, because both will change: Index.html gets the panel and Code.gs gets a function to save presets.');
}

function m4Details_(s) {
  page_(s, 'CLASSROOM-READY', 'Details worth asking for');
  [['Time that stays right', 'Ask it to count down to an end time, so it stays accurate if you switch tabs.'],
   ['A full-screen button', 'One tap to fill your interactive panel.'],
   ['A last-minute warning', 'Change color in the final minute.'],
   ['Readable everywhere', 'Numbers big enough for the back row.']
  ].forEach(function (c, i) {
    const x = 128 + (i % 2) * 848, y = 330 + Math.floor(i / 2) * 262;
    shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, x, y, 816, 230, C.card, C.line);
    text_(s, c[0], x + 40, y + 30, 736, 64, { size: 44, bold: true, font: F.display, color: C.ink });
    text_(s, c[1], x + 40, y + 104, 736, 110, { size: 32, color: C.body });
  });
  notes_(s, 'These are all in the full prompt on the course site. The end-time one matters most: browsers slow down timers in background tabs, and counting to a fixed end time avoids drift.');
}

function m4Troubleshoot_(s) {
  page_(s, 'IF SOMETHING GOES WRONG', 'Common problems in this module');
  grid_(s, 128, 330, [749, 915], 84, [
    ['What you see', 'What to do'],
    ['No sound at zero', 'Click Start first; browsers need a click'],
    ['The timer runs slow', 'Ask Gemini to count down to an end time'],
    ['A saved preset is missing', 'Reload, then check the Presets tab'],
    ['Pass 2 broke the timer', 'Paste the error and both files into Gemini']
  ]);
  text_(s, 'Still broken? Paste your pass 1 backup back in, deploy a new version, and ask Chris.', 128, 800, 1664, 60, { size: 32, color: C.body });
  notes_(s, 'This is why we saved a backup before pass 2. Going back to working code is always an option.');
}

function m4Done_(s) {
  background_(s, C.dark);
  text_(s, 'YOU’RE DONE WHEN', 128, 128, 1664, 40, { size: 24, bold: true, color: C.lav });
  ['The timer shows your unit and its color', 'A preset counts to zero and chimes',
   'A preset you add on the page is still there after a reload']
    .forEach(function (t, i) {
      text_(s, '✓', 128, 200 + i * 92, 70, 70, { size: 44, bold: true, color: C.lav });
      text_(s, t, 210, 200 + i * 92, 1580, 70, { size: 44, color: C.bg });
    });
  s.insertLine(SlidesApp.LineCategory.STRAIGHT, 128 * P, 560 * P, 1792 * P, 560 * P)
    .setWeight(1.5).getLineFill().setSolidFill(C.rule);
  text_(s, 'UP NEXT · MODULE 5, THE FINAL MODULE', 128, 600, 1664, 40, { size: 24, bold: true, color: C.lav });
  text_(s, 'A classroom scavenger hunt game', 128, 650, 1664, 110, { size: 72, bold: true, font: F.display, color: C.bg });
  text_(s, footer_, 128, 990, 1664, 40, { size: 24, color: C.pale });
  notes_(s, 'Up next is the finale: a team game with a live leaderboard, built from five files instead of two.');
}
