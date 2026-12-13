/* sierraleone.js — Peta Wilayah Republik Sierra Leone LENGKAP 5 Provinsi (Western Area Freetown, Southern Bo, Eastern Kenema, Northern Makeni, North West Port Loko). */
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

  var P_SL = 'Sierra Leone (Freetown–Bo–Kenema–Makeni)';
  var SL_DATA = {
    sl_freetown: bangun(P_SL, 'Western Area (Freetown) & North West (Port Loko–Kambia ↔ Guinea)', [
      ['sl_fna_kota', 'Freetown, Lumley Beach, Lungi & Port Loko', 8.4657, -13.2317, 'pesisir', 'Freetown Pusat (Cotton Tree)|Lumley Beach|Aberdeen|Waterloo|Tokeh Beach|Lungi Airport|Port Loko|Kambia (↔ Forécariah Guinea)']
    ]),
    sl_bo: bangun(P_SL, 'Southern (Bo), Eastern (Kenema–Koidu) & Northern (Makeni ↔ Liberia)', [
      ['sl_bo_kota', 'Bo, Kenema, Koidu (Kono) & Makeni', 7.9647, -11.7383, 'bukit', 'Bo City|Moyamba|Pujehun|Zimmi (↔ Liberia)|Kenema|Kailahun|Koidu (Tambang Berlian Kono)|Makeni|Kabala (Gunung Bintumani)']
    ])
  };

  var PENDUDUK_SL = { sl_freetown: 3600000, sl_bo: 5200000 };
  var IBADAH_SL = { sl_fna_kota: ['Freetown Central Mosque', 'St. George\'s Cathedral Freetown'] };

  var a = ['sl_utama', P_SL, SL_DATA, null, IBADAH_SL, { luarNegeri: true, negara: 'sl', penduduk: PENDUDUK_SL }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
})(typeof window !== 'undefined' ? window : this);
