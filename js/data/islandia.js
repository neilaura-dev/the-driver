/* islandia.js — Peta Wilayah Islandia 100% (8 Landshlutar / Regions resmi) hingga level munisipalitas & kota/desa. */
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
  var P = 'Islandia (8 Landshlutar)';
  var DATA = {
    is_reykjavik: bangun(P, 'Höfuðborgarsvæðið (Reykjavik, Kópavogur, Hafnarfjörður & Mosfellsbær)', [
      ['is_rek_kota', 'Reykjavik, Kópavogur, Garðabær & Hafnarfjörður', 64.1466, -21.9426, 'kota', 'Miðborg Hallgrímskirkja|Harpa Harbour|Vesturbær|Laugardalur|Seltjarnarnes|Kópavogur|Garðabær|Hafnarfjörður|Mosfellsbær', 1]
    ]),
    is_sudurnes: bangun(P, 'Suðurnes / Reykjanes (Keflavík, Njarðvík, Grindavík & Blue Lagoon)', [
      ['is_sud_kota', 'Keflavík, Reykjanesbær, Sandgerði & Grindavík', 63.9981, -22.5620, 'pesisir', 'Keflavík Airport|Njarðvík|Garður|Sandgerði|Vogar|Blue Lagoon|Grindavík|Reykjanesviti', 1]
    ]),
    is_vesturland: bangun(P, 'Vesturland (Akranes, Borgarnes, Stykkishólmur & Snæfellsnes)', [
      ['is_ves_kota', 'Akranes, Borgarnes, Grundarfjörður & Stykkishólmur', 64.5383, -21.9206, 'gunung', 'Akranes|Borgarnes|Reykholt|Húsafell|Arnarstapi|Ólafsvík|Grundarfjörður Kirkjufell|Stykkishólmur|Búðardalur', 1]
    ]),
    is_vestfirdir: bangun(P, 'Vestfirðir / Westfjords (Ísafjörður, Bolungarvík, Patreksfjörður & Hólmavík)', [
      ['is_vf_kota', 'Ísafjörður, Bolungarvík, Þingeyri & Patreksfjörður', 66.0749, -23.1350, 'gunung', 'Ísafjörður|Bolungarvík|Suðureyri|Flateyri|Þingeyri|Dynjandi|Bíldudalur|Patreksfjörður|Látrabjarg|Hólmavík', 1]
    ]),
    is_nordurlandvestra: bangun(P, 'Norðurland vestra (Sauðárkrókur, Blönduós, Skagaströnd & Hvammstangi)', [
      ['is_nv_kota', 'Sauðárkrókur, Blönduós, Hvammstangi & Hofsós', 65.7461, -19.6394, 'gunung', 'Sauðárkrókur|Varmahlíð|Hofsós|Hólar|Skagaströnd|Blönduós|Hvammstangi|Laugarbakki', 1]
    ]),
    is_nordurlandeystra: bangun(P, 'Norðurland eystra (Akureyri, Dalvík, Siglufjörður, Húsavík & Mývatn)', [
      ['is_ne_kota', 'Akureyri, Siglufjörður, Húsavík & Mývatn', 65.6885, -18.1262, 'gunung', 'Akureyri|Dalvík|Ólafsfjörður|Siglufjörður|Goðafoss|Húsavík|Reykjahlíð Mývatn|Dettifoss|Ásbyrgi|Þórshöfn', 1]
    ]),
    is_austurland: bangun(P, 'Austurland (Egilsstaðir, Seyðisfjörður, Neskaupstaður & Höfn)', [
      ['is_aus_kota', 'Egilsstaðir, Seyðisfjörður, Fjarðabyggð & Höfn', 65.2669, -14.3948, 'gunung', 'Egilsstaðir|Seyðisfjörður Port (↔ Hirtshals Denmark)|Reyðarfjörður|Eskifjörður|Neskaupstaður|Fáskrúðsfjörður|Djúpivogur|Höfn Vatnajökull|Vopnafjörður', 1]
    ]),
    is_sudurland: bangun(P, 'Suðurland (Selfoss, Hveragerði, Þingvellir, Vík & Vestmannaeyjar)', [
      ['is_sl_kota', 'Selfoss, Hveragerði, Geysir, Hvolsvöllur & Vík', 63.9331, -21.0023, 'gunung', 'Selfoss|Hveragerði|Þorlákshöfn|Stokkseyri|Þingvellir (UNESCO)|Flúðir|Geysir & Gullfoss|Hella|Hvolsvöllur|Skógafoss|Vík í Mýrdal|Kirkjubæjarklaustur|Vestmannaeyjar', 1]
    ])
  };
  var IBADAH_IS = {
    is_rek_kota: ['Mosque of Reykjavik', 'Hallgrímskirkja Reykjavik'],
    is_sud_kota: ['Keflavíkurkirkja', 'Grindavíkurkirkja'],
    is_ves_kota: ['Akraneskirkja', 'Stykkishólmskirkja'],
    is_vf_kota: ['Ísafjarðarkirkja'],
    is_nv_kota: ['Sauðárkrókskirkja', 'Hólar Cathedral'],
    is_ne_kota: ['Akureyrarkirkja', 'Húsavíkurkirkja'],
    is_aus_kota: ['Egilsstaðakirkja', 'Seyðisfjarðarkirkja'],
    is_sl_kota: ['Selfosskirkja', 'Vík í Mýrdal Church']
  };
  var A_IS = ['is_islandia', 'Islandia', DATA, null, IBADAH_IS, { luarNegeri: true, negara: 'is', penduduk: { is_reykjavik: 247000, is_sudurnes: 31000, is_vesturland: 17500, is_vestfirdir: 7400, is_nordurlandvestra: 7400, is_nordurlandeystra: 31500, is_austurland: 11200, is_sudurland: 34000 } }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, A_IS);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(A_IS); }
})(typeof window !== 'undefined' ? window : this);
