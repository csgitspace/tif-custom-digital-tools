/**
 * Custom Unit Timer — a classroom timer themed to the unit you're teaching.
 *
 * Code.gs is the "brain." It reads your settings and presets from the Sheet when the
 * timer opens, and saves presets back when you change them on the page.
 *
 * Sheet layout:
 *   Settings tab: "Setting" and "Value" in row 1, then rows for Unit title, Theme color and Sound.
 *   Presets tab:  "Name" and "Minutes" in row 1, then one preset per row.
 */

// Runs when you open your web app link. It sends back the Index.html page.
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Unit Timer')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// Runs when the page opens. Returns the settings and presets, like:
//   { title: 'Unit 3: Ecosystems', color: '#2E6B4F', sound: 'Chime',
//     presets: [{ name: 'Warm-up', minutes: 5 }, ...] }
function getTimerData() {
  const settings = {};
  tab_('Settings').getDataRange().getValues().slice(1).forEach(function (row) {
    settings[String(row[0]).trim().toLowerCase()] = String(row[1]).trim();
  });

  // Only accept a color written like #2E6B4F. Anything else falls back to navy.
  const color = /^#[0-9a-f]{6}$/i.test(settings['theme color']) ? settings['theme color'] : '#1E4D8C';

  return {
    title: settings['unit title'] || 'Class Timer',
    color: color,
    sound: settings['sound'] || 'Chime',
    presets: readPresets_()
  };
}

// PASS 2: runs when you click Save in the settings panel.
// Replaces every preset in the Presets tab with the list from the page.
function savePresets(presets) {
  const clean = (presets || []).map(function (p) {
    return { name: clean_(p.name).substring(0, 40), minutes: Number(p.minutes) };
  }).filter(function (p) {
    return p.name && p.minutes > 0 && p.minutes <= 180;
  });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);   // wait if another save is still running
  try {
    const sheet = tab_('Presets');
    if (sheet.getLastRow() > 1) sheet.getRange(2, 1, sheet.getLastRow() - 1, 2).clearContent();
    if (clean.length) {
      sheet.getRange(2, 1, clean.length, 2)
        .setValues(clean.map(function (p) { return [p.name, p.minutes]; }));
    }
  } finally {
    lock.releaseLock();
  }
  return readPresets_();
}

// Reads the Presets tab: a name in column A and minutes in column B, from row 2 down.
function readPresets_() {
  return tab_('Presets').getDataRange().getValues().slice(1)
    .map(function (row) { return { name: String(row[0]).trim(), minutes: Number(row[1]) }; })
    .filter(function (p) { return p.name && p.minutes > 0; });
}

// Finds a tab by name, with a clear message if it's missing.
function tab_(name) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
  if (!sheet) throw new Error('Your Sheet needs a tab named "' + name + '". Check the spelling, then reload.');
  return sheet;
}

// Tidies up text before it goes in the Sheet: trims spaces and stops text
// that starts with "=" from being treated as a formula.
function clean_(value) {
  let text = String(value || '').trim();
  if (/^[=+\-@]/.test(text)) text = "'" + text;
  return text;
}
