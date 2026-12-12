/* afghanistan.js — Peta Wilayah Afghanistan LENGKAP 34 Provinsi (Wilayat) dari Kabul, Jalalabad (Torkham), Mazar-i-Sharif, Herat (Islam Qala) hingga Kandahar (Spin Boldak).
   Menghubungkan Pakistan (Torkham & Chaman), Iran (Islam Qala & Zaranj), Turkmenistan (Torghundi), Uzbekistan (Termez), dan Tajikistan (Sher Khan Bandar). Zona waktu AFT (UTC+4:30). */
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

  /* === 1. AFGHANISTAN TENGAH & TIMUR (10 Provinsi) === */
  var AF_TENGAH = 'Afghanistan Tengah & Timur (Kabul–Jalalabad–Torkham)';
  var DATA_TENGAH = {
    af_kabul: bangun(AF_TENGAH, 'Provinsi Kabul (Ibu Kota)', [
      ['af_kbl_kota', 'Shahr-e Naw, Pul-e Khishti, Wazir Akbar Khan & Paghman', 34.5553, 69.2075, 'kota', 'Shahr-e Naw|Pul-e Khishti Mosque|Darul Aman Palace|Babur Gardens|Paghman|Wazir Akbar Khan|Karte Char|Deh Sabz|Bagrami|Surobi|Mir Bacha Kot']
    ]),
    af_kapisa: bangun(AF_TENGAH, 'Provinsi Kapisa (Mahmud-i-Raqi)', [
      ['af_kap_kota', 'Mahmud-i-Raqi, Kohistan, Tagab & Nijrab', 35.0200, 69.3300, 'gunung', 'Mahmud-i-Raqi|Tagab|Nijrab|Hesa Awal Kohistan|Hesa Duwum Kohistan|Koh Band|Alasay']
    ]),
    af_parwan: bangun(AF_TENGAH, 'Provinsi Parwan (Charikar–Salang Tunnel)', [
      ['af_prw_kota', 'Charikar, Bagram, Ghorband & Terowongan Salang', 35.0136, 69.1714, 'gunung', 'Charikar|Bagram|Salang Pass & Tunnel|Jabal Saraj|Syahgird (Ghorband)|Shinwari|Kohi Safi|Sheikh Ali|Sayed Khel']
    ]),
    af_wardak: bangun(AF_TENGAH, 'Provinsi Maidan Wardak', [
      ['af_wrd_kota', 'Maidan Shahr, Saydabad, Jalrez & Behsud', 34.3956, 68.8662, 'gunung', 'Maidan Shahr|Saydabad|Behsud|Jalrez|Nirkh|Chak Wardak|Day Mirdad|Jaghatu']
    ]),
    af_logar: bangun(AF_TENGAH, 'Provinsi Logar', [
      ['af_lgr_kota', 'Pul-i-Alam, Mohammad Agha & Baraki Barak', 33.9953, 69.0227, 'gunung', 'Pul-i-Alam|Mohammad Agha|Baraki Barak|Charkh|Kharwar|Khoshi|Azra|Mes Aynak']
    ]),
    af_nangarhar: bangun(AF_TENGAH, 'Provinsi Nangarhar (Jalalabad & Torkham ↔ Peshawar)', [
      ['af_nng_kota', 'Jalalabad, Surkh Rod, Khogyani & Pos Torkham', 34.4265, 70.4515, 'bukit', 'Jalalabad|Torkham Border (↔ Khyber Pass Peshawar Pakistan)|Darunta|Behsud|Surkh Rod|Kama|Khogyani|Shinwar|Achin|Bati Kot|Kuz Kunar']
    ]),
    af_laghman: bangun(AF_TENGAH, 'Provinsi Laghman', [
      ['af_lgh_kota', 'Mihtarlam, Alingar, Alishing & Qarghayi', 34.6711, 70.2094, 'gunung', 'Mihtarlam|Alingar|Qarghayi|Alishing|Dawlat Shah|Badpakh']
    ]),
    af_kunar: bangun(AF_TENGAH, 'Provinsi Kunar', [
      ['af_knr_kota', 'Asadabad, Pech Valley, Nurgal & Naray', 34.8731, 71.1470, 'gunung', 'Asadabad|Chawkay|Naray|Nurgal|Manogi|Wata Pur|Dangam|Bar Kunar|Ghaziabad']
    ]),
    af_nuristan: bangun(AF_TENGAH, 'Provinsi Nuristan', [
      ['af_nrs_kota', 'Parun, Kamdesh, Nurgram & Barg-i Matal', 35.4200, 70.9200, 'gunung', 'Parun|Kamdesh|Wama|Nurgram|Barg-i Matal|Waygal|Du Ab|Mandol']
    ]),
    af_panjshir: bangun(AF_TENGAH, 'Provinsi Panjshir (Lembah Panjshir)', [
      ['af_pnj_kota', 'Bazarak, Rokha, Anaba & Lembah Panjshir', 35.3130, 69.5150, 'gunung', 'Bazarak|Rokha|Anaba|Khenj|Shutul|Dara|Paryan|Abshar']
    ])
  };

  /* === 2. AFGHANISTAN UTARA (9 Provinsi) === */
  var AF_UTARA = 'Afghanistan Utara (Mazar-i-Sharif–Kunduz–Badakhshan)';
  var DATA_UTARA = {
    af_balkh: bangun(AF_UTARA, 'Provinsi Balkh (Mazar-i-Sharif ↔ Termez Uzbekistan)', [
      ['af_blk_kota', 'Mazar-i-Sharif (Masjid Biru), Balkh & Hairatan', 36.7090, 67.1109, 'kota', 'Blue Mosque Mazar-i-Sharif|Balkh Ancient City|Hairatan Bridge (↔ Termez Uzbekistan)|Dehdadi|Khulm|Nahr-e Shahi|Dawlatabad|Sholgara|Chimtal|Charbolak']
    ]),
    af_kunduz: bangun(AF_UTARA, 'Provinsi Kunduz (Sher Khan Bandar ↔ Tajikistan)', [
      ['af_knd_kota', 'Kunduz, Khanabad, Imam Sahib & Sher Khan Bandar', 36.7286, 68.8681, 'mulus', 'Kunduz|Sher Khan Bandar (↔ Panji Poyon Tajikistan)|Imam Sahib|Khanabad|Aliabad|Chardara|Dasht-e Archi|Qalay-i-Zal']
    ]),
    af_takhar: bangun(AF_UTARA, 'Provinsi Takhar', [
      ['af_tkh_kota', 'Taloqan, Farkhar, Warsaj & Rustaq', 36.7361, 69.5345, 'gunung', 'Taloqan|Farkhar|Rustaq|Ishkamish|Khwaja Ghar|Yangi Qala|Warsaj|Bangi|Chah Ab|Ai-Khanoum']
    ]),
    af_badakhshan: bangun(AF_UTARA, 'Provinsi Badakhshan (Fayzabad & Koridor Wakhan)', [
      ['af_bdk_kota', 'Fayzabad, Baharak, Ishkashim & Koridor Wakhan', 37.1166, 70.5800, 'gunung', 'Fayzabad|Ishkashim (↔ Pamir Tajikistan)|Wakhan Corridor|Baharak|Jurm|Kishim|Zebak|Shighnan|Kuran wa Munjan|Ragh']
    ]),
    af_baghlan: bangun(AF_UTARA, 'Provinsi Baghlan', [
      ['af_bgl_kota', 'Puli Khumri, Baghlan, Andarab & Doshi', 35.9446, 68.7151, 'gunung', 'Puli Khumri|Baghlan|Doshi|Andarab|Nahrin|Khinjan|Burka|Tala wa Barfak|Dahana-i Ghori']
    ]),
    af_samangan: bangun(AF_UTARA, 'Provinsi Samangan (Aybak)', [
      ['af_smg_kota', 'Aybak, Takht-e Rostam, Khulm & Dara-i Suf', 36.2647, 68.0155, 'gunung', 'Aybak|Takht-e Rostam|Khulm|Hazrat Sultan|Ruyi Du Ab|Dara-i Suf Bala|Dara-i Suf Payin|Feroz Nakhchir']
    ]),
    af_jawzjan: bangun(AF_UTARA, 'Provinsi Jawzjan', [
      ['af_jwz_kota', 'Sheberghan, Aqcha, Mingajik & Khamyab', 36.6676, 65.7529, 'tanah', 'Sheberghan|Aqcha|Khamyab|Mingajik|Fayzabad Jawzjan|Qarqin|Darzab|Mardyan|Khwaja Du Koh']
    ]),
    af_saripul: bangun(AF_UTARA, 'Provinsi Sar-e Pol', [
      ['af_srp_kota', 'Sar-e Pol, Sangcharak, Sozma Qala & Balkhab', 36.2154, 65.9325, 'gunung', 'Sar-e Pol|Sangcharak|Balkhab|Sozma Qala|Sayyad|Gosfandi|Kohistanat']
    ]),
    af_faryab: bangun(AF_UTARA, 'Provinsi Faryab', [
      ['af_fry_kota', 'Maymana, Andkhoy, Qaysar & Dawlatabad', 35.9214, 64.7836, 'tanah', 'Maymana|Andkhoy|Dawlatabad|Qaysar|Pashtun Kot|Shirin Tagab|Almar|Khani Chahar Bagh|Bilchiragh']
    ])
  };

  /* === 3. AFGHANISTAN BARAT & TENGAH-BARAT (6 Provinsi) === */
  var AF_BARAT = 'Afghanistan Barat (Herat–Islam Qala–Bamyan)';
  var DATA_BARAT = {
    af_herat: bangun(AF_BARAT, 'Provinsi Herat (Islam Qala ↔ Iran & Torghundi ↔ Turkmenistan)', [
      ['af_hea_kota', 'Herat Citadel, Injil, Shindand, Islam Qala & Torghundi', 34.3529, 62.2040, 'kota', 'Herat Great Mosque|Herat Citadel|Islam Qala Border (↔ Mashhad Iran)|Torghundi (↔ Mary Turkmenistan)|Injil|Guzara|Shindand|Karukh|Obe|Kushk|Chishti Sharif|Ghoryan']
    ]),
    af_badghis: bangun(AF_BARAT, 'Provinsi Badghis', [
      ['af_bdg_kota', 'Qala-e Naw, Bala Murghab, Qadis & Jawand', 34.9874, 63.1289, 'gunung', 'Qala-e Naw|Bala Murghab|Sabzak Pass|Qadis|Jawand|Ab Kamari|Muqur|Ghormach']
    ]),
    af_ghor: bangun(AF_BARAT, 'Provinsi Ghor (Minaret Jam)', [
      ['af_ghr_kota', 'Chaghcharan (Firozkoh), Lal wa Sarjangal & Minaret Jam', 34.5225, 65.2517, 'gunung', 'Chaghcharan (Firozkoh)|Minaret of Jam (UNESCO)|Shahrak|Lal wa Sarjangal|Dawlat Yar|Taywara|Tulak|Saghar|Pasaband']
    ]),
    af_bamyan: bangun(AF_BARAT, 'Provinsi Bamyan (Band-e Amir)', [
      ['af_bmy_kota', 'Lembah Bamyan, Yakawlang, Panjab & Band-e Amir', 34.8100, 67.8212, 'gunung', 'Bamyan Valley (UNESCO)|Band-e Amir National Park|Shibar Pass|Yakawlang|Panjab|Waras|Kahmard|Saighan']
    ]),
    af_daykundi: bangun(AF_BARAT, 'Provinsi Daykundi', [
      ['af_dyk_kota', 'Nili, Shahristan, Ashtarlay & Miramor', 33.7633, 66.1303, 'gunung', 'Nili|Shahristan|Miramor|Ashtarlay|Khadir|Kiti|Sangtakht|Kajran']
    ]),
    af_farah: bangun(AF_BARAT, 'Provinsi Farah', [
      ['af_frh_kota', 'Farah, Anar Dara, Bala Buluk & Bakwa', 32.3745, 62.1164, 'tanah', 'Farah Citadel|Delaram|Bakwa|Anar Dara|Bala Buluk|Gulistan|Khaki Safed|Lash wa Juwayn|Pur Chaman|Qala-i-Kah']
    ])
  };

  /* === 4. AFGHANISTAN SELATAN & TENGGARA (9 Provinsi) === */
  var AF_SELATAN = 'Afghanistan Selatan & Tenggara (Kandahar–Ghazni–Helmand)';
  var DATA_SELATAN = {
    af_kandahar: bangun(AF_SELATAN, 'Provinsi Kandahar (Spin Boldak ↔ Chaman Pakistan)', [
      ['af_kdh_kota', 'Kandahar, Arghandab, Panjwayi & Pos Spin Boldak', 31.6289, 65.7372, 'tanah', 'Kandahar Shrine of the Cloak|Arghandab|Spin Boldak Border (↔ Chaman Pakistan)|Daman|Panjwayi|Maiwand|Zhari|Shah Wali Kot|Maruf|Khakrez']
    ]),
    af_helmand: bangun(AF_SELATAN, 'Provinsi Helmand', [
      ['af_hlm_kota', 'Lashkar Gah, Gereshk, Sangin, Marjah & Kajaki', 31.5938, 64.3716, 'tanah', 'Lashkar Gah|Bost Arch|Gereshk (Nahri Saraj)|Kajaki|Sangin|Musa Qala|Nad Ali (Marjah)|Garmsir|Nawa-i-Barakzayi|Dishu']
    ]),
    af_nimruz: bangun(AF_SELATAN, 'Provinsi Nimruz (Zaranj ↔ Zahedan Iran)', [
      ['af_nmz_kota', 'Zaranj, Kang, Chakhansur & Jembatan Abrisham', 30.9601, 61.8603, 'tanah', 'Zaranj|Abrisham Bridge (↔ Zahedan/Zabol Iran)|Delaram|Kang|Chakhansur|Chahar Burjak|Khash Rod']
    ]),
    af_uruzgan: bangun(AF_SELATAN, 'Provinsi Uruzgan', [
      ['af_urz_kota', 'Tarin Kowt, Dihrawud, Chora & Gizab', 32.6269, 65.8732, 'gunung', 'Tarin Kowt|Dihrawud|Chora|Gizab|Khas Uruzgan|Shahidi Hassas']
    ]),
    af_zabul: bangun(AF_SELATAN, 'Provinsi Zabul', [
      ['af_zbl_kota', 'Qalat, Shah Joy, Arghandab & Shinkay', 32.1062, 66.9069, 'tanah', 'Qalat Zabul|Shah Joy|Shinkay|Tarnak wa Jaldak|Mizana|Daychopan|Atghar|Shamulzayi']
    ]),
    af_ghazni: bangun(AF_SELATAN, 'Provinsi Ghazni', [
      ['af_ghz_kota', 'Ghazni Minarets, Jaghori, Andar & Qarabagh', 33.5451, 68.4174, 'gunung', 'Ghazni Minarets|Citadel of Ghazni|Qarabagh|Jaghori|Andar|Muqur Ghazni|Malistan|Nahur|Giro|Gelan']
    ]),
    af_paktika: bangun(AF_SELATAN, 'Provinsi Paktika', [
      ['af_pkt_kota', 'Sharana, Urgun, Yahyakhel & Bermel', 33.1464, 68.7921, 'gunung', 'Sharana|Urgun|Bermel|Mata Khan|Yusuf Khel|Ziruk|Gomal|Sar Hawza|Wazakhwa']
    ]),
    af_paktiya: bangun(AF_SELATAN, 'Provinsi Paktiya', [
      ['af_pky_kota', 'Gardez, Zurmat, Ahmadabad & Chamkani', 33.5974, 69.2259, 'gunung', 'Gardez Bala Hissar|Zurmat|Chamkani|Sayed Karam|Zazi Aryob|Ahmadabad|Shwak|Jani Khel']
    ]),
    af_khost: bangun(AF_SELATAN, 'Provinsi Khost (Ghulam Khan ↔ Waziristan)', [
      ['af_kht_kota', 'Khost, Sabari, Tani & Pos Ghulam Khan', 33.3395, 69.9204, 'gunung', 'Khost City|Ghulam Khan Border (↔ Pakistan)|Sabari|Tani|Mandozayi|Ismail Khel|Musakhel|Nadir Shah Kot|Jaji Maydan']
    ])
  };

  var PENDUDUK_AF = {
    af_kabul: 5760000, af_kapisa: 515000, af_parwan: 765000, af_wardak: 685000, af_logar: 450000, af_nangarhar: 1810000, af_laghman: 515000, af_kunar: 520000, af_nuristan: 170000, af_panjshir: 176000,
    af_balkh: 1580000, af_kunduz: 1180000, af_takhar: 1140000, af_badakhshan: 1090000, af_baghlan: 1050000, af_samangan: 455000, af_jawzjan: 630000, af_saripul: 650000, af_faryab: 1150000,
    af_herat: 2240000, af_badghis: 575000, af_ghor: 795000, af_bamyan: 515000, af_daykundi: 540000, af_farah: 590000,
    af_kandahar: 1470000, af_helmand: 1510000, af_nimruz: 195000, af_uruzgan: 455000, af_zabul: 405000, af_ghazni: 1410000, af_paktika: 810000, af_paktiya: 635000, af_khost: 660000
  };
  var IBADAH_AF = {
    af_kbl_kota: ['Pul-e Khishti Mosque Kabul', 'Abdul Rahman Mosque Kabul'],
    af_blk_kota: ['Blue Mosque (Shrine of Hazrat Ali) Mazar-i-Sharif'],
    af_hea_kota: ['Great Mosque of Herat (Masjid-i Jami)'],
    af_kdh_kota: ['Shrine of the Cloak Kandahar']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_AF, { luarNegeri: true, negara: 'af', penduduk: PENDUDUK_AF }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('af_tengah', 'Afghanistan Tengah & Timur (Kabul–Jalalabad)', DATA_TENGAH);
  daftar('af_utara', 'Afghanistan Utara (Mazar-i-Sharif–Kunduz)', DATA_UTARA);
  daftar('af_barat', 'Afghanistan Barat (Herat–Bamyan–Ghor)', DATA_BARAT);
  daftar('af_selatan', 'Afghanistan Selatan & Tenggara (Kandahar–Ghazni)', DATA_SELATAN);
})(typeof window !== 'undefined' ? window : this);
