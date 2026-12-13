/* mozambik.js — Peta Wilayah Republik Mozambik LENGKAP 11 Provinsi (Maputo, Inhambane, Beira/Sofala, Tete, Nampula/Ilha de Moçambique, Pemba/Cabo Delgado). */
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

  var P_SEL = 'Mozambik Selatan (Maputo–Xai-Xai–Inhambane–Bazaruto ↔ Afsel/Eswatini)';
  var MZ_SEL = {
    mz_maputo: bangun(P_SEL, 'Maputo (Ibu Kota Mozambik), Matola, Xai-Xai & Inhambane', [
      ['mz_mpm_kota', 'Maputo, Matola, Ressano Garcia (↔ Afsel), Xai-Xai & Vilankulo', -25.9692, 32.5732, 'pesisir', 'Baixa Maputo (Stasiun Kereta Maputo)|Polana|Jembatan Maputo–Katembe|Matola|Ressano Garcia (↔ Komatipoort Afsel)|Namaacha (↔ Eswatini)|Xai-Xai|Inhambane (Tofo Beach)|Vilankulo (Kepulauan Bazaruto)']
    ])
  };

  var P_TGH_UT = 'Mozambik Tengah & Utara (Beira–Chimoio–Tete–Nampula–Ilha de Moçambique–Pemba)';
  var MZ_TGH_UT = {
    mz_beira: bangun(P_TGH_UT, 'Sofala (Beira), Manica (Chimoio ↔ Zimbabwe) & Tete (↔ Malawi/Zambia)', [
      ['mz_bei_kota', 'Beira Port, Gorongosa, Chimoio & Tete', -19.8436, 34.8389, 'pesisir', 'Pelabuhan Beira|Macuti Beach|Taman Nasional Gorongosa|Chimoio|Machipanda (↔ Mutare Zimbabwe)|Tete (Jembatan Sungai Zambezi)|Zóbuè (↔ Malawi)|Quelimane']
    ]),
    mz_nampula: bangun(P_TGH_UT, 'Nampula, Nacala, Ilha de Moçambique, Pemba & Lichinga (↔ Tanzania)', [
      ['mz_apl_kota', 'Nampula, Nacala Port, Ilha de Moçambique & Pemba', -15.1165, 39.2666, 'pesisir', 'Nampula|Nacala Deep-Sea Port|Ilha de Moçambique (UNESCO ↔ Mahajanga Madagaskar)|Pemba|Kepulauan Quirimbas|Mocímboa da Praia|Lichinga (Danau Niassa)|Negomano (↔ Mtwara Tanzania)']
    ])
  };

  var PENDUDUK_MZ = { mz_maputo: 8600000, mz_beira: 12800000, mz_nampula: 13400000 };
  var IBADAH_MZ = {
    mz_mpm_kota: ['Cathedral of Our Lady of the Immaculate Conception Maputo', 'Mesquita Central de Maputo'],
    mz_apl_kota: ['Mesquita da Ilha de Moçambique']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_MZ, { luarNegeri: true, negara: 'mz', penduduk: PENDUDUK_MZ }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('mz_selatan', P_SEL, MZ_SEL);
  daftar('mz_tengah_ut', P_TGH_UT, MZ_TGH_UT);
})(typeof window !== 'undefined' ? window : this);
