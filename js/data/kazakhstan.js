/* kazakhstan.js — Peta Wilayah Kazakhstan LENGKAP 20 Wilayah Tingkat Satu (17 Oblast + 3 Kota Republik: Astana, Almaty, Shymkent).
   Menghubungkan Xinjiang Tiongkok (Khorgos), Kirgizstan (Korday), Uzbekistan (Chernyaevka), dan Rusia (Petropavl ↔ Omsk). Zona waktu UTC+5. */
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

  /* === 1. KAZAKHSTAN UTARA & TENGAH (6 Wilayah) === */
  var KZ_UTARA = 'Kazakhstan Utara & Tengah (Astana–Karaganda–Petropavl)';
  var DATA_UTARA = {
    kz_astana: bangun(KZ_UTARA, 'Astana (Ibu Kota Kazakhstan)', [
      ['kz_nqz_kota', 'Esil, Almaty District, Saryarka & Baiterek', 51.1694, 71.4491, 'kota', 'Baiterek Tower|Khan Shatyr|Hazrat Sultan Mosque|Nur-Astana Mosque|EXPO Sphere|Astana Grand Mosque|Esil District|Saryarka District|Baikonyr District|Nura District|Kosshy|Koyanbay']
    ]),
    kz_akmola: bangun(KZ_UTARA, 'Oblast Akmola (Kokshetau–Burabay)', [
      ['kz_akm_kota', 'Kokshetau, Shchuchinsk, Atbasar & Burabay', 53.2833, 69.3833, 'gunung', 'Kokshetau|Burabay National Park|Lake Borovoe|Atbasar|Shchuchinsk|Stepnogorsk|Makinsk|Akkol|Ereymentau|Esil Akmola|Shortandy']
    ]),
    kz_karaganda: bangun(KZ_UTARA, 'Oblast Karaganda', [
      ['kz_krg_kota', 'Karaganda, Temirtau, Shakhtinsk & Balkhash', 49.8047, 73.1094, 'kota', 'Karaganda Central|Temirtau|Lake Balkhash|Saran|Shakhtinsk|Abay Karaganda|Priozersk|Karkaraly|Osakarovka|Bukhar-Zhyrau']
    ]),
    kz_ulytau: bangun(KZ_UTARA, 'Oblast Ulytau (Zhezkazgan)', [
      ['kz_uly_kota', 'Zhezkazgan, Satpayev & Karazhal', 47.7833, 67.7667, 'tanah', 'Zhezkazgan|Satpayev|Ulytau Mountains|Joshi Khan Mausoleum|Karazhal|Zhanaarka|Karsakpay|Zhezdy']
    ]),
    kz_kostanay: bangun(KZ_UTARA, 'Oblast Kostanay', [
      ['kz_kst_kota', 'Kostanay, Rudny, Tobyl & Arkalyk', 53.2144, 63.6246, 'mulus', 'Kostanay|Rudny|Lisakovsk|Arkalyk|Tobyl|Zhitikara|Auliekol|Fedorovka|Borovskoye|Amangeldi']
    ]),
    kz_petropavl: bangun(KZ_UTARA, 'Kazakhstan Utara (Petropavl ↔ Omsk Rusia)', [
      ['kz_ptr_kota', 'Petropavl, Taiynsha & Pos Perbatasan Rusia', 54.8667, 69.1500, 'mulus', 'Petropavl|Ishim River|Karakoga Border (↔ Omsk Siberia Rusia)|Taiynsha|Bulayevo|Mamlyutka|Sergeyevka|Bishkul|Novoishimskoye']
    ])
  };

  /* === 2. KAZAKHSTAN TIMUR (3 Wilayah) === */
  var KZ_TIMUR = 'Kazakhstan Timur (Pavlodar–Semey–Oskemen)';
  var DATA_TIMUR = {
    kz_pavlodar: bangun(KZ_TIMUR, 'Oblast Pavlodar (Ekibastuz–Irtysh)', [
      ['kz_pvl_kota', 'Pavlodar, Ekibastuz, Aksu & Bayanaul', 52.2873, 76.9674, 'mulus', 'Pavlodar Irtysh River|Ekibastuz|Aksu|Bayanaul|Shcherbakty|Irtyshsk|Zheleznka|Aktogay Pavlodar|Maykaiyn']
    ]),
    kz_abai: bangun(KZ_TIMUR, 'Oblast Abai (Semey)', [
      ['kz_aba_kota', 'Semey (Semipalatinsk), Kurchatov & Ayagoz', 50.4111, 80.2275, 'tanah', 'Semey Suspension Bridge|Abai Museum|Ayagoz|Kurchatov|Charsk|Urdzhar|Makanchi|Karaul|Kokpekty|Aksuat']
    ]),
    kz_oskemen: bangun(KZ_TIMUR, 'Kazakhstan Timur (Oskemen–Altai)', [
      ['kz_osk_kota', 'Oskemen (Ust-Kamenogorsk), Ridder & Altai', 49.9483, 82.6285, 'gunung', 'Oskemen|Ridder Altai|Bukhtarma Reservoir|Zaysan|Altai (Zyryanovsk)|Shemonaikha|Glubokoye|Katon-Karagay|Kurchum|Serebryansk']
    ])
  };

  /* === 3. KAZAKHSTAN SELATAN (6 Wilayah) === */
  var KZ_SELATAN = 'Kazakhstan Selatan (Almaty–Khorgos–Shymkent–Turkistan)';
  var DATA_SELATAN = {
    kz_almaty: bangun(KZ_SELATAN, 'Kota Almaty (Metropolis Tian Shan)', [
      ['kz_ala_kota', 'Medeu, Kok-Tobe, Bostandyk & Zhibek Zholy', 43.2220, 76.8512, 'gunung', 'Medeu Skating Rink|Shymbulak|Kok-Tobe|Zhibek Zholy|Central Mosque Almaty|Almaly District|Bostandyk District|Auezov District|Turksib District|Nauryzbay|Alatau District']
    ]),
    kz_almaty_reg: bangun(KZ_SELATAN, 'Oblast Almaty (Qonaev–Charyn Canyon)', [
      ['kz_alr_kota', 'Qonaev (Kapchagay), Talgar, Esik & Charyn', 43.8667, 77.0667, 'gunung', 'Qonaev|Charyn Canyon|Kolsai Lakes|Big Almaty Lake|Kaskelen|Talgar|Esik|Kegen|Narynkol|Uzynagash|Otegen Batyr']
    ]),
    kz_zhetysu: bangun(KZ_SELATAN, 'Oblast Zhetysu (Taldykorgan–Khorgos ↔ Xinjiang)', [
      ['kz_zht_kota', 'Taldykorgan, Panfilov, Tekeli & Pos Khorgos ICBC', 45.0167, 78.3667, 'mulus', 'Taldykorgan|Altyn-Emel|Zharkent Mosque|Khorgos ICBC Border (↔ Xinjiang Tiongkok)|Tekeli|Ushtobe|Sarkand|Usharal|Lake Alakol|Balpyk Bi']
    ]),
    kz_jambyl: bangun(KZ_SELATAN, 'Oblast Jambyl (Taraz–Korday ↔ Bishkek)', [
      ['kz_jmb_kota', 'Taraz, Shu, Karatau & Pos Korday', 42.9000, 71.3667, 'mulus', 'Taraz Aisha Bibi|Shu|Korday Border (↔ Bishkek Kirgizstan)|Karatau|Zhanatas|Merke|Kulan|Bauyrzhan Momyshuly|Sarykemer']
    ]),
    kz_shymkent: bangun(KZ_SELATAN, 'Kota Shymkent (↔ Tashkent Uzbekistan)', [
      ['kz_shm_kota', 'Shymkent, Sairam & Pos Chernyaevka', 42.3417, 69.5901, 'kota', 'Shymkent Citadel|Dendropark|Chernyaevka Border (↔ Tashkent Uzbekistan)|Al-Farabi District|Abay Shymkent|Enbekshi|Karatau Shymkent|Turan District|Sairam Historic Town']
    ]),
    kz_turkistan: bangun(KZ_SELATAN, 'Oblast Turkistan (Mausoleum Khoja Ahmed Yasawi)', [
      ['kz_trk_kota', 'Turkistan, Otrar, Kentau & Saryagash', 43.3000, 68.2500, 'tanah', 'Mausoleum Khoja Ahmed Yasawi (UNESCO)|Otrar Ruins|Kentau|Saryagash|Arys|Zhetisay|Lenger|Shardara|Aksukent|Shayan']
    ])
  };

  /* === 4. KAZAKHSTAN BARAT & LAUT KASPIA (5 Wilayah) === */
  var KZ_BARAT = 'Kazakhstan Barat & Laut Kaspia (Baikonur–Aktobe–Atyrau–Aktau)';
  var DATA_BARAT = {
    kz_kyzylorda: bangun(KZ_BARAT, 'Oblast Kyzylorda (Baikonur Cosmodrome)', [
      ['kz_kyz_kota', 'Kyzylorda, Baikonur, Kazaly & Aralsk', 44.8488, 65.4823, 'tanah', 'Kyzylorda|Baikonur Cosmodrome|Aralsk (Laut Aral)|Aiteke Bi (Kazaly)|Shieli|Zhanakorgan|Zhalagash|Zhosaly|Terenozek']
    ]),
    kz_aktobe: bangun(KZ_BARAT, 'Oblast Aktobe', [
      ['kz_akt_kota', 'Aktobe, Khromtau, Shalkar & Kandyagash', 50.2839, 57.1670, 'mulus', 'Aktobe Nur-Gasyr Mosque|Khromtau|Kandyagash|Shalkar|Alga|Embi|Temir|Martuk|Kobda|Badamsha']
    ]),
    kz_westkz: bangun(KZ_BARAT, 'Kazakhstan Barat (Oral / Uralsk)', [
      ['kz_wkz_kota', 'Oral (Sungai Ural), Aksai & Chapaev', 51.2333, 51.3667, 'mulus', 'Oral (Uralsk)|Ural River|Aksai|Chapaev|Zhangala|Zhanibek|Kaztalovka|Taskala|Fyodorovka WKZ|Chingirlau']
    ]),
    kz_atyrau: bangun(KZ_BARAT, 'Oblast Atyrau (Delta Sungai Ural–Laut Kaspia)', [
      ['kz_aty_kota', 'Atyrau, Kulsary & Tengiz', 47.1167, 51.8833, 'pesisir', 'Atyrau (Perbatasan Eropa–Asia)|Ural Delta|Tengiz|Kulsary|Makat|Dossor|Inderbor|Makhambet|Akkystau|Ganyushkino']
    ]),
    kz_mangystau: bangun(KZ_BARAT, 'Oblast Mangystau (Pelabuhan Aktau Laut Kaspia)', [
      ['kz_mng_kota', 'Aktau Caspian Port, Zhanaozen & Fort-Shevchenko', 43.6500, 51.1667, 'pesisir', 'Aktau Caspian Port|Bozjyra Canyon|Zhanaozen|Beket-Ata|Fort-Shevchenko|Beyneu|Shetpe|Kuryk Port|Mangystau Village|Zhetybay']
    ])
  };

  var PENDUDUK_KZ = {
    kz_astana: 1430000, kz_akmola: 790000, kz_karaganda: 1135000, kz_ulytau: 221000, kz_kostanay: 830000, kz_petropavl: 530000,
    kz_pavlodar: 755000, kz_abai: 610000, kz_oskemen: 728000,
    kz_almaty: 2228000, kz_almaty_reg: 1520000, kz_zhetysu: 698000, kz_jambyl: 1222000, kz_shymkent: 1222000, kz_turkistan: 2142000,
    kz_kyzylorda: 842000, kz_aktobe: 940000, kz_westkz: 693000, kz_atyrau: 704000, kz_mangystau: 785000
  };
  var IBADAH_KZ = {
    kz_nqz_kota: ['Hazrat Sultan Mosque Astana', 'Astana Grand Mosque'],
    kz_ala_kota: ['Central Mosque Almaty'],
    kz_trk_kota: ['Mausoleum of Khoja Ahmed Yasawi']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_KZ, { luarNegeri: true, negara: 'kz', penduduk: PENDUDUK_KZ }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('kz_utara', 'Kazakhstan Utara & Tengah (Astana–Karaganda)', DATA_UTARA);
  daftar('kz_timur', 'Kazakhstan Timur (Pavlodar–Semey–Oskemen)', DATA_TIMUR);
  daftar('kz_selatan', 'Kazakhstan Selatan (Almaty–Khorgos–Turkistan)', DATA_SELATAN);
  daftar('kz_barat', 'Kazakhstan Barat & Laut Kaspia (Baikonur–Aktau)', DATA_BARAT);
})(typeof window !== 'undefined' ? window : this);
