/* iran.js — Peta Wilayah Republik Islam Iran LENGKAP 31 Provinsi (Ostan) + Pelabuhan Chabahar (32 wilayah).
   Menghubungkan Pakistan (Mirjaveh & Rimdan), Afghanistan (Islam Qala & Milak), Turkmenistan (Bajgiran & Sarakhs), Azerbaijan (Astara & Julfa), Armenia (Nordooz), Turki (Bazargan), dan Irak (Shalamcheh, Chazabeh, Mehran, Khosravi, Bashmakh). Zona waktu IRST (UTC+3:30). */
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

  /* === 1. IRAN TIMUR & TENGGARA (5 Wilayah) === */
  var IE = 'Iran Timur & Tenggara (Khorasan–Sistan–Chabahar)';
  var IR_TIMUR = {
    ir_zahedan: bangun(IE, 'Sistan & Baluchestan (Zahedan–Mirjaveh ↔ Pakistan)', [
      ['ir_zah_mirjaveh', 'Mirjaveh Border, Khash & Saravan (AH2)', 29.0257, 61.4547, 'tanah', 'Pos Mirjaveh (↔ Taftan Pakistan)|Khash|Taftan Volcano|Saravan|Sib & Suran|Mehrestan|Ladiz'],
      ['ir_zah_kota', 'Zahedan, Zabol & Milak (↔ Nimruz Afghanistan)', 29.4963, 60.8629, 'mulus', 'Zahedan Markazi|Masjid Makki Zahedan|Zabol|Milak Border (↔ Zaranj Afghanistan)|Zehak|Hirmand|Hamun|Nosratabad|Shahr-e Sukhteh (UNESCO)']
    ]),
    ir_chabahar: bangun(IE, 'Chabahar & Pesisir Makran (Laut Oman)', [
      ['ir_chb_pelabuhan', 'Chabahar Free Zone, Konarak & Pos Rimdan', 25.2919, 60.6430, 'pesisir', 'Chabahar Port|Konarak|Gwadar Bay|Rimdan Border (↔ Gabd Pakistan)|Iranshahr|Nikshahr|Rask|Dashtiari|Beris Pier|Lipar Pink Lagoon']
    ]),
    ir_khorasan_sel: bangun(IE, 'Khorasan Selatan (Birjand–Tabas)', [
      ['ir_skh_kota', 'Birjand, Tabas Oasis, Qaen & Ferdows', 32.8663, 59.2211, 'mulus', 'Birjand|Tabas Oasis|Qaen|Nehbandan|Ferdows|Boshruyeh|Sarayan|Darmian|Sarbisheh|Khusf']
    ]),
    ir_mashhad: bangun(IE, 'Khorasan Razavi (Mashhad ↔ Afghanistan & Turkmenistan)', [
      ['ir_mhd_kota', 'Mashhad, Tus, Nishapur & Dogharoon/Sarakhs', 36.2972, 59.6067, 'kota', 'Haram Imam Reza Mashhad|Tus|Nishapur|Sabzevar|Dogharoon (↔ Islam Qala Afghanistan)|Sarakhs (↔ Turkmenistan)|Torbat-e Heydarieh|Quchan|Kashmar|Gonabad|Torqabeh|Shandiz']
    ]),
    ir_khorasan_ut: bangun(IE, 'Khorasan Utara (Bojnurd–Shirvan)', [
      ['ir_nkh_kota', 'Bojnurd, Shirvan, Esfarayen & Jajarm', 37.4747, 57.3290, 'gunung', 'Bojnurd|Shirvan|Esfarayen|Golestan Forest|Ashkhaneh|Jajarm|Faruj|Garmeh|Raz & Jargalan']
    ])
  };

  /* === 2. IRAN TENGAH & GURUN (5 Wilayah) === */
  var IC = 'Iran Tengah & Gurun (Kerman–Yazd–Isfahan–Semnan–Chaharmahal)';
  var IR_TENGAH = {
    ir_kerman: bangun(IC, 'Ostan Kerman (Bam–Kerman–Sirjan)', [
      ['ir_krm_bam', 'Arg-e Bam (UNESCO), Rayen & Mahan', 29.1060, 58.3570, 'mulus', 'Arg-e Bam|Mahan Shahzadeh Garden|Rayen Citadel|Shahdad Kaluts (Lut Desert)|Narmashir|Fahraj|Rigan'],
      ['ir_krm_kota', 'Kerman City, Rafsanjan, Zarand & Sirjan', 30.2839, 57.0834, 'kota', 'Ganjali Khan Bazaar|Rafsanjan|Sirjan|Jiroft|Zarand|Baft|Shahr-e Babak (Meymand UNESCO)|Kahnuj|Anbarabad']
    ]),
    ir_yazd: bangun(IC, 'Ostan Yazd (Kota Gurun UNESCO · AH2)', [
      ['ir_yzd_kota', 'Yazd Old Town, Meybod, Ardakan & Taft', 31.8974, 54.3569, 'mulus', 'Old Town Yazd (Badgir)|Amir Chakhmaq|Meybod Narin Qaleh|Ardakan|Taft|Mehriz|Bafq|Abarkuh|Ashkezar|Kharanaq']
    ]),
    ir_isfahan: bangun(IC, 'Ostan Isfahan (Naqsh-e Jahan & Kashan)', [
      ['ir_esf_kota', 'Isfahan, Najafabad, Shahin Shahr & Nain', 32.6539, 51.6660, 'kota', 'Naqsh-e Jahan Square|Si-o-se-pol|New Julfa|Nain|Najafabad|Shahin Shahr|Khomeyni Shahr|Shahreza|Mobarakeh|Varzaneh'],
      ['ir_esf_kashan', 'Kashan, Aran-Bidgol & Desa Abyaneh', 33.9850, 51.4100, 'mulus', 'Fin Garden Kashan|Abyaneh Village|Natanz|Aran va Bidgol|Qamsar|Niasar|Maranjab Desert']
    ]),
    ir_semnan: bangun(IC, 'Ostan Semnan (Shahroud–Damghan–Garmsar)', [
      ['ir_smn_kota', 'Semnan, Damghan, Shahroud & Garmsar', 35.5769, 53.3920, 'mulus', 'Semnan|Damghan Tarikhaneh|Shahroud|Garmsar|Mehdishahr|Bastam|Meyami|Sorkheh|Aradan']
    ]),
    ir_chaharmahal: bangun(IC, 'Chaharmahal & Bakhtiari (Shahrekord)', [
      ['ir_chb_kota', 'Shahrekord, Borujen, Farsan & Kuhrang', 32.3256, 50.8644, 'gunung', 'Shahrekord|Borujen|Kuhrang Springs|Farsan|Lordegan|Ardal|Ben|Saman|Kiar']
    ])
  };

  /* === 3. IRAN UTARA, LAUT KASPIA & IBU KOTA (10 Wilayah) === */
  var IN = 'Iran Utara & Laut Kaspia (Tehran–Alborz–Qom–Mazandaran–Gilan–Qazvin)';
  var IR_UTARA = {
    ir_tehran: bangun(IN, 'Ostan Tehran (Ibu Kota Iran)', [
      ['ir_thr_kota', 'Tehran Azadi, Grand Bazaar, Tajrish & Rey', 35.6892, 51.3890, 'kota', 'Azadi Tower|Grand Bazaar Tehran|Milad Tower|Tajrish|Shahr-e Rey|Golestan Palace|Eslamshahr|Shahriar|Varamin|Damavand|Lavasan|Pardis|Robat Karim']
    ]),
    ir_alborz: bangun(IN, 'Ostan Alborz (Karaj–Chalus Road)', [
      ['ir_alb_kota', 'Karaj, Nazarabad, Taleqan & Dizin', 35.8400, 50.9391, 'gunung', 'Karaj|Dizin Ski Resort|Chalus Mountain Road|Fardis|Hashtgerd|Nazarabad|Eshtehard|Taleqan|Garmdarreh']
    ]),
    ir_qom: bangun(IN, 'Ostan Qom (Freeway 7)', [
      ['ir_qom_kota', 'Qom, Jamkaran, Kahak & Jafariyeh', 34.6416, 50.8746, 'kota', 'Fatima Masumeh Shrine|Jamkaran|Freeway 7 Qom|Salafchegan|Kahak|Jafariyeh|Dastjerd|Qanavat']
    ]),
    ir_markazi: bangun(IN, 'Ostan Markazi (Arak–Saveh–Khomeyn)', [
      ['ir_mrk_kota', 'Arak, Saveh, Khomeyn & Mahallat', 34.0954, 49.7013, 'mulus', 'Arak|Saveh|Khomeyn|Mahallat|Delijan|Shazand|Tafresh|Ashtian|Komijan|Zarandieh']
    ]),
    ir_qazvin: bangun(IN, 'Ostan Qazvin (Lembah Alamut)', [
      ['ir_qzv_kota', 'Qazvin, Takestan, Abyek & Benteng Alamut', 36.2797, 50.0049, 'mulus', 'Qazvin Jameh Mosque|Alamut Castle|Takestan|Abyek|Alvand|Buin Zahra|Avaj|Moallem Kalayeh']
    ]),
    ir_zanjan: bangun(IN, 'Ostan Zanjan (Kubah Soltaniyeh UNESCO)', [
      ['ir_znj_kota', 'Zanjan, Abhar, Khorramdarreh & Soltaniyeh', 36.6736, 48.4787, 'mulus', 'Soltaniyeh Dome (UNESCO)|Zanjan Bazaar|Katale Khor Cave|Abhar|Khorramdarreh|Qeydar|Tarom|Mahneshan']
    ]),
    ir_rasht: bangun(IN, 'Ostan Gilan (Rasht–Anzali–Astara ↔ Azerbaijan)', [
      ['ir_rst_kota', 'Rasht, Bandar Anzali, Masuleh & Pos Astara', 37.2808, 49.5832, 'pesisir', 'Rasht Shahrdari|Masuleh Village|Bandar Anzali|Lahijan|Astara Border (↔ Azerbaijan)|Fuman|Rudbar|Langarud|Talesh|Rudsar|Some\'eh Sara']
    ]),
    ir_mazandaran: bangun(IN, 'Ostan Mazandaran (Sari–Ramsar–Babol)', [
      ['ir_mzd_kota', 'Sari, Babol, Amol, Chalus & Ramsar', 36.5633, 53.0601, 'pesisir', 'Sari|Ramsar Caspian Coast|Chalus|Babol|Mount Damavand North|Amol|Qaem Shahr|Behshahr|Nowshahr|Tonekabon|Babolsar|Mahmudabad']
    ]),
    ir_golestan: bangun(IN, 'Ostan Golestan (Gorgan–Gonbad-e Qabus)', [
      ['ir_gls_kota', 'Gorgan, Bandar Torkaman & Gonbad-e Qabus', 36.8427, 54.4439, 'pesisir', 'Gorgan|Gonbad-e Qabus Tower (UNESCO)|Naharkhoran|Bandar Torkaman|Aliabad-e Katul|Azadshahr|Minudasht|Kalaleh|Kordkuy|Aq Qala']
    ]),
    ir_ardabil: bangun(IN, 'Ostan Ardabil (Makam Sheikh Safi)', [
      ['ir_ard_kota', 'Ardabil, Sareyn, Khalkhal & Sabalan', 38.2498, 48.2933, 'gunung', 'Sheikh Safi Khanegah (UNESCO)|Sareyn Hot Springs|Meshginshahr|Parsabad|Khalkhal|Germi|Bileh Savar|Namin|Nir']
    ])
  };

  /* === 4. IRAN BARAT LAUT & ZAGROS UTARA (5 Wilayah) === */
  var IW = 'Iran Barat Laut & Zagros (Tabriz–Urmia–Hamadan–Kurdistan–Kermanshah)';
  var IR_BARATLAUT = {
    ir_tabriz: bangun(IW, 'Azerbaijan Timur (Tabriz–Jolfa ↔ Armenia/Nakhchivan)', [
      ['ir_tbz_kota', 'Tabriz Bazaar (UNESCO), Maragheh, Kandovan & Jolfa', 38.0962, 46.2738, 'kota', 'Tabriz Historic Bazaar (UNESCO)|Blue Mosque Tabriz|Kandovan|Jolfa (↔ Nakhchivan)|Nordooz (↔ Armenia)|Maragheh|Marand|Mianeh|Ahar|Bonab|Shabestar|Sarab']
    ]),
    ir_urmia: bangun(IW, 'Azerbaijan Barat (Urmia–Khoy–Bazargan ↔ Turki)', [
      ['ir_urm_kota', 'Urmia, Khoy, Mahabad & Pos Bazargan', 37.5527, 45.0761, 'gunung', 'Lake Urmia|Urmia Jameh Mosque|Khoy|Bazargan Border (↔ Gürbulak/Van Turki)|Mahabad|Bukan|Miandoab|Salmas|Maku|Piranshahr|Naqadeh|Takab (Takht-e Soleyman UNESCO)']
    ]),
    ir_hamadan: bangun(IW, 'Ostan Hamadan (Ganjnameh–Alisadr)', [
      ['ir_hmd_kota', 'Hamadan, Malayer, Nahavand & Gua Alisadr', 34.7989, 48.5150, 'bukit', 'Ganjnameh Hamadan|Avicenna Mausoleum|Alisadr Cave|Malayer|Nahavand|Tuyserkan|Asadabad|Bahar|Kabudarahang|Razan']
    ]),
    ir_kurdistan: bangun(IW, 'Ostan Kurdistan (Sanandaj–Marivan Bashmakh ↔ Irak)', [
      ['ir_krd_kota', 'Sanandaj, Saqqez, Marivan & Pos Bashmakh', 35.3219, 46.9862, 'gunung', 'Sanandaj|Uramanat Palangan (UNESCO)|Marivan|Bashmakh Border (↔ Sulaymaniyah Irak)|Saqqez|Baneh|Qorveh|Bijar|Kamyaran|Divandarreh']
    ]),
    ir_kermanshah: bangun(IW, 'Ostan Kermanshah (Bisotun–Khosravi ↔ Irak)', [
      ['ir_ksh_kota', 'Kermanshah, Taq Bostan, Bisotun & Pos Khosravi', 34.3142, 47.0650, 'bukit', 'Taq Bostan|Bisotun (UNESCO)|Qasr-e Shirin|Khosravi Border (↔ Khanaqin/Diyala Irak)|Eslamabad-e Gharb|Kangavar|Javanrud|Paveh|Sarpol-e Zahab|Sonqor|Harsin']
    ])
  };

  /* === 5. IRAN BARAT DAYA & TELUK PERSIA (7 Wilayah) === */
  var IS = 'Iran Barat Daya & Teluk Persia (Ilam–Lorestan–Khuzestan–Fars–Bushehr–Hormozgan)';
  var IR_SELATAN = {
    ir_ilam: bangun(IS, 'Ostan Ilam (Pos Mehran ↔ Wasit Irak)', [
      ['ir_ilm_kota', 'Ilam City, Eyvan, Dehloran & Pos Mehran', 33.6374, 46.4227, 'bukit', 'Ilam City|Eyvan|Mehran Border Terminal (↔ Zurbatiyah/Wasit Irak)|Dehloran|Abdanan|Darreh Shahr|Sarableh|Malekshahi|Badreh']
    ]),
    ir_lorestan: bangun(IS, 'Ostan Lorestan (Khorramabad–Borujerd)', [
      ['ir_lor_kota', 'Khorramabad (Falak-ol-Aflak), Borujerd & Dorud', 33.4878, 48.3558, 'gunung', 'Falak-ol-Aflak Castle|Khorramabad|Borujerd|Dorud|Aligudarz|Kuhdasht|Azna|Nurabad|Pol-e Dokhtar|Alashtar']
    ]),
    ir_ahvaz: bangun(IS, 'Ostan Khuzestan (Ahvaz–Abadan–Shalamcheh ↔ Basra)', [
      ['ir_awz_kota', 'Ahvaz, Dezful, Shushtar & Susa', 31.3183, 48.6706, 'kota', 'Karun White Bridge Ahvaz|Shushtar Hydraulic System (UNESCO)|Susa (Shush)|Dezful|Andimeshk|Masjed Soleyman|Izeh|Behbahan|Mahshahr|Ramhormoz'],
      ['ir_awz_shalamcheh', 'Khorramshahr, Abadan & Shalamcheh/Chazabeh', 30.4397, 48.1664, 'mulus', 'Shalamcheh Border (↔ Basra Irak)|Chazabeh Border (↔ Maysan Irak)|Abadan|Khorramshahr|Shadegan|Susangerd|Bostan|Arvandkenar']
    ]),
    ir_kohgiluyeh: bangun(IS, 'Kohgiluyeh & Boyer-Ahmad (Yasuj)', [
      ['ir_kba_kota', 'Yasuj, Dehdasht, Dogonbadan & Sisakht', 30.6684, 51.5880, 'gunung', 'Yasuj Waterfall|Sisakht|Gachsaran (Dogonbadan)|Dehdasht|Likak|Basht|Choram|Landeh']
    ]),
    ir_shiraz: bangun(IS, 'Ostan Fars (Shiraz & Persepolis)', [
      ['ir_syz_kota', 'Shiraz, Persepolis, Pasargadae & Jahrom', 29.5918, 52.5837, 'kota', 'Nasir al-Mulk (Pink Mosque)|Hafezieh|Persepolis (UNESCO)|Pasargadae|Lar|Marvdasht|Jahrom|Fasa|Kazerun|Firuzabad|Darab|Abadeh|Neyriz']
    ]),
    ir_bushehr: bangun(IS, 'Ostan Bushehr (Bushehr–Asaluyeh Teluk Persia)', [
      ['ir_buh_kota', 'Bushehr Old Port, Borazjan, Kangan & Asaluyeh', 28.9234, 50.8203, 'pesisir', 'Bushehr Old Port|Borazjan|Bandar Genaveh|Asaluyeh|Bandar Kangan|Khormoj|Bandar Deylam|Bandar Dayyer|Jam|Kharg Island']
    ]),
    ir_bandarabbas: bangun(IS, 'Ostan Hormozgan (Bandar Abbas & Qeshm · Hormuz)', [
      ['ir_bnd_kota', 'Bandar Abbas, Qeshm, Kish & Hormuz', 27.1832, 56.2666, 'pesisir', 'Shahid Rajaee Port|Qeshm Island|Hormuz Island|Bandar Lengeh|Minab|Kish Island|Bandar Jask|Rudhan|Bastak|Hengam Island|Parsian', 1]
    ])
  };

  var PENDUDUK_IR = {
    ir_zahedan: 2150000, ir_chabahar: 980000, ir_khorasan_sel: 820000, ir_mashhad: 6850000, ir_khorasan_ut: 910000,
    ir_kerman: 3350000, ir_yazd: 1260000, ir_isfahan: 5450000, ir_semnan: 760000, ir_chaharmahal: 990000,
    ir_tehran: 14200000, ir_alborz: 2950000, ir_qom: 1420000, ir_markazi: 1480000, ir_qazvin: 1340000, ir_zanjan: 1110000, ir_rasht: 2620000, ir_mazandaran: 3420000, ir_golestan: 1980000, ir_ardabil: 1320000,
    ir_tabriz: 4120000, ir_urmia: 3480000, ir_hamadan: 1790000, ir_kurdistan: 1680000, ir_kermanshah: 2020000,
    ir_ilam: 610000, ir_lorestan: 1820000, ir_ahvaz: 4980000, ir_kohgiluyeh: 760000, ir_shiraz: 5150000, ir_bushehr: 1260000, ir_bandarabbas: 1920000
  };
  var IBADAH_IR = {
    ir_mhd_kota: ['Haram Imam Reza Mashhad'],
    ir_qom_kota: ['Haram Fatima Masumeh Qom'],
    ir_syz_kota: ['Nasir al-Mulk (Pink Mosque) Shiraz', 'Shah Cheragh Shiraz'],
    ir_esf_kota: ['Shah Mosque Naqsh-e Jahan', 'Jameh Mosque Isfahan'],
    ir_zah_kota: ['Masjid Makki Zahedan'],
    ir_tbz_kota: ['Blue Mosque Tabriz']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_IR, { luarNegeri: true, negara: 'ir', penduduk: PENDUDUK_IR }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('ir_timur', 'Iran Timur & Tenggara (Khorasan–Sistan–Chabahar)', IR_TIMUR);
  daftar('ir_tengah', 'Iran Tengah & Gurun (Kerman–Yazd–Isfahan–Semnan)', IR_TENGAH);
  daftar('ir_utara', 'Iran Utara & Kaspia (Tehran–Alborz–Qom–Mazandaran–Gilan)', IR_UTARA);
  daftar('ir_baratlaut', 'Iran Barat Laut & Zagros (Tabriz–Urmia–Kurdistan–Kermanshah)', IR_BARATLAUT);
  daftar('ir_selatan', 'Iran Barat Daya & Teluk Persia (Khuzestan–Fars–Bushehr–Hormozgan)', IR_SELATAN);
})(typeof window !== 'undefined' ? window : this);
