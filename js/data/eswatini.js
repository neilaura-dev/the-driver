/* eswatini.js — Peta Wilayah Kerajaan Eswatini LENGKAP 4 Region (Hhohho/Mbabane, Manzini, Lubombo/Siteki & Shiselweni/Nhlangano). */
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

  var P_SZ = 'Kerajaan Eswatini (Hhohho–Manzini–Lubombo–Shiselweni ↔ Afrika Selatan/Mozambik)';
  var SZ_ALL = {
    sz_mbabane: bangun(P_SZ, 'Mbabane (Ibu Kota), Lobamba, Manzini, Siteki & Nhlangano', [
      ['sz_qmn_kota', 'Mbabane, Lobamba (Kerajaan), Manzini, Hlane NP, Siteki & Nhlangano', -26.3054, 31.1367, 'bukit', 'Mbabane (Ibu Kota Administratif)|Ezulwini Valley|Lobamba (Ibu Kota Kerajaan & Parlemen)|Manzini (Pusat Komersial)|Matsapha|Piggs Peak|Ngwenya Border (↔ Oshoek Afrika Selatan)|Hlane Royal National Park|Siteki|Lomahasha Border (↔ Namaacha Mozambik)|Nhlangano|Lavumisa Border (↔ Golela Afrika Selatan)']
    ])
  };

  var PENDUDUK_SZ = { sz_mbabane: 1240000 };
  var IBADAH_SZ = { sz_qmn_kota: ['All Saints Cathedral Mbabane', 'Ezulwini Mosque'] };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_SZ, { luarNegeri: true, negara: 'sz', penduduk: PENDUDUK_SZ }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('sz_kerajaan', P_SZ, SZ_ALL);
})(typeof window !== 'undefined' ? window : this);
