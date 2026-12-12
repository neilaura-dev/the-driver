/* irak.js — Peta Wilayah Republik Irak LENGKAP 18 Kegubernuran (Muhafazah):
   Basra, Maysan, Dhi Qar, Al-Muthanna, Wasit, Al-Najaf, Al-Qadisiyyah, Karbala, Babil, Baghdad, Diyala, Salahuddin, Kirkuk, Nineveh (Mosul), Erbil, Sulaymaniyah, Duhok, Al-Anbar.
   Menghubungkan Iran (Shalamcheh, Chazabeh, Mehran, Khosravi), Kuwait (Safwan ↔ Abdali), Arab Saudi (Jadidat Arar), Yordania (Trebil ↔ Al-Karamah), Suriah (Al-Qaim ↔ Al-Bukamal), dan Turki (Ibrahim Khalil). Zona waktu AST (UTC+3). */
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

  /* === 1. IRAK SELATAN (5 Kegubernuran) === */
  var IQ_S = 'Irak Selatan (Basra–Maysan–Dhi Qar–Muthanna–Wasit)';
  var IRAK_SELATAN = {
    iq_basra: bangun(IQ_S, 'Kegubernuran Basra (Shalamcheh ↔ Iran & Safwan ↔ Kuwait)', [
      ['iq_bsr_kota', 'Basra City, Shatt al-Arab, Zubair & Shalamcheh', 30.5085, 47.7804, 'kota', 'Ashar Basra|Corniche Shatt al-Arab|Umm Qasr Port|Shalamcheh Gate (↔ Khorramshahr Iran)|Safwan Border (↔ Abdali Kuwait)|Al-Zubair|Al-Faw Peninsula|Abu Al-Khaseeb|Al-Qurnah|Al-Madinah Basra|Khor Al-Zubair']
    ]),
    iq_maysan: bangun(IQ_S, 'Kegubernuran Maysan (Amarah–Chazabeh ↔ Iran)', [
      ['iq_mys_amarah', 'Amarah, Al-Majar, Ali Al-Gharbi & Pos Chazabeh', 31.8356, 47.1449, 'mulus', 'Amarah|Al-Majar Al-Kabir|Qalat Saleh|Al-Shayb Border (↔ Chazabeh Iran)|Ali Al-Gharbi|Al-Kahla|Al-Maymouna|Kumait|Al-Uzayr']
    ]),
    iq_wasit: bangun(IQ_S, 'Kegubernuran Wasit (Kut–Zurbatiyah ↔ Mehran Iran)', [
      ['iq_wst_kota', 'Kut Barrage, Al-Numaniyah, Suwaira & Zurbatiyah', 32.5128, 45.8182, 'mulus', 'Kut Barrage|Al-Numaniyah|Badra|Zurbatiyah Border (↔ Mehran Iran)|Al-Suwaira|Al-Hai|Al-Aziziyah|Jassan|Al-Muwaffaqiyah']
    ]),
    iq_dhiqar: bangun(IQ_S, 'Kegubernuran Dhi Qar (Nasiriyah–Ziggurat Ur)', [
      ['iq_dqr_nas', 'Nasiriyah, Ziggurat of Ur, Shatrah & Chibayish', 31.0439, 46.2573, 'mulus', 'Nasiriyah|Ziggurat of Ur|Shatrah|Al-Chibayish Marshes|Suq al-Shuyukh|Al-Rifai|Al-Gharraf|Qalat Sukkar|Al-Batha']
    ]),
    iq_muthanna: bangun(IQ_S, 'Kegubernuran Al-Muthanna (Samawah–Uruk)', [
      ['iq_mth_kota', 'Samawah, Rumaitha, Khidir & Gurun Salman', 31.3320, 45.2944, 'tanah', 'Samawah|Al-Warka (Uruk)|Al-Rumaitha|Al-Salman Desert|Al-Khidir|Al-Warka Oasis|Sawa Lake|Al-Majd']
    ])
  };

  /* === 2. EUFRAT TENGAH (4 Kegubernuran) === */
  var IQ_E = 'Eufrat Tengah (Najaf–Karbala–Babil–Qadisiyyah)';
  var IRAK_EUFRAT = {
    iq_najaf: bangun(IQ_E, 'Kegubernuran Al-Najaf (Najaf–Kufa–Jalur Arar)', [
      ['iq_njf_kota', 'Old City Najaf, Kufa, Manathera & Al-Mishkhab', 31.9996, 44.3267, 'kota', 'Imam Ali Shrine Najaf|Masjid Al-Kufa|Al-Hira|Al-Shabaka|Al-Mishkhab|Al-Manathera|Al-Abbasiya|Wadi-us-Salaam|Bahr al-Najaf']
    ]),
    iq_qadisiyah: bangun(IQ_E, 'Kegubernuran Al-Qadisiyyah (Diwaniyah–Nippur)', [
      ['iq_qds_kota', 'Al-Diwaniyah, Afak, Shamiya & Nippur', 31.9879, 44.9255, 'mulus', 'Al-Diwaniyah|Afak|Nippur Ruins|Al-Hamzah|Al-Shamiya|Ghammas|Al-Daghara|Al-Saniyah|Al-Shanafiyah']
    ]),
    iq_karbala: bangun(IQ_E, 'Kegubernuran Karbala (Karbala–Ukhaidir)', [
      ['iq_krb_kota', 'Karbala, Al-Hindiya, Ain Al-Tamur & Ukhaidir', 32.6160, 44.0249, 'kota', 'Imam Husayn Shrine Karbala|Al-Abbas Shrine|Al-Hindiya|Ukhaidir Fortress|Ain Al-Tamur|Al-Hurr|Al-Jadwal Al-Gharbi|Al-Khairat|Lake Razaza']
    ]),
    iq_babil: bangun(IQ_E, 'Kegubernuran Babil (Hillah–Babilon Kuno)', [
      ['iq_bbl_kota', 'Hillah, Babylon Ruins, Musayyib & Hashimiyah', 32.4722, 44.4222, 'mulus', 'Hillah|Babylon Ancient Ruins (UNESCO)|Al-Musayyib|Borsippa|Al-Mahawil|Al-Hashimiyah|Iskandariya|Al-Qasim|Al-Kifl']
    ])
  };

  /* === 3. IRAK TENGAH (3 Kegubernuran) === */
  var IQ_M = 'Irak Tengah (Baghdad–Diyala–Salahuddin)';
  var IRAK_TENGAH = {
    iq_baghdad: bangun(IQ_M, 'Kegubernuran Baghdad (Ibu Kota Irak)', [
      ['iq_bgw_kota', 'Baghdad Karkh, Rusafa, Kadhimiya & Adhamiya', 33.3152, 44.3661, 'kota', 'Al-Mansour|Karrada|Al-Kadhimiya Mosque|Abu Hanifa Adhamiya|Abdul Qadir Gilani Shrine|Al-Rasheed Street|Al-Mutanabbi Street|Sadr City|Al-Dora|Abu Ghraib|Al-Mahmudiyah|Al-Mada\'in (Ctesiphon)|Taji']
    ]),
    iq_diyala: bangun(IQ_M, 'Kegubernuran Diyala (Baqubah–Khanaqin ↔ Khosravi Iran)', [
      ['iq_dyl_kota', 'Baqubah, Muqdadiyah, Khalis & Pos Muntheriya', 33.7540, 44.6052, 'mulus', 'Baqubah|Muqdadiyah|Khanaqin|Al-Muntheriya Border (↔ Khosravi Iran)|Al-Khalis|Balad Ruz|Kifri|Jalawla|Mandali|Hibhib']
    ]),
    iq_salahuddin: bangun(IQ_M, 'Kegubernuran Salahuddin (Tikrit–Samarra Al-Malwiya)', [
      ['iq_sld_kota', 'Tikrit, Samarra (Menara Malwiya), Balad & Baiji', 34.6050, 43.6780, 'mulus', 'Great Mosque of Samarra (Al-Malwiya UNESCO)|Tikrit|Balad|Baiji|Dujail|Al-Shirqat (Ashur UNESCO)|Tuz Khurmatu|Al-Daur|Yathrib']
    ])
  };

  /* === 4. IRAK UTARA & KURDISTAN (5 Kegubernuran) === */
  var IQ_U = 'Irak Utara & Kurdistan (Kirkuk–Mosul–Erbil–Sulaymaniyah–Duhok)';
  var IRAK_UTARA = {
    iq_kirkuk: bangun(IQ_U, 'Kegubernuran Kirkuk (Benteng Kirkuk)', [
      ['iq_krk_kota', 'Kirkuk Citadel, Baba Gurgur, Daquq & Hawija', 35.4681, 44.3922, 'mulus', 'Kirkuk Citadel|Baba Gurgur|Al-Hawija|Daquq|Dibis|Altun Kupri|Taza Khurmatu|Riyadh Kirkuk|Laylan']
    ]),
    iq_mosul: bangun(IQ_U, 'Kegubernuran Nineveh (Mosul–Hatra–Sinjar)', [
      ['iq_msl_kota', 'Mosul Corniche, Masjid Al-Nuri, Hatra & Tal Afar', 36.3400, 43.1300, 'mulus', 'Great Mosque of al-Nuri Mosul|Nineveh Ruins|Hatra (UNESCO)|Tal Afar|Sinjar|Bakhdida (Qaraqosh)|Alqosh|Bartella|Nimrud|Qayyarah']
    ]),
    iq_erbil: bangun(IQ_U, 'Kegubernuran Erbil (Ibu Kota Kurdistan)', [
      ['iq_ebl_kota', 'Erbil Citadel, Ankawa, Shaqlawa & Soran', 36.1911, 44.0092, 'bukit', 'Erbil Citadel (UNESCO)|Ankawa|Shaqlawa|Rawandiz Hamilton Road|Soran|Koya (Koysinjaq)|Makhmur|Choman (Haji Omran ↔ Iran)|Mergasor|Salahaddin Resort']
    ]),
    iq_sulaymaniyah: bangun(IQ_U, 'Kegubernuran Sulaymaniyah (Sulaymaniyah–Halabja)', [
      ['iq_slm_kota', 'Sulaymaniyah, Danau Dukan, Ranya & Halabja', 35.5613, 45.4309, 'gunung', 'Sulaymaniyah|Lake Dukan|Halabja|Bashmakh Border (↔ Iran)|Ranya|Qaladiza|Chamchamal|Kalar|Darbandikhan|Penjwen|Dokan']
    ]),
    iq_duhok: bangun(IQ_U, 'Kegubernuran Duhok (Zakho Ibrahim Khalil ↔ Turki)', [
      ['iq_dhk_kota', 'Duhok, Amadiya, Akre & Pos Ibrahim Khalil', 36.8679, 42.9489, 'gunung', 'Duhok|Amadiya|Zakho Delal Bridge|Ibrahim Khalil Gate (↔ Habur Turki)|Akre|Semel|Shekhan (Lalish)|Bardarash|Sarsing|Gali Ali Beg']
    ])
  };

  /* === 5. IRAK BARAT (1 Kegubernuran) === */
  var IQ_W = 'Irak Barat (Al-Anbar · Gerbang Arab Saudi, Yordania & Suriah)';
  var IRAK_BARAT = {
    iq_anbar: bangun(IQ_W, 'Kegubernuran Al-Anbar (Ramadi–Arar–Trebil–Al-Qaim)', [
      ['iq_anb_ramadi', 'Fallujah, Ramadi, Hit & Haditha', 33.4271, 43.2954, 'mulus', 'Fallujah|Ramadi|Habbaniyah Lake|Hit|Haditha|Khaldiyah|Heet Springs|Amiriyat Fallujah|Al-Baghdadi|Anah|Rawa'],
      ['iq_anb_arar', 'Nukhaib & Pos Jadidat Arar (↔ Arab Saudi)', 31.3667, 41.4414, 'tanah', 'Nukhaib Desert Oasis|Jadidat Arar Border Terminal (↔ Arar Arab Saudi)|Al-Waleed South|Wadi Al-Ubayyid|Rahhaliyah'],
      ['iq_anb_trebil', 'Ar-Rutbah, Trebil (↔ Yordania) & Al-Qaim (↔ Suriah)', 33.0383, 40.2849, 'tanah', 'Ar-Rutbah|Trebil Border (↔ Al-Karamah Yordania)|Al-Qaim Border (↔ Al-Bukamal Suriah)|Al-Waleed Border (↔ Al-Tanf)|Akashat|Karabilah|Ubaydi']
    ])
  };

  var PENDUDUK_IQ = {
    iq_basra: 3350000, iq_maysan: 1260000, iq_wasit: 1580000, iq_dhiqar: 2380000, iq_muthanna: 920000,
    iq_najaf: 1690000, iq_qadisiyah: 1450000, iq_karbala: 1410000, iq_babil: 2350000,
    iq_baghdad: 9600000, iq_diyala: 1860000, iq_salahuddin: 1810000,
    iq_kirkuk: 1820000, iq_mosul: 4250000, iq_erbil: 2150000, iq_sulaymaniyah: 2450000, iq_duhok: 1480000,
    iq_anbar: 2050000
  };
  var IBADAH_IQ = {
    iq_njf_kota: ['Imam Ali Shrine Najaf', 'Great Mosque of Kufa'],
    iq_krb_kota: ['Imam Husayn Shrine Karbala', 'Al-Abbas Shrine'],
    iq_bgw_kota: ['Al-Kadhimiya Mosque', 'Abu Hanifa Mosque Adhamiya', 'Abdul Qadir Gilani Shrine'],
    iq_bsr_kota: ['Basra Great Mosque'],
    iq_sld_kota: ['Great Mosque of Samarra (Al-Malwiya)'],
    iq_msl_kota: ['Great Mosque of al-Nuri Mosul']
  };

  function daftarIq(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_IQ, { luarNegeri: true, negara: 'iq', penduduk: PENDUDUK_IQ }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftarIq('iq_selatan', 'Irak Selatan (Basra–Maysan–Wasit–Dhi Qar–Muthanna)', IRAK_SELATAN);
  daftarIq('iq_eufrat', 'Eufrat Tengah (Najaf–Karbala–Babil–Qadisiyyah)', IRAK_EUFRAT);
  daftarIq('iq_tengah', 'Irak Tengah (Baghdad–Diyala–Salahuddin)', IRAK_TENGAH);
  daftarIq('iq_utara', 'Irak Utara & Kurdistan (Kirkuk–Mosul–Erbil–Duhok)', IRAK_UTARA);
  daftarIq('iq_barat', 'Irak Barat (Al-Anbar–Arar–Trebil–Al-Qaim)', IRAK_BARAT);
})(typeof window !== 'undefined' ? window : this);
