/* amerika_selatan.js — Peta Wilayah 12/12 Negara Amerika Selatan (Kolombia, Venezuela, Guyana, Suriname, Ekuador, Peru, Brasil 6 wilayah, Bolivia, Paraguay, Chili 2 wilayah, Argentina 3 wilayah, Uruguay). */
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

  /* ===================== KOLOMBIA (CO) ===================== */
  var P_CO = 'Kolombia (Bogotá–Medellín–Cali–Cartagena ↔ Panama/Venezuela/Ekuador)';
  var CO_DATA = {
    co_bogota: bangun(P_CO, 'Bogotá, Medellín, Cali & Ipiales (Andes ↔ Ekuador)', [
      ['co_bog_kota', 'Bogotá (La Candelaria), Medellín, Cali, Eje Cafetero & Rumichaca', 4.7110, -74.0721, 'gunung', 'Bogotá (La Candelaria & Chapinero)|Bandara El Dorado|Medellín (El Poblado & Guatapé)|Eje Cafetero (Salento & Pereira)|Cali|Popayán|Pasto & Jembatan Rumichaca (↔ Tulcán Ekuador)|Cúcuta (↔ Venezuela)']
    ]),
    co_cartagena: bangun(P_CO, 'Cartagena, Barranquilla & Santa Marta (Pesisir Karibia ↔ Feri Panama)', [
      ['co_ctg_kota', 'Cartagena de Indias, Barranquilla, Santa Marta & Maicao', 10.3910, -75.4794, 'pesisir', 'Ciudad Amurallada Cartagena UNESCO|Bocagrande|Pelabuhan Cartagena (↔ Colón Panama)|Barranquilla|Santa Marta & Taman Nasional Tayrona|Maicao Border (↔ Maracaibo Venezuela)']
    ])
  };

  /* ===================== VENEZUELA (VE) ===================== */
  var P_VE = 'Venezuela (Caracas–Maracaibo–Valencia–Angel Falls ↔ Kolombia/Brasil)';
  var VE_DATA = {
    ve_caracas: bangun(P_VE, 'Caracas, Maracaibo, Valencia, Mérida & Ciudad Bolívar (↔ Brasil/Kolombia)', [
      ['ve_ccs_kota', 'Caracas, La Guaira, Valencia, Maracaibo & Santa Elena de Uairén', 10.4806, -66.9036, 'bukit', 'Caracas (Altamira & El Ávila)|Pelabuhan La Guaira (↔ Trinidad)|Valencia|Barquisimeto|Maracaibo & Danau Maracaibo|Mérida (Andes)|Ciudad Bolívar & Canaima (Angel Falls)|Santa Elena de Uairén (↔ Boa Vista Brasil)']
    ])
  };

  /* ===================== GUYANA (GY) ===================== */
  var P_GY = 'Guyana (Georgetown–Kaieteur–Lethem ↔ Brasil/Suriname)';
  var GY_DATA = {
    gy_georgetown: bangun(P_GY, 'Georgetown, Linden, New Amsterdam & Lethem (↔ Brasil/Suriname)', [
      ['gy_geo_kota', 'Georgetown, Essequibo, Linden, Lethem & Moleson Creek', 6.8013, -58.1551, 'hutan', 'Georgetown (Stabroek & Seawall)|Linden|Air Terjun Kaieteur|New Amsterdam|Moleson Creek Ferry (↔ Nieuw Nickerie Suriname)|Lethem & Takutu Bridge (↔ Bonfim Brasil)']
    ])
  };

  /* ===================== SURINAME (SR) ===================== */
  var P_SR = 'Suriname (Paramaribo–Commewijne–Nickerie ↔ Guyana/Brasil)';
  var SR_DATA = {
    sr_paramaribo: bangun(P_SR, 'Paramaribo, Commewijne (Kampung Jawa), Nieuw Nickerie & Albina', [
      ['sr_pbm_kota', 'Paramaribo UNESCO, Commewijne, Lelydorp, Nickerie & Albina', 5.8520, -55.2038, 'hutan', 'Paramaribo Pusat UNESCO|Tamanredjo & Blauwgrond (Komunitas Jawa Suriname)|Commewijne|Lelydorp|Brownsberg Nature Park|Nieuw Nickerie (↔ Guyana)|Albina & Sungai Marowijne']
    ])
  };

  /* ===================== EKUADOR (EC) ===================== */
  var P_EC = 'Ekuador (Quito 0°–Guayaquil–Cuenca–Galápagos ↔ Kolombia/Peru)';
  var EC_DATA = {
    ec_quito: bangun(P_EC, 'Quito (Garis Khatulistiwa), Guayaquil, Cuenca & Kepulauan Galápagos', [
      ['ec_uio_kota', 'Quito (Mitad del Mundo), Cotopaxi, Guayaquil, Cuenca & Galápagos', -0.1807, -78.4678, 'gunung', 'Centro Histórico Quito UNESCO|Mitad del Mundo (Garis Khatulistiwa 0°)|Otavalo & Tulcán (↔ Kolombia)|Gunung Cotopaxi|Baños de Agua Santa|Guayaquil (Malecón 2000)|Cuenca|Huaquillas Border (↔ Tumbes Peru)|Puerto Ayora (Kepulauan Galápagos)']
    ])
  };

  /* ===================== PERU (PE) ===================== */
  var P_PE = 'Peru (Lima–Nazca–Cusco–Machu Picchu–Titicaca ↔ Ekuador/Bolivia/Chili)';
  var PE_DATA = {
    pe_lima: bangun(P_PE, 'Lima, Callao, Trujillo, Ica & Garis Nazca (Pesisir Pasifik)', [
      ['pe_lim_kota', 'Lima (Miraflores & Barranco), Callao, Trujillo, Ica & Nazca', -12.0464, -77.0428, 'pesisir', 'Plaza Mayor Lima UNESCO|Miraflores & Barranco|Pelabuhan Callao|Paracas & Oasis Huacachina (Ica)|Garis Nazca UNESCO|Trujillo & Chan Chan|Piura & Tumbes (↔ Ekuador)']
    ]),
    pe_cusco: bangun(P_PE, 'Cusco, Machu Picchu, Arequipa & Danau Titicaca (Andes ↔ Bolivia/Chili)', [
      ['pe_cuz_kota', 'Cusco, Lembah Suci Machu Picchu, Arequipa, Puno & Tacna', -13.5319, -71.9675, 'gunung', 'Plaza de Armas Cusco UNESCO|Ollantaytambo & Aguas Calientes|Machu Picchu (7 Keajaiban Dunia)|Rainbow Mountain (Vinicunca)|Arequipa & Ngarai Colca|Puno & Danau Titicaca|Desaguadero Border (↔ La Paz Bolivia)|Tacna (↔ Arica Chili)']
    ])
  };

  /* ===================== BRASIL (BR — 6 Wilayah Lengkap) ===================== */
  var P_BR_SE = 'Brasil Tenggara & Selatan (São Paulo–Rio de Janeiro–Porto Alegre–Iguaçu)';
  var BR_SE = {
    br_saopaulo: bangun(P_BR_SE, 'São Paulo, Santos, Campinas, Curitiba & Foz do Iguaçu (↔ Paraguay/Argentina)', [
      ['br_gru_kota', 'São Paulo (Avenida Paulista), Santos, Curitiba & Foz do Iguaçu', -23.5505, -46.6333, 'kota', 'Avenida Paulista & Centro São Paulo|Vila Madalena & Ibirapuera|Bandara Guarulhos (GRU)|Campinas|Pelabuhan Santos|Curitiba|Foz do Iguaçu (Air Terjun Iguazu ↔ Argentina/Paraguay)']
    ]),
    br_rio: bangun(P_BR_SE, 'Rio de Janeiro, Niterói, Búzios & Belo Horizonte', [
      ['br_gig_kota', 'Rio de Janeiro (Copacabana–Cristo Redentor), Petrópolis & Belo Horizonte', -22.9068, -43.1729, 'pesisir', 'Copacabana & Ipanema|Cristo Redentor (Corcovado) & Sugarloaf|Centro & Maracanã|Niterói|Búzios & Paraty|Belo Horizonte (Minas Gerais)|Ouro Preto UNESCO|Vitória']
    ]),
    br_portoalegre: bangun(P_BR_SE, 'Porto Alegre, Florianópolis, Gramado & Chuí (↔ Uruguay)', [
      ['br_poa_kota', 'Porto Alegre, Florianópolis, Gramado, Pelotas & Chuí (↔ Uruguay)', -30.0346, -51.2177, 'mulus', 'Porto Alegre (Guaíba)|Gramado & Canela (Serra Gaúcha)|Florianópolis (Santa Catarina)|Joinville|Pelotas|Santana do Livramento (↔ Rivera Uruguay)|Chuí Border (↔ Uruguay)']
    ])
  };
  var P_BR_N = 'Brasil Tengah, Timur Laut & Amazon (Brasília–Salvador–Recife–Manaus)';
  var BR_N = {
    br_brasilia: bangun(P_BR_N, 'Brasília (Ibu Kota), Goiânia & Cuiabá (Pantanal)', [
      ['br_bsb_kota', 'Brasília (Plano Piloto UNESCO), Goiânia, Campo Grande & Cuiabá', -15.7975, -47.8919, 'mulus', 'Esplanada dos Ministérios (Brasília)|Katedral Brasília|Asa Sul & Asa Norte|Goiânia|Chapada dos Veadeiros|Campo Grande|Cuiabá & Taman Nasional Pantanal']
    ]),
    br_salvador: bangun(P_BR_N, 'Salvador (Bahia), Recife, Natal & Fortaleza (Pesisir Nordeste)', [
      ['br_ssa_kota', 'Salvador (Pelourinho), Maceió, Recife, Natal & Fortaleza', -12.9714, -38.5014, 'pesisir', 'Pelourinho Salvador UNESCO|Farol da Barra|Maceió|Recife & Olinda|Porto de Galinhas|Natal|Fortaleza (Ceará)|Lençóis Maranhenses (São Luís)']
    ]),
    br_manaus: bangun(P_BR_N, 'Manaus, Belém & Boa Vista (Amazon ↔ Venezuela/Guyana)', [
      ['br_mao_kota', 'Manaus (Sungai Amazon), Belém, Santarém & Boa Vista', -3.1190, -60.0217, 'hutan', 'Manaus Centro & Teatro Amazonas|Pertemuan Sungai Negro–Solimões|Hutan Hujan Amazon|Santarém & Alter do Chão|Belém (Pará)|Boa Vista (Roraima)|Pacaraima (↔ Venezuela)|Bonfim (↔ Lethem Guyana)']
    ])
  };

  /* ===================== BOLIVIA (BO) ===================== */
  var P_BO = 'Bolivia (La Paz–Sucre–Santa Cruz–Salar de Uyuni ↔ Peru/Chili/Argentina/Brasil)';
  var BO_DATA = {
    bo_lapaz: bangun(P_BO, 'La Paz, Sucre, Santa Cruz de la Sierra & Salar de Uyuni', [
      ['bo_lpb_kota', 'La Paz, El Alto, Copacabana, Uyuni, Sucre & Santa Cruz', -16.4897, -68.1193, 'gunung', 'La Paz (Mi Teleférico & Plaza Murillo)|El Alto|Copacabana (Danau Titicaca ↔ Peru)|Oruro|Salar de Uyuni (Gurun Garam Terbesar Dunia)|Potosí|Sucre (Ibu Kota Konstitusional)|Cochabamba|Santa Cruz de la Sierra|Yacuiba (↔ Argentina)']
    ])
  };

  /* ===================== PARAGUAY (PY) ===================== */
  var P_PY = 'Paraguay (Asunción–Ciudad del Este–Encarnación ↔ Brasil/Argentina)';
  var PY_DATA = {
    py_asuncion: bangun(P_PY, 'Asunción, Ciudad del Este (↔ Brasil) & Encarnación (↔ Argentina)', [
      ['py_asu_kota', 'Asunción, Luque, Ciudad del Este (Itaipú) & Encarnación', -25.2637, -57.5759, 'mulus', 'Asunción Centro & Costanera|Luque & San Lorenzo|Ciudad del Este & Jembatan Persahabatan (↔ Foz do Iguaçu Brasil)|Bendungan Itaipú|Encarnación (↔ Posadas Argentina)|Chaco Paraguayo']
    ])
  };

  /* ===================== CHILI (CL) ===================== */
  var P_CL = 'Chili (Santiago–Valparaíso–Atacama–Patagonia–Punta Arenas ↔ Peru/Argentina)';
  var CL_DATA = {
    cl_santiago: bangun(P_CL, 'Santiago, Valparaíso, Antofagasta & Gurun Atacama (↔ Peru/Argentina)', [
      ['cl_scl_kota', 'Santiago (Costanera), Valparaíso, Viña del Mar, Atacama & Arica', -33.4489, -70.6693, 'gunung', 'Santiago Centro & Providencia|Las Condes & Costanera Center|Valparaíso UNESCO & Viña del Mar|La Serena|Antofagasta|San Pedro de Atacama (Gurun Atacama)|Iquique|Arica (↔ Tacna Peru)|Paso Los Libertadores (↔ Mendoza Argentina)']
    ]),
    cl_puntaarenas: bangun(P_CL, 'Puerto Montt, Chiloé, Torres del Paine & Punta Arenas (Patagonia)', [
      ['cl_puq_kota', 'Puerto Montt, Puerto Varas, Coyhaique, Torres del Paine & Punta Arenas', -53.1638, -70.9171, 'gunung', 'Concepción & Temuco|Valdivia|Puerto Varas & Puerto Montt|Pulau Chiloé|Carretera Austral (Coyhaique)|Puerto Natales & Torres del Paine|Punta Arenas (Selat Magellan ↔ Tierra del Fuego)']
    ])
  };

  /* ===================== ARGENTINA (AR) ===================== */
  var P_AR = 'Argentina (Buenos Aires–Córdoba–Mendoza–Bariloche–Ushuaia Patagonia)';
  var AR_DATA = {
    ar_buenosaires: bangun(P_AR, 'Buenos Aires, Rosario, Córdoba, Mar del Plata & Iguazú (↔ Uruguay/Paraguay/Brasil)', [
      ['ar_bue_kota', 'Buenos Aires (Obelisco–Palermo–La Boca), Rosario, Córdoba & Iguazú', -34.6037, -58.3816, 'kota', 'Microcentro & Obelisco Buenos Aires|Palermo & Recoleta|La Boca (Caminito)|Puerto Madero & Feri (↔ Colonia Uruguay)|La Plata|Mar del Plata|Rosario|Córdoba|Posadas (↔ Paraguay)|Puerto Iguazú (↔ Brasil)']
    ]),
    ar_mendoza: bangun(P_AR, 'Mendoza (Andes–Aconcagua), Salta, Jujuy & Tucumán (↔ Chili/Bolivia)', [
      ['ar_mdz_kota', 'Mendoza, Gunung Aconcagua, San Juan, Salta & Quebrada de Humahuaca', -32.8895, -68.8458, 'gunung', 'Mendoza Centro & Kebun Anggur Luján|Taman Nasional Aconcagua|Paso Cristo Redentor (↔ Santiago Chili)|San Juan|San Miguel de Tucumán|Salta La Linda|Quebrada de Humahuaca (Jujuy ↔ Bolivia)']
    ]),
    ar_ushuaia: bangun(P_AR, 'Bariloche, El Calafate (Perito Moreno) & Ushuaia (Patagonia–Tierra del Fuego)', [
      ['ar_ush_kota', 'San Carlos de Bariloche, El Chaltén, El Calafate & Ushuaia (Fin del Mundo)', -54.8019, -68.3030, 'gunung', 'San Carlos de Bariloche (Danau Nahuel Huapi)|Neuquén|Puerto Madryn (Península Valdés)|El Chaltén (Fitz Roy)|El Calafate & Gletser Perito Moreno|Río Gallegos|Ushuaia (Tierra del Fuego — Kota Paling Selatan di Dunia)']
    ])
  };

  /* ===================== URUGUAY (UY) ===================== */
  var P_UY = 'Uruguay (Montevideo–Punta del Este–Colonia ↔ Feri Buenos Aires / Brasil)';
  var UY_DATA = {
    uy_montevideo: bangun(P_UY, 'Montevideo, Punta del Este, Colonia del Sacramento & Salto', [
      ['uy_mvd_kota', 'Montevideo (Ciudad Vieja–Rambla), Punta del Este, Colonia & Rivera', -34.9011, -56.1645, 'pesisir', 'Ciudad Vieja & Plaza Independencia Montevideo|Rambla de Montevideo|Pocitos|Punta del Este (La Mano)|Colonia del Sacramento UNESCO (Feri ↔ Buenos Aires)|Salto|Rivera & Chuy (↔ Brasil)']
    ])
  };

  var REG = [
    ['co_wilayah', P_CO, CO_DATA, 'co', { co_bogota: 36500000, co_cartagena: 15500000 }, { co_bog_kota: ['Mezquita Abou Bakr Al-Siddiq Bogotá', 'Catedral Primada de Colombia'] }],
    ['ve_wilayah', P_VE, VE_DATA, 've', { ve_caracas: 28800000 }, { ve_ccs_kota: ['Mezquita Sheikh Ibrahim Al-Ibrahim Caracas', 'Catedral de Caracas'] }],
    ['gy_wilayah', P_GY, GY_DATA, 'gy', { gy_georgetown: 815000 }, { gy_geo_kota: ['Queenstown Jama Masjid Georgetown', 'St. George\'s Cathedral Georgetown'] }],
    ['sr_wilayah', P_SR, SR_DATA, 'sr', { sr_paramaribo: 625000 }, { sr_pbm_kota: ['Masjid Keizerstraat Paramaribo', 'Sinagoga Neveh Shalom', 'Katedral Santo Petrus & Paulus'] }],
    ['ec_wilayah', P_EC, EC_DATA, 'ec', { ec_quito: 18200000 }, { ec_uio_kota: ['Mezquita As-Salam Quito', 'Basílica del Voto Nacional Quito'] }],
    ['pe_wilayah', P_PE, PE_DATA, 'pe', { pe_lima: 21500000, pe_cusco: 12800000 }, { pe_lim_kota: ['Mezquita de Magdalena del Mar Lima', 'Catedral de Lima'] }],
    ['br_tenggara', P_BR_SE, BR_SE, 'br', { br_saopaulo: 68500000, br_rio: 42400000, br_portoalegre: 24500000 }, { br_gru_kota: ['Mesquita Brasil São Paulo', 'Catedral da Sé São Paulo'] }],
    ['br_utara', P_BR_N, BR_N, 'br', { br_brasilia: 16800000, br_salvador: 44200000, br_manaus: 19600000 }, { br_bsb_kota: ['Centro Islâmico de Brasília', 'Catedral Metropolitana de Brasília'] }],
    ['bo_wilayah', P_BO, BO_DATA, 'bo', { bo_lapaz: 12400000 }, {}],
    ['py_wilayah', P_PY, PY_DATA, 'py', { py_asuncion: 6900000 }, { py_asu_kota: ['Mezquita Alkhaulafa Al-Rashdeen Ciudad del Este', 'Catedral Metropolitana de Asunción'] }],
    ['cl_wilayah', P_CL, CL_DATA, 'cl', { cl_santiago: 16800000, cl_puntaarenas: 2900000 }, { cl_scl_kota: ['Mezquita As-Salam Santiago', 'Catedral Metropolitana de Santiago'] }],
    ['ar_wilayah', P_AR, AR_DATA, 'ar', { ar_buenosaires: 34600000, ar_mendoza: 8800000, ar_ushuaia: 3100000 }, { ar_bue_kota: ['Centro Cultural Islámico Rey Fahd Buenos Aires', 'Catedral Metropolitana Buenos Aires'] }],
    ['uy_wilayah', P_UY, UY_DATA, 'uy', { uy_montevideo: 3450000 }, { uy_mvd_kota: ['Centro Islámico Egipcio Montevideo', 'Catedral Metropolitana Montevideo'] }]
  ];

  REG.forEach(function (it) {
    var a = [it[0], it[1], it[2], null, it[5] || {}, { luarNegeri: true, negara: it[3], penduduk: it[4] || {} }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  });
})(typeof window !== 'undefined' ? window : this);
