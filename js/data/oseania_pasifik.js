/* oseania_pasifik.js — Peta Wilayah Melanesia, Polinesia & Mikronesia LENGKAP (12 negara berdaulat Pasifik + 7 kepulauan/teritori utama Pasifik). */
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
  function daftar(id, nama, data, neg, pend, ib) {
    var a = [id, nama, data, null, ib || {}, { luarNegeri: true, negara: neg, penduduk: pend || {} }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }

  /* ===================== MELANESIA ===================== */
  daftar('pg_papuanugini', 'Papua Nugini (Port Moresby–Lae–Vanimo ↔ Jayapura RI)', {
    pg_portmoresby: bangun('Papua Nugini (Port Moresby–Lae–Mount Hagen)', 'Port Moresby, Lae, Kokoda Trail, Mount Hagen & Rabaul', [
      ['pg_pom_kota', 'Port Moresby, Lae, Goroka, Mount Hagen & Rabaul', -9.4438, 147.1803, 'hutan', 'Port Moresby Harbour & Ela Beach|Parliament Haus PNG|Kokoda Trail|Lae (Kota Pelabuhan & Highlands Highway)|Goroka|Mount Hagen|Madang|Rabaul (New Britain)|Alotau']
    ]),
    pg_vanimo: bangun('Papua Nugini Barat (Vanimo–Wewak ↔ Skouw Jayapura RI)', 'Vanimo (Gerbang Wutung ↔ Jayapura Indonesia), Wewak & Daru', [
      ['pg_van_kota', 'Vanimo, Perbatasan Wutung (↔ Skouw Jayapura), Wewak & Daru', -2.6837, 141.3020, 'hutan', 'Vanimo Beach & Surf Point|Pos Lintas Batas Wutung (↔ PLBN Skouw Jayapura RI)|Aitape|Wewak|Sungai Sepik|Kiunga (Sungai Fly)|Daru (Selat Torres ↔ Australia)|Lorengau (Pulau Manus)|Buka (Bougainville)']
    ])
  }, 'pg', { pg_portmoresby: 6800000, pg_vanimo: 3400000 }, { pg_pom_kota: ['Hohola Mosque Port Moresby', 'St Mary\'s Cathedral Port Moresby'] });

  daftar('fj_fiji', 'Republik Fiji (Suva–Nadi–Kepulauan Yasawa)', {
    fj_suva: bangun('Republik Fiji (Suva–Nadi–Yasawa)', 'Suva, Nadi, Lautoka, Denarau & Kepulauan Mamanuca/Yasawa', [
      ['fj_suv_kota', 'Suva (Viti Levu), Nadi, Lautoka, Savusavu & Yasawa', -18.1416, 178.4419, 'pesisir', 'Suva Harbour & Thurston Gardens|Nadi & Sri Siva Subramaniya Temple|Port Denarau Marina|Lautoka|Coral Coast|Pacific Harbour|Kepulauan Mamanuca|Kepulauan Yasawa|Savusavu & Taveuni (Vanua Levu)']
    ])
  }, 'fj', { fj_suva: 936000 }, { fj_suv_kota: ['Toorak Jame Masjid Suva', 'Sacred Heart Cathedral Suva'] });

  daftar('sb_solomon', 'Kepulauan Solomon (Honiara–Guadalcanal–Gizo)', {
    sb_honiara: bangun('Kepulauan Solomon (Honiara–Guadalcanal–Gizo)', 'Honiara, Guadalcanal, Gizo, Auki & Marovo Lagoon', [
      ['sb_hir_kota', 'Honiara (Guadalcanal), Gizo, Auki & Marovo Lagoon', -9.4456, 159.9729, 'pesisir', 'Honiara Central Market & Point Cruz|Guadalcanal American Memorial|Tenaru Falls|Tulagi|Auki (Malaita)|Gizo (Western Province)|Marovo Lagoon|Munda|East Rennell UNESCO']
    ])
  }, 'sb', { sb_honiara: 740000 });

  daftar('vu_vanuatu', 'Republik Vanuatu (Port Vila–Espiritu Santo–Tanna)', {
    vu_portvila: bangun('Republik Vanuatu (Port Vila–Espiritu Santo–Tanna)', 'Port Vila (Efate), Luganville (Espiritu Santo) & Gunung Yasur (Tanna)', [
      ['vu_vli_kota', 'Port Vila, Champagne Beach Santo & Gunung Api Yasur', -17.7333, 168.3273, 'pesisir', 'Port Vila Waterfront|Blue Lagoon Efate|Mele Cascades|Hideaway Island (Kantor Pos Bawah Laut)|Luganville (Espiritu Santo)|Champagne Beach|Gunung Berapi Aktif Yasur (Pulau Tanna)|Pulau Pentecost|Malekula']
    ])
  }, 'vu', { vu_portvila: 334000 });

  daftar('nc_kaledoniabaru', 'Kaledonia Baru (Nouméa–Isle of Pines–Komunitas Jawa)', {
    nc_noumea: bangun('Kaledonia Baru (Nouméa–Isle of Pines–Laguna UNESCO)', 'Nouméa, Anse Vata, Isle of Pines, Bourail & Lifou', [
      ['nc_nou_kota', 'Nouméa, Anse Vata, Isle of Pines & Kampung Jawa Kaledonia Baru', -22.2758, 166.4580, 'pesisir', 'Place des Cocotiers Nouméa|Anse Vata & Baie des Citrons|Pusat Budaya Tjibaou|Komunitas Jawa Kaledonia Baru (Mont-Dore)|Laguna Terumbu Karang UNESCO|Île des Pins (Isle of Pines)|Bourail|Koné & Heart of Voh|Pulau Lifou (Kepulauan Loyalty)']
    ])
  }, 'nc', { nc_noumea: 292000 }, { nc_nou_kota: ['Centre Islamique de Nouvelle-Calédonie', 'Cathédrale Saint-Joseph de Nouméa'] });

  /* ===================== POLINESIA ===================== */
  daftar('ws_samoa', 'Samoa (Apia–Upolu–Savai\'i)', {
    ws_apia: bangun('Samoa (Apia–Upolu–Savai\'i)', 'Apia, To Sua Ocean Trench, Lalomanu & Pulau Savai\'i', [
      ['ws_apw_kota', 'Apia, Upolu, To Sua Ocean Trench & Savai\'i', -13.8333, -171.7667, 'pesisir', 'Apia Harbour & Maketi Fou|To Sua Ocean Trench|Pantai Lalomanu|Museum Robert Louis Stevenson|Air Terjun Papapapaitai|Feri Mulifanua ↔ Salelologa|Savai\'i Alofaaga Blowholes|Saleaula Lava Fields|Manono Island']
    ])
  }, 'ws', { ws_apia: 225000 });

  daftar('to_tonga', 'Kerajaan Tonga (Nuku\'alofa–Vava\'u–Ha\'apai)', {
    to_nukualofa: bangun('Kerajaan Tonga (Nuku\'alofa–Vava\'u–Ha\'apai)', 'Nuku\'alofa (Tongatapu), Ha\'amonga \'a Maui, Ha\'apai & Vava\'u', [
      ['to_tbu_kota', 'Nuku\'alofa, Tongatapu, Ha\'apai & Kepulauan Vava\'u', -21.1394, -175.2049, 'pesisir', 'Istana Kerajaan Tonga Nuku\'alofa|Mapu\'a \'a Vaea Blowholes|Ha\'amonga \'a Maui Trilithon|Pulau Pangaimotu|Kepulauan Ha\'apai|Neiafu (Vava\'u — Wisata Paus Bungkuk)|Swallows Cave Vava\'u|Pulau \'Eua National Park|Niuatoputapu']
    ])
  }, 'to', { to_nukualofa: 108000 });

  daftar('tv_tuvalu', 'Tuvalu (Atol Funafuti–Nanumea)', {
    tv_funafuti: bangun('Tuvalu (Atol Funafuti–Nanumea)', 'Vaiaku (Funafuti), Funafuti Conservation Area & Nanumea', [
      ['tv_fun_kota', 'Vaiaku, Atol Funafuti & Pulau Terluar Tuvalu', -8.5211, 179.1962, 'pesisir', 'Vaiaku & Landasan Pacu Funafuti|Funafuti Marine Conservation Area|Fongafale Lagoon|Fualefeke Islet|Nanumea Atoll|Vaitupu|Nukufetau|Nukulaelae|Niutao']
    ])
  }, 'tv', { tv_funafuti: 11400 });

  daftar('pf_polinesiaprancis', 'Polinesia Prancis (Tahiti–Bora Bora–Moorea)', {
    pf_papeete: bangun('Polinesia Prancis (Tahiti–Moorea–Bora Bora–Marquesas)', 'Papeete (Tahiti), Moorea, Bora Bora, Rangiroa & Kepulauan Marquesas', [
      ['pf_ppt_kota', 'Papeete (Tahiti), Moorea, Bora Bora & Rangiroa', -17.5516, -149.5585, 'pesisir', 'Papeete Market & Waterfront Tahiti|Teahupo\'o (Ombak Selancar Dunia)|Pulau Moorea (Cook\'s Bay)|Bora Bora & Gunung Otemanu|Vila Atas Air Laguna Bora Bora|Raiatea & Taputapuātea UNESCO|Huahine|Atol Rangiroa (Tuamotu)|Nuku Hiva (Kepulauan Marquesas)']
    ])
  }, 'pf', { pf_papeete: 308000 });

  daftar('ck_cook', 'Kepulauan Cook (Rarotonga–Aitutaki)', {
    ck_avarua: bangun('Kepulauan Cook (Rarotonga–Aitutaki)', 'Avarua (Rarotonga), Muri Lagoon & Laguna Aitutaki', [
      ['ck_rar_kota', 'Avarua (Rarotonga), Muri Lagoon & Atol Aitutaki', -21.2070, -159.7750, 'pesisir', 'Avarua Punanga Nui Market|Muri Beach & Lagoon|Cross-Island Track (The Needle)|Aroa Marine Reserve|Pulau Aitutaki|One Foot Island (Tapuaetai)|Atiu|Mangaia|Penrhyn Atoll']
    ])
  }, 'ck', { ck_avarua: 17000 });

  daftar('nu_niue', 'Niue (Alofi–The Rock of Polynesia)', {
    nu_alofi: bangun('Niue (Alofi–Gua Karang Polinesia)', 'Alofi, Matapa Chasm, Limu Pools & Togo Chasm', [
      ['nu_iue_kota', 'Alofi, Matapa Chasm, Avaiki Cave & Limu Pools', -19.0544, -169.8672, 'pesisir', 'Alofi Wharf & Pusat Kota|Matapa Chasm|Talava Arches|Avaiki Cave|Limu Pools|Togo Chasm|Hikutavake|Avatele Beach|Mutalau']
    ])
  }, 'nu', { nu_alofi: 1935 });

  daftar('as_samoaamerika', 'Samoa Amerika (Pago Pago–Tutuila–Manu\'a)', {
    as_pagopago: bangun('Samoa Amerika (Pago Pago–Tutuila–Manu\'a)', 'Pago Pago, Taman Nasional Samoa Amerika & Pulau Ofu', [
      ['as_ppg_kota', 'Pago Pago Harbor, Tutuila & Pulau Ofu-Olosega', -14.2756, -170.7020, 'pesisir', 'Pelabuhan Alami Pago Pago|Fagatogo Market|Mount Alava|Taman Nasional Samoa Amerika|Two Dollar Beach|Aunu\'u Island|Pulau Ofu Beach|Ta\'ū (Kepulauan Manu\'a)|Leone']
    ])
  }, 'as', { as_pagopago: 44000 });

  /* ===================== MIKRONESIA ===================== */
  daftar('pw_palau', 'Republik Palau (Ngerulmud–Koror–Rock Islands)', {
    pw_ngerulmud: bangun('Republik Palau (Ngerulmud–Koror–Rock Islands)', 'Ngerulmud (Babeldaob), Koror, Rock Islands & Jellyfish Lake', [
      ['pw_ror_kota', 'Koror, Ngerulmud, Rock Islands UNESCO & Peleliu', 7.3419, 134.4793, 'pesisir', 'Koror Downtown & Malakal Port|Capitol Ngerulmud (Babeldaob)|Rock Islands Southern Lagoon UNESCO|Jellyfish Lake (Ongeim\'l Tketau)|Milky Way Lagoon|Blue Corner Dive Site|Pulau Peleliu|Angaur|Air Terjun Ngardmau']
    ])
  }, 'pw', { pw_ngerulmud: 18000 });

  daftar('fm_mikronesia', 'Federasi Mikronesia (Palikir–Pohnpei–Chuuk–Yap)', {
    fm_palikir: bangun('Federasi Mikronesia (Palikir–Pohnpei–Chuuk–Yap)', 'Palikir, Kolonia (Pohnpei), Nan Madol, Chuuk Lagoon & Pulau Yap', [
      ['fm_pni_kota', 'Palikir, Pohnpei, Situs Nan Madol UNESCO, Chuuk & Yap', 6.9248, 158.1611, 'pesisir', 'Palikir (Ibu Kota Federasi)|Kolonia Pohnpei|Situs Kota Batu Nan Madol UNESCO|Air Terjun Kepirohi|Weno & Chuuk Lagoon (Bangkai Kapal PD II)|Colonia (Pulau Yap — Batu Uang Rai)|Kosrae (Lelu Ruins)|Sokehs Rock|Kapingamarangi']
    ])
  }, 'fm', { fm_palikir: 115000 });

  daftar('mh_marshall', 'Kepulauan Marshall (Majuro–Kwajalein–Bikini Atoll)', {
    mh_majuro: bangun('Kepulauan Marshall (Majuro–Kwajalein–Bikini Atoll)', 'Majuro, Laura Beach, Arno, Kwajalein & Bikini Atoll UNESCO', [
      ['mh_maj_kota', 'Majuro (Delap-Uliga-Djarrit), Arno & Kwajalein', 7.0897, 171.3803, 'pesisir', 'Delap-Uliga-Djarrit (Majuro)|Jembatan Majuro|Laura Beach Park|Atol Arno|Ebeye & Kwajalein Atoll|Jaluit Atoll|Wotje|Mili Atoll|Bikini Atoll UNESCO']
    ])
  }, 'mh', { mh_majuro: 42000 });

  daftar('ki_kiribati', 'Republik Kiribati (Tarawa–Kiritimati UTC+14)', {
    ki_tarawa: bangun('Republik Kiribati (Tarawa–Kiritimati–Phoenix Islands)', 'South Tarawa, Betio, Kiritimati (Christmas Island) & Phoenix Islands', [
      ['ki_trw_kota', 'South Tarawa, Betio, Abaiang & Pulau Kiritimati (UTC+14)', 1.3291, 172.9790, 'pesisir', 'Bairiki (Ibu Kota South Tarawa)|Pelabuhan Betio & Nippon Causeway|Ambo Parliament|Abaiang Atoll|Butaritari|Abemama|Pulau Kiritimati (Zona Waktu Pertama Dunia UTC+14)|Tabuaeran (Fanning Island)|Phoenix Islands Protected Area UNESCO']
    ])
  }, 'ki', { ki_tarawa: 133000 });

  daftar('nr_nauru', 'Republik Nauru (Yaren–Anibare Bay)', {
    nr_yaren: bangun('Republik Nauru (Yaren–Anibare Bay)', 'Yaren, Aiwo, Anibare Bay & Buada Lagoon', [
      ['nr_inu_kota', 'Yaren, Aiwo Harbour, Anibare Bay & Buada Lagoon', -0.5477, 166.9209, 'pesisir', 'Distrik Yaren (Gedung Parlemen)|Aiwo Boat Harbour|Anibare Bay Beach|Buada Lagoon|Command Ridge (Titik Tertinggi Nauru)|Moqua Well|Meneng|Denigomodu|Ijuw']
    ])
  }, 'nr', { nr_yaren: 12700 });

  daftar('gu_guam', 'Guam (Hagåtña–Tumon Bay–Apra Harbor)', {
    gu_hagatna: bangun('Guam (Hagåtña–Tumon Bay–Apra Harbor)', 'Hagåtña, Tumon Bay, Two Lovers Point & Apra Harbor', [
      ['gu_gum_kota', 'Hagåtña, Tumon Bay, Tamuning & Apra Harbor', 13.4757, 144.7489, 'pesisir', 'Hagåtña Plaza de España & Latte Stone Park|Tumon Bay Resort Strip|Two Lovers Point (Puntan Dos Amantes)|Tamuning & Dededo|Pelabuhan Apra (Apra Harbor)|Ritidian Point|Inarajan Natural Pool|Gunung Lamlam|Cocos Island Guam']
    ])
  }, 'gu', { gu_hagatna: 172000 });

  daftar('mp_marianautara', 'Kepulauan Mariana Utara (Saipan–Tinian–Rota)', {
    mp_saipan: bangun('Kepulauan Mariana Utara (Saipan–Tinian–Rota)', 'Saipan (Capitol Hill & Garapan), Pulau Managaha, Tinian & Rota', [
      ['mp_spn_kota', 'Saipan (Garapan & Capitol Hill), Tinian & Rota', 15.1850, 145.7467, 'pesisir', 'Capitol Hill Saipan|Garapan Beach & Micro Beach|Pulau Managaha|The Grotto Saipan|Banzai Cliff & Bird Island|Mount Tapochau|Pulau Tinian (Taga Beach)|Pulau Rota (Swimming Hole)|Pagan Island']
    ])
  }, 'mp', { mp_saipan: 49500 });
})(typeof window !== 'undefined' ? window : this);
