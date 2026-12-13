/* malawi.js — Peta Wilayah Republik Malawi LENGKAP 3 Region (Central Lilongwe, Southern Blantyre–Zomba–Mangochi, Northern Mzuzu–Karonga–Danau Malawi). */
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

  var P_MW = 'Malawi — Jantung Hangat Afrika (Lilongwe–Blantyre–Danau Malawi–Mzuzu)';
  var MW_DATA = {
    mw_lilongwe: bangun(P_MW, 'Lilongwe (Ibu Kota), Salima, Mchinji (↔ Zambia) & Kasungu', [
      ['mw_llw_kota', 'Lilongwe, Salima (Danau Malawi), Dedza & Mchinji', -13.9626, 33.7741, 'mulus', 'Lilongwe City Centre|Old Town Lilongwe|Bandara Kamuzu|Salima (Senga Bay Danau Malawi)|Nkhotakota|Dedza (↔ Mozambik)|Mchinji (↔ Chipata Zambia)|Kasungu']
    ]),
    mw_blantyre: bangun(P_MW, 'Blantyre, Zomba, Gunung Mulanje, Mangochi & Mzuzu (↔ Tanzania)', [
      ['mw_blz_kota', 'Blantyre, Zomba, Cape Maclear, Mzuzu & Karonga', -15.7861, 35.0058, 'bukit', 'Blantyre|Limbe|Zomba Plateau|Gunung Mulanje|Mangochi|Cape Maclear (Danau Malawi UNESCO)|Mwanza Border (↔ Tete Mozambik)|Mzuzu|Nkhata Bay|Karonga (↔ Kasumulu Tanzania)']
    ])
  };

  var PENDUDUK_MW = { mw_lilongwe: 9800000, mw_blantyre: 11800000 };
  var IBADAH_MW = { mw_llw_kota: ['Lilongwe Central Mosque', 'Maula Cathedral Lilongwe'] };

  var a = ['mw_utama', P_MW, MW_DATA, null, IBADAH_MW, { luarNegeri: true, negara: 'mw', penduduk: PENDUDUK_MW }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
})(typeof window !== 'undefined' ? window : this);
