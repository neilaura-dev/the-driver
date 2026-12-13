/* afrikatengah.js — Peta Wilayah Republik Afrika Tengah LENGKAP (Bangui, Bimbo, Berbérati, Bouar, Bambari, Bossangoa & Dzanga-Sangha). */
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

  var P_CF = 'Republik Afrika Tengah (Bangui–Bouar–Berbérati–Bambari)';
  var CF_DATA = {
    cf_bangui: bangun(P_CF, 'Bangui (Ibu Kota), Bimbo, Bouar, Berbérati & Bambari (↔ Kamerun/Chad/RD Kongo)', [
      ['cf_bgf_kota', 'Bangui (Sungai Ubangi), Boali, Bouar, Berbérati & Bambari', 4.3947, 18.5582, 'mulus', 'Bangui Pusat (PK5–Centre-Ville)|Pelabuhan Sungai Ubangi (↔ Zongo RD Kongo)|Bimbo|Air Terjun Boali|Bouar (↔ Garoua-Boulaï Kamerun)|Berbérati|Taman Nasional Dzanga-Sangha (UNESCO)|Bossangoa|Bambari|Bangassou|Birao']
    ])
  };

  var PENDUDUK_CF = { cf_bangui: 5600000 };
  var IBADAH_CF = { cf_bgf_kota: ['Cathédrale Notre-Dame de l\'Immaculée Conception Bangui', 'Mosquée Centrale de Bangui'] };

  var a = ['cf_utama', P_CF, CF_DATA, null, IBADAH_CF, { luarNegeri: true, negara: 'cf', penduduk: PENDUDUK_CF }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
})(typeof window !== 'undefined' ? window : this);
