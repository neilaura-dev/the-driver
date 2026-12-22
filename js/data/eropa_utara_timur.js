/* eropa_utara_timur.js — Peta Wilayah Eropa Timur (Ukraina, Moldova, Belarus, Rusia) diperluas ke level oblast/distrik & kota/desa. */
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

  /* === 1. UKRAINA (UA) — 27 Wilayah Resmi (24 Oblast + Kyiv + Krimea + Sevastopol) === */
  var UA_P = 'Ukraina (24 Oblast, Kyiv, Krimea & Sevastopol)';
  var UA_DATA = {
    ua_kyiv: bangun(UA_P, 'Kyiv (Ibu Kota)', [
      ['ua_iev_kota', 'Kyiv (Kota Ibu Kota)', 50.4501, 30.5234, 'kota', 'Maidan Nezalezhnosti|Podil Kyiv|Pechersk Lavra|Obolon Kyiv|Darnytsia|Holosiiv|Solomianskyi|Troyeshchyna']
    ]),
    ua_kyiv_obl: bangun(UA_P, 'Oblast Kyiv (Bila Tserkva & Boryspil)', [
      ['ua_kvb_kota', 'Oblast Kyiv (Boryspil, Bila Tserkva & Brovary)', 49.7989, 30.1153, 'mulus', 'Boryspil|Bila Tserkva|Brovary|Irpin|Bucha|Fastiv|Vasylkiv|Pereiaslav|Slavutych']
    ]),
    ua_chernihiv: bangun(UA_P, 'Oblast Chernihiv', [
      ['ua_chg_kota', 'Chernihiv, Nizhyn & Novi Yarylovychi (↔ Belarus)', 51.4982, 31.2893, 'mulus', 'Chernihiv|Nizhyn|Pryluky|Bakhmach|Novhorod-Siverskyi|Koriukivka|Mena (Chernihiv)|Novi Yarylovychi (↔ Belarus)']
    ]),
    ua_zhytomyr: bangun(UA_P, 'Oblast Zhytomyr', [
      ['ua_zht_kota', 'Zhytomyr, Berdychiv & Korosten', 50.2547, 28.6587, 'mulus', 'Zhytomyr|Berdychiv|Korosten|Zviahel|Malyn|Ovruch|Radomyshl|Olevsk']
    ]),
    ua_rivne: bangun(UA_P, 'Oblast Rivne', [
      ['ua_rvn_kota', 'Rivne, Dubno & Sarny', 50.6199, 26.2516, 'mulus', 'Rivne|Varash|Dubno|Kostopil|Sarny|Zdolbuniv|Ostroh|Berezne']
    ]),
    ua_volyn: bangun(UA_P, 'Oblast Volyn', [
      ['ua_vol_kota', 'Lutsk, Kovel & Yahodyn (↔ Polandia/Belarus)', 50.7472, 25.3254, 'mulus', 'Lutsk|Kovel|Novovolynsk|Volodymyr|Kivertsi|Rozhyshche|Yahodyn (↔ Polandia)|Shatsk Lakes']
    ]),
    ua_lviv: bangun(UA_P, 'Oblast Lviv', [
      ['ua_lviv_barat', 'Lviv, Krakovets & Karpatia Utara (↔ Polandia)', 49.8397, 24.0297, 'bukit', 'Lviv Old Town (UNESCO)|Krakovets (↔ Polandia)|Drohobych|Chervonohrad|Stryi|Sambir (Lviv)|Truskavets|Brody']
    ]),
    ua_ternopil: bangun(UA_P, 'Oblast Ternopil', [
      ['ua_ter_kota', 'Ternopil, Chortkiv & Kremenets', 49.5535, 25.5948, 'mulus', 'Ternopil|Chortkiv|Kremenets|Berezhany|Zbarazh|Terebovlia|Buchach|Pochayiv Lavra']
    ]),
    ua_ivanofrankivsk: bangun(UA_P, 'Oblast Ivano-Frankivsk', [
      ['ua_ivf_kota', 'Ivano-Frankivsk, Bukovel & Yaremche', 48.9226, 24.7111, 'gunung', 'Ivano-Frankivsk|Kalush|Kolomyia|Nadvirna|Yaremche|Bukovel Ski Resort|Kosiv|Halych']
    ]),
    ua_zakarpattia: bangun(UA_P, 'Oblast Zakarpattia (Transkarpatia)', [
      ['ua_zak_kota', 'Uzhhorod, Mukachevo & Chop (↔ SK/HU/RO)', 48.6208, 22.2879, 'gunung', 'Uzhhorod (↔ Slovakia)|Mukachevo|Khust|Berehove|Vynohradiv|Chop (↔ Hungaria)|Rakhiv|Tiachiv']
    ]),
    ua_chernivtsi: bangun(UA_P, 'Oblast Chernivtsi (Bukovina)', [
      ['ua_chr_kota', 'Chernivtsi, Khotyn & Porubne (↔ RO/MD)', 48.2921, 25.9358, 'bukit', 'Chernivtsi University (UNESCO)|Storozhynets|Novodnistrovsk|Khotyn Fortress|Vyzhnytsia|Kitsman|Porubne (↔ Rumania)|Mamalyga (↔ Moldova)']
    ]),
    ua_khmelnytskyi: bangun(UA_P, 'Oblast Khmelnytskyi', [
      ['ua_khm_kota', 'Khmelnytskyi & Kamianets-Podilskyi', 49.4230, 26.9871, 'mulus', 'Khmelnytskyi|Kamianets-Podilskyi Castle|Shepetivka|Netishyn|Slavuta|Starokostiantyniv|Volochysk|Polonne']
    ]),
    ua_vinnytsia: bangun(UA_P, 'Oblast Vinnytsia', [
      ['ua_vin_kota', 'Vinnytsia, Zhmerynka & Mohyliv-Podilskyi', 49.2331, 28.4682, 'mulus', 'Vinnytsia|Zhmerynka|Mohyliv-Podilskyi|Khmilnyk|Haisyn|Koziatyn|Ladyzhyn|Tulchyn']
    ]),
    ua_cherkasy: bangun(UA_P, 'Oblast Cherkasy', [
      ['ua_chk_kota', 'Cherkasy, Uman & Kaniv', 49.4444, 32.0598, 'mulus', 'Cherkasy|Uman Sofiyivka|Smila|Zolotonosha|Kaniv|Korsun-Shevchenkivskyi|Zvenyhorodka|Talne']
    ]),
    ua_kirovohrad: bangun(UA_P, 'Oblast Kirovohrad', [
      ['ua_kir_kota', 'Kropyvnytskyi & Oleksandriia', 48.5079, 32.2623, 'mulus', 'Kropyvnytskyi|Oleksandriia|Svitlovodsk|Znamianka|Dolynska|Novoukrainka|Haivoron|Bobrynets']
    ]),
    ua_odesa: bangun(UA_P, 'Oblast Odesa', [
      ['ua_odesa_selatan', 'Odesa, Chornomorsk & Izmail (Laut Hitam)', 46.4825, 30.7233, 'pesisir', 'Odesa Black Sea Port|Chornomorsk|Izmail|Bilhorod-Dnistrovskyi|Podilsk|Pivdenne|Reni Danube Port|Bolhrad|Zatoka']
    ]),
    ua_mykolaiv: bangun(UA_P, 'Oblast Mykolaiv', [
      ['ua_myk_kota', 'Mykolaiv, Pervomaisk & Ochakiv', 46.9750, 31.9946, 'pesisir', 'Mykolaiv|Pervomaisk|Pivdennoukrainsk|Voznesensk|Ochakiv|Bashtanka|Novyi Buh|Kobleve']
    ]),
    ua_kherson: bangun(UA_P, 'Oblast Kherson', [
      ['ua_khe_kota', 'Kherson, Nova Kakhovka & Henichesk', 46.6354, 32.6169, 'pesisir', 'Kherson|Nova Kakhovka|Kakhovka|Henichesk|Skadovsk|Oleshky|Beryslav|Arabat Spit']
    ]),
    ua_poltava: bangun(UA_P, 'Oblast Poltava', [
      ['ua_pol_kota', 'Poltava, Kremenchuk & Myrhorod', 49.5883, 34.5514, 'mulus', 'Poltava|Kremenchuk|Horishni Plavni|Lubny|Myrhorod|Hadiach|Pyriatyn|Karlivka']
    ]),
    ua_sumy: bangun(UA_P, 'Oblast Sumy', [
      ['ua_sum_kota', 'Sumy, Konotop & Shostka', 50.9077, 34.7981, 'mulus', 'Sumy|Konotop|Shostka|Okhtyrka|Romny|Hlukhiv|Lebedyn|Trostianets']
    ]),
    ua_kharkiv: bangun(UA_P, 'Oblast Kharkiv', [
      ['ua_kha_kota', 'Kharkiv, Izium & Chuhuiv (↔ Rusia)', 49.9935, 36.2304, 'kota', 'Kharkiv Freedom Square|Lozova|Izium|Chuhuiv|Zlatopil|Kupiansk|Balakliia|Merefa|Bohodukhiv']
    ]),
    ua_dnipro: bangun(UA_P, 'Oblast Dnipropetrovsk', [
      ['ua_dnp_kota', 'Dnipro, Kryvyi Rih & Kamianske', 48.4647, 35.0462, 'kota', 'Dnipro Riverfront|Kryvyi Rih|Kamianske|Nikopol|Pavlohrad|Samar (Novomoskovsk)|Marhanets|Zhovti Vody']
    ]),
    ua_zaporizhzhia: bangun(UA_P, 'Oblast Zaporizhzhia', [
      ['ua_zap_kota', 'Zaporizhzhia, Melitopol & Berdiansk', 47.8388, 35.1396, 'mulus', 'Zaporizhzhia|Khortytsia Island|Melitopol|Berdiansk|Enerhodar|Tokmak|Polohy|Vasylivka']
    ]),
    ua_donetsk: bangun(UA_P, 'Oblast Donetsk', [
      ['ua_don_kota', 'Donetsk, Mariupol & Kramatorsk', 48.0159, 37.8029, 'kota', 'Donetsk|Mariupol Azov Port|Kramatorsk|Sloviansk|Makiivka|Horlivka|Pokrovsk|Druzhkivka|Kostiantynivka']
    ]),
    ua_luhansk: bangun(UA_P, 'Oblast Luhansk', [
      ['ua_luh_kota', 'Luhansk, Sievierodonetsk & Lysychansk', 48.5740, 39.3078, 'mulus', 'Luhansk|Sievierodonetsk|Lysychansk|Alchevsk|Rubizhne|Starobilsk|Sorokyne|Antratsyt']
    ]),
    ua_crimea: bangun(UA_P, 'Republik Otonom Krimea', [
      ['ua_cri_kota', 'Simferopol, Yalta & Kerch (Krimea)', 44.9521, 34.1024, 'pesisir', 'Simferopol|Yalta Riviera|Kerch|Feodosia|Yevpatoria|Bakhchysarai Palace|Alushta|Sudak|Dzhankoi']
    ]),
    ua_sevastopol: bangun(UA_P, 'Kota Khusus Sevastopol', [
      ['ua_sev_kota', 'Sevastopol & Balaklava', 44.6167, 33.5254, 'pesisir', 'Sevastopol Bay|Balaklava|Inkerman|Chersonesus Taurica (UNESCO)|Kacha|Cape Fiolent|Orlivka']
    ])
  };
  var UA_IB = {
    ua_iev_kota: ['Ar-Rahma Mosque Kyiv', 'Saint Sophia Cathedral Kyiv'],
    ua_kvb_kota: ['Masjid Boryspil', 'Saint George Church Bila Tserkva'],
    ua_chg_kota: ['Chernihiv Islamic Cultural Center', 'Transfiguration Cathedral Chernihiv'],
    ua_zht_kota: ['Masjid Zhytomyr', 'Transfiguration Cathedral Zhytomyr'],
    ua_rvn_kota: ['Masjid Rivne', 'Holy Resurrection Cathedral Rivne'],
    ua_vol_kota: ['Masjid Lutsk', 'Holy Trinity Cathedral Lutsk'],
    ua_lviv_barat: ['Islamic Cultural Center Lviv', 'Latin Cathedral Lviv'],
    ua_ter_kota: ['Masjid Ternopil', 'Immaculate Conception Cathedral Ternopil'],
    ua_ivf_kota: ['Masjid Ivano-Frankivsk', 'Resurrection Cathedral Ivano-Frankivsk'],
    ua_zak_kota: ['Uzhhorod Islamic Center', 'Uzhhorod Greek Catholic Cathedral'],
    ua_chr_kota: ['Masjid Chernivtsi', 'Holy Spirit Cathedral Chernivtsi'],
    ua_khm_kota: ['Masjid Khmelnytskyi', 'Peter and Paul Cathedral Kamianets-Podilskyi'],
    ua_vin_kota: ['Al-Isra Mosque Vinnytsia', 'Transfiguration Cathedral Vinnytsia'],
    ua_chk_kota: ['Masjid Cherkasy', 'St. Michael Cathedral Cherkasy'],
    ua_kir_kota: ['Masjid Kropyvnytskyi', 'Transfiguration Cathedral Kropyvnytskyi'],
    ua_odesa_selatan: ['Al-Salam Mosque Odesa', 'Transfiguration Cathedral Odesa'],
    ua_myk_kota: ['Mykolaiv Mosque', 'Kasperivska Icon Cathedral Mykolaiv'],
    ua_khe_kota: ['Kherson Islamic Center', 'St. Catherine Cathedral Kherson'],
    ua_pol_kota: ['Poltava Mosque', 'Holy Assumption Cathedral Poltava'],
    ua_sum_kota: ['Sumy Islamic Center', 'Holy Resurrection Cathedral Sumy'],
    ua_kha_kota: ['Al-Manar Islamic Center Kharkiv', 'Annunciation Cathedral Kharkiv'],
    ua_dnp_kota: ['Masjid Dnipro', 'Transfiguration Cathedral Dnipro'],
    ua_zap_kota: ['Zaporizhzhia Islamic Cultural Center', 'Holy Protection Cathedral Zaporizhzhia'],
    ua_don_kota: ['Ahat Jami Mosque Donetsk', 'St. Nicholas Cathedral Mariupol'],
    ua_luh_kota: ['Luhansk Cathedral Mosque', 'St. Vladimir Cathedral Luhansk'],
    ua_cri_kota: ['Kebir-Jami Mosque Simferopol', 'Khan Palace Bakhchysarai Mosque'],
    ua_sev_kota: ['Sevastopol Historical Mosque', 'St. Vladimir Cathedral Chersonesus']
  };
  var UA_POP = {
    ua_kyiv: 2800000, ua_kyiv_obl: 1680000, ua_chernihiv: 880000, ua_zhytomyr: 1090000,
    ua_rivne: 1060000, ua_volyn: 960000, ua_lviv: 2350000, ua_ternopil: 950000,
    ua_ivanofrankivsk: 1270000, ua_zakarpattia: 1180000, ua_chernivtsi: 840000, ua_khmelnytskyi: 1140000,
    ua_vinnytsia: 1410000, ua_cherkasy: 1070000, ua_kirovohrad: 830000, ua_odesa: 2190000,
    ua_mykolaiv: 1010000, ua_kherson: 880000, ua_poltava: 1250000, ua_sumy: 940000,
    ua_kharkiv: 2350000, ua_dnipro: 2850000, ua_zaporizhzhia: 1460000, ua_donetsk: 2100000,
    ua_luhansk: 1150000, ua_crimea: 1850000, ua_sevastopol: 460000
  };
  var A_UA = ['ua_ukraina', 'Ukraina', UA_DATA, null, UA_IB, { luarNegeri: true, negara: 'ua', penduduk: UA_POP }];

  /* === 2. MOLDOVA (MD) — 10 Wilayah Regional (Utara, Tengah, Chișinău, Gagauzia, Selatan & Transnistria) === */
  var MD_P = 'Moldova (Utara, Tengah, Selatan, Gagauzia & Transnistria)';
  var MD_DATA = {
    md_chisinau: bangun(MD_P, 'Chișinău (Ibu Kota)', [
      ['md_kiv_kota', 'Chișinău & Pusat Kota', 47.0105, 28.8638, 'kota', 'Chișinău|Cricova Winery|Stăuceni|Durlești|Codru|Sîngera|Ialoveni|Strășeni']
    ]),
    md_orhei: bangun(MD_P, 'Orhei & Perbukitan Tengah', [
      ['md_orh_kota', 'Orhei, Rezina & Dubăsari', 47.3833, 28.8244, 'bukit', 'Orhei|Orheiul Vechi|Telenești|Rezina|Șoldănești|Criuleni|Dubăsari']
    ]),
    md_ungheni: bangun(MD_P, 'Ungheni & Nisporeni (↔ Rumania)', [
      ['md_ung_kota', 'Ungheni, Sculeni & Nisporeni', 47.2042, 27.7958, 'mulus', 'Ungheni|Sculeni (↔ Iași Rumania)|Nisporeni|Călărași (MD)|Cornești|Pîrlița|Fălești']
    ]),
    md_balti: bangun(MD_P, 'Bălți & Moldova Utara', [
      ['md_bal_kota', 'Bălți, Sîngerei & Drochia', 47.7617, 27.9289, 'mulus', 'Bălți|Sîngerei|Glodeni|Rîșcani|Drochia|Florești (MD)']
    ]),
    md_edinet: bangun(MD_P, 'Edineț, Briceni & Ocnița', [
      ['md_edi_kota', 'Edineț, Briceni & Otaci (↔ Ukraina)', 48.1681, 27.3050, 'mulus', 'Edineț|Briceni|Cupcini|Lipcani|Dondușeni|Ocnița|Otaci (↔ Ukraina)']
    ]),
    md_soroca: bangun(MD_P, 'Soroca & Sungai Dniester Utara', [
      ['md_sor_kota', 'Soroca & Rîbnița', 48.1566, 28.2975, 'bukit', 'Soroca Fortress|Cosăuți|Camenca|Rîbnița|Bădiceni|Zgurita']
    ]),
    md_comrat: bangun(MD_P, 'Comrat & Gagauzia (Hîncești–Cimișlia)', [
      ['md_com_kota', 'Comrat, Ceadîr-Lunga & Hîncești', 46.3003, 28.6572, 'mulus', 'Comrat Gagauzia|Ceadîr-Lunga|Taraclia|Basarabeasca|Cimișlia|Leova|Hîncești']
    ]),
    md_cahul: bangun(MD_P, 'Cahul & Giurgiulești (Selatan)', [
      ['md_cahul_selatan', 'Cahul, Cantemir & Giurgiulești Port', 45.9042, 28.1992, 'mulus', 'Cahul|Giurgiulești Port (↔ Rumania)|Cantemir|Vulcănești|Slobozia Mare|Vadul lui Isac|Colibași']
    ]),
    md_causeni: bangun(MD_P, 'Căușeni & Palanca (↔ Odesa Ukraina)', [
      ['md_cau_kota', 'Căușeni, Ștefan Vodă & Palanca', 46.6367, 29.4111, 'mulus', 'Căușeni|Ștefan Vodă|Palanca (↔ Odesa Ukraina)|Tudora|Anenii Noi|Purcari Winery']
    ]),
    md_tiraspol: bangun(MD_P, 'Tiraspol & Bender (Transnistria)', [
      ['md_tir_kota', 'Tiraspol, Bender & Slobozia', 46.8427, 29.6291, 'mulus', 'Tiraspol|Bender Fortress|Slobozia MD|Grigoriopol|Dnestrovsc|Parcani']
    ])
  };
  var MD_IB = {
    md_kiv_kota: ['Islamic League Mosque Chișinău', 'Nativity Cathedral Chișinău'],
    md_orh_kota: ['Orheiul Vechi Cave Monastery', 'St. Dumitru Church Orhei'],
    md_ung_kota: ['St. Alexander Nevsky Church Ungheni', 'Hîncu Monastery'],
    md_bal_kota: ['St. Nicholas Cathedral Bălți', 'Masjid Bălți'],
    md_edi_kota: ['St. Basil the Great Church Edineț', 'Rudi Monastery'],
    md_sor_kota: ['Dormition Cathedral Soroca', 'Assumption Church Rîbnița'],
    md_com_kota: ['St. John the Baptist Cathedral Comrat', 'Masjid Comrat'],
    md_cahul_selatan: ['Sts. Archangels Michael & Gabriel Cathedral Cahul', 'Masjid Cahul'],
    md_cau_kota: ['Assumption of the Virgin Church Căușeni', 'St. George Church Ștefan Vodă'],
    md_tir_kota: ['Nativity Cathedral Tiraspol', 'Alexander Nevsky Church Bender']
  };
  var MD_POP = {
    md_chisinau: 675000, md_orhei: 225000, md_ungheni: 235000, md_balti: 315000, md_edinet: 175000,
    md_soroca: 170000, md_comrat: 245000, md_cahul: 205000, md_causeni: 130000, md_tiraspol: 135000
  };
  var A_MD = ['md_moldova', 'Moldova', MD_DATA, null, MD_IB, { luarNegeri: true, negara: 'md', penduduk: MD_POP }];

  /* === 3. BELARUS (BY) — 7 Wilayah Resmi (Kota Minsk + 6 Oblast) === */
  var BY_P = 'Belarus (Kota Minsk & 6 Oblast)';
  var BY_DATA = {
    by_minsk: bangun(BY_P, 'Kota Minsk (Ibu Kota)', [
      ['by_msq_kota', 'Minsk (Kota Ibu Kota)', 53.9006, 27.5590, 'kota', 'Minsk Independence Square|Minsk Cathedral Mosque|Victory Square Minsk|Upper Town Minsk|Nemiga|Uruchcha|Kamennaya Horka|Serebryanka']
    ]),
    by_minsk_obl: bangun(BY_P, 'Oblast Minsk (Borisov, Soligorsk & Nesvizh)', [
      ['by_mob_kota', 'Borisov, Soligorsk, Molodechno & Nesvizh', 54.2279, 28.5050, 'mulus', 'Borisov|Zhodzina|Soligorsk|Slutsk|Molodechno|Nesvizh Castle (UNESCO)|Vileyka|Maryina Horka']
    ]),
    by_brest: bangun(BY_P, 'Oblast Brest (↔ Polandia/Ukraina)', [
      ['by_brest_barat', 'Brest, Pinsk & Baranovichi', 52.0976, 23.7340, 'mulus', 'Brest Fortress (↔ Terespol Polandia)|Kobryn|Pinsk|Baranovichi|Byaroza|Luninets|Ivatsevichy|Belovezhskaya Pushcha']
    ]),
    by_grodno: bangun(BY_P, 'Oblast Grodno (↔ Polandia/Lituania)', [
      ['by_gro_kota', 'Grodno, Lida & Mir Castle', 53.6884, 23.8258, 'mulus', 'Grodno Old Castle|Lida Castle|Slonim|Volkovysk|Smorgon|Novogrudok|Mir Castle (UNESCO)|Iwie']
    ]),
    by_vitebsk: bangun(BY_P, 'Oblast Vitebsk (↔ Latvia/Lituania/Rusia)', [
      ['by_vit_kota', 'Vitebsk, Polotsk & Orsha', 55.1904, 30.2049, 'mulus', 'Vitebsk|Polotsk|Novopolotsk|Orsha (↔ Moskow Rusia)|Postavy|Glubokoye (BY)|Lepel|Braslav Lakes']
    ]),
    by_mogilev: bangun(BY_P, 'Oblast Mogilev (↔ Rusia)', [
      ['by_mog_kota', 'Mogilev, Bobruisk & Gorki', 53.9007, 30.3313, 'mulus', 'Mogilev|Bobruisk|Osipovichi|Gorki|Krichev|Bykhov|Shklov|Klimovichi']
    ]),
    by_gomel: bangun(BY_P, 'Oblast Gomel (↔ Ukraina/Rusia)', [
      ['by_gomel_timur', 'Gomel, Mozyr & Zhlobin', 52.4345, 30.9754, 'mulus', 'Gomel Palace|Mozyr|Zhlobin|Svetlogorsk|Rechitsa|Kalinkovichi|Rogachev|Dobrush']
    ])
  };
  var BY_IB = {
    by_msq_kota: ['Minsk Cathedral Mosque', 'Cathedral of Saint Virgin Mary Minsk'],
    by_mob_kota: ['Resurrection Cathedral Borisov', 'Corpus Christi Church Nesvizh'],
    by_brest_barat: ['St. Simeon Cathedral Brest', 'Masjid Brest'],
    by_gro_kota: ['Iwie Historic Tatar Mosque', 'Kalozha Church Grodno'],
    by_vit_kota: ['Assumption Cathedral Vitebsk', 'St. Sophia Cathedral Polotsk'],
    by_mog_kota: ['Three Saints Cathedral Mogilev', 'St. Nicholas Cathedral Bobruisk'],
    by_gomel_timur: ['Sts. Peter and Paul Cathedral Gomel', 'Masjid Gomel']
  };
  var BY_POP = {
    by_minsk: 1995000, by_minsk_obl: 1465000, by_brest: 1305000, by_grodno: 995000,
    by_vitebsk: 1085000, by_mogilev: 985000, by_gomel: 1340000
  };
  var A_BY = ['by_belarus', 'Belarus', BY_DATA, null, BY_IB, { luarNegeri: true, negara: 'by', penduduk: BY_POP }];

  /* === 4. RUSIA (RU) === */
  var RU_P = 'Rusia (Moskow–St. Petersburg–Volga–Kaukasus–Ural–Siberia–Timur Jauh)';
  var RU_DATA = {
    ru_moskow: bangun(RU_P, 'Rusia Eropa (Moskow, St. Petersburg, Volga & Kaukasus)', [
      ['ru_mow_kota', 'Moskow & Cincin Emas (Vladimir, Yaroslavl, Tula & Smolensk)', 55.7558, 37.6173, 'kota', 'Red Square Kremlin|Arbat|Moscow Cathedral Mosque|Khimki|Podolsk|Sergiyev Posad|Vladimir|Suzdal|Yaroslavl|Tula|Smolensk'],
      ['ru_spb_utara', 'Saint Petersburg, Kaliningrad, Novgorod & Murmansk', 59.9343, 30.3351, 'pesisir', 'Nevsky Prospekt St. Petersburg|St. Petersburg Mosque|Peterhof|Vyborg (↔ Finlandia)|Veliky Novgorod|Pskov|Petrozavodsk|Murmansk|Arkhangelsk|Kaliningrad'],
      ['ru_volga_kazan', 'Volga (Kazan, Nizhny Novgorod, Samara, Ufa & Volgograd)', 55.7887, 49.1221, 'kota', 'Kazan Kremlin & Kul Sharif|Naberezhnye Chelny|Nizhny Novgorod|Samara|Tolyatti|Saratov|Volgograd|Astrakhan|Ufa|Perm'],
      ['ru_kaukasus_selatan', 'Rusia Selatan & Kaukasus (Rostov, Krasnodar, Sochi, Grozny & Makhachkala)', 43.5855, 39.7231, 'gunung', 'Rostov-on-Don|Krasnodar|Novorossiysk|Sochi|Mineralnye Vody|Vladikavkaz (↔ Georgia)|Nalchik|Grozny Heart of Chechnya|Makhachkala|Derbent (↔ Azerbaijan)']
    ]),
    ru_siberia: bangun(RU_P, 'Ural, Siberia & Timur Jauh (Yekaterinburg, Novosibirsk, Baikal & Vladivostok)', [
      ['ru_ovb_kota', 'Ural & Siberia Barat (Yekaterinburg, Chelyabinsk, Tyumen, Omsk & Novosibirsk)', 55.0084, 82.9357, 'mulus', 'Yekaterinburg|Chelyabinsk|Tyumen|Surgut|Omsk (↔ Kazakhstan)|Novosibirsk|Tomsk|Kemerovo|Barnaul|Altai Gorno-Altaysk'],
      ['ru_baikal_timur', 'Siberia Timur (Krasnoyarsk, Irkutsk Baikal, Ulan-Ude & Yakutsk)', 52.2869, 104.3050, 'gunung', 'Krasnoyarsk|Norilsk|Abakan|Irkutsk|Listvyanka Lake Baikal|Bratsk|Ulan-Ude (↔ Mongolia)|Chita|Yakutsk'],
      ['ru_vladivostok_pasifik', 'Timur Jauh Rusia (Khabarovsk, Vladivostok, Sakhalin & Kamchatka)', 43.1155, 131.8855, 'pesisir', 'Blagoveshchensk (↔ Heihe Tiongkok)|Khabarovsk|Komsomolsk-on-Amur|Ussuriysk|Vladivostok Pacific Port|Nakhodka|Yuzhno-Sakhalinsk|Magadan|Petropavlovsk-Kamchatsky']
    ])
  };
  var A_RU = ['ru_rusia', 'Rusia', RU_DATA, null, { ru_mow_kota: ['Moscow Cathedral Mosque', 'Saint Basil\'s Cathedral'], ru_spb_utara: ['Saint Petersburg Mosque'], ru_volga_kazan: ['Kul Sharif Mosque Kazan', 'Lala Tulpan Mosque Ufa'], ru_kaukasus_selatan: ['Akhmad Kadyrov Mosque (Heart of Chechnya)', 'Juma Mosque Derbent'] }, { luarNegeri: true, negara: 'ru', penduduk: { ru_moskow: 108000000, ru_siberia: 36000000 } }];

  [A_UA, A_MD, A_BY, A_RU].forEach(function (a) {
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  });
})(typeof window !== 'undefined' ? window : this);
