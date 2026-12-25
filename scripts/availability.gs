/**
 * Read-only availability service, bound to the existing Buchungsanfragen sheet.
 * Deploy as a web app, execute as owner, with access for anyone.
 * The response contains ONLY arrival/departure dates, never guest information.
 * OAuth scope: https://www.googleapis.com/auth/spreadsheets.readonly
 * Advanced service: Sheets API v4 (see availability-manifest.json).
 */
function doGet() {
 try {
  var values = Sheets.Spreadsheets.Values.get(
   '1FoCS9L46vp3rGuXlePwf-eUIa0mF2CYhYHhPd5sKkkA', "'Anfragen'!B:D",
   {valueRenderOption:'UNFORMATTED_VALUE', dateTimeRenderOption:'SERIAL_NUMBER'}
  ).values || [];
  if (!values.length || values[0].join('|') !== 'Status|Anreise|Abreise') throw new Error('invalid_headers');
  if (values.length > 10000) throw new Error('too_many_rows');
  var rows = values.slice(1);
  var blocking = ['bestätigt','gebucht','belegt','blockiert','eigennutzung','reserviert'];
  var nonBlocking = ['neu','anfrage','offen','storniert','abgelehnt','abgesagt'];
  var intervals = [];
  rows.forEach(function(row) {
   if (row.every(function(value) { return value === ''; })) return;
   var status = String(row[0]).trim().toLowerCase();
   if (nonBlocking.indexOf(status) !== -1) return;
   if (blocking.indexOf(status) === -1) throw new Error('unknown_status');
   var arrival = availabilityDate_(row[1]);
   var departure = availabilityDate_(row[2]);
   if (!arrival || !departure || departure <= arrival) throw new Error('invalid_dates');
   intervals.push({arrival:arrival, departure:departure});
  });
  return availabilityJson_({ok:true, intervals:intervals});
 } catch (error) {
  // Fail closed; do not expose source data, row contents or exception details.
  return availabilityJson_({ok:false, error:'unavailable'});
 }
}

function availabilityDate_(value) {
 if (typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= 2958465) return new Date(Date.UTC(1899,11,30) + value * 86400000).toISOString().slice(0,10);
 if (value instanceof Date && !isNaN(value.getTime())) return Utilities.formatDate(value, 'Europe/Berlin', 'yyyy-MM-dd');
 var text = String(value).trim();
 if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return '';
 var date = new Date(text + 'T12:00:00Z');
 return !isNaN(date.getTime()) && date.toISOString().slice(0,10) === text ? text : '';
}

function availabilityJson_(value) {
 return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
}
