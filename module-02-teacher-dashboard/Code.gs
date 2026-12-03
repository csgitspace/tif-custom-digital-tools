/**
 * Tell Me About Yourself — now with a private teacher dashboard.
 *
 * Code.gs is the "brain" of the app. It decides what happens to the data.
 * It runs on Google's servers, inside your Google account.
 *
 * Two pages, one link:
 *   .../exec              shows Index.html (the form students fill out)
 *   .../exec?page=admin   shows Admin.html (your dashboard), but only for you
 */

// Put your own district email here. Only this account can see the dashboard.
const TEACHER_EMAIL = 'your.name@yourdistrict.org';

// The questions, in the order they appear as columns in your Sheet.
const HEADERS = ['Timestamp', 'Full name', 'Call me', 'Favorite subject',
                 'Outside of school', 'I learn best when', 'One thing to know'];

// Runs when someone opens your web app link.
// The part after "?" tells it which page to show.
function doGet(e) {
  const page = (e && e.parameter && e.parameter.page) || '';

  if (page === 'admin') {
    if (!isTeacher_()) {
      return HtmlService.createHtmlOutput(
        '<p style="font-family:sans-serif;padding:40px;text-align:center">' +
        'This page is for the teacher. Students, please use the link your teacher gave you.</p>')
        .setTitle('Teacher only');
    }
    return HtmlService.createHtmlOutputFromFile('Admin')
      .setTitle('Teacher Dashboard')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1');
  }

  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Tell Me About Yourself')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// Runs when a student clicks Submit. It adds one new row to the Sheet.
// (This is the same as Module 1.)
function saveResponse(form) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];

  // First submission ever? Add the column headers.
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  }

  if (!clean_(form.fullName)) {
    throw new Error('Please enter your name.');
  }

  sheet.appendRow([
    new Date(),
    clean_(form.fullName),
    clean_(form.callMe),
    clean_(form.subject),
    clean_(form.outside),
    clean_(form.learnBest),
    clean_(form.oneThing)
  ]);

  return 'Thanks, ' + (clean_(form.callMe) || clean_(form.fullName)) + '!';
}

// NEW: runs when the dashboard opens. It reads every answer and sends back a summary.
// It checks who is asking first, because anyone could try to call it.
function getDashboard() {
  if (!isTeacher_()) {
    throw new Error('This page is for the teacher.');
  }

  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  const lastRow = sheet.getLastRow();
  const summary = { total: 0, subjects: {}, learnBest: {}, students: [] };
  if (lastRow < 2) return summary;   // only the header row, or an empty Sheet

  // Read rows 2 to the end, all 7 columns, in one go.
  const rows = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
  const zone = Session.getScriptTimeZone();

  rows.forEach(function (row) {
    if (!row[1]) return;   // skip blank rows
    const subject = row[3] || 'No answer';
    const learn = row[5] || 'No answer';
    summary.subjects[subject] = (summary.subjects[subject] || 0) + 1;
    summary.learnBest[learn] = (summary.learnBest[learn] || 0) + 1;
    summary.students.push({
      // Dates can't travel to the page, so turn them into text first.
      when: row[0] instanceof Date ? Utilities.formatDate(row[0], zone, 'MMM d, h:mm a') : String(row[0]),
      name: String(row[1]),
      callMe: String(row[2]),
      subject: String(row[3]),
      outside: String(row[4]),
      learnBest: String(row[5]),
      oneThing: String(row[6])
    });
  });

  summary.total = summary.students.length;
  summary.students.reverse();   // newest first
  return summary;
}

// True when the person who opened the page is signed in as the teacher.
function isTeacher_() {
  const email = Session.getActiveUser().getEmail();
  return email !== '' && email.toLowerCase() === TEACHER_EMAIL.toLowerCase();
}

// Tidies up an answer before it goes in the Sheet: trims spaces, limits length,
// and stops an answer that starts with "=" from being treated as a formula.
function clean_(value) {
  let text = String(value || '').trim().substring(0, 1000);
  if (/^[=+\-@]/.test(text)) text = "'" + text;
  return text;
}
