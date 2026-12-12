/* qatar.js — Peta Wilayah Negara Qatar LENGKAP 8 Munisipalitas (Baladiyah: Doha, Al-Rayyan, Al-Wakrah, Al-Khor, Al-Shamal, Umm Salal, Al-Daayen, Al-Shahaniya).
   Menghubungkan Arab Saudi melalui Pos Salwa–Abu Samra. Zona waktu AST (UTC+3). */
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

  var QA_SEL = 'Qatar Tengah & Selatan (Doha–Al-Rayyan–Al-Wakrah)';
  var DATA_SEL = {
    qa_doha: bangun(QA_SEL, 'Munisipalitas Doha (Ad-Dawhah · Ibu Kota)', [
      ['qa_doh_kota', 'Souq Waqif, West Bay, Corniche & The Pearl', 25.2854, 51.5310, 'kota', 'Souq Waqif|Doha Corniche|West Bay|Katara Cultural Village|The Pearl-Qatar|Msheireb Downtown|Hamad International Airport|Al-Sadd|Al-Mansoura|Old Airport|Al-Dafna|Bin Mahmoud|Najma|Al-Hilal']
    ]),
    qa_alrayyan: bangun(QA_SEL, 'Munisipalitas Al-Rayyan (Education City–Abu Samra ↔ Saudi)', [
      ['qa_ray_kota', 'Al-Rayyan, Education City & Pos Abu Samra', 25.2522, 51.4393, 'kota', 'Education City|Villaggio Mall|Aspire Zone|Al-Sailiya|Abu Samra Border (↔ Salwa Arab Saudi)|Al-Gharrafa|Al-Waab|Al-Aziziya|Muaither|Bani Hajer|Umm Bab|Al-Karaana']
    ]),
    qa_alwakrah: bangun(QA_SEL, 'Munisipalitas Al-Wakrah (Pelabuhan Hamad & Mesaieed)', [
      ['qa_wak_kota', 'Al-Wakrah Souq, Hamad Port, Mesaieed & Sealine', 25.1715, 51.6034, 'pesisir', 'Al-Wakrah Old Souq|Hamad Port|Al-Janoub Stadium|Mesaieed|Sealine Beach|Khor Al-Adaid Inland Sea|Al-Wukair|Al-Mashaf|Al-Kharrara|Shagra']
    ]),
    qa_alshahaniya: bangun(QA_SEL, 'Munisipalitas Al-Shahaniya (Dukhan–Zekreet)', [
      ['qa_shh_kota', 'Al-Shahaniya, Dukhan & Zekreet', 25.3706, 51.2226, 'tanah', 'Al-Shahaniya Camel Track|Dukhan Beach|Zekreet Rock Formations|Al-Jumailiyah|Al-Nasraniya|Rawdat Rashed|Al-Utouriya|Umm Al-Qahab']
    ])
  };

  var QA_UTR = 'Qatar Utara (Al-Daayen–Umm Salal–Al-Khor–Al-Shamal)';
  var DATA_UTR = {
    qa_aldaayen: bangun(QA_UTR, 'Munisipalitas Al-Daayen (Lusail City)', [
      ['qa_day_kota', 'Lusail Marina, Al-Kheesa & Simaisma', 25.4300, 51.4886, 'kota', 'Lusail Iconic Stadium|Lusail Marina|Place Vendôme|Simaisma Beach|Al-Kheesa|Umm Qarn|Al-Ebb|Leabaib|Al-Sakhama|Wadi Al-Banat']
    ]),
    qa_ummsalal: bangun(QA_UTR, 'Munisipalitas Umm Salal (Barzan Towers)', [
      ['qa_ums_kota', 'Umm Salal Mohammed & Umm Salal Ali', 25.4114, 51.4044, 'kota', 'Barzan Towers|Umm Salal Mohammed|Umm Salal Ali|Al-Kharaitiyat|Izghawa|Umm Al-Amad|Bu Fasseela|Al-Mazrouah']
    ]),
    qa_alkhor: bangun(QA_UTR, 'Munisipalitas Al-Khor (Ras Laffan–Al-Bayt)', [
      ['qa_khr_kota', 'Al-Khor Corniche, Al-Thakhira & Ras Laffan', 25.6804, 51.4969, 'pesisir', 'Al-Khor Corniche|Al-Bayt Stadium|Al-Thakhira Mangroves|Purple Island|Ras Laffan Industrial City|Al-Ghuwariyah|Al-Khor Coastal|Simaisma North|Al-Jassasiya']
    ]),
    qa_alshamal: bangun(QA_UTR, 'Munisipalitas Al-Shamal (Al-Zubarah–Al-Ruwais)', [
      ['qa_shm_kota', 'Madinat ash Shamal, Al-Ruwais & Al-Zubarah', 26.1156, 51.2156, 'pesisir', 'Madinat ash Shamal|Al-Ruwais Port|Al-Zubarah Fort (UNESCO)|Fuwayrit Beach|Abu Dhalouf|Al-Ghariyah|Al-Arish|Al-Khuwair']
    ])
  };

  var PENDUDUK_QA = {
    qa_doha: 1220000, qa_alrayyan: 840000, qa_alwakrah: 320000, qa_alshahaniya: 185000,
    qa_aldaayen: 110000, qa_ummsalal: 105000, qa_alkhor: 215000, qa_alshamal: 25000
  };
  var IBADAH_QA = {
    qa_doh_kota: ['Imam Muhammad ibn Abd al-Wahhab Mosque (State Grand Mosque)', 'Fanar Islamic Cultural Center'],
    qa_ray_kota: ['Education City Mosque (Minaretein)'],
    qa_day_kota: ['Lusail Grand Mosque']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_QA, { luarNegeri: true, negara: 'qa', penduduk: PENDUDUK_QA }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('qa_selatan', 'Qatar Tengah & Selatan (Doha–Al-Rayyan–Al-Wakrah)', DATA_SEL);
  daftar('qa_utara_mun', 'Qatar Utara (Lusail–Umm Salal–Al-Khor–Al-Shamal)', DATA_UTR);
})(typeof window !== 'undefined' ? window : this);
