# Firma email Porto Cervo Elite – add-in Outlook

## Contenuto

- `firma/` – immagini della firma: icone dei contatti (nere) e i tre loghi cliccabili (Porto Cervo Events, Azure Elite in blu notte, Porto Cervo Beach Life), a doppia risoluzione.
- `addin/` – l'add-in di Outlook:
  - `manifest.xml` – il file da caricare nel centro di amministrazione di Microsoft 365;
  - `launchevent.js` – il codice che crea e inserisce la firma, con l'elenco delle persone;
  - `commands.html` – la pagina che Outlook carica;
  - `assets/` – icone dell'add-in.

Le foto profilo (`valerio.png`, `elena.png`, `luca.png`) restano dove sono, nella radice del repository.

## Pubblicazione su GitHub Pages

1. Carica le cartelle `firma` e `addin` nella radice del repository `signatures`, sul ramo `main`.
2. Vai su Settings → Pages → Build and deployment: scegli "Deploy from a branch", poi il ramo `main` e la cartella `/ (root)`, e salva.
3. Dopo 1–2 minuti verifica che questo indirizzo si apra:
   https://valerioi93-ctrl.github.io/signatures/addin/manifest.xml

## Modificare una firma

Apri `addin/launchevent.js` e cambia i dati nell'elenco `PERSONE`. Con `active: false` la firma di quella persona non viene inserita.
