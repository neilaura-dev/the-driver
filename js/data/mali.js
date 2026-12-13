/* mali.js — Peta Wilayah Republik Mali LENGKAP (Bamako, Kayes, Sikasso, Ségou, Mopti–Djenné, Timbuktu, Gao & Kidal).
   Menghubungkan gerbang Senegal (Kayes), Mauritania (Nioro), Guinea (Kourémalé), Pantai Gading, Burkina Faso & Niger. */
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

  var P_SEL = 'Mali Selatan & Barat (Bamako–Koulikoro–Kayes–Sikasso–Ségou)';
  var ML_SEL = {
    ml_bamako: bangun(P_SEL, 'Bamako (Ibu Kota Mali), Koulikoro & Kayes (↔ Senegal)', [
      ['ml_bko_kota', 'Bamako, Kati, Koulikoro & Kourémalé (↔ Guinea)', 12.6392, -8.0029, 'kota', 'Bamako Pusat|ACI 2000|Badalabougou|Kalaban-Coro|Jembatan Raja Fahd|Bandara Modibo Keïta|Kati|Koulikoro|Kangaba|Kourémalé (↔ Guinea)'],
      ['ml_bko_kayes', 'Kayes, Kita & Nioro du Sahel (↔ Senegal/Mauritania)', 14.4469, -11.4445, 'tanah', 'Kayes|Diboli (↔ Kidira Senegal)|Bafoulabé|Kita|Nioro du Sahel (↔ Mauritania)|Yélimané']
    ]),
    ml_sikasso: bangun(P_SEL, 'Sikasso, Koutiala & Ségou (↔ Pantai Gading/Burkina Faso)', [
      ['ml_sk_kota', 'Sikasso, Koutiala, Ségou & San', 11.3175, -5.6665, 'mulus', 'Sikasso|Zégoua (↔ Pantai Gading)|Koutiala|Bougouni|Ségou (Tepi Sungai Niger)|Markala|San|Koury (↔ Burkina Faso)']
    ])
  };

  var P_UT = 'Delta Niger & Sahara Mali (Mopti–Djenné–Timbuktu–Gao–Kidal)';
  var ML_UT = {
    ml_mopti: bangun(P_UT, 'Mopti, Djenné & Bandiagara (Tanah Dogon)', [
      ['ml_mp_kota', 'Mopti, Sévaré, Djenné & Tebing Bandiagara', 14.4843, -4.1830, 'tanah', 'Mopti (Venesia Mali)|Sévaré|Djenné (Masjid Agung Lumpur UNESCO)|Bandiagara (Tebing Dogon UNESCO)|Douentza|Koro']
    ]),
    ml_timbuktu: bangun(P_UT, 'Timbuktu, Gao, Taoudénit & Kidal (Sahara ↔ Aljazair/Niger)', [
      ['ml_tb_kota', 'Timbuktu (Kota 333 Wali), Gao & Kidal', 16.7666, -3.0026, 'tanah', 'Timbuktu (Masjid Sankore & Djinguereber UNESCO)|Diré|Goundam|Gao (Makam Askia UNESCO)|Ansongo (↔ Niger)|Ménaka|Kidal|Tessalit (↔ Aljazair)']
    ])
  };

  var PENDUDUK_ML = { ml_bamako: 9800000, ml_sikasso: 7400000, ml_mopti: 3400000, ml_timbuktu: 2800000 };
  var IBADAH_ML = {
    ml_bko_kota: ['Grande Mosquée de Bamako'],
    ml_mp_kota: ['Masjid Agung Djenné (UNESCO)'],
    ml_tb_kota: ['Masjid Djinguereber Timbuktu', 'Masjid & Universitas Sankore Timbuktu']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_ML, { luarNegeri: true, negara: 'ml', penduduk: PENDUDUK_ML }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('ml_selatan', P_SEL, ML_SEL);
  daftar('ml_utara', P_UT, ML_UT);
})(typeof window !== 'undefined' ? window : this);
