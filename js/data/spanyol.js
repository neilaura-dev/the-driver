/* spanyol.js — Peta Kerajaan Spanyol (España) SUPER DETIL 100%:
   19/19 Komunitas & Kota Otonom · 50/50 Provinsi + Ceuta & Melilla · 59 Kota/Pulau Hub Travel.
   Lengkap 21/21 Distrik Madrid, 10/10 Distrik Barcelona, seluruh Kepulauan Balearic (4/4) & Kepulauan Canary (7+1).
   Aturan kecepatan sesuai hukum Spanyol: Autovía/Autopista 120 km/j (102 km/j hujan), Nacional 90 km/j, pegunungan/pulau 70–80 km/j.
   Menghubungkan Prancis, Andorra, Portugal, Gibraltar, Maroko, Aljazair, Italia, Inggris & Irlandia. Zona waktu CET (UTC+1) / WET (Canary). */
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
     1. SPANYOL UTARA & PIRENIA (7 Komunitas Otonom)
     ===================================================================== */
  var SU = 'Spanyol Utara & Pirenia (7 Komunitas Otonom)';
  var ES_UTARA = {
    /* 1. GALICIA (4/4 Provinsi: A Coruña, Pontevedra, Lugo, Ourense) */
    es_galicia: bangun(SU, 'Santiago de Compostela & A Coruña (Galicia)', [
      ['es_gal_kota', 'Santiago de Compostela & A Coruña', 42.8782, -8.5448, 'pesisir', 'Santiago de Compostela (UNESCO)|A Coruña (Tower of Hercules)|Ferrol|Betanzos|Fisterra|Noia|Ribeira|Carballo|Santiago Airport (SCQ)']
    ]),
    es_vigo: bangun(SU, 'Vigo & Pontevedra (↔ Portugal)', [
      ['es_gal_vigo', 'Vigo, Pontevedra & Tui', 42.2406, -8.7207, 'pesisir', 'Vigo Port|Pontevedra|Sanxenxo|Vilagarcía de Arousa|Tui (↔ Valença Portugal)|Baiona|Cangas']
    ]),
    es_lugo: bangun(SU, 'Lugo & Costa da Mariña (Galicia)', [
      ['es_gal_lugo', 'Lugo, Ribadeo & Monforte de Lemos', 43.0097, -7.5560, 'bukit', 'Lugo Roman Walls (UNESCO)|Ribadeo|Playa de las Catedrales|Viveiro|Sarria|Monforte de Lemos']
    ]),
    es_ourense: bangun(SU, 'Ourense & Ribeira Sacra (Galicia)', [
      ['es_gal_ourense', 'Ourense, Verín & Ribeira Sacra', 42.3358, -7.8639, 'bukit', 'Ourense|As Burgas|Verín (↔ Chaves Portugal)|Ribadavia|Allariz|O Barco de Valdeorras']
    ]),

    /* 2. ASTURIAS (1/1 Provinsi) */
    es_asturias: bangun(SU, 'Oviedo, Gijón & Avilés (Asturias)', [
      ['es_ast_kota', 'Oviedo, Gijón & Avilés', 43.3614, -5.8593, 'pesisir', 'Oviedo|Gijón|Avilés|Mieres|Langreo|Cudillero|Luarca|Cangas del Narcea']
    ]),
    es_picos: bangun(SU, 'Picos de Europa & Asturias Timur', [
      ['es_ast_picos', 'Cangas de Onís, Covadonga & Llanes', 43.3519, -5.1286, 'gunung', 'Cangas de Onís|Covadonga|Lagos de Covadonga|Llanes|Ribadesella|Arenas de Cabrales']
    ]),

    /* 3. CANTABRIA (1/1 Provinsi) */
    es_cantabria: bangun(SU, 'Santander & Altamira (Cantabria)', [
      ['es_cnt_kota', 'Santander, Torrelavega & Potes', 43.4623, -3.8099, 'pesisir', 'Santander Port (↔ Portsmouth/Plymouth UK)|Torrelavega|Santillana del Mar|Altamira (UNESCO)|Comillas|San Vicente de la Barquera|Laredo|Castro Urdiales|Potes']
    ]),

    /* 4. PAÍS VASCO (3/3 Provinsi: Bizkaia, Gipuzkoa, Álava) */
    es_paisvasco: bangun(SU, 'Bilbao & Bizkaia (País Vasco)', [
      ['es_pva_kota', 'Bilbao, Getxo & Barakaldo (Bizkaia)', 43.2630, -2.9350, 'pesisir', 'Bilbao Guggenheim|Casco Viejo Bilbao|Getxo|Barakaldo|Portugalete|Gernika|Bermeo|Gaztelugatxe|Durango|Bilbao Port (↔ Portsmouth/Rosslare)']
    ]),
    es_sansebastian: bangun(SU, 'San Sebastián (Donostia) & Irún (Gipuzkoa)', [
      ['es_pva_gipuzkoa', 'San Sebastián, Irún & Zarautz (Gipuzkoa)', 43.3183, -1.9812, 'pesisir', 'San Sebastián La Concha|Hondarribia|Irún AP-8 (↔ Hendaye Prancis)|Zarautz|Eibar|Tolosa|Zumaia']
    ]),
    es_vitoria: bangun(SU, 'Vitoria-Gasteiz & Álava (País Vasco)', [
      ['es_pva_alava', 'Vitoria-Gasteiz & Rioja Alavesa (Álava)', 42.8467, -2.6716, 'bukit', 'Vitoria-Gasteiz|Laguardia|Salvatierra|Amurrio|Llodio']
    ]),

    /* 5. NAVARRA (1/1 Provinsi) */
    es_navarra: bangun(SU, 'Pamplona & Navarra', [
      ['es_nav_kota', 'Pamplona, Tudela & Roncesvalles', 42.8125, -1.6458, 'bukit', 'Pamplona|Estella-Lizarra|Olite Royal Palace|Tafalla|Tudela|Bardenas Reales|Roncesvalles|Baztán Elizondo']
    ]),

    /* 6. LA RIOJA (1/1 Provinsi) */
    es_larioja: bangun(SU, 'Logroño & La Rioja', [
      ['es_rio_kota', 'Logroño, Haro & Calahorra', 42.4627, -2.4450, 'mulus', 'Logroño|Haro|Santo Domingo de la Calzada|Nájera|San Millán Yuso (UNESCO)|Calahorra|Arnedo|Alfaro']
    ]),

    /* 7. ARAGÓN (3/3 Provinsi: Zaragoza, Huesca, Teruel) */
    es_aragon: bangun(SU, 'Zaragoza & Lembah Ebro (Aragón)', [
      ['es_ara_kota', 'Zaragoza & Calatayud', 41.6488, -0.8891, 'kota', 'Zaragoza Basílica del Pilar|Aljafería Palace (UNESCO)|Calatayud|Tarazona|Ejea de los Caballeros|Caspe|Zaragoza Airport (ZAZ)']
    ]),
    es_huesca: bangun(SU, 'Huesca, Jaca & Pirenia Ordesa (Aragón)', [
      ['es_ara_huesca', 'Huesca, Jaca & Ordesa Pyrenees', 42.1362, -0.4087, 'gunung', 'Huesca|Jaca|Canfranc|Somport Tunnel (↔ Pau FR)|Bielsa Tunnel (↔ Lourdes FR)|Torla Ordesa|Aínsa|Barbastro|Monzón']
    ]),
    es_teruel: bangun(SU, 'Teruel & Albarracín (Aragón)', [
      ['es_ara_teruel', 'Teruel, Albarracín & Alcañiz', 40.3456, -1.1065, 'gunung', 'Teruel Mudéjar (UNESCO)|Albarracín|Alcañiz (MotorLand)|Mora de Rubielos|Calamocha']
    ])
  };

  /* =====================================================================
     2. SPANYOL TENGAH & MEDITERANIA TIMUR (6 Komunitas Otonom)
     ===================================================================== */
  var ST = 'Spanyol Tengah & Mediterania Timur (6 Komunitas Otonom)';
  var ES_TENGAH = {
    /* 8. COMUNIDAD DE MADRID (1/1 Provinsi · 21/21 Distritos Madrid!) */
    es_madrid: bangun(ST, 'Madrid (Ibu Kota · 21/21 Distritos Lengkap)', [
      ['es_mad_1', 'Centro (Sol, Plaza Mayor & Malasaña)', 40.4168, -3.7038, 'kota', 'Puerta del Sol|Plaza Mayor|Palacio Real|Malasaña|Chueca|La Latina|Lavapiés'],
      ['es_mad_2', 'Arganzuela (Atocha & Matadero)', 40.3999, -3.6976, 'kota', 'Atocha Station|Matadero Madrid|Madrid Río|Delicias|Legazpi'],
      ['es_mad_3', 'Retiro (Parque del Retiro & Cibeles)', 40.4153, -3.6845, 'kota', 'Parque del Retiro|Puerta de Alcalá|Museo del Prado|Ibiza (Madrid)|Pacífico'],
      ['es_mad_4', 'Salamanca (Serrano & Goya)', 40.4297, -3.6797, 'kota', 'Calle Serrano|Goya|Recoletos|Lista|Guindalera'],
      ['es_mad_5', 'Chamartín (Bernabéu & Nuevos Ministerios)', 40.4615, -3.6766, 'kota', 'Santiago Bernabéu|Nuevos Ministerios|Prosperidad|El Viso|Castilla'],
      ['es_mad_6', 'Tetuán & Cuatro Torres', 40.4605, -3.6980, 'kota', 'Tetuán|Cuatro Caminos|Estrecho|Valdeacederas|Berruguete'],
      ['es_mad_7', 'Chamberí (Ríos Rosas & Trafalgar)', 40.4355, -3.7035, 'kota', 'Chamberí|Trafalgar|Almagro (Madrid)|Arapiles|Gaztambide'],
      ['es_mad_8', 'Fuencarral-El Pardo', 40.4949, -3.7072, 'mulus', 'Fuencarral|El Pardo|Peñagrande|Las Tablas|Montecarmelo'],
      ['es_mad_9', 'Moncloa-Aravaca (Casa de Campo)', 40.4350, -3.7190, 'kota', 'Moncloa|Aravaca|Casa de Campo|Argüelles|Ciudad Universitaria'],
      ['es_mad_10', 'Latina (Aluche & Lucero)', 40.3886, -3.7458, 'kota', 'Aluche|Lucero|Campamento|Cuatro Vientos|Las Águilas (Madrid)'],
      ['es_mad_11', 'Carabanchel', 40.3837, -3.7279, 'kota', 'Oporto|Vista Alegre|San Isidro (Madrid)|Buenavista|Comillas (Madrid)'],
      ['es_mad_12', 'Usera', 40.3835, -3.7072, 'kota', 'Usera|Orcasitas|Almendrales|Moscardó|Pradolongo'],
      ['es_mad_13', 'Puente de Vallecas', 40.3879, -3.6626, 'kota', 'Entrevías|San Diego|Numancia (Madrid)|Palomeras|Portazgo'],
      ['es_mad_14', 'Moratalaz', 40.4071, -3.6494, 'kota', 'Pavones|Vinateros|Fontarrón|Marroquina|Media Legua'],
      ['es_mad_15', 'Ciudad Lineal (Mezquita M-30)', 40.4480, -3.6500, 'kota', 'Mezquita de la M-30|Ventas|Pueblo Nuevo|Quintana|La Concepción'],
      ['es_mad_16', 'Hortaleza (IFEMA & Valdebebas)', 40.4744, -3.6406, 'tol', 'IFEMA Madrid|Valdebebas|Sanchinarro|Pinar del Rey|Canillas'],
      ['es_mad_17', 'Villaverde', 40.3468, -3.7107, 'kota', 'Villaverde Alto|Villaverde Bajo|San Cristóbal|Los Rosales|Butarque'],
      ['es_mad_18', 'Villa de Vallecas', 40.3670, -3.6121, 'mulus', 'Ensanche de Vallecas|Santa Eugenia|Casco Histórico Vallecas|Congosto|Valdecarros'],
      ['es_mad_19', 'Vicálvaro', 40.4038, -3.6056, 'mulus', 'Vicálvaro|Valdebernardo|El Cañaveral|Valderrivas|Ambroz'],
      ['es_mad_20', 'San Blas-Canillejas (Wanda Metropolitano)', 40.4368, -3.6152, 'kota', 'Estadio Metropolitano|Canillejas|Simancas|Las Rosas|Amposta'],
      ['es_mad_21', 'Barajas (Aeropuerto Adolfo Suárez MAD)', 40.4730, -3.5778, 'tol', 'Madrid-Barajas Airport (MAD)|Alameda de Osuna|Corralejos|Timón|Casco Histórico de Barajas']
    ]),
    es_madrid_metro: bangun(ST, 'Alcalá, Aranjuez, El Escorial & Metro Madrid', [
      ['es_mad_metro', 'Alcalá, Getafe, Móstoles & El Escorial', 40.4820, -3.3635, 'tol', 'Alcalá de Henares (UNESCO)|San Lorenzo de El Escorial (UNESCO)|Aranjuez (UNESCO)|Getafe|Móstoles|Leganés|Alcorcón|Fuenlabrada|Parla|Coslada|Las Rozas|Pozuelo|Alcobendas|Torrejón de Ardoz|Chinchón|Navacerrada']
    ]),

    /* 9. CASTILLA Y LEÓN (9/9 Provinsi: Valladolid, Palencia, Burgos, León, Salamanca, Zamora, Segovia, Ávila, Soria) */
    es_castillaleon: bangun(ST, 'Valladolid & Palencia (Castilla y León)', [
      ['es_cle_kota', 'Valladolid, Medina del Campo & Palencia', 41.6523, -4.7245, 'kota', 'Valladolid Plaza Mayor|Medina del Campo|Tordesillas|Peñafiel|Palencia|Aguilar de Campoo']
    ]),
    es_burgos: bangun(ST, 'Burgos & Sierra de Atapuerca', [
      ['es_cle_burgos', 'Burgos, Aranda de Duero & Miranda de Ebro', 42.3439, -3.6969, 'tol', 'Burgos Cathedral (UNESCO)|Atapuerca (UNESCO)|Aranda de Duero|Miranda de Ebro|Lerma']
    ]),
    es_leon: bangun(ST, 'León, Astorga & El Bierzo (Ponferrada)', [
      ['es_cle_leon', 'León, Ponferrada & Astorga', 42.5987, -5.5671, 'bukit', 'León Cathedral|Las Médulas (UNESCO)|Ponferrada|Astorga|Sahagún|Bembibre']
    ]),
    es_salamanca: bangun(ST, 'Salamanca & Zamora (↔ Portugal)', [
      ['es_cle_salamanca', 'Salamanca, Ciudad Rodrigo & Zamora', 40.9701, -5.6635, 'tol', 'Salamanca Plaza Mayor (UNESCO)|Ciudad Rodrigo|Fuentes de Oñoro (↔ Vilar Formoso PT)|Béjar|Zamora|Benavente|Toro|Puebla de Sanabria']
    ]),
    es_segovia: bangun(ST, 'Segovia & Ávila (UNESCO)', [
      ['es_cle_segovia', 'Segovia, La Granja & Ávila', 40.9429, -4.1088, 'bukit', 'Segovia Aqueduct (UNESCO)|Alcázar de Segovia|La Granja de San Ildefonso|Ávila Walls (UNESCO)|Arévalo|Piedrahíta']
    ]),
    es_soria: bangun(ST, 'Soria & El Burgo de Osma', [
      ['es_cle_soria', 'Soria, Numancia & Almazán', 41.7666, -2.4790, 'bukit', 'Soria|Numancia|El Burgo de Osma|Almazán|Medinaceli']
    ]),

    /* 10. CASTILLA-LA MANCHA (5/5 Provinsi: Toledo, Ciudad Real, Cuenca, Guadalajara, Albacete) */
    es_castillamancha: bangun(ST, 'Toledo & Talavera de la Reina', [
      ['es_cma_kota', 'Toledo & Talavera de la Reina', 39.8628, -4.0273, 'kota', 'Toledo Alcázar (UNESCO)|Catedral de Toledo|Talavera de la Reina|Consuegra Windmills|Illescas|Ocaña']
    ]),
    es_ciudadreal: bangun(ST, 'Ciudad Real, Puertollano & La Mancha', [
      ['es_cma_cr', 'Ciudad Real, Almagro & Valdepeñas', 38.9848, -3.9273, 'mulus', 'Ciudad Real|Almagro|Puertollano|Valdepeñas|Tomelloso|Daimiel|Campo de Criptana']
    ]),
    es_cuenca: bangun(ST, 'Cuenca & Guadalajara', [
      ['es_cma_cuenca', 'Cuenca, Guadalajara & Sigüenza', 40.0704, -2.1374, 'bukit', 'Cuenca Hanging Houses (UNESCO)|Tarancón|Motilla del Palancar|Guadalajara|Sigüenza|Molina de Aragón|Azuqueca de Henares']
    ]),
    es_albacete: bangun(ST, 'Albacete, Hellín & Almansa', [
      ['es_cma_albacete', 'Albacete, Hellín & Almansa', 38.9943, -1.8585, 'mulus', 'Albacete|Hellín|Almansa|Villarrobledo|Alcalá del Júcar']
    ]),

    /* 11. EXTREMADURA (2/2 Provinsi: Badajoz, Cáceres) */
    es_extremadura: bangun(ST, 'Mérida & Badajoz (↔ Portugal A-5)', [
      ['es_ext_kota', 'Mérida, Badajoz & Zafra', 38.9161, -6.3437, 'mulus', 'Mérida Roman Theatre (UNESCO)|Badajoz A-5 (↔ Elvas Portugal)|Zafra|Don Benito|Villanueva de la Serena|Almendralejo']
    ]),
    es_caceres: bangun(ST, 'Cáceres, Trujillo & Plasencia', [
      ['es_ext_caceres', 'Cáceres, Trujillo & Guadalupe', 39.4753, -6.3724, 'bukit', 'Cáceres Old Town (UNESCO)|Trujillo|Plasencia|Guadalupe Monastery (UNESCO)|Navalmoral de la Mata|Valle del Jerte']
    ]),

    /* 12. CATALUÑA / CATALUNYA (4/4 Provinsi · 10/10 Distritos Barcelona!) */
    es_catalonia: bangun(ST, 'Barcelona (10/10 Distritos) & Metro Catalunya', [
      ['es_bcn_1', 'Ciutat Vella (Barri Gòtic, El Raval & Barceloneta)', 41.3818, 2.1770, 'pesisir', 'Barri Gòtic|La Rambla|El Raval|El Born|Barceloneta'],
      ['es_bcn_2', 'Eixample (Sagrada Família & Passeig de Gràcia)', 41.3917, 2.1649, 'kota', 'Sagrada Família (UNESCO)|Casa Batlló|La Pedrera|Passeig de Gràcia|Plaça de Catalunya'],
      ['es_bcn_3', 'Sants-Montjuïc (Plaza de España & Puerto)', 41.3727, 2.1500, 'pesisir', 'Montjuïc|Plaça d\'Espanya|Sants Station|Poble-sec|Port de Barcelona (↔ Baleares/Italia)'],
      ['es_bcn_4', 'Les Corts (Camp Nou & Diagonal)', 41.3855, 2.1297, 'kota', 'Camp Nou|Diagonal|Pedralbes|La Maternitat|Les Corts'],
      ['es_bcn_5', 'Sarrià-Sant Gervasi (Tibidabo)', 41.4010, 2.1342, 'bukit', 'Tibidabo|Sarrià|Sant Gervasi|Bonanova|Vallvidrera'],
      ['es_bcn_6', 'Gràcia (Park Güell)', 41.4036, 2.1561, 'kota', 'Park Güell (UNESCO)|Vila de Gràcia|Vallcarca|El Coll|La Salut'],
      ['es_bcn_7', 'Horta-Guinardó', 41.4250, 2.1660, 'bukit', 'Bunkers del Carmel|Horta|Guinardó|El Carmel|Can Baró'],
      ['es_bcn_8', 'Nou Barris', 41.4416, 2.1773, 'kota', 'Nou Barris|Roquetes|Prosperitat (Barcelona)|Canyelles|Porta'],
      ['es_bcn_9', 'Sant Andreu', 41.4354, 2.1898, 'kota', 'Sant Andreu|La Sagrera|El Congrés|Bon Pastor|Trinitat Vella'],
      ['es_bcn_10', 'Sant Martí (Poblenou & Diagonal Mar)', 41.4050, 2.2015, 'pesisir', 'Poblenou|22@ District|Diagonal Mar|Glòries|El Clot'],
      ['es_bcn_metro', 'Área Metropolitana (Hospitalet, Badalona, Sitges & Montserrat)', 41.3597, 2.0997, 'tol', 'L\'Hospitalet de Llobregat|Badalona|Santa Coloma|Cornellà|Sant Cugat|Sabadell|Terrassa|Mataró|Sitges|Vilanova i la Geltrú|Montserrat|El Prat Airport (BCN)']
    ]),
    es_girona: bangun(ST, 'Girona, Costa Brava & La Jonquera (↔ Prancis)', [
      ['es_cat_girona', 'Girona, Figueres & Costa Brava', 41.9794, 2.8214, 'pesisir', 'Girona Old Town|Figueres Dalí Museum|La Jonquera / Le Perthus AP-7 (↔ Prancis)|Lloret de Mar|Tossa de Mar|Cadaqués|Roses|Blanes|Olot|Vic']
    ]),
    es_tarragona: bangun(ST, 'Tarragona, Reus, Salou & Costa Daurada', [
      ['es_cat_tarragona', 'Tarragona, Salou & Tortosa', 41.1189, 1.2445, 'pesisir', 'Tarragona Roman Ruins (UNESCO)|Salou PortAventura|Reus|Cambrils|Tortosa|Delta de l\'Ebre|Valls']
    ]),
    es_lleida: bangun(ST, 'Lleida, La Seu d\'Urgell & Val d\'Aran (↔ Andorra)', [
      ['es_cat_lleida', 'Lleida, Andorra Border & Val d\'Aran', 41.6176, 0.6200, 'gunung', 'Lleida La Seu Vella|La Seu d\'Urgell (↔ Andorra)|Vielha (Val d\'Aran)|Baqueira Beret|Aigüestortes|Balaguer|Tàrrega|Cervera']
    ]),

    /* 13. COMUNITAT VALENCIANA (3/3 Provinsi: Valencia, Castellón, Alicante) */
    es_valencia: bangun(ST, 'Valencia & Gandia (Comunitat Valenciana)', [
      ['es_val_kota', 'Valencia, Sagunto & Gandia', 39.4699, -0.3763, 'pesisir', 'Valencia Ciutat Vella|City of Arts and Sciences|Port of Valencia (↔ Baleares)|Albufera|Sagunto|Gandia|Xàtiva|Torrent|Paterna|Valencia Airport (VLC)']
    ]),
    es_castellon: bangun(ST, 'Castellón, Peñíscola & Morella', [
      ['es_val_castellon', 'Castellón de la Plana, Peñíscola & Benicàssim', 39.9864, -0.0513, 'pesisir', 'Castellón de la Plana|Vila-real|Benicàssim|Peñíscola|Vinaròs|Morella|Oropesa del Mar']
    ]),
    es_alicante: bangun(ST, 'Alicante, Elche, Benidorm & Dénia (Costa Blanca)', [
      ['es_val_alicante', 'Alicante, Elche, Benidorm & Dénia', 38.3452, -0.4810, 'pesisir', 'Alicante Santa Bárbara|Elche Palmeral (UNESCO)|Benidorm|Altea|Calpe|Dénia Port (↔ Ibiza/Formentera)|Torrevieja|Orihuela|Alcoy|Jávea']
    ])
  };

  /* =====================================================================
     3. SPANYOL SELATAN, KEPULAUAN & KOTA OTONOM (6 Wilayah)
     ===================================================================== */
  var SS = 'Spanyol Selatan, Kepulauan & Kota Otonom (6 Wilayah)';
  var ES_SELATAN = {
    /* 14. REGIÓN DE MURCIA (1/1 Provinsi) */
    es_murcia: bangun(SS, 'Murcia, Lorca & Interior', [
      ['es_mur_kota', 'Murcia, Lorca & Yecla', 37.9922, -1.1307, 'kota', 'Murcia Cathedral|Lorca Castle|Caravaca de la Cruz|Yecla|Molina de Segura|Alcantarilla|Cieza']
    ]),
    es_cartagena: bangun(SS, 'Cartagena & Costa Cálida (Murcia)', [
      ['es_mur_cartagena', 'Cartagena, La Manga & Águilas', 37.6257, -0.9966, 'pesisir', 'Cartagena Roman Theatre|Cartagena Port|La Manga Mar Menor|Mazarrón|Águilas|San Javier|Torre-Pacheco']
    ]),

    /* 15. ANDALUCÍA (8/8 Provinsi: Sevilla, Huelva, Cádiz, Córdoba, Jaén, Granada, Málaga, Almería) */
    es_sevilla: bangun(SS, 'Sevilla & Lembah Guadalquivir (Andalucía)', [
      ['es_svq_kota', 'Sevilla, Triana & Carmona', 37.3891, -5.9845, 'kota', 'Seville Cathedral (UNESCO)|Real Alcázar|Triana|Plaza de España (Sevilla)|Dos Hermanas|Alcalá de Guadaíra|Carmona|Écija|Sevilla Airport (SVQ)']
    ]),
    es_huelva: bangun(SS, 'Huelva, Doñana & Ayamonte (↔ Portugal)', [
      ['es_svq_huelva', 'Huelva, Palos & Ayamonte', 37.2614, -6.9447, 'pesisir', 'Huelva Port (↔ Canarias)|Ayamonte A-49 (↔ Faro Portugal)|Doñana National Park (UNESCO)|El Rocío|Palos de la Frontera|Aracena|Isla Cristina']
    ]),
    es_cadiz: bangun(SS, 'Cádiz, Jerez, Algeciras & Tarifa (↔ GI/Ceuta/MA)', [
      ['es_svq_cadiz', 'Cádiz, Jerez, Algeciras & Tarifa', 36.5271, -6.2886, 'pesisir', 'Cádiz Old Town|Port of Cádiz (↔ Canarias)|Jerez de la Frontera|El Puerto de Santa María|Algeciras Port (↔ Ceuta/Tanger-Med)|La Línea (↔ Gibraltar)|Tarifa|Ronda-Grazalema|San Fernando|Chiclana']
    ]),
    es_cordoba: bangun(SS, 'Córdoba & Subbética (Andalucía)', [
      ['es_svq_cordoba', 'Córdoba, Medina Azahara & Lucena', 37.8882, -4.7794, 'mulus', 'Mezquita-Catedral Córdoba (UNESCO)|Medina Azahara (UNESCO)|Lucena|Puente Genil|Montilla|Cabra|Priego de Córdoba']
    ]),
    es_jaen: bangun(SS, 'Jaén, Úbeda & Baeza (Andalucía)', [
      ['es_svq_jaen', 'Jaén, Úbeda, Baeza & Cazorla', 37.7796, -3.7849, 'bukit', 'Jaén Cathedral|Úbeda (UNESCO)|Baeza (UNESCO)|Linares|Andújar|Cazorla|Despeñaperros']
    ]),
    es_granada: bangun(SS, 'Granada, Alhambra, Sierra Nevada & Motril', [
      ['es_svq_granada', 'Granada, Alhambra & Costa Tropical', 37.1773, -3.5986, 'gunung', 'Alhambra Granada (UNESCO)|Albaicín|Great Mosque of Granada|Sierra Nevada (Mulhacén)|Motril Port (↔ Melilla/Nador)|Almuñécar|Guadix|Baza|Loja']
    ]),
    es_malaga: bangun(SS, 'Málaga, Marbella, Fuengirola & Ronda', [
      ['es_svq_malaga', 'Málaga, Costa del Sol & Ronda', 36.7213, -4.4214, 'pesisir', 'Málaga Alcazaba|Málaga Port (↔ Melilla)|Málaga Airport (AGP)|Marbella|Puerto Banús|Fuengirola|Torremolinos|Benalmádena|Estepona|Nerja|Ronda|Antequera|Vélez-Málaga']
    ]),
    es_almeria: bangun(SS, 'Almería, Roquetas & Cabo de Gata', [
      ['es_svq_almeria', 'Almería, Cabo de Gata & Mojácar', 36.8340, -2.4637, 'pesisir', 'Almería Alcazaba|Almería Port (↔ Melilla/Nador/Orán)|Roquetas de Mar|El Ejido|Níjar|Cabo de Gata|Mojácar|Vera']
    ]),

    /* 16. ILLES BALEARS (4/4 Pulau Utama: Mallorca, Menorca, Ibiza, Formentera) */
    es_baleares: bangun(SS, 'Mallorca (Palma, Sóller, Alcúdia & Manacor)', [
      ['es_bal_kota', 'Pulau Mallorca (Palma & Serra de Tramuntana)', 39.5696, 2.6502, 'pesisir', 'Palma de Mallorca|Port de Palma (↔ Barcelona/Valencia)|Palma Cathedral (La Seu)|Sóller|Valldemossa|Alcúdia|Pollença|Manacor|Cala d\'Or|Inca|Magaluf', 1]
    ]),
    es_menorca: bangun(SS, 'Menorca (Mahón & Ciutadella)', [
      ['es_bal_menorca', 'Pulau Menorca (Maó & Ciutadella)', 39.8885, 4.2658, 'pesisir', 'Mahón (Maó) Port|Ciutadella de Menorca|Fornells|Alaior|Cala Galdana|Es Castell', 1]
    ]),
    es_ibiza: bangun(SS, 'Ibiza / Eivissa (Dalt Vila & Sant Antoni)', [
      ['es_bal_ibiza', 'Pulau Ibiza (Eivissa)', 38.9067, 1.4206, 'pesisir', 'Ibiza Dalt Vila (UNESCO)|Port d\'Eivissa (↔ Dénia/Valencia/Barcelona)|Sant Antoni de Portmany|Santa Eulària|Playa d\'en Bossa|San José', 1]
    ]),
    es_formentera: bangun(SS, 'Formentera (Pulau Balearic Selatan)', [
      ['es_bal_formentera', 'Pulau Formentera (La Savina)', 38.7055, 1.4289, 'pesisir', 'La Savina Port|Sant Francesc Xavier|Ses Illetes|Es Pujols|El Pilar de la Mola', 1]
    ]),

    /* 17. ISLAS CANARIAS (7/7 + 1 Pulau: Tenerife, Gran Canaria, Lanzarote + La Graciosa, Fuerteventura, La Palma, La Gomera, El Hierro) */
    es_canarias: bangun(SS, 'Tenerife (Santa Cruz, La Laguna, Adeje & Teide)', [
      ['es_can_kota', 'Pulau Tenerife (Santa Cruz & Teide)', 28.4636, -16.2518, 'gunung', 'Santa Cruz de Tenerife|La Laguna (UNESCO)|Puerto de la Cruz|Costa Adeje|Los Cristianos|Playa de las Américas|Mount Teide (3.715m)|Garachico|Icod de los Vinos', 1]
    ]),
    es_grancanaria: bangun(SS, 'Gran Canaria (Las Palmas & Maspalomas)', [
      ['es_can_grancanaria', 'Pulau Gran Canaria (Las Palmas)', 28.1235, -15.4363, 'pesisir', 'Las Palmas de Gran Canaria|Port of La Luz|Maspalomas|Playa del Inglés|Telde|Agaete|Teror|Roque Nublo', 1]
    ]),
    es_lanzarote: bangun(SS, 'Lanzarote & La Graciosa (Timanfaya)', [
      ['es_can_lanzarote', 'Pulau Lanzarote & La Graciosa', 28.9630, -13.5477, 'pesisir', 'Arrecife|Timanfaya National Park|Puerto del Carmen|Playa Blanca|Costa Teguise|Jameos del Agua|Órzola|La Graciosa', 1]
    ]),
    es_fuerteventura: bangun(SS, 'Fuerteventura (Puerto del Rosario & Corralejo)', [
      ['es_can_fuerteventura', 'Pulau Fuerteventura', 28.5004, -13.8627, 'pesisir', 'Puerto del Rosario|Corralejo|Morro Jable|Caleta de Fuste|Betancuria|El Cotillo', 1]
    ]),
    es_lapalma: bangun(SS, 'La Palma (Isla Bonita)', [
      ['es_can_lapalma', 'Pulau La Palma', 28.6835, -17.7642, 'gunung', 'Santa Cruz de La Palma|Los Llanos de Aridane|Caldera de Taburiente|Roque de los Muchachos|Fuencaliente', 1]
    ]),
    es_lagomera: bangun(SS, 'La Gomera (Garajonay UNESCO)', [
      ['es_can_lagomera', 'Pulau La Gomera', 28.0916, -17.1133, 'gunung', 'San Sebastián de La Gomera|Garajonay National Park (UNESCO)|Valle Gran Rey|Vallehermoso|Agulo', 1]
    ]),
    es_elhierro: bangun(SS, 'El Hierro (Pulau Canary Barat)', [
      ['es_can_elhierro', 'Pulau El Hierro', 27.8065, -17.9154, 'gunung', 'Valverde|La Restinga|El Golfo|Frontera|Orchilla Lighthouse', 1]
    ]),

    /* 18. CEUTA & 19. MELILLA (2/2 Kota Otonom Afrika Utara) */
    es_ceuta: bangun(SS, 'Ceuta [Kota Otonom] (Selat Gibraltar ↔ Algeciras)', [
      ['es_ceu_kota', 'Ceuta Port, Murallas Reales & Benzú', 35.8894, -5.3213, 'pesisir', 'Ceuta Ferry Port (↔ Algeciras)|Murallas Reales|Monte Hacho|El Príncipe|Benzú|Tarajal (↔ Maroko)', 1]
    ]),
    es_melilla: bangun(SS, 'Melilla [Kota Otonom] (Melilla la Vieja ↔ Málaga)', [
      ['es_mel_kota', 'Melilla la Vieja, Pusat & Pelabuhan', 35.2923, -2.9381, 'pesisir', 'Melilla la Vieja|Melilla Port (↔ Málaga/Almería/Motril)|Plaza de España (Melilla)|Barrio del Real|Rostrogordo|Beni Ensar (↔ Nador)', 1]
    ])
  };

  /* Total populasi nyata Spanyol (INE 2024): ~48.620.000 jiwa di seluruh 19 komunitas & kota otonom */
  var PENDUDUK_ES = {
    /* Galicia (2,705 jt) */
    es_galicia: 1126000, es_vigo: 944000, es_lugo: 325000, es_ourense: 310000,
    /* Asturias (1,010 jt) */
    es_asturias: 925000, es_picos: 85000,
    /* Cantabria (590 rb) */
    es_cantabria: 590000,
    /* País Vasco (2,225 jt) */
    es_paisvasco: 1160000, es_sansebastian: 727000, es_vitoria: 338000,
    /* Navarra (678 rb) & La Rioja (324 rb) */
    es_navarra: 678000, es_larioja: 324000,
    /* Aragón (1,345 jt) */
    es_aragon: 983000, es_huesca: 227000, es_teruel: 135000,
    /* Madrid (7,005 jt) */
    es_madrid: 3416000, es_madrid_metro: 3589000,
    /* Castilla y León (2,390 jt) */
    es_castillaleon: 682000, es_burgos: 358000, es_leon: 447000, es_salamanca: 493000, es_segovia: 318000, es_soria: 92000,
    /* Castilla-La Mancha (2,100 jt) */
    es_castillamancha: 735000, es_ciudadreal: 492000, es_cuenca: 478000, es_albacete: 395000,
    /* Extremadura (1,055 jt) */
    es_extremadura: 666000, es_caceres: 389000,
    /* Cataluña (8,010 jt) */
    es_catalonia: 5875000, es_girona: 814000, es_tarragona: 862000, es_lleida: 459000,
    /* Comunitat Valenciana (5,310 jt) */
    es_valencia: 2710000, es_castellon: 615000, es_alicante: 1985000,
    /* Murcia (1,570 jt) */
    es_murcia: 1125000, es_cartagena: 445000,
    /* Andalucía (8,620 jt) */
    es_sevilla: 1968000, es_huelva: 536000, es_cadiz: 1255000, es_cordoba: 774000, es_jaen: 620000, es_granada: 939000, es_malaga: 1775000, es_almeria: 753000,
    /* Illes Balears (1,230 jt) */
    es_baleares: 958000, es_menorca: 99000, es_ibiza: 161000, es_formentera: 12000,
    /* Islas Canarias (2,235 jt) */
    es_canarias: 954000, es_grancanaria: 863000, es_lanzarote: 162000, es_fuerteventura: 127000, es_lapalma: 85000, es_lagomera: 22000, es_elhierro: 12000,
    /* Ceuta (83 rb) & Melilla (86 rb) */
    es_ceuta: 83000, es_melilla: 86000
  };

  /* Tempat ibadah nyata (Masjid & Katedral/Basilika bersejarah) di seluruh 19 komunitas & kota otonom Spanyol */
  var IBADAH_ES = {
    /* Utara & Pirenia */
    es_gal_kota: ['Catedral de Santiago de Compostela (UNESCO)'],
    es_gal_vigo: ['Catedral de Santa María de Tui', 'Mezquita Al-Quds Vigo'],
    es_gal_lugo: ['Catedral de Santa María de Lugo'],
    es_gal_ourense: ['Catedral de San Martiño de Ourense'],
    es_ast_kota: ['Catedral de San Salvador de Oviedo', 'Mezquita Al-Taqwa Gijón'],
    es_ast_picos: ['Basílica de Covadonga'],
    es_cnt_kota: ['Catedral de Santander'],
    es_pva_kota: ['Catedral de Santiago Bilbao', 'Mezquita Assalam Bilbao'],
    es_pva_gipuzkoa: ['Catedral del Buen Pastor San Sebastián'],
    es_pva_alava: ['Catedral de Santa María Vitoria-Gasteiz'],
    es_nav_kota: ['Catedral de Pamplona'],
    es_rio_kota: ['Concatedral de Santa María Logroño'],
    es_ara_kota: ['Basílica del Pilar Zaragoza', 'Mezquita de Zaragoza'],
    es_ara_huesca: ['Catedral de Huesca', 'Catedral de Jaca'],
    es_ara_teruel: ['Catedral de Teruel (Mudéjar UNESCO)'],
    /* Madrid & Tengah */
    es_mad_1: ['Almudena Cathedral Madrid', 'Iglesia de San Ginés'],
    es_mad_2: ['Iglesia de San José Arganzuela'],
    es_mad_3: ['Basílica de San Jerónimo el Real'],
    es_mad_4: ['Iglesia de San Manuel y San Benito Salamanca'],
    es_mad_5: ['Iglesia de San Agustín Chamartín'],
    es_mad_6: ['Mezquita Central de Tetuán (Abu Bakr)'],
    es_mad_7: ['Iglesia de Santa Teresa Chamberí'],
    es_mad_8: ['Parroquia de Nuestra Señora de Valverde Fuencarral'],
    es_mad_9: ['Ermita de San Antonio de la Florida Moncloa'],
    es_mad_10: ['Parroquia de San José Obrero Latina'],
    es_mad_11: ['Ermita de San Isidro Carabanchel'],
    es_mad_12: ['Parroquia de San Juan de Dios Usera'],
    es_mad_13: ['Parroquia de San Ramón Nonato Vallecas'],
    es_mad_14: ['Parroquia de San Vicente de Paúl Moratalaz'],
    es_mad_15: ['Islamic Cultural Center Madrid (M-30)', 'Mezquita Central de Madrid'],
    es_mad_16: ['Parroquia de San Matías Hortaleza'],
    es_mad_17: ['Parroquia de San Andrés Villaverde'],
    es_mad_18: ['Parroquia de San Pedro Ad Vincula Vallecas'],
    es_mad_19: ['Iglesia de Santa María la Antigua Vicálvaro'],
    es_mad_20: ['Parroquia de San Blas Madrid'],
    es_mad_21: ['Iglesia de San Pedro Apóstol Barajas'],
    es_mad_metro: ['Monasterio de El Escorial (UNESCO)', 'Catedral Magistral Alcalá'],
    es_cle_kota: ['Catedral de Valladolid', 'Catedral de Palencia'],
    es_cle_burgos: ['Catedral de Burgos (UNESCO)'],
    es_cle_leon: ['Catedral de León (Pulchra Leonina)'],
    es_cle_salamanca: ['Catedral Nueva Salamanca', 'Catedral de Zamora'],
    es_cle_segovia: ['Catedral de Segovia', 'Catedral de Ávila'],
    es_cle_soria: ['Concatedral de San Pedro Soria'],
    es_cma_kota: ['Catedral Primada de Toledo', 'Mezquita del Cristo de la Luz (Toledo)'],
    es_cma_cr: ['Catedral de Ciudad Real'],
    es_cma_cuenca: ['Catedral de Cuenca'],
    es_cma_albacete: ['Catedral de San Juan Albacete'],
    es_ext_kota: ['Catedral de Badajoz', 'Mezquita de Badajoz'],
    es_ext_caceres: ['Concatedral de Santa María Cáceres', 'Monasterio de Guadalupe'],
    /* Mediterania Timur */
    es_bcn_2: ['Sagrada Família Barcelona (UNESCO)'],
    es_bcn_1: ['Barcelona Cathedral', 'Mezquita Tariq Bin Ziyad Barcelona'],
    es_bcn_3: ['Basílica de la Sagrada Creu (Sants)'],
    es_bcn_4: ['Monastery of Pedralbes (Les Corts)'],
    es_bcn_5: ['Temple of the Sacred Heart of Jesus (Tibidabo)'],
    es_bcn_6: ['Parroquia de San Juan de Gràcia'],
    es_bcn_7: ['Parroquia de San Juan de Horta'],
    es_bcn_8: ['Parroquia de Santa Engracia (Nou Barris)'],
    es_bcn_9: ['Parroquia de Sant Andreu de Palomar'],
    es_bcn_10: ['Iglesia de Santa María del Taulat (Sant Martí)'],
    es_bcn_metro: ['Montserrat Abbey (Barcelona Metro)'],
    es_cat_girona: ['Catedral de Girona'],
    es_cat_tarragona: ['Catedral de Tarragona'],
    es_cat_lleida: ['La Seu Vella de Lleida'],
    es_val_kota: ['Catedral de Valencia', 'Centro Cultural Islámico de Valencia'],
    es_val_castellon: ['Concatedral de Santa María Castellón'],
    es_val_alicante: ['Concatedral de San Nicolás Alicante', 'Mezquita Al-Rahma Alicante'],
    es_mur_kota: ['Catedral de Murcia', 'Mezquita Al-Fath Murcia'],
    es_mur_cartagena: ['Iglesia de Santa María Cartagena'],
    /* Andalucía, Kepulauan & Kota Otonom */
    es_svq_kota: ['Seville Cathedral (Giralda UNESCO)', 'Mezquita de Sevilla'],
    es_svq_huelva: ['Catedral de la Merced Huelva', 'Mezquita Al-Andalus Huelva'],
    es_svq_cadiz: ['Catedral de Cádiz', 'Mezquita Al-Huda Algeciras'],
    es_svq_cordoba: ['Mezquita-Catedral de Córdoba (UNESCO)'],
    es_svq_jaen: ['Catedral de Jaén'],
    es_svq_granada: ['Great Mosque of Granada (Albaicín)', 'Granada Cathedral'],
    es_svq_malaga: ['King Abdulaziz Mosque Marbella', 'Fuengirola Mosque (Suhayl)', 'Málaga Cathedral'],
    es_svq_almeria: ['Catedral de Almería', 'Mezquita Al-Huda Almería'],
    es_bal_kota: ['Palma Cathedral (La Seu)', 'Mezquita Al-Noor Palma'],
    es_bal_menorca: ['Catedral de Menorca (Ciutadella)'],
    es_bal_ibiza: ['Catedral d\'Eivissa'],
    es_bal_formentera: ['Iglesia de Sant Francesc Xavier'],
    es_can_kota: ['Catedral de La Laguna (Tenerife)', 'Mezquita Al-Huda Tenerife'],
    es_can_grancanaria: ['Catedral de Santa Ana Las Palmas', 'Mezquita King Khalid Las Palmas'],
    es_can_lanzarote: ['Iglesia de San Ginés Arrecife'],
    es_can_fuerteventura: ['Iglesia de Nuestra Señora del Rosario'],
    es_can_lapalma: ['Iglesia de El Salvador La Palma'],
    es_can_lagomera: ['Iglesia de la Asunción La Gomera'],
    es_can_elhierro: ['Iglesia de la Concepción Valverde'],
    es_ceu_kota: ['Mezquita Sidi Embarek Ceuta', 'Catedral de Ceuta'],
    es_mel_kota: ['Mezquita Central de Melilla', 'Iglesia del Sagrado Corazón Melilla']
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