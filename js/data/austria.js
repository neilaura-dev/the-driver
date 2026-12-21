/* austria.js — Peta Wilayah Republik Austria (Österreich) LENGKAP 9/9 Negara Bagian (Bundesländer) hingga level Bezirk & kota/desa (Gemeinde).
   Menghubungkan Hungaria (Nickelsdorf), Slovakia (Kittsee), Ceko (Mikulov/Wullowitz), Jerman (Passau/Salzburg/Kufstein), Swiss, Liechtenstein, Italia (Brenner/Tarvisio), dan Slovenia (Karawanks/Spielfeld). Zona waktu CET (UTC+1). */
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

  var AT_P = 'Republik Austria (9/9 Bundesländer)';
  var AT_DATA = {
    at_wina: bangun(AT_P, 'Vienna / Wien (Ibu Kota · 23/23 Bezirke)', [
      ['at_vie_kota', 'Wien Dalam & Barat (Bezirke I–IX & XIII–XIX)', 48.2082, 16.3738, 'kota', 'Innere Stadt (I)|Leopoldstadt Prater (II)|Landstraße Belvedere (III)|Wieden (IV)|Margareten (V)|Mariahilf (VI)|Neubau (VII)|Josefstadt (VIII)|Alsergrund (IX)|Hietzing Schönbrunn (XIII)|Penzing (XIV)|Rudolfsheim-Fünfhaus (XV)|Ottakring (XVI)|Hernals (XVII)|Währing (XVIII)|Döbling Grinzing (XIX)'],
      ['at_vie_danube', 'Wien Selatan & Donau (Bezirke X–XII & XX–XXIII)', 48.2564, 16.4014, 'kota', 'Favoriten (X)|Simmering (XI)|Meidling (XII)|Brigittenau (XX)|Floridsdorf Islamic Centre (XXI)|Donaustadt UNO-City (XXII)|Liesing (XXIII)']
    ]),
    at_niederosterreich: bangun(AT_P, 'Lower Austria / Niederösterreich (St. Pölten, Wachau, Wiener Neustadt & Baden)', [
      ['at_noe_kota', 'St. Pölten, Krems Wachau & Melk', 48.2047, 15.6256, 'tol', 'St. Pölten|Krems an der Donau|Dürnstein Wachau (UNESCO)|Melk Abbey|Tulln|Amstetten|Zwettl|Horn'],
      ['at_noe_sued', 'Wiener Neustadt, Baden, Schwechat & Hainburg', 47.8151, 16.2465, 'tol', 'Wiener Neustadt|Baden bei Wien|Mödling|Schwechat Airport|Klosterneuburg|Bruck an der Leitha|Hainburg (↔ Bratislava)|Semmering']
    ]),
    at_burgenland: bangun(AT_P, 'Burgenland (Eisenstadt, Neusiedl, Oberwart & Nickelsdorf)', [
      ['at_bur_kota', 'Eisenstadt, Neusiedl am See & Oberwart', 47.8456, 16.5189, 'tol', 'Eisenstadt Esterházy|Rust|Neusiedl am See|Nickelsdorf A4 (↔ Hegyeshalom Hungaria)|Mattersburg|Oberpullendorf|Oberwart|Güssing']
    ]),
    at_steiermark: bangun(AT_P, 'Styria / Steiermark (Graz, Leoben, Schladming & Spielfeld)', [
      ['at_sty_kota', 'Graz, Leibnitz & Steiermark Selatan', 47.0707, 15.4395, 'kota', 'Graz Uhrturm|Eggenberg|Seiersberg|Leibnitz|Spielfeld A9 (↔ Maribor Slovenia)|Weiz|Feldbach|Hartberg|Bad Radkersburg'],
      ['at_sty_alpen', 'Leoben, Bruck an der Mur & Schladming', 47.3765, 15.0914, 'gunung', 'Leoben|Bruck an der Mur|Kapfenberg|Judenburg|Spielberg Red Bull Ring|Liezen|Schladming Dachstein|Bad Aussee|Mariazell']
    ]),
    at_karnten: bangun(AT_P, 'Carinthia / Kärnten (Klagenfurt, Villach, Wörthersee & Grossglockner)', [
      ['at_kar_kota', 'Klagenfurt, Villach & Spittal an der Drau', 46.6247, 14.3053, 'gunung', 'Klagenfurt Wörthersee|Velden|Pörtschach|Villach|Karawanks Tunnel (↔ Slovenia)|Arnoldstein (↔ Italia)|Spittal|Heiligenblut|Wolfsberg|St. Veit']
    ]),
    at_oberosterreich: bangun(AT_P, 'Upper Austria / Oberösterreich (Linz, Wels, Steyr & Hallstatt)', [
      ['at_ooe_kota', 'Linz, Wels, Steyr & Innviertel', 48.3069, 14.2858, 'kota', 'Linz Danube|Leonding|Traun|Wels|Steyr|Enns|Braunau|Ried im Innkreis|Schärding Suben (↔ Passau Jerman)'],
      ['at_ooe_salzkammergut', 'Salzkammergut (Hallstatt, Gmunden & Bad Ischl)', 47.5622, 13.6493, 'gunung', 'Hallstatt (UNESCO)|Obertraun|Bad Ischl|Gmunden Traunsee|St. Wolfgang|Attersee|Mondsee|Vöcklabruck']
    ]),
    at_salzburg: bangun(AT_P, 'Salzburg (Kota Salzburg, Zell am See, Bad Gastein & Saalbach)', [
      ['at_slz_kota', 'Salzburg & Flachgau/Tennengau', 47.8095, 13.0550, 'kota', 'Salzburg Altstadt (UNESCO)|Hohensalzburg|Hallein|Walserberg A1 (↔ Munich Jerman)|Seekirchen|St. Gilgen|Werfen'],
      ['at_slz_pinzgau', 'Zell am See, Kaprun, Saalbach & Bad Gastein', 47.3235, 12.7968, 'gunung', 'Zell am See|Kaprun Kitzsteinhorn|Saalbach-Hinterglemm|St. Johann im Pongau|Bad Gastein|Bischofshofen|Tamsweg']
    ]),
    at_tirol: bangun(AT_P, 'Tyrol / Tirol (Innsbruck, Kufstein, Kitzbühel, St. Anton & Lienz)', [
      ['at_tir_kota', 'Innsbruck, Hall in Tirol & Brenner', 47.2692, 11.4041, 'gunung', 'Innsbruck Golden Roof|Hall in Tirol|Wattens Swarovski|Seefeld|Telfs|Steinach|Brenner Pass A13 (↔ Italia)|Schwaz|Mayrhofen Zillertal'],
      ['at_tir_ost', 'Kufstein, Kitzbühel, St. Anton & Lienz', 47.5830, 12.1707, 'gunung', 'Kufstein (↔ Jerman)|Wörgl|Kitzbühel|St. Johann in Tirol|Imst|Sölden Ötztal|Landeck|St. Anton am Arlberg|Reutte|Lienz Osttirol']
    ]),
    at_vorarlberg: bangun(AT_P, 'Vorarlberg (Bregenz, Dornbirn, Feldkirch & Lech Arlberg)', [
      ['at_vor_kota', 'Bregenz, Dornbirn, Feldkirch & Bludenz', 47.5031, 9.7471, 'gunung', 'Bregenz Bodensee|Dornbirn|Lustenau|Hohenems|Feldkirch (↔ Liechtenstein)|Rankweil|Bludenz|Schruns Montafon|Lech am Arlberg|St. Margrethen (↔ Swiss)']
    ])
  };

  var PENDUDUK_AT = {
    at_wina: 2005000, at_niederosterreich: 1724000, at_oberosterreich: 1530000,
    at_steiermark: 1270000, at_tirol: 775000, at_karnten: 569000,
    at_salzburg: 571000, at_vorarlberg: 409000, at_burgenland: 301000
  };
  var IBADAH_AT = {
    at_vie_kota: ['Islamic Centre Vienna (Floridsdorf)', 'St. Stephen\'s Cathedral Vienna'],
    at_vie_danube: ['Vienna Islamic Centre (Donaustadt)'],
    at_noe_kota: ['St. Pölten Cathedral', 'Melk Abbey'],
    at_noe_sued: ['Wiener Neustadt Cathedral'],
    at_bur_kota: ['St. Martin\'s Cathedral Eisenstadt'],
    at_sty_kota: ['Islamisches Kulturzentrum Graz', 'Graz Cathedral'],
    at_sty_alpen: ['Basilica of Mariazell', 'Leoben Mosque'],
    at_kar_kota: ['Klagenfurt Cathedral', 'Villach Mosque'],
    at_ooe_kota: ['New Cathedral Linz (Mariendom)', 'Linz Islamic Centre'],
    at_ooe_salzkammergut: ['Parish Church Hallstatt'],
    at_slz_kota: ['Salzburg Cathedral', 'Al-Nour Moschee Salzburg'],
    at_slz_pinzgau: ['St. Hippolyt Church Zell am See'],
    at_tir_kota: ['Innsbruck Cathedral', 'Telfs Eyüp Sultan Moschee'],
    at_tir_ost: ['Kufstein Mosque', 'St. Andreas Kitzbühel'],
    at_vor_kota: ['St. Nikolaus Feldkirch', 'Dornbirn Mosque']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_AT, { luarNegeri: true, negara: 'at', penduduk: PENDUDUK_AT }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('at_austria', 'Austria (9/9 Bundesländer)', AT_DATA);
})(typeof window !== 'undefined' ? window : this);
