/* lebanon.js — Peta Wilayah Lebanon LENGKAP 9 Kegubernuran (Beirut, Mount Lebanon, Keserwan-Jbeil, North, Akkar, Baalbek-Hermel, Beqaa, Nabatieh, South).
   Menghubungkan Suriah lewat Masnaa (↔ Damaskus) dan Arida (↔ Tartus). Zona waktu EET (UTC+2). */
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

  var LB_PESISIR = 'Lebanon Pesisir & Tengah (Beirut–Byblos–Tripoli)';
  var DATA_PESISIR = {
    lb_beirut: bangun(LB_PESISIR, 'Kegubernuran Beirut (Ibu Kota)', [
      ['lb_bey_kota', 'Downtown Beirut, Hamra, Ashrafieh & Raouche', 33.8938, 35.5018, 'kota', 'Downtown Beirut (Mohammad Al-Amin Mosque)|Hamra|Raouche Pigeon Rocks|Port of Beirut|Ashrafieh|Gemmayzeh|Mar Mikhael|Verdun|Ain El Mreisseh|Badaro|Tarik El Jdideh|Ras Beirut']
    ]),
    lb_mountlebanon: bangun(LB_PESISIR, 'Mount Lebanon (Baabda–Aley–Chouf–Metn)', [
      ['lb_mlb_kota', 'Baabda, Aley, Broummana, Beit ed-Dine & Chouf', 33.8333, 35.5333, 'gunung', 'Baabda|Aley|Deir el-Qamar|Beiteddine Palace|Shouf Cedar Reserve|Bhamdoun|Broummana|Bikfaya|Dbayeh|Antelias|Damour|Barouk']
    ]),
    lb_keserwan: bangun(LB_PESISIR, 'Keserwan-Jbeil (Jounieh–Byblos)', [
      ['lb_ksr_kota', 'Jounieh, Harissa, Faraya & Byblos (Jbeil UNESCO)', 34.1230, 35.6519, 'pesisir', 'Byblos (Jbeil Old Port)|Jounieh Teleferique|Harissa|Jeita Grotto|Faraya Mzaar|Zouk Mosbeh|Kaslik|Amchit|Ehmej|Laklouk']
    ]),
    lb_north: bangun(LB_PESISIR, 'North Governorate (Tripoli–Batroun–Bsharri)', [
      ['lb_nth_kota', 'Tripoli Mina, Batroun, Ehden & Cedars of God', 34.4367, 35.8497, 'pesisir', 'Tripoli Mansouri Great Mosque|Al-Mina Port|Batroun|Bsharri (Kadisha Valley)|Ehden|Zgharta|Amioun|Chekka|Anfeh|Tannourine|Sir el-Dinnieh']
    ]),
    lb_akkar: bangun(LB_PESISIR, 'Kegubernuran Akkar (Halba–Arida ↔ Tartus Suriah)', [
      ['lb_akk_kota', 'Halba, Qobayat, Bebnine & Pos Arida', 34.5506, 36.0797, 'mulus', 'Halba|Qobayat|Arida Border (↔ Tartus Suriah)|Bebnine|Al-Abdeh|Andaket|Fnideq|Mishmish|Bireh Akkar|Wadi Khaled']
    ])
  };

  var LB_BEKAASEL = 'Lembah Beqaa & Lebanon Selatan (Baalbek–Zahle–Sidon–Tyre)';
  var DATA_BEKAASEL = {
    lb_beqaa: bangun(LB_BEKAASEL, 'Kegubernuran Beqaa (Zahle–Masnaa ↔ Damaskus)', [
      ['lb_beq_kota', 'Zahle, Chtaura, Anjar & Pos Masnaa Border', 33.8467, 35.9020, 'mulus', 'Zahle|Anjar Ruins (UNESCO)|Chtaura|Masnaa Border (↔ Jdeidet Yabous Damaskus)|Bar Elias|Qabb Elias|Joub Jannine|Rashaya|Kefraya|Saghbine']
    ]),
    lb_baalbek: bangun(LB_BEKAASEL, 'Baalbek-Hermel (Kuil Romawi Baalbek)', [
      ['lb_blb_kota', 'Baalbek, Deir El Ahmar & Al-Hermel', 34.0047, 36.2110, 'gunung', 'Baalbek Temple Complex (UNESCO)|Ras Baalbek|Al-Hermel|Deir El Ahmar|Brital|Al-Labweh|Arsal|Al-Qaa|Yammouneh']
    ]),
    lb_south: bangun(LB_BEKAASEL, 'South Governorate (Sidon–Tyre–Jezzine)', [
      ['lb_sth_kota', 'Sidon (Saida), Jezzine & Tyre (Sour)', 33.5630, 35.3689, 'pesisir', 'Sidon Sea Castle|Tyre (Sour UNESCO)|Naqoura|Jezzine|Maghdouche|Sarafand|Qana|Ghazieh|Al-Buss']
    ]),
    lb_nabatieh: bangun(LB_BEKAASEL, 'Kegubernuran Nabatieh (Beaufort Castle)', [
      ['lb_nab_kota', 'Nabatieh, Bint Jbeil, Hasbaya & Marjayoun', 33.3772, 35.4836, 'gunung', 'Nabatieh|Beaufort Castle|Marjayoun|Hasbaya|Bint Jbeil|Khiam|Tebnine|Kfar Roummane|Shebaa']
    ])
  };

  var PENDUDUK_LB = {
    lb_beirut: 435000, lb_mountlebanon: 1550000, lb_keserwan: 345000, lb_north: 810000, lb_akkar: 430000,
    lb_beqaa: 540000, lb_baalbek: 455000, lb_south: 590000, lb_nabatieh: 385000
  };
  var IBADAH_LB = {
    lb_bey_kota: ['Mohammad Al-Amin Mosque Beirut', 'Al-Omari Grand Mosque'],
    lb_nth_kota: ['Mansouri Great Mosque Tripoli']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_LB, { luarNegeri: true, negara: 'lb', penduduk: PENDUDUK_LB }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('lb_pesisir', 'Lebanon Pesisir & Tengah (Beirut–Byblos–Tripoli)', DATA_PESISIR);
  daftar('lb_bekaasel', 'Lembah Beqaa & Selatan (Baalbek–Zahle–Sidon–Tyre)', DATA_BEKAASEL);
})(typeof window !== 'undefined' ? window : this);
