/* maroko.js — Peta Wilayah Kerajaan Maroko LENGKAP 12 Region -> Provinsi/Prefektur -> Kota & Desa.
   Menghubungkan gerbang Selat Gibraltar (Tanger-Med ↔ Algeciras/Tarifa Spanyol), Rabat, Casablanca, Fes,
   Marrakech, Pegunungan Atlas, Gurun Merzouga, hingga Dakhla & Guerguerat (↔ Mauritania). */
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

  var P_UTARA = 'Maroko Utara & Selat Gibraltar (Tangier–Tetouan–Oujda)';
  var MA_UTARA = {
    ma_tangier: bangun(P_UTARA, 'Tanger-Tétouan-Al Hoceïma (Gerbang Eropa)', [
      ['ma_tng_kota', 'Tangier, Tanger-Med Port & Asilah', 35.7595, -5.8340, 'pesisir', 'Medina Tangier|Pelabuhan Tanger-Med (↔ Algeciras Spanyol)|Cap Spartel|Gua Hercules|Malabata|Asilah|Ksar Sghir'],
      ['ma_tng_tetouan', 'Tétouan, Chefchaouen (Kota Biru) & Al Hoceïma', 35.1688, -5.2636, 'bukit', 'Chefchaouen (Medina Biru)|Tétouan|Fnideq|Martil|M\'diq|Al Hoceïma|Larache|Ksar El-Kebir']
    ]),
    ma_oriental: bangun(P_UTARA, 'Oriental (Oujda–Nador–Berkane–Figuig)', [
      ['ma_or_oujda', 'Oujda, Berkane & Saïdia (↔ Aljazair)', 34.6814, -1.9086, 'mulus', 'Oujda|Zouj Beghal (↔ Maghnia Aljazair)|Berkane|Saïdia Marina|Taourirt|Jerada|Ahfir'],
      ['ma_or_nador', 'Nador, Driouch & Figuig', 35.1681, -2.9335, 'pesisir', 'Nador|Beni Ansar|Marchica Lagoon|Driouch|Guercif|Bouarfa|Oasis Figuig']
    ])
  };

  var P_TENGAH = 'Pesisir Atlantik & Kota Kekaisaran (Rabat–Casablanca–Fes–Meknes)';
  var MA_TENGAH = {
    ma_rabat: bangun(P_TENGAH, 'Rabat-Salé-Kénitra (Ibu Kota Maroko)', [
      ['ma_rbt_kota', 'Rabat, Salé & Témara', 34.0209, -6.8416, 'kota', 'Kasbah Udayas Rabat|Menara Hassan|Agdal|Hassan|Hay Riad|Medina Salé|Salé Marina|Témara|Skhirat'],
      ['ma_rbt_kenitra', 'Kénitra, Sidi Kacem & Khemisset', 34.2610, -6.5802, 'mulus', 'Kénitra|Mehdia Beach|Sidi Kacem|Sidi Slimane|Khemisset|Tiflet|Moulay Bousselham']
    ]),
    ma_casablanca: bangun(P_TENGAH, 'Casablanca-Settat (Pusat Ekonomi & Pelabuhan Atlantik)', [
      ['ma_cas_kota', 'Casablanca (Dar El-Beida) & Mohammedia', 33.5731, -7.5898, 'kota', 'Masjid Hassan II|Corniche Ain Diab|Maarif|Anfa|Habous Quarter|Casa-Port|Bandara Mohammed V|Mohammedia|Bouskoura'],
      ['ma_cas_eljadida', 'El Jadida, Settat & Berrechid', 33.2316, -8.5007, 'pesisir', 'El Jadida (Mazagan UNESCO)|Azemmour|Sidi Bouzid|Settat|Berrechid|Benslimane|Sidi Bennour']
    ]),
    ma_fes: bangun(P_TENGAH, 'Fès-Meknès (Kota Ilmu & Pegunungan Atlas Tengah)', [
      ['ma_fes_kota', 'Fès El-Bali, Fès El-Jdid & Sefrou', 34.0181, -5.0078, 'kota', 'Fès El-Bali (Universitas Al-Qarawiyyin)|Bab Bou Jeloud|Chouara Tannery|Ville Nouvelle Fès|Sefrou|Moulay Yacoub|Taza'],
      ['ma_fes_meknes', 'Meknès, Volubilis & Ifrane (Swiss-nya Maroko)', 33.8935, -5.5473, 'bukit', 'Meknès (Bab Mansour)|Moulay Idriss Zerhoun|Reruntuhan Volubilis|Ifrane|Azrou (Hutan Cedar)|El Hajeb|Boulemane']
    ]),
    ma_benimellal: bangun(P_TENGAH, 'Béni Mellal-Khénifra (Atlas Tengah & Air Terjun Ouzoud)', [
      ['ma_bm_kota', 'Béni Mellal, Khénifra, Khouribga & Azilal', 32.3373, -6.3498, 'gunung', 'Béni Mellal|Ain Asserdoun|Air Terjun Ouzoud|Azilal|Khénifra|Khouribga|Fquih Ben Salah|Kasba Tadla']
    ])
  };

  var P_SELATAN = 'Marrakech, Atlas Tinggi & Gurun Sahara (Marrakech–Agadir–Ouarzazate–Dakhla)';
  var MA_SELATAN = {
    ma_marrakech: bangun(P_SELATAN, 'Marrakech-Safi (Kota Merah & Essaouira)', [
      ['ma_rak_kota', 'Marrakech, Gueliz & Lembah Ourika (Atlas Tinggi)', 31.6295, -7.9811, 'kota', 'Jemaa el-Fnaa|Masjid Koutoubia|Medina Marrakech|Gueliz|Palmeraie|Lembah Ourika|Imlil (Gunung Toubkal)|Tahannaout'],
      ['ma_rak_essaouira', 'Essaouira, Safi & El Kelâa des Sraghna', 31.5085, -9.7595, 'pesisir', 'Medina Essaouira (Mogador)|Pelabuhan Essaouira|Sidi Kaouki|Safi|Youssoufia|Chichaoua|Ben Guerir']
    ]),
    ma_draa: bangun(P_SELATAN, 'Drâa-Tafilalet (Ouarzazate–Merzouga–Errachidia)', [
      ['ma_dr_ouarzazate', 'Ouarzazate, Aït Benhaddou & Zagora', 30.9335, -6.9370, 'tanah', 'Ouarzazate (Atlas Film Studios)|Ksar Aït Benhaddou (UNESCO)|Tinghir|Ngarai Todra|Boumalne Dadès|Zagora|M\'Hamid El Ghizlane'],
      ['ma_dr_merzouga', 'Errachidia, Erfoud & Gurun Merzouga (Erg Chebbi)', 31.0994, -4.0127, 'tanah', 'Merzouga (Bukit Pasir Erg Chebbi)|Rissani|Erfoud|Errachidia|Goulmima|Midelt']
    ]),
    ma_souss: bangun(P_SELATAN, 'Souss-Massa & Guelmim-Oued Noun (Agadir–Taroudant–Tan-Tan)', [
      ['ma_ag_agadir', 'Agadir, Taghazout, Tiznit & Taroudant', 30.4278, -9.5981, 'pesisir', 'Pantai Agadir|Kasbah Agadir Oufella|Taghazout|Inezgane|Taroudant|Tiznit|Tafraoute|Tata'],
      ['ma_ag_guelmim', 'Guelmim, Sidi Ifni & Tan-Tan', 28.9870, -10.0574, 'tanah', 'Guelmim (Gerbang Sahara)|Sidi Ifni (Legzira Beach)|Tan-Tan|El Ouatia|Assa-Zag']
    ]),
    ma_sahara: bangun(P_SELATAN, 'Laâyoune-Sakia El Hamra & Dakhla-Oued Ed-Dahab (↔ Mauritania)', [
      ['ma_sh_laayoune', 'Laâyoune, Tarfaya & Boujdour', 27.1253, -13.1625, 'tanah', 'Laâyoune|El Marsa Port|Tarfaya|Smara|Boujdour'],
      ['ma_sh_dakhla', 'Dakhla & Guerguerat (↔ Nouadhibou Mauritania)', 23.6848, -15.9579, 'pesisir', 'Semenanjung Dakhla|Laguna Dakhla|Bir Gandouz|Pos Guerguerat (↔ Mauritania)|Aousserd']
    ])
  };

  var PENDUDUK_MA = {
    ma_tangier: 3900000, ma_oriental: 2450000, ma_rabat: 5050000, ma_casablanca: 7650000,
    ma_fes: 4500000, ma_benimellal: 2650000, ma_marrakech: 4850000, ma_draa: 1720000,
    ma_souss: 3450000, ma_sahara: 620000
  };
  var IBADAH_MA = {
    ma_cas_kota: ['Masjid Hassan II Casablanca'],
    ma_rbt_kota: ['Menara Hassan & Masjid As-Sunna Rabat'],
    ma_fes_kota: ['Masjid & Universitas Al-Qarawiyyin Fès'],
    ma_rak_kota: ['Masjid Koutoubia Marrakech'],
    ma_tng_kota: ['Masjid Agung Tangier']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_MA, { luarNegeri: true, negara: 'ma', penduduk: PENDUDUK_MA }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('ma_utara', P_UTARA, MA_UTARA);
  daftar('ma_tengah', P_TENGAH, MA_TENGAH);
  daftar('ma_selatan', P_SELATAN, MA_SELATAN);
})(typeof window !== 'undefined' ? window : this);
