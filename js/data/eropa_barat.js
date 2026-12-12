/* eropa_barat.js — Peta Wilayah Mikronegara & Kadipaten Eropa Barat (Luksemburg, Monako, Andorra) lengkap hingga kanton/paroki/distrik & desa. */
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

  /* (nl, be, fr, es, pt, gb, ie dipisah ke file negara masing-masing) */

  var LU_DATA = {
    lu_luksemburg: bangun('Luksemburg (12 Kanton)', 'Luxembourg City, Esch-sur-Alzette, Echternach & Vianden', [
      ['lu_lux_kota', 'Luxembourg City & Kanton Tengah–Selatan', 49.6116, 6.1319, 'kota', 'Ville Haute|Grund|Kirchberg|Findel Airport|Esch-sur-Alzette|Differdange|Dudelange|Bettembourg|Mersch|Capellen'],
      ['lu_lux_nord', 'Oesling & Lembah Moselle (Diekirch, Vianden, Clervaux & Echternach)', 49.8675, 6.1558, 'bukit', 'Ettelbruck|Diekirch|Vianden Castle|Clervaux|Wiltz|Redange|Echternach|Grevenmacher|Remich|Schengen (↔ DE/FR)']
    ])
  };
  var A_LU = ['lu_luksemburg', 'Luksemburg', LU_DATA, null, { lu_lux_kota: ['Centre Culturel Islamique Mamer', 'Notre-Dame Cathedral Luxembourg'] }, { luarNegeri: true, negara: 'lu', penduduk: { lu_luksemburg: 672000 } }];

  var MC_DATA = {
    mc_monako: bangun('Kepangeranan Monako (Quartiers)', 'Monte Carlo, Monaco-Ville, La Condamine & Fontvieille', [
      ['mc_mcm_kota', 'Monte Carlo, Monaco-Ville, La Condamine & Fontvieille', 43.7384, 7.4246, 'kota', 'Monte Carlo Casino|Port Hercule (F1 Circuit)|Monaco-Ville Rock|La Condamine|Fontvieille|Larvotto Beach|Moneghetti|Saint-Roman|Jardin Exotique']
    ])
  };
  var A_MC = ['mc_monako', 'Monako', MC_DATA, null, {}, { luarNegeri: true, negara: 'mc', penduduk: { mc_monako: 39000 } }];

  var AD_DATA = {
    ad_andorra: bangun('Andorra (7/7 Paroki Pirenia)', 'Andorra la Vella, Escaldes, Encamp, La Massana & Ordino', [
      ['ad_and_kota', 'Andorra la Vella, Escaldes, Sant Julià & Encamp', 42.5063, 1.5218, 'gunung', 'Andorra la Vella|Santa Coloma|Escaldes-Engordany|Sant Julià de Lòria (↔ Spanyol)|Encamp|Pas de la Casa (↔ Prancis)|Canillo|Soldeu|La Massana|Ordino']
    ])
  };
  var A_AD = ['ad_andorra', 'Andorra', AD_DATA, null, {}, { luarNegeri: true, negara: 'ad', penduduk: { ad_andorra: 85000 } }];

  [A_LU, A_MC, A_AD].forEach(function (a) {
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  });
})(typeof window !== 'undefined' ? window : this);
