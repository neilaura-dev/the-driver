/* ethiopia.js — Peta Wilayah Republik Demokratik Federal Ethiopia LENGKAP (Addis Ababa, Amhara Gondar–Lalibela, Tigray Mekelle–Axum, Oromia, Dire Dawa–Harar, Somali Jigjiga, Hawassa–Omo). */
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

  var P_TGH = 'Dataran Tinggi Tengah (Addis Ababa–Adama–Jimma–Hawassa)';
  var ET_TGH = {
    et_addis: bangun(P_TGH, 'Addis Ababa (Ibu Kota Ethiopia & Markas Uni Afrika) & Oromia', [
      ['et_add_kota', 'Addis Ababa (Bole–Piazza–Merkato), Adama, Bishoftu & Jimma', 9.0320, 38.7469, 'gunung', 'Bole (Bandara Addis Ababa)|Piazza|Merkato|Meskel Square|Markas Besar Uni Afrika|Gunung Entoto|Bishoftu (Debre Zeit)|Adama (Nazret)|Jimma|Nekemte']
    ]),
    et_hawassa: bangun(P_TGH, 'Sidama (Hawassa), Arba Minch, Lembah Omo & Moyale (↔ Kenya)', [
      ['et_hw_kota', 'Hawassa, Shashamane, Arba Minch, Jinka & Moyale', 7.0621, 38.4763, 'gunung', 'Hawassa (Danau Hawassa)|Shashamane|Bale Mountains|Arba Minch|Konso (UNESCO)|Jinka (Lembah Omo)|Yabelo|Moyale (↔ Kenya)']
    ])
  };

  var P_UT = 'Ethiopia Utara & Timur (Bahir Dar–Gondar–Lalibela–Mekelle–Dire Dawa–Harar)';
  var ET_UT = {
    et_gondar: bangun(P_UT, 'Amhara & Tigray (Bahir Dar–Gondar–Lalibela–Mekelle–Axum ↔ Sudan/Eritrea)', [
      ['et_gd_kota', 'Bahir Dar (Danau Tana), Gondar, Lalibela, Mekelle & Axum', 12.6030, 37.4521, 'gunung', 'Bahir Dar (Danau Tana & Air Terjun Nil Biru)|Gondar (Benteng Fasil Ghebbi UNESCO)|Pegunungan Simien|Metemma (↔ Gallabat Sudan)|Lalibela (Gereja Batu UNESCO)|Dessie|Mekelle|Axum (Obelisk UNESCO)|Adwa']
    ]),
    et_diredawa: bangun(P_UT, 'Dire Dawa, Harar, Afar (Semera–Danakil) & Jigjiga (↔ Djibouti/Somalia)', [
      ['et_dd_kota', 'Dire Dawa, Harar Jugol, Semera, Galafi (↔ Djibouti) & Jigjiga', 9.5931, 41.8661, 'tanah', 'Dire Dawa|Harar Jugol (Kota Tembok UNESCO)|Awash|Semera (Afar)|Depresi Danakil (Erta Ale)|Galafi Border (↔ Djibouti)|Jigjiga|Tog Wajaale (↔ Hargeisa Somalia)']
    ])
  };

  var PENDUDUK_ET = { et_addis: 42000000, et_hawassa: 26500000, et_gondar: 36500000, et_diredawa: 19500000 };
  var IBADAH_ET = {
    et_add_kota: ['Grand Anwar Mosque Addis Ababa', 'Holy Trinity Cathedral Addis Ababa'],
    et_gd_kota: ['Gereja Batu Lalibela (UNESCO)', 'Masjid Al-Nejashi Tigray'],
    et_dd_kota: ['Masjid Agung Jami Harar']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_ET, { luarNegeri: true, negara: 'et', penduduk: PENDUDUK_ET }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('et_tengah_sel', P_TGH, ET_TGH);
  daftar('et_utara_tmr', P_UT, ET_UT);
})(typeof window !== 'undefined' ? window : this);
