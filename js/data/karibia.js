/* karibia.js — Peta Wilayah 13/13 Negara Berdaulat Kepulauan Karibia (Kuba, Jamaika, Haiti, Rep. Dominika, Bahama, Trinidad & Tobago, Barbados, St. Lucia, St. Vincent, Grenada, Antigua & Barbuda, Dominika, St. Kitts & Nevis). */
(function (g) {
  'use strict';
  function bangun(prov, nama, list) {
    return {
      prov: prov, nama: nama, kota: list[0][1], lat: list[0][2], lon: list[0][3],
      kec: list.map(function (r) {
        return { id: r[0], nama: r[1], lat: r[2], lon: r[3], medan: r[4], desa: r[5].split('|'), pulau: r[6] || 1 };
      })
    };
  }

  var ITEMS = [
    ['cu_wilayah', 'Kuba (Havana–Varadero–Trinidad–Santiago de Cuba)', 'cu', {
      cu_havana: bangun('Kuba', 'Havana (La Habana), Varadero, Viñales, Trinidad & Santiago de Cuba', [
        ['cu_hav_kota', 'La Habana Vieja, Malecón, Varadero, Trinidad & Santiago de Cuba', 23.1136, -82.3666, 'pesisir', 'La Habana Vieja UNESCO|Malecón & Vedado|Pantai Varadero|Lembah Viñales|Cienfuegos|Trinidad Kolonial|Santa Clara|Camagüey|Santiago de Cuba', 1]
      ])
    }, { cu_havana: 11100000 }, { cu_hav_kota: ['Mezquita Abdallah La Habana', 'Catedral de La Habana'] }],

    ['jm_wilayah', 'Jamaika (Kingston–Montego Bay–Ocho Rios–Negril)', 'jm', {
      jm_kingston: bangun('Jamaika', 'Kingston, Montego Bay, Ocho Rios, Negril & Blue Mountains', [
        ['jm_kin_kota', 'Kingston, Port Royal, Montego Bay, Ocho Rios & Negril', 17.9712, -76.7936, 'pesisir', 'New Kingston & Bob Marley Museum|Port Royal|Blue Mountains|Spanish Town|Ocho Rios (Dunn\'s River Falls)|Montego Bay|Negril Seven Mile Beach|Port Antonio', 1]
      ])
    }, { jm_kingston: 2830000 }, { jm_kin_kota: ['Islamic Council of Jamaica Mosque', 'Holy Trinity Cathedral Kingston'] }],

    ['ht_wilayah', 'Haiti (Port-au-Prince–Cap-Haïtien ↔ Rep. Dominika)', 'ht', {
      ht_portauprince: bangun('Haiti', 'Port-au-Prince, Pétion-Ville, Cap-Haïtien & Jacmel', [
        ['ht_pap_kota', 'Port-au-Prince, Cap-Haïtien, Jacmel & Malpasse (↔ Rep. Dominika)', 18.5944, -72.3074, 'pesisir', 'Port-au-Prince|Pétion-Ville|Cap-Haïtien & Citadelle Laferrière UNESCO|Labadee|Jacmel|Les Cayes|Malpasse Border (↔ Jimaní Rep. Dominika)', 1]
      ])
    }, { ht_portauprince: 11700000 }, {}],

    ['do_wilayah', 'Republik Dominika (Santo Domingo–Punta Cana–Santiago ↔ Haiti)', 'do', {
      do_santodomingo: bangun('Republik Dominika', 'Santo Domingo, Punta Cana, Santiago & Puerto Plata', [
        ['do_sdq_kota', 'Santo Domingo (Zona Colonial), Punta Cana, Santiago & Puerto Plata', 18.4861, -69.9312, 'pesisir', 'Zona Colonial Santo Domingo UNESCO|Malecón Santo Domingo|Punta Cana & Bávaro|La Romana|Santiago de los Caballeros|Puerto Plata|Samaná|Jimaní Border (↔ Haiti)', 1]
      ])
    }, { do_santodomingo: 11300000 }, { do_sdq_kota: ['Mezquita Al-Noor Santo Domingo', 'Catedral Primada de América'] }],

    ['bs_wilayah', 'Bahama (Nassau–Paradise Island–Freeport ↔ Feri Miami AS)', 'bs', {
      bs_nassau: bangun('Bahama', 'Nassau, Paradise Island, Freeport (Grand Bahama) & Exuma', [
        ['bs_nas_kota', 'Nassau Harbour, Paradise Island, Freeport & Exuma Cays', 25.0443, -77.3504, 'pesisir', 'Downtown Nassau & Bay Street|Pelabuhan Nassau (↔ Miami AS)|Paradise Island|Cable Beach|Freeport (Grand Bahama)|Exuma Cays|Eleuthera', 1]
      ])
    }, { bs_nassau: 412000 }, { bs_nas_kota: ['Jamaa Ahlus Sunnah Bahamas', 'Christ Church Cathedral Nassau'] }],

    ['tt_wilayah', 'Trinidad & Tobago (Port of Spain–San Fernando–Tobago ↔ Venezuela)', 'tt', {
      tt_portofspain: bangun('Trinidad & Tobago', 'Port of Spain, San Fernando, Chaguanas & Scarborough (Tobago)', [
        ['tt_pos_kota', 'Port of Spain, San Fernando, Maracas Bay & Scarborough Tobago', 10.6596, -61.5086, 'pesisir', 'Port of Spain & Queen\'s Park Savannah|Pelabuhan Port of Spain (↔ Venezuela/Grenada)|Chaguanas|San Fernando|Maracas Bay|Pitch Lake|Scarborough & Pigeon Point (Tobago)', 1]
      ])
    }, { tt_portofspain: 1530000 }, { tt_pos_kota: ['Jinnah Memorial Mosque', 'Mohammed Ali Jinnah Masjid', 'Cathedral of the Immaculate Conception'] }],

    ['bb_wilayah', 'Barbados (Bridgetown–Holetown–Oistins)', 'bb', {
      bb_bridgetown: bangun('Barbados', 'Bridgetown, Holetown, Oistins & Bathsheba', [
        ['bb_bgi_kota', 'Bridgetown UNESCO, Holetown, Speightstown & Oistins', 13.0969, -59.6145, 'pesisir', 'Historic Bridgetown & Garrison UNESCO|Carlisle Bay|Oistins|Holetown (Platinum Coast)|Speightstown|Bathsheba', 1]
      ])
    }, { bb_bridgetown: 282000 }, { bb_bgi_kota: ['Jumma Mosque Bridgetown', 'St. Michael\'s Cathedral Barbados'] }],

    ['lc_wilayah', 'Saint Lucia (Castries–Soufrière Pitons–Rodney Bay)', 'lc', {
      lc_castries: bangun('Saint Lucia', 'Castries, Rodney Bay, Soufrière (Pitons) & Vieux Fort', [
        ['lc_slu_kota', 'Castries Harbour, Rodney Bay, Soufrière & Gros Piton', 14.0101, -60.9875, 'pesisir', 'Castries Harbour|Rodney Bay & Pigeon Island|Marigot Bay|Soufrière & The Pitons UNESCO|Vieux Fort', 1]
      ])
    }, { lc_castries: 180000 }, {}],

    ['vc_wilayah', 'Saint Vincent & the Grenadines (Kingstown–Bequia–Mustique)', 'vc', {
      vc_kingstown: bangun('Saint Vincent & the Grenadines', 'Kingstown, Bequia, Mustique & Tobago Cays', [
        ['vc_svd_kota', 'Kingstown, La Soufrière, Bequia & Grenadines', 13.1587, -61.2248, 'pesisir', 'Kingstown Harbour|Gunung La Soufrière|Pulau Bequia|Mustique|Canouan|Tobago Cays Marine Park', 1]
      ])
    }, { vc_kingstown: 104000 }, {}],

    ['gd_wilayah', 'Grenada (St. George\'s–Grand Anse–Carriacou)', 'gd', {
      gd_stgeorges: bangun('Grenada', 'St. George\'s, Grand Anse Beach, Gouyave & Carriacou', [
        ['gd_gnd_kota', 'St. George\'s Carenage, Grand Anse, Grand Etang & Carriacou', 12.0561, -61.7488, 'pesisir', 'St. George\'s Carenage|Grand Anse Beach|Fort George|Grand Etang Rainforest|Gouyave (Spice Town)|Pulau Carriacou', 1]
      ])
    }, { gd_stgeorges: 126000 }, {}],

    ['ag_wilayah', 'Antigua & Barbuda (St. John\'s–English Harbour–Barbuda)', 'ag', {
      ag_stjohns: bangun('Antigua & Barbuda', 'St. John\'s, English Harbour, Jolly Harbour & Codrington (Barbuda)', [
        ['ag_anu_kota', 'St. John\'s, Nelson\'s Dockyard English Harbour & Barbuda', 17.1274, -61.8468, 'pesisir', 'St. John\'s Harbour|Nelson\'s Dockyard (English Harbour UNESCO)|Shirley Heights|Jolly Harbour|Dickenson Bay|Codrington (Barbuda)', 1]
      ])
    }, { ag_stjohns: 94000 }, {}],

    ['dm_wilayah', 'Dominika (Roseau–Portsmouth–Morne Trois Pitons)', 'dm', {
      dm_roseau: bangun('Dominika', 'Roseau, Portsmouth, Boiling Lake & Trafalgar Falls', [
        ['dm_dom_kota', 'Roseau, Portsmouth, Morne Trois Pitons & Scotts Head', 15.3017, -61.3881, 'pesisir', 'Roseau Bayfront|Trafalgar Falls|Morne Trois Pitons & Boiling Lake UNESCO|Portsmouth|Cabrits National Park|Scotts Head', 1]
      ])
    }, { dm_roseau: 73000 }, {}],

    ['kn_wilayah', 'Saint Kitts & Nevis (Basseterre–Charlestown–Brimstone Hill)', 'kn', {
      kn_basseterre: bangun('Saint Kitts & Nevis', 'Basseterre, Frigate Bay, Brimstone Hill & Charlestown (Nevis)', [
        ['kn_skb_kota', 'Basseterre, Brimstone Hill Fortress & Charlestown Nevis', 17.3026, -62.7177, 'pesisir', 'Basseterre & Port Zante|Frigate Bay|Brimstone Hill Fortress UNESCO|Sandy Point|Charlestown (Nevis)|Pinney\'s Beach', 1]
      ])
    }, { kn_basseterre: 48000 }, {}]
  ];

  ITEMS.forEach(function (it) {
    var a = [it[0], it[1], it[3], null, it[5] || {}, { luarNegeri: true, negara: it[2], penduduk: it[4] || {} }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  });
})(typeof window !== 'undefined' ? window : this);
