/* eropa_tengah.js — Peta Mikronegara Eropa Tengah & Mediterania SUPER DETIL 100%:
   Liechtenstein (11/11 Munisipalitas), Kota Vatikan (lengkap), San Marino (9/9 Castelli),
   dan Malta (Malta 5/5 Distrik + Pulau Gozo & Comino · 2 Hub Feri). */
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

  /* 1. LIECHTENSTEIN (11/11 Gemeinden: Oberland & Unterland) */
  var LI_DATA = {
    li_vaduz: bangun('Liechtenstein (11/11 Munisipalitas)', 'Vaduz, Schaan, Balzers, Triesenberg & Eschen', [
      ['li_vad_kota', 'Oberland (Vaduz, Schaan, Triesen, Triesenberg, Balzers & Planken)', 47.1410, 9.5209, 'gunung', 'Vaduz Castle|Schaan|Triesen|Triesenberg|Malbun Ski|Balzers (Gutenberg Castle)|Planken'],
      ['li_vad_unterland', 'Unterland (Eschen, Mauren, Gamprin, Ruggell & Schellenberg)', 47.2108, 9.5222, 'bukit', 'Eschen|Nendeln|Mauren|Schaanwald (↔ Feldkirch AT)|Gamprin-Bendern|Ruggell|Schellenberg']
    ])
  };
  var IB_LI = {
    li_vad_kota: ['Vaduz Cathedral (St. Florin)'],
    li_vad_unterland: ['St. Martin Church Eschen']
  };
  var A_LI = ['li_liechtenstein', 'Liechtenstein (11/11 Gemeinden)', LI_DATA, null, IB_LI, { luarNegeri: true, negara: 'li', penduduk: { li_vaduz: 40000 } }];

  /* 2. KOTA VATIKAN (Negara Kota Lengkap) */
  var VA_DATA = {
    va_vatikan: bangun('Kota Vatikan (Negara Kota)', 'St. Peter\'s Square, Basilika Santo Petrus, Sistine Chapel & Taman Vatikan', [
      ['va_vat_kota', 'Kota Vatikan (Basilika, Museum & Taman)', 41.9029, 12.4534, 'kota', 'St. Peter\'s Basilica|St. Peter\'s Square|Sistine Chapel|Vatican Museums|Apostolic Palace|Paul VI Hall|Vatican Gardens|Torre San Giovanni|Castel Sant\'Angelo Gateway']
    ])
  };
  var A_VA = ['va_vatikan', 'Kota Vatikan', VA_DATA, null, { va_vat_kota: ['St. Peter\'s Basilica', 'Sistine Chapel'] }, { luarNegeri: true, negara: 'va', penduduk: { va_vatikan: 825 } }];

  /* 3. REPUBLIK SAN MARINO (9/9 Castelli lengkap) */
  var SM_DATA = {
    sm_sanmarino: bangun('Republik San Marino (9/9 Castelli)', 'San Marino, Borgo Maggiore, Serravalle, Dogana & 6 Castelli Lainnya', [
      ['sm_sai_kota', 'Gunung Titano (Città di San Marino, Borgo Maggiore & Domagnano)', 43.9424, 12.4578, 'gunung', 'Città di San Marino (Guaita UNESCO)|Cesta Tower|Borgo Maggiore|Domagnano|Fiorentino|Faetano|Montegiardino'],
      ['sm_sai_utara', 'Serravalle, Dogana, Acquaviva & Chiesanuova', 43.9690, 12.4810, 'bukit', 'Serravalle|Dogana (↔ Rimini IT)|Acquaviva|Chiesanuova|San Marino Stadium']
    ])
  };
  var IB_SM = {
    sm_sai_kota: ['Basilica di San Marino'],
    sm_sai_utara: ['Sant\'Andrea Apostolo Serravalle']
  };
  var A_SM = ['sm_sanmarino', 'San Marino (9/9 Castelli)', SM_DATA, null, IB_SM, { luarNegeri: true, negara: 'sm', penduduk: { sm_sanmarino: 34000 } }];

  /* 4. MALTA (Malta 5/5 Distrik + Pulau Gozo & Comino · 2 Hub Feri) */
  var MT_DATA = {
    mt_valletta: bangun('Malta (5/5 Distrik Pulau Malta)', 'Valletta, Sliema, Mdina, Mosta, Marsaxlokk & Mellieħa', [
      ['mt_mla_kota', 'Southern & Northern Harbour (Valletta, Three Cities, Sliema & Paola)', 35.8989, 14.5146, 'pesisir', 'Valletta Grand Harbour (UNESCO)|Floriana|Sliema|St. Julian\'s|Birgu (Vittoriosa)|Cospicua|Senglea|Paola Mosque|Birkirkara|Qormi', 1],
      ['mt_mla_barat', 'Western & South Eastern (Mdina, Rabat, Marsaxlokk & Luqa MLA)', 35.8869, 14.4031, 'pesisir', 'Mdina (Silent City)|Rabat (Malta)|Marsaxlokk|Birżebbuġa|Żejtun|Blue Grotto|Malta Airport (MLA)', 1],
      ['mt_mla_utara', 'Northern District (Mosta, St. Paul\'s Bay & Ċirkewwa)', 35.9600, 14.3500, 'pesisir', 'Mosta Rotunda|St. Paul\'s Bay|Buġibba|Mellieħa|Popeye Village|Ċirkewwa Ferry Terminal (↔ Gozo)', 1]
    ]),
    mt_gozo: bangun('Malta (Pulau Gozo & Comino)', 'Victoria, Mġarr, Xlendi, Xagħra Ġgantija & Comino Blue Lagoon', [
      ['mt_mla_gozo', 'Pulau Gozo & Comino (Victoria, Mġarr & Blue Lagoon)', 36.0444, 14.2397, 'pesisir', 'Victoria (Rabat Gozo)|Mġarr Ferry Harbour (↔ Ċirkewwa)|Xlendi|Marsalforn|Xagħra Ġgantija (UNESCO)|Dwejra|Ramla Bay|Comino Blue Lagoon', 1]
    ])
  };
  var IB_MT = {
    mt_mla_kota: ['Mariam Al-Batool Mosque Paola', 'St. John\'s Co-Cathedral Valletta'],
    mt_mla_barat: ['St. Paul\'s Cathedral Mdina'],
    mt_mla_utara: ['Rotunda of Mosta'],
    mt_mla_gozo: ['Ta\' Pinu Basilica Gozo', 'Gozo Cathedral Victoria']
  };
  var A_MT = ['mt_malta', 'Malta (Malta, Gozo & Comino)', MT_DATA, null, IB_MT, { luarNegeri: true, negara: 'mt', penduduk: { mt_valletta: 513000, mt_gozo: 40000 } }];

  [A_LI, A_VA, A_SM, A_MT].forEach(function (a) {
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  });
})(typeof window !== 'undefined' ? window : this);