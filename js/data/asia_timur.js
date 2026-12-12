/* asia_timur.js — Peta Wilayah Asia Timur (Hong Kong SAR & Makau SAR) rinci hingga Distrik & Kelurahan/Zona.
   Menghubungkan jalur darat/jembatan dari Guangdong (Shenzhen & Zhuhai) serta jalur HZMB Hong Kong–Zhuhai–Makau. */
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

  /* === HONG KONG (HK) & MAKAU (MO) === */
  var HK_DATA = {
    hk_hongkong: bangun('Hong Kong SAR', 'Hong Kong (Hong Kong Island–Kowloon–New Territories)', [
      ['hk_hkg_kota', 'Hong Kong Island, Kowloon, Sha Tin & Lantau', 22.3193, 114.1694, 'kota', 'Central|Causeway Bay|Wan Chai|Victoria Peak|Aberdeen|Tsim Sha Tsui|Mong Kok|Kwun Tong|Sha Tin|Tsuen Wan|Tuen Mun|Yuen Long|Tai Po|Sai Kung|Lantau (Tung Chung & HKIA)|HZMB Port (↔ Makau/Zhuhai)|Lok Ma Chau (↔ Shenzhen)', 1]
    ])
  };
  var A_HK = ['hk_hongkong', 'Hong Kong', HK_DATA, null, { hk_hkg_kota: ['Kowloon Mosque', 'Jamia Mosque Central', 'Ammar Mosque Wan Chai'] }, { luarNegeri: true, negara: 'hk', penduduk: { hk_hongkong: 7500000 } }];

  var MO_DATA = {
    mo_macau: bangun('Macau SAR', 'Makau (Peninsula–Taipa–Cotai–Coloane)', [
      ['mo_mfm_kota', 'Macau Peninsula, Taipa, Cotai Strip & Coloane', 22.1987, 113.5439, 'kota', 'Senado Square|Ruins of St. Paul|A-Ma Temple|Macau Tower|Outer Harbour Ferry|Taipa Village|Cotai Strip|Coloane Village|Hac Sa Beach|Gongbei Border (↔ Zhuhai)|Hengqin Port|HZMB Macau Port (↔ Hong Kong)', 1]
    ])
  };
  var A_MO = ['mo_makau', 'Makau', MO_DATA, null, { mo_mfm_kota: ['Macau Mosque'] }, { luarNegeri: true, negara: 'mo', penduduk: { mo_macau: 685000 } }];

  [A_HK, A_MO].forEach(function (a) {
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  });
})(typeof window !== 'undefined' ? window : this);
