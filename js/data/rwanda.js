/* rwanda.js — Peta Wilayah Republik Rwanda LENGKAP 5 Provinsi (Kigali, Northern Musanze/Volcanoes, Western Rubavu/Kivu, Southern Huye, Eastern Rwamagana/Akagera). */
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

  var P_RW = 'Rwanda — Negeri Seribu Bukit (Kigali–Musanze–Danau Kivu–Huye)';
  var RW_DATA = {
    rw_kigali: bangun(P_RW, 'Kigali (Ibu Kota Rwanda) & Provinsi Timur (Rwamagana–Akagera–Rusumo)', [
      ['rw_kgl_kota', 'Kigali (Nyarugenge–Kimihurura), Rwamagana, Akagera & Rusumo (↔ Tanzania)', -1.9441, 30.0619, 'bukit', 'Kigali CBD (Nyarugenge)|Kimihurura (Kigali Convention Centre)|Nyamirambo|Kicukiro|Bandara Kanombe|Rwamagana|Kayonza|Taman Nasional Akagera|Rusumo Border (↔ Tanzania)|Gatuna (↔ Uganda)']
    ]),
    rw_kivu: bangun(P_RW, 'Danau Kivu (Rubavu/Gisenyi–Karongi–Rusizi), Musanze & Huye (↔ Kongo/Burundi)', [
      ['rw_kv_kota', 'Musanze (Volcanoes NP), Rubavu/Gisenyi, Huye (Butare) & Rusizi', -1.7028, 29.2564, 'gunung', 'Musanze (Ruhengeri · Volcanoes NP)|Rubavu / Gisenyi (Danau Kivu ↔ Goma Kongo)|Karongi (Kibuye)|Rusizi / Cyangugu (↔ Bukavu Kongo)|Hutan Nyungwe|Huye (Butare)|Nyanza|Akanyaru (↔ Burundi)']
    ])
  };

  var PENDUDUK_RW = { rw_kigali: 7800000, rw_kivu: 6300000 };
  var IBADAH_RW = { rw_kgl_kota: ['Al-Fatah Mosque Nyamirambo Kigali', 'Sainte-Famille Church Kigali'] };

  var a = ['rw_utama', P_RW, RW_DATA, null, IBADAH_RW, { luarNegeri: true, negara: 'rw', penduduk: PENDUDUK_RW }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
})(typeof window !== 'undefined' ? window : this);
