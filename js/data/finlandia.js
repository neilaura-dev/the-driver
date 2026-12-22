/* finlandia.js — Peta Wilayah Finlandia 100% (19 Maakunnat / Regions resmi) hingga level munisipalitas (Kunta) & kota/desa. */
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
  var P = 'Finlandia (19 Maakunnat)';
  var DATA = {
    fi_helsinki: bangun(P, 'Uusimaa (Helsinki, Espoo, Vantaa, Porvoo, Lohja & Hanko)', [
      ['fi_hel_kota', 'Helsinki, Espoo, Vantaa & Kauniainen', 60.1699, 24.9384, 'kota', 'Senate Square Helsinki|Kamppi|Kallio|West Harbour (↔ Tallinn)|Suomenlinna (UNESCO)|Espoo Tapiola|Vantaa Airport|Kerava|Järvenpää', 0],
      ['fi_hel_uusimaa', 'Porvoo, Hyvinkää, Lohja & Hanko', 60.3923, 25.6651, 'pesisir', 'Porvoo Old Town|Loviisa|Hyvinkää|Mäntsälä|Nurmijärvi|Kirkkonummi|Lohja|Raasepori Tammisaari|Hanko', 0]
    ]),
    fi_varsinaissuomi: bangun(P, 'Varsinais-Suomi (Turku, Kaarina, Naantali, Salo & Uusikaupunki)', [
      ['fi_tku_kota', 'Turku, Raisio, Naantali, Salo & Loimaa', 60.4518, 22.2666, 'pesisir', 'Turku Castle|Turku Port (↔ Stockholm/Åland)|Kaarina|Raisio|Naantali|Parainen|Salo|Loimaa|Uusikaupunki|Laitila', 0]
    ]),
    fi_satakunta: bangun(P, 'Satakunta (Pori, Rauma, Kankaanpää & Huittinen)', [
      ['fi_sat_kota', 'Pori, Rauma, Ulvila, Harjavalta & Kankaanpää', 61.4851, 21.7974, 'pesisir', 'Pori Yyteri|Ulvila|Old Rauma (UNESCO)|Eura|Harjavalta|Kokemäki|Huittinen|Kankaanpää|Merikarvia', 0]
    ]),
    fi_kantahame: bangun(P, 'Kanta-Häme (Hämeenlinna, Riihimäki & Forssa)', [
      ['fi_kha_kota', 'Hämeenlinna, Riihimäki, Janakkala & Forssa', 60.9929, 24.4643, 'mulus', 'Hämeenlinna Castle|Hattula|Janakkala|Riihimäki|Hausjärvi|Loppi|Forssa|Tammela', 0]
    ]),
    fi_pirkanmaa: bangun(P, 'Pirkanmaa (Tampere, Nokia, Kangasala, Lempäälä & Sastamala)', [
      ['fi_pir_kota', 'Tampere, Nokia, Ylöjärvi, Kangasala & Valkeakoski', 61.4978, 23.7610, 'kota', 'Tampere Tammerkoski|Pirkkala|Nokia|Ylöjärvi|Kangasala|Lempäälä|Valkeakoski|Akaa|Sastamala|Orivesi|Mänttä-Vilppula', 0]
    ]),
    fi_paijathame: bangun(P, 'Päijät-Häme (Lahti, Hollola, Heinola & Orimattila)', [
      ['fi_pha_kota', 'Lahti, Hollola, Heinola & Asikkala', 60.9827, 25.6612, 'mulus', 'Lahti Ski Jump|Sibelius Hall|Hollola|Heinola|Orimattila|Asikkala Vääksy|Sysmä|Kärkölä', 0]
    ]),
    fi_kymenlaakso: bangun(P, 'Kymenlaakso (Kouvola, Kotka, Hamina & Vaalimaa)', [
      ['fi_kym_kota', 'Kouvola, Kotka, Hamina & Virolahti', 60.4664, 26.9458, 'pesisir', 'Kotka Port|Karhula|Hamina|Pyhtää|Kouvola|Kuusankoski|Miehikkälä|Vaalimaa E18 (↔ Vyborg Rusia)', 0]
    ]),
    fi_etelakarjala: bangun(P, 'Etelä-Karjala (Lappeenranta, Imatra & Saimaa)', [
      ['fi_ekr_kota', 'Lappeenranta, Imatra, Joutseno & Nuijamaa', 61.0587, 28.1887, 'mulus', 'Lappeenranta Fortress|Joutseno|Imatra Rapids|Ruokolahti|Parikkala|Taipalsaari|Luumäki|Nuijamaa (↔ Rusia)', 0]
    ]),
    fi_etelasavo: bangun(P, 'Etelä-Savo (Mikkeli, Savonlinna & Pieksämäki)', [
      ['fi_esv_kota', 'Mikkeli, Savonlinna, Pieksämäki & Juva', 61.6887, 27.2721, 'mulus', 'Mikkeli|Mäntyharju|Kangasniemi|Juva|Savonlinna Olavinlinna|Kerimäki|Punkaharju|Pieksämäki|Sulkava', 0]
    ]),
    fi_pohjoissavo: bangun(P, 'Pohjois-Savo (Kuopio, Iisalmi, Varkaus & Siilinjärvi)', [
      ['fi_psv_kota', 'Kuopio, Siilinjärvi, Varkaus & Iisalmi', 62.8924, 27.6770, 'mulus', 'Kuopio Puijo|Tahko Nilsiä|Siilinjärvi|Lapinlahti|Iisalmi|Kiuruvesi|Varkaus|Leppävirta|Suonenjoki', 0]
    ]),
    fi_pohjoiskarjala: bangun(P, 'Pohjois-Karjala (Joensuu, Lieksa, Kitee & Koli)', [
      ['fi_pkr_kota', 'Joensuu, Lieksa, Nurmes, Outokumpu & Kitee', 62.6010, 29.7636, 'mulus', 'Joensuu|Kontiolahti|Liperi|Outokumpu|Koli National Park|Lieksa|Nurmes|Ilomantsi|Kitee', 0]
    ]),
    fi_keskisuomi: bangun(P, 'Keski-Suomi (Jyväskylä, Jämsä, Äänekoski & Keuruu)', [
      ['fi_ksm_kota', 'Jyväskylä, Laukaa, Jämsä, Äänekoski & Keuruu', 62.2426, 25.7473, 'mulus', 'Jyväskylä|Muurame|Laukaa|Äänekoski|Saarijärvi|Viitasaari|Jämsä Himos|Keuruu|Petäjävesi (UNESCO)', 0]
    ]),
    fi_etelapohjanmaa: bangun(P, 'Etelä-Pohjanmaa (Seinäjoki, Lapua, Kurikka & Kauhajoki)', [
      ['fi_epj_kota', 'Seinäjoki, Lapua, Kurikka, Kauhajoki & Alavus', 62.7903, 22.8403, 'mulus', 'Seinäjoki|Ilmajoki|Kurikka|Kauhajoki|Lapua|Kauhava|Alavus|Ähtäri|Alajärvi', 0]
    ]),
    fi_pohjanmaa: bangun(P, 'Pohjanmaa / Ostrobothnia (Vaasa, Jakobstad, Korsholm & Kristinestad)', [
      ['fi_pj_kota', 'Vaasa, Korsholm, Jakobstad & Närpes', 63.0951, 21.6165, 'pesisir', 'Vaasa Port (↔ Umeå Swedia)|Kvarken Archipelago (UNESCO)|Korsholm|Laihela|Jakobstad (Pietarsaari)|Nykarleby|Närpes|Kristinestad', 0]
    ]),
    fi_keskipohjanmaa: bangun(P, 'Keski-Pohjanmaa (Kokkola, Kannus & Kaustinen)', [
      ['fi_kpj_kota', 'Kokkola, Kannus, Kaustinen & Veteli', 63.8385, 23.1307, 'pesisir', 'Kokkola Neristan|Kälviä|Kannus|Toholampi|Kaustinen|Veteli|Perho|Halsua', 0]
    ]),
    fi_pohjoispohjanmaa: bangun(P, 'Pohjois-Pohjanmaa (Oulu, Raahe, Ylivieska & Kuusamo)', [
      ['fi_ppj_kota', 'Oulu, Kempele, Raahe, Ylivieska & Kuusamo', 65.0121, 25.4651, 'mulus', 'Oulu|Kempele|Liminka|Ii|Raahe|Kalajoki|Ylivieska|Oulainen|Nivala|Pudasjärvi|Kuusamo Ruka', 0]
    ]),
    fi_kainuu: bangun(P, 'Kainuu (Kajaani, Sotkamo, Kuhmo & Suomussalmi)', [
      ['fi_kai_kota', 'Kajaani, Sotkamo, Kuhmo & Suomussalmi', 64.2222, 27.7278, 'mulus', 'Kajaani|Paltamo|Sotkamo Vuokatti|Kuhmo|Suomussalmi|Hyrynsalmi|Puolanka|Ristijärvi', 0]
    ]),
    fi_lappi: bangun(P, 'Lappi / Lapland (Rovaniemi, Kemi, Tornio, Levi, Inari & Utsjoki)', [
      ['fi_lap_kota', 'Rovaniemi, Kemi, Tornio & Kemijärvi (Lapland Selatan)', 66.5039, 25.7294, 'gunung', 'Rovaniemi Santa Claus Village|Ranua|Kemi SnowCastle|Tornio (↔ Haparanda Swedia)|Kemijärvi|Posio|Salla|Ylitornio', 0],
      ['fi_lap_utara', 'Kittilä (Levi), Sodankylä, Inari & Utsjoki (Arktik)', 68.9060, 27.0275, 'gunung', 'Kittilä Levi|Kolari Ylläs|Muonio|Enontekiö Kilpisjärvi (↔ Tromsø)|Sodankylä|Ivalo|Saariselkä|Inari|Utsjoki (↔ Finnmark Norwegia)', 0]
    ]),
    fi_ahvenanmaa: bangun(P, 'Ahvenanmaa / Åland (Mariehamn, Jomala, Eckerö & Sund)', [
      ['fi_ald_kota', 'Mariehamn, Eckerö, Jomala & Sund (Åland)', 60.0973, 19.9348, 'pesisir', 'Mariehamn Port (↔ Turku & Stockholm)|Jomala|Finström|Eckerö|Hammarland|Sund Kastelholm|Saltvik|Föglö', 1]
    ])
  };
  var IBADAH_FI = {
    fi_hel_kota: ['Islam-talo Helsinki', 'Helsinki Cathedral'],
    fi_hel_uusimaa: ['Porvoo Cathedral', 'Järvenpää Tatar Mosque'],
    fi_tku_kota: ['Turku Cathedral', 'Turku Islamic Mosque'],
    fi_sat_kota: ['Central Pori Church', 'Church of the Holy Cross Rauma'],
    fi_kha_kota: ['Hämeenlinna Church', 'Hattula Holy Cross Church'],
    fi_pir_kota: ['Tampere Islamic Congregation Mosque', 'Tampere Cathedral'],
    fi_pha_kota: ['Church of the Cross Lahti'],
    fi_kym_kota: ['Kotka Church', 'Kouvola Central Church'],
    fi_ekr_kota: ['Lappeenranta Church', 'Church of the Three Crosses Imatra'],
    fi_esv_kota: ['Mikkeli Cathedral', 'Savonlinna Cathedral'],
    fi_psv_kota: ['Kuopio Cathedral', 'Kuopio Mosque'],
    fi_pkr_kota: ['Joensuu Church', 'Pielisensuu Church'],
    fi_ksm_kota: ['Jyväskylä City Church', 'Petäjävesi Old Church (UNESCO)'],
    fi_epj_kota: ['Lakeuden Risti Seinäjoki', 'Lapua Cathedral'],
    fi_pj_kota: ['Vaasa Church', 'Holy Trinity Church Vaasa'],
    fi_kpj_kota: ['Kokkola Church', 'Kaustinen Church'],
    fi_ppj_kota: ['Oulu Cathedral', 'Oulu Mosque'],
    fi_kai_kota: ['Kajaani Church', 'Sotkamo Church'],
    fi_lap_kota: ['Rovaniemi Church', 'Kemi Church'],
    fi_lap_utara: ['Inari Sami Church', 'Sodankylä Old Church'],
    fi_ald_kota: ['St. Göran\'s Church Mariehamn']
  };
  var A_FI = ['fi_finlandia', 'Finlandia', DATA, null, IBADAH_FI, { luarNegeri: true, negara: 'fi', penduduk: { fi_helsinki: 1760000, fi_varsinaissuomi: 490000, fi_satakunta: 212000, fi_kantahame: 170000, fi_pirkanmaa: 540000, fi_paijathame: 204000, fi_kymenlaakso: 159000, fi_etelakarjala: 125000, fi_etelasavo: 130000, fi_pohjoissavo: 248000, fi_pohjoiskarjala: 162000, fi_keskisuomi: 273000, fi_etelapohjanmaa: 190000, fi_pohjanmaa: 178000, fi_keskipohjanmaa: 68000, fi_pohjoispohjanmaa: 418000, fi_kainuu: 70000, fi_lappi: 176000, fi_ahvenanmaa: 31000 } }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, A_FI);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(A_FI); }
})(typeof window !== 'undefined' ? window : this);
