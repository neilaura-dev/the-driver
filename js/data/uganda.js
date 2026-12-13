/* uganda.js — Peta Wilayah Republik Uganda LENGKAP 4 Region (Central Kampala–Entebbe, Eastern Jinja–Mbale, Western Mbarara–Bwindi, Northern Gulu–Arua). */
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

  var P_TGH = 'Uganda Tengah & Timur (Kampala–Entebbe–Jinja–Mbale ↔ Kenya)';
  var UG_TGH = {
    ug_kampala: bangun(P_TGH, 'Kampala (Ibu Kota Uganda), Entebbe, Masaka & Jinja (Hulu Sungai Nil)', [
      ['ug_kla_kota', 'Kampala, Entebbe, Jinja, Mbale & Malaba (↔ Kenya)', 0.3476, 32.5825, 'kota', 'Kampala CBD (Nakasero)|Kololo|Makindye|Kasubi Tombs (UNESCO)|Entebbe Airport|Pulau Ssese (Danau Victoria)|Masaka|Mutukula (↔ Tanzania)|Jinja (Sumber Sungai Nil)|Mbale|Busia & Malaba (↔ Kenya)']
    ])
  };

  var P_BRT = 'Uganda Barat & Utara (Mbarara–Bwindi–Fort Portal–Gulu–Arua)';
  var UG_BRT = {
    ug_mbarara: bangun(P_BRT, 'Mbarara, Kabale (Bwindi), Fort Portal & Kasese (↔ Rwanda/Kongo)', [
      ['ug_mb_kota', 'Mbarara, Kabale, Bwindi, Kasese & Fort Portal', -0.6072, 30.6545, 'gunung', 'Mbarara|Kabale|Danau Bunyonyi|Katuna (↔ Kigali Rwanda)|Taman Nasional Bwindi (Gorila Gunung)|Kasese (Pegunungan Rwenzori)|Queen Elizabeth NP|Fort Portal|Hoima']
    ]),
    ug_gulu: bangun(P_BRT, 'Gulu, Lira, Arua & Elegu (↔ Sudan Selatan)', [
      ['ug_gl_kota', 'Gulu, Lira, Murchison Falls, Arua & Elegu', 2.7724, 32.2881, 'mulus', 'Gulu|Elegu Border (↔ Nimule Sudan Selatan)|Lira|Soroti|Murchison Falls NP|Arua|Nebbi|Moroto (Karamoja)']
    ])
  };

  var PENDUDUK_UG = { ug_kampala: 22500000, ug_mbarara: 13800000, ug_gulu: 11200000 };
  var IBADAH_UG = {
    ug_kla_kota: ['Uganda National Mosque (Gaddafi Mosque) Kampala', 'Namirembe Cathedral', 'Rubaga Cathedral']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_UG, { luarNegeri: true, negara: 'ug', penduduk: PENDUDUK_UG }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('ug_tengah_tmr', P_TGH, UG_TGH);
  daftar('ug_barat_ut', P_BRT, UG_BRT);
})(typeof window !== 'undefined' ? window : this);
