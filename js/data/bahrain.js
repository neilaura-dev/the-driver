/* bahrain.js — Peta Wilayah Kerajaan Bahrain LENGKAP 4 Kegubernuran (Capital, Muharraq, Northern, Southern).
   Terhubung ke Arab Saudi lewat King Fahd Causeway (Al-Jasra ↔ Al-Khobar). Zona waktu AST (UTC+3). */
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

  var BH_P = 'Kerajaan Bahrain (4 Kegubernuran)';
  var BH_DATA = {
    bh_manama: bangun(BH_P, 'Capital Governorate (Manama–Juffair–Seef)', [
      ['bh_cap_kota', 'Bab Al Bahrain, Manama Souq, Juffair & Seef', 26.2285, 50.5860, 'kota', 'Bab Al Bahrain (Manama Souq)|Bahrain Bay|Juffair|Seef District|Adliya|Diplomatic Area|Al-Fateh|Hoora|Gudaibiya|Umm Al-Hassam|Mahooz|Tubli|Sitra|Sanabis', 1]
    ]),
    bh_muharraq: bangun(BH_P, 'Muharraq Governorate (Bandara BAH–Amwaj)', [
      ['bh_muh_kota', 'Muharraq Old Town, Arad, Hidd & Amwaj Islands', 26.2572, 50.6119, 'pesisir', 'Muharraq Souq|Bahrain International Airport|Arad Fort|Amwaj Islands|Diyar Al Muharraq|Khalifa Bin Salman Port|Busaiteen|Hidd|Galali|Samaheej|Al-Dair', 1]
    ]),
    bh_northern: bangun(BH_P, 'Northern Governorate (King Fahd Causeway ↔ Saudi)', [
      ['bh_nth_kota', 'Al-Jasra Causeway Gate, Budaiya, Saar & Hamad Town', 26.1833, 50.4500, 'mulus', 'Al-Jasra Causeway Gate (↔ Khobar Arab Saudi)|Budaiya|Diraz|Saar|Bahrain Fort (Qal\'at al-Bahrain)|Hamad Town|Barbar|Bani Jamra|Janabiya|A\'ali|Buri|Dumistan|Karzakan', 1]
    ]),
    bh_southern: bangun(BH_P, 'Southern Governorate (Riffa–Isa Town–Sakhir)', [
      ['bh_sth_kota', 'Riffa, Isa Town, Awali, Sakhir & Zallaq', 26.1299, 50.5550, 'mulus', 'Riffa Fort|East Riffa|West Riffa|Isa Town|Awali|Sakhir (Bahrain International Circuit)|Tree of Life|Zallaq Beach|Hawar Islands|Askar|Jaww|Durrat Al Bahrain|Al-Dur', 1]
    ])
  };

  var PENDUDUK_BH = { bh_manama: 545000, bh_muharraq: 295000, bh_northern: 410000, bh_southern: 330000 };
  var IBADAH_BH = {
    bh_cap_kota: ['Al-Fateh Grand Mosque Bahrain'],
    bh_nth_kota: ['Khamis Mosque (Masjid Bersejarah)']
  };
  var A_BH = ['bh_bahrain', 'Bahrain (4 Kegubernuran)', BH_DATA, null, IBADAH_BH, { luarNegeri: true, negara: 'bh', penduduk: PENDUDUK_BH }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, A_BH);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(A_BH); }
})(typeof window !== 'undefined' ? window : this);
