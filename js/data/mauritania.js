/* mauritania.js — Peta Wilayah Republik Islam Mauritania LENGKAP 15 Wilaya -> Departemen (Moughataa) -> Kota & Desa.
   Menghubungkan gerbang utara Maroko (Nouadhibou ↔ Guerguerat), Nouakchott, Chinguetti (UNESCO),
   Atar (Adrar), Zouérat hingga Rosso & Kaédi di Sungai Senegal (↔ Senegal/Mali). */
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

  var P_ATLANTIK = 'Pesisir Atlantik (Nouakchott–Nouadhibou–Banc d\'Arguin)';
  var MR_ATLANTIK = {
    mr_nouakchott: bangun(P_ATLANTIK, 'Nouakchott (Ibu Kota Mauritania — Utara, Barat & Selatan)', [
      ['mr_nkc_kota', 'Nouakchott, Tevragh Zeina, Ksar & Port de l\'Amitié', 18.0735, -15.9582, 'pesisir', 'Tevragh Zeina|Ksar|Sebkha|El Mina|Arafat|Teyarett|Toujounine|Port de l\'Amitié|Bandara Nouakchott-Oumtounsy|Pantai Nelayan Nouakchott']
    ]),
    mr_nouadhibou: bangun(P_ATLANTIK, 'Dakhlet Nouadhibou & Inchiri (↔ Guerguerat Maroko)', [
      ['mr_ndb_kota', 'Nouadhibou, Cansado, Cap Blanc & Akjoujt', 20.9319, -17.0347, 'pesisir', 'Nouadhibou|Pelabuhan Nouadhibou|Cansado|Pos PK55 (↔ Guerguerat Maroko)|Taman Nasional Banc d\'Arguin|Chami|Akjoujt']
    ])
  };

  var P_SAHARA = 'Sahara Utara & Adrar (Atar–Chinguetti–Zouérat–Tidjikja)';
  var MR_SAHARA = {
    mr_adrar: bangun(P_SAHARA, 'Adrar, Tiris Zemmour & Tagant (Atar–Chinguetti–Zouérat)', [
      ['mr_ad_atar', 'Atar, Chinguetti, Ouadane & Zouérat', 20.5177, -13.0486, 'tanah', 'Atar|Chinguetti (Kota Perpustakaan Kuno UNESCO)|Ouadane (Mata Sahara / Richat Structure)|Terjit Oasis|Zouérat (Kereta Bijih Besi)|Fderîck|Bir Moghrein (↔ Tindouf Aljazair)|Tidjikja']
    ])
  };

  var P_SENEGAL = 'Lembah Sungai Senegal & Timur (Rosso–Kaédi–Kiffa–Néma)';
  var MR_SENEGAL = {
    mr_rosso: bangun(P_SENEGAL, 'Trarza, Brakna, Gorgol & Guidimaka (Rosso–Aleg–Kaédi–Sélibaby)', [
      ['mr_rs_kota', 'Rosso (↔ Senegal), Boutilimit, Aleg & Kaédi', 16.5138, -15.8050, 'mulus', 'Rosso (Feri ↔ Saint-Louis Senegal)|Boutilimit|R\'Kiz|Aleg|Boghé|Kaédi|Maghama|Sélibaby']
    ]),
    mr_timur: bangun(P_SENEGAL, 'Assaba, Hodh El Gharbi & Hodh Ech Chargui (Kiffa–Aioun–Néma ↔ Mali)', [
      ['mr_tm_kiffa', 'Kiffa, Aioun El Atrouss, Néma & Oualata', 16.6166, -11.4045, 'tanah', 'Kiffa|Guerou|Aioun El Atrouss|Tintane|Timbédra|Néma|Oualata (UNESCO)|Bassiknou (↔ Mali)']
    ])
  };

  var PENDUDUK_MR = {
    mr_nouakchott: 1450000, mr_nouadhibou: 220000, mr_adrar: 260000, mr_rosso: 1580000, mr_timur: 1320000
  };
  var IBADAH_MR = {
    mr_nkc_kota: ['Masjid Saudi Nouakchott', 'Masjid Ibnu Abbas Nouakchott'],
    mr_ad_atar: ['Masjid Kuno Chinguetti (UNESCO)'],
    mr_ndb_kota: ['Masjid Agung Nouadhibou']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_MR, { luarNegeri: true, negara: 'mr', penduduk: PENDUDUK_MR }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('mr_atlantik', P_ATLANTIK, MR_ATLANTIK);
  daftar('mr_sahara', P_SAHARA, MR_SAHARA);
  daftar('mr_senegal', P_SENEGAL, MR_SENEGAL);
})(typeof window !== 'undefined' ? window : this);
