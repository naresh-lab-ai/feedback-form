function getSettings_() {
  const properties = PropertiesService.getScriptProperties();
  const spreadsheetId = properties.getProperty("SPREADSHEET_ID");
  const sheetName = properties.getProperty("SHEET_NAME") || "Responses";

  if (!spreadsheetId) {
    throw new Error("Set the SPREADSHEET_ID script property.");
  }

  return { spreadsheetId, sheetName };
}

function getAuthorizedEmail_() {
  const email = String(Session.getActiveUser().getEmail() || "")
    .trim()
    .toLowerCase();
  const allowedEmails = String(
    PropertiesService.getScriptProperties().getProperty("ADMIN_EMAILS") || "",
  )
    .split(",")
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);

  if (!email || !allowedEmails.includes(email)) {
    throw new Error("Access denied. Sign in with an authorized Google account.");
  }

  return email;
}

function doGet() {
  try {
    getAuthorizedEmail_();
    return HtmlService.createHtmlOutputFromFile("Admin")
      .setTitle("Feedback Dashboard");
  } catch (error) {
    return HtmlService.createHtmlOutput(
      `<h1>Access denied</h1><p>${escapeHtml_(error.message)}</p>`,
    ).setTitle("Feedback Dashboard");
  }
}

function getResponses() {
  getAuthorizedEmail_();
  const { spreadsheetId, sheetName } = getSettings_();
  const sheet = SpreadsheetApp.openById(spreadsheetId).getSheetByName(sheetName);

  if (!sheet || sheet.getLastRow() < 2) {
    return [];
  }

  const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, 8).getDisplayValues();
  return rows.reverse().map((row) => ({
    date: row[0],
    product: row[1],
    rating: row[2],
    nps: row[3],
    tags: row[4],
    comment: row[5],
    name: row[6],
    email: row[7],
  }));
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse_({ ok: false, error: "Missing POST body" });
    }

    const entry = JSON.parse(e.postData.contents);
    const { spreadsheetId, sheetName } = getSettings_();
    const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    const sheet = spreadsheet.getSheetByName(sheetName) || spreadsheet.insertSheet(sheetName);

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Date", "Product", "Rating", "NPS", "Tags", "Comment", "Name", "Email"]);
    }

    sheet.appendRow([
      entry.date || new Date().toISOString().slice(0, 10),
      entry.product || "",
      entry.rating || "",
      entry.nps ?? "",
      Array.isArray(entry.tags) ? entry.tags.join(", ") : "",
      entry.comment || "",
      entry.name || "Anonymous",
      entry.email || "",
    ]);

    return jsonResponse_({ ok: true });
  } catch (error) {
    return jsonResponse_({ ok: false, error: error.message });
  }
}

function jsonResponse_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function escapeHtml_(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}
