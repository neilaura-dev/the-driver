/* saotome.js — Peta Wilayah Republik Demokratik São Tomé & Príncipe LENGKAP (Pulau São Tomé: Kota São Tomé–Trindade–Neves–Porto Alegre & Pulau Príncipe: Santo António). */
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

  var P_ST = 'Kepulauan São Tomé & Príncipe (Teluk Guinea)';
  var ST_DATA = {
    st_saotome: bangun(P_ST, 'Pulau São Tomé (São Tomé–Trindade–Neves–Porto Alegre) & Pulau Príncipe (Santo António)', [
      ['st_tms_kota', 'Kota São Tomé, Trindade, Pico Cão Grande, Ilhéu das Rolas & Santo António (Príncipe)', 0.3365, 6.7273, 'pesisir', 'Kota São Tomé (Benteng São Sebastião)|Pelabuhan Ana Chaves|Trindade|Neves|Santana|São João dos Angolares|Pico Cão Grande|Porto Alegre|Ilhéu das Rolas (Garis Khatulistiwa 0°)|Santo António (Pulau Príncipe)', 1]
    ])
  };

  var PENDUDUK_ST = { st_saotome: 235000 };
  var IBADAH_ST = { st_tms_kota: ['Sé Catedral de Nossa Senhora da Graça São Tomé'] };

  var a = ['st_utama', P_ST, ST_DATA, null, IBADAH_ST, { luarNegeri: true, negara: 'st', penduduk: PENDUDUK_ST }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
})(typeof window !== 'undefined' ? window : this);
