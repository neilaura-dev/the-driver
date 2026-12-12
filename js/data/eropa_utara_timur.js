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

  /* === 1. UKRAINA (UA) === */
  var UA_DATA = {
    ua_kyiv: bangun('Ukraina (Kyiv–Lviv–Odesa–Dnipro–Kharkiv)', 'Ukraina (Utara, Barat, Selatan & Timur)', [
      ['ua_iev_kota', 'Kyiv & Ukraina Utara (Chernihiv, Zhytomyr, Vinnytsia & Poltava)', 50.4501, 30.5234, 'kota', 'Maidan Kyiv|Podil|Pechersk|Boryspil|Bila Tserkva|Zhytomyr|Chernihiv|Vinnytsia|Cherkasy|Poltava'],
      ['ua_lviv_barat', 'Lviv & Ukraina Barat (Karpatia, Ivano-Frankivsk, Ternopil & Uzhhorod)', 49.8397, 24.0297, 'bukit', 'Lviv Old Town (UNESCO)|Krakovets (↔ Polandia)|Lutsk|Rivne|Ternopil|Ivano-Frankivsk|Bukovel|Chernivtsi|Uzhhorod (↔ Slovakia)|Mukachevo'],
      ['ua_odesa_selatan', 'Odesa, Mykolaiv, Dnipro, Zaporizhzhia & Kharkiv', 46.4825, 30.7233, 'pesisir', 'Odesa Black Sea Port|Chornomorsk|Izmail|Mykolaiv|Kherson|Dnipro|Kryvyi Rih|Zaporizhzhia|Kharkiv|Sumy']
    ])
  };
  var A_UA = ['ua_ukraina', 'Ukraina', UA_DATA, null, { ua_iev_kota: ['Ar-Rahma Mosque Kyiv', 'Saint Sophia Cathedral Kyiv'], ua_odesa_selatan: ['Al-Salam Mosque Odesa'] }, { luarNegeri: true, negara: 'ua', penduduk: { ua_kyiv: 37000000 } }];

  /* === 2. MOLDOVA (MD) === */
  var MD_DATA = {
    md_chisinau: bangun('Moldova (Tengah, Utara, Selatan & Gagauzia)', 'Chișinău, Bălți, Orhei, Cahul & Comrat', [
      ['md_kiv_kota', 'Chișinău, Orhei, Ungheni & Soroca (Tengah & Utara)', 47.0105, 28.8638, 'mulus', 'Chișinău|Cricova|Strășeni|Orhei|Orheiul Vechi|Bălți|Soroca Fortress|Edineț|Ungheni|Sculeni / Leușeni (↔ Rumania)'],
      ['md_cahul_selatan', 'Cahul, Comrat (Gagauzia), Tiraspol & Palanca', 45.9042, 28.1992, 'mulus', 'Hîncești|Cimișlia|Comrat Gagauzia|Ceadîr-Lunga|Cahul|Giurgiulești Port|Căușeni|Bender|Tiraspol|Palanca (↔ Odesa Ukraina)']
    ])
  };
  var A_MD = ['md_moldova', 'Moldova', MD_DATA, null, { md_kiv_kota: ['Islamic League Mosque Chișinău', 'Nativity Cathedral Chișinău'] }, { luarNegeri: true, negara: 'md', penduduk: { md_chisinau: 2510000 } }];

  /* === 3. BELARUS (BY) === */
  var BY_DATA = {
    by_minsk: bangun('Belarus (6 Oblast: Minsk, Brest, Grodno, Vitebsk, Mogilev & Gomel)', 'Minsk, Brest, Grodno, Vitebsk, Mogilev & Gomel', [
      ['by_msq_kota', 'Minsk, Nesvizh, Borisov & Molodechno', 53.9006, 27.5590, 'kota', 'Minsk Independence Square|Minsk Cathedral Mosque|Zhodzina|Borisov|Soligorsk|Slutsk|Nesvizh Castle (UNESCO)|Mir Castle|Molodechno'],
      ['by_brest_barat', 'Brest, Pinsk, Baranovichi & Grodno (↔ Polandia/Lituania)', 52.0976, 23.7340, 'mulus', 'Brest Fortress (↔ Terespol Polandia)|Kobryn|Pinsk|Baranovichi|Grodno|Lida|Volkovysk|Belovezhskaya Pushcha'],
      ['by_gomel_timur', 'Gomel, Mogilev, Bobruisk & Vitebsk (↔ Rusia/Latvia)', 52.4345, 30.9754, 'mulus', 'Gomel Palace|Mozyr|Zhlobin|Mogilev|Bobruisk|Vitebsk|Polotsk|Orsha (↔ Moskow Rusia)|Novopolotsk']
    ])
  };
  var A_BY = ['by_belarus', 'Belarus', BY_DATA, null, { by_msq_kota: ['Minsk Cathedral Mosque'], by_brest_barat: ['Iwie Historic Tatar Mosque'] }, { luarNegeri: true, negara: 'by', penduduk: { by_minsk: 9200000 } }];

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
