// Treehouse Holiday Party — score collector.
// Paste this into Extensions > Apps Script in a new Google Sheet,
// then Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).

const SHEET_NAME = 'Scores';

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  getSheet_().appendRow([
    new Date(),
    String(d.game || '').slice(0, 20),
    String(d.name || '').slice(0, 60),
    Number(d.points) || 0,
    Number(d.total) || 0,
    Number(d.seconds) || 0
  ]);
  return json_({ ok: true });
}

function doGet() {
  const rows = getSheet_().getDataRange().getValues().slice(1).map(r => ({
    game: r[1], name: r[2], points: r[3], total: r[4], seconds: r[5]
  }));
  return json_(rows);
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(['Submitted', 'Game', 'Name', 'Points', 'Out of', 'Seconds']);
  }
  return sh;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
