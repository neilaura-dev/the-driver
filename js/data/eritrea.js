/* eritrea.js — Peta Wilayah Negara Eritrea LENGKAP 6 Region (Maekel Asmara, Northern Red Sea Massawa, Southern Red Sea Assab, Anseba Keren, Gash-Barka Barentu, Debub Mendefera). */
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

  var P_ER = 'Eritrea (Asmara–Massawa–Keren–Assab)';
  var ER_DATA = {
    er_asmara: bangun(P_ER, 'Asmara (Ibu Kota UNESCO), Keren, Mendefera & Barentu (↔ Sudan/Ethiopia)', [
      ['er_asm_kota', 'Asmara, Keren, Barentu, Tessenei & Mendefera', 15.3229, 38.9251, 'gunung', 'Harnet Avenue Asmara (Art Deco UNESCO)|Fiat Tagliero|Keren|Agordat|Barentu|Tessenei (↔ Kassala Sudan)|Mendefera|Dekemhare|Adi Keyh']
    ]),
    er_massawa: bangun(P_ER, 'Pesisir Laut Merah (Massawa–Kepulauan Dahlak–Assab ↔ Djibouti)', [
      ['er_msw_kota', 'Massawa, Kepulauan Dahlak & Pelabuhan Assab', 15.6081, 39.4745, 'pesisir', 'Kota Tua Massawa (Masjid Sahaba)|Pelabuhan Massawa|Kepulauan Dahlak|Tio|Assab Port (↔ Djibouti)']
    ])
  };

  var PENDUDUK_ER = { er_asmara: 2850000, er_massawa: 890000 };
  var IBADAH_ER = {
    er_asm_kota: ['Al-Khulafa Al-Rashiudin Mosque Asmara', 'Church of Our Lady of the Rosary Asmara'],
    er_msw_kota: ['Masjid Sahaba Massawa (Masjid Pertama di Afrika)']
  };

  var a = ['er_utama', P_ER, ER_DATA, null, IBADAH_ER, { luarNegeri: true, negara: 'er', penduduk: PENDUDUK_ER }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
})(typeof window !== 'undefined' ? window : this);
