/* swedia.js — Peta Wilayah Swedia 100% (21 Län / Counties resmi) hingga level kommun & kota/desa. */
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
  var P = 'Swedia (21 Län)';
  var DATA = {
    se_stockholm: bangun(P, 'Stockholms län (Stockholm, Solna, Södertälje & Kepulauan)', [
      ['se_sto_kota', 'Stockholm, Solna, Huddinge & Nacka', 59.3293, 18.0686, 'kota', 'Gamla Stan|Norrmalm|Södermalm Mosque|Värtahamnen Port (↔ Helsinki/Tallinn)|Solna|Sundbyberg|Nacka|Huddinge|Täby|Sollentuna', 0],
      ['se_sto_lan', 'Södertälje, Norrtälje, Arlanda & Nynäshamn', 59.1955, 17.6253, 'pesisir', 'Södertälje|Sigtuna Arlanda Airport|Märsta|Norrtälje|Vaxholm|Värmdö|Haninge|Nynäshamn Port (↔ Gotland/Polandia)', 0]
    ]),
    se_uppsala: bangun(P, 'Uppsala län (Uppsala, Enköping, Knivsta & Östhammar)', [
      ['se_upp_kota', 'Uppsala, Enköping, Bålsta & Tierp', 59.8586, 17.6389, 'mulus', 'Uppsala Cathedral|Gamla Uppsala|Knivsta|Enköping|Bålsta|Heby|Tierp|Östhammar|Älvkarleby', 0]
    ]),
    se_sodermanland: bangun(P, 'Södermanlands län (Eskilstuna, Nyköping & Katrineholm)', [
      ['se_sod_kota', 'Eskilstuna, Nyköping, Strängnäs & Katrineholm', 58.7530, 17.0079, 'mulus', 'Eskilstuna|Torshälla|Strängnäs|Mariefred|Nyköping Skavsta|Oxelösund|Flen|Katrineholm|Vingåker|Trosa', 0]
    ]),
    se_ostergotland: bangun(P, 'Östergötlands län (Linköping, Norrköping & Motala)', [
      ['se_ost_kota', 'Linköping, Norrköping, Motala & Mjölby', 58.4108, 15.6214, 'mulus', 'Linköping|Norrköping|Söderköping|Finspång|Motala Göta Canal|Vadstena|Mjölby|Åtvidaberg|Kisa', 0]
    ]),
    se_jonkoping: bangun(P, 'Jönköpings län (Jönköping, Värnamo, Nässjö & Tranås)', [
      ['se_jon_kota', 'Jönköping, Huskvarna, Värnamo & Nässjö', 57.7826, 14.1618, 'mulus', 'Jönköping|Huskvarna|Gränna|Eksjö|Nässjö|Vetlanda|Tranås|Värnamo|Gislaved|Sävsjö', 0]
    ]),
    se_kronoberg: bangun(P, 'Kronobergs län (Växjö, Ljungby & Älmhult)', [
      ['se_kro_kota', 'Växjö, Ljungby, Alvesta & Älmhult', 56.8790, 14.8059, 'mulus', 'Växjö|Alvesta|Ljungby|Markaryd|Älmhult|Tingsryd|Lessebo|Uppvidinge', 0]
    ]),
    se_kalmar: bangun(P, 'Kalmar län (Kalmar, Västervik, Oskarshamn & Öland)', [
      ['se_kal_kota', 'Kalmar, Oskarshamn, Västervik & Pulau Öland', 56.6634, 16.3568, 'pesisir', 'Kalmar Castle|Nybro|Emmaboda|Oskarshamn (↔ Gotland)|Vimmerby|Västervik|Borgholm Öland|Färjestaden', 0]
    ]),
    se_gotland: bangun(P, 'Gotlands län (Pulau Gotland: Visby, Slite & Fårö)', [
      ['se_got_kota', 'Visby, Slite, Hemse & Fårö (Pulau Gotland)', 57.6348, 18.2948, 'pesisir', 'Visby Medieval Town (UNESCO)|Visby Port (↔ Nynäshamn/Oskarshamn)|Slite|Klintehamn|Hemse|Burgsvik|Fårösund|Fårö', 1]
    ]),
    se_blekinge: bangun(P, 'Blekinge län (Karlskrona, Karlshamn & Ronneby)', [
      ['se_ble_kota', 'Karlskrona, Ronneby, Karlshamn & Sölvesborg', 56.1612, 15.5869, 'pesisir', 'Karlskrona Naval Port (UNESCO)|Ronneby|Karlshamn (↔ Klaipėda Lituania)|Olofström|Sölvesborg', 0]
    ]),
    se_skane: bangun(P, 'Skåne län (Malmö, Lund, Helsingborg, Kristianstad & Ystad)', [
      ['se_ska_kota', 'Malmö, Lund, Landskrona & Trelleborg', 55.6050, 13.0038, 'kota', 'Malmö Turning Torso|Malmö Mosque|Øresund Bridge (↔ Copenhagen Denmark)|Lund|Lomma|Landskrona|Trelleborg Port (↔ Jerman/Polandia)|Vellinge', 0],
      ['se_ska_nord', 'Helsingborg, Kristianstad, Ystad & Hässleholm', 56.0465, 12.6945, 'pesisir', 'Helsingborg (↔ Helsingør Denmark)|Ängelholm|Båstad|Hässleholm|Kristianstad|Åhus|Simrishamn|Ystad (↔ Świnoujście Polandia)', 0]
    ]),
    se_halland: bangun(P, 'Hallands län (Halmstad, Varberg, Falkenberg & Kungsbacka)', [
      ['se_hal_kota', 'Halmstad, Varberg, Falkenberg & Kungsbacka', 56.6745, 12.8578, 'pesisir', 'Halmstad|Laholm|Hyltebruk|Falkenberg|Varberg (↔ Grenaa Denmark)|Kungsbacka', 0]
    ]),
    se_vastragotaland: bangun(P, 'Västra Götalands län (Gothenburg, Borås, Trollhättan & Skövde)', [
      ['se_goteborg_kota', 'Gothenburg (Göteborg), Mölndal, Kungälv & Bohuslän', 57.7089, 11.9746, 'kota', 'Gothenburg Port (↔ Frederikshavn/Kiel)|Liseberg|Mölndal|Partille|Kungälv|Stenungsund|Uddevalla|Lysekil|Strömstad (↔ Sandefjord)', 0],
      ['se_vg_inland', 'Borås, Trollhättan, Skövde & Lidköping', 57.7210, 12.9401, 'mulus', 'Borås|Alingsås|Trollhättan|Vänersborg|Lidköping|Mariestad|Skövde|Falköping|Åmål', 0]
    ]),
    se_varmland: bangun(P, 'Värmlands län (Karlstad, Arvika, Kristinehamn & Sunne)', [
      ['se_var_kota', 'Karlstad, Kristinehamn, Arvika & Torsby', 59.4022, 13.5115, 'mulus', 'Karlstad|Hammarö|Kristinehamn|Filipstad|Hagfors|Sunne|Arvika|Säffle|Torsby|Charlottenberg (↔ Norwegia)', 0]
    ]),
    se_orebro: bangun(P, 'Örebro län (Örebro, Karlskoga, Kumla & Lindesberg)', [
      ['se_ore_kota', 'Örebro, Karlskoga, Kumla & Hallsberg', 59.2753, 15.2134, 'mulus', 'Örebro Castle|Kumla|Hallsberg|Askersund|Karlskoga|Degerfors|Nora|Lindesberg|Hällefors', 0]
    ]),
    se_vastmanland: bangun(P, 'Västmanlands län (Västerås, Köping, Sala & Fagersta)', [
      ['se_vas_kota', 'Västerås, Köping, Arboga & Sala', 59.6099, 16.5448, 'mulus', 'Västerås|Hallstahammar|Köping|Arboga|Kungsör|Sala|Fagersta|Norberg|Skinnskatteberg', 0]
    ]),
    se_dalarna: bangun(P, 'Dalarnas län (Falun, Borlänge, Mora, Ludvika & Sälen)', [
      ['se_dal_kota', 'Falun, Borlänge, Mora, Rättvik & Sälen', 60.6065, 15.6355, 'gunung', 'Falun Copper Mine (UNESCO)|Borlänge|Ludvika|Avesta|Hedemora|Leksand|Rättvik|Mora|Orsa|Malung-Sälen|Idre', 0]
    ]),
    se_gavleborg: bangun(P, 'Gävleborgs län (Gävle, Sandviken, Bollnäs & Hudiksvall)', [
      ['se_gav_kota', 'Gävle, Sandviken, Söderhamn & Hudiksvall', 60.6749, 17.1413, 'mulus', 'Gävle|Sandviken|Hofors|Ockelbo|Söderhamn|Bollnäs|Ljusdal|Hudiksvall|Nordanstig', 0]
    ]),
    se_vasternorrland: bangun(P, 'Västernorrlands län (Sundsvall, Härnösand & Örnsköldsvik)', [
      ['se_vnr_kota', 'Sundsvall, Härnösand, Sollefteå & Örnsköldsvik', 62.3908, 17.3069, 'pesisir', 'Sundsvall|Timrå|Härnösand|Kramfors|High Coast (UNESCO)|Sollefteå|Örnsköldsvik|Ånge', 0]
    ]),
    se_jamtland: bangun(P, 'Jämtlands län (Östersund, Åre, Strömsund & Sveg)', [
      ['se_jam_kota', 'Östersund, Åre, Krokom & Storlien', 63.1767, 14.6361, 'gunung', 'Östersund|Frösön|Krokom|Åre Ski Resort|Duved|Storlien E14 (↔ Trondheim Norwegia)|Strömsund|Sveg|Funäsdalen', 0]
    ]),
    se_vasterbotten: bangun(P, 'Västerbottens län (Umeå, Skellefteå & Lycksele)', [
      ['se_vbt_kota', 'Umeå, Skellefteå, Lycksele & Vilhelmina', 63.8258, 20.2630, 'mulus', 'Umeå|Holmsund Port (↔ Vaasa Finlandia)|Vännäs|Skellefteå|Lycksele|Storuman|Vilhelmina|Dorotea|Åsele', 0]
    ]),
    se_norrbotten: bangun(P, 'Norrbottens län (Luleå, Piteå, Kiruna, Gällivare & Haparanda)', [
      ['se_nbt_kota', 'Luleå, Piteå, Boden, Kiruna & Haparanda', 65.5848, 22.1567, 'gunung', 'Luleå Gammelstad (UNESCO)|Piteå|Boden|Kalix|Haparanda E4 (↔ Tornio Finlandia)|Gällivare|Jokkmokk|Kiruna Icehotel|Abisko|Riksgränsen (↔ Narvik)', 0]
    ])
  };
  var IBADAH_SE = {
    se_sto_kota: ['Stockholm Mosque (Södermalm)', 'Fittja Mosque', 'Storkyrkan Stockholm'],
    se_sto_lan: ['St. Ragnhild\'s Church Södertälje', 'Norrtälje Church'],
    se_upp_kota: ['Uppsala Cathedral', 'Uppsala Mosque'],
    se_sod_kota: ['Strängnäs Cathedral', 'Klosters Church Eskilstuna'],
    se_ost_kota: ['Linköping Cathedral', 'St. Olai Church Norrköping'],
    se_jon_kota: ['Sofia Church Jönköping', 'Kristina Church Jönköping'],
    se_kro_kota: ['Växjö Cathedral', 'Växjö Mosque'],
    se_kal_kota: ['Kalmar Cathedral', 'Oskarshamn Church'],
    se_got_kota: ['Visby Cathedral (St. Maria)'],
    se_ble_kota: ['Fredrik Church Karlskrona', 'Carl Gustaf Church Karlshamn'],
    se_ska_kota: ['Malmö Mosque', 'Lund Cathedral'],
    se_ska_nord: ['St. Mary\'s Church Helsingborg', 'Holy Trinity Church Kristianstad'],
    se_hal_kota: ['St. Nikolai Church Halmstad', 'Varberg Church'],
    se_goteborg_kota: ['Gothenburg Mosque (Hisingen)', 'Gothenburg Cathedral'],
    se_vg_inland: ['Caroli Church Borås', 'Skara Cathedral'],
    se_var_kota: ['Karlstad Cathedral', 'Mikaelikyrkan Arvika'],
    se_ore_kota: ['St. Nicholas Church Örebro', 'Örebro Mosque'],
    se_vas_kota: ['Västerås Cathedral', 'Köping Church'],
    se_dal_kota: ['Stora Kopparberg Church Falun', 'Mora Church'],
    se_gav_kota: ['Holy Trinity Church Gävle', 'Gävle Mosque'],
    se_vnr_kota: ['Härnösand Cathedral', 'Gustav Adolf Church Sundsvall'],
    se_jam_kota: ['Östersund Stora Kyrkan', 'Åre Old Church'],
    se_vbt_kota: ['Umeå City Church', 'Skellefteå Landskyrka'],
    se_nbt_kota: ['Luleå Cathedral', 'Kiruna Church']
  };
  var A_SE = ['se_swedia', 'Swedia', DATA, null, IBADAH_SE, { luarNegeri: true, negara: 'se', penduduk: { se_stockholm: 2450000, se_uppsala: 405000, se_sodermanland: 302000, se_ostergotland: 472000, se_jonkoping: 369000, se_kronoberg: 204000, se_kalmar: 247000, se_gotland: 61000, se_blekinge: 158000, se_skane: 1420000, se_halland: 344000, se_vastragotaland: 1765000, se_varmland: 284000, se_orebro: 308000, se_vastmanland: 281000, se_dalarna: 288000, se_gavleborg: 286000, se_vasternorrland: 243000, se_jamtland: 133000, se_vasterbotten: 278000, se_norrbotten: 249000 } }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, A_SE);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(A_SE); }
})(typeof window !== 'undefined' ? window : this);
