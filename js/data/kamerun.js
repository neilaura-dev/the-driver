/* kamerun.js — Peta Wilayah Republik Kamerun LENGKAP 10 Region (Yaoundé, Douala, Buea/Gunung Kamerun, Bafoussam, Bamenda, Bertoua, Ngaoundéré, Garoua & Maroua). */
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

  var P_SEL = 'Kamerun Tengah, Selatan & Pesisir (Yaoundé–Douala–Kribi–Buea–Bertoua)';
  var CM_SEL = {
    cm_yaounde: bangun(P_SEL, 'Centre (Yaoundé), Sud (Kribi–Ebolowa ↔ Gabon/GQ) & Est (Bertoua ↔ Rep. Afrika Tengah)', [
      ['cm_nsi_kota', 'Yaoundé, Ebolowa, Kribi, Ambam & Bertoua', 3.8480, 11.5021, 'bukit', 'Yaoundé (Bastos–Mvan–Mokolo)|Bandara Nsimalen|Ebolowa|Kribi (Air Terjun Lobe)|Ambam (↔ Gabon/Guinea Khatulistiwa)|Bertoua|Garoua-Boulaï (↔ Rep. Afrika Tengah)|Yokadouma (↔ Rep. Kongo)']
    ]),
    cm_douala: bangun(P_SEL, 'Littoral (Douala), Sud-Ouest (Buea–Limbe), Ouest (Bafoussam) & Nord-Ouest (Bamenda)', [
      ['cm_dla_kota', 'Douala Port, Limbe, Buea (Gunung Kamerun), Bafoussam & Bamenda', 4.0511, 9.7679, 'pesisir', 'Douala (Bonanjo–Akwa–Bonapriso)|Pelabuhan Douala|Edéa|Limbe (Pantai Pasir Hitam)|Buea (Gunung Kamerun 4.040 m)|Kumba|Ekok (↔ Calabar Nigeria)|Bafoussam|Foumban|Bamenda']
    ])
  };

  var P_UT = 'Kamerun Utara (Ngaoundéré–Garoua–Maroua–Waza ↔ Chad/Nigeria)';
  var CM_UT = {
    cm_garoua: bangun(P_UT, 'Adamaoua (Ngaoundéré), Nord (Garoua) & Extrême-Nord (Maroua–Kousséri)', [
      ['cm_gou_kota', 'Ngaoundéré, Garoua, Maroua, Waza & Kousséri (↔ N\'Djamena Chad)', 9.3014, 13.3977, 'tanah', 'Ngaoundéré|Meiganga|Garoua|Taman Nasional Bénoué|Maroua|Rhumsiki|Taman Nasional Waza|Kousséri (Jembatan ↔ N\'Djamena Chad)']
    ])
  };

  var PENDUDUK_CM = { cm_yaounde: 9800000, cm_douala: 10800000, cm_garoua: 8400000 };
  var IBADAH_CM = {
    cm_nsi_kota: ['Cathédrale Notre-Dame des Victoires Yaoundé', 'Grande Mosquée de Yaoundé'],
    cm_dla_kota: ['Cathédrale Saint-Pierre-et-Saint-Paul Douala', 'Mosquée Centrale de New Bell Douala']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_CM, { luarNegeri: true, negara: 'cm', penduduk: PENDUDUK_CM }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('cm_selatan', P_SEL, CM_SEL);
  daftar('cm_utara', P_UT, CM_UT);
})(typeof window !== 'undefined' ? window : this);
