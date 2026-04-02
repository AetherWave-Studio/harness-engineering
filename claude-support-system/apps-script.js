/**
 * Google Apps Script - Support Ticket Webhook
 *
 * Receives POST requests from Claude Code's /support-check skill
 * and appends ticket data as a new row in the "Tickets" sheet.
 *
 * SETUP:
 * 1. Create a Google Sheet with a tab named "Tickets"
 * 2. Add headers: Date | Ticket ID | Name | Email | Type | Area | Priority | Status | Resolution | Commit | Draft Link
 * 3. Open Extensions > Apps Script
 * 4. Paste this code into Code.gs
 * 5. Deploy > New deployment > Web app > Execute as: Me > Access: Anyone
 * 6. Copy the webhook URL and add it to your support-check.md skill
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Tickets');
    var data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      data.date || new Date().toISOString(),
      data.ticketId || '',
      data.name || '',
      data.email || '',
      data.type || '',
      data.area || '',
      data.priority || '',
      data.status || '',
      data.resolution || '',
      data.commit || '',
      data.draftLink || ''
    ]);

    // Auto-resize columns for readability
    sheet.autoResizeColumns(1, 11);

    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Test function - run manually from the Apps Script editor to verify sheet access.
 * Creates a test row that you can delete afterwards.
 */
function testWrite() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Tickets');
  sheet.appendRow([
    new Date().toISOString(),
    'TEST-001',
    'Test User',
    'test@example.com',
    'Bug report',
    'Testing',
    'LOW',
    'RESOLVED',
    'Test entry - safe to delete',
    '',
    ''
  ]);
}
