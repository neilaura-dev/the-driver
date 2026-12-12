/* yaman.js — Peta Wilayah Republik Yaman LENGKAP 22 Kegubernuran (Muhafazah) dari Sa'dah & Sana'a hingga Aden, Hadhramaut Tarim, Al-Mahrah & Pulau Socotra.
   Menghubungkan Arab Saudi (Al-Tuwal ↔ Haradh, Al-Wadiah ↔ Hadhramaut) dan Oman (Sarfait ↔ Al-Mahrah). Zona waktu AST (UTC+3). */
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

  /* === 1. YAMAN UTARA & DATARAN TINGGI (8 Kegubernuran) === */
  var YE_UTARA = 'Yaman Utara & Dataran Tinggi (Sana\'a–Amran–Sa\'dah–Dhamar)';
  var DATA_UTARA = {
    ye_sanaa: bangun(YE_UTARA, 'Amanat Al Asimah (Kota Tua Sana\'a · Ibu Kota)', [
      ['ye_sah_kota', 'Old City Sana\'a, Al-Sabeen & Hadda', 15.3694, 44.1910, 'gunung', 'Bab Al-Yaman (Old Sana\'a UNESCO)|Al-Sabeen|Hadda|Shu\'aub|Ma\'in|Great Mosque of Sana\'a|Al-Tahrir|Azal|Al-Wahdah|Bani Al-Harith|As-Safiyah']
    ]),
    ye_sanaa_gov: bangun(YE_UTARA, 'Kegubernuran Sana\'a (Manakhah–Haraz)', [
      ['ye_sng_kota', 'Bani Matar, Manakhah (Haraz) & Arhab', 15.0714, 43.7442, 'gunung', 'Manakhah Haraz Mountains|Bani Matar|Jabal An-Nabi Shu\'ayb|Kawkaban|Arhab|Hamdan|Sanhan|Khawlan|Nihm|Al-Haymah']
    ]),
    ye_amran: bangun(YE_UTARA, 'Kegubernuran Amran (Shibam Kawkaban)', [
      ['ye_amr_kota', 'Amran, Khamir, Raydah & Thula', 15.6594, 43.9439, 'gunung', 'Amran Old Wall|Khamir|Raydah|Thula Historic Town|Habur|Harf Sufyan|Shaharah Bridge|Jabal Iyal Yazid|As-Sawd']
    ]),
    ye_sadah: bangun(YE_UTARA, 'Kegubernuran Sa\'dah', [
      ['ye_sad_kota', 'Sa\'dah, Razih, Baqim & Kitaf', 16.9402, 43.7639, 'gunung', 'Sa\'dah Old City|Al-Hadi Mosque|Razih|Baqim|Kitaf|Majz|Sahar|Haydan|Munabbih|Al-Dhaher']
    ]),
    ye_jawf: bangun(YE_UTARA, 'Kegubernuran Al Jawf', [
      ['ye_jwf_kota', 'Al-Hazm, Baraqish & Khabb wa ash Sha\'af', 16.1642, 44.7769, 'tanah', 'Al-Hazm|Baraqish Ancient Ruins|Al-Maton|Khabb|Al-Ghayl|Al-Maslub|Bart Al-Anan|Al-Matammah']
    ]),
    ye_mahwit: bangun(YE_UTARA, 'Kegubernuran Al Mahwit', [
      ['ye_mhw_kota', 'Al-Mahwit, At-Tawilah & Shibam Kawkaban', 15.4701, 43.5448, 'gunung', 'Al-Mahwit|At-Tawilah|Kawkaban|Shibam|Hufash|Milhan|Bani Sa\'d|Al-Khabt|Ar-Rujum']
    ]),
    ye_dhamar: bangun(YE_UTARA, 'Kegubernuran Dhamar', [
      ['ye_dhm_kota', 'Dhamar, Ma\'bar, Dawran & Utmah', 14.5426, 44.4051, 'gunung', 'Dhamar City|Ma\'bar|Dawran|Utmah Nature Reserve|Jahran|Al-Hada|Wusab Al-Ali|Wusab As-Safil|Maghrib Ans|Mayfa\'at Anss']
    ]),
    ye_raymah: bangun(YE_UTARA, 'Kegubernuran Raymah', [
      ['ye_rym_kota', 'Al-Jabin, Kusmah & Bilad At-Ta\'am', 14.6278, 43.7131, 'gunung', 'Al-Jabin|Kusmah|Bilad At-Ta\'am|Al-Salafiyah|Al-Ja\'fariyah|Mazhar|Kasma Highlands']
    ])
  };

  /* === 2. YAMAN BARAT & PESISIR LAUT MERAH (6 Kegubernuran) === */
  var YE_BARAT = 'Yaman Barat & Laut Merah (Hajjah–Hudaydah–Ibb–Taiz)';
  var DATA_BARAT = {
    ye_hajjah: bangun(YE_BARAT, 'Kegubernuran Hajjah (Pos Haradh ↔ Jazan Saudi)', [
      ['ye_hjj_kota', 'Hajjah, Haradh Border, Abs & Midi Port', 15.6919, 43.6029, 'bukit', 'Hajjah Fortress|Haradh Border (↔ Al-Tuwal Jazan Saudi)|Abs|Midi Port|Kushar|Al-Mahabishah|Kuhlan|Mustaba|Sharas|Aslam']
    ]),
    ye_hudaydah: bangun(YE_BARAT, 'Kegubernuran Al Hudaydah (Pelabuhan Laut Merah & Zabid)', [
      ['ye_hud_kota', 'Al-Hudaydah Port, Zabid & Bayt al-Faqih', 14.7979, 42.9545, 'pesisir', 'Al-Hudaydah Port|Zabid Historic Town (UNESCO)|Bayt al-Faqih|Bajil|Kamaran Island|Al-Khawkhah|Hays|Al-Luhayyah|Al-Mansuriyah|Al-Marawi\'ah|Ad-Durayhimi']
    ]),
    ye_ibb: bangun(YE_BARAT, 'Kegubernuran Ibb (Dataran Tinggi Hijau)', [
      ['ye_ibb_kota', 'Ibb, Jibla, Yarim & Al-Udayn', 13.9667, 44.1833, 'gunung', 'Old Ibb|Jibla Queen Arwa Mosque|Yarim|Al-Udayn|Ba\'dan|Dhi As-Sufal|Al-Qafr|An-Nadirah|As-Saddah|Al-Makhadir|Hubaysh']
    ]),
    ye_taiz: bangun(YE_BARAT, 'Kegubernuran Taiz (Taiz & Pelabuhan Mokha)', [
      ['ye_taz_kota', 'Taiz City, Al-Qahira & Mokha (Mocha Port)', 13.5795, 44.0209, 'gunung', 'Al-Qahira Castle Taiz|Jabal Sabir|Ashrafiya Mosque|Mokha (Mocha Coffee Port)|Bab al-Mandab|At-Turbah|Al-Ma\'afer|Dhubab|Mawza|Shara\'b|Al-Misrakh']
    ]),
    ye_albayda: bangun(YE_BARAT, 'Kegubernuran Al Bayda', [
      ['ye_byd_kota', 'Al-Bayda, Rada\'a & Mukayras', 13.9852, 45.5727, 'gunung', 'Al-Bayda|Rada\'a (Amiriya Madrasa)|Mukayras|Dhi Na\'im|As-Sawadiyah|Al-Quraishiyah|Al-Malagim|Nati\'|Maswarah']
    ]),
    ye_dhale: bangun(YE_BARAT, 'Kegubernuran Ad Dali\' / Dhale', [
      ['ye_dhl_kota', 'Ad-Dali\', Qa\'tabah, Damt & Jubn', 13.6957, 44.7314, 'gunung', 'Ad-Dali\'|Damt Hot Springs|Qa\'tabah|Jubn|Al-Azariq|Al-Husayn|Jahaf|Ash-Shu\'ayb']
    ])
  };

  /* === 3. YAMAN SELATAN, HADHRAMAUT & SOCOTRA (8 Kegubernuran) === */
  var YE_TIMUR = 'Yaman Selatan, Hadhramaut & Socotra (Aden–Tarim–Al-Mahrah)';
  var DATA_TIMUR = {
    ye_aden: bangun(YE_TIMUR, 'Kegubernuran Aden (Pelabuhan Samudra Hindia)', [
      ['ye_ade_kota', 'Crater Aden, Tawahi, Khormaksar & Little Aden', 12.7855, 45.0187, 'pesisir', 'Crater Aden|Aden Tanks (Cisterns)|Sira Fortress|Gold Mohur|Khormaksar|Little Aden Port|Al-Mualla|Sheikh Othman|Al-Mansura|Dar Sad|Al-Buraiqeh']
    ]),
    ye_lahij: bangun(YE_TIMUR, 'Kegubernuran Lahij', [
      ['ye_lah_kota', 'Al-Hawtah, Tuban, Tur al-Bahah & Yafa\'', 13.0567, 44.8819, 'tanah', 'Al-Hawtah|Tuban|Tur al-Bahah|Yafa\'|Al-Milah|Radfan|Habil Jabr|Al-Madaribah|Al-Qabbaytah']
    ]),
    ye_abyan: bangun(YE_TIMUR, 'Kegubernuran Abyan', [
      ['ye_aby_kota', 'Zinjibar, Ja\'ar, Shuqrah & Lawdar', 13.1287, 45.3807, 'pesisir', 'Zinjibar|Ja\'ar|Shuqrah|Lawdar|Ahwar|Mudiyah|Al-Mahfad|Khanfar|Sarar']
    ]),
    ye_marib: bangun(YE_TIMUR, 'Kegubernuran Ma\'rib (Bendungan Kuno Saba)', [
      ['ye_mrb_kota', 'Ma\'rib City, Bendungan Saba & Kuil Ratu Balqis', 15.4622, 45.3258, 'tanah', 'Ma\'rib Great Dam|Awam Temple (Mahram Bilqis)|Old Ma\'rib|Sirwah|Harib|Al-Jubah|Raghwan|Majzar|Bidbadah']
    ]),
    ye_shabwah: bangun(YE_TIMUR, 'Kegubernuran Shabwah', [
      ['ye_shb_kota', 'Ataq, Azzan, Bir Ali & Bayhan', 14.5377, 46.8319, 'tanah', 'Ataq|Azzan|Bir Ali (Qana\' Ancient Port)|Bayhan|Nisab|Habban|Mayfa\'ah|Rudum|Arma|Jardan']
    ]),
    ye_hadhramaut: bangun(YE_TIMUR, 'Kegubernuran Hadhramaut (Tarim–Seiyun–Mukalla–Al-Wadiah)', [
      ['ye_hdr_tarim', 'Tarim (Kota Seribu Wali), Seiyun, Shibam & Al-Wadiah', 15.9442, 48.7872, 'tanah', 'Tarim (Dar al-Mustafa & Masjid Al-Muhdhar)|Seiyun Palace|Shibam Hadhramaut (UNESCO)|Al-Qatn|Al-Wadiah Border (↔ Sharurah Arab Saudi)|Sah|Al-Abar|Zamakh|Huraidah|Wadi Amd'],
      ['ye_hdr_mukalla', 'Al-Mukalla, Ash-Shihr & Wadi Do\'an', 14.5425, 49.1242, 'pesisir', 'Al-Mukalla Corniche|Al-Ghwayzi Fort|Ash-Shihr|Wadi Do\'an (Hajarayn)|Broom|Ghayl Ba Wazir|Ad-Dis Ash-Sharqiyah|Ar-Raydah|Qusay\'ar|Fuwwah']
    ]),
    ye_mahrah: bangun(YE_TIMUR, 'Kegubernuran Al Mahrah (Al-Ghaydah ↔ Sarfait Oman)', [
      ['ye_mhr_kota', 'Al-Ghaydah, Hawf, Qishn & Pos Sarfait (↔ Oman)', 16.2079, 52.1760, 'pesisir', 'Al-Ghaydah|Hawf Cloud Forest|Shihan|Qishn|Sarfait / Al-Mazyunah Border (↔ Dhofar Oman)|Sayhut|Haswayn|Man\'ar|Hat|Nishtun Port']
    ]),
    ye_socotra: bangun(YE_TIMUR, 'Kegubernuran Kepulauan Socotra (Samudra Hindia)', [
      ['ye_sct_hadibu', 'Hadibu, Qalansiyah & Hutan Pohon Darah Naga', 12.6486, 54.0193, 'pesisir', 'Hadibu|Qalansiyah Lagoon|Detwah|Dixam Plateau (Dragon\'s Blood Forest)|Hoq Cave|Socotra Port|Aomak Beach|Arher Dunes|Abd al-Kuri Island|Samhah Island', 1]
    ])
  };

  var PENDUDUK_YE = {
    ye_sanaa: 3290000, ye_sanaa_gov: 1560000, ye_amran: 1210000, ye_sadah: 1120000, ye_jawf: 620000, ye_mahwit: 780000, ye_dhamar: 2150000, ye_raymah: 610000,
    ye_hajjah: 2510000, ye_hudaydah: 3580000, ye_ibb: 3120000, ye_taiz: 3450000, ye_albayda: 820000, ye_dhale: 760000,
    ye_aden: 1080000, ye_lahij: 1050000, ye_abyan: 640000, ye_marib: 490000, ye_shabwah: 710000, ye_hadhramaut: 1680000, ye_mahrah: 185000, ye_socotra: 68000
  };
  var IBADAH_YE = {
    ye_sah_kota: ['Great Mosque of Sana\'a', 'Al-Saleh Mosque'],
    ye_hdr_tarim: ['Al-Muhdhar Mosque Tarim', 'Dar al-Mustafa Tarim'],
    ye_ibb_kota: ['Queen Arwa Mosque Jibla'],
    ye_ade_kota: ['Aidarus Mosque Crater Aden']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_YE, { luarNegeri: true, negara: 'ye', penduduk: PENDUDUK_YE }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('ye_utara', 'Yaman Utara & Dataran Tinggi (Sana\'a–Amran–Dhamar)', DATA_UTARA);
  daftar('ye_barat', 'Yaman Barat & Laut Merah (Hajjah–Hudaydah–Taiz)', DATA_BARAT);
  daftar('ye_timur', 'Yaman Selatan, Hadhramaut & Socotra (Aden–Tarim–Mahrah)', DATA_TIMUR);
})(typeof window !== 'undefined' ? window : this);
