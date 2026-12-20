/* italia.js — Peta Wilayah Republik Italia LENGKAP 20/20 Region (Regioni) hingga level provinsi/distrik & kota/komune (Comune).
   Menghubungkan Prancis (Ventimiglia/Mont Blanc), Swiss (Chiasso/Simplon), Austria (Brenner/Tarvisio), Slovenia (Trieste), Vatikan, San Marino, serta Feri Bari/Ancona ↔ Balkan/Yunani & Pozzallo ↔ Malta. Zona waktu CET (UTC+1). */
(function (g) {
  'use strict';
  function bangun(prov, nama, list) {
    return {
      prov: prov, nama: nama, kota: list[0][1], lat: list[0][2], lon: list[0][3],
      kec: list.map(function (r) {
        return { id: r[0], nama: r[1], lat: r[2], lon: r[3], medan: r[4], desa: r[5].split('|'), pulau: r[6] || 0 };
      })
    };
  }

  var IU = 'Italia Utara: Milano–Venice–Turin–Bologna (8 Region)';
  var IT_UTARA = {
    it_milano: bangun(IU, 'Lombardy / Lombardia (Milano, Como, Bergamo, Brescia & Danau Garda)', [
      ['it_mil_kota', 'Milano & Monza (Metropolitan)', 45.4642, 9.1900, 'kota', 'Duomo di Milano|Brera|Navigli|Porta Nuova|San Siro|Segrate Mosque|Monza F1 Circuit|Rho|Sesto San Giovanni'],
      ['it_mil_como', 'Como, Varese & Lecco (Danau Como ↔ Swiss)', 45.8081, 9.0852, 'gunung', 'Como|Bellagio|Varenna|Menaggio|Chiasso Border (↔ Swiss)|Varese|Malpensa Airport|Lecco|Sondrio|Livigno'],
      ['it_mil_bergamo', 'Bergamo, Brescia, Cremona & Mantova', 45.6983, 9.6773, 'tol', 'Bergamo Città Alta|Brescia|Sirmione Lake Garda|Desenzano|Cremona|Mantova (UNESCO)|Pavia|Lodi']
    ]),
    it_piedmont: bangun(IU, 'Piedmont / Piemonte (Turin, Langhe Alba, Novara & Alpen)', [
      ['it_pie_kota', 'Turin (Torino) & Lembah Susa', 45.0703, 7.6869, 'kota', 'Piazza Castello Turin|Mole Antonelliana|Lingotto|Venaria Reale|Rivoli|Susa|Bardonecchia Fréjus (↔ Prancis)|Sestriere'],
      ['it_pie_langhe', 'Alba, Asti, Cuneo & Novara (Danau Maggiore)', 44.7007, 8.0357, 'bukit', 'Alba|Barolo|Asti|Alessandria|Cuneo|Novara|Stresa Lake Maggiore|Biella|Vercelli|Verbania']
    ]),
    it_aosta: bangun(IU, 'Aosta Valley / Valle d\'Aosta (Aosta, Courmayeur & Cervinia)', [
      ['it_aos_kota', 'Aosta, Courmayeur Mont Blanc & Cervinia', 45.7372, 7.3206, 'gunung', 'Aosta Roman Arch|Courmayeur Mont Blanc (↔ Prancis)|Pré-Saint-Didier|Breuil-Cervinia Matterhorn|Gressoney|Cogne|Saint-Vincent']
    ]),
    it_liguria: bangun(IU, 'Liguria (Genoa, Portofino, Cinque Terre & Sanremo)', [
      ['it_lig_kota', 'Genoa (Genova) & Riviera di Levante', 44.4056, 8.9463, 'pesisir', 'Genoa Old Port|Boccadasse|Camogli|Portofino|Santa Margherita Ligure|Rapallo|Chiavari|La Spezia|Monterosso Cinque Terre|Vernazza|Riomaggiore'],
      ['it_lig_sanremo', 'Savona, Sanremo & Ventimiglia (Riviera di Ponente)', 43.8159, 7.7761, 'pesisir', 'Savona Port|Finale Ligure|Alassio|Imperia|Sanremo|Bordighera|Ventimiglia (↔ Monako/Prancis)']
    ]),
    it_veneto: bangun(IU, 'Veneto (Venesia, Verona, Padua, Vicenza & Dolomites)', [
      ['it_ven_kota', 'Venice (Venezia), Mestre & Treviso', 45.4408, 12.3155, 'kota', 'Piazza San Marco|Rialto|Murano|Burano|Lido di Venezia|Mestre|Chioggia|Jesolo|Treviso'],
      ['it_ven_verona', 'Verona, Padua, Vicenza & Cortina Dolomites', 45.4384, 10.9916, 'gunung', 'Verona Arena|Bardolino Garda|Padua|Vicenza|Bassano del Grappa|Belluno|Cortina d\'Ampezzo|Rovigo']
    ]),
    it_trentino: bangun(IU, 'Trentino-Alto Adige (Bolzano, Trento, Dolomites & Brenner)', [
      ['it_tre_kota', 'Bolzano / Bozen & South Tyrol (Südtirol)', 46.4983, 11.3548, 'gunung', 'Bolzano|Merano|Bressanone|Ortisei Val Gardena|Seceda|Brunico|Dobbiaco|Brenner Pass A22 (↔ Austria)'],
      ['it_tre_trento', 'Trento, Rovereto & Madonna di Campiglio', 46.0748, 11.1217, 'gunung', 'Trento|Rovereto|Riva del Garda|Madonna di Campiglio|Canazei|Cavalese|Moena']
    ]),
    it_friuli: bangun(IU, 'Friuli-Venezia Giulia (Trieste, Udine, Grado & Tarvisio)', [
      ['it_fri_kota', 'Trieste, Udine, Gorizia & Tarvisio', 45.6495, 13.7768, 'pesisir', 'Trieste Piazza Unità|Miramare Castle|Fernetti (↔ Slovenia)|Gorizia|Grado|Aquileia (UNESCO)|Udine|Pordenone|Lignano|Tarvisio (↔ Austria)']
    ]),
    it_emilia: bangun(IU, 'Emilia-Romagna (Bologna, Modena, Parma, Ravenna & Rimini)', [
      ['it_emi_kota', 'Bologna, Modena & Parma (Motor Valley)', 44.4949, 11.3426, 'kota', 'Bologna Two Towers|Imola Circuit|Modena Ferrari|Maranello|Reggio Emilia|Parma|Piacenza|Ferrara (UNESCO)'],
      ['it_emi_rimini', 'Ravenna, Rimini & Pantai Adriatik', 44.0678, 12.5695, 'pesisir', 'Ravenna Mosaics (UNESCO)|Rimini (↔ San Marino)|Riccione|Cattolica|Cesena|Forlì|Cesenatico|Faenza']
    ])
  };

  var IT = 'Italia Tengah: Roma–Florence–Pisa–Ancona (4 Region)';
  var IT_TENGAH = {
    it_roma: bangun(IT, 'Lazio (Ibu Kota Roma, Fiumicino, Tivoli & Civitavecchia)', [
      ['it_rom_kota', 'Roma Pusat (Colosseum, Trastevere & Parioli)', 41.9028, 12.4964, 'kota', 'Colosseum|Fontana di Trevi|Pantheon|Trastevere|Testaccio|EUR|Mosque of Rome|Piazza Navona|Ostia Lido'],
      ['it_rom_lazio', 'Fiumicino, Tivoli, Civitavecchia & Castelli Romani', 41.9636, 12.7966, 'tol', 'Fiumicino Airport|Tivoli Villa d\'Este (UNESCO)|Frascati|Castel Gandolfo|Civitavecchia Port|Viterbo|Latina|Gaeta|Frosinone|Rieti']
    ]),
    it_toscana: bangun(IT, 'Tuscany / Toscana (Florence, Pisa, Siena, Lucca & Elba)', [
      ['it_tos_kota', 'Florence (Firenze), Prato & Chianti', 43.7696, 11.2558, 'kota', 'Florence Duomo|Uffizi|Ponte Vecchio|Fiesole|Prato|Pistoia|Greve in Chianti|Arezzo|Cortona'],
      ['it_tos_pisa', 'Pisa, Lucca, Livorno & Siena (Val d\'Orcia)', 43.7228, 10.4017, 'bukit', 'Pisa Leaning Tower|Lucca|Viareggio|Livorno Port|Siena Piazza del Campo|San Gimignano|Montepulciano|Pienza|Grosseto|Portoferraio Elba']
    ]),
    it_umbria: bangun(IT, 'Umbria (Perugia, Assisi, Orvieto & Terni)', [
      ['it_umb_kota', 'Perugia, Assisi, Spoleto & Orvieto', 43.1107, 12.3908, 'bukit', 'Perugia|Assisi Basilica (UNESCO)|Gubbio|Spello|Foligno|Spoleto|Orvieto|Todi|Terni|Marmore Falls|Lago Trasimeno']
    ]),
    it_marche: bangun(IT, 'Marche (Ancona, Pesaro, Urbino & Ascoli Piceno)', [
      ['it_mar_kota', 'Ancona, Pesaro, Urbino & Ascoli Piceno', 43.6158, 13.5189, 'pesisir', 'Ancona Ferry Port (↔ Split/Patras)|Sirolo Conero|Senigallia|Pesaro|Urbino (UNESCO)|Fano|Macerata|Civitanova|Fermo|Ascoli Piceno']
    ])
  };

  var IS = 'Italia Selatan & Kepulauan: Naples–Bari–Sisilia–Sardinia (8 Region)';
  var IT_SELATAN = {
    it_abruzzo: bangun(IS, 'Abruzzo (L\'Aquila, Pescara, Chieti & Gran Sasso)', [
      ['it_abr_kota', 'L\'Aquila, Pescara & Gran Sasso', 42.3498, 13.3995, 'gunung', 'L\'Aquila|Gran Sasso|Pescara|Montesilvano|Chieti|Teramo|Vasto|Sulmona|Avezzano|Roccaraso']
    ]),
    it_molise: bangun(IS, 'Molise (Campobasso, Termoli & Isernia)', [
      ['it_mol_kota', 'Campobasso, Termoli & Isernia', 41.5603, 14.6627, 'bukit', 'Campobasso Monforte|Termoli Port (↔ Tremiti)|Isernia|Venafro|Agnone|Bojano']
    ]),
    it_campania: bangun(IS, 'Campania (Naples, Pompeii, Amalfi Coast, Salerno & Capri)', [
      ['it_cam_kota', 'Naples (Napoli), Pompeii & Vesuvius', 40.8518, 14.2681, 'kota', 'Naples Piazza del Plebiscito|Spaccanapoli|Pozzuoli|Ercolano|Pompeii (UNESCO)|Mount Vesuvius|Caserta Royal Palace|Capri Island|Ischia'],
      ['it_cam_amalfi', 'Salerno, Sorrento & Amalfi Coast', 40.6333, 14.6029, 'pesisir', 'Sorrento|Positano|Amalfi|Ravello|Salerno|Paestum|Benevento|Avellino|Palinuro']
    ]),
    it_puglia: bangun(IS, 'Apulia / Puglia (Bari, Alberobello, Brindisi, Lecce & Gargano)', [
      ['it_pug_kota', 'Bari, Polignano, Alberobello & Foggia', 41.1171, 16.8719, 'pesisir', 'Bari Port (↔ Durrës/Patras)|Polignano a Mare|Monopoli|Alberobello Trulli (UNESCO)|Altamura|Trani|Barletta|Foggia|Vieste Gargano'],
      ['it_pug_salento', 'Lecce, Brindisi, Taranto & Salento', 40.3515, 18.1750, 'pesisir', 'Lecce Baroque|Otranto|Gallipoli|Santa Maria di Leuca|Ostuni White City|Brindisi Port|Taranto|Martina Franca']
    ]),
    it_basilicata: bangun(IS, 'Basilicata (Matera Sassi, Potenza & Maratea)', [
      ['it_bas_kota', 'Matera, Potenza & Maratea', 40.6664, 16.6043, 'bukit', 'Sassi di Matera (UNESCO)|Potenza|Melfi|Policoro|Metaponto|Maratea Coast|Venosa|Castelmezzano']
    ]),
    it_calabria: bangun(IS, 'Calabria (Reggio Calabria, Tropea, Catanzaro & Cosenza)', [
      ['it_cal_kota', 'Reggio Calabria, Tropea & Catanzaro', 38.1113, 15.6473, 'pesisir', 'Reggio Calabria|Villa San Giovanni Ferry (↔ Sisilia)|Scilla|Tropea|Pizzo|Vibo Valentia|Catanzaro|Lamezia Terme|Cosenza|Crotone|Diamante']
    ]),
    it_sisilia: bangun(IS, 'Sicily / Sicilia (Palermo, Catania Etna, Taormina & Agrigento)', [
      ['it_rom_sisilia', 'Palermo, Trapani & Agrigento (Sisilia Barat)', 38.1157, 13.3615, 'pesisir', 'Palermo|Monreale|Cefalù|Trapani|Erice|Marsala|San Vito Lo Capo|Agrigento Valley of Temples|Sciacca', 1],
      ['it_sic_catania', 'Catania, Taormina, Messina & Siracusa (Sisilia Timur)', 37.5079, 15.0830, 'gunung', 'Catania|Mount Etna|Taormina|Messina Ferry|Siracusa Ortigia|Noto|Ragusa|Modica|Pozzallo Port (↔ Malta)|Enna', 1]
    ]),
    it_sardinia: bangun(IS, 'Sardinia / Sardegna (Cagliari, Olbia, Alghero & Costa Smeralda)', [
      ['it_sar_kota', 'Cagliari & Sardinia Selatan', 39.2238, 9.1217, 'pesisir', 'Cagliari Bastione|Poetto|Villasimius|Pula Nora|Chia|Iglesias|Carbonia|Oristano|Carloforte', 1],
      ['it_sar_olbia', 'Olbia, Costa Smeralda, Sassari & Alghero (Utara)', 40.9236, 9.4964, 'pesisir', 'Olbia Port (↔ Civitavecchia/Genoa)|Porto Cervo Costa Smeralda|La Maddalena|Santa Teresa Gallura (↔ Korsika)|Sassari|Alghero|Stintino|Nuoro|Cala Gonone', 1]
    ])
  };

  var PENDUDUK_IT = {
    it_milano: 10010000, it_roma: 5720000, it_campania: 5590000, it_veneto: 4850000,
    it_sisilia: 4800000, it_emilia: 4450000, it_piedmont: 4250000, it_puglia: 3900000,
    it_toscana: 3660000, it_calabria: 1840000, it_sardinia: 1570000, it_liguria: 1510000,
    it_marche: 1480000, it_abruzzo: 1270000, it_friuli: 1195000, it_trentino: 1080000,
    it_umbria: 855000, it_basilicata: 536000, it_molise: 290000, it_aosta: 123000
  };
  var IBADAH_IT = {
    it_rom_kota: ['Mosque of Rome (Grande Moschea di Roma)', 'Basilica of St. John Lateran', 'St. Peter\'s Basilica (Vatican Border)'],
    it_rom_lazio: ['Tivoli Cathedral', 'Civitavecchia Mosque'],
    it_mil_kota: ['Moschea di Segrate Milano', 'Duomo di Milano'],
    it_mil_como: ['Como Cathedral'],
    it_mil_bergamo: ['Basilica di Santa Maria Maggiore Bergamo'],
    it_pie_kota: ['Moschea Omar Ibn Al-Khattab Torino', 'Turin Cathedral'],
    it_pie_langhe: ['Alba Cathedral'],
    it_aos_kota: ['Aosta Cathedral'],
    it_lig_kota: ['Genoa Cathedral (San Lorenzo)', 'Genoa Mosque'],
    it_lig_sanremo: ['Sanremo Co-Cathedral'],
    it_ven_kota: ['St. Mark\'s Basilica Venice', 'Mestre Islamic Centre'],
    it_ven_verona: ['Verona Cathedral', 'Basilica of St. Anthony Padua'],
    it_tre_kota: ['Bolzano Cathedral'],
    it_tre_trento: ['Trento Cathedral'],
    it_fri_kota: ['Trieste Cathedral (San Giusto)', 'Udine Mosque'],
    it_emi_kota: ['Basilica of San Petronio Bologna', 'Bologna Islamic Centre'],
    it_emi_rimini: ['Basilica of San Vitale Ravenna (UNESCO)'],
    it_tos_kota: ['Moschea di Firenze', 'Santa Maria del Fiore'],
    it_tos_pisa: ['Pisa Cathedral', 'Siena Cathedral'],
    it_umb_kota: ['Basilica of St. Francis of Assisi (UNESCO)'],
    it_mar_kota: ['Ancona Cathedral (San Ciriaco)'],
    it_abr_kota: ['L\'Aquila Cathedral', 'Pescara Mosque'],
    it_mol_kota: ['Campobasso Cathedral'],
    it_cam_kota: ['Moschea Al-Quds Napoli', 'Duomo di Napoli'],
    it_cam_amalfi: ['Amalfi Cathedral', 'Salerno Cathedral'],
    it_pug_kota: ['Basilica of St. Nicholas Bari', 'Bari Mosque'],
    it_pug_salento: ['Lecce Cathedral'],
    it_bas_kota: ['Matera Cathedral (UNESCO)'],
    it_cal_kota: ['Reggio Calabria Cathedral'],
    it_rom_sisilia: ['Moschea di Palermo', 'Palermo Cathedral'],
    it_sic_catania: ['Catania Cathedral', 'Moschea della Misericordia Catania'],
    it_sar_kota: ['Cagliari Cathedral', 'Cagliari Mosque'],
    it_sar_olbia: ['Basilica of San Simplicio Olbia']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_IT, { luarNegeri: true, negara: 'it', penduduk: PENDUDUK_IT }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('it_utara', 'Italia Utara (8 Region)', IT_UTARA);
  daftar('it_tengah', 'Italia Tengah (4 Region)', IT_TENGAH);
  daftar('it_selatan', 'Italia Selatan & Kepulauan (8 Region)', IT_SELATAN);
})(typeof window !== 'undefined' ? window : this);
