/* guineabissau.js — Peta Wilayah Republik Guinea-Bissau LENGKAP (Bissau, Bafatá, Gabú, Cacheu, Oio, Biombo, Quinara, Tombali & Kepulauan Bijagós). */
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

  var P_GW = 'Guinea-Bissau & Kepulauan Bijagós';
  var GW_DATA = {
    gw_bissau: bangun(P_GW, 'Bissau (Ibu Kota), Cacheu, Biombo & Kepulauan Bijagós', [
      ['gw_bxo_kota', 'Bissau, Quinhamel, Cacheu & Kepulauan Bijagós (Bubaque–Bolama)', 11.8636, -15.5977, 'pesisir', 'Bissau Velho|Pelabuhan Bissau|Bandara Osvaldo Vieira|Quinhamel|Cacheu|São Domingos (↔ Ziguinchor Senegal)|Canchungo|Bubaque (Kepulauan Bijagós)|Bolama']
    ]),
    gw_bafata: bangun(P_GW, 'Bafatá, Gabú, Oio, Quinara & Tombali (↔ Guinea)', [
      ['gw_bf_kota', 'Bafatá, Gabú, Farim & Catió', 12.1658, -14.6617, 'mulus', 'Bafatá|Gabú|Pirada|Buruntuma (↔ Guinea)|Mansôa|Farim|Buba|Catió|Quebo']
    ])
  };

  var PENDUDUK_GW = { gw_bissau: 1250000, gw_bafata: 920000 };
  var IBADAH_GW = { gw_bxo_kota: ['Mesquita Central de Bissau', 'Catedral de Nossa Senhora da Candelária'] };

  var a = ['gw_utama', P_GW, GW_DATA, null, IBADAH_GW, { luarNegeri: true, negara: 'gw', penduduk: PENDUDUK_GW }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
})(typeof window !== 'undefined' ? window : this);
