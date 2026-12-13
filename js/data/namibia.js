/* namibia.js — Peta Wilayah Republik Namibia LENGKAP 14 Region (Windhoek, Swakopmund–Walvis Bay, Oshakati–Etosha–Katima Mulilo, Keetmanshoop–Sossusvlei–Lüderitz). */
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

  var P_TGH = 'Namibia Tengah & Pesisir Atlantik (Khomas–Erongo–Omaheke ↔ Botswana)';
  var NA_TGH = {
    na_windhoek: bangun(P_TGH, 'Windhoek (Ibu Kota Namibia), Okahandja & Gobabis (↔ Botswana)', [
      ['na_wdh_kota', 'Windhoek, Okahandja, Otjiwarongo & Gobabis (Trans-Kalahari ↔ Botswana)', -22.5609, 17.0658, 'kota', 'Windhoek Pusat (Christuskirche)|Klein Windhoek|Katutura|Bandara Hosea Kutako|Rehoboth|Okahandja|Otjiwarongo|Gobabis|Buitepos Border (↔ Mamuno Botswana)']
    ]),
    na_walvisbay: bangun(P_TGH, 'Walvis Bay, Swakopmund & Skeleton Coast (Erongo)', [
      ['na_wvb_kota', 'Walvis Bay Port, Swakopmund, Dune 7 & Skeleton Coast', -22.9575, 14.5053, 'pesisir', 'Pelabuhan Walvis Bay|Laguna Walvis Bay|Swakopmund|Dune 7 (Gurun Namib)|Henties Bay|Cape Cross|Skeleton Coast NP|Spitzkoppe|Omaruru']
    ])
  };

  var P_US = 'Namibia Utara (Etosha–Zambezi ↔ Angola/Zambia) & Selatan (Sossusvlei–Fish River ↔ Afrika Selatan)';
  var NA_US = {
    na_oshakati: bangun(P_US, 'Oshakati, Etosha NP, Rundu & Katima Mulilo (↔ Angola/Zambia/Botswana)', [
      ['na_ohk_kota', 'Oshakati, Oshikango (↔ Angola), Etosha NP, Rundu & Katima Mulilo', -17.7883, 15.7044, 'mulus', 'Oshakati|Ondangwa|Oshikango Border (↔ Santa Clara Angola)|Taman Nasional Etosha|Tsumeb|Grootfontein|Rundu (Sungai Okavango)|Katima Mulilo (↔ Sesheke Zambia & Ngoma Botswana)|Opuwo (Kaokoland)']
    ]),
    na_luderitz: bangun(P_US, 'Keetmanshoop, Sossusvlei (Namib), Lüderitz & Fish River Canyon (↔ Afrika Selatan)', [
      ['na_lud_kota', 'Keetmanshoop, Sossusvlei–Deadvlei, Lüderitz, Fish River Canyon & Noordoewer', -26.5833, 18.1333, 'tanah', 'Keetmanshoop|Quiver Tree Forest|Sossusvlei & Deadvlei (UNESCO)|Sesriem|Lüderitz|Kolmanskop (Kota Hantu Berlian)|Fish River Canyon|Oranjemund|Noordoewer Border (↔ Vioolsdrif Afrika Selatan)|Ariamsvlei Border (↔ Nakop Afrika Selatan)']
    ])
  };

  var PENDUDUK_NA = { na_windhoek: 820000, na_walvisbay: 260000, na_oshakati: 1620000, na_luderitz: 320000 };
  var IBADAH_NA = { na_wdh_kota: ['Christuskirche Windhoek', 'Windhoek Islamic Centre'] };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_NA, { luarNegeri: true, negara: 'na', penduduk: PENDUDUK_NA }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('na_tengah', P_TGH, NA_TGH);
  daftar('na_utara_selatan', P_US, NA_US);
})(typeof window !== 'undefined' ? window : this);
