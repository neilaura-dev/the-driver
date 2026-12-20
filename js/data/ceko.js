/* ceko.js — Peta Wilayah Republik Ceko (Česko) LENGKAP 14/14 Region (Praha + 13 Kraje) hingga level okres & kota/desa.
   Menghubungkan Austria (Mikulov/Dolní Dvořiště), Slovakia (Lanžhot), Polandia (Náchod/Bohumín), dan Jerman (Rozvadov/Petrovice). Zona waktu CET (UTC+1). */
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

  var CB = 'Bohemia (Praha, Plzeň, Karlovy Vary & České Budějovice · 8 Region)';
  var CZ_BOHEMIA = {
    cz_praha: bangun(CB, 'Prague / Praha (Ibu Kota · Distrik Praha 1–10)', [
      ['cz_prg_kota', 'Praha 1–10 (Staré Město, Malá Strana, Vinohrady & Černý Most)', 50.0755, 14.4378, 'kota', 'Staré Město|Malá Strana|Hradčany Castle|Nové Město|Vinohrady|Žižkov|Smíchov|Karlín|Holešovice|Černý Most Mosque']
    ]),
    cz_stredocesky: bangun(CB, 'Central Bohemia (Kladno, Mladá Boleslav, Kutná Hora & Kolín)', [
      ['cz_stc_kota', 'Kutná Hora, Kolín, Mladá Boleslav & Kladno', 49.9484, 15.2682, 'tol', 'Kutná Hora (UNESCO)|Kolín|Poděbrady|Nymburk|Mladá Boleslav Škoda|Kladno|Beroun|Karlštejn|Příbram|Benešov|Mělník']
    ]),
    cz_jihocesky: bangun(CB, 'South Bohemia (České Budějovice, Český Krumlov, Tábor & Písek)', [
      ['cz_jhc_kota', 'České Budějovice, Český Krumlov, Tábor & Třeboň', 48.9745, 14.4743, 'bukit', 'České Budějovice|Hluboká nad Vltavou|Český Krumlov (UNESCO)|Lipno|Dolní Dvořiště (↔ Austria)|Tábor|Písek|Strakonice|Jindřichův Hradec|Třeboň']
    ]),
    cz_plzensky: bangun(CB, 'Plzeň Region (Plzeň, Klatovy, Domažlice & Šumava)', [
      ['cz_plz_kota', 'Plzeň, Klatovy, Tachov & Rozvadov D5', 49.7384, 13.3736, 'tol', 'Plzeň|Rokycany|Klatovy|Sušice Šumava|Domažlice|Tachov|Rozvadov D5 (↔ Bavaria Jerman)|Stříbro|Železná Ruda']
    ]),
    cz_karlovarsky: bangun(CB, 'Karlovy Vary (Segitiga Spa Bohemia: Karlovy Vary, Mariánské Lázně & Cheb)', [
      ['cz_kv_kota', 'Karlovy Vary, Sokolov, Cheb & Mariánské Lázně', 50.2327, 12.8712, 'bukit', 'Karlovy Vary (UNESCO)|Loket|Sokolov|Cheb|Františkovy Lázně|Mariánské Lázně|Ostrov|Aš|Boží Dar']
    ]),
    cz_ustecky: bangun(CB, 'Ústí nad Labem (Děčín, Teplice, Most, Chomutov & Litoměřice)', [
      ['cz_ust_kota', 'Ústí nad Labem, Děčín, Teplice & Most', 50.6607, 14.0323, 'bukit', 'Ústí nad Labem|Petrovice D8 (↔ Dresden Jerman)|Děčín|Hřensko Pravčická Brána|Teplice|Most|Chomutov|Litoměřice|Terezín|Louny']
    ]),
    cz_liberecky: bangun(CB, 'Liberec (Liberec, Jablonec, Česká Lípa & Turnov)', [
      ['cz_lib_kota', 'Liberec, Jablonec, Semily & Česká Lípa', 50.7663, 15.0543, 'gunung', 'Liberec Ještěd|Jablonec nad Nisou|Harrachov|Tanvald|Turnov Bohemian Paradise|Semily|Česká Lípa|Nový Bor|Frýdlant']
    ]),
    cz_kralovehradecky: bangun(CB, 'Hradec Králové (Hradec Králové, Trutnov, Náchod & Krkonoše)', [
      ['cz_khk_kota', 'Hradec Králové, Trutnov, Náchod & Jičín', 50.2104, 15.8252, 'bukit', 'Hradec Králové|Jičín|Trutnov|Špindlerův Mlýn|Pec pod Sněžkou|Náchod (↔ Polandia)|Adršpach|Broumov|Rychnov nad Kněžnou']
    ])
  };

  var CM = 'Bohemia Timur & Moravia–Silesia (6 Region)';
  var CZ_MORAVIA = {
    cz_pardubicky: bangun(CM, 'Pardubice (Pardubice, Chrudim, Svitavy & Litomyšl)', [
      ['cz_par_kota', 'Pardubice, Chrudim, Litomyšl & Ústí nad Orlicí', 50.0343, 15.7812, 'mulus', 'Pardubice|Chrudim|Vysoké Mýto|Litomyšl (UNESCO)|Svitavy|Polička|Ústí nad Orlicí|Česká Třebová|Dolní Morava']
    ]),
    cz_vysocina: bangun(CM, 'Vysočina (Jihlava, Třebíč, Telč & Žďár nad Sázavou)', [
      ['cz_vys_kota', 'Jihlava, Třebíč, Telč & Havlíčkův Brod', 49.3961, 15.5912, 'bukit', 'Jihlava|Telč (UNESCO)|Třebíč (UNESCO)|Žďár nad Sázavou (UNESCO)|Havlíčkův Brod|Pelhřimov|Velké Meziříčí|Humpolec']
    ]),
    cz_jihomoravsky: bangun(CM, 'South Moravia (Brno, Znojmo, Břeclav, Hodonín & Mikulov)', [
      ['cz_jhm_kota', 'Brno, Blansko, Vyškov & Znojmo', 49.1951, 16.6068, 'kota', 'Brno Špilberk|Brno Mosque|Blansko Moravian Karst|Vyškov|Slavkov u Brna|Znojmo|Mikulov (↔ Austria)|Břeclav|Lednice–Valtice (UNESCO)|Lanžhot D2 (↔ Slovakia)|Hodonín']
    ]),
    cz_olomoucky: bangun(CM, 'Olomouc (Olomouc, Prostějov, Přerov, Šumperk & Jeseník)', [
      ['cz_olo_kota', 'Olomouc, Prostějov, Přerov & Jeseník', 49.5938, 17.2509, 'kota', 'Olomouc (UNESCO)|Bouzov Castle|Prostějov|Přerov|Hranice|Šumperk|Zábřeh|Jeseník|Litovel']
    ]),
    cz_zlinsky: bangun(CM, 'Zlín (Zlín, Kroměříž, Uherské Hradiště & Vsetín)', [
      ['cz_zln_kota', 'Zlín, Kroměříž, Uherské Hradiště & Rožnov', 49.2264, 17.6667, 'bukit', 'Zlín|Otrokovice|Kroměříž (UNESCO)|Uherské Hradiště|Uherský Brod|Luhačovice|Vsetín|Valašské Meziříčí|Rožnov pod Radhoštěm']
    ]),
    cz_moravskoslezsky: bangun(CM, 'Moravia–Silesia (Ostrava, Opava, Karviná, Frýdek-Místek & Bohumín)', [
      ['cz_msk_kota', 'Ostrava, Opava, Karviná & Frýdek-Místek', 49.8209, 18.2625, 'tol', 'Ostrava Dolní Vítkovice|Havířov|Karviná|Bohumín D1 (↔ Polandia)|Český Těšín|Třinec|Frýdek-Místek|Opava|Nový Jičín|Štramberk|Krnov']
    ])
  };

  var PENDUDUK_CZ = {
    cz_praha: 1384000, cz_stredocesky: 1455000, cz_jihomoravsky: 1226000, cz_moravskoslezsky: 1189000,
    cz_ustecky: 811000, cz_jihocesky: 654000, cz_olomoucky: 632000, cz_plzensky: 613000,
    cz_zlinsky: 580000, cz_kralovehradecky: 556000, cz_pardubicky: 530000, cz_vysocina: 517000,
    cz_liberecky: 450000, cz_karlovarsky: 295000
  };
  var IBADAH_CZ = {
    cz_prg_kota: ['Islamic Center Prague (Černý Most)', 'St. Vitus Cathedral Prague'],
    cz_stc_kota: ['St. Barbara\'s Church Kutná Hora (UNESCO)'],
    cz_jhc_kota: ['St. Nicholas Cathedral České Budějovice'],
    cz_plz_kota: ['Cathedral of St. Bartholomew Plzeň'],
    cz_kv_kota: ['Church of St. Mary Magdalene Karlovy Vary'],
    cz_ust_kota: ['Church of the Assumption Ústí nad Labem', 'Teplice Mosque'],
    cz_lib_kota: ['St. Anthony Church Liberec'],
    cz_khk_kota: ['Holy Spirit Cathedral Hradec Králové'],
    cz_par_kota: ['St. Bartholomew Church Pardubice'],
    cz_vys_kota: ['Basilica of St. Procopius Třebíč (UNESCO)'],
    cz_jhm_kota: ['Brno Mosque', 'Cathedral of St. Peter and Paul Brno'],
    cz_olo_kota: ['Saint Wenceslas Cathedral Olomouc'],
    cz_zln_kota: ['Basilica of Velehrad (Zlín)'],
    cz_msk_kota: ['Cathedral of the Divine Saviour Ostrava']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_CZ, { luarNegeri: true, negara: 'cz', penduduk: PENDUDUK_CZ }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('cz_bohemia', 'Republik Ceko: Bohemia (8 Region)', CZ_BOHEMIA);
  daftar('cz_moravia', 'Republik Ceko: Moravia & Silesia (6 Region)', CZ_MORAVIA);
})(typeof window !== 'undefined' ? window : this);
