/* bosnia.js — Peta Wilayah Bosnia & Herzegovina LENGKAP 12/12 Entitas Tingkat-1 hingga level općina/kota & desa.
   Menghubungkan Serbia (Zvornik/Višegrad), Montenegro (Šćepan Polje/Trebinje), dan Kroasia (Gradiška/Neum/Metković). Zona waktu CET (UTC+1). */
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

  var BF = 'Federasi Bosnia & Herzegovina (10 Kanton)';
  var BA_FBIH = {
    ba_sarajevo: bangun(BF, 'Kanton Sarajevo (Ibu Kota · 9 Munisipalitas & Pegunungan Olimpik)', [
      ['ba_sjj_kota', 'Stari Grad, Centar, Ilidža, Vogošća & Hadžići', 43.8563, 18.4131, 'kota', 'Baščaršija|Gazi Husrev-beg Mosque|Centar|Novo Sarajevo|Novi Grad (Sarajevo)|Ilidža Vrelo Bosne|Vogošća|Ilijaš|Hadžići|Trnovo Bjelašnica']
    ]),
    ba_tuzla: bangun(BF, 'Kanton Tuzla (Tuzla, Živinice, Gračanica, Gradačac & Srebrenik)', [
      ['ba_tuz_kota', 'Tuzla, Lukavac, Živinice, Gračanica & Gradačac', 44.5384, 18.6671, 'kota', 'Tuzla Pannonian Lakes|Lukavac|Živinice|Banovići|Kalesija|Srebrenik|Gračanica|Gradačac Castle|Kladanj']
    ]),
    ba_zenica: bangun(BF, 'Kanton Zenica–Doboj (Zenica, Visoko, Kakanj, Tešanj & Zavidovići)', [
      ['ba_zen_kota', 'Zenica, Visoko, Kakanj, Zavidovići, Maglaj & Tešanj', 44.2017, 17.9040, 'tol', 'Zenica|Kakanj|Visoko|Breza|Vareš|Olovo|Zavidovići|Žepče|Maglaj|Tešanj Fortress']
    ]),
    ba_tengah: bangun(BF, 'Kanton Bosnia Tengah (Travnik, Vitez, Bugojno, Jajce & Kiseljak)', [
      ['ba_trv_kota', 'Travnik, Vitez, Jajce, Bugojno & Fojnica', 44.2264, 17.6658, 'gunung', 'Travnik Fortress|Vlašić|Novi Travnik|Vitez|Busovača|Kiseljak|Fojnica|Donji Vakuf|Bugojno|Jajce Waterfall']
    ]),
    ba_herzegovina: bangun(BF, 'Kanton Herzegovina–Neretva (Mostar, Konjic, Jablanica, Čapljina & Neum)', [
      ['ba_mos_kota', 'Mostar, Blagaj, Konjic, Jablanica, Čapljina & Neum', 43.3438, 17.8078, 'pesisir', 'Mostar Stari Most (UNESCO)|Blagaj Tekija|Konjic|Jablanica|Prozor-Rama|Čitluk Međugorje|Čapljina|Počitelj|Stolac|Neum Adriatic']
    ]),
    ba_una_sana: bangun(BF, 'Kanton Una–Sana (Bihać, Cazin, Velika Kladuša, Sanski Most & Bosanska Krupa)', [
      ['ba_bih_kota', 'Bihać, Cazin, Velika Kladuša, Sanski Most & Ključ', 44.8120, 15.8708, 'gunung', 'Bihać|Štrbački Buk Una|Ostrožac|Cazin|Velika Kladuša|Bosanska Krupa|Bužim|Bosanski Petrovac|Ključ|Sanski Most']
    ]),
    ba_podrinje: bangun(BF, 'Kanton Bosnian-Podrinje (Goražde, Ustikolina & Prača)', [
      ['ba_gor_kota', 'Goražde, Foča-Ustikolina & Pale-Prača', 43.6680, 18.9756, 'bukit', 'Goražde|Drina Bridge|Vitkovići|Ustikolina|Prača|Hrenovica']
    ]),
    ba_posavina: bangun(BF, 'Kanton Posavina (Orašje, Odžak & Domaljevac-Šamac)', [
      ['ba_ora_kota', 'Orašje, Odžak & Domaljevac (Sungai Sava)', 45.0333, 18.6933, 'mulus', 'Orašje Sava Bridge (↔ Kroasia)|Tolisa|Domaljevac|Grebnice|Odžak (BA)|Prud']
    ]),
    ba_herzegovina_brt: bangun(BF, 'Kanton Herzegovina Barat (Široki Brijeg, Ljubuški, Grude & Posušje)', [
      ['ba_ljb_kota', 'Široki Brijeg, Ljubuški Kravica, Grude & Posušje', 43.3829, 17.5942, 'bukit', 'Široki Brijeg|Ljubuški|Kravica Waterfalls|Humac|Grude|Posušje|Blidinje']
    ]),
    ba_canton10: bangun(BF, 'Kanton 10 / Hercegbosna (Livno, Tomislavgrad, Kupres & Drvar)', [
      ['ba_liv_kota', 'Livno, Tomislavgrad, Kupres, Glamoč & Drvar', 43.8269, 17.0075, 'gunung', 'Livno|Buško Lake|Tomislavgrad|Kupres Ski|Glamoč|Bosansko Grahovo|Drvar']
    ])
  };

  var BR = 'Republika Srpska & Distrik Brčko (2 Entitas)';
  var BA_RS_BRCKO = {
    ba_banjaluka: bangun(BR, 'Republika Srpska (Banja Luka, Prijedor, Doboj, Bijeljina, Višegrad & Trebinje)', [
      ['ba_bnx_kota', 'Banja Luka, Prijedor, Gradiška, Laktaši & Doboj (Barat)', 44.7722, 17.1910, 'kota', 'Banja Luka Kastel|Ferhadija Mosque|Laktaši|Gradiška (↔ Kroasia)|Prijedor|Kozarska Dubica|Novi Grad (RS)|Prnjavor|Derventa|Doboj|Teslić'],
      ['ba_vsg_timur', 'Bijeljina, Zvornik, Istočno Sarajevo, Foča, Višegrad & Trebinje (Timur)', 43.7826, 19.2926, 'gunung', 'Bijeljina|Zvornik (↔ Serbia)|Pale Jahorina|Višegrad Mehmed Paša Bridge (UNESCO)|Srebrenica|Foča|Sutjeska Tjentište|Gacko|Nevesinje|Bileća|Trebinje']
    ]),
    ba_brcko: bangun(BR, 'Distrik Brčko (Brčko, Gornji Rahić & Pelabuhan Sungai Sava)', [
      ['ba_brc_kota', 'Brčko, Gunja Bridge, Gornji Rahić & Maoča', 44.8728, 18.8083, 'mulus', 'Brčko City Hall|Sava Port|Gunja Bridge (↔ Kroasia)|Brezovo Polje|Gornji Rahić|Bijela (BA)|Maoča']
    ])
  };

  var PENDUDUK_BA = {
    ba_banjaluka: 1120000, ba_tuzla: 445000, ba_sarajevo: 420000, ba_zenica: 364000,
    ba_una_sana: 273000, ba_tengah: 254000, ba_herzegovina: 222000, ba_herzegovina_brt: 94000,
    ba_canton10: 84000, ba_brcko: 83000, ba_posavina: 43000, ba_podrinje: 23000
  };
  var IBADAH_BA = {
    ba_sjj_kota: ['Gazi Husrev-beg Mosque Sarajevo', 'Emperor\'s Mosque Sarajevo', 'King Fahd Mosque Sarajevo'],
    ba_tuz_kota: ['Turalibegova Mosque Tuzla', 'Šarena Džamija Tuzla'],
    ba_zen_kota: ['Sultan Ahmed Mosque Zenica'],
    ba_trv_kota: ['Sulejmanija (Šarena) Mosque Travnik'],
    ba_mos_kota: ['Koski Mehmed Pasha Mosque Mostar', 'Karadjoz Bey Mosque Mostar'],
    ba_bih_kota: ['Fethija Mosque Bihać'],
    ba_gor_kota: ['Kayseri Mosque Goražde'],
    ba_ora_kota: ['Azizija Mosque Orašje'],
    ba_ljb_kota: ['Humac Franciscan Monastery Ljubuški'],
    ba_liv_kota: ['Glavica Mosque Livno'],
    ba_bnx_kota: ['Ferhadija Mosque Banja Luka'],
    ba_vsg_timur: ['Emperor\'s Mosque Višegrad', 'Aladža Mosque Foča'],
    ba_brc_kota: ['Bijela Džamija Brčko']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_BA, { luarNegeri: true, negara: 'ba', penduduk: PENDUDUK_BA }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('ba_fbih', 'Federasi Bosnia & Herzegovina (10 Kanton)', BA_FBIH);
  daftar('ba_rs_brcko', 'Republika Srpska & Distrik Brčko (2 Entitas)', BA_RS_BRCKO);
})(typeof window !== 'undefined' ? window : this);
