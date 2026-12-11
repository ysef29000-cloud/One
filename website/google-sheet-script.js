// يتحط في Google Sheet: Extensions > Apps Script، وبعدين Deploy > New deployment > Web app (Anyone)
// وانسخ الرابط في SHEET_URL جوه index.html
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var d = JSON.parse(e.postData.contents);
  if (sheet.getLastRow() === 0) sheet.appendRow(["التاريخ","الاسم","الموبايل","الخدمة","الوقت","جاية منين"]);
  sheet.appendRow([d.date, d.name, d.phone, d.service, d.time, d.source]);
  return ContentService.createTextOutput("ok");
}
