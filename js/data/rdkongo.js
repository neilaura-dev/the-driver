/* rdkongo.js — Peta Wilayah Republik Demokratik Kongo LENGKAP (Kinshasa, Matadi/Kongo Central, Lubumbashi/Katanga, Goma–Bukavu Kivu, Kisangani & Mbandaka). */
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

  var P_BRT = 'Kongo Barat (Kinshasa–Matadi–Kikwit–Mbandaka)';
  var CD_BRT = {
    cd_kinshasa: bangun(P_BRT, 'Kinshasa (Ibu Kota RD Kongo) & Kongo Central (Matadi–Boma ↔ Angola/Rep. Kongo)', [
      ['cd_fih_kota', 'Kinshasa (Gombe–Matonge), Feri Brazzaville, Matadi & Boma', -4.4419, 15.2663, 'kota', 'Gombe Kinshasa|Matonge|Limete|Bandara N\'Djili|Pelabuhan Beach Ngobila (Feri ↔ Brazzaville)|Kikwit|Matadi Port (↔ Noqui Angola)|Boma|Muanda (Pantai Atlantik)']
    ])
  };

  var P_SEL = 'Katanga & Kasaï (Lubumbashi–Kolwezi–Kananga–Mbuji-Mayi ↔ Zambia/Angola)';
  var CD_SEL = {
    cd_lubumbashi: bangun(P_SEL, 'Haut-Katanga (Lubumbashi–Likasi–Kolwezi) & Kasaï (Mbuji-Mayi–Kananga)', [
      ['cd_fbm_kota', 'Lubumbashi, Likasi, Kolwezi, Kasumbalesa (↔ Zambia) & Mbuji-Mayi', -11.6876, 27.5026, 'mulus', 'Lubumbashi|Kasumbalesa Border (↔ Chililabombwe/Ndola Zambia)|Likasi|Kolwezi|Dilolo (↔ Angola)|Kalemie (Danau Tanganyika)|Mbuji-Mayi|Kananga']
    ])
  };

  var P_TMR = 'Kivu, Hutan Hujan & Sungai Kongo (Goma–Bukavu–Kisangani–Mbandaka ↔ Rwanda/Burundi/Uganda)';
  var CD_TMR = {
    cd_goma: bangun(P_TMR, 'Kivu Utara & Selatan (Goma–Virunga–Bukavu–Uvira ↔ Rwanda/Burundi)', [
      ['cd_gom_kota', 'Goma (Gunung Nyiragongo), Virunga, Bukavu & Uvira', -1.6585, 29.2205, 'gunung', 'Goma (↔ Gisenyi Rwanda)|Taman Nasional Virunga (UNESCO)|Gunung Berapi Nyiragongo|Beni|Kasindi (↔ Uganda)|Bukavu (↔ Rusizi Rwanda)|Kahuzi-Biega|Uvira (↔ Bujumbura Burundi)']
    ]),
    cd_kisangani: bangun(P_TMR, 'Tshopo (Kisangani), Ituri (Bunia) & Équateur (Mbandaka)', [
      ['cd_fki_kota', 'Kisangani (Air Terjun Boyoma), Bunia & Mbandaka', 0.5153, 25.1910, 'tanah', 'Kisangani (Sungai Kongo)|Air Terjun Boyoma|Bunia (Danau Albert)|Isiro|Gemena|Mbandaka (Khatulistiwa Sungai Kongo)|Salonga NP']
    ])
  };

  var PENDUDUK_CD = { cd_kinshasa: 26500000, cd_lubumbashi: 28500000, cd_goma: 24500000, cd_kisangani: 23500000 };
  var IBADAH_CD = {
    cd_fih_kota: ['Cathédrale Notre-Dame du Congo Kinshasa', 'Grande Mosquée de Kinshasa'],
    cd_fbm_kota: ['Cathédrale Saints-Pierre-et-Paul Lubumbashi']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_CD, { luarNegeri: true, negara: 'cd', penduduk: PENDUDUK_CD }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('cd_barat', P_BRT, CD_BRT);
  daftar('cd_selatan', P_SEL, CD_SEL);
  daftar('cd_timur', P_TMR, CD_TMR);
})(typeof window !== 'undefined' ? window : this);
