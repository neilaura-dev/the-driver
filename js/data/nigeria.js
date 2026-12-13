/* nigeria.js — Peta Wilayah Republik Federal Nigeria LENGKAP 6 Zona Geopolitik (36 Negara Bagian + FCT Abuja).
   Menghubungkan gerbang Benin (Seme ↔ Cotonou), Niger (Katsina/Sokoto ↔ Maradi/Niamey) & Kamerun (Calabar/Maiduguri). */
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

  var P_BD = 'Nigeria Barat Daya (Lagos–Ibadan–Abeokuta–Akure)';
  var NG_BD = {
    ng_lagos: bangun(P_BD, 'Lagos (Megakota Ekonomi Afrika Barat)', [
      ['ng_los_kota', 'Lagos Island, Victoria Island, Lekki & Ikeja', 6.5244, 3.3792, 'kota', 'Victoria Island|Ikoyi|Lekki Phase 1|Lagos Island (Marina)|Ikeja|Surulere|Yaba|Apapa Port|Bandara Murtala Muhammed|Badagry (↔ Seme Benin)']
    ]),
    ng_ibadan: bangun(P_BD, 'Oyo (Ibadan), Ogun (Abeokuta), Osun, Ondo & Ekiti', [
      ['ng_ib_kota', 'Ibadan, Abeokuta, Osogbo & Akure', 7.3775, 3.9470, 'kota', 'Ibadan (Bodija–Dugbe)|Ogbomosho|Abeokuta (Olumo Rock)|Sagamu|Osogbo|Ile-Ife|Akure|Ondo|Ado-Ekiti']
    ])
  };

  var P_TGH = 'Nigeria Tengah (FCT Abuja–Lokoja–Jos–Ilorin–Minna)';
  var NG_TGH = {
    ng_abuja: bangun(P_TGH, 'FCT Abuja (Ibu Kota Federal Nigeria) & Nasarawa–Niger', [
      ['ng_abj_kota', 'Abuja (Maitama–Wuse–Garki–Asokoro), Suleja & Minna', 9.0765, 7.3986, 'kota', 'Central Business District Abuja|Maitama|Wuse II|Garki|Asokoro|Gwarinpa|Zuma Rock|Bandara Nnamdi Azikiwe|Lafia|Minna'],
      ['ng_abj_jos', 'Jos (Plateau), Lokoja (Kogi), Makurdi & Ilorin', 9.8965, 8.8583, 'bukit', 'Jos Plateau|Bukuru|Lokoja (Pertemuan Sungai Niger & Benue)|Makurdi|Ilorin|Offa']
    ])
  };

  var P_UT = 'Nigeria Utara (Kano–Kaduna–Sokoto–Katsina–Maiduguri)';
  var NG_UT = {
    ng_kano: bangun(P_UT, 'Kano, Kaduna, Katsina & Jigawa (↔ Niger)', [
      ['ng_kn_kota', 'Kano, Zaria, Kaduna & Katsina', 12.0022, 8.5920, 'kota', 'Kota Tua Kano (Kurmi Market)|Sabon Gari Kano|Nassarawa Kano|Katsina|Jibia (↔ Maradi Niger)|Dutse|Zaria|Kaduna'],
      ['ng_kn_sokoto', 'Sokoto, Kebbi (Birnin Kebbi) & Zamfara', 13.0059, 5.2476, 'tanah', 'Sokoto (Istana Sultan)|Illela (↔ Konni Niger)|Birnin Kebbi|Argungu|Gusau']
    ]),
    ng_maiduguri: bangun(P_UT, 'Borno (Maiduguri), Yobe, Bauchi, Gombe, Adamawa & Taraba', [
      ['ng_md_kota', 'Maiduguri, Bauchi, Gombe & Yola', 11.8311, 13.1510, 'tanah', 'Maiduguri|Danau Chad (Baga)|Damaturu|Bauchi (Yankari Game Reserve)|Gombe|Yola|Mubi (↔ Kamerun)|Jalingo']
    ])
  };

  var P_SLT = 'Nigeria Selatan & Tenggara (Port Harcourt–Benin City–Enugu–Calabar)';
  var NG_SLT = {
    ng_portharcourt: bangun(P_SLT, 'Rivers (Port Harcourt), Delta, Edo (Benin City) & Cross River (Calabar)', [
      ['ng_ph_kota', 'Port Harcourt, Warri, Benin City & Calabar', 4.8156, 7.0498, 'pesisir', 'Port Harcourt (GRA–Trans Amadi)|Bonny Island|Yenagoa|Warri|Asaba|Benin City|Uyo|Calabar (↔ Kamerun)']
    ]),
    ng_enugu: bangun(P_SLT, 'Enugu, Anambra (Onitsha), Imo (Owerri), Abia (Aba) & Ebonyi', [
      ['ng_en_kota', 'Enugu, Onitsha, Awka, Owerri & Aba', 6.4584, 7.5464, 'kota', 'Enugu|Nsukka|Onitsha|Awka|Nnewi|Owerri|Aba|Umuahia|Abakaliki']
    ])
  };

  var PENDUDUK_NG = {
    ng_lagos: 24500000, ng_ibadan: 28500000, ng_abuja: 24000000, ng_kano: 48000000,
    ng_maiduguri: 29000000, ng_portharcourt: 32000000, ng_enugu: 26500000
  };
  var IBADAH_NG = {
    ng_abj_kota: ['Abuja National Mosque', 'National Christian Centre Abuja'],
    ng_los_kota: ['Lagos Central Mosque', 'Cathedral Church of Christ Marina'],
    ng_kn_kota: ['Great Mosque of Kano'],
    ng_kn_sokoto: ['Sultan Bello Mosque Sokoto']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_NG, { luarNegeri: true, negara: 'ng', penduduk: PENDUDUK_NG }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('ng_baratdaya', P_BD, NG_BD);
  daftar('ng_tengah', P_TGH, NG_TGH);
  daftar('ng_utara', P_UT, NG_UT);
  daftar('ng_selatan', P_SLT, NG_SLT);
})(typeof window !== 'undefined' ? window : this);
