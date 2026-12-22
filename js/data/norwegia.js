/* norwegia.js — Peta Wilayah Norwegia 100% (15 Fylker / Counties resmi) hingga level kommune & kota/desa. */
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
  var P = 'Norwegia (15 Fylker)';
  var DATA = {
    no_oslo: bangun(P, 'Oslo (Ibu Kota · 15 Bydeler & Pelabuhan Oslo)', [
      ['no_osl_kota', 'Oslo Sentrum, Grünerløkka, Frogner & Holmenkollen', 59.9139, 10.7522, 'kota', 'Karl Johans Gate|Bjørvika Opera House|Grønland Mosque|Grünerløkka|Frogner Vigeland|Majorstuen|Holmenkollen|Bygdøy|Oslo Port (↔ Kiel/Copenhagen)', 0]
    ]),
    no_akershus: bangun(P, 'Akershus (Bærum, Asker, Lillestrøm, Ski & Gardermoen)', [
      ['no_ake_kota', 'Lillestrøm, Bærum, Asker, Jessheim & Drøbak', 59.9560, 11.0504, 'tol', 'Lillestrøm|Lørenskog|Sandvika Bærum|Asker|Ski Nordre Follo|Drøbak|Jessheim|Gardermoen Airport|Eidsvoll|Ås', 0]
    ]),
    no_ostfold: bangun(P, 'Østfold (Fredrikstad, Sarpsborg, Moss & Halden)', [
      ['no_ost_kota', 'Fredrikstad, Sarpsborg, Moss, Askim & Halden', 59.2181, 10.9298, 'mulus', 'Fredrikstad Gamlebyen|Sarpsborg|Moss (↔ Horten)|Rygge|Askim|Mysen|Halden|Svinesund Bridge E6 (↔ Gothenburg Swedia)|Hvaler', 0]
    ]),
    no_buskerud: bangun(P, 'Buskerud (Drammen, Kongsberg, Hønefoss & Hallingdal)', [
      ['no_bus_kota', 'Drammen, Kongsberg, Hønefoss, Gol & Geilo', 59.7440, 10.2045, 'gunung', 'Drammen|Lier|Kongsberg|Hønefoss Ringerike|Modum|Nesbyen|Gol|Hemsedal|Ål|Geilo Hardangervidda', 0]
    ]),
    no_innlandet: bangun(P, 'Innlandet (Hamar, Lillehammer, Gjøvik, Elverum & Valdres)', [
      ['no_inn_kota', 'Hamar, Lillehammer, Gjøvik & Elverum', 60.7945, 11.0680, 'gunung', 'Hamar|Brumunddal|Lillehammer|Gjøvik|Elverum|Kongsvinger (↔ Swedia)|Trysil|Otta|Fagernes Valdres|Dombås|Tynset', 0]
    ]),
    no_vestfold: bangun(P, 'Vestfold (Tønsberg, Sandefjord, Horten & Larvik)', [
      ['no_ves_kota', 'Tønsberg, Sandefjord, Horten, Holmestrand & Larvik', 59.2675, 10.4076, 'pesisir', 'Tønsberg|Nøtterøy|Horten|Holmestrand|Sandefjord Port (↔ Strömstad Swedia)|Stavern|Larvik Port (↔ Hirtshals Denmark)', 0]
    ]),
    no_telemark: bangun(P, 'Telemark (Skien, Porsgrunn, Notodden, Kragerø & Rjukan)', [
      ['no_tel_kota', 'Skien, Porsgrunn, Notodden, Bø & Rjukan', 59.2096, 9.6090, 'gunung', 'Skien|Porsgrunn|Bamble|Kragerø|Notodden|Bø i Telemark|Seljord|Rjukan (UNESCO)|Vinje|Dalen', 0]
    ]),
    no_agder: bangun(P, 'Agder (Kristiansand, Arendal, Grimstad, Mandal & Flekkefjord)', [
      ['no_agd_kota', 'Kristiansand, Arendal, Grimstad & Mandal', 58.1599, 8.0182, 'pesisir', 'Kristiansand Port (↔ Hirtshals Denmark)|Vennesla|Lillesand|Grimstad|Arendal|Risør|Tvedestrand|Mandal|Lyngdal|Flekkefjord|Lindesnes', 0]
    ]),
    no_rogaland: bangun(P, 'Rogaland (Stavanger, Sandnes, Haugesund & Egersund)', [
      ['no_rog_kota', 'Stavanger, Sandnes, Sola, Haugesund & Egersund', 58.9700, 5.7331, 'pesisir', 'Stavanger|Sandnes|Sola Airport|Bryne|Egersund|Jørpeland Preikestolen|Lysebotn Kjerag|Haugesund|Karmøy|Sauda', 0]
    ]),
    no_vestland: bangun(P, 'Vestland (Bergen, Voss, Hardanger, Sognefjord & Førde)', [
      ['no_vsl_kota', 'Bergen, Voss, Odda & Stord (Hordaland)', 60.3913, 5.3221, 'gunung', 'Bergen Bryggen (UNESCO)|Flesland|Os|Askøy|Voss|Odda Trolltunga|Ulvik Hardanger|Leirvik Stord', 0],
      ['no_vsl_sogn', 'Sogndal, Flåm, Førde & Nordfjordeid (Sogn og Fjordane)', 61.2297, 7.0967, 'gunung', 'Flåm Aurlandsfjord|Aurland|Lærdal Tunnel|Sogndal|Balestrand|Førde|Florø|Måløy|Stryn|Loen', 0]
    ]),
    no_moreogromsdal: bangun(P, 'Møre og Romsdal (Ålesund, Molde, Kristiansund & Geiranger)', [
      ['no_mor_kota', 'Ålesund, Molde, Kristiansund & Geirangerfjord', 62.4722, 6.1495, 'gunung', 'Ålesund|Ulsteinvik|Volda|Ørsta|Geirangerfjord (UNESCO)|Åndalsnes Trollstigen|Molde|Atlantic Ocean Road|Kristiansund|Sunndalsøra', 0]
    ]),
    no_trondelag: bangun(P, 'Trøndelag (Trondheim, Stjørdal, Steinkjer, Namsos & Røros)', [
      ['no_tro_kota', 'Trondheim, Stjørdal, Levanger, Steinkjer & Røros', 63.4305, 10.3951, 'gunung', 'Trondheim Nidaros|Malvik|Stjørdal Værnes|Levanger|Verdal|Steinkjer|Namsos|Orkanger|Oppdal|Røros (UNESCO)|Hitra', 0]
    ]),
    no_nordland: bangun(P, 'Nordland (Bodø, Mo i Rana, Narvik & Kepulauan Lofoten)', [
      ['no_nor_kota', 'Bodø, Mo i Rana, Mosjøen & Narvik', 67.2804, 14.4049, 'gunung', 'Bodø|Fauske|Mo i Rana|Mosjøen|Sandnessjøen|Brønnøysund|Narvik E10 (↔ Kiruna Swedia)|Sortland Vesterålen', 0],
      ['no_nor_lofoten', 'Kepulauan Lofoten (Svolvær, Leknes & Reine)', 68.2342, 14.5683, 'pesisir', 'Svolvær|Kabelvåg|Henningsvær|Leknes|Ballstad|Ramberg|Reine|Å i Lofoten', 1]
    ]),
    no_troms: bangun(P, 'Troms (Tromsø, Harstad, Finnsnes & Lyngen)', [
      ['no_tms_kota', 'Tromsø, Harstad, Finnsnes, Bardufoss & Lyngen', 69.6492, 18.9553, 'gunung', 'Tromsø Arctic Cathedral|Kvaløya|Harstad|Finnsnes Senja|Setermoen|Bardufoss|Lyngseidet|Skibotn E8 (↔ Finlandia)|Storslett', 0]
    ]),
    no_finnmark: bangun(P, 'Finnmark (Alta, Hammerfest, Honningsvåg Nordkapp & Kirkenes)', [
      ['no_fin_kota', 'Alta, Hammerfest, Nordkapp, Karasjok & Kirkenes', 69.9689, 23.2716, 'gunung', 'Alta Rock Art (UNESCO)|Hammerfest|Honningsvåg Nordkapp|Lakselv|Karasjok (↔ Finlandia)|Kautokeino|Tana|Vadsø|Vardø|Kirkenes', 0]
    ])
  };
  var IBADAH_NO = {
    no_osl_kota: ['Central Jamaat-e Ahl-e Sunnat Oslo', 'World Islamic Mission Mosque Oslo', 'Oslo Cathedral'],
    no_ake_kota: ['Lillestrøm Church', 'Asker Church'],
    no_ost_kota: ['Fredrikstad Cathedral', 'Sarpsborg Church'],
    no_bus_kota: ['Bragernes Church Drammen', 'Kongsberg Church'],
    no_inn_kota: ['Hamar Cathedral', 'Lillehammer Church'],
    no_ves_kota: ['Tønsberg Cathedral', 'Sandefjord Church'],
    no_tel_kota: ['Skien Church', 'Heddal Stave Church Notodden'],
    no_agd_kota: ['Kristiansand Cathedral', 'Arendal Trinity Church'],
    no_rog_kota: ['Stavanger Cathedral', 'Stavanger Mosque'],
    no_vsl_kota: ['Bergen Moské', 'Bergen Cathedral'],
    no_vsl_sogn: ['Borgund Stave Church', 'Sogndal Church'],
    no_mor_kota: ['Ålesund Church', 'Molde Cathedral'],
    no_tro_kota: ['Nidaros Cathedral Trondheim', 'Al-Nor Mosque Trondheim'],
    no_nor_kota: ['Bodø Cathedral', 'Narvik Church'],
    no_nor_lofoten: ['Vågan Church (Lofoten Cathedral)'],
    no_tms_kota: ['Arctic Cathedral Tromsø', 'Al-Nor Mosque Tromsø'],
    no_fin_kota: ['Northern Lights Cathedral Alta', 'Kirkenes Church']
  };
  var A_NO = ['no_norwegia', 'Norwegia', DATA, null, IBADAH_NO, { luarNegeri: true, negara: 'no', penduduk: { no_oslo: 717000, no_akershus: 728000, no_ostfold: 312000, no_buskerud: 270000, no_innlandet: 376000, no_vestfold: 256000, no_telemark: 177000, no_agder: 319000, no_rogaland: 499000, no_vestland: 651000, no_moreogromsdal: 270000, no_trondelag: 482000, no_nordland: 243000, no_troms: 169000, no_finnmark: 75000 } }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, A_NO);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(A_NO); }
})(typeof window !== 'undefined' ? window : this);
