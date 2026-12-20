/* jerman.js — Peta Republik Federal Jerman (Deutschland) SUPER DETIL:
   16/16 Negara Bagian (Bundesländer) · 71 Kota/Pulau Hub Travel · 118 Distrik (Bezirk/Kreis/Stadtteil) · 1.062 Kota/Desa/Landmark asli.
   Setiap koordinat (lat, lon) akurat dunia nyata agar jarak, waktu tempuh, dan batas kecepatan (Autobahn / Bundesstraße / Alpen / Feri) 100% realistis.
   Menghubungkan Denmark, Polandia, Ceko, Austria, Swiss, Prancis, Luksemburg, Belgia, Belanda, Swedia, Norwegia & Lituania. Zona waktu CET/CEST (UTC+1/+2). */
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

  /* =====================================================================
     1. JERMAN UTARA & LAUT BALTIK/UTARA (Berlin, Brandenburg, MV, SH, Hamburg, Bremen)
     ===================================================================== */
  var JU = 'Jerman Utara & Laut Baltik/Utara (6 Bundesländer)';
  var DE_UTARA = {
    /* 1. BERLIN (12 Bezirke lengkap) */
    de_berlin: bangun(JU, 'Berlin (Ibu Kota · 12 Bezirke Lengkap)', [
      ['de_ber_kota', 'Mitte (Pusat Pemerintahan & Alexanderplatz)', 52.5200, 13.4050, 'kota', 'Mitte|Brandenburg Gate|Reichstag|Alexanderplatz|Museumsinsel|Tiergarten|Moabit|Wedding|Gesundbrunnen|Hansaviertel'],
      ['de_ber_charlottenburg', 'Charlottenburg-Wilmersdorf', 52.5075, 13.2849, 'kota', 'Charlottenburg|Schloss Charlottenburg|Wilmersdorf|Kurfürstendamm|Grunewald|Westend|Halensee|Schmargendorf|Olympiastadion'],
      ['de_ber_kreuzberg', 'Friedrichshain-Kreuzberg', 52.4986, 13.4033, 'kota', 'Kreuzberg|Friedrichshain|Oberbaumbrücke|East Side Gallery|Bergmannkiez|Boxhagener Platz|Checkpoint Charlie|Görlitzer Park'],
      ['de_ber_neukolln', 'Neukölln', 52.4812, 13.4351, 'kota', 'Neukölln|Şehitlik Mosque|Britz|Buckow|Rudow|Gropiusstadt|Rixdorf|Körnerpark'],
      ['de_ber_tempelhof', 'Tempelhof-Schöneberg', 52.4660, 13.3850, 'kota', 'Tempelhofer Feld|Schöneberg|Friedenau|Mariendorf|Marienfelde|Lichtenrade|Rathaus Schöneberg'],
      ['de_ber_pankow', 'Pankow & Prenzlauer Berg', 52.5693, 13.4017, 'kota', 'Prenzlauer Berg|Mauerpark|Pankow|Weißensee|Niederschönhausen|Buch|Karow|Blankenburg|Rosenthal'],
      ['de_ber_reinickendorf', 'Reinickendorf & Tegel', 52.5877, 13.3260, 'mulus', 'Reinickendorf|Tegel|Tegeler See|Wittenau|Frohnau|Hermsdorf|Heiligensee|Waidmannslust'],
      ['de_ber_spandau', 'Spandau & Havel', 52.5358, 13.2003, 'mulus', 'Spandau Altstadt|Zitadelle Spandau|Kladow|Gatow|Staaken|Haselhorst|Siemensstadt|Hakenfelde'],
      ['de_ber_steglitz', 'Steglitz-Zehlendorf & Wannsee', 52.4342, 13.2584, 'mulus', 'Steglitz|Zehlendorf|Dahlem|Lichterfelde|Lankwitz|Wannsee|Nikolassee|Schlachtensee'],
      ['de_ber_treptow', 'Treptow-Köpenick & Müggelsee', 52.4457, 13.5754, 'mulus', 'Köpenick|Alt-Treptow|Treptower Park|Adlershof|Müggelsee|Friedrichshagen|Grünau|Rahnsdorf|Schöneweide'],
      ['de_ber_lichtenberg', 'Lichtenberg & Marzahn-Hellersdorf', 52.5150, 13.4970, 'kota', 'Lichtenberg|Karlshorst|Rummelsburg|Hohenschönhausen|Marzahn|Gärten der Welt|Hellersdorf|Biesdorf|Kaulsdorf']
    ]),

    /* 2. BRANDENBURG (5 Hub Travel lengkap) */
    de_brandenburg: bangun(JU, 'Potsdam & Havelland (Ibu Kota Brandenburg)', [
      ['de_bra_kota', 'Potsdam (Altstadt & Sanssouci)', 52.3906, 13.0645, 'kota', 'Potsdam Altstadt|Schloss Sanssouci|Neues Palais|Babelsberg|Bornstedt|Sacrow|Fahrland|Golm|Cecilienhof'],
      ['de_bra_havel', 'Brandenburg an der Havel & Werder', 52.4125, 12.5316, 'mulus', 'Brandenburg a.d. Havel|Werder (Havel)|Beelitz|Teltow|Kleinmachnow|Stahnsdorf|Rathenow|Premnitz'],
      ['de_bra_ber_sued', 'Flughafen BER, Schönefeld & Königs Wusterhausen', 52.3667, 13.5033, 'tol', 'Berlin Brandenburg Airport (BER)|Schönefeld|Königs Wusterhausen|Wildau|Zeuthen|Ludwigsfelde|Blankenfelde-Mahlow|Zossen']
    ]),
    de_frankfurt_oder: bangun(JU, 'Frankfurt (Oder) & Oder-Spree (↔ Polandia)', [
      ['de_ffo_kota', 'Frankfurt (Oder) & Perbatasan Świecko', 52.3471, 14.5506, 'tol', 'Frankfurt (Oder) Zentrum|Stadtbrücke (↔ Słubice Polandia)|Świecko A12 Border|Booßen|Rosengarten|Güldendorf'],
      ['de_ffo_spree', 'Eisenhüttenstadt, Fürstenwalde & Erkner', 52.1489, 14.6610, 'mulus', 'Eisenhüttenstadt|Fürstenwalde (Spree)|Erkner|Tesla Gigafactory Grünheide|Strausberg|Beeskow|Storkow|Bad Saarow']
    ]),
    de_cottbus: bangun(JU, 'Cottbus & Spreewald (Niederlausitz)', [
      ['de_cot_kota', 'Cottbus (Pusat Lausitz)', 51.7563, 14.3329, 'kota', 'Cottbus Altmarkt|Branitzer Park|Sandow|Sachsendorf|Peitz|Guben|Forst (Lausitz)|Spremberg'],
      ['de_cot_spreewald', 'Spreewald (Lübbenau, Lübben & Burg)', 51.8669, 13.9636, 'mulus', 'Lübbenau/Spreewald|Lehde|Lübben (Spreewald)|Burg (Spreewald)|Vetschau|Calau|Luckau'],
      ['de_cot_seenland', 'Lausitzer Seenland & Elbe-Elster', 51.5194, 14.0044, 'mulus', 'Senftenberg|Geierswalder See|Lauchhammer|Finsterwalde|Herzberg (Elster)|Elsterwerda|Bad Liebenwerda']
    ]),
    de_eberswalde: bangun(JU, 'Eberswalde, Barnim & Uckermark', [
      ['de_ebe_kota', 'Eberswalde, Bernau & Chorin', 52.8331, 13.8165, 'mulus', 'Eberswalde|Kloster Chorin|Bernau bei Berlin|Wandlitz|Werneuchen|Biesenthal|Bad Freienwalde'],
      ['de_ebe_uckermark', 'Prenzlau, Schwedt & Angermünde', 53.3177, 13.8632, 'mulus', 'Prenzlau|Schwedt/Oder|Nationalpark Unteres Odertal|Angermünde|Templin|Lychen|Boitzenburg']
    ]),
    de_neuruppin: bangun(JU, 'Neuruppin, Oranienburg & Prignitz', [
      ['de_nrp_kota', 'Neuruppin, Oranienburg & Rheinsberg', 52.9222, 12.8000, 'mulus', 'Neuruppin|Ruppiner See|Oranienburg|Sachsenhausen|Falkensee|Nauen|Hennigsdorf|Rheinsberg|Zehdenick'],
      ['de_nrp_prignitz', 'Wittstock, Perleberg & Wittenberge', 53.1620, 12.4875, 'mulus', 'Wittstock/Dosse|Pritzwalk|Perleberg|Wittenberge (Elbe)|Kyritz|Karstädt|Bad Wilsnack']
    ]),

    /* 3. MECKLENBURG-VORPOMMERN (5 Hub Travel lengkap) */
    de_mecklenburg: bangun(JU, 'Rostock & Warnemünde (Pelabuhan Laut Baltik)', [
      ['de_mvu_kota', 'Rostock & Warnemünde', 54.0924, 12.0991, 'pesisir', 'Rostock Altstadt|Warnemünde|Rostock Überseehafen (↔ Gedser/Trelleborg)|Kröpeliner Tor|Lütten Klein|Bentwisch|Graal-Müritz'],
      ['de_mvu_bad', 'Bad Doberan, Kühlungsborn & Güstrow', 54.1069, 11.9036, 'pesisir', 'Bad Doberan|Heiligendamm|Kühlungsborn|Rerik|Güstrow|Bützow|Teterow|Fischland-Darß-Zingst']
    ]),
    de_schwerin: bangun(JU, 'Schwerin & Wismar (Westmecklenburg)', [
      ['de_swr_kota', 'Schwerin (Ibu Kota MV)', 53.6355, 11.4012, 'kota', 'Schwerin Castle|Altstadt Schwerin|Schelfstadt|Lankow|Schweriner See|Sternberg|Crivitz'],
      ['de_swr_wismar', 'Wismar, Poel & Ludwigslust', 53.8925, 11.4650, 'pesisir', 'Wismar (UNESCO)|Insel Poel|Boltenhagen|Grevesmühlen|Gadebusch|Boizenburg (Elbe)|Ludwigslust|Parchim']
    ]),
    de_rugen: bangun(JU, 'Pulau Rügen & Stralsund (Tebing Kapur UNESCO)', [
      ['de_rug_kota', 'Stralsund (Gerbang Pulau Rügen)', 54.3091, 13.0818, 'pesisir', 'Stralsund Altstadt (UNESCO)|Ozeaneum|Rügenbrücke|Barth|Ribnitz-Damgarten|Grimmen'],
      ['de_rug_pulau', 'Pulau Rügen (Binz, Sassnitz & Kap Arkona)', 54.4167, 13.4333, 'pesisir', 'Bergen auf Rügen|Ostseebad Binz|Sassnitz Ferry Port|Nationalpark Jasmund (Königsstuhl)|Kap Arkona|Sellin|Göhren|Putbus|Hiddensee', 1]
    ]),
    de_usedom: bangun(JU, 'Pulau Usedom & Greifswald (Vorpommern)', [
      ['de_use_greif', 'Greifswald & Wolgast', 54.0865, 13.3923, 'pesisir', 'Greifswald Altstadt|Wieck|Lubmin|Wolgast|Anklam|Peenemünde'],
      ['de_use_pulau', 'Pulau Usedom (Heringsdorf, Ahlbeck & Zinnowitz)', 53.9560, 14.1670, 'pesisir', 'Heringsdorf|Ahlbeck (↔ Świnoujście Polandia)|Bansin|Zinnowitz|Koserow|Usedom Stadt|Trassenheide', 1]
    ]),
    de_neubrandenburg: bangun(JU, 'Neubrandenburg & Danau Müritz (Seenplatte)', [
      ['de_nbr_kota', 'Neubrandenburg, Waren (Müritz) & Neustrelitz', 53.5569, 13.2610, 'mulus', 'Neubrandenburg|Tollensesee|Waren (Müritz)|Müritz Nationalpark|Röbel|Malchow|Neustrelitz|Pasewalk|Torgelow|Ueckermünde']
    ]),

    /* 4. SCHLESWIG-HOLSTEIN (5 Hub Travel lengkap) */
    de_schleswig: bangun(JU, 'Kiel & Terusan Kiel (Ibu Kota Schleswig-Holstein)', [
      ['de_sh_kota', 'Kiel (Pelabuhan Nordik & Holtenau)', 54.3233, 10.1228, 'pesisir', 'Kiel Zentrum|Kieler Förde|Ostseekai (↔ Oslo/Gothenburg)|Kiel Canal Holtenau|Laboe|Schilksee|Eckernförde'],
      ['de_sh_ploen', 'Rendsburg, Plön & Neumünster', 54.1782, 9.6644, 'mulus', 'Rendsburg Hochbrücke|Neumünster|Plön|Preetz|Bordesholm|Nortorf|Lütjenburg|Hohwacht']
    ]),
    de_luebeck: bangun(JU, 'Lübeck, Travemünde & Pulau Fehmarn', [
      ['de_lue_kota', 'Lübeck (Kota Hanseatik UNESCO)', 53.8655, 10.6866, 'kota', 'Holstentor|Lübeck Altstadt|Travemünde Skandinavienkai|Timmendorfer Strand|Scharbeutz|Bad Schwartau|Ratzeburg|Bad Segeberg'],
      ['de_lue_fehmarn', 'Ostholstein & Pulau Fehmarn (↔ Denmark)', 54.4368, 11.1966, 'pesisir', 'Eutin|Neustadt in Holstein|Grömitz|Oldenburg in Holstein|Heiligenhafen|Fehmarnsundbrücke|Burg auf Fehmarn|Puttgarden Port (↔ Rødbyhavn)', 1]
    ]),
    de_flensburg: bangun(JU, 'Flensburg & Schleswig (Perbatasan Denmark A7)', [
      ['de_fle_kota', 'Flensburg & Pos Padborg/Harrislee', 54.7937, 9.4469, 'pesisir', 'Flensburg Altstadt|Flensburg Hafen|Harrislee A7 (↔ Padborg Denmark)|Glücksburg|Kappeln|Schleswig (Haithabu)|Tarp']
    ]),
    de_husum: bangun(JU, 'Husum, Heide & Dithmarschen (Pesisir Laut Utara)', [
      ['de_hus_kota', 'Husum, St. Peter-Ording & Heide', 54.4856, 9.0513, 'pesisir', 'Husum|St. Peter-Ording|Tönning|Friedrichstadt|Niebüll (Autozug Sylt)|Bredstedt|Heide|Büsum|Brunsbüttel (Kiel Canal West)|Itzehoe|Elmshorn|Pinneberg']
    ]),
    de_sylt: bangun(JU, 'Pulau Sylt, Föhr, Amrum & Helgoland (Frisia Utara)', [
      ['de_syl_kota', 'Pulau Sylt (Westerland, Kampen & List)', 54.9079, 8.3097, 'pesisir', 'Westerland Sylt|Kampen|Wenningstedt|Keitum|List auf Sylt|Rantum|Hörnum|Morsum', 1],
      ['de_syl_pulau', 'Föhr, Amrum, Pellworm & Helgoland', 54.6928, 8.5675, 'pesisir', 'Wyk auf Föhr|Wittdün (Amrum)|Pellworm|Nordstrand|Hallig Hooge|Helgoland (Laut Lepas)', 1]
    ]),

    /* 5. HAMBURG (7 Bezirke lengkap) */
    de_hamburg: bangun(JU, 'Hamburg (7 Bezirke · Pelabuhan Terbesar Jerman)', [
      ['de_ham_kota', 'Hamburg-Mitte, HafenCity & St. Pauli', 53.5511, 9.9937, 'kota', 'Rathausmarkt|Speicherstadt (UNESCO)|HafenCity|Elbphilharmonie|St. Pauli|Reeperbahn|Landungsbrücken|Port of Hamburg|Finkenwerder|Billstedt'],
      ['de_ham_altona', 'Altona & Eimsbüttel', 53.5500, 9.9350, 'kota', 'Altona|Ottensen|Blankenese|Bahrenfeld|Othmarschen|Eimsbüttel|Harvestehude|Rotherbaum|Lokstedt|Niendorf'],
      ['de_ham_nord', 'Hamburg-Nord & Wandsbek', 53.5880, 10.0050, 'kota', 'Eppendorf|Winterhude|Alster|Barmbek|Uhlenhorst|Hamburg Airport (HAM)|Wandsbek|Rahlstedt|Volksdorf|Bramfeld'],
      ['de_ham_harburg', 'Harburg, Wilhelmsburg & Bergedorf', 53.4616, 9.9835, 'kota', 'Harburg|Wilhelmsburg|Heimfeld|Neugraben|Bergedorf|Vierlande|Lohbrügge|Allermöhe']
    ]),

    /* 6. BREMEN (2 Hub lengkap) */
    de_bremen: bangun(JU, 'Kota Bremen (Altstadt & Weser)', [
      ['de_bre_kota', 'Bremen (5 Stadtbezirke)', 53.0793, 8.8017, 'kota', 'Bremen Marktplatz (UNESCO)|Schnoor Quarter|Viertel|Schwachhausen|Findorff|Überseestadt|Hemelingen|Vegesack|Blumenthal|Bremen Airport (BRE)']
    ]),
    de_bremerhaven: bangun(JU, 'Bremerhaven (Pelabuhan Samudra Laut Utara)', [
      ['de_brv_kota', 'Bremerhaven (Pelabuhan Kontainer & Havenwelten)', 53.5396, 8.5809, 'pesisir', 'Havenwelten|Klimahaus|Container Terminal (CT1–4)|Fischereihafen|Geestemünde|Lehe|Wulsdorf|Mitte']
    ])
  };

  /* =====================================================================
     2. JERMAN TENGAH & TIMUR (Niedersachsen, Sachsen-Anhalt, Sachsen, Thüringen, Hessen)
     ===================================================================== */
  var JT = 'Jerman Tengah & Timur (5 Bundesländer)';
  var DE_TENGAH = {
    /* 7. NIEDERSACHSEN (7 Hub Travel lengkap) */
    de_niedersachsen: bangun(JT, 'Hannover (Ibu Kota Niedersachsen · Hub A2/A7)', [
      ['de_nds_kota', 'Hannover (Stadtbezirke & Messe)', 52.3759, 9.7320, 'kota', 'Hannover Mitte|Herrenhausen|Linden|List|Südstadt|Laatzen (Messe)|Langenhagen Airport (HAJ)|Garbsen|Lehrte|Wunstorf|Steinhuder Meer'],
      ['de_nds_celle', 'Celle, Hameln & Nienburg', 52.6241, 10.0805, 'mulus', 'Celle Altstadt|Bergen-Belsen|Nienburg (Weser)|Hameln (Pied Piper)|Bad Pyrmont|Schaumburg|Rinteln|Stadthagen']
    ]),
    de_wolfsburg: bangun(JT, 'Wolfsburg, Braunschweig & Salzgitter', [
      ['de_wob_kota', 'Wolfsburg (Autostadt VW) & Gifhorn', 52.4227, 10.7865, 'tol', 'Wolfsburg Autostadt|VW Werk|Fallersleben|Vorsfelde|Gifhorn|Wittingen|Helmstedt'],
      ['de_wob_bs', 'Braunschweig, Salzgitter & Wolfenbüttel', 52.2689, 10.5268, 'kota', 'Braunschweig Altstadt|Burgplatz|Wolfenbüttel|Salzgitter|Peine|Königslutter']
    ]),
    de_goettingen: bangun(JT, 'Göttingen, Hildesheim & Harz Selatan', [
      ['de_goe_kota', 'Göttingen, Northeim & Einbeck', 51.5413, 9.9158, 'bukit', 'Göttingen Zentrum|Gänseliesel|Hann. Münden|Duderstadt|Northeim|Einbeck|Uslar|Osterode am Harz'],
      ['de_goe_harz', 'Hildesheim, Goslar (UNESCO) & Harz Barat', 51.9060, 10.4290, 'gunung', 'Goslar (UNESCO)|Rammelsberg|Clausthal-Zellerfeld|Braunlage|Bad Harzburg|Hildesheim (UNESCO)|Alfeld|Holzminden']
    ]),
    de_osnabrueck: bangun(JT, 'Osnabrück & Emsland (↔ Belanda A30)', [
      ['de_osn_kota', 'Osnabrück, Bad Bentheim & Grafschaft Bentheim', 52.2799, 8.0472, 'tol', 'Osnabrück Altstadt|Melle|Bramsche|Bad Iburg|Bad Bentheim (↔ NL A30/A1)|Nordhorn|Lingen (Ems)|Meppen|Papenburg (Meyer Werft)|Diepholz|Vechta']
    ]),
    de_oldenburg: bangun(JT, 'Oldenburg, Cloppenburg & Delmenhorst', [
      ['de_old_kota', 'Oldenburg, Ammerland & Delmenhorst', 53.1435, 8.2146, 'mulus', 'Oldenburg Zentrum|Bad Zwischenahn|Westerstede|Delmenhorst|Wildeshausen|Cloppenburg|Varel|Brake|Nordenham']
    ]),
    de_emden: bangun(JT, 'Emden, Ostfriesland & Kepulauan Frisia Timur', [
      ['de_emd_kota', 'Emden, Aurich, Leer & Wilhelmshaven', 53.3675, 7.2056, 'pesisir', 'Emden Hafen|Leer (Ostfriesland)|Aurich|Norden|Norddeich Mole|Wilhelmshaven JadeWeserPort|Jever|Wittmund|Bunde (↔ Groningen NL A280)'],
      ['de_emd_pulau', 'Kepulauan Frisia Timur (Norderney, Borkum & Langeoog)', 53.7069, 7.1476, 'pesisir', 'Norderney|Borkum|Juist|Baltrum|Langeoog|Spiekeroog|Wangerooge', 1]
    ]),
    de_cuxhaven: bangun(JT, 'Cuxhaven, Stade & Lüneburger Heide', [
      ['de_cux_kota', 'Cuxhaven, Stade & Altes Land', 53.8593, 8.6879, 'pesisir', 'Cuxhaven Alte Liebe|Duhnen|Stade|Buxtehude|Otterndorf|Bremervörde|Rotenburg (Wümme)'],
      ['de_cux_heide', 'Lüneburg, Soltau & Uelzen', 53.2464, 10.4115, 'mulus', 'Lüneburg Altstadt|Winsen (Luhe)|Soltau (Heide Park)|Walsrode|Uelzen|Lüchow|Dannenberg|Munster']
    ]),

    /* 8. SACHSEN-ANHALT (3 Hub Travel lengkap) */
    de_sachsenanhalt: bangun(JT, 'Magdeburg & Altmark (Ibu Kota Sachsen-Anhalt)', [
      ['de_sah_kota', 'Magdeburg & Elbe-Börde', 52.1205, 11.6276, 'kota', 'Magdeburg Cathedral|Grüne Zitadelle|Wasserstraßenkreuz|Schönebeck|Burg|Genthin|Haldensleben|Oschersleben|Aschersleben'],
      ['de_sah_altmark', 'Stendal, Tangermünde & Salzwedel (Altmark)', 52.6050, 11.8590, 'mulus', 'Stendal|Tangermünde|Salzwedel|Gardelegen|Havelberg|Osterburg|Kalbe']
    ]),
    de_halle: bangun(JT, 'Halle (Saale), Dessau Bauhaus & Wittenberg', [
      ['de_sah_halle', 'Halle (Saale), Merseburg & Saalekreis', 51.4969, 11.9688, 'kota', 'Halle Marktplatz|Moritzburg|Trotha|Merseburg|Querfurt|Naumburg Cathedral (UNESCO)|Weißenfels|Zeitz|Sangerhausen|Eisleben'],
      ['de_sah_dessau', 'Dessau-Roßlau & Lutherstadt Wittenberg', 51.8386, 12.2456, 'tol', 'Dessau Bauhaus (UNESCO)|Wörlitzer Park|Lutherstadt Wittenberg (UNESCO)|Bitterfeld-Wolfen|Köthen|Zerbst|Bernburg']
    ]),
    de_harz: bangun(JT, 'Harz: Wernigerode, Quedlinburg & Brocken', [
      ['de_sah_harz', 'Quedlinburg, Wernigerode & Brockenbahn', 51.7894, 11.1474, 'gunung', 'Quedlinburg (UNESCO)|Wernigerode Castle|Brocken Peak (1.141m)|Schierke|Thale (Hexentanzplatz)|Halberstadt|Blankenburg|Ballenstedt|Stolberg']
    ]),

    /* 9. SACHSEN (4 Hub Travel lengkap) */
    de_sachsen: bangun(JT, 'Dresden & Sächsische Schweiz (Ibu Kota Sachsen)', [
      ['de_sac_kota', 'Dresden (Altstadt, Neustadt & Elbe)', 51.0504, 13.7373, 'kota', 'Dresden Altstadt|Frauenkirche|Zwinger|Semperoper|Neustadt|Blasewitz|Pillnitz|Radebeul|Dresden Airport (DRS)|Freital'],
      ['de_sac_schweiz', 'Meißen & Sächsische Schweiz (Bastei)', 50.9617, 13.9403, 'gunung', 'Meißen Porzellan|Pirna|Königstein Fortress|Rathen & Bastei Bridge|Bad Schandau (↔ Ceko)|Dippoldiswalde|Riesa|Großenhain']
    ]),
    de_leipzig: bangun(JT, 'Leipzig & Nordsachsen (Hub A9/A14)', [
      ['de_sac_leipzig', 'Leipzig (Zentrum, Plagwitz & Leipziger Seen)', 51.3397, 12.3731, 'kota', 'Leipzig Zentrum|Thomaskirche|Völkerschlachtdenkmal|Plagwitz|Connewitz|Gohlis|Leipzig/Halle Airport (LEJ)|Markkleeberg|Schkeuditz|Delitzsch|Torgau|Grimma|Wurzen|Borna|Eilenburg']
    ]),
    de_chemnitz: bangun(JT, 'Chemnitz, Zwickau, Plauen & Erzgebirge', [
      ['de_sac_chemnitz', 'Chemnitz, Zwickau & Vogtland', 50.8278, 12.9214, 'bukit', 'Chemnitz Zentrum|Karl-Marx-Monument|Zwickau (VW/Horch)|Plauen (Vogtland)|Freiberg|Döbeln|Glauchau|Reichenbach|Auerbach'],
      ['de_sac_erz', 'Erzgebirge (Annaberg, Seiffen & Oberwiesenthal)', 50.5799, 13.0022, 'gunung', 'Annaberg-Buchholz|Kurort Oberwiesenthal (Fichtelberg)|Seiffen (Kayu Natal)|Aue-Bad Schlema|Schwarzenberg|Marienberg|Olbernhau']
    ]),
    de_goerlitz: bangun(JT, 'Görlitz & Bautzen (Oberlausitz ↔ Polandia/Ceko)', [
      ['de_sac_lausitz', 'Görlitz, Bautzen & Zittauer Gebirge', 51.1506, 14.9687, 'tol', 'Görlitz (↔ Zgorzelec Polandia A4)|Bautzen|Zittau (Dreiländereck DE/PL/CZ)|Hoyerswerda|Kamenz|Löbau|Weißwasser|Bad Muskau (UNESCO)']
    ]),

    /* 10. THÜRINGEN (3 Hub Travel lengkap) */
    de_thuringen: bangun(JT, 'Erfurt & Weimar (Ibu Kota Thüringen)', [
      ['de_thu_kota', 'Erfurt, Weimar & Gotha', 50.9848, 11.0299, 'kota', 'Erfurt Krämerbrücke|Erfurt Dom|Weimar Bauhaus (UNESCO)|Gotha|Apolda|Arnstadt|Sömmerda|Bad Langensalza']
    ]),
    de_jena: bangun(JT, 'Jena, Gera & Saaleland', [
      ['de_thu_jena', 'Jena, Gera, Altenburg & Saalfeld', 50.9271, 11.5892, 'bukit', 'Jena (Carl Zeiss)|Gera|Altenburg|Saalfeld Feengrotten|Rudolstadt|Pößneck|Kahla|Eisenberg|Greiz|Schleiz|Sonneberg']
    ]),
    de_eisenach: bangun(JT, 'Eisenach, Wartburg & Thüringer Wald', [
      ['de_thu_eisenach', 'Eisenach, Suhl, Oberhof & Nordhausen', 50.9746, 10.3150, 'gunung', 'Eisenach|Wartburg Castle (UNESCO)|Suhl|Oberhof|Meiningen|Ilmenau|Schmalkalden|Bad Salzungen|Nordhausen|Mühlhausen|Kyffhäuser']
    ]),

    /* 11. HESSEN (5 Hub Travel lengkap) */
    de_hessen: bangun(JT, 'Frankfurt am Main (Pusat Keuangan Eropa & FRA)', [
      ['de_hes_kota', 'Frankfurt am Main (Stadtteile & Airport)', 50.1109, 8.6821, 'kota', 'Römerberg|Mainhatten|Bahnhofsviertel|Sachsenhausen|Bockenheim|Bornheim|Westend|Nordend|Frankfurt Airport (FRA)|Höchst|Offenbach am Main']
    ]),
    de_wiesbaden: bangun(JT, 'Wiesbaden, Rheingau & Taunus', [
      ['de_hes_wiesbaden', 'Wiesbaden, Rüdesheim & Bad Homburg', 50.0782, 8.2398, 'bukit', 'Wiesbaden Kurhaus|Biebrich|Eltville|Rüdesheim am Rhein|Assmannshausen|Bad Homburg|Oberursel|Königstein|Kronberg|Limburg a.d. Lahn|Idstein|Hofheim']
    ]),
    de_darmstadt: bangun(JT, 'Darmstadt, Hanau & Odenwald', [
      ['de_hes_darmstadt', 'Darmstadt, Rüsselsheim & Bergstraße', 49.8728, 8.6512, 'tol', 'Darmstadt Mathildenhöhe (UNESCO)|Rüsselsheim (Opel)|Groß-Gerau|Langen|Hanau|Gelnhausen|Bensheim|Heppenheim|Michelstadt|Erbach|Dieburg']
    ]),
    de_kassel: bangun(JT, 'Kassel, Marburg & Gießen (Nord/Mittelhessen)', [
      ['de_hes_kassel', 'Kassel (Wilhelmshöhe) & Waldeck', 51.3127, 9.4797, 'bukit', 'Kassel Bergpark Wilhelmshöhe (UNESCO)|Kassel Mitte|Baunatal|Korbach|Edersee|Bad Wildungen|Fritzlar|Eschwege|Hofgeismar'],
      ['de_hes_marburg', 'Marburg, Gießen & Wetzlar', 50.8021, 8.7668, 'bukit', 'Marburg Altstadt|Gießen|Wetzlar (Leica)|Biedenkopf|Alsfeld|Lauterbach|Friedberg (Hessen)|Bad Nauheim']
    ]),
    de_fulda: bangun(JT, 'Fulda, Bad Hersfeld & Rhön (Osthessen)', [
      ['de_hes_fulda', 'Fulda, Wasserkuppe & Bad Hersfeld', 50.5558, 9.6808, 'gunung', 'Fulda Dom|Wasserkuppe (950m)|Gersfeld|Hünfeld|Schlüchtern|Bad Hersfeld|Bebra|Rotenburg a.d. Fulda']
    ])
  };

  /* =====================================================================
     3. JERMAN BARAT & SELATAN (NRW, Rheinland-Pfalz, Saarland, BW, Bayern)
     ===================================================================== */
  var JS = 'Jerman Barat & Selatan: Rhine–Bavaria (5 Bundesländer)';
  var DE_SELATAN = {
    /* 12. NORDRHEIN-WESTFALEN (8 Hub Travel lengkap — negara bagian terpadat!) */
    de_nrw: bangun(JS, 'Köln / Cologne & Leverkusen (Rheinland)', [
      ['de_nrw_kota', 'Köln (Altstadt, Katedral & Deutz)', 50.9375, 6.9603, 'kota', 'Cologne Cathedral (UNESCO)|Cologne Central Mosque|Altstadt|Ehrenfeld|Nippes|Deutz|Lindenthal|Sülz|Mülheim|Porz|Cologne Bonn Airport (CGN)'],
      ['de_nrw_umland', 'Leverkusen, Bergisch Gladbach & Brühl', 51.0459, 7.0192, 'tol', 'Leverkusen|Bergisch Gladbach|Brühl (Phantasialand/UNESCO)|Hürth|Frechen|Pulheim|Dormagen|Gummersbach']
    ]),
    de_bonn: bangun(JS, 'Bonn & Rhein-Sieg (Mantan Ibu Kota Jerman Barat)', [
      ['de_bon_kota', 'Bonn, Königswinter & Siebengebirge', 50.7374, 7.0982, 'kota', 'Bonn Zentrum|Bad Godesberg|Beuel|Poppelsdorf|Siegburg|Troisdorf|Sankt Augustin|Königswinter (Drachenfels)|Bad Honnef|Euskirchen']
    ]),
    de_duesseldorf: bangun(JS, 'Düsseldorf, Wuppertal, Solingen & Niederrhein', [
      ['de_nrw_dusseldorf', 'Düsseldorf & Neuss', 51.2277, 6.7735, 'kota', 'Düsseldorf Altstadt|Königsallee|MedienHafen|Oberkassel|Bilk|Düsseldorf Airport (DUS)|Neuss|Ratingen|Hilden|Langenfeld'],
      ['de_nrw_bergisch', 'Wuppertal, Solingen & Remscheid', 51.2562, 7.1508, 'bukit', 'Wuppertal Schwebebahn|Elberfeld|Barmen|Solingen|Remscheid|Velbert|Mettmann'],
      ['de_nrw_niederrhein', 'Mönchengladbach, Krefeld & Kleve', 51.1805, 6.4428, 'tol', 'Mönchengladbach|Krefeld|Viersen|Nettetal|Kleve (↔ NL)|Emmerich am Rhein|Wesel|Xanten|Geldern']
    ]),
    de_dortmund: bangun(JS, 'Dortmund, Hagen & Sauerland', [
      ['de_nrw_dortmund', 'Dortmund, Hamm & Unna', 51.5136, 7.4653, 'kota', 'Dortmund Zentrum|Signal Iduna Park|Phönixsee|Hörde|Unna|Kamen|Hamm|Lünen|Castrop-Rauxel|Witten'],
      ['de_nrw_sauerland', 'Hagen, Iserlohn, Arnsberg & Winterberg (Sauerland)', 51.3671, 7.4633, 'gunung', 'Hagen|Iserlohn|Lüdenscheid|Arnsberg|Meschede|Winterberg|Willingen|Olpe|Siegen (Siegerland)|Kreuztal']
    ]),
    de_duisburg: bangun(JS, 'Duisburg, Essen, Bochum & Oberhausen (Ruhrgebiet)', [
      ['de_nrw_ruhr', 'Essen, Bochum & Gelsenkirchen', 51.4556, 7.0116, 'kota', 'Essen Zollverein (UNESCO)|Rüttenscheid|Kettwig|Bochum|Wattenscheid|Gelsenkirchen|Herne|Recklinghausen|Marl|Gladbeck|Hattingen'],
      ['de_nrw_duisburg', 'Duisburg, Oberhausen & Mülheim', 51.4344, 6.7623, 'kota', 'Duisburg Innenhafen|Duisburg Inland Port|DITIB Merkez-Moschee|Oberhausen CentrO|Mülheim a.d. Ruhr|Bottrop|Moers|Dinslaken']
    ]),
    de_aachen: bangun(JS, 'Aachen & Eifel (Dreiländereck DE/NL/BE)', [
      ['de_nrw_aachen', 'Aachen, Monschau & Düren', 50.7753, 6.0839, 'bukit', 'Aachen Cathedral (UNESCO)|Vaals Border (↔ NL/BE)|Herzogenrath|Eschweiler|Stolberg|Monschau|Roetgen|Düren|Jülich|Heinsberg|Schleiden']
    ]),
    de_muenster: bangun(JS, 'Münster & Münsterland (↔ Belanda)', [
      ['de_nrw_munster', 'Münster, Rheine & Bocholt', 51.9607, 7.6261, 'tol', 'Münster Prinzipalmarkt|Aasee|Gievenbeck|Coesfeld|Borken|Bocholt|Ahaus|Gronau (↔ Enschede NL)|Rheine|Steinfurt|Warendorf|Beckum|Ibbenbüren']
    ]),
    de_bielefeld: bangun(JS, 'Bielefeld, Paderborn & Ostwestfalen-Lippe (OWL)', [
      ['de_nrw_owl', 'Bielefeld, Gütersloh, Paderborn & Minden', 52.0302, 8.5325, 'tol', 'Bielefeld Sparrenburg|Gütersloh|Herford|Minden (Porta Westfalica)|Bad Oeynhausen|Detmold (Hermannsdenkmal)|Lemgo|Paderborn|Höxter (Corvey UNESCO)|Soest|Lippstadt']
    ]),

    /* 13. RHEINLAND-PFALZ (4 Hub Travel lengkap) */
    de_rheinland: bangun(JS, 'Mainz, Worms & Rheinhessen (Ibu Kota RLP)', [
      ['de_rlp_kota', 'Mainz, Ingelheim, Worms & Bad Kreuznach', 49.9929, 8.2473, 'kota', 'Mainz Altstadt|Mainz Dom|Bingen am Rhein|Ingelheim|Worms|Alzey|Oppenheim|Bad Kreuznach|Kirn']
    ]),
    de_koblenz: bangun(JS, 'Koblenz, Mittelrhein & Nürburgring (Eifel)', [
      ['de_rlp_koblenz', 'Koblenz, Loreley & Cochem (Mosel)', 50.3569, 7.5890, 'bukit', 'Koblenz Deutsches Eck|Ehrenbreitstein|Boppard|St. Goar & Loreley|Bacharach|Oberwesel|Andernach|Neuwied|Mayen|Cochem (Reichsburg)|Montabaur|Bad Neuenahr-Ahrweiler'],
      ['de_rlp_ring', 'Nürburgring & Vulkaneifel', 50.3356, 6.9475, 'gunung', 'Nürburgring Nordschleife|Adenau|Daun|Gerolstein|Prüm|Kaisersesch|Altenkirchen|Betzdorf']
    ]),
    de_trier: bangun(JS, 'Trier & Mosel (↔ Luksemburg A64)', [
      ['de_rlp_trier', 'Trier, Bernkastel-Kues & Bitburg', 49.7499, 6.6371, 'bukit', 'Trier Porta Nigra (UNESCO)|Trier Dom|Wasserbillig (↔ Luksemburg)|Saarburg|Konz|Bernkastel-Kues|Traben-Trarbach|Wittlich|Bitburg|Idar-Oberstein']
    ]),
    de_kaiserslautern: bangun(JS, 'Kaiserslautern, Ludwigshafen, Speyer & Pfalz', [
      ['de_rlp_pfalz', 'Kaiserslautern, Ludwigshafen & Pfälzerwald', 49.4401, 7.7491, 'tol', 'Kaiserslautern|Ramstein|Ludwigshafen am Rhein|Speyer Cathedral (UNESCO)|Frankenthal|Neustadt a.d. Weinstraße|Bad Dürkheim|Landau|Pirmasens|Zweibrücken|Germersheim']
    ]),

    /* 14. SAARLAND (2 Hub Travel lengkap) */
    de_saarland: bangun(JS, 'Saarbrücken & Völklingen (↔ Metz Prancis)', [
      ['de_saa_kota', 'Saarbrücken & Völklinger Hütte', 49.2402, 6.9969, 'kota', 'Saarbrücken St. Johanner Markt|Schloss Saarbrücken|Goldene Bremm (↔ Metz Prancis A6)|Völklingen Ironworks (UNESCO)|Sulzbach|Püttlingen|Riegelsberg|Kleinblittersdorf']
    ]),
    de_saarlouis: bangun(JS, 'Saarlouis, Saarschleife & Homburg', [
      ['de_saa_saarlouis', 'Saarlouis, Merzig, Homburg & Neunkirchen', 49.3137, 6.7524, 'bukit', 'Saarlouis|Dillingen|Merzig|Mettlach (Saarschleife)|Losheim am See|Homburg|Neunkirchen|St. Wendel|Ottweiler|Blieskastel|Bexbach']
    ]),

    /* 15. BADEN-WÜRTTEMBERG (6 Hub Travel lengkap) */
    de_baden: bangun(JS, 'Stuttgart & Neckar (Ibu Kota BW · Otomotif)', [
      ['de_bw_kota', 'Stuttgart (Zentrum, Cannstatt & Zuffenhausen)', 48.7758, 9.1829, 'kota', 'Stuttgart Mitte|Schlossplatz|Bad Cannstatt|Mercedes-Benz Museum|Zuffenhausen Porsche|Feuerbach|Vaihingen|Stuttgart Airport (STR)|Degerloch'],
      ['de_bw_neckar', 'Ludwigsburg, Esslingen, Sindelfingen & Heilbronn', 48.8942, 9.1920, 'tol', 'Ludwigsburg Palace|Esslingen|Sindelfingen|Böblingen|Waiblingen|Göppingen|Heilbronn|Neckarsulm (Audi)|Schwäbisch Hall|Aalen|Heidenheim']
    ]),
    de_heidelberg: bangun(JS, 'Heidelberg & Mannheim (Rhein-Neckar)', [
      ['de_bw_heidelberg', 'Heidelberg, Mannheim & Sinsheim', 49.3988, 8.6724, 'kota', 'Heidelberg Castle|Altstadt Heidelberg|Mannheim Quadrate|Schwetzingen|Weinheim|Wiesloch|Sinsheim Technik Museum|Mosbach|Wertheim']
    ]),
    de_karlsruhe: bangun(JS, 'Karlsruhe, Baden-Baden & Pforzheim', [
      ['de_bw_karlsruhe', 'Karlsruhe, Baden-Baden & Rastatt', 49.0069, 8.4037, 'kota', 'Karlsruhe Palace|Ettlingen|Bruchsal|Pforzheim|Baden-Baden|Rastatt|Bühl|Gaggenau|Calw|Freudenstadt']
    ]),
    de_freiburg: bangun(JS, 'Freiburg, Black Forest & Lörrach (↔ Basel/Strasbourg)', [
      ['de_bw_freiburg', 'Freiburg, Europa-Park & Basel Border', 47.9990, 7.8421, 'gunung', 'Freiburg im Breisgau|Kaiserstuhl|Offenburg|Kehl (↔ Strasbourg)|Lahr|Rust (Europa-Park)|Emmendingen|Breisach|Lörrach|Weil am Rhein (↔ Basel Swiss)|Waldshut-Tiengen'],
      ['de_bw_schwarzwald', 'Schwarzwald (Titisee, Triberg & Feldberg)', 47.9016, 8.1558, 'gunung', 'Titisee-Neustadt|Feldberg (1.493m)|Schluchsee|Triberg Waterfalls|Donaueschingen|Villingen-Schwenningen|Rottweil|Tuttlingen']
    ]),
    de_konstanz: bangun(JS, 'Konstanz, Friedrichshafen & Bodensee (↔ Swiss)', [
      ['de_bw_bodensee', 'Konstanz, Meersburg, Friedrichshafen & Ravensburg', 47.6779, 9.1732, 'mulus', 'Konstanz (↔ Kreuzlingen Swiss)|Insel Mainau|Singen (Hohentwiel)|Radolfzell|Überlingen|Meersburg|Friedrichshafen (Zeppelin)|Ravensburg|Weingarten|Sigmaringen']
    ]),
    de_ulm: bangun(JS, 'Ulm, Tübingen & Schwäbische Alb', [
      ['de_bw_ulm', 'Ulm, Reutlingen & Tübingen', 48.4011, 9.9876, 'mulus', 'Ulm Münster|Neu-Ulm|Blaubeuren|Ehingen|Biberach|Reutlingen|Tübingen|Metzingen (Outlet)|Tübingen-Hohenzollern|Albstadt|Balingen']
    ]),

    /* 16. BAYERN / BAVARIA (10 Hub Travel lengkap — negara bagian terluas!) */
    de_munich: bangun(JS, 'München / Munich (Ibu Kota Bayern)', [
      ['de_muc_kota', 'München Zentrum & Stadtteile', 48.1351, 11.5820, 'kota', 'Marienplatz|Altstadt|Schwabing|Maxvorstadt|Glockenbach|Sendling|Haidhausen|Bogenhausen|Nymphenburg|Freimann Mosque|Allianz Arena|Olympiapark|Pasing'],
      ['de_muc_umland', 'Freising (Airport MUC), Dachau & Starnberg', 48.3537, 11.7750, 'tol', 'Munich Airport (MUC)|Freising|Erding|Dachau|Fürstenfeldbruck|Starnberg|Starnberger See|Ammersee|Ebersberg|Wolfratshausen']
    ]),
    de_garmisch: bangun(JS, 'Garmisch-Partenkirchen, Füssen & Neuschwanstein', [
      ['de_muc_alpen', 'Garmisch, Zugspitze, Füssen & Oberammergau', 47.4917, 11.0955, 'gunung', 'Garmisch-Partenkirchen|Zugspitze (2.962m)|Eibsee|Mittenwald (↔ Innsbruck AT)|Oberammergau|Ettal|Füssen|Neuschwanstein Castle|Hohenschwangau|Tegernsee|Bad Tölz|Miesbach|Weilheim']
    ]),
    de_berchtesgaden: bangun(JS, 'Berchtesgaden, Königssee & Rosenheim (↔ Salzburg AT)', [
      ['de_muc_berch', 'Berchtesgaden, Chiemsee & Rosenheim', 47.6305, 13.0001, 'gunung', 'Berchtesgaden|Königssee|Kehlsteinhaus (Eagle\'s Nest)|Bad Reichenhall|Freilassing (↔ Salzburg AT)|Traunstein|Chiemsee (Herrenchiemsee)|Rosenheim|Wasserburg|Mühldorf|Altötting']
    ]),
    de_augsburg: bangun(JS, 'Augsburg, Memmingen & Schwaben', [
      ['de_muc_augsburg', 'Augsburg, Landsberg & Memmingen', 48.3705, 10.8978, 'tol', 'Augsburg Fuggerei|Augsburg Rathaus|Friedberg|Königsbrunn|Landsberg am Lech|Günzburg (Legoland)|Mindelheim|Memmingen|Kaufbeuren|Donauwörth|Nördlingen']
    ]),
    de_lindau: bangun(JS, 'Lindau, Kempten & Allgäu (↔ Swiss/Austria)', [
      ['de_muc_lindau', 'Lindau (Bodensee), Kempten & Oberstdorf', 47.5459, 9.6844, 'gunung', 'Lindau Insel (↔ Bregenz AT)|Wangen im Allgäu|Kempten (Allgäu)|Sonthofen|Immenstadt|Oberstdorf|Nebelhorn|Pfronten|Marktoberdorf']
    ]),
    de_ingolstadt: bangun(JS, 'Ingolstadt, Landshut & Altbayern', [
      ['de_muc_ingolstadt', 'Ingolstadt (Audi) & Landshut', 48.7665, 11.4257, 'tol', 'Ingolstadt Altstadt|Audi Forum|Neuburg a.d. Donau|Pfaffenhofen|Eichstätt|Kelheim|Landshut|Dingolfing (BMW)|Freising-Nord']
    ]),
    de_nuernberg: bangun(JS, 'Nürnberg, Fürth & Erlangen (Mittelfranken)', [
      ['de_muc_nuremberg', 'Nürnberg, Fürth, Erlangen & Schwabach', 49.4521, 11.0767, 'kota', 'Nuremberg Altstadt|Kaiserburg|Nuremberg Airport (NUE)|Fürth|Erlangen|Schwabach|Ansbach|Herzogenaurach (Adidas/Puma)|Lauf|Roth|Weißenburg']
    ]),
    de_wuerzburg: bangun(JS, 'Würzburg, Bamberg & Rothenburg (Franken)', [
      ['de_muc_wuerz', 'Würzburg, Rothenburg & Aschaffenburg', 49.7913, 9.9534, 'kota', 'Würzburg Residenz (UNESCO)|Marienberg Fortress|Aschaffenburg|Schweinfurt|Kitzingen|Bad Kissingen|Rothenburg ob der Tauber|Dinkelsbühl'],
      ['de_muc_bamberg', 'Bamberg, Bayreuth & Coburg (Oberfranken)', 49.8988, 10.9027, 'bukit', 'Bamberg Altstadt (UNESCO)|Bayreuth (Festspielhaus)|Coburg|Hof|Kulmbach|Lichtenfels|Forchheim|Kronach']
    ]),
    de_regensburg: bangun(JS, 'Regensburg, Amberg & Bayerischer Wald (Oberpfalz)', [
      ['de_muc_regensburg', 'Regensburg, Weiden & Cham', 49.0134, 12.1016, 'mulus', 'Regensburg (UNESCO)|Steinerne Brücke|Walhalla|Straubing|Amberg|Neumarkt|Schwandorf|Weiden i.d. OPf.|Cham|Zwiesel|Bodenmais|Nationalpark Bayerischer Wald']
    ]),
    de_passau: bangun(JS, 'Passau & Niederbayern (Dreiflüssestadt ↔ Austria)', [
      ['de_muc_passau', 'Passau, Deggendorf & Vilshofen', 48.5665, 13.4319, 'mulus', 'Passau Altstadt|Veste Oberhaus|Suben A3 (↔ Austria)|Vilshofen|Deggendorf|Plattling|Eggenfelden|Pfarrkirchen|Freyung|Bad Füssing|Burghausen']
    ])
  };

  var PENDUDUK_DE = {
    /* Berlin & Hamburg & Bremen */
    de_berlin: 3780000, de_hamburg: 1910000, de_bremen: 569000, de_bremerhaven: 116000,
    /* Brandenburg */
    de_brandenburg: 640000, de_frankfurt_oder: 245000, de_cottbus: 465000, de_eberswalde: 325000, de_neuruppin: 385000,
    /* Mecklenburg-Vorpommern */
    de_mecklenburg: 430000, de_schwerin: 370000, de_rugen: 225000, de_usedom: 215000, de_neubrandenburg: 255000,
    /* Schleswig-Holstein */
    de_schleswig: 710000, de_luebeck: 535000, de_flensburg: 315000, de_husum: 590000, de_sylt: 65000,
    /* Niedersachsen */
    de_niedersachsen: 1620000, de_wolfsburg: 845000, de_goettingen: 890000, de_osnabrueck: 1120000, de_oldenburg: 740000, de_emden: 645000, de_cuxhaven: 830000,
    /* Sachsen-Anhalt */
    de_sachsenanhalt: 790000, de_halle: 940000, de_harz: 215000,
    /* Sachsen */
    de_sachsen: 1190000, de_leipzig: 1135000, de_chemnitz: 1090000, de_goerlitz: 550000,
    /* Thüringen */
    de_thuringen: 685000, de_jena: 580000, de_eisenach: 645000,
    /* Hessen */
    de_hessen: 1620000, de_wiesbaden: 920000, de_darmstadt: 1210000, de_kassel: 1245000, de_fulda: 410000,
    /* NRW */
    de_nrw: 2250000, de_bonn: 940000, de_duesseldorf: 2850000, de_dortmund: 2140000, de_duisburg: 2920000, de_aachen: 1180000, de_muenster: 1640000, de_bielefeld: 2080000,
    /* Rheinland-Pfalz */
    de_rheinland: 760000, de_koblenz: 920000, de_trier: 540000, de_kaiserslautern: 1020000,
    /* Saarland */
    de_saarland: 495000, de_saarlouis: 495000,
    /* Baden-Württemberg */
    de_baden: 2820000, de_heidelberg: 1280000, de_karlsruhe: 1480000, de_freiburg: 1650000, de_konstanz: 890000, de_ulm: 980000,
    /* Bayern */
    de_munich: 2950000, de_garmisch: 420000, de_berchtesgaden: 680000, de_augsburg: 1180000, de_lindau: 410000, de_ingolstadt: 680000, de_nuernberg: 1790000, de_wuerzburg: 1580000, de_regensburg: 920000, de_passau: 690000
  };

  var IBADAH_DE = {
    de_ber_kota: ['Şehitlik Mosque Berlin', 'Khadija Mosque Berlin', 'Berlin Cathedral'],
    de_ber_neukolln: ['Şehitlik Mosque Berlin', 'Dar-as-Salam Moschee Neukölln'],
    de_ham_kota: ['Centrum-Moschee Hamburg', 'St. Michaelis Church Hamburg'],
    de_bre_kota: ['Fatih-Moschee Bremen', 'Bremen Cathedral'],
    de_nds_kota: ['DITIB Merkez Moschee Hannover', 'Marktkirche Hannover'],
    de_hes_kota: ['Abu-Bakr-Moschee Frankfurt', 'Frankfurt Cathedral'],
    de_nrw_kota: ['Cologne Central Mosque (DITIB)', 'Cologne Cathedral'],
    de_nrw_dusseldorf: ['DITIB Central Mosque Düsseldorf', 'St. Lambertus Düsseldorf'],
    de_nrw_duisburg: ['DITIB Merkez-Moschee Duisburg', 'Essen Minster'],
    de_nrw_dortmund: ['DITIB Fatih-Moschee Dortmund', 'Reinoldikirche Dortmund'],
    de_nrw_aachen: ['Bilal-Moschee Aachen', 'Aachen Cathedral'],
    de_bw_kota: ['Stuttgart Feuerbach Mosque', 'Stiftskirche Stuttgart'],
    de_bw_heidelberg: ['Yavuz Sultan Selim Mosque Mannheim', 'Heiliggeistkirche Heidelberg'],
    de_muc_kota: ['Munich Freimann Mosque', 'Frauenkirche Munich'],
    de_muc_nuremberg: ['Eyüp-Sultan-Moschee Nürnberg', 'Frauenkirche Nürnberg']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_DE, { luarNegeri: true, negara: 'de', penduduk: PENDUDUK_DE }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('de_utara', 'Jerman Utara: Berlin, Hamburg, Bremen, MV, SH & Brandenburg (6 Bundesländer)', DE_UTARA);
  daftar('de_tengah', 'Jerman Tengah & Timur: Niedersachsen, Sachsen-Anhalt, Sachsen, Thüringen & Hessen (5 Bundesländer)', DE_TENGAH);
  daftar('de_selatan', 'Jerman Barat & Selatan: NRW, RLP, Saarland, BW & Bayern (5 Bundesländer)', DE_SELATAN);
})(typeof window !== 'undefined' ? window : this);
