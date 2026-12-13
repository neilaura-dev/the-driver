/* komoro.js — Peta Wilayah Persatuan Komoro LENGKAP 3 Pulau Otonom (Grande Comore / Ngazidja Moroni, Anjouan / Ndzuwani Mutsamudu, Mohéli / Mwali Fomboni). */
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

  var P_KM = 'Kepulauan Komoro (Grande Comore–Anjouan–Mohéli)';
  var KM_DATA = {
    km_moroni: bangun(P_KM, 'Moroni (Grande Comore), Mutsamudu (Anjouan) & Fomboni (Mohéli)', [
      ['km_hah_kota', 'Moroni, Gunung Karthala, Mutsamudu & Fomboni', -11.7172, 43.2473, 'pesisir', 'Medina Moroni|Pelabuhan Moroni|Mitsamiouli|Gunung Berapi Karthala|Iconi|Mutsamudu (Pulau Anjouan)|Domoni|Fomboni (Pulau Mohéli)|Nioumachoua Marine Park', 1]
    ])
  };

  var PENDUDUK_KM = { km_moroni: 880000 };
  var IBADAH_KM = { km_hah_kota: ['Badjanani Old Friday Mosque Moroni', 'Grande Mosquée de Moroni'] };

  var a = ['km_utama', P_KM, KM_DATA, null, IBADAH_KM, { luarNegeri: true, negara: 'km', penduduk: PENDUDUK_KM }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
})(typeof window !== 'undefined' ? window : this);
