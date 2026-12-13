/* burkinafaso.js — Peta Wilayah Burkina Faso LENGKAP 13 Region -> Provinsi -> Kota & Desa.
   Menghubungkan gerbang Mali (Bobo-Dioulasso), Pantai Gading (Banfora), Ghana (Pô/Paga), Togo, Benin & Niger. */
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

  var P_TGH = 'Burkina Faso Tengah & Timur (Ouagadougou–Koudougou–Fada N\'gourma–Kaya)';
  var BF_TGH = {
    bf_ouagadougou: bangun(P_TGH, 'Centre (Ouagadougou), Centre-Ouest & Plateau-Central', [
      ['bf_oua_kota', 'Ouagadougou, Koudougou, Ziniaré & Pô (↔ Ghana)', 12.3714, -1.5197, 'kota', 'Ouagadougou Pusat|Ouaga 2000|Koulouba|Gounghin|Tampouy|Koudougou|Ziniaré|Manga|Pô (↔ Paga Ghana)|Kaya']
    ]),
    bf_fada: bangun(P_TGH, 'Est, Centre-Est & Sahel (Fada N\'gourma–Tenkodogo–Dori ↔ Niger/Togo/Benin)', [
      ['bf_fd_kota', 'Fada N\'gourma, Tenkodogo, Bittou & Dori', 12.0616, 0.3584, 'tanah', 'Fada N\'gourma|Kantchari (↔ Niger)|Pama (↔ Benin)|Tenkodogo|Bittou (↔ Cinkassé Togo)|Dori|Gorom-Gorom|Ouahigouya']
    ])
  };

  var P_BRT = 'Burkina Faso Barat (Bobo-Dioulasso–Banfora–Dédougou–Gaoua)';
  var BF_BRT = {
    bf_bobo: bangun(P_BRT, 'Hauts-Bassins (Bobo-Dioulasso), Cascades & Boucle du Mouhoun', [
      ['bf_bb_kota', 'Bobo-Dioulasso, Banfora, Dédougou & Gaoua', 11.1771, -4.2979, 'mulus', 'Bobo-Dioulasso (Masjid Agung Lumpur)|Dioulassoba|Koumi|Banfora (Air Terjun Karfiguéla)|Niangoloko (↔ Pantai Gading)|Dédougou|Gaoua (Loropéni UNESCO)|Sindou']
    ])
  };

  var PENDUDUK_BF = { bf_ouagadougou: 9800000, bf_fada: 6500000, bf_bobo: 7100000 };
  var IBADAH_BF = {
    bf_oua_kota: ['Grande Mosquée de Ouagadougou', 'Cathédrale de Ouagadougou'],
    bf_bb_kota: ['Grande Mosquée de Bobo-Dioulasso']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_BF, { luarNegeri: true, negara: 'bf', penduduk: PENDUDUK_BF }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('bf_tengah', P_TGH, BF_TGH);
  daftar('bf_barat', P_BRT, BF_BRT);
})(typeof window !== 'undefined' ? window : this);
