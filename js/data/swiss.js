/* swiss.js — Peta Wilayah Konfederasi Swiss (Schweiz / Suisse / Svizzera) LENGKAP 26/26 Kanton hingga level distrik & kota/komune (Gemeinde).
   Menghubungkan Jerman (Basel/Schaffhausen), Austria (St. Margrethen), Liechtenstein (Sargans), Italia (Chiasso/Simplon/Grand St. Bernard), dan Prancis (Geneva/Vallorbe). Zona waktu CET (UTC+1). */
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

  var SU = 'Swiss Utara & Timur: Zürich–Basel–St. Gallen (11 Kanton)';
  var CH_UTARA = {
    ch_zurich: bangun(SU, 'Zürich (Kota Zürich, Winterthur, Uster & Danau Zürich)', [
      ['ch_zrh_kota', 'Kota Zürich & Limmattal', 47.3769, 8.5417, 'kota', 'Altstadt Zürich|Bahnhofstrasse|Oerlikon|Kloten Airport|Mahmood Mosque|Dietikon|Schlieren|Thalwil|Horgen'],
      ['ch_zrh_winterthur', 'Winterthur, Uster & Zürcher Oberland', 47.4988, 8.7237, 'tol', 'Winterthur|Uster|Dübendorf|Wetzikon|Bülach|Meilen|Rüti|Wädenswil']
    ]),
    ch_aargau: bangun(SU, 'Aargau (Aarau, Baden, Brugg & Rheinfelden)', [
      ['ch_aag_kota', 'Aarau, Baden, Lenzburg & Rheinfelden', 47.3925, 8.0442, 'tol', 'Aarau|Baden|Wettingen|Brugg|Habsburg|Lenzburg|Wohlen|Zofingen|Rheinfelden (↔ Jerman)']
    ]),
    ch_basel_stadt: bangun(SU, 'Basel-Stadt (Basel, Riehen & Dreiländereck)', [
      ['ch_bs_kota', 'Basel, Riehen & Bettingen', 47.5596, 7.5886, 'kota', 'Grossbasel Münster|Kleinbasel|Dreiländereck (CH–DE–FR)|St. Alban|Riehen|Bettingen']
    ]),
    ch_basel_land: bangun(SU, 'Basel-Landschaft (Liestal, Pratteln & Arlesheim)', [
      ['ch_bl_kota', 'Liestal, Pratteln, Binningen & Sissach', 47.4840, 7.7347, 'tol', 'Liestal|Pratteln|Augusta Raurica|Muttenz|Allschwil|Binningen|Arlesheim|Reinach|Sissach']
    ]),
    ch_solothurn: bangun(SU, 'Solothurn (Solothurn, Olten & Grenchen)', [
      ['ch_sol_kota', 'Solothurn, Olten & Thal', 47.2088, 7.5323, 'tol', 'Solothurn Altstadt|Olten|Grenchen|Oensingen|Balsthal|Dornach|Zuchwil']
    ]),
    ch_schaffhausen: bangun(SU, 'Schaffhausen (Rhine Falls & Stein am Rhein)', [
      ['ch_sh_kota', 'Schaffhausen, Neuhausen & Stein am Rhein', 47.6959, 8.6380, 'bukit', 'Schaffhausen Munot|Neuhausen Rhine Falls|Stein am Rhein|Thayngen (↔ Jerman)|Hallau|Beringen (CH)']
    ]),
    ch_thurgau: bangun(SU, 'Thurgau (Frauenfeld, Kreuzlingen & Bodensee)', [
      ['ch_tg_kota', 'Frauenfeld, Kreuzlingen, Romanshorn & Arbon', 47.5536, 8.8989, 'mulus', 'Frauenfeld|Kreuzlingen (↔ Konstanz)|Romanshorn|Arbon|Weinfelden|Amriswil|Bischofszell|Steckborn']
    ]),
    ch_stgallen: bangun(SU, 'St. Gallen (St. Gallen, Rapperswil, Wil & Sargans)', [
      ['ch_sg_kota', 'St. Gallen, Rorschach & Rheintal', 47.4245, 9.3767, 'kota', 'St. Gallen Abbey (UNESCO)|Gossau|Wil|Rorschach|St. Margrethen (↔ Austria)|Altstätten|Buchs|Sargans (↔ Liechtenstein)|Rapperswil-Jona']
    ]),
    ch_appenzell_ar: bangun(SU, 'Appenzell Ausserrhoden (Herisau, Teufen & Heiden)', [
      ['ch_ar_kota', 'Herisau, Teufen, Urnäsch & Heiden', 47.3860, 9.2792, 'gunung', 'Herisau|Teufen|Speicher|Trogen|Heiden|Urnäsch|Gais|Bühler']
    ]),
    ch_appenzell_ai: bangun(SU, 'Appenzell Innerrhoden (Appenzell & Puncak Säntis)', [
      ['ch_ai_kota', 'Appenzell, Schwende & Säntis', 47.3312, 9.4098, 'gunung', 'Appenzell Village|Wasserauen|Seealpsee|Schwende|Rüte|Säntis|Gonten']
    ]),
    ch_glarus: bangun(SU, 'Glarus (Glarus, Klöntalersee, Näfels & Elm)', [
      ['ch_gl_kota', 'Glarus Nord, Mitte & Süd', 47.0406, 9.0680, 'gunung', 'Glarus|Klöntalersee|Näfels|Mollis|Schwanden|Braunwald|Linthal|Elm']
    ])
  };

  var ST = 'Swiss Tengah: Bern–Lucerne–Gotthard (8 Kanton)';
  var CH_TENGAH = {
    ch_bern: bangun(ST, 'Bern (Ibu Kota Federal, Thun, Biel & Berner Oberland)', [
      ['ch_be_kota', 'Kota Bern, Biel/Bienne & Emmental', 46.9480, 7.4474, 'kota', 'Bern Zytglogge (UNESCO)|Köniz|Ostermundigen|Biel/Bienne|Burgdorf|Langenthal|Lyss|Langnau'],
      ['ch_be_oberland', 'Berner Oberland (Thun, Interlaken, Grindelwald & Gstaad)', 46.6863, 7.8632, 'gunung', 'Thun|Spiez|Interlaken|Lauterbrunnen|Wengen|Mürren|Grindelwald|Jungfraujoch|Brienz|Meiringen|Gstaad|Adelboden']
    ]),
    ch_luzern: bangun(ST, 'Lucerne / Luzern (Kota Lucerne, Pilatus & Sempach)', [
      ['ch_lu_kota', 'Lucerne, Kriens, Emmen & Sursee', 47.0502, 8.3093, 'gunung', 'Lucerne Kapellbrücke|Kriens Mount Pilatus|Emmen (CH)|Ebikon|Horw|Weggis|Vitznau|Sursee|Willisau|Entlebuch']
    ]),
    ch_zug: bangun(ST, 'Zug (Kota Zug, Baar, Cham & Ägerisee)', [
      ['ch_zg_kota', 'Zug, Baar, Cham & Unterägeri', 47.1662, 8.5155, 'kota', 'Zug Altstadt|Baar|Cham|Steinhausen|Risch-Rotkreuz|Hünenberg|Unterägeri|Oberägeri']
    ]),
    ch_schwyz: bangun(ST, 'Schwyz (Schwyz, Einsiedeln, Brunnen & Rigi)', [
      ['ch_sz_kota', 'Schwyz, Einsiedeln, Arth-Goldau & Pfäffikon', 47.0207, 8.6541, 'gunung', 'Schwyz|Brunnen|Einsiedeln Abbey|Arth-Goldau|Mount Rigi|Küssnacht|Lachen|Pfäffikon SZ']
    ]),
    ch_uri: bangun(ST, 'Uri (Altdorf, Flüelen, Andermatt & Gotthard)', [
      ['ch_ur_kota', 'Altdorf, Erstfeld, Andermatt & Gotthard Pass', 46.8804, 8.6444, 'gunung', 'Altdorf|Flüelen|Schattdorf|Erstfeld|Amsteg|Göschenen|Andermatt|Gotthard Pass']
    ]),
    ch_obwalden: bangun(ST, 'Obwalden (Sarnen, Engelberg Titlis & Lungern)', [
      ['ch_ow_kota', 'Sarnen, Kerns, Lungern & Engelberg', 46.8961, 8.2457, 'gunung', 'Sarnen|Alpnach|Kerns|Sachseln|Giswil|Lungern|Engelberg Mount Titlis']
    ]),
    ch_nidwalden: bangun(ST, 'Nidwalden (Stans, Buochs, Beckenried & Stanserhorn)', [
      ['ch_nw_kota', 'Stans, Hergiswil, Buochs & Ennetbürgen', 46.9570, 8.3661, 'gunung', 'Stans|Stanserhorn|Hergiswil|Ennetbürgen Bürgenstock|Buochs|Beckenried|Wolfenschiessen']
    ]),
    ch_graubunden: bangun(ST, 'Graubünden / Grisons (Chur, Davos, St. Moritz, Arosa & Flims)', [
      ['ch_gr_kota', 'Chur, Davos, Arosa & Flims-Laax', 46.8508, 9.5320, 'gunung', 'Chur|Landquart|Flims|Laax|Arosa|Lenzerheide|Davos|Klosters|Disentis'],
      ['ch_gr_engadin', 'Engadin (St. Moritz, Pontresina, Scuol & Bernina)', 46.4908, 9.8355, 'gunung', 'St. Moritz|Pontresina|Samedan|Silvaplana|Zernez|Scuol|Poschiavo Bernina (↔ Italia)|Thusis']
    ])
  };

  var SB = 'Swiss Barat & Selatan: Geneva–Valais–Ticino (7 Kanton)';
  var CH_BARAT = {
    ch_geneve: bangun(SB, 'Geneva / Genève (Jet d\'Eau, PBB, Carouge & CERN)', [
      ['ch_ge_kota', 'Geneva, Carouge, Meyrin & Vernier', 46.2044, 6.1432, 'kota', 'Genève Vieille-Ville|Jet d\'Eau|PBB Palais des Nations|Petit-Saconnex Mosque|Carouge|Vernier|Meyrin CERN|Lancy|Versoix|Bardonnex (↔ Prancis)']
    ]),
    ch_vaud: bangun(SB, 'Vaud (Lausanne, Montreux, Vevey, Nyon & Yverdon)', [
      ['ch_vd_kota', 'Lausanne, Morges & Nyon (Côte Lémanique)', 46.5197, 6.6323, 'kota', 'Lausanne Ouchy|Renens|Morges|Nyon|Gland|Rolle|Yverdon-les-Bains|Vallorbe (↔ Prancis)'],
      ['ch_vd_riviera', 'Vevey, Montreux, Lavaux & Leysin', 46.4312, 6.9107, 'gunung', 'Vevey|Montreux|Château de Chillon|Cully Lavaux (UNESCO)|Aigle|Bex|Villars-sur-Ollon|Leysin']
    ]),
    ch_fribourg: bangun(SB, 'Fribourg (Fribourg, Bulle, Gruyères & Murten)', [
      ['ch_fr_kota', 'Fribourg, Bulle, Gruyères & Murten', 46.8065, 7.1620, 'bukit', 'Fribourg|Marly|Bulle|Gruyères Castle|Charmey|Romont|Murten/Morat|Estavayer-le-Lac']
    ]),
    ch_neuchatel: bangun(SB, 'Neuchâtel (Neuchâtel, La Chaux-de-Fonds & Le Locle)', [
      ['ch_ne_kota', 'Neuchâtel, La Chaux-de-Fonds & Val-de-Travers', 46.9900, 6.9293, 'bukit', 'Neuchâtel|Boudry|Marin-Epagnier|La Chaux-de-Fonds (UNESCO)|Le Locle (UNESCO)|Fleurier|Creux du Van']
    ]),
    ch_jura: bangun(SB, 'Jura (Delémont, Porrentruy & Saignelégier)', [
      ['ch_ju_kota', 'Delémont, Porrentruy & Franches-Montagnes', 47.3648, 7.3445, 'bukit', 'Delémont|Bassecourt|Porrentruy|St-Ursanne|Saignelégier|Courrendlin|Boncourt (↔ Prancis)']
    ]),
    ch_valais: bangun(SB, 'Valais / Wallis (Sion, Zermatt Matterhorn, Verbier & Brig)', [
      ['ch_vs_kota', 'Sion, Martigny, Sierre & Verbier (Bas-Valais)', 46.2331, 7.3606, 'gunung', 'Sion|Sierre|Crans-Montana|Martigny|Verbier|Monthey|Saint-Maurice|Grand-Saint-Bernard (↔ Italia)'],
      ['ch_vs_zermatt', 'Zermatt, Visp, Brig & Saas-Fee (Haut-Valais)', 46.0207, 7.7491, 'gunung', 'Zermatt Matterhorn|Täsch|Saas-Fee|Visp|Brig|Aletsch Arena|Leukerbad|Simplon Pass (↔ Italia)']
    ]),
    ch_ticino: bangun(SB, 'Ticino (Lugano, Bellinzona, Locarno & Chiasso ↔ Italia)', [
      ['ch_ti_kota', 'Lugano, Bellinzona, Locarno & Mendrisio', 46.0037, 8.9511, 'gunung', 'Lugano|Morcote|Bellinzona Three Castles (UNESCO)|Locarno|Ascona|Valle Verzasca|Mendrisio|Chiasso A2 (↔ Milano Italia)|Airolo']
    ])
  };

  var PENDUDUK_CH = {
    ch_zurich: 1605000, ch_bern: 1063000, ch_vaud: 845000, ch_aargau: 726000, ch_stgallen: 535000,
    ch_geneve: 524000, ch_luzern: 432000, ch_valais: 365000, ch_ticino: 357000, ch_fribourg: 341000,
    ch_basel_land: 298000, ch_thurgau: 295000, ch_solothurn: 286000, ch_graubunden: 204000, ch_basel_stadt: 200000,
    ch_neuchatel: 178000, ch_schwyz: 167000, ch_zug: 132000, ch_schaffhausen: 87000, ch_jura: 74000,
    ch_appenzell_ar: 56000, ch_nidwalden: 45000, ch_glarus: 42000, ch_obwalden: 39000, ch_uri: 37000, ch_appenzell_ai: 16500
  };
  var IBADAH_CH = {
    ch_zrh_kota: ['Mahmood Mosque Zürich', 'Grossmünster Zürich'],
    ch_zrh_winterthur: ['An\'Nur Moschee Winterthur', 'Stadtkirche Winterthur'],
    ch_aag_kota: ['Stadtkirche Aarau', 'Aarau Mosque'],
    ch_bs_kota: ['Basel Minster', 'Basler Muslim Kommission Mosque'],
    ch_bl_kota: ['Stadtkirche Liestal', 'Islamisches Zentrum Pratteln'],
    ch_sol_kota: ['St. Ursen Cathedral Solothurn', 'Olten Moschee'],
    ch_sh_kota: ['Münster Allerheiligen Schaffhausen'],
    ch_tg_kota: ['Stadtkirche Frauenfeld', 'Kreuzlingen Moschee'],
    ch_sg_kota: ['Abbey of Saint Gall (UNESCO)', 'St. Gallen Mosque'],
    ch_ar_kota: ['Evangelisch-reformierte Kirche Herisau'],
    ch_ai_kota: ['St. Mauritius Church Appenzell'],
    ch_gl_kota: ['Stadtkirche Glarus'],
    ch_be_kota: ['Haus der Religionen Bern', 'Berner Münster'],
    ch_be_oberland: ['Stadtkirche Thun', 'Schlosskirche Interlaken'],
    ch_lu_kota: ['Hofkirche St. Leodegar Lucerne', 'Lucerne Mosque'],
    ch_zg_kota: ['St. Oswald Church Zug'],
    ch_sz_kota: ['Einsiedeln Abbey', 'St. Martin Schwyz'],
    ch_ur_kota: ['St. Martin Church Altdorf'],
    ch_ow_kota: ['Engelberg Abbey', 'St. Peter & Paul Sarnen'],
    ch_nw_kota: ['St. Peter & Paul Church Stans'],
    ch_gr_kota: ['Cathedral of Saint Mary Chur', 'Chur Mosque'],
    ch_gr_engadin: ['St. Moritz Church'],
    ch_ge_kota: ['Geneva Mosque (Petit-Saconnex)', 'St. Pierre Cathedral Geneva'],
    ch_vd_kota: ['Lausanne Cathedral', 'Centre Islamique de Lausanne'],
    ch_vd_riviera: ['St. Martin Church Vevey'],
    ch_fr_kota: ['Cathedral of St. Nicholas Fribourg'],
    ch_ne_kota: ['Collégiale de Neuchâtel', 'Mosquée de Neuchâtel'],
    ch_ju_kota: ['Saint-Marcel Church Delémont'],
    ch_vs_kota: ['Valère Basilica Sion', 'Mosquée de Sion'],
    ch_vs_zermatt: ['St. Mauritius Church Zermatt'],
    ch_ti_kota: ['Cathedral of San Lorenzo Lugano', 'Lugano Islamic Centre']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_CH, { luarNegeri: true, negara: 'ch', penduduk: PENDUDUK_CH }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('ch_utara', 'Swiss Utara & Timur (11 Kanton)', CH_UTARA);
  daftar('ch_tengah', 'Swiss Tengah: Bern, Lucerne & Alpen (8 Kanton)', CH_TENGAH);
  daftar('ch_barat', 'Swiss Barat & Selatan: Geneva, Valais & Ticino (7 Kanton)', CH_BARAT);
})(typeof window !== 'undefined' ? window : this);
