/* tunisia.js — Peta Wilayah Republik Tunisia LENGKAP 24 Kegubernuran -> Kota/Delegasi -> Distrik/Desa.
   Menghubungkan gerbang feri Mediterania (La Goulette ↔ Palermo/Civitavecchia Italia), Aljazair (Tabarka/Ghardimaou),
   Sousse, Kairouan, Sfax, Pulau Djerba, Tozeur hingga Ras Jedir (↔ Libya). */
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

  var P_UTARA = 'Tunisia Utara (Tunis Raya–Kartago–Bizerte–Nabeul–Tabarka)';
  var TN_UTARA = {
    tn_tunis: bangun(P_UTARA, 'Tunis Raya (Tunis–Ariana–Ben Arous–Manouba)', [
      ['tn_tun_kota', 'Kota Tunis, Kartago, Sidi Bou Said & La Goulette', 36.8065, 10.1815, 'kota', 'Medina Tunis (Masjid Al-Zaytuna)|Avenue Habib Bourguiba|La Goulette Port (↔ Palermo Italia)|Kartago (UNESCO)|Sidi Bou Said|La Marsa|Ariana|Ben Arous|Manouba|Bandara Tunis-Carthage']
    ]),
    tn_capbon: bangun(P_UTARA, 'Nabeul (Cap Bon–Hammamet), Bizerte & Zaghouan', [
      ['tn_cb_nabeul', 'Hammamet, Nabeul & Kelibia', 36.4513, 10.7357, 'pesisir', 'Hammamet|Yasmine Hammamet|Nabeul|Kelibia|Korba|Soliman|Zaghouan'],
      ['tn_cb_bizerte', 'Bizerte, Tabarka, Béja & Le Kef (↔ Aljazair)', 37.2744, 9.8739, 'pesisir', 'Bizerte|Menzel Bourguiba|Tabarka (↔ El Kala Aljazair)|Jendouba|Ghardimaou|Béja|Le Kef|Siliana']
    ])
  };

  var P_TENGAH = 'Sahel & Tunisia Tengah (Sousse–Monastir–Kairouan–Sfax)';
  var TN_TENGAH = {
    tn_sousse: bangun(P_TENGAH, 'Sousse, Monastir, Mahdia & Kairouan', [
      ['tn_ss_kota', 'Sousse, Port El Kantaoui, Monastir & Mahdia', 35.8256, 10.6084, 'pesisir', 'Medina Sousse|Port El Kantaoui|Enfidha|Monastir (Ribat)|Moknine|Mahdia|El Jem (Amfiteater Romawi)'],
      ['tn_ss_kairouan', 'Kairouan, Kasserine & Sidi Bouzid', 35.6781, 10.0963, 'mulus', 'Kairouan (Masjid Agung Uqba)|Sbikha|Kasserine|Sbeitla|Feriana (↔ Tébessa Aljazair)|Sidi Bouzid']
    ]),
    tn_sfax: bangun(P_TENGAH, 'Sfax & Kepulauan Kerkennah', [
      ['tn_sf_kota', 'Sfax, Sakiet Ezzit & Pulau Kerkennah', 34.7406, 10.7603, 'pesisir', 'Medina Sfax|Pelabuhan Sfax|Sakiet Ezzit|Mahres|Skhira|Pulau Kerkennah (Remla)']
    ])
  };

  var P_SELATAN = 'Tunisia Selatan & Gurun Sahara (Gabès–Djerba–Tozeur–Tataouine)';
  var TN_SELATAN = {
    tn_gabes: bangun(P_SELATAN, 'Gabès, Medenine, Pulau Djerba & Tataouine (↔ Libya)', [
      ['tn_gb_djerba', 'Pulau Djerba (Houmt Souk), Zarzis & Ras Jedir', 33.8076, 10.8451, 'pesisir', 'Houmt Souk (Djerba)|Midoun|Djerba-Zarzis Airport|Zarzis|Medenine|Ben Gardane|Ras Jedir Border (↔ Zuwarah Libya)'],
      ['tn_gb_gabes', 'Gabès, Matmata & Tataouine', 33.8815, 10.0982, 'tanah', 'Gabès Oasis|Matmata (Rumah Bawah Tanah)|Tataouine|Chenini|Ksar Ouled Soltane|Dehiba Border (↔ Nalut Libya)']
    ]),
    tn_tozeur: bangun(P_SELATAN, 'Tozeur, Gafsa & Kebili (Chott el Djerid)', [
      ['tn_tz_kota', 'Tozeur, Nefta, Douz & Gafsa', 33.9197, 8.1335, 'tanah', 'Tozeur Oasis|Nefta|Chott el Djerid (Danau Garam)|Douz (Gerbang Sahara)|Kebili|Gafsa|Metlaoui']
    ])
  };

  var PENDUDUK_TN = {
    tn_tunis: 2850000, tn_capbon: 2450000, tn_sousse: 2950000, tn_sfax: 1050000, tn_gabes: 1320000, tn_tozeur: 680000
  };
  var IBADAH_TN = {
    tn_tun_kota: ['Masjid Al-Zaytuna Tunis', 'Katedral St. Vincent de Paul Tunis'],
    tn_ss_kairouan: ['Masjid Agung Kairouan (Masjid Uqba ibn Nafi)'],
    tn_sf_kota: ['Masjid Agung Sfax'],
    tn_gb_djerba: ['Masjid Fadhloun Djerba']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_TN, { luarNegeri: true, negara: 'tn', penduduk: PENDUDUK_TN }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('tn_utara', P_UTARA, TN_UTARA);
  daftar('tn_tengah', P_TENGAH, TN_TENGAH);
  daftar('tn_selatan', P_SELATAN, TN_SELATAN);
})(typeof window !== 'undefined' ? window : this);
