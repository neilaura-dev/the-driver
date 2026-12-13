/* libya.js — Peta Wilayah Libya LENGKAP 3 Wilayah Historis (Tripolitania, Cyrenaica, Fezzan) -> Distrik -> Kota & Desa.
   Menghubungkan gerbang darat Tunisia (Ras Jedir/Zuwarah) hingga Mesir (Tobruk/Musaid ↔ Sallum). */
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

  var P_TRIPOLI = 'Tripolitania (Libya Barat — Tripoli–Misrata–Zuwarah–Sabratha)';
  var LY_TRIPOLI = {
    ly_tripoli: bangun(P_TRIPOLI, 'Tripoli / Tarabulus (Ibu Kota Libya) & Zawiya–Zuwarah', [
      ['ly_tip_kota', 'Tripoli, Tajoura, Janzour & Mitiga', 32.8872, 13.1913, 'kota', 'Martyrs\' Square Tripoli|Medina Tripoli (Benteng Merah)|Gurji|Gargaresh|Souq Al-Juma|Tajoura|Janzour|Bandara Mitiga'],
      ['ly_tip_barat', 'Zawiya, Sabratha, Zuwarah & Ras Jedir (↔ Tunisia)', 32.7571, 12.7278, 'pesisir', 'Zawiya|Sabratha (Reruntuhan Romawi UNESCO)|Surman|Zuwarah|Abu Kammash|Ras Jedir Border (↔ Ben Gardane Tunisia)|Al-Ajaylat']
    ]),
    ly_misrata: bangun(P_TRIPOLI, 'Misrata, Al-Khums (Leptis Magna), Zliten & Sirte', [
      ['ly_ms_kota', 'Misrata, Zliten & Al-Khums (Leptis Magna)', 32.3754, 15.0925, 'pesisir', 'Misrata|Pelabuhan Misrata|Zliten|Al-Khums|Leptis Magna (UNESCO)|Tarhuna|Bani Walid'],
      ['ly_ms_sirte', 'Sirte, Ras Lanuf & Pegunungan Nafusa (Gharyan–Nalut)', 31.2089, 16.5887, 'tanah', 'Sirte|Bin Jawad|Ras Lanuf|Gharyan|Yafran|Zintan|Nalut (↔ Dehiba Tunisia)|Ghadames (UNESCO)']
    ])
  };

  var P_CYRENAICA = 'Cyrenaica (Libya Timur — Benghazi–Al-Bayda–Derna–Tobruk ↔ Mesir)';
  var LY_CYRENAICA = {
    ly_benghazi: bangun(P_CYRENAICA, 'Benghazi, Ajdabiya & Al-Marj', [
      ['ly_bn_kota', 'Benghazi, Benina & Ajdabiya', 32.1194, 20.0868, 'pesisir', 'Benghazi Pusat|Al-Sabri|Al-Fuwaihat|Bandara Benina|Tocra|Al-Marj|Ajdabiya|Brega']
    ]),
    ly_tobruk: bangun(P_CYRENAICA, 'Tobruk, Al-Bayda, Derna & Musaid (↔ Sallum Mesir)', [
      ['ly_tb_kota', 'Tobruk, Musaid & Al-Jaghbub', 32.0836, 23.9764, 'pesisir', 'Tobruk|Pelabuhan Tobruk|Musaid Border (↔ Sallum Mesir)|Bardiya|Al-Jaghbub Oasis'],
      ['ly_tb_bayda', 'Al-Bayda, Shahat (Cyrene) & Derna', 32.7627, 21.7551, 'bukit', 'Al-Bayda|Shahat (Cyrene UNESCO)|Susa (Apollonia)|Al-Qubbah|Derna|Jabal Al-Akhdar']
    ])
  };

  var P_FEZZAN = 'Fezzan & Gurun Sahara Libya (Sabha–Ubari–Ghat–Kufra)';
  var LY_FEZZAN = {
    ly_sabha: bangun(P_FEZZAN, 'Sabha, Murzuq, Ubari & Ghat (Sahara Barat Daya)', [
      ['ly_sb_kota', 'Sabha, Brak Al-Shati, Ubari & Ghat', 27.0377, 14.4283, 'tanah', 'Sabha|Benteng Sabha|Brak Al-Shati|Ubari (Danau Gurun Mandara)|Germa|Murzuq|Ghat (↔ Djanet Aljazair)|Al-Qatrun (↔ Niger)']
    ]),
    ly_kufra: bangun(P_FEZZAN, 'Al-Kufra & Tazerbo (Sahara Tenggara ↔ Sudan/Chad)', [
      ['ly_kf_kota', 'Al-Jawf (Kufra), Tazerbo & Jalu', 24.1989, 23.2909, 'tanah', 'Al-Jawf (Oasis Kufra)|Tazerbo|Rebiana|Jalu|Awjila|Al-Uwaynat (↔ Sudan/Mesir)']
    ])
  };

  var PENDUDUK_LY = {
    ly_tripoli: 2650000, ly_misrata: 1450000, ly_benghazi: 1350000, ly_tobruk: 720000, ly_sabha: 580000, ly_kufra: 120000
  };
  var IBADAH_LY = {
    ly_tip_kota: ['Masjid Gurgi Tripoli', 'Masjid Ahmad Pasha Al-Karamanli', 'Masjid Al-Naqah'],
    ly_bn_kota: ['Masjid Al-Atiq Benghazi'],
    ly_ms_kota: ['Masjid Al-Asmari Zliten']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_LY, { luarNegeri: true, negara: 'ly', penduduk: PENDUDUK_LY }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('ly_tripoli_prov', P_TRIPOLI, LY_TRIPOLI);
  daftar('ly_cyrenaica_prov', P_CYRENAICA, LY_CYRENAICA);
  daftar('ly_fezzan_prov', P_FEZZAN, LY_FEZZAN);
})(typeof window !== 'undefined' ? window : this);
