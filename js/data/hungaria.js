/* hungaria.js — Peta Wilayah Hungaria LENGKAP 20/20 Wilayah Tingkat-1 (Budapest + 19 County / Vármegye) hingga level járás & kota/desa.
   Menghubungkan Serbia (Röszke), Rumania (Nagylak/Bors), Kroasia (Letenye), Slovenia (Rédics), Austria (Hegyeshalom), Slovakia (Rajka), dan Ukraina (Záhony). Zona waktu CET (UTC+1). */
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

  var HT = 'Budapest & Hungaria Tengah–Utara (7 Wilayah)';
  var HU_TENGAH = {
    hu_budapest: bangun(HT, 'Budapest (Ibu Kota · 23/23 Distrik Buda & Pest)', [
      ['hu_bud_kota', 'Buda (I–III, XI–XII, XXII) & Pest (IV–X, XIII–XXI, XXIII)', 47.4979, 19.0402, 'kota', 'Buda Castle (I)|Gül Baba Tomb (II)|Óbuda (III)|Újpest (IV)|Belváros Parliament (V)|Terézváros (VI)|Erzsébetváros (VII)|Józsefváros (VIII)|Ferencváros (IX)|Kőbánya (X)|Újbuda (XI)|Hegyvidék (XII)|Angyalföld (XIII)|Zugló (XIV)|Rákospalota (XV)|Mátyásföld (XVI)|Rákosmente (XVII)|Pestszentlőrinc Ferihegy (XVIII)|Kispest (XIX)|Pesterzsébet (XX)|Csepel (XXI)|Budafok (XXII)|Soroksár (XXIII)']
    ]),
    hu_pest: bangun(HT, 'Pest County (Érd, Szentendre, Visegrád, Gödöllő & Vác)', [
      ['hu_pes_kota', 'Szentendre, Visegrád, Vác, Gödöllő & Érd', 47.6694, 19.0756, 'tol', 'Szentendre|Visegrád Citadel|Vác|Dunakeszi|Gödöllő Royal Palace|Érd|Budaörs|Szigetszentmiklós|Cegléd|Monor|Ráckeve']
    ]),
    hu_nograd: bangun(HT, 'Nógrád (Salgótarján, Balassagyarmat & Hollókő UNESCO)', [
      ['hu_nog_kota', 'Salgótarján, Balassagyarmat, Pásztó & Hollókő', 48.0987, 19.8000, 'bukit', 'Salgótarján|Somoskő|Balassagyarmat|Szécsény|Hollókő (UNESCO)|Pásztó|Bátonyterenye|Rétság']
    ]),
    hu_heves: bangun(HT, 'Heves (Eger, Gyöngyös, Hatvan & Pegunungan Mátra)', [
      ['hu_hev_kota', 'Eger, Gyöngyös, Hatvan & Szilvásvárad', 47.9025, 20.3772, 'bukit', 'Eger Castle & Minaret|Egerszalók|Szilvásvárad|Gyöngyös|Mount Kékes|Hatvan|Füzesabony|Heves|Pétervására']
    ]),
    hu_borsod: bangun(HT, 'Borsod-Abaúj-Zemplén (Miskolc, Tokaj, Sárospatak & Aggtelek)', [
      ['hu_bor_kota', 'Miskolc, Kazincbarcika, Tokaj & Aggtelek', 48.1035, 20.7784, 'bukit', 'Miskolc|Diósgyőr|Miskolctapolca|Lillafüred|Kazincbarcika|Ózd|Tiszaújváros|Mezőkövesd|Tokaj|Sárospatak|Sátoraljaújhely|Aggtelek Caves (UNESCO)']
    ]),
    hu_komarom: bangun(HT, 'Komárom-Esztergom (Tatabánya, Esztergom, Tata & Komárom)', [
      ['hu_kom_kota', 'Tatabánya, Esztergom, Tata & Komárom', 47.7928, 18.7414, 'tol', 'Tatabánya|Tata Old Lake|Esztergom Basilica|Dorog|Komárom (↔ Slovakia)|Oroszlány|Kisbér|Bábolna']
    ]),
    hu_fejer: bangun(HT, 'Fejér (Székesfehérvár, Dunaújváros & Danau Velence)', [
      ['hu_fej_kota', 'Székesfehérvár, Dunaújváros, Gárdony & Mór', 47.1860, 18.4221, 'tol', 'Székesfehérvár|Bory Castle|Gárdony Lake Velence|Velence|Dunaújváros|Mór|Bicske|Martonvásár|Sárbogárd']
    ])
  };

  var HB = 'Transdanubia Barat & Danau Balaton (7 Wilayah)';
  var HU_BARAT = {
    hu_gyor: bangun(HB, 'Győr-Moson-Sopron (Győr, Sopron, Mosonmagyaróvár & Hegyeshalom)', [
      ['hu_gyo_kota', 'Győr, Sopron, Mosonmagyaróvár & Pannonhalma', 47.6875, 17.6504, 'tol', 'Győr|Pannonhalma Abbey (UNESCO)|Mosonmagyaróvár|Hegyeshalom M1 (↔ Austria)|Rajka (↔ Slovakia)|Sopron|Fertőd|Csorna|Kapuvár']
    ]),
    hu_vas: bangun(HB, 'Vas (Szombathely, Sárvár, Kőszeg & Körmend)', [
      ['hu_vas_kota', 'Szombathely, Kőszeg, Sárvár & Szentgotthárd', 47.2307, 16.6218, 'mulus', 'Szombathely|Kőszeg|Bükfürdő|Sárvár|Celldömölk|Körmend|Szentgotthárd (↔ Austria)|Őriszentpéter']
    ]),
    hu_zala: bangun(HB, 'Zala (Zalaegerszeg, Nagykanizsa, Keszthely, Hévíz & Letenye)', [
      ['hu_zal_kota', 'Zalaegerszeg, Keszthely, Hévíz & Nagykanizsa', 46.8417, 16.8416, 'tol', 'Zalaegerszeg|Keszthely Festetics|Lake Hévíz|Zalakaros|Nagykanizsa|Letenye M7 (↔ Kroasia)|Lenti|Rédics (↔ Slovenia)|Zalaszentgrót']
    ]),
    hu_veszprem: bangun(HB, 'Veszprém (Veszprém, Balatonfüred, Tihany, Pápa & Ajka)', [
      ['hu_ves_kota', 'Veszprém, Balatonfüred, Tihany & Pápa', 47.0933, 17.9115, 'bukit', 'Veszprém Castle|Balatonfüred|Tihany Peninsula|Balatonalmádi|Badacsony|Tapolca|Herend|Ajka|Pápa|Várpalota|Zirc']
    ]),
    hu_somogy: bangun(HB, 'Somogy (Kaposvár, Siófok, Fonyód & Barcs)', [
      ['hu_som_kota', 'Kaposvár, Siófok, Balatonlelle & Barcs', 46.3594, 17.7968, 'tol', 'Kaposvár|Siófok|Zamárdi|Balatonföldvár|Balatonlelle|Balatonboglár|Fonyód|Marcali|Nagyatád|Barcs (↔ Kroasia)']
    ]),
    hu_tolna: bangun(HB, 'Tolna (Szekszárd, Paks, Dombóvár & Bonyhád)', [
      ['hu_tol_kota', 'Szekszárd, Paks, Dombóvár & Tamási', 46.3481, 18.7097, 'mulus', 'Szekszárd|Gemenc|Paks|Dunaföldvár|Tolna|Bonyhád|Dombóvár|Tamási|Simontornya']
    ]),
    hu_baranya: bangun(HB, 'Baranya (Pécs, Komló, Mohács, Villány & Harkány)', [
      ['hu_bar_kota', 'Pécs, Mohács, Siklós, Harkány & Szigetvár', 46.0727, 18.2323, 'kota', 'Pécs Pasha Qasim Mosque|Zsolnay Quarter|Komló|Mohács|Villány|Siklós|Harkány Spa|Szigetvár|Sellye']
    ])
  };

  var HTI = 'Dataran Besar Alföld Hungaria Timur & Selatan (6 Wilayah)';
  var HU_TIMUR = {
    hu_bacs: bangun(HTI, 'Bács-Kiskun (Kecskemét, Baja, Kiskunfélegyháza & Kalocsa)', [
      ['hu_bac_kota', 'Kecskemét, Baja, Kalocsa & Kiskunhalas', 46.8964, 19.6897, 'tol', 'Kecskemét|Bugac Puszta|Kiskunfélegyháza|Kiskőrös|Kalocsa|Baja|Kiskunhalas|Kiskunmajsa|Tompa (↔ Subotica Serbia)']
    ]),
    hu_csongrad: bangun(HTI, 'Csongrád-Csanád (Szeged, Hódmezővásárhely, Makó & Röszke)', [
      ['hu_cso_kota', 'Szeged, Hódmezővásárhely, Szentes & Makó', 46.2530, 20.1414, 'tol', 'Szeged Dome|Röszke M5 (↔ Serbia)|Hódmezővásárhely|Makó|Nagylak M43 (↔ Rumania)|Szentes|Csongrád|Ópusztaszer|Mórahalom']
    ]),
    hu_bekes: bangun(HTI, 'Békés (Békéscsaba, Gyula, Orosháza & Szarvas)', [
      ['hu_bek_kota', 'Békéscsaba, Gyula, Orosháza & Szarvas', 46.6736, 21.0877, 'mulus', 'Békéscsaba|Gyula Castle|Békés|Orosháza|Gyopárosfürdő|Szarvas|Mezőberény|Gyomaendrőd|Szeghalom']
    ]),
    hu_jasz: bangun(HTI, 'Jász-Nagykun-Szolnok (Szolnok, Jászberény, Karcag & Danau Tisza)', [
      ['hu_jas_kota', 'Szolnok, Jászberény, Tiszafüred & Karcag', 47.1621, 20.1825, 'mulus', 'Szolnok|Jászberény|Törökszentmiklós|Karcag|Kisújszállás|Mezőtúr|Kunszentmárton|Tiszafüred Lake Tisza|Abádszalók']
    ]),
    hu_hajdu: bangun(HTI, 'Hajdú-Bihar (Debrecen, Hajdúszoboszló, Hortobágy & Ártánd)', [
      ['hu_haj_kota', 'Debrecen, Hajdúszoboszló, Hajdúböszörmény & Berettyóújfalu', 47.5316, 21.6273, 'kota', 'Debrecen Great Church|Hajdúszoboszló Spa|Hajdúböszörmény|Hortobágy (UNESCO)|Balmazújváros|Hajdúnánás|Püspökladány|Berettyóújfalu|Ártánd (↔ Borș Rumania)']
    ]),
    hu_szabolcs: bangun(HTI, 'Szabolcs-Szatmár-Bereg (Nyíregyháza, Kisvárda, Mátészalka & Záhony)', [
      ['hu_sza_kota', 'Nyíregyháza, Kisvárda, Mátészalka & Záhony', 47.9495, 21.7244, 'mulus', 'Nyíregyháza Sóstó|Nyírbátor|Mátészalka|Fehérgyarmat|Vásárosnamény|Beregsurány|Kisvárda|Záhony (↔ Chop Ukraina)|Tiszavasvári']
    ])
  };

  var PENDUDUK_HU = {
    hu_budapest: 1685000, hu_pest: 1335000, hu_borsod: 620000, hu_hajdu: 519000, hu_bacs: 495000,
    hu_gyor: 468000, hu_szabolcs: 535000, hu_fejer: 418000, hu_csongrad: 391000, hu_jasz: 356000,
    hu_baranya: 354000, hu_veszprem: 335000, hu_bekes: 315000, hu_komarom: 300000, hu_somogy: 293000,
    hu_heves: 286000, hu_zala: 261000, hu_vas: 249000, hu_tolna: 207000, hu_nograd: 182000
  };
  var IBADAH_HU = {
    hu_bud_kota: ['Gül Baba Tomb & Shrine Budapest', 'Budapest Mosque (Fehérvári út)', 'St. Stephen\'s Basilica Budapest'],
    hu_pes_kota: ['Blagovestenska Church Szentendre'],
    hu_nog_kota: ['St. Joseph Church Salgótarján'],
    hu_hev_kota: ['Eger Minaret (Kethüda)', 'Eger Basilica'],
    hu_bor_kota: ['Minorite Church Miskolc'],
    hu_kom_kota: ['Esztergom Basilica'],
    hu_fej_kota: ['St. Stephen Basilica Székesfehérvár'],
    hu_gyo_kota: ['Győr Basilica', 'Pannonhalma Archabbey (UNESCO)'],
    hu_vas_kota: ['Szombathely Cathedral'],
    hu_zal_kota: ['Parish Church of Mary Magdalene Zalaegerszeg'],
    hu_ves_kota: ['St. Michael\'s Cathedral Veszprém', 'Tihany Abbey'],
    hu_som_kota: ['Assumption Cathedral Kaposvár'],
    hu_tol_kota: ['Szekszárd Church'],
    hu_bar_kota: ['Mosque of Pasha Qasim Pécs', 'Yakovalı Hasan Paşa Mosque Pécs'],
    hu_bac_kota: ['Kecskemét Great Church'],
    hu_cso_kota: ['Votive Church Szeged (Dóm)', 'Szeged Mosque'],
    hu_bek_kota: ['Békéscsaba Great Church'],
    hu_jas_kota: ['Our Lady Church Szolnok'],
    hu_haj_kota: ['Reformed Great Church Debrecen', 'Debrecen Mosque'],
    hu_sza_kota: ['Co-Cathedral of Our Lady Nyíregyháza']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_HU, { luarNegeri: true, negara: 'hu', penduduk: PENDUDUK_HU }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('hu_tengah', 'Budapest & Hungaria Tengah–Utara (7 Wilayah)', HU_TENGAH);
  daftar('hu_barat', 'Hungaria Barat: Transdanubia & Balaton (7 Wilayah)', HU_BARAT);
  daftar('hu_timur', 'Hungaria Timur & Selatan: Alföld (6 Wilayah)', HU_TIMUR);
})(typeof window !== 'undefined' ? window : this);
