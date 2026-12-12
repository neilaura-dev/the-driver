/* armenia.js — Peta Wilayah Armenia LENGKAP 11 Provinsi (Yerevan + 10 Marz: Kotayk, Ararat, Armavir, Aragatsotn, Shirak, Lori, Tavush, Gegharkunik, Vayots Dzor, Syunik).
   Menghubungkan Iran (Agarak/Meghri ↔ Nordooz) dan Georgia (Bagratashen ↔ Sadakhlo). Zona waktu AMT (UTC+4). */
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

  var AM_UTARA = 'Armenia Tengah & Utara (Yerevan–Shirak–Lori–Tavush)';
  var DATA_UTARA = {
    am_yerevan: bangun(AM_UTARA, 'Kota Yerevan (Ibu Kota · Masjid Biru)', [
      ['am_evn_kota', 'Republic Square, Kentron, Cascade & Blue Mosque', 40.1792, 44.4991, 'kota', 'Republic Square|Cascade Complex|Blue Mosque Yerevan|Matenadaran|Erebuni|Kentron|Arabkir|Ajapnyak|Malatia-Sebastia|Nor Nork|Shengavit|Kanaker-Zeytun']
    ]),
    am_kotayk: bangun(AM_UTARA, 'Marz Kotayk (Garni–Geghard–Tsaghkadzor)', [
      ['am_ktk_kota', 'Hrazdan, Abovyan, Charentsavan, Garni & Geghard', 40.4975, 44.7662, 'gunung', 'Garni Temple|Geghard Monastery (UNESCO)|Tsaghkadzor|Hrazdan|Abovyan|Charentsavan|Yeghvard|Byureghavan|Nor Hachn|Arzni']
    ]),
    am_armavir: bangun(AM_UTARA, 'Marz Armavir (Etchmiadzin)', [
      ['am_arm_kota', 'Vagharshapat (Etchmiadzin), Metsamor & Armavir', 40.1656, 44.2946, 'mulus', 'Etchmiadzin (Vagharshapat)|Zvartnots Ruins|Sardarapat|Armavir|Metsamor|Baghramyan|Parakar|Aknalich']
    ]),
    am_aragatsotn: bangun(AM_UTARA, 'Marz Aragatsotn (Gunung Aragats)', [
      ['am_arg_kota', 'Ashtarak, Aparan, Talin & Gunung Aragats', 40.2991, 44.3620, 'gunung', 'Ashtarak|Amberd Fortress|Mount Aragats|Aparan|Talin|Byurakan Observatory|Oshakan|Saghmosavank|Kari Lake']
    ]),
    am_shirak: bangun(AM_UTARA, 'Marz Shirak (Gyumri · Kota Kedua)', [
      ['am_shr_kota', 'Gyumri, Artik, Maralik & Marmashen', 40.7894, 43.8475, 'gunung', 'Gyumri Kumayri Historic District|Black Fortress|Artik|Maralik|Akhuryan|Amasia|Ashotsk|Marmashen|Lake Arpi']
    ]),
    am_lori: bangun(AM_UTARA, 'Marz Lori (Vanadzor–Alaverdi–Stepanavan)', [
      ['am_lor_kota', 'Vanadzor, Alaverdi (Haghpat), Spitak & Stepanavan', 40.8128, 44.4883, 'gunung', 'Vanadzor|Haghpat & Sanahin (UNESCO)|Alaverdi|Stepanavan|Spitak|Tashir|Tumanyan|Odzun|Akhtala|Dsegh']
    ]),
    am_tavush: bangun(AM_UTARA, 'Marz Tavush (Dilijan–Bagratashen ↔ Georgia)', [
      ['am_tav_kota', 'Ijevan, Dilijan, Berd, Noyemberyan & Pos Bagratashen', 40.8758, 45.1475, 'gunung', 'Dilijan National Park|Ijevan|Bagratashen Border (↔ Sadakhlo Georgia)|Noyemberyan|Berd|Haghartsin|Goshavank|Parz Lake|Yenokavan']
    ])
  };

  var AM_SELATAN = 'Armenia Timur & Selatan (Sevan–Ararat–Syunik–Meghri)';
  var DATA_SELATAN = {
    am_gegharkunik: bangun(AM_SELATAN, 'Marz Gegharkunik (Danau Sevan)', [
      ['am_geg_kota', 'Gavar, Sevan, Martuni, Chambarak & Vardenis', 40.5550, 44.9500, 'gunung', 'Lake Sevan|Sevanavank|Noratus|Vardenis|Gavar|Martuni|Chambarak|Tsovagyugh|Hayravank|Sotk']
    ]),
    am_ararat: bangun(AM_SELATAN, 'Marz Ararat (Khor Virap–Artashat)', [
      ['am_ara_kota', 'Artashat, Masis, Vedi, Ararat & Khor Virap', 39.9539, 44.5444, 'mulus', 'Khor Virap (View Gunung Ararat)|Artashat|Masis|Vedi|Ararat Town|Dvin Ruins|Khosrov Forest|Urtsadzor']
    ]),
    am_vayotsdzor: bangun(AM_SELATAN, 'Marz Vayots Dzor (Areni–Jermuk)', [
      ['am_vdz_kota', 'Yeghegnadzor, Vayk, Areni & Jermuk', 39.7639, 45.3333, 'gunung', 'Noravank Gorge|Areni|Jermuk Waterfall|Yeghegnadzor|Vayk|Shatin|Yeghegis|Smbataberd|Gndevank']
    ]),
    am_syunik: bangun(AM_SELATAN, 'Marz Syunik (Goris–Kapan–Meghri ↔ Tabriz Iran)', [
      ['am_syn_kota', 'Goris, Tatev, Sisian, Kapan & Pos Agarak/Meghri', 38.9029, 46.2446, 'gunung', 'Tatev Wings Cable Car|Goris|Kapan|Agarak–Meghri Border (↔ Nordooz Tabriz Iran)|Sisian|Kajaran|Khndzoresk|Karahunj (Zorats Karer)|Shaki Waterfall']
    ])
  };

  var PENDUDUK_AM = {
    am_yerevan: 1105000, am_kotayk: 255000, am_armavir: 265000, am_aragatsotn: 128000, am_shirak: 235000, am_lori: 220000, am_tavush: 120000,
    am_gegharkunik: 228000, am_ararat: 258000, am_vayotsdzor: 49000, am_syunik: 138000
  };
  var IBADAH_AM = { am_evn_kota: ['Blue Mosque Yerevan'] };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_AM, { luarNegeri: true, negara: 'am', penduduk: PENDUDUK_AM }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('am_utara', 'Armenia Tengah & Utara (Yerevan–Gyumri–Dilijan)', DATA_UTARA);
  daftar('am_selatan', 'Armenia Timur & Selatan (Sevan–Syunik–Meghri)', DATA_SELATAN);
})(typeof window !== 'undefined' ? window : this);
