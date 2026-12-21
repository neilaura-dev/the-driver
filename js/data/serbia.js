/* serbia.js — Peta Wilayah Republik Serbia LENGKAP 25/25 Distrik hingga level opština/kota & desa.
   Menghubungkan Bulgaria (Gradina), Rumania (Vatin & Iron Gates), Hungaria (Horgoš), Kroasia (Batrovci), Bosnia, Montenegro, dan Makedonia Utara (Preševo). Zona waktu CET (UTC+1). */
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

  var BGD = 'Beograd & Vojvodina (8 Distrik)';
  var RS_UTARA = {
    rs_beograd: bangun(BGD, 'Belgrade / Beograd (Ibu Kota · 17 Munisipalitas)', [
      ['rs_beg_kota', 'Stari Grad, Vračar, Novi Beograd, Zemun & Obrenovac', 44.7866, 20.4489, 'kota', 'Stari Grad Kalemegdan|Bajrakli Mosque|Vračar St. Sava|Novi Beograd|Zemun|Čukarica Ada|Voždovac|Obrenovac|Mladenovac|Lazarevac']
    ]),
    rs_backa_sel: bangun(BGD, 'South Bačka (Novi Sad, Bačka Palanka, Vrbas & Bečej)', [
      ['rs_nvs_kota', 'Novi Sad, Petrovaradin, Sremski Karlovci & Bačka Palanka', 45.2671, 19.8335, 'kota', 'Novi Sad|Petrovaradin|Sremski Karlovci|Fruška Gora|Temerin|Žabalj|Bečej|Srbobran|Vrbas|Bačka Palanka']
    ]),
    rs_backa_utr: bangun(BGD, 'North Bačka (Subotica, Palić, Bačka Topola & Horgoš)', [
      ['rs_sub_kota', 'Subotica, Palić, Bačka Topola, Mali Iđoš & Horgoš', 46.1005, 19.6651, 'tol', 'Subotica|Palić Lake|Horgoš (↔ Hungaria)|Kelebija|Bačka Topola|Mali Iđoš|Bajmok']
    ]),
    rs_backa_brt: bangun(BGD, 'West Bačka (Sombor, Apatin, Kula & Odžaci)', [
      ['rs_som_kota', 'Sombor, Apatin, Kula & Odžaci', 45.7742, 19.1122, 'mulus', 'Sombor|Bezdan|Apatin Danube|Kula|Crvenka|Odžaci']
    ]),
    rs_banat_utr: bangun(BGD, 'North Banat (Kikinda, Senta, Kanjiža, Ada & Novi Kneževac)', [
      ['rs_kik_kota', 'Kikinda, Senta, Kanjiža, Ada & Čoka', 45.8297, 20.4653, 'mulus', 'Kikinda|Senta|Kanjiža|Ada|Mol (RS)|Čoka|Novi Kneževac']
    ]),
    rs_banat_teng: bangun(BGD, 'Central Banat (Zrenjanin, Novi Bečej, Žitište & Sečanj)', [
      ['rs_zre_kota', 'Zrenjanin, Novi Bečej, Nova Crnja & Sečanj', 45.3836, 20.3819, 'mulus', 'Zrenjanin|Carska Bara|Ečka|Novi Bečej|Nova Crnja|Žitište|Sečanj']
    ]),
    rs_banat_sel: bangun(BGD, 'South Banat (Pančevo, Vršac, Kovin, Bela Crkva & Vatin)', [
      ['rs_pan_kota', 'Pančevo, Vršac, Kovin, Alibunar & Bela Crkva', 44.8708, 20.6403, 'mulus', 'Pančevo|Kovačica|Opovo|Alibunar|Deliblato Sands|Kovin|Vršac|Vatin (↔ Rumania)|Bela Crkva']
    ]),
    rs_srem: bangun(BGD, 'Srem (Sremska Mitrovica, Ruma, Inđija, Šid & Batrovci)', [
      ['rs_srm_kota', 'Sremska Mitrovica, Ruma, Inđija, Stara Pazova & Šid', 44.9764, 19.6122, 'tol', 'Sremska Mitrovica|Ruma|Irig|Inđija|Stara Pazova|Pećinci|Šid|Batrovci A3 (↔ Kroasia)']
    ])
  };

  var SUM = 'Šumadija & Serbia Barat (8 Distrik)';
  var RS_BARAT = {
    rs_macva: bangun(SUM, 'Mačva (Šabac, Loznica, Bogatić, Krupanj & Ljubovija)', [
      ['rs_sab_kota', 'Šabac, Loznica, Banja Koviljača & Mali Zvornik', 44.7489, 19.6908, 'mulus', 'Šabac|Bogatić|Vladimirci|Koceljeva|Loznica|Tršić|Banja Koviljača|Krupanj|Mali Zvornik (↔ Bosnia)|Ljubovija']
    ]),
    rs_kolubara: bangun(SUM, 'Kolubara (Valjevo, Ub, Lajkovac, Mionica & Divčibare)', [
      ['rs_val_kota', 'Valjevo, Divčibare, Ub, Lajkovac & Ljig', 44.2751, 19.8982, 'bukit', 'Valjevo|Petnica|Divčibare|Osečina|Ub|Lajkovac|Mionica|Ljig']
    ]),
    rs_moravica: bangun(SUM, 'Moravica (Čačak, Gornji Milanovac, Lučani Guča & Ivanjica)', [
      ['rs_cac_kota', 'Čačak, Gornji Milanovac, Guča & Ivanjica', 43.8914, 20.3497, 'bukit', 'Čačak|Ovčar Banja|Gornji Milanovac|Takovo|Lučani|Guča|Ivanjica']
    ]),
    rs_zlatibor: bangun(SUM, 'Zlatibor (Užice, Zlatibor, Bajina Bašta, Priboj, Prijepolje & Sjenica)', [
      ['rs_zla_kota', 'Užice, Zlatibor, Tara, Nova Varoš & Prijepolje', 43.8556, 19.8425, 'gunung', 'Užice|Čajetina Zlatibor|Mokra Gora|Bajina Bašta Tara|Požega (RS)|Arilje|Kosjerić|Nova Varoš Uvac|Priboj|Prijepolje|Dobrakovo (↔ Montenegro)|Sjenica']
    ]),
    rs_sumadija: bangun(SUM, 'Šumadija (Kragujevac, Aranđelovac, Topola & Batočina)', [
      ['rs_krg_kota', 'Kragujevac, Aranđelovac, Topola Oplenac & Rača', 44.0128, 20.9114, 'kota', 'Kragujevac|Šumarice|Topola Oplenac|Aranđelovac Bukovička|Batočina|Lapovo|Rača|Knić']
    ]),
    rs_pomoravlje: bangun(SUM, 'Pomoravlje (Jagodina, Paraćin, Ćuprija, Svilajnac & Despotovac)', [
      ['rs_jag_kota', 'Jagodina, Ćuprija, Paraćin, Svilajnac & Despotovac', 43.9771, 21.2612, 'tol', 'Jagodina|Ćuprija|Paraćin|Svilajnac|Despotovac Manasija|Resava Cave|Rekovac']
    ]),
    rs_raska: bangun(SUM, 'Raška (Kraljevo, Novi Pazar, Vrnjačka Banja, Raška & Tutin)', [
      ['rs_rsk_kota', 'Kraljevo, Novi Pazar, Vrnjačka Banja & Kopaonik', 43.1367, 20.5122, 'gunung', 'Novi Pazar Altun-Alem|Tutin|Raška|Kopaonik Ski|Kraljevo|Žiča|Studenica (UNESCO)|Vrnjačka Banja']
    ]),
    rs_rasina: bangun(SUM, 'Rasina (Kruševac, Trstenik, Aleksandrovac & Brus)', [
      ['rs_kru_kota', 'Kruševac, Trstenik, Aleksandrovac, Brus & Varvarin', 43.5800, 21.3339, 'mulus', 'Kruševac|Ribarska Banja|Trstenik|Aleksandrovac|Brus|Varvarin|Ćićevac']
    ])
  };

  var TIM = 'Serbia Timur & Selatan (9 Distrik)';
  var RS_TIMUR = {
    rs_podunavlje: bangun(TIM, 'Podunavlje (Smederevo, Smederevska Palanka & Velika Plana)', [
      ['rs_smd_kota', 'Smederevo, Smederevska Palanka & Velika Plana', 44.6628, 20.9276, 'tol', 'Smederevo Fortress|Radinac|Smederevska Palanka|Velika Plana|Lozovik']
    ]),
    rs_branicevo: bangun(TIM, 'Braničevo (Požarevac, Veliko Gradište, Golubac & Petrovac)', [
      ['rs_poz_kota', 'Požarevac, Kostolac, Veliko Gradište & Golubac', 44.6213, 21.1878, 'mulus', 'Požarevac|Kostolac Viminacium|Veliko Gradište Silver Lake|Golubac Fortress|Kučevo|Petrovac na Mlavi|Žagubica']
    ]),
    rs_bor: bangun(TIM, 'Bor (Bor, Majdanpek, Kladovo Đerdap & Negotin)', [
      ['rs_bor_kota', 'Bor, Majdanpek, Kladovo & Negotin', 44.0749, 22.0959, 'bukit', 'Bor|Borsko Jezero|Majdanpek|Donji Milanovac Lepenski Vir|Kladovo Iron Gates (↔ Rumania)|Negotin']
    ]),
    rs_zajecar: bangun(TIM, 'Zaječar (Zaječar, Knjaževac, Sokobanja & Boljevac)', [
      ['rs_zaj_kota', 'Zaječar, Gamzigrad, Knjaževac & Sokobanja', 43.9036, 22.2738, 'bukit', 'Zaječar|Gamzigrad Felix Romuliana (UNESCO)|Boljevac Rtanj|Sokobanja|Knjaževac|Babin Zub']
    ]),
    rs_nisava: bangun(TIM, 'Nišava (Niš, Aleksinac, Svrljig, Gadžin Han & Doljevac)', [
      ['rs_nis_kota', 'Niš, Niška Banja, Aleksinac & Svrljig', 43.3209, 21.8958, 'kota', 'Niš Fortress|Mediana|Niška Banja|Aleksinac|Svrljig|Merošina|Doljevac|Ražanj']
    ]),
    rs_toplica: bangun(TIM, 'Toplica (Prokuplje, Kuršumlija, Blace & Žitorađa)', [
      ['rs_pro_kota', 'Prokuplje, Kuršumlija, Prolom Banja & Blace', 43.2342, 21.5881, 'bukit', 'Prokuplje|Kuršumlija|Đavolja Varoš|Prolom Banja|Lukovska Banja|Blace|Žitorađa']
    ]),
    rs_pirot: bangun(TIM, 'Pirot (Pirot, Dimitrovgrad, Bela Palanka, Babušnica & Gradina)', [
      ['rs_pir_kota', 'Pirot, Dimitrovgrad, Bela Palanka & Gradina', 43.1531, 22.5861, 'tol', 'Pirot Kale|Stara Planina|Bela Palanka|Babušnica|Dimitrovgrad|Gradina (↔ Kalotina Bulgaria)']
    ]),
    rs_jablanica: bangun(TIM, 'Jablanica (Leskovac, Vlasotince, Lebane, Bojnik & Medveđa)', [
      ['rs_les_kota', 'Leskovac, Vlasotince, Lebane & Grdelica', 42.9981, 21.9461, 'tol', 'Leskovac|Grdelica Gorge|Vlasotince|Lebane Caričin Grad|Bojnik|Medveđa Sijarinska Banja|Crna Trava']
    ]),
    rs_pcinja: bangun(TIM, 'Pčinja (Vranje, Bujanovac, Preševo, Surdulica & Bosilegrad)', [
      ['rs_vra_kota', 'Vranje, Bujanovac, Preševo, Vladičin Han & Surdulica', 42.5514, 21.9003, 'tol', 'Vranje|Vranjska Banja|Vladičin Han|Surdulica|Vlasina Lake|Bujanovac|Preševo E75 (↔ Makedonia Utara)|Bosilegrad']
    ])
  };

  var PENDUDUK_RS = {
    rs_beograd: 1685000, rs_backa_sel: 608000, rs_nisava: 344000, rs_sumadija: 270000, rs_srem: 283000,
    rs_banat_sel: 261000, rs_zlatibor: 255000, rs_raska: 296000, rs_macva: 265000, rs_rasina: 207000,
    rs_podunavlje: 175000, rs_moravica: 189000, rs_pomoravlje: 182000, rs_jablanica: 184000, rs_pcinja: 193000,
    rs_banat_teng: 158000, rs_backa_utr: 160000, rs_branicevo: 156000, rs_kolubara: 154000, rs_backa_brt: 155000,
    rs_banat_utr: 118000, rs_bor: 101000, rs_zajecar: 97000, rs_toplica: 77000, rs_pirot: 77000
  };
  var IBADAH_RS = {
    rs_beg_kota: ['Bajrakli Mosque Belgrade', 'Church of Saint Sava Belgrade'],
    rs_nvs_kota: ['Name of Mary Church Novi Sad', 'Novi Sad Islamic Centre'],
    rs_sub_kota: ['St. Theresa of Avila Cathedral Subotica', 'Muhajir Mosque Subotica'],
    rs_som_kota: ['St. George Church Sombor'],
    rs_kik_kota: ['St. Nicholas Church Kikinda'],
    rs_zre_kota: ['Cathedral of St. John of Nepomuk Zrenjanin'],
    rs_pan_kota: ['Assumption Church Pančevo'],
    rs_srm_kota: ['St. Demetrius Cathedral Sremska Mitrovica'],
    rs_sab_kota: ['Sts. Peter & Paul Church Šabac'],
    rs_val_kota: ['Church of the Resurrection Valjevo'],
    rs_cac_kota: ['Ascension Church Čačak'],
    rs_zla_kota: ['St. George Church Užice'],
    rs_krg_kota: ['Cathedral Church Kragujevac'],
    rs_jag_kota: ['Sts. Peter & Paul Church Jagodina'],
    rs_rsk_kota: ['Altun-Alem Mosque Novi Pazar', 'Studenica Monastery'],
    rs_kru_kota: ['Lazarica Church Kruševac'],
    rs_smd_kota: ['St. George Church Smederevo'],
    rs_poz_kota: ['Holy Archangels Church Požarevac'],
    rs_bor_kota: ['St. George Church Bor'],
    rs_zaj_kota: ['Nativity of the Theotokos Zaječar'],
    rs_nis_kota: ['Islam-aga\'s Mosque Niš'],
    rs_pro_kota: ['St. Procopius Church Prokuplje'],
    rs_pir_kota: ['Nativity of Christ Church Pirot'],
    rs_les_kota: ['Holy Trinity Cathedral Leskovac'],
    rs_vra_kota: ['Holy Trinity Church Vranje']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_RS, { luarNegeri: true, negara: 'rs', penduduk: PENDUDUK_RS }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('rs_utara', 'Serbia Utara: Beograd & Vojvodina (8 Distrik)', RS_UTARA);
  daftar('rs_barat', 'Serbia Tengah & Barat: Šumadija (8 Distrik)', RS_BARAT);
  daftar('rs_timur', 'Serbia Timur & Selatan (9 Distrik)', RS_TIMUR);
})(typeof window !== 'undefined' ? window : this);
