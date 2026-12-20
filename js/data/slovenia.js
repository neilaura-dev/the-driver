/* slovenia.js — Peta Wilayah Republik Slovenia LENGKAP 12/12 Region Statistik hingga level občina & kota/desa.
   Menghubungkan Kroasia (Obrežje/Gruškovje), Hungaria (Dolga Vas), Austria (Karawanks/Šentilj), dan Italia (Fernetti/Gorizia). Zona waktu CET (UTC+1). */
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

  var SL_B = 'Slovenia Barat, Alpen & Adriatik (6 Region)';
  var SI_BARAT = {
    si_ljubljana: bangun(SL_B, 'Central Slovenia / Osrednjeslovenska (Ljubljana, Kamnik, Domžale & Grosuplje)', [
      ['si_lju_kota', 'Ljubljana, Domžale, Kamnik, Vrhnika & Grosuplje', 46.0569, 14.5058, 'kota', 'Ljubljana Triple Bridge|Ljubljana Castle|Tivoli|Muslim Cultural Center|Domžale|Kamnik Velika Planina|Medvode|Vrhnika|Grosuplje|Ivančna Gorica']
    ]),
    si_gorenjska: bangun(SL_B, 'Upper Carniola / Gorenjska (Kranj, Bled, Bohinj, Škofja Loka & Kranjska Gora)', [
      ['si_gor_kota', 'Bled, Kranj, Škofja Loka, Jesenice & Kranjska Gora', 46.3683, 14.1146, 'gunung', 'Lake Bled|Radovljica|Bohinjska Bistrica|Lake Bohinj|Kranj|Škofja Loka|Tržič|Jesenice|Karawanks Tunnel (↔ Austria)|Kranjska Gora']
    ]),
    si_goriska: bangun(SL_B, 'Gorizia / Goriška (Nova Gorica, Tolmin, Bovec, Idrija & Ajdovščina)', [
      ['si_grk_kota', 'Nova Gorica, Ajdovščina, Idrija, Tolmin & Bovec', 45.9560, 13.6484, 'gunung', 'Nova Gorica (↔ Gorizia Italia)|Šempeter|Brda Vipolže|Ajdovščina|Vipava|Idrija (UNESCO)|Tolmin Soča|Kobarid|Bovec']
    ]),
    si_obalna: bangun(SL_B, 'Coastal–Karst / Obalno-kraška (Koper, Piran, Izola, Portorož & Sežana)', [
      ['si_oba_kota', 'Koper, Izola, Piran, Portorož, Sežana & Divača', 45.5481, 13.7302, 'pesisir', 'Koper Port|Ankaran|Izola|Piran Tartini|Portorož|Sečovlje|Sežana|Lipica|Fernetti (↔ Trieste Italia)|Divača Škocjan Caves (UNESCO)']
    ]),
    si_notranjska: bangun(SL_B, 'Littoral–Inner Carniola (Postojna, Predjama, Cerknica & Ilirska Bistrica)', [
      ['si_not_kota', 'Postojna, Predjama, Cerknica, Pivka & Ilirska Bistrica', 45.7744, 14.2136, 'bukit', 'Postojna Cave|Predjama Castle|Pivka|Cerknica Lake|Loška Dolina Snežnik|Bloke|Ilirska Bistrica']
    ]),
    si_jugovzhodna: bangun(SL_B, 'Southeast Slovenia (Novo Mesto, Trebnje, Kočevje, Črnomelj & Metlika)', [
      ['si_jvg_kota', 'Novo Mesto, Otočec, Trebnje, Kočevje & Bela Krajina', 45.8040, 15.1689, 'tol', 'Novo Mesto|Otočec Castle|Dolenjske Toplice|Šentjernej|Trebnje|Ribnica|Kočevje|Črnomelj|Metlika (↔ Kroasia)']
    ])
  };

  var SL_T = 'Slovenia Timur: Styria, Sava & Mura (6 Region)';
  var SI_TIMUR = {
    si_podravska: bangun(SL_T, 'Drava / Podravska (Maribor, Ptuj, Slovenska Bistrica, Ormož & Šentilj)', [
      ['si_pod_kota', 'Maribor, Ptuj, Slovenska Bistrica, Lenart & Šentilj', 46.5547, 15.6459, 'kota', 'Maribor Lent|Pohorje|Šentilj A1 (↔ Graz Austria)|Pesnica|Lenart|Ptuj Castle|Gruškovje (↔ Kroasia)|Ormož|Slovenska Bistrica']
    ]),
    si_savinjska: bangun(SL_T, 'Savinja / Savinjska (Celje, Velenje, Žalec, Laško, Rogaška Slatina & Logar)', [
      ['si_sav_kota', 'Celje, Velenje, Žalec, Rogaška Slatina & Logar Valley', 46.2309, 15.2604, 'bukit', 'Celje Castle|Žalec|Laško Spa|Šentjur|Rogaška Slatina|Podčetrtek Olimje|Slovenske Konjice|Velenje|Mozirje|Solčava Logar Valley']
    ]),
    si_pomurska: bangun(SL_T, 'Mura / Pomurska (Murska Sobota, Lendava, Ljutomer & Gornja Radgona)', [
      ['si_pom_kota', 'Murska Sobota, Lendava, Ljutomer & Radenci', 46.6625, 16.1664, 'mulus', 'Murska Sobota|Moravske Toplice|Beltinci|Lendava|Dolga Vas A5 (↔ Hungaria)|Gornja Radgona|Radenci|Ljutomer']
    ]),
    si_koroska: bangun(SL_T, 'Carinthia / Koroška (Slovenj Gradec, Ravne na Koroškem & Dravograd)', [
      ['si_kor_kota', 'Slovenj Gradec, Ravne, Prevalje, Mežica & Dravograd', 46.5103, 15.0806, 'gunung', 'Slovenj Gradec|Kope|Mislinja|Ravne na Koroškem|Prevalje|Mežica|Črna na Koroškem|Dravograd (↔ Austria)|Radlje ob Dravi']
    ]),
    si_zasavska: bangun(SL_T, 'Central Sava / Zasavska (Trbovlje, Zagorje ob Savi, Hrastnik & Litija)', [
      ['si_zas_kota', 'Trbovlje, Zagorje ob Savi, Hrastnik & Litija', 46.1550, 15.0533, 'bukit', 'Trbovlje|Zagorje ob Savi|Izlake|Hrastnik|Litija|Šmartno pri Litiji']
    ]),
    si_posavska: bangun(SL_T, 'Lower Sava / Posavska (Krško, Brežice, Sevnica & Pos Obrežje)', [
      ['si_pos_kota', 'Krško, Brežice, Sevnica, Kostanjevica & Obrežje', 45.9592, 15.4917, 'tol', 'Krško|Brestanica|Sevnica|Radeče|Kostanjevica na Krki|Brežice Castle|Terme Čatež|Obrežje A2 (↔ Zagreb Kroasia)']
    ])
  };

  var PENDUDUK_SI = {
    si_ljubljana: 558000, si_podravska: 328000, si_savinjska: 259000, si_gorenjska: 211000,
    si_jugovzhodna: 147000, si_obalna: 118000, si_goriska: 118000, si_pomurska: 114000,
    si_posavska: 76000, si_koroska: 71000, si_zasavska: 57000, si_notranjska: 53000
  };
  var IBADAH_SI = {
    si_lju_kota: ['Ljubljana Muslim Cultural Center', 'Ljubljana Cathedral'],
    si_gor_kota: ['Church of the Assumption Lake Bled'],
    si_grk_kota: ['Nova Gorica Parish Church'],
    si_oba_kota: ['Koper Cathedral (Assumption)', 'St. George Piran'],
    si_not_kota: ['St. Stephen Church Postojna'],
    si_jvg_kota: ['Novo Mesto Cathedral'],
    si_pod_kota: ['Maribor Cathedral'],
    si_sav_kota: ['Celje Cathedral'],
    si_pom_kota: ['Murska Sobota Cathedral'],
    si_kor_kota: ['St. Elizabeth Church Slovenj Gradec'],
    si_zas_kota: ['St. Martin Church Trbovlje'],
    si_pos_kota: ['St. John the Evangelist Krško']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_SI, { luarNegeri: true, negara: 'si', penduduk: PENDUDUK_SI }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('si_barat', 'Slovenia Barat, Alpen & Adriatik (6 Region)', SI_BARAT);
  daftar('si_timur', 'Slovenia Timur: Styria, Sava & Mura (6 Region)', SI_TIMUR);
})(typeof window !== 'undefined' ? window : this);
