/* palestina.js — Peta Wilayah Palestina LENGKAP 16 Kegubernuran (11 Tepi Barat + 5 Jalur Gaza):
   Al-Quds, Ramallah & Al-Bireh, Betlehem, Hebron, Jericho, Nablus, Jenin, Tulkarm, Qalqilya, Salfit, Tubas, North Gaza, Gaza, Deir al-Balah, Khan Yunis, Rafah.
   Menghubungkan Yordania melalui Jembatan King Hussein / Allenby (Jericho ↔ Amman). Zona waktu EET (UTC+2). */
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

  var PS_TENGAH = 'Tepi Barat Tengah & Selatan (Al-Quds–Ramallah–Betlehem–Hebron)';
  var DATA_TENGAH = {
    ps_palestina: bangun(PS_TENGAH, 'Kegubernuran Al-Quds (Masjidil Aqsa · Kota Tua)', [
      ['ps_qud_kota', 'Kota Tua Al-Quds, Masjidil Aqsa & Dome of the Rock', 31.7767, 35.2345, 'bukit', 'Masjidil Aqsa (Al-Haram Al-Sharif)|Dome of the Rock|Bab al-Amud|Mount of Olives|Abu Dis|Al-Eizariya|Silwan|Sheikh Jarrah|Beit Hanina|Al-Ram|Shuafat|Anata']
    ]),
    ps_ramallah: bangun(PS_TENGAH, 'Ramallah & Al-Bireh', [
      ['ps_ram_kota', 'Al-Manara Square, Al-Bireh, Birzeit & Beitunia', 31.9038, 35.2034, 'bukit', 'Al-Manara Ramallah|Al-Bireh|Birzeit|Rawabi|Beitunia|Silwad|Taybeh|Deir Dibwan|Sinjil|Ni\'lin|Turmus Ayya']
    ]),
    ps_jericho: bangun(PS_TENGAH, 'Jericho / Ariha (Jembatan Allenby ↔ Yordania)', [
      ['ps_jrc_kota', 'Jericho, Hisham\'s Palace & King Hussein Bridge', 31.8667, 35.4500, 'tanah', 'King Hussein / Allenby Bridge (↔ Amman Yordania)|Jericho Oasis|Hisham\'s Palace|Mount of Temptation|Al-Auja|Ein as-Sultan|Aqabat Jabr|Al-Jiftlik|Nabi Musa']
    ]),
    ps_betlehem: bangun(PS_TENGAH, 'Kegubernuran Betlehem (Bayt Lahm)', [
      ['ps_btl_kota', 'Betlehem, Beit Jala, Beit Sahour & Battir', 31.7054, 35.2024, 'bukit', 'Manger Square Bethlehem|Church of the Nativity|Beit Jala|Beit Sahour|Battir (UNESCO)|Al-Khader|Tuqu\'|Za\'atara|Artas|Beit Fajjar']
    ]),
    ps_hebron: bangun(PS_TENGAH, 'Kegubernuran Hebron / Al-Khalil (Masjid Ibrahimi)', [
      ['ps_hbr_kota', 'Al-Khalil Old City, Masjid Ibrahimi, Halhul & Dura', 31.5326, 35.0998, 'bukit', 'Masjid Ibrahimi (Cave of Patriarchs)|Hebron Old City|Halhul|Dura|Yatta|Ad-Dhahiriya|Bani Na\'im|As-Samu|Idhna|Sa\'ir|Tarqumiyah|Beit Ummar']
    ])
  };

  var PS_UTARA = 'Tepi Barat Utara (Nablus–Jenin–Tulkarm–Qalqilya–Tubas–Salfit)';
  var DATA_UTARA = {
    ps_nablus: bangun(PS_UTARA, 'Kegubernuran Nablus (Kota Tua & Gunung Gerizim)', [
      ['ps_nbl_kota', 'Nablus Old City, Sabastiya, Huwara & Balata', 32.2211, 35.2544, 'bukit', 'Nablus Old City|An-Nasr Mosque|Sebastia Ruins|Mount Gerizim|Balata|Beita|Huwara|Aqraba|Qabalan|Asira ash-Shamaliya|Beit Furik']
    ]),
    ps_jenin: bangun(PS_UTARA, 'Kegubernuran Jenin', [
      ['ps_jnn_kota', 'Jenin, Qabatiya, Ya\'bad & Burqin', 32.4600, 35.3000, 'mulus', 'Jenin|Burqin|Qabatiya|Arraba|Ya\'bad|Al-Yamun|Silat al-Harithiya|Jaba\'|Meithalun|Kafr Dan']
    ]),
    ps_tubas: bangun(PS_UTARA, 'Kegubernuran Tubas', [
      ['ps_tbs_kota', 'Tubas, Tammun, Aqaba & Lembah Yordan Utara', 32.3209, 35.3687, 'bukit', 'Tubas|Tammun|Tayasir|Aqaba Tubas|Al-Far\'a|Bardala|Kardala|Ein al-Beida|Wadi al-Far\'a']
    ]),
    ps_tulkarm: bangun(PS_UTARA, 'Kegubernuran Tulkarm', [
      ['ps_tlk_kota', 'Tulkarm, Anabta, Deir al-Ghusun & Attil', 32.3104, 35.0286, 'mulus', 'Tulkarm|Anabta|Attil|Deir al-Ghusun|Bal\'a|Baqa ash-Sharqiyya|Illar|Qaffin|Zeita|Kafr al-Labad']
    ]),
    ps_qalqilya: bangun(PS_UTARA, 'Kegubernuran Qalqilya', [
      ['ps_qlq_kota', 'Qalqilya, Azzun, Habla & Jayyous', 32.1897, 34.9706, 'mulus', 'Qalqilya|Azzun|Jayyous|Habla|Kafr Thulth|Kafr Qaddum|Jinsafut|Hajjah|Immatin']
    ]),
    ps_salfit: bangun(PS_UTARA, 'Kegubernuran Salfit', [
      ['ps_slf_kota', 'Salfit, Biddya, Kafr ad-Dik & Kifl Haris', 32.0853, 35.1820, 'bukit', 'Salfit|Biddya|Kifl Haris|Deir Istiya|Bruqin|Kafr ad-Dik|Qarawat Bani Hassan|Zawiya|Marda']
    ])
  };

  var PS_GAZA = 'Jalur Gaza (5 Kegubernuran)';
  var DATA_GAZA = {
    ps_gaza_utara: bangun(PS_GAZA, 'North Gaza (Jabalia–Beit Lahia–Beit Hanoun)', [
      ['ps_ngz_kota', 'Jabalia, Beit Lahia & Beit Hanoun', 31.5467, 34.4833, 'pesisir', 'Jabalia|Beit Lahia|Beit Hanoun|Jabalia Camp|Al-Atatra|Umm al-Nasser|Izbat Beit Hanoun|Al-Salatin']
    ]),
    ps_gaza: bangun(PS_GAZA, 'Gaza Governorate (Kota Gaza · Masjid Agung Omari)', [
      ['ps_gza_kota', 'Kota Gaza, Rimal, Zeitoun & Pelabuhan Gaza', 31.5017, 34.4668, 'pesisir', 'Great Omari Mosque Gaza|Rimal|Gaza Seaport|Al-Shuja\'iyya|Al-Zeitoun|Al-Tuffah|Sheikh Radwan|Al-Shati|Tel al-Hawa|Al-Sabra|Al-Mughraqa']
    ]),
    ps_deiralbalah: bangun(PS_GAZA, 'Deir al-Balah (Gaza Tengah)', [
      ['ps_dbl_kota', 'Deir al-Balah, Nuseirat, Al-Bureij & Zawaida', 31.4189, 34.3517, 'pesisir', 'Deir al-Balah|Nuseirat|Al-Bureij|Al-Maghazi|Al-Zawaida|Al-Musaddar|Wadi al-Salqa|Al-Hikr']
    ]),
    ps_khanyunis: bangun(PS_GAZA, 'Khan Yunis', [
      ['ps_kyn_kota', 'Khan Yunis, Bani Suheila, Abasan & Al-Qarara', 31.3462, 34.3063, 'pesisir', 'Khan Yunis Castle|Bani Suheila|Al-Qarara|Abasan al-Kabira|Abasan al-Saghira|Khuza\'a|Al-Fukhari|Al-Mawasi|Hamad City']
    ]),
    ps_rafah: bangun(PS_GAZA, 'Kegubernuran Rafah (Gerbang Selatan Gaza)', [
      ['ps_rfh_kota', 'Kota Rafah, Tal al-Sultan & Perbatasan Rafah', 31.2969, 34.2436, 'pesisir', 'Rafah City|Rafah Crossing|Tal al-Sultan|Al-Shaboura|Al-Brazil|Al-Nasser|Shokat as-Sufi|Yibna']
    ])
  };

  var PENDUDUK_PS = {
    ps_palestina: 495000, ps_ramallah: 370000, ps_jericho: 55000, ps_betlehem: 245000, ps_hebron: 820000,
    ps_nablus: 430000, ps_jenin: 355000, ps_tubas: 69000, ps_tulkarm: 205000, ps_qalqilya: 128000, ps_salfit: 85000,
    ps_gaza_utara: 440000, ps_gaza: 750000, ps_deiralbalah: 320000, ps_khanyunis: 440000, ps_rafah: 275000
  };
  var IBADAH_PS = {
    ps_qud_kota: ['Masjidil Aqsa (Al-Haram Al-Sharif)', 'Dome of the Rock'],
    ps_hbr_kota: ['Masjid Ibrahimi (Cave of Patriarchs) Hebron'],
    ps_gza_kota: ['Great Omari Mosque Gaza']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_PS, { luarNegeri: true, negara: 'ps', penduduk: PENDUDUK_PS }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('ps_tengah', 'Tepi Barat Tengah & Selatan (Al-Quds–Ramallah–Hebron)', DATA_TENGAH);
  daftar('ps_utara', 'Tepi Barat Utara (Nablus–Jenin–Tulkarm)', DATA_UTARA);
  daftar('ps_gaza_reg', 'Jalur Gaza (5 Kegubernuran)', DATA_GAZA);
})(typeof window !== 'undefined' ? window : this);
