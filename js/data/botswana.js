/* botswana.js — Peta Wilayah Republik Botswana LENGKAP (Gaborone, Lobatse, Jwaneng, Francistown, Maun–Delta Okavango UNESCO, Kasane–Chobe & Ghanzi). */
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

  var P_SEL = 'Botswana Selatan & Tengah (Gaborone–Lobatse–Jwaneng–Palapye ↔ Afrika Selatan)';
  var BW_SEL = {
    bw_gaborone: bangun(P_SEL, 'Gaborone (Ibu Kota Botswana), Lobatse, Molepolole & Palapye (↔ Afrika Selatan)', [
      ['bw_gbe_kota', 'Gaborone, Tlokweng (↔ Afrika Selatan), Lobatse, Jwaneng & Palapye', -24.6282, 25.9231, 'kota', 'Gaborone CBD|Three Dikgosi Monument|Phakalane|Tlokweng Border (↔ Kopfontein Afrika Selatan)|Lobatse|Ramatlabama Border (↔ Mahikeng Afrika Selatan)|Molepolole|Kanye|Jwaneng (Tambang Berlian)|Palapye|Serowe']
    ])
  };

  var P_UT = 'Botswana Utara & Kalahari (Francistown–Maun Okavango–Kasane Chobe–Ghanzi ↔ Zimbabwe/Zambia/Namibia)';
  var BW_UT = {
    bw_francistown: bangun(P_UT, 'Francistown, Maun (Delta Okavango UNESCO), Kasane (Chobe) & Ghanzi (↔ Zimbabwe/Zambia/Namibia)', [
      ['bw_frw_kota', 'Francistown, Delta Okavango (Maun), Kasane (Kazungula ↔ Zambia) & Ghanzi', -21.1661, 27.5144, 'mulus', 'Francistown|Selebi-Phikwe|Ramokgwebana Border (↔ Plumtree Zimbabwe)|Nata (Makgadikgadi Salt Pans)|Kasane (Taman Nasional Chobe)|Kazungula Bridge (↔ Livingstone Zambia)|Maun (Delta Okavango UNESCO)|Moremi Game Reserve|Ghanzi (Kalahari)|Mamuno Border (↔ Buitepos Namibia)']
    ])
  };

  var PENDUDUK_BW = { bw_gaborone: 1580000, bw_francistown: 1120000 };
  var IBADAH_BW = { bw_gbe_kota: ['Christ the King Cathedral Gaborone', 'Gaborone Mosque'] };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_BW, { luarNegeri: true, negara: 'bw', penduduk: PENDUDUK_BW }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('bw_selatan', P_SEL, BW_SEL);
  daftar('bw_utara', P_UT, BW_UT);
})(typeof window !== 'undefined' ? window : this);
