/* uea.js — Peta Wilayah Uni Emirat Arab LENGKAP 7 Emirat (Abu Dhabi, Dubai, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah, Fujairah) -> Distrik/Kota -> Hayy/Desa.
   Menghubungkan Arab Saudi (Batha ↔ Al-Ghuwaifat) dan Oman (Al Ain ↔ Buraimi, Hatta, Khatmat Malaha ↔ Fujairah). Zona waktu GST (UTC+4). */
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

  var AE_PUSAT = 'UEA Selatan & Tengah (Abu Dhabi–Dubai–Sharjah)';
  var DATA_PUSAT = {
    ae_abudhabi: bangun(AE_PUSAT, 'Emirat Abu Dhabi (Ibu Kota & Al-Dhafra–Al Ain)', [
      ['ae_auh_kota', 'Abu Dhabi Island, Yas, Saadiyat & Corniche', 24.4539, 54.3773, 'kota', 'Abu Dhabi Corniche|Al-Maryah Island|Yas Island|Saadiyat Island|Al-Reem Island|Mussafah|Khalifa City|Sheikh Zayed Grand Mosque|Al-Bateen|Al-Mushrif|Al-Khalidiyah|Mohammed Bin Zayed City|Al-Shahama|Bani Yas'],
      ['ae_auh_dhafra', 'Al-Dhafra, Ruwais, Liwa & Al-Ghuwaifat (↔ Batha Saudi)', 24.1325, 51.5925, 'mulus', 'Al-Ghuwaifat Border (↔ Batha Arab Saudi)|As-Sila|Ruwais|Al-Mirfa|Madinat Zayed|Liwa Oasis (Moreeb Dune)|Ghayathi|Delma Island|Sir Bani Yas Island|Mezaira\'a|Habshan'],
      ['ae_auh_alain', 'Al Ain Oasis & Jebel Hafeet (↔ Buraimi Oman)', 24.1302, 55.8023, 'mulus', 'Al Ain Oasis|Al-Jahili Fort|Jebel Hafeet|Green Mubazzarah|Khatm Al-Shiklah Border (↔ Oman)|Sweihan|Al-Hili|Al-Qattara|Al-Wagan|Al-Faqa|Al-Maqam|Al-Yaher']
    ]),
    ae_dubai: bangun(AE_PUSAT, 'Emirat Dubai (Downtown–Marina–Jebel Ali–Hatta)', [
      ['ae_dxb_kota', 'Downtown Dubai, Deira, Bur Dubai & Marina', 25.2048, 55.2708, 'kota', 'Downtown Dubai (Burj Khalifa)|Deira Gold Souq|Bur Dubai|Al-Fahidi|Jumeirah|Dubai Marina|Palm Jumeirah|Business Bay|Al-Barsha|Al-Karama|Satwa|Mirdif|Al-Quoz|Dubai Creek Harbour|International City'],
      ['ae_dxb_jebelali', 'Jebel Ali Port, Expo City & Hatta Mountain Gate', 24.9857, 55.0273, 'kota', 'Jebel Ali Port|Dubai South (DWC)|Expo City Dubai|Al-Qudra|Hatta Heritage Village|Hatta Border (↔ Oman)|Dubai Investment Park|Jumeirah Village Circle|Arabian Ranches|Al-Lisaili|Lahbab|Margham']
    ]),
    ae_sharjah: bangun(AE_PUSAT, 'Emirat Sharjah (Sharjah–Al-Dhaid–Khorfakkan)', [
      ['ae_shj_kota', 'Sharjah Corniche, University City & Al-Majaz', 25.3463, 55.4209, 'kota', 'Al-Majaz Waterfront|Heart of Sharjah|Al-Qasba|University City|Al-Nahda Sharjah|Al-Khan|Muwaileh|Al-Taawun|Al-Hamriyah|Al-Dhaid|Mleiha|Al-Madam'],
      ['ae_shj_timur', 'Khorfakkan, Kalba & Dibba Al-Hisn (Pesisir Timur)', 25.3313, 56.3419, 'pesisir', 'Khorfakkan Beach|Khorfakkan Amphitheatre|Al-Rabi Tower|Kalba Corniche|Kalba Mangrove|Dibba Al-Hisn|Wadi Shees|Nahwa Enclave']
    ])
  };

  var AE_UTARA = 'UEA Utara & Pesisir Timur (Ajman–UAQ–RAK–Fujairah)';
  var DATA_UTARA = {
    ae_ajman: bangun(AE_UTARA, 'Emirat Ajman (Ajman–Masfout–Manama)', [
      ['ae_ajm_kota', 'Ajman Corniche, Al-Zorah & Masfout', 25.4052, 55.5136, 'pesisir', 'Ajman Corniche|Al-Zorah Mangrove|Ajman Museum|Al-Nuaimiya|Al-Rashidiya|Al-Jurf|Al-Hamidiya|Al-Helio|Masfout Enclave|Al-Manama Ajman']
    ]),
    ae_uaq: bangun(AE_UTARA, 'Emirat Umm Al Quwain (UAQ–Falaj Al Mualla)', [
      ['ae_uaq_kota', 'Umm Al Quwain Marina, Al-Siniyah & Dreamland', 25.5647, 55.5552, 'pesisir', 'UAQ Corniche|Old Town UAQ|Al-Siniyah Island|Falaj Al Mualla|Al-Salamah|Al-Raas|Al-Humrah|Al-Ramlah|Al-Rashidiya UAQ|Biatah']
    ]),
    ae_rak: bangun(AE_UTARA, 'Emirat Ras Al Khaimah (RAK–Jebel Jais ↔ Musandam)', [
      ['ae_rak_kota', 'Ras Al Khaimah City, Al-Hamra & Jebel Jais', 25.7895, 55.9432, 'gunung', 'Al-Hamra Village|Al-Marjan Island|Dhayah Fort|Jebel Jais Peak|Al-Rams|Al-Darah Border (↔ Khasab Oman)|Al-Nakheel|Jazirat Al-Hamra|Sha\'am|Digdaga|Khatt Hot Springs|Masafi RAK']
    ]),
    ae_fujairah: bangun(AE_UTARA, 'Emirat Fujairah (Pelabuhan Teluk Oman ↔ Shinas)', [
      ['ae_fuj_kota', 'Fujairah Port, Al-Badiyah & Dibba Al-Fujairah', 25.1288, 56.3265, 'pesisir', 'Fujairah Port|Fujairah Fort|Sheikh Zayed Mosque Fujairah|Al-Badiyah Mosque|Dibba Al-Fujairah|Khatmat Malaha (↔ Oman)|Al-Aqah Beach|Qidfa|Mirbah|Al-Hayl Castle|Masafi Fujairah|Wadi Wurayah']
    ])
  };

  var PENDUDUK_AE = {
    ae_abudhabi: 3800000, ae_dubai: 3650000, ae_sharjah: 1850000,
    ae_ajman: 550000, ae_uaq: 95000, ae_rak: 420000, ae_fujairah: 320000
  };
  var IBADAH_AE = {
    ae_auh_kota: ['Sheikh Zayed Grand Mosque Abu Dhabi'],
    ae_dxb_kota: ['Jumeirah Mosque Dubai', 'Grand Bur Dubai Masjid'],
    ae_shj_kota: ['Al-Noor Mosque Sharjah', 'Sharjah Mosque'],
    ae_fuj_kota: ['Sheikh Zayed Mosque Fujairah', 'Al-Badiyah Mosque (Masjid Tertua UEA)']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_AE, { luarNegeri: true, negara: 'ae', penduduk: PENDUDUK_AE }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('ae_pusat', 'UEA Selatan & Tengah (Abu Dhabi–Dubai–Sharjah)', DATA_PUSAT);
  daftar('ae_utara_emirat', 'UEA Utara & Timur (Ajman–UAQ–RAK–Fujairah)', DATA_UTARA);
})(typeof window !== 'undefined' ? window : this);
