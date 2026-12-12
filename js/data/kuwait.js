/* kuwait.js — Peta Wilayah Negara Kuwait LENGKAP 6 Kegubernuran (Al Asimah, Hawalli, Al Farwaniyah, Mubarak Al-Kabeer, Al Jahra, Al Ahmadi).
   Menghubungkan Irak (Al-Abdali ↔ Safwan Basra) dan Arab Saudi (Al-Nuwaiseeb ↔ Al-Khafji, Al-Salmi ↔ Al-Raqi). Zona waktu AST (UTC+3). */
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

  var KW_P = 'Negara Kuwait (6 Kegubernuran)';
  var KW_DATA = {
    kw_kuwait: bangun(KW_P, 'Al Asimah / Kuwait City (Ibu Kota)', [
      ['kw_kwi_kota', 'Kuwait City, Kuwait Towers & Souq Al-Mubarakiya', 29.3759, 47.9774, 'kota', 'Kuwait Towers|Grand Mosque of Kuwait|Souq Al-Mubarakiya|Shuwaikh Port|Failaka Island|Sharq|Mirqab|Dasman|Qibla|Kaifan|Khaldiya|Mansouriya|Dasma|Sulaibikhat']
    ]),
    kw_hawalli: bangun(KW_P, 'Kegubernuran Hawalli (Salmiya–Marina)', [
      ['kw_hwl_kota', 'Hawalli, Salmiya & Jabriya', 29.3328, 48.0286, 'kota', 'Salmiya Marina|Scientific Center|Hawalli|Bayan|Salwa|Jabriya|Mishref|Rumaithiya|Shaab|Bidaa|Hitteen|Al-Zahra']
    ]),
    kw_farwaniya: bangun(KW_P, 'Kegubernuran Al Farwaniyah (Bandara KWI)', [
      ['kw_frw_kota', 'Al Farwaniyah, Khaitan & Bandara Internasional Kuwait', 29.2775, 47.9586, 'kota', 'Al Farwaniyah|Kuwait International Airport (KWI)|Khaitan|Jleeb Al-Shuyoukh|Ardiya|Sabah Al-Nasser|Rabiya|Al-Rai (The Avenues)|Andalous|Firdous|Omariya']
    ]),
    kw_mubarak: bangun(KW_P, 'Kegubernuran Mubarak Al-Kabeer', [
      ['kw_mbk_kota', 'Mubarak Al-Kabeer, Sabah Al-Salem & Messila', 29.2122, 48.0606, 'kota', 'Mubarak Al-Kabeer|Sabah Al-Salem|Al-Qurain|Abu Hasaniya|Messila Beach|Funaitees|Al-Adan|Al-Qusour|Abu Fatira|Subhan']
    ]),
    kw_jahra: bangun(KW_P, 'Kegubernuran Al Jahra (Abdali ↔ Irak & Salmi ↔ Saudi)', [
      ['kw_jhr_kota', 'Al Jahra, Pos Al-Abdali & Pos Al-Salmi', 29.3375, 47.6581, 'mulus', 'Al Jahra Red Fort|Mutla Ridge|Al-Abdali Border (↔ Safwan Basra Irak)|Al-Salmi Border (↔ Al-Raqi Arab Saudi)|Bubiyan Island|Saad Al-Abdullah|Sulaibiya|Kabd|Al-Qasr|Taima|Subiya']
    ]),
    kw_ahmadi: bangun(KW_P, 'Kegubernuran Al Ahmadi (Nuwaiseeb ↔ Khafji Saudi)', [
      ['kw_ahm_kota', 'Al Ahmadi, Fahaheel, Mina Al-Ahmadi & Nuwaiseeb', 29.0769, 48.0838, 'pesisir', 'Al Ahmadi|Fahaheel|Mina Al-Ahmadi Port|Al-Wafra|Al-Nuwaiseeb Border (↔ Al-Khafji Arab Saudi)|Mangaf|Mahboula|Fintas|Abu Halifa|Sabah Al-Ahmad City|Khiran']
    ])
  };

  var PENDUDUK_KW = { kw_kuwait: 650000, kw_hawalli: 1020000, kw_farwaniya: 1240000, kw_mubarak: 295000, kw_jahra: 615000, kw_ahmadi: 1080000 };
  var IBADAH_KW = { kw_kwi_kota: ['Grand Mosque of Kuwait', 'Al-Othman Mosque'], kw_hwl_kota: ['Siddiqah Fatimah Mosque Salmiya'] };
  var AKW = ['kw_teluk', 'Kuwait (6 Kegubernuran)', KW_DATA, null, IBADAH_KW, { luarNegeri: true, negara: 'kw', penduduk: PENDUDUK_KW }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, AKW);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(AKW); }
})(typeof window !== 'undefined' ? window : this);
