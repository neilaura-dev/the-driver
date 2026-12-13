/* aljazair.js — Peta Wilayah Republik Demokratik Rakyat Aljazair LENGKAP (Algiers, Oran, Constantine, Annaba,
   Kabylia, Dataran Tinggi & Gurun Sahara Tamanrasset–Tindouf–Ghardaïa–Illizi). Negara terbesar di Afrika! */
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

  var P_UTARA = 'Pesisir Tengah & Kabylia (Algiers–Blida–Béjaïa–Tizi Ouzou)';
  var DZ_UTARA = {
    dz_algiers: bangun(P_UTARA, 'Algiers / Al-Jaza\'ir (Ibu Kota Aljazair) & Tipaza–Boumerdès', [
      ['dz_alg_kota', 'Algiers (Casbah, Hydra & Djamaa el Djazaïr)', 36.7538, 3.0588, 'kota', 'Casbah Algiers (UNESCO)|Djamaa el Djazaïr (Masjid Agung)|Bab El Oued|Hydra|El Biar|Hussein Dey|Bab Ezzouar|Bandara Houari Boumediene|Zeralda'],
      ['dz_alg_blida', 'Blida, Tipaza, Boumerdès & Médéa', 36.4700, 2.8277, 'bukit', 'Blida|Chrea National Park|Tipaza (Reruntuhan Romawi)|Cherchell|Boumerdès|Médéa|Chlef|Ténès']
    ]),
    dz_kabylia: bangun(P_UTARA, 'Kabylia & Sétif (Tizi Ouzou–Béjaïa–Sétif–Bouira)', [
      ['dz_kb_bejaia', 'Béjaïa, Tizi Ouzou & Bouira', 36.7515, 5.0557, 'bukit', 'Béjaïa|Cap Carbon|Akbou|Tizi Ouzou|Azazga|Tigzirt|Bouira|Lakhdaria'],
      ['dz_kb_setif', 'Sétif, Bordj Bou Arréridj & M\'Sila', 36.1898, 5.4108, 'mulus', 'Sétif|El Eulma|Djemila (UNESCO)|Bordj Bou Arréridj|M\'Sila|Bou Saâda']
    ])
  };

  var P_BARAT = 'Aljazair Barat (Oran–Tlemcen–Mostaganem–Sidi Bel Abbès)';
  var DZ_BARAT = {
    dz_oran: bangun(P_BARAT, 'Oran, Mostaganem & Mascara (Pesisir Barat)', [
      ['dz_or_kota', 'Oran (Wahran), Arzew & Aïn Témouchent', 35.6969, -0.6331, 'pesisir', 'Oran Pusat|Santa Cruz Fort|Es Sénia|Bir El Djir|Arzew LNG Port|Aïn El Turk|Aïn Témouchent|Beni Saf'],
      ['dz_or_mosta', 'Mostaganem, Relizane, Mascara & Tiaret', 35.9311, 0.0892, 'mulus', 'Mostaganem|Relizane|Mascara|Sig|Tiaret|Saïda|Tissemsilt']
    ]),
    dz_tlemcen: bangun(P_BARAT, 'Tlemcen, Maghnia & Sidi Bel Abbès (↔ Maroko)', [
      ['dz_tl_kota', 'Tlemcen, Maghnia & Ghazaouet', 34.8828, -1.3167, 'bukit', 'Tlemcen|Mansourah|Maghnia (↔ Oujda Maroko)|Ghazaouet Port|Nedroma|Sidi Bel Abbès|Naâma|El Bayadh']
    ])
  };

  var P_TIMUR = 'Aljazair Timur (Constantine–Annaba–Batna–Tébessa ↔ Tunisia)';
  var DZ_TIMUR = {
    dz_constantine: bangun(P_TIMUR, 'Constantine, Skikda, Jijel & Batna (Aurès)', [
      ['dz_cs_kota', 'Constantine (Kota Jembatan), Skikda & Jijel', 36.3650, 6.6147, 'bukit', 'Constantine (Jembatan Sidi M\'Cid)|El Khroub|Mila|Skikda Port|Collo|Jijel|Guelma'],
      ['dz_cs_batna', 'Batna, Timgad, Biskra & Khenchela', 35.5559, 6.1741, 'bukit', 'Batna|Timgad (UNESCO)|Barika|Biskra (Gerbang Sahara)|Tolga|Khenchela|Oum El Bouaghi']
    ]),
    dz_annaba: bangun(P_TIMUR, 'Annaba, El Tarf, Souk Ahras & Tébessa (↔ Tunisia)', [
      ['dz_an_kota', 'Annaba, El Kala & Souk Ahras (↔ Tabarka Tunisia)', 36.9000, 7.7667, 'pesisir', 'Annaba|Seraïdi|El Hadjar|El Tarf|El Kala (↔ Tabarka Tunisia)|Souk Ahras|Tébessa (↔ Kasserine Tunisia)|El Oued (Kota Seribu Kubah)']
    ])
  };

  var P_SAHARA = 'Gurun Sahara Aljazair (Ghardaïa–Ouargla–Béchar–Tindouf–Tamanrasset–Djanet)';
  var DZ_SAHARA = {
    dz_ghardaia: bangun(P_SAHARA, 'Ghardaïa (M\'zab), Laghouat, Djelfa & Ouargla', [
      ['dz_gh_kota', 'Ghardaïa, Laghouat & Djelfa', 32.4909, 3.6735, 'tanah', 'Ghardaïa (Lembah M\'zab UNESCO)|Beni Isguen|El Meniaa|Laghouat|Djelfa|Aflou'],
      ['dz_gh_ouargla', 'Ouargla, Hassi Messaoud & Touggourt', 31.9493, 5.3250, 'tanah', 'Ouargla|Hassi Messaoud (Ladang Minyak)|Touggourt|In Salah|Timimoun']
    ]),
    dz_bechar: bangun(P_SAHARA, 'Béchar, Adrar & Tindouf (Sahara Barat ↔ Mauritania)', [
      ['dz_bc_kota', 'Béchar, Taghit, Adrar & Tindouf', 31.6167, -2.2167, 'tanah', 'Béchar|Oasis Taghit|Beni Abbès|Adrar|Reggane|Tindouf (↔ Zouérat Mauritania)']
    ]),
    dz_tamanrasset: bangun(P_SAHARA, 'Tamanrasset (Pegunungan Hoggar) & Djanet (Tassili n\'Ajjer)', [
      ['dz_tm_kota', 'Tamanrasset, In Guezzam & Illizi–Djanet', 22.7850, 5.5228, 'tanah', 'Tamanrasset|Assekrem (Pegunungan Hoggar)|In Guezzam (↔ Niger)|Bordj Badji Mokhtar (↔ Mali)|Illizi|Djanet (Tassili n\'Ajjer UNESCO)|In Amenas (↔ Libya)']
    ])
  };

  var PENDUDUK_DZ = {
    dz_algiers: 6850000, dz_kabylia: 5400000, dz_oran: 5150000, dz_tlemcen: 2650000,
    dz_constantine: 6900000, dz_annaba: 3850000, dz_ghardaia: 4100000, dz_bechar: 1250000, dz_tamanrasset: 450000
  };
  var IBADAH_DZ = {
    dz_alg_kota: ['Djamaa el Djazaïr (Masjid Agung Aljazair)', 'Masjid Ketchaoua Algiers'],
    dz_cs_kota: ['Masjid Emir Abdelkader Constantine'],
    dz_or_kota: ['Masjid Hassan Pasha Oran', 'Masjid Abdelhamid Ben Badis'],
    dz_tl_kota: ['Masjid Agung Tlemcen']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_DZ, { luarNegeri: true, negara: 'dz', penduduk: PENDUDUK_DZ }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('dz_utara', P_UTARA, DZ_UTARA);
  daftar('dz_barat', P_BARAT, DZ_BARAT);
  daftar('dz_timur', P_TIMUR, DZ_TIMUR);
  daftar('dz_sahara', P_SAHARA, DZ_SAHARA);
})(typeof window !== 'undefined' ? window : this);
