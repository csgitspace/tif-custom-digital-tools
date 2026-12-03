/**
 * Module 3: A Classroom Picker Wheel, copied from module-03-picker-wheel/deck.
 * Run buildModule3Deck. The shared building blocks are in Common.gs.
 */

function buildModule3Deck() {
  return makeDeck_('Module 3: A Classroom Picker Wheel', 'Module 3 · A Classroom Picker Wheel',
    [m3Cover_, m3Build_, m3Tabs_, m3Face_, m3Access_, m3Setup_, m3Prompt_, m3Classroom_, m3Troubleshoot_, m3Done_]);
}

function m3Cover_(s) {
  background_(s, C.dark);
  shape_(s, SlidesApp.ShapeType.ELLIPSE, 128, 128, 120, 120, C.card);
  try { s.insertImage(LOGO_URL, 143 * P, 143 * P, 90 * P, 90 * P); } catch (e) { /* the logo is optional */ }
  text_(s, 'CREATING YOUR OWN CUSTOM DIGITAL TOOLS', 280, 164, 1300, 50, { size: 24, bold: true, color: C.lav });
  text_(s, 'Module 3', 128, 500, 800, 50, { size: 32, color: C.pale });
  text_(s, 'A Classroom Picker Wheel', 128, 560, 1664, 160, { size: 120, bold: true, font: F.display, color: C.bg });
  text_(s, 'Build a spinning name picker for your interactive panel that reads your class lists from a Google Sheet.',
        128, 740, 1500, 110, { size: 32, color: C.paler });
  text_(s, 'Erie 1 BOCES TIF · About 15 minutes', 128, 940, 1200, 40, { size: 24, color: C.pale });
  notes_(s, "A brand-new project, start to finish, using everything from Modules 1 and 2. It's a tool you can use tomorrow.");
}

function m3Build_(s) {
  page_(s, 'WHAT YOU’LL BUILD', 'Pick a name, fairly, in front of the class');
  wheel_(s, 128, 330, 520);
  pill_(s, 'Class: Period 3', 728, 370, 380, 76, C.card, C.dark, C.line);
  text_(s, 'Jordan!', 728, 470, 1000, 150, { size: 120, bold: true, font: F.display, color: C.main });
  pill_(s, 'Spin', 728, 650, 210, 84, C.main, C.bg);
  const box = shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, 980, 676, 32, 32, null, C.grey);
  box.getBorder().setWeight(2);
  text_(s, 'Remove after picking', 1024, 662, 600, 60, { size: 32, color: C.body });
  text_(s, 'Sample screen', 728, 780, 600, 40, { size: 24, color: C.grey });
  notes_(s, 'Choose a class, click Spin, and the wheel lands on a name. Turn on "remove after picking" so everyone gets a turn before anyone repeats.');
}

function m3Tabs_(s) {
  page_(s, 'NEW IDEA 1', 'One tab for each class');
  shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, 128, 330, 640, 500, C.card, C.line);
  grid_(s, 160, 362, [576], 64, [['Name'], ['Sam'], ['Riley'], ['Jordan'], ['Avery']]);
  [['Period 1', false], ['Period 2', false], ['Period 3', true]].forEach(function (t, i) {
    pill_(s, t[0], 160 + i * 166, 712, 150, 54, t[1] ? C.main : C.tint, t[1] ? C.bg : C.grey, null, 24);
  });
  text_(s, 'The tab names become your class menu.', 832, 330, 960, 130, { size: 44, color: C.ink });
  text_(s, 'Code.gs reads the list of tabs, then reads the names from the tab you choose. Change a roster in the Sheet and the wheel changes too. No new code needed.',
        832, 480, 960, 220, { size: 32, color: C.body });
  text_(s, 'Sample names', 832, 730, 600, 40, { size: 24, color: C.grey });
  notes_(s, "In Module 2, Code.gs read one tab. Now it reads the list of tabs first. That's what makes the class menu. First names are enough.");
}

function m3Face_(s) {
  page_(s, 'NEW IDEA 2', 'The spinning happens in the face');
  [[128, C.card, C.line, 'Code.gs', 'Hands over the names',
    'It runs on Google’s servers. Its only job this time is to read the class list and send it to the page.'],
   [984, C.tint, C.lav, 'Index.html', 'Does everything you see',
    'It runs in your browser, so it draws the wheel, spins it, slows it down and shows the winner, with no waiting.']
  ].forEach(function (c) {
    shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, c[0], 330, 808, 520, c[1], c[2]);
    text_(s, c[3], c[0] + 48, 378, 712, 64, { size: 44, bold: true, font: F.mono, color: C.main });
    text_(s, c[4], c[0] + 48, 456, 712, 64, { size: 44, bold: true, font: F.display, color: C.ink });
    text_(s, c[5], c[0] + 48, 540, 712, 260, { size: 32, color: C.body });
  });
  notes_(s, 'Rule of thumb: anything that moves or reacts instantly belongs in Index.html. Anything that touches your Sheet, email or calendar belongs in Code.gs.');
}

function m3Access_(s) {
  page_(s, 'NEW IDEA 3', 'Choose who can open it');
  grid_(s, 128, 330, [665, 500, 499], 92, [
    ['Who uses the tool', 'Example', 'Who has access'],
    ['Students on their devices', 'Module 1 form', 'Anyone within your district'],
    ['Only you, on your interactive panel', 'Picker wheel', 'Only myself']
  ]);
  text_(s, 'Pick the smallest group that needs it.', 128, 650, 1664, 70, { size: 44, color: C.dark });
  text_(s, 'Your class lists are student information. With “Only myself,” nobody else can open the wheel, even with the link.',
        128, 740, 1664, 110, { size: 32, color: C.body });
  notes_(s, 'You pick this in the deploy screen under "Who has access." The picker only runs on your computer, so Only myself is the right choice.');
}

function m3Setup_(s) {
  page_(s, 'STEP 1', 'Set up your class Sheet', { bg: C.tint, eyebrow: C.dark, footer: C.body });
  [['Open sheets.new', 'Name it Picker Wheel Classes'],
   ['Rename the tab', 'Use the class name, like Period 3'],
   ['Add names', '“Name” in A1, then one first name per row'],
   ['Repeat', 'One tab for each class']
  ].forEach(function (c, i) {
    const x = 128 + i * 422;
    shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, x, 330, 398, 380, C.card);
    text_(s, String(i + 1), x + 32, 356, 334, 90, { size: 72, bold: true, font: F.display, color: C.main });
    text_(s, c[0], x + 32, 464, 334, 90, { size: 32, bold: true, color: C.ink });
    text_(s, c[1], x + 32, 560, 334, 120, { size: 24, color: C.grey });
  });
  text_(s, 'Then open Apps Script from the Sheet, just like Module 1: Extensions › Apps Script.',
        128, 770, 1664, 60, { size: 32, color: C.body });
  notes_(s, 'You can copy and paste names from your roster. First names are enough. The Sheet stays private in your Drive.');
}

function m3Prompt_(s) {
  page_(s, 'STEP 2', 'Ask Gemini for the wheel');
  shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, 128, 330, 1048, 520, C.code);
  text_(s, 'Prompt for Gemini (full version on the course site)', 168, 364, 968, 40, { size: 24, font: F.mono, color: C.codeDim });
  text_(s, 'Build a picker wheel web app attached to my Google Sheet. Each tab is a class. Names are in column A, starting in row 2.',
        168, 424, 968, 150, { size: 24, font: F.mono, color: C.codeInk, line: 140 });
  text_(s, 'Index.html: a class menu, a colorful spinning wheel, a Spin button, and an option to remove a name after it’s picked. Big and touch-friendly for my interactive panel.',
        168, 590, 968, 200, { size: 24, font: F.mono, color: C.codeInk, line: 140 });

  shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, 1224, 330, 568, 210, C.tint, C.lav);
  text_(s, 'Make it match your district', 1252, 358, 512, 40, { size: 24, bold: true, color: C.dark });
  text_(s, 'Add the Brand Kit prompt from the course site to the end.', 1252, 406, 512, 110, { size: 24, color: C.body });
  shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, 1224, 570, 568, 210, C.card, C.line);
  text_(s, 'Then deploy with', 1252, 598, 512, 40, { size: 24, bold: true, color: C.ink });
  text_(s, 'Execute as: Me\nWho has access: Only myself', 1252, 646, 512, 110, { size: 24, color: C.body });
  notes_(s, 'The full prompt is on the course site. Paste it, add the Brand Kit prompt if you want your district’s look, then paste the two files into Apps Script the same way as Module 1.');
}

function m3Classroom_(s) {
  page_(s, 'IN YOUR CLASSROOM', 'Ready for your interactive panel');
  [['▶', 'Full screen', 'Go full screen so the wheel fills your interactive panel.'],
   ['＋', 'New student?', 'Add them in the Sheet and reload. No redeploy.'],
   ['★', 'Bookmark it', 'One click to open it at the start of class.']
  ].forEach(function (c, i) {
    const x = 128 + i * 565;
    shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, x, 330, 533, 420, C.card, C.line);
    text_(s, c[0], x + 40, 360, 120, 80, { size: 56, color: C.main });
    text_(s, c[1], x + 40, 450, 453, 70, { size: 44, bold: true, font: F.display, color: C.ink });
    text_(s, c[2], x + 40, 530, 453, 190, { size: 32, color: C.body });
  });
  text_(s, 'Try this: ask Gemini to add a drumroll sound or confetti when the wheel stops.',
        128, 800, 1664, 60, { size: 32, color: C.body });
  notes_(s, 'Changes to the Sheet show up when you reload the page. Changes to the code need a new version, like in Module 2.');
}

function m3Troubleshoot_(s) {
  page_(s, 'IF SOMETHING GOES WRONG', 'Common problems in this module');
  grid_(s, 128, 330, [749, 915], 84, [
    ['What you see', 'What to do'],
    ['The class menu is empty', 'Open Apps Script from inside the Sheet'],
    ['“Name” shows up on the wheel', 'Tell Gemini row 1 is a header'],
    ['A new student is missing', 'Reload the page'],
    ['A colleague can’t open it', 'That’s expected with “Only myself”']
  ]);
  text_(s, 'Anything else: paste the error and your code into Gemini, or ask Chris.', 128, 800, 1664, 60, { size: 32, color: C.body });
  notes_(s, 'Most problems in this module come from the Sheet layout. Check that every tab has names in column A and that the project was opened from that Sheet.');
}

function m3Done_(s) {
  background_(s, C.dark);
  text_(s, 'YOU’RE DONE WHEN', 128, 128, 1664, 40, { size: 24, bold: true, color: C.lav });
  ['The wheel spins and lands on a name', 'Switching classes changes the names', 'It’s deployed for “Only myself”']
    .forEach(function (t, i) {
      text_(s, '✓', 128, 200 + i * 92, 70, 70, { size: 44, bold: true, color: C.lav });
      text_(s, t, 210, 200 + i * 92, 1500, 70, { size: 44, color: C.bg });
    });
  s.insertLine(SlidesApp.LineCategory.STRAIGHT, 128 * P, 560 * P, 1792 * P, 560 * P)
    .setWeight(1.5).getLineFill().setSolidFill(C.rule);
  text_(s, 'UP NEXT · MODULE 4', 128, 600, 1664, 40, { size: 24, bold: true, color: C.lav });
  text_(s, 'A custom timer for your unit', 128, 650, 1664, 110, { size: 72, bold: true, font: F.display, color: C.bg });
  text_(s, footer_, 128, 990, 1664, 40, { size: 24, color: C.pale });
  notes_(s, 'Share a screenshot of your wheel on the discussion board. In Module 4 the app gets more complex: settings you can change from the page itself.');
}
