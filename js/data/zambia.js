/* zambia.js — Peta Wilayah Republik Zambia LENGKAP 10 Provinsi (Lusaka, Livingstone/Victoria Falls, Copperbelt Ndola–Kitwe, Chipata, Kasama & Solwezi). */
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

  var P_SEL = 'Zambia Tengah & Selatan (Lusaka–Livingstone Air Terjun Victoria–Chipata)';
  var ZM_SEL = {
    zm_lusaka: bangun(P_SEL, 'Lusaka (Ibu Kota Zambia), Kabwe, Chirundu & Chipata (↔ Malawi/Zimbabwe)', [
      ['zm_lun_kota', 'Lusaka, Kafue, Chirundu (↔ Zimbabwe) & Chipata (↔ Malawi)', -15.3875, 28.3228, 'kota', 'Lusaka CBD (Cairo Road)|Kabulonga|Bandara Kenneth Kaunda|Kafue|Chirundu Border (↔ Zimbabwe)|Kabwe|Chipata (↔ Mchinji Malawi)|South Luangwa NP']
    ]),
    zm_livingstone: bangun(P_SEL, 'Southern & Western (Livingstone–Victoria Falls–Kazungula–Mongu)', [
      ['zm_lvi_kota', 'Livingstone (Air Terjun Victoria), Kazungula (↔ Botswana/Namibia) & Mongu', -17.8419, 25.8542, 'mulus', 'Livingstone|Air Terjun Victoria (Mosi-oa-Tunya UNESCO ↔ Zimbabwe)|Jembatan Kazungula (↔ Botswana)|Sesheke (↔ Katima Mulilo Namibia)|Choma|Mazabuka|Mongu (Barotseland)']
    ])
  };

  var P_UT = 'Copperbelt & Zambia Utara (Ndola–Kitwe–Solwezi–Kasama–Nakonde ↔ Kongo/Tanzania)';
  var ZM_UT = {
    zm_copperbelt: bangun(P_UT, 'Copperbelt (Ndola–Kitwe–Chingola), North-Western (Solwezi) & Northern (Kasama–Nakonde)', [
      ['zm_ndl_kota', 'Ndola, Kitwe, Chingola (↔ Lubumbashi Kongo), Kasama & Nakonde (↔ Tanzania)', -12.9587, 28.6366, 'mulus', 'Ndola|Kitwe|Chingola|Kasumbalesa (↔ Lubumbashi RD Kongo)|Solwezi|Mansa|Kasama|Mpulungu (Danau Tanganyika)|Nakonde (↔ Tunduma Tanzania)']
    ])
  };

  var PENDUDUK_ZM = { zm_lusaka: 7600000, zm_livingstone: 4400000, zm_copperbelt: 8800000 };
  var IBADAH_ZM = { zm_lun_kota: ['Cathedral of the Holy Cross Lusaka', 'Lusaka Central Mosque'] };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_ZM, { luarNegeri: true, negara: 'zm', penduduk: PENDUDUK_ZM }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('zm_selatan', P_SEL, ZM_SEL);
  daftar('zm_utara', P_UT, ZM_UT);
})(typeof window !== 'undefined' ? window : this);
