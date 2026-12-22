/* latvia.js — Peta Wilayah Latvia 100% (5 Plānošanas reģioni resmi) hingga level novads/distrik & kota/desa. */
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
  var P = 'Latvia (5 Plānošanas reģioni)';
  var DATA = {
    lv_riga: bangun(P, 'Rīgas reģions (Riga, Jūrmala, Ogre, Sigulda & Tukums)', [
      ['lv_rix_kota', 'Riga, Jūrmala, Mārupe & Salaspils', 56.9496, 24.1052, 'kota', 'Riga Old Town (UNESCO)|Centrs|Pārdaugava|Riga Port|Mārupe Airport|Jūrmala Majori|Salaspils|Olaine|Ķekava', 0],
      ['lv_rix_pieriga', 'Sigulda, Ogre, Saulkrasti & Tukums', 57.1537, 24.8598, 'mulus', 'Sigulda Turaida|Ādaži|Saulkrasti|Ogre|Lielvārde|Ikšķile|Tukums|Kandava|Engure', 0]
    ]),
    lv_kurzeme: bangun(P, 'Kurzemes reģions (Liepāja, Ventspils, Kuldīga, Talsi & Saldus)', [
      ['lv_kur_kota', 'Liepāja, Grobiņa, Saldus & Kuldīga', 56.5047, 21.0108, 'pesisir', 'Liepāja Karosta & Port (↔ Travemünde)|Grobiņa|Pāvilosta|Aizpute|Kuldīga (UNESCO)|Skrunda|Saldus|Brocēni', 0],
      ['lv_kur_ventspils', 'Ventspils, Talsi & Kolka (Kurzeme Utara)', 57.3937, 21.5647, 'pesisir', 'Ventspils Port (↔ Nynäshamn Swedia)|Piltene|Talsi|Sabile|Roja|Mērsrags|Dundaga|Cape Kolka', 0]
    ]),
    lv_zemgale: bangun(P, 'Zemgales reģions (Jelgava, Bauska, Dobele & Jēkabpils)', [
      ['lv_zem_kota', 'Jelgava, Bauska, Dobele & Aizkraukle', 56.6511, 23.7214, 'mulus', 'Jelgava Palace|Ozolnieki|Dobele|Auce|Bauska|Rundāle Palace|Iecava|Vecumnieki|Aizkraukle|Koknese|Jēkabpils|Viesīte', 0]
    ]),
    lv_vidzeme: bangun(P, 'Vidzemes reģions (Valmiera, Cēsis, Madona, Alūksne & Valka)', [
      ['lv_vid_kota', 'Valmiera, Cēsis, Limbaži & Ainaži', 57.5385, 25.4242, 'mulus', 'Valmiera|Rūjiena|Mazsalaca|Limbaži|Salacgrīva|Ainaži E67 (↔ Pärnu Estonia)|Cēsis Castle|Līgatne', 0],
      ['lv_vid_austrumi', 'Valka, Smiltene, Gulbene, Alūksne & Madona', 57.7752, 26.0101, 'mulus', 'Valka (↔ Valga Estonia)|Strenči|Smiltene|Alūksne|Ape|Gulbene|Madona|Cesvaine|Lubāna', 0]
    ]),
    lv_latgale: bangun(P, 'Latgales reģions (Daugavpils, Rēzekne, Krāslava, Ludza & Balvi)', [
      ['lv_lat_kota', 'Daugavpils, Krāslava, Preiļi & Līvāni', 55.8747, 26.5362, 'mulus', 'Daugavpils Fortress|Ilūkste|Aglona Basilica|Preiļi|Līvāni|Krāslava|Dagda|Pāternieki (↔ Belarus)', 0],
      ['lv_lat_rezekne', 'Rēzekne, Ludza, Balvi & Terehova', 56.5103, 27.3400, 'mulus', 'Rēzekne|Viļāni|Ludza|Zilupe|Terehova M9 (↔ Rusia)|Kārsava|Balvi|Viļaka', 0]
    ])
  };
  var IBADAH_LV = {
    lv_rix_kota: ['Riga Islamic Cultural Centre', 'Riga Cathedral'],
    lv_rix_pieriga: ['Turaida Church Sigulda', 'Ogre Lutheran Church'],
    lv_kur_kota: ['Holy Trinity Cathedral Liepāja', 'St. Catherine\'s Church Kuldīga'],
    lv_kur_ventspils: ['St. Nicholas Church Ventspils'],
    lv_zem_kota: ['St. Anne\'s Church Jelgava', 'Bauska Church'],
    lv_vid_kota: ['St. Simon\'s Church Valmiera', 'St. John\'s Church Cēsis'],
    lv_vid_austrumi: ['St. Catherine\'s Church Valka', 'Alūksne Lutheran Church'],
    lv_lat_kota: ['St. Peter in Chains Church Daugavpils', 'Aglona Basilica'],
    lv_lat_rezekne: ['Sacred Heart of Jesus Cathedral Rēzekne']
  };
  var A_LV = ['lv_latvia', 'Latvia', DATA, null, IBADAH_LV, { luarNegeri: true, negara: 'lv', penduduk: { lv_riga: 998000, lv_kurzeme: 238000, lv_zemgale: 227000, lv_vidzeme: 181000, lv_latgale: 248000 } }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, A_LV);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(A_LV); }
})(typeof window !== 'undefined' ? window : this);
