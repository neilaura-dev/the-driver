/* jerman.js — Peta Republik Federal Jerman (Deutschland) SUPER DETIL:
   16/16 Negara Bagian (Bundesländer) · 74 Kota/Pulau Hub Travel · 125 Distrik (12/12 Berlin, 7/7 Hamburg, lengkap kepulauan) · 1.103 Kota/Desa/Landmark asli.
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
      ['de_ber_kota', 'Mitte (Pusat Pemerintahan & Alexanderplatz)', 52.5200, 13.4050, 'kota', 'Berlin-Mitte|Brandenburg Gate|Reichstag|Alexanderplatz|Museumsinsel|Tiergarten|Moabit|Wedding|Gesundbrunnen|Hansaviertel'],
      ['de_ber_charlottenburg', 'Charlottenburg-Wilmersdorf', 52.5075, 13.2849, 'kota', 'Charlottenburg|Schloss Charlottenburg|Wilmersdorf|Kurfürstendamm|Grunewald|Westend (Berlin)|Halensee|Schmargendorf|Olympiastadion'],
      ['de_ber_kreuzberg', 'Friedrichshain-Kreuzberg', 52.4986, 13.4033, 'kota', 'Kreuzberg|Friedrichshain|Oberbaumbrücke|East Side Gallery|Bergmannkiez|Boxhagener Platz|Checkpoint Charlie|Görlitzer Park'],
      ['de_ber_neukolln', 'Neukölln', 52.4812, 13.4351, 'kota', 'Neukölln|Şehitlik Mosque|Britz|Buckow|Rudow|Gropiusstadt|Rixdorf|Körnerpark'],
      ['de_ber_tempelhof', 'Tempelhof-Schöneberg', 52.4660, 13.3850, 'kota', 'Tempelhofer Feld|Schöneberg|Friedenau|Mariendorf|Marienfelde|Lichtenrade|Rathaus Schöneberg'],
      ['de_ber_pankow', 'Pankow & Prenzlauer Berg', 52.5693, 13.4017, 'kota', 'Prenzlauer Berg|Mauerpark|Pankow|Weißensee|Niederschönhausen|Buch|Karow|Blankenburg (Berlin)|Rosenthal'],
      ['de_ber_reinickendorf', 'Reinickendorf & Tegel', 52.5877, 13.3260, 'mulus', 'Reinickendorf|Tegel|Tegeler See|Wittenau|Frohnau|Hermsdorf|Heiligensee|Waidmannslust'],
      ['de_ber_spandau', 'Spandau & Havel', 52.5358, 13.2003, 'mulus', 'Spandau Altstadt|Zitadelle Spandau|Kladow|Gatow|Staaken|Haselhorst|Siemensstadt|Hakenfelde'],
      ['de_ber_steglitz', 'Steglitz-Zehlendorf & Wannsee', 52.4342, 13.2584, 'mulus', 'Steglitz|Zehlendorf|Dahlem|Lichterfelde|Lankwitz|Wannsee|Nikolassee|Schlachtensee'],
      ['de_ber_treptow', 'Treptow-Köpenick & Müggelsee', 52.4457, 13.5754, 'mulus', 'Köpenick|Alt-Treptow|Treptower Park|Adlershof|Müggelsee|Friedrichshagen|Grünau|Rahnsdorf|Schöneweide'],
      ['de_ber_lichtenberg', 'Lichtenberg & Karlshorst', 52.5150, 13.4970, 'kota', 'Lichtenberg|Karlshorst|Rummelsburg|Hohenschönhausen|Fennpfuhl|Friedrichsfelde|Tierpark Berlin'],
      ['de_ber_marzahn', 'Marzahn-Hellersdorf', 52.5380, 13.5620, 'kota', 'Marzahn|Gärten der Welt|Hellersdorf|Biesdorf|Kaulsdorf|Mahlsdorf|Springpfuhl']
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
      ['de_nrp_kota', 'Neuruppin, Oranienburg & Rheinsberg', 52.9222, 12.8000, 'mulus', 'Neuruppin|Ruppiner See|Oranienburg|Sachsenhausen (Oranienburg)|Falkensee|Nauen|Hennigsdorf|Rheinsberg|Zehdenick'],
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

    /* 4. SCHLESWIG-HOLSTEIN (7 Hub Travel lengkap incl. Fehmarn & Helgoland) */
    de_schleswig: bangun(JU, 'Kiel & Terusan Kiel (Ibu Kota Schleswig-Holstein)', [
      ['de_sh_kota', 'Kiel (Pelabuhan Nordik & Holtenau)', 54.3233, 10.1228, 'pesisir', 'Kiel Zentrum|Kieler Förde|Ostseekai (↔ Oslo/Gothenburg)|Kiel Canal Holtenau|Laboe|Schilksee|Eckernförde'],
      ['de_sh_ploen', 'Rendsburg, Plön & Neumünster', 54.1782, 9.6644, 'mulus', 'Rendsburg Hochbrücke|Neumünster|Plön|Preetz|Bordesholm|Nortorf|Lütjenburg|Hohwacht']
    ]),
    de_luebeck: bangun(JU, 'Lübeck, Travemünde & Ostholstein', [
      ['de_lue_kota', 'Lübeck (Kota Hanseatik UNESCO)', 53.8655, 10.6866, 'kota', 'Holstentor|Lübeck Altstadt|Travemünde Skandinavienkai|Timmendorfer Strand|Scharbeutz|Bad Schwartau|Ratzeburg|Bad Segeberg'],
      ['de_lue_fehmarn', 'Ostholstein (Eutin, Grömitz & Heiligenhafen)', 54.1380, 10.6180, 'pesisir', 'Eutin|Neustadt in Holstein|Grömitz|Oldenburg in Holstein|Heiligenhafen|Großenbrode|Kellenhusen']
    ]),
    de_fehmarn: bangun(JU, 'Pulau Fehmarn (Gerbang Feri ↔ Denmark)', [
      ['de_feh_pulau', 'Pulau Fehmarn (Burg & Puttgarden Port)', 54.4368, 11.1966, 'pesisir', 'Fehmarnsundbrücke|Burg auf Fehmarn|Puttgarden Port (↔ Rødbyhavn)|Orth|Petersdorf|Landkirchen|Westfehmarn|Katharinenhof|Niobe Denkmal', 1]
    ]),
    de_flensburg: bangun(JU, 'Flensburg & Schleswig (Perbatasan Denmark A7)', [
      ['de_fle_kota', 'Flensburg & Pos Padborg/Harrislee', 54.7937, 9.4469, 'pesisir', 'Flensburg Altstadt|Flensburg Hafen|Harrislee A7 (↔ Padborg Denmark)|Glücksburg|Kappeln|Schleswig (Haithabu)|Tarp']
    ]),
    de_husum: bangun(JU, 'Husum, Heide & Dithmarschen (Pesisir Laut Utara)', [
      ['de_hus_kota', 'Husum, St. Peter-Ording, Heide & Norderstedt', 54.4856, 9.0513, 'pesisir', 'Husum|St. Peter-Ording|Tönning|Friedrichstadt|Niebüll (Autozug Sylt)|Bredstedt|Heide|Büsum|Brunsbüttel (Kiel Canal West)|Itzehoe|Elmshorn|Pinneberg|Norderstedt']
    ]),
    de_sylt: bangun(JU, 'Pulau Sylt, Föhr & Amrum (Frisia Utara)', [
      ['de_syl_kota', 'Pulau Sylt (Westerland, Kampen & List)', 54.9079, 8.3097, 'pesisir', 'Westerland Sylt|Kampen|Wenningstedt|Keitum|List auf Sylt|Rantum|Hörnum|Morsum', 1],
      ['de_syl_pulau', 'Föhr, Amrum, Pellworm & Hallig Hooge', 54.6928, 8.5675, 'pesisir', 'Wyk auf Föhr|Wittdün (Amrum)|Pellworm|Nordstrand|Hallig Hooge|Dagebüll Hafen', 1]
    ]),
    de_helgoland: bangun(JU, 'Pulau Helgoland (Laut Utara · Bebas Mobil)', [
      ['de_hel_pulau', 'Pulau Helgoland & Düne', 54.1825, 7.8853, 'pesisir', 'Helgoland Unterland|Helgoland Oberland|Lange Anna|Hummerbuden|Helgoland Hafen|Pulau Düne (Bandara)', 1]
    ]),

    /* 5. HAMBURG (7/7 Bezirke lengkap terpisah!) */
    de_hamburg: bangun(JU, 'Hamburg (7/7 Bezirke · Pelabuhan Terbesar Jerman)', [
      ['de_ham_kota', 'Hamburg-Mitte, HafenCity & St. Pauli', 53.5511, 9.9937, 'kota', 'Rathausmarkt|Speicherstadt (UNESCO)|HafenCity|Elbphilharmonie|St. Pauli|Reeperbahn|Landungsbrücken|Port of Hamburg|Finkenwerder|Wilhelmsburg|Billstedt'],
      ['de_ham_altona', 'Altona & Blankenese', 53.5500, 9.9350, 'kota', 'Altona|Ottensen|Blankenese|Bahrenfeld|Othmarschen|Övelgönne|Rissen'],
      ['de_ham_eimsbuettel', 'Eimsbüttel & Lokstedt', 53.5760, 9.9460, 'kota', 'Eimsbüttel|Harvestehude|Rotherbaum|Lokstedt|Niendorf|Schnelsen|Eidelstedt'],
      ['de_ham_nord', 'Hamburg-Nord & Airport HAM', 53.5950, 10.0050, 'kota', 'Eppendorf|Winterhude|Alster|Barmbek|Uhlenhorst|Hamburg Airport (HAM)|Langenhorn|Ohlsdorf'],
      ['de_ham_wandsbek', 'Wandsbek & Rahlstedt', 53.5730, 10.0950, 'kota', 'Wandsbek|Rahlstedt|Volksdorf|Bramfeld|Farmsen-Berne|Sasel|Poppenbüttel'],
      ['de_ham_harburg', 'Harburg & Süderelbe', 53.4616, 9.9835, 'kota', 'Harburg|Heimfeld|Neugraben-Fischbek|Marmstorf|Wilstorf|Eißendorf'],
      ['de_ham_bergedorf', 'Bergedorf & Vierlande', 53.4880, 10.2130, 'mulus', 'Bergedorf|Lohbrügge|Allermöhe|Vierlande|Marschlande|Curslack|Kirchwerder']
    ]),

    /* 6. BREMEN (2 Hub lengkap) */
    de_bremen: bangun(JU, 'Kota Bremen (Altstadt & Weser)', [
      ['de_bre_kota', 'Bremen (5 Stadtbezirke)', 53.0793, 8.8017, 'kota', 'Bremen Marktplatz (UNESCO)|Schnoor Quarter|Viertel|Schwachhausen|Findorff|Überseestadt|Hemelingen|Vegesack|Blumenthal|Bremen Airport (BRE)']
    ]),
    de_bremerhaven: bangun(JU, 'Bremerhaven (Pelabuhan Samudra Laut Utara)', [
      ['de_brv_kota', 'Bremerhaven (Pelabuhan Kontainer & Havenwelten)', 53.5396, 8.5809, 'pesisir', 'Havenwelten|Klimahaus|Container Terminal (CT1–4)|Fischereihafen|Geestemünde|Lehe|Wulsdorf|Bremerhaven-Mitte']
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
    de_emden: bangun(JT, 'Emden, Ostfriesland & Wilhelmshaven', [
      ['de_emd_kota', 'Emden, Aurich, Leer & Wilhelmshaven', 53.3675, 7.2056, 'pesisir', 'Emden Hafen|Leer (Ostfriesland)|Aurich|Norden|Norddeich Mole (Feri Frisia Timur)|Wilhelmshaven JadeWeserPort|Jever|Wittmund|Bunde (↔ Groningen NL A280)']
    ]),
    de_ostfriesische_inseln: bangun(JT, 'Kepulauan Frisia Timur (7 Pulau Laut Utara)', [
      ['de_ofi_norderney', 'Norderney, Juist, Baltrum & Langeoog', 53.7069, 7.1476, 'pesisir', 'Norderney|Juist|Baltrum|Langeoog|Spiekeroog|Wangerooge', 1],
      ['de_ofi_borkum', 'Pulau Borkum (Frisia Timur Barat)', 53.5881, 6.6634, 'pesisir', 'Borkum Stadt|Borkum Hafen|Nordstrand Borkum|Alter Leuchtturm|Südstrand Borkum', 1]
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
      ['de_sah_harz', 'Quedlinburg, Wernigerode & Brockenbahn', 51.7894, 11.1474, 'gunung', 'Quedlinburg (UNESCO)|Wernigerode Castle|Brocken Peak (1.141m)|Schierke|Thale (Hexentanzplatz)|Halberstadt|Blankenburg (Harz)|Ballenstedt|Stolberg (Harz)']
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
      ['de_hes_kota', 'Frankfurt am Main (Stadtteile & Airport)', 50.1109, 8.6821, 'kota', 'Römerberg|Mainhatten|Bahnhofsviertel|Sachsenhausen (Frankfurt)|Bockenheim|Bornheim|Westend (Frankfurt)|Nordend|Frankfurt Airport (FRA)|Höchst|Offenbach am Main']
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
      ['de_nrw_kota', 'Köln (Altstadt, Katedral & Deutz)', 50.9375, 6.9603, 'kota', 'Cologne Cathedral (UNESCO)|Cologne Central Mosque|Altstadt Köln|Ehrenfeld|Nippes|Deutz|Lindenthal|Sülz|Mülheim|Porz|Cologne Bonn Airport (CGN)'],
      ['de_nrw_umland', 'Leverkusen, Bergisch Gladbach, Kerpen & Brühl', 51.0459, 7.0192, 'tol', 'Leverkusen|Bergisch Gladbach|Brühl (Phantasialand/UNESCO)|Hürth|Frechen|Kerpen|Pulheim|Dormagen|Gummersbach']
    ]),
    de_bonn: bangun(JS, 'Bonn & Rhein-Sieg (Mantan Ibu Kota Jerman Barat)', [
      ['de_bon_kota', 'Bonn, Königswinter & Siebengebirge', 50.7374, 7.0982, 'kota', 'Bonn Zentrum|Bad Godesberg|Beuel|Poppelsdorf|Siegburg|Troisdorf|Sankt Augustin|Königswinter (Drachenfels)|Bad Honnef|Euskirchen']
    ]),
    de_duesseldorf: bangun(JS, 'Düsseldorf, Wuppertal, Solingen & Niederrhein', [
      ['de_nrw_dusseldorf', 'Düsseldorf & Neuss', 51.2277, 6.7735, 'kota', 'Düsseldorf Altstadt|Königsallee|MedienHafen|Oberkassel|Bilk|Düsseldorf Airport (DUS)|Neuss|Ratingen|Hilden|Langenfeld'],
      ['de_nrw_bergisch', 'Wuppertal, Solingen & Remscheid', 51.2562, 7.1508, 'bukit', 'Wuppertal Schwebebahn|Elberfeld|Barmen|Solingen|Remscheid|Velbert|Mettmann'],
      ['de_nrw_niederrhein', 'Mönchengladbach, Krefeld, Grevenbroich & Kleve', 51.1805, 6.4428, 'tol', 'Mönchengladbach|Krefeld|Grevenbroich|Viersen|Nettetal|Kleve (↔ NL)|Emmerich am Rhein|Wesel|Xanten|Geldern']
    ]),
    de_dortmund: bangun(JS, 'Dortmund, Hagen & Sauerland', [
      ['de_nrw_dortmund', 'Dortmund, Hamm & Unna', 51.5136, 7.4653, 'kota', 'Dortmund Zentrum|Signal Iduna Park|Phönixsee|Hörde|Unna|Kamen|Hamm|Lünen|Castrop-Rauxel|Witten'],
      ['de_nrw_sauerland', 'Hagen, Iserlohn, Arnsberg & Winterberg (Sauerland)', 51.3671, 7.4633, 'gunung', 'Hagen|Iserlohn|Lüdenscheid|Arnsberg|Meschede|Winterberg|Willingen|Olpe|Siegen (Siegerland)|Kreuztal']
    ]),
    de_duisburg: bangun(JS, 'Duisburg, Essen, Bochum & Oberhausen (Ruhrgebiet)', [
      ['de_nrw_ruhr', 'Essen, Bochum, Dorsten & Gelsenkirchen', 51.4556, 7.0116, 'kota', 'Essen Zollverein (UNESCO)|Rüttenscheid|Kettwig|Bochum|Wattenscheid|Gelsenkirchen|Herne|Recklinghausen|Dorsten|Marl|Gladbeck|Hattingen'],
      ['de_nrw_duisburg', 'Duisburg, Oberhausen & Mülheim', 51.4344, 6.7623, 'kota', 'Duisburg Innenhafen|Duisburg Inland Port|DITIB Merkez-Moschee|Oberhausen CentrO|Mülheim a.d. Ruhr|Bottrop|Moers|Dinslaken']
    ]),
    de_aachen: bangun(JS, 'Aachen & Eifel (Dreiländereck DE/NL/BE)', [
      ['de_nrw_aachen', 'Aachen, Monschau & Düren', 50.7753, 6.0839, 'bukit', 'Aachen Cathedral (UNESCO)|Vaals Border (↔ NL/BE)|Herzogenrath|Eschweiler|Stolberg (Rheinland)|Monschau|Roetgen|Düren|Jülich|Heinsberg|Schleiden']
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
      ['de_muc_kota', 'München Zentrum & Stadtteile', 48.1351, 11.5820, 'kota', 'Marienplatz|Altstadt München|Schwabing|Maxvorstadt|Glockenbach|Sendling|Haidhausen|Bogenhausen|Nymphenburg|Freimann Mosque|Allianz Arena|Olympiapark|Pasing'],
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

  /* Total populasi nyata Jerman (Destatis 2024): ~84.614.000 jiwa di seluruh 16 Bundesländer */
  var PENDUDUK_DE = {
    /* Berlin (3,88 jt), Hamburg (1,96 jt) & Bremen (692 rb) */
    de_berlin: 3880000, de_hamburg: 1960000, de_bremen: 577000, de_bremerhaven: 115000,
    /* Brandenburg (2,582 jt) */
    de_brandenburg: 820000, de_frankfurt_oder: 340000, de_cottbus: 562000, de_eberswalde: 390000, de_neuruppin: 470000,
    /* Mecklenburg-Vorpommern (1,629 jt) */
    de_mecklenburg: 465000, de_schwerin: 410000, de_rugen: 245000, de_usedom: 229000, de_neubrandenburg: 280000,
    /* Schleswig-Holstein (2,966 jt incl. Fehmarn & Helgoland) */
    de_schleswig: 860000, de_luebeck: 615000, de_fehmarn: 13000, de_flensburg: 365000, de_husum: 1046700, de_sylt: 65000, de_helgoland: 1300,
    /* Niedersachsen (8,161 jt incl. Ostfriesische Inseln) */
    de_niedersachsen: 1960000, de_wolfsburg: 1020000, de_goettingen: 1080000, de_osnabrueck: 1380000, de_oldenburg: 920000, de_emden: 779000, de_ostfriesische_inseln: 22000, de_cuxhaven: 1000000,
    /* Sachsen-Anhalt (2,180 jt) */
    de_sachsenanhalt: 905000, de_halle: 1040000, de_harz: 235000,
    /* Sachsen (4,089 jt) */
    de_sachsen: 1230000, de_leipzig: 1185000, de_chemnitz: 1114000, de_goerlitz: 560000,
    /* Thüringen (2,122 jt) */
    de_thuringen: 762000, de_jena: 645000, de_eisenach: 715000,
    /* Hessen (6,421 jt) */
    de_hessen: 1715000, de_wiesbaden: 965000, de_darmstadt: 1385000, de_kassel: 1626000, de_fulda: 730000,
    /* NRW (18,190 jt) */
    de_nrw: 2560000, de_bonn: 1060000, de_duesseldorf: 3320000, de_dortmund: 2450000, de_duisburg: 3380000, de_aachen: 1310000, de_muenster: 1860000, de_bielefeld: 2250000,
    /* Rheinland-Pfalz (4,174 jt) */
    de_rheinland: 944000, de_koblenz: 1240000, de_trier: 660000, de_kaiserslautern: 1330000,
    /* Saarland (994 rb) */
    de_saarland: 504000, de_saarlouis: 490000,
    /* Baden-Württemberg (11,339 jt) */
    de_baden: 3250000, de_heidelberg: 1580000, de_karlsruhe: 1759000, de_freiburg: 2050000, de_konstanz: 1180000, de_ulm: 1520000,
    /* Bayern (13,435 jt) */
    de_munich: 3380000, de_garmisch: 540000, de_berchtesgaden: 890000, de_augsburg: 1465000, de_lindau: 520000, de_ingolstadt: 890000, de_nuernberg: 2090000, de_wuerzburg: 1860000, de_regensburg: 1060000, de_passau: 740000
  };

  /* Tempat ibadah nyata (Masjid & Gereja/Katedral bersejarah) di seluruh 16 Bundesländer Jerman */
  var IBADAH_DE = {
    /* Berlin, Hamburg, Bremen */
    de_ber_kota: ['Şehitlik Mosque Berlin', 'Khadija Mosque Berlin', 'Berlin Cathedral (Berliner Dom)'],
    de_ber_neukolln: ['Şehitlik Mosque Berlin', 'Dar-as-Salam Moschee Neukölln'],
    de_ber_kreuzberg: ['Omar-Ibn-Al-Khattab-Moschee', 'St. Thomas Church Kreuzberg'],
    de_ber_charlottenburg: ['Wilmersdorfer Moschee (Ahmadiyya)', 'Kaiser Wilhelm Memorial Church'],
    de_ham_kota: ['Centrum-Moschee Hamburg', 'Imam Ali Mosque Hamburg', 'St. Michaelis Church Hamburg'],
    de_ham_altona: ['Al-Nour-Moschee Hamburg', 'Christianskirche Altona'],
    de_ham_harburg: ['DITIB Harburg Moschee', 'Dreifaltigkeitskirche Harburg'],
    de_bre_kota: ['Fatih-Moschee Bremen', 'Bremen Cathedral (St. Petri Dom)'],
    de_brv_kota: ['Mevlana Moschee Bremerhaven', 'Bürgermeister-Smidt-Gedächtniskirche'],
    /* Brandenburg, MV, SH */
    de_bra_kota: ['Al-Rahma Moschee Potsdam', 'St. Nikolaikirche Potsdam'],
    de_ffo_kota: ['St. Marienkirche Frankfurt (Oder)'],
    de_cot_kota: ['Oberkirche St. Nikolai Cottbus'],
    de_mvu_kota: ['Al-Rahma Moschee Rostock', 'St. Marienkirche Rostock'],
    de_swr_kota: ['Schwerin Cathedral (Dom)', 'St. Paulskirche Schwerin'],
    de_rug_kota: ['St. Marienkirche Stralsund', 'St. Nikolai Stralsund'],
    de_sh_kota: ['Centrum-Moschee Kiel', 'St. Nikolaikirche Kiel'],
    de_lue_kota: ['DITIB Selimiye Moschee Lübeck', 'St. Marienkirche Lübeck'],
    de_fle_kota: ['St. Marienkirche Flensburg', 'Hacı Bayram Moschee Flensburg'],
    de_hus_kota: ['St. Marienkirche Husum'],
    de_syl_kota: ['St. Nicolai Westerland (Sylt)'],
    de_feh_pulau: ['St. Nikolai Kirche Burg auf Fehmarn'],
    de_hel_pulau: ['St. Nicolai Kirche Helgoland'],
    /* Niedersachsen, Sachsen-Anhalt, Sachsen, Thüringen */
    de_nds_kota: ['DITIB Merkez Moschee Hannover', 'Marktkirche Hannover'],
    de_wob_kota: ['Al-Salam Moschee Wolfsburg', 'St. Annen Kirche Wolfsburg'],
    de_wob_bs: ['Braunschweig Cathedral (Dom)', 'Ayah-Sofya Moschee Braunschweig'],
    de_goe_kota: ['St. Johanniskirche Göttingen', 'Hildesheim Cathedral (UNESCO)'],
    de_osn_kota: ['Katedral Osnabrück (St. Peter)', 'DITIB Fatih Moschee Osnabrück'],
    de_old_kota: ['St. Lamberti Kirche Oldenburg', 'DITIB Moschee Oldenburg'],
    de_emd_kota: ['Große Kirche Emden', 'DITIB Moschee Wilhelmshaven'],
    de_ofi_norderney: ['Inselkirche Norderney'],
    de_cux_kota: ['St. Petri Kirche Cuxhaven', 'St. Johannis Lüneburg'],
    de_sah_kota: ['Magdeburg Cathedral (Dom)', 'DITIB Moschee Magdeburg'],
    de_sah_halle: ['Marktkirche Unser Lieben Frauen Halle', 'Naumburg Cathedral'],
    de_sah_harz: ['Quedlinburg Stiftskirche (UNESCO)', 'St. Sylvestri Wernigerode'],
    de_sac_kota: ['Frauenkirche Dresden', 'Dresden Hofkirche', 'DITIB Fatih Moschee Dresden'],
    de_sac_leipzig: ['Thomaskirche Leipzig', 'Nikolaikirche Leipzig', 'Al-Rahman Moschee Leipzig'],
    de_sac_chemnitz: ['St. Jakobikirche Chemnitz', 'St. Marien Zwickau'],
    de_sac_lausitz: ['Peterskirche Görlitz', 'Dom St. Petri Bautzen'],
    de_thu_kota: ['Erfurt Cathedral (Dom)', 'St. Peter & Paul Weimar'],
    de_thu_jena: ['Stadtkirche St. Michael Jena'],
    de_thu_eisenach: ['Georgenkirche Eisenach'],
    /* Hessen & NRW */
    de_hes_kota: ['Abu-Bakr-Moschee Frankfurt', 'Frankfurt Cathedral (Kaiserdom)'],
    de_hes_wiesbaden: ['Marktkirche Wiesbaden', 'DITIB Moschee Wiesbaden'],
    de_hes_darmstadt: ['DITIB Emir-Sultan-Moschee Darmstadt', 'Stadtkirche Darmstadt'],
    de_hes_kassel: ['DITIB Mevlana Moschee Kassel', 'Martinskirche Kassel'],
    de_hes_fulda: ['Fulda Cathedral (Dom)', 'St. Michaelskirche Fulda'],
    de_nrw_kota: ['Cologne Central Mosque (DITIB)', 'Cologne Cathedral (UNESCO)'],
    de_bon_kota: ['Bonn Minster (Bonner Münster)', 'König-Fahd-Moschee Bonn'],
    de_nrw_dusseldorf: ['DITIB Central Mosque Düsseldorf', 'St. Lambertus Düsseldorf'],
    de_nrw_duisburg: ['DITIB Merkez-Moschee Duisburg', 'Essen Minster (UNESCO)'],
    de_nrw_ruhr: ['DITIB Fatih Moschee Essen', 'Propsteikirche St. Peter Bochum'],
    de_nrw_dortmund: ['DITIB Fatih-Moschee Dortmund', 'Reinoldikirche Dortmund'],
    de_nrw_aachen: ['Bilal-Moschee Aachen', 'Aachen Cathedral (UNESCO)'],
    de_nrw_munster: ['St. Paulus Cathedral Münster', 'DITIB Moschee Münster'],
    de_nrw_owl: ['Paderborn Cathedral (Dom)', 'Neustädter Marienkirche Bielefeld'],
    /* Rheinland-Pfalz, Saarland, BW, Bayern */
    de_rlp_kota: ['Mainz Cathedral (Dom)', 'Worms Cathedral', 'DITIB Al-Nur Moschee Mainz'],
    de_rlp_koblenz: ['Basilika St. Kastor Koblenz', 'Liebfrauenkirche Koblenz'],
    de_rlp_trier: ['Trier Cathedral (UNESCO)', 'Liebfrauenkirche Trier'],
    de_rlp_pfalz: ['Speyer Cathedral (UNESCO)', 'Stiftskirche Kaiserslautern'],
    de_saa_kota: ['Ludwigskirche Saarbrücken', 'DITIB Moschee Saarbrücken'],
    de_bw_kota: ['Stuttgart Feuerbach Mosque', 'Stiftskirche Stuttgart'],
    de_bw_heidelberg: ['Yavuz Sultan Selim Mosque Mannheim', 'Heiliggeistkirche Heidelberg'],
    de_bw_karlsruhe: ['Stadtkirche Karlsruhe', 'DITIB Moschee Karlsruhe'],
    de_bw_freiburg: ['Freiburg Minster (Münster)', 'DITIB Moschee Freiburg'],
    de_bw_bodensee: ['Konstanz Minster (Münster)'],
    de_bw_ulm: ['Ulm Minster (Menara Tertinggi Dunia)', 'Stiftskirche Tübingen'],
    de_muc_kota: ['Munich Freimann Mosque', 'Frauenkirche Munich', 'St. Peter Munich'],
    de_muc_alpen: ['St. Martin Garmisch', 'Kloster Ettal'],
    de_muc_berch: ['St. Bartholomä Königssee'],
    de_muc_augsburg: ['Augsburg Cathedral (Dom)', 'DITIB Moschee Augsburg'],
    de_muc_lindau: ['Münster Unserer Lieben Frau Lindau'],
    de_muc_ingolstadt: ['Liebfrauenmünster Ingolstadt'],
    de_muc_nuremberg: ['Eyüp-Sultan-Moschee Nürnberg', 'Frauenkirche Nürnberg'],
    de_muc_wuerz: ['Würzburg Cathedral (Dom)'],
    de_muc_bamberg: ['Bamberg Cathedral (UNESCO)'],
    de_muc_regensburg: ['Regensburg Cathedral (Dom St. Peter)'],
    de_muc_passau: ['St. Stephen Cathedral Passau']
,
    de_ber_tempelhof: ['American Church in Berlin', 'Masjid Bilal Berlin-Schöneberg'],
    de_ber_pankow: ['Gethsemanekirche Prenzlauer Berg', 'Khadija-Moschee Berlin-Pankow'],
    de_ber_reinickendorf: ['St. Rita Kirche Reinickendorf', 'Masjid Tegel Berlin'],
    de_ber_spandau: ['St.-Nikolai-Kirche Spandau', 'Meeraner Moschee Spandau'],
    de_ber_steglitz: ['Dorfkirche Dahlem', 'St. Annen Steglitz'],
    de_ber_treptow: ['Stadtkirche Köpenick', 'Schlosskirche Köpenick'],
    de_ber_lichtenberg: ['Dorfkirche Lichtenberg', 'Erlöserkirche Rummelsburg'],
    de_ber_marzahn: ['Dorfkirche Marzahn', 'Khadija-Moschee Heinersdorf'],
    de_ham_eimsbuettel: ['Christuskirche Eimsbüttel', 'Al-Nour-Moschee Hamburg-Horn'],
    de_ham_nord: ['St. Johannis Eppendorf', 'Omar-Al-Faruq-Moschee Hamburg'],
    de_ham_wandsbek: ['Christuskirche Wandsbek', 'Masjid Bilal Wandsbek'],
    de_ham_bergedorf: ['St. Petri und Pauli Bergedorf'],
    de_bra_havel: ['Dom St. Peter und Paul Brandenburg', 'St. Katharinen Brandenburg'],
    de_bra_ber_sued: ['Kreuzkirche Königs Wusterhausen', 'Dorfkirche Schönefeld'],
    de_ffo_spree: ['St. Marien Fürstenwalde', 'Nikolaikirche Eisenhüttenstadt'],
    de_cot_spreewald: ['Paul-Gerhardt-Kirche Lübben', 'Nikolaikirche Lübbenau'],
    de_cot_seenland: ['Peter-und-Paul-Kirche Senftenberg', 'Trinitatiskirche Finsterwalde'],
    de_ebe_kota: ['Maria-Magdalenen-Kirche Eberswalde', 'Kloster Chorin'],
    de_ebe_uckermark: ['St. Marien Prenzlau', 'St. Katharinen Schwedt'],
    de_nrp_kota: ['St. Nikolaus Oranienburg', 'Pfarrkirche St. Marien Neuruppin'],
    de_nrp_prignitz: ['St. Marien Wittstock', 'St. Jacobi Perleberg'],
    de_mvu_bad: ['Münster Bad Doberan', 'Pfarrkirche St. Marien Güstrow'],
    de_swr_wismar: ['St. Nikolai Wismar (UNESCO)', 'St. Georgen Wismar'],
    de_rug_pulau: ['St. Marien Bergen auf Rügen', 'St. Johannes Sassnitz'],
    de_use_greif: ['Dom St. Nikolai Greifswald', 'St. Petri Wolgast'],
    de_use_pulau: ['Kirche im Walde Heringsdorf', 'St. Petri Usedom'],
    de_nbr_kota: ['Konzertkirche St. Marien Neubrandenburg', 'St. Georgen Waren (Müritz)'],
    de_sh_ploen: ['Anscharkirche Neumünster', 'St. Marien Rendsburg'],
    de_lue_fehmarn: ['St. Michaelis Eutin', 'Stadtkirche Heiligenhafen'],
    de_syl_pulau: ['St. Nicolai Wyk auf Föhr', 'St. Clemens Nebel auf Amrum'],
    de_nds_celle: ['Stadtkirche St. Marien Celle', 'Marktkirche St. Nicolai Hameln'],
    de_goe_harz: ['Hildesheimer Dom (UNESCO)', 'Marktkirche Goslar'],
    de_ofi_borkum: ['Neue Evangelische Kirche Borkum', 'Kirche Maria Meeresstern Borkum'],
    de_cux_heide: ['St. Johannis Lüneburg', 'St. Marien Uelzen'],
    de_sah_altmark: ['Dom St. Nikolaus Stendal', 'St. Stephan Tangermünde'],
    de_sah_dessau: ['Stadtkirche St. Marien Wittenberg (UNESCO)', 'St. Johannis Dessau'],
    de_sac_schweiz: ['Meißner Dom', 'St. Marien Pirna'],
    de_sac_erz: ['St. Annenkirche Annaberg-Buchholz', 'Bergkirche Seiffen'],
    de_hes_marburg: ['Elisabethkirche Marburg', 'Wetzlarer Dom'],
    de_nrw_umland: ['Herz-Jesu-Kirche Leverkusen', 'St. Laurentius Bergisch Gladbach'],
    de_nrw_bergisch: ['Moschee Wuppertal-Elberfeld', 'Stadtkirche Solingen'],
    de_nrw_niederrhein: ['Münster St. Vitus Mönchengladbach', 'St. Dionysius Krefeld'],
    de_nrw_sauerland: ['Johanniskirche Hagen', 'Propsteikirche Arnsberg'],
    de_rlp_ring: ['St. Nikolaus Adenau', 'St. Antonius Daun'],
    de_saa_saarlouis: ['St. Ludwig Saarlouis', 'St. Marien Neunkirchen'],
    de_bw_neckar: ['Kilianskirche Heilbronn', 'Evangelische Stadtkirche Ludwigsburg'],
    de_bw_schwarzwald: ['Münster St. Jakob Titisee-Neustadt', 'Wallfahrtskirche Maria in der Tanne Triberg'],
    de_muc_umland: ['Freisinger Dom', 'St. Jakob Dachau']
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
