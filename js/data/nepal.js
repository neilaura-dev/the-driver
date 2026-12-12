/* nepal.js — Peta Wilayah Nepal LENGKAP 7 Provinsi (Koshi, Madhesh, Bagmati, Gandaki, Lumbini, Karnali, Sudurpashchim) -> Kota/Distrik -> Desa/Ward.
   Menghubungkan India melalui Birgunj (↔ Bihar), Kakarbhitta (↔ West Bengal), dan Sunauli (↔ Uttar Pradesh). Zona waktu NPT (UTC+5:45). */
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

  var NP_TIMUR = 'Nepal Timur & Tengah (Koshi–Madhesh–Bagmati/Kathmandu)';
  var DATA_TIMUR = {
    np_koshi: bangun(NP_TIMUR, 'Provinsi Koshi (Biratnagar–Kakarbhitta–Everest)', [
      ['np_kos_kota', 'Biratnagar, Itahari, Dharan, Ilam & Pos Kakarbhitta', 26.4525, 87.2718, 'gunung', 'Biratnagar|Kakarbhitta Border (↔ Panitanki West Bengal India)|Dharan|Ilam Tea Gardens|Namche Bazaar (Everest Base)|Itahari|Damak|Birtamod|Lukla|Dhankuta|Taplejung']
    ]),
    np_madhesh: bangun(NP_TIMUR, 'Provinsi Madhesh (Birgunj–Janakpur ↔ Bihar India)', [
      ['np_mad_kota', 'Birgunj ICP, Janakpur, Rajbiraj & Kalaiya', 27.0104, 84.8774, 'mulus', 'Birgunj ICP (↔ Raxaul Bihar India)|Janakpur Janaki Mandir|Simara|Lahan|Rajbiraj|Kalaiya|Gaur|Jaleshwar|Malangwa|Bardibas']
    ]),
    np_kathmandu: bangun(NP_TIMUR, 'Provinsi Bagmati (Lembah Kathmandu–Chitwan)', [
      ['np_ktm_kota', 'Kathmandu, Lalitpur (Patan), Bhaktapur, Hetauda & Chitwan', 27.7172, 85.3240, 'gunung', 'Thamel Kathmandu|Durbar Square|Jama Masjid Kathmandu|Patan Lalitpur|Bhaktapur|Nagarkot|Chitwan National Park (Bharatpur)|Hetauda|Dhulikhel|Banepa|Langtang (Rasuwa)|Kodari']
    ])
  };

  var NP_BARAT = 'Nepal Barat & Himalaya (Gandaki–Lumbini–Karnali–Sudurpashchim)';
  var DATA_BARAT = {
    np_gandaki: bangun(NP_BARAT, 'Provinsi Gandaki (Pokhara–Annapurna–Mustang)', [
      ['np_gnd_kota', 'Pokhara Lakeside, Gorkha, Baglung & Jomsom', 28.2096, 83.9856, 'gunung', 'Pokhara Lakeside|Phewa Lake|Sarangkot|Annapurna Base|Gorkha|Jomsom Mustang|Lo Manthang|Manang|Bandipur|Damauli|Baglung|Beni']
    ]),
    np_lumbini: bangun(NP_BARAT, 'Provinsi Lumbini (Lumbini–Butwal–Sunauli ↔ UP India)', [
      ['np_lum_kota', 'Lumbini, Butwal, Siddharthanagar, Tansen & Nepalgunj', 27.4698, 83.2757, 'mulus', 'Lumbini Maya Devi (UNESCO)|Sunauli Border (↔ Uttar Pradesh India)|Butwal|Tansen Palpa|Nepalgunj|Siddharthanagar (Bhairahawa)|Ghorahi|Tulsipur|Kapilvastu|Bardiya National Park|Gulariya']
    ]),
    np_karnali: bangun(NP_BARAT, 'Provinsi Karnali (Birendranagar–Danau Rara)', [
      ['np_krn_kota', 'Birendranagar (Surkhet), Jumla, Simikot & Rara Lake', 28.6000, 81.6333, 'gunung', 'Birendranagar Surkhet|Rara Lake|Jumla|Dolpa (Shey Phoksundo)|Simikot (Humla)|Dailekh|Musikot|Salyan|Jajarkot|Manma']
    ]),
    np_sudurpashchim: bangun(NP_BARAT, 'Provinsi Sudurpashchim (Dhangadhi–Mahendranagar)', [
      ['np_sud_kota', 'Dhangadhi, Mahendranagar, Dipayal & Shuklaphanta', 28.7014, 80.5898, 'mulus', 'Dhangadhi|Mahendranagar (Banbasa ↔ Uttarakhand India)|Dadeldhura|Shuklaphanta|Tikapur|Dipayal Silgadhi|Baitadi|Darchula|Chainpur (Bajhang)|Martadi']
    ])
  };

  var PENDUDUK_NP = {
    np_koshi: 4970000, np_madhesh: 6120000, np_kathmandu: 6110000,
    np_gandaki: 2480000, np_lumbini: 5120000, np_karnali: 1690000, np_sudurpashchim: 2710000
  };
  var IBADAH_NP = {
    np_ktm_kota: ['Jama Masjid Kathmandu', 'Kashmiri Takiya Mosque'],
    np_mad_kota: ['Birgunj Jama Masjid']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_NP, { luarNegeri: true, negara: 'np', penduduk: PENDUDUK_NP }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('np_timur', 'Nepal Timur & Tengah (Koshi–Madhesh–Kathmandu)', DATA_TIMUR);
  daftar('np_barat', 'Nepal Barat & Himalaya (Pokhara–Lumbini–Karnali)', DATA_BARAT);
})(typeof window !== 'undefined' ? window : this);
