function doGet() {
  return HtmlService.createTemplateFromFile("index")
    .evaluate()
    .setTitle("Factory Buys Web App");
}

function getPageContent(page) {
  if (page === "index") {
    return HtmlService.createHtmlOutputFromFile("index").getContent();
  } else if (page === "invupdate") {
    return HtmlService.createHtmlOutputFromFile("invupdate").getContent();
  } else if (page === "pricereview") {
    return HtmlService.createHtmlOutputFromFile("pricereview").getContent();
  }
  return "<h1>404 - Page Not Found</h1>";
}

function include(filename) {
    return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

function getPricingData() {
  var sheetId = '1Djq1y7rXI4GlAbXH8ZZcdXqU2ONdMd_udFxkqenfKws';
  var sheet = SpreadsheetApp.openById(sheetId).getSheets()[0]; // Get first sheet
  var data = sheet.getDataRange().getValues();

  console.log(data);
  return data;
}
