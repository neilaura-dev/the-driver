/* oman.js — Peta Wilayah Kesultanan Oman LENGKAP 11 Kegubernuran (Muhafazah: Muscat, Musandam, Buraimi, Batinah North/South, Dakhiliyah, Dhahirah, Sharqiyah North/South, Al Wusta, Dhofar).
   Menghubungkan Arab Saudi (Rub' al-Khali), UEA (Al Ain/Hatta/Fujairah/RAK), dan Yaman (Sarfait ↔ Al-Mahrah). Zona waktu GST (UTC+4). */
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

  var OM_UTARA = 'Oman Utara (Muscat–Sohar–Buraimi–Musandam)';
  var DATA_UTARA = {
    om_muscat: bangun(OM_UTARA, 'Kegubernuran Muscat (Ibu Kota Kesultanan)', [
      ['om_mct_kota', 'Mutrah, Old Muscat, Qurum & Seeb', 23.5880, 58.3829, 'kota', 'Mutrah Corniche & Souq|Old Muscat (Al-Alam Palace)|Qurum|Al-Khuwair|Bawshar|Seeb|Sultan Qaboos Grand Mosque|Ruwi|Al-Amerat|Quriyat|Al-Mouj (The Wave)|Al-Hail|Yiti']
    ]),
    om_musandam: bangun(OM_UTARA, 'Kegubernuran Musandam (Khasab · Selat Hormuz ↔ RAK)', [
      ['om_mus_kota', 'Khasab, Bukha, Dibba Al-Baya & Pos Al-Darah', 26.1799, 56.2477, 'gunung', 'Khasab Fort|Khor Ash Sham Fjords|Bukha|Al-Darah Border (↔ Ras Al Khaimah UEA)|Kumzar|Dibba Al-Baya|Madha Enclave|Lima|Telegraph Island']
    ]),
    om_buraimi: bangun(OM_UTARA, 'Kegubernuran Al Buraimi (↔ Al Ain UEA)', [
      ['om_bur_kota', 'Al Buraimi, Mahdah & Al-Sunaynah', 24.2509, 55.7931, 'mulus', 'Al Buraimi Souq|Al-Khandaq Fort|Khatm Al-Shiklah Border (↔ Al Ain UEA)|Mahdah|Al-Sunaynah|Al-Hilla|Hafit|Wadi Al-Jizzi']
    ]),
    om_batinah_utara: bangun(OM_UTARA, 'Al Batinah North (Sohar–Shinas ↔ Fujairah)', [
      ['om_bn_kota', 'Sohar Port, Liwa, Saham & Shinas', 24.3643, 56.7468, 'pesisir', 'Sohar Fort & Port|Saham|Al-Khaburah|Shinas|Khatmat Malaha Border (↔ Fujairah UEA)|Liwa|Al-Suwaiq|Falaj Al-Qabail|Majis']
    ]),
    om_batinah_selatan: bangun(OM_UTARA, 'Al Batinah South (Rustaq–Barka–Nakhal)', [
      ['om_bs_kota', 'Rustaq, Barka, Nakhal & Wadi Al-Maawil', 23.3908, 57.4244, 'gunung', 'Rustaq Fort|Nakhal Fort|Barka Fish Market|Wadi Bani Awf|Al-Musannah|Al-Awabi|Wadi Al-Maawil|Bilad Sayt|Al-Hazm Castle']
    ])
  };

  var OM_SELATAN = 'Oman Tengah, Timur & Selatan (Nizwa–Sur–Duqm–Salalah)';
  var DATA_SELATAN = {
    om_dakhiliyah: bangun(OM_SELATAN, 'Ad Dakhiliyah (Nizwa–Bahla–Jebel Akhdar)', [
      ['om_dak_kota', 'Nizwa, Bahla, Al-Hamra & Jebel Akhdar', 22.9333, 57.5333, 'gunung', 'Nizwa Fort & Souq|Bahla Fort (UNESCO)|Al-Hamra|Jebel Shams|Jebel Akhdar (Saiq)|Adam|Izki|Samail|Bidbid|Manah|Misfat Al-Abriyeen|Jabreen Castle']
    ]),
    om_dhahirah: bangun(OM_SELATAN, 'Ad Dhahirah (Ibri ↔ Rub\' al-Khali Arab Saudi)', [
      ['om_dha_kota', 'Ibri, Yanqul, Dank & Rub\' al-Khali Gate', 23.2257, 56.5157, 'tanah', 'Ibri Castle|Al-Sulaif|Yanqul|Dank|Ramlat Khaliya Gate (↔ Batha/Shaybah Arab Saudi)|Bat Archaeological Site|Al-Ayn Tombs|Al-Araqi|Fida']
    ]),
    om_sharqiyah_utara: bangun(OM_SELATAN, 'Ash Sharqiyah North (Ibra–Wahiba Sands)', [
      ['om_sn_kota', 'Ibra, Bidiyah (Wahiba Sands) & Wadi Bani Khalid', 22.6906, 58.5334, 'tanah', 'Ibra Old Quarter|Bidiyah (Wahiba Sands)|Wadi Bani Khalid|Al-Mudhaibi|Sinaw|Al-Qabil|Dema Wa Thaieen|Al-Mintirib|Samad Al-Shan']
    ]),
    om_sharqiyah_selatan: bangun(OM_SELATAN, 'Ash Sharqiyah South (Sur–Ras Al-Jinz)', [
      ['om_ss_kota', 'Sur, Jalan Bani Bu Ali & Masirah', 22.5667, 59.5289, 'pesisir', 'Sur Maritime Heritage|Wadi Shab|Ras Al-Jinz Turtle Reserve|Al-Ashkharah|Masirah Island|Jalan Bani Bu Ali|Jalan Bani Bu Hassan|Al-Kamil Wal Wafi|Tiwi|Qalhat']
    ]),
    om_wusta: bangun(OM_SELATAN, 'Al Wusta (Haima–Duqm Port)', [
      ['om_wus_kota', 'Haima, Duqm Special Economic Zone & Mahout', 19.9593, 56.2758, 'tanah', 'Duqm Port & Refinery|Haima Oasis|Rock Garden Duqm|Mahout|Al-Jazer|Al-Khaluf|Ras Madrakah|Al-Lakbi|Ghabah']
    ]),
    om_salalah: bangun(OM_SELATAN, 'Kegubernuran Dhofar (Salalah–Mirbat–Sarfait ↔ Yaman)', [
      ['om_sll_kota', 'Salalah, Taqah, Mirbat & Pos Sarfait', 17.0151, 54.0924, 'pesisir', 'Al-Haffa Salalah|Mughsail Beach|Taqah|Mirbat|Thumrait|Sarfait Border (↔ Al-Mahrah Yaman)|Sadah|Rakhyut|Dhalkut|Shalim|Wadi Dawkah|Khor Rori (Sumhuram)']
    ])
  };

  var PENDUDUK_OM = {
    om_muscat: 1450000, om_musandam: 52000, om_buraimi: 125000, om_batinah_utara: 820000, om_batinah_selatan: 495000,
    om_dakhiliyah: 515000, om_dhahirah: 225000, om_sharqiyah_utara: 290000, om_sharqiyah_selatan: 335000, om_wusta: 56000, om_salalah: 455000
  };
  var IBADAH_OM = {
    om_mct_kota: ['Sultan Qaboos Grand Mosque Muscat', 'Mohammed Al Ameen Mosque'],
    om_sll_kota: ['Sultan Qaboos Mosque Salalah'],
    om_dak_kota: ['Sultan Qaboos Mosque Nizwa']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_OM, { luarNegeri: true, negara: 'om', penduduk: PENDUDUK_OM }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('om_utara', 'Oman Utara (Muscat–Sohar–Buraimi–Musandam)', DATA_UTARA);
  daftar('om_selatan_reg', 'Oman Tengah, Timur & Selatan (Nizwa–Duqm–Salalah)', DATA_SELATAN);
})(typeof window !== 'undefined' ? window : this);
