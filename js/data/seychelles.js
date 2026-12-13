/* seychelles.js — Peta Wilayah Republik Seychelles LENGKAP (Pulau Mahé Victoria, Pulau Praslin Vallée de Mai, Pulau La Digue & Outer Islands). */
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

  var P_SC = 'Kepulauan Seychelles (Mahé–Praslin–La Digue)';
  var SC_DATA = {
    sc_victoria: bangun(P_SC, 'Victoria (Pulau Mahé), Pulau Praslin & Pulau La Digue', [
      ['sc_sez_kota', 'Victoria, Beau Vallon, Praslin (Vallée de Mai) & La Digue', -4.6191, 55.4513, 'pesisir', 'Victoria (Menara Jam & Pasar Sir Selwyn)|Port Victoria|Beau Vallon Beach|Anse Royale|Morne Seychellois|Baie Sainte Anne (Praslin)|Vallée de Mai (UNESCO)|Anse Lazio|La Passe & Anse Source d\'Argent (La Digue)', 1]
    ])
  };

  var PENDUDUK_SC = { sc_victoria: 120000 };
  var IBADAH_SC = { sc_sez_kota: ['Cathedral of the Immaculate Conception Victoria', 'Sheikh Mohamed bin Khalifa Mosque Victoria'] };

  var a = ['sc_utama', P_SC, SC_DATA, null, IBADAH_SC, { luarNegeri: true, negara: 'sc', penduduk: PENDUDUK_SC }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
})(typeof window !== 'undefined' ? window : this);
