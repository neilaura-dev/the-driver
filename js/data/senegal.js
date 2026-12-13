/* senegal.js — Peta Wilayah Republik Senegal LENGKAP 14 Region -> Departemen -> Kota & Desa.
   Menghubungkan gerbang Mauritania (Saint-Louis/Rosso), Gambia (Kaolack/Ziguinchor), Guinea-Bissau, Mali (Tambacounda) & Tanjung Verde. */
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

  var P_BRT = 'Dakar & Pesisir Barat (Dakar–Gorée–Thiès–Touba–Saint-Louis)';
  var SN_BRT = {
    sn_dakar: bangun(P_BRT, 'Dakar, Pulau Gorée, Rufisque & Thiès', [
      ['sn_dkr_kota', 'Dakar (Plateau–Almadies), Pulau Gorée, Saly & Thiès', 14.7167, -17.4677, 'pesisir', 'Dakar-Plateau|Almadies|Monumen Renaissance Afrika|Pulau Gorée (UNESCO)|Pikine|Guédiawaye|Danau Retba (Pink Lake)|Diamniadio|Bandara Blaise Diagne|Thiès|Mbour|Saly Portudal']
    ]),
    sn_saintlouis: bangun(P_BRT, 'Saint-Louis, Louga, Matam & Touba (↔ Mauritania)', [
      ['sn_sl_kota', 'Saint-Louis (Ndar), Rosso Senegal, Louga & Touba', 16.0179, -16.4896, 'pesisir', 'Pulau Saint-Louis (UNESCO)|Jembatan Faidherbe|Rosso Senegal (↔ Mauritania)|Richard-Toll|Podor|Louga|Touba (Masjid Agung Touba)|Diourbel|Matam']
    ])
  };

  var P_SLT = 'Senegal Selatan & Timur (Kaolack–Ziguinchor Casamance–Tambacounda ↔ Mali/Gambia)';
  var SN_SLT = {
    sn_casamance: bangun(P_SLT, 'Casamance (Ziguinchor–Cap Skirring–Kolda) & Kaolack', [
      ['sn_cs_kota', 'Ziguinchor, Cap Skirring, Kolda & Kaolack', 12.5681, -16.2719, 'pesisir', 'Ziguinchor|Cap Skirring|Oussouye|Bignona|Kolda|Sédhiou|Kaolack|Fatick|Sine-Saloum Delta|Kaffrine']
    ]),
    sn_tambacounda: bangun(P_SLT, 'Tambacounda & Kédougou (Niokolo-Koba ↔ Mali/Guinea)', [
      ['sn_tb_kota', 'Tambacounda, Kidira (↔ Mali) & Kédougou', 13.7707, -13.6673, 'tanah', 'Tambacounda|Kidira Border (↔ Kayes Mali)|Bakel|Taman Nasional Niokolo-Koba|Kédougou|Saraya']
    ])
  };

  var PENDUDUK_SN = { sn_dakar: 6850000, sn_saintlouis: 4950000, sn_casamance: 4650000, sn_tambacounda: 1850000 };
  var IBADAH_SN = {
    sn_dkr_kota: ['Massalikoul Djinane Mosque Dakar', 'Grande Mosquée de Dakar'],
    sn_sl_kota: ['Grande Mosquée de Touba', 'Grande Mosquée de Saint-Louis']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_SN, { luarNegeri: true, negara: 'sn', penduduk: PENDUDUK_SN }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('sn_barat', P_BRT, SN_BRT);
  daftar('sn_selatan_timur', P_SLT, SN_SLT);
})(typeof window !== 'undefined' ? window : this);
