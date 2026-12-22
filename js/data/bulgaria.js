/* bulgaria.js — Peta Wilayah Republik Bulgaria LENGKAP 28/28 Oblast hingga level obshtina/kota & desa.
   Menghubungkan Turki (Kapitan Andreevo–Kapıkule), Yunani (Kulata–Promachonas), Makedonia Utara, Serbia (Kalotina–Gradina), dan Rumania (Ruse–Giurgiu & Vidin–Calafat). Zona waktu EET (UTC+2). */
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

  var BB = 'Bulgaria Barat & Pegunungan Balkan Barat (9 Oblast)';
  var BG_BARAT = {
    bg_sofia: bangun(BB, 'Sofia City (Ibu Kota · Vitosha, Boyana & Bankya)', [
      ['bg_sof_kota', 'Sofia Center, Lozenets, Mladost, Boyana & Bankya', 42.6977, 23.3219, 'kota', 'Vitosha Blvd|Alexander Nevsky|Banya Bashi Mosque|Lozenets|Mladost|Lyulin|Boyana Church (UNESCO)|Bankya|Pancharevo']
    ]),
    bg_sofiaprov: bangun(BB, 'Sofia Province (Samokov Borovets, Botevgrad, Slivnitsa & Koprivshtitsa)', [
      ['bg_sfo_kota', 'Samokov, Botevgrad, Ihtiman, Koprivshtitsa & Kalotina', 42.9069, 23.7917, 'gunung', 'Samokov|Borovets Ski|Botevgrad|Pravets|Etropole|Pirdop|Koprivshtitsa|Ihtiman|Kostenets|Slivnitsa|Kalotina (↔ Serbia)']
    ]),
    bg_pernik: bangun(BB, 'Pernik (Pernik, Radomir, Breznik & Tran)', [
      ['bg_prn_kota', 'Pernik, Radomir, Breznik, Tran & Zemen', 42.6052, 23.0378, 'bukit', 'Pernik Krakra|Batanovtsi|Radomir|Breznik|Tran Gorge|Zemen Monastery']
    ]),
    bg_kyustendil: bangun(BB, 'Kyustendil (Kyustendil, Dupnitsa, Biara Rila & Gyueshevo)', [
      ['bg_kyu_kota', 'Kyustendil, Dupnitsa, Sapareva Banya & Rila', 42.2869, 22.6939, 'gunung', 'Kyustendil|Gyueshevo (↔ Makedonia Utara)|Dupnitsa|Sapareva Banya|Seven Rila Lakes|Rila Town|Rila Monastery (UNESCO)|Bobov Dol']
    ]),
    bg_blagoevgrad: bangun(BB, 'Blagoevgrad (Blagoevgrad, Bansko, Sandanski, Petrich & Kulata)', [
      ['bg_blg_kota', 'Blagoevgrad, Bansko, Razlog, Sandanski & Kulata', 42.0209, 23.0943, 'gunung', 'Blagoevgrad|Simitli|Razlog|Bansko Pirin|Gotse Delchev|Sandanski|Melnik|Petrich|Kulata (↔ Promachonas Yunani)']
    ]),
    bg_vratsa: bangun(BB, 'Vratsa (Vratsa, Mezdra, Byala Slatina, Kozloduy & Oryahovo)', [
      ['bg_vra_kota', 'Vratsa, Mezdra, Kozloduy & Oryahovo', 43.2102, 23.5529, 'bukit', 'Vratsa|Ledenika Cave|Mezdra|Roman|Byala Slatina|Knezha|Kozloduy|Oryahovo Danube Ferry']
    ]),
    bg_montana: bangun(BB, 'Montana (Montana, Lom, Berkovitsa & Varshets)', [
      ['bg_mon_kota', 'Montana, Lom, Berkovitsa, Varshets & Chiprovtsi', 43.4085, 23.2257, 'mulus', 'Montana|Lom Danube Port|Berkovitsa|Varshets Spa|Chiprovtsi|Valchedram|Boychinovtsi']
    ]),
    bg_vidin: bangun(BB, 'Vidin (Vidin, Belogradchik, Kula & Jembatan Danube)', [
      ['bg_vid_kota', 'Vidin, Belogradchik, Bregovo & Kula', 43.9962, 22.8679, 'mulus', 'Vidin Baba Vida|New Europe Bridge (↔ Calafat Rumania)|Bregovo|Kula|Belogradchik Rocks|Magura Cave|Dimovo']
    ]),
    bg_lovech: bangun(BB, 'Lovech (Lovech, Troyan, Teteven, Lukovit & Apriltsi)', [
      ['bg_lov_kota', 'Lovech, Troyan, Teteven & Lukovit', 43.1370, 24.7142, 'bukit', 'Lovech Covered Bridge|Devetashka Cave|Krushuna Falls|Troyan Monastery|Apriltsi|Teteven|Yablanitsa|Lukovit']
    ])
  };

  var BT = 'Bulgaria Tengah, Thrace & Lembah Mawar (9 Oblast)';
  var BG_TENGAH = {
    bg_plovdiv: bangun(BT, 'Plovdiv (Plovdiv, Asenovgrad, Karlovo, Hisarya & Rakovski)', [
      ['bg_plv_kota', 'Plovdiv, Asenovgrad, Karlovo, Hisarya & Stamboliyski', 42.1354, 24.7453, 'kota', 'Plovdiv Old Town|Kapana|Dzhumaya Mosque|Asenovgrad|Bachkovo Monastery|Karlovo|Sopot|Hisarya|Rakovski|Parvomay']
    ]),
    bg_pazardzhik: bangun(BT, 'Pazardzhik (Pazardzhik, Velingrad, Panagyurishte & Peshtera)', [
      ['bg_paz_kota', 'Pazardzhik, Velingrad, Panagyurishte & Batak', 42.1928, 24.3336, 'bukit', 'Pazardzhik|Septemvri|Velingrad Spa|Batak Lake|Peshtera|Bratsigovo|Panagyurishte|Strelcha']
    ]),
    bg_smolyan: bangun(BT, 'Smolyan (Smolyan, Pamporovo, Chepelare, Devin & Zlatograd)', [
      ['bg_sml_kota', 'Smolyan, Pamporovo, Devin, Madan & Zlatograd', 41.5774, 24.7011, 'gunung', 'Smolyan|Pamporovo Ski|Chepelare|Shiroka Laka|Devin|Trigrad Gorge|Madan|Rudozem|Zlatograd']
    ]),
    bg_kardzhali: bangun(BT, 'Kardzhali (Kardzhali, Momchilgrad, Krumovgrad & Perperikon)', [
      ['bg_krd_kota', 'Kardzhali, Perperikon, Momchilgrad & Makaza', 41.6338, 25.3777, 'bukit', 'Kardzhali|Perperikon|Stone Mushrooms|Ardino Devil\'s Bridge|Momchilgrad|Dzhebel|Krumovgrad|Makaza (↔ Yunani)']
    ]),
    bg_haskovo: bangun(BT, 'Haskovo (Haskovo, Dimitrovgrad, Harmanli, Svilengrad & Kapitan Andreevo)', [
      ['bg_hsk_kota', 'Haskovo, Dimitrovgrad, Harmanli & Svilengrad', 41.9344, 25.5556, 'tol', 'Haskovo|Dimitrovgrad|Harmanli|Lyubimets|Svilengrad|Mezek|Kapitan Andreevo (↔ Kapıkule Turki)|Ivaylovgrad']
    ]),
    bg_starazagora: bangun(BT, 'Stara Zagora (Stara Zagora, Kazanlak, Chirpan & Radnevo)', [
      ['bg_stz_kota', 'Stara Zagora, Kazanlak Rose Valley, Shipka & Chirpan', 42.4258, 25.6345, 'kota', 'Stara Zagora|Kazanlak Thracian Tomb (UNESCO)|Shipka Pass|Buzludzha|Pavel Banya|Chirpan|Radnevo|Galabovo']
    ]),
    bg_gabrovo: bangun(BT, 'Gabrovo (Gabrovo, Sevlievo, Tryavna & Dryanovo)', [
      ['bg_gab_kota', 'Gabrovo, Etar, Sevlievo, Tryavna & Dryanovo', 42.8742, 25.3187, 'bukit', 'Gabrovo|Etar Museum|Bozhentsi|Tryavna|Dryanovo Monastery|Sevlievo']
    ]),
    bg_velikotarnovo: bangun(BT, 'Veliko Tarnovo (Veliko Tarnovo, Gorna Oryahovitsa, Svishtov & Elena)', [
      ['bg_vt_kota', 'Veliko Tarnovo, Arbanasi, Svishtov & Pavlikeni', 43.0757, 25.6172, 'bukit', 'Veliko Tarnovo Tsarevets|Arbanasi|Gorna Oryahovitsa|Lyaskovets|Elena|Pavlikeni|Polski Trambesh|Svishtov Danube']
    ]),
    bg_pleven: bangun(BT, 'Pleven (Pleven, Cherven Bryag, Levski, Belene & Nikopol)', [
      ['bg_ple_kota', 'Pleven, Cherven Bryag, Belene & Nikopol', 43.4170, 24.6067, 'mulus', 'Pleven Panorama|Kaylaka|Dolni Dabnik|Cherven Bryag|Levski|Belene|Nikopol Danube|Gulyantsi']
    ])
  };

  var BR = 'Bulgaria Timur, Danube & Pesisir Laut Hitam (10 Oblast)';
  var BG_TIMUR = {
    bg_varna: bangun(BR, 'Varna (Varna, Golden Sands, Devnya, Provadia & Byala)', [
      ['bg_var_kota', 'Varna, Golden Sands, Aksakovo, Devnya & Provadia', 43.2141, 27.9147, 'pesisir', 'Varna Sea Garden|Asparuhovo|Golden Sands|Aladzha|Aksakovo|Beloslav|Devnya|Provadia|Dolni Chiflik|Byala (Varna)']
    ]),
    bg_burgas: bangun(BR, 'Burgas (Burgas, Nessebar, Sunny Beach, Pomorie, Sozopol & Tsarevo)', [
      ['bg_bur_kota', 'Burgas, Nessebar, Pomorie, Sozopol & Karnobat', 42.5048, 27.4626, 'pesisir', 'Burgas Port|Pomorie|Old Nessebar (UNESCO)|Sunny Beach|Sveti Vlas|Sozopol|Primorsko|Tsarevo|Aytos|Karnobat']
    ]),
    bg_dobrich: bangun(BR, 'Dobrich (Dobrich, Balchik, Kavarna, Albena & Shabla)', [
      ['bg_dob_kota', 'Dobrich, Balchik, Albena, Kavarna & General Toshevo', 43.5726, 27.8273, 'pesisir', 'Dobrich|Albena|Balchik Palace|Kavarna|Cape Kaliakra|Shabla|General Toshevo|Tervel']
    ]),
    bg_shumen: bangun(BR, 'Shumen (Shumen, Madara, Veliki Preslav & Novi Pazar)', [
      ['bg_shu_kota', 'Shumen, Madara, Pliska, Veliki Preslav & Novi Pazar', 43.2712, 26.9361, 'mulus', 'Shumen|Tombul Mosque|Madara Rider (UNESCO)|Pliska|Novi Pazar|Veliki Preslav|Smyadovo|Kaolinovo']
    ]),
    bg_targovishte: bangun(BR, 'Targovishte (Targovishte, Popovo, Omurtag & Antonovo)', [
      ['bg_tar_kota', 'Targovishte, Popovo, Omurtag & Opaka', 43.2512, 26.5721, 'mulus', 'Targovishte|Misionis|Popovo|Omurtag|Antonovo|Opaka']
    ]),
    bg_razgrad: bangun(BR, 'Razgrad (Razgrad, Isperih Sveshtari, Kubrat & Zavet)', [
      ['bg_raz_kota', 'Razgrad, Isperih, Kubrat & Loznitsa', 43.5337, 26.5241, 'mulus', 'Razgrad Abritus|Ibrahim Pasha Mosque|Isperih|Sveshtari Tomb (UNESCO)|Kubrat|Zavet|Loznitsa|Tsar Kaloyan']
    ]),
    bg_ruse: bangun(BR, 'Ruse (Ruse, Byala, Vetovo, Ivanovo & Danube Bridge)', [
      ['bg_rus_kota', 'Ruse, Ivanovo, Byala & Tutrakan Road', 43.8356, 25.9657, 'kota', 'Ruse Liberty Square|Danube Bridge (↔ Giurgiu Rumania)|Basarbovo|Ivanovo Rock Churches (UNESCO)|Dve Mogili|Byala (Ruse)|Vetovo|Slivo Pole']
    ]),
    bg_silistra: bangun(BR, 'Silistra (Silistra, Tutrakan, Dulovo & Srebarna UNESCO)', [
      ['bg_sil_kota', 'Silistra, Srebarna, Tutrakan & Dulovo', 44.1147, 27.2672, 'mulus', 'Silistra|Srebarna Lake (UNESCO)|Ostrov Ferry (↔ Rumania)|Tutrakan|Glavinitsa|Dulovo|Alfatar|Kaynardzha']
    ]),
    bg_sliven: bangun(BR, 'Sliven (Sliven, Nova Zagora, Kotel, Zheravna & Tvarditsa)', [
      ['bg_sli_kota', 'Sliven, Nova Zagora, Kotel & Zheravna', 42.6817, 26.3229, 'bukit', 'Sliven Sinite Kamani|Nova Zagora|Tvarditsa|Kotel|Zheravna Wooden Village|Gradets']
    ]),
    bg_yambol: bangun(BR, 'Yambol (Yambol, Elhovo, Straldzha & Pos Lesovo ↔ Turki)', [
      ['bg_yam_kota', 'Yambol, Kabile, Straldzha, Elhovo & Lesovo', 42.4842, 26.5035, 'mulus', 'Yambol Bezisten|Kabile Ancient|Straldzha|Tundzha|Bolyarovo|Elhovo|Lesovo (↔ Hamzabeyli Turki)']
    ])
  };

  var PENDUDUK_BG = {
    bg_sofia: 1280000, bg_plovdiv: 635000, bg_varna: 432000, bg_burgas: 380000, bg_starazagora: 296000,
    bg_blagoevgrad: 292000, bg_sofiaprov: 231000, bg_pleven: 226000, bg_pazardzhik: 229000, bg_velikotarnovo: 207000,
    bg_haskovo: 211000, bg_ruse: 193000, bg_sliven: 172000, bg_vratsa: 152000, bg_dobrich: 150000,
    bg_shumen: 151000, bg_kardzhali: 141000, bg_lovech: 116000, bg_montana: 119000, bg_pernik: 114000,
    bg_yambol: 109000, bg_kyustendil: 111000, bg_razgrad: 103000, bg_gabrovo: 98000, bg_targovishte: 98000,
    bg_silistra: 97000, bg_smolyan: 96000, bg_vidin: 75000
  };
  var IBADAH_BG = {
    bg_sof_kota: ['Alexander Nevsky Cathedral Sofia', 'Banya Bashi Mosque Sofia'],
    bg_sfo_kota: ['Metropolitan Church Samokov', 'Koprivshtitsa Assumption Church'],
    bg_prn_kota: ['St. Ivan Rilski Church Pernik', 'Zemen Monastery'],
    bg_kyu_kota: ['Rila Monastery (UNESCO)', 'Fatih Mehmed Mosque Kyustendil'],
    bg_blg_kota: ['Presentation of the Virgin Church Blagoevgrad'],
    bg_vra_kota: ['Holy Ascension Cathedral Vratsa'],
    bg_mon_kota: ['St. Cyril and Methodius Church Montana'],
    bg_vid_kota: ['St. Dimitar Cathedral Vidin', 'Osman Pazvantoglu Mosque Vidin'],
    bg_lov_kota: ['Troyan Monastery', 'Holy Trinity Cathedral Lovech'],
    bg_plv_kota: ['Dzhumaya Mosque Plovdiv', 'Bachkovo Monastery'],
    bg_paz_kota: ['Cathedral of the Dormition Pazardzhik'],
    bg_sml_kota: ['St. Vissarion Cathedral Smolyan'],
    bg_krd_kota: ['Kardzhali Mosque', 'St. John the Baptist Monastery Kardzhali'],
    bg_hsk_kota: ['Eski Mosque Haskovo', 'St. Bogoroditsa Church Haskovo'],
    bg_stz_kota: ['St. Dimitar Church Stara Zagora', 'Eski Mosque Stara Zagora'],
    bg_gab_kota: ['Dryanovo Monastery', 'Assumption Church Gabrovo'],
    bg_vt_kota: ['Nativity Cathedral Veliko Tarnovo'],
    bg_ple_kota: ['St. George Chapel Mausoleum Pleven'],
    bg_var_kota: ['Dormition of the Theotokos Cathedral Varna', 'Aziziye Mosque Varna'],
    bg_bur_kota: ['Sts. Cyril and Methodius Cathedral Burgas'],
    bg_dob_kota: ['St. George Church Dobrich'],
    bg_shu_kota: ['Tombul Mosque Shumen'],
    bg_tar_kota: ['St. Ivan Rilski Church Targovishte'],
    bg_raz_kota: ['Ibrahim Pasha Mosque Razgrad'],
    bg_rus_kota: ['Holy Trinity Cathedral Ruse', 'Ivanovo Rock Churches (UNESCO)'],
    bg_sil_kota: ['Sts. Peter and Paul Cathedral Silistra'],
    bg_sli_kota: ['St. Dimitar Cathedral Sliven'],
    bg_yam_kota: ['Eski Mosque Yambol', 'St. George Church Yambol']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_BG, { luarNegeri: true, negara: 'bg', penduduk: PENDUDUK_BG }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('bg_barat', 'Bulgaria Barat & Sofia (9 Oblast)', BG_BARAT);
  daftar('bg_tengah', 'Bulgaria Tengah & Thrace (9 Oblast)', BG_TENGAH);
  daftar('bg_timur', 'Bulgaria Timur, Danube & Laut Hitam (10 Oblast)', BG_TIMUR);
})(typeof window !== 'undefined' ? window : this);
