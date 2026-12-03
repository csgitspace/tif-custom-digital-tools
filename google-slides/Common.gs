/**
 * Builds the course decks as Google Slides presentations in your Drive.
 * Each module has its own file (Module3.gs, Module4.gs, ...) with a buildModuleNDeck function.
 * Run one from the Apps Script editor; the link is printed in the Execution log.
 * Running it again makes a fresh copy and never changes one you've already edited.
 *
 * This file holds the shared pieces: colors, fonts and the building blocks every slide uses.
 */

// Positions below are in pixels on a 1920 × 1080 slide, the same as the course deck.
// Google Slides measures in points (720 × 405), so everything is scaled by P.
const P = 720 / 1920;

const C = {
  bg: '#F5F8FB', tint: '#EAF1F8', card: '#FCFDFE', line: '#D7E2EE', lav: '#C9DCEF',
  main: '#1E4D8C', dark: '#12305A', ink: '#13213A', body: '#34435A', grey: '#5A6472',
  code: '#0E1F35', codeInk: '#E8F0F8', codeDim: '#7FB2DA', pale: '#C3D6EA', paler: '#DFE9F4', rule: '#3E6596'
};
const F = { display: 'Bricolage Grotesque', body: 'Atkinson Hyperlegible', mono: 'JetBrains Mono' };
const LOGO_URL = 'https://files.smartsites.parentsquare.com/4898/TIFLogo_1796262204.jpg';

// The footer text for the deck being built. makeDeck_ sets it.
let footer_ = '';

// Makes a new presentation and adds one slide per function in makers, in order.
function makeDeck_(title, footer, makers) {
  footer_ = footer;
  const deck = SlidesApp.create(title);
  deck.getSlides().forEach(function (s) { s.remove(); });   // start with no slides
  makers.forEach(function (make) { make(deck.appendSlide(SlidesApp.PredefinedLayout.BLANK)); });
  Logger.log('Done! Open your slides: ' + deck.getUrl());
  return deck.getUrl();
}

// ---------- Building blocks ----------

// The standard slide: background, small uppercase label, big title and footer.
function page_(s, eyebrow, title, o) {
  o = o || {};
  background_(s, o.bg || C.bg);
  text_(s, eyebrow, 128, 128, 1664, 40, { size: 24, bold: true, color: o.eyebrow || C.main });
  text_(s, title, 128, 172, 1664, 110, { size: 72, bold: true, font: F.display, color: o.title || C.ink });
  text_(s, footer_, 128, 990, 1664, 40, { size: 24, color: o.footer || C.grey });
}

// A module's cover: dark background, the TIF logo, the module label, title and subtitle.
function coverSlide_(s, label, title, subtitle, notes) {
  background_(s, C.dark);
  shape_(s, SlidesApp.ShapeType.ELLIPSE, 128, 128, 120, 120, C.card);
  try { s.insertImage(LOGO_URL, 143 * P, 143 * P, 90 * P, 90 * P); } catch (e) { /* the logo is optional */ }
  text_(s, 'CREATING YOUR OWN CUSTOM DIGITAL TOOLS', 280, 164, 1300, 50, { size: 24, bold: true, color: C.lav });
  text_(s, label, 128, 500, 800, 50, { size: 32, color: C.pale });
  text_(s, title, 128, 560, 1664, 160, { size: 120, bold: true, font: F.display, color: C.bg });
  text_(s, subtitle, 128, 740, 1500, 110, { size: 32, color: C.paler });
  text_(s, 'Erie 1 BOCES TIF · About 15 minutes', 128, 940, 1200, 40, { size: 24, color: C.pale });
  notes_(s, notes);
}

// "You're done when": dark background, check marks, and what's up next.
function doneSlide_(s, checks, nextLabel, nextTitle, notes) {
  background_(s, C.dark);
  text_(s, 'YOU’RE DONE WHEN', 128, 128, 1664, 40, { size: 24, bold: true, color: C.lav });
  checks.forEach(function (t, i) {
    text_(s, '✓', 128, 200 + i * 92, 70, 70, { size: 44, bold: true, color: C.lav });
    text_(s, t, 210, 200 + i * 92, 1580, 70, { size: 44, color: C.bg });
  });
  s.insertLine(SlidesApp.LineCategory.STRAIGHT, 128 * P, 560 * P, 1792 * P, 560 * P)
    .setWeight(1.5).getLineFill().setSolidFill(C.rule);
  text_(s, nextLabel, 128, 600, 1664, 40, { size: 24, bold: true, color: C.lav });
  text_(s, nextTitle, 128, 650, 1664, 110, { size: 72, bold: true, font: F.display, color: C.bg });
  text_(s, footer_, 128, 990, 1664, 40, { size: 24, color: C.pale });
  notes_(s, notes);
}

// Numbered step cards in a row, like the five-step recipe.
function stepCards_(s, items, y, h, bg) {
  const gap = 24, w = (1664 - gap * (items.length - 1)) / items.length;
  items.forEach(function (c, i) {
    const x = 128 + i * (w + gap);
    shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, x, y, w, h, bg || C.card, bg ? null : C.line);
    text_(s, String(i + 1), x + 28, y + 24, w - 56, 90, { size: 72, bold: true, font: F.display, color: C.main });
    text_(s, c[0], x + 28, y + 124, w - 56, 90, { size: 30, bold: true, color: C.ink });
    text_(s, c[1], x + 28, y + 214, w - 56, h - 230, { size: 24, color: C.grey });
  });
}

// Three cards with a title and a sentence, like "Test it".
function threeCards_(s, items, y, h) {
  items.forEach(function (c, i) {
    const x = 128 + i * 565;
    shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, x, y, 533, h, C.card, C.line);
    text_(s, c[0], x + 40, y + 36, 453, 70, { size: 40, bold: true, font: F.display, color: C.ink });
    text_(s, c[1], x + 40, y + 120, 453, h - 140, { size: 30, color: C.body });
  });
}

// A "Prompt for Gemini" slide: a dark code card with a label and two paragraphs on the left,
// and two tip cards ([title, text]) on the right.
function promptSlide_(s, eyebrow, title, label, paragraphs, tip1, tip2) {
  page_(s, eyebrow, title);
  shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, 128, 330, 1048, 540, C.code);
  text_(s, label, 168, 364, 968, 40, { size: 24, font: F.mono, color: C.codeDim });
  text_(s, paragraphs[0], 168, 424, 968, 190, { size: 24, font: F.mono, color: C.codeInk, line: 140 });
  text_(s, paragraphs[1], 168, 630, 968, 200, { size: 24, font: F.mono, color: C.codeInk, line: 140 });

  shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, 1224, 330, 568, 230, C.tint, C.lav);
  text_(s, tip1[0], 1252, 358, 512, 40, { size: 24, bold: true, color: C.dark });
  text_(s, tip1[1], 1252, 406, 512, 140, { size: 24, color: C.body });
  shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, 1224, 590, 568, 230, C.card, C.line);
  text_(s, tip2[0], 1252, 618, 512, 40, { size: 24, bold: true, color: C.ink });
  text_(s, tip2[1], 1252, 666, 512, 140, { size: 24, color: C.body });
}

function background_(s, color) {
  s.getBackground().setSolidFill(color);
}

// A text box. Sizes are in deck pixels and get scaled to points.
// An empty string becomes a space, because Slides can't style a box with no text (like a blank table cell).
function text_(s, str, x, y, w, h, o) {
  const box = s.insertTextBox(String(str) || ' ', x * P, y * P, w * P, h * P);
  styleText_(box.getText(), o);
  box.setContentAlignment(o.middle ? SlidesApp.ContentAlignment.MIDDLE : SlidesApp.ContentAlignment.TOP);
  return box;
}

function styleText_(range, o) {
  range.getTextStyle()
    .setFontFamily(o.font || F.body)
    .setFontSize(Math.round((o.size || 32) * P * 2) / 2)
    .setForegroundColor(o.color || C.ink)
    .setBold(!!o.bold);
  range.getParagraphStyle()
    .setParagraphAlignment(o.center ? SlidesApp.ParagraphAlignment.CENTER : SlidesApp.ParagraphAlignment.START)
    .setLineSpacing(o.line || 110)
    .setSpaceAbove(0).setSpaceBelow(0);
}

// A filled shape with an optional border. Pass null for no fill.
function shape_(s, type, x, y, w, h, fill, border) {
  const shape = s.insertShape(type, x * P, y * P, w * P, h * P);
  if (fill) shape.getFill().setSolidFill(fill); else shape.getFill().setTransparent();
  if (border) shape.getBorder().setWeight(1).getLineFill().setSolidFill(border);
  else shape.getBorder().setTransparent();
  return shape;
}

// A rounded "pill" with centered text, like the deck's buttons and chips.
function pill_(s, str, x, y, w, h, fill, color, border, size) {
  const shape = shape_(s, SlidesApp.ShapeType.ROUND_RECTANGLE, x, y, w, h, fill, border);
  shape.getText().setText(str);
  styleText_(shape.getText(), { size: size || 32, bold: true, color: color, center: true });
  shape.setContentAlignment(SlidesApp.ContentAlignment.MIDDLE);
  return shape;
}

// A simple table drawn with shapes, so it matches the deck's soft borders.
// The first row is the header.
function grid_(s, x, y, widths, rowH, rows) {
  const total = widths.reduce(function (a, b) { return a + b; }, 0);
  shape_(s, SlidesApp.ShapeType.RECTANGLE, x, y, total, rowH * rows.length, C.card, C.line);
  shape_(s, SlidesApp.ShapeType.RECTANGLE, x, y, total, rowH, C.tint, C.line);
  rows.forEach(function (row, r) {
    if (r > 1) {
      s.insertLine(SlidesApp.LineCategory.STRAIGHT, x * P, (y + r * rowH) * P, (x + total) * P, (y + r * rowH) * P)
        .setWeight(1).getLineFill().setSolidFill(C.line);
    }
    let cx = x;
    row.forEach(function (cell, c) {
      text_(s, cell, cx + 20, y + r * rowH, widths[c] - 40, rowH,
            { size: 32, bold: r === 0, color: C.ink, middle: true });
      cx += widths[c];
    });
  });
}

// The picker wheel: eight slices in TIF navy blues, a white hub and a pointer on the right.
function wheel_(s, x, y, size) {
  try {
    const data = Charts.newDataTable()
      .addColumn(Charts.ColumnType.STRING, 'Slice')
      .addColumn(Charts.ColumnType.NUMBER, 'Size');
    for (let i = 0; i < 8; i++) data.addRow(['Slice ' + (i + 1), 1]);
    const chart = Charts.newPieChart()
      .setDataTable(data.build())
      .setColors([C.main, '#7FB2DA', C.dark, C.lav, C.main, '#7FB2DA', C.dark, C.lav])
      .setLegendPosition(Charts.Position.NONE)
      .setDimensions(600, 600)
      .setOption('pieSliceText', 'none')
      .setOption('pieSliceBorderColor', C.bg)
      .setOption('backgroundColor', C.bg)
      .setOption('chartArea', { left: 0, top: 0, width: '100%', height: '100%' })
      .build();
    s.insertImage(chart.getAs('image/png'), (x + 8) * P, (y + 8) * P, (size - 16) * P, (size - 16) * P);
  } catch (e) {
    shape_(s, SlidesApp.ShapeType.ELLIPSE, x + 20, y + 20, size - 40, size - 40, C.main);   // plain wheel if charts fail
  }
  const hub = 88;
  shape_(s, SlidesApp.ShapeType.ELLIPSE, x + (size - hub) / 2, y + (size - hub) / 2, hub, hub, C.card);
  const pointer = shape_(s, SlidesApp.ShapeType.TRIANGLE, x + size - 30, y + size / 2 - 28, 56, 46, C.ink);
  pointer.setRotation(270);   // point left, at the wheel
}

function notes_(s, str) {
  s.getNotesPage().getSpeakerNotesShape().getText().setText(str);
}
