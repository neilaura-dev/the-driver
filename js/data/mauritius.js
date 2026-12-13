/* mauritius.js — Peta Wilayah Republik Mauritius LENGKAP (Port Louis, Grand Baie, Curepipe, Flic-en-Flac, Mahébourg, Le Morne & Pulau Rodrigues). */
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

  var P_MU = 'Mauritius & Pulau Rodrigues (Samudra Hindia)';
  var MU_DATA = {
    mu_portlouis: bangun(P_MU, 'Port Louis (Ibu Kota), Grand Baie, Curepipe, Le Morne & Pulau Rodrigues', [
      ['mu_plu_kota', 'Port Louis, Grand Baie, Curepipe, Flic-en-Flac, Mahébourg & Rodrigues', -20.1609, 57.5012, 'pesisir', 'Port Louis (Caudan Waterfront & Aapravasi Ghat UNESCO)|Grand Baie|Pamplemousses|Quatre Bornes|Curepipe|Flic-en-Flac|Chamarel (Seven Colored Earths)|Le Morne Brabant (UNESCO)|Mahébourg (SSR Airport)|Port Mathurin (Pulau Rodrigues)', 1]
    ])
  };

  var PENDUDUK_MU = { mu_portlouis: 1270000 };
  var IBADAH_MU = { mu_plu_kota: ['Jummah Mosque Port Louis', 'St. Louis Cathedral Port Louis', 'Ganga Talao (Grand Bassin)'] };

  var a = ['mu_utama', P_MU, MU_DATA, null, IBADAH_MU, { luarNegeri: true, negara: 'mu', penduduk: PENDUDUK_MU }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
})(typeof window !== 'undefined' ? window : this);
