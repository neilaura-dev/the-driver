/* jerman.js — Peta Wilayah Republik Federal Jerman (Deutschland) LENGKAP 16/16 Negara Bagian (Bundesländer) hingga level distrik (Bezirk/Kreis) & kota/desa (Stadt/Gemeinde).
   Menghubungkan Polandia, Ceko, Austria, Swiss, Prancis, Luksemburg, Belgia, Belanda, dan Denmark. Zona waktu CET (UTC+1). */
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

  var JU = 'Jerman Utara & Laut Baltik/Utara (5 Bundesländer)';
  var DE_UTARA = {
    de_berlin: bangun(JU, 'Berlin (Ibu Kota · 12 Distrik / Bezirke)', [
      ['de_ber_kota', 'Berlin-Mitte (Pusat Ibu Kota)', 52.5200, 13.4050, 'kota', 'Mitte|Brandenburg Gate|Alexanderplatz|Tiergarten|Moabit|Wedding|Gesundbrunnen|Hansaviertel'],
      ['de_ber_charlottenburg', 'Charlottenburg-Wilmersdorf', 52.5075, 13.2849, 'kota', 'Charlottenburg|Wilmersdorf|Kurfürstendamm|Grunewald|Westend|Halensee|Schmargendorf'],
      ['de_ber_kreuzberg', 'Friedrichshain-Kreuzberg', 52.4986, 13.4033, 'kota', 'Kreuzberg|Friedrichshain|Oberbaumbrücke|East Side Gallery|Bergmannkiez|Boxhagener Platz'],
      ['de_ber_neukolln', 'Neukölln & Tempelhof-Schöneberg', 52.4812, 13.4351, 'kota', 'Neukölln|Şehitlik Mosque|Tempelhof|Schöneberg|Britz|Buckow|Rudow|Mariendorf|Lichtenrade'],
      ['de_ber_pankow', 'Pankow & Prenzlauer Berg', 52.5693, 13.4017, 'kota', 'Prenzlauer Berg|Pankow|Weißensee|Niederschönhausen|Buch|Karow|Blankenburg|Rosenthal'],
      ['de_ber_spandau', 'Spandau & Steglitz-Zehlendorf', 52.5358, 13.2003, 'mulus', 'Spandau|Kladow|Gatow|Steglitz|Zehlendorf|Dahlem|Wannsee|Lichterfelde|Nikolassee'],
      ['de_ber_treptow', 'Treptow-Köpenick & Lichtenberg', 52.4457, 13.5754, 'mulus', 'Köpenick|Müggelsee|Adlershof|Treptow|Lichtenberg|Karlshorst|Marzahn|Hellersdorf|Rahnsdorf']
    ]),
    de_brandenburg: bangun(JU, 'Brandenburg (Potsdam, Spreewald & Perbatasan Polandia)', [
      ['de_bra_kota', 'Potsdam (Ibu Kota Brandenburg)', 52.3906, 13.0645, 'kota', 'Potsdam Altstadt|Sanssouci|Babelsberg|Bornstedt|Sacrow|Fahrland|Golm|Werder (Havel)'],
      ['de_bra_frankfurt', 'Frankfurt (Oder) & Oder-Spree', 52.3471, 14.5506, 'tol', 'Frankfurt (Oder)|Świecko Border (↔ Polandia)|Eisenhüttenstadt|Fürstenwalde|Beeskow|Erkner|Storkow'],
      ['de_bra_cottbus', 'Cottbus & Spreewald (Lausitz)', 51.7563, 14.3329, 'mulus', 'Cottbus|Lübbenau|Lübben|Burg (Spreewald)|Guben|Forst|Spremberg|Senftenberg|Finsterwalde'],
      ['de_bra_barnim', 'Barnim, Uckermark & Oberhavel', 52.8331, 13.8165, 'mulus', 'Eberswalde|Bernau|Oranienburg|Prenzlau|Schwedt|Templin|Angermünde|Chorin|Wandlitz'],
      ['de_bra_havel', 'Brandenburg an der Havel & Prignitz', 52.4125, 12.5316, 'mulus', 'Brandenburg a.d. Havel|Rathenow|Neuruppin|Wittstock|Perleberg|Wittenberge|Nauen|Falkensee']
    ]),
    de_mecklenburg: bangun(JU, 'Mecklenburg-Vorpommern (Rostock, Schwerin & Pulau Rügen)', [
      ['de_mvu_kota', 'Rostock & Warnemünde', 54.0924, 12.0991, 'pesisir', 'Rostock Altstadt|Warnemünde|Rostock Port (↔ Gedser Denmark)|Bad Doberan|Kühlungsborn|Graal-Müritz|Güstrow'],
      ['de_mvu_schwerin', 'Schwerin & Wismar', 53.6355, 11.4012, 'mulus', 'Schwerin Castle|Wismar (UNESCO)|Ludwigslust|Parchim|Boizenburg|Gadebusch|Poel'],
      ['de_mvu_rugen', 'Pulau Rügen & Stralsund (Vorpommern)', 54.4167, 13.4333, 'pesisir', 'Stralsund (UNESCO)|Bergen auf Rügen|Binz|Sassnitz|Kap Arkona|Sellin|Göhren|Putbus', 1],
      ['de_mvu_usedom', 'Greifswald, Usedom & Neubrandenburg', 54.0865, 13.3923, 'pesisir', 'Greifswald|Heringsdorf Usedom|Ahlbeck|Wolgast|Neubrandenburg|Waren (Müritz)|Neustrelitz|Pasewalk']
    ]),
    de_schleswig: bangun(JU, 'Schleswig-Holstein (Kiel, Lübeck, Flensburg & Sylt)', [
      ['de_sh_kota', 'Kiel & Terusan Kiel', 54.3233, 10.1228, 'pesisir', 'Kiel Zentrum|Kiel Canal Holtenau|Laboe|Eckernförde|Plön|Preetz|Rendsburg|Neumünster'],
      ['de_sh_lubeck', 'Lübeck & Ostholstein', 53.8655, 10.6866, 'pesisir', 'Lübeck Holstentor (UNESCO)|Travemünde|Timmendorfer Strand|Eutin|Neustadt|Fehmarn (↔ Denmark)|Bad Segeberg'],
      ['de_sh_flensburg', 'Flensburg & Nordfriesland', 54.7937, 9.4469, 'pesisir', 'Flensburg|Harrislee A7 (↔ Denmark)|Schleswig|Kappeln|Husum|Niebüll|St. Peter-Ording|Heide'],
      ['de_sh_sylt', 'Pulau Sylt & Kepulauan Frisia Utara', 54.9079, 8.3097, 'pesisir', 'Westerland Sylt|Kampen|List|Keitum|Wyk auf Föhr|Amrum|Helgoland', 1]
    ]),
    de_hamburg: bangun(JU, 'Hamburg (7 Distrik · Pelabuhan Terbesar Jerman)', [
      ['de_ham_kota', 'Hamburg-Mitte & HafenCity', 53.5511, 9.9937, 'kota', 'Rathausmarkt|Speicherstadt (UNESCO)|HafenCity|Elbphilharmonie|St. Pauli|Reeperbahn|Port of Hamburg|Finkenwerder'],
      ['de_ham_altona', 'Altona & Eimsbüttel', 53.5500, 9.9350, 'kota', 'Altona|Ottensen|Blankenese|Bahrenfeld|Eimsbüttel|Harvestehude|Rotherbaum|Lokstedt'],
      ['de_ham_nord', 'Hamburg-Nord, Wandsbek & Harburg', 53.5880, 10.0050, 'kota', 'Eppendorf|Winterhude|Barmbek|Fuhlsbüttel Airport|Wandsbek|Bergedorf|Harburg|Wilhelmsburg']
    ])
  };

  var JT = 'Jerman Tengah, Timur & Barat Daya (6 Bundesländer)';
  var DE_TENGAH = {
    de_niedersachsen: bangun(JT, 'Lower Saxony / Niedersachsen (Hanover, Wolfsburg & Laut Utara)', [
      ['de_nds_kota', 'Hanover (Ibu Kota Niedersachsen)', 52.3759, 9.7320, 'kota', 'Hanover Mitte|Herrenhausen|Linden|Langenhagen|Laatzen|Garbsen|Lehrte|Celle'],
      ['de_nds_wolfsburg', 'Wolfsburg & Braunschweig', 52.4227, 10.7865, 'tol', 'Wolfsburg Autostadt|Fallersleben|Braunschweig|Salzgitter|Wolfenbüttel|Helmstedt|Gifhorn'],
      ['de_nds_gottingen', 'Göttingen, Hildesheim & Harz', 51.5413, 9.9158, 'bukit', 'Göttingen|Goslar (UNESCO)|Hildesheim|Hameln|Einbeck|Clausthal-Zellerfeld|Northeim'],
      ['de_nds_osnabruck', 'Osnabrück, Oldenburg & Emsland', 52.2799, 8.0472, 'tol', 'Osnabrück|Oldenburg|Lingen|Meppen|Papenburg|Nordhorn|Bad Bentheim (↔ Belanda)|Vechta'],
      ['de_nds_ostfriesland', 'Ostfriesland & Lüneburger Heide', 53.3675, 7.2056, 'pesisir', 'Emden|Aurich|Leer|Wilhelmshaven|Cuxhaven|Norderney|Lüneburg|Stade|Soltau']
    ]),
    de_bremen: bangun(JT, 'Bremen & Bremerhaven (Pelabuhan Laut Utara)', [
      ['de_bre_kota', 'Kota Bremen', 53.0793, 8.8017, 'kota', 'Bremen Marktplatz|Schnoor Quarter|Viertel|Schwachhausen|Überseestadt|Vegesack|Blumenthal'],
      ['de_bre_haven', 'Bremerhaven (Pelabuhan Samudra)', 53.5396, 8.5809, 'pesisir', 'Bremerhaven Havenwelten|Container Terminal|Fischereihafen|Geestemünde|Lehe|Wulsdorf']
    ]),
    de_sachsenanhalt: bangun(JT, 'Saxony-Anhalt (Magdeburg, Halle, Wittenberg & Harz)', [
      ['de_sah_kota', 'Magdeburg & Börde', 52.1205, 11.6276, 'kota', 'Magdeburg Cathedral|Grüne Zitadelle|Schönebeck|Burg|Haldensleben|Stendal|Tangermünde|Salzwedel'],
      ['de_sah_halle', 'Halle (Saale) & Dessau-Roßlau', 51.4969, 11.9688, 'tol', 'Halle (Saale)|Dessau Bauhaus (UNESCO)|Lutherstadt Wittenberg|Bitterfeld|Merseburg|Naumburg|Weißenfels'],
      ['de_sah_harz', 'Harz: Quedlinburg & Wernigerode', 51.7894, 11.1474, 'gunung', 'Quedlinburg (UNESCO)|Wernigerode|Brocken Peak|Thale|Halberstadt|Blankenburg|Sangerhausen']
    ]),
    de_sachsen: bangun(JT, 'Saxony / Sachsen (Dresden, Leipzig, Chemnitz & Görlitz)', [
      ['de_sac_kota', 'Dresden & Sächsische Schweiz', 51.0504, 13.7373, 'kota', 'Dresden Altstadt|Frauenkirche|Neustadt|Blasewitz|Meißen|Pirna|Bad Schandau|Bastei|Radebeul'],
      ['de_sac_leipzig', 'Leipzig & Nordsachsen', 51.3397, 12.3731, 'kota', 'Leipzig Zentrum|Plagwitz|Connewitz|Gohlis|Markkleeberg|Delitzsch|Torgau|Grimma|Borna'],
      ['de_sac_chemnitz', 'Chemnitz, Zwickau & Erzgebirge', 50.8278, 12.9214, 'bukit', 'Chemnitz|Zwickau|Plauen|Freiberg|Annaberg-Buchholz|Aue|Seiffen|Oberwiesenthal'],
      ['de_sac_lausitz', 'Görlitz & Bautzen (Oberlausitz)', 51.1506, 14.9687, 'tol', 'Görlitz (↔ Zgorzelec Polandia)|Bautzen|Zittau|Hoyerswerda|Kamenz|Löbau|Bad Muskau']
    ]),
    de_thuringen: bangun(JT, 'Thuringia / Thüringen (Erfurt, Weimar, Jena & Wartburg)', [
      ['de_thu_kota', 'Erfurt & Weimar', 50.9848, 11.0299, 'kota', 'Erfurt Krämerbrücke|Erfurt Cathedral|Weimar Bauhaus|Apolda|Arnstadt|Gotha|Sömmerda'],
      ['de_thu_jena', 'Jena, Gera & Saaleland', 50.9271, 11.5892, 'bukit', 'Jena|Gera|Altenburg|Saalfeld|Rudolstadt|Kahla|Eisenberg|Greiz'],
      ['de_thu_eisenach', 'Eisenach, Suhl & Thüringer Wald', 50.9746, 10.3150, 'gunung', 'Eisenach|Wartburg Castle (UNESCO)|Suhl|Oberhof|Meiningen|Ilmenau|Schmalkalden|Nordhausen|Mühlhausen']
    ]),
    de_hessen: bangun(JT, 'Hesse / Hessen (Frankfurt, Wiesbaden, Darmstadt & Kassel)', [
      ['de_hes_kota', 'Frankfurt am Main (Pusat Keuangan Eropa)', 50.1109, 8.6821, 'kota', 'Römerberg|Mainhatten|Sachsenhausen|Bockenheim|Bornheim|Frankfurt Airport|Höchst|Offenbach'],
      ['de_hes_wiesbaden', 'Wiesbaden, Taunus & Rheingau', 50.0782, 8.2398, 'bukit', 'Wiesbaden|Rüdesheim am Rhein|Eltville|Bad Homburg|Oberursel|Königstein|Limburg|Idstein'],
      ['de_hes_darmstadt', 'Darmstadt, Hanau & Odenwald', 49.8728, 8.6512, 'tol', 'Darmstadt Mathildenhöhe|Hanau|Bensheim|Heppenheim|Michelstadt|Rüsselsheim|Langen'],
      ['de_hes_kassel', 'Kassel, Marburg, Gießen & Fulda', 51.3127, 9.4797, 'bukit', 'Kassel Wilhelmshöhe (UNESCO)|Marburg|Gießen|Wetzlar|Fulda|Bad Hersfeld|Korbach|Fritzlar']
    ])
  };

  var JS = 'Jerman Barat & Selatan: Rhine–Bavaria (5 Bundesländer)';
  var DE_SELATAN = {
    de_nrw: bangun(JS, 'North Rhine-Westphalia (Köln / Cologne, Düsseldorf, Ruhr & Aachen)', [
      ['de_nrw_kota', 'Köln / Cologne & Bonn', 50.9375, 6.9603, 'kota', 'Cologne Cathedral (UNESCO)|Cologne Central Mosque|Ehrenfeld|Deutz|Lindenthal|Bonn|Bad Godesberg|Brühl|Leverkusen'],
      ['de_nrw_dusseldorf', 'Düsseldorf, Neuss & Wuppertal', 51.2277, 6.7735, 'kota', 'Düsseldorf Altstadt|Königsallee|MedienHafen|Oberkassel|Neuss|Wuppertal|Solingen|Remscheid|Mönchengladbach|Krefeld'],
      ['de_nrw_ruhr', 'Ruhrgebiet (Dortmund, Essen, Duisburg & Bochum)', 51.5136, 7.4653, 'kota', 'Dortmund|Essen Zollverein (UNESCO)|Duisburg Inland Port|Bochum|Gelsenkirchen|Oberhausen|Mülheim|Hagen|Recklinghausen'],
      ['de_nrw_aachen', 'Aachen & Eifel (Perbatasan Belanda/Belgia)', 50.7753, 6.0839, 'bukit', 'Aachen Cathedral (UNESCO)|Vaals Border (↔ NL/BE)|Monschau|Düren|Jülich|Eschweiler|Euskirchen'],
      ['de_nrw_munster', 'Münsterland & Ostwestfalen-Lippe', 51.9607, 7.6261, 'tol', 'Münster|Bielefeld|Paderborn|Detmold|Gütersloh|Minden|Bocholt|Rheine|Siegen']
    ]),
    de_rheinland: bangun(JS, 'Rhineland-Palatinate (Mainz, Koblenz, Trier & Lembah Rhine)', [
      ['de_rlp_kota', 'Mainz, Worms & Rheinhessen', 49.9929, 8.2473, 'kota', 'Mainz Altstadt|Bingen|Ingelheim|Worms|Alzey|Bad Kreuznach|Oppenheim'],
      ['de_rlp_koblenz', 'Koblenz, Mittelrhein & Eifel', 50.3569, 7.5890, 'bukit', 'Koblenz Deutsches Eck|Boppard|Bacharach|St. Goar Loreley|Cochem Mosel|Nürburgring|Andernach|Neuwied'],
      ['de_rlp_trier', 'Trier & Mosel (Perbatasan Luksemburg)', 49.7499, 6.6371, 'bukit', 'Trier Porta Nigra (UNESCO)|Bernkastel-Kues|Wittlich|Bitburg|Saarburg|Wasserbillig (↔ Luksemburg)'],
      ['de_rlp_pfalz', 'Kaiserslautern, Ludwigshafen & Pfalz', 49.4401, 7.7491, 'tol', 'Kaiserslautern|Ludwigshafen|Speyer Cathedral (UNESCO)|Neustadt a.d. Weinstraße|Landau|Pirmasens|Zweibrücken']
    ]),
    de_saarland: bangun(JS, 'Saarland (Saarbrücken, Völklingen & Saarschleife)', [
      ['de_saa_kota', 'Saarbrücken & Völklingen', 49.2402, 6.9969, 'kota', 'Saarbrücken St. Johanner Markt|Völklingen Ironworks (UNESCO)|Goldene Bremm (↔ Metz Prancis)|Sulzbach|Püttlingen'],
      ['de_saa_saarlouis', 'Saarlouis, Merzig & Homburg', 49.3137, 6.7524, 'bukit', 'Saarlouis|Merzig|Saarschleife Mettlach|Homburg|Neunkirchen|St. Wendel|Blieskastel']
    ]),
    de_baden: bangun(JS, 'Baden-Württemberg (Stuttgart, Heidelberg, Black Forest & Bodensee)', [
      ['de_bw_kota', 'Stuttgart & Neckar-Otomotif', 48.7758, 9.1829, 'kota', 'Stuttgart Mitte|Bad Cannstatt|Mercedes-Benz Museum|Zuffenhausen Porsche|Esslingen|Ludwigsburg|Sindelfingen|Böblingen|Tübingen'],
      ['de_bw_heidelberg', 'Heidelberg, Mannheim & Karlsruhe', 49.3988, 8.6724, 'kota', 'Heidelberg Castle|Mannheim Quadrate|Karlsruhe|Baden-Baden|Pforzheim|Schwetzingen|Sinsheim|Heilbronn'],
      ['de_bw_freiburg', 'Freiburg & Black Forest (Schwarzwald)', 47.9990, 7.8421, 'gunung', 'Freiburg im Breisgau|Titisee-Neustadt|Triberg|Offenburg|Rust Europa-Park|Lörrach (↔ Basel Swiss)|Villingen-Schwenningen'],
      ['de_bw_bodensee', 'Konstanz, Ulm & Bodensee (Danau Constance)', 47.6779, 9.1732, 'mulus', 'Konstanz (↔ Swiss)|Meersburg|Friedrichshafen|Ravensburg|Ulm Münster|Reutlingen|Sigmaringen']
    ]),
    de_munich: bangun(JS, 'Bavaria / Bayern (München / Munich, Nürnberg, Augsburg & Alpen)', [
      ['de_muc_kota', 'München / Munich (Ibu Kota Bayern)', 48.1351, 11.5820, 'kota', 'Marienplatz|Schwabing|Maxvorstadt|Glockenbach|Sendling|Nymphenburg|Freimann Mosque|Allianz Arena|Dachau|Freising Airport'],
      ['de_muc_alpen', 'Alpen Bayern: Garmisch, Füssen & Berchtesgaden', 47.4917, 11.0955, 'gunung', 'Füssen|Neuschwanstein Castle|Garmisch-Partenkirchen|Zugspitze|Mittenwald|Tegernsee|Bad Tölz|Berchtesgaden|Königssee|Rosenheim'],
      ['de_muc_augsburg', 'Augsburg, Ingolstadt & Allgäu', 48.3705, 10.8978, 'tol', 'Augsburg Fuggerei|Ingolstadt Audi|Kempten|Lindau Bodensee|Memmingen|Oberstdorf|Landsberg am Lech'],
      ['de_muc_nuremberg', 'Nürnberg / Nuremberg, Bamberg & Würzburg', 49.4521, 11.0767, 'kota', 'Nuremberg Altstadt|Fürth|Erlangen|Bamberg (UNESCO)|Würzburg Residenz|Rothenburg ob der Tauber|Bayreuth|Coburg|Aschaffenburg'],
      ['de_muc_regensburg', 'Regensburg, Passau & Bayerischer Wald', 49.0134, 12.1016, 'mulus', 'Regensburg (UNESCO)|Passau (↔ Austria)|Landshut|Straubing|Deggendorf|Zwiesel|Amberg|Weiden']
    ])
  };

  var PENDUDUK_DE = {
    de_nrw: 18190000, de_munich: 13430000, de_baden: 11340000, de_niedersachsen: 8160000,
    de_hessen: 6420000, de_rheinland: 4170000, de_sachsen: 4090000, de_berlin: 3780000,
    de_schleswig: 2960000, de_brandenburg: 2580000, de_sachsenanhalt: 2180000, de_thuringen: 2120000,
    de_hamburg: 1910000, de_mecklenburg: 1630000, de_saarland: 995000, de_bremen: 690000
  };
  var IBADAH_DE = {
    de_ber_kota: ['Şehitlik Mosque Berlin', 'Khadija Mosque Berlin', 'Berlin Cathedral'],
    de_ber_neukolln: ['Şehitlik Mosque Berlin', 'Dar-as-Salam Moschee Neukölln'],
    de_ham_kota: ['Centrum-Moschee Hamburg', 'St. Michaelis Church Hamburg'],
    de_hes_kota: ['Abu-Bakr-Moschee Frankfurt', 'Frankfurt Cathedral'],
    de_nrw_kota: ['Cologne Central Mosque (DITIB)', 'Cologne Cathedral'],
    de_nrw_ruhr: ['DITIB Merkez-Moschee Duisburg', 'Essen Minster'],
    de_bw_kota: ['Stuttgart Feuerbach Mosque', 'Stiftskirche Stuttgart'],
    de_muc_kota: ['Munich Freimann Mosque', 'Frauenkirche Munich']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_DE, { luarNegeri: true, negara: 'de', penduduk: PENDUDUK_DE }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('de_utara', 'Jerman Utara: Berlin & Laut Baltik (5 Bundesländer)', DE_UTARA);
  daftar('de_tengah', 'Jerman Tengah & Timur (6 Bundesländer)', DE_TENGAH);
  daftar('de_selatan', 'Jerman Barat & Selatan: Rhine–Bavaria (5 Bundesländer)', DE_SELATAN);
})(typeof window !== 'undefined' ? window : this);
