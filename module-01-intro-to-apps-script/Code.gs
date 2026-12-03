/**
 * Tell Me About Yourself — a Google Form replacement built with Apps Script.
 *
 * Code.gs is the "brain" of the app. It decides what happens to the data.
 * It runs on Google's servers, inside your Google account.
 */

// The questions, in the order they appear as columns in your Sheet.
const HEADERS = ['Timestamp', 'Full name', 'Call me', 'Favorite subject',
                 'Outside of school', 'I learn best when', 'One thing to know'];

// Runs when someone opens your web app link. It sends them the Index.html page.
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Tell Me About Yourself')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// Runs when a student clicks Submit. It adds one new row to the Sheet.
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

// Tidies up an answer before it goes in the Sheet: trims spaces, limits length,
// and stops an answer that starts with "=" from being treated as a formula.
function clean_(value) {
  let text = String(value || '').trim().substring(0, 1000);
  if (/^[=+\-@]/.test(text)) text = "'" + text;
  return text;
}
