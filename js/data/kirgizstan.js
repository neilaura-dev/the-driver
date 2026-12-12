/* kirgizstan.js — Peta Wilayah Kirgizstan LENGKAP 9 Wilayah Tingkat Satu (7 Oblast + 2 Kota Republik: Bishkek, Osh).
   Menghubungkan Kazakhstan (Korday), Tiongkok (Irkeshtam/Torugart), Uzbekistan (Osh–Andijan), dan Tajikistan (Pamir M41). Zona waktu KGT (UTC+6). */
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

  var KG_UTARA = 'Kirgizstan Utara (Bishkek–Chuy–Issyk-Kul–Naryn)';
  var DATA_UTARA = {
    kg_bishkek: bangun(KG_UTARA, 'Kota Bishkek (Ibu Kota Kirgizstan)', [
      ['kg_fru_kota', 'Ala-Too Square, Osh Bazaar & Ala-Archa', 42.8746, 74.5698, 'kota', 'Ala-Too Square|Osh Bazaar|Imam Sarakhsi Central Mosque|Ala-Archa Gorge|Dordoi Bazaar|Pervomaysky|Sverdlovsky|Oktyabrsky|Leninsky|Manas Airport']
    ]),
    kg_chuy: bangun(KG_UTARA, 'Oblast Chuy (Tokmok–Korday ↔ Almaty)', [
      ['kg_chu_kota', 'Tokmok (Menara Burana), Kant, Sokuluk & Pos Korday', 42.8419, 75.3015, 'mulus', 'Burana Tower Tokmok|Ak-Jol Border (↔ Korday Kazakhstan)|Kant|Kara-Balta|Sokuluk|Belovodskoye|Kemin|Chon-Kemin|Shopokov|Lebedinovka']
    ]),
    kg_talas: bangun(KG_UTARA, 'Oblast Talas', [
      ['kg_tls_kota', 'Talas, Manas Ordo, Bakay-Ata & Kyzyl-Adyr', 42.5228, 72.2427, 'gunung', 'Talas|Manas Ordo Complex|Besh-Tash|Bakay-Ata|Kyzyl-Adyr|Pokrovka|Kirov Reservoir|Sheker']
    ]),
    kg_issyk_kul: bangun(KG_UTARA, 'Oblast Issyk-Kul (Danau Alpen Issyk-Kul–Karakol)', [
      ['kg_isk_kota', 'Cholpon-Ata, Karakol, Bokonbayevo & Balykchy', 42.4907, 78.3936, 'gunung', 'Cholpon-Ata|Lake Issyk-Kul|Karakol Dungan Mosque|Jeti-Oguz|Balykchy|Bokonbayevo|Tamga|Kyzyl-Suu|Tup|Barskoon|Grigorievka|Altyn-Arashan']
    ]),
    kg_naryn: bangun(KG_UTARA, 'Oblast Naryn (Song-Kul–Torugart Pass)', [
      ['kg_nar_kota', 'Naryn, Kochkor, Tash Rabat & Torugart Pass', 41.4287, 75.9911, 'gunung', 'Naryn|Song-Kul Lake|Tash Rabat Caravanserai|At-Bashi|Torugart Pass (↔ Xinjiang Tiongkok)|Kochkor|Chaek|Baetov|Jumgal|Kazarman']
    ])
  };

  var KG_SELATAN = 'Kirgizstan Selatan (Osh–Jalal-Abad–Batken–Irkeshtam)';
  var DATA_SELATAN = {
    kg_jalalabad: bangun(KG_SELATAN, 'Oblast Jalal-Abad (Arslanbob–Toktogul)', [
      ['kg_jlb_kota', 'Jalal-Abad, Toktogul, Tash-Komur & Arslanbob', 40.9333, 73.0000, 'gunung', 'Jalal-Abad|Arslanbob Walnut Forest|Toktogul Reservoir|Sary-Chelek|Bazar-Korgon|Tash-Komur|Kara-Kul|Mailuu-Suu|Kerben|Suzak|Kochkor-Ata']
    ]),
    kg_osh_city: bangun(KG_SELATAN, 'Kota Osh (Gerbang Uzbekistan & Pamir)', [
      ['kg_oss_kota', 'Sulaiman-Too Sacred Mountain & Jayma Bazaar', 40.5140, 72.8161, 'kota', 'Sulaiman-Too (UNESCO)|Jayma Bazaar Osh|Dustlik Border (↔ Andijan Uzbekistan)|Ak-Buura River|Navoi Park Osh|Toloikon|Kyrgyz-Chek|Alay Square']
    ]),
    kg_osh: bangun(KG_SELATAN, 'Oblast Osh (Sary-Tash–Irkeshtam ↔ Kashgar Tiongkok)', [
      ['kg_osh_kota', 'Uzgen, Kara-Suu, Nookat, Sary-Tash & Pos Irkeshtam', 40.2000, 73.2500, 'gunung', 'Uzgen Minaret|Sary-Tash (Simpang Pamir M41)|Irkeshtam Pass (↔ Kashgar Tiongkok)|Alay Valley|Kara-Suu|Nookat|Gulcha|Aravan|Kara-Kulja|Daroot-Korgon']
    ]),
    kg_batken: bangun(KG_SELATAN, 'Oblast Batken', [
      ['kg_btk_kota', 'Batken, Kyzyl-Kiya, Kadamjay & Razzaqov', 40.0626, 70.8194, 'gunung', 'Batken|Kyzyl-Kiya|Razzaqov (Isfana)|Aigul Flower Reserve|Kadamjay|Sulukta|Aidarken|Leilek|Kara-Bulak']
    ])
  };

  var PENDUDUK_KG = {
    kg_bishkek: 1145000, kg_chuy: 1060000, kg_talas: 280000, kg_issyk_kul: 535000, kg_naryn: 310000,
    kg_jalalabad: 1320000, kg_osh_city: 365000, kg_osh: 1480000, kg_batken: 580000
  };
  var IBADAH_KG = {
    kg_fru_kota: ['Imam Sarakhsi Central Mosque Bishkek'],
    kg_isk_kota: ['Dungan Mosque Karakol']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_KG, { luarNegeri: true, negara: 'kg', penduduk: PENDUDUK_KG }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('kg_utara', 'Kirgizstan Utara (Bishkek–Chuy–Issyk-Kul–Naryn)', DATA_UTARA);
  daftar('kg_selatan', 'Kirgizstan Selatan (Osh–Jalal-Abad–Batken)', DATA_SELATAN);
})(typeof window !== 'undefined' ? window : this);
