/* yunani.js — Peta Wilayah Republik Yunani (Hellas) LENGKAP 13/13 Region Administratif hingga level unit regional & kota/desa.
   Menghubungkan Turki (İpsala–Kipi), Bulgaria (Kulata–Promachonas), Makedonia Utara (Evzoni), Albania (Kakavia), serta Feri RoRo Patras ↔ Italia. Zona waktu EET (UTC+2). */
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

  var GD = 'Yunani Daratan Tengah & Peloponnese (5 Region)';
  var GR_DARATAN = {
    gr_athena: bangun(GD, 'Attica / Athens (Athena, Piraeus, Glyfada, Marathon & Pulau Saronic)', [
      ['gr_ath_kota', 'Athena Pusat, Piraeus & Riviera Athena', 37.9838, 23.7275, 'kota', 'Acropolis Plaka|Syntagma|Votanikos Mosque|Piraeus Port|Kallithea|Glyfada|Vouliagmeni|Kifisia|Marousi'],
      ['gr_ath_attica', 'Attica Timur & Barat (Daratan)', 38.1536, 23.9628, 'pesisir', 'Rafina Port|Marathon|Lavrio|Cape Sounion|Elefsina|Megara'],
      ['gr_ath_saronic', 'Kepulauan Saronic (Aegina, Hydra, Poros & Spetses)', 37.7467, 23.4275, 'pesisir', 'Aegina Island|Agistri|Poros|Hydra|Spetses', 1]
    ]),
    gr_yunani_tengah: bangun(GD, 'Yunani Tengah (Lamia, Chalkida Euboea, Delphi & Thebes)', [
      ['gr_ytg_kota', 'Delphi, Lamia, Chalkida, Livadeia & Thebes', 38.4824, 22.5010, 'bukit', 'Delphi (UNESCO)|Arachova|Amfissa|Lamia|Thermopylae|Chalkida Euboea|Kymi|Thebes|Livadeia|Karpenisi']
    ]),
    gr_yunani_barat: bangun(GD, 'Yunani Barat (Patras, Olympia, Agrinio & Messolonghi)', [
      ['gr_ybr_kota', 'Patras, Olympia, Pyrgos, Agrinio & Nafpaktos', 38.2466, 21.7346, 'pesisir', 'Patras Port (↔ Bari/Ancona Italia)|Rio–Antirrio Bridge|Aigio|Kalavryta|Pyrgos|Ancient Olympia (UNESCO)|Agrinio|Messolonghi|Nafpaktos']
    ]),
    gr_peloponnese: bangun(GD, 'Peloponnese (Corinth, Nafplio, Tripoli, Sparta & Kalamata)', [
      ['gr_pel_kota', 'Corinth, Nafplio, Tripoli, Sparta & Kalamata', 37.5673, 22.8016, 'bukit', 'Corinth Canal|Loutraki|Nafplio|Mycenae|Epidaurus|Tripoli|Sparta|Mystras (UNESCO)|Monemvasia|Kalamata|Pylos']
    ]),
    gr_thessaly: bangun(GD, 'Thessaly (Larissa, Volos, Trikala Meteora, Karditsa & Sporades)', [
      ['gr_ths_kota', 'Larissa, Volos, Trikala, Meteora & Skiathos', 39.6390, 22.4191, 'bukit', 'Larissa|Elassona|Volos Port|Pelion Makrinitsa|Trikala|Kalabaka Meteora (UNESCO)|Karditsa|Lake Plastiras|Skiathos|Skopelos']
    ])
  };

  var GU = 'Yunani Utara (Thessaloniki–Thrace–Epirus · 4 Region)';
  var GR_UTARA = {
    gr_macedonia_tengah: bangun(GU, 'Makedonia Tengah (Thessaloniki, Chalkidiki, Serres & Katerini)', [
      ['gr_ath_thessaloniki', 'Thessaloniki, Chalkidiki & Pieria (Olympus)', 40.6401, 22.9444, 'kota', 'Aristotelous Thessaloniki|White Tower|Kalamaria|Polygyros|Nea Moudania|Sithonia|Ouranoupoli|Katerini|Litochoro Mount Olympus'],
      ['gr_cmt_utara', 'Serres, Kilkis, Veria & Edessa (Perbatasan Balkan)', 41.0849, 23.5476, 'tol', 'Serres|Promachonas (↔ Kulata Bulgaria)|Kilkis|Evzoni (↔ Makedonia Utara)|Veria|Vergina (UNESCO)|Naousa|Edessa|Giannitsa']
    ]),
    gr_macedonia_timur: bangun(GU, 'Makedonia Timur & Thrace (Kavala, Drama, Xanthi, Komotini & Alexandroupoli)', [
      ['gr_emt_kota', 'Kavala, Drama, Xanthi, Komotini & Alexandroupoli', 40.8457, 25.8733, 'pesisir', 'Kavala|Thassos Island|Drama|Xanthi|Komotini|Alexandroupoli|Orestiada|Kipi Border (↔ İpsala Turki)|Samothrace']
    ]),
    gr_macedonia_barat: bangun(GU, 'Makedonia Barat (Kozani, Kastoria, Florina & Grevena)', [
      ['gr_wmc_kota', 'Kozani, Ptolemaida, Kastoria, Florina & Grevena', 40.3006, 21.7889, 'gunung', 'Kozani|Ptolemaida|Siatista|Kastoria Lake|Argos Orestiko|Florina|Prespa Lakes|Grevena']
    ]),
    gr_epirus: bangun(GU, 'Epirus (Ioannina, Igoumenitsa, Preveza, Arta & Zagori)', [
      ['gr_epi_kota', 'Ioannina, Igoumenitsa, Parga, Preveza & Arta', 39.6650, 20.8537, 'bukit', 'Ioannina Lake|Metsovo|Zagori Vikos Gorge|Konitsa|Kakavia (↔ Albania)|Igoumenitsa Port|Parga|Preveza|Arta']
    ])
  };

  var GK = 'Kepulauan Yunani (Kreta–Santorini–Rhodes–Corfu · 4 Region)';
  var GR_PULAU = {
    gr_kreta: bangun(GK, 'Kreta (Heraklion, Chania, Rethymno & Lasithi)', [
      ['gr_kre_kota', 'Heraklion, Chania, Rethymno & Agios Nikolaos', 35.3387, 25.1442, 'pesisir', 'Heraklion Port|Knossos Palace|Hersonissos|Malia|Rethymno|Chania Venetian Harbour|Samaria Gorge|Agios Nikolaos|Elounda|Sitia|Ierapetra', 1]
    ]),
    gr_aegea_selatan: bangun(GK, 'Aegea Selatan (Cyclades: Santorini/Mykonos & Dodecanese: Rhodes/Kos)', [
      ['gr_ags_kota', 'Santorini, Mykonos, Naxos, Paros & Syros (Cyclades)', 36.4167, 25.4333, 'pesisir', 'Fira & Oia Santorini|Mykonos|Ermoupoli Syros|Naxos|Paros|Milos|Ios|Tinos', 1],
      ['gr_ags_rhodes', 'Rhodes, Kos, Karpathos & Kalymnos (Dodecanese)', 36.4341, 28.2176, 'pesisir', 'Rhodes Old Town (UNESCO)|Lindos|Faliraki|Kos Town|Kalymnos|Karpathos|Symi|Patmos', 1]
    ]),
    gr_aegea_utara: bangun(GK, 'Aegea Utara (Lesbos, Chios, Samos, Lemnos & Ikaria)', [
      ['gr_agu_kota', 'Mytilene Lesbos, Chios, Samos & Lemnos', 39.1100, 26.5547, 'pesisir', 'Mytilene Lesbos|Molyvos|Plomari|Chios Town|Pyrgi|Vathy Samos|Pythagoreio (UNESCO)|Agios Kirykos Ikaria|Myrina Lemnos', 1]
    ]),
    gr_ionian: bangun(GK, 'Kepulauan Ionia (Corfu, Lefkada, Kefalonia, Ithaca & Zakynthos)', [
      ['gr_ion_kota', 'Corfu, Lefkada, Kefalonia & Zakynthos', 39.6243, 19.9217, 'pesisir', 'Corfu Old Town (UNESCO)|Paleokastritsa|Lefkimmi|Lefkada Town|Nydri|Argostoli Kefalonia|Fiskardo|Vathy Ithaca|Zakynthos Town|Navagio', 1]
    ])
  };

  var PENDUDUK_GR = {
    gr_athena: 3810000, gr_macedonia_tengah: 1790000, gr_thessaly: 688000, gr_yunani_barat: 648000,
    gr_kreta: 624000, gr_macedonia_timur: 562000, gr_peloponnese: 539000, gr_yunani_tengah: 508000,
    gr_aegea_selatan: 327000, gr_epirus: 319000, gr_macedonia_barat: 254000, gr_ionian: 204000, gr_aegea_utara: 194000
  };
  var IBADAH_GR = {
    gr_ath_kota: ['Votanikos Mosque Athens', 'Metropolitan Cathedral Athens'],
    gr_ath_attica: ['Church of St. Nicholas Piraeus'],
    gr_ath_saronic: ['Agios Nektarios Monastery (Aegina)'],
    gr_ytg_kota: ['Hosios Loukas Monastery (UNESCO)'],
    gr_ybr_kota: ['Cathedral of Saint Andrew Patras'],
    gr_pel_kota: ['Church of Agios Spyridon Nafplio'],
    gr_ths_kota: ['Meteora Monasteries (UNESCO)', 'Metropolitan Cathedral Larissa'],
    gr_ath_thessaloniki: ['Church of Saint Demetrius Thessaloniki', 'Alaca Imaret Thessaloniki'],
    gr_cmt_utara: ['Zincirli Mosque Serres'],
    gr_emt_kota: ['Eski Mosque Komotini', 'Yeni Mosque Komotini'],
    gr_wmc_kota: ['Church of St. Nicholas Kozani'],
    gr_epi_kota: ['Aslan Pasha Mosque Ioannina'],
    gr_kre_kota: ['St. Minas Cathedral Heraklion'],
    gr_ags_kota: ['Orthodox Metropolitan Cathedral Fira (Santorini)'],
    gr_ags_rhodes: ['Suleymaniye Mosque Rhodes'],
    gr_agu_kota: ['Yeni Mosque Mytilene (Lesbos)'],
    gr_ion_kota: ['Church of Saint Spyridon Corfu']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_GR, { luarNegeri: true, negara: 'gr', penduduk: PENDUDUK_GR }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('gr_daratan', 'Yunani Daratan Tengah & Peloponnese (5 Region)', GR_DARATAN);
  daftar('gr_utara', 'Yunani Utara & Perbatasan Balkan (4 Region)', GR_UTARA);
  daftar('gr_pulau', 'Kepulauan Yunani: Kreta, Aegea & Ionia (4 Region)', GR_PULAU);
})(typeof window !== 'undefined' ? window : this);
