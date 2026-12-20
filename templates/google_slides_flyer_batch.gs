/**
 * Google Slides Batch Flyer / Certificate PDF Generator (v1.1.0 Experimental)
 * Reads rows from Sheet tab 'Recipients', clones a Google Slides template (A4/Letter),
 * replaces {{TOKENS}}, saves and closes before PDF export, logs DONE status safely.
 *
 * Required Script Properties (Project Settings -> Script Properties — ZERO hardcoded IDs!):
 *   TEMPLATE_SLIDES_ID  : Google Slides master template file ID
 *   OUTPUT_FOLDER_ID    : Target Google Drive folder ID for generated PDFs
 *   SHEET_TAB_NAME      : Optional (default: "Recipients")
 */

function generateBatchFlyerPdfs() {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) {
    throw new Error('Another batch run is active. Retry shortly.');
  }

  var startMs = Date.now();
  var MAX_RUN_MS = 270000; // stop cleanly at 4.5 min (under 6 min Apps Script cap)

  try {
    var props = PropertiesService.getScriptProperties();
    var templateId = props.getProperty('TEMPLATE_SLIDES_ID');
    var outputFolderId = props.getProperty('OUTPUT_FOLDER_ID');
    var tabName = props.getProperty('SHEET_TAB_NAME') || 'Recipients';

    if (!templateId || !outputFolderId) {
      throw new Error('Set TEMPLATE_SLIDES_ID and OUTPUT_FOLDER_ID in Script Properties.');
    }

    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(tabName);
    if (!sheet) {
      throw new Error('Sheet tab not found: ' + tabName);
    }

    var lastRow = sheet.getLastRow();
    if (lastRow < 2) {
      return { processed: 0, message: 'No recipient rows found.' };
    }

    // Expected headers: RecipientID | FullName | Role_Title | IssueDate_ISO | RefCode | Status | PdfUrl
    var dataRange = sheet.getRange(2, 1, lastRow - 1, 7);
    var rows = dataRange.getValues();
    var templateFile = DriveApp.getFileById(templateId);
    var outputFolder = DriveApp.getFolderById(outputFolderId);
    var processed = 0;

    for (var i = 0; i < rows.length; i++) {
      if (Date.now() - startMs > MAX_RUN_MS) {
        Logger.log('Time guard hit after ' + processed + ' PDFs. Re-run to resume.');
        break;
      }

      var status = String(rows[i][5] || '').trim().toUpperCase();
      if (status === 'DONE') continue;

      var recId = String(rows[i][0] || '').trim();
      var fullName = String(rows[i][1] || '').trim();
      var roleTitle = String(rows[i][2] || '').trim();
      var issueDate = rows[i][3] instanceof Date
        ? Utilities.formatDate(rows[i][3], SpreadsheetApp.getActiveSpreadsheet().getSpreadsheetTimeZone(), 'yyyy-MM-dd')
        : String(rows[i][3] || '').trim();
      var refCode = String(rows[i][4] || '').trim();

      if (!fullName || !recId) {
        rows[i][5] = 'ERR_MISSING_FIELDS';
        continue;
      }

      var safeName = (recId + '_' + fullName).replace(/[\\/:*?"<>|]/g, '_').slice(0, 80);
      var copyFile = templateFile.makeCopy('TMP_' + safeName, outputFolder);
      var pres = null;

      try {
        pres = SlidesApp.openById(copyFile.getId());
        pres.replaceAllText('{{FULL_NAME}}', fullName);
        pres.replaceAllText('{{ROLE_TITLE}}', roleTitle);
        pres.replaceAllText('{{ISSUE_DATE}}', issueDate);
        pres.replaceAllText('{{REF_CODE}}', refCode);

        // CRITICAL: persist edits BEFORE exporting PDF blob!
        pres.saveAndClose();
        pres = null;

        var pdfBlob = copyFile.getAs('application/pdf').setName(safeName + '.pdf');
        var pdfFile = outputFolder.createFile(pdfBlob);

        rows[i][5] = 'DONE';
        rows[i][6] = pdfFile.getUrl();
        processed++;
      } catch (err) {
        rows[i][5] = 'ERR: ' + String(err.message || err).slice(0, 80);
      } finally {
        if (pres) {
          pres.saveAndClose();
        }
        // Clean up temporary Slides clone so Drive stays spotless
        copyFile.setTrashed(true);
      }
    }

    // Batch write back updated Status + PdfUrl columns (F:G)
    var outCols = rows.map(function (r) { return [r[5], r[6]]; });
    sheet.getRange(2, 6, outCols.length, 2).setValues(outCols);

    return { processed: processed };
  } finally {
    lock.releaseLock();
  }
}

/**
 * Helper: adds custom menu button inside Google Sheets.
 */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Flyer Batch')
    .addItem('Generate Pending PDFs', 'generateBatchFlyerPdfs')
    .addToUi();
}
