/* burundi.js — Peta Wilayah Republik Burundi LENGKAP (Gitega, Bujumbura, Ngozi, Rumonge, Makamba & Muyinga). */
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

  var P_BI = 'Burundi (Gitega–Bujumbura–Danau Tanganyika–Ngozi)';
  var BI_DATA = {
    bi_gitega: bangun(P_BI, 'Gitega (Ibu Kota Politik), Ngozi, Muyinga & Ruyigi', [
      ['bi_gtg_kota', 'Gitega, Ngozi, Kayanza, Muyinga & Cankuzo', -3.4271, 29.9246, 'bukit', 'Gitega Pusat|Gishora Drum Sanctuary|Muramvya|Ngozi|Kayanza (↔ Rwanda)|Kirundo|Muyinga|Kobero (↔ Tanzania)|Ruyigi']
    ]),
    bi_bujumbura: bangun(P_BI, 'Bujumbura (Pusat Ekonomi Danau Tanganyika), Rumonge & Makamba', [
      ['bi_bjm_kota', 'Bujumbura, Danau Tanganyika, Rumonge & Nyanza-Lac', -3.3614, 29.3599, 'pesisir', 'Bujumbura Pusat|Pelabuhan Bujumbura (Danau Tanganyika)|Pantai Saga|Bandara Melchior Ndadaye|Gatumba (↔ Uvira Kongo)|Rumonge|Bururi|Makamba|Nyanza-Lac (↔ Kigoma Tanzania)']
    ])
  };

  var PENDUDUK_BI = { bi_gitega: 7400000, bi_bujumbura: 5900000 };
  var IBADAH_BI = { bi_bjm_kota: ['Grande Mosquée de Bujumbura', 'Regina Mundi Cathedral Bujumbura'] };

  var a = ['bi_utama', P_BI, BI_DATA, null, IBADAH_BI, { luarNegeri: true, negara: 'bi', penduduk: PENDUDUK_BI }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
})(typeof window !== 'undefined' ? window : this);
