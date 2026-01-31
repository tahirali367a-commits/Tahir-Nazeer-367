function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);
  
  // Worker ka data line wise save karne ke liye
  sheet.appendRow([
    new Date(), 
    data.name, 
    data.email, 
    data.phone, 
    "Active", 
    "0.00" // Initial Balance jo sirf aap manage karenge
  ]);
  
  return ContentService.createTextOutput("Data Received Successfully").setMimeType(ContentService.MimeType.TEXT);
}

function doGet(e) {
  // Ye function aapko admin panel mein worker ki list dikhane mein madad karega
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var rows = sheet.getDataRange().getValues();
  return ContentService.createTextOutput(JSON.stringify(rows)).setMimeType(ContentService.MimeType.JSON);
}
