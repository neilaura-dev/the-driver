/* liberia.js — Peta Wilayah Republik Liberia LENGKAP 15 County (Monrovia, Buchanan, Gbarnga, Ganta, Robertsport, Harper). */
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

  var P_LR = 'Liberia (Monrovia–Buchanan–Gbarnga–Harper)';
  var LR_DATA = {
    lr_monrovia: bangun(P_LR, 'Montserrado (Monrovia), Margibi, Grand Bassa & Grand Cape Mount', [
      ['lr_mlw_kota', 'Monrovia, Paynesville, Kakata, Buchanan & Robertsport', 6.3156, -10.8074, 'pesisir', 'Monrovia Pusat (Broad Street)|Sinkor|Congo Town|Paynesville|Freeport of Monrovia|Bandara Roberts (Harbel)|Kakata|Buchanan|Robertsport|Bo Waterside (↔ Sierra Leone)']
    ]),
    lr_ganta: bangun(P_LR, 'Bong (Gbarnga), Nimba (Ganta–Sanniquellie), Lofa & Maryland (Harper)', [
      ['lr_gn_kota', 'Gbarnga, Ganta, Voinjama, Zwedru & Harper (↔ Pantai Gading/Guinea)', 7.2350, -8.9830, 'bukit', 'Gbarnga|Ganta (↔ N\'Zérékoré Guinea)|Sanniquellie|Yekepa (Gunung Nimba)|Voinjama|Zwedru|Greenville|Harper (↔ Tabou Pantai Gading)']
    ])
  };

  var PENDUDUK_LR = { lr_monrovia: 3100000, lr_ganta: 2450000 };
  var IBADAH_LR = { lr_mlw_kota: ['Benson Street Central Mosque Monrovia', 'Sacred Heart Cathedral Monrovia'] };

  var a = ['lr_utama', P_LR, LR_DATA, null, IBADAH_LR, { luarNegeri: true, negara: 'lr', penduduk: PENDUDUK_LR }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
})(typeof window !== 'undefined' ? window : this);
