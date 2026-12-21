/* belanda.js — Peta Wilayah Kerajaan Belanda (Nederland) LENGKAP 12/12 Provinsi hingga level gemeente/distrik & kota/desa.
   Menghubungkan Jerman (Venlo/Oldenzaal/Nieuweschans), Belgia (Antwerp/Maastricht), serta Feri Laut Utara Rotterdam/Hoek van Holland ↔ Inggris. Zona waktu CET (UTC+1). */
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

  var NB = 'Randstad & Belanda Barat (4 Provinsi)';
  var NL_BARAT = {
    nl_amsterdam: bangun(NB, 'North Holland / Noord-Holland (Amsterdam, Haarlem, Alkmaar & Texel)', [
      ['nl_ams_kota', 'Amsterdam (Pusat, Noord, Zuid & Schiphol)', 52.3676, 4.9041, 'kota', 'Dam Square|Jordaan|De Pijp|Amsterdam Noord|Blauwe Moskee|Zuidas|Amstelveen|Schiphol Airport|Diemen'],
      ['nl_ams_haarlem', 'Haarlem, Zaanstad & Hilversum (Het Gooi)', 52.3874, 4.6462, 'kota', 'Haarlem|Zandvoort Beach|Zaandam|Zaanse Schans|IJmuiden|Hilversum|Bussum|Naarden|Weesp'],
      ['nl_ams_alkmaar', 'Alkmaar, Volendam, Hoorn & Den Helder', 52.6324, 4.7534, 'pesisir', 'Alkmaar Cheese Market|Volendam|Edam|Marken|Purmerend|Hoorn|Enkhuizen|Den Helder|Schagen'],
      ['nl_ams_texel', 'Pulau Texel (Kepulauan Wadden)', 53.0544, 4.7977, 'pesisir', 'Den Burg|De Koog|Oudeschild|De Cocksdorp|Den Hoorn|Oosterend', 1]
    ]),
    nl_zuidholland: bangun(NB, 'South Holland / Zuid-Holland (Rotterdam, Den Haag, Leiden & Delft)', [
      ['nl_zh_kota', 'Rotterdam & Europoort (Pelabuhan Terbesar Eropa)', 51.9244, 4.4777, 'kota', 'Rotterdam Centraal|Erasmusbrug|Essalam Mosque|Europoort (↔ Hull UK)|Hoek van Holland (↔ Harwich)|Schiedam|Vlaardingen|Capelle'],
      ['nl_zh_denhaag', 'Den Haag (The Hague), Delft & Zoetermeer', 52.0705, 4.3007, 'kota', 'Binnenhof Den Haag|Scheveningen Beach|Rijswijk|Voorburg|Delft|Zoetermeer|Westland Naaldwijk'],
      ['nl_zh_leiden', 'Leiden, Gouda & Dordrecht (Kinderdijk)', 52.1601, 4.4970, 'mulus', 'Leiden|Katwijk aan Zee|Noordwijk|Alphen aan den Rijn|Gouda|Dordrecht|Kinderdijk (UNESCO)|Gorinchem']
    ]),
    nl_utrecht: bangun(NB, 'Utrecht (Kota Utrecht, Amersfoort & Utrechtse Heuvelrug)', [
      ['nl_utr_kota', 'Kota Utrecht & Nieuwegein', 52.0907, 5.1214, 'kota', 'Dom Tower Utrecht|Oudegracht|Leidsche Rijn|Nieuwegein|IJsselstein|Houten|Zeist|De Bilt'],
      ['nl_utr_amersfoort', 'Amersfoort, Veenendaal & Woerden', 52.1561, 5.3878, 'tol', 'Amersfoort|Soest|Baarn|Veenendaal|Rhenen|Wijk bij Duurstede|Woerden|Breukelen']
    ]),
    nl_zeeland: bangun(NB, 'Zeeland (Middelburg, Vlissingen, Goes & Zeeuws-Vlaanderen)', [
      ['nl_zee_kota', 'Walcheren & Schouwen (Middelburg & Vlissingen)', 51.4988, 3.6109, 'pesisir', 'Middelburg|Vlissingen|Veere|Domburg|Oosterscheldekering Delta Works|Zierikzee|Renesse'],
      ['nl_zee_terneuzen', 'Goes & Zeeuws-Vlaanderen (Perbatasan Belgia)', 51.3358, 3.8276, 'pesisir', 'Goes|Yerseke|Terneuzen (↔ Ghent Belgia)|Hulst|Sluis|Breskens|Cadzand']
    ])
  };

  var NT = 'Belanda Timur & Utara (6 Provinsi)';
  var NL_UTARA = {
    nl_flevoland: bangun(NT, 'Flevoland (Almere, Lelystad, Dronten & Urk)', [
      ['nl_fle_kota', 'Almere & Lelystad', 52.3508, 5.2647, 'tol', 'Almere Centrum|Almere Haven|Almere Buiten|Lelystad|Batavia Stad|Markerwaarddijk|Zeewolde'],
      ['nl_fle_noordoost', 'Emmeloord, Urk & Dronten', 52.7108, 5.7486, 'mulus', 'Emmeloord|Urk Fishing Village|Schokland (UNESCO)|Dronten|Biddinghuizen|Swifterbant']
    ]),
    nl_gelderland: bangun(NT, 'Gelderland (Arnhem, Nijmegen, Apeldoorn & Achterhoek)', [
      ['nl_gel_kota', 'Arnhem, Nijmegen & Perbatasan A12', 51.9851, 5.8987, 'kota', 'Arnhem|Velp|Oosterbeek|Nijmegen|Wijchen|Zevenaar A12 (↔ Oberhausen Jerman)|Tiel|Wageningen|Ede'],
      ['nl_gel_veluwe', 'Apeldoorn, Harderwijk & Hoge Veluwe', 52.2112, 5.9699, 'mulus', 'Apeldoorn Paleis Het Loo|Hoenderloo Hoge Veluwe|Barneveld|Harderwijk|Ermelo|Nunspeet|Elburg'],
      ['nl_gel_achterhoek', 'Zutphen, Doetinchem & Winterswijk (Achterhoek)', 52.1383, 6.2016, 'mulus', 'Zutphen|Doetinchem|Winterswijk|Groenlo|Lochem|Doesburg|Culemborg|Zaltbommel']
    ]),
    nl_overijssel: bangun(NT, 'Overijssel (Zwolle, Giethoorn, Deventer & Twente)', [
      ['nl_ove_kota', 'Zwolle, Kampen & Giethoorn (Kop van Overijssel)', 52.5168, 6.0830, 'mulus', 'Zwolle|Giethoorn Venesia Belanda|Steenwijk|Blokzijl|Kampen|Staphorst|Ommen|Hardenberg'],
      ['nl_ove_twente', 'Enschede, Hengelo, Almelo & Deventer', 52.2215, 6.8937, 'tol', 'Enschede|Hengelo|Almelo|Oldenzaal|De Lutte A1 (↔ Osnabrück Jerman)|Deventer|Rijssen|Ootmarsum']
    ]),
    nl_drenthe: bangun(NT, 'Drenthe (Assen, Emmen, Meppel & Hunebedden)', [
      ['nl_dre_kota', 'Assen, Emmen & Hoogeveen', 52.9925, 6.5649, 'mulus', 'Assen TT Circuit|Rolde|Borger Hunebedden|Emmen (NL)|Coevorden|Hoogeveen|Meppel|Beilen|Roden']
    ]),
    nl_friesland: bangun(NT, 'Friesland / Fryslân (Leeuwarden, Sneek, Harlingen & Wadden)', [
      ['nl_fri_kota', 'Leeuwarden, Harlingen & Afsluitdijk', 53.2012, 5.7999, 'pesisir', 'Leeuwarden|Franeker|Harlingen Port|Afsluitdijk|Dokkum|Bolsward|Stavoren'],
      ['nl_fri_eilanden', 'Kepulauan Wadden Friesland (Terschelling, Ameland, Vlieland & Schiermonnikoog)', 53.3970, 5.3490, 'pesisir', 'West-Terschelling (Terschelling)|Midsland (Terschelling)|Oost-Vlieland (Vlieland)|Nes (Ameland)|Ballum (Ameland)|Schiermonnikoog-dorp (Schiermonnikoog)', 1],
      ['nl_fri_zuid', 'Sneek, Heerenveen & Drachten', 53.0329, 5.6589, 'mulus', 'Sneek Waterpoort|Heerenveen|Drachten|Joure|Lemmer|Wolvega|Sloten|Workum']
    ]),
    nl_groningen: bangun(NT, 'Groningen (Kota Groningen, Eemshaven & Perbatasan Jerman)', [
      ['nl_gro_kota', 'Kota Groningen, Delfzijl & Bad Nieuweschans', 53.2194, 6.5665, 'kota', 'Groningen Martinitoren|Haren|Hoogezand|Delfzijl|Eemshaven|Appingedam|Winschoten|Veendam|Stadskanaal|Bad Nieuweschans A7 (↔ Bremen)']
    ])
  };

  var NS = 'Belanda Selatan (2 Provinsi)';
  var NL_SELATAN = {
    nl_brabant: bangun(NS, 'North Brabant / Noord-Brabant (Eindhoven, Breda, Tilburg & Den Bosch)', [
      ['nl_nbr_kota', 'Eindhoven & Helmond (Brainport)', 51.4416, 5.4697, 'kota', 'Eindhoven Philips|Veldhoven ASML|Best|Helmond|Valkenswaard|Nuenen|Geldrop|Deurne (NL)'],
      ['nl_nbr_breda', 'Breda, Tilburg & ’s-Hertogenbosch', 51.5719, 4.7683, 'tol', 'Breda|Hazeldonk A16 (↔ Antwerp Belgia)|Tilburg|Kaatsheuvel Efteling|’s-Hertogenbosch (Den Bosch)|Oss|Bergen op Zoom|Roosendaal|Baarle-Nassau']
    ]),
    nl_limburg: bangun(NS, 'Limburg (Maastricht, Venlo, Roermond & Vaals Drielandenpunt)', [
      ['nl_lim_kota', 'Maastricht, Heerlen & Zuid-Limburg', 50.8514, 5.6910, 'bukit', 'Maastricht Vrijthof|Valkenburg|Heerlen|Kerkrade|Sittard|Geleen|Vaals Drielandenpunt (↔ DE/BE)'],
      ['nl_lim_venlo', 'Venlo, Roermond & Noord-Limburg', 51.3704, 6.1724, 'tol', 'Venlo A67 (↔ Düsseldorf Jerman)|Roermond Designer Outlet|Weert|Venray|Thorn|Arcen|Gennep']
    ])
  };

  /* Populasi nyata Belanda (CBS 2024): ~17.950.000 jiwa di seluruh 12/12 provinsi */
  var PENDUDUK_NL = {
    nl_zuidholland: 3845000, nl_amsterdam: 2980000, nl_brabant: 2650000, nl_gelderland: 2150000,
    nl_utrecht: 1400000, nl_overijssel: 1188000, nl_limburg: 1132000, nl_friesland: 662000,
    nl_groningen: 602000, nl_drenthe: 506000, nl_flevoland: 454000, nl_zeeland: 393000
  };
  var IBADAH_NL = {
    nl_ams_kota: ['Blauwe Moskee Amsterdam', 'Fatih Moskee Amsterdam', 'Westerkerk Amsterdam'],
    nl_ams_haarlem: ['Grote Kerk Haarlem', 'Selimiye Moskee Zaandam'],
    nl_ams_alkmaar: ['Grote Kerk Alkmaar'],
    nl_ams_texel: ['De Burght Church Den Burg'],
    nl_zh_kota: ['Essalam Mosque Rotterdam', 'Laurenskerk Rotterdam'],
    nl_zh_denhaag: ['Masjid As-Soennah Den Haag', 'Grote Kerk Den Haag'],
    nl_zh_leiden: ['Pieterskerk Leiden', 'Sint-Janskerk Gouda'],
    nl_utr_kota: ['Ulu Moskee Utrecht', 'Domkerk Utrecht'],
    nl_utr_amersfoort: ['Onze Lieve Vrouwetoren Amersfoort'],
    nl_zee_kota: ['Lange Jan Middelburg'],
    nl_zee_terneuzen: ['Grote Kerk Goes'],
    nl_fle_kota: ['Omar Al-Farooq Moskee Almere'],
    nl_fle_noordoost: ['Kerkje aan de Zee Urk'],
    nl_gel_kota: ['St. Eusebius Arnhem', 'St. Stevenskerk Nijmegen'],
    nl_gel_veluwe: ['Grote Kerk Apeldoorn'],
    nl_gel_achterhoek: ['Walburgiskerk Zutphen'],
    nl_ove_kota: ['Peperbus Zwolle'],
    nl_ove_twente: ['Grote Kerk Enschede', 'Selimiye Moskee Deventer'],
    nl_dre_kota: ['Jozefkerk Assen'],
    nl_fri_kota: ['Oldehove / Grote Kerk Leeuwarden'],
    nl_fri_eilanden: ['Brandaris / St. Jan Terschelling'],
    nl_fri_zuid: ['Martinikerk Sneek'],
    nl_gro_kota: ['Martinitoren Groningen', 'Ulu Moskee Groningen'],
    nl_nbr_kota: ['Al-Fourqaan Moskee Eindhoven', 'St. Catherine\'s Church Eindhoven'],
    nl_nbr_breda: ['Grote Kerk Breda', 'St. John\'s Cathedral Den Bosch'],
    nl_lim_kota: ['Basilica of Saint Servatius Maastricht', 'Fatih Moskee Venlo'],
    nl_lim_venlo: ['Munsterkerk Roermond']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_NL, { luarNegeri: true, negara: 'nl', penduduk: PENDUDUK_NL }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('nl_barat', 'Belanda Barat: Randstad & Zeeland (4 Provinsi)', NL_BARAT);
  daftar('nl_utara', 'Belanda Timur & Utara (6 Provinsi)', NL_UTARA);
  daftar('nl_selatan', 'Belanda Selatan: Brabant & Limburg (2 Provinsi)', NL_SELATAN);
})(typeof window !== 'undefined' ? window : this);
