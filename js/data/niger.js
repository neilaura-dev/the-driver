/* niger.js — Peta Wilayah Republik Niger LENGKAP 8 Region (Niamey, Tillabéri, Dosso, Tahoua, Maradi, Zinder, Diffa, Agadez).
   Menghubungkan jalur Trans-Sahara Aljazair (Assamaka/Arlit/Agadez) hingga Nigeria (Maradi/Zinder), Benin (Gaya), Burkina Faso & Mali. */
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

  var P_BRT = 'Lembah Sungai Niger (Niamey–Tillabéri–Dosso–Gaya)';
  var NE_BRT = {
    ne_niamey: bangun(P_BRT, 'Niamey (Ibu Kota Niger), Tillabéri & Dosso', [
      ['ne_nim_kota', 'Niamey, Tillabéri, Dosso & Gaya (↔ Benin/Burkina)', 13.5116, 2.1254, 'kota', 'Niamey Pusat (Plateau)|Grand Marché|Jembatan Kennedy|Taman Nasional W|Tillabéri|Ayorou (↔ Mali)|Torodi (↔ Burkina Faso)|Dosso|Gaya (↔ Malanville Benin)']
    ])
  };

  var P_TGH = 'Sahel Selatan (Tahoua–Maradi–Zinder–Diffa ↔ Nigeria)';
  var NE_TGH = {
    ne_maradi: bangun(P_TGH, 'Maradi, Tahoua & Birni-N\'Konni (↔ Sokoto/Katsina Nigeria)', [
      ['ne_mr_kota', 'Maradi, Tahoua & Birni-N\'Konni', 13.4916, 7.0964, 'tanah', 'Maradi|Dan Issa (↔ Jibia/Katsina Nigeria)|Tessaoua|Tahoua|Birni-N\'Konni (↔ Illela/Sokoto Nigeria)|Madaoua']
    ]),
    ne_zinder: bangun(P_TGH, 'Zinder (Damagaram) & Diffa (Danau Chad)', [
      ['ne_zd_kota', 'Zinder, Magaria & Diffa', 13.8069, 8.9881, 'tanah', 'Kota Tua Zinder (Birni)|Istana Sultan Zinder|Matameye (↔ Kano Nigeria)|Magaria|Diffa|N\'Guigmi (↔ Chad)']
    ])
  };

  var P_SAH = 'Sahara Niger (Agadez–Arlit–Pegunungan Aïr–Bilma ↔ Aljazair/Libya)';
  var NE_SAH = {
    ne_agadez: bangun(P_SAH, 'Agadez, Arlit, Pegunungan Aïr & Bilma', [
      ['ne_ag_kota', 'Agadez (UNESCO), Arlit, Assamaka & Bilma', 16.9733, 7.9911, 'tanah', 'Kota Tua Agadez (Masjid Lumpur UNESCO)|Tchirozérine|Arlit|Assamaka (↔ In Guezzam Aljazair)|Pegunungan Aïr & Gurun Ténéré|Timia Oasis|Bilma|Dirkou (↔ Libya)']
    ])
  };

  var PENDUDUK_NE = { ne_niamey: 7900000, ne_maradi: 9800000, ne_zinder: 6800000, ne_agadez: 750000 };
  var IBADAH_NE = {
    ne_nim_kota: ['Grande Mosquée de Niamey'],
    ne_ag_kota: ['Masjid Agung Agadez (UNESCO)'],
    ne_zd_kota: ['Grande Mosquée de Zinder']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_NE, { luarNegeri: true, negara: 'ne', penduduk: PENDUDUK_NE }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('ne_barat', P_BRT, NE_BRT);
  daftar('ne_tengah', P_TGH, NE_TGH);
  daftar('ne_sahara', P_SAH, NE_SAH);
})(typeof window !== 'undefined' ? window : this);
