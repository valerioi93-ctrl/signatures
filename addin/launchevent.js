/*
 * Firma email Porto Cervo Elite - add-in Outlook
 * Inserisce automaticamente la firma aziendale in nuovi messaggi, risposte e inoltri
 * (Outlook per Windows, Mac, web, iOS e Android).
 *
 * Per aggiungere o modificare una persona: aggiornare l'elenco PERSONE qui sotto.
 * active: false = la firma non viene inserita (utile per i test).
 */

var BASE = "https://valerioi93-ctrl.github.io/signatures";
var BLU = "#1F5A8A";
var FONT = "Jost, 'Century Gothic', Futura, Arial, sans-serif";

var SEDE = {
  riga1: "Lo Smeraldo Business Center, 24 &middot; Loc. Abbiadori",
  riga2: "07021 Arzachena (SS) &middot; Italia"
};

var PERSONE = {
  "valerio@portocervoelite.com": {
    active: true,
    nome: "Valerio Inzaino",
    ruolo: "Project Manager",
    telefono: "+39 0789 96167",
    email: "valerio@portocervoelite.com",
    foto: BASE + "/valerio.png",
    appuntamento: "https://outlook.office.com/bookwithme/user/07dc7041268145789620a8fe8b38bc40@portocervoelite.com/meetingtype/dNuYa70jN06LW21x7A7IVw2?anonymous&ismsaljsauthenabled&ep=mlink"
  },
  "elena@portocervoelite.com": {
    active: false,
    nome: "Elena Capitani",
    ruolo: "",
    telefono: "+39 0789 96167",
    email: "elena@portocervoelite.com",
    foto: BASE + "/elena.png",
    appuntamento: ""
  },
  "luca@portocervoelite.com": {
    active: false,
    nome: "Luca Gentilini",
    ruolo: "",
    telefono: "+39 0789 96167",
    email: "luca@portocervoelite.com",
    foto: BASE + "/luca.png",
    appuntamento: ""
  }
};

function riga(icona, contenuto) {
  return '<tr>' +
    '<td width="22" valign="top" style="width:22px;padding:3px 0 3px 0;vertical-align:top;">' +
    '<img src="' + BASE + '/firma/icon-' + icona + '.png" width="13" height="13" alt="" style="display:block;border:0;width:13px;height:13px;">' +
    '</td>' +
    '<td valign="top" style="padding:0 0 3px 0;font-family:' + FONT + ';font-size:12px;line-height:18px;color:#2b2b2b;vertical-align:top;">' +
    contenuto + '</td></tr>';
}

function logo(href, file, alt, w) {
  return '<td valign="middle" style="vertical-align:middle;">' +
    '<a href="' + href + '" target="_blank" style="text-decoration:none;">' +
    '<img src="' + BASE + '/firma/' + file + '" width="' + w + '" height="74" alt="' + alt + '" style="display:block;border:0;width:' + w + 'px;height:74px;">' +
    '</a></td>';
}

function separatore() {
  return '<td width="24" style="width:24px;font-size:0;line-height:0;">&nbsp;</td>' +
    '<td width="1" valign="middle" style="width:1px;vertical-align:middle;">' +
      '<table cellpadding="0" cellspacing="0" border="0" role="presentation" style="border-collapse:collapse;"><tr>' +
        '<td width="1" height="46" bgcolor="#cdcdcd" style="width:1px;height:46px;background-color:#cdcdcd;font-size:0;line-height:0;">&nbsp;</td>' +
      '</tr></table>' +
    '</td>' +
    '<td width="24" style="width:24px;font-size:0;line-height:0;">&nbsp;</td>';
}

function creaFirma(p) {
  var contatti =
    riga("phone", p.telefono) +
    riga("mail", '<a href="mailto:' + p.email + '" style="color:#2b2b2b;text-decoration:none;">' + p.email + '</a>') +
    riga("pin", SEDE.riga1 + '<br>' + SEDE.riga2);
  if (p.appuntamento) {
    contatti += riga("calendar", '<a href="' + p.appuntamento + '" target="_blank" style="color:' + BLU + ';text-decoration:none;">Book a meeting &rarr;</a>');
  }

  var ruolo = p.ruolo ? '<div style="font-family:' + FONT + ';font-size:10px;font-weight:500;line-height:16px;letter-spacing:2.4px;color:#6b6b6b;">' + p.ruolo.toUpperCase() + '</div>' : '';

  return '' +
    '<table cellpadding="0" cellspacing="0" border="0" role="presentation" style="width:520px;border-collapse:collapse;font-family:' + FONT + ';color:#2b2b2b;">' +
    // Foto e dati
    '<tr><td style="padding:0;">' +
      '<table cellpadding="0" cellspacing="0" border="0" role="presentation" style="border-collapse:collapse;"><tr>' +
        '<td width="100" valign="top" style="width:100px;padding:0 20px 0 0;vertical-align:top;">' +
          '<img src="' + p.foto + '" width="80" height="80" alt="' + p.nome + '" style="display:block;border:0;width:80px;height:80px;border-radius:50%;">' +
        '</td>' +
        '<td valign="top" style="vertical-align:top;">' +
          '<div style="font-family:' + FONT + ';font-size:22px;font-weight:400;line-height:28px;letter-spacing:0.3px;color:#1f1f1f;">' + p.nome + '</div>' +
          ruolo +
          '<table cellpadding="0" cellspacing="0" border="0" role="presentation" style="border-collapse:collapse;"><tr><td style="padding:10px 0 10px 0;">' +
            '<table cellpadding="0" cellspacing="0" border="0" role="presentation" style="border-collapse:collapse;"><tr>' +
              '<td width="36" height="2" bgcolor="' + BLU + '" style="width:36px;height:2px;background-color:' + BLU + ';font-size:0;line-height:0;">&nbsp;</td>' +
            '</tr></table>' +
          '</td></tr></table>' +
          '<table cellpadding="0" cellspacing="0" border="0" role="presentation" style="border-collapse:collapse;">' + contatti + '</table>' +
        '</td>' +
      '</tr></table>' +
    '</td></tr>' +
    // Loghi cliccabili
    '<tr><td style="padding:22px 0 4px 0;">' +
      '<table cellpadding="0" cellspacing="0" border="0" role="presentation" style="border-collapse:collapse;"><tr>' +
        logo("https://www.portocervoevents.com", "logo-pce-events.png", "Porto Cervo Events", 125) +
        separatore() +
        logo("https://www.azure-elite.com", "logo-azure-elite.png", "Azure Elite", 67) +
        separatore() +
        logo("https://www.portocervobeachlife.com", "logo-pc-beachlife.png", "Porto Cervo Beach Life", 131) +
      '</tr></table>' +
    '</td></tr>' +
    // Disclaimer
    '<tr><td style="padding:16px 0 0 0;">' +
      '<table cellpadding="0" cellspacing="0" border="0" role="presentation" style="width:520px;border-collapse:collapse;"><tr>' +
        '<td style="border-top:1px solid #ececec;padding:10px 0 0 0;font-family:' + FONT + ';font-size:10px;font-weight:300;line-height:14px;color:#8a8a8a;">' +
          'The information contained in this e-mail and in any file transmitted with it is confidential and may be privileged for the sole use of the designated addressee. Dissemination, copying, printing or use by anybody else is unauthorized. If you are not the intended recipient, please delete this message.' +
        '</td>' +
      '</tr></table>' +
    '</td></tr>' +
    '</table>';
}

function persona() {
  try {
    var email = (Office.context.mailbox.userProfile.emailAddress || "").toLowerCase();
    var p = PERSONE[email];
    return (p && p.active) ? p : null;
  } catch (e) {
    return null;
  }
}

function inserisciFirma(event) {
  var p = persona();
  if (!p) {
    event.completed();
    return;
  }
  var item = Office.context.mailbox.item;
  var html = creaFirma(p);
  var imposta = function () {
    item.body.setSignatureAsync(html, { coercionType: Office.CoercionType.Html }, function () {
      event.completed();
    });
  };
  var piattaforma = Office.context.platform;
  var mobile = (piattaforma === Office.PlatformType.Android || piattaforma === Office.PlatformType.iOS);
  // Su PC e web disattiva la firma di Outlook, per evitare due firme
  if (!mobile && item.disableClientSignatureAsync) {
    item.disableClientSignatureAsync(function () { imposta(); });
  } else {
    imposta();
  }
}

function onNewMessageComposeHandler(event) {
  inserisciFirma(event);
}

function inserisciFirmaComando(event) {
  inserisciFirma(event);
}

Office.onReady();
Office.actions.associate("onNewMessageComposeHandler", onNewMessageComposeHandler);
Office.actions.associate("inserisciFirmaComando", inserisciFirmaComando);
