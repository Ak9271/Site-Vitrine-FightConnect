/**
 * FIGHT CONNECT — collecte des réponses dans Google Sheets
 * ---------------------------------------------------------
 * 1. Crée un Google Sheet vide → Extensions > Apps Script → colle ce code.
 * 2. Déployer > Nouveau déploiement > Type « Application Web »
 *    - Exécuter en tant que : Moi
 *    - Qui a accès : Tout le monde
 * 3. Copie l'URL /exec et colle-la dans CONFIG.ENDPOINT (index.html).
 *
 * Onglet « Réponses » : une ligne par inscription (Fichier > Télécharger > CSV).
 * Onglet « KPI »      : inscriptions / objectif, besoin confirmé, intérêt moyen.
 */

const COLS = ['date','email','ville','sports','niveau','frequence','difficulte_partenaire','interet_app','attentes','consentement_email','source'];
const GOAL = 100;

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = getSheet_('Réponses');
    if (sheet.getLastRow() === 0) sheet.appendRow(COLS);

    // Validation minimale
    const email = String(data.email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return json_({ ok: false, error: 'email' });

    const row = COLS.map(c => sanitize_(c === 'email' ? email : data[c]));

    // Pas de doublon : si l'e-mail existe déjà, on met la ligne à jour
    const emails = sheet.getLastRow() > 1 ? sheet.getRange(2, 2, sheet.getLastRow() - 1, 1).getValues().flat() : [];
    const idx = emails.indexOf(email);
    if (idx > -1) sheet.getRange(idx + 2, 1, 1, COLS.length).setValues([row]);
    else sheet.appendRow(row);

    ensureKpi_();
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Empêche l'injection de formules dans le Sheet / le CSV
function sanitize_(v) {
  const s = v == null ? '' : String(v).slice(0, 500);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function getSheet_(name) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return ss.getSheetByName(name) || ss.insertSheet(name);
}

function ensureKpi_() {
  const k = getSheet_('KPI');
  if (k.getLastRow() > 0) return;
  k.getRange('A1:B5').setValues([
    ['KPI', 'Valeur'],
    ['Inscriptions pré-launch', "=COUNTA('Réponses'!B2:B)"],
    ['Objectif atteint (%)', `=B2/${GOAL}`],
    ['Besoin confirmé (% Oui)', "=IFERROR(COUNTIF('Réponses'!G2:G,\"Oui\")/COUNTA('Réponses'!G2:G),0)"],
    ['Intérêt moyen (/5)', "=IFERROR(AVERAGE('Réponses'!H2:H),0)"]
  ]);
  k.getRange('B3:B4').setNumberFormat('0%');
  k.getRange('B5').setNumberFormat('0.0');
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
