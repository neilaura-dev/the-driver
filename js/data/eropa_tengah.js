/* eropa_tengah.js — Peta Wilayah Mikronegara Eropa Tengah & Mediterania (Liechtenstein, Vatikan, San Marino, Malta) lengkap hingga munisipalitas/pulau/kota. */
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

  /* (hu, at, cz, sk, pl, de, ch, it dipisah ke file negara masing-masing) */

  var LI_DATA = {
    li_vaduz: bangun('Liechtenstein (11/11 Munisipalitas)', 'Vaduz, Schaan, Balzers, Triesenberg & Eschen', [
      ['li_vad_kota', 'Oberland & Unterland (11 Gemeinden)', 47.1410, 9.5209, 'gunung', 'Vaduz Castle|Schaan|Triesen|Triesenberg|Malbun|Balzers|Planken|Eschen|Mauren|Gamprin|Ruggell|Schellenberg']
    ])
  };
  var A_LI = ['li_liechtenstein', 'Liechtenstein', LI_DATA, null, {}, { luarNegeri: true, negara: 'li', penduduk: { li_vaduz: 40000 } }];

  var VA_DATA = {
    va_vatikan: bangun('Kota Vatikan (Negara Kota)', 'St. Peter\'s Square, Basilika & Taman Vatikan', [
      ['va_vat_kota', 'Kota Vatikan (Basilika Santo Petrus & Museum)', 41.9029, 12.4534, 'kota', 'St. Peter\'s Basilica|St. Peter\'s Square|Sistine Chapel|Vatican Museums|Vatican Gardens|Castel Sant\'Angelo Gateway']
    ])
  };
  var A_VA = ['va_vatikan', 'Vatikan', VA_DATA, null, { va_vat_kota: ['St. Peter\'s Basilica'] }, { luarNegeri: true, negara: 'va', penduduk: { va_vatikan: 800 } }];

  var SM_DATA = {
    sm_sanmarino: bangun('Republik San Marino (9/9 Castelli)', 'San Marino, Borgo Maggiore, Serravalle & Dogana', [
      ['sm_sai_kota', '9 Castelli San Marino (Titano hingga Dogana)', 43.9424, 12.4578, 'gunung', 'Città di San Marino (Guaita)|Borgo Maggiore|Serravalle|Dogana (↔ Rimini)|Domagnano|Fiorentino|Faetano|Chiesanuova|Acquaviva|Montegiardino']
    ])
  };
  var A_SM = ['sm_sanmarino', 'San Marino', SM_DATA, null, {}, { luarNegeri: true, negara: 'sm', penduduk: { sm_sanmarino: 34000 } }];

  var MT_DATA = {
    mt_valletta: bangun('Malta (Malta Utama, Gozo & Comino)', 'Valletta, Sliema, Mdina, Marsaxlokk & Victoria Gozo', [
      ['mt_mla_kota', 'Pulau Malta (Valletta, Three Cities, Sliema, Mdina & Mellieħa)', 35.8989, 14.5146, 'pesisir', 'Valletta Grand Harbour (↔ Sisilia)|Floriana|Sliema|St. Julian\'s|Birgu (Vittoriosa)|Paola Mosque|Mdina|Rabat|Mosta|Bugibba|Mellieħa|Marsaxlokk|Birżebbuġa', 1],
      ['mt_mla_gozo', 'Pulau Gozo & Comino (Victoria, Mġarr & Blue Lagoon)', 36.0444, 14.2397, 'pesisir', 'Victoria (Rabat Gozo)|Mġarr Ferry Harbour|Xlendi|Marsalforn|Xagħra Ġgantija (UNESCO)|Dwejra|Comino Blue Lagoon', 1]
    ])
  };
  var A_MT = ['mt_malta', 'Malta', MT_DATA, null, { mt_mla_kota: ['Mariam Al-Batool Mosque Paola', 'St. John\'s Co-Cathedral Valletta'] }, { luarNegeri: true, negara: 'mt', penduduk: { mt_valletta: 550000 } }];

  [A_LI, A_VA, A_SM, A_MT].forEach(function (a) {
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  });
})(typeof window !== 'undefined' ? window : this);
