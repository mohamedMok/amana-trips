/**
 * ============================================================================
 * AMANA TRIPS — Réception des demandes (Google Apps Script)
 * ----------------------------------------------------------------------------
 * Rôle : reçoit les demandes du site, ÉCRIT UNE LIGNE dans un Google Sheet
 *        (= ton "fichier Excel en ligne") ET t'envoie un EMAIL de notification.
 *
 * Installation : voir README.md, section "Brancher l'envoi des demandes".
 * En résumé :
 *   1. Crée un Google Sheet, ouvre Extensions > Apps Script.
 *   2. Colle ce fichier, remplace NOTIFY_EMAIL par ta boîte mail.
 *   3. Déploie : Déployer > Nouveau déploiement > Application Web
 *      - Exécuter en tant que : Moi
 *      - Qui a accès : Tout le monde
 *   4. Copie l'URL et colle-la dans AMANA_CONFIG.formEndpoint (script.js).
 * ============================================================================
 */

// >>> Destinataires des notifications (séparés par une virgule) <<<
const NOTIFY_EMAIL = "mebroukhafsaa@gmail.com,info@mohamedmokhtari.com";
const SHEET_NAME   = "Demandes"; // nom de l'onglet du Sheet

// Ordre des colonnes dans le Sheet (l'en-tête est créé automatiquement)
const COLUMNS = [
  "date", "parcours", "nom", "email", "personnes", "composition",
  "destination", "dates", "hebergement", "budget", "offre",
  "contraintes", "message",
];

function doPost(e) {
  var raw = "";
  try {
    raw = (e && e.postData && e.postData.contents) || "";
    Logger.log("Reçu : " + raw);

    var data = {};
    try { data = JSON.parse(raw); } catch (_) { data = {}; }

    // Ajoute la date si absente (secours)
    if (!data.date) data.date = new Date().toLocaleString("fr-FR");

    var sheet = getSheet_();
    if (sheet.getLastRow() === 0) sheet.appendRow(COLUMNS);
    sheet.appendRow(COLUMNS.map(function (k) { return data[k] || ""; }));

    sendNotification_(data, raw);
    return json_({ ok: true });
  } catch (err) {
    Logger.log("Erreur : " + err);
    // On envoie quand même le dump brut pour diagnostiquer
    try {
      MailApp.sendEmail(
        NOTIFY_EMAIL,
        "⚠️ Amana — erreur de traitement",
        "Erreur : " + String(err) + "\n\nDonnées brutes reçues :\n" + (raw || "(vide)")
      );
    } catch (_) {}
    return json_({ ok: false, error: String(err) });
  }
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
}

function sendNotification_(data, raw) {
  var subject = "🧭 Nouvelle demande Amana — " + (data.parcours || "voyage");

  // Tous les champs connus (même vides), puis les extras éventuels
  var known = COLUMNS.map(function (k) {
    var v = data[k];
    return "• " + k + " : " + (v ? v : "—");
  }).join("\n");

  var extras = Object.keys(data)
    .filter(function (k) { return COLUMNS.indexOf(k) === -1; })
    .map(function (k) { return "• " + k + " : " + data[k]; })
    .join("\n");

  var body =
    "Une nouvelle demande vient d'arriver via le site Amana Trips :\n\n" +
    known +
    (extras ? "\n\n— Champs additionnels —\n" + extras : "") +
    "\n\n— Répondre dans l'heure, proposition complète sous 24 h.\n\n" +
    "— — — — — — — — — — — — — — — — — — — — —\n" +
    "Données brutes reçues (diagnostic) :\n" +
    (raw || "(vide)");

  MailApp.sendEmail(NOTIFY_EMAIL, subject, body);

  // (Optionnel) accusé de réception au client
  if (data.email && /\S+@\S+\.\S+/.test(data.email)) {
    MailApp.sendEmail(
      data.email,
      "On a bien reçu ta demande — Amana Trips",
      "Salam " + (data.nom || "") + ",\n\n" +
      "Ta demande est bien arrivée, on s'en occupe. Tu reçois ta proposition " +
      "personnalisée sous 24 h.\n\nÀ très vite,\nL'équipe Amana Trips 🧭"
    );
  }
}

function json_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
