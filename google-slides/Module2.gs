/**
 * Module 2: A Teacher Dashboard for Your Form, in the Erie 1 BOCES TIF branding.
 * Run buildModule2Deck. The shared building blocks are in Common.gs.
 */

function buildModule2Deck() {
  return makeDeck_('Module 2: A Teacher Dashboard for Your Form', 'Module 2 · A Teacher Dashboard for Your Form',
    [m2Cover_, m2Build_, m2Recap_, m2TwoPages_, m2Private_, m2Recipe_, m2Prompt_, m2NewVersion_, m2Test_, m2Troubleshoot_, m2Done_]);
}

function m2Cover_(s) {
  coverSlide_(s, 'Module 2', 'A Teacher Dashboard for Your Form',
    'Add a private reports page to your “Tell Me About Yourself” form that only you can open.',
    "Welcome back. In this module we build on the Module 1 form. You'll need your Sheet and Apps Script project from Module 1.");
}

function m2Build_(s) {
  page_(s, 'WHAT YOU’LL BUILD', 'Your students’ answers at a glance');
  shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, 128, 320, 960, 560, C.card, C.line);
  text_(s, 'Teacher dashboard · sample data', 168, 348, 880, 40, { size: 24, bold: true, color: C.grey });
  [['24', 'responses'], ['Science', 'top favorite subject']].forEach(function (c, i) {
    const x = 168 + i * 440;
    shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, x, 400, 420, 150, C.tint);
    text_(s, c[0], x + 24, 412, 372, 80, { size: 56, bold: true, font: F.display, color: C.main });
    text_(s, c[1], x + 24, 494, 372, 40, { size: 24, color: C.grey });
  });
  [['Science', 8], ['Math', 6], ['Art', 4], ['English', 3], ['Music', 3]].forEach(function (b, i) {
    const y = 580 + i * 56;
    text_(s, b[0], 168, y, 160, 46, { size: 24, color: C.ink, middle: true });
    shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, 340, y + 10, 600 * b[1] / 8, 28, i === 0 ? C.main : C.lav);
    text_(s, String(b[1]), 960, y, 80, 46, { size: 24, bold: true, color: C.ink, middle: true });
  });
  text_(s, '•  How many students answered\n•  Favorite subjects as a bar chart\n•  How your students learn best\n•  A searchable card for each student',
        1136, 330, 656, 320, { size: 30, color: C.ink, line: 150 });
  text_(s, 'Only you can open it.', 1136, 700, 656, 60, { size: 36, bold: true, color: C.dark });
  notes_(s, "Same app, same link, same Sheet. We're adding a second page that reads the answers back and summarizes them. Students keep seeing the form; you see the dashboard.");
}

function m2Recap_(s) {
  page_(s, 'NEW IDEA 1', 'In Module 1 your app wrote. Now it reads.');
  [[340, 'Module 1', C.grey, ['Index.html', 'Code.gs', 'Sheet'], C.card, C.line, C.lav],
   [490, 'Module 2', C.main, ['Sheet', 'Code.gs', 'Admin.html'], C.tint, C.lav, C.main]
  ].forEach(function (r) {
    const y = r[0];
    text_(s, r[1], 128, y, 300, 90, { size: 32, bold: true, color: r[2], middle: true });
    r[3].forEach(function (label, i) {
      const x = 440 + i * 460;
      pill_(s, label, x, y, 380, 90, r[4], C.ink, r[5]);
      if (i < 2) shape_(s, SlidesApp.ShapeType.RIGHT_ARROW, x + 392, y + 27, 56, 36, r[6]);
    });
  });
  text_(s, 'Code.gs, the brain, now does two jobs: it saves new answers, and it reads all the answers back so your dashboard can summarize them.',
        128, 660, 1664, 140, { size: 32, color: C.body });
  notes_(s, 'In Module 1, data flowed one way: from the form into the Sheet. Now it flows back out: Code.gs reads every row and hands them to a new page, Admin.html.');
}

function m2TwoPages_(s) {
  page_(s, 'NEW IDEA 2', 'One app, two pages');
  grid_(s, 128, 330, [700, 500, 464], 96, [
    ['The link ends with…', 'Shows', 'For'],
    ['…/exec', 'Index.html', 'Students'],
    ['…/exec?page=admin', 'Admin.html', 'You']
  ]);
  text_(s, 'The part after the question mark is a note to Code.gs about which page to show. Students keep using the same link as before.',
        128, 680, 1664, 140, { size: 32, color: C.body });
  notes_(s, 'The doGet function in Code.gs looks at the end of the link. If it says page=admin, it shows Admin.html. Otherwise it shows the form, exactly like before. Bookmark your admin link.');
}

function m2Private_(s) {
  page_(s, 'NEW IDEA 3', 'Only you can open the reports');
  shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, 128, 330, 700, 300, C.tint, C.lav);
  text_(s, 'Someone opens ?page=admin', 168, 362, 620, 70, { size: 36, bold: true, font: F.mono, color: C.main });
  text_(s, 'Code.gs checks which district account is signed in.', 168, 450, 620, 140, { size: 30, color: C.body });
  shape_(s, SlidesApp.ShapeType.RIGHT_ARROW, 852, 462, 70, 40, C.main);
  [[330, 'It’s your account', 'Show the dashboard.', '#1E7B3A'], [490, 'Anyone else', 'Show “This page is for the teacher.”', C.line]].forEach(function (c) {
    shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, 946, c[0], 846, 140, C.card, c[3]);
    text_(s, c[1], 986, c[0] + 20, 766, 50, { size: 32, bold: true, color: C.ink });
    text_(s, c[2], 986, c[0] + 72, 766, 50, { size: 28, color: C.body });
  });
  text_(s, 'This works because your app is set to “Anyone within your district,” so everyone who opens it is signed in.',
        128, 700, 1664, 110, { size: 32, color: C.body });
  notes_(s, "Hiding a link is not security. A student could guess page=admin. So the check happens in Code.gs, on Google's servers, where students can't change it. The prompt asks Gemini to compare the signed-in email to yours.");
}

function m2Recipe_(s) {
  page_(s, 'THE RECIPE, VERSION 2', 'Change an app you already have', { bg: C.tint, eyebrow: C.dark, footer: C.body });
  stepCards_(s, [
    ['Open your Module 1 project', 'From your Sheet'], ['Copy your Code.gs', 'Gemini needs to see it'],
    ['Ask Gemini', 'Prompt plus your code'], ['Replace and add', 'New Code.gs, new Admin.html'],
    ['New version', 'Same link as before']
  ], 320, 400, C.card);
  text_(s, 'The big habit in this module: when you change an app, show Gemini the code you already have.', 128, 780, 1664, 60, { size: 32, color: C.body });
  notes_(s, "This is how most real work goes: you improve something that already exists. Gemini can't see your project, so paste your current Code.gs into the chat. Then it changes your code instead of guessing.");
}

function m2Prompt_(s) {
  promptSlide_(s, 'STEP 3', 'Ask Gemini for the dashboard', 'Prompt for Gemini (full version on the course site)',
    ['Here is my current Code.gs: [paste it here]. Please add a private teacher dashboard:',
     '- Show Admin.html when the link ends with ?page=admin.\n- Only show it if the signed-in email matches mine.\n- Show totals, a bar chart of subjects, and student cards.'],
    ['Use the same Gemini chat', 'If your Module 1 chat is still there, continue it. Paste your current code anyway.'],
    ['Code only, never data', 'Paste your code. Never paste rows from your Sheet.']);
  notes_(s, "Ask for the complete updated Code.gs and the new Admin.html. Code is fine to share with Gemini; your students' answers are not.");
}

function m2NewVersion_(s) {
  background_(s, C.main);
  text_(s, 'STEP 5', 128, 260, 1664, 40, { size: 24, bold: true, color: C.paler });
  text_(s, 'New version, not new deployment.', 128, 320, 1664, 150, { size: 96, bold: true, font: F.display, color: C.bg });
  text_(s, 'Deploy › Manage deployments › pencil › Version: New version › Deploy', 128, 520, 1664, 70, { size: 36, font: F.mono, color: C.tint });
  text_(s, 'Your link stays the same, so students don’t need a new one.', 128, 640, 1500, 80, { size: 36, color: C.tint });
  text_(s, footer_, 128, 990, 1664, 40, { size: 24, color: C.paler });
  notes_(s, 'A new deployment makes a brand-new link, and students would still be on the old one. Editing the existing deployment and choosing New version updates the app behind the link you already shared.');
}

function m2Test_(s) {
  page_(s, 'TEST IT', 'Check it from both sides');
  threeCards_(s, [
    ['As the teacher', 'Open your link with ?page=admin added to the end. You should see your dashboard.'],
    ['As someone else', 'Ask a colleague to open the admin link. They should see the teacher-only message.'],
    ['As a student', 'Open the plain link. The form should work exactly like before.']
  ], 330, 420);
  text_(s, 'Tip: submit three or four test answers first, so the chart has something to show.', 128, 800, 1664, 60, { size: 32, color: C.body });
  notes_(s, 'Testing the "someone else" case matters most. It proves the privacy check works. A colleague down the hall is the easiest tester.');
}

function m2Troubleshoot_(s) {
  page_(s, 'IF SOMETHING GOES WRONG', 'Common problems in this module');
  grid_(s, 128, 330, [749, 915], 84, [
    ['What you see', 'What to do'],
    ['?page=admin still shows the form', 'Deploy a new version'],
    ['The dashboard is empty', 'Submit a few test answers first'],
    ['You see “for the teacher” too', 'Sign in with your district account'],
    ['Students’ form stopped working', 'Paste the error and your Code.gs into Gemini']
  ]);
  text_(s, 'Still stuck? Ask Chris from the module page.', 128, 800, 1664, 60, { size: 32, color: C.body });
  notes_(s, 'If you see the teacher-only message on your own account, you may be signed in to Chrome with a personal account. Open the link in a window signed in with your district account.');
}

function m2Done_(s) {
  doneSlide_(s, ['Your admin link shows a dashboard', 'A colleague sees the teacher-only message', 'Your students’ link still opens the form'],
    'UP NEXT · MODULE 3', 'A classroom picker wheel',
    'Mark the module complete on the course site. Up next is a brand-new project: a spinning name picker for an interactive panel.');
}
