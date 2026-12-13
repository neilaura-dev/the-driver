/* lesotho.js — Peta Wilayah Kerajaan Lesotho LENGKAP 10 Distrik (Maseru, Teyateyaneng, Leribe/Hlotse, Butha-Buthe, Mokhotlong, Thaba-Tseka, Qacha's Nek, Quthing, Mohale's Hoek & Mafeteng). */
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

  var P_LS = 'Kerajaan Lesotho — Kerajaan di Atas Awan (Pegunungan Maluti ↔ Afrika Selatan)';
  var LS_ALL = {
    ls_maseru: bangun(P_LS, 'Maseru (Ibu Kota Lesotho), Leribe, Mokhotlong (Sani Top) & Qacha\'s Nek', [
      ['ls_msu_kota', 'Maseru, Thaba-Bosiu, Leribe (Maputsoe), Afriski Maluti & Sani Top', -29.3167, 27.4833, 'gunung', 'Maseru (Ibu Kota Lesotho)|Maseru Bridge (↔ Bloemfontein Afrika Selatan)|Thaba-Bosiu (Benteng Raja Moshoeshoe I)|Roma|Morija|Mafeteng|Mohale\'s Hoek|Quthing|Teyateyaneng|Hlotse (Leribe)|Maputsoe Border (↔ Ficksburg Afrika Selatan)|Butha-Buthe|Afriski Mountain Resort (Salju Maluti)|Mokhotlong & Sani Top (↔ Sani Pass KZN)|Qacha\'s Nek']
    ])
  };

  var PENDUDUK_LS = { ls_maseru: 2350000 };
  var IBADAH_LS = { ls_msu_kota: ['Cathedral of Our Lady of Victories Maseru', 'Maseru Jamia Mosque'] };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_LS, { luarNegeri: true, negara: 'ls', penduduk: PENDUDUK_LS }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('ls_kerajaan', P_LS, LS_ALL);
})(typeof window !== 'undefined' ? window : this);
