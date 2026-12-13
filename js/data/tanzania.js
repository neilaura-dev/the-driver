/* tanzania.js — Peta Wilayah Republik Persatuan Tanzania LENGKAP (Dodoma, Dar es Salaam, Zanzibar–Pemba, Arusha–Kilimanjaro–Serengeti, Mwanza–Kigoma, Mbeya–Mtwara). */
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

  var P_PES = 'Pesisir Samudra Hindia & Kepulauan Zanzibar (Dar es Salaam–Zanzibar–Tanga–Mtwara)';
  var TZ_PES = {
    tz_daressalaam: bangun(P_PES, 'Dar es Salaam, Bagamoyo, Tanga & Mtwara', [
      ['tz_dar_kota', 'Dar es Salaam, Kariakoo, Pelabuhan Dar, Tanga & Mtwara', -6.7924, 39.2083, 'pesisir', 'Kivukoni & Pelabuhan Dar es Salaam|Kariakoo|Masaki & Oysterbay|Bandara Julius Nyerere|Bagamoyo|Morogoro|Tanga|Pangani|Lindi|Mtwara (↔ Mozambik)']
    ]),
    tz_zanzibar: bangun(P_PES, 'Kepulauan Zanzibar (Stone Town–Nungwi–Paje) & Pulau Pemba', [
      ['tz_znz_kota', 'Stone Town (Unguja), Nungwi, Paje & Chake Chake (Pemba)', -6.1659, 39.2026, 'pesisir', 'Stone Town Zanzibar (UNESCO)|Forodhani Gardens|Nungwi|Kendwa|Paje|Jambiani|Pelabuhan Malindi Zanzibar|Chake Chake (Pulau Pemba)|Wete', 1]
    ])
  };

  var P_TGH = 'Tanzania Tengah & Utara (Dodoma–Arusha–Kilimanjaro–Serengeti)';
  var TZ_TGH = {
    tz_dodoma: bangun(P_TGH, 'Dodoma (Ibu Kota Tanzania), Singida & Tabora', [
      ['tz_dod_kota', 'Dodoma, Kongwa, Singida & Tabora', -6.1630, 35.7516, 'mulus', 'Dodoma Pusat|Nyerere Square|Makulu|Kondoa (Lukisan Batu UNESCO)|Singida|Tabora|Shinyanga']
    ]),
    tz_arusha: bangun(P_TGH, 'Arusha, Moshi (Kilimanjaro), Ngorongoro & Serengeti (↔ Kenya)', [
      ['tz_aru_kota', 'Arusha, Moshi, Gunung Kilimanjaro, Ngorongoro & Serengeti', -3.3869, 36.6830, 'gunung', 'Arusha|Namanga (↔ Kenya)|Moshi|Gunung Kilimanjaro (5.895 m)|Kawah Ngorongoro (UNESCO)|Taman Nasional Serengeti|Manyara|Karatu']
    ])
  };

  var P_BRT = 'Danau Victoria, Tanganyika & Selatan (Mwanza–Kigoma–Mbeya)';
  var TZ_BRT = {
    tz_mwanza: bangun(P_BRT, 'Mwanza, Bukoba (↔ Uganda), Kigoma (Danau Tanganyika) & Rusumo (↔ Rwanda)', [
      ['tz_mwz_kota', 'Mwanza, Musoma, Bukoba, Kigoma & Rusumo', -2.5164, 32.9175, 'mulus', 'Mwanza (Rock City)|Musoma|Bukoba|Mutukula (↔ Uganda)|Rusumo (↔ Rwanda)|Kigoma (Danau Tanganyika ↔ Burundi/Kongo)|Gombe Stream|Mpanda']
    ]),
    tz_mbeya: bangun(P_BRT, 'Mbeya, Iringa, Songea & Tunduma (↔ Zambia/Malawi)', [
      ['tz_mby_kota', 'Mbeya, Iringa, Ruaha, Tunduma & Kasumulu', -8.9094, 33.4608, 'bukit', 'Mbeya|Tunduma (↔ Nakonde Zambia)|Kasumulu (↔ Karonga Malawi)|Iringa|Taman Nasional Ruaha|Njombe|Songea']
    ])
  };

  var PENDUDUK_TZ = { tz_daressalaam: 15500000, tz_zanzibar: 1950000, tz_dodoma: 10800000, tz_arusha: 9400000, tz_mwanza: 17200000, tz_mbeya: 10200000 };
  var IBADAH_TZ = {
    tz_dar_kota: ['Masjid Kichangani Dar es Salaam', 'St. Joseph\'s Cathedral Dar es Salaam'],
    tz_znz_kota: ['Malindi Mosque Stone Town', 'Christ Church Cathedral Zanzibar'],
    tz_dod_kota: ['Gaddafi National Mosque Dodoma']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_TZ, { luarNegeri: true, negara: 'tz', penduduk: PENDUDUK_TZ }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('tz_pesisir', P_PES, TZ_PES);
  daftar('tz_tengah_ut', P_TGH, TZ_TGH);
  daftar('tz_barat_sel', P_BRT, TZ_BRT);
})(typeof window !== 'undefined' ? window : this);
