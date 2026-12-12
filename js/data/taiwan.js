/* taiwan.js — Peta Wilayah Taiwan LENGKAP 22 Kota & Kabupaten (6 Special Municipalities + 3 Provincial Cities + 13 Counties) -> Distrik/Township -> Desa/Li.
   Menghubungkan Feri RoRo Xiamen/Pingtan ↔ Keelung/Taipei & Taichung serta Pelayaran Keelung ↔ Naha (Okinawa). */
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

  /* === 1. TAIWAN UTARA (7 Kota/Kabupaten) === */
  var TW_UTARA = 'Taiwan Utara (Taipei–Keelung–Taoyuan–Yilan)';
  var DATA_UTARA = {
    tw_taipei: bangun(TW_UTARA, 'Taipei City (Ibu Kota)', [
      ['tw_tpe_kota', 'Xinyi, Daan, Zhongzheng, Songshan & Wanhua', 25.0330, 121.5654, 'kota', 'Xinyi (Taipei 101)|Ximending|Daan|Taipei Main Station|Shilin Night Market|Beitou|Neihu|Zhongshan|Songshan|Datong|Nangang|Wenshan (Maokong)', 1]
    ]),
    tw_newtaipei: bangun(TW_UTARA, 'New Taipei City (Banqiao–Tamsui–Jiufen)', [
      ['tw_ntp_kota', 'Banqiao, Sanchong, Xindian, Tamsui & Ruifang', 25.0120, 121.4657, 'kota', 'Banqiao|Xinzhuang|Tamsui Fisherman Wharf|Jiufen Old Street|Shifen|Yehliu|Port of Taipei (Bali)|Zhonghe|Yonghe|Sanchong|Xindian|Wulai|Linkou', 1]
    ]),
    tw_keelung: bangun(TW_UTARA, 'Keelung City (Pelabuhan Internasional ↔ Tiongkok & Okinawa)', [
      ['tw_kel_kota', 'Renai, Zhongzheng, Qidu & Keelung Port', 25.1276, 121.7392, 'pesisir', 'Keelung Port (Feri ↔ Xiamen & Okinawa)|Miaokou Night Market|Heping Island|Badouzi|Zhongshan Keelung|Anle|Nuannuan|Qidu|Xinyi Keelung', 1]
    ]),
    tw_taoyuan: bangun(TW_UTARA, 'Taoyuan City (Bandara Internasional TPE)', [
      ['tw_tyn_kota', 'Taoyuan, Zhongli, Bade & Dayuan (TPE Airport)', 24.9936, 121.3010, 'kota', 'Taoyuan International Airport|Zhongli|Qingpu HSR|Daxi Old Street|Longtan|Bade|Pingzhen|Yangmei|Luzhu|Guishan|Fuxing', 1]
    ]),
    tw_hsinchu_city: bangun(TW_UTARA, 'Hsinchu City (Kota Teknologi / Science Park)', [
      ['tw_hsz_kota', 'East District, North District & Hsinchu Science Park', 24.8138, 120.9675, 'kota', 'Hsinchu Science Park|Chenghuang Temple|Nanliao Harbor|Xiangshan|Big City Hsinchu|Qingcaohu|Eighteen Peaks|East Gate', 1]
    ]),
    tw_hsinchu: bangun(TW_UTARA, 'Hsinchu County (Zhubei–Neiwan)', [
      ['tw_hsq_kota', 'Zhubei, Zhudong, Hukou & Hengshan (Neiwan)', 24.8387, 121.0177, 'gunung', 'Zhubei HSR|Neiwan Old Street|Beipu|Guanxi|Sinfong|Zhudong|Hukou Old Street|Xinpu|Jianshi|Wufeng Hsinchu', 1]
    ]),
    tw_yilan: bangun(TW_UTARA, 'Yilan County (Yilan–Luodong–Suao)', [
      ['tw_ila_kota', 'Yilan City, Luodong, Jiaoxi & Suao Port', 24.7570, 121.7530, 'pesisir', 'Jiaoxi Hot Springs|Luodong Night Market|Yilan City|Suao Port|Toucheng Waiao|Dongshan|Wujie|Sanxing|Datong Yilan|Nan\'ao', 1]
    ])
  };

  /* === 2. TAIWAN TENGAH (5 Kota/Kabupaten) === */
  var TW_TENGAH = 'Taiwan Tengah (Taichung–Miaoli–Changhua–Nantou)';
  var DATA_TENGAH = {
    tw_miaoli: bangun(TW_TENGAH, 'Miaoli County (Miaoli–Sanyi–Nanzhuang)', [
      ['tw_zmi_kota', 'Miaoli City, Toufen, Zhunan & Sanyi', 24.5602, 120.8214, 'gunung', 'Miaoli City|Zhunan|Sanyi Wood Sculpture|Shengxing Station|Nanzhuang|Dahu|Toufen|Houlong|Tongxiao|Yuanli|Tai\'an Hot Springs', 1]
    ]),
    tw_taichung: bangun(TW_TENGAH, 'Taichung City (Metropolis Tengah & Pelabuhan)', [
      ['tw_txg_kota', 'Xitun, Central, Fengjia, Fengyuan & Taichung Port', 24.1477, 120.6736, 'kota', 'Fengjia Night Market|Xitun|Taichung Station|Taichung Port|Gaomei Wetlands|Wufeng|Fengyuan|Dali|Taiping|Beitun|Dajia|Guguan', 1]
    ]),
    tw_changhua: bangun(TW_TENGAH, 'Changhua County (Changhua–Lukang)', [
      ['tw_chw_kota', 'Changhua City, Lukang, Hemei & Yuanlin', 24.0518, 120.5161, 'kota', 'Baguashan|Lukang Old Street|Yuanlin|Tianwei|Ershui|Hemei|Beidou|Xihu|Erlin|Wang Gong', 1]
    ]),
    tw_nantou: bangun(TW_TENGAH, 'Nantou County (Sun Moon Lake & Cingjing)', [
      ['tw_ntc_kota', 'Nantou, Caotun, Puli, Yuchi & Renai', 23.9609, 120.9719, 'gunung', 'Sun Moon Lake|Puli|Cingjing Farm|Hehuanshan|Jiji|Xitou|Nantou City|Caotun|Zhushan|Shuili|Xinyi Nantou', 1]
    ]),
    tw_yunlin: bangun(TW_TENGAH, 'Yunlin County (Douliu–Beigang)', [
      ['tw_yun_kota', 'Douliu, Huwei, Xiluo, Beigang & Mailiao Port', 23.7092, 120.4313, 'kota', 'Douliu|Huwei HSR|Beigang Chaotian Temple|Gukeng|Mailiao Port|Xiluo Bridge|Dounan|Tuku|Kouhu|Sihu', 1]
    ])
  };

  /* === 3. TAIWAN SELATAN (5 Kota/Kabupaten) === */
  var TW_SELATAN = 'Taiwan Selatan (Tainan–Kaohsiung–Chiayi–Pingtung)';
  var DATA_SELATAN = {
    tw_chiayi_city: bangun(TW_SELATAN, 'Chiayi City (Gerbang Alishan)', [
      ['tw_cyi_kota', 'East & West District (Wenhua Night Market)', 23.4801, 120.4491, 'kota', 'Chiayi Station|Wenhua Road Night Market|Hinoki Village|Lantan Lake|Chiayi Park|Beimen Station|Alishan Forest Railway Garage|KANO Park', 1]
    ]),
    tw_chiayi: bangun(TW_SELATAN, 'Chiayi County (Alishan–Taibao–Budai)', [
      ['tw_cyq_kota', 'Taibao, Minxiong, Alishan & Budai Port', 23.4518, 120.2555, 'gunung', 'Alishan Forest Railway|Fenqihu|Taibao HSR|Budai Port (Feri ↔ Penghu)|Dongshi|Minxiong|Puzi|Xingang|Meishan|Zhongpu', 1]
    ]),
    tw_tainan: bangun(TW_SELATAN, 'Tainan City (Kota Sejarah Taiwan)', [
      ['tw_tnn_kota', 'West Central, Anping, Yongkang & Tainan Science Park', 22.9999, 120.2269, 'kota', 'Anping Old Fort|Chihkan Tower|Garden Night Market|Tainan Science Park|Qigu Salt Mountain|Yongkang|Xinying|Shanhua|Yujing|Guanziling|Beimen Tainan', 1]
    ]),
    tw_kaohsiung: bangun(TW_SELATAN, 'Kaohsiung City (Pelabuhan Terbesar Taiwan)', [
      ['tw_khh_kota', 'Lingya, Yancheng, Fengshan, Zuoying & Kaohsiung Port', 22.6273, 120.3014, 'pelabuhan', 'Kaohsiung Port|Pier-2 Art Center|Zuoying HSR|Sizihwan|Cijin Island|Liuhe Night Market|Meinong|Fengshan|Sanmin|Gangshan|Qishan|Fo Guang Shan', 1]
    ]),
    tw_pingtung: bangun(TW_SELATAN, 'Pingtung County (Pingtung–Kenting–Donggang)', [
      ['tw_pif_kota', 'Pingtung City, Chaozhou, Donggang & Hengchun (Kenting)', 22.5519, 120.5487, 'pesisir', 'Pingtung City|Donggang Harbor|Xiaoliuqiu|Hengchun|Kenting National Park|Eluanbi|Chaozhou|Neipu|Fangliao|Checheng|Wutai', 1]
    ])
  };

  /* === 4. TAIWAN TIMUR & KEPULAUAN LEPAS PANTAI (5 Kota/Kabupaten) === */
  var TW_TIMUR = 'Taiwan Timur & Kepulauan (Hualien–Taitung–Penghu–Kinmen–Matsu)';
  var DATA_TIMUR = {
    tw_hualien: bangun(TW_TIMUR, 'Hualien County (Taroko Gorge & Pesisir Pasifik)', [
      ['tw_hun_kota', 'Hualien City, Ji\'an, Xiulin (Taroko) & Ruisui', 23.9872, 121.6016, 'gunung', 'Taroko Gorge|Qixingtan Beach|Hualien Port|Dongdamen Night Market|Ruisui|Ji\'an|Shoufeng|Guangfu|Yuli|Fengbin', 1]
    ]),
    tw_taitung: bangun(TW_TIMUR, 'Taitung County (Taitung–Green Island–Orchid Island)', [
      ['tw_ttt_kota', 'Taitung City, Chishang, Chenggong & Fugang Harbor', 22.7583, 121.1444, 'pesisir', 'Taitung Tiehua Village|Fugang Harbor|Chishang Brown Boulevard|Luye|Green Island|Orchid Island|Guanshan|Chenggong|Zhiben Hot Springs|Taimali', 1]
    ]),
    tw_penghu: bangun(TW_TIMUR, 'Penghu County (Kepulauan Pescadores)', [
      ['tw_mzg_kota', 'Magong City, Huxi, Baisha, Xiyu & Qimei', 23.5712, 119.5793, 'pesisir', 'Magong Harbor|Penghu Great Bridge|Twin Hearts Stone Weir Qimei|Shanshui Beach|Huxi|Baisha|Xiyu|Wang\'an|Jibei Island', 1]
    ]),
    tw_kinmen: bangun(TW_TIMUR, 'Kinmen County (Pulau Kinmen ↔ Xiamen)', [
      ['tw_knh_kota', 'Jincheng, Jinhu, Jinsha & Shuitou Pier', 24.4493, 118.3767, 'pesisir', 'Shuitou Pier (Feri ↔ Xiamen)|Jincheng|Zhaishan Tunnel|Juguang Tower|Kinmen Airport|Jinhu|Jinsha|Jinning|Lieyu (Little Kinmen)', 1]
    ]),
    tw_lienchiang: bangun(TW_TIMUR, 'Lienchiang County (Kepulauan Matsu ↔ Fuzhou)', [
      ['tw_mfk_kota', 'Nangan, Beigan, Juguang & Dongyin', 26.1506, 119.9499, 'pesisir', 'Nangan Fuao Port|Beigan Qinbi Village|Dongyin Lighthouse|Blue Tears|Juguang (Dongju & Xiju)|Matsu Nangan Airport|Beihai Tunnel', 1]
    ])
  };

  var PENDUDUK_TW = {
    tw_taipei: 2510000, tw_newtaipei: 4040000, tw_keelung: 362000, tw_taoyuan: 2320000,
    tw_hsinchu_city: 456000, tw_hsinchu: 590000, tw_yilan: 449000,
    tw_miaoli: 534000, tw_taichung: 2850000, tw_changhua: 1240000, tw_nantou: 477000, tw_yunlin: 660000,
    tw_chiayi_city: 263000, tw_chiayi: 484000, tw_tainan: 1860000, tw_kaohsiung: 2740000, tw_pingtung: 795000,
    tw_hualien: 317000, tw_taitung: 211000, tw_penghu: 107000, tw_kinmen: 144000, tw_lienchiang: 14000
  };
  var IBADAH_TW = {
    tw_tpe_kota: ['Taipei Grand Mosque (Daan)', 'Taipei Cultural Mosque'],
    tw_tyn_kota: ['Longgang Mosque Taoyuan', 'At-Taqwa Mosque Dayuan'],
    tw_txg_kota: ['Taichung Mosque'],
    tw_tnn_kota: ['Tainan Mosque'],
    tw_khh_kota: ['Kaohsiung Mosque'],
    tw_hun_kota: ['Hualien Al-Falah Mosque']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_TW, { luarNegeri: true, negara: 'tw', penduduk: PENDUDUK_TW }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('tw_utara', 'Taiwan Utara (Taipei–Keelung–Taoyuan–Yilan)', DATA_UTARA);
  daftar('tw_tengah', 'Taiwan Tengah (Taichung–Changhua–Nantou)', DATA_TENGAH);
  daftar('tw_selatan', 'Taiwan Selatan (Tainan–Kaohsiung–Pingtung)', DATA_SELATAN);
  daftar('tw_timur', 'Taiwan Timur & Kepulauan (Hualien–Penghu–Kinmen–Matsu)', DATA_TIMUR);
})(typeof window !== 'undefined' ? window : this);
