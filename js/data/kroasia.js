/* kroasia.js — Peta Wilayah Republik Kroasia (Hrvatska) LENGKAP 21/21 County hingga level grad/općina & desa.
   Menghubungkan Serbia (Bajakovo), Bosnia (Gradiška/Neum), Montenegro (Debeli Brijeg), Hungaria (Letenye), dan Slovenia (Bregana/Macelj). Zona waktu CET (UTC+1). */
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

  var KZ = 'Zagreb & Kroasia Utara-Tengah (7 Županije)';
  var HR_UTARA = {
    hr_zagreb: bangun(KZ, 'Kota Zagreb (Ibu Kota · 17 Distrik Kota)', [
      ['hr_zag_kota', 'Donji Grad, Gornji Grad, Maksimir, Novi Zagreb & Sesvete', 45.8150, 15.9819, 'kota', 'Ban Jelačić|Gornji Grad|Zagreb Cathedral|Zagreb Mosque|Maksimir|Trešnjevka|Novi Zagreb|Jarun|Sesvete|Sljeme']
    ]),
    hr_zagreb_kab: bangun(KZ, 'Zagreb County (Samobor, Velika Gorica, Zaprešić & Ivanić-Grad)', [
      ['hr_zgb_kota', 'Samobor, Velika Gorica, Zaprešić, Jastrebarsko & Bregana', 45.8011, 15.7111, 'tol', 'Samobor|Sveta Nedelja|Bregana A3 (↔ Slovenia)|Zaprešić|Velika Gorica Airport|Jastrebarsko|Dugo Selo|Vrbovec|Ivanić-Grad']
    ]),
    hr_krapina: bangun(KZ, 'Krapina–Zagorje (Krapina, Zabok, Oroslavje & Macelj)', [
      ['hr_krp_kota', 'Krapina, Zabok, Marija Bistrica & Macelj', 46.1608, 15.8789, 'bukit', 'Krapina|Macelj A2 (↔ Slovenia)|Pregrada|Veliki Tabor|Krapinske Toplice|Zabok|Oroslavje|Donja Stubica|Marija Bistrica']
    ]),
    hr_varazdin: bangun(KZ, 'Varaždin (Varaždin, Ivanec, Novi Marof & Ludbreg)', [
      ['hr_var_kota', 'Varaždin, Ivanec, Lepoglava, Ludbreg & Trakošćan', 46.3044, 16.3378, 'tol', 'Varaždin|Varaždinske Toplice|Novi Marof|Ivanec|Lepoglava|Trakošćan Castle|Ludbreg']
    ]),
    hr_medjimurje: bangun(KZ, 'Međimurje (Čakovec, Prelog, Mursko Središće & Goričan)', [
      ['hr_med_kota', 'Čakovec, Prelog, Mursko Središće & Goričan', 46.3844, 16.4339, 'tol', 'Čakovec|Nedelišće|Mursko Središće|Sveti Martin na Muri|Prelog|Donja Dubrava|Goričan A4 (↔ Hungaria)']
    ]),
    hr_koprivnica: bangun(KZ, 'Koprivnica–Križevci (Koprivnica, Križevci & Đurđevac)', [
      ['hr_kop_kota', 'Koprivnica, Križevci, Đurđevac & Virje', 46.1628, 16.8275, 'mulus', 'Koprivnica|Križevci|Đurđevac Sands|Virje|Kloštar Podravski|Legrad']
    ]),
    hr_bjelovar: bangun(KZ, 'Bjelovar–Bilogora (Bjelovar, Daruvar, Garešnica & Čazma)', [
      ['hr_bje_kota', 'Bjelovar, Daruvar, Garešnica, Čazma & Grubišno Polje', 45.8986, 16.8489, 'mulus', 'Bjelovar|Čazma|Garešnica|Daruvar Thermal|Grubišno Polje|Rovišće']
    ])
  };

  var KS = 'Slavonia, Lika & Karlovac (8 Županije)';
  var HR_SLAVONIA = {
    hr_sisak: bangun(KS, 'Sisak–Moslavina (Sisak, Kutina, Petrinja, Novska & Glina)', [
      ['hr_sis_kota', 'Sisak, Petrinja, Kutina, Novska & Lonjsko Polje', 45.4661, 16.3783, 'tol', 'Sisak Fortress|Petrinja|Glina|Topusko|Kutina|Popovača|Novska|Lonjsko Polje|Hrvatska Kostajnica']
    ]),
    hr_karlovac: bangun(KS, 'Karlovac (Karlovac, Ogulin, Duga Resa, Ozalj & Slunj)', [
      ['hr_kar_kota', 'Karlovac, Duga Resa, Ozalj, Ogulin & Slunj Rastoke', 45.4872, 15.5478, 'tol', 'Karlovac|Dubovac|Duga Resa|Ozalj|Ogulin|Slunj Rastoke|Vojnić']
    ]),
    hr_lika: bangun(KS, 'Lika–Senj (Gospić, Plitvice, Otočac, Senj & Novalja Pag)', [
      ['hr_lik_kota', 'Gospić, Plitvice Lakes, Otočac, Senj & Novalja', 44.5461, 15.3747, 'gunung', 'Plitvice Lakes (UNESCO)|Korenica|Otočac|Gospić Smiljan|Karlobag|Senj Nehaj|Novalja Pag|Udbina']
    ]),
    hr_virovitica: bangun(KS, 'Virovitica–Podravina (Virovitica, Slatina, Orahovica & Pitomača)', [
      ['hr_vir_kota', 'Virovitica, Slatina, Orahovica & Pitomača', 45.8317, 17.3839, 'mulus', 'Virovitica|Pitomača|Suhopolje|Slatina (HR)|Orahovica Papuk|Voćin']
    ]),
    hr_pozega: bangun(KS, 'Požega–Slavonia (Požega, Pleternica, Kutjevo, Pakrac & Lipik)', [
      ['hr_poz_kota', 'Požega, Pleternica, Kutjevo, Pakrac & Lipik', 45.3403, 17.6853, 'mulus', 'Požega (HR)|Velika Papuk|Pleternica|Kutjevo|Pakrac|Lipik Spa']
    ]),
    hr_brod: bangun(KS, 'Brod–Posavina (Slavonski Brod, Nova Gradiška & Stara Gradiška)', [
      ['hr_brd_kota', 'Slavonski Brod, Nova Gradiška & Stara Gradiška', 45.1603, 18.0156, 'tol', 'Slavonski Brod Fortress|Oriovac|Nova Gradiška|Okučani|Stara Gradiška (↔ Bosnia)|Vrpolje']
    ]),
    hr_osijek: bangun(KS, 'Osijek–Baranja (Osijek, Đakovo, Našice, Beli Manastir & Valpovo)', [
      ['hr_osi_kota', 'Osijek, Đakovo, Našice, Belišće & Beli Manastir', 45.5550, 18.6955, 'kota', 'Osijek Tvrđa|Kopački Rit|Beli Manastir|Valpovo|Belišće|Donji Miholjac|Našice|Đakovo Cathedral']
    ]),
    hr_vukovar: bangun(KS, 'Vukovar–Srijem (Vukovar, Vinkovci, Županja, Ilok & Bajakovo)', [
      ['hr_vuk_kota', 'Vukovar, Vinkovci, Županja, Ilok & Bajakovo A3', 45.3511, 18.9997, 'tol', 'Vukovar|Vinkovci|Županja|Otok|Ilok|Bajakovo A3 (↔ Batrovci Serbia)|Tovarnik']
    ])
  };

  var KD = 'Istria, Kvarner & Dalmatia Adriatik (6 Županije)';
  var HR_PESISIR = {
    hr_istria: bangun(KD, 'Istria (Pula, Rovinj, Poreč, Umag, Labin & Motovun)', [
      ['hr_ist_kota', 'Pula, Rovinj, Poreč, Umag, Pazin & Labin', 44.8666, 13.8496, 'pesisir', 'Pula Roman Arena|Fažana Brijuni|Medulin|Rovinj|Poreč (UNESCO)|Novigrad|Umag|Motovun|Pazin|Labin Rabac']
    ]),
    hr_primorje: bangun(KD, 'Primorje–Gorski Kotar (Rijeka, Opatija, Crikvenica, Krk, Cres & Rab)', [
      ['hr_rij_kota', 'Rijeka, Opatija, Crikvenica & Delnice (Daratan)', 45.3271, 14.4422, 'pesisir', 'Rijeka Port|Rijeka Islamic Center|Opatija|Lovran|Crikvenica|Novi Vinodolski|Delnice'],
      ['hr_rij_otoci', 'Kepulauan Kvarner (Krk, Cres, Lošinj & Rab)', 45.0258, 14.5753, 'pesisir', 'Krk Town|Baška (Krk)|Cres|Mali Lošinj|Veli Lošinj|Rab Town', 1]
    ]),
    hr_zadar: bangun(KD, 'Zadar (Zadar, Biograd, Nin, Pag, Benkovac & Dugi Otok)', [
      ['hr_zad_kota', 'Zadar, Nin, Biograd na Moru, Pag & Benkovac', 44.1194, 15.2314, 'pesisir', 'Zadar Sea Organ|Nin|Vir|Pag Town|Bibinje|Sukošan|Biograd na Moru|Benkovac|Obrovac|Sali Dugi Otok']
    ]),
    hr_sibenik: bangun(KD, 'Šibenik–Knin (Šibenik, Vodice, Primošten, Skradin Krka & Knin)', [
      ['hr_sib_kota', 'Šibenik, Vodice, Primošten, Skradin & Knin', 43.7350, 15.8952, 'pesisir', 'Šibenik St. James (UNESCO)|Vodice|Murter|Primošten|Rogoznica|Skradin Krka Falls|Drniš|Knin Fortress']
    ]),
    hr_split: bangun(KD, 'Split–Dalmatia (Split, Trogir, Omiš, Makarska, Brač, Hvar & Vis)', [
      ['hr_spl_kota', 'Split, Solin, Trogir, Omiš & Makarska (Daratan)', 43.5081, 16.4402, 'pesisir', 'Split Diocletian Palace (UNESCO)|Solin|Kaštela|Trogir (UNESCO)|Sinj|Omiš|Brela|Makarska|Imotski'],
      ['hr_spl_otoci', 'Kepulauan Dalmatia Tengah (Brač, Hvar & Vis)', 43.1729, 16.4411, 'pesisir', 'Supetar Brač|Bol Zlatni Rat|Hvar Town|Stari Grad (UNESCO)|Jelsa|Vis Town|Komiža Blue Cave', 1]
    ]),
    hr_dubrovnik: bangun(KD, 'Dubrovnik–Neretva (Dubrovnik, Cavtat, Pelješac, Korčula & Mljet)', [
      ['hr_dub_kota', 'Dubrovnik, Cavtat, Ston, Ploče, Korčula & Mljet', 42.6507, 18.0944, 'pesisir', 'Dubrovnik City Walls (UNESCO)|Cavtat|Debeli Brijeg (↔ Montenegro)|Ston|Pelješac Bridge|Orebić|Korčula|Mljet National Park|Metković|Ploče Port']
    ])
  };

  var PENDUDUK_HR = {
    hr_zagreb: 767000, hr_split: 423000, hr_zagreb_kab: 300000, hr_primorje: 265000, hr_osijek: 258000,
    hr_istria: 195000, hr_zadar: 160000, hr_varazdin: 159000, hr_vukovar: 143000, hr_sisak: 139000,
    hr_brod: 130000, hr_krapina: 120000, hr_dubrovnik: 115000, hr_karlovac: 112000, hr_medjimurje: 105000,
    hr_bjelovar: 102000, hr_koprivnica: 101000, hr_sibenik: 96000, hr_virovitica: 70000, hr_pozega: 64000, hr_lika: 43000
  };
  var IBADAH_HR = {
    hr_zag_kota: ['Zagreb Cathedral', 'Zagreb Mosque (Islamic Center)'],
    hr_zgb_kota: ['St. Anastasia Church Samobor'],
    hr_krp_kota: ['Basilica of Our Lady of Bistrica'],
    hr_var_kota: ['Varaždin Cathedral'],
    hr_med_kota: ['St. Nicholas Church Čakovec'],
    hr_kop_kota: ['St. Nicholas Church Koprivnica'],
    hr_bje_kota: ['Bjelovar Cathedral'],
    hr_sis_kota: ['Islamic Cultural Center Sisak'],
    hr_kar_kota: ['Church of the Holy Trinity Karlovac'],
    hr_lik_kota: ['Gospić Cathedral'],
    hr_vir_kota: ['St. Roch Church Virovitica'],
    hr_poz_kota: ['Požega Cathedral'],
    hr_brd_kota: ['Holy Trinity Church Slavonski Brod'],
    hr_osi_kota: ['Co-Cathedral of St. Peter & Paul Osijek', 'Đakovo Cathedral'],
    hr_vuk_kota: ['Church of Saints Philip and James Vukovar'],
    hr_ist_kota: ['Euphrasian Basilica Poreč (UNESCO)', 'Pula Mosque'],
    hr_rij_kota: ['Rijeka Islamic Center Mosque'],
    hr_rij_otoci: ['Krk Cathedral (Assumption)'],
    hr_zad_kota: ['St. Donatus & Zadar Cathedral'],
    hr_sib_kota: ['Cathedral of St. James Šibenik (UNESCO)'],
    hr_spl_kota: ['Cathedral of Saint Domnius Split'],
    hr_spl_otoci: ['St. Stephen Cathedral Hvar'],
    hr_dub_kota: ['Dubrovnik Cathedral', 'Dubrovnik Islamic Centre']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_HR, { luarNegeri: true, negara: 'hr', penduduk: PENDUDUK_HR }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('hr_utara', 'Zagreb & Kroasia Utara (7 Županije)', HR_UTARA);
  daftar('hr_slavonia', 'Slavonia, Lika & Karlovac (8 Županije)', HR_SLAVONIA);
  daftar('hr_pesisir', 'Istria, Kvarner & Dalmatia Adriatik (6 Županije)', HR_PESISIR);
})(typeof window !== 'undefined' ? window : this);
