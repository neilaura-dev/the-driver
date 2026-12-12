/* uzbekistan.js — Peta Wilayah Uzbekistan LENGKAP 14 Wilayah Tingkat Satu (12 Viloyat + Kota Tashkent + Republik Otonom Karakalpakstan).
   Jantung Jalur Sutra (Samarkand, Bukhara, Khiva) menghubungkan Kazakhstan, Kirgizstan, Tajikistan, dan Turkmenistan. Zona waktu UZT (UTC+5). */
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

  var UZ_TIMUR = 'Uzbekistan Timur & Lembah Fergana (Tashkent–Andijan–Fergana)';
  var DATA_TIMUR = {
    uz_tashkent: bangun(UZ_TIMUR, 'Kota Tashkent (Ibu Kota Uzbekistan)', [
      ['uz_tas_kota', 'Chorsu, Hazrati Imam, Amir Temur & Chilanzar', 41.2995, 69.2401, 'kota', 'Chorsu Bazaar|Hazrati Imam Complex|Tashkent TV Tower|Minor Mosque|Amir Temur Square|Chernyayevka Gate (↔ Shymkent)|Chilanzar|Yunusabad|Mirzo Ulugbek|Shaykhontohur|Yakkasaray|Sergeli|Mirabad']
    ]),
    uz_tashkent_reg: bangun(UZ_TIMUR, 'Viloyat Tashkent (Nurafshon–Chirchiq–Chimgan)', [
      ['uz_tsr_kota', 'Nurafshon, Chirchiq, Almalyk, Angren & Chimgan', 41.0333, 69.3500, 'gunung', 'Nurafshon|Chimgan Mountains|Charvak Reservoir|Chirchiq|Angren|Almalyk|Bekabad|Yangiyul|Gazalkent|Parkent|Buka']
    ]),
    uz_sirdaryo: bangun(UZ_TIMUR, 'Viloyat Sirdaryo (Guliston)', [
      ['uz_srd_kota', 'Guliston, Yangiyer, Sirdaryo & Shirin', 40.4897, 68.7842, 'mulus', 'Guliston|Sirdaryo River|Yangiyer|Shirin|Bakht|Sardoba|Boyovut|Khovos|Mirzaobod']
    ]),
    uz_namangan: bangun(UZ_TIMUR, 'Viloyat Namangan (Kamchik Pass)', [
      ['uz_nam_kota', 'Namangan, Chust, Kosonsoy & Pap', 40.9983, 71.6726, 'kota', 'Namangan|Babur Park|Chust|Kamchik Mountain Pass|Kosonsoy|Uchkurgan|Chortoq|Turakurgan|Pop|Mingbuloq|Naryn Namangan']
    ]),
    uz_andijan: bangun(UZ_TIMUR, 'Viloyat Andijan (Dustlik ↔ Osh Kirgizstan)', [
      ['uz_and_kota', 'Andijan, Asaka, Shahrixon & Pos Dustlik', 40.7821, 72.3442, 'kota', 'Andijan Babur Memorial|Asaka|Shahrixon|Dustlik Border (↔ Osh Kirgizstan)|Khanabad|Qorasuv|Marhamat|Baliqchi|Izboskan|Xojaobod']
    ]),
    uz_fergana: bangun(UZ_TIMUR, 'Viloyat Fergana (Fergana–Kokand–Margilan)', [
      ['uz_fer_kota', 'Fergana, Kokand, Margilan & Rishtan', 40.3864, 71.7864, 'kota', 'Fergana|Khudayar Khan Palace Kokand|Margilan Silk Factory|Rishtan Ceramics|Quvasoy|Quva|Beshariq|Oltiariq|Toshloq|Yaypan|Shohimardon']
    ])
  };

  var UZ_TENGAH = 'Uzbekistan Tengah & Selatan (Samarkand–Jizzakh–Termez)';
  var DATA_TENGAH = {
    uz_jizzakh: bangun(UZ_TENGAH, 'Viloyat Jizzakh', [
      ['uz_jiz_kota', 'Jizzakh, Zaamin, Gallaorol & Forish', 40.1158, 67.8422, 'mulus', 'Jizzakh|Zaamin National Park|Gallaorol|Dustlik Jizzakh|Pakhtakor|Forish|Aydarkul Lake|Bakhmal|Dashtobod']
    ]),
    uz_samarkand: bangun(UZ_TENGAH, 'Viloyat Samarkand (Registan & Makam Imam Bukhari)', [
      ['uz_smk_kota', 'Registan, Shah-i-Zinda & Kompleks Imam al-Bukhari', 39.6542, 66.9597, 'kota', 'Registan Square|Bibi-Khanym Mosque|Gur-e-Amir|Shah-i-Zinda|Imam al-Bukhari Complex|Urgut|Kattaqorgon|Jomboy|Bulungur|Ishtikhon|Nurobod|Payariq']
    ]),
    uz_kashkadarya: bangun(UZ_TENGAH, 'Viloyat Qashqadaryo (Qarshi–Shahrisabz)', [
      ['uz_ksh_kota', 'Qarshi, Shahrisabz (Ak-Saray) & Kitab', 38.8606, 65.7891, 'mulus', 'Qarshi|Ak-Saray Palace Shahrisabz (UNESCO)|Kitab|Guzor|Muborak|Koson|Yakkabog|Chiroqchi|Dehqonobod|Qamashi']
    ]),
    uz_surkhandarya: bangun(UZ_TENGAH, 'Viloyat Surxondaryo (Termez ↔ Tajikistan/Afghanistan)', [
      ['uz_srk_kota', 'Termez, Boysun, Sherobod & Denov', 37.2242, 67.2783, 'tanah', 'Termez Amu Darya|Al-Hakim at-Termizi|Boysun|Denov|Sherobod|Jarqorgon|Qumqorgon|Sariosiyo|Sho\'rchi|Uzun']
    ]),
    uz_navoiy: bangun(UZ_TENGAH, 'Viloyat Navoiy (Gurun Kyzylkum)', [
      ['uz_nav_kota', 'Navoiy, Zarafshan, Uchkuduk & Nurata', 40.0844, 65.3792, 'tanah', 'Navoiy|Nurata Chashma|Zarafshan|Sarmishsay|Uchkuduk|Karmana|Qiziltepa|Khatirchi|Tomdibuloq|Gazgan']
    ])
  };

  var UZ_BARAT = 'Uzbekistan Barat (Bukhara–Khiva–Karakalpakstan)';
  var DATA_BARAT = {
    uz_bukhara: bangun(UZ_BARAT, 'Viloyat Bukhara (Poi Kalyan & Pos Alat ↔ Turkmenistan)', [
      ['uz_bkh_kota', 'Bukhara Old City, Kogon, Gijduvon & Pos Alat', 39.7747, 64.4286, 'mulus', 'Poi Kalyan Mosque & Minaret|Lyabi-Hauz|Ark of Bukhara|Bahauddin Naqshband|Alat Border (↔ Turkmenabat)|Kogon|Gijduvon|Vobkent|Romitan|Shofirkon|Qorako\'l']
    ]),
    uz_khorezm: bangun(UZ_BARAT, 'Viloyat Xorazm (Urgench–Khiva Itchan Kala)', [
      ['uz_khr_kota', 'Khiva Itchan Kala (UNESCO), Urgench & Hazorasp', 41.5500, 60.6333, 'tanah', 'Itchan Kala Khiva|Kalta Minor|Urgench|Amu Darya|Hazorasp|Shovot|Gurlan|Xonqa|Bogot|Yangibozor']
    ]),
    uz_karakalpakstan: bangun(UZ_BARAT, 'Republik Otonom Karakalpakstan (Nukus–Moynaq)', [
      ['uz_krk_kota', 'Nukus (Savitsky Museum), Beruniy & Moynaq', 42.4531, 59.6103, 'tanah', 'Nukus Savitsky Museum|Moynaq Ship Graveyard (Aral Sea)|Mizdakhan|Kungrad|Khojeyli|Beruniy|To\'rtko\'l|Chimboy|Takhiatash|Ellikqala (Ayaz Kala)']
    ])
  };

  var PENDUDUK_UZ = {
    uz_tashkent: 3040000, uz_tashkent_reg: 3050000, uz_sirdaryo: 915000, uz_namangan: 3060000, uz_andijan: 3390000, uz_fergana: 4060000,
    uz_jizzakh: 1510000, uz_samarkand: 4210000, uz_kashkadarya: 3560000, uz_surkhandarya: 2880000, uz_navoiy: 1075000,
    uz_bukhara: 2045000, uz_khorezm: 1995000, uz_karakalpakstan: 2005000
  };
  var IBADAH_UZ = {
    uz_tas_kota: ['Hazrati Imam Complex Tashkent', 'Minor Mosque Tashkent'],
    uz_smk_kota: ['Bibi-Khanym Mosque Samarkand', 'Imam al-Bukhari Complex'],
    uz_bkh_kota: ['Poi Kalyan Mosque Bukhara', 'Bahauddin Naqshband Complex'],
    uz_srk_kota: ['Al-Hakim at-Termizi Mausoleum']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_UZ, { luarNegeri: true, negara: 'uz', penduduk: PENDUDUK_UZ }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('uz_timur', 'Uzbekistan Timur & Lembah Fergana (Tashkent–Andijan)', DATA_TIMUR);
  daftar('uz_tengah', 'Uzbekistan Tengah & Selatan (Samarkand–Termez)', DATA_TENGAH);
  daftar('uz_barat', 'Uzbekistan Barat (Bukhara–Khiva–Karakalpakstan)', DATA_BARAT);
})(typeof window !== 'undefined' ? window : this);
