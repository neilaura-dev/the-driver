/* tajikistan.js — Peta Wilayah Tajikistan LENGKAP 5 Wilayah Tingkat Satu (Dushanbe, Sughd, Khatlon, RRS, Gorno-Badakhshan / Pamir).
   Menghubungkan Uzbekistan (Tashkent–Khujand), Kirgizstan (Pamir M41 Sary-Tash–Murgab), dan Afghanistan (Khatlon–Kunduz). Zona waktu TJT (UTC+5). */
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

  var TJ_P = 'Republik Tajikistan (5 Wilayah · Pamir Highway M41)';
  var TJ_DATA = {
    tj_dushanbe: bangun(TJ_P, 'Kota Dushanbe (Ibu Kota Tajikistan)', [
      ['tj_dyu_kota', 'Rudaki Avenue, Somoni & Masjid Agung Dushanbe', 38.5598, 68.7870, 'kota', 'Rudaki Park|Dushanbe Central Mosque|National Museum|Somoni Monument|Mehrgon Bazaar|Ismoili Somoni|Firdavsi|Shohmansur|Sino District|Navruz Palace']
    ]),
    tj_sughd: bangun(TJ_P, 'Provinsi Sughd (Khujand–Panjakent–Istaravshan ↔ Uzbekistan)', [
      ['tj_sgd_kota', 'Khujand, Istaravshan, Isfara & Panjakent', 40.2833, 69.6333, 'gunung', 'Khujand Arbob Palace|Panjshanbe Bazaar|Anzob Tunnel|Istaravshan|Panjakent (Sarazm UNESCO)|Oybek Border (↔ Tashkent)|Isfara|Konibodom|Buston|Guliston (Kayrakkum)|Ayni|Iskanderkul Lake']
    ]),
    tj_rrs: bangun(TJ_P, 'Wilayah Subordinasi Republik / RRS (Hisor–Vahdat–Rasht)', [
      ['tj_rrs_kota', 'Hisor Fortress, Vahdat, Rogun, Tursunzoda & Rasht', 38.5250, 68.5500, 'gunung', 'Hisor Fortress|Vahdat|Nurek Dam|Tursunzoda|Garm (Rasht Valley)|Rogun Dam|Varzob Gorge|Fayzobod|Shahrinav|Rudaki District|Lakhsh']
    ]),
    tj_khatlon: bangun(TJ_P, 'Provinsi Khatlon (Bokhtar–Kulob ↔ Kunduz Afghanistan)', [
      ['tj_kht_kota', 'Bokhtar, Kulob, Dangara & Jembatan Panji Poyon', 37.8364, 68.7803, 'mulus', 'Bokhtar (Qurghonteppa)|Kulob|Hulbuk Fortress|Panji Poyon Bridge (↔ Kunduz Afghanistan)|Dangara|Yovon|Vose|Farkhor|Shahritus|Qubodiyon|Levakant|Baljuvon']
    ]),
    tj_gbao: bangun(TJ_P, 'Gorno-Badakhshan / Pamir (Khorog–Murgab ↔ Kirgizstan)', [
      ['tj_gba_kota', 'Khorog, Murgab, Rushon & Wakhan (Pamir M41)', 37.4917, 71.5530, 'gunung', 'Khorog|Murgab (Pamir 3650m)|Kyzyl-Art Pass (↔ Sary-Tash Kirgizstan)|Wakhan Valley|Ishkashim|Rushon|Vanj|Qal\'ai Khumb (Darvoz)|Langar|Karakul Lake Pamir|Bulunkul']
    ])
  };

  var PENDUDUK_TJ = { tj_dushanbe: 1230000, tj_sughd: 2910000, tj_rrs: 2180000, tj_khatlon: 3680000, tj_gbao: 235000 };
  var IBADAH_TJ = { tj_dyu_kota: ['Dushanbe Central Mosque (Imam Abu Hanifa)'], tj_sgd_kota: ['Sheikh Muslihiddin Mosque Khujand'] };
  var A_TJ = ['tj_tajikistan', 'Tajikistan (5 Wilayah)', TJ_DATA, null, IBADAH_TJ, { luarNegeri: true, negara: 'tj', penduduk: PENDUDUK_TJ }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, A_TJ);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(A_TJ); }
})(typeof window !== 'undefined' ? window : this);
