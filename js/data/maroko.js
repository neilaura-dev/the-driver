/* maroko.js — Peta Kerajaan Maroko (المملكة المغربية / Kingdom of Morocco) SUPER DETIL 100%:
   12/12 Region Resmi · 37 Kota/Oasis/Pelabuhan Hub Travel · lengkap Casablanca (8 prefektur/16 arr.), Rabat (6 arr.),
   Marrakech (5 arr.), Pegunungan Rif & Atlas, Gurun Sahara Erg Chebbi/Chigaga hingga Dakhla & Guerguerat (↔ Mauritania).
   Aturan kecepatan sesuai hukum Maroko: Autoroute ADM A1–A7 120 km/j (102 km/j hujan), Route Nationale 100 km/j, Atlas/Rif 60–80 km/j.
   Menghubungkan Spanyol (Algeciras/Tarifa/Ceuta/Melilla/Almería/Motril/Barcelona), Gibraltar, Prancis (Sète/Marseille),
   Italia (Genova), Aljazair (Zouj Beghal) & Mauritania (Guerguerat). Zona waktu Africa/Casablanca (UTC+1). */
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

  /* =====================================================================
     1. MAROKO UTARA & SELAT GIBRALTAR (Tanger-Tétouan-Al Hoceïma & Oriental)
     ===================================================================== */
  var P_UTARA = 'Maroko Utara & Selat Gibraltar (2 Region)';
  var MA_UTARA = {
    /* 1. TANGER-TÉTOUAN-AL HOCEÏMA (5 Hub) */
    ma_tangier: bangun(P_UTARA, 'Tangier, Tanger-Med Port & Asilah', [
      ['ma_tng_kota', 'Tangier (Medina, Malabata & Cap Spartel)', 35.7595, -5.8340, 'pesisir', 'Medina Tangier|Kasbah Museum|Grand Socco|Malabata|Cap Spartel|Gua Hercules|Tangier Ibn Battouta Airport (TNG)|Asilah|Ksar Sghir'],
      ['ma_tng_port', 'Tanger-Med Port (Gerbang Feri Eropa)', 35.8842, -5.5028, 'pesisir', 'Tanger-Med Passenger Port (↔ Algeciras/Barcelona/Sète/Marseille/Genova)|Tanger-Med Free Zone|Fahs-Anjra|Oued Laou']
    ]),
    ma_tetouan: bangun(P_UTARA, 'Tétouan, Fnideq & Riviera Maroko (↔ Ceuta)', [
      ['ma_tng_tetouan', 'Tétouan, Fnideq, M\'diq & Martil', 35.5785, -5.3684, 'pesisir', 'Medina Tétouan (UNESCO)|Fnideq (↔ Tarajal Ceuta)|M\'diq|Martil|Cabo Negro|Marina Smir|Rincon|Tamuda Bay']
    ]),
    ma_chefchaouen: bangun(P_UTARA, 'Chefchaouen (Kota Biru) & Pegunungan Rif', [
      ['ma_che_kota', 'Chefchaouen, Akchour & Ouazzane', 35.1688, -5.2636, 'gunung', 'Medina Biru Chefchaouen|Plaza Uta el-Hammam|Air Terjun Akchour|Talassemtane National Park|Bab Berred|Ouazzane']
    ]),
    ma_alhoceima: bangun(P_UTARA, 'Al Hoceïma & Pesisir Rif Mediterania', [
      ['ma_alh_kota', 'Al Hoceïma, Imzouren & Cala Iris', 35.2517, -3.9372, 'pesisir', 'Al Hoceïma|Quemado Beach|Imzouren|Al Hoceïma National Park|Cala Iris|Targuist|Bni Bouayach']
    ]),
    ma_larache: bangun(P_UTARA, 'Larache, Ksar El-Kebir & Lixus', [
      ['ma_lar_kota', 'Larache, Lixus & Ksar El-Kebir', 35.1932, -6.1557, 'pesisir', 'Larache|Reruntuhan Romawi Lixus|Ksar El-Kebir|Loukkos Valley|Moulay Bousselham Lagoon']
    ]),

    /* 2. ORIENTAL (3 Hub) */
    ma_oriental: bangun(P_UTARA, 'Oujda, Berkane & Saïdia (↔ Aljazair)', [
      ['ma_or_oujda', 'Oujda, Berkane, Saïdia & Ahfir', 34.6814, -1.9086, 'mulus', 'Oujda Medina|Zouj Beghal (↔ Maghnia Aljazair)|Oujda Angads Airport (OUD)|Berkane|Saïdia Marina|Ahfir|Saidia Beach']
    ]),
    ma_nador: bangun(P_UTARA, 'Nador, Beni Ansar & Marchica (↔ Melilla)', [
      ['ma_or_nador', 'Nador, Beni Ansar, Selouane & Driouch', 35.1681, -2.9335, 'pesisir', 'Nador|Beni Ansar Port (↔ Almería/Motril/Sète)|Pos Melilla|Marchica Lagoon|Selouane|Al Aroui (NDR)|Driouch|Zaio|Ras El Ma']
    ]),
    ma_figuig: bangun(P_UTARA, 'Figuig, Bouarfa, Taourirt & Guercif', [
      ['ma_fig_kota', 'Taourirt, Guercif, Jerada & Oasis Figuig', 32.1089, -1.2286, 'tanah', 'Oasis Figuig|Bouarfa|Jerada|Taourirt|Guercif|El Aïoun Sidi Mellouk|Tendrara']
    ])
  };

  /* =====================================================================
     2. PESISIR ATLANTIK, KOTA KEKAISARAN & ATLAS TENGAH (4 Region)
     ===================================================================== */
  var P_TENGAH = 'Pesisir Atlantik & Kota Kekaisaran (4 Region)';
  var MA_TENGAH = {
    /* 3. RABAT-SALÉ-KÉNITRA (3 Hub) */
    ma_rabat: bangun(P_TENGAH, 'Rabat (Ibu Kota · 6 Arrondissements), Salé & Témara', [
      ['ma_rbt_kota', 'Rabat Hassan & Kasbah Udayas', 34.0209, -6.8416, 'kota', 'Kasbah of the Udayas (UNESCO)|Menara Hassan & Mausoleum Mohammed V|Medina Rabat|Chellah|Place Al Joulane'],
      ['ma_rbt_agdal', 'Agdal-Ryad, Hay Riad & Souissi', 33.9910, -6.8490, 'kota', 'Agdal|Hay Riad|Souissi|Youssoufia (Rabat)|Yaacoub El Mansour|Touarga (Royal Palace)'],
      ['ma_rbt_sale', 'Salé, Témara & Skhirat', 34.0531, -6.7985, 'pesisir', 'Medina Salé|Bouregreg Marina|Rabat-Salé Airport (RBA)|Témara|Harhoura|Skhirat Plage']
    ]),
    ma_kenitra: bangun(P_TENGAH, 'Kénitra, Mehdia & Sidi Kacem', [
      ['ma_rbt_kenitra', 'Kénitra, Sidi Kacem & Sidi Slimane', 34.2610, -6.5802, 'mulus', 'Kénitra|Mehdia Beach|Sidi Yahya El Gharb|Sidi Kacem|Sidi Slimane|Souk El Arbaa|Sidi Taibi']
    ]),
    ma_khemisset: bangun(P_TENGAH, 'Khémisset, Tiflet & Rommani', [
      ['ma_khe_kota', 'Khémisset, Tiflet & Maaziz', 33.8240, -6.0663, 'bukit', 'Khémisset|Tiflet|Rommani|Oulmès|Sidi Allal El Bahraoui']
    ]),

    /* 4. CASABLANCA-SETTAT (3 Hub) */
    ma_casablanca: bangun(P_TENGAH, 'Casablanca (Dar El-Beida · 8 Prefektur), Mohammedia & CMN', [
      ['ma_cas_kota', 'Anfa, Maârif, Ain Diab & Masjid Hassan II', 33.5731, -7.5898, 'kota', 'Masjid Hassan II|Corniche Ain Diab|Anfa|Maârif|Sidi Belyout|Habous Quarter|Old Medina Casablanca|Casa-Port'],
      ['ma_cas_timur', 'Hay Hassani, Ain Chock & Sidi Bernoussi', 33.5550, -7.6550, 'kota', 'Hay Hassani|Ain Chock|Sidi Bernoussi|Ben M\'Sick|Moulay Rachid|Al Fida-Mers Sultan|Hay Mohammadi|Ain Sebaâ'],
      ['ma_cas_metro', 'Mohammedia, Bouskoura & Bandara Mohammed V (CMN)', 33.6866, -7.3830, 'tol', 'Mohammedia|Ain Harrouda|Bouskoura|Nouaceur|Mohammed V International Airport (CMN)|Dar Bouazza|Tit Mellil|Médiouna']
    ]),
    ma_eljadida: bangun(P_TENGAH, 'El Jadida (Mazagan UNESCO) & Azemmour', [
      ['ma_cas_eljadida', 'El Jadida, Azemmour & Sidi Bennour', 33.2316, -8.5007, 'pesisir', 'El Jadida (Mazagan UNESCO)|Portuguese Cistern|Sidi Bouzid|Azemmour|Sidi Bennour|Bir Jdid|Moulay Abdellah']
    ]),
    ma_settat: bangun(P_TENGAH, 'Settat, Berrechid & Benslimane', [
      ['ma_set_kota', 'Settat, Berrechid, Benslimane & Ben Ahmed', 33.0010, -7.6166, 'tol', 'Settat|Berrechid|Benslimane|Bouznika|Ben Ahmed|El Borouj|Oulad Abbou']
    ]),

    /* 5. FÈS-MEKNÈS (4 Hub) */
    ma_fes: bangun(P_TENGAH, 'Fès (Kota Ilmu · Fès El-Bali UNESCO)', [
      ['ma_fes_kota', 'Fès El-Bali, Fès El-Jdid & Sefrou', 34.0181, -5.0078, 'kota', 'Fès El-Bali (Universitas Al-Qarawiyyin)|Bab Bou Jeloud|Chouara Tannery|Fès El-Jdid|Ville Nouvelle Fès|Sefrou|Moulay Yacoub|Fès-Saïs Airport (FEZ)']
    ]),
    ma_meknes: bangun(P_TENGAH, 'Meknès, Volubilis & Moulay Idriss', [
      ['ma_fes_meknes', 'Meknès (Bab Mansour) & Volubilis UNESCO', 33.8935, -5.5473, 'bukit', 'Meknès (UNESCO)|Bab Mansour|Mausoleum Moulay Ismail|Moulay Idriss Zerhoun|Reruntuhan Romawi Volubilis (UNESCO)|El Hajeb|Boufakrane']
    ]),
    ma_ifrane: bangun(P_TENGAH, 'Ifrane (Swiss-nya Maroko), Azrou & Boulemane', [
      ['ma_ifr_kota', 'Ifrane, Azrou & Hutan Cedar Atlas Tengah', 33.5228, -5.1110, 'gunung', 'Ifrane (Al Akhawayn)|Michlifen Ski Resort|Azrou (Cedar Forest)|Imouzzer Kandar|Boulemane|Missour|Ain Leuh']
    ]),
    ma_taza: bangun(P_TENGAH, 'Taza, Taounate & Taman Nasional Tazekka', [
      ['ma_taz_kota', 'Taza, Tazekka & Taounate', 34.2130, -4.0103, 'gunung', 'Taza|Masjid Agung Taza|Tazekka National Park|Friouato Caves|Bab Boudir|Taounate|Oued Amlil']
    ]),

    /* 6. BÉNI MELLAL-KHÉNIFRA (3 Hub) */
    ma_benimellal: bangun(P_TENGAH, 'Béni Mellal & Dataran Tadla', [
      ['ma_bm_kota', 'Béni Mellal, Kasba Tadla & Fquih Ben Salah', 32.3373, -6.3498, 'gunung', 'Béni Mellal|Ain Asserdoun|Kasba Tadla|Fquih Ben Salah|Oulad Ayad|Souk Sebt|Zaouiat Cheikh']
    ]),
    ma_azilal: bangun(P_TENGAH, 'Azilal, Air Terjun Ouzoud & Bin el Ouidane', [
      ['ma_azi_kota', 'Azilal, Ouzoud, Demnate & Bin el Ouidane', 31.9616, -6.5711, 'gunung', 'Air Terjun Ouzoud|Azilal|Danau Bin el Ouidane|Demnate|Imilchil|Imi-n-Ifri|Aït Bouguemez Valley']
    ]),
    ma_khenifra: bangun(P_TENGAH, 'Khénifra, Khouribga & Oued Zem', [
      ['ma_khn_kota', 'Khénifra, Khouribga & Oued Zem', 32.9340, -5.6675, 'bukit', 'Khénifra|Aguelmam Azegza|M\'rirt|Khouribga|Oued Zem|Bejaâd']
    ])
  };

  /* =====================================================================
     3. MARRAKECH, ATLAS TINGGI, SAHARA & ATLANTIK SELATAN (6 Region)
     ===================================================================== */
  var P_SELATAN = 'Marrakech, Atlas Tinggi & Sahara Selatan (6 Region)';
  var MA_SELATAN = {
    /* 7. MARRAKECH-SAFI (4 Hub) */
    ma_marrakech: bangun(P_SELATAN, 'Marrakech (Kota Merah · 5 Arrondissements) & Toubkal', [
      ['ma_rak_kota', 'Medina Marrakech (Jemaa el-Fnaa & Koutoubia)', 31.6295, -7.9811, 'kota', 'Jemaa el-Fnaa (UNESCO)|Masjid Koutoubia|Bahia Palace|Medersa Ben Youssef|Souk Semmarine|Mellah'],
      ['ma_rak_gueliz', 'Guéliz, Hivernage, Palmeraie & Menara (RAK)', 31.6350, -8.0100, 'kota', 'Guéliz|Hivernage|Jardin Majorelle|Palmeraie|Menara Gardens|Marrakech Menara Airport (RAK)|Sidi Youssef Ben Ali'],
      ['ma_rak_atlas', 'Lembah Ourika, Imlil & Gunung Toubkal', 31.1355, -7.9195, 'gunung', 'Imlil|Gunung Toubkal (4.167m)|Lembah Ourika|Setti Fatma|Asni|Tahannaout|Oukaïmeden Ski']
    ]),
    ma_essaouira: bangun(P_SELATAN, 'Essaouira (Mogador UNESCO) & Chichaoua', [
      ['ma_rak_essaouira', 'Essaouira, Sidi Kaouki & Chichaoua', 31.5085, -9.7595, 'pesisir', 'Medina Essaouira (UNESCO)|Pelabuhan Essaouira|Skala de la Ville|Sidi Kaouki|Chichaoua|Tamanar|Imintanoute']
    ]),
    ma_safi: bangun(P_SELATAN, 'Safi, Oualidia & Youssoufia', [
      ['ma_saf_kota', 'Safi, Oualidia Lagoon & Youssoufia', 32.2994, -9.2372, 'pesisir', 'Safi Pottery Quarter|Kastil Laut Safi|Oualidia Lagoon|Cap Beddouza|Youssoufia|Chemaia']
    ]),
    ma_benguerir: bangun(P_SELATAN, 'Ben Guerir & El Kelâa des Sraghna', [
      ['ma_bgr_kota', 'Ben Guerir, Rehamna & El Kelâa des Sraghna', 32.2359, -7.9538, 'mulus', 'Ben Guerir (UM6P)|Skhour Rehamna|El Kelâa des Sraghna|Tamellalt|Sidi Rahhal']
    ]),

    /* 8. DRÂA-TAFILALET (4 Hub) */
    ma_draa: bangun(P_SELATAN, 'Ouarzazate, Aït Benhaddou & Tizi n\'Tichka', [
      ['ma_dr_ouarzazate', 'Ouarzazate, Aït Benhaddou & Skoura', 30.9335, -6.9370, 'tanah', 'Ouarzazate (Atlas Film Studios)|Kasbah Taourirt|Ksar Aït Benhaddou (UNESCO)|Tizi n\'Tichka Pass (2.260m)|Skoura Oasis|Taznakht']
    ]),
    ma_tinghir: bangun(P_SELATAN, 'Tinghir, Ngarai Todra & Lembah Dadès', [
      ['ma_tin_kota', 'Tinghir, Todra Gorge & Boumalne Dadès', 31.5147, -5.5328, 'gunung', 'Tinghir|Ngarai Todra (Todra Gorge)|Boumalne Dadès|Dadès Gorges|Kelâat M\'Gouna (Lembah Mawar)|Alnif']
    ]),
    ma_zagora: bangun(P_SELATAN, 'Zagora, Lembah Drâa & Erg Chigaga', [
      ['ma_zag_kota', 'Zagora, Agdz, M\'Hamid & Erg Chigaga', 30.3324, -5.8384, 'tanah', 'Zagora (52 Days to Timbuktu)|Agdz|Tamnougalt|Tamegroute|M\'Hamid El Ghizlane|Bukit Pasir Erg Chigaga']
    ]),
    ma_merzouga: bangun(P_SELATAN, 'Merzouga (Erg Chebbi), Erfoud, Errachidia & Midelt', [
      ['ma_dr_merzouga', 'Errachidia, Erfoud, Rissani & Merzouga', 31.0994, -4.0127, 'tanah', 'Merzouga (Erg Chebbi Dunes)|Rissani|Erfoud|Errachidia|Boudnib|Tinejdad|Ziz Valley|Goulmima|Midelt|Rich']
    ]),

    /* 9. SOUSS-MASSA (3 Hub) */
    ma_souss: bangun(P_SELATAN, 'Agadir, Taghazout & Inezgane (Souss-Massa)', [
      ['ma_ag_agadir', 'Agadir, Taghazout, Inezgane & Aït Melloul', 30.4278, -9.5981, 'pesisir', 'Pantai Agadir|Kasbah Agadir Oufella|Souk El Had|Taghazout|Tamraght|Inezgane|Dcheira|Drarga|Aït Melloul|Lqliaa|Biougra|Agadir Al Massira Airport (AGA)|Souss-Massa National Park']
    ]),
    ma_taroudant: bangun(P_SELATAN, 'Taroudant, Taliouine & Tata', [
      ['ma_tar_kota', 'Taroudant, Oulad Teima & Tata', 30.4703, -8.8770, 'bukit', 'Tembok Kota Taroudant|Oulad Teima|Taliouine (Saffron)|Tizi n\'Test Pass|Tata|Foum Zguid']
    ]),
    ma_tiznit: bangun(P_SELATAN, 'Tiznit, Tafraoute & Anti-Atlas', [
      ['ma_tiz_kota', 'Tiznit, Tafraoute, Mirleft & Aglou', 29.6974, -9.7316, 'pesisir', 'Tiznit (Kota Perak)|Aglou Plage|Mirleft|Tafraoute (Painted Rocks)|Ameln Valley|Chtouka Aït Baha']
    ]),

    /* 10. GUELMIM-OUED NOUN (2 Hub) */
    ma_guelmim: bangun(P_SELATAN, 'Guelmim, Sidi Ifni & Legzira Beach', [
      ['ma_ag_guelmim', 'Guelmim, Sidi Ifni & Assa-Zag', 28.9870, -10.0574, 'tanah', 'Guelmim (Gerbang Sahara)|Tighmert Oasis|Sidi Ifni|Legzira Beach|Bouizakarne|Assa|Zag']
    ]),
    ma_tantan: bangun(P_SELATAN, 'Tan-Tan, El Ouatia & Akhfenir', [
      ['ma_tan_kota', 'Tan-Tan, El Ouatia Plage & Khenifiss NP', 28.4380, -11.1032, 'pesisir', 'Tan-Tan|El Ouatia (Tan-Tan Plage)|Msied|Akhfenir|Khenifiss National Park (Nailah Lagoon)']
    ]),

    /* 11. LAÂYOUNE-SAKIA EL HAMRA (2 Hub) */
    ma_sahara: bangun(P_SELATAN, 'Laâyoune, El Marsa, Tarfaya & Smara', [
      ['ma_sh_laayoune', 'Laâyoune, El Marsa, Tarfaya & Smara', 27.1253, -13.1625, 'tanah', 'Laâyoune|El Marsa Port|Foum El Oued (Laâyoune)|Tarfaya|Smara|Tahar']
    ]),
    ma_boujdour: bangun(P_SELATAN, 'Boujdour & Cape Bojador', [
      ['ma_bou_kota', 'Boujdour & Pesisir Atlantik Sahara', 26.1256, -14.4847, 'pesisir', 'Boujdour|Mercusuar Cape Bojador|Pantai Aftissat|Jraifia']
    ]),

    /* 12. DAKHLA-OUED ED-DAHAB (1 Hub) */
    ma_dakhla: bangun(P_SELATAN, 'Dakhla, Laguna Dakhla & Guerguerat (↔ Mauritania)', [
      ['ma_sh_dakhla', 'Dakhla, Bir Gandouz & Pos Guerguerat', 23.6848, -15.9579, 'pesisir', 'Dakhla|Teluk & Laguna Dakhla (Kitesurf)|Oued Ed-Dahab|Imlili|Bir Gandouz|Pos Guerguerat (↔ Nouadhibou Mauritania)|Aousserd']
    ])
  };

  /* Total populasi nyata Maroko (Sensus RGPH 2024 HCP): ~36.828.000 jiwa di seluruh 12 region resmi */
  var PENDUDUK_MA = {
    /* Tanger-Tétouan-Al Hoceïma (4,030 jt) */
    ma_tangier: 1620000, ma_tetouan: 980000, ma_chefchaouen: 460000, ma_alhoceima: 410000, ma_larache: 560000,
    /* Oriental (2,295 jt) */
    ma_oriental: 1120000, ma_nador: 745000, ma_figuig: 430000,
    /* Rabat-Salé-Kénitra (5,133 jt) */
    ma_rabat: 2660000, ma_kenitra: 1893000, ma_khemisset: 580000,
    /* Casablanca-Settat (7,689 jt) */
    ma_casablanca: 4729000, ma_eljadida: 1410000, ma_settat: 1550000,
    /* Fès-Meknès (4,468 jt) */
    ma_fes: 1940000, ma_meknes: 1320000, ma_ifrane: 358000, ma_taza: 850000,
    /* Béni Mellal-Khénifra (2,526 jt) */
    ma_benimellal: 960000, ma_azilal: 590000, ma_khenifra: 976000,
    /* Marrakech-Safi (4,892 jt) */
    ma_marrakech: 2150000, ma_essaouira: 792000, ma_safi: 1090000, ma_benguerir: 860000,
    /* Drâa-Tafilalet (1,656 jt) */
    ma_draa: 336000, ma_tinghir: 360000, ma_zagora: 310000, ma_merzouga: 650000,
    /* Souss-Massa (3,020 jt) */
    ma_souss: 1460000, ma_taroudant: 990000, ma_tiznit: 570000,
    /* Guelmim-Oued Noun (449 rb) */
    ma_guelmim: 289000, ma_tantan: 160000,
    /* Laâyoune-Sakia El Hamra (451 rb) */
    ma_sahara: 386000, ma_boujdour: 65000,
    /* Dakhla-Oued Ed-Dahab (220 rb) */
    ma_dakhla: 220000
  };

  /* Tempat ibadah bersejarah nyata di seluruh 12 region Maroko */
  var IBADAH_MA = {
    ma_tng_kota: ['Masjid Agung Tangier', 'Masjid Mohammed V Tangier'],
    ma_tng_port: ['Masjid Al-Muhajirin Tanger-Med'],
    ma_tng_tetouan: ['Masjid Agung Tétouan', 'Masjid Al-Quds Fnideq'],
    ma_che_kota: ['Masjid Agung Chefchaouen (Masjid El-Aâdam)'],
    ma_alh_kota: ['Masjid Agung Al Hoceïma'],
    ma_lar_kota: ['Masjid Agung Larache'],
    ma_or_oujda: ['Masjid Agung Oujda'],
    ma_or_nador: ['Masjid Agung Nador (Mohammed VI)'],
    ma_fig_kota: ['Masjid Agung Figuig'],
    ma_rbt_kota: ['Menara Hassan & Masjid As-Sunna Rabat', 'Mausoleum Mohammed V'],
    ma_rbt_agdal: ['Masjid Al-Sunna Agdal', 'Masjid Badr Rabat'],
    ma_rbt_sale: ['Masjid Agung Salé', 'Masjid Agung Témara'],
    ma_rbt_kenitra: ['Masjid Agung Kénitra'],
    ma_khe_kota: ['Masjid Agung Khémisset'],
    ma_cas_kota: ['Masjid Hassan II Casablanca', 'Masjid Al-Qods Roches Noires'],
    ma_cas_timur: ['Masjid Sunna Hay Hassani', 'Masjid Al-Mohammadi'],
    ma_cas_metro: ['Masjid Agung Mohammedia'],
    ma_cas_eljadida: ['Masjid Agung El Jadida (Mazagan)'],
    ma_set_kota: ['Masjid Agung Settat'],
    ma_fes_kota: ['Masjid & Universitas Al-Qarawiyyin Fès (UNESCO)', 'Masjid Al-Andalusiyyin Fès'],
    ma_fes_meknes: ['Masjid Agung Meknès', 'Mausoleum Moulay Idriss I'],
    ma_ifr_kota: ['Masjid Agung Ifrane', 'Masjid Azrou'],
    ma_taz_kota: ['Masjid Agung Taza'],
    ma_bm_kota: ['Masjid Agung Béni Mellal'],
    ma_azi_kota: ['Masjid Agung Azilal'],
    ma_khn_kota: ['Masjid Agung Khénifra', 'Masjid Agung Khouribga'],
    ma_rak_kota: ['Masjid Koutoubia Marrakech', 'Masjid Ben Youssef Marrakech'],
    ma_rak_gueliz: ['Masjid Al-Anwar Guéliz'],
    ma_rak_atlas: ['Masjid Imlil (Pegunungan Toubkal)'],
    ma_rak_essaouira: ['Masjid Ben Youssef Essaouira'],
    ma_saf_kota: ['Masjid Agung Safi'],
    ma_bgr_kota: ['Masjid Agung Ben Guerir'],
    ma_dr_ouarzazate: ['Masjid Agung Ouarzazate'],
    ma_tin_kota: ['Masjid Agung Tinghir'],
    ma_zag_kota: ['Masjid Agung Zagora'],
    ma_dr_merzouga: ['Masjid Agung Errachidia', 'Masjid Rissani'],
    ma_ag_agadir: ['Masjid Mohammed V Agadir', 'Masjid Loubnane Agadir'],
    ma_tar_kota: ['Masjid Agung Taroudant'],
    ma_tiz_kota: ['Masjid Agung Tiznit'],
    ma_ag_guelmim: ['Masjid Agung Guelmim'],
    ma_tan_kota: ['Masjid Agung Tan-Tan'],
    ma_sh_laayoune: ['Masjid Moulay Abdelaziz Laâyoune'],
    ma_bou_kota: ['Masjid Agung Boujdour'],
    ma_sh_dakhla: ['Masjid Al-Qassam Dakhla']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_MA, { luarNegeri: true, negara: 'ma', penduduk: PENDUDUK_MA }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('ma_utara', P_UTARA, MA_UTARA);
  daftar('ma_tengah', P_TENGAH, MA_TENGAH);
  daftar('ma_selatan', P_SELATAN, MA_SELATAN);
})(typeof window !== 'undefined' ? window : this);