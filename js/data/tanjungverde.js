/* tanjungverde.js — Peta Wilayah Republik Tanjung Verde (Cabo Verde) LENGKAP Kepulauan Barlavento & Sotavento (Santiago Praia, São Vicente Mindelo, Sal, Boa Vista, Fogo, Santo Antão). */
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

  var P_CV = 'Kepulauan Tanjung Verde (Sotavento & Barlavento)';
  var CV_DATA = {
    cv_praia: bangun(P_CV, 'Pulau Santiago (Praia), Fogo, Maio & Brava (Sotavento)', [
      ['cv_rai_kota', 'Praia (Ibu Kota), Cidade Velha, Assomada & Pulau Fogo', 14.9330, -23.5133, 'pesisir', 'Plateau Praia|Prainha|Pelabuhan Praia|Cidade Velha (UNESCO)|Assomada|Tarrafal|São Filipe (Pulau Fogo & Gunung Berapi Pico do Fogo)|Vila do Maio|Nova Sintra (Brava)', 1]
    ]),
    cv_mindelo: bangun(P_CV, 'Pulau São Vicente (Mindelo), Santo Antão, Sal & Boa Vista (Barlavento)', [
      ['cv_mnd_kota', 'Mindelo, Porto Novo, Santa Maria (Sal) & Sal Rei (Boa Vista)', 16.8901, -24.9804, 'pesisir', 'Mindelo (São Vicente)|Baía das Gatas|Porto Novo (Santo Antão)|Ribeira Grande|Paul Valley|Espargos & Santa Maria (Pulau Sal)|Sal Rei (Pulau Boa Vista)|Ribeira Brava (São Nicolau)', 1]
    ])
  };

  var PENDUDUK_CV = { cv_praia: 385000, cv_mindelo: 215000 };
  var IBADAH_CV = { cv_rai_kota: ['Pró-Catedral Nossa Senhora da Graça Praia', 'Mesquita de Praia'] };

  var a = ['cv_utama', P_CV, CV_DATA, null, IBADAH_CV, { luarNegeri: true, negara: 'cv', penduduk: PENDUDUK_CV }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
})(typeof window !== 'undefined' ? window : this);
