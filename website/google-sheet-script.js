// شيت حجوزات One Rose: Extensions > Apps Script، الصق، Save، وبعدين Deploy > Manage deployments > New version
function doPost(e) {
  addRow(JSON.parse(e.postData.contents));
  return ContentService.createTextOutput("ok");
}
function doGet(e) {
  addRow({name:"تجربة - امسحوها", phone:"0", category:"اختبار", service:"اختبار الربط", price:"0", date:"-", time:"-", source:"test"});
  return ContentService.createTextOutput("الشيت شغال ✔");
}
function addRow(d) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var row = sheet.getRange("A:A").getValues().filter(String).length + 1;
  if (row === 1) {
    sheet.getRange(1,1,1,12).setValues([["وقت التسجيل","الاسم","الموبايل","الإيميل","القسم","الخدمة","السعر","اليوم","الساعة","اتأكد؟","ملاحظات","جاية منين"]]);
    sheet.setFrozenRows(1);
    row = 2;
  }
  sheet.getRange(row,1,1,12).setValues([[new Date(), d.name, "'" + d.phone, d.email || "", d.category, d.service, d.price, d.date, d.time, false, "", d.source || "مباشر"]]);
  sheet.getRange(row,10).insertCheckboxes();
}
