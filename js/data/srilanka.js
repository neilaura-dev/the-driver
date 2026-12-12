/* srilanka.js — Peta Wilayah Sri Lanka LENGKAP 9 Provinsi (Western, Central, Southern, Northern, Eastern, North Western, North Central, Uva, Sabaragamuwa).
   Menghubungkan India melalui Feri Selat Palk (Talaimannar ↔ Rameswaram) dan Pelayaran Samudra Hindia (Colombo ↔ Malé Maladewa). Zona waktu IST (UTC+5:30). */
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

  var LK_BARATSEL = 'Sri Lanka Barat, Tengah & Selatan (Colombo–Kandy–Galle)';
  var DATA_BARATSEL = {
    lk_colombo: bangun(LK_BARATSEL, 'Western Province (Colombo–Negombo–Beruwala)', [
      ['lk_cmb_kota', 'Colombo Fort, Pettah, Gampaha, Negombo & Kalutara', 6.9271, 79.8612, 'pesisir', 'Colombo Fort|Galle Face|Pettah Red Mosque|Mount Lavinia|Negombo|Beruwala Masjid Al-Abrar|Colombo Port|Sri Jayawardenepura Kotte|Dehiwala|Moratuwa|Gampaha|Kalutara|Panadura', 1]
    ]),
    lk_central: bangun(LK_BARATSEL, 'Central Province (Kandy–Nuwara Eliya–Dambulla)', [
      ['lk_kdy_kota', 'Kandy, Peradeniya, Matale, Nuwara Eliya & Dambulla', 7.2906, 80.6337, 'gunung', 'Kandy Temple of Tooth|Kandy Lake|Nuwara Eliya Tea Hills|Dambulla Cave|Matale|Peradeniya|Gampola|Hatton|Nawalapitiya|Horton Plains', 1]
    ]),
    lk_southern: bangun(LK_BARATSEL, 'Southern Province (Galle–Matara–Hambantota)', [
      ['lk_gal_kota', 'Galle Dutch Fort, Hikkaduwa, Mirissa, Matara & Hambantota', 6.0535, 80.2210, 'pesisir', 'Galle Dutch Fort (UNESCO)|Unawatuna|Mirissa|Matara|Hambantota Port|Yala|Hikkaduwa|Weligama|Tangalle|Ambalangoda|Tissamaharama', 1]
    ]),
    lk_sabaragamuwa: bangun(LK_BARATSEL, 'Sabaragamuwa Province (Ratnapura–Kegalle)', [
      ['lk_rat_kota', 'Ratnapura (Kota Permata), Balangoda, Adam\'s Peak & Kegalle', 6.6828, 80.3992, 'gunung', 'Ratnapura Gem City|Sinharaja Forest|Adam\'s Peak (Sri Pada)|Kegalle Pinnawala|Balangoda|Embilipitiya|Avissawella|Mawanella|Kitulgala|Warakapola', 1]
    ]),
    lk_uva: bangun(LK_BARATSEL, 'Uva Province (Badulla–Ella–Monaragala)', [
      ['lk_bad_kota', 'Badulla, Ella, Haputale, Bandarawela & Monaragala', 6.9934, 81.0550, 'gunung', 'Ella Nine Arch Bridge|Little Adam\'s Peak|Badulla|Bandarawela|Haputale|Monaragala|Wellawaya|Kataragama|Mahiyanganaya|Welimada', 1]
    ])
  };

  var LK_UTATIM = 'Sri Lanka Utara & Timur (Jaffna–Anuradhapura–Trincomalee)';
  var DATA_UTATIM = {
    lk_northern: bangun(LK_UTATIM, 'Northern Province (Jaffna–Talaimannar ↔ India)', [
      ['lk_jfn_kota', 'Jaffna Fort, Point Pedro, Mannar & Talaimannar Pier', 9.6615, 80.0255, 'pesisir', 'Jaffna Fort|Nallur|Mannar Island|Talaimannar Pier (Feri ↔ Rameswaram India)|Kilinochchi|Vavuniya|Point Pedro|Mullaitivu|Chavakachcheri|Delft Island', 1]
    ]),
    lk_northcentral: bangun(LK_UTATIM, 'North Central Province (Anuradhapura–Polonnaruwa)', [
      ['lk_anu_kota', 'Anuradhapura, Mihintale, Sigiriya & Polonnaruwa', 8.3114, 80.4037, 'mulus', 'Anuradhapura Ancient City|Mihintale|Polonnaruwa|Sigiriya Lion Rock|Kekirawa|Medawachchiya|Habarana|Minneriya|Hingurakgoda|Nochchiyagama', 1]
    ]),
    lk_northwestern: bangun(LK_UTATIM, 'North Western Province (Kurunegala–Puttalam)', [
      ['lk_kur_kota', 'Kurunegala, Kuliyapitiya, Chilaw & Kalpitiya', 7.4863, 80.3623, 'pesisir', 'Kurunegala|Chilaw|Kalpitiya Lagoon|Puttalam|Kuliyapitiya|Wennappuwa|Marawila|Narammala|Wilpattu National Park|Yapahuwa', 1]
    ]),
    lk_eastern: bangun(LK_UTATIM, 'Eastern Province (Trincomalee–Batticaloa–Arugam Bay)', [
      ['lk_trc_kota', 'Trincomalee Port, Batticaloa, Ampara & Arugam Bay', 8.5874, 81.2152, 'pesisir', 'Trincomalee Natural Harbor|Koneswaram|Pasikudah|Batticaloa|Kattankudy|Arugam Bay|Kalmunai|Ampara|Nilaveli|Kinniya|Pottuvil', 1]
    ])
  };

  var PENDUDUK_LK = {
    lk_colombo: 6250000, lk_central: 2810000, lk_southern: 2690000, lk_sabaragamuwa: 2090000, lk_uva: 1410000,
    lk_northern: 1170000, lk_northcentral: 1410000, lk_northwestern: 2590000, lk_eastern: 1780000
  };
  var IBADAH_LK = {
    lk_cmb_kota: ['Jami Ul-Alfar (Red Mosque) Colombo', 'Masjid Al-Abrar Beruwala'],
    lk_kdy_kota: ['Meera Makkam Mosque Kandy'],
    lk_gal_kota: ['Meeran Jumma Mosque Galle Fort']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_LK, { luarNegeri: true, negara: 'lk', penduduk: PENDUDUK_LK }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('lk_baratsel', 'Sri Lanka Barat, Tengah & Selatan (Colombo–Kandy–Galle)', DATA_BARATSEL);
  daftar('lk_utatim', 'Sri Lanka Utara & Timur (Jaffna–Anuradhapura–Trincomalee)', DATA_UTATIM);
})(typeof window !== 'undefined' ? window : this);
