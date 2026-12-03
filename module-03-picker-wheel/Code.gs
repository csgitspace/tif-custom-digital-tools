/**
 * Classroom Picker Wheel — spins to pick a name from one of your class lists.
 *
 * Code.gs is the "brain." This time its only job is to read your class lists
 * from the Sheet and hand them to the page. Index.html does all the spinning.
 *
 * Sheet layout: one tab per class. "Name" in A1, then one name per row below it.
 */

// Runs when you open your web app link. It sends back the Index.html page.
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Picker Wheel')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// Runs when the page loads. Returns every class and its names, like:
//   { 'Period 1': ['Sam', 'Riley'], 'Period 3': ['Jordan', 'Avery'] }
function getClasses() {
  const classes = {};
  SpreadsheetApp.getActiveSpreadsheet().getSheets().forEach(function (sheet) {
    const lastRow = sheet.getLastRow();
    if (lastRow < 2) return;   // skip tabs with no names yet

    // Column A, from row 2 (under the "Name" header) to the last row.
    const names = sheet.getRange(2, 1, lastRow - 1, 1).getValues()
      .map(function (row) { return String(row[0]).trim(); })
      .filter(function (name) { return name !== ''; });

    if (names.length) classes[sheet.getName()] = names;
  });
  return classes;
}
