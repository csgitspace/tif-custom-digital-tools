/**
 * Module 5: Classroom Scavenger Hunt, copied from module-05-scavenger-hunt/deck.
 * Run buildModule5Deck. The shared building blocks are in Common.gs.
 */

function buildModule5Deck() {
  return makeDeck_('Module 5: Classroom Scavenger Hunt', 'Module 5 · Classroom Scavenger Hunt',
    [m5Cover_, m5Build_, m5WhyFiles_, m5FileMap_, m5Include_, m5Answers_, m5Live_, m5Secrets_, m5Setup_,
     m5Prompt_, m5Test_, m5Troubleshoot_, m5Done_, m5Next_]);
}

function m5Cover_(s) {
  background_(s, C.dark);
  shape_(s, SlidesApp.ShapeType.ELLIPSE, 128, 128, 120, 120, C.card);
  try { s.insertImage(LOGO_URL, 143 * P, 143 * P, 90 * P, 90 * P); } catch (e) { /* the logo is optional */ }
  text_(s, 'CREATING YOUR OWN CUSTOM DIGITAL TOOLS', 280, 164, 1300, 50, { size: 24, bold: true, color: C.lav });
  text_(s, 'Module 5 · Final module', 128, 500, 800, 50, { size: 32, color: C.pale });
  text_(s, 'Classroom Scavenger Hunt', 128, 560, 1664, 160, { size: 120, bold: true, font: F.display, color: C.bg });
  text_(s, 'Build a team scavenger hunt game with a live leaderboard, and learn to organize a bigger app into several files.',
        128, 740, 1500, 110, { size: 32, color: C.paler });
  text_(s, 'Erie 1 BOCES TIF · About 15 minutes', 128, 940, 1200, 40, { size: 24, color: C.pale });
  notes_(s, 'The final module, and the most fun. Teams race to solve clues hidden around your room while a leaderboard updates on your interactive panel. Along the way, you learn how real apps are split into several files.');
}

function m5Build_(s) {
  page_(s, 'WHAT YOU’LL BUILD', 'Teams race, your interactive panel keeps score');
  // Player.html on a student's device
  shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, 128, 330, 860, 520, C.card, C.line);
  text_(s, 'Team Comets · Clue 3 of 6', 168, 362, 780, 40, { size: 24, bold: true, color: C.grey });
  text_(s, 'I have hands but I can’t clap. Find me on the wall.', 168, 414, 780, 140, { size: 44, bold: true, font: F.display, color: C.ink });
  const input = shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, 168, 590, 780, 76, C.bg, C.line);
  input.getText().setText('Enter the code word…');
  styleText_(input.getText(), { size: 28, color: C.grey });
  input.setContentAlignment(SlidesApp.ContentAlignment.MIDDLE);
  pill_(s, 'Check', 168, 700, 180, 72, C.main, C.bg, null, 28);
  pill_(s, 'Hint (−2 points)', 368, 700, 300, 72, null, C.main, C.main, 28);
  text_(s, 'Player.html · students’ devices', 128, 870, 860, 40, { size: 24, color: C.grey });

  // Host.html on the interactive panel
  shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, 1036, 330, 756, 520, C.dark);
  text_(s, 'LEADERBOARD · SAMPLE', 1076, 362, 676, 40, { size: 24, bold: true, color: C.lav });
  [['Comets', 50], ['Rockets', 30], ['Owls', 20]].forEach(function (t, i) {
    const y = 440 + i * 120;
    text_(s, t[0], 1076, y, 220, 60, { size: 32, bold: true, color: C.bg, middle: true });
    shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, 1300, y + 14, 330 * t[1] / 50, 32, i === 0 ? C.lav : '#7FB2DA');
    text_(s, String(t[1]), 1650, y, 100, 60, { size: 32, bold: true, color: C.bg, middle: true });
  });
  text_(s, 'Host.html · your interactive panel', 1036, 870, 756, 40, { size: 24, color: C.grey });
  notes_(s, 'Hide code-word cards around your room. Teams join on their devices, read a clue, find the card, and type its code word to unlock the next clue. Your interactive panel shows the race live.');
}

function m5WhyFiles_(s) {
  page_(s, 'NEW IDEA 1', 'Bigger apps get more files');
  text_(s, 'Think of a binder with tabs instead of one very long document. Each file has one job.',
        128, 320, 1664, 60, { size: 32, color: C.body });
  [['Easy to find', 'Scoring problem? Look in the rules file.'],
   ['Easy to share', 'Two pages use one Styles file.'],
   ['Easy to change', 'Ask Gemini to change just one file.']
  ].forEach(function (c, i) {
    const x = 128 + i * 565;
    shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, x, 430, 533, 340, C.card, C.line);
    text_(s, c[0], x + 40, 470, 453, 70, { size: 44, bold: true, font: F.display, color: C.ink });
    text_(s, c[1], x + 40, 560, 453, 180, { size: 32, color: C.body });
  });
  notes_(s, 'Up to now every app had two files. A game with a student page, a teacher page and real rules would make those two files very long. Splitting by job keeps each file short and easy to fix.');
}

function m5FileMap_(s) {
  page_(s, 'THE FIVE FILES', 'One job for each file');
  const card = function (x, y, w, h, brain, name, job) {
    shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, x, y, w, h, brain ? C.tint : C.card, brain ? C.lav : C.line);
    text_(s, name, x + 32, y + 24, w - 64, 56, { size: 36, bold: true, font: F.mono, color: C.main });
    text_(s, job, x + 32, y + 88, w - 64, h - 100, { size: 26, color: C.body });
  };
  card(128, 320, 816, 190, true, 'Code.gs', 'The front desk: sends students to Player.html and you to Host.html');
  card(976, 320, 816, 190, true, 'Game.gs', 'The rules: teams, clues, checking answers and keeping score');
  card(128, 540, 533, 230, false, 'Player.html', 'What students see: join a team, read a clue, enter a code word');
  card(693, 540, 533, 230, false, 'Host.html', 'What you project: start, reset and the live leaderboard');
  card(1258, 540, 534, 230, false, 'Styles.html', 'The look, shared by both pages');
  text_(s, 'The two .gs files are one brain. Any page can use a function from Game.gs.',
        128, 810, 1664, 60, { size: 32, color: C.dark });
  notes_(s, 'The blue-tinted cards are the brain, running on Google. The white cards are the faces and the look, running in the browser. Apps Script treats every .gs file in a project as one program, so you can split code however makes sense.');
}

function m5Include_(s) {
  page_(s, 'NEW IDEA 2', 'One Styles file, two pages');
  shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, 128, 330, 1000, 540, C.code);
  text_(s, 'In Player.html and Host.html', 168, 360, 920, 40, { size: 24, font: F.mono, color: C.codeDim });
  text_(s, '<?!= include(\'Styles\') ?>', 168, 410, 920, 60, { size: 32, bold: true, font: F.mono, color: C.codeInk });
  text_(s, 'In Code.gs', 168, 510, 920, 40, { size: 24, font: F.mono, color: C.codeDim });
  text_(s, 'function include(name) {\n  return HtmlService\n    .createHtmlOutputFromFile(name)\n    .getContent();\n}',
        168, 560, 920, 280, { size: 28, font: F.mono, color: C.codeInk, line: 130 });
  text_(s, 'That one line copies Styles.html into the page as it loads.', 1176, 340, 616, 160, { size: 36, bold: true, color: C.ink });
  text_(s, 'Change a color once, and both pages update.', 1176, 530, 616, 120, { size: 32, color: C.body });
  text_(s, 'Great place for your District Brand Kit.', 1176, 680, 616, 120, { size: 32, color: C.dark });
  notes_(s, "You don't need to type this. Gemini writes it. Recognize the pattern, though: if a page shows the text include('Styles') instead of styling, the page wasn't loaded as a template. That fix is on the troubleshooting slide.");
}

function m5Answers_(s) {
  background_(s, C.main);
  text_(s, 'NEW IDEA 3', 128, 200, 1664, 40, { size: 24, bold: true, color: C.paler });
  text_(s, 'Keep the answers off the page.', 128, 260, 1664, 150, { size: 96, bold: true, font: F.display, color: C.bg });
  text_(s, 'Anyone can look at a web page’s code. Nobody can see Game.gs.', 128, 470, 1600, 140, { size: 44, color: C.bg });
  text_(s, 'The page sends a team’s guess. Game.gs checks it against the Sheet and only answers “right” or “try again.”',
        128, 650, 1500, 120, { size: 32, color: C.tint });
  text_(s, footer_, 128, 990, 1664, 40, { size: 24, color: C.paler });
  notes_(s, "Some students will right-click and choose Inspect. If the code words were in Player.html, they'd find them. Because only Game.gs knows the answers, there's nothing to find. The same rule protects grades, scores, or anything that should be fair.");
}

function m5Live_(s) {
  page_(s, 'NEW IDEA 4', 'A leaderboard that updates itself');
  pill_(s, 'Host.html', 128, 340, 360, 90, C.tint, C.ink, C.lav);
  shape_(s, SlidesApp.ShapeType.RIGHT_ARROW, 512, 367, 64, 36, C.main);
  text_(s, 'every 5 seconds', 590, 340, 300, 90, { size: 28, bold: true, color: C.main, middle: true, center: true });
  shape_(s, SlidesApp.ShapeType.RIGHT_ARROW, 904, 367, 64, 36, C.main);
  pill_(s, 'Game.gs', 992, 340, 360, 90, C.tint, C.ink, C.lav);
  shape_(s, SlidesApp.ShapeType.RIGHT_ARROW, 1376, 367, 64, 36, '#7FB2DA');
  pill_(s, 'Teams tab', 1464, 340, 328, 90, C.card, C.ink, C.line);
  [[128, 'Your page asks for the scores', 'Every few seconds, so you never have to click refresh.'],
   [984, 'Only teachers can run the game', 'Host.html opens only for emails in the teacher list. More on that next.']
  ].forEach(function (c) {
    shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, c[0], 500, 808, 300, C.card, C.line);
    text_(s, c[1], c[0] + 48, 536, 712, 70, { size: 44, bold: true, font: F.display, color: C.ink });
    text_(s, c[2], c[0] + 48, 620, 712, 150, { size: 32, color: C.body });
  });
  notes_(s, 'Every five seconds the host page on your interactive panel asks Game.gs for the latest scores and redraws the bars. Students join from the plain link; you open the link with ?page=host, or tap Open Host Board, which only teachers see.');
}

function m5Secrets_(s) {
  page_(s, 'NEW IDEA 5', 'Keep email addresses out of your code');
  // Before: the email typed into Code.gs
  shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, 128, 330, 808, 520, C.card, C.line);
  text_(s, 'MODULE 2: IN CODE.GS', 168, 370, 728, 40, { size: 24, bold: true, color: C.grey });
  const code = shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, 168, 430, 728, 130, C.code);
  code.getText().setText("const TEACHER_EMAIL =\n'your.name@yourdistrict.org';");
  styleText_(code.getText(), { size: 26, font: F.mono, color: C.codeInk, line: 130 });
  code.setContentAlignment(SlidesApp.ContentAlignment.MIDDLE);
  text_(s, 'Your email goes wherever the code goes. A co-teacher means a code change and a new version.',
        168, 600, 728, 200, { size: 28, color: C.body });
  // Now: a Script Property
  shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, 984, 330, 808, 520, C.tint, C.lav);
  text_(s, 'NOW: A SCRIPT PROPERTY', 1024, 370, 728, 40, { size: 24, bold: true, color: C.dark });
  grid_(s, 1024, 430, [276, 452], 64, [['Property', 'Value'], ['TEACHER_EMAILS', 'you@yourdistrict.org, co@yourdistrict.org']]);
  text_(s, 'Project Settings › Script Properties. Add a co-teacher by changing it. No code edit, no new version.',
        1024, 600, 728, 200, { size: 28, color: C.body });
  notes_(s, 'In Module 2 you typed your email into Code.gs. It works, but your email travels with the code every time you share it or paste it into Gemini, and adding a co-teacher means editing code and deploying a new version. A Script Property is a setting saved with the project but outside the code. Code.gs reads TEACHER_EMAILS, a comma-separated list, whenever someone opens the app. Use Script Properties for anything that belongs to you rather than the app.');
}

function m5Setup_(s) {
  page_(s, 'STEP 1', 'Write your clues in a Sheet', { bg: C.tint, eyebrow: C.dark, footer: C.body });
  text_(s, 'Clues tab · sample rows', 128, 320, 800, 40, { size: 24, bold: true, color: C.grey });
  grid_(s, 128, 370, [100, 760, 300, 200, 304], 80, [
    ['#', 'Clue', 'Code word', 'Points', 'Hint'],
    ['1', 'I have hands but I can’t clap.', 'TICK', '10', 'Look up'],
    ['2', 'Where finished work goes to rest', 'INBOX', '10', 'Near the door'],
    ['3', 'I hold the whole world but fit on a shelf', 'ATLAS', '15', 'Back corner']
  ]);
  text_(s, 'Print each code word on a card and hide it where its clue points. The game adds Teams and Answers tabs by itself.',
        128, 730, 1664, 110, { size: 32, color: C.body });
  notes_(s, 'Make the clues about your content, like vocabulary, review questions, or places on a map. The code word can be the answer to a question instead of a hidden card.');
}

function m5Prompt_(s) {
  promptSlide_(s, 'STEP 2', 'Ask Gemini for five files', 'Prompt for Gemini (full version on the course site)',
    ['Build a team scavenger hunt web app attached to my Google Sheet. Use exactly these files: Code.gs, Game.gs, Player.html, Host.html and Styles.html.',
     'Never send code words to the page. Give me each file in its own block with its exact name.'],
    ['Adding the files', 'Game.gs: + › Script. The three pages: + › HTML. Type the names exactly.'],
    ['Changing it later', 'Ask Gemini, “Which files change?” Then replace only those.']);
  notes_(s, 'Naming the files in the prompt keeps Gemini from inventing its own layout. Deploy with Execute as Me and Anyone within your district, so student devices can join.');
}

function m5Test_(s) {
  page_(s, 'TEST IT', 'Play a practice round');
  [['👥', 'Two teams', 'Join as two teams in two tabs, and keep the host page open.'],
   ['🔎', 'Peek at the code', 'Right-click › Inspect, then search for a code word. It isn’t there.'],
   ['📈', 'Watch it move', 'Solve a clue. The leaderboard should change within seconds.']
  ].forEach(function (c, i) {
    const x = 128 + i * 565;
    shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, x, 330, 533, 420, C.card, C.line);
    text_(s, c[0], x + 40, 360, 120, 80, { size: 56, color: C.main });
    text_(s, c[1], x + 40, 450, 453, 70, { size: 44, bold: true, font: F.display, color: C.ink });
    text_(s, c[2], x + 40, 530, 453, 190, { size: 32, color: C.body });
  });
  text_(s, 'Then click Reset on the host page so the real game starts from zero.', 128, 800, 1664, 60, { size: 32, color: C.body });
  notes_(s, "In Inspect, press Ctrl+F and search for one of your code words. It won't be found, because the answers never leave Game.gs. That's a fun one to show students afterward.");
}

function m5Troubleshoot_(s) {
  page_(s, 'IF SOMETHING GOES WRONG', 'Common problems with many files');
  grid_(s, 128, 310, [700, 964], 76, [
    ['What you see', 'What to do'],
    ['“No HTML file named Styles”', 'File names must match exactly'],
    ['The page shows include(\'Styles\')', 'Tell Gemini; it should use createTemplateFromFile'],
    ['“…is not defined”', 'A file is missing. List your files for Gemini.'],
    ['Leaderboard doesn’t move', 'Check it says Game Running, then reload'],
    ['“This page is for the teacher”', 'Check the TEACHER_EMAILS Script Property']
  ]);
  text_(s, 'When asking Gemini for help, list the names of all your files. It can’t see your project.', 128, 800, 1664, 60, { size: 32, color: C.body });
  notes_(s, 'Almost every multi-file problem is a name mismatch or a missing file. Check the file list on the left of the editor against the five names first.');
}

function m5Done_(s) {
  page_(s, 'YOU’RE DONE WHEN', 'Your game is ready for class');
  ['Five files, and no email in the code', 'Teams can join and solve clues', 'The leaderboard updates by itself', 'No code words show in Inspect']
    .forEach(function (t, i) {
      text_(s, '✓', 128, 330 + i * 86, 70, 70, { size: 44, bold: true, color: C.main });
      text_(s, t, 210, 330 + i * 86, 1500, 70, { size: 44, color: C.ink });
    });
  text_(s, 'Try this: ask Gemini to add a countdown, or bonus points for the first team to finish.', 128, 720, 1664, 110, { size: 32, color: C.body });
  notes_(s, "Mark Module 5 complete on the course site and share your project link. Then run it with a class. It's a great review-day activity.");
}

function m5Next_(s) {
  background_(s, C.dark);
  text_(s, 'YOU FINISHED THE COURSE', 128, 128, 1664, 40, { size: 24, bold: true, color: C.lav });
  text_(s, 'What will you build next?', 128, 172, 1664, 110, { size: 72, bold: true, font: F.display, color: C.bg });
  [['Who uses it?', 'Students, families, colleagues, or just you'],
   ['What do they do?', 'Fill something in, pick something, see something'],
   ['What gets saved?', 'Those become your Sheet’s columns']
  ].forEach(function (c, i) {
    const x = 128 + i * 565;
    shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, x, 340, 533, 360, C.main);
    text_(s, c[0], x + 40, 380, 453, 70, { size: 44, bold: true, font: F.display, color: C.bg });
    text_(s, c[1], x + 40, 470, 453, 200, { size: 32, color: C.paler });
  });
  text_(s, 'Ready to try? The optional Module 6 final project walks you through building your own idea, step by step.',
        128, 760, 1664, 110, { size: 32, color: C.paler });
  text_(s, footer_, 128, 990, 1664, 40, { size: 24, color: C.pale });
  notes_(s, "Congratulations, you've finished the course. If you'd like to keep going, the optional Module 6 final project is waiting for you on the course site. It starts with exactly these three questions.");
}
