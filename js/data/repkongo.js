/* repkongo.js — Peta Wilayah Republik Kongo (Kongo-Brazzaville) LENGKAP (Brazzaville, Pointe-Noire, Dolisie, Nkayi, Owando & Ouésso). */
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

  var P_CG = 'Republik Kongo (Brazzaville–Pointe-Noire–Dolisie–Ouésso)';
  var CG_DATA = {
    cg_brazzaville: bangun(P_CG, 'Brazzaville (Ibu Kota), Pool, Plateaux & Sangha (Ouésso ↔ Kamerun)', [
      ['cg_bzv_kota', 'Brazzaville (Feri ↔ Kinshasa), Oyo, Owando & Ouésso', -4.2634, 15.2429, 'kota', 'Poto-Poto Brazzaville|Bacongo|Basilique Sainte-Anne du Congo|Beach de Brazzaville (Feri ↔ Kinshasa)|Bandara Maya-Maya|Kinkala|Djambala|Oyo|Owando|Ouésso (↔ Kamerun)|Impfondo']
    ]),
    cg_pointenoire: bangun(P_CG, 'Pointe-Noire (Pelabuhan Atlantik), Dolisie & Nkayi (↔ Gabon/Cabinda)', [
      ['cg_pnr_kota', 'Pointe-Noire, Diosso, Dolisie & Nkayi', -4.7761, 11.8636, 'pesisir', 'Pointe-Noire Pusat|Pelabuhan Laut Dalam Pointe-Noire|Côte Sauvage|Gorges de Diosso|Nzassi (↔ Cabinda Angola)|Dolisie|Nkayi|Sibiti|Mossendjo (↔ Gabon)']
    ])
  };

  var PENDUDUK_CG = { cg_brazzaville: 3650000, cg_pointenoire: 2550000 };
  var IBADAH_CG = { cg_bzv_kota: ['Basilique Sainte-Anne du Congo Brazzaville', 'Grande Mosquée de Brazzaville'] };

  var a = ['cg_utama', P_CG, CG_DATA, null, IBADAH_CG, { luarNegeri: true, negara: 'cg', penduduk: PENDUDUK_CG }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
})(typeof window !== 'undefined' ? window : this);
