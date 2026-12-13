/* chad.js — Peta Wilayah Republik Chad LENGKAP (N'Djamena, Moundou, Sarh, Abéché, Zakouma, Danau Chad, Faya-Largeau & Ennedi/Tibesti). */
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

  var P_TD = 'Chad (N\'Djamena–Moundou–Sarh–Abéché–Ennedi Sahara)';
  var TD_DATA = {
    td_ndjamena: bangun(P_TD, 'N\'Djamena (Ibu Kota Chad), Danau Chad, Moundou & Sarh (↔ Kamerun/CAR)', [
      ['td_ndj_kota', 'N\'Djamena (↔ Kousséri Kamerun), Bol (Danau Chad), Moundou & Sarh', 12.1348, 15.0557, 'tanah', 'N\'Djamena Pusat (Place de la Nation)|Chagoua|Jembatan Chari (↔ Kousséri Kamerun)|Bol (Danau Chad)|Bongor|Moundou (Pusat Industri Selatan)|Doba|Sarh (↔ Rep. Afrika Tengah)|Taman Nasional Zakouma']
    ]),
    td_abeche: bangun(P_TD, 'Abéché (Ouaddaï ↔ Darfur Sudan), Faya-Largeau, Ennedi & Tibesti', [
      ['td_aeh_kota', 'Abéché, Adré (↔ Sudan), Ati, Faya-Largeau & Dataran Tinggi Ennedi', 13.8292, 20.8324, 'tanah', 'Abéché|Adré (↔ El-Geneina Sudan)|Ati|Mongo|Faya-Largeau|Dataran Tinggi Ennedi (UNESCO)|Danau Ounianga (UNESCO)|Bardaï (Pegunungan Tibesti)']
    ])
  };

  var PENDUDUK_TD = { td_ndjamena: 12200000, td_abeche: 6800000 };
  var IBADAH_TD = { td_ndj_kota: ['Grande Mosquée Roi Fayçal N\'Djamena', 'Cathédrale Notre-Dame de la Paix N\'Djamena'] };

  var a = ['td_utama', P_TD, TD_DATA, null, IBADAH_TD, { luarNegeri: true, negara: 'td', penduduk: PENDUDUK_TD }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
})(typeof window !== 'undefined' ? window : this);
