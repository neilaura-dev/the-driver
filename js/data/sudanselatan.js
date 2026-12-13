/* sudanselatan.js — Peta Wilayah Republik Sudan Selatan LENGKAP (Equatoria Juba–Yei–Nimule, Bahr el Ghazal Wau–Rumbek, Upper Nile Malakal–Bor). */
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

  var P_SS = 'Sudan Selatan (Juba–Nimule–Wau–Malakal–Bor)';
  var SS_DATA = {
    ss_juba: bangun(P_SS, 'Equatoria (Juba–Nimule–Yei–Torit–Yambio ↔ Uganda/Kenya)', [
      ['ss_jub_kota', 'Juba (Tepi Nil Putih), Nimule, Yei & Torit', 4.8594, 31.5713, 'mulus', 'Juba Pusat (Konyo-Konyo)|Jembatan Nil Putih Juba|Bandara Internasional Juba|Nimule Border (↔ Elegu Uganda)|Yei|Kaya (↔ Kongo)|Torit|Kapoeta (↔ Lokichogio Kenya)|Yambio']
    ]),
    ss_wau: bangun(P_SS, 'Bahr el Ghazal & Upper Nile (Wau–Rumbek–Bor–Malakal ↔ Sudan)', [
      ['ss_wau_kota', 'Wau, Aweil, Rumbek, Bor & Malakal (Lahan Basah Sudd)', 7.7029, 27.9953, 'tanah', 'Wau|Aweil|Kuajok|Rumbek|Bor (Jonglei)|Pibor|Bentiu|Malakal|Renk (↔ Kosti Sudan)']
    ])
  };

  var PENDUDUK_SS = { ss_juba: 5600000, ss_wau: 6200000 };
  var IBADAH_SS = { ss_jub_kota: ['St. Theresa Cathedral Kator Juba', 'Juba Central Mosque'] };

  var a = ['ss_utama', P_SS, SS_DATA, null, IBADAH_SS, { luarNegeri: true, negara: 'ss', penduduk: PENDUDUK_SS }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
})(typeof window !== 'undefined' ? window : this);
