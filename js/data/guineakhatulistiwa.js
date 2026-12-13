/* guineakhatulistiwa.js — Peta Wilayah Republik Guinea Khatulistiwa LENGKAP (Pulau Bioko Malabo, Pulau Annobón & Daratan Río Muni: Bata, Mongomo, Ebebiyín, Ciudad de la Paz/Oyala). */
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

  var P_GQ = 'Guinea Khatulistiwa (Malabo Pulau Bioko & Bata Río Muni)';
  var GQ_DATA = {
    gq_malabo: bangun(P_GQ, 'Pulau Bioko (Malabo–Luba) & Pulau Annobón', [
      ['gq_ssg_kota', 'Malabo (Ibu Kota), Luba, Pico Basilé & San Antonio de Palé (Annobón)', 3.7504, 8.7371, 'pesisir', 'Malabo Pusat|Malabo II|Pelabuhan Malabo (↔ Douala/Bata)|Pico Basilé|Luba|Arena Blanca|Moka|San Antonio de Palé (Pulau Annobón)', 1]
    ]),
    gq_bata: bangun(P_GQ, 'Río Muni Daratan (Bata–Ciudad de la Paz/Oyala–Ebebiyín–Mongomo ↔ Kamerun/Gabon)', [
      ['gq_bsg_kota', 'Bata, Ciudad de la Paz (Oyala), Evinayong, Ebebiyín & Mongomo', 1.8639, 9.7658, 'pesisir', 'Paseo Marítimo Bata|Pelabuhan Bata|Mbini|Cogo|Evinayong|Ciudad de la Paz (Oyala)|Mongomo (↔ Gabon)|Ebebiyín (↔ Kamerun/Gabon)']
    ])
  };

  var PENDUDUK_GQ = { gq_malabo: 480000, gq_bata: 1320000 };
  var IBADAH_GQ = { gq_ssg_kota: ['Catedral de Santa Isabel Malabo', 'Mezquita de Malabo'] };

  var a = ['gq_utama', P_GQ, GQ_DATA, null, IBADAH_GQ, { luarNegeri: true, negara: 'gq', penduduk: PENDUDUK_GQ }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
})(typeof window !== 'undefined' ? window : this);
