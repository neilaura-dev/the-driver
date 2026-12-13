/* gambia.js — Peta Wilayah Republik Gambia LENGKAP (Banjul, Kanifing/Serekunda, Brikama, Mansa Konko, Janjanbureh, Basse Santa Su). */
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

  var P_GM = 'Gambia (Banjul–Serekunda–Sungai Gambia–Basse)';
  var GM_DATA = {
    gm_banjul: bangun(P_GM, 'Banjul (Ibu Kota), Serekunda, Brikama & Sungai Gambia', [
      ['gm_bjl_kota', 'Banjul, Serekunda, Bakau, Brikama & Barra', 13.4549, -16.5790, 'pesisir', 'Banjul (Arch 22 & Albert Market)|Serekunda|Bakau (Kachikally)|Kololi & Senegambia Strip|Brikama|Bandara Banjul (Yundum)|Barra (Feri Sungai Gambia)|Jufureh (Pulau Kunta Kinteh UNESCO)'],
      ['gm_bjl_hulu', 'Soma, Farafenni, Janjanbureh & Basse Santa Su', 13.5419, -14.7667, 'mulus', 'Soma|Farafenni (Jembatan Senegambia ↔ Senegal)|Mansa Konko|Kaur|Janjanbureh (Georgetown)|Wassu Stone Circles (UNESCO)|Basse Santa Su']
    ])
  };

  var PENDUDUK_GM = { gm_banjul: 2750000 };
  var IBADAH_GM = { gm_bjl_kota: ['King Fahad Mosque Banjul', 'Cathedral of Our Lady of the Assumption Banjul'] };

  var a = ['gm_utama', P_GM, GM_DATA, null, IBADAH_GM, { luarNegeri: true, negara: 'gm', penduduk: PENDUDUK_GM }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
})(typeof window !== 'undefined' ? window : this);
