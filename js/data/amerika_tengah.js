/* amerika_tengah.js — Peta Wilayah 7/7 Negara Amerika Tengah (Guatemala, Belize, El Salvador, Honduras, Nikaragua, Kosta Rika, Panama) sepanjang Pan-American Highway. */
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

  var ITEMS = [
    ['gt_wilayah', 'Guatemala (Pan-American CA-1 ↔ Meksiko/Belize/El Salvador/Honduras)', 'gt', {
      gt_guatemala: bangun('Guatemala', 'Guatemala City, Antigua, Danau Atitlán, Tikal & Quetzaltenango', [
        ['gt_gua_kota', 'Guatemala City, Antigua, Panajachel, Flores (Tikal) & Tecún Umán', 14.6349, -90.5069, 'bukit', 'Zona 1 & Zona 10 (Guatemala City)|Antigua Guatemala UNESCO|Danau Atitlán (Panajachel)|Quetzaltenango (Xela)|Tecún Umán Border (↔ Tapachula Meksiko)|Flores & Piramida Maya Tikal|Melchor de Mencos (↔ Belize)|Puerto Barrios|Pedro de Alvarado (↔ El Salvador)']
      ])
    }, { gt_guatemala: 17800000 }, { gt_gua_kota: ['Mezquita Aldawa Guatemala', 'Catedral Metropolitana de Guatemala'] }],

    ['bz_wilayah', 'Belize (Belmopan–Belize City–Barrier Reef ↔ Meksiko/Guatemala)', 'bz', {
      bz_belmopan: bangun('Belize', 'Belmopan, Belize City, Ambergris Caye & San Ignacio', [
        ['bz_bze_kota', 'Belmopan, Belize City, San Pedro (Ambergris Caye) & Corozal', 17.2510, -88.7590, 'pesisir', 'Belmopan (Ibu Kota)|Belize City & Pelabuhan|San Pedro (Ambergris Caye)|Caye Caulker & Great Blue Hole|San Ignacio (Cayo)|Benque Viejo Border (↔ Guatemala)|Corozal & Santa Elena Border (↔ Chetumal Meksiko)|Placencia']
      ])
    }, { bz_belmopan: 415000 }, { bz_bze_kota: ['Masjid Al-Falah Belize City', 'St. John\'s Cathedral Belize'] }],

    ['sv_wilayah', 'El Salvador (San Salvador–Pesisir Pasifik ↔ Guatemala/Honduras)', 'sv', {
      sv_sansalvador: bangun('El Salvador', 'San Salvador, Santa Ana, El Tunco & San Miguel', [
        ['sv_sal_kota', 'San Salvador, Santa Tecla, El Tunco, Santa Ana & San Miguel', 13.6929, -89.2182, 'bukit', 'Centro Histórico San Salvador|Zona Rosa & Santa Tecla|Pantai El Tunco (Surf City)|Santa Ana & Gunung Berapi Ilamatepec|Ruta de las Flores|La Hachadura (↔ Guatemala)|San Miguel|El Amatillo Border (↔ Honduras)']
      ])
    }, { sv_sansalvador: 6350000 }, { sv_sal_kota: ['Mezquita Dar-Ibrahim San Salvador', 'Catedral Metropolitana San Salvador'] }],

    ['hn_wilayah', 'Honduras (Tegucigalpa–San Pedro Sula–Roatán ↔ Guatemala/El Salvador/Nikaragua)', 'hn', {
      hn_tegucigalpa: bangun('Honduras', 'Tegucigalpa, San Pedro Sula, Copán Ruins & Pulau Roatán', [
        ['hn_tgu_kota', 'Tegucigalpa, San Pedro Sula, La Ceiba, Roatán & Choluteca', 14.0723, -87.1921, 'bukit', 'Tegucigalpa & Comayagüela|Valle de Ángeles|San Pedro Sula|Puerto Cortés|Reruntuhan Maya Copán|La Ceiba|Pulau Roatán (Bay Islands)|Choluteca & Guasaule Border (↔ Nikaragua)']
      ])
    }, { hn_tegucigalpa: 10600000 }, { hn_tgu_kota: ['Centro Islámico de Honduras', 'Catedral de San Miguel Tegucigalpa'] }],

    ['ni_wilayah', 'Nikaragua (Managua–Granada–León–Danau Nikaragua ↔ Honduras/Kosta Rika)', 'ni', {
      ni_managua: bangun('Nikaragua', 'Managua, Granada, León, Pulau Ometepe & San Juan del Sur', [
        ['ni_mga_kota', 'Managua, Masaya, Granada, León & Peñas Blancas (↔ Kosta Rika)', 12.1150, -86.2362, 'bukit', 'Managua Centro & Puerto Salvador Allende|Gunung Berapi Masaya|Granada Kolonial|León & Katedral UNESCO|Pulau Ometepe (Danau Nikaragua)|San Juan del Sur|Estelí|Peñas Blancas Border (↔ Kosta Rika)']
      ])
    }, { ni_managua: 7050000 }, { ni_mga_kota: ['Asociación Cultural Islámica Managua', 'Catedral de León Nicaragua'] }],

    ['cr_wilayah', 'Kosta Rika (San José–Arenal–Manuel Antonio ↔ Nikaragua/Panama)', 'cr', {
      cr_sanjose: bangun('Kosta Rika', 'San José, Alajuela, Gunung Arenal, Tamarindo & Limón', [
        ['cr_sjo_kota', 'San José, Alajuela, La Fortuna (Arenal), Puntarenas & Paso Canoas', 9.9281, -84.0907, 'hutan', 'San José Centro & Escazú|Alajuela & Bandara SJO|Heredia & Cartago|La Fortuna & Gunung Arenal|Hutan Awan Monteverde|Taman Nasional Manuel Antonio|Tamarindo (Guanacaste)|Puerto Limón|Paso Canoas Border (↔ Panama)']
      ])
    }, { cr_sjo_kota: 5250000 }, { cr_sjo_kota: ['Mezquita de Omar San José', 'Catedral Metropolitana de San José'] }],

    ['pa_wilayah', 'Panama (Panama City–Terusan Panama–Colón ↔ Kosta Rika & Feri Kolombia)', 'pa', {
      pa_panama: bangun('Panama', 'Panama City, Terusan Panama, Colón, David & Bocas del Toro', [
        ['pa_pty_kota', 'Panama City (Casco Viejo), Miraflores Canal, Colón & David', 8.9824, -79.5199, 'pesisir', 'Casco Viejo (Kota Tua UNESCO)|Punta Pacífica & Cinta Costera|Terusan Panama (Miraflores Locks)|Bandara Tocumen|Pelabuhan Colón (↔ Cartagena Kolombia)|Bocas del Toro|Boquete & David (Chiriquí)|Yaviza (Ujung Darién Gap)']
      ])
    }, { pa_panama: 4460000 }, { pa_pty_kota: ['Mezquita Jama Panama City', 'Catedral Basílica Santa María la Antigua'] }]
  ];

  ITEMS.forEach(function (it) {
    var a = [it[0], it[1], it[3], null, it[5] || {}, { luarNegeri: true, negara: it[2], penduduk: it[4] || {} }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  });
})(typeof window !== 'undefined' ? window : this);
