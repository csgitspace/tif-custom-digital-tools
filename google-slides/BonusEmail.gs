/**
 * Bonus: A Professional HTML Email. Follows bonus-html-email/lesson.template.html (this module has no claude.ai deck).
 * Run buildBonusDeck. The shared building blocks are in Common.gs.
 */

function buildBonusDeck() {
  return makeDeck_('Bonus: A Professional HTML Email', 'Bonus · A Professional HTML Email',
    [bnCover_, bnMake_, bnHops_, bnTrick_, bnPrompt_, bnSave_, bnPaste_, bnTroubleshoot_, bnDone_]);
}

function bnCover_(s) {
  background_(s, C.dark);
  shape_(s, SlidesApp.ShapeType.ELLIPSE, 128, 128, 120, 120, C.card);
  try { s.insertImage(LOGO_URL, 143 * P, 143 * P, 90 * P, 90 * P); } catch (e) { /* the logo is optional */ }
  text_(s, 'CREATING YOUR OWN CUSTOM DIGITAL TOOLS', 280, 164, 1300, 50, { size: 24, bold: true, color: C.lav });
  text_(s, 'Bonus', 128, 480, 200, 60, { size: 32, color: C.pale, middle: true });
  pill_(s, 'Do it any time', 260, 484, 260, 52, C.lav, C.dark, null, 24);
  text_(s, 'A Professional HTML Email', 128, 560, 1664, 160, { size: 120, bold: true, font: F.display, color: C.bg });
  text_(s, 'Have Gemini design a polished email in your district’s colors, then open it in Chrome and paste it into Gmail.',
        128, 740, 1500, 110, { size: 32, color: C.paler });
  text_(s, 'Erie 1 BOCES TIF · About 10 minutes · No Apps Script needed', 128, 940, 1400, 40, { size: 24, color: C.pale });
  notes_(s, 'A quick bonus you can do any time, before or after any module. No Apps Script this time: just Gemini, Notepad, Chrome and Gmail. You will use it for newsletters, reminders and announcements all year.');
}

function bnMake_(s) {
  page_(s, 'WHAT YOU’LL MAKE', 'An email that looks like a design team made it');
  // A small sample email
  shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, 128, 320, 860, 560, C.card, C.line);
  shape_(s, SlidesApp.ShapeType.RECTANGLE, 129, 321, 858, 130, C.main);
  shape_(s, SlidesApp.ShapeType.ELLIPSE, 164, 351, 70, 70, C.card);
  try { s.insertImage(LOGO_URL, 172 * P, 359 * P, 54 * P, 54 * P); } catch (e) { /* the logo is optional */ }
  text_(s, 'ERIE 1 BOCES TIF', 258, 350, 700, 34, { size: 20, bold: true, color: C.paler });
  text_(s, 'Tech Tips for Teachers', 258, 382, 700, 50, { size: 36, bold: true, color: C.bg });
  text_(s, 'Hello, teachers! Here are this month’s quick wins…', 168, 480, 780, 50, { size: 26, color: C.ink });
  text_(s, 'Coming up', 168, 540, 780, 50, { size: 30, bold: true, color: C.dark });
  const box = shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, 168, 600, 780, 110, C.tint);
  box.getText().setText('Tue., Jan. 13: Google Classroom drop-in\nAll month: 15-minute coaching sessions');
  styleText_(box.getText(), { size: 24, color: C.ink, line: 130 });
  box.setContentAlignment(SlidesApp.ContentAlignment.MIDDLE);
  pill_(s, 'Book a coaching session', 168, 750, 380, 70, C.main, C.bg, null, 26);
  // What it's good for
  text_(s, 'Great for', 1056, 330, 736, 50, { size: 32, bold: true, color: C.grey });
  text_(s, '•  Tech tips for your teachers\n•  Family newsletters\n•  Event and training reminders\n•  Staff announcements',
        1056, 390, 736, 300, { size: 36, color: C.ink, line: 150 });
  text_(s, 'It goes out from your own Gmail, so readers can reply like any other email.', 1056, 720, 736, 140, { size: 28, color: C.body });
  notes_(s, 'A header in your district’s colors with your logo, clear headings, highlighted boxes and a real button. It still comes from your Gmail account, so replies come straight back to you. This one is a sample with made-up details.');
}

function bnHops_(s) {
  page_(s, 'HOW IT GETS THERE', 'Four hops, about ten minutes');
  [['Gemini', 'Writes the email as HTML'], ['Notepad', 'Saves it as a .html file'],
   ['Chrome', 'Opens it so you can copy the look'], ['Gmail', 'Sends it, look and all']
  ].forEach(function (c, i) {
    const x = 128 + i * 424;
    shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, x, 360, 352, 380, i === 2 ? C.tint : C.card, i === 2 ? C.lav : C.line);
    text_(s, String(i + 1), x + 32, 390, 288, 90, { size: 72, bold: true, font: F.display, color: C.main });
    text_(s, c[0], x + 32, 490, 288, 70, { size: 44, bold: true, font: F.display, color: C.ink });
    text_(s, c[1], x + 32, 570, 288, 150, { size: 28, color: C.body });
    if (i < 3) shape_(s, SlidesApp.ShapeType.RIGHT_ARROW, x + 360, 532, 56, 36, '#7FB2DA');
  });
  text_(s, 'Chrome is the step people skip. It’s the one that makes this work.', 128, 800, 1664, 60, { size: 32, color: C.dark });
  notes_(s, 'Gemini writes the code, Notepad saves it as a file, Chrome turns the code into the finished design, and Gmail sends it. The Chrome step is the one people want to skip, and it is the one that makes the whole thing work. Next slide explains why.');
}

function bnTrick_(s) {
  background_(s, C.main);
  text_(s, 'THE TRICK', 128, 200, 1664, 40, { size: 24, bold: true, color: C.paler });
  text_(s, 'Copy what you see, not the code.', 128, 260, 1664, 150, { size: 96, bold: true, font: F.display, color: C.bg });
  text_(s, 'Paste HTML code into Gmail and readers see a wall of code.', 128, 470, 1600, 80, { size: 44, color: C.bg });
  text_(s, 'Open it in Chrome and copy the finished page instead. Chrome copies the formatting with the words, and Gmail keeps it when you paste.',
        128, 580, 1500, 140, { size: 32, color: C.tint });
  text_(s, footer_, 128, 990, 1664, 40, { size: 24, color: C.paler });
  notes_(s, 'HTML is the code behind every web page. When Chrome opens an HTML file, it shows the finished design. Select it all and copy, and Chrome puts the formatted version on the clipboard, not the code. Gmail keeps that formatting when you paste.');
}

function bnPrompt_(s) {
  promptSlide_(s, 'STEPS 1–2', 'Ask Gemini, with the Brand Kit', 'Prompt for Gemini (full version on the course site)',
    ['Write an HTML email for me. What it’s for: [ ]  Who it’s going to: [ ]  What it should say: [your notes]  Button: [ ]',
     'Make it email-safe: tables, inline styles, common fonts. Style it with your district’s branding from your Brand Kit below: [paste the Brand Kit prompt]'],
    ['Add the Brand Kit prompt', 'Copy it from the Brand Kit page in the course. It brings your district’s colors and logo.'],
    ['No student names', 'Write “a student won the spelling bee.” Add names in Gmail if you need to.']);
  notes_(s, 'Jot your notes first: the news, the dates, anything people need to do, and a link if there is a form. Bullet points are fine; Gemini turns them into friendly sentences. The "email-safe" part is already written in the full prompt, so you do not need to understand it. Then paste in the Brand Kit prompt and send.');
}

function bnSave_(s) {
  page_(s, 'STEP 3', 'Save the HTML as a file', { bg: C.tint, eyebrow: C.dark, footer: C.body });
  text_(s, 'Copy Gemini’s code block, paste it into Notepad, then File › Save as:', 128, 310, 1664, 60, { size: 32, color: C.body });
  grid_(s, 128, 390, [600, 1064], 84, [
    ['Setting', 'Choose'],
    ['File name', 'newsletter.html'],
    ['Save as type', 'All files (*.*)'],
    ['Encoding', 'UTF-8']
  ]);
  shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, 128, 760, 1664, 110, '#fff6e0', '#e8c977');
  text_(s, 'The ending matters. Saved as newsletter.html.txt, Chrome shows the code instead of the email.',
        168, 760, 1584, 110, { size: 30, bold: true, color: '#5c4300', middle: true });
  notes_(s, 'Press the Windows key, type Notepad, press Enter, and paste. In Save as, pick a folder you will remember. The two settings that matter are Save as type: All files, so it does not become a .txt file, and Encoding: UTF-8, so apostrophes and dashes come through.');
}

function bnPaste_(s) {
  page_(s, 'STEPS 4–6', 'Open, copy, paste');
  [['Open in Chrome', 'Right-click the file › Open with › Google Chrome.'],
   ['Copy what you see', 'Click the email, then Ctrl+A and Ctrl+C.'],
   ['Paste into Gmail', 'Compose, click in the message, Ctrl+V. Send a test to yourself first.']
  ].forEach(function (c, i) {
    const x = 128 + i * 565;
    shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, x, 330, 533, 420, C.card, C.line);
    text_(s, String(i + 4), x + 40, 360, 120, 90, { size: 72, bold: true, font: F.display, color: C.main });
    text_(s, c[0], x + 40, 460, 453, 70, { size: 40, bold: true, font: F.display, color: C.ink });
    text_(s, c[1], x + 40, 540, 453, 190, { size: 30, color: C.body });
  });
  text_(s, 'Fix small wording right in Gmail. For bigger changes, ask Gemini, save over the file and copy again.',
        128, 800, 1664, 110, { size: 32, color: C.body });
  notes_(s, 'If double-clicking opens Edge, right-click and choose Open with, Google Chrome, or drag the file onto a Chrome window. Read it over before you copy. After you paste, send it to yourself and check it on your phone too. Use BCC for a family list.');
}

function bnTroubleshoot_(s) {
  page_(s, 'IF SOMETHING GOES WRONG', 'Common problems with HTML email');
  grid_(s, 128, 310, [760, 904], 76, [
    ['What you see', 'What to do'],
    ['Chrome shows code', 'Save as type: All files, name ending .html'],
    ['Odd characters like â€™', 'Save again with UTF-8 encoding'],
    ['The logo or a picture is missing', 'Ask for full https:// image links'],
    ['Plain or squished in Gmail', 'Ask for tables and inline styles only'],
    ['Gmail says “[Message clipped]”', 'Make it shorter, or split it in two']
  ]);
  text_(s, 'Practice first with the example email on the course site. Send it only to yourself.', 128, 800, 1664, 60, { size: 32, color: C.body });
  notes_(s, 'Most problems come from saving the file: the wrong type or the wrong encoding. Pictures have to live online, so images from your computer will not come through. If Gmail strips the layout, ask Gemini to rebuild it with tables and inline styles, 600 pixels wide.');
}

function bnDone_(s) {
  background_(s, C.dark);
  text_(s, 'YOU’RE DONE WHEN', 128, 128, 1664, 40, { size: 24, bold: true, color: C.lav });
  ['A saved .html file opens as an email in Chrome', 'Your test email looks right on your phone']
    .forEach(function (t, i) {
      text_(s, '✓', 128, 200 + i * 92, 70, 70, { size: 44, bold: true, color: C.lav });
      text_(s, t, 210, 200 + i * 92, 1580, 70, { size: 44, color: C.bg });
    });
  s.insertLine(SlidesApp.LineCategory.STRAIGHT, 128 * P, 470 * P, 1792 * P, 470 * P)
    .setWeight(1.5).getLineFill().setSolidFill(C.rule);
  text_(s, 'TRY THIS', 128, 510, 1664, 40, { size: 24, bold: true, color: C.lav });
  text_(s, 'Reuse your design', 128, 560, 1664, 100, { size: 72, bold: true, font: F.display, color: C.bg });
  text_(s, 'Paste your old file’s code into Gemini with new notes, or save the email as a Gmail template.',
        128, 690, 1500, 120, { size: 32, color: C.paler });
  text_(s, footer_, 128, 990, 1664, 40, { size: 24, color: C.pale });
  notes_(s, 'Mark the bonus complete on the course site. Next time, open your old .html file in Notepad, copy the code into Gemini and say "Use this same design for a new email." Or turn on Gmail templates in Settings, Advanced, and save your pasted email as a template.');
}
