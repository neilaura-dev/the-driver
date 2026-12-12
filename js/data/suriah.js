/* suriah.js — Peta Wilayah Suriah (Syam) LENGKAP 14 Kegubernuran (Muhafazah): Damaskus, Rif Dimashq, Quneitra, Daraa, As-Suwayda, Homs, Hama, Tartus, Latakia, Idlib, Aleppo, Raqqa, Deir ez-Zor, Al-Hasakah.
   Menghubungkan Yordania (Nasib ↔ Jaber), Lebanon (Jdeidet Yabous ↔ Masnaa), Irak (Al-Bukamal ↔ Al-Qaim), dan Turki (Bab al-Hawa/Gaziantep). Zona waktu EET (UTC+2/3). */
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

  var SY_SEL = 'Suriah Selatan (Damaskus–Daraa–Suwayda)';
  var DATA_SEL = {
    sy_damaskus: bangun(SY_SEL, 'Kegubernuran Damaskus (Ibu Kota · Masjid Umayyah)', [
      ['sy_dam_kota', 'Old City Damascus, Bab Touma, Al-Midan & Mezzeh', 33.5138, 36.2765, 'kota', 'Umayyad Mosque|Al-Hamidiyah Souq|Bab Touma|Jabal Qasiyun|Sayyidah Zaynab|Al-Midan|Al-Mezzeh|Kafr Sousa|Barzeh|Al-Salihiyah|Malki|Abu Rummaneh']
    ]),
    sy_rifdimashq: bangun(SY_SEL, 'Rif Dimashq (Jdeidet Yabous ↔ Lebanon & Maaloula)', [
      ['sy_rif_kota', 'Douma, Zabadani, Maaloula, Yabrud & Jdeidet Yabous', 33.6500, 36.1500, 'bukit', 'Jdeidet Yabous Border (↔ Masnaa Lebanon)|Zabadani|Maaloula|Douma|Sednaya|Darayya|Jaramana|Al-Tall|Yabrud|Al-Nabek|Qatana|Bloudan']
    ]),
    sy_daraa: bangun(SY_SEL, 'Kegubernuran Daraa (Pos Nasib ↔ Jaber Yordania)', [
      ['sy_dar_kota', 'Daraa, Bosra UNESCO, Nawa & Pos Nasib', 32.6189, 36.1021, 'mulus', 'Daraa|Nasib Border (↔ Jaber Yordania)|Bosra Roman Theatre (UNESCO)|Izra|Nawa|Al-Sanamayn|Tafas|Jasim|Da\'el|Khirbet Ghazaleh']
    ]),
    sy_suwayda: bangun(SY_SEL, 'Kegubernuran As-Suwayda', [
      ['sy_suw_kota', 'As-Suwayda, Shahba, Salkhad & Qanawat', 32.7090, 36.5695, 'gunung', 'As-Suwayda|Shahba|Salkhad|Qanawat|Al-Qurayya|Shaqqa|Al-Mazraa|Al-Kafr|Mushannaf']
    ]),
    sy_quneitra: bangun(SY_SEL, 'Kegubernuran Quneitra', [
      ['sy_qun_kota', 'Quneitra, Khan Arnabah & Madinat al-Baath', 33.1258, 35.8247, 'gunung', 'Quneitra|Khan Arnabah|Hadar|Madinat al-Baath|Jubata al-Khashab|Al-Rafid|Majdal Shams View']
    ])
  };

  var SY_TENGAH = 'Suriah Tengah & Pesisir Mediterania (Homs–Hama–Latakia–Tartus)';
  var DATA_TENGAH = {
    sy_homs: bangun(SY_TENGAH, 'Kegubernuran Homs (Palmyra & Al-Tanf)', [
      ['sy_hms_kota', 'Homs, Krak des Chevaliers, Qusayr & Palmyra', 34.7324, 36.7137, 'mulus', 'Khalid ibn al-Walid Mosque Homs|Krak des Chevaliers (UNESCO)|Palmyra (Tadmur)|Al-Tanf|Al-Qusayr|Al-Rastan|Talkalakh|Al-Qaryatayn|Al-Mukharrim|Shin']
    ]),
    sy_hama: bangun(SY_TENGAH, 'Kegubernuran Hama (Kincir Air Norias)', [
      ['sy_hma_kota', 'Hama, Masyaf, Suqaylabiyah & Salamiyah', 35.1318, 36.7578, 'mulus', 'Norias of Hama|Masyaf Castle|Apamea|Salamiyah|Al-Suqaylabiyah|Mahardah|Kafr Zita|Suran|Taybat al-Imam|Wadi al-Uyun']
    ]),
    sy_tartus: bangun(SY_TENGAH, 'Kegubernuran Tartus (Pelabuhan Mediterania)', [
      ['sy_trt_kota', 'Tartus Port, Arwad Island, Baniyas & Safita', 34.8890, 35.8866, 'pesisir', 'Tartus Port|Arwad Island|Safita|Baniyas|Duraykish|Al-Shaykh Badr|Mashta al-Helu|Amrit|Al-Hamidiyah']
    ]),
    sy_latakia: bangun(SY_TENGAH, 'Kegubernuran Latakia (Pelabuhan & Slunfeh)', [
      ['sy_ltk_kota', 'Latakia Port, Jableh, Qardaha & Kasab (↔ Turki)', 35.5317, 35.7901, 'pesisir', 'Latakia Port|Ugarit Ruins|Jableh|Slunfeh|Kasab Border (↔ Hatay Turki)|Qardaha|Al-Haffah|Saladin Castle|Ras al-Basit|Mashqita']
    ])
  };

  var SY_UTARA = 'Suriah Utara & Timur (Aleppo–Idlib–Raqqa–Efrat)';
  var DATA_UTARA = {
    sy_aleppo: bangun(SY_UTARA, 'Kegubernuran Aleppo (Benteng Aleppo ↔ Gaziantep)', [
      ['sy_alp_kota', 'Aleppo Citadel, Al-Madina Souq, Al-Bab & Azaz', 36.2021, 37.1343, 'kota', 'Aleppo Citadel (UNESCO)|Great Mosque of Aleppo|Al-Madina Souq|Bab al-Salameh (↔ Turki)|Manbij|Al-Bab|Azaz|Afrin|Al-Safira|Jarabulus|Kobani (Ayn al-Arab)']
    ]),
    sy_idlib: bangun(SY_UTARA, 'Kegubernuran Idlib (Pos Bab al-Hawa ↔ Turki)', [
      ['sy_idl_kota', 'Idlib, Maarat al-Numan, Ariha & Bab al-Hawa', 35.9306, 36.6339, 'bukit', 'Idlib|Bab al-Hawa Border (↔ Cilvegözü Turki)|Ebla Ruins|Jisr al-Shughur|Maarat al-Numan|Ariha|Saraqib|Harem|Sarmada|Darkush']
    ]),
    sy_raqqa: bangun(SY_UTARA, 'Kegubernuran Raqqa (Sungai Efrat)', [
      ['sy_raq_kota', 'Raqqa, Tabqa Dam & Tell Abyad', 35.9500, 39.0167, 'mulus', 'Raqqa Euphrates|Tabqa Dam (Al-Thawrah)|Qal\'at Ja\'bar|Tell Abyad|Suluk|Maadan|Al-Mansurah|Resafa']
    ]),
    sy_deirezzor: bangun(SY_UTARA, 'Kegubernuran Deir ez-Zor (Al-Bukamal ↔ Al-Qaim Irak)', [
      ['sy_dez_kota', 'Deir ez-Zor, Al-Mayadin & Al-Bukamal', 35.3359, 40.1408, 'tanah', 'Deir ez-Zor|Al-Mayadin|Al-Bukamal Border (↔ Al-Qaim Irak)|Al-Asharah|Hajin|Al-Busayrah|Dura-Europos|Mari Ancient Ruins']
    ]),
    sy_hasakah: bangun(SY_UTARA, 'Kegubernuran Al-Hasakah (Qamishli)', [
      ['sy_hsk_kota', 'Al-Hasakah, Qamishli, Amuda & Ras al-Ayn', 36.5000, 40.7500, 'mulus', 'Al-Hasakah|Qamishli|Al-Malikiyah (Derik)|Ras al-Ayn|Amuda|Al-Qahtaniyah|Al-Shaddadah|Tell Tamr|Al-Ya\'rubiyah']
    ])
  };

  var PENDUDUK_SY = {
    sy_damaskus: 2580000, sy_rifdimashq: 3350000, sy_daraa: 1120000, sy_suwayda: 420000, sy_quneitra: 110000,
    sy_homs: 1850000, sy_hama: 2150000, sy_tartus: 980000, sy_latakia: 1280000,
    sy_aleppo: 4150000, sy_idlib: 2850000, sy_raqqa: 960000, sy_deirezzor: 1250000, sy_hasakah: 1580000
  };
  var IBADAH_SY = {
    sy_dam_kota: ['Umayyad Mosque Damascus', 'Sayyidah Zaynab Mosque'],
    sy_hms_kota: ['Khalid ibn al-Walid Mosque Homs'],
    sy_alp_kota: ['Great Mosque of Aleppo']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_SY, { luarNegeri: true, negara: 'sy', penduduk: PENDUDUK_SY }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('sy_selatan', 'Suriah Selatan (Damaskus–Daraa–Suwayda)', DATA_SEL);
  daftar('sy_tengah', 'Suriah Tengah & Pesisir (Homs–Hama–Latakia–Tartus)', DATA_TENGAH);
  daftar('sy_utara', 'Suriah Utara & Efrat (Aleppo–Idlib–Raqqa–Deir ez-Zor)', DATA_UTARA);
})(typeof window !== 'undefined' ? window : this);
