/* ghana.js — Peta Wilayah Republik Ghana LENGKAP 16 Region -> Distrik -> Kota & Desa.
   Menghubungkan koridor pesisir Pantai Gading (Elubo) hingga Togo (Aflao) serta Burkina Faso (Paga). */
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

  var P_PESISIR = 'Pesisir Selatan Ghana (Greater Accra–Cape Coast–Takoradi–Volta)';
  var GH_PESISIR = {
    gh_accra: bangun(P_PESISIR, 'Greater Accra & Eastern (Accra–Tema–Koforidua)', [
      ['gh_acc_kota', 'Accra, Osu, Tema Port & Aburi', 5.6037, -0.1870, 'pesisir', 'Osu (Oxford Street)|Jamestown|Independence Square|Labadi Beach|Airport City (Kotoka)|East Legon|Tema Port|Madina|Koforidua|Akosombo Dam']
    ]),
    gh_takoradi: bangun(P_PESISIR, 'Central & Western (Cape Coast–Elmina–Sekondi-Takoradi)', [
      ['gh_tk_kota', 'Cape Coast, Elmina, Takoradi & Elubo (↔ Pantai Gading)', 4.8976, -1.7603, 'pesisir', 'Cape Coast Castle (UNESCO)|Elmina Castle|Kakum National Park|Winneba|Sekondi-Takoradi|Tarkwa|Axim|Elubo Border (↔ Noé Pantai Gading)']
    ]),
    gh_volta: bangun(P_PESISIR, 'Volta & Oti (Ho–Aflao–Keta ↔ Togo)', [
      ['gh_vl_kota', 'Ho, Hohoe, Keta & Aflao (↔ Lomé Togo)', 6.6008, 0.4713, 'mulus', 'Ho|Hohoe (Wli Waterfalls)|Keta Lagoon|Aflao Border (↔ Lomé Togo)|Sogakope|Dambai']
    ])
  };

  var P_TENGAH_UT = 'Ashanti & Ghana Utara (Kumasi–Sunyani–Tamale–Bolgatanga)';
  var GH_TENGAH_UT = {
    gh_kumasi: bangun(P_TENGAH_UT, 'Ashanti, Bono & Ahafo (Kumasi–Obuasi–Sunyani–Techiman)', [
      ['gh_km_kota', 'Kumasi (Ibu Kota Ashanti), Obuasi & Sunyani', 6.6885, -1.6244, 'kota', 'Kejetia Market Kumasi|Manhyia Palace|Adum|KNUST|Lake Bosomtwe|Obuasi|Sunyani|Techiman|Berekum']
    ]),
    gh_tamale: bangun(P_TENGAH_UT, 'Northern, Savannah, Upper East & Upper West (Tamale–Mole–Paga ↔ Burkina Faso)', [
      ['gh_tm_kota', 'Tamale, Mole, Bolgatanga, Paga & Wa', 9.4008, -0.8393, 'tanah', 'Tamale|Larabanga Mosque|Mole National Park|Damongo|Bolgatanga|Navrongo|Paga Border (↔ Burkina Faso)|Wa|Yendi']
    ])
  };

  var PENDUDUK_GH = {
    gh_accra: 8600000, gh_takoradi: 6900000, gh_volta: 2800000, gh_kumasi: 9500000, gh_tamale: 6200000
  };
  var IBADAH_GH = {
    gh_acc_kota: ['Ghana National Mosque Kanda', 'Holy Trinity Cathedral Accra'],
    gh_tm_kota: ['Larabanga Historic Mosque', 'Tamale Central Mosque'],
    gh_km_kota: ['Kumasi Central Mosque', 'St. Peter\'s Cathedral Kumasi']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_GH, { luarNegeri: true, negara: 'gh', penduduk: PENDUDUK_GH }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('gh_pesisir', P_PESISIR, GH_PESISIR);
  daftar('gh_tengah_ut', P_TENGAH_UT, GH_TENGAH_UT);
})(typeof window !== 'undefined' ? window : this);
