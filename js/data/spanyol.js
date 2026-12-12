/* spanyol.js — Peta Wilayah Kerajaan Spanyol (España) LENGKAP 19/19 Wilayah Tingkat-1 hingga level provinsi/komarka & kota/desa.
   Menghubungkan Prancis (Irún/Le Perthus), Andorra (La Seu d'Urgell), dan Portugal (Badajoz/Vigo/Huelva). Zona waktu CET (UTC+1) / WET (Canary). */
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

  var SU = 'Spanyol Utara & Pirenia (7 Komunitas Otonom)';
  var ES_UTARA = {
    es_galicia: bangun(SU, 'Galicia (A Coruña, Pontevedra, Lugo & Ourense)', [
      ['es_gal_kota', 'Santiago de Compostela & A Coruña', 42.8782, -8.5448, 'pesisir', 'Santiago de Compostela (UNESCO)|A Coruña|Ferrol|Betanzos|Fisterra|Noia|Ribeira|Carballo'],
      ['es_gal_vigo', 'Vigo, Pontevedra, Lugo & Ourense', 42.2406, -8.7207, 'pesisir', 'Vigo Port|Pontevedra|Sanxenxo|Tui (↔ Portugal)|Lugo Roman Walls|Ribadeo|Ourense|Monforte de Lemos']
    ]),
    es_asturias: bangun(SU, 'Asturias (Oviedo, Gijón, Avilés & Picos de Europa)', [
      ['es_ast_kota', 'Oviedo, Gijón & Avilés', 43.3614, -5.8593, 'pesisir', 'Oviedo|Gijón|Avilés|Mieres|Langreo|Cudillero|Luarca|Ribadesella'],
      ['es_ast_picos', 'Picos de Europa & Asturias Timur', 43.3519, -5.1286, 'gunung', 'Cangas de Onís|Covadonga|Llanes|Arenas de Cabrales|Potes Gateway|Cangas del Narcea']
    ]),
    es_cantabria: bangun(SU, 'Cantabria (Santander, Torrelavega & Altamira)', [
      ['es_cnt_kota', 'Santander, Castro Urdiales & Santillana', 43.4623, -3.8099, 'pesisir', 'Santander Port (↔ Portsmouth UK)|Torrelavega|Santillana del Mar|Altamira (UNESCO)|Comillas|San Vicente de la Barquera|Laredo|Castro Urdiales|Potes']
    ]),
    es_paisvasco: bangun(SU, 'Basque Country / País Vasco (Bilbao, San Sebastián & Vitoria)', [
      ['es_pva_kota', 'Bilbao & Biscay (Bizkaia)', 43.2630, -2.9350, 'pesisir', 'Bilbao Guggenheim|Getxo|Barakaldo|Portugalete|Gernika|Bermeo|Gaztelugatxe|Durango'],
      ['es_pva_gipuzkoa', 'San Sebastián (Donostia), Irún & Vitoria-Gasteiz', 43.3183, -1.9812, 'pesisir', 'San Sebastián La Concha|Hondarribia|Irún AP-8 (↔ Hendaye Prancis)|Zarautz|Eibar|Vitoria-Gasteiz|Laguardia']
    ]),
    es_navarra: bangun(SU, 'Navarre / Navarra (Pamplona, Tudela & Pirenia)', [
      ['es_nav_kota', 'Pamplona, Tudela & Olite', 42.8125, -1.6458, 'bukit', 'Pamplona|Estella-Lizarra|Olite Royal Palace|Tafalla|Tudela|Bardenas Reales|Roncesvalles|Baztán Elizondo']
    ]),
    es_larioja: bangun(SU, 'La Rioja (Logroño, Haro & Calahorra)', [
      ['es_rio_kota', 'Logroño, Haro & Lembah Ebro', 42.4627, -2.4450, 'mulus', 'Logroño|Haro|Santo Domingo de la Calzada|Nájera|San Millán Yuso (UNESCO)|Calahorra|Arnedo|Alfaro']
    ]),
    es_aragon: bangun(SU, 'Aragon (Zaragoza, Huesca Pirenia & Teruel)', [
      ['es_ara_kota', 'Zaragoza & Lembah Ebro', 41.6488, -0.8891, 'kota', 'Zaragoza Basílica del Pilar|Aljafería|Calatayud|Tarazona|Ejea de los Caballeros|Caspe'],
      ['es_ara_huesca', 'Huesca (Pirenia) & Teruel', 42.1362, -0.4087, 'gunung', 'Huesca|Jaca|Torla Ordesa Pyrenees|Aínsa|Barbastro|Teruel Mudéjar (UNESCO)|Albarracín|Alcañiz']
    ])
  };

  var ST = 'Spanyol Tengah & Mediterania Timur (6 Komunitas Otonom)';
  var ES_TENGAH = {
    es_madrid: bangun(ST, 'Community of Madrid (Ibu Kota Madrid & Wilayah Metropolitan)', [
      ['es_mad_kota', 'Madrid Pusat & Distrik Kota', 40.4168, -3.7038, 'kota', 'Puerta del Sol|Salamanca|Retiro|Chamberí|Chamartín Bernabéu|M-30 Mosque|Latina|Carabanchel|Barajas Airport'],
      ['es_mad_metro', 'Alcalá, Aranjuez, El Escorial & Sierra de Guadarrama', 40.5917, -4.1474, 'tol', 'San Lorenzo de El Escorial (UNESCO)|Alcalá de Henares (UNESCO)|Aranjuez|Getafe|Móstoles|Leganés|Alcobendas|Chinchón|Navacerrada']
    ]),
    es_castillaleon: bangun(ST, 'Castile and León (9 Provinsi: Valladolid, Salamanca, Segovia, Burgos & León)', [
      ['es_cle_kota', 'Valladolid, Segovia & Ávila', 41.6523, -4.7245, 'kota', 'Valladolid|Medina del Campo|Segovia Aqueduct (UNESCO)|La Granja|Ávila Walls (UNESCO)|Arévalo|Soria'],
      ['es_cle_salamanca', 'Salamanca, Zamora, Burgos & León', 40.9701, -5.6635, 'tol', 'Salamanca Plaza Mayor (UNESCO)|Ciudad Rodrigo (↔ Portugal)|Zamora|Burgos Cathedral (UNESCO)|León Cathedral|Ponferrada|Astorga|Palencia']
    ]),
    es_castillamancha: bangun(ST, 'Castilla–La Mancha (Toledo, Cuenca, Albacete, Ciudad Real & Guadalajara)', [
      ['es_cma_kota', 'Toledo, Talavera & Ciudad Real', 39.8628, -4.0273, 'kota', 'Toledo Alcázar (UNESCO)|Talavera de la Reina|Consuegra Windmills|Ciudad Real|Almagro|Puertollano|Valdepeñas'],
      ['es_cma_cuenca', 'Cuenca, Albacete & Guadalajara', 40.0704, -2.1374, 'bukit', 'Cuenca Hanging Houses (UNESCO)|Tarancón|Albacete|Hellín|Almansa|Guadalajara|Sigüenza|Molina de Aragón']
    ]),
    es_extremadura: bangun(ST, 'Extremadura (Mérida, Cáceres, Badajoz & Plasencia)', [
      ['es_ext_kota', 'Mérida, Badajoz & Cáceres', 38.9161, -6.3437, 'mulus', 'Mérida Roman Theatre (UNESCO)|Badajoz A-5 (↔ Elvas Portugal)|Zafra|Don Benito|Cáceres Old Town (UNESCO)|Trujillo|Plasencia|Guadalupe']
    ]),
    es_catalonia: bangun(ST, 'Catalonia / Catalunya (Barcelona, Girona, Tarragona & Lleida)', [
      ['es_cat_kota', 'Barcelona & Maresme/Garraf', 41.3874, 2.1686, 'pesisir', 'Sagrada Família|Eixample|Barri Gòtic|Barceloneta|Hospitalet|Badalona|Sitges|Montserrat|Sabadell|Terrassa'],
      ['es_cat_girona', 'Girona, Costa Brava & Perbatasan Prancis', 41.9794, 2.8214, 'pesisir', 'Girona|Figueres Dalí|Lloret de Mar|Tossa de Mar|Cadaqués|Roses|La Jonquera / Le Perthus (↔ Prancis)|Vic'],
      ['es_cat_tarragona', 'Tarragona, Reus & Lleida (Pirenia)', 41.1189, 1.2445, 'pesisir', 'Tarragona Roman Ruins (UNESCO)|Salou PortAventura|Reus|Tortosa|Lleida|La Seu d\'Urgell (↔ Andorra)|Vielha Val d\'Aran']
    ]),
    es_valencia: bangun(ST, 'Valencian Community (Valencia, Alicante & Castellón)', [
      ['es_val_kota', 'Valencia & Castellón', 39.4699, -0.3763, 'pesisir', 'Valencia Ciutat Vella|City of Arts|Port of Valencia|Sagunto|Gandia|Xàtiva|Castellón de la Plana|Peñíscola|Morella'],
      ['es_val_alicante', 'Alicante, Elche & Costa Blanca', 38.3452, -0.4810, 'pesisir', 'Alicante Santa Bárbara|Elche Palmeral (UNESCO)|Benidorm|Altea|Calpe|Dénia|Torrevieja|Orihuela|Alcoy']
    ])
  };

  var SS = 'Spanyol Selatan, Kepulauan & Kota Otonom (6 Wilayah)';
  var ES_SELATAN = {
    es_murcia: bangun(SS, 'Region of Murcia (Murcia, Cartagena & Lorca)', [
      ['es_mur_kota', 'Murcia, Cartagena & Costa Cálida', 37.9922, -1.1307, 'pesisir', 'Murcia Cathedral|Cartagena Roman Theatre|La Manga Mar Menor|Lorca|Águilas|Caravaca de la Cruz|Yecla|Mazarrón']
    ]),
    es_sevilla: bangun(SS, 'Andalusia (8 Provinsi: Sevilla, Granada, Córdoba, Málaga & Cádiz)', [
      ['es_svq_kota', 'Sevilla, Huelva & Cádiz', 37.3891, -5.9845, 'kota', 'Sevilla Alcázar|Triana|Dos Hermanas|Carmona|Cádiz|Jerez de la Frontera|Algeciras Port (↔ Ceuta/Maroko)|Tarifa|Huelva|Ayamonte (↔ Portugal)'],
      ['es_svq_granada', 'Granada, Córdoba & Jaén', 37.1773, -3.5986, 'gunung', 'Alhambra Granada|Albaicín|Great Mosque of Granada|Sierra Nevada|Motril|Mezquita Córdoba|Lucena|Jaén|Úbeda|Baeza'],
      ['es_svq_malaga', 'Málaga, Marbella, Ronda & Almería', 36.7213, -4.4214, 'pesisir', 'Málaga Alcazaba|Marbella|Fuengirola|Torremolinos|Nerja|Ronda|Antequera|Almería Alcazaba|Roquetas de Mar|Cabo de Gata']
    ]),
    es_baleares: bangun(SS, 'Balearic Islands / Islas Baleares (Mallorca, Menorca, Ibiza & Formentera)', [
      ['es_bal_kota', 'Mallorca (Palma, Sóller & Alcúdia)', 39.5696, 2.6502, 'pesisir', 'Palma de Mallorca|Port de Palma (↔ Barcelona/Valencia)|Sóller|Valldemossa|Alcúdia|Pollença|Manacor|Cala d\'Or', 1],
      ['es_bal_ibiza', 'Ibiza, Formentera & Menorca', 38.9067, 1.4206, 'pesisir', 'Ibiza Dalt Vila (UNESCO)|Sant Antoni|Santa Eulària|Formentera|Mahón Menorca|Ciutadella', 1]
    ]),
    es_canarias: bangun(SS, 'Canary Islands / Islas Canarias (Tenerife, Gran Canaria, Lanzarote & Fuerteventura)', [
      ['es_can_kota', 'Tenerife, La Palma & La Gomera', 28.4636, -16.2518, 'gunung', 'Santa Cruz de Tenerife|La Laguna (UNESCO)|Puerto de la Cruz|Costa Adeje|Mount Teide|Santa Cruz de La Palma|San Sebastián de La Gomera', 1],
      ['es_can_grancanaria', 'Gran Canaria, Lanzarote & Fuerteventura', 28.1235, -15.4363, 'pesisir', 'Las Palmas de Gran Canaria|Maspalomas|Telde|Arrecife Lanzarote|Timanfaya|Puerto del Rosario Fuerteventura|Corralejo', 1]
    ]),
    es_ceuta: bangun(SS, 'Ceuta [Kota Otonom] (Selat Gibraltar ↔ Algeciras)', [
      ['es_ceu_kota', 'Ceuta Port, Murallas Reales & Benzú', 35.8894, -5.3213, 'pesisir', 'Ceuta Ferry Port (↔ Algeciras)|Murallas Reales|Monte Hacho|El Príncipe|Benzú|Tarajal', 1]
    ]),
    es_melilla: bangun(SS, 'Melilla [Kota Otonom] (Melilla la Vieja ↔ Málaga)', [
      ['es_mel_kota', 'Melilla la Vieja, Pusat & Pelabuhan', 35.2923, -2.9381, 'pesisir', 'Melilla la Vieja|Melilla Port (↔ Málaga/Almería)|Plaza de España|Barrio del Real|Rostrogordo', 1]
    ])
  };

  var PENDUDUK_ES = {
    es_sevilla: 8620000, es_catalonia: 8010000, es_madrid: 7005000, es_valencia: 5310000,
    es_galicia: 2705000, es_castillaleon: 2390000, es_paisvasco: 2225000, es_canarias: 2235000,
    es_castillamancha: 2100000, es_murcia: 1570000, es_aragon: 1345000, es_baleares: 1230000,
    es_extremadura: 1055000, es_asturias: 1010000, es_navarra: 678000, es_cantabria: 590000,
    es_larioja: 324000, es_melilla: 86000, es_ceuta: 83000
  };
  var IBADAH_ES = {
    es_mad_kota: ['Islamic Cultural Center Madrid (M-30)', 'Mezquita Central de Madrid', 'Almudena Cathedral Madrid'],
    es_svq_kota: ['Seville Cathedral', 'Mezquita de Sevilla'],
    es_svq_granada: ['Great Mosque of Granada (Albaicín)', 'Mezquita-Catedral Córdoba'],
    es_svq_malaga: ['King Abdulaziz Mosque Marbella', 'Málaga Cathedral'],
    es_cat_kota: ['Sagrada Família Barcelona', 'Mezquita Tariq Bin Ziyad Barcelona']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_ES, { luarNegeri: true, negara: 'es', penduduk: PENDUDUK_ES }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('es_utara', 'Spanyol Utara & Pirenia (7 Komunitas)', ES_UTARA);
  daftar('es_tengah', 'Spanyol Tengah & Mediterania (6 Komunitas)', ES_TENGAH);
  daftar('es_selatan', 'Andalusia, Kepulauan & Kota Otonom (6 Wilayah)', ES_SELATAN);
})(typeof window !== 'undefined' ? window : this);
