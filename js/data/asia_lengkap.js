/* asia_lengkap.js — Melengkapi Wilayah Kepulauan Samudra Hindia Asia:
   Pulau Christmas (cx) & Kepulauan Cocos / Keeling (cc). */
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

  /* === PULAU CHRISTMAS (CX) & KEPULAUAN COCOS / KEELING (CC) — Samudra Hindia Selatan Jawa === */
  var CX_DATA = {
    cx_christmas: bangun('Pulau Christmas (Samudra Hindia · Selatan Jawa)', 'Flying Fish Cove, Kampong & Drumsite', [
      ['cx_xch_kota', 'Flying Fish Cove, Kampong, Silver City & Poon Saan', -10.4212, 105.6791, 'pesisir', 'Flying Fish Cove|Kampong (Melayu Christmas)|Poon Saan|Drumsite|Silver City|The Dales|Dolly Beach|Lily Beach|Ethel Beach|South Point|Christmas Island Airport', 1]
    ])
  };
  var A_CX = ['cx_christmas', 'Pulau Christmas', CX_DATA, null, { cx_xch_kota: ['Masjid Kampong Christmas Island'] }, { luarNegeri: true, negara: 'cx', penduduk: { cx_christmas: 1850 } }];

  var CC_DATA = {
    cc_cocos: bangun('Kepulauan Cocos / Keeling (Melayu Cocos)', 'West Island, Home Island & Direction Island', [
      ['cc_cck_kota', 'West Island, Bantam (Home Island) & Direction Island', -12.1869, 96.8283, 'pesisir', 'West Island|Home Island (Bantam · Melayu Cocos)|Direction Island|Horsburgh Island|South Island|Pulu Keeling National Park|Trannies Beach|Cocos Airport', 1]
    ])
  };
  var A_CC = ['cc_cocos', 'Kepulauan Cocos (Keeling)', CC_DATA, null, { cc_cck_kota: ['Home Island Mosque Cocos'] }, { luarNegeri: true, negara: 'cc', penduduk: { cc_cocos: 600 } }];

  [A_CX, A_CC].forEach(function (a) {
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  });
})(typeof window !== 'undefined' ? window : this);
