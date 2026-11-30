# NYC in compagnia

PWA del viaggio a New York (4–9 dicembre 2026), dal documento di prodotto v0.2.
Nessuna dipendenza da installare: serve solo Node.js 20.12 o successivo.

## Modificare il programma (sito su Vercel)

Il sito pubblicato legge il programma da `data/seed.json`. Per cambiarlo non serve nessun database:

1. Apri [`data/seed.json`](data/seed.json) su GitHub e premi la matita (**Edit this file**). Funziona anche dal telefono.
2. Modifica la tappa, poi **Commit changes** sul ramo `main`.
3. Vercel ripubblica da solo in circa un minuto. Dal giorno della partenza, chi ha già aperto l'app vede l'avviso «Cambio di programma» con prima → dopo (prima della partenza il cartello non compare e le modifiche non si accumulano; un'attività appena aggiunta non lo fa comparire mai, solo le modifiche a quelle che c'erano già); chi la apre per la prima volta vede direttamente la versione nuova.

Prima di pubblicare, Vercel esegue `npm run build`, che controlla il file (`tools/check-seed.js`). Se c'è un errore, per esempio una virgola di troppo o un orario scritto `8:40`, la pubblicazione si ferma, **resta online la versione precedente** e l'errore è leggibile nei log del deploy su Vercel. Dal PC lo stesso controllo è `npm run check`.

Campi di una tappa (`activities`):

| Campo | Valori |
| --- | --- |
| `date` | `2026-12-04` … `2026-12-09` |
| `meetTime`, `time`, `endTime` | Ritrovo, inizio, fine: `HH:MM` ora di New York, oppure `""` |
| `meetPlace` | Punto di ritrovo, se diverso dal luogo. Se contiene «hotel», «Portami qui» porta all'hotel |
| `status` | `prenotato`, `proposto`, `da_confermare`, `facoltativo` |
| `audience` | `tutti`, `facoltativo`, `sottogruppo` (con `audienceNote`, es. «3 persone») |
| `type` | `ritrovo`, `visita`, `pasto`, `spostamento` |
| `placeName`, `address` | Luogo e indirizzo completo usati per Google Maps |
| `description`, `transportNote` | Testi liberi |
| `id` | Non cambiarlo: serve a riconoscere la tappa. Per una tappa nuova inventane uno, es. `a-0612-brunch` |

Le curiosità stanno in `pois`: `published: false` le nasconde, `linkedActivityId` le aggancia a una tappa. Le note della sezione Info sono in `config.infoNotes`, le opzioni di emergenza per il cibo in `config.foodFallback` (`name`, `address`, `note`).

La pagina è pubblica, come il repository: niente numeri di prenotazione, biglietti o dati personali.

In questa modalità il pannello Admin è spento. Per riaccenderlo senza database vedi qui sotto; per un database vedi Pubblicazione.

## Admin con PIN (salva su GitHub)

Durante il viaggio il programma si cambia dall'app: **Info → Area amministratori** (in fondo alla pagina), si inserisce il PIN e compare la sezione Admin. Si possono modificare, aggiungere, annullare (stato «Annullata») ed eliminare le tappe, le curiosità, i ristoranti proposti e le note di Info.

Ogni «Salva» diventa un commit di `data/seed.json` sul ramo `main`, quindi Vercel ripubblica: chi ha fatto la modifica la vede subito, gli altri dopo circa un minuto. Finché la pubblicazione è in corso il pannello mostra «Pubblicazione in corso». Prima di salvare il server fa lo stesso controllo di `npm run check`: una modifica che fermerebbe la pubblicazione viene rifiutata con il motivo. Lo storico è la storia del file su GitHub (c'è il link nel pannello); per tornare indietro si ripristina da lì.

Variabili da impostare su Vercel (Settings → Environment Variables, ambiente Production), poi **Redeploy**:

| Variabile | Valore |
| --- | --- |
| `ADMIN_PIN` | Il PIN degli organizzatori, almeno 6 caratteri. |
| `GITHUB_TOKEN` | Token GitHub «fine-grained» limitato a questo solo repository, con permesso **Contents: Read and write**. Mettigli una scadenza poco dopo il viaggio. |
| `GITHUB_REPO` | `proprietario/repository`, per esempio `quadroce/nyc`. |
| `GITHUB_BRANCH` | Facoltativa, `main` se manca. |
| `ADMIN_NAME` | Facoltativa: nome mostrato nel pannello (se manca, «Organizzatori»). |

**Il PIN e il token non vanno mai scritti nel repository**, che è pubblico: né nel codice, né nei test, né nei commit, né qui. Stanno solo nelle variabili di Vercel e, in locale, nel file `.env` (ignorato da git).

Protezioni: dopo 5 PIN sbagliati dallo stesso indirizzo l'accesso si blocca per 15 minuti; la sessione dura 2 ore (`ADMIN_SESSION_MINUTES`) e decade subito se il PIN cambia. Su Vercel il conteggio degli errori vive nella memoria di ogni istanza, quindi è un freno e non una garanzia: un PIN facile da indovinare, come una data, resta debole. Per chiudere l'accesso basta togliere `ADMIN_PIN` e ripubblicare.

In locale, senza `GITHUB_TOKEN`, lo stesso PIN apre l'admin sull'archivio a file (`data/state.json`).

## Avvio

```powershell
node server.js admin add Francesco
```

Stampa una sola volta il codice amministratore (sul server resta solo l'impronta). Poi:

```powershell
node server.js
```

e apri <http://localhost:3000>. L'accesso admin è in **Info → Area amministratori**, in fondo alla pagina.

Secondo amministratore: `node server.js admin add <nome>`; per toglierlo dopo il viaggio `node server.js admin revoke <nome>`; elenco con `admin list`. Ognuno può rigenerare il proprio codice dal pannello Admin.

## Cosa c'è

| Sezione | Contenuto |
| --- | --- |
| Oggi | Ora di New York, «Prossimo punto di incontro», meteo e vento del giorno, avviso «Cambio di programma» (prima → dopo, autore, ora), attività del giorno |
| Programma | Giorni 4–9 dicembre per fascia oraria, stati, «Mi interessa» (solo sul telefono), percorso del giorno a tratti in Google Maps |
| Vicino a me | Curiosità per categoria, distanza con posizione attiva, «visto», segnalazioni di vicinanza (una per luogo al giorno, silenziabili) |
| TrovaCibo | «Siamo pochi» / «Siamo in 23», filtri, ricerca Google Places dal server, opzioni di emergenza salvate dagli admin |
| Info | Hotel, 911, cosa funziona senza rete, riservatezza |
| Admin | Crea/modifica/elimina tappe e curiosità, impostazioni, cronologia con ripristino |

Calendario: ogni scheda apre la creazione evento di Google Calendar (fuso `America/New_York`) o scarica un `.ics`.

## Dati

- `data/seed.json`: contenuto iniziale. Alla prima partenza viene copiato in `data/state.json`, che da lì in poi è l'archivio vero (modificato dalla PWA).
- `data/snapshots.json`: ultime 40 versioni, per il ripristino. `data/admins.json`: impronte dei codici. Con Redis le stesse voci sono chiavi `nyc:*`.
- Per ripartire dal seed: ferma il server e cancella `data/state.json` e `data/snapshots.json`.

Il programma nel seed viene dal memo «La Grande Mela in compagnia» (prima bozza, 26 ottobre 2026), convertito da `tools/import-memo.js`: 27 attività, con ritrovo distinto dall'orario della visita, e le schede «Due righe per orientarsi» come curiosità collegate alle tappe. La partita NFL del 6 non è nel memo: resta come attività di sottogruppo senza dettagli. Da qui in avanti il programma si modifica nella PWA, non nel seed.

Ancora «da confermare» come nel memo: trasferimento JFK–hotel e cena del 4, pattinaggio al Wollman Rink, indirizzo del Rosa Mexicano, orario dei controlli per le isole, punto di incontro del tour di Dyker Heights, orario e ingresso del museo, check-out e auto per JFK.

Le coordinate delle curiosità sono indicative e marcate «non verificate»: finché un admin non le verifica, Maps viene aperto per nome e indirizzo e le segnalazioni di vicinanza restano spente. Le schede Marvel sono bozze non pubblicate.

## TrovaCibo (Google Places)

Copia `.env.example` in `.env` e inserisci `GOOGLE_PLACES_API_KEY` (Places API «New» abilitata). La chiave resta sul server. Limiti: `PLACES_DAILY_BUDGET` ricerche al giorno, 8 al minuto per dispositivo, risultati tenuti in memoria 10 minuti e mai salvati su disco. I campi richiesti (adatto ai bambini, gruppi, prenotabile) ricadono nella fascia di prezzo più alta di Nearby Search: controlla i costi prima del viaggio.

Aree supportate: New York (lat 40.45–41.0, lng −74.3/−73.65) e Milano (lat 45.35–45.58, lng 9.05–9.30); fuori da questi riquadri il server risponde 422. A Milano le categorie sono italiana e pizza (le «cucine escluse» degli admin valgono solo a New York). Milano serve per provare l'app da casa e si spegne da **Admin → Milano → OFF** (`config.milanoEnabled` nel seed, acceso se assente): da spenta il server rifiuta le ricerche a Milano e non manda più a chi legge le schede della zona «Milano», che quindi non compaiono in «Vicino a me» e non generano segnalazioni. Per aggiungere una città: voce in `FOOD_AREAS` e `FOOD_CATS_BY_AREA` in `server.js`.

## Meteo

Il riquadro «Meteo a New York» in Oggi e in Programma usa [Open-Meteo](https://open-meteo.com/): gratuito per uso non commerciale, senza chiave. Il server chiede una sola previsione alle coordinate dell'hotel (`/api/weather`) e la tiene in memoria 30 minuti; ogni telefono la riscarica al massimo ogni mezz'ora e conserva l'ultima per l'uso senza rete. Per ogni giorno del viaggio: cielo, minima e massima, percepita minima, probabilità di pioggia, vento massimo, raffiche e direzione. «Vento forte» compare con raffiche da 50 km/h o vento da 30 km/h. Le previsioni arrivano fino a 16 giorni avanti: prima di allora il riquadro non compare.

## Prova

- `npm test` prova l'area admin con un finto GitHub in locale e un PIN generato a caso: non tocca il repository vero.

- `http://localhost:3000/?ora=2026-12-05T16:00` simula quell'ora di New York (banner rosso, «Esci» per tornare all'ora reale).
- Senza rete: apri l'app una volta online, poi attiva la modalità aereo e riaprila.

## Pubblicazione

Serve **HTTPS** (obbligatorio per installare la PWA e per la posizione). L'archivio si sceglie da solo, in quest'ordine:

| Archivio | Variabili | Note |
| --- | --- | --- |
| Supabase | `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` (o `SUPABASE_SECRET_KEY`) | Crea prima la tabella con `supabase/schema.sql`. Una riga per chiave nella tabella `nyc_kv` (nome modificabile con `SUPABASE_TABLE`). |
| Redis via REST (Upstash) | `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` (o `KV_REST_API_URL`, `KV_REST_API_TOKEN`) | Chiavi `nyc:*`. |
| GitHub | `GITHUB_TOKEN`, `GITHUB_REPO` (e `ADMIN_PIN` per entrare) | Nessun database: ogni salvataggio è un commit di `data/seed.json` e una nuova pubblicazione. Vedi «Admin con PIN». |
| File | `DATA_DIR` (facoltativa) | Solo dove il disco è scrivibile e persistente (PC, VPS, Render, Fly). Dietro un proxy imposta `TRUST_PROXY=1`. |
| Nessuno | | Il programma è `data/seed.json` e si modifica su GitHub (vedi sopra); il pannello Admin è spento. È la configurazione attuale su Vercel. |

La chiave di servizio di Supabase dà accesso completo al progetto: va messa solo tra le variabili d'ambiente del server (su Vercel senza prefissi pubblici) e nel `.env` locale, mai nel repository.

**Codice admin con archivio remoto**: metti le stesse variabili nel `.env` locale e lancia `node server.js admin add Francesco`. Il comando scrive nello stesso archivio del sito.

Le sessioni admin sono gettoni firmati che durano 2 ore; decadono subito se il codice viene cambiato o revocato. «Esci» scarta il gettone dal telefono.

Con un archivio remoto il programma **non** si aggiorna più da `data/seed.json` dopo il primo avvio. Per ripartire dal seed cancella la riga `state` (Supabase) o la chiave `nyc:state` (Redis).

## Non incluso

- Componente Android nativa con geofencing (fase 4 del documento): progetto separato. Il catalogo è leggibile da `/api/data` (`pois` con `alertsEnabled`, `radius`, coordinate).
- Idee 3–6 del documento (Piano B, missioni per ragazzi, preferiti), rimandate a dopo il test.
- Sincronizzazione vera con Google Calendar.
