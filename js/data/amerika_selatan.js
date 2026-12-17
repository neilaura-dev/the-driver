/* amerika_selatan.js — Peta Wilayah Benua Amerika Selatan LENGKAP 12/12 Negara:
   - Brasil: 27/27 Negara Bagian + DF (5 Região, 27 wilayah)
   - Argentina: 24/24 Provinsi + CABA (4 Region, 12 wilayah)
   - Chili: 16/16 Region + Pulau Paskah Rapa Nui (3 Zona, 8 wilayah)
   - Kolombia (5), Peru (5), Venezuela (4), Ekuador (4 termasuk Galápagos), Bolivia (4), Paraguay (3), Uruguay (3), Guyana (2), Suriname (2) */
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

  /* ===================== KOLOMBIA (CO — 5 WILAYAH) ===================== */
  var P_CO = 'Kolombia (Bogotá–Medellín–Cali–Cartagena–Bucaramanga–Leticia Amazon)';
  var CO_DATA = {
    co_bogota: bangun(P_CO, 'Bogotá D.C., Cundinamarca & Boyacá (Altiplano Andes)', [
      ['co_bog_kota', 'Bogotá (La Candelaria, Chapinero, El Dorado) & Zipaquirá', 4.7110, -74.0721, 'kota', 'La Candelaria & Plaza Bolívar|Chapinero & Zona Rosa|Monserrate|Bandara El Dorado (BOG)|Zipaquirá Salt Cathedral|Villa de Leyva|Tunja']
    ]),
    co_medellin: bangun(P_CO, 'Antioquia & Eje Cafetero (Medellín, Guatapé, Pereira & Salento)', [
      ['co_mde_kota', 'Medellín, Guatapé, Pereira, Manizales & Armenia (Eje Cafetero)', 6.2442, -75.5812, 'gunung', 'Medellín El Poblado & Comuna 13|Envigado|Guatapé El Peñol|Pereira|Manizales|Armenia & Salento (Cocora Valley)']
    ]),
    co_cali: bangun(P_CO, 'Valle del Cauca, Cauca & Nariño (Cali, Popayán & Ipiales ↔ Ekuador)', [
      ['co_clo_kota', 'Cali, Buenaventura, Popayán, Pasto & Rumichaca (↔ Ekuador)', 3.4516, -76.5320, 'bukit', 'Cali Centro & San Antonio|Pelabuhan Buenaventura|Popayán|Pasto|Las Lajas Sanctuary|Ipiales & Jembatan Rumichaca (↔ Tulcán Ekuador)']
    ]),
    co_cartagena: bangun(P_CO, 'Pesisir Karibia (Cartagena UNESCO, Barranquilla, Santa Marta & San Andrés)', [
      ['co_ctg_kota', 'Cartagena de Indias (Feri ↔ Panama), Barranquilla & Santa Marta', 10.3910, -75.4794, 'pesisir', 'Ciudad Amurallada Cartagena UNESCO|Bocagrande|Pelabuhan Cartagena (↔ Colón Panama)|Barranquilla|Santa Marta & Tayrona NP|Riohacha & Maicao (↔ Venezuela)']
    ]),
    co_bucaramanga: bangun(P_CO, 'Santander, Norte de Santander (Cúcuta ↔ Venezuela) & Leticia Amazon', [
      ['co_bga_kota', 'Bucaramanga, San Gil, Cúcuta (↔ Venezuela) & Leticia (Amazon)', 7.1193, -73.1227, 'bukit', 'Bucaramanga|Chicamocha Canyon|San Gil|Cúcuta & Jembatan Simón Bolívar (↔ Venezuela)|Villavicencio|Leticia (Perbatasan Amazon ↔ Brasil/Peru)']
    ])
  };

  /* ===================== VENEZUELA (VE — 4 WILAYAH) ===================== */
  var P_VE = 'Venezuela (Caracas–Valencia–Maracaibo–Mérida–Ciudad Bolívar Angel Falls)';
  var VE_DATA = {
    ve_caracas: bangun(P_VE, 'Caracas, La Guaira, Maracay & Valencia (Pesisir Tengah)', [
      ['ve_ccs_kota', 'Caracas, Pelabuhan La Guaira, Maracay & Valencia', 10.4806, -66.9036, 'kota', 'Caracas Altamira & Plaza Bolívar|Gunung El Ávila|Pelabuhan La Guaira (↔ Trinidad/Curaçao)|Maracay|Valencia|Puerto Cabello']
    ]),
    ve_maracaibo: bangun(P_VE, 'Zulia, Falcón & Lara (Maracaibo, Barquisimeto & Coro)', [
      ['ve_mar_kota', 'Maracaibo, Danau Maracaibo, Coro UNESCO & Barquisimeto', 10.6427, -71.6125, 'pesisir', 'Maracaibo & Jembatan Rafael Urdaneta|Paraguachón (↔ Kolombia)|Coro & Médanos|Punto Fijo|Barquisimeto']
    ]),
    ve_merida: bangun(P_VE, 'Andes Venezuela (Mérida, San Cristóbal & Barinas ↔ Kolombia)', [
      ['ve_mer_kota', 'Mérida (Teleférico Mukumbarí), San Cristóbal & Barinas', 8.5897, -71.1561, 'gunung', 'Mérida & Pico Bolívar|Teleférico Mukumbarí|San Cristóbal (↔ Cúcuta Kolombia)|Trujillo|Barinas']
    ]),
    ve_bolivar: bangun(P_VE, 'Guayana, Margarita & Angel Falls (Ciudad Bolívar–Puerto Ordaz–Santa Elena ↔ Brasil)', [
      ['ve_cbl_kota', 'Ciudad Bolívar, Ciudad Guayana, Canaima (Angel Falls) & Santa Elena', 8.1292, -63.5409, 'hutan', 'Ciudad Bolívar|Puerto Ordaz & Sungai Orinoco|Canaima & Air Terjun Angel Falls|Pulau Margarita (Porlamar)|Santa Elena de Uairén (↔ Pacaraima Brasil)']
    ])
  };

  /* ===================== GUYANA (GY — 2 WILAYAH) ===================== */
  var P_GY = 'Guyana (Georgetown–New Amsterdam–Kaieteur Falls–Lethem ↔ Brasil/Suriname)';
  var GY_DATA = {
    gy_georgetown: bangun(P_GY, 'Georgetown, Essequibo, New Amsterdam & Moleson Creek (↔ Suriname)', [
      ['gy_geo_kota', 'Georgetown, Stabroek, New Amsterdam & Moleson Creek Ferry', 6.8013, -58.1551, 'pesisir', 'Georgetown Stabroek & Seawall|Demerara Harbour Bridge|Bartica (Essequibo)|New Amsterdam|Corriverton|Moleson Creek Ferry (↔ Suriname)']
    ]),
    gy_lethem: bangun(P_GY, 'Linden, Air Terjun Kaieteur & Lethem (Rupununi ↔ Brasil)', [
      ['gy_lth_kota', 'Linden, Kaieteur National Park & Lethem (Takutu Bridge ↔ Brasil)', 3.3833, -59.8000, 'hutan', 'Linden|Mabura Hill|Air Terjun Kaieteur|Iwokrama Rainforest|Annai|Lethem & Jembatan Takutu (↔ Bonfim Brasil)']
    ])
  };

  /* ===================== SURINAME (SR — 2 WILAYAH) ===================== */
  var P_SR = 'Suriname (Paramaribo–Commewijne Kampung Jawa–Nieuw Nickerie–Albina)';
  var SR_DATA = {
    sr_paramaribo: bangun(P_SR, 'Paramaribo UNESCO, Commewijne (Kampung Jawa) & Wanica', [
      ['sr_pbm_kota', 'Paramaribo, Commewijne (Tamanredjo–Blauwgrond) & Lelydorp', 5.8520, -55.2038, 'kota', 'Paramaribo Pusat UNESCO|Masjid Keizerstraat|Blauwgrond & Tamanredjo (Diaspora Jawa Suriname)|Nieuw Amsterdam|Lelydorp|Zanderij Airport']
    ]),
    sr_nickerie: bangun(P_SR, 'Nieuw Nickerie (↔ Guyana), Brownsberg & Albina (↔ Guyana Prancis)', [
      ['sr_nic_kota', 'Nieuw Nickerie, South Drain Ferry, Brokopondo & Albina', 5.9261, -56.9729, 'hutan', 'Nieuw Nickerie|South Drain Ferry (↔ Moleson Creek Guyana)|Totness|Brownsberg & Danau Brokopondo|Moengo|Albina Ferry (↔ Guyana Prancis)']
    ])
  };

  /* ===================== EKUADOR (EC — 4 WILAYAH TERMASUK GALÁPAGOS) ===================== */
  var P_EC = 'Ekuador (Quito 0°–Guayaquil–Cuenca–Kepulauan Galápagos ↔ Kolombia/Peru)';
  var EC_DATA = {
    ec_quito: bangun(P_EC, 'Quito (Garis Khatulistiwa 0°), Otavalo, Cotopaxi & Tulcán (↔ Kolombia)', [
      ['ec_uio_kota', 'Quito UNESCO, Mitad del Mundo, Cotopaxi, Otavalo & Tulcán', -0.1807, -78.4678, 'gunung', 'Centro Histórico Quito UNESCO|Mitad del Mundo (0°00\'00")|Bandara Mariscal Sucre|Otavalo|Ibarra|Tulcán (↔ Rumichaca Kolombia)|Gunung Cotopaxi']
    ]),
    ec_guayaquil: bangun(P_EC, 'Guayaquil, Manta, Montañita & Huaquillas (Pesisir Pasifik ↔ Peru)', [
      ['ec_gye_kota', 'Guayaquil (Pelabuhan ↔ Galápagos), Salinas, Manta & Huaquillas', -2.1710, -79.9224, 'pesisir', 'Malecón 2000 & Las Peñas Guayaquil|Pelabuhan Guayaquil (↔ Galápagos)|Salinas & Montañita|Manta|Machala|Huaquillas (↔ Tumbes Peru)']
    ]),
    ec_cuenca: bangun(P_EC, 'Cuenca UNESCO, Baños de Agua Santa, Riobamba & Loja (Andes Selatan)', [
      ['ec_cue_kota', 'Cuenca, Riobamba (Chimborazo), Baños, Ambato & Loja', -2.9001, -79.0059, 'gunung', 'Cuenca Centro Histórico UNESCO|Taman Nasional Cajas|Baños de Agua Santa|Riobamba & Gunung Chimborazo|Ambato|Loja & Vilcabamba']
    ]),
    ec_galapagos: bangun(P_EC, 'Kepulauan Galápagos UNESCO (Santa Cruz, San Cristóbal & Isabela)', [
      ['ec_gps_kota', 'Puerto Ayora (Santa Cruz), Puerto Baquerizo Moreno & Pulau Isabela', -0.7436, -90.3136, 'pesisir', 'Puerto Ayora (Santa Cruz)|Charles Darwin Research Station|Pulau Baltra|Puerto Baquerizo Moreno (San Cristóbal)|Puerto Villamil (Isabela)', 1]
    ])
  };

  /* ===================== PERU (PE — 5 WILAYAH) ===================== */
  var P_PE = 'Peru (Lima–Trujillo–Cusco Machu Picchu–Arequipa–Iquitos Amazon)';
  var PE_DATA = {
    pe_lima: bangun(P_PE, 'Lima Metropolitan, Callao, Paracas, Ica & Garis Nazca', [
      ['pe_lim_kota', 'Lima (Miraflores, Barranco, Plaza Mayor), Callao & Bandara LIM', -12.0464, -77.0428, 'kota', 'Plaza Mayor Lima UNESCO|Miraflores & Larcomar|Barranco|San Isidro|Pelabuhan Callao|Bandara Jorge Chávez (LIM)'],
      ['pe_lim_ica', 'Paracas, Ica (Huacachina), Garis Nazca & Huancayo', -14.0678, -75.7286, 'pesisir', 'Paracas & Islas Ballestas|Ica & Oasis Huacachina|Garis Nazca UNESCO|Huancayo (Andes Tengah)|Ayacucho']
    ]),
    pe_trujillo: bangun(P_PE, 'Peru Utara (Trujillo, Chiclayo, Cajamarca, Piura & Tumbes ↔ Ekuador)', [
      ['pe_tru_kota', 'Trujillo, Chan Chan, Huaraz (Cordillera Blanca), Piura & Tumbes', -8.1116, -79.0288, 'pesisir', 'Trujillo & Chan Chan UNESCO|Huaraz & Huascarán|Chiclayo|Cajamarca|Piura|Máncora Beach|Tumbes (↔ Huaquillas Ekuador)']
    ]),
    pe_cusco: bangun(P_PE, 'Cusco, Machu Picchu, Danau Titicaca (Puno) & Puerto Maldonado', [
      ['pe_cuz_kota', 'Cusco UNESCO, Lembah Suci, Machu Picchu & Rainbow Mountain', -13.5319, -71.9675, 'gunung', 'Plaza de Armas Cusco|Sacsayhuamán|Ollantaytambo|Aguas Calientes & Machu Picchu|Rainbow Mountain Vinicunca|Puerto Maldonado (↔ Brasil)'],
      ['pe_cuz_puno', 'Puno, Danau Titicaca (Uros) & Desaguadero (↔ Bolivia)', -15.8402, -70.0219, 'gunung', 'Puno Lakefront|Pulau Terapung Uros (Danau Titicaca)|Juliaca|Desaguadero Border (↔ La Paz Bolivia)']
    ]),
    pe_arequipa: bangun(P_PE, 'Arequipa (Kota Putih), Ngarai Colca, Moquegua & Tacna (↔ Chili)', [
      ['pe_aqp_kota', 'Arequipa UNESCO, Ngarai Colca, Ilo & Tacna (↔ Arica Chili)', -16.4090, -71.5375, 'gunung', 'Arequipa Plaza de Armas & Gunung Misti|Ngarai Colca|Mollendo|Moquegua|Pelabuhan Ilo|Tacna (↔ Arica Chili)']
    ]),
    pe_iquitos: bangun(P_PE, 'Amazon Peru (Iquitos, Sungai Amazon, Pucallpa & Tarapoto)', [
      ['pe_iqt_kota', 'Iquitos (Pelabuhan Sungai Amazon ↔ Leticia/Manaus), Tarapoto & Pucallpa', -3.7437, -73.2516, 'hutan', 'Iquitos Plaza de Armas & Belén|Pelabuhan Sungai Amazon Iquitos|Cagar Alam Pacaya Samiria|Pucallpa|Tarapoto|Chachapoyas (Kuelap)']
    ])
  };

  /* ===================== BRASIL (BR — 27/27 ESTADOS + DF, 5 REGIÃO) ===================== */
  var P_BR_SE = 'Brasil Região Sudeste (4/4: São Paulo, Rio de Janeiro, Minas Gerais, Espírito Santo)';
  var BR_SE = {
    br_saopaulo: bangun(P_BR_SE, 'São Paulo (Metropolis, Pelabuhan Santos, Campinas & Ribeirão Preto)', [
      ['br_gru_kota', 'São Paulo (Paulista, Centro, Ibirapuera) & Bandara Guarulhos (GRU)', -23.5505, -46.6333, 'kota', 'Avenida Paulista|Centro Histórico & Catedral da Sé|Ibirapuera|Vila Madalena|Pinheiros|Bandara Guarulhos (GRU)|Osasco'],
      ['br_sp_santos', 'Santos (Pelabuhan Terbesar Amerika Latin), Guarujá & Campinas', -23.9608, -46.3336, 'pesisir', 'Pelabuhan Santos|Guarujá|São Vicente|Campinas|Jundiaí|São José dos Campos|Ubatuba'],
      ['br_sp_interior', 'Ribeirão Preto, Sorocaba, Bauru & São José do Rio Preto', -21.1775, -47.8103, 'tol', 'Sorocaba|Piracicaba|Ribeirão Preto|Bauru|São José do Rio Preto|Presidente Prudente']
    ]),
    br_rio: bangun(P_BR_SE, 'Rio de Janeiro (Copacabana, Cristo Redentor, Niterói, Búzios & Petrópolis)', [
      ['br_gig_kota', 'Rio de Janeiro (Copacabana, Ipanema, Corcovado, Maracanã & GIG)', -22.9068, -43.1729, 'pesisir', 'Copacabana & Ipanema|Cristo Redentor (Corcovado)|Pão de Açúcar (Sugarloaf)|Centro & Lapa|Estádio Maracanã|Barra da Tijuca|Bandara Galeão (GIG)'],
      ['br_rj_interior', 'Niterói, Petrópolis, Búzios, Cabo Frio & Paraty', -22.8833, -43.1036, 'pesisir', 'Niterói MAC|Petrópolis (Kota Imperial)|Teresópolis|Armação dos Búzios|Cabo Frio|Angra dos Reis & Paraty UNESCO']
    ]),
    br_minasgerais: bangun(P_BR_SE, 'Minas Gerais (Belo Horizonte, Ouro Preto UNESCO, Uberlândia & Juiz de Fora)', [
      ['br_mg_kota', 'Belo Horizonte, Ouro Preto, Tiradentes, Uberlândia & Juiz de Fora', -19.9167, -43.9345, 'bukit', 'Belo Horizonte Pampulha UNESCO|Ouro Preto UNESCO|Mariana|Tiradentes|Juiz de Fora|Uberlândia|Montes Claros']
    ]),
    br_espiritosanto: bangun(P_BR_SE, 'Espírito Santo (Vitória, Vila Velha, Guarapari & Linhares)', [
      ['br_es_kota', 'Vitória, Vila Velha, Guarapari & Cachoeiro de Itapemirim', -20.3155, -40.3128, 'pesisir', 'Vitória Ilha & Pelabuhan Tubarão|Vila Velha (Convento da Penha)|Serra|Guarapari|Linhares|Cachoeiro de Itapemirim']
    ])
  };

  var P_BR_S = 'Brasil Região Sul (3/3: Paraná, Santa Catarina, Rio Grande do Sul)';
  var BR_S = {
    br_parana: bangun(P_BR_S, 'Paraná (Curitiba, Paranaguá, Londrina & Foz do Iguaçu ↔ PY/AR)', [
      ['br_pr_kota', 'Curitiba, Pelabuhan Paranaguá, Ponta Grossa & Londrina', -25.4284, -49.2733, 'kota', 'Curitiba Jardim Botânico|Ópera de Arame|Pelabuhan Paranaguá|Ponta Grossa|Londrina|Maringá'],
      ['br_pr_iguacu', 'Foz do Iguaçu (Air Terjun Iguazu & Itaipu ↔ Paraguay/Argentina)', -25.5163, -54.5854, 'hutan', 'Air Terjun Foz do Iguaçu UNESCO|Bendungan Itaipu|Mesquita Omar Ibn Al-Khattab|Jembatan Persahabatan (↔ Ciudad del Este PY)|Jembatan Tancredo Neves (↔ Argentina)|Cascavel']
    ]),
    br_santacatarina: bangun(P_BR_S, 'Santa Catarina (Florianópolis, Joinville, Blumenau & Balneário Camboriú)', [
      ['br_sc_kota', 'Florianópolis, Balneário Camboriú, Blumenau, Joinville & Chapecó', -27.5954, -48.5480, 'pesisir', 'Ilha de Florianópolis|Lagoa da Conceição|Balneário Camboriú|Itajaí Port|Blumenau (Oktoberfest Brasil)|Joinville|Chapecó']
    ]),
    br_portoalegre: bangun(P_BR_S, 'Rio Grande do Sul (Porto Alegre, Gramado, Pelotas, Uruguaiana & Chuí ↔ UY/AR)', [
      ['br_poa_kota', 'Porto Alegre, Caxias do Sul, Gramado & Canela (Serra Gaúcha)', -30.0346, -51.2177, 'kota', 'Porto Alegre Orla do Guaíba|Canoas|Novo Hamburgo|Gramado & Canela|Caxias do Sul|Bento Gonçalves'],
      ['br_rs_sul', 'Pelotas, Rio Grande, Uruguaiana (↔ AR) & Chuí (↔ Uruguay)', -31.7654, -52.3376, 'mulus', 'Pelotas|Pelabuhan Rio Grande|Santa Maria|Uruguaiana (↔ Argentina)|Santana do Livramento (↔ Rivera UY)|Chuí (↔ Uruguay)']
    ])
  };

  var P_BR_CO = 'Brasil Região Centro-Oeste (4/4: Distrito Federal, Goiás, Mato Grosso do Sul, Mato Grosso)';
  var BR_CO = {
    br_brasilia: bangun(P_BR_CO, 'Distrito Federal — Brasília (Ibu Kota Federal UNESCO)', [
      ['br_bsb_kota', 'Brasília (Plano Piloto, Esplanada dos Ministérios, Asa Sul & Taguatinga)', -15.7975, -47.8919, 'kota', 'Esplanada dos Ministérios|Congresso Nacional|Katedral Brasília|Asa Sul & Asa Norte|Lago Paranoá|Taguatinga|Bandara BSB']
    ]),
    br_goias: bangun(P_BR_CO, 'Goiás (Goiânia, Anápolis, Caldas Novas & Chapada dos Veadeiros)', [
      ['br_go_kota', 'Goiânia, Anápolis, Pirenópolis, Caldas Novas & Chapada dos Veadeiros', -16.6869, -49.2648, 'mulus', 'Goiânia Centro|Anápolis|Pirenópolis|Caldas Novas|Rio Verde|Alto Paraíso (Chapada dos Veadeiros)']
    ]),
    br_matogrossosul: bangun(P_BR_CO, 'Mato Grosso do Sul (Campo Grande, Bonito, Pantanal & Corumbá ↔ Bolivia)', [
      ['br_ms_kota', 'Campo Grande, Bonito, Dourados, Ponta Porã & Corumbá (↔ Bolivia)', -20.4697, -54.6201, 'mulus', 'Campo Grande|Bonito (Sungai Kristal)|Dourados|Ponta Porã (↔ Paraguay)|Pantanal Sul|Corumbá (↔ Puerto Quijarro Bolivia)']
    ]),
    br_matogrosso: bangun(P_BR_CO, 'Mato Grosso (Cuiabá, Pantanal Norte, Chapada dos Guimarães & Sinop)', [
      ['br_mt_kota', 'Cuiabá, Várzea Grande, Rondonópolis, Sinop & Cáceres', -15.6014, -56.0979, 'mulus', 'Cuiabá Centro|Chapada dos Guimarães|Poconé & Transpantaneira|Rondonópolis|Sinop (BR-163)|Cáceres']
    ])
  };

  var P_BR_NE = 'Brasil Região Nordeste (9/9: BA, SE, AL, PE, PB, RN, CE, PI, MA)';
  var BR_NE = {
    br_salvador: bangun(P_BR_NE, 'Bahia (Salvador UNESCO, Feira de Santana, Porto Seguro & Chapada Diamantina)', [
      ['br_ssa_kota', 'Salvador (Pelourinho–Barra), Lauro de Freitas & Feira de Santana', -12.9714, -38.5014, 'pesisir', 'Pelourinho Salvador UNESCO|Elevador Lacerda|Farol da Barra|Pelabuhan Salvador (↔ Afrika)|Feira de Santana|Praia do Forte'],
      ['br_ba_sul', 'Chapada Diamantina, Ilhéus, Porto Seguro & Vitória da Conquista', -16.4497, -39.0647, 'pesisir', 'Lençóis (Chapada Diamantina)|Vitória da Conquista|Ilhéus & Itacaré|Porto Seguro & Trancoso|Barreiras']
    ]),
    br_sergipe: bangun(P_BR_NE, 'Sergipe (Aracaju, São Cristóvão UNESCO & Cânion do Xingó)', [
      ['br_se_kota', 'Aracaju, Praia de Atalaia, São Cristóvão & Cânion do Xingó', -10.9472, -37.0731, 'pesisir', 'Aracaju Orla de Atalaia|São Cristóvão UNESCO|Estância|Itabaiana|Canindé de São Francisco (Xingó)']
    ]),
    br_alagoas: bangun(P_BR_NE, 'Alagoas (Maceió, Maragogi, Penedo & Arapiraca)', [
      ['br_al_kota', 'Maceió, Maragogi (Karibia Brasil), Arapiraca & Penedo', -9.6658, -35.7350, 'pesisir', 'Maceió Pajuçara & Ponta Verde|Praia do Francês|Maragogi|São Miguel dos Milagres|Arapiraca|Penedo']
    ]),
    br_pernambuco: bangun(P_BR_NE, 'Pernambuco (Recife, Olinda UNESCO, Porto de Galinhas & Petrolina)', [
      ['br_pe_kota', 'Recife, Olinda, Porto de Galinhas, Caruaru & Petrolina', -8.0476, -34.8770, 'pesisir', 'Recife Antigo & Boa Viagem|Olinda UNESCO|Porto de Galinhas|Caruaru|Petrolina (Sungai São Francisco)|Fernando de Noronha']
    ]),
    br_paraiba: bangun(P_BR_NE, 'Paraíba (João Pessoa, Cabedelo & Campina Grande)', [
      ['br_pb_kota', 'João Pessoa (Titik Paling Timur Amerika), Cabedelo & Campina Grande', -7.1195, -34.8450, 'pesisir', 'João Pessoa Tambaú & Cabo Branco (Titik Paling Timur Amerika)|Cabedelo|Conde|Campina Grande|Patos']
    ]),
    br_riograndenorte: bangun(P_BR_NE, 'Rio Grande do Norte (Natal, Genipabu, Pipa & Mossoró)', [
      ['br_rn_kota', 'Natal, Ponta Negra, Dunas de Genipabu, Praia da Pipa & Mossoró', -5.7945, -35.2110, 'pesisir', 'Natal Ponta Negra & Morro do Careca|Forte dos Reis Magos|Dunas de Genipabu|Praia da Pipa|Mossoró']
    ]),
    br_ceara: bangun(P_BR_NE, 'Ceará (Fortaleza, Jericoacoara, Canoa Quebrada & Juazeiro do Norte)', [
      ['br_ce_kota', 'Fortaleza, Beira-Mar, Jericoacoara, Canoa Quebrada & Sobral', -3.7319, -38.5267, 'pesisir', 'Fortaleza Beira-Mar & Praia de Iracema|Beach Park Aquiraz|Canoa Quebrada|Jericoacoara|Sobral|Juazeiro do Norte']
    ]),
    br_piaui: bangun(P_BR_NE, 'Piauí (Teresina, Delta do Parnaíba & Serra da Capivara UNESCO)', [
      ['br_pi_kota', 'Teresina, Parnaíba, Luís Correia & Serra da Capivara', -5.0892, -42.8019, 'mulus', 'Teresina|Parnaíba & Delta das Américas|Barra Grande|Picos|São Raimundo Nonato (Serra da Capivara UNESCO)']
    ]),
    br_maranhao: bangun(P_BR_NE, 'Maranhão (São Luís UNESCO, Lençóis Maranhenses & Imperatriz)', [
      ['br_ma_kota', 'São Luís, Barreirinhas (Lençóis Maranhenses) & Imperatriz', -2.5307, -44.3068, 'pesisir', 'São Luís Centro Histórico UNESCO|Pelabuhan Itaqui|Barreirinhas & Taman Nasional Lençóis Maranhenses|Atins|Imperatriz']
    ])
  };

  var P_BR_N = 'Brasil Região Norte / Amazon (7/7: AM, PA, RR, AP, RO, AC, TO)';
  var BR_N = {
    br_manaus: bangun(P_BR_N, 'Amazonas (Manaus, Pertemuan Rio Negro–Solimões, Parintins & Tabatinga)', [
      ['br_mao_kota', 'Manaus, Teatro Amazonas, Pelabuhan Sungai Amazon & Presidente Figueiredo', -3.1190, -60.0217, 'hutan', 'Manaus Centro & Teatro Amazonas|Encontro das Águas (Rio Negro–Solimões)|Pelabuhan Manaus|Ponta Negra|Presidente Figueiredo'],
      ['br_am_interior', 'Parintins, Tefé, Humaitá (BR-319) & Tabatinga (↔ Kolombia/Peru)', -4.2300, -69.9400, 'hutan', 'Parintins (Festival Boi-Bumbá)|Itacoatiara|Tefé|Humaitá|Tabatinga (↔ Leticia Kolombia / Amazon Peru)']
    ]),
    br_para: bangun(P_BR_N, 'Pará (Belém, Ilha de Marajó, Santarém, Alter do Chão & Marabá)', [
      ['br_pa_kota', 'Belém (Ver-o-Peso), Santarém, Alter do Chão & Marabá', -1.4558, -48.4902, 'hutan', 'Belém Mercado Ver-o-Peso & Estação das Docas|Ilha de Marajó|Santarém & Alter do Chão|Altamira (Transamazônica)|Marabá']
    ]),
    br_roraima: bangun(P_BR_N, 'Roraima (Boa Vista, Gunung Roraima, Pacaraima ↔ VE & Bonfim ↔ GY)', [
      ['br_rr_kota', 'Boa Vista, Pacaraima (↔ Venezuela) & Bonfim (↔ Lethem Guyana)', 2.8235, -60.6758, 'hutan', 'Boa Vista Centro|Gunung Roraima|Pacaraima (↔ Santa Elena Venezuela)|Bonfim & Takutu Bridge (↔ Lethem Guyana)|Caracaraí']
    ]),
    br_amapa: bangun(P_BR_N, 'Amapá (Macapá Khatulistiwa 0°, Santana & Oiapoque ↔ Guyana Prancis)', [
      ['br_ap_kota', 'Macapá (Marco Zero 0°), Pelabuhan Santana & Oiapoque (↔ GF)', 0.0356, -51.0705, 'hutan', 'Macapá Marco Zero Khatulistiwa|Fortaleza de São José|Pelabuhan Santana (Feri ↔ Belém)|Oiapoque & Jembatan Sungai Oyapock (↔ Guyana Prancis)']
    ]),
    br_rondonia: bangun(P_BR_N, 'Rondônia (Porto Velho, Ji-Paraná, Vilhena & Guajará-Mirim ↔ Bolivia)', [
      ['br_ro_kota', 'Porto Velho (Sungai Madeira), Ariquemes, Ji-Paraná & Guajará-Mirim', -8.7612, -63.9004, 'hutan', 'Porto Velho Estrada de Ferro Madeira-Mamoré|Ariquemes|Ji-Paraná|Cacoal|Vilhena|Guajará-Mirim (↔ Bolivia)']
    ]),
    br_acre: bangun(P_BR_N, 'Acre (Rio Branco, Cruzeiro do Sul & Assis Brasil ↔ Peru/Bolivia)', [
      ['br_ac_kota', 'Rio Branco, Brasiléia (↔ Bolivia), Assis Brasil (↔ Peru) & Cruzeiro do Sul', -9.9754, -67.8249, 'hutan', 'Rio Branco|Xapuri|Brasiléia (↔ Cobija Bolivia)|Assis Brasil (↔ Iñapari Peru)|Cruzeiro do Sul']
    ]),
    br_tocantins: bangun(P_BR_N, 'Tocantins (Palmas, Jalapão & Araguaína — Belém–Brasília BR-153)', [
      ['br_to_kota', 'Palmas, Jalapão State Park, Gurupi & Araguaína', -10.2491, -48.3243, 'mulus', 'Palmas Praça dos Girassóis|Taquaruçu|Dunas do Jalapão|Porto Nacional|Gurupi|Araguaína']
    ])
  };

  /* ===================== BOLIVIA (BO — 4 WILAYAH) ===================== */
  var P_BO = 'Bolivia (La Paz–Santa Cruz–Cochabamba–Sucre–Salar de Uyuni)';
  var BO_DATA = {
    bo_lapaz: bangun(P_BO, 'La Paz, El Alto, Copacabana (Titicaca ↔ Peru) & Yungas', [
      ['bo_lpb_kota', 'La Paz, El Alto, Danau Titicaca (Copacabana) & Coroico', -16.4897, -68.1193, 'gunung', 'La Paz Plaza Murillo & Mi Teleférico|Valle de la Luna|El Alto Airport|Tiwanaku UNESCO|Copacabana & Isla del Sol (↔ Peru)|Coroico Death Road']
    ]),
    bo_santacruz: bangun(P_BO, 'Santa Cruz de la Sierra, Trinidad, Cobija & Puerto Quijarro (↔ Brasil)', [
      ['bo_scz_kota', 'Santa Cruz de la Sierra, Samaipata, Puerto Quijarro & Trinidad', -17.7833, -63.1821, 'hutan', 'Santa Cruz Plaza 24 de Septiembre|Samaipata|Misiones Jesuíticas|Puerto Quijarro (↔ Corumbá Brasil)|Yacuiba (↔ Argentina)|Trinidad & Cobija']
    ]),
    bo_cochabamba: bangun(P_BO, 'Cochabamba & Oruro (Lembah Tengah & Altiplano)', [
      ['bo_cbb_kota', 'Cochabamba (Cristo de la Concordia), Villa Tunari & Oruro', -17.3935, -66.1570, 'gunung', 'Cochabamba Centro|Cristo de la Concordia|Toro Toro NP|Villa Tunari|Oruro (Karnaval UNESCO)|Tambo Quemado (↔ Chili)']
    ]),
    bo_uyuni: bangun(P_BO, 'Sucre (Ibu Kota Konstitusional), Potosí, Salar de Uyuni & Tarija (↔ Argentina)', [
      ['bo_uyu_kota', 'Salar de Uyuni, Potosí UNESCO, Sucre, Tarija & Villazón (↔ AR)', -20.4637, -66.8250, 'gunung', 'Salar de Uyuni (Gurun Garam Terbesar Dunia)|Laguna Colorada|Potosí Cerro Rico UNESCO|Sucre (Kota Putih)|Tarija|Villazón (↔ La Quiaca Argentina)']
    ])
  };

  /* ===================== PARAGUAY (PY — 3 WILAYAH) ===================== */
  var P_PY = 'Paraguay (Asunción–Ciudad del Este Itaipú–Encarnación–Chaco)';
  var PY_DATA = {
    py_asuncion: bangun(P_PY, 'Asunción, Luque, San Lorenzo & Chaco Paraguayo', [
      ['py_asu_kota', 'Asunción, Luque, San Bernardino & Filadelfia (Trans-Chaco)', -25.2637, -57.5759, 'kota', 'Asunción Costanera & Palacio de López|Luque|San Lorenzo|San Bernardino (Danau Ypacaraí)|Filadelfia & Mariscal Estigarribia (Chaco)']
    ]),
    py_cde: bangun(P_PY, 'Alto Paraná (Ciudad del Este, Itaipú & Salto del Monday ↔ Brasil)', [
      ['py_cde_kota', 'Ciudad del Este, Bendungan Itaipú & Pedro Juan Caballero', -25.5097, -54.6111, 'mulus', 'Ciudad del Este|Jembatan Persahabatan (↔ Foz do Iguaçu Brasil)|Bendungan Itaipú|Salto del Monday|Hernandarias|Pedro Juan Caballero']
    ]),
    py_encarnacion: bangun(P_PY, 'Itapúa (Encarnación ↔ Posadas Argentina & Misi Jesuit UNESCO)', [
      ['py_enc_kota', 'Encarnación, Trinidad Jesuit Ruins & Villarrica', -27.3306, -55.8667, 'mulus', 'Encarnación Costanera|Jembatan San Roque (↔ Posadas Argentina)|Misi Jesuit Trinidad UNESCO|Villarrica|Pilar']
    ])
  };

  /* ===================== CHILI (CL — 16/16 REGION + RAPA NUI) ===================== */
  var P_CL_N = 'Chili Utara / Norte Grande (Arica–Iquique–Antofagasta–Atacama)';
  var CL_N = {
    cl_arica: bangun(P_CL_N, 'Arica y Parinacota & Tarapacá (Arica ↔ Peru/Bolivia & Iquique)', [
      ['cl_ari_kota', 'Arica, Putre (Lauca NP), Iquique & Humberstone', -18.4783, -70.3126, 'pesisir', 'Arica Morro & Perbatasan Chacalluta (↔ Tacna Peru)|Putre & Danau Chungará (↔ Bolivia)|Iquique Cavancha|Humberstone UNESCO|Pozo Almonte']
    ]),
    cl_antofagasta: bangun(P_CL_N, 'Antofagasta & Atacama (San Pedro de Atacama, Calama & Copiapó)', [
      ['cl_anf_kota', 'Antofagasta, San Pedro de Atacama, Calama & Copiapó', -23.6509, -70.3975, 'gunung', 'Antofagasta La Portada|Calama & Chuquicamata|San Pedro de Atacama (Valle de la Luna)|Geyser El Tatio|Copiapó|Bahía Inglesa']
    ])
  };

  var P_CL_C = 'Chili Tengah (Coquimbo–Valparaíso–Santiago–O\'Higgins–Maule–Biobío–Araucanía)';
  var CL_C = {
    cl_laserena: bangun(P_CL_C, 'Coquimbo & Valparaíso (La Serena, Elqui Valley, Valparaíso & Viña del Mar)', [
      ['cl_lsc_kota', 'La Serena, Coquimbo, Valparaíso UNESCO & Viña del Mar', -33.0472, -71.6127, 'pesisir', 'Valparaíso Bukit & Pelabuhan UNESCO|Viña del Mar|Reñaca|La Serena|Coquimbo (Masjid Coquimbo)|Lembah Elqui (Observatorium Bintang)']
    ]),
    cl_santiago: bangun(P_CL_C, 'Santiago Metropolitan, O\'Higgins & Maule (Andes ↔ Mendoza Argentina)', [
      ['cl_scl_kota', 'Santiago (Costanera, Providencia, Las Condes) & Paso Los Libertadores', -33.4489, -70.6693, 'kota', 'Plaza de Armas & La Moneda|Providencia & Costanera Center|Las Condes|Bandara SCL|Valle Nevado Ski|Paso Los Libertadores (↔ Mendoza AR)'],
      ['cl_scl_sur', 'Rancagua, Santa Cruz (Colchagua), Curicó & Talca', -34.1708, -70.7444, 'tol', 'Rancagua|Sewell UNESCO|Santa Cruz Lembah Colchagua|Curicó|Talca|Constitución']
    ]),
    cl_concepcion: bangun(P_CL_C, 'Biobío, Ñuble & La Araucanía (Concepción, Chillán, Temuco & Pucón)', [
      ['cl_ccp_kota', 'Concepción, Talcahuano, Chillán, Temuco & Pucón (Gunung Villarrica)', -36.8201, -73.0444, 'bukit', 'Concepción|Pelabuhan Talcahuano|Chillán & Nevados de Chillán|Los Ángeles CL|Temuco|Villarrica & Pucón']
    ])
  };

  var P_CL_S = 'Chili Selatan, Patagonia & Rapa Nui (Los Ríos–Los Lagos–Aysén–Magallanes–Pulau Paskah)';
  var CL_S = {
    cl_puertomontt: bangun(P_CL_S, 'Los Ríos & Los Lagos (Valdivia, Osorno, Puerto Varas, Puerto Montt & Chiloé)', [
      ['cl_pmc_kota', 'Valdivia, Osorno, Puerto Varas, Puerto Montt & Pulau Chiloé', -41.4693, -72.9424, 'gunung', 'Valdivia Sungai Calle-Calle|Osorno|Frutillar & Puerto Varas (Danau Llanquihue)|Puerto Montt|Castro & Ancud (Pulau Chiloé UNESCO)']
    ]),
    cl_puntaarenas: bangun(P_CL_S, 'Aysén & Magallanes Patagonia (Carretera Austral, Torres del Paine & Punta Arenas)', [
      ['cl_puq_kota', 'Coyhaique, Puerto Natales, Torres del Paine & Punta Arenas (Selat Magellan)', -53.1638, -70.9171, 'gunung', 'Coyhaique & Marble Caves (Carretera Austral)|Puerto Natales|Taman Nasional Torres del Paine|Punta Arenas|Feri Primera Angostura (↔ Tierra del Fuego)|Puerto Williams']
    ]),
    cl_rapanui: bangun(P_CL_S, 'Pulau Paskah / Rapa Nui (Hanga Roa & Patung Moai UNESCO)', [
      ['cl_ipc_kota', 'Hanga Roa, Rano Raraku, Ahu Tongariki & Anakena Beach', -27.1127, -109.3497, 'pesisir', 'Hanga Roa|Ahu Tongariki (15 Moai)|Rano Raraku Quarry|Orongo & Rano Kau|Pantai Anakena', 1]
    ])
  };

  /* ===================== ARGENTINA (AR — 24/24 PROVINSI + CABA, 4 REGION) ===================== */
  var P_AR_P = 'Argentina Pampas & Tengah (CABA Buenos Aires, Prov. BA, Santa Fe, Entre Ríos, Córdoba, La Pampa)';
  var AR_P = {
    ar_buenosaires: bangun(P_AR_P, 'Buenos Aires (CABA & Provinsi: La Plata, Mar del Plata & Bahía Blanca)', [
      ['ar_bue_kota', 'Buenos Aires (Obelisco, Palermo, Recoleta, La Boca & Puerto Madero Feri)', -34.6037, -58.3816, 'kota', 'Microcentro & Obelisco|Palermo & Masjid King Fahd|Recoleta|La Boca (Caminito)|Puerto Madero (Feri ↔ Colonia Uruguay)|Bandara Ezeiza (EZE)'],
      ['ar_bue_provincia', 'La Plata, Tigre, Mar del Plata, Tandil & Bahía Blanca', -38.0055, -57.5426, 'pesisir', 'La Plata|Delta del Tigre|Pinamar|Mar del Plata|Tandil|Necochea|Bahía Blanca Port']
    ]),
    ar_rosario: bangun(P_AR_P, 'Santa Fe & Entre Ríos (Rosario, Santa Fe, Paraná & Gualeguaychú)', [
      ['ar_ros_kota', 'Rosario, Santa Fe, Paraná & Colón (Entre Ríos ↔ Uruguay)', -32.9442, -60.6505, 'mulus', 'Rosario Monumento a la Bandera|Santa Fe|Paraná|Gualeguaychú (↔ Fray Bentos Uruguay)|Concordia (↔ Salto Uruguay)']
    ]),
    ar_cordoba: bangun(P_AR_P, 'Córdoba & La Pampa (Córdoba, Villa Carlos Paz, Río Cuarto & Santa Rosa)', [
      ['ar_cor_kota', 'Córdoba, Sierras de Córdoba, Villa Carlos Paz & Santa Rosa (La Pampa)', -31.4201, -64.1888, 'bukit', 'Córdoba Manzana Jesuítica UNESCO|Villa Carlos Paz|Villa General Belgrano|Río Cuarto|Santa Rosa (La Pampa)|General Pico']
    ])
  };

  var P_AR_L = 'Argentina Timur Laut / Litoral (Misiones, Corrientes, Chaco, Formosa)';
  var AR_L = {
    ar_iguazu: bangun(P_AR_L, 'Misiones & Corrientes (Puerto Iguazú ↔ Brasil, Posadas ↔ PY & Corrientes)', [
      ['ar_igr_kota', 'Puerto Iguazú (Garganta del Diablo), Posadas, Esteros del Iberá & Corrientes', -25.5991, -54.5735, 'hutan', 'Taman Nasional Iguazú UNESCO|Puerto Iguazú (↔ Foz do Iguaçu Brasil)|Posadas (↔ Encarnación Paraguay)|Esteros del Iberá|Corrientes|Paso de los Libres (↔ Brasil)']
    ]),
    ar_chaco: bangun(P_AR_L, 'Chaco & Formosa (Resistencia, Sáenz Peña & Clorinda ↔ Asunción)', [
      ['ar_cha_kota', 'Resistencia, Presidencia Roque Sáenz Peña, Formosa & Clorinda', -27.4514, -58.9867, 'mulus', 'Resistencia|Sáenz Peña|Formosa|Clorinda (↔ Asunción Paraguay)|Taman Nasional El Impenetrable']
    ])
  };

  var P_AR_NW = 'Argentina Barat & Utara / Cuyo–NOA (Mendoza, San Juan, San Luis, Tucumán, Salta, Jujuy, Catamarca, La Rioja, Santiago)';
  var AR_NW = {
    ar_mendoza: bangun(P_AR_NW, 'Cuyo: Mendoza (Aconcagua ↔ Chili), San Juan & San Luis', [
      ['ar_mdz_kota', 'Mendoza, Luján de Cuyo, Gunung Aconcagua & Paso Cristo Redentor', -32.8895, -68.8458, 'gunung', 'Mendoza Plaza Independencia|Luján de Cuyo & Maipú|San Rafael|Taman Nasional Aconcagua|Paso Cristo Redentor (↔ Santiago Chili)'],
      ['ar_mdz_cuyo', 'San Juan, Taman Nasional Ischigualasto & San Luis', -31.5375, -68.5364, 'gunung', 'San Juan|Ischigualasto Valle de la Luna UNESCO|San Luis|Villa de Merlo|Villa Mercedes']
    ]),
    ar_tucuman: bangun(P_AR_NW, 'Tucumán, Catamarca, La Rioja & Santiago del Estero', [
      ['ar_tuc_kota', 'San Miguel de Tucumán, Tafí del Valle, Catamarca, La Rioja & Santiago', -26.8083, -65.2176, 'bukit', 'San Miguel de Tucumán|Tafí del Valle|San Fernando del Valle de Catamarca|La Rioja & Talampaya UNESCO|Santiago del Estero|Termas de Río Hondo']
    ]),
    ar_salta: bangun(P_AR_NW, 'Salta & Jujuy (Salta La Linda, Cafayate, Humahuaca & La Quiaca ↔ Bolivia)', [
      ['ar_sla_kota', 'Salta, Cafayate, San Salvador de Jujuy, Purmamarca & La Quiaca', -24.7821, -65.4232, 'gunung', 'Salta La Linda|Cafayate|San Salvador de Jujuy|Purmamarca (Bukit 7 Warna)|Quebrada de Humahuaca UNESCO|Salinas Grandes|La Quiaca (↔ Villazón Bolivia)']
    ])
  };

  var P_AR_PAT = 'Patagonia & Tierra del Fuego (Neuquén, Río Negro, Chubut, Santa Cruz, Tierra del Fuego)';
  var AR_PAT = {
    ar_bariloche: bangun(P_AR_PAT, 'Neuquén & Río Negro (Bariloche, Danau Nahuel Huapi, Neuquén & Viedma)', [
      ['ar_brc_kota', 'San Carlos de Bariloche, San Martín de los Andes, Neuquén & Viedma', -41.1335, -71.3103, 'gunung', 'San Carlos de Bariloche|Cerro Catedral|Villa La Angostura & Ruta 7 Lagos|San Martín de los Andes|Neuquén|Viedma & Las Grutas']
    ]),
    ar_chubut: bangun(P_AR_PAT, 'Chubut (Puerto Madryn Península Valdés, Trelew, Esquel & Comodoro Rivadavia)', [
      ['ar_chu_kota', 'Puerto Madryn, Península Valdés, Trelew, Esquel & Comodoro Rivadavia', -42.7692, -65.0385, 'pesisir', 'Puerto Madryn|Península Valdés UNESCO (Paus)|Trelew & Rawson|Esquel & Los Alerces|Comodoro Rivadavia']
    ]),
    ar_calafate: bangun(P_AR_PAT, 'Santa Cruz (El Calafate Perito Moreno, El Chaltén Fitz Roy & Río Gallegos)', [
      ['ar_fte_kota', 'El Calafate, Gletser Perito Moreno, El Chaltén & Río Gallegos', -50.3379, -72.2648, 'gunung', 'El Calafate|Gletser Perito Moreno (Los Glaciares UNESCO)|El Chaltén & Gunung Fitz Roy|Río Gallegos|Cueva de las Manos']
    ]),
    ar_ushuaia: bangun(P_AR_PAT, 'Tierra del Fuego (Ushuaia Fin del Mundo, Tolhuin & Río Grande)', [
      ['ar_ush_kota', 'Ushuaia (Kota Paling Selatan di Dunia), Selat Beagle & Río Grande', -54.8019, -68.3030, 'gunung', 'Ushuaia Waterfront & Pelabuhan Ekspedisi Antartika|Selat Beagle|Taman Nasional Tierra del Fuego|Tolhuin|Río Grande|San Sebastián (↔ Chili)', 1]
    ])
  };

  /* ===================== URUGUAY (UY — 3 WILAYAH) ===================== */
  var P_UY = 'Uruguay (Montevideo–Colonia–Punta del Este–Salto–Rivera ↔ Argentina/Brasil)';
  var UY_DATA = {
    uy_montevideo: bangun(P_UY, 'Montevideo, Canelones & Colonia del Sacramento (Feri ↔ Buenos Aires)', [
      ['uy_mvd_kota', 'Montevideo (Ciudad Vieja–Rambla), Canelones & Colonia UNESCO', -34.9011, -56.1645, 'pesisir', 'Ciudad Vieja & Plaza Independencia Montevideo|Rambla & Pocitos|Bandara Carrasco (MVD)|Canelones|Colonia del Sacramento UNESCO (Feri ↔ Buenos Aires)']
    ]),
    uy_puntadeleste: bangun(P_UY, 'Punta del Este, Maldonado, Rocha & Chuy (↔ Brasil)', [
      ['uy_pde_kota', 'Punta del Este, Maldonado, Cabo Polonio, Punta del Diablo & Chuy', -34.9632, -54.9439, 'pesisir', 'Punta del Este (La Mano & Casapueblo)|Maldonado|José Ignacio|Rocha|Cabo Polonio|Punta del Diablo|Chuy Border (↔ Chuí Brasil)']
    ]),
    uy_salto: bangun(P_UY, 'Salto, Paysandú, Fray Bentos & Rivera (↔ Argentina/Brasil)', [
      ['uy_sty_kota', 'Salto (Termas), Paysandú, Fray Bentos, Tacuarembó & Rivera', -31.3833, -57.9667, 'mulus', 'Salto & Termas del Daymán (↔ Concordia AR)|Paysandú|Fray Bentos UNESCO (↔ Argentina)|Tacuarembó|Rivera (↔ Santana do Livramento Brasil)']
    ])
  };

  var REG = [
    ['co_wilayah', P_CO, CO_DATA, 'co', { co_bogota: 12800000, co_medellin: 10900000, co_cali: 8900000, co_cartagena: 11200000, co_bucaramanga: 8200000 }, { co_bog_kota: ['Mezquita Abou Bakr Al-Siddiq Bogotá', 'Catedral Primada de Colombia'], co_mde_kota: ['Catedral Metropolitana de Medellín'] }],
    ['ve_wilayah', P_VE, VE_DATA, 've', { ve_caracas: 11800000, ve_maracaibo: 8400000, ve_merida: 4200000, ve_bolivar: 4400000 }, { ve_ccs_kota: ['Mezquita Sheikh Ibrahim Al-Ibrahim Caracas', 'Catedral de Caracas'] }],
    ['gy_wilayah', P_GY, GY_DATA, 'gy', { gy_georgetown: 685000, gy_lethem: 130000 }, { gy_geo_kota: ['Queenstown Jama Masjid Georgetown', 'St. George\'s Cathedral Georgetown'] }],
    ['sr_wilayah', P_SR, SR_DATA, 'sr', { sr_paramaribo: 485000, sr_nickerie: 140000 }, { sr_pbm_kota: ['Masjid Keizerstraat Paramaribo', 'Sinagoga Neveh Shalom', 'Katedral Santo Petrus & Paulus'] }],
    ['ec_wilayah', P_EC, EC_DATA, 'ec', { ec_quito: 6850000, ec_guayaquil: 7950000, ec_cuenca: 3370000, ec_galapagos: 33000 }, { ec_uio_kota: ['Mezquita As-Salam Quito', 'Basílica del Voto Nacional Quito'] }],
    ['pe_wilayah', P_PE, PE_DATA, 'pe', { pe_lima: 13800000, pe_trujillo: 8900000, pe_cusco: 5800000, pe_arequipa: 3900000, pe_iquitos: 2100000 }, { pe_lim_kota: ['Mezquita de Magdalena del Mar Lima', 'Catedral de Lima'], pe_cuz_kota: ['Catedral del Cusco'] }],
    ['br_sudeste', P_BR_SE, BR_SE, 'br', { br_saopaulo: 45900000, br_rio: 17200000, br_minasgerais: 21300000, br_espiritosanto: 4100000 }, { br_gru_kota: ['Mesquita Brasil São Paulo', 'Catedral da Sé São Paulo'], br_gig_kota: ['Mesquita da Luz Rio', 'Catedral Metropolitana do Rio'] }],
    ['br_sul', P_BR_S, BR_S, 'br', { br_parana: 11800000, br_santacatarina: 7900000, br_portoalegre: 11200000 }, { br_pr_iguacu: ['Mesquita Omar Ibn Al-Khattab Foz do Iguaçu'], br_poa_kota: ['Catedral Metropolitana de Porto Alegre'] }],
    ['br_centrooeste', P_BR_CO, BR_CO, 'br', { br_brasilia: 2980000, br_goias: 7350000, br_matogrossosul: 2880000, br_matogrosso: 3780000 }, { br_bsb_kota: ['Centro Islâmico de Brasília', 'Catedral Metropolitana de Brasília'] }],
    ['br_nordeste', P_BR_NE, BR_NE, 'br', { br_salvador: 14850000, br_sergipe: 2290000, br_alagoas: 3220000, br_pernambuco: 9540000, br_paraiba: 4140000, br_riograndenorte: 3440000, br_ceara: 9230000, br_piaui: 3370000, br_maranhao: 7010000 }, { br_ssa_kota: ['Centro Cultural Islâmico da Bahia', 'Basílica do Senhor do Bonfim'] }],
    ['br_norte', P_BR_N, BR_N, 'br', { br_manaus: 4280000, br_para: 8660000, br_roraima: 716000, br_amapa: 802000, br_rondonia: 1740000, br_acre: 880000, br_tocantins: 1580000 }, { br_mao_kota: ['Mesquita de Manaus', 'Catedral Metropolitana de Manaus'] }],
    ['bo_wilayah', P_BO, BO_DATA, 'bo', { bo_lapaz: 3450000, bo_santacruz: 3950000, bo_cochabamba: 2650000, bo_uyuni: 2350000 }, { bo_lpb_kota: ['Catedral Basílica de Nuestra Señora de La Paz'] }],
    ['py_wilayah', P_PY, PY_DATA, 'py', { py_asuncion: 4250000, py_cde: 1450000, py_encarnacion: 1200000 }, { py_cde_kota: ['Mezquita Alkhaulafa Al-Rashdeen Ciudad del Este'], py_asu_kota: ['Catedral Metropolitana de Asunción'] }],
    ['cl_norte', P_CL_N, CL_N, 'cl', { cl_arica: 685000, cl_antofagasta: 1050000 }, {}],
    ['cl_centro', P_CL_C, CL_C, 'cl', { cl_laserena: 2950000, cl_santiago: 10600000, cl_concepcion: 3250000 }, { cl_scl_kota: ['Mezquita As-Salam Santiago', 'Catedral Metropolitana de Santiago'], cl_lsc_kota: ['Centro Mohammed VI Coquimbo'] }],
    ['cl_sur', P_CL_S, CL_S, 'cl', { cl_puertomontt: 1320000, cl_puntaarenas: 295000, cl_rapanui: 8500 }, {}],
    ['ar_pampa', P_AR_P, AR_P, 'ar', { ar_buenosaires: 20600000, ar_rosario: 5150000, ar_cordoba: 4350000 }, { ar_bue_kota: ['Centro Cultural Islámico Rey Fahd Buenos Aires', 'Catedral Metropolitana Buenos Aires'] }],
    ['ar_litoral', P_AR_L, AR_L, 'ar', { ar_iguazu: 2520000, ar_chaco: 1840000 }, {}],
    ['ar_noroeste', P_AR_NW, AR_NW, 'ar', { ar_mendoza: 3420000, ar_tucuman: 3650000, ar_salta: 2350000 }, { ar_mdz_kota: ['Centro Islámico de Mendoza'] }],
    ['ar_patagonia', P_AR_PAT, AR_PAT, 'ar', { ar_bariloche: 1490000, ar_chubut: 640000, ar_calafate: 385000, ar_ushuaia: 195000 }, {}],
    ['uy_wilayah', P_UY, UY_DATA, 'uy', { uy_montevideo: 2250000, uy_puntadeleste: 540000, uy_salto: 660000 }, { uy_mvd_kota: ['Centro Islámico Egipcio Montevideo', 'Catedral Metropolitana Montevideo'] }]
  ];

  REG.forEach(function (it) {
    var a = [it[0], it[1], it[2], null, it[5] || {}, { luarNegeri: true, negara: it[3], penduduk: it[4] || {} }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  });
})(typeof window !== 'undefined' ? window : this);
