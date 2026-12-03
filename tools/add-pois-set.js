// Aggiunge al seed i luoghi dei film presi da tre itinerari sui set di New York (dicembre 2026).
// Uso: node tools/add-pois-set.js   (si può rilanciare: le schede con lo stesso id vengono sostituite, il resto del seed non cambia)
// Le coordinate sono indicative (coordsVerified: false): Maps viene aperto per nome e indirizzo.
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'data', 'seed.json');
const seed = JSON.parse(fs.readFileSync(file, 'utf8'));

const VNT = 'https://www.viaggiatorineltempo.com/viaggi/america/new-york-itinerario-sui-set-cinematografici-location-film/';
const VU = (slug) => `https://www.viaggi-usa.it/${slug}/`;
const SET = 'set_verificato', AMB = 'ambientazione', STO = 'luogo_storico';

// [id, nome, categoria, legame, opera, indirizzo, zona, lat, lng, racconto, nota, fonte, ricerca YouTube]
const LIST = [
  // ---------- Midtown East e Midtown ----------
  ['p-st-barts', "St. Bartholomew's Church", 'film', SET, 'Salt', '325 Park Ave, New York, NY 10022', 'Midtown East', 40.7574, -73.9731,
    "In Salt, con Angelina Jolie, in questa chiesa a cupola si celebra il funerale del vicepresidente americano, con i cecchini appostati sui palazzi attorno.",
    "Su Park Avenue tra la 50th e la 51st Street, a pochi minuti dall'hotel.", VU('midtown-manhattan-film'), 'Salt 2010 funeral scene St. Bartholomew'],
  ['p-panam', 'Il palazzo della Pan Am', 'film', SET, 'Prova a prendermi', '200 Park Ave, New York, NY 10166', 'Midtown East', 40.7533, -73.9766,
    "Il grattacielo sopra Grand Central era la sede della compagnia aerea Pan Am. In Prova a prendermi Leonardo DiCaprio, finto pilota in divisa, entra proprio qui. Oggi si chiama MetLife Building.",
    'Domenica 6: è lo stesso palazzo della scheda «MetLife Building».', VU('midtown-manhattan-film'), 'Prova a prendermi Pan Am scena'],
  ['p-campbell', 'The Campbell', 'pop', SET, 'Gossip Girl', '15 Vanderbilt Ave, New York, NY 10017', 'Midtown East', 40.7529, -73.9777,
    "Un bar nascosto dentro Grand Central, nell'ex ufficio privato di un finanziere degli anni Venti. In Gossip Girl è il posto dove succede il fatto tra Serena e Nate che dà il via a tutta la serie.",
    'Domenica 6, dentro Grand Central. È un bar per adulti: si guarda dalla porta.', VNT, 'Gossip Girl Campbell Apartment Serena Nate'],
  ['p-oyster', 'Grand Central Oyster Bar', 'film', SET, 'La ragazza del treno', '89 E 42nd St, New York, NY 10017', 'Midtown East', 40.7525, -73.9774,
    "Il ristorante sotto le volte piastrellate al piano inferiore della stazione, aperto dal 1913. Nel film La ragazza del treno è dove si ferma la protagonista. Nella stazione sono state girate anche la sparatoria finale di Carlito's Way e una corsa di Se mi lasci ti cancello.",
    'Domenica 6, al piano inferiore di Grand Central.', VU('midtown-manhattan-film'), 'The Girl on the Train Grand Central Oyster Bar'],
  ['p-21-club', 'Il «21» Club', 'film', SET, 'Wall Street', '21 W 52nd St, New York, NY 10019', 'Midtown', 40.7605, -73.9774,
    "In Wall Street Gordon Gekko porta qui a pranzo il giovane Bud Fox per parlare d'affari. Il ristorante, famoso per le statuine dei fantini sulla facciata, ha chiuso nel 2020.",
    'A un isolato dal MoMA.', VU('midtown-manhattan-film'), 'Wall Street 1987 21 Club scene'],
  ['p-ed-sullivan', 'Ed Sullivan Theater', 'pop', STO, 'Late Show · Sully', '1697 Broadway, New York, NY 10019', 'Midtown', 40.7638, -73.9829,
    "Da questo teatro nel 1964 i Beatles si esibirono per la prima volta alla tv americana. Oggi ci si registra il Late Show: nel film Sully il pilota Tom Hanks viene intervistato proprio qui.",
    'Su Broadway tra la 53rd e la 54th Street, vicino al McGee\'s Pub.', VU('central-park-film'), 'Sully Letterman Late Show scene'],
  ['p-stardust', "Ellen's Stardust Diner", 'pop', SET, 'Capodanno a New York', '1650 Broadway, New York, NY 10019', 'Times Square e dintorni', 40.7618, -73.9836,
    "La tavola calda dove i camerieri cantano tra i tavoli: molti sono attori di Broadway in attesa di una parte. Nel film Capodanno a New York due protagoniste cenano qui la notte di San Silvestro.",
    "All'angolo con la 51st Street. C'è quasi sempre la fila.", VU('central-park-film'), "Ellen's Stardust Diner singing waiters"],

  // ---------- Central Park ----------
  ['p-sheep-meadow', 'Sheep Meadow', 'film', SET, 'Wall Street · La leggenda del re pescatore', 'Sheep Meadow, Central Park, New York, NY 10023', 'Central Park', 40.7719, -73.9754,
    "Su questo grande prato Gordon Gekko dà appuntamento a Bud Fox all'alba, in Wall Street. Si chiama così perché fino al 1934 ci pascolava davvero un gregge di pecore.",
    "Sul lato ovest del parco, all'altezza della 67th Street. In inverno il prato è chiuso: si vede dal recinto.", VU('central-park-film'), 'Wall Street 1987 Central Park Sheep Meadow scene'],
  ['p-delacorte', "L'orologio degli animali", 'ragazzi', SET, 'Un giorno di pioggia a New York', 'Delacorte Clock, Central Park, New York, NY 10065', 'Central Park', 40.7681, -73.9712,
    "Ogni mezz'ora gli animali di bronzo di questo orologio girano in tondo suonando: un orso col tamburello, un canguro con la tromba, un ippopotamo col violino. Nel film di Woody Allen i due protagonisti si danno appuntamento qui sotto.",
    'Accanto allo zoo di Central Park.', VU('central-park-film'), 'Delacorte Clock Central Park'],
  ['p-maratoneta', 'La pista del Maratoneta', 'film', SET, 'Il maratoneta', 'Jacqueline Kennedy Onassis Reservoir, Central Park, New York, NY 10128', 'Central Park', 40.7855, -73.9601,
    "Dustin Hoffman si allena per la maratona correndo sul sentiero attorno a questo grande lago artificiale. Il giro completo è lungo due chilometri e mezzo.",
    'Nella parte nord del parco, tra la 86th e la 96th Street: lontano dalle tappe.', VU('central-park-film'), 'Il maratoneta Dustin Hoffman reservoir corsa'],

  // ---------- Upper East Side ----------
  ['p-miranda', 'La casa di Miranda Priestly', 'film', SET, 'Il diavolo veste Prada', '129 E 73rd St, New York, NY 10021', 'Upper East Side', 40.7713, -73.9628,
    "La casa elegante dove Andy deve consegnare ogni sera il Libro, la bozza della rivista, senza farsi vedere né sentire. E dove invece sale le scale e sbaglia tutto.",
    'È una casa privata: foto dal marciapiede.', VU('upper-east-side-film'), 'Il diavolo veste Prada scena casa Miranda libro'],
  ['p-jg-melon', 'J.G. Melon', 'film', SET, 'Kramer contro Kramer', '1291 3rd Ave, New York, NY 10021', 'Upper East Side', 40.7712, -73.9594,
    "Al tavolo di questo locale, famoso per gli hamburger, Meryl Streep dice a Dustin Hoffman che rivuole suo figlio. Lui scaglia il bicchiere contro il muro.",
    "All'angolo con la 74th Street.", VU('upper-east-side-film'), 'Kramer vs Kramer restaurant scene'],
  ['p-carl-schurz', 'Carl Schurz Park', 'film', SET, 'La 25ª ora', 'E 86th St & East End Ave, New York, NY 10028', 'Upper East Side', 40.7752, -73.9437,
    "Il film di Spike Lee si apre e si chiude in questo parco sul fiume: Edward Norton siede su una panchina col suo cane, nell'ultimo giorno di libertà. Nel parco c'è anche Gracie Mansion, la casa del sindaco di New York.",
    'In fondo alla 86th Street, sul fiume: lontano dalle tappe.', VU('upper-east-side-film'), '25th Hour Carl Schurz Park bench scene'],
  ['p-heavenly-rest', 'Church of the Heavenly Rest', 'film', SET, "L'avvocato del diavolo", '1085 5th Ave, New York, NY 10128', 'Upper East Side', 40.7838, -73.9585,
    "Verso la fine del film la moglie del giovane avvocato Keanu Reeves, terrorizzata, cerca rifugio in questa chiesa.",
    'Sulla Fifth Avenue alla 90th Street, un isolato sopra il Guggenheim.', VU('fifth-avenue-film'), "L'avvocato del diavolo scena chiesa"],

  // ---------- Upper West Side e Harlem ----------
  ['p-posta-casa', 'La casa di Kathleen Kelly', 'film', SET, "C'è posta per te", '328 W 89th St, New York, NY 10024', 'Upper West Side', 40.7907, -73.9783,
    "La palazzina dove abita la libraia Meg Ryan: è sui gradini qui davanti che Tom Hanks le porta le margherite quando lei ha il raffreddore.",
    'È una casa privata: foto dal marciapiede. A pochi isolati dal giardino del finale.', VU('upper-west-side-film'), "C'è posta per te scena margherite"],
  ['p-cafe-lalo', 'Cafe Lalo', 'film', SET, "C'è posta per te", '201 W 83rd St, New York, NY 10024', 'Upper West Side', 40.7859, -73.9766,
    "Il caffè dell'appuntamento al buio: lei aspetta con un libro e una rosa, lui la vede dalla vetrina e scopre che la sconosciuta delle e-mail è la sua rivale. Il locale ha chiuso nel 2020.",
    'Mercoledì 9: è tre isolati a nord del museo, verso Broadway.', VU('upper-west-side-film'), "C'è posta per te Cafe Lalo scena"],
  ['p-barney', 'Barney Greengrass', 'film', SET, "C'è posta per te", '541 Amsterdam Ave, New York, NY 10024', 'Upper West Side', 40.7879, -73.9745,
    "Una gastronomia ebraica aperta dal 1908, famosa per il pesce affumicato. Nel film Meg Ryan ci viene a mangiare con le colleghe della libreria.",
    'Tra la 86th e la 87th Street.', VU('upper-west-side-film'), "You've Got Mail Barney Greengrass"],
  ['p-apollo', 'Apollo Theater', 'pop', STO, 'Malcolm X', '253 W 125th St, New York, NY 10027', 'Nord di Manhattan (fuori zona)', 40.81, -73.95,
    "Il teatro più famoso di Harlem: qui hanno cominciato Ella Fitzgerald, James Brown e Stevie Wonder. Nel film di Spike Lee la marcia guidata da Malcolm X passa davanti alla sua insegna.",
    'Fuori zona: nessuna deviazione prevista.', VU('harlem-film'), 'Malcolm X 1992 march scene Harlem'],
  ['p-sylvias', "Sylvia's", 'film', SET, 'Jungle Fever', '328 Malcolm X Blvd, New York, NY 10027', 'Nord di Manhattan (fuori zona)', 40.8087, -73.9446,
    "Il ristorante di cucina del Sud più famoso di Harlem, aperto dal 1962. In Jungle Fever di Spike Lee i due protagonisti ci vanno a pranzo.",
    'Fuori zona: nessuna deviazione prevista.', VU('harlem-film'), 'Jungle Fever Sylvia\'s restaurant scene'],

  // ---------- Chelsea e Flatiron ----------
  ['p-buddakan', 'Buddakan', 'pop', SET, 'Sex and the City', '75 9th Ave, New York, NY 10011', 'Chelsea e Flatiron', 40.7422, -74.0048,
    "Nel film di Sex and the City la cena alla vigilia delle nozze di Carrie e Mr. Big si tiene alla lunga tavolata di questo ristorante.",
    'È nello stesso palazzo del Chelsea Market.', VNT, 'Sex and the City film Buddakan rehearsal dinner'],
  ['p-empire-diner', 'Empire Diner', 'film', SET, "Men in Black · Mamma, ho riperso l'aereo", '210 10th Ave, New York, NY 10011', 'Chelsea e Flatiron', 40.7471, -74.0042,
    "Una tavola calda del 1946 a forma di vagone, tutta acciaio e scritte al neon. È una delle più filmate di New York: si vede in Men in Black e nel giro di Kevin per la città.",
    "All'angolo con la 22nd Street, a due passi dalla High Line.", VU('meatpacking-chelsea-film'), 'Empire Diner New York film'],
  ['p-chelsea-hotel', 'Chelsea Hotel', 'film', SET, 'Léon · Sid & Nancy', '222 W 23rd St, New York, NY 10011', 'Chelsea e Flatiron', 40.7443, -73.9969,
    "L'albergo in mattoni rossi con i balconi di ferro dove hanno vissuto scrittori e musicisti, da Bob Dylan a Leonard Cohen. Le scale di Léon sono le sue, e qui è ambientata la storia di Sid Vicious dei Sex Pistols.",
    'Sulla 23rd Street tra la Seventh e la Eighth Avenue.', VU('meatpacking-chelsea-film'), 'Chelsea Hotel New York storia'],
  ['p-mcmanus', 'Peter McManus Cafe', 'film', SET, 'Highlander', '152 7th Ave, New York, NY 10011', 'Chelsea e Flatiron', 40.7411, -73.9977,
    "Un pub irlandese della stessa famiglia dal 1936. In Highlander l'immortale Connor MacLeod si siede al suo bancone; si vede anche in Seinfeld e in Law & Order.",
    "All'angolo con la 19th Street.", VU('meatpacking-chelsea-film'), 'Highlander 1986 bar scene New York'],
  ['p-petes-tavern', "Pete's Tavern", 'natale', SET, 'Il giocatore', '129 E 18th St, New York, NY 10003', 'Chelsea e Flatiron', 40.7365, -73.9867,
    "Aperta dal 1864. Si racconta che lo scrittore O. Henry abbia scritto a uno dei suoi tavoli Il dono dei Magi, il racconto di Natale più famoso d'America. Nel film Il giocatore Matt Damon incontra qui il suo professore.",
    "All'angolo con Irving Place, vicino a Gramercy Park. A dicembre è coperta di luci.", VU('meatpacking-chelsea-film'), "Pete's Tavern New York Christmas"],
  ['p-old-town', 'Old Town Bar', 'film', SET, "L'ombra del diavolo", '45 E 18th St, New York, NY 10003', 'Chelsea e Flatiron', 40.7375, -73.9893,
    "Un bar del 1892 con il bancone di mogano e il soffitto di latta, rimasto com'era. In L'ombra del diavolo è il locale dove si incontra il personaggio di Brad Pitt.",
    'A un isolato da Union Square.', VU('meatpacking-chelsea-film'), "The Devil's Own Old Town Bar"],
  ['p-gramercy', 'Gramercy Park', 'film', SET, 'Misterioso omicidio a Manhattan', 'Gramercy Park, New York, NY 10010', 'Chelsea e Flatiron', 40.7379, -73.9861,
    "L'unico parco privato di Manhattan: ha il cancello chiuso e solo chi abita nei palazzi attorno riceve la chiave. Nel film di Woody Allen Diane Keaton ci passeggia accanto.",
    'Si guarda attraverso la cancellata, tra la 20th e la 21st Street.', VU('meatpacking-chelsea-film'), 'Gramercy Park private key'],

  // ---------- Village e SoHo ----------
  ['p-melvin', 'Il palazzo di Melvin Udall', 'film', SET, 'Qualcosa è cambiato', '31 W 12th St, New York, NY 10011', 'Village e SoHo', 40.7351, -73.9962,
    "Il palazzo dove abita lo scrittore scorbutico di Jack Nicholson, quello che non calpesta le righe del marciapiede e butta il cagnolino del vicino nello scivolo della spazzatura.",
    'Tra la Fifth e la Sixth Avenue.', VU('meatpacking-chelsea-film'), 'Qualcosa è cambiato scena cane'],
  ['p-mews', 'Washington Mews', 'film', SET, 'Manhattan', 'Washington Mews, New York, NY 10003', 'Village e SoHo', 40.7317, -73.9963,
    "Un vicolo acciottolato di casette basse, nate come stalle per le carrozze dei palazzi di Washington Square. Woody Allen ci passeggia in Manhattan.",
    "Un isolato a nord dell'arco di Washington Square.", VU('greenwich-village-film'), 'Washington Mews New York'],
  ['p-minetta-tavern', 'Minetta Tavern', 'film', SET, 'Sleepers · Mickey occhi blu', '113 MacDougal St, New York, NY 10012', 'Village e SoHo', 40.73, -74.0006,
    "Un ristorante del 1937 con le pareti coperte di caricature. In Sleepers ospita la cena finale dei quattro amici; in Mickey occhi blu è la trattoria italiana.",
    'A due passi da Caffe Reggio.', VU('greenwich-village-film'), 'Sleepers 1996 final dinner scene'],
  ['p-gaslight', 'Gaslight Cafe', 'film', AMB, 'A proposito di Davis', '116 MacDougal St, New York, NY 10012', 'Village e SoHo', 40.7299, -74.0003,
    "In questo scantinato all'inizio degli anni Sessanta suonava un Bob Dylan appena arrivato in città. Nel film dei fratelli Coen è il locale dove si esibisce il cantante Llewyn Davis. Il club ha chiuso nel 1971.",
    'Di fronte a Minetta Tavern.', VU('greenwich-village-film'), 'Inside Llewyn Davis Gaslight Cafe scene'],
  ['p-serpico', 'La casa di Serpico', 'film', SET, 'Serpico', '5 Minetta St, New York, NY 10012', 'Village e SoHo', 40.7302, -74.0014,
    "In questa stradina curva abita il poliziotto onesto interpretato da Al Pacino, con il suo cane.",
    'Dietro MacDougal Street. È una casa privata.', VU('greenwich-village-film'), 'Serpico 1973 Minetta Street'],
  ['p-toro-scatenato', 'La piscina di Toro scatenato', 'film', SET, 'Toro scatenato', '1 Clarkson St, New York, NY 10014', 'Village e SoHo', 40.7297, -74.0054,
    "A bordo di questa piscina pubblica il pugile Jake LaMotta, cioè Robert De Niro, vede per la prima volta Vickie. Sul muro c'è un grande murale dipinto da Keith Haring nel 1987.",
    "È all'aperto: d'inverno è vuota, ma il murale si vede dalla strada.", VU('greenwich-village-film'), 'Raging Bull pool scene Vickie'],
  ['p-big-loft', 'Il loft di Big', 'ragazzi', SET, 'Big', '83 Grand St, New York, NY 10013', 'Village e SoHo', 40.7216, -74.0024,
    "Quando Josh, dodicenne nel corpo di Tom Hanks, comincia a guadagnare, va a vivere in un loft di questo palazzo e lo riempie di flipper, un tappeto elastico e un canestro.",
    'A SoHo, vicino a Greene Street.', VU('tribeca-soho-nolita-film'), 'Big 1988 loft trampolino scena'],
  ['p-vesuvio', 'Vesuvio Bakery', 'film', SET, 'Il principe delle maree', '160 Prince St, New York, NY 10012', 'Village e SoHo', 40.7262, -74.0014,
    "La vetrina verde di questo forno italiano, aperto nel 1920, è una delle più fotografate di SoHo. Nel film il protagonista viene qui a comprare il pane.",
    'A due isolati dal loft di Ghost.', VU('tribeca-soho-nolita-film'), 'Vesuvio Bakery SoHo'],
  ['p-puffi-libreria', 'La libreria dei Puffi', 'ragazzi', SET, 'I Puffi', '126 Crosby St, New York, NY 10012', 'Village e SoHo', 40.7247, -73.9966,
    "Nel film dei Puffi questa libreria con la scala a chiocciola e i ballatoi di legno diventa il negozio di magia dove i Puffi cercano l'incantesimo per tornare a casa. È una libreria dell'usato gestita da volontari.",
    'Housing Works Bookstore, vicino a Houston Street.', VU('tribeca-soho-nolita-film'), 'I Puffi 2011 scena libreria incantesimo'],
  ['p-taxi-driver', 'Il palazzo di Taxi Driver', 'film', SET, 'Taxi Driver', '226 E 13th St, New York, NY 10003', 'Village e SoHo', 40.7321, -73.9862,
    "Il palazzo dove si svolge il finale del film di Scorsese con Robert De Niro. Negli anni Settanta era una via malfamata; oggi è una strada tranquilla.",
    'Tra la Second e la Third Avenue.', VU('east-village-ny-film'), 'Taxi Driver 226 East 13th Street location'],
  ['p-mcsorleys', "McSorley's Old Ale House", 'storia', STO, 'Il giocatore', '15 E 7th St, New York, NY 10003', 'Village e SoHo', 40.7288, -73.9897,
    "Uno dei bar più antichi di New York, aperto nel 1854: segatura sul pavimento e due sole birre, chiara o scura. Fino al 1970 le donne non potevano entrare. I suoi interni compaiono in più di un film.",
    'Vicino ad Astor Place.', VU('east-village-ny-film'), "McSorley's Old Ale House storia"],
  ['p-rays-books', 'La libreria di Ray', 'film', SET, 'Ghostbusters II', '33 St Marks Pl, New York, NY 10003', 'Village e SoHo', 40.7288, -73.9884,
    "In Ghostbusters II, chiusa l'agenzia, Ray Stantz si mette a vendere libri di magia e fantasmi: la sua Ray's Occult Books è a questo indirizzo.",
    'Su St. Marks Place, tra la Second e la Third Avenue.', VU('east-village-ny-film'), "Ghostbusters II Ray's Occult Books scena"],
  ['p-physical-graffiti', 'I palazzi dei Led Zeppelin', 'pop', STO, 'Physical Graffiti', '96 St Marks Pl, New York, NY 10009', 'Village e SoHo', 40.7274, -73.9853,
    "I due palazzi gemelli al 96 e al 98 sono quelli sulla copertina di Physical Graffiti, il disco dei Led Zeppelin del 1975. Sugli stessi gradini i Rolling Stones girarono il video di Waiting on a Friend.",
    'Tra la First Avenue e Avenue A, verso Tompkins Square Park.', VU('east-village-ny-film'), 'Rolling Stones Waiting on a Friend video'],
  ['p-7b', 'Il bar del Padrino', 'film', SET, 'Il Padrino - Parte II · Mr. Crocodile Dundee', '108 Avenue B, New York, NY 10009', 'Village e SoHo', 40.7253, -73.9811,
    "Il bar col bancone a ferro di cavallo dove, nel Padrino Parte II, tendono un agguato a Frank Pentangeli. È anche il bar di New York dove Mr. Crocodile Dundee fa amicizia con tutti.",
    "All'angolo con la 7th Street, sul lato di Tompkins Square Park.", VU('east-village-ny-film'), 'Crocodile Dundee New York bar scene'],
  ['p-cbgb', 'Il CBGB', 'pop', STO, 'CBGB', '315 Bowery, New York, NY 10003', 'Village e SoHo', 40.7253, -73.9919,
    "In questo locale stretto e buio negli anni Settanta è nato il punk americano: ci hanno cominciato i Ramones, i Blondie e i Talking Heads. Ha chiuso nel 2006; la sua storia è raccontata in un film del 2013.",
    'Sulla Bowery, vicino a Bleecker Street.', VU('east-village-ny-film'), 'CBGB film 2013 trailer'],

  // ---------- Tribeca, Little Italy e Lower East Side ----------
  ['p-cortlandt', 'Cortlandt Alley', 'film', SET, 'Mr. Crocodile Dundee · I Puffi', 'Cortlandt Alley, New York, NY 10013', 'Tribeca', 40.7181, -74.0021,
    "A Manhattan i vicoli sono rarissimi. Così, quando un film ha bisogno di un vicolo buio con le scale antincendio, viene quasi sempre girato in questo: da Mr. Crocodile Dundee ai Puffi.",
    'Tra Canal Street e Franklin Street.', VU('tribeca-soho-nolita-film'), 'Cortlandt Alley New York film location'],
  ['p-mulberry-bar', 'Mulberry Street Bar', 'film', SET, 'Donnie Brasco · I Soprano', '176 Mulberry St, New York, NY 10013', 'Little Italy e Lower East Side', 40.7203, -73.9972,
    "Un bar di Little Italy del 1908, col pavimento a piastrelline, che si dice piacesse a Frank Sinatra. In Donnie Brasco è dove l'agente infiltrato Johnny Depp incontra Lefty, cioè Al Pacino; compare anche nei Soprano.",
    'Nel cuore di Little Italy, vicino a Broome Street.', VU('chinatown-little-italy-lower-east-side-film'), 'Donnie Brasco bar scene Lefty'],
  ['p-doyers', 'Doyers Street', 'marvel', SET, 'The Amazing Spider-Man 2', 'Doyers St, New York, NY 10013', 'Little Italy e Lower East Side', 40.7143, -73.998,
    "Una stradina di Chinatown che fa una curva a gomito. In The Amazing Spider-Man 2 è tra queste insegne che Peter e Gwen si lasciano. Un secolo fa la chiamavano «l'angolo insanguinato», per le lotte tra bande.",
    "All'incrocio con Pell Street.", VU('chinatown-little-italy-lower-east-side-film'), 'The Amazing Spider-Man 2 Peter Gwen Chinatown scene'],
  ['p-yonah', 'Yonah Schimmel Knish Bakery', 'film', SET, 'Basta che funzioni', '137 E Houston St, New York, NY 10002', 'Little Italy e Lower East Side', 40.7231, -73.9904,
    "Dal 1910 a questo indirizzo si sfornano i knish, fagottini ripieni di patate della cucina ebraica. Nel film di Woody Allen il brontolone Boris li spiega alla giovane Melody.",
    'A cinque minuti da Katz\'s, sulla stessa strada.', VU('east-village-ny-film'), 'Whatever Works knish scene'],

  // ---------- Downtown ----------
  ['p-municipal', 'Manhattan Municipal Building', 'film', SET, 'Léon · Sleepers', '1 Centre St, New York, NY 10007', 'Downtown', 40.713, -74.0038,
    "Il palazzone con l'arco e la statua dorata in cima. In Léon ci sono gli uffici del poliziotto corrotto di Gary Oldman, dove la piccola Mathilda entra da sola per vendicarsi.",
    "All'imbocco del ponte di Brooklyn, dal lato di Manhattan.", VU('financial-district-film'), 'Léon Mathilda DEA building scene'],
  ['p-battery-susan', 'Battery Park', 'film', SET, 'Cercasi Susan disperatamente', 'Battery Park, New York, NY 10004', 'Downtown', 40.7033, -74.017,
    "In Cercasi Susan disperatamente è in questo parco che Roberta batte la testa e perde la memoria, e tutti la scambiano per Susan, cioè Madonna.",
    'Lunedì 7: da qui parte il battello per la Statua.', VU('financial-district-film'), 'Cercasi Susan disperatamente Battery Park scena'],

  // ---------- Brooklyn ----------
  ['p-humphrey', 'Il loft degli Humphrey', 'pop', SET, 'Gossip Girl', '455 Water St, Brooklyn, NY 11201', 'Brooklyn', 40.7033, -73.9836,
    "In Gossip Girl Dan e Jenny Humphrey vivono con il padre in un loft a Brooklyn, lontano dai palazzi dell'Upper East Side: l'esterno è questo, quasi sotto il Manhattan Bridge.",
    'A DUMBO, dieci minuti a piedi da Washington Street.', VNT, 'Gossip Girl Humphrey loft Brooklyn'],
  ['p-akeem-dumbo', 'Il regalo del principe Akeem', 'film', SET, 'Il principe cerca moglie', 'Empire Fulton Ferry, Water St, Brooklyn, NY 11201', 'Brooklyn', 40.7042, -73.9895,
    "Su questo lungofiume il principe Akeem regala un sacchetto pieno di banconote a due senzatetto: sono i fratelli Duke, i due ricconi finiti in rovina in Una poltrona per due.",
    'A DUMBO, tra i due ponti, accanto alla giostra dei cavalli.', VU('dumbo-ny-film'), 'Il principe cerca moglie fratelli Duke scena'],
  ['p-ferrari', 'La Ferrari di Profumo di donna', 'film', SET, 'Scent of a Woman - Profumo di donna', 'Plymouth St & Washington St, Brooklyn, NY 11201', 'Brooklyn', 40.7041, -73.9893,
    "Il colonnello cieco Al Pacino guida una Ferrari rossa a tutta velocità tra i magazzini di DUMBO, finché un poliziotto lo ferma proprio in fondo a questa strada.",
    'A DUMBO, un isolato sotto il punto della foto di Washington Street.', VU('dumbo-ny-film'), 'Scent of a Woman Ferrari scene'],
  ['p-wonder-wheel', 'La Wonder Wheel', 'film', SET, 'La ruota delle meraviglie', '3059 W 12th St, Brooklyn, NY 11224', 'Brooklyn', 40.5739, -73.9791,
    "La ruota panoramica di Coney Island gira dal 1920. Dà il titolo al film di Woody Allen, ambientato nel luna park degli anni Cinquanta. D'inverno il luna park è chiuso.",
    'A Coney Island, lontano dalle tappe: nessuna deviazione prevista.', VU('coney-island-film'), 'La ruota delle meraviglie trailer'],
  ['p-nathans', "Nathan's Famous", 'pop', STO, 'He Got Game', '1310 Surf Ave, Brooklyn, NY 11224', 'Brooklyn', 40.5753, -73.9815,
    "Il chiosco di hot dog più famoso d'America, aperto nel 1916. Ogni 4 luglio qui si tiene la gara a chi ne mangia di più in dieci minuti. Si vede nel film di Spike Lee He Got Game.",
    'A Coney Island, lontano dalle tappe: nessuna deviazione prevista.', VU('coney-island-film'), "Nathan's hot dog eating contest"],
  ['p-verrazzano', 'Il ponte di Tony Manero', 'film', SET, 'La febbre del sabato sera', 'Shore Road Park, Bay Ridge, Brooklyn, NY 11209', 'Brooklyn', 40.6125, -74.037,
    "Sul ponte di Verrazzano Tony e i suoi amici fanno gli spacconi camminando sui cavi; sulla passeggiata qui sotto Tony e Stephanie parlano guardandolo. Il ponte porta il nome del navigatore italiano che nel 1524 entrò per primo in questa baia.",
    'A Bay Ridge, il quartiere accanto a Dyker Heights; non è una fermata del tour di martedì 8.', VU('coney-island-film'), 'Saturday Night Fever Verrazzano bridge scene'],
];

const old = new Map(seed.pois.map((p) => [p.id, p]));
const added = LIST.map(([id, name, category, linkType, work, address, zone, lat, lng, context, note, source, videoQuery]) => {
  const o = old.get(id) || {};
  const photo = o.photoUrl ? { photoUrl: o.photoUrl, photoCredit: o.photoCredit, photoPage: o.photoPage } : {};
  return {
    id, name, category, linkType, work, address, zone, lat, lng, coordsVerified: false, placeId: '', radius: 250,
    context, note, source, lastVerified: '', published: true, alertsEnabled: false, linkedActivityId: '', videoQuery, ...photo,
  };
});
const ids = new Set(added.map((p) => p.id));
seed.pois = [...seed.pois.filter((p) => !ids.has(p.id)), ...added];
fs.writeFileSync(file, JSON.stringify(seed, null, 2) + '\n');
console.log(`Luoghi dei film aggiunti o aggiornati: ${added.length}. Schede nel seed: ${seed.pois.length}.`);
