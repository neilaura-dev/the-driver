/* somalia.js — Peta Wilayah Republik Federal Somalia LENGKAP (Mogadishu, Hargeisa, Berbera, Bosaso, Garowe, Kismayo & Baidoa). */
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

  var P_SEL = 'Somalia Selatan & Tengah (Mogadishu–Merca–Baidoa–Kismayo)';
  var SO_SEL = {
    so_mogadishu: bangun(P_SEL, 'Banaadir (Mogadishu), Lower Shabelle & Baidoa', [
      ['so_mgq_kota', 'Mogadishu (Lido Beach–Hamar Weyne), Merca, Baidoa & Kismayo', 2.0469, 45.3182, 'pesisir', 'Hamar Weyne (Kota Tua Mogadishu)|Lido Beach|Pelabuhan Mogadishu|Bandara Aden Adde|Afgooye|Merca|Barawe|Baidoa|Beledweyne|Kismayo (Jubaland ↔ Kenya)']
    ])
  };

  var P_UT = 'Somalia Utara & Teluk Aden (Hargeisa–Berbera–Garowe–Bosaso)';
  var SO_UT = {
    so_hargeisa: bangun(P_UT, 'Hargeisa, Berbera, Burao, Garowe & Bosaso (↔ Djibouti/Ethiopia)', [
      ['so_hga_kota', 'Hargeisa, Laas Geel, Berbera Port, Garowe & Bosaso', 9.5600, 44.0650, 'tanah', 'Hargeisa|Laas Geel (Lukisan Gua Kuno)|Borama|Loyada (↔ Djibouti)|Tog Wajaale (↔ Ethiopia)|Berbera Port|Burao|Garowe (Puntland)|Galkayo|Bosaso Port (Teluk Aden)']
    ])
  };

  var PENDUDUK_SO = { so_mogadishu: 11200000, so_hargeisa: 7400000 };
  var IBADAH_SO = {
    so_mgq_kota: ['Masjid Arba\'a Rukun Mogadishu', 'Masjid Fakr ad-Din Mogadishu'],
    so_hga_kota: ['Ali Matan Mosque Hargeisa']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_SO, { luarNegeri: true, negara: 'so', penduduk: PENDUDUK_SO }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('so_selatan', P_SEL, SO_SEL);
  daftar('so_utara', P_UT, SO_UT);
})(typeof window !== 'undefined' ? window : this);
