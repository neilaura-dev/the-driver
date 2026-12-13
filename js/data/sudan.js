/* sudan.js — Peta Wilayah Republik Sudan LENGKAP 18 Negara Bagian -> Kota/Lokalitas -> Distrik & Desa.
   Menghubungkan gerbang Mesir (Wadi Halfa ↔ Abu Simbel), Port Sudan (Laut Merah ↔ Jeddah),
   Pertemuan Nil Biru & Nil Putih di Khartoum–Omdurman, Gezira, Kordofan hingga Darfur. */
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

  var P_KHARTOUM = 'Khartoum Raya & Lembah Nil Tengah (Khartoum–Omdurman–Wad Madani)';
  var SD_KHARTOUM = {
    sd_khartoum: bangun(P_KHARTOUM, 'Khartoum, Omdurman & Khartoum North / Bahri (Ibu Kota Sudan)', [
      ['sd_krt_kota', 'Khartoum, Al-Mogran (Pertemuan Nil) & Bahri', 15.5007, 32.5599, 'kota', 'Al-Mogran (Pertemuan Nil Biru & Nil Putih)|Pulau Tuti|Al-Amarat|Al-Riyadh Khartoum|Khartoum Bahri|Shambat|Bandara Khartoum'],
      ['sd_krt_omdurman', 'Omdurman, Karari & Jebel Aulia', 15.6445, 32.4777, 'kota', 'Souq Omdurman|Al-Mahdi Tomb|Al-Mawrada|Karari|Umbadda|Jebel Aulia']
    ]),
    sd_gezira: bangun(P_KHARTOUM, 'Al-Jazirah (Wad Madani), Nil Putih, Sennar & Nil Biru', [
      ['sd_gz_madani', 'Wad Madani, Al-Managil & Kosti', 14.4012, 33.5199, 'mulus', 'Wad Madani|Al-Hasaheisa|Rufaa|Al-Managil|Kosti (Nil Putih)|Rabak|Ed Dueim'],
      ['sd_gz_sennar', 'Sennar, Singa & Ad-Damazin (Nil Biru)', 13.5691, 33.5672, 'mulus', 'Sennar|Singa|Dinder National Park|Ad-Damazin|Er Roseires|Kurmuk (↔ Ethiopia)']
    ])
  };

  var P_UTARA_TIMUR = 'Sudan Utara & Laut Merah (Wadi Halfa–Dongola–Atbara–Port Sudan–Kassala)';
  var SD_UTARA_TIMUR = {
    sd_utara: bangun(P_UTARA_TIMUR, 'Northern State & River Nile (Wadi Halfa–Dongola–Meroë–Atbara)', [
      ['sd_ut_dongola', 'Dongola, Karima (Jebel Barkal) & Wadi Halfa (↔ Mesir)', 19.1698, 30.4749, 'tanah', 'Wadi Halfa (↔ Arqeen/Abu Simbel Mesir)|Abri|Dongola|Karima (Jebel Barkal UNESCO)|Merowe Dam|Al-Dabbah'],
      ['sd_ut_atbara', 'Atbara, Ed Damer, Shendi & Piramida Meroë', 17.7022, 33.9864, 'tanah', 'Atbara|Ed Damer|Berber|Abu Hamad|Shendi|Piramida Meroë (UNESCO)|Kabushiya']
    ]),
    sd_portsudan: bangun(P_UTARA_TIMUR, 'Laut Merah, Kassala & Al-Qadarif (Port Sudan–Suakin–Kassala)', [
      ['sd_ps_kota', 'Port Sudan, Suakin & Sinkat (↔ Jeddah Arab Saudi)', 19.6158, 37.2164, 'pesisir', 'Port Sudan|Pelabuhan Internasional Port Sudan (↔ Jeddah)|Suakin Historic Island|Sinkat|Tokar|Haya'],
      ['sd_ps_kassala', 'Kassala, Gedaref & Gallabat (↔ Eritrea/Ethiopia)', 15.4510, 36.4000, 'mulus', 'Kassala (Pegunungan Taka)|Aroma|Halfa El Jadida|Al-Qadarif (Gedaref)|Al-Faw|Gallabat (↔ Metemma Ethiopia)']
    ])
  };

  var P_BARAT = 'Kordofan & Darfur (El-Obeid–El-Fasher–Nyala–El-Geneina)';
  var SD_BARAT = {
    sd_kordofan: bangun(P_BARAT, 'Kordofan Utara, Selatan & Barat (El-Obeid–Kadugli–Al-Fulah)', [
      ['sd_kd_obeid', 'El-Obeid, En Nahud, Kadugli & Al-Fulah', 13.1833, 30.2167, 'tanah', 'El-Obeid|Um Rawaba|Bara|En Nahud|Al-Fulah|Babanusa|Kadugli (Pegunungan Nuba)|Dilling']
    ]),
    sd_darfur: bangun(P_BARAT, 'Darfur (Nyala–El-Fasher–El-Geneina–Zalingei–Ed Daein)', [
      ['sd_df_nyala', 'Nyala, Ed Daein & Zalingei (Jebel Marra)', 12.0489, 24.8807, 'tanah', 'Nyala|Buram|Ed Daein|Zalingei|Pegunungan Jebel Marra|Nertiti'],
      ['sd_df_fasher', 'El-Fasher, Kutum & El-Geneina (↔ Chad)', 13.6279, 25.3494, 'tanah', 'El-Fasher|Kutum|Mellit|El-Geneina (↔ Adré Chad)|Kerenik']
    ])
  };

  var PENDUDUK_SD = {
    sd_khartoum: 8900000, sd_gezira: 9600000, sd_utara: 2950000, sd_portsudan: 6700000,
    sd_kordofan: 7850000, sd_darfur: 10800000
  };
  var IBADAH_SD = {
    sd_krt_kota: ['Masjid Al-Kabir Khartoum', 'Masjid Al-Nilin Omdurman'],
    sd_ps_kota: ['Masjid Agung Port Sudan'],
    sd_gz_madani: ['Masjid Agung Wad Madani']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_SD, { luarNegeri: true, negara: 'sd', penduduk: PENDUDUK_SD }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('sd_khartoum_prov', P_KHARTOUM, SD_KHARTOUM);
  daftar('sd_utara_timur', P_UTARA_TIMUR, SD_UTARA_TIMUR);
  daftar('sd_barat_prov', P_BARAT, SD_BARAT);
})(typeof window !== 'undefined' ? window : this);
