/* maladewa.js — Peta Wilayah Republik Maladewa (Maldives) dari Atol Utara (Haa Alif), Malé & Hulhumalé hingga Addu City di Selatan.
   Terhubung lewat laut dari Kochi (India) dan Colombo (Sri Lanka). Zona waktu MVT (UTC+5). */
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

  var MV_P = 'Republik Maladewa (Kepulauan Atol Samudra Hindia)';
  var MV_DATA = {
    mv_male: bangun(MV_P, 'Malé & Hulhumalé (Kaafu Ibu Kota)', [
      ['mv_mle_kota', 'Malé City, Hulhumalé, Villingili & Velana Port', 4.1755, 73.5093, 'pesisir', 'Malé City|Islamic Centre Grand Mosque|Hukuru Miskiy|Hulhumalé|Sinamalé Bridge|Maafushi Island|Villingili|Velana International Airport|Thulusdhoo|Dhiffushi|Gulhi|Guraidhoo', 1]
    ]),
    mv_utara: bangun(MV_P, 'Atol Utara (Haa Alif–Baa Atoll–Kulhudhuffushi)', [
      ['mv_utr_kota', 'Kulhudhuffushi, Dharavandhoo (Baa Atoll), Naifaru & Hanimaadhoo', 6.6221, 73.0699, 'pesisir', 'Kulhudhuffushi|Hanimaadhoo|Dharavandhoo (Baa Atoll UNESCO)|Hanifaru Bay|Naifaru (Lhaviyani)|Dhidhdhoo (Haa Alif)|Eydhafushi|Ungoofaaru|Manadhoo|Funadhoo', 1]
    ]),
    mv_tengah: bangun(MV_P, 'Atol Tengah (Ari Atoll–Vaavu–Dhaalu)', [
      ['mv_tng_kota', 'Mahibadhoo (Alif Dhaal), Rasdhoo, Muli & Kudahuvadhoo', 3.7571, 72.9689, 'pesisir', 'Mahibadhoo (Ari Atoll)|Rasdhoo|Maamigili|Thinadhoo Vaavu|Kudahuvadhoo|Dhigurah|Ukulhas|Thoddoo|Nilandhoo|Muli|Felidhoo|Veymandoo', 1]
    ]),
    mv_selatan: bangun(MV_P, 'Atol Selatan & Addu City (Fuvahmulah–Gan)', [
      ['mv_sel_kota', 'Addu City (Hithadhoo–Gan), Fuvahmulah & Thinadhoo', -0.6300, 73.1586, 'pesisir', 'Addu City Hithadhoo|Gan Island|Feydhoo|Fuvahmulah|Thinadhoo (Gaafu Dhaalu)|Maradhoo|Meedhoo Addu|Villingili (Gaafu Alif)|Fonadhoo (Laamu)|Kaadedhdhoo', 1]
    ])
  };

  var PENDUDUK_MV = { mv_male: 255000, mv_utara: 98000, mv_tengah: 82000, mv_selatan: 90000 };
  var IBADAH_MV = { mv_mle_kota: ['Islamic Centre Grand Friday Mosque Malé', 'Hukuru Miskiy (Old Friday Mosque)'] };
  var A_MV = ['mv_maladewa', 'Maladewa (4 Gugus Atol)', MV_DATA, null, IBADAH_MV, { luarNegeri: true, negara: 'mv', penduduk: PENDUDUK_MV }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, A_MV);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(A_MV); }
})(typeof window !== 'undefined' ? window : this);
