/* angola.js — Peta Wilayah Republik Angola LENGKAP 18 Provinsi (Luanda, Benguela–Lobito, Huambo, Lubango, Cabinda, Malanje, Namibe & Saurimo). */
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

  var P_UT = 'Angola Utara & Pesisir Luanda (Luanda–Cabinda–M\'banza-Kongo–Malanje)';
  var AO_UT = {
    ao_luanda: bangun(P_UT, 'Luanda (Ibu Kota Angola), Bengo, Malanje & M\'banza-Kongo (↔ RD Kongo)', [
      ['ao_lad_kota', 'Luanda (Marginal–Ilha de Luanda), Viana, Malanje & M\'banza-Kongo', -8.8383, 13.2344, 'kota', 'Baixa de Luanda (Marginal)|Ilha de Luanda|Talatona|Kilamba|Viana|Caxito|Malanje (Air Terjun Kalandula)|N\'dalatando|M\'banza-Kongo (UNESCO)|Noqui (↔ Matadi RD Kongo)|Soyo']
    ]),
    ao_cabinda: bangun(P_UT, 'Enklave Cabinda (↔ Pointe-Noire Rep. Kongo)', [
      ['ao_cab_kota', 'Kota Cabinda, Cacongo & Buco-Zau', -5.5500, 12.2000, 'pesisir', 'Kota Cabinda|Pelabuhan Cabinda|Yema (↔ Pointe-Noire Rep. Kongo)|Cacongo (Lândana)|Hutan Maiombe']
    ])
  };

  var P_SEL = 'Angola Tengah & Selatan (Benguela–Lobito–Huambo–Lubango–Namibe ↔ Namibia/Zambia)';
  var AO_SEL = {
    ao_benguela: bangun(P_SEL, 'Benguela, Lobito, Huambo & Luena (Koridor Rel Benguela ↔ Katanga)', [
      ['ao_bug_kota', 'Benguela, Pelabuhan Lobito, Huambo, Kuito & Luena', -12.5763, 13.4055, 'pesisir', 'Benguela|Baía Azul|Pelabuhan Lobito|Catumbela|Sumbe|Huambo (Dataran Tinggi)|Kuito|Luena (Moxico ↔ Dilolo RD Kongo/Zambia)|Saurimo']
    ]),
    ao_lubango: bangun(P_SEL, 'Huíla (Lubango–Tundavala), Namibe (Moçâmedes) & Cunene (↔ Namibia)', [
      ['ao_sdd_kota', 'Lubango, Serra da Leba, Moçâmedes (Namibe) & Ondjiva (↔ Namibia)', -14.9172, 13.4925, 'gunung', 'Lubango (Patung Cristo Rei & Celah Tundavala)|Serra da Leba Pass|Moçâmedes (Namibe)|Tômbwa (Gurun Namib)|Menongue|Ondjiva|Santa Clara Border (↔ Oshikango Namibia)']
    ])
  };

  var PENDUDUK_AO = { ao_luanda: 16800000, ao_cabinda: 920000, ao_benguela: 11800000, ao_lubango: 7200000 };
  var IBADAH_AO = { ao_lad_kota: ['Sé Catedral de Luanda (Igreja dos Remédios)', 'Igreja de Nossa Senhora da Nazaré'] };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_AO, { luarNegeri: true, negara: 'ao', penduduk: PENDUDUK_AO }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('ao_utara', P_UT, AO_UT);
  daftar('ao_selatan', P_SEL, AO_SEL);
})(typeof window !== 'undefined' ? window : this);
