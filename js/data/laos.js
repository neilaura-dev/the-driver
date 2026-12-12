/* laos.js — Peta Wilayah Laos LENGKAP 18 Provinsi (17 Khoueng + Vientiane Capital) -> Muang (Distrik) -> Ban (Desa/Kelurahan).
   Menghubungkan Thailand (Nong Khai, Chiang Khong, Mukdahan, Nakhon Phanom, Chong Mek), Myanmar (Shan), Kamboja (Veun Kham), hingga Vietnam (Tay Trang, Na Meo, Nam Can, Cau Treo, Lao Bao, Bo Y). */
(function (g) {
  function bangun(prov, nama, list) {
    return {
      prov: prov, nama: nama, kota: list[0][1], lat: list[0][2], lon: list[0][3],
      kec: list.map(function (r) {
        return { id: r[0], nama: r[1], lat: r[2], lon: r[3], medan: r[4], desa: r[5].split('|'), pulau: r[6] || 0 };
      })
    };
  }

  var LU = 'Laos Utara (Phongsaly–Luang Prabang–Bokeo–Xiengkhouang)';
  var LA_UTARA = {
    la_phongsaly: bangun(LU, 'Phongsaly (Provinsi Paling Utara)', [
      ['la_psl_kota', 'Phongsaly, Boun Neua, Yot Ou & Muang Khua', 21.6808, 102.1003, 'gunung', 'Ban Phongsaly|Boun Neua|Boun Tai|Samphanh|Muang Khua|Yot Ou|Mai|Hatsa|Panghok Border (↔ Tay Trang Vietnam)']
    ]),
    la_luangnamtha: bangun(LU, 'Luang Namtha (Boten & Gerbang Myanmar)', [
      ['la_lnt_kota', 'Namtha, Muang Sing, Vieng Phoukha & Long', 21.0042, 101.4094, 'gunung', 'Ban Luang Namtha|Nateuy|Boten SEZ (↔ Mohan Tiongkok)|Muang Sing|Muang Long|Xieng Kok (↔ Shan Myanmar)|Nalae|Vieng Phoukha|Nam Ha']
    ]),
    la_oudomxay: bangun(LU, 'Oudomxay (Muang Xay · Hub R13 Utara)', [
      ['la_odx_kota', 'Xay, Pakbeng, Muang Houn, La & Nga', 20.6922, 101.9839, 'gunung', 'Ban Na Xay|Muang Xay|Muang La|Namor|Pakbeng Mekong Pier|Muang Houn|Beng|Muang Nga|Chom Ong Cave']
    ]),
    la_bokeo: bangun(LU, 'Bokeo (Huay Xai · Jembatan Persahabatan IV)', [
      ['la_bok_huayxai', 'Huay Xai, Tonpheung, Meung & Pak Tha', 20.2765, 100.4136, 'perbukitan', 'Ban Houayxay Tay|Friendship Bridge IV (↔ Chiang Khong Thailand)|Tonpheung|Golden Triangle SEZ|Meung|Pak Tha|Pha Oudom|Nam Kan Reserve']
    ]),
    la_xayaboury: bangun(LU, 'Xayaboury / Sainyabuli (Festival Gajah & Paklay)', [
      ['la_xyb_kota', 'Sainyabuli, Hongsa, Botene, Kenthao & Paklay', 19.2576, 101.7103, 'gunung', 'Ban Na Xayaboury|Phiang|Hongsa|Nguen (Huai Kon Border ↔ Nan TH)|Khob|Paklay|Kenthao (Pos Tha Li)|Botene|Thongmixay|Xaysathan']
    ]),
    la_luangprabang: bangun(LU, 'Luang Prabang (Kota Warisan Dunia UNESCO)', [
      ['la_lpb_kota', 'Luang Prabang, Chomphet, Kuang Si & Pak Ou', 19.8833, 102.1387, 'perbukitan', 'Old Town Luang Prabang|Mount Phousi|Pak Ou Caves|Kuang Si Falls|Chomphet|Xieng Ngeun|Nan|Tad Sae Waterfall|Ban Phanom'],
      ['la_lpb_utara', 'Nong Khiaw (Ngoi), Nambak, Pak Xeng & Phou Khoun', 20.5739, 102.6164, 'gunung', 'Ban Nong Khiaw|Muang Ngoi Neua|Pak Xeng|Phonxay|Phou Khoun|Vieng Kham|Nambak|Phonthong LPB']
    ]),
    la_huaphanh: bangun(LU, 'Hua Phan (Xam Neua · Gua Viengxay & Pos Na Meo)', [
      ['la_hp_kota', 'Xam Neua, Viengxay, Sam Tai, Xon & Sop Bao', 20.4167, 104.0500, 'gunung', 'Xam Neua|Viengxay Caves|Sam Tai|Hua Muang|Xiengkhor|Et|Sop Bao|Na Meo Border (↔ Thanh Hoa Vietnam)|Muang Hiam (Xon)|Kuan']
    ]),
    la_xiengkhouang: bangun(LU, 'Xiengkhouang (Phonsavan · Plain of Jars)', [
      ['la_xkh_kota', 'Pek (Phonsavan), Muang Khoun, Kham & Nong Het', 19.4494, 103.2044, 'gunung', 'Phonsavan|Plain of Jars Site 1|Muang Khoun|Phoukood|Phaxay|Muang Kham|Nong Het (↔ Nam Can Vietnam)|Mok May|Tham Piu']
    ])
  };

  var LT = 'Laos Tengah & Ibu Kota Vientiane';
  var LA_TENGAH = {
    la_vientiane: bangun(LT, 'Prefektur Vientiane (Ibu Kota & Jembatan Persahabatan I)', [
      ['la_vte_kota', 'Chanthabuly, Sisattanak, Xaysettha & Sikhottabong', 17.9757, 102.6331, 'kota', 'Pha That Luang|Patuxai|Chanthabuly|Talat Sao|Sisattanak|Sikhottabong|Wattay Airport|Saythany|Dongdok|Phonxay VTE'],
      ['la_vte_thanaleng', 'Hadxaifong (Thanaleng ↔ Nong Khai) & Pakngum', 17.8825, 102.7120, 'mulus', 'Thanaleng Friendship Bridge I|Dongphosy|Hadxaifong|Buddha Park (Xieng Khuan)|Pakngum|Naxaithong|Sangthong|Vientiane HSR Station']
    ]),
    la_vientianeprov: bangun(LT, 'Provinsi Vientiane (Vang Vieng–Phonhong–Kasi)', [
      ['la_vtp_vangvieng', 'Vang Vieng, Kasi, Feuang & Hinheup', 18.9235, 102.4478, 'perbukitan', 'Vang Vieng Nam Song|Blue Lagoon 1–3|Tham Chang|Pha Tang|Kasi|Muang Feuang|Tham Nam|Nam Xay Viewpoint'],
      ['la_vtp_phonhong', 'Phonhong, Thoulakhom, Keo Oudom & Vientiane–Vang Vieng Expy', 18.4950, 102.4150, 'mulus', 'Phonhong|Hinheup|Keo Oudom (Danau Nam Ngum)|Thoulakhom|Viengkham|Sanakham|Met|Mad']
    ]),
    la_xaisomboun: bangun(LT, 'Xaisomboun (Anouvong · Puncak Phou Bia)', [
      ['la_xsb_kota', 'Anouvong, Longcheng, Thathom, Longxan & Hom', 18.8980, 103.0580, 'gunung', 'Anouvong|Phou Bia Foothills|Longcheng|Thathom|Longxan|Hom|Phou Khao Khouay|Ban Nam Mo']
    ]),
    la_bolikhamxay: bangun(LT, 'Bolikhamxay (Paksan–Lak Sao · Pos Cau Treo)', [
      ['la_blx_kota', 'Paksan, Thaphabath, Pakkading & Khamkeut', 18.3942, 103.6611, 'mulus', 'Paksan|Thaphabath (Wat Phabath)|Bolikhanh|Pakkading|Vieng Thong|Lak Sao (Khamkeut)|Nam Phao (↔ Cau Treo Vietnam)|Xaychamphone|Tad Leuk']
    ]),
    la_khammouane: bangun(LT, 'Khammouane (Thakhek–Gua Kong Lor · Jembatan III)', [
      ['la_khm_kota', 'Thakhek, Hinboun, Nakai, Xe Bangfai & Mahaxay', 17.4103, 104.8307, 'mulus', 'Thakhek Old Quarter|Friendship Bridge III (↔ Nakhon Phanom TH)|Tham Nang Aen|Kong Lor Cave (Khoun Kham)|Hinboun|Nakai Plateau|Boualapha (Cha Lo Border)|Gnommalath|Mahaxay|Xe Bangfai']
    ]),
    la_savannakhet: bangun(LT, 'Savannakhet (Kaysone Phomvihane · Koridor AH16)', [
      ['la_svk_kota', 'Kaysone Phomvihane, Outhoumphone, Champhone & Songkhone', 16.5703, 104.7622, 'kota', 'Kaysone Phomvihane|That Ing Hang|Friendship Bridge II (↔ Mukdahan TH)|Outhoumphone (Seno)|Champhone|Songkhone|Xonnabouly|Xaybouly|Thapangthong'],
      ['la_svk_timur', 'Phine, Sepon, Nong & Dansavanh (Pos Lao Bao AH16)', 16.6780, 106.2150, 'perbukitan', 'Atsaphanthong|Phine|Xepon (Sepon)|Vilabuly|Nong|Dansavanh Border (↔ Lao Bao Vietnam AH16)|Atsaphone|Xayphouthong']
    ])
  };

  var LS = 'Laos Selatan (Pakse–Bolaven–Si Phan Don)';
  var LA_SELATAN = {
    la_saravan: bangun(LS, 'Salavan (Saravan–Tad Lo–Lao Ngam)', [
      ['la_srv_kota', 'Salavan, Lao Ngam, Khongxedone & Ta Oy', 15.7167, 106.4167, 'perbukitan', 'Salavan Town|Lao Ngam|Tad Lo Waterfalls|Khongxedone|Vapi|Lakhonpheng|Ta Oy|Samuoi|Toumlane']
    ]),
    la_sekong: bangun(LS, 'Sekong (Lamam–Dakcheung–Thateng)', [
      ['la_skg_kota', 'Lamam, Thateng, Kaleum & Dakcheung', 15.3442, 106.7175, 'gunung', 'Lamam|Thateng (Plato Bolaven)|Tad Faek|Kaleum|Dakcheung Border|Tad Hia|Ban Kandon|Nam Tok Katamtok']
    ]),
    la_champasak: bangun(LS, 'Champasak & Pakse (Wat Phou–Paksong–Si Phan Don)', [
      ['la_cps_kota', 'Pakse, Paksong, Champasak, Bachiang & Phonthong', 15.1202, 105.7989, 'kota', 'Pakse Downtown|Daoruang Market|Paksong (Bolaven Coffee & Tad Fane)|Champasak Wat Phou|Phonthong|Vang Tao (↔ Chong Mek Thailand)|Pathoumphone|Bachiang|Sanasomboun'],
      ['la_cps_siphandon', 'Mounlapamok, Khong (4.000 Islands) & Pos Veun Kham', 13.9912, 105.8758, 'mulus', 'Mounlapamok|Sukhouma|Muang Khong|Don Det|Don Khon (Li Phi Falls)|Khone Phapheng Falls|Veun Kham Border (↔ Trapeang Kriel Kamboja)|Don Som|Nakasong']
    ]),
    la_attapeu: bangun(LS, 'Attapeu (Samakkhixay · Pos Bo Y Vietnam)', [
      ['la_atp_kota', 'Samakkhixay, Xaysetha, Sanamxay & Phouvong', 14.8107, 106.8318, 'perbukitan', 'Samakkhixay|Xaysetha|Sanxay|Sanamxay|Phouvong|Phou Keua / Bo Y Border (↔ Vietnam–Kamboja)|Nong Fa Crater Lake|Tad Sae Pha']
    ])
  };

  var PENDUDUK_LA = {
    la_vientiane: 990000, la_vientianeprov: 475000, la_savannakhet: 1080000, la_champasak: 760000,
    la_luangprabang: 485000, la_xayaboury: 425000, la_khammouane: 445000, la_saravan: 452000,
    la_oudomxay: 350000, la_bolikhamxay: 315000, la_huaphanh: 318000, la_xiengkhouang: 275000,
    la_bokeo: 210000, la_luangnamtha: 205000, la_phongsaly: 196000, la_attapeu: 162000,
    la_sekong: 132000, la_xaisomboun: 112000
  };
  var IBADAH_LA = {
    la_vte_kota: ['Pha That Luang Vientiane', 'Wat Si Saket', 'Haw Phra Kaew', 'Masjid Jami Vientiane (Azhar)'],
    la_lpb_kota: ['Wat Xieng Thong Luang Prabang', 'Haw Pha Bang'],
    la_cps_kota: ['Wat Phou Champasak', 'Wat Luang Pakse']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_LA, { luarNegeri: true, negara: 'la', penduduk: PENDUDUK_LA }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('la_utara', 'Laos Utara (Phongsaly–Luang Prabang–Xayaboury)', LA_UTARA);
  daftar('la_tengah', 'Laos Tengah & Ibu Kota Vientiane', LA_TENGAH);
  daftar('la_selatan', 'Laos Selatan (Pakse–Sekong–Attapeu)', LA_SELATAN);
})(typeof window !== 'undefined' ? window : this);
