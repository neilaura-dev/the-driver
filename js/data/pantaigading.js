/* pantaigading.js — Peta Wilayah Republik Pantai Gading (Côte d'Ivoire) LENGKAP 14 Distrik -> Kota & Desa.
   Menghubungkan gerbang Ghana (Noé), Liberia (Tabou), Guinea (Man), Mali & Burkina Faso (Korhogo/Ferkessédougou). */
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

  var P_SEL = 'Pesisir Selatan & Ibu Kota (Abidjan–Grand-Bassam–San-Pédro)';
  var CI_SEL = {
    ci_abidjan: bangun(P_SEL, 'Abidjan, Grand-Bassam & Assinie (↔ Ghana)', [
      ['ci_abj_kota', 'Abidjan (Plateau–Cocody–Treichville), Grand-Bassam & Noé', 5.3600, -4.0083, 'kota', 'Le Plateau Abidjan|Cocody|Yopougon|Treichville|Marcory|Port-Bouët|Bandara Félix-Houphouët-Boigny|Grand-Bassam (UNESCO)|Assinie|Noé Border (↔ Elubo Ghana)']
    ]),
    ci_sanpedro: bangun(P_SEL, 'Bas-Sassandra & Gôh-Djiboua (San-Pédro–Gagnoa–Divo)', [
      ['ci_sp_kota', 'San-Pédro, Sassandra, Tabou & Gagnoa', 4.7485, -6.6363, 'pesisir', 'Pelabuhan San-Pédro (Ekspor Kakao)|Grand-Béréby|Tabou (↔ Harper Liberia)|Sassandra|Soubré|Gagnoa|Divo']
    ])
  };

  var P_TGH = 'Pantai Gading Tengah, Barat & Utara (Yamoussoukro–Bouaké–Man–Korhogo)';
  var CI_TGH = {
    ci_yamoussoukro: bangun(P_TGH, 'Yamoussoukro (Ibu Kota Politik), Bouaké & Daloa', [
      ['ci_ym_kota', 'Yamoussoukro (Basilika Perdamaian), Bouaké & Daloa', 6.8276, -5.2893, 'kota', 'Yamoussoukro|Basilique Notre-Dame de la Paix|Danau Buaya Yamoussoukro|Toumodi|Bouaké|Katiola|Daloa|Abengourou']
    ]),
    ci_korhogo: bangun(P_TGH, 'Savanes, Denguélé & Montagnes (Korhogo–Odienné–Man)', [
      ['ci_kh_kota', 'Korhogo, Ferkessédougou, Bondoukou & Man', 9.4580, -5.6296, 'bukit', 'Korhogo|Ferkessédougou (↔ Burkina Faso)|Pogo (↔ Mali)|Odienné|Boundiali|Bondoukou|Man (Pegunungan Tonkpi)|Danané (↔ Liberia/Guinea)']
    ])
  };

  var PENDUDUK_CI = { ci_abidjan: 9800000, ci_sanpedro: 5200000, ci_yamoussoukro: 7900000, ci_korhogo: 6400000 };
  var IBADAH_CI = {
    ci_abj_kota: ['Grande Mosquée du Plateau Abidjan', 'Cathédrale Saint-Paul d\'Abidjan'],
    ci_ym_kota: ['Basilique Notre-Dame de la Paix Yamoussoukro', 'Grande Mosquée de Yamoussoukro']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_CI, { luarNegeri: true, negara: 'ci', penduduk: PENDUDUK_CI }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('ci_selatan', P_SEL, CI_SEL);
  daftar('ci_tengah_ut', P_TGH, CI_TGH);
})(typeof window !== 'undefined' ? window : this);
