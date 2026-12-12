/* georgia.js — Peta Wilayah Georgia LENGKAP 12 Region (Tbilisi + 9 Mkhare + Adjara + Abkhazia).
   Menghubungkan Azerbaijan (Red Bridge), Armenia (Sadakhlo), Turki (Sarpi/Batumi & Vale), dan Rusia (Kazbegi Georgian Military Highway). Zona waktu GET (UTC+4). */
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

  var GE_TIMUR = 'Georgia Timur & Kaukasus Tengah (Tbilisi–Mtskheta–Kakheti–Kartli)';
  var DATA_TIMUR = {
    ge_tbilisi: bangun(GE_TIMUR, 'Kota Tbilisi (Ibu Kota Georgia)', [
      ['ge_tbs_kota', 'Old Tbilisi, Abanotubani, Vake & Narikala', 41.7151, 44.8271, 'kota', 'Old Tbilisi|Juma Mosque Tbilisi|Narikala Fortress|Rustaveli Avenue|Bridge of Peace|Mtatsminda|Vake|Saburtalo|Sololaki|Avlabari|Didube|Gldani']
    ]),
    ge_mtskheta: bangun(GE_TIMUR, 'Mtskheta-Mtianeti (Kazbegi ↔ Vladikavkaz Rusia)', [
      ['ge_mts_kota', 'Mtskheta, Dusheti, Gudauri & Stepantsminda (Kazbegi)', 42.6594, 44.6433, 'gunung', 'Mtskheta (UNESCO)|Ananuri Fortress|Gudauri Ski Resort|Stepantsminda (Kazbegi)|Dariali Border (↔ Rusia)|Dusheti|Tianeti|Pasanauri|Shatili|Juta']
    ]),
    ge_kvemokartli: bangun(GE_TIMUR, 'Kvemo Kartli (Rustavi–Red Bridge ↔ AZ & Sadakhlo ↔ AM)', [
      ['ge_kvk_kota', 'Rustavi, Marneuli, Bolnisi, Red Bridge & Sadakhlo', 41.5495, 44.9932, 'mulus', 'Rustavi|Marneuli|Red Bridge (↔ Gazakh Azerbaijan)|Sadakhlo (↔ Bagratashen Armenia)|Gardabani|Bolnisi|Dmanisi|Tetritskaro|Tsalka']
    ]),
    ge_kakheti: bangun(GE_TIMUR, 'Kakheti (Telavi–Sighnaghi–Kvareli)', [
      ['ge_kak_kota', 'Telavi, Sighnaghi, Kvareli & Lagodekhi', 41.9198, 45.4731, 'bukit', 'Sighnaghi City of Love|Telavi|Alaverdi|Lagodekhi|Kvareli|Gurjaani|Sagarejo|Akhmeta|Dedoplistskaro|Tsinandali|Tusheti (Omalo)']
    ]),
    ge_shidakartli: bangun(GE_TIMUR, 'Shida Kartli (Gori–Uplistsikhe–Kaspi)', [
      ['ge_shk_kota', 'Gori, Uplistsikhe, Kaspi & Khashuri', 41.9842, 44.1158, 'mulus', 'Gori Fortress|Uplistsikhe Cave Town|Khashuri|Kaspi|Kareli|Surami|Ateni Gorge|Tskhinvali']
    ]),
    ge_samtskhe: bangun(GE_TIMUR, 'Samtskhe-Javakheti (Borjomi–Akhaltsikhe–Vale ↔ Turki)', [
      ['ge_smj_kota', 'Borjomi, Bakuriani, Akhaltsikhe (Rabati) & Vardzia', 41.6390, 42.9826, 'gunung', 'Borjomi Park|Rabati Castle Akhaltsikhe|Vardzia Cave Monastery|Vale Border (↔ Ardahan Turki)|Bakuriani|Akhalkalaki|Ninotsminda|Adigeni|Aspindza|Abastumani']
    ])
  };

  var GE_BARAT = 'Georgia Barat & Laut Hitam (Kutaisi–Batumi–Svaneti–Abkhazia)';
  var DATA_BARAT = {
    ge_imereti: bangun(GE_BARAT, 'Imereti (Kutaisi · Kota Kedua)', [
      ['ge_imr_kota', 'Kutaisi, Tskaltubo, Zestafoni & Chiatura', 42.2679, 42.6946, 'kota', 'Kutaisi|Bagrati Cathedral|Gelati Monastery (UNESCO)|Prometheus Cave|Tskaltubo|Zestafoni|Samtredia|Chiatura|Sachkhere|Terjola|Tkibuli|Vani']
    ]),
    ge_racha: bangun(GE_BARAT, 'Racha-Lechkhumi & Kvemo Svaneti', [
      ['ge_rac_kota', 'Ambrolauri, Oni, Tsageri & Lentekhi', 42.5211, 43.1622, 'gunung', 'Ambrolauri|Oni|Shaori Reservoir|Tsageri|Lentekhi|Nikortsminda|Shovi|Utsera']
    ]),
    ge_samegrelo: bangun(GE_BARAT, 'Samegrelo-Zemo Svaneti (Zugdidi–Poti–Mestia)', [
      ['ge_smg_kota', 'Zugdidi, Poti Black Sea Port, Martvili & Mestia', 42.5088, 41.8709, 'gunung', 'Mestia (Upper Svaneti UNESCO)|Ushguli|Zugdidi Dadiani Palace|Poti Black Sea Port|Senaki|Martvili Canyon|Abasha|Khobi|Tsalenjikha|Anaklia']
    ]),
    ge_guria: bangun(GE_BARAT, 'Guria (Ozurgeti–Ureki–Lanchkhuti)', [
      ['ge_gur_kota', 'Ozurgeti, Ureki, Lanchkhuti & Bakhmaro', 41.9244, 42.0068, 'pesisir', 'Ozurgeti|Ureki Magnetic Sand Beach|Bakhmaro|Lanchkhuti|Chokhatauri|Shekvetili|Gomismta|Grigoleti']
    ]),
    ge_adjara: bangun(GE_BARAT, 'Republik Otonom Adjara (Batumi & Pos Sarpi ↔ Turki)', [
      ['ge_adj_kota', 'Batumi Boulevard, Kobuleti, Khulo & Pos Sarpi', 41.6168, 41.6367, 'pesisir', 'Batumi Boulevard|Orta Jame Mosque Batumi|Batumi Botanical Garden|Sarpi Border (↔ Trabzon Turki)|Kobuleti|Gonio Fortress|Keda|Shuakhevi|Khulo|Makhuntseti']
    ]),
    ge_abkhazia: bangun(GE_BARAT, 'Abkhazia (Sukhumi–Gagra–Pitsunda)', [
      ['ge_abk_kota', 'Sukhumi, Gagra, Pitsunda & Danau Ritsa', 43.0015, 41.0234, 'pesisir', 'Sukhumi|Gagra|Lake Ritsa|New Athos (Novy Afon)|Pitsunda|Gudauta|Ochamchire|Gali|Tkvarcheli']
    ])
  };

  var PENDUDUK_GE = {
    ge_tbilisi: 1240000, ge_mtskheta: 95000, ge_kvemokartli: 440000, ge_kakheti: 310000, ge_shidakartli: 250000, ge_samtskhe: 150000,
    ge_imereti: 465000, ge_racha: 28000, ge_samegrelo: 300000, ge_guria: 105000, ge_adjara: 360000, ge_abkhazia: 245000
  };
  var IBADAH_GE = {
    ge_tbs_kota: ['Juma Mosque Tbilisi'],
    ge_adj_kota: ['Orta Jame Mosque Batumi']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_GE, { luarNegeri: true, negara: 'ge', penduduk: PENDUDUK_GE }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('ge_timur', 'Georgia Timur & Tengah (Tbilisi–Mtskheta–Kakheti)', DATA_TIMUR);
  daftar('ge_barat', 'Georgia Barat & Laut Hitam (Kutaisi–Batumi–Svaneti)', DATA_BARAT);
})(typeof window !== 'undefined' ? window : this);
