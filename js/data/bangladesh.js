/* bangladesh.js — Peta Wilayah Bangladesh rinci per Division -> Zila/Upazila -> Union/Pourashava/Gram.
   Menghubungkan koridor darat dari Myanmar (Teknaf–Maungdaw) ke India (Benapole–Petrapole, Tamabil–Dawki, Banglabandha–Siliguri). */
(function (g) {
  function bangun(prov, nama, list) {
    return {
      prov: prov, nama: nama, kota: list[0][1], lat: list[0][2], lon: list[0][3],
      kec: list.map(function (r) {
        return { id: r[0], nama: r[1], lat: r[2], lon: r[3], medan: r[4], desa: r[5].split('|'), pulau: r[6] || 0 };
      })
    };
  }

  var CT = 'Bangladesh Tengah & Timur';
  var BD_TIMUR = {
    bd_dhaka: bangun(CT, 'Dhaka Division (Ibu Kota)', [
      ['bd_dhk_kota', 'Dhaka Metropolitan (Motijheel, Gulshan & Old Dhaka)', 23.8103, 90.4125, 'kota', 'Motijheel|Gulshan|Banani|Dhanmondi|Uttara|Mirpur|Old Dhaka (Lalbagh)|Mohammadpur|Badda|Tejgaon|Jatrabari|Keraniganj'],
      ['bd_dhk_gazipur', 'Gazipur, Savar, Tangail & Kishoreganj', 23.9999, 90.4203, 'kota', 'Tongi|Gazipur Sadar|Savar|Ashulia|Tangail|Elenga (Jamuna Approach)|Manikganj|Kishoreganj|Kaliakair|Sreepur|Dhamrai'],
      ['bd_dhk_narayanganj', 'Narayanganj, Munshiganj, Faridpur & Jembatan Padma', 23.6238, 90.5000, 'kota', 'Narayanganj|Sonargaon|Munshiganj|Mawa (Padma Bridge North)|Narsingdi|Faridpur|Madaripur|Gopalganj|Shariatpur|Rajbari']
    ]),
    bd_chattogram: bangun(CT, 'Chattogram Division (Teknaf–Cumilla)', [
      ['bd_ctg_kota', 'Chattogram City, Sitakunda, Raozan & Mirsharai', 22.3569, 91.7832, 'kota', 'Agrabad|Patenga|Chattogram Port|Sitakunda|Mirsharai|Anwara|Patiya|Hathazari|Raozan|Boalkhali|Sandwip Island'],
      ['bd_ctg_cumilla', 'Cumilla, Feni, Brahmanbaria, Chandpur & Noakhali', 23.4607, 91.1809, 'mulus', 'Cumilla Sadar|Daudkandi|Akhaura (Border)|Brahmanbaria|Feni|Noakhali (Maijdee)|Chandpur|Lakshmipur|Laksam|Chauddagram'],
      ['bd_ctg_coxs', 'Cox\'s Bazar, Maheshkhali & Teknaf (Pos Maungdaw MM)', 21.4272, 92.0058, 'pesisir', 'Cox\'s Bazar|Inani|Ramu|Chakaria|Ukhiya|Teknaf Land Port (Naf River)|Shah Porir Dwip|St. Martin\'s Island|Maheshkhali|Kutubdia'],
      ['bd_ctg_bandarban', 'Chattogram Hill Tracts (Rangamati–Bandarban–Khagrachhari)', 22.6533, 92.1789, 'gunung', 'Rangamati|Kaptai Lake|Bandarban|Nilgiri|Khagrachhari|Sajek Valley|Thanchi|Lama|Ruma|Matiranga']
    ]),
    bd_sylhet: bangun(CT, 'Sylhet Division (Tamabil — Pos Dawki IN)', [
      ['bd_syl_kota', 'Sylhet Sadar, Sunamganj, Jaflong & Tamabil Gate', 24.8949, 91.8687, 'mulus', 'Sylhet Sadar|Zindabazar|Jaflong|Tamabil Land Port (Meghalaya Gate)|Gowainghat|Sunamganj|Tanguar Haor|Beanibazar|Golapganj|Chhatak'],
      ['bd_syl_moulvibazar', 'Sreemangal, Moulvibazar & Habiganj', 24.3065, 91.7296, 'perbukitan', 'Sreemangal (Tea Capital)|Lawachara|Moulvibazar|Kulaura|Habiganj|Madhabkunda|Kamalganj|Barlekha|Shaistaganj|Bahubal']
    ]),
    bd_mymensingh: bangun(CT, 'Mymensingh Division', [
      ['bd_mym_kota', 'Mymensingh Sadar, Trishal, Fulbaria & Bhaluka', 24.7471, 90.4203, 'mulus', 'Mymensingh Sadar|Trishal|Bhaluka|Muktagacha|Gafargaon|Fulbaria|Haluaghat|Ishwarganj|Gauripur'],
      ['bd_mym_jamalpur', 'Jamalpur, Sherpur & Netrokona', 24.9375, 89.9378, 'mulus', 'Jamalpur Sadar|Dewanganj|Sherpur|Nakla|Netrokona|Birishiri (Durgapur)|Sarishabari|Madarganj|Kendua|Mohanganj']
    ]),
    bd_barishal: bangun(CT, 'Barishal Division (Jembatan Padma Selatan)', [
      ['bd_brs_kota', 'Barishal Sadar, Bakerganj, Jhalokati & Pirojpur', 22.7010, 90.3535, 'pesisir', 'Barishal Sadar|Gournadi|Jhalokati|Pirojpur|Swarupkati|Bakerganj|Babuganj|Banaripara|Mathbaria'],
      ['bd_brs_patuakhali', 'Patuakhali, Kuakata, Barguna & Bhola', 22.3596, 90.3296, 'pesisir', 'Patuakhali|Payra Port|Kuakata Sea Beach|Barguna|Bhola Island|Char Fasson|Kalapara|Amtali|Lalmohan']
    ])
  };

  var BR = 'Bangladesh Barat & Utara (Gerbang India)';
  var BD_BARAT = {
    bd_khulna: bangun(BR, 'Khulna Division (Benapole–Jashore)', [
      ['bd_khl_benapole', 'Benapole & Jashore (Pos Petrapole IN)', 23.0419, 88.8961, 'mulus', 'Benapole Land Port (AH1)|Sharsha|Jhikargacha|Jashore Sadar|Magura|Narail|Abhaynagar|Keshabpur|Manirampur'],
      ['bd_khl_khulna', 'Khulna, Bagerhat, Satkhira & Mongla (Sundarbans)', 22.8456, 89.5403, 'pesisir', 'Khulna Sadar|Daulatpur|Bagerhat (Sixty Dome)|Mongla Port|Satkhira|Bhomra Land Port|Paikgachha|Dumuria|Shyamnagar'],
      ['bd_khl_kushtia', 'Kushtia, Jhenaidah, Meherpur & Chuadanga', 23.9013, 89.1205, 'mulus', 'Kushtia Sadar|Lalon Akhra|Jhenaidah|Chuadanga|Darshana (Gede Border)|Meherpur|Mujibnagar|Kumarkhali|Kaliganj']
    ]),
    bd_rajshahi: bangun(BR, 'Rajshahi Division (Jamuna Bridge)', [
      ['bd_rjs_kota', 'Rajshahi, Natore, Chapainawabganj & Pabna', 24.3745, 88.6042, 'mulus', 'Rajshahi Sadar|Padma Riverbank|Natore|Ishwardi|Pabna|Chapainawabganj (Sonamasjid)|Puthia|Bera|Shibganj'],
      ['bd_rjs_bogura', 'Bogura, Sirajganj (Jamuna Bridge) & Naogaon', 24.8481, 89.3730, 'mulus', 'Bogura Sadar|Mahasthangarh|Sirajganj (Bangabandhu Bridge)|Sherpur Bogura|Naogaon (Paharpur UNESCO)|Joypurhat|Shahjadpur|Ullahpara|Santahar']
    ]),
    bd_rangpur: bangun(BR, 'Rangpur Division (Banglabandha–Siliguri)', [
      ['bd_rng_kota', 'Rangpur, Kurigram, Panchagarh & Banglabandha (AH2)', 25.7439, 89.2752, 'mulus', 'Rangpur Sadar|Saidpur|Kurigram|Lalmonirhat|Burimari Land Port|Panchagarh|Tetulia|Banglabandha (Pos Phulbari Siliguri)|Gaibandha|Chilmari'],
      ['bd_rng_dinajpur', 'Dinajpur, Hili, Nilphamari & Thakurgaon', 25.6279, 88.6332, 'mulus', 'Dinajpur Sadar|Kantajew Temple|Hili Land Port|Thakurgaon|Nilphamari|Parbatipur|Birganj|Setabganj|Domar']
    ])
  };

  var PENDUDUK_BD = {
    bd_dhaka: 44200000, bd_chattogram: 33200000, bd_sylhet: 11000000, bd_mymensingh: 12200000,
    bd_barishal: 9100000, bd_khulna: 17400000, bd_rajshahi: 20300000, bd_rangpur: 17600000
  };

  var IBADAH_BD = {
    bd_dhk_kota: ['Baitul Mukarram National Mosque', 'Star Mosque (Tara Masjid)', 'Dhakeshwari Temple'],
    bd_ctg_kota: ['Anderkilla Shahi Jame Mosque', 'Chandanpura Mosque'],
    bd_khl_khulna: ['Sixty Dome Mosque (Shat Gombuj Masjid Bagerhat)'],
    bd_syl_kota: ['Hazrat Shahjalal Mazar Sharif', 'Shahi Eidgah Sylhet']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_BD, { luarNegeri: true, negara: 'bd', penduduk: PENDUDUK_BD }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('bd_timur', 'Bangladesh Tengah & Timur', BD_TIMUR);
  daftar('bd_barat', 'Bangladesh Barat & Utara', BD_BARAT);
})(typeof window !== 'undefined' ? window : this);
