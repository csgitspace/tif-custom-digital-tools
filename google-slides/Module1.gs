/**
 * Module 1: Your First Apps Script App, in the Erie 1 BOCES TIF branding.
 * Run buildModule1Deck. The shared building blocks are in Common.gs.
 */

function buildModule1Deck() {
  return makeDeck_('Module 1: Your First Apps Script App', 'Module 1 · Your First Apps Script App',
    [m1Cover_, m1Build_, m1WhatIs_, m1TwoFiles_, m1Flow_, m1BlankSheet_, m1Why_, m1Recipe_,
     m1Prompt_, m1Paste_, m1Deploy_, m1Test_, m1Troubleshoot_, m1Done_]);
}

function m1Cover_(s) {
  coverSlide_(s, 'Module 1', 'Your First Apps Script App',
    'Learn how an Apps Script app works, then build a “Tell Me About Yourself” form that saves every answer to your own Google Sheet.',
    'Welcome. This course is self-paced, one short module at a time. Today: how Apps Script apps are built, and your first working tool, one you can show the teachers you support.');
}

function m1Build_(s) {
  page_(s, 'WHAT YOU’LL BUILD', 'A form for students, a Sheet for you');
  // The form
  shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, 128, 320, 700, 560, C.card, C.line);
  text_(s, 'Tell Me About Yourself', 168, 350, 620, 60, { size: 36, bold: true, font: F.display, color: C.ink });
  [['Full name *', 'Jordan Lee', 430], ['One thing you want me to know', 'I play trumpet in the jazz band.', 580]].forEach(function (f) {
    text_(s, f[0], 168, f[2], 620, 40, { size: 24, bold: true, color: C.grey });
    const box = shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, 168, f[2] + 44, 620, 64, C.bg, C.line);
    box.getText().setText(f[1]);
    styleText_(box.getText(), { size: 24, color: C.ink });
    box.setContentAlignment(SlidesApp.ContentAlignment.MIDDLE);
  });
  pill_(s, 'Submit', 168, 760, 200, 72, C.main, C.bg, null, 28);
  // The Sheet
  text_(s, 'Your Google Sheet', 880, 320, 900, 40, { size: 24, bold: true, color: C.grey });
  grid_(s, 880, 370, [200, 280, 180, 252], 72, [
    ['Timestamp', 'Full name', 'Call me', 'Subject'],
    ['9/8 8:41', 'Sam Patel', 'Sam', 'Science'],
    ['9/8 8:43', 'Riley Moore', '', 'Art'],
    ['9/8 8:44', 'Jordan Lee', 'Jo', 'Music']
  ]);
  text_(s, 'Sample data', 880, 680, 600, 40, { size: 24, color: C.grey });
  notes_(s, 'Students open a link, answer a few questions, and click Submit. Each answer lands as a new row in a Google Sheet that only you can see. Same job as a Google Form, but you control every part of it.');
}

function m1WhatIs_(s) {
  page_(s, 'WHAT IS APPS SCRIPT?', 'Small programs for the Google tools you already use');
  ['Sheets', 'Docs', 'Gmail', 'Calendar', 'Drive', 'Forms'].forEach(function (t, i) {
    pill_(s, t, 128 + i * 236, 320, 212, 64, C.tint, C.dark, C.lav, 26);
  });
  threeCards_(s, [
    ['Built in', 'It’s part of your district Google account.'],
    ['Nothing to install', 'You work in a web browser, like Docs.'],
    ['Runs on Google', 'Your app works even when your laptop is closed.']
  ], 440, 360);
  notes_(s, "Apps Script lets you write small programs that work with Sheets, Docs, Gmail, Calendar, Drive and Forms. It's already in your account. You open it from a browser, and the code runs on Google's servers.");
}

function m1TwoFiles_(s) {
  page_(s, 'THE TWO FILES', 'Every app has a brain and a face');
  [[128, C.card, C.line, 'Code.gs', 'The brain',
    'Describes how your data should behave. When a student clicks Submit, Code.gs decides what to do with the answers. Students never see it.'],
   [984, C.tint, C.lav, 'Index.html', 'The face',
    'The web page people see: questions, boxes, buttons. It sits on top of your Google Sheet, so students never open the Sheet itself.']
  ].forEach(function (c) {
    shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, c[0], 330, 808, 520, c[1], c[2]);
    text_(s, c[3], c[0] + 48, 378, 712, 64, { size: 44, bold: true, font: F.mono, color: C.main });
    text_(s, c[4], c[0] + 48, 456, 712, 64, { size: 44, bold: true, font: F.display, color: C.ink });
    text_(s, c[5], c[0] + 48, 540, 712, 260, { size: 32, color: C.body });
  });
  notes_(s, 'Code.gs is the brain: it decides what happens to the data. Index.html is the face: the page people interact with. Almost every project in this course has exactly these two files.');
}

function m1Flow_(s) {
  page_(s, 'HOW IT WORKS', 'How a student’s answer travels');
  [['Index.html', 'Student fills out the form'], ['google.script.run', 'The bridge carries it'],
   ['Code.gs', 'Code decides what to do'], ['Google Sheet', 'A new row appears']
  ].forEach(function (c, i) {
    const x = 128 + i * 424;
    shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, x, 340, 352, 280, i === 1 ? C.tint : C.card, i === 1 ? C.lav : C.line);
    text_(s, c[0], x + 28, 380, 296, 70, { size: 30, bold: true, font: F.mono, color: C.main });
    text_(s, c[1], x + 28, 470, 296, 120, { size: 28, color: C.body });
    if (i < 3) shape_(s, SlidesApp.ShapeType.RIGHT_ARROW, x + 360, 462, 56, 36, C.lav);
  });
  text_(s, 'You won’t write google.script.run yourself. Gemini adds it. You just need to know it’s the connection between the page and the code.',
        128, 690, 1664, 110, { size: 32, color: C.body });
  notes_(s, 'Walk the path left to right. The student types into Index.html. google.script.run is the bridge that sends the answers to Code.gs. Code.gs writes a new row in the Sheet.');
}

function m1BlankSheet_(s) {
  background_(s, C.main);
  text_(s, 'THE THIRD PIECE', 128, 260, 1664, 40, { size: 24, bold: true, color: C.paler });
  text_(s, 'Every project starts with a blank Google Sheet.', 128, 320, 1600, 260, { size: 96, bold: true, font: F.display, color: C.bg });
  text_(s, 'It’s where your app keeps its data. The app fills it in as people use it.', 128, 640, 1500, 100, { size: 36, color: C.tint });
  text_(s, footer_, 128, 990, 1664, 40, { size: 24, color: C.paler });
  notes_(s, "The Sheet is your app's storage. Start every project with a new, empty Sheet. You'll never type into it directly; the app adds the rows.");
}

function m1Why_(s) {
  page_(s, 'WHY APPS SCRIPT', 'Why it works for districts');
  [['Already in your Google', 'Sign in with your district account. It all lives in your Drive.'],
   ['Free', 'It comes with Google Workspace for Education.'],
   ['Student data stays home', 'No new company, so usually no new Ed Law 2-d agreement.'],
   ['AI writes the code', 'Gemini or your district’s approved AI, in plain English.']
  ].forEach(function (c, i) {
    const x = 128 + (i % 2) * 848, y = 320 + Math.floor(i / 2) * 270;
    shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, x, y, 816, 240, C.card, C.line);
    text_(s, c[0], x + 40, y + 30, 736, 64, { size: 44, bold: true, font: F.display, color: C.ink });
    text_(s, c[1], x + 40, y + 108, 736, 110, { size: 32, color: C.body });
  });
  notes_(s, "Four reasons that matter for districts. It's already in your district’s Google, so the app and its data live in your Drive. It's free with Google Workspace for Education. Student answers never leave your district’s Google Workspace, which your existing Google agreement already covers, so there's usually no new Ed Law 2-d agreement to request; confirm with your data privacy officer. And an AI assistant writes the code: Gemini if your district has it turned on, or whatever AI tool your district has approved.");
}

function m1Recipe_(s) {
  page_(s, 'THE RECIPE', 'Five steps, every project', { bg: C.tint, eyebrow: C.dark, footer: C.body });
  stepCards_(s, [
    ['Start a blank Sheet', 'Where your data lives'], ['Open Apps Script', 'From inside the Sheet'],
    ['Ask Gemini', 'For Code.gs and Index.html'], ['Paste the files', 'Into the Apps Script editor'],
    ['Deploy', 'And share your link']
  ], 320, 400, C.card);
  text_(s, 'Learn these five steps once and you can use them for every tool in this course.', 128, 780, 1664, 60, { size: 32, color: C.body });
  notes_(s, "This is the pattern for every module: blank Sheet, open Apps Script from it, ask Gemini for the two files, paste them in, deploy. Now let's do it for real.");
}

function m1Prompt_(s) {
  promptSlide_(s, 'STEP 3', 'Ask Gemini to write the code', 'Prompt for Gemini (full version on the lesson page)',
    ['I’m a teacher building a Google Apps Script web app that is attached to a Google Sheet. Please write two files for me: Code.gs and Index.html.',
     'The app is a “Tell Me About Yourself” form for my students. It should ask: …  Keep the code simple and add short comments a beginner can follow.'],
    ['Copy the prompt from the lesson page', 'Open gemini.google.com with your district Google account, paste it in and send.'],
    ['Keep student data out of Gemini', 'Describe the tool. Never paste real names, grades or answers.']);
  notes_(s, 'The full prompt is on the lesson page with a Copy button. You can change the questions to fit a class before sending. Gemini replies with two code blocks, one per file. Describe what the tool does; never paste real student data.');
}

function m1Paste_(s) {
  page_(s, 'STEP 4', 'Paste the two files into Apps Script');
  [[128, 'Code.gs', '1.  Click inside Code.gs\n2.  Press Ctrl + A to select the starter code\n3.  Paste Gemini’s Code.gs over it'],
   [984, 'Index.html', '1.  Click + next to Files, then HTML\n2.  Name it Index, with a capital I\n3.  Paste Gemini’s Index.html over the starter code']
  ].forEach(function (c) {
    shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, c[0], 320, 808, 420, C.card, C.line);
    text_(s, c[1], c[0] + 40, 352, 728, 64, { size: 44, bold: true, font: F.mono, color: C.main });
    text_(s, c[2], c[0] + 40, 440, 728, 280, { size: 32, color: C.ink, line: 150 });
  });
  text_(s, 'Then save with Ctrl + S. The file name matters: Code.gs looks for a page called Index.', 128, 780, 1664, 110, { size: 32, color: C.body });
  notes_(s, "Replace the starter code in Code.gs. Add a new HTML file named Index; Apps Script adds .html for you. Paste, then save. If Gemini's code refers to a different file name, rename your file to match.");
}

function m1Deploy_(s) {
  page_(s, 'STEP 5', 'Deploy it as a web app');
  text_(s, '1.  Deploy › New deployment\n2.  Gear icon › Web app\n3.  Choose the settings on the right\n4.  Deploy › Authorize access › Allow\n5.  Copy the Web app URL',
        128, 320, 760, 420, { size: 32, color: C.ink, line: 160 });
  grid_(s, 940, 320, [330, 522], 84, [['Setting', 'Choose'], ['Execute as', 'Me'], ['Who has access', 'Anyone within your district']]);
  shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, 940, 610, 852, 200, '#fff6e0', '#e8c977');
  text_(s, '“Google hasn’t verified this app”?', 970, 630, 792, 44, { size: 26, bold: true, color: '#5c4300' });
  text_(s, 'That’s normal for your own code. Click Advanced, then Go to Tell Me About Yourself, then Allow.', 970, 680, 792, 110, { size: 24, color: '#5c4300' });
  notes_(s, "Deploying turns the code into a web page with its own link. Execute as Me means the app uses your permission to write to your Sheet. Who has access: Anyone within your district (the option shows your district’s name), not Anyone, so only signed-in district users can open it and the data stays inside the district.");
}

function m1Test_(s) {
  page_(s, 'STEP 6', 'Test it, then share it');
  threeCards_(s, [
    ['Open your link', 'Paste the Web app URL into a new tab.'],
    ['Submit a test', 'Fill it out as if you were a student.'],
    ['Check your Sheet', 'You should see a header row and your answer.']
  ], 330, 380);
  text_(s, 'When it works, post the link in Google Classroom. Delete your test row first.', 128, 780, 1664, 60, { size: 32, color: C.body });
  notes_(s, 'Always test as if you were a student before sharing. Open the link, submit, then check the Sheet for the header row and your answer. Delete the test row, then share the link however you normally do.');
}

function m1Troubleshoot_(s) {
  page_(s, 'IF SOMETHING GOES WRONG', 'Four problems almost everyone hits');
  grid_(s, 128, 330, [700, 964], 84, [
    ['What you see', 'What to do'],
    ['“No HTML file named Index”', 'Rename your HTML file to Index'],
    ['Your changes don’t show up', 'Manage deployments › edit › New version'],
    ['A sign-in or “need access” page', 'Sign in with your school account'],
    ['Any other error message', 'Paste the exact message into Gemini']
  ]);
  text_(s, 'Still stuck? The lesson page has finished code you can copy.', 128, 800, 1664, 60, { size: 32, color: C.body });
  notes_(s, 'The big one: every time you change code, you must deploy a new version, or your link keeps showing the old one. Deploy, Manage deployments, pencil icon, Version: New version, Deploy. The link stays the same. For any error, copy the exact message into Gemini.');
}

function m1Done_(s) {
  doneSlide_(s, ['You have a link that opens your form', 'Your Sheet has a test answer in it', 'You can name the brain and the face'],
    'UP NEXT · MODULE 2', 'A teacher dashboard for your form',
    'Keep your Sheet and Apps Script project. In Module 2 we build on them: a private reports page that only you can open, showing a summary of the answers.');
}
