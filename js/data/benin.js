/* benin.js — Peta Wilayah Republik Benin LENGKAP 12 Departemen (Porto-Novo, Cotonou, Ouidah, Abomey, Parakou, Natitingou, Kandi). */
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

  var P_BJ = 'Benin (Porto-Novo–Cotonou–Abomey–Parakou–Natitingou)';
  var BJ_DATA = {
    bj_portonovo: bangun(P_BJ, 'Ouémé (Porto-Novo), Littoral (Cotonou), Atlantique (Ouidah–Ganvié) & Zou (Abomey)', [
      ['bj_pn_kota', 'Porto-Novo (Ibu Kota), Cotonou, Ouidah, Ganvié & Abomey', 6.4969, 2.6289, 'pesisir', 'Porto-Novo (Masjid Agung Afro-Brasil)|Cotonou (Pasar Dantokpa & Pelabuhan)|Sèmè-Kpodji (↔ Badagry/Lagos Nigeria)|Abomey-Calavi|Ganvié (Desa Apung Danau Nokoué)|Ouidah (Gerbang Tanpa Kembali)|Grand-Popo (↔ Togo)|Abomey (Istana Kerajaan UNESCO)|Bohicon']
    ]),
    bj_parakou: bangun(P_BJ, 'Borgou (Parakou), Alibori (Kandi–Malanville), Atakora (Natitingou) & Donga', [
      ['bj_pk_kota', 'Parakou, Djougou, Natitingou, Kandi & Malanville (↔ Niger)', 9.3372, 2.6303, 'mulus', 'Parakou|Nikki|Djougou|Natitingou|Taman Nasional Pendjari|Tanguiéta (↔ Burkina Faso)|Kandi|Malanville (↔ Gaya Niger)']
    ])
  };

  var PENDUDUK_BJ = { bj_portonovo: 8600000, bj_parakou: 5500000 };
  var IBADAH_BJ = { bj_pn_kota: ['Grande Mosquée de Porto-Novo', 'Cathédrale Notre-Dame de Cotonou'] };

  var a = ['bj_utama', P_BJ, BJ_DATA, null, IBADAH_BJ, { luarNegeri: true, negara: 'bj', penduduk: PENDUDUK_BJ }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
})(typeof window !== 'undefined' ? window : this);
