/* koreautara.js — Peta Wilayah Korea Utara LENGKAP 13 Provinsi & Kota Khusus (Pyongyang, Rason, Nampo, Kaesong + 9 Do).
   Menghubungkan Tiongkok melalui Jembatan Persahabatan Sinuiju ↔ Dandong (Liaoning). Zona waktu KST (UTC+9). */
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

  var KP_BARAT = 'Korea Utara Barat (Pyongyang–Nampo–Kaesong–Sinuiju)';
  var DATA_BARAT = {
    kp_pyongyang: bangun(KP_BARAT, 'Kota Pyongyang (Ibu Kota)', [
      ['kp_fnj_kota', 'Kim Il-sung Square, Taedonggang, Mangyongdae & Juche Tower', 39.0392, 125.7625, 'kota', 'Kim Il-sung Square|Juche Tower|Moran Hill|Mansudae|Pyongyang Metro|Mangyongdae|Potonggang|Taedonggang|Sunan Airport|Rungna Island|Ar-Rahman Mosque']
    ]),
    kp_nampo: bangun(KP_BARAT, 'Kota Khusus Nampo (Pelabuhan Laut Kuning)', [
      ['kp_nam_kota', 'Nampo Port, Waudo, Kangso & West Sea Barrage', 38.7375, 125.4078, 'pelabuhan', 'Nampo Port|West Sea Barrage|Yonggang Hot Springs|Waudo|Kangso|Chollima|Onchon|Ryonggang']
    ]),
    kp_kaesong: bangun(KP_BARAT, 'Kota Khusus Kaesong (Kota Kuno Goryeo)', [
      ['kp_ksg_kota', 'Kaesong Old Town, Janam Hill & Panmunjom', 37.9708, 126.5544, 'kota', 'Kaesong Hanok Village (UNESCO)|Sonjuk Bridge|Koryo Museum|Panmunjom (DMZ)|Pakyon Falls|King Kongmin Tomb|Kaepung|Changpung']
    ]),
    kp_pyongan_sel: bangun(KP_BARAT, 'Pyongan Selatan (Pyongsong–Anju–Sunchon)', [
      ['kp_pys_kota', 'Pyongsong, Sunchon, Tokchon, Anju & Myohyangsan', 39.2464, 125.8719, 'bukit', 'Pyongsong|Anju|Mount Myohyang|Sunchon|Kaechon|Tokchon|Sukchon|Mundok|Yangdok Hot Springs']
    ]),
    kp_pyongan_ut: bangun(KP_BARAT, 'Pyongan Utara (Sinuiju ↔ Dandong Tiongkok)', [
      ['kp_pyu_kota', 'Sinuiju, Kusong, Chongju & Jembatan Persahabatan Yalu', 40.1006, 124.3981, 'kota', 'Sinuiju|Sino-Korean Friendship Bridge (↔ Dandong Liaoning Tiongkok)|Uiju|Kusong|Chongju|Sonchon|Pakchon|Ryongchon|Sakju']
    ]),
    kp_hwanghae_ut: bangun(KP_BARAT, 'Hwanghae Utara (Sariwon–Songrim)', [
      ['kp_hwu_kota', 'Sariwon, Songrim, Koksan & Jongbangsan', 38.5072, 125.7558, 'mulus', 'Sariwon|Jongbangsan Fortress|Sohung|Songrim|Hwangju|Pongsan|Singye|Koksan|Pyongsan']
    ]),
    kp_hwanghae_sel: bangun(KP_BARAT, 'Hwanghae Selatan (Haeju–Kuwolsan)', [
      ['kp_hws_kota', 'Haeju Port, Anak, Sinchon & Mount Kuwol', 38.0406, 125.7147, 'pesisir', 'Haeju Port|Mount Kuwol|Suyangsan|Anak|Sinchon|Chaeryong|Yonan|Ongjin|Kangryong']
    ])
  };

  var KP_TIMUR = 'Korea Utara Utara & Timur (Chagang–Ryanggang–Hamgyong–Wonsan–Rason)';
  var DATA_TIMUR = {
    kp_chagang: bangun(KP_TIMUR, 'Provinsi Chagang (Kanggye–Manpo–Huichon)', [
      ['kp_chg_kota', 'Kanggye, Manpo, Huichon & Chasong', 40.9695, 126.5852, 'gunung', 'Kanggye|Manpo Border (↔ Ji\'an Tiongkok)|Mount Myohyang North|Huichon|Chonchon|Chasong|Usi|Kopung']
    ]),
    kp_ryanggang: bangun(KP_TIMUR, 'Provinsi Ryanggang (Hyesan–Gunung Paektu)', [
      ['kp_ryg_kota', 'Hyesan, Samjiyon, Kapsan & Gunung Paektu', 41.4017, 128.1778, 'gunung', 'Mount Paektu (Heaven Lake)|Samjiyon|Hyesan|Pochon|Kapsan|Pungso|Kimjongsuk|Paegam']
    ]),
    kp_kangwon: bangun(KP_TIMUR, 'Provinsi Kangwon (Wonsan–Kumgangsan)', [
      ['kp_kgw_kota', 'Wonsan Port, Munchon, Masikryong & Kumgangsan', 39.1528, 127.4436, 'pesisir', 'Wonsan Kalma|Masikryong Ski Resort|Mount Kumgang|Munchon|Anbyon|Tongchon|Kosong|Chonnae|Sepo']
    ]),
    kp_hamgyong_sel: bangun(KP_TIMUR, 'Hamgyong Selatan (Hamhung–Hungnam–Sinpo)', [
      ['kp_hms_kota', 'Hamhung, Hungnam, Sinpo & Tanchon', 39.9183, 127.5364, 'pelabuhan', 'Hamhung|Hungnam Port|Sinpo|Tanchon|Pukchong|Hongwon|Kowon|Kumya|Changjin (Chosin Reservoir)']
    ]),
    kp_hamgyong_ut: bangun(KP_TIMUR, 'Hamgyong Utara (Chongjin–Kimchaek–Hoeryong)', [
      ['kp_hmu_kota', 'Chongjin Port, Kimchaek, Kilju, Hoeryong & Mount Chilbo', 41.7956, 129.7758, 'pelabuhan', 'Chongjin Port|Mount Chilbo|Hoeryong|Kimchaek|Kilju|Musan|Kyongsong|Onsong|Orang']
    ]),
    kp_rason: bangun(KP_TIMUR, 'Zona Ekonomi Khusus Rason (Rajin–Sonbong)', [
      ['kp_rsn_kota', 'Rajin Port, Sonbong & Jembatan Tumangang', 42.2569, 130.2977, 'pelabuhan', 'Rajin International Port|Sonbong|Tumen River Tri-Border (↔ Tiongkok/Rusia)|Pipha Island|Tumangang|Wonjong Border|Ungsang']
    ])
  };

  var PENDUDUK_KP = {
    kp_pyongyang: 3150000, kp_nampo: 460000, kp_kaesong: 340000, kp_pyongan_sel: 4100000, kp_pyongan_ut: 2780000, kp_hwanghae_ut: 2150000, kp_hwanghae_sel: 2350000,
    kp_chagang: 1320000, kp_ryanggang: 730000, kp_kangwon: 1510000, kp_hamgyong_sel: 3120000, kp_hamgyong_ut: 2360000, kp_rason: 210000
  };
  var IBADAH_KP = { kp_fnj_kota: ['Ar-Rahman Mosque Pyongyang'] };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_KP, { luarNegeri: true, negara: 'kp', penduduk: PENDUDUK_KP }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('kp_barat', 'Korea Utara Barat (Pyongyang–Nampo–Kaesong–Sinuiju)', DATA_BARAT);
  daftar('kp_timur', 'Korea Utara Utara & Timur (Paektu–Wonsan–Hamhung–Rason)', DATA_TIMUR);
})(typeof window !== 'undefined' ? window : this);
