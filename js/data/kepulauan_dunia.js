/* kepulauan_dunia.js — Pelengkap 195/195 Negara PBB (Israel) + 16 Negara Otonom, Kepulauan & Teritori Ikonik Dunia (Greenland, Faroe, Svalbard, Gibraltar, Kosovo, Bermuda, Puerto Riko, Cayman, Aruba, Curaçao, Antillen Prancis, Guyana Prancis, Falkland, Réunion, Sahara Barat & Antartika). */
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

  /* ===================== ASIA BARAT (MELENGKAPI 195/195 PBB) ===================== */
  daftar('il_israel', 'Israel (Tel Aviv–Haifa–Eilat Laut Merah)', {
    il_telaviv: bangun('Israel (Tel Aviv–Haifa–Eilat)', 'Tel Aviv–Jaffa, Haifa, Beersheba, Laut Mati & Eilat', [
      ['il_tlv_kota', 'Tel Aviv, Jaffa, Haifa, Beersheba & Eilat (Laut Merah)', 32.0853, 34.7818, 'pesisir', 'Tel Aviv Rothschild Boulevard & White City|Pelabuhan Tua Jaffa|Haifa & Bahá\'í Gardens|Akko (Acre) UNESCO|Nazareth & Danau Galilea|Caesarea|Beersheba (Gurun Negev)|Masada & Laut Mati|Eilat (Teluk Aqaba Laut Merah ↔ Yordania/Mesir)']
    ])
  }, 'il', { il_telaviv: 9750000 }, { il_tlv_kota: ['Mahmoudiya Mosque Jaffa', 'St. Peter\'s Church Jaffa'] });

  /* ===================== EROPA, ARKTIK & ATLANTIK UTARA ===================== */
  daftar('xk_kosovo', 'Republik Kosovo (7/7 Distrik)', {
    xk_pristina: bangun('Republik Kosovo (7/7 Distrik)', 'Pristina, Podujevë (Merdare), Fushë Kosovë, Gračanica & Lipjan', [
      ['xk_prn_kota', 'Pristina, Podujevë, Lipjan, Drenas & Gračanica', 42.6629, 21.1655, 'kota', 'Newborn Monument & Mother Teresa Blvd Pristina|Masjid Imperial Pristina|Podujevë (Merdare ↔ Serbia)|Fushë Kosovë|Obiliq|Gračanica Monastery (UNESCO)|Lipjan|Drenas|Novo Brdo']
    ]),
    xk_prizren: bangun('Republik Kosovo (7/7 Distrik)', 'Prizren, Suhareka, Malisheva, Dragash & Morina (↔ Albania)', [
      ['xk_prz_kota', 'Kota Tua Prizren, Suhareka, Malisheva & Dragash', 42.2139, 20.7397, 'bukit', 'Prizren Kalaja Fortress|Shadervan Old Town|Stone Bridge Prizren|Suhareka|Malisheva|Dragash (Sharr Mountains)|Mamusha|Morina (↔ Kukës Albania)']
    ]),
    xk_ferizaj: bangun('Republik Kosovo (7/7 Distrik)', 'Ferizaj, Kaçanik, Brezovica & Hani i Elezit (↔ Makedonia Utara)', [
      ['xk_fer_kota', 'Ferizaj, Kaçanik, Hani i Elezit, Shtime & Brezovica', 42.3702, 21.1483, 'tol', 'Ferizaj City Center|Kaçanik Gorge|Hani i Elezit (↔ Blace Makedonia Utara)|Shtime|Štrpce|Brezovica Ski Resort']
    ]),
    xk_peja: bangun('Republik Kosovo (7/7 Distrik)', 'Peja (Peć), Ngarai Rugova, Istog, Klina & Kulla Pass (↔ Montenegro)', [
      ['xk_pej_kota', 'Peja, Ngarai Rugova, Istog, Klina & Kulla Pass', 42.6593, 20.2883, 'gunung', 'Peja (Peć) Old Bazaar|Rugova Canyon|Patriarchate of Peć (UNESCO)|Istog|Klina|Kulla Pass (↔ Rožaje Montenegro)']
    ]),
    xk_gjilan: bangun('Republik Kosovo (7/7 Distrik)', 'Gjilan, Viti, Kamenica & Dheu i Bardhë (↔ Serbia)', [
      ['xk_gji_kota', 'Gjilan, Viti, Kamenica, Ranilug & Dheu i Bardhë', 42.4635, 21.4694, 'bukit', 'Gjilan Town Square|Viti|Kamenica (XK)|Ranilug|Parteš|Klokot|Dheu i Bardhë (↔ Bujanovac Serbia)']
    ]),
    xk_gjakova: bangun('Republik Kosovo (7/7 Distrik)', 'Gjakova, Deçan (UNESCO), Rahovec & Air Terjun Mirusha', [
      ['xk_gja_kota', 'Gjakova, Deçan, Junik, Rahovec & Mirusha', 42.3844, 20.4285, 'bukit', 'Gjakova Old Bazaar (Çarshia e Madhe)|Deçan|Visoki Dečani Monastery (UNESCO)|Junik|Rahovec Vineyards|Mirusha Waterfalls']
    ]),
    xk_mitrovica: bangun('Republik Kosovo (7/7 Distrik)', 'Mitrovica, Vushtrri, Skenderaj, Zvečan & Danau Gazivode', [
      ['xk_mit_kota', 'Mitrovica, Vushtrri, Skenderaj, Zvečan & Leposavić', 42.8914, 20.8660, 'gunung', 'Mitrovica Ibar Bridge|Zvečan Fortress|Leposavić|Zubin Potok|Vushtrri|Skenderaj|Gazivode Lake']
    ])
  }, 'xk', {
    xk_pristina: 512000, xk_prizren: 332000, xk_ferizaj: 182000,
    xk_peja: 159000, xk_gjilan: 151000, xk_gjakova: 148000, xk_mitrovica: 119000
  }, {
    xk_prn_kota: ['Imperial Mosque (Xhamia e Mbretit) Pristina', 'Cathedral of Saint Mother Teresa'],
    xk_prz_kota: ['Sinan Pasha Mosque Prizren', 'Our Lady of Ljeviš (UNESCO)'],
    xk_fer_kota: ['Great Mosque of Ferizaj', 'Orthodox Church of St. Uroš Ferizaj'],
    xk_pej_kota: ['Bajrakli Mosque Peja', 'Patriarchate of Peć (UNESCO)'],
    xk_gji_kota: ['Atik Mosque Gjilan', 'St. Nicholas Church Gjilan'],
    xk_gja_kota: ['Hadum Mosque Gjakova', 'Visoki Dečani Monastery (UNESCO)'],
    xk_mit_kota: ['Isa Beg Mosque Mitrovica', 'St. Demetrius Church Mitrovica']
  });

  daftar('fo_faroe', 'Kepulauan Faroe (Tórshavn–Klaksvík–Vágar)', {
    fo_torshavn: bangun('Kepulauan Faroe (Tórshavn–Klaksvík–Vágar)', 'Tórshavn, Klaksvík, Air Terjun Múlafossur & Pulau Mykines', [
      ['fo_fae_kota', 'Tórshavn (Streymoy), Klaksvík, Vágar & Mykines', 62.0079, -6.7909, 'pesisir', 'Tinganes & Pelabuhan Tórshavn (↔ Feri Islandia/Denmark)|Kirkjubøur|Gásadalur & Air Terjun Múlafossur|Danau Sørvágsvatn (Di Atas Samudera)|Saksun Lagoon|Gjógv|Klaksvík (Terowongan Bawah Laut)|Pulau Kalsoy (Mercusuar Kallur)|Pulau Mykines (Burung Puffin)', 1]
    ])
  }, 'fo', { fo_torshavn: 54500 }, { fo_fae_kota: ['Tórshavn Cathedral (Havnar Kirkja)', 'St. Olav\'s Church Kirkjubøur'] });

  daftar('gi_gibraltar', 'Gibraltar (7/7 Area Resmi · Rock of Gibraltar–Selat Gibraltar)', {
    gi_gibraltar: bangun('Gibraltar (7/7 Area · Rock of Gibraltar ↔ Spanyol & Maroko)', 'Town Area, Upper Town, North District, Reclamation, East Side, Sandpits & South District', [
      ['gi_gib_kota', 'Town Area, Upper Town, North District & Reclamation Areas', 36.1408, -5.3536, 'kota', 'Main Street & Casemates Square|Moorish Castle (Upper Town)|Apes\' Den (Upper Rock)|Great Siege Tunnels|Ocean Village Marina|Queensway Quay|Waterport|Kingsway Tunnel (Bawah Landasan Pacu)|Gibraltar International Airport|Pelabuhan Gibraltar (↔ Tanger-Med Maroko)|Perbatasan La Línea (↔ Spanyol)'],
      ['gi_gib_selatan', 'South District, Sandpits Area & East Side', 36.1180, -5.3465, 'pesisir', 'Europa Point (Pemandangan Benua Afrika)|Europa Point Lighthouse|Rosia Bay|Alameda Botanic Gardens (Sandpits)|St. Michael\'s Cave|Catalan Bay (East Side)|Eastern Beach|Sandy Bay']
    ])
  }, 'gi', { gi_gibraltar: 34000 }, {
    gi_gib_kota: ['Cathedral of St. Mary the Crowned', 'Holy Trinity Cathedral Gibraltar'],
    gi_gib_selatan: ['Ibrahim-al-Ibrahim Mosque Europa Point', 'Shrine of Our Lady of Europe']
  });

  daftar('sj_svalbard', 'Kepulauan Svalbard (Longyearbyen–Arktik 78°LU)', {
    sj_longyearbyen: bangun('Kepulauan Svalbard (Longyearbyen–Global Seed Vault)', 'Longyearbyen, Svalbard Global Seed Vault, Barentsburg & Ny-Ålesund', [
      ['sj_lyr_kota', 'Longyearbyen (78°LU), Global Seed Vault & Ny-Ålesund', 78.2232, 15.6267, 'gunung', 'Longyearbyen (Kota Paling Utara Dunia)|Svalbard Global Seed Vault (Gudang Benih Dunia)|Pelabuhan Arktik Adventfjorden|Museum Svalbard|Gletser Nordenskiöld|Pyramiden (Kota Hantu Arktik)|Barentsburg|Ny-Ålesund (Stasiun Riset Kutub Utara)|Pulau Spitsbergen', 1]
    ])
  }, 'sj', { sj_longyearbyen: 2950 }, { sj_lyr_kota: ['Svalbard Church (Longyearbyen)', 'Russian Orthodox Chapel Barentsburg'] });

  daftar('gl_greenland', 'Greenland (Nuuk–Ilulissat Icefjord–Kangerlussuaq)', {
    gl_nuuk: bangun('Greenland (Nuuk–Ilulissat–Qaqortoq–Pulau Terbesar Dunia)', 'Nuuk, Ilulissat Icefjord UNESCO, Sisimiut, Kangerlussuaq & Qaqortoq', [
      ['gl_goh_kota', 'Nuuk (Ibu Kota Greenland), Kangerlussuaq & Qaqortoq', 64.1814, -51.7216, 'gunung', 'Nuuk Old Harbour & Katuaq|Nuuk Fjord|Sisimiut|Kangerlussuaq (Lapisan Es Greenland)|Qaqortoq (Greenland Selatan)|Narsarsuaq (Reruntuhan Viking)|Tasiilaq (Greenland Timur)'],
      ['gl_jav_kota', 'Ilulissat Icefjord (69°LU · Arktik), Disko Bay & Qaanaaq', 69.2198, -51.0986, 'gunung', 'Ilulissat Icefjord UNESCO (Disko Bay)|Gunung Es Eqi Glacier|Uummannaq Fjord (70°LU)|Upernavik (72°LU)|Qaanaaq (77°LU · Kota Paling Utara Greenland)']
    ])
  }, 'gl', { gl_nuuk: 56800 });

  daftar('bm_bermuda', 'Bermuda (Hamilton–St. George\'s–Segitiga Bermuda)', {
    bm_hamilton: bangun('Bermuda (Hamilton–St. George\'s–Horseshoe Bay)', 'Hamilton, St. George\'s UNESCO, Royal Naval Dockyard & Horseshoe Bay', [
      ['bm_bda_kota', 'Hamilton, St. George\'s, Horseshoe Bay & Royal Naval Dockyard', 32.2949, -64.7814, 'pesisir', 'Front Street Hamilton|Horseshoe Bay (Pantai Pasir Merah Muda)|Kota Bersejarah St. George\'s UNESCO|Royal Naval Dockyard|Crystal & Fantasy Caves|Gibbs Hill Lighthouse|Flatts Village|Somerset Bridge|Castle Harbour']
    ])
  }, 'bm', { bm_hamilton: 64000 });

  /* ===================== KARIBIA TAMBAHAN (TERITORI & KEPULAUAN POPULER) ===================== */
  daftar('pr_puertoriko', 'Puerto Riko (San Juan–El Yunque–Ponce)', {
    pr_sanjuan: bangun('Puerto Riko (San Juan–Ponce–Vieques–Culebra)', 'Old San Juan, Condado, Hutan Hujan El Yunque, Ponce & Vieques', [
      ['pr_sju_kota', 'Old San Juan, Condado, El Yunque, Ponce & Pulau Vieques', 18.4655, -66.1057, 'pesisir', 'Old San Juan & Benteng El Morro UNESCO|Condado & Isla Verde|Pelabuhan San Juan|Hutan Hujan El Yunque|Teluk Bioluminesensi Mosquito Bay (Vieques)|Flamenco Beach (Culebra)|Ponce (La Perla del Sur)|Rincón (Pantai Selancar)|Arecibo']
    ])
  }, 'pr', { pr_sanjuan: 3205000 });

  daftar('ky_cayman', 'Kepulauan Cayman (George Town–Seven Mile Beach)', {
    ky_georgetown: bangun('Kepulauan Cayman (Grand Cayman–Cayman Brac–Little Cayman)', 'George Town, Seven Mile Beach, Stingray City & Cayman Brac', [
      ['ky_gcm_kota', 'George Town (Grand Cayman), Seven Mile Beach & Stingray City', 19.2869, -81.3674, 'pesisir', 'George Town Financial & Cruise Port|Seven Mile Beach|Stingray City Sandbar|Camana Bay|West Bay & Hell Rock Formations|Rum Point|Bodden Town|Cayman Brac|Little Cayman (Bloody Bay Wall)']
    ])
  }, 'ky', { ky_georgetown: 71000 });

  daftar('aw_aruba', 'Aruba (Oranjestad–Eagle Beach–Palm Beach)', {
    aw_oranjestad: bangun('Aruba (Oranjestad–Eagle Beach–Arikok NP)', 'Oranjestad, Eagle Beach, Palm Beach, San Nicolas & Taman Nasional Arikok', [
      ['aw_aua_kota', 'Oranjestad, Eagle Beach, Palm Beach & San Nicolas', 12.5092, -70.0086, 'pesisir', 'Oranjestad Waterfront (Arsitektur Belanda Pastel)|Eagle Beach (Pohon Divi-Divi)|Palm Beach Resort Strip|California Lighthouse|Taman Nasional Arikok|Natural Pool (Conchi)|Baby Beach|San Nicolas (Kota Mural)|Noord']
    ])
  }, 'aw', { aw_oranjestad: 107000 });

  daftar('cw_curacao', 'Curaçao (Willemstad UNESCO–Klein Curaçao)', {
    cw_willemstad: bangun('Curaçao (Willemstad–Handelskade–Westpunt)', 'Willemstad, Jembatan Queen Emma, Jan Thiel, Westpunt & Klein Curaçao', [
      ['cw_cur_kota', 'Willemstad (Punda & Otrobanda), Westpunt & Klein Curaçao', 12.1091, -68.9317, 'pesisir', 'Handelskade Willemstad UNESCO|Jembatan Apung Queen Emma|Punda & Otrobanda|Mambo Beach & Jan Thiel|Grote Knip (Kenepa Grandi)|Playa Piskadó (Penyu Laut)|Taman Nasional Christoffel|Shete Boka|Pulau Klein Curaçao']
    ])
  }, 'cw', { cw_willemstad: 155000 });

  daftar('gp_antillenprancis', 'Guadeloupe & Martinik (Antillen Prancis Karibia)', {
    gp_pointeapitre: bangun('Guadeloupe & Martinik (Pointe-à-Pitre–Fort-de-France)', 'Pointe-à-Pitre, Basse-Terre, Fort-de-France, Saint-Pierre & Saint-Martin', [
      ['gp_ptp_kota', 'Pointe-à-Pitre, Basse-Terre (Guadeloupe) & Fort-de-France (Martinik)', 16.2412, -61.5331, 'pesisir', 'Pointe-à-Pitre & Mémorial ACTe|Basse-Terre & Gunung Api La Soufrière|Sainte-Anne & Pointe des Châteaux|Kepulauan Les Saintes|Fort-de-France (Martinik)|Gunung Pelée & Saint-Pierre|Les Trois-Îlets & Pantai Les Salines|Marigot (Saint-Martin)|Gustavia (Saint-Barthélemy)']
    ])
  }, 'gp', { gp_pointeapitre: 790000 });

  /* ===================== AMERIKA SELATAN & ATLANTIK SELATAN ===================== */
  daftar('gf_guyanaprancis', 'Guyana Prancis (Cayenne–Kourou Spaceport ↔ Brasil/Suriname)', {
    gf_cayenne: bangun('Guyana Prancis (Cayenne–Kourou–Saint-Laurent ↔ Suriname/Brasil)', 'Cayenne, Pusat Antariksa Eropa Kourou, Îles du Salut & Saint-Georges', [
      ['gf_cay_kota', 'Cayenne, Kourou Spaceport, Saint-Laurent (↔ Suriname) & Oiapoque (↔ Brasil)', 4.9224, -52.3135, 'hutan', 'Place des Palmistes Cayenne|Pelabuhan Dégrad des Cannes|Guiana Space Centre (Kourou — Peluncuran Roket Ariane)|Îles du Salut (Devil\'s Island)|Sinnamary|Saint-Laurent-du-Maroni (↔ Feri Albina Suriname)|Saint-Georges & Jembatan Sungai Oyapock (↔ Brasil)|Cacao|Taman Amazon Guyana']
    ])
  }, 'gf', { gf_cayenne: 312000 });

  daftar('fk_falkland', 'Kepulauan Falkland (Stanley–Atlantik Selatan)', {
    fk_stanley: bangun('Kepulauan Falkland (Stanley–East & West Falkland)', 'Stanley, Gypsy Cove, Mount Pleasant, Volunteer Point & West Falkland', [
      ['fk_psy_kota', 'Stanley, Volunteer Point (Penguin Raja) & West Falkland', -51.6977, -57.8517, 'pesisir', 'Stanley Harbour & Christ Church Cathedral|Whalebone Arch|Gypsy Cove (Penguin Magellanic)|Volunteer Point (Koloni Penguin Raja)|Mount Pleasant|Goose Green|Port Howard (West Falkland)|Saunders Island|Carcass Island']
    ])
  }, 'fk', { fk_stanley: 3700 });

  /* ===================== SAMUDERA HINDIA & AFRIKA ===================== */
  daftar('re_reunion', 'Pulau Réunion (Saint-Denis–Piton de la Fournaise)', {
    re_saintdenis: bangun('Pulau Réunion (Saint-Denis–Cilaos–Piton de la Fournaise)', 'Saint-Denis, Saint-Gilles, Kaldera Cilaos, Mafate & Piton de la Fournaise', [
      ['re_run_kota', 'Saint-Denis, Saint-Pierre, Cilaos & Piton de la Fournaise', -20.8789, 55.4481, 'gunung', 'Saint-Denis (Barachois & Rue de Paris)|Pelabuhan Le Port (↔ Mauritius/Madagaskar)|Pantai Saint-Gilles-les-Bains|Saint-Pierre Waterfront|Kaldera Cirque de Cilaos UNESCO|Cirque de Mafate & Salazie|Gunung Api Piton de la Fournaise|Piton des Neiges|Mayotte (Mamoudzou — Selat Mozambik)']
    ])
  }, 're', { re_saintdenis: 885000 }, { re_run_kota: ['Mosquée Noor-e-Islam Saint-Denis (1905)', 'Cathédrale Saint-Denis de La Réunion'] });

  daftar('eh_saharabarat', 'Sahara Barat (Laâyoune–Dakhla–Pesisir Atlantik)', {
    eh_laayoune: bangun('Sahara Barat (Laâyoune–Dakhla–Boujdour)', 'Laâyoune, Laguna Dakhla, Boujdour & Guerguerat (↔ Mauritania)', [
      ['eh_eun_kota', 'Laâyoune, Dakhla Lagoon, Boujdour & Guerguerat', 27.1536, -13.2033, 'gurun', 'Place El Mechouar Laâyoune|Pelabuhan Laâyoune (El Marsa)|Foum El Oued|Boujdour|Semenanjung & Laguna Dakhla (Kitesurfing Dunia)|Pulau Dragon (Dakhla)|Smara|Bir Gandouz|Perbatasan Guerguerat (↔ Nouadhibou Mauritania)']
    ])
  }, 'eh', { eh_laayoune: 612000 }, { eh_eun_kota: ['Masjid Agung Moulay Abdelaziz Laâyoune', 'Catedral de San Francisco de Asís'] });

  /* ===================== ANTARTIKA (BENUA ES — EKSPEDISI UJUNG BUMI) ===================== */
  daftar('aq_antartika', 'Benua Antartika (Semenanjung Antartika–McMurdo–Kutub Selatan)', {
    aq_mcmurdo: bangun('Antartika (Semenanjung Antartika–McMurdo–Kutub Selatan)', 'Base Esperanza, Stasiun McMurdo, Port Lockroy & Kutub Selatan 90°LS', [
      ['aq_mcm_kota', 'Semenanjung Antartika, Stasiun McMurdo, Port Lockroy & Kutub Selatan', -77.8419, 166.6863, 'gunung', 'Stasiun Riset McMurdo (Ross Island)|Scott Base (Selandia Baru)|Port Lockroy (Kantor Pos Penguin)|Base Esperanza & Villa Las Estrellas|Pulau Deception (Kaldera Vulkanik Es)|Selat Lemaire|Gunung Erebus|Vinson Massif|Stasiun Amundsen–Scott Kutub Selatan (90°00\' LS)']
    ])
  }, 'aq', { aq_mcmurdo: 4500 });
})(typeof window !== 'undefined' ? window : this);
