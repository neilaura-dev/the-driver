/* azerbaijan.js — Peta Wilayah Azerbaijan LENGKAP 10 Wilayah (Baku, Absheron, Ganja, Gazakh–Red Bridge, Shaki, Guba, Lankaran–Astara, Central Aran, Karabakh, Nakhchivan).
   Menghubungkan Iran (Astara ↔ Rasht & Julfa), Georgia (Red Bridge ↔ Kvemo Kartli), dan Rusia (Samur ↔ Derbent). Zona waktu AZT (UTC+4). */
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

  var AZ_TIMUR = 'Azerbaijan Timur & Laut Kaspia (Baku–Absheron–Guba–Astara)';
  var DATA_TIMUR = {
    az_baku: bangun(AZ_TIMUR, 'Kota Baku (Ibu Kota · Icherisheher)', [
      ['az_bak_kota', 'Icherisheher, Flame Towers, Narimanov & Baku Boulevard', 40.4093, 49.8671, 'kota', 'Icherisheher (Old City UNESCO)|Flame Towers|Heydar Mosque|Bibi-Heybat Mosque|Baku Port|Nasimi|Yasamal|Narimanov|Sabail|Nizami Baku|Khatai|Pirallahi|Mardakan']
    ]),
    az_absheron: bangun(AZ_TIMUR, 'Absheron–Khizi (Sumqayit–Gobustan)', [
      ['az_abs_kota', 'Sumqayit, Khirdalan, Khizi & Gobustan', 40.5897, 49.6686, 'pesisir', 'Sumqayit|Gobustan Rock Art (UNESCO)|Yanar Dag|Ateshgah Fire Temple|Khirdalan|Khizi|Altiaghaj|Novkhani|Saray|Masazir']
    ]),
    az_quba: bangun(AZ_TIMUR, 'Guba–Khachmaz (Pos Samur ↔ Derbent Rusia)', [
      ['az_qub_kota', 'Guba, Khachmaz, Gusar, Shahdag & Pos Samur', 41.3611, 48.5134, 'gunung', 'Guba|Shahdag Mountain Resort|Khinalug|Samur Border (↔ Derbent Dagestan Rusia)|Gusar|Khachmaz|Nabran|Shabran|Siyazan|Qirmizi Qesebe']
    ]),
    az_lankaran: bangun(AZ_TIMUR, 'Lankaran–Astara (Pos Astara ↔ Rasht Iran)', [
      ['az_lnk_kota', 'Lankaran, Masalli, Lerik & Pos Astara', 38.7543, 48.8506, 'pesisir', 'Lankaran|Hirkan National Park|Masalli|Astara Border (↔ Rasht Iran)|Lerik|Yardimli|Jalilabad|Liman|Istisu']
    ]),
    az_aran: bangun(AZ_TIMUR, 'Central Aran (Mingachevir–Yevlakh–Shirvan)', [
      ['az_arn_kota', 'Mingachevir, Yevlakh, Shirvan & Goychay', 40.7699, 47.0489, 'mulus', 'Mingachevir Reservoir|Yevlakh|Goychay|Kurdamir|Shirvan|Salyan|Sabirabad|Imishli|Saatli|Aghdash|Ujar|Zardab']
    ])
  };

  var AZ_BARAT = 'Azerbaijan Barat, Karabakh & Nakhchivan (Ganja–Shaki–Shusha–Nakhchivan)';
  var DATA_BARAT = {
    az_ganja: bangun(AZ_BARAT, 'Ganja–Dashkasan (Kota Kedua Azerbaijan)', [
      ['az_gnj_kota', 'Ganja, Goygol, Goranboy & Naftalan', 40.6828, 46.3606, 'kota', 'Ganja Nizami Mausoleum|Lake Goygol|Naftalan|Shamkir|Dashkasan|Samukh|Goranboy|Gadabay|Hajikend']
    ]),
    az_qazakh: bangun(AZ_BARAT, 'Gazakh–Tovuz (Pos Red Bridge ↔ Georgia)', [
      ['az_qaz_kota', 'Gazakh, Tovuz, Aghstafa & Pos Red Bridge', 41.0925, 45.3656, 'mulus', 'Gazakh|Tovuz|Red Bridge Border (↔ Kvemo Kartli Georgia)|Aghstafa|Goyazan|Poylu|Dash Salahli|Qovlar']
    ]),
    az_shaki: bangun(AZ_BARAT, 'Shaki–Zagatala (Kaukasus Raya)', [
      ['az_shk_kota', 'Shaki Khan\'s Palace, Gabala, Oghuz & Zagatala', 41.1919, 47.1706, 'gunung', 'Shaki Khan\'s Palace (UNESCO)|Gabala Tufandag|Zagatala|Balakan|Qakh|Ilisu|Oghuz|Kish Albanian Church|Nohur Lake']
    ]),
    az_karabakh: bangun(AZ_BARAT, 'Karabakh (Shusha–Khankendi–Aghdam–Lachin)', [
      ['az_krb_kota', 'Shusha, Khankendi, Aghdam, Lachin & Fuzuli', 39.7600, 46.7500, 'gunung', 'Shusha Fortress|Yukhari Govhar Agha Mosque|Khankendi|Fuzuli|Aghdam|Lachin|Kalbajar|Zangilan|Jabrayil|Qubadli|Barda|Tartar']
    ]),
    az_nakhchivan: bangun(AZ_BARAT, 'Republik Otonom Nakhchivan (↔ Iran & Turki)', [
      ['az_nkc_kota', 'Nakhchivan, Ordubad, Julfa & Pos Dilucu', 39.2089, 45.4122, 'gunung', 'Momine Khatun Mausoleum|Nakhchivan|Julfa (↔ Tabriz Iran)|Sadarak / Dilucu (↔ Iğdır Turki)|Ordubad|Sharur|Shahbuz|Babek|Kangarli|Batabat']
    ])
  };

  var PENDUDUK_AZ = {
    az_baku: 2350000, az_absheron: 880000, az_quba: 560000, az_lankaran: 960000, az_aran: 1120000,
    az_ganja: 620000, az_qazakh: 690000, az_shaki: 635000, az_karabakh: 740000, az_nakhchivan: 470000
  };
  var IBADAH_AZ = {
    az_bak_kota: ['Heydar Mosque Baku', 'Bibi-Heybat Mosque', 'Taza Pir Mosque'],
    az_krb_kota: ['Yukhari Govhar Agha Mosque Shusha']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_AZ, { luarNegeri: true, negara: 'az', penduduk: PENDUDUK_AZ }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('az_timur', 'Azerbaijan Timur & Kaspia (Baku–Guba–Astara)', DATA_TIMUR);
  daftar('az_barat', 'Azerbaijan Barat, Karabakh & Nakhchivan (Ganja–Shaki–Shusha)', DATA_BARAT);
})(typeof window !== 'undefined' ? window : this);
