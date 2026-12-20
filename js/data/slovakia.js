/* slovakia.js — Peta Wilayah Republik Slovakia LENGKAP 8/8 Region (Kraje) hingga level okres & kota/desa.
   Menghubungkan Austria (Jarovce/Kittsee), Ceko (Brodské), Polandia (Skalité/Vyšný Komárnik), Ukraina (Vyšné Nemecké), dan Hungaria (Rajka/Milhosť). Zona waktu CET (UTC+1). */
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

  var SK_P = 'Republik Slovakia (8/8 Kraje)';
  var SK_DATA = {
    sk_bratislava: bangun(SK_P, 'Bratislava Region (Bratislava, Malacky, Pezinok & Senec)', [
      ['sk_bts_kota', 'Bratislava, Devín, Pezinok, Senec & Malacky', 48.1486, 17.1077, 'kota', 'Bratislava Staré Mesto|Petržalka|Ružinov|Devín Castle|Jarovce (↔ Austria/Hungaria)|Pezinok|Modra|Senec|Malacky|Stupava']
    ]),
    sk_trnava: bangun(SK_P, 'Trnava (Trnava, Piešťany, Dunajská Streda & Skalica)', [
      ['sk_trn_kota', 'Trnava, Piešťany, Hlohovec & Senica', 48.3774, 17.5872, 'tol', 'Trnava|Piešťany Spa|Hlohovec|Galanta|Sereď|Dunajská Streda|Šamorín|Senica|Skalica|Brodské D2 (↔ Ceko)']
    ]),
    sk_trencin: bangun(SK_P, 'Trenčín (Trenčín, Prievidza, Bojnice & Považská Bystrica)', [
      ['sk_tre_kota', 'Trenčín, Prievidza, Bojnice & Nové Mesto', 48.8945, 18.0444, 'tol', 'Trenčín Castle|Dubnica nad Váhom|Nové Mesto nad Váhom|Myjava|Považská Bystrica|Púchov|Prievidza|Bojnice Castle|Partizánske|Bánovce']
    ]),
    sk_nitra: bangun(SK_P, 'Nitra (Nitra, Nové Zámky, Levice, Komárno & Štúrovo)', [
      ['sk_nit_kota', 'Nitra, Komárno, Nové Zámky & Levice', 48.3061, 18.0764, 'mulus', 'Nitra Castle|Topoľčany|Zlaté Moravce|Šaľa|Nové Zámky|Komárno (↔ Hungaria)|Štúrovo|Levice|Šahy']
    ]),
    sk_zilina: bangun(SK_P, 'Žilina (Žilina, Martin, Liptovský Mikuláš, Ružomberok & Orava)', [
      ['sk_zil_kota', 'Žilina, Martin, Čadca & Kysuce', 49.2231, 18.7394, 'gunung', 'Žilina|Terchová Malá Fatra|Martin|Turčianske Teplice|Čadca|Skalité D3 (↔ Polandia)|Bytča|Kysucké Nové Mesto'],
      ['sk_zil_liptov', 'Liptovský Mikuláš, Ružomberok & Orava', 49.0836, 19.6118, 'gunung', 'Liptovský Mikuláš|Jasná Chopok|Ružomberok|Vlkolínec (UNESCO)|Dolný Kubín|Orava Castle|Námestovo|Trstená']
    ]),
    sk_banska: bangun(SK_P, 'Banská Bystrica (Banská Bystrica, Zvolen, Lučenec & Banská Štiavnica)', [
      ['sk_bb_kota', 'Banská Bystrica, Zvolen, Brezno & Banská Štiavnica', 48.7363, 19.1462, 'gunung', 'Banská Bystrica|Zvolen|Banská Štiavnica (UNESCO)|Kremnica|Žiar nad Hronom|Brezno|Detva|Lučenec|Rimavská Sobota|Veľký Krtíš']
    ]),
    sk_presov: bangun(SK_P, 'Prešov (Prešov, Poprad High Tatras, Bardejov, Humenné & Levoča)', [
      ['sk_pre_kota', 'Prešov, Bardejov, Humenné & Vranov', 48.9984, 21.2339, 'bukit', 'Prešov|Sabinov|Bardejov (UNESCO)|Svidník|Vyšný Komárnik (↔ Polandia)|Stropkov|Humenné|Snina|Vranov nad Topľou'],
      ['sk_pre_tatras', 'Poprad, High Tatras, Kežmarok & Levoča', 49.0514, 20.2980, 'gunung', 'Poprad|Štrbské Pleso|Starý Smokovec|Tatranská Lomnica|Kežmarok|Stará Ľubovňa|Levoča (UNESCO)|Spišské Podhradie']
    ]),
    sk_kosice: bangun(SK_P, 'Košice (Košice, Spišská Nová Ves, Michalovce & Trebišov)', [
      ['sk_kos_kota', 'Košice, Spišská Nová Ves, Michalovce & Rožňava', 48.7164, 21.2611, 'kota', 'Košice St. Elisabeth|Milhosť (↔ Hungaria)|Spišská Nová Ves|Spiš Castle (UNESCO)|Rožňava|Trebišov|Michalovce|Sobrance|Vyšné Nemecké (↔ Ukraina)']
    ])
  };

  var PENDUDUK_SK = {
    sk_presov: 808000, sk_kosice: 778000, sk_bratislava: 732000, sk_zilina: 688000,
    sk_nitra: 668000, sk_banska: 614000, sk_trencin: 568000, sk_trnava: 566000
  };
  var IBADAH_SK = {
    sk_bts_kota: ['Cordoba Islamic Center Bratislava', 'St. Martin\'s Cathedral Bratislava'],
    sk_trn_kota: ['St. John the Baptist Cathedral Trnava'],
    sk_tre_kota: ['Parish Church of the Nativity Trenčín'],
    sk_nit_kota: ['St. Emmeram\'s Cathedral Nitra'],
    sk_zil_kota: ['Holy Trinity Cathedral Žilina'],
    sk_zil_liptov: ['St. Nicholas Church Liptovský Mikuláš'],
    sk_bb_kota: ['St. Francis Xavier Cathedral Banská Bystrica'],
    sk_pre_kota: ['Co-Cathedral of St. Nicholas Prešov'],
    sk_pre_tatras: ['Basilica of St. James Levoča (UNESCO)'],
    sk_kos_kota: ['Cathedral of St. Elizabeth Košice']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_SK, { luarNegeri: true, negara: 'sk', penduduk: PENDUDUK_SK }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('sk_slovakia', 'Slovakia (8/8 Kraje)', SK_DATA);
})(typeof window !== 'undefined' ? window : this);
