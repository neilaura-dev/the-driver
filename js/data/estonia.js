/* estonia.js — Peta Wilayah Estonia 100% (15 Maakonnad / Counties resmi) hingga level munisipalitas & kota/desa. */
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
  var P = 'Estonia (15 Maakonnad)';
  var DATA = {
    ee_tallinn: bangun(P, 'Harju maakond (Tallinn, Maardu, Keila, Saue & Paldiski)', [
      ['ee_tll_kota', 'Tallinn, Viimsi, Maardu, Keila & Paldiski', 59.4370, 24.7536, 'kota', 'Tallinn Old Town (UNESCO)|Kalamaja|Pirita|Port of Tallinn (↔ Helsinki/Stockholm)|Viimsi|Maardu|Saku|Saue|Keila|Paldiski|Loksa', 0]
    ]),
    ee_laaneviru: bangun(P, 'Lääne-Viru maakond (Rakvere, Tapa, Kunda & Lahemaa)', [
      ['ee_lvr_kota', 'Rakvere, Tapa, Kunda, Väike-Maarja & Käsmu', 59.3464, 26.3558, 'mulus', 'Rakvere Castle|Haljala|Kunda|Võsu|Käsmu Lahemaa|Tapa|Tamsalu|Väike-Maarja|Vinni', 0]
    ]),
    ee_idaviru: bangun(P, 'Ida-Viru maakond (Narva, Kohtla-Järve, Jõhvi & Sillamäe)', [
      ['ee_ivr_kota', 'Narva, Jõhvi, Kohtla-Järve, Sillamäe & Narva-Jõesuu', 59.3772, 28.1903, 'kota', 'Narva Hermann Castle (↔ Ivangorod Rusia)|Narva-Jõesuu|Sillamäe|Toila|Jõhvi|Kohtla-Järve|Kiviõli|Püssi|Alutaguse', 0]
    ]),
    ee_rapla: bangun(P, 'Rapla maakond (Rapla, Kohila, Märjamaa & Kehtna)', [
      ['ee_rap_kota', 'Rapla, Kohila, Märjamaa & Järvakandi', 59.0072, 24.7928, 'mulus', 'Rapla|Kohila|Hageri|Märjamaa|Vigala|Kehtna|Järvakandi|Juuru', 0]
    ]),
    ee_jarva: bangun(P, 'Järva maakond (Paide, Türi, Järva-Jaani & Koeru)', [
      ['ee_jar_kota', 'Paide, Türi, Aravete & Koeru', 58.8856, 25.5572, 'mulus', 'Paide Vallitorn|Mäo|Türi|Oisu|Käru|Järva-Jaani|Aravete|Koeru|Imavere', 0]
    ]),
    ee_jogeva: bangun(P, 'Jõgeva maakond (Jõgeva, Põltsamaa & Mustvee)', [
      ['ee_jog_kota', 'Jõgeva, Põltsamaa, Mustvee & Palamuse', 58.7467, 26.3939, 'mulus', 'Jõgeva|Palamuse|Kuremaa|Põltsamaa Castle|Puurmani|Mustvee Lake Peipus|Kasepää|Lohusuu', 0]
    ]),
    ee_laane: bangun(P, 'Lääne maakond (Haapsalu, Rohuküla, Taebla & Nõva)', [
      ['ee_laa_kota', 'Haapsalu, Rohuküla, Taebla & Vormsi', 58.9431, 23.5414, 'pesisir', 'Haapsalu Castle|Uuemõisa|Rohuküla Port (↔ Hiiumaa)|Taebla|Palivere|Risti|Noarootsi|Nõva|Vormsi Island', 0]
    ]),
    ee_hiiu: bangun(P, 'Hiiu maakond (Pulau Hiiumaa: Kärdla, Käina & Kõpu)', [
      ['ee_hii_kota', 'Kärdla, Käina, Emmaste & Heltermaa (Hiiumaa)', 58.9978, 22.7492, 'pesisir', 'Kärdla|Heltermaa Port (↔ Rohuküla)|Suuremõisa|Käina|Kassari|Emmaste|Sõru|Kõrgessaare|Kõpu Lighthouse', 1]
    ]),
    ee_saare: bangun(P, 'Saare maakond (Pulau Saaremaa & Muhu: Kuressaare, Orissaare & Kuivastu)', [
      ['ee_saa_kota', 'Kuressaare, Orissaare, Leisi & Muhu (Saaremaa)', 58.2528, 22.4856, 'pesisir', 'Kuressaare Castle|Kaali Crater|Salme|Sõrve|Kihelkonna|Leisi|Angla|Orissaare|Liiva Muhu|Kuivastu Port (↔ Virtsu)', 1]
    ]),
    ee_parnu: bangun(P, 'Pärnu maakond (Pärnu, Sindi, Lihula, Virtsu & Ikla)', [
      ['ee_par_kota', 'Pärnu, Sindi, Kilingi-Nõmme, Virtsu & Ikla', 58.3859, 24.4971, 'pesisir', 'Pärnu Beach|Audru|Paikuse|Sindi|Tori|Vändra|Pärnu-Jaagupi|Lihula|Virtsu Port (↔ Saaremaa)|Kilingi-Nõmme|Häädemeeste|Ikla E67 (↔ Latvia)', 0]
    ]),
    ee_viljandi: bangun(P, 'Viljandi maakond (Viljandi, Suure-Jaani, Abja & Karksi-Nuia)', [
      ['ee_vil_kota', 'Viljandi, Suure-Jaani, Võhma & Karksi-Nuia', 58.3639, 25.5900, 'mulus', 'Viljandi Castle|Viiratsi|Mustla|Suure-Jaani|Võhma|Abja-Paluoja|Mõisaküla|Karksi-Nuia|Soomaa', 0]
    ]),
    ee_tartu: bangun(P, 'Tartu maakond (Tartu, Elva, Alatskivi & Kallaste)', [
      ['ee_tar_kota', 'Tartu, Ülenurme, Elva, Nõo & Kallaste', 58.3780, 26.7290, 'kota', 'University of Tartu|Tartu Town Hall|Ülenurme|Nõo|Elva|Rõngu|Puhja|Alatskivi Castle|Kallaste|Kambja', 0]
    ]),
    ee_polva: bangun(P, 'Põlva maakond (Põlva, Räpina, Kanepi & Taevaskoja)', [
      ['ee_pol_kota', 'Põlva, Räpina, Kanepi & Ahja', 58.0603, 27.0694, 'mulus', 'Põlva|Taevaskoja|Mooste|Ahja|Vastse-Kuuste|Kanepi|Räpina|Mehikoorma', 0]
    ]),
    ee_valga: bangun(P, 'Valga maakond (Valga, Otepää, Tõrva & Sangaste)', [
      ['ee_val_kota', 'Valga, Otepää, Tõrva & Sangaste', 57.7778, 26.0473, 'mulus', 'Valga (↔ Valka Latvia)|Tsirguliina|Sangaste Castle|Otepää|Pühajärve|Puka|Tõrva|Helme|Taagepera', 0]
    ]),
    ee_voru: bangun(P, 'Võru maakond (Võru, Antsla, Rõuge, Setomaa & Luhamaa)', [
      ['ee_vor_kota', 'Võru, Antsla, Rõuge, Värska & Luhamaa', 57.8339, 27.0194, 'mulus', 'Võru|Väimela|Antsla|Rõuge|Haanja Suur Munamägi|Vastseliina|Värska Setomaa|Meremäe|Luhamaa E77 (↔ Pskov Rusia)', 0]
    ])
  };
  var IBADAH_EE = {
    ee_tll_kota: ['Turath Islamic Cultural Center Tallinn', 'Alexander Nevsky Cathedral Tallinn'],
    ee_lvr_kota: ['Rakvere Trinity Church'],
    ee_ivr_kota: ['Narva Alexander\'s Cathedral', 'Jõhvi St. Michael\'s Church'],
    ee_rap_kota: ['Rapla St. Mary Magdalene Church'],
    ee_jar_kota: ['Paide Holy Cross Church', 'Türi St. Martin\'s Church'],
    ee_jog_kota: ['Põltsamaa Niguliste Church'],
    ee_laa_kota: ['Haapsalu Cathedral (Castle Church)'],
    ee_hii_kota: ['Kärdla St. John\'s Church'],
    ee_saa_kota: ['St. Lawrence\'s Church Kuressaare'],
    ee_par_kota: ['St. Elizabeth\'s Church Pärnu'],
    ee_vil_kota: ['St. Paul\'s Church Viljandi'],
    ee_tar_kota: ['St. John\'s Church Tartu', 'St. Paul\'s Church Tartu'],
    ee_pol_kota: ['Põlva St. Mary\'s Church'],
    ee_val_kota: ['Valga St. John\'s Church', 'Otepää St. Mary\'s Church'],
    ee_vor_kota: ['Võru St. Catherine\'s Church']
  };
  var A_EE = ['ee_estonia', 'Estonia', DATA, null, IBADAH_EE, { luarNegeri: true, negara: 'ee', penduduk: { ee_tallinn: 638000, ee_laaneviru: 59000, ee_idaviru: 133000, ee_rapla: 34000, ee_jarva: 30000, ee_jogeva: 28000, ee_laane: 21000, ee_hiiu: 9800, ee_saare: 32000, ee_parnu: 87000, ee_viljandi: 45000, ee_tartu: 162000, ee_polva: 24000, ee_valga: 28000, ee_voru: 34000 } }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, A_EE);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(A_EE); }
})(typeof window !== 'undefined' ? window : this);
