/* madagaskar.js — Peta Wilayah Republik Madagaskar LENGKAP 6 Provinsi Historis (Antananarivo, Toamasina, Mahajanga, Antsiranana/Nosy Be, Fianarantsoa, Toliara/Morondava). */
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

  var P_TGH = 'Dataran Tinggi Tengah & Timur (Antananarivo–Antsirabe–Toamasina–Sainte-Marie)';
  var MG_TGH = {
    mg_antananarivo: bangun(P_TGH, 'Antananarivo (Ibu Kota Madagaskar), Antsirabe & Fianarantsoa', [
      ['mg_tnr_kota', 'Antananarivo (Tana), Ambohimanga, Antsirabe & Fianarantsoa', -18.8792, 47.5079, 'gunung', 'Analakely (Antananarivo)|Rova of Antananarivo|Ivato Airport|Ambohimanga (UNESCO)|Antsirabe|Ambositra|Fianarantsoa|Ranomafana NP|Isalo NP', 1]
    ]),
    mg_toamasina: bangun(P_TGH, 'Toamasina (Tamatave), Andasibe & Pulau Sainte-Marie', [
      ['mg_tmm_kota', 'Toamasina Port, Andasibe-Mantadia & Île Sainte-Marie', -18.1443, 49.3958, 'pesisir', 'Pelabuhan Toamasina (↔ Mauritius)|Foulpointe|Andasibe-Mantadia (Lemur Indri)|Moramanga|Île Sainte-Marie (Nosy Boraha)|Maroantsetra', 1]
    ])
  };

  var P_UT_SEL = 'Madagaskar Utara & Barat/Selatan (Nosy Be–Antsiranana–Mahajanga–Morondava–Toliara)';
  var MG_UT_SEL = {
    mg_nosybe: bangun(P_UT_SEL, 'Antsiranana (Diego Suarez), Pulau Nosy Be & Mahajanga', [
      ['mg_nsb_kota', 'Antsiranana, Pulau Nosy Be, Sambava & Mahajanga', -13.3167, 48.2667, 'pesisir', 'Hell-Ville (Pulau Nosy Be)|Ambatoloaka|Antsiranana (Diego Suarez)|Tsingy Rouge|Sambava (Ibu Kota Vanila)|Mahajanga Port (↔ Komoro/Mozambik)|Ankarafantsika', 1]
    ]),
    mg_toliara: bangun(P_UT_SEL, 'Toliara (Tuléar), Morondava (Avenue of the Baobabs) & Tolagnaro', [
      ['mg_tle_kota', 'Morondava (Baobab–Tsingy de Bemaraha), Toliara & Fort-Dauphin', -23.3516, 43.6855, 'pesisir', 'Morondava (Avenue of the Baobabs)|Tsingy de Bemaraha (UNESCO)|Toliara|Ifaty|Anakao|Tolagnaro (Fort-Dauphin)', 1]
    ])
  };

  var PENDUDUK_MG = { mg_antananarivo: 14500000, mg_toamasina: 4900000, mg_nosybe: 6200000, mg_toliara: 5400000 };
  var IBADAH_MG = {
    mg_tnr_kota: ['Cathédrale de l\'Immaculée Conception Andohalo', 'Mosquée d\'Antananarivo'],
    mg_nsb_kota: ['Mosquée de Mahajanga']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_MG, { luarNegeri: true, negara: 'mg', penduduk: PENDUDUK_MG }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('mg_tengah_tmr', P_TGH, MG_TGH);
  daftar('mg_utara_sel', P_UT_SEL, MG_UT_SEL);
})(typeof window !== 'undefined' ? window : this);
