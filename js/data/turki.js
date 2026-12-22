/* turki.js — Peta Wilayah Republik Türkiye LENGKAP 81/81 Provinsi (İl) di 7 Region Geografis.
   Menghubungkan Iran (Gürbulak), Nakhchivan (Dilucu), Georgia (Sarp/Türkgözü), Irak (Habur), Suriah (Cilvegözü) hingga Bulgaria (Kapıkule) & Yunani (İpsala). Zona waktu TRT (UTC+3). */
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

  /* === 1. MARMARA (11 Provinsi — Gerbang Eropa & Bosphorus) === */
  var MRM = 'Marmara (Istanbul–Bursa–Thrace)';
  var TR_MARMARA = {
    tr_istanbul: bangun(MRM, 'Istanbul (Fatih–Taksim–Kadıköy · Bosphorus)', [
      ['tr_ist_kota', 'Fatih, Beyoğlu, Beşiktaş & Kadıköy', 41.0082, 28.9784, 'kota', 'Sultanahmet|Taksim|Beşiktaş|Kadıköy|Üsküdar|Istanbul Airport']
    ]),
    tr_edirne: bangun(MRM, 'Edirne (Selimiye · Kapıkule ↔ Bulgaria · İpsala ↔ Yunani)', [
      ['tr_edr_kota', 'Edirne, Kapıkule & İpsala Border', 41.6771, 26.5557, 'mulus', 'Edirne Selimiye|Kapıkule (↔ Bulgaria)|İpsala (↔ Yunani)|Keşan|Uzunköprü']
    ]),
    tr_kirklareli: bangun(MRM, 'Kırklareli (Dereköy ↔ Bulgaria)', [
      ['tr_krk_kota', 'Kırklareli, Lüleburgaz & Dereköy', 41.7333, 27.2167, 'mulus', 'Kırklareli|Lüleburgaz|İğneada|Dereköy Border|Babaeski']
    ]),
    tr_tekirdag: bangun(MRM, 'Tekirdağ (Pesisir Laut Marmara)', [
      ['tr_tkd_kota', 'Süleymanpaşa, Çorlu & Şarköy', 40.9833, 27.5167, 'pesisir', 'Süleymanpaşa|Çorlu|Çerkezköy|Şarköy|Kapaklı']
    ]),
    tr_kocaeli: bangun(MRM, 'Kocaeli / İzmit (Teluk İzmit & Jembatan Osmangazi)', [
      ['tr_koc_kota', 'İzmit, Gebze & Kartepe', 40.7654, 29.9408, 'tol', 'İzmit|Gebze|Kartepe|Osmangazi Bridge|Darıca']
    ]),
    tr_sakarya: bangun(MRM, 'Sakarya / Adapazarı (Danau Sapanca)', [
      ['tr_sak_kota', 'Adapazarı, Sapanca & Karasu', 40.7569, 30.3781, 'tol', 'Adapazarı|Sapanca Lake|Serdivan|Karasu|Hendek']
    ]),
    tr_yalova: bangun(MRM, 'Yalova (Feri Marmara & Termal)', [
      ['tr_yal_kota', 'Yalova Merkez & Termal', 40.6500, 29.2667, 'pesisir', 'Yalova Ferry|Termal|Çınarcık|Armutlu|Altınova']
    ]),
    tr_bursa: bangun(MRM, 'Bursa (Ulu Cami & Gunung Uludağ)', [
      ['tr_bur_kota', 'Osmangazi, Nilüfer & Uludağ', 40.1885, 29.0610, 'kota', 'Ulu Cami|Cumalıkızık|Uludağ|Mudanya|İznik']
    ]),
    tr_bilecik: bangun(MRM, 'Bilecik (Söğüt — Ibu Kota Awal Ottoman)', [
      ['tr_bil_kota', 'Bilecik, Söğüt & Bozüyük', 40.1451, 29.9799, 'bukit', 'Bilecik|Söğüt Ertuğrul Gazi|Bozüyük|Osmaneli|Gölpazarı']
    ]),
    tr_balikesir: bangun(MRM, 'Balıkesir (Ayvalık, Bandırma & Edremit)', [
      ['tr_bal_kota', 'Balıkesir, Bandırma Port & Ayvalık', 39.6484, 27.8826, 'pesisir', 'Balıkesir|Bandırma Port|Ayvalık Cunda|Edremit|Burhaniye']
    ]),
    tr_canakkale: bangun(MRM, 'Çanakkale (Jembatan 1915, Gallipoli & Troy)', [
      ['tr_cnk_kota', 'Çanakkale, Gelibolu & Truva', 40.1553, 26.4142, 'pesisir', 'Çanakkale 1915 Bridge|Gallipoli|Troy Ancient City|Bozcaada|Gökçeada']
    ])
  };

  /* === 2. AEGEA (8 Provinsi) === */
  var AEG = 'Aegea (Izmir–Ephesus–Bodrum–Pamukkale)';
  var TR_AEGEA = {
    tr_izmir: bangun(AEG, 'Izmir (Konak, Çeşme & Ephesus Selçuk)', [
      ['tr_izm_kota', 'Konak, Alsancak, Çeşme & Selçuk Ephesus', 38.4237, 27.1428, 'pesisir', 'Konak Clock Tower|Alsancak|Ephesus Selçuk|Çeşme Alaçatı|Urla']
    ]),
    tr_manisa: bangun(AEG, 'Manisa (Sardis & Gunung Spil)', [
      ['tr_man_kota', 'Manisa, Akhisar & Salihli Sardis', 38.6191, 27.4289, 'mulus', 'Manisa Merkez|Spil Dağı|Sardis|Akhisar|Turgutlu']
    ]),
    tr_aydin: bangun(AEG, 'Aydın (Kuşadası & Didim)', [
      ['tr_ayd_kota', 'Aydın, Kuşadası Port & Didim', 37.8560, 27.8416, 'pesisir', 'Aydın|Kuşadası|Didim Apollo|Nazilli|Söke']
    ]),
    tr_mugla: bangun(AEG, 'Muğla (Bodrum, Marmaris & Fethiye Ölüdeniz)', [
      ['tr_mug_kota', 'Muğla, Bodrum, Marmaris & Fethiye', 37.2153, 28.3636, 'pesisir', 'Bodrum Castle|Marmaris|Fethiye Ölüdeniz|Datça|Dalyan']
    ]),
    tr_denizli: bangun(AEG, 'Denizli (Pamukkale Hierapolis UNESCO)', [
      ['tr_dnz_kota', 'Denizli & Pamukkale Travertines', 37.7765, 29.0864, 'mulus', 'Pamukkale|Hierapolis|Denizli|Laodicea|Çivril']
    ]),
    tr_usak: bangun(AEG, 'Uşak (Ngarai Ulubey)', [
      ['tr_usk_kota', 'Uşak Merkez & Ulubey Canyon', 38.6823, 29.4082, 'mulus', 'Uşak|Ulubey Canyon|Blaundus|Banaz|Eşme']
    ]),
    tr_kutahya: bangun(AEG, 'Kütahya (Kota Keramik & Aizanoi)', [
      ['tr_kut_kota', 'Kütahya, Çavdarhisar & Tavşanlı', 39.4167, 29.9833, 'bukit', 'Kütahya Castle|Aizanoi Ancient City|Tavşanlı|Simav|Gediz']
    ]),
    tr_afyon: bangun(AEG, 'Afyonkarahisar (Simpang Jalan Tol Barat–Tengah)', [
      ['tr_afy_kota', 'Afyonkarahisar, Sandıklı & Dinar', 38.7507, 30.5567, 'mulus', 'Afyon Castle|Termal Gazlıgöl|Sandıklı|Dinar|Bolvadin']
    ])
  };

  /* === 3. MEDITERANIA / AKDENİZ (8 Provinsi) === */
  var MED = 'Mediterania / Akdeniz (Antalya–Mersin–Adana–Hatay)';
  var TR_MEDITERANIA = {
    tr_antalya: bangun(MED, 'Antalya (Kaleiçi, Alanya, Side & Kaş)', [
      ['tr_ant_kota', 'Antalya, Alanya, Kemer & Kaş', 36.8969, 30.7133, 'pesisir', 'Antalya Kaleiçi|Konyaaltı|Alanya|Side|Kaş']
    ]),
    tr_burdur: bangun(MED, 'Burdur (Danau Salda & Sagalassos)', [
      ['tr_brd_kota', 'Burdur, Salda Lake & Bucak', 37.7203, 30.2908, 'bukit', 'Burdur|Salda Lake|Sagalassos|Bucak|Gölhisar']
    ]),
    tr_isparta: bangun(MED, 'Isparta (Kota Mawar & Danau Eğirdir)', [
      ['tr_isp_kota', 'Isparta & Eğirdir Lake', 37.7648, 30.5566, 'bukit', 'Isparta|Eğirdir Lake|Yalvaç|Davraz|Şarkikaraağaç']
    ]),
    tr_mersin: bangun(MED, 'Mersin (Pelabuhan Mersin & Taşucu ↔ Siprus)', [
      ['tr_mrs_kota', 'Mersin Port, Tarsus & Taşucu Ferry', 36.8121, 34.6415, 'pesisir', 'Mersin Port|Taşucu Ferry (↔ Siprus)|Tarsus|Kızkalesi|Silifke']
    ]),
    tr_adana: bangun(MED, 'Adana (Masjid Sabancı & Jembatan Taşköprü)', [
      ['tr_adn_kota', 'Adana Seyhan, Çukurova & Ceyhan', 37.0000, 35.3213, 'kota', 'Sabancı Merkez Mosque|Taşköprü|Seyhan|Ceyhan|Kozan']
    ]),
    tr_osmaniye: bangun(MED, 'Osmaniye (Gerbang Amanos)', [
      ['tr_osm_kota', 'Osmaniye, Kadirli & Karatepe', 37.0742, 36.2478, 'mulus', 'Osmaniye|Karatepe Aslantaş|Kadirli|Düziçi|Bahçe']
    ]),
    tr_hatay: bangun(MED, 'Hatay / Antakya (İskenderun & Pos Cilvegözü ↔ Suriah)', [
      ['tr_hty_kota', 'Antakya, İskenderun & Cilvegözü Border', 36.2021, 36.1606, 'mulus', 'Antakya|İskenderun Port|Cilvegözü (↔ Bab al-Hawa)|Samandağ|Reyhanlı']
    ]),
    tr_kahramanmaras: bangun(MED, 'Kahramanmaraş (Pegunungan Taurus Timur)', [
      ['tr_kmr_kota', 'Onikişubat, Dulkadiroğlu & Elbistan', 37.5858, 36.9371, 'gunung', 'Kahramanmaraş|Elbistan|Afşin|Göksun|Pazarcık']
    ])
  };

  /* === 4. ANATOLIA TENGAH (13 Provinsi) === */
  var ANT = 'Anatolia Tengah (Ankara–Konya–Cappadocia)';
  var TR_TENGAH = {
    tr_ankara: bangun(ANT, 'Ankara (Ibu Kota Turki · Anıtkabir–Kızılay)', [
      ['tr_ank_kota', 'Çankaya, Kızılay, Ulus & Polatlı', 39.9334, 32.8597, 'kota', 'Anıtkabir|Kızılay|Ankara Castle|Kocatepe Mosque|Polatlı']
    ]),
    tr_eskisehir: bangun(ANT, 'Eskişehir (Odunpazarı & Jalur Kereta Cepat)', [
      ['tr_esk_kota', 'Odunpazarı, Tepebaşı & Sivrihisar', 39.7767, 30.5206, 'kota', 'Odunpazarı|Porsuk River|Sazova|Sivrihisar|Tepebaşı']
    ]),
    tr_konya: bangun(ANT, 'Konya (Museum Mevlana Rumi & Çatalhöyük)', [
      ['tr_kny_kota', 'Selçuklu, Meram & Mevlana Konya', 37.8746, 32.4932, 'kota', 'Mevlana Museum|Alaeddin Hill|Çatalhöyük|Beyşehir|Akşehir']
    ]),
    tr_karaman: bangun(ANT, 'Karaman (Dataran Tinggi Taurus Utara)', [
      ['tr_krm_kota', 'Karaman, Ermenek & Taşkale', 37.1759, 33.2287, 'mulus', 'Karaman Castle|Ermenek|Taşkale|Binbirkilise|Ayrancı']
    ]),
    tr_aksaray: bangun(ANT, 'Aksaray (Lembah Ihlara & Danau Tuz)', [
      ['tr_aks_kota', 'Aksaray, Ihlara Valley & Sultanhanı', 38.3687, 34.0370, 'mulus', 'Ihlara Valley|Sultanhanı Caravanserai|Tuz Gölü|Hasan Dağı|Güzelyurt']
    ]),
    tr_nigde: bangun(ANT, 'Niğde (Pegunungan Aladağlar)', [
      ['tr_nig_kota', 'Niğde, Bor & Aladağlar', 37.9667, 34.6833, 'bukit', 'Niğde|Aladağlar|Gümüşler Monastery|Ulukışla|Çamardı']
    ]),
    tr_nevsehir: bangun(ANT, 'Nevşehir (Cappadocia · Göreme–Ürgüp–Avanos)', [
      ['tr_nev_kota', 'Göreme, Ürgüp, Uçhisar & Derinkuyu', 38.6244, 34.7239, 'bukit', 'Göreme Open Air|Uçhisar|Ürgüp|Derinkuyu Underground|Avanos']
    ]),
    tr_kirsehir: bangun(ANT, 'Kırşehir (Mucur & Kaman)', [
      ['tr_krs_kota', 'Kırşehir, Kaman & Mucur', 39.1425, 34.1709, 'mulus', 'Kırşehir|Cacabey|Kaman Kalehöyük|Mucur|Çiçekdağı']
    ]),
    tr_kirikkale: bangun(ANT, 'Kırıkkale (Gerbang Timur Ankara)', [
      ['tr_krl_kota', 'Kırıkkale & Yahşihan', 39.8468, 33.5153, 'mulus', 'Kırıkkale|Yahşihan|Keskin|Delice|Sulakyurt']
    ]),
    tr_cankiri: bangun(ANT, 'Çankırı (Gua Garam & Ilgaz)', [
      ['tr_cnr_kota', 'Çankırı & Ilgaz', 40.6013, 33.6134, 'bukit', 'Çankırı|Tuz Mağarası|Ilgaz|Kurşunlu|Çerkeş']
    ]),
    tr_yozgat: bangun(ANT, 'Yozgat (Sorgun & Hattusa Selatan)', [
      ['tr_yoz_kota', 'Yozgat, Sorgun & Akdağmadeni', 39.8181, 34.8147, 'mulus', 'Yozgat Çamlığı|Sorgun|Sarıkaya Roma Hamamı|Boğazlıyan|Yerköy']
    ]),
    tr_kayseri: bangun(ANT, 'Kayseri (Gunung Erciyes & Kapadokya Timur)', [
      ['tr_kay_kota', 'Melikgazi, Kocasinan & Erciyes', 38.7312, 35.4787, 'kota', 'Kayseri Castle|Mt. Erciyes|Talas|Kültepe|Develi']
    ]),
    tr_sivas: bangun(ANT, 'Sivas (Divriği Great Mosque UNESCO)', [
      ['tr_siv_kota', 'Sivas Merkez, Divriği & Kangal', 39.7477, 37.0179, 'bukit', 'Çifte Minareli Medrese|Divriği UNESCO|Kangal|Gürün|Zara']
    ])
  };

  /* === 5. LAUT HITAM / KARADENİZ (18 Provinsi) === */
  var KRD = 'Laut Hitam / Karadeniz (Trabzon–Samsun–Zonguldak)';
  var TR_KARADENIZ = {
    tr_duzce: bangun(KRD, 'Düzce (Koridor Tol O-4 Bolu–Istanbul)', [
      ['tr_duz_kota', 'Düzce, Akçakoca & Kaynaşlı', 40.8438, 31.1565, 'tol', 'Düzce|Akçakoca|Güzeldere|Konuralp|Kaynaşlı']
    ]),
    tr_bolu: bangun(KRD, 'Bolu (Abant, Yedigöller & Terowongan Bolu)', [
      ['tr_bol_kota', 'Bolu, Abant Lake & Gerede', 40.7350, 31.6061, 'gunung', 'Bolu|Lake Abant|Yedigöller|Gerede|Mudurnu']
    ]),
    tr_zonguldak: bangun(KRD, 'Zonguldak (Pelabuhan Batu Bara Laut Hitam)', [
      ['tr_zon_kota', 'Zonguldak, Ereğli & Çaycuma', 41.4564, 31.7987, 'pesisir', 'Zonguldak|Karadeniz Ereğli|Gökgöl Cave|Filyos|Devrek']
    ]),
    tr_karabuk: bangun(KRD, 'Karabük (Kota Pusaka Safranbolu UNESCO)', [
      ['tr_krb_kota', 'Karabük & Safranbolu', 41.2061, 32.6204, 'bukit', 'Safranbolu Old Town|Karabük|Yenice Forest|Eskipazar|Ovacık (Karabük)']
    ]),
    tr_bartin: bangun(KRD, 'Bartın (Pesisir Amasra)', [
      ['tr_brt_kota', 'Bartın & Amasra', 41.6344, 32.3375, 'pesisir', 'Amasra Castle|Bartın|İnkumu|Kurucaşile|Ulus']
    ]),
    tr_kastamonu: bangun(KRD, 'Kastamonu (Pegunungan Ilgaz & Küre)', [
      ['tr_kas_kota', 'Kastamonu, İnebolu & Tosya', 41.3887, 33.7827, 'gunung', 'Kastamonu Castle|Cide|İnebolu|Valla Canyon|Tosya']
    ]),
    tr_sinop: bangun(KRD, 'Sinop (Ujung Paling Utara Anatolia)', [
      ['tr_sin_kota', 'Sinop, İnceburun & Gerze', 42.0231, 35.1531, 'pesisir', 'Sinop Fortress|İnceburun|Hamsilos|Boyabat|Gerze']
    ]),
    tr_corum: bangun(KRD, 'Çorum (Ibu Kota Het Kuno Hattusa UNESCO)', [
      ['tr_cor_kota', 'Çorum, Boğazkale Hattusa & Osmancık', 40.5506, 34.9556, 'mulus', 'Hattusa Boğazkale|Çorum|Alacahöyük|Osmancık|Sungurlu']
    ]),
    tr_amasya: bangun(KRD, 'Amasya (Makam Tebing Raja Pontus)', [
      ['tr_ams_kota', 'Amasya & Merzifon', 40.6499, 35.8353, 'bukit', 'Amasya Yeşilırmak|King Rock Tombs|Merzifon|Boraboy|Suluova']
    ]),
    tr_tokat: bangun(KRD, 'Tokat (Gua Ballıca & Niksar)', [
      ['tr_tok_kota', 'Tokat, Niksar & Erbaa', 40.3167, 36.5500, 'bukit', 'Tokat|Ballıca Cave|Niksar|Zile|Erbaa']
    ]),
    tr_samsun: bangun(KRD, 'Samsun (Pelabuhan Utama Laut Hitam)', [
      ['tr_sam_kota', 'İlkadım, Atakum & Bafra', 41.2867, 36.3300, 'pesisir', 'Samsun Piazza|Atakum Beach|Bandırma Ferry|Bafra|Çarşamba']
    ]),
    tr_ordu: bangun(KRD, 'Ordu (Boztepe Cable Car & Ünye)', [
      ['tr_ord_kota', 'Altınordu, Ünye & Fatsa', 40.9839, 37.8764, 'pesisir', 'Boztepe Ordu|Ünye|Fatsa|Perşembe|Gölköy']
    ]),
    tr_giresun: bangun(KRD, 'Giresun (Sentra Hazelnut & Pulau Giresun)', [
      ['tr_gir_kota', 'Giresun, Bulancak & Tirebolu', 40.9128, 38.3895, 'pesisir', 'Giresun Castle|Giresun Island|Kümbet|Tirebolu|Bulancak']
    ]),
    tr_gumushane: bangun(KRD, 'Gümüşhane (Celah Zigana & Gua Karaca)', [
      ['tr_gum_kota', 'Gümüşhane, Torul & Kelkit', 40.4386, 39.5086, 'gunung', 'Karaca Cave|Torul Glass Terrace|Zigana Pass|Kelkit|Şiran']
    ]),
    tr_bayburt: bangun(KRD, 'Bayburt (Benteng Bayburt & Sungai Çoruh)', [
      ['tr_bay_kota', 'Bayburt Merkez & Aydıntepe', 40.2552, 40.2249, 'gunung', 'Bayburt Castle|Baksı Museum|Çoruh River|Aydıntepe|Demirözü']
    ]),
    tr_trabzon: bangun(KRD, 'Trabzon (Biara Sumela & Danau Uzungöl)', [
      ['tr_tra_kota', 'Ortahisar Trabzon, Sumela & Uzungöl', 41.0027, 39.7168, 'pesisir', 'Trabzon Meydan|Sumela Monastery|Uzungöl|Akçaabat|Of']
    ]),
    tr_rize: bangun(KRD, 'Rize (Kebun Teh Pegunungan Kaçkar & Ayder)', [
      ['tr_riz_kota', 'Rize, Çamlıhemşin & Ayder Plateau', 41.0201, 40.5234, 'gunung', 'Rize Tea Hills|Ayder Yaylası|Zilkale|Fırtına Valley|Ardeşen']
    ]),
    tr_artvin: bangun(KRD, 'Artvin (Pos Sarp ↔ Batumi Georgia)', [
      ['tr_art_kota', 'Artvin, Hopa & Sarp Border Gate', 41.1828, 41.8183, 'gunung', 'Sarp Border (↔ Batumi)|Hopa Port|Borçka Karagöl|Şavşat|Arhavi']
    ])
  };

  /* === 6. ANATOLIA TIMUR (14 Provinsi) === */
  var DTM = 'Anatolia Timur (Erzurum–Van–Gürbulak ↔ Iran–Georgia–Irak)';
  var TR_TIMUR = {
    tr_ardahan: bangun(DTM, 'Ardahan (Pos Türkgözü & Aktaş ↔ Georgia)', [
      ['tr_ard_kota', 'Ardahan, Çıldır Lake & Posof', 41.1105, 42.7022, 'gunung', 'Ardahan|Lake Çıldır|Türkgözü Border|Aktaş Border|Göle']
    ]),
    tr_kars: bangun(DTM, 'Kars (Kota Kuno Ani UNESCO & Sarıkamış)', [
      ['tr_kar_kota', 'Kars, Ani Ruins & Sarıkamış', 40.6013, 43.0975, 'gunung', 'Kars Castle|Ani Ruins (UNESCO)|Sarıkamış|Kağızman|Susuz']
    ]),
    tr_igdir: bangun(DTM, 'Iğdır (Kaki Gunung Ararat & Pos Dilucu ↔ Nakhchivan)', [
      ['tr_igd_kota', 'Iğdır, Aralık & Dilucu Border', 39.9237, 44.0450, 'mulus', 'Iğdır|Mt. Ararat View|Dilucu Border (↔ Nakhchivan)|Tuzluca|Aralık']
    ]),
    tr_agri: bangun(DTM, 'Ağrı (Doğubayazıt · Pos Gürbulak ↔ Bazargan Iran)', [
      ['tr_agr_kota', 'Ağrı, Doğubayazıt & Gürbulak Border', 39.7191, 43.0503, 'gunung', 'Gürbulak ICP (↔ Iran)|Ishak Pasha Palace|Doğubayazıt|Ağrı|Patnos']
    ]),
    tr_erzurum: bangun(DTM, 'Erzurum (Dataran Tinggi Palandöken)', [
      ['tr_erz_kota', 'Yakutiye Erzurum, Palandöken & Oltu', 39.9043, 41.2679, 'gunung', 'Çifte Minareli|Palandöken|Tortum Waterfall|Horasan|Oltu']
    ]),
    tr_erzincan: bangun(DTM, 'Erzincan (Lembah Efrat Atas)', [
      ['tr_erc_kota', 'Erzincan, Kemaliye & Tercan', 39.7500, 39.5000, 'gunung', 'Erzincan|Girlevik Waterfall|Kemaliye Dark Canyon|Tercan|Refahiye']
    ]),
    tr_tunceli: bangun(DTM, 'Tunceli (Lembah Munzur)', [
      ['tr_tun_kota', 'Tunceli, Ovacık & Pertek', 39.1079, 39.5401, 'gunung', 'Tunceli|Munzur Valley|Ovacık|Pertek Ferry|Hozat']
    ]),
    tr_bingol: bangun(DTM, 'Bingöl (Pegunungan Anatolia Timur)', [
      ['tr_bin_kota', 'Bingöl, Solhan & Genç', 38.8854, 40.4966, 'gunung', 'Bingöl|Floating Islands Solhan|Genç|Karlıova|Kiğı']
    ]),
    tr_mus: bangun(DTM, 'Muş (Dataran Muş & Malazgirt)', [
      ['tr_mus_kota', 'Muş, Malazgirt & Varto', 38.7432, 41.5064, 'bukit', 'Muş|Malazgirt|Varto|Bulanık|Hasköy']
    ]),
    tr_bitlis: bangun(DTM, 'Bitlis (Tatvan, Nemrut Crater & Ahlat)', [
      ['tr_bit_kota', 'Bitlis, Tatvan & Ahlat', 38.4006, 42.1095, 'gunung', 'Tatvan (Lake Van)|Nemrut Crater Lake|Ahlat Seljuk|Adilcevaz|Bitlis']
    ]),
    tr_van: bangun(DTM, 'Van (Danau Van, Pulau Akdamar & Kapıköy)', [
      ['tr_van_dogu', 'Van Merkez, Edremit & Akdamar', 38.5012, 43.3730, 'gunung', 'Van Castle|Lake Van|Akdamar Island|Kapıköy Border|Edremit (Van)'],
      ['tr_van_trabzon', 'Erciş & Jalur Danau Van Utara', 39.0287, 43.3600, 'bukit', 'Erciş|Muradiye Waterfall|Çaldıran|Özalp|Saray (Van)']
    ]),
    tr_hakkari: bangun(DTM, 'Hakkari (Yüksekova & Pos Esendere ↔ Iran)', [
      ['tr_hak_kota', 'Hakkari, Yüksekova & Cilo Mountains', 37.5744, 43.7408, 'gunung', 'Hakkari|Yüksekova|Esendere Border|Şemdinli|Çukurca']
    ]),
    tr_elazig: bangun(DTM, 'Elazığ (Benteng Harput & Keban Dam)', [
      ['tr_elz_kota', 'Elazığ, Harput & Keban', 38.6810, 39.2264, 'bukit', 'Harput Castle|Elazığ|Keban Dam|Hazar Lake|Kovancılar']
    ]),
    tr_malatya: bangun(DTM, 'Malatya (Kota Aprikot & Arslantepe UNESCO)', [
      ['tr_mal_kota', 'Battalgazi, Yeşilyurt & Arslantepe', 38.3552, 38.3095, 'mulus', 'Malatya|Arslantepe (UNESCO)|Darende|Battalgazi|Yeşilyurt']
    ])
  };

  /* === 7. ANATOLIA TENGGARA / GÜNEYDOĞU (9 Provinsi) === */
  var GDA = 'Anatolia Tenggara (Gaziantep–Şanlıurfa–Mardin–Habur ↔ Irak)';
  var TR_TENGGARA = {
    tr_gaziantep: bangun(GDA, 'Gaziantep (Kota Kuliner UNESCO & Zeugma)', [
      ['tr_gaz_kota', 'Şahinbey, Şehitkamil & Nizip', 37.0662, 37.3833, 'kota', 'Gaziantep Castle|Zeugma Mosaic|Halfeti|Nizip|Şahinbey']
    ]),
    tr_kilis: bangun(GDA, 'Kilis (Pos Öncüpınar ↔ Aleppo Suriah)', [
      ['tr_kil_kota', 'Kilis & Öncüpınar Border', 36.7184, 37.1212, 'mulus', 'Kilis|Öncüpınar Border|Ravanda Castle|Elbeyli|Polateli']
    ]),
    tr_adiyaman: bangun(GDA, 'Adıyaman (Puncak Patung Gunung Nemrut UNESCO)', [
      ['tr_ady_kota', 'Adıyaman, Kahta & Mt. Nemrut', 37.7648, 38.2786, 'bukit', 'Mt. Nemrut (UNESCO)|Kahta|Cendere Bridge|Adıyaman|Gölbaşı']
    ]),
    tr_sanliurfa: bangun(GDA, 'Şanlıurfa (Balıklıgöl, Harran & Göbeklitepe UNESCO)', [
      ['tr_urf_kota', 'Şanlıurfa, Göbeklitepe & Harran', 37.1674, 38.7955, 'mulus', 'Balıklıgöl|Göbeklitepe (UNESCO)|Harran|Siverek|Birecik']
    ]),
    tr_diyarbakir: bangun(GDA, 'Diyarbakır (Tembok Basalt & Jembatan Tigris)', [
      ['tr_dyb_kota', 'Sur Diyarbakır, Bağlar & Kayapınar', 37.9144, 40.2306, 'kota', 'Diyarbakır Fortress|Hevsel Gardens|Ten-Eyed Bridge|Silvan|Ergani']
    ]),
    tr_mardin: bangun(GDA, 'Mardin (Kota Batu Kuno & Midyat)', [
      ['tr_mrd_kota', 'Artuklu Mardin, Midyat & Nusaybin', 37.3212, 40.7245, 'bukit', 'Old Mardin|Deyrulzafaran|Midyat|Dara Ancient City|Nusaybin']
    ]),
    tr_batman: bangun(GDA, 'Batman (Hasankeyf Lembah Tigris)', [
      ['tr_btm_kota', 'Batman & Hasankeyf', 37.8812, 41.1351, 'mulus', 'Batman|Hasankeyf|Malabadi Bridge|Kozluk|Sason']
    ]),
    tr_siirt: bangun(GDA, 'Siirt (Tillo & Botan Canyon)', [
      ['tr_sii_kota', 'Siirt, Tillo & Kurtalan', 37.9333, 41.9500, 'gunung', 'Siirt|Tillo|Botan Canyon|Veysel Karani|Eruh']
    ]),
    tr_sirnak: bangun(GDA, 'Şırnak (Cizre & Pos Habur ↔ Ibrahim Khalil Irak)', [
      ['tr_srn_kota', 'Şırnak, Cizre, Silopi & Habur ICP', 37.5164, 42.4611, 'mulus', 'Habur Border (↔ Duhok Irak)|Silopi|Cizre|Şırnak|İdil']
    ])
  };

  var PENDUDUK_TR = {
    tr_istanbul: 15900000, tr_ankara: 5800000, tr_izmir: 4480000, tr_bursa: 3210000, tr_antalya: 2700000,
    tr_konya: 2320000, tr_adana: 2270000, tr_sanliurfa: 2210000, tr_gaziantep: 2160000, tr_kocaeli: 2100000,
    tr_mersin: 1940000, tr_diyarbakir: 1810000, tr_hatay: 1540000, tr_manisa: 1470000, tr_kayseri: 1440000,
    tr_samsun: 1370000, tr_balikesir: 1270000, tr_kahramanmaras: 1120000, tr_van: 1120000, tr_aydin: 1160000,
    tr_tekirdag: 1160000, tr_sakarya: 1090000, tr_denizli: 1060000, tr_mugla: 1060000, tr_eskisehir: 915000,
    tr_mardin: 888000, tr_trabzon: 822000, tr_ordu: 775000, tr_malatya: 742000, tr_erzurum: 749000,
    tr_afyon: 751000, tr_sivas: 650000, tr_batman: 647000, tr_tokat: 606000, tr_adiyaman: 604000,
    tr_elazig: 591000, tr_zonguldak: 591000, tr_canakkale: 570000, tr_sirnak: 570000, tr_osmaniye: 557000,
    tr_corum: 528000, tr_kutahya: 575000, tr_agri: 511000, tr_giresun: 461000, tr_isparta: 449000,
    tr_aksaray: 438000, tr_yozgat: 420000, tr_edirne: 419000, tr_duzce: 409000, tr_mus: 399000,
    tr_kastamonu: 388000, tr_kirklareli: 377000, tr_nigde: 377000, tr_usak: 377000,
    tr_bitlis: 359000, tr_rize: 350000, tr_amasya: 339000, tr_siirt: 347000, tr_bolu: 324000,
    tr_nevsehir: 315000, tr_yalova: 304000, tr_hakkari: 287000, tr_bingol: 285000, tr_kirikkale: 285000,
    tr_kars: 278000, tr_burdur: 277000, tr_karaman: 263000, tr_karabuk: 255000, tr_kirsehir: 247000,
    tr_erzincan: 243000, tr_bilecik: 228000, tr_sinop: 226000, tr_igdir: 209000, tr_bartin: 207000,
    tr_cankiri: 205000, tr_artvin: 172000, tr_kilis: 155000, tr_gumushane: 148000, tr_ardahan: 92000,
    tr_tunceli: 89000, tr_bayburt: 86000
  };
  var IBADAH_TR = {
    tr_ist_kota: ['Sultan Ahmed Mosque (Blue Mosque)', 'Hagia Sophia Grand Mosque', 'Süleymaniye Mosque'],
    tr_edr_kota: ['Selimiye Mosque Edirne (UNESCO)'],
    tr_krk_kota: ['Hızırbey Mosque Kırklareli'],
    tr_tkd_kota: ['Rüstem Pasha Mosque Tekirdağ'],
    tr_koc_kota: ['Fevziye Mosque İzmit'],
    tr_sak_kota: ['Orhan Mosque Adapazarı'],
    tr_yal_kota: ['Merkez Mosque Yalova'],
    tr_bur_kota: ['Ulu Cami Bursa', 'Green Mosque Bursa'],
    tr_bil_kota: ['Orhangazi Mosque Bilecik'],
    tr_bal_kota: ['Zağnos Pasha Mosque Balıkesir'],
    tr_cnk_kota: ['Yalı Mosque Çanakkale'],
    tr_izm_kota: ['Konak Yalı Mosque Izmir', 'Hisar Mosque Izmir'],
    tr_man_kota: ['Muradiye Mosque Manisa'],
    tr_ayd_kota: ['Bey Mosque Aydın'],
    tr_mug_kota: ['Kurşunlu Mosque Muğla'],
    tr_dnz_kota: ['Ulu Cami Denizli'],
    tr_usk_kota: ['Ulu Cami Uşak'],
    tr_kut_kota: ['Ulu Cami Kütahya'],
    tr_afy_kota: ['Ulu Cami Afyonkarahisar'],
    tr_ant_kota: ['Yivli Minare Mosque Antalya'],
    tr_brd_kota: ['Ulu Cami Burdur'],
    tr_isp_kota: ['Mimar Sinan Mosque Isparta'],
    tr_mrs_kota: ['Muğdat Mosque Mersin'],
    tr_adn_kota: ['Sabancı Merkez Mosque Adana'],
    tr_osm_kota: ['Envar-ül Hamit Mosque Osmaniye'],
    tr_hty_kota: ['Habib-i Neccar Mosque Antakya'],
    tr_kmr_kota: ['Ulu Cami Kahramanmaraş'],
    tr_ank_kota: ['Kocatepe Mosque Ankara', 'Hacı Bayram Mosque'],
    tr_esk_kota: ['Kurşunlu Mosque Eskişehir'],
    tr_kny_kota: ['Mevlana Museum & Mosque Konya', 'Selimiye Mosque Konya'],
    tr_krm_kota: ['Aktekke Mosque Karaman'],
    tr_aks_kota: ['Ulu Cami Aksaray'],
    tr_nig_kota: ['Alaeddin Mosque Niğde'],
    tr_nev_kota: ['Kurşunlu Mosque Nevşehir'],
    tr_krs_kota: ['Cacabey Mosque Kırşehir'],
    tr_krl_kota: ['Nur Mosque Kırıkkale'],
    tr_cnr_kota: ['Sultan Süleyman Mosque Çankırı'],
    tr_yoz_kota: ['Çapanoğlu Mosque Yozgat'],
    tr_kay_kota: ['Hunat Hatun Mosque Kayseri'],
    tr_siv_kota: ['Divriği Great Mosque (UNESCO)', 'Ulu Cami Sivas'],
    tr_duz_kota: ['Büyük Cami Düzce'],
    tr_bol_kota: ['Yıldırım Bayezid Mosque Bolu'],
    tr_zon_kota: ['Uzun Mehmet Mosque Zonguldak'],
    tr_krb_kota: ['Köprülü Mehmet Pasha Mosque Safranbolu'],
    tr_brt_kota: ['Fatih Mosque Amasra'],
    tr_kas_kota: ['Nasrullah Mosque Kastamonu'],
    tr_sin_kota: ['Alaaddin Mosque Sinop'],
    tr_cor_kota: ['Ulu Cami Çorum'],
    tr_ams_kota: ['Sultan Bayezid II Mosque Amasya'],
    tr_tok_kota: ['Ali Pasha Mosque Tokat'],
    tr_sam_kota: ['Büyük Cami Samsun'],
    tr_ord_kota: ['Orta Mosque Ordu'],
    tr_gir_kota: ['Hacı Hüseyin Mosque Giresun'],
    tr_gum_kota: ['Kemaliye Mosque Gümüşhane'],
    tr_bay_kota: ['Ulu Cami Bayburt'],
    tr_tra_kota: ['Hagia Sophia Mosque Trabzon', 'Gülbahar Hatun Mosque'],
    tr_riz_kota: ['Sahil Mosque Rize'],
    tr_art_kota: ['Merkez Mosque Artvin'],
    tr_ard_kota: ['Merkez Mosque Ardahan'],
    tr_kar_kota: ['Kümbet Mosque Kars'],
    tr_igd_kota: ['Merkez Mosque Iğdır'],
    tr_agr_kota: ['Merkez Mosque Ağrı'],
    tr_erz_kota: ['Ulu Cami Erzurum', 'Lala Mustafa Pasha Mosque'],
    tr_erc_kota: ['Terzibaba Mosque Erzincan'],
    tr_tun_kota: ['Merkez Mosque Tunceli'],
    tr_bin_kota: ['Ulu Cami Bingöl'],
    tr_mus_kota: ['Ulu Cami Muş'],
    tr_bit_kota: ['Ulu Cami Bitlis'],
    tr_van_dogu: ['Ulu Cami Van', 'Hüsrev Pasha Mosque'],
    tr_van_trabzon: ['Erciş Merkez Mosque'],
    tr_hak_kota: ['Meydan Medresesi & Mosque Hakkari'],
    tr_elz_kota: ['Ulu Cami Harput Elazığ'],
    tr_mal_kota: ['Yeni Cami Malatya', 'Battalgazi Ulu Cami'],
    tr_gaz_kota: ['Ömeriye Mosque Gaziantep', 'Kurtuluş Mosque'],
    tr_kil_kota: ['Tekye Mosque Kilis'],
    tr_ady_kota: ['Ulu Cami Adıyaman'],
    tr_urf_kota: ['Halil-ür Rahman Mosque (Balıklıgöl)'],
    tr_dyb_kota: ['Ulu Cami Diyarbakır'],
    tr_mrd_kota: ['Ulu Cami Mardin'],
    tr_btm_kota: ['El-Rızk Mosque Hasankeyf'],
    tr_sii_kota: ['Ulu Cami Siirt'],
    tr_srn_kota: ['Ulu Cami Cizre']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_TR, { luarNegeri: true, negara: 'tr', penduduk: PENDUDUK_TR }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('tr_marmara', 'Turki Marmara & Bosphorus (11 Provinsi)', TR_MARMARA);
  daftar('tr_aegea', 'Turki Aegea (8 Provinsi)', TR_AEGEA);
  daftar('tr_mediterania', 'Turki Mediterania / Akdeniz (8 Provinsi)', TR_MEDITERANIA);
  daftar('tr_tengah', 'Turki Anatolia Tengah (13 Provinsi)', TR_TENGAH);
  daftar('tr_karadeniz', 'Turki Laut Hitam / Karadeniz (18 Provinsi)', TR_KARADENIZ);
  daftar('tr_timur', 'Turki Anatolia Timur (14 Provinsi)', TR_TIMUR);
  daftar('tr_tenggara', 'Turki Anatolia Tenggara (9 Provinsi)', TR_TENGGARA);
})(typeof window !== 'undefined' ? window : this);
