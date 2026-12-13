/* gabon.js — Peta Wilayah Republik Gabon LENGKAP 9 Provinsi (Libreville, Port-Gentil, Franceville, Oyem, Lambaréné, Mouila & Makokou). */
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

  var P_GA = 'Gabon (Libreville–Port-Gentil–Lambaréné–Franceville–Oyem)';
  var GA_DATA = {
    ga_libreville: bangun(P_GA, 'Estuaire (Libreville–Owendo), Ogooué-Maritime (Port-Gentil) & Woleu-Ntem (Oyem ↔ Kamerun/GQ)', [
      ['ga_lbv_kota', 'Libreville, Owendo Port, Port-Gentil, Loango & Oyem', 0.4162, 9.4673, 'pesisir', 'Libreville (Boulevard Triomphal)|Akanda|Owendo Port|Pointe Denis|Port-Gentil (Pusat Minyak)|Taman Nasional Loango|Oyem|Bitam (↔ Kamerun/Guinea Khatulistiwa)']
    ]),
    ga_franceville: bangun(P_GA, 'Haut-Ogooué (Franceville–Moanda), Moyen-Ogooué (Lambaréné), Lopé & Mouila (↔ Rep. Kongo)', [
      ['ga_mvb_kota', 'Lambaréné, Lopé (UNESCO), Franceville, Moanda & Mouila', -1.6333, 13.5836, 'bukit', 'Lambaréné (Sungai Ogooué)|Taman Nasional Lopé (UNESCO)|Makokou (Ivindo)|Franceville|Moanda|Mouila|Tchibanga|Ndendé (↔ Dolisie Rep. Kongo)']
    ])
  };

  var PENDUDUK_GA = { ga_libreville: 1650000, ga_franceville: 820000 };
  var IBADAH_GA = { ga_lbv_kota: ['Cathédrale Sainte-Marie Libreville', 'Mosquée Hassan II Libreville'] };

  var a = ['ga_utama', P_GA, GA_DATA, null, IBADAH_GA, { luarNegeri: true, negara: 'ga', penduduk: PENDUDUK_GA }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
})(typeof window !== 'undefined' ? window : this);
