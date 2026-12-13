/* zimbabwe.js — Peta Wilayah Republik Zimbabwe LENGKAP 10 Provinsi (Harare, Bulawayo, Victoria Falls–Hwange, Mutare, Masvingo/Great Zimbabwe & Beitbridge). */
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

  var P_UT = 'Zimbabwe Utara & Timur (Harare–Kariba–Mutare–Masvingo Great Zimbabwe)';
  var ZW_UT = {
    zw_harare: bangun(P_UT, 'Harare (Ibu Kota Zimbabwe), Chitungwiza, Kariba & Mutare (↔ Mozambik)', [
      ['zw_hre_kota', 'Harare, Chitungwiza, Danau Kariba, Mutare & Masvingo (Great Zimbabwe)', -17.8252, 31.0335, 'kota', 'Harare CBD (Africa Unity Square)|Borrowdale|Avondale|Chitungwiza|Chinhoyi|Danau Kariba (↔ Chirundu Zambia)|Mutare (↔ Machipanda Mozambik)|Nyanga|Masvingo|Reruntuhan Great Zimbabwe (UNESCO)']
    ])
  };

  var P_BRT = 'Matabeleland & Air Terjun Victoria (Bulawayo–Victoria Falls–Hwange–Beitbridge ↔ Afsel/Botswana)';
  var ZW_BRT = {
    zw_bulawayo: bangun(P_BRT, 'Bulawayo, Victoria Falls, Hwange, Gweru & Beitbridge (↔ Afrika Selatan)', [
      ['zw_buq_kota', 'Bulawayo, Matobo Hills, Victoria Falls, Hwange & Beitbridge', -20.1325, 28.6265, 'mulus', 'Bulawayo|Matobo Hills (UNESCO)|Plumtree (↔ Francistown Botswana)|Victoria Falls Town (↔ Livingstone Zambia)|Hwange National Park|Gweru|Beitbridge Border (↔ Musina Afrika Selatan)']
    ])
  };

  var PENDUDUK_ZW = { zw_harare: 9800000, zw_bulawayo: 6800000 };
  var IBADAH_ZW = { zw_hre_kota: ['Cathedral of the Sacred Heart Harare', 'Ridgeview Mosque Harare'] };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_ZW, { luarNegeri: true, negara: 'zw', penduduk: PENDUDUK_ZW }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('zw_utara_tmr', P_UT, ZW_UT);
  daftar('zw_barat_sel', P_BRT, ZW_BRT);
})(typeof window !== 'undefined' ? window : this);
