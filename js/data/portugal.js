/* portugal.js — Peta Wilayah Republik Portugal LENGKAP 20/20 Wilayah Tingkat-1 hingga level munisipalitas (Concelho) & kota/desa (Freguesia).
   Menghubungkan Spanyol (Vigo/Valença, Badajoz/Elvas, Huelva/Ayamonte) di ujung barat Benua Eropa. Zona waktu WET (UTC+0). */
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

  var PU = 'Portugal Utara: Porto–Minho–Douro (6 Distrik)';
  var PT_UTARA = {
    pt_porto: bangun(PU, 'Porto (Metro Porto, Gaia, Matosinhos & Amarante)', [
      ['pt_opo_kota', 'Porto, Vila Nova de Gaia & Matosinhos', 41.1579, -8.6291, 'pesisir', 'Ribeira Porto (UNESCO)|Baixa|Boavista|Foz do Douro|Vila Nova de Gaia|Matosinhos|Maia|Gondomar'],
      ['pt_opo_interior', 'Póvoa de Varzim, Vila do Conde & Amarante', 41.3804, -8.7609, 'mulus', 'Vila do Conde|Póvoa de Varzim|Santo Tirso|Valongo|Penafiel|Amarante|Marco de Canaveses']
    ]),
    pt_braga: bangun(PU, 'Braga (Braga, Guimarães, Barcelos & Gerês)', [
      ['pt_bra_kota', 'Braga, Guimarães & Barcelos', 41.5454, -8.4265, 'bukit', 'Braga Bom Jesus (UNESCO)|Guimarães Castle (UNESCO)|Vila Nova de Famalicão|Barcelos|Esposende|Fafe|Póvoa de Lanhoso|Gerês']
    ]),
    pt_viana: bangun(PU, 'Viana do Castelo (Valença ↔ Vigo Spanyol & Ponte de Lima)', [
      ['pt_via_kota', 'Viana do Castelo, Ponte de Lima & Valença', 41.6918, -8.8344, 'pesisir', 'Viana do Castelo|Santa Luzia|Caminha|Valença Fortress (↔ Galicia Spanyol)|Monção|Melgaço|Ponte de Lima|Arcos de Valdevez']
    ]),
    pt_vilareal: bangun(PU, 'Vila Real (Lembah Anggur Douro UNESCO & Chaves)', [
      ['pt_vre_kota', 'Vila Real, Peso da Régua & Chaves', 41.3006, -7.7441, 'gunung', 'Vila Real Mateus Palace|Peso da Régua|Pinhão Douro (UNESCO)|Sabrosa|Chaves|Montalegre|Valpaços|Alijó']
    ]),
    pt_braganca: bangun(PU, 'Bragança (Trás-os-Montes & Montesinho)', [
      ['pt_bgc_kota', 'Bragança, Mirandela & Miranda do Douro', 41.8061, -6.7567, 'gunung', 'Bragança Citadel|Montesinho|Mirandela|Macedo de Cavaleiros|Miranda do Douro|Mogadouro|Torre de Moncorvo']
    ]),
    pt_aveiro: bangun(PU, 'Aveiro (Kanal Moliceiros, Costa Nova & Santa Maria da Feira)', [
      ['pt_ave_kota', 'Aveiro, Ílhavo, Ovar & Santa Maria da Feira', 40.6405, -8.6538, 'pesisir', 'Aveiro Canals|Ílhavo Costa Nova|Espinho|Ovar|Santa Maria da Feira|São João da Madeira|Águeda|Oliveira de Azeméis|Anadia']
    ])
  };

  var PT = 'Portugal Tengah & Lisbon (7 Distrik)';
  var PT_TENGAH = {
    pt_viseu: bangun(PT, 'Viseu (Lembah Dão & Lamego)', [
      ['pt_vis_kota', 'Viseu, Lamego & Tondela', 40.6566, -7.9125, 'bukit', 'Viseu Cathedral|Lamego Sanctuary|Mangualde|Tondela|Santa Comba Dão|São Pedro do Sul|Nelas|Moimenta da Beira']
    ]),
    pt_guarda: bangun(PT, 'Guarda (Serra da Estrela & Vilar Formoso ↔ Spanyol)', [
      ['pt_gua_kota', 'Guarda, Seia, Almeida & Vilar Formoso', 40.5373, -7.2658, 'gunung', 'Guarda Cathedral|Serra da Estrela Torre|Seia|Gouveia|Celorico da Beira|Trancoso|Almeida|Vilar Formoso A25 (↔ Spanyol)']
    ]),
    pt_coimbra: bangun(PT, 'Coimbra (Universitas UNESCO & Figueira da Foz)', [
      ['pt_coi_kota', 'Coimbra, Figueira da Foz & Lousã', 40.2033, -8.4103, 'kota', 'University of Coimbra (UNESCO)|Conímbriga|Figueira da Foz|Montemor-o-Velho|Cantanhede|Lousã|Arganil|Penacova']
    ]),
    pt_castelobranco: bangun(PT, 'Castelo Branco (Covilhã, Fundão & Monsanto)', [
      ['pt_cbr_kota', 'Castelo Branco, Covilhã & Idanha-a-Nova', 39.8222, -7.4909, 'bukit', 'Castelo Branco|Covilhã|Belmonte|Fundão|Idanha-a-Nova|Monsanto Stone Village|Sertã|Proença-a-Nova']
    ]),
    pt_leiria: bangun(PT, 'Leiria (Nazaré, Óbidos, Batalha & Alcobaça)', [
      ['pt_lei_kota', 'Leiria, Nazaré, Óbidos & Caldas da Rainha', 39.7436, -8.8071, 'pesisir', 'Leiria Castle|Marinha Grande|Batalha Monastery (UNESCO)|Alcobaça (UNESCO)|Nazaré|Caldas da Rainha|Óbidos|Peniche|Pombal']
    ]),
    pt_santarem: bangun(PT, 'Santarém (Tomar, Fátima & Ribatejo)', [
      ['pt_san_kota', 'Santarém, Tomar, Ourém Fátima & Abrantes', 39.2362, -8.6860, 'tol', 'Santarém|Tomar Convent of Christ (UNESCO)|Ourém|Fátima Sanctuary|Torres Novas|Abrantes|Almourol|Cartaxo|Rio Maior']
    ]),
    pt_lisbon: bangun(PT, 'Lisbon / Lisboa (Ibu Kota · Alfama, Belém, Sintra & Cascais)', [
      ['pt_lis_kota', 'Lisbon Pusat, Belém & Parque das Nações', 38.7223, -9.1393, 'kota', 'Baixa Chiado|Alfama|Torre de Belém (UNESCO)|Central Mosque Lisbon|Parque das Nações|Amadora|Oeiras|Loures|Odivelas'],
      ['pt_lis_sintra', 'Sintra, Cascais, Mafra & Torres Vedras', 38.7980, -9.3880, 'pesisir', 'Sintra Pena Palace (UNESCO)|Cabo da Roca|Cascais|Estoril|Mafra Palace (UNESCO)|Ericeira|Torres Vedras|Vila Franca de Xira']
    ])
  };

  var PS = 'Portugal Selatan & Kepulauan Atlantik (7 Wilayah)';
  var PT_SELATAN = {
    pt_setubal: bangun(PS, 'Setúbal (Almada, Arrábida, Sesimbra & Sines)', [
      ['pt_set_kota', 'Setúbal, Almada, Sesimbra & Sines', 38.5244, -8.8882, 'pesisir', 'Setúbal|Serra da Arrábida|Almada Cristo Rei|Costa da Caparica|Sesimbra|Palmela|Montijo|Troia|Sines Port|Alcácer do Sal']
    ]),
    pt_portalegre: bangun(PS, 'Portalegre (Elvas UNESCO, Marvão & Crato)', [
      ['pt_ptg_kota', 'Portalegre, Elvas & Marvão', 39.2967, -7.4285, 'mulus', 'Portalegre|Elvas Garrison A6 (↔ Badajoz Spanyol)|Marvão|Castelo de Vide|Campo Maior|Ponte de Sor|Estremoz Gateway']
    ]),
    pt_evora: bangun(PS, 'Évora (Kota Tua UNESCO, Estremoz & Monsaraz)', [
      ['pt_evo_kota', 'Évora, Estremoz, Reguengos & Monsaraz', 38.5714, -7.9135, 'mulus', 'Évora Roman Temple (UNESCO)|Arraiolos|Estremoz|Vila Viçosa|Montemor-o-Novo|Reguengos de Monsaraz|Monsaraz|Vendas Novas']
    ]),
    pt_beja: bangun(PS, 'Beja (Alentejo Selatan, Mértola & Odemira)', [
      ['pt_bej_kota', 'Beja, Serpa, Mértola & Vila Nova de Milfontes', 38.0151, -7.8632, 'mulus', 'Beja Castle|Serpa|Moura|Alqueva Lake|Mértola Mosque-Church|Castro Verde|Odemira|Vila Nova de Milfontes']
    ]),
    pt_faro: bangun(PS, 'Faro / Algarve (Faro, Albufeira, Lagos, Tavira & Sagres)', [
      ['pt_far_kota', 'Faro, Loulé, Tavira & Vila Real (Algarve Timur)', 37.0194, -7.9322, 'pesisir', 'Faro Old Town|Olhão|Tavira|Loulé|Vilamoura|Quarteira|Vila Real de Santo António (↔ Spanyol)|Alcoutim'],
      ['pt_far_lagos', 'Albufeira, Portimão, Lagos & Sagres (Algarve Barat)', 37.1028, -8.6730, 'pesisir', 'Albufeira|Silves Castle|Lagoa Benagil Cave|Portimão|Praia da Rocha|Lagos Ponta da Piedade|Sagres|Aljezur']
    ]),
    pt_azores: bangun(PS, 'Azores [Region Otonom] (9 Pulau Vulkanik Atlantik)', [
      ['pt_azo_kota', 'São Miguel, Terceira, Pico & Faial', 37.7412, -25.6756, 'pesisir', 'Ponta Delgada|Sete Cidades|Furnas|Ribeira Grande|Angra do Heroísmo (UNESCO)|Horta Faial|Madalena Pico|Velas São Jorge|Santa Cruz das Flores', 1]
    ]),
    pt_madeira: bangun(PS, 'Madeira [Region Otonom] (Funchal, Santana & Porto Santo)', [
      ['pt_mad_kota', 'Funchal, Câmara de Lobos, Santana & Porto Santo', 32.6669, -16.9241, 'pesisir', 'Funchal Old Town|Monte|Câmara de Lobos|Cabo Girão|Machico|Santana|Pico do Arieiro|Porto Moniz|Vila Baleira Porto Santo', 1]
    ])
  };

  var PENDUDUK_PT = {
    pt_lisbon: 2320000, pt_porto: 1810000, pt_setubal: 880000, pt_braga: 855000,
    pt_aveiro: 705000, pt_faro: 472000, pt_leiria: 465000, pt_santarem: 430000,
    pt_coimbra: 412000, pt_viseu: 355000, pt_madeira: 255000, pt_azores: 240000,
    pt_viana: 232000, pt_vilareal: 186000, pt_castelobranco: 178000, pt_evora: 152000,
    pt_beja: 145000, pt_guarda: 143000, pt_braganca: 122000, pt_portalegre: 105000
  };
  var IBADAH_PT = {
    pt_lis_kota: ['Central Mosque of Lisbon (Mesquita Central de Lisboa)', 'Lisbon Cathedral'],
    pt_lis_sintra: ['Palácio Nacional de Mafra Basilica', 'Sintra Parish Church'],
    pt_opo_kota: ['Mesquita do Porto', 'Porto Cathedral'],
    pt_opo_interior: ['Church of São Gonçalo Amarante'],
    pt_bra_kota: ['Braga Cathedral', 'Bom Jesus do Monte (UNESCO)'],
    pt_via_kota: ['Santa Luzia Sanctuary Viana do Castelo'],
    pt_vre_kota: ['Vila Real Cathedral'],
    pt_bgc_kota: ['Bragança Cathedral'],
    pt_ave_kota: ['Aveiro Cathedral'],
    pt_vis_kota: ['Viseu Cathedral'],
    pt_gua_kota: ['Guarda Cathedral'],
    pt_coi_kota: ['Old Cathedral of Coimbra', 'Coimbra Mosque'],
    pt_cbr_kota: ['St. Michael Cathedral Castelo Branco'],
    pt_lei_kota: ['Batalha Monastery (UNESCO)', 'Alcobaça Monastery'],
    pt_san_kota: ['Sanctuary of Our Lady of Fátima', 'Santarém Cathedral'],
    pt_set_kota: ['Setúbal Cathedral', 'Cristo Rei Almada'],
    pt_ptg_kota: ['Portalegre Cathedral'],
    pt_evo_kota: ['Évora Cathedral (UNESCO)'],
    pt_bej_kota: ['Mértola Historic Mosque-Church', 'Beja Cathedral'],
    pt_far_kota: ['Faro Cathedral', 'Tavira Islamic Centre'],
    pt_far_lagos: ['Igreja de Santo António Lagos'],
    pt_azo_kota: ['Church of São Sebastião Ponta Delgada'],
    pt_mad_kota: ['Funchal Cathedral (Sé)']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_PT, { luarNegeri: true, negara: 'pt', penduduk: PENDUDUK_PT }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('pt_utara', 'Portugal Utara: Porto, Minho & Douro (6 Distrik)', PT_UTARA);
  daftar('pt_tengah', 'Portugal Tengah & Lisbon (7 Distrik)', PT_TENGAH);
  daftar('pt_selatan', 'Alentejo, Algarve & Kepulauan Atlantik (7 Wilayah)', PT_SELATAN);
})(typeof window !== 'undefined' ? window : this);
