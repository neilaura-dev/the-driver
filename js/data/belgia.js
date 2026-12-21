/* belgia.js — Peta Wilayah Kerajaan Belgia LENGKAP 11/11 Entitas Tingkat-1 hingga level arrondissement & kota/komune (Gemeente/Commune).
   Menghubungkan Belanda (Antwerp/Maastricht), Jerman (Aachen/Liège), Luksemburg (Arlon), dan Prancis (Lille/Mons). Zona waktu CET (UTC+1). */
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

  var BF = 'Brussels & Flanders Utara (6 Wilayah)';
  var BE_FLANDERS = {
    be_brussel: bangun(BF, 'Brussels-Capital Region (19/19 Komune Ibu Kota & Uni Eropa)', [
      ['be_bru_kota', 'Brussels City, Ixelles, Etterbeek & Saint-Gilles', 50.8503, 4.3517, 'kota', 'Grand Place|EU Quarter Etterbeek|Great Mosque Cinquantenaire|Ixelles|Saint-Gilles|Koekelberg|Saint-Josse-ten-Noode|Laeken Atomium'],
      ['be_bru_ring', 'Schaerbeek, Molenbeek, Anderlecht, Uccle & 8 Komune Lain', 50.8650, 4.3950, 'kota', 'Schaerbeek|Evere|Woluwe-Saint-Lambert|Woluwe-Saint-Pierre|Auderghem|Watermael-Boitsfort|Uccle|Forest|Anderlecht|Molenbeek-Saint-Jean|Jette|Ganshoren|Berchem-Sainte-Agathe']
    ]),
    be_antwerp: bangun(BF, 'Antwerp / Antwerpen (Antwerp, Mechelen & Turnhout)', [
      ['be_ant_kota', 'Antwerp, Port of Antwerp & Kempen', 51.2194, 4.4025, 'kota', 'Antwerp Centraal|Grote Markt|Port of Antwerp|Berchem|Deurne (BE)|Borgerhout|Boom|Lier'],
      ['be_ant_mechelen', 'Mechelen, Turnhout & Mol', 51.0259, 4.4776, 'tol', 'Mechelen|Willebroek|Turnhout|Geel|Herentals|Mol (BE)|Hoogstraten (↔ Breda Belanda)']
    ]),
    be_oostvlaanderen: bangun(BF, 'East Flanders (Ghent, Aalst, Sint-Niklaas & Oudenaarde)', [
      ['be_ovl_kota', 'Ghent, Aalst, Sint-Niklaas & Dendermonde', 51.0543, 3.7174, 'kota', 'Ghent Graslei & Gravensteen|Deinze|Eeklo|Sint-Niklaas|Lokeren|Dendermonde|Aalst|Geraardsbergen|Oudenaarde|Ronse']
    ]),
    be_westvlaanderen: bangun(BF, 'West Flanders (Bruges, Ostend, Kortrijk & Ypres)', [
      ['be_wvl_kota', 'Bruges, Zeebrugge, Knokke & Ostend (Pesisir)', 51.2093, 3.2247, 'pesisir', 'Bruges Belfry (UNESCO)|Zeebrugge Port|Knokke-Heist|Blankenberge|Ostend|Nieuwpoort|De Panne (↔ Dunkirk)'],
      ['be_wvl_kortrijk', 'Kortrijk, Roeselare & Ypres (Westhoek)', 50.8279, 3.2649, 'tol', 'Kortrijk (↔ Lille Prancis)|Roeselare|Ypres (Ieper)|Poperinge|Tielt|Torhout|Waregem']
    ]),
    be_vlaamsbrabant: bangun(BF, 'Flemish Brabant (Leuven, Zaventem, Vilvoorde & Halle)', [
      ['be_vbr_kota', 'Leuven, Zaventem, Tienen & Halle', 50.8798, 4.7005, 'tol', 'Leuven Old Market|Aarschot|Diest|Tienen|Zaventem Airport|Vilvoorde|Grimbergen|Tervuren|Halle']
    ]),
    be_limburg: bangun(BF, 'Limburg Belgia (Hasselt, Genk, Tongeren & Maasmechelen)', [
      ['be_lim_kota', 'Hasselt, Genk, Sint-Truiden & Maasmechelen', 50.9307, 5.3325, 'tol', 'Hasselt|Genk|Bokrijk|Beringen (BE)|Lommel|Sint-Truiden|Tongeren|Bilzen|Maasmechelen (↔ Maastricht Belanda)']
    ])
  };

  var BW = 'Wallonia Selatan (5 Provinsi)';
  var BE_WALLONIA = {
    be_waalsbrabant: bangun(BW, 'Walloon Brabant (Wavre, Waterloo, Nivelles & Louvain-la-Neuve)', [
      ['be_wbr_kota', 'Waterloo, Wavre, Ottignies & Nivelles', 50.7158, 4.3983, 'tol', 'Waterloo Lion\'s Mound|Braine-l\'Alleud|Nivelles|Wavre|Ottignies-Louvain-la-Neuve|Tubize|Jodoigne']
    ]),
    be_hainaut: bangun(BW, 'Hainaut (Mons, Charleroi, Tournai & La Louvière)', [
      ['be_hai_kota', 'Mons, Charleroi, Tournai & Binche', 50.4542, 3.9567, 'tol', 'Mons Grand-Place|Hensies E19 (↔ Prancis)|Charleroi|La Louvière|Binche|Tournai Cathedral (UNESCO)|Mouscron|Ath|Soignies|Chimay']
    ]),
    be_namur: bangun(BW, 'Namur (Namur, Dinant, Ciney & Rochefort)', [
      ['be_nam_kota', 'Namur, Dinant & Lembah Meuse', 50.4674, 4.8720, 'bukit', 'Namur Citadel|Andenne|Gembloux|Sambreville|Dinant|Ciney|Rochefort|Han-sur-Lesse|Philippeville|Couvin']
    ]),
    be_liege: bangun(BW, 'Liège (Liège, Verviers, Spa-Francorchamps & Eupen)', [
      ['be_lie_kota', 'Liège, Seraing, Huy & Waremme', 50.6326, 5.5797, 'kota', 'Liège Guillemins|Seraing|Herstal|Ans|Visé|Huy|Waremme'],
      ['be_lie_ardennes', 'Verviers, Spa, Malmedy & Eupen (↔ Aachen Jerman)', 50.5910, 5.8624, 'gunung', 'Verviers|Spa-Francorchamps F1|Stavelot|Malmedy|Eupen|Eynatten E40 (↔ Aachen Jerman)|Sankt Vith']
    ]),
    be_luxembourg: bangun(BW, 'Luxembourg Belgia (Arlon, Bastogne, Bouillon & Durbuy)', [
      ['be_lux_kota', 'Arlon, Bastogne, Marche & Bouillon (Ardennes)', 49.6833, 5.8167, 'gunung', 'Arlon E411 (↔ Luksemburg)|Virton|Bastogne|Marche-en-Famenne|Durbuy|La Roche-en-Ardenne|Libramont|Bouillon Castle']
    ])
  };

  /* Populasi nyata Belgia (Statbel 2024): ~11.825.000 jiwa di seluruh 11/11 wilayah */
  var PENDUDUK_BE = {
    be_antwerp: 1926000, be_oostvlaanderen: 1572000, be_hainaut: 1361000, be_brussel: 1250000,
    be_westvlaanderen: 1226000, be_vlaamsbrabant: 1197000, be_liege: 1122000, be_limburg: 901000,
    be_namur: 505000, be_waalsbrabant: 415000, be_luxembourg: 296000
  };
  var IBADAH_BE = {
    be_bru_kota: ['Great Mosque of Brussels', 'Cathedral of St. Michael and St. Gudula'],
    be_bru_ring: ['Basilica of the Sacred Heart (Koekelberg)', 'Al-Khalil Mosque Molenbeek'],
    be_ant_kota: ['Moskee Al-Iman Antwerpen', 'Cathedral of Our Lady Antwerp'],
    be_ant_mechelen: ['St. Rumbold\'s Cathedral Mechelen'],
    be_ovl_kota: ['St. Bavo\'s Cathedral Ghent', 'Fatih Mosque Ghent'],
    be_wvl_kota: ['Basilica of the Holy Blood Bruges'],
    be_wvl_kortrijk: ['St. Martin\'s Church Kortrijk', 'Menin Gate Ypres'],
    be_vbr_kota: ['St. Peter\'s Church Leuven'],
    be_lim_kota: ['St. Quentin Cathedral Hasselt', 'Fatih Mosque Genk'],
    be_wbr_kota: ['Collégiale Sainte-Gertrude Nivelles'],
    be_hai_kota: ['Tournai Cathedral (UNESCO)', 'St. Waltrude Mons'],
    be_nam_kota: ['St. Aubin\'s Cathedral Namur'],
    be_lie_kota: ['Grande Mosquée de Liège', 'St. Paul\'s Cathedral Liège'],
    be_lie_ardennes: ['St. Remacle Spa'],
    be_lux_kota: ['St. Martin\'s Church Arlon']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_BE, { luarNegeri: true, negara: 'be', penduduk: PENDUDUK_BE }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('be_flanders', 'Brussels & Flanders Utara (6 Wilayah)', BE_FLANDERS);
  daftar('be_wallonia', 'Wallonia Selatan (5 Provinsi)', BE_WALLONIA);
})(typeof window !== 'undefined' ? window : this);
