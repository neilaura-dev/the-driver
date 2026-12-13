/* guinea.js — Peta Wilayah Republik Guinea LENGKAP 8 Region (Conakry, Kindia, Boké, Mamou, Labé, Faranah, Kankan, N'Zérékoré).
   Menghubungkan Guinea-Bissau, Senegal, Mali, Pantai Gading, Liberia & Sierra Leone. */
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

  var P_PES = 'Guinea Pesisir (Conakry–Kindia–Boké–Kamsar)';
  var GN_PES = {
    gn_conakry: bangun(P_PES, 'Conakry (Ibu Kota Guinea), Kindia & Boké', [
      ['gn_cky_kota', 'Conakry (Kaloum–Ratoma), Kepulauan Loos, Kindia & Boké', 9.6412, -13.5784, 'pesisir', 'Kaloum Conakry|Dixinn|Matam|Ratoma|Kepulauan Loos (Kassa–Roume)|Coyah|Forécariah (↔ Sierra Leone)|Kindia|Boké|Kamsar Port (↔ Guinea-Bissau)']
    ])
  };

  var P_PED = 'Fouta Djallon & Guinea Pedalaman (Labé–Mamou–Kankan–N\'Zérékoré)';
  var GN_PED = {
    gn_labe: bangun(P_PED, 'Labé, Mamou & Dataran Tinggi Fouta Djallon', [
      ['gn_lb_kota', 'Labé, Dalaba, Pita & Mamou', 11.3182, -12.2833, 'gunung', 'Labé|Pita (Air Terjun Kinkon)|Dalaba|Mamou|Koundara (↔ Senegal)|Mali-Yembering']
    ]),
    gn_kankan: bangun(P_PED, 'Kankan, Siguiri, Faranah & N\'Zérékoré (Hutan Guinea)', [
      ['gn_kk_kota', 'Kankan, Siguiri (↔ Mali), Faranah & N\'Zérékoré (↔ Liberia/CI)', 10.3854, -9.3057, 'bukit', 'Kankan|Siguiri (↔ Kourémalé Mali)|Faranah (Hulu Sungai Niger)|Kissidougou|Guéckédou|Macenta|N\'Zérékoré|Gunung Nimba (UNESCO ↔ Pantai Gading/Liberia)']
    ])
  };

  var PENDUDUK_GN = { gn_conakry: 5800000, gn_labe: 3200000, gn_kankan: 5400000 };
  var IBADAH_GN = {
    gn_cky_kota: ['Grande Mosquée Fayçal Conakry', 'Cathédrale Sainte-Marie Conakry'],
    gn_kk_kota: ['Grande Mosquée de Kankan']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_GN, { luarNegeri: true, negara: 'gn', penduduk: PENDUDUK_GN }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('gn_pesisir', P_PES, GN_PES);
  daftar('gn_pedalaman', P_PED, GN_PED);
})(typeof window !== 'undefined' ? window : this);
