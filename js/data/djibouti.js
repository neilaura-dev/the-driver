/* djibouti.js — Peta Wilayah Republik Djibouti LENGKAP 6 Region (Djibouti City, Ali Sabieh, Dikhil, Tadjoura, Obock, Arta & Danau Assal). */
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

  var P_DJ = 'Djibouti — Gerbang Selat Bab el-Mandeb (Djibouti–Tadjoura–Danau Assal)';
  var DJ_DATA = {
    dj_djibouti: bangun(P_DJ, 'Djibouti City, Arta, Danau Assal, Tadjoura, Obock & Ali Sabieh', [
      ['dj_jib_kota', 'Djibouti City, Doraleh Port, Arta, Tadjoura & Obock', 11.5721, 43.1456, 'pesisir', 'Djibouti City (Place Menelik)|Pelabuhan Doraleh|Balbala|Loyada (↔ Somalia)|Arta|Danau Assal (Titik Terendah Afrika)|Danau Abbe|Dikhil|Galafi (↔ Ethiopia)|Ali Sabieh|Tadjoura|Obock (Selat Bab el-Mandeb ↔ Yaman)']
    ])
  };

  var PENDUDUK_DJ = { dj_djibouti: 1160000 };
  var IBADAH_DJ = { dj_jib_kota: ['Hamoudi Mosque Djibouti', 'Masjid Abdulhamid II Djibouti'] };

  var a = ['dj_utama', P_DJ, DJ_DATA, null, IBADAH_DJ, { luarNegeri: true, negara: 'dj', penduduk: PENDUDUK_DJ }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
})(typeof window !== 'undefined' ? window : this);
