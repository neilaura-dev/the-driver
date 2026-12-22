/* denmark.js — Peta Wilayah Denmark 100% (5 Regioner resmi) hingga level distrik/kommune & kota/desa. */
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
  var P = 'Denmark (5 Regioner)';
  var DATA = {
    dk_kopenhagen: bangun(P, 'Region Hovedstaden (Copenhagen, Nordsjælland & Bornholm)', [
      ['dk_cph_kota', 'Copenhagen, Frederiksberg & Amager', 55.6761, 12.5683, 'kota', 'Indre By Nyhavn|Vesterbro|Nørrebro|Østerbro|Frederiksberg|Amager Kastrup Airport|Øresund Bridge (↔ Malmö Swedia)|Gentofte|Lyngby', 0],
      ['dk_cph_nord', 'Nordsjælland (Helsingør, Hillerød & Frederikssund)', 56.0361, 12.6136, 'pesisir', 'Helsingør Kronborg (↔ Helsingborg Swedia)|Hillerød|Hørsholm|Birkerød|Frederikssund|Helsinge|Gilleleje|Hundested', 0],
      ['dk_cph_bornholm', 'Pulau Bornholm (Rønne, Nexø & Gudhjem)', 55.1037, 14.7066, 'pesisir', 'Rønne Port|Allinge-Sandvig|Gudhjem|Svaneke|Nexø|Aakirkeby|Hasle', 1]
    ]),
    dk_sjaelland: bangun(P, 'Region Sjælland (Roskilde, Køge, Slagelse, Næstved & Lolland-Falster)', [
      ['dk_sjl_kota', 'Roskilde, Køge, Holbæk & Kalundborg', 55.6415, 12.0803, 'mulus', 'Roskilde Cathedral|Greve|Køge|Ringsted|Sorø|Holbæk|Kalundborg|Nykøbing Sjælland', 0],
      ['dk_sjl_lolland', 'Slagelse, Næstved, Vordingborg & Lolland-Falster', 55.2299, 11.7609, 'pesisir', 'Slagelse|Korsør|Næstved|Vordingborg|Stege Møn|Nykøbing Falster|Maribo|Nakskov|Rødbyhavn (Feri ↔ Puttgarden Jerman)', 0]
    ]),
    dk_syddanmark: bangun(P, 'Region Syddanmark (Funen/Odense, Esbjerg, Kolding & Sønderjylland)', [
      ['dk_syd_kota', 'Funen / Fyn (Odense, Svendborg & Nyborg)', 55.4038, 10.4024, 'mulus', 'Odense|Nyborg Storebælt Bridge|Kerteminde|Svendborg|Faaborg|Assens|Middelfart|Bogense|Ærøskøbing', 0],
      ['dk_syd_jylland', 'Esbjerg, Kolding, Vejle, Sønderborg & Padborg', 55.4765, 8.4594, 'pesisir', 'Esbjerg Port|Ribe|Billund Legoland|Kolding|Fredericia|Vejle|Haderslev|Aabenraa|Sønderborg|Tønder|Padborg E45 (↔ Flensburg Jerman)', 0]
    ]),
    dk_midtjylland: bangun(P, 'Region Midtjylland (Aarhus, Randers, Horsens, Silkeborg & Herning)', [
      ['dk_mid_kota', 'Aarhus, Randers, Horsens & Djursland', 56.1629, 10.2039, 'kota', 'Aarhus Centrum|ARoS & Docklands|Skanderborg|Horsens|Odder|Randers|Grenaa (Feri ↔ Halmstad)|Ebeltoft|Samsø', 0],
      ['dk_mid_vest', 'Silkeborg, Viborg, Herning & Holstebro', 56.1697, 9.5451, 'mulus', 'Silkeborg|Viborg|Skive|Herning|Ikast|Holstebro|Struer|Ringkøbing|Lemvig', 0]
    ]),
    dk_nordjylland: bangun(P, 'Region Nordjylland (Aalborg, Hjørring, Frederikshavn, Thisted & Skagen)', [
      ['dk_nor_kota', 'Aalborg, Brønderslev, Hobro & Thisted', 57.0488, 9.9217, 'pesisir', 'Aalborg Limfjord|Nørresundby|Støvring|Hobro|Aars|Løgstør|Brønderslev|Thisted|Nykøbing Mors|Hansted', 0],
      ['dk_nor_skagen', 'Hjørring, Hirtshals, Frederikshavn & Skagen', 57.4411, 9.9823, 'pesisir', 'Hjørring|Hirtshals Port (Feri ↔ Norwegia/Islandia)|Løkken|Frederikshavn (Feri ↔ Gothenburg/Oslo)|Sæby|Skagen Grenen|Læsø', 0]
    ])
  };
  var IBADAH_DK = {
    dk_cph_kota: ['Nusrat Djahan Mosque', 'Hamad Bin Khalifa Civilisation Center', 'Copenhagen Cathedral'],
    dk_cph_nord: ['St. Olaf\'s Church Helsingør', 'Frederiksborg Castle Chapel'],
    dk_cph_bornholm: ['St. Nicholas Church Rønne', 'Østerlars Round Church'],
    dk_sjl_kota: ['Roskilde Cathedral (UNESCO)', 'St. John\'s Church Køge'],
    dk_sjl_lolland: ['St. Peter\'s Church Næstved', 'Maribo Cathedral'],
    dk_syd_kota: ['St. Canute\'s Cathedral Odense', 'Our Lady\'s Church Svendborg'],
    dk_syd_jylland: ['Ribe Cathedral', 'Our Saviour\'s Church Esbjerg'],
    dk_mid_kota: ['Aarhus Cathedral', 'Fredens Moské Aarhus'],
    dk_mid_vest: ['Viborg Cathedral', 'Silkeborg Church'],
    dk_nor_kota: ['Budolfi Cathedral Aalborg', 'Thisted Church'],
    dk_nor_skagen: ['St. Catherine\'s Church Hjørring', 'Skagen Church']
  };
  var A_DK = ['dk_denmark', 'Denmark', DATA, null, IBADAH_DK, { luarNegeri: true, negara: 'dk', penduduk: { dk_kopenhagen: 1910000, dk_sjaelland: 850000, dk_syddanmark: 1240000, dk_midtjylland: 1365000, dk_nordjylland: 595000 } }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, A_DK);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(A_DK); }
})(typeof window !== 'undefined' ? window : this);
