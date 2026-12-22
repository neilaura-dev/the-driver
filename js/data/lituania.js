/* lituania.js — Peta Wilayah Lituania 100% (10 Apskritys / Counties resmi) hingga level savivaldybė & kota/desa. */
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
  var P = 'Lituania (10 Apskritys)';
  var DATA = {
    lt_vilnius: bangun(P, 'Vilniaus apskritis (Vilnius, Trakai, Ukmergė & Šalčininkai)', [
      ['lt_vno_kota', 'Vilnius, Trakai, Elektrėnai, Ukmergė & Švenčionys', 54.6872, 25.2797, 'kota', 'Vilnius Old Town (UNESCO)|Gediminas Tower|Užupis|Nemenčinė|Trakai Island Castle|Lentvaris|Elektrėnai|Ukmergė|Širvintos|Šalčininkai|Medininkai (↔ Belarus)|Pabradė', 0]
    ]),
    lt_kaunas: bangun(P, 'Kauno apskritis (Kaunas, Jonava, Kėdainiai, Prienai & Birštonas)', [
      ['lt_kau_kota', 'Kaunas, Jonava, Kėdainiai, Prienai & Raseiniai', 54.8985, 23.9036, 'kota', 'Kaunas Old Town|Kaunas Mosque|Garliava|Jonava|Kėdainiai|Kaišiadorys|Prienai|Birštonas Spa|Raseiniai|Ariogala', 0]
    ]),
    lt_klaipeda: bangun(P, 'Klaipėdos apskritis (Klaipėda, Palanga, Kretinga, Neringa & Šilutė)', [
      ['lt_klp_kota', 'Klaipėda, Palanga, Kretinga, Nida & Šilutė', 55.7033, 21.1443, 'pesisir', 'Klaipėda Baltic Port (↔ Karlshamn/Kiel)|Gargždai|Palanga|Šventoji|Kretinga|Nida Curonian Spit (UNESCO)|Juodkrantė|Šilutė|Rusnė|Skuodas', 0]
    ]),
    lt_siauliai: bangun(P, 'Šiaulių apskritis (Šiauliai, Radviliškis, Joniškis & Kelmė)', [
      ['lt_sia_kota', 'Šiauliai, Kuršėnai, Radviliškis, Joniškis & Kelmė', 55.9349, 23.3137, 'mulus', 'Šiauliai|Hill of Crosses|Kuršėnai|Radviliškis|Šeduva|Joniškis (↔ Jelgava Latvia)|Žagarė|Pakruojis|Kelmė|Naujoji Akmenė', 0]
    ]),
    lt_panevezys: bangun(P, 'Panevėžio apskritis (Panevėžys, Biržai, Rokiškis, Kupiškis & Pasvalys)', [
      ['lt_pan_kota', 'Panevėžys, Pasvalys, Biržai, Kupiškis & Rokiškis', 55.7348, 24.3575, 'mulus', 'Panevėžys|Ramygala|Pasvalys E67 (↔ Bauska Latvia)|Joniškėlis|Biržai Castle|Kupiškis|Rokiškis|Obeliai', 0]
    ]),
    lt_alytus: bangun(P, 'Alytaus apskritis (Alytus, Druskininkai, Varėna & Lazdijai)', [
      ['lt_aly_kota', 'Alytus, Druskininkai, Varėna & Lazdijai', 54.3963, 24.0459, 'mulus', 'Alytus|Simnas|Daugai|Druskininkai Spa|Merkinė|Varėna|Marcinkonys|Lazdijai (↔ Polandia)|Veisiejai', 0]
    ]),
    lt_marijampole: bangun(P, 'Marijampolės apskritis (Marijampolė, Vilkaviškis, Šakiai & Kalvarija)', [
      ['lt_mar_kota', 'Marijampolė, Vilkaviškis, Šakiai & Kalvarija', 54.5599, 23.3541, 'tol', 'Marijampolė|Kazlų Rūda|Vilkaviškis|Kybartai|Virbalis|Šakiai|Kudirkos Naumiestis|Kalvarija E67 (↔ Suwałki Polandia)', 0]
    ]),
    lt_taurage: bangun(P, 'Tauragės apskritis (Tauragė, Jurbarkas, Šilalė & Pagėgiai)', [
      ['lt_tau_kota', 'Tauragė, Jurbarkas, Šilalė & Pagėgiai', 55.2504, 22.2910, 'mulus', 'Tauragė|Skaudvilė|Jurbarkas|Smalininkai|Šilalė|Kaltinėnai|Pagėgiai|Panemunė', 0]
    ]),
    lt_telsiai: bangun(P, 'Telšių apskritis (Telšiai, Mažeikiai, Plungė & Rietavas)', [
      ['lt_tel_kota', 'Telšiai, Mažeikiai, Plungė & Rietavas', 55.9814, 22.2472, 'mulus', 'Telšiai|Varniai|Mažeikiai|Viekšniai|Seda|Plungė|Plateliai Žemaitija|Rietavas', 0]
    ]),
    lt_utena: bangun(P, 'Utenos apskritis (Utena, Visaginas, Anykščiai, Molėtai & Zarasai)', [
      ['lt_ute_kota', 'Utena, Anykščiai, Molėtai, Ignalina & Zarasai', 55.4976, 25.5992, 'mulus', 'Utena|Anykščiai|Molėtai|Ignalina Aukštaitija|Visaginas|Zarasai A6 (↔ Daugavpils Latvia)|Dusetos', 0]
    ])
  };
  var IBADAH_LT = {
    lt_vno_kota: ['Vilnius Cathedral', 'Nemėžis Historic Tatar Mosque'],
    lt_kau_kota: ['Kaunas Mosque', 'Kaunas Cathedral'],
    lt_klp_kota: ['Christ the King Church Klaipėda', 'St. Mary Queen of Peace Klaipėda'],
    lt_sia_kota: ['Šiauliai Cathedral (Sts. Peter and Paul)'],
    lt_pan_kota: ['Christ the King Cathedral Panevėžys'],
    lt_aly_kota: ['St. Guardian Angels Church Alytus', 'Raižiai Historic Tatar Mosque'],
    lt_mar_kota: ['Basilica of St. Michael the Archangel Marijampolė'],
    lt_tau_kota: ['Holy Trinity Church Tauragė'],
    lt_tel_kota: ['Telšiai Cathedral (St. Anthony of Padua)'],
    lt_ute_kota: ['Christ the Ascension Church Utena', 'St. Matthew Church Anykščiai']
  };
  var A_LT = ['lt_lituania', 'Lituania', DATA, null, IBADAH_LT, { luarNegeri: true, negara: 'lt', penduduk: { lt_vilnius: 851000, lt_kaunas: 580000, lt_klaipeda: 336000, lt_siauliai: 265000, lt_panevezys: 213000, lt_alytus: 136000, lt_marijampole: 136000, lt_taurage: 91000, lt_telsiai: 132000, lt_utena: 126000 } }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, A_LT);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(A_LT); }
})(typeof window !== 'undefined' ? window : this);
