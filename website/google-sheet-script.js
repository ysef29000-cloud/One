// شيت حجوزات One Rose
// 1) اعمل Google Sheet جديد من حساب العيادة
// 2) Extensions > Apps Script، امسح اللي فيه والزق الكود ده، واعمل Save
// 3) Deploy > New deployment > Web app: Execute as "Me"، Who has access "Anyone" > Deploy
// 4) انسخ لينك الـ Web app وابعته (بيتحط في SHEET_URL جوه index.html)
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var d = JSON.parse(e.postData.contents);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["وقت التسجيل","الاسم","الموبايل","الإيميل","القسم","الخدمة","السعر","اليوم","الساعة","اتأكد؟","ملاحظات","جاية منين"]);
    sheet.setFrozenRows(1);
    sheet.getRange("J2:J").insertCheckboxes();
  }
  sheet.appendRow([new Date(), d.name, "'" + d.phone, d.email || "", d.category, d.service, d.price, d.date, d.time, false, "", d.source || "مباشر"]);
  return ContentService.createTextOutput("ok");
}
