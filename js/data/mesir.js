/* mesir.js — Peta Wilayah Republik Arab Mesir LENGKAP 27 Kegubernuran (Muhafazah) -> Kota/Markaz -> Distrik/Desa.
   Menghubungkan gerbang Asia–Afrika (Sinai: Taba ↔ Aqaba Yordania, Rafah ↔ Gaza, Nuweiba ↔ Duba Arab Saudi),
   Delta Nil (Kairo–Giza–Alexandria–Port Said–Suez), Mesir Hulu (Luxor–Aswan ↔ Sudan) & Gurun Barat (Marsa Matrouh ↔ Libya). */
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

  var P_KAIRO = 'Kairo Raya & Delta Nil (Ibu Kota & Jantung Mesir)';
  var EG_KAIRO_DELTA = {
    eg_kairo: bangun(P_KAIRO, 'Kairo Raya (Al-Qahirah — Ibu Kota Mesir)', [
      ['eg_cai_pusat', 'Kairo Pusat, Al-Azhar & Kairo Islam', 30.0444, 31.2357, 'kota', 'Tahrir Square|Khan El-Khalili|Al-Azhar|Al-Hussein|Zamalek|Garden City|Bab Zuweila|Benteng Salahuddin|Old Cairo (Fustat)'],
      ['eg_cai_timur', 'Nasr City, Heliopolis, New Cairo & Ibu Kota Baru', 30.0561, 31.3301, 'kota', 'Nasr City (Madinat Nasr)|Heliopolis (Masr El-Gedida)|Bandara Internasional Kairo|New Cairo (Fifth Settlement)|Maadi|Helwan|New Administrative Capital (NAC)|Badr City'],
      ['eg_cai_qalyubia', 'Shubra El-Kheima, Banha & Qalyubia', 30.1286, 31.2422, 'kota', 'Shubra El-Kheima|Qalyub|Al-Qanater Al-Khayriya|Banha|Toukh|Kafr Shukr|Khanka']
    ]),
    eg_giza: bangun(P_KAIRO, 'Giza (Piramida Agung–6th of October–Bahariya)', [
      ['eg_giz_kota', 'Giza, Dokki, Mohandessin & Piramida', 30.0131, 31.2089, 'kota', 'Piramida Giza & Sphinx|Haram|Dokki|Mohandessin|Agouza|Imbaba|Grand Egyptian Museum|Sheikh Zayed City|6th of October City'],
      ['eg_giz_oasis', 'Al-Badrashin (Memphis), Atfih & Oasis Bahariya', 28.3489, 28.8620, 'tanah', 'Saqqara|Memphis (Mit Rahina)|Al-Badrashin|Al-Ayyat|Atfih|Bawiti (Oasis Bahariya)|Black Desert|Al-Qasr']
    ]),
    eg_alexandria: bangun(P_KAIRO, 'Alexandria & Beheira (Pesisir Mediterania)', [
      ['eg_alx_kota', 'Alexandria (Iskandariyah — Pelabuhan Mediterania)', 31.2001, 29.9187, 'pesisir', 'Corniche Alexandria|Bibliotheca Alexandrina|Benteng Qaitbay|Mansheya|Smouha|Sidi Gaber|Montaza|Miami|Borg El-Arab'],
      ['eg_alx_beheira', 'Damanhour, Kafr El-Dawwar & Rashid (Rosetta)', 31.0341, 30.4682, 'mulus', 'Damanhour|Kafr El-Dawwar|Rashid (Rosetta)|Edku|Abu Hummus|Wadi El-Natrun|Kom Hamada']
    ]),
    eg_delta_tengah: bangun(P_KAIRO, 'Delta Nil Tengah (Gharbia–Dakahlia–Sharqia–Monufia–Kafr El-Sheikh–Damietta)', [
      ['eg_dl_tanta', 'Tanta, Mahalla El-Kubra & Shibin El-Kom', 30.7865, 31.0004, 'mulus', 'Tanta|El-Mahalla El-Kubra|Kafr El-Zayat|Zifta|Shibin El-Kom (Monufia)|Sadat City|Ashmoun|Menouf'],
      ['eg_dl_mansoura', 'Mansoura, Zagazig & 10th of Ramadan', 31.0409, 31.3785, 'kota', 'Mansoura|Talkha|Mit Ghamr|Zagazig (Sharqia)|Bilbeis|10th of Ramadan City|Fakous|Abu Hammad'],
      ['eg_dl_damietta', 'Damietta, Ras El-Bar & Kafr El-Sheikh', 31.4175, 31.8144, 'pesisir', 'Damietta (Dimyat)|New Damietta|Ras El-Bar|Kafr El-Sheikh|Desouk|Baltim|Sidi Salem']
    ])
  };

  var P_SUEZ = 'Terusan Suez, Sinai & Laut Merah (Gerbang Asia)';
  var EG_SUEZ_SINAI = {
    eg_suez: bangun(P_SUEZ, 'Terusan Suez (Port Said–Ismailia–Suez)', [
      ['eg_sz_suez', 'Kota Suez & Terowongan Ahmed Hamdi', 29.9668, 32.5498, 'pesisir', 'Suez Port (Port Tawfik)|Al-Arbaeen|Faisal Suez|Ain Sokhna|Terowongan Ahmed Hamdi (↔ Sinai)|Ataqa'],
      ['eg_sz_ismailia', 'Ismailia & Port Said (Gerbang Utara Suez)', 31.2653, 32.3019, 'pesisir', 'Port Said|Port Fuad|Ismailia|Danau Timsah|Al-Qantara East & West|Fayed|Al-Tall Al-Kabir']
    ]),
    eg_sinai: bangun(P_SUEZ, 'Semenanjung Sinai (Sharm El-Sheikh–Taba–Arish)', [
      ['eg_sn_selatan', 'Sharm El-Sheikh, Dahab, Nuweiba & Taba', 27.9158, 34.3299, 'pesisir', 'Sharm El-Sheikh (Naama Bay)|Ras Mohammed|Dahab|Nuweiba Port (↔ Aqaba Yordania)|Taba Border (↔ Eilat/Aqaba)|St. Catherine (Gunung Sinai)|El-Tor'],
      ['eg_sn_utara', 'Al-Arish, Bir al-Abd & Rafah (Sinai Utara)', 31.1321, 33.8033, 'tanah', 'Al-Arish|Al-Masaid|Sheikh Zuweid|Rafah Border (↔ Gaza Palestina)|Bir al-Abd|Romana|Nakhl']
    ]),
    eg_lautmerah: bangun(P_SUEZ, 'Laut Merah / Al-Bahr Al-Ahmar (Hurghada–Safaga–Marsa Alam)', [
      ['eg_rm_hurghada', 'Hurghada, El-Gouna & Pelabuhan Safaga', 27.2579, 33.8116, 'pesisir', 'Hurghada Marina|Sakkala|El-Gouna|Makadi Bay|Safaga Port (↔ Duba Arab Saudi)|Ras Gharib|Al-Qusayr'],
      ['eg_rm_marsa', 'Marsa Alam, Berenice & Shalateen', 25.0676, 34.8790, 'pesisir', 'Marsa Alam|Port Ghalib|Wadi El-Gemal|Berenice|Shalateen|Abu Ramad|Halayeb']
    ])
  };

  var P_HULU = 'Mesir Hulu & Lembah Nil Selatan (Minya–Asyut–Luxor–Aswan)';
  var EG_HULU = {
    eg_tengah: bangun(P_HULU, 'Mesir Tengah (Faiyum–Beni Suef–Minya–Asyut–Sohag)', [
      ['eg_tg_minya', 'Faiyum, Beni Suef & Minya', 28.0871, 30.7618, 'mulus', 'Al-Faiyum|Danau Qarun|Wadi El-Rayan|Beni Suef|Al-Wasta|Minya|Mallawi|Beni Mazar|Samalut'],
      ['eg_tg_asyut', 'Asyut, Sohag & Qena', 27.1783, 31.1859, 'mulus', 'Asyut|New Asyut|Manfalut|Sohag|Akhmim|Girga|Abydos|Qena|Nag Hammadi|Dendera']
    ]),
    eg_luxor: bangun(P_HULU, 'Luxor (Thebes Kuno — Karnak & Lembah Para Raja)', [
      ['eg_lx_kota', 'Luxor, Karnak & Esna', 25.6872, 32.6396, 'kota', 'Kuil Luxor|Kompleks Karnak|West Bank (Lembah Para Raja)|Kuil Hatshepsut|Armant|Esna|Al-Tod']
    ]),
    eg_aswan: bangun(P_HULU, 'Aswan & Abu Simbel (Gerbang Sudan Selatan)', [
      ['eg_as_kota', 'Aswan, Kom Ombo & Edfu', 24.0889, 32.8998, 'mulus', 'Aswan Corniche|Pulau Elephantine|Kuil Philae|Bendungan Tinggi Aswan|Kom Ombo|Edfu|Daraw|Desa Nubia'],
      ['eg_as_abusimbel', 'Abu Simbel, Qustul & Arqeen (↔ Wadi Halfa Sudan)', 22.3372, 31.6258, 'tanah', 'Kuil Abu Simbel|Danau Nasser|Qustul Border (↔ Sudan)|Arqeen Border (↔ Wadi Halfa Sudan)|Toshka']
    ])
  };

  var P_BARAT = 'Gurun Barat & Pesisir Libya (Matrouh–Siwa–New Valley)';
  var EG_BARAT = {
    eg_matrouh: bangun(P_BARAT, 'Matrouh, El-Alamein, Siwa & Sallum (↔ Libya)', [
      ['eg_mt_kota', 'Marsa Matrouh, New Alamein & El-Dabaa', 31.3543, 27.2373, 'pesisir', 'Marsa Matrouh|Agiba Beach|New Alamein City|El-Alamein|Marina|El-Dabaa|Sidi Barrani'],
      ['eg_mt_sallum', 'Sallum (↔ Musaid Libya) & Oasis Siwa', 31.5533, 25.1583, 'tanah', 'Sallum Border (↔ Musaid Libya)|Oasis Siwa|Benteng Shali Siwa|Kuil Amun|Danau Garam Siwa|Bir Al-Nas']
    ]),
    eg_newvalley: bangun(P_BARAT, 'New Valley / Al-Wadi Al-Jadid (Kharga–Dakhla–Farafra)', [
      ['eg_nv_kharga', 'Kharga, Dakhla & Gurun Putih Farafra', 25.4390, 30.5586, 'tanah', 'Oasis Kharga|Baris|Mut (Oasis Dakhla)|Al-Qasr Islamic Village|Balat|Qasr El-Farafra|White Desert National Park']
    ])
  };

  var PENDUDUK_EG = {
    eg_kairo: 18500000, eg_giza: 9600000, eg_alexandria: 12200000, eg_delta_tengah: 29500000,
    eg_suez: 3100000, eg_sinai: 650000, eg_lautmerah: 410000,
    eg_tengah: 21500000, eg_luxor: 1420000, eg_aswan: 1680000,
    eg_matrouh: 560000, eg_newvalley: 270000
  };
  var IBADAH_EG = {
    eg_cai_pusat: ['Masjid Al-Azhar Kairo', 'Masjid Al-Hussein', 'Masjid Muhammad Ali (Benteng Salahuddin)', 'Masjid Amr ibn al-As', 'Gereja Gantung (Al-Muallaqa)'],
    eg_cai_timur: ['Masjid Al-Fattah Al-Aleem (NAC)', 'Masjid Al-Mushir Tantawy'],
    eg_alx_kota: ['Masjid Abu al-Abbas al-Mursi Alexandria', 'Katedral Santo Markus Alexandria'],
    eg_dl_tanta: ['Masjid Ahmad Al-Badawi Tanta'],
    eg_lx_kota: ['Masjid Abu Haggag Luxor'],
    eg_as_kota: ['Masjid Al-Tabia Aswan']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_EG, { luarNegeri: true, negara: 'eg', penduduk: PENDUDUK_EG }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('eg_kairo_delta', P_KAIRO, EG_KAIRO_DELTA);
  daftar('eg_suez_sinai', P_SUEZ, EG_SUEZ_SINAI);
  daftar('eg_hulu', P_HULU, EG_HULU);
  daftar('eg_barat', P_BARAT, EG_BARAT);
})(typeof window !== 'undefined' ? window : this);
