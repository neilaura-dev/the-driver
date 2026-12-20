/* polandia.js — Peta Wilayah Republik Polandia (Polska) LENGKAP 16/16 Voivodeship (Województwa) hingga level powiat/distrik & kota/desa.
   Menghubungkan Jerman (Świecko/Jędrzychowice), Ceko (Gorzyczki), Slovakia (Barwinek/Zwardoń), Ukraina (Korczowa/Dorohusk), Belarus (Terespol), Lituania (Budzisko), dan Feri Laut Baltik Gdańsk/Świnoujście. Zona waktu CET (UTC+1). */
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

  var PT = 'Polandia Tengah & Selatan (6 Voivodeship)';
  var PL_SELATAN = {
    pl_warsawa: bangun(PT, 'Masovia / Mazowieckie (Ibu Kota Warsawa, Radom, Płock & Siedlce)', [
      ['pl_waw_kota', 'Warsawa (Śródmieście, Praga, Mokotów & Wilanów)', 52.2297, 21.0122, 'kota', 'Old Town Warsaw (UNESCO)|Śródmieście|Mokotów|Wilanów Mosque|Praga|Ursynów|Chopin Airport|Piaseczno|Pruszków'],
      ['pl_waw_mazovia', 'Radom, Płock, Siedlce & Ostrołęka', 51.4027, 21.1471, 'tol', 'Radom|Płock|Siedlce|Ostrołęka|Ciechanów|Żyrardów|Modlin|Mińsk Mazowiecki|Otwock']
    ]),
    pl_lodz: bangun(PT, 'Łódź / Łódzkie (Łódź, Piotrków Trybunalski & Skierniewice)', [
      ['pl_ldz_kota', 'Łódź, Pabianice, Piotrków & Łowicz', 51.7592, 19.4560, 'kota', 'Łódź Piotrkowska|Manufaktura|Stryków A1/A2|Zgierz|Pabianice|Piotrków Trybunalski|Tomaszów Mazowiecki|Bełchatów|Skierniewice|Łowicz|Sieradz']
    ]),
    pl_swietokrzyskie: bangun(PT, 'Świętokrzyskie (Kielce, Sandomierz & Ostrowiec)', [
      ['pl_kce_kota', 'Kielce, Sandomierz, Busko-Zdrój & Starachowice', 50.8661, 20.6286, 'bukit', 'Kielce|Chęciny Castle|Sandomierz|Ostrowiec Świętokrzyski|Starachowice|Skarżysko-Kamienna|Busko-Zdrój|Jędrzejów|Końskie']
    ]),
    pl_malopolskie: bangun(PT, 'Lesser Poland / Małopolskie (Kraków, Tarnów, Nowy Sącz & Zakopane)', [
      ['pl_krk_kota', 'Kraków, Wieliczka, Oświęcim & Tarnów', 50.0647, 19.9450, 'kota', 'Kraków Main Square|Wawel|Kazimierz|Nowa Huta|Wieliczka Salt Mine (UNESCO)|Oświęcim|Wadowice|Tarnów|Bochnia'],
      ['pl_krk_tatras', 'Zakopane, Nowy Targ & Nowy Sącz (Pegunungan Tatra)', 49.2992, 19.9496, 'gunung', 'Zakopane|Nowy Targ|Białka Tatrzańska|Nowy Sącz|Krynica-Zdrój|Szczawnica|Rabka-Zdrój|Limanowa']
    ]),
    pl_slaskie: bangun(PT, 'Silesia / Śląskie (Katowice, Gliwice, Częstochowa & Bielsko-Biała)', [
      ['pl_ktw_kota', 'Katowice, Gliwice, Sosnowiec & Zabrze (Konurbasi Silesia)', 50.2649, 19.0238, 'kota', 'Katowice Spodek|Chorzów|Sosnowiec|Gliwice|Zabrze|Bytom|Tychy|Rybnik|Gorzyczki A1 (↔ Ostrava Ceko)'],
      ['pl_ktw_beskidy', 'Częstochowa, Bielsko-Biała, Cieszyn & Wisła', 50.8118, 19.1203, 'gunung', 'Częstochowa Jasna Góra|Bielsko-Biała|Cieszyn|Wisła|Szczyrk|Żywiec|Zwardoń (↔ Slovakia)|Pszczyna']
    ]),
    pl_podkarpackie: bangun(PT, 'Subcarpathia / Podkarpackie (Rzeszów, Przemyśl, Sanok & Bieszczady)', [
      ['pl_rze_kota', 'Rzeszów, Przemyśl, Mielec & Bieszczady', 50.0412, 21.9991, 'bukit', 'Rzeszów|Łańcut Castle|Mielec|Stalowa Wola|Tarnobrzeg|Przemyśl|Korczowa A4 (↔ Lviv Ukraina)|Krosno|Sanok|Solina Bieszczady']
    ])
  };

  var PB = 'Polandia Barat & Pesisir Baltik (6 Voivodeship)';
  var PL_BARAT = {
    pl_opolskie: bangun(PB, 'Opole / Opolskie (Opole, Kędzierzyn-Koźle, Nysa & Brzeg)', [
      ['pl_opo_kota', 'Opole, Nysa, Brzeg & Kluczbork', 50.6751, 17.9213, 'tol', 'Opole|Moszna Castle|Kędzierzyn-Koźle|Nysa|Brzeg|Kluczbork|Prudnik|Strzelce Opolskie|Namysłów']
    ]),
    pl_dolnoslaskie: bangun(PB, 'Lower Silesia / Dolnośląskie (Wrocław, Wałbrzych, Legnica & Jelenia Góra)', [
      ['pl_wro_kota', 'Wrocław, Legnica & Świdnica', 51.1079, 17.0385, 'kota', 'Wrocław Rynek|Ostrów Tumski|Oława|Oleśnica|Świdnica (UNESCO)|Legnica|Lubin|Głogów'],
      ['pl_wro_sudety', 'Wałbrzych, Jelenia Góra, Karpacz & Zgorzelec', 50.7714, 16.2843, 'gunung', 'Wałbrzych Książ Castle|Jelenia Góra|Karpacz|Szklarska Poręba|Kłodzko|Bolesławiec|Zgorzelec / Jędrzychowice A4 (↔ Dresden Jerman)']
    ]),
    pl_wielkopolskie: bangun(PB, 'Greater Poland / Wielkopolskie (Poznań, Kalisz, Konin & Piła)', [
      ['pl_poz_kota', 'Poznań, Gniezno, Konin, Kalisz & Leszno', 52.4064, 16.9252, 'kota', 'Poznań Stary Rynek|Kórnik|Gniezno|Września|Konin|Kalisz|Ostrów Wielkopolski|Leszno|Piła|Swarzędz']
    ]),
    pl_lubuskie: bangun(PB, 'Lubusz / Lubuskie (Zielona Góra, Gorzów & Świecko A2 ↔ Berlin)', [
      ['pl_lub_kota', 'Zielona Góra, Gorzów Wielkopolski & Słubice', 51.9356, 15.5062, 'tol', 'Zielona Góra|Nowa Sól|Żary|Żagań|Świebodzin|Gorzów Wielkopolski|Kostrzyn nad Odrą|Słubice / Świecko A2 (↔ Berlin Jerman)']
    ]),
    pl_zachodniopomorskie: bangun(PB, 'West Pomerania (Szczecin, Świnoujście, Koszalin & Kołobrzeg)', [
      ['pl_szz_kota', 'Szczecin, Świnoujście, Kołobrzeg & Koszalin', 53.4285, 14.5528, 'pesisir', 'Szczecin Castle|Stargard|Police|Świnoujście Ferry (↔ Ystad Swedia)|Międzyzdroje|Kołobrzeg|Koszalin|Szczecinek|Darłowo']
    ]),
    pl_pomorskie: bangun(PB, 'Pomerania / Pomorskie (Tricity Gdańsk–Sopot–Gdynia, Słupsk & Malbork)', [
      ['pl_gdn_kota', 'Gdańsk, Sopot, Gdynia & Hel', 54.3520, 18.6466, 'pesisir', 'Gdańsk Long Market|Oliwa Mosque|Sopot Pier|Gdynia Port (↔ Karlskrona Swedia)|Rumia|Wejherowo|Władysławowo|Hel Peninsula'],
      ['pl_gdn_kaszuby', 'Malbork, Tczew, Słupsk & Kaszuby', 54.0359, 19.0266, 'mulus', 'Malbork Castle (UNESCO)|Tczew|Starogard Gdański|Kwidzyn|Kartuzy|Kościerzyna|Chojnice|Słupsk|Ustka|Łeba']
    ])
  };

  var PU = 'Polandia Utara & Timur (4 Voivodeship)';
  var PL_TIMUR = {
    pl_kujawsko: bangun(PU, 'Kuyavia–Pomerania (Bydgoszcz, Toruń, Włocławek & Grudziądz)', [
      ['pl_tor_kota', 'Toruń, Bydgoszcz, Włocławek & Inowrocław', 53.0138, 18.5984, 'kota', 'Toruń Old Town (UNESCO)|Ciechocinek|Bydgoszcz Mill Island|Włocławek|Grudziądz|Inowrocław|Brodnica|Biskupin|Chełmno']
    ]),
    pl_warminsko: bangun(PU, 'Warmia–Masuria (Olsztyn, Elbląg, Ełk & Danau Masuria)', [
      ['pl_ols_kota', 'Olsztyn, Elbląg, Mikołajki & Giżycko', 53.7784, 20.4801, 'mulus', 'Olsztyn|Elbląg Canal|Frombork|Ostróda|Iława|Mrągowo|Mikołajki|Giżycko|Ełk|Kętrzyn']
    ]),
    pl_podlaskie: bangun(PU, 'Podlaskie (Białystok, Suwałki, Łomża & Białowieża UNESCO)', [
      ['pl_bia_kota', 'Białystok, Augustów, Suwałki & Białowieża', 53.1325, 23.1688, 'mulus', 'Białystok|Supraśl|Kruszyniany Tatar Mosque|Bohoniki|Białowieża Forest (UNESCO)|Hajnówka|Łomża|Augustów|Suwałki|Budzisko (↔ Lituania)']
    ]),
    pl_lubelskie: bangun(PU, 'Lublin / Lubelskie (Lublin, Zamość, Chełm & Biała Podlaska)', [
      ['pl_lbl_kota', 'Lublin, Zamość, Puławy, Chełm & Terespol', 51.2465, 22.5684, 'mulus', 'Lublin Castle|Kazimierz Dolny|Puławy|Świdnik|Zamość (UNESCO)|Chełm|Dorohusk (↔ Ukraina)|Biała Podlaska|Terespol (↔ Brest Belarus)']
    ])
  };

  var PENDUDUK_PL = {
    pl_warsawa: 5510000, pl_slaskie: 4320000, pl_wielkopolskie: 3490000, pl_malopolskie: 3430000,
    pl_dolnoslaskie: 2880000, pl_lodz: 2370000, pl_pomorskie: 2360000, pl_lubelskie: 2020000,
    pl_podkarpackie: 2070000, pl_kujawsko: 2000000, pl_zachodniopomorskie: 1630000, pl_warminsko: 1360000,
    pl_swietokrzyskie: 1170000, pl_podlaskie: 1140000, pl_lubuskie: 975000, pl_opolskie: 936000
  };
  var IBADAH_PL = {
    pl_waw_kota: ['Warsaw Mosque (Wilanów)', 'Muslim Cultural Centre Ochota', 'St. John\'s Archcathedral Warsaw'],
    pl_waw_mazovia: ['Radom Cathedral'],
    pl_ldz_kota: ['Archcathedral Basilica of St. Stanislaus Kostka Łódź'],
    pl_kce_kota: ['Kielce Cathedral Basilica'],
    pl_krk_kota: ['Wawel Cathedral Kraków', 'St. Mary\'s Basilica Kraków'],
    pl_krk_tatras: ['Shrine of Our Lady of Fatima Zakopane'],
    pl_ktw_kota: ['Cathedral of Christ the King Katowice'],
    pl_ktw_beskidy: ['Jasna Góra Monastery Częstochowa'],
    pl_rze_kota: ['Sacred Heart Cathedral Rzeszów'],
    pl_opo_kota: ['Cathedral of the Holy Cross Opole'],
    pl_wro_kota: ['Wrocław Cathedral (Ostrów Tumski)', 'Wrocław Islamic Centre'],
    pl_wro_sudety: ['Church of Peace Świdnica (UNESCO)'],
    pl_poz_kota: ['Poznań Archcathedral', 'Poznań Islamic Centre'],
    pl_lub_kota: ['St. Hedwig Co-Cathedral Zielona Góra'],
    pl_szz_kota: ['Cathedral Basilica of St. James Szczecin'],
    pl_gdn_kota: ['Gdańsk Mosque (Oliwa)', 'St. Mary\'s Church Gdańsk'],
    pl_gdn_kaszuby: ['St. Mary\'s Church Malbork'],
    pl_tor_kota: ['Toruń Cathedral', 'Bydgoszcz Cathedral'],
    pl_ols_kota: ['Co-Cathedral Basilica of St. James Olsztyn'],
    pl_bia_kota: ['Kruszyniany Historic Tatar Mosque', 'Bohoniki Tatar Mosque'],
    pl_lbl_kota: ['Archcathedral of St. John the Baptist Lublin']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_PL, { luarNegeri: true, negara: 'pl', penduduk: PENDUDUK_PL }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('pl_selatan', 'Polandia Tengah & Selatan (6 Voivodeship)', PL_SELATAN);
  daftar('pl_barat', 'Polandia Barat & Pesisir Baltik (6 Voivodeship)', PL_BARAT);
  daftar('pl_timur', 'Polandia Utara & Timur (4 Voivodeship)', PL_TIMUR);
})(typeof window !== 'undefined' ? window : this);
