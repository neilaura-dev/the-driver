/* montenegro.js — Peta Wilayah Montenegro (Crna Gora) LENGKAP 25/25 Munisipalitas hingga level kota & desa.
   Menghubungkan Albania (Hani i Hotit), Serbia (Dobrakovo), Bosnia (Šćepan Polje/Klobuk), dan Kroasia (Debeli Brijeg). Zona waktu CET (UTC+1). */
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

  var MT = 'Montenegro Tengah & Ibu Kota (5 Munisipalitas)';
  var ME_TENGAH = {
    me_podgorica: bangun(MT, 'Podgorica (Ibu Kota · Stara Varoš, Zabjelo & Kuči)', [
      ['me_tgd_kota', 'Podgorica Center, Stara Varoš, Masline & Bioče', 42.4304, 19.2594, 'kota', 'Independence Square Podgorica|Stara Varoš Osmanagić Mosque|Millennium Bridge|Zabjelo|Tološi|Masline|Bioče|Medun Kuči']
    ]),
    me_cetinje: bangun(MT, 'Cetinje (Ibu Kota Kerajaan Lama, Njeguši & Rijeka Crnojevića)', [
      ['me_cet_kota', 'Cetinje, Lovćen, Njeguši & Rijeka Crnojevića', 42.3906, 18.9142, 'gunung', 'Cetinje Monastery|Lovćen Ivanova Korita|Njeguši|Rijeka Crnojevića|Karuc|Čevo']
    ]),
    me_danilovgrad: bangun(MT, 'Danilovgrad (Danilovgrad, Spuž & Biara Tebing Ostrog)', [
      ['me_dan_kota', 'Danilovgrad, Spuž, Martinići & Ostrog', 42.5536, 19.1461, 'bukit', 'Danilovgrad|Spuž|Martinići|Bandić|Ostrog Monastery|Bogetići']
    ]),
    me_niksic: bangun(MT, 'Nikšić (Nikšić, Krupac, Vidrovan, Vilusi & Klobuk)', [
      ['me_nik_kota', 'Nikšić, Krupac, Slano, Grahovo & Vilusi', 42.7731, 18.9445, 'bukit', 'Nikšić Bedem|Krupac Lake|Slano Lake|Vidrovan|Vučje Ski|Vilusi|Grahovo|Klobuk (↔ Bosnia)']
    ]),
    me_zeta: bangun(MT, 'Zeta & Tuzi (Golubovci, Vranjina Skadar & Pos Božaj ↔ Albania)', [
      ['me_tuz_kota', 'Golubovci, Mataguži, Tuzi, Dinoša & Božaj', 42.3656, 19.3314, 'mulus', 'Golubovci Airport|Mojanovići|Mataguži|Vranjina Skadar|Tuzi|Dinoša|Božaj (↔ Hani i Hotit Albania)']
    ])
  };

  var MP = 'Pesisir Adriatik Montenegro (6 Munisipalitas)';
  var ME_PESISIR = {
    me_kotor: bangun(MP, 'Kotor (Teluk Kotor UNESCO: Kotor, Dobrota, Perast & Risan)', [
      ['me_kot_kota', 'Kotor, Dobrota, Prčanj, Perast & Risan', 42.4247, 18.7712, 'pesisir', 'Kotor Old Town (UNESCO)|Dobrota|Prčanj|Stoliv|Perast|Risan|Morinj|Bigova']
    ]),
    me_tivat: bangun(MP, 'Tivat (Porto Montenegro, Krašići & Semenanjung Luštica)', [
      ['me_tiv_kota', 'Tivat, Porto Montenegro, Donja Lastva & Luštica', 42.4364, 18.6961, 'pesisir', 'Porto Montenegro|Tivat Airport|Donja Lastva|Lepetane Ferry|Krašići|Radovići|Luštica Bay']
    ]),
    me_hercegnovi: bangun(MP, 'Herceg Novi (Igalo, Bijela, Kamenari & Debeli Brijeg)', [
      ['me_hn_kota', 'Herceg Novi, Igalo, Meljine, Bijela & Debeli Brijeg', 42.4531, 18.5375, 'pesisir', 'Herceg Novi Old Town|Igalo|Debeli Brijeg (↔ Dubrovnik Kroasia)|Meljine|Zelenika|Kumbor|Đenovići|Baošići|Bijela (ME)|Kamenari']
    ]),
    me_budva: bangun(MP, 'Budva (Budva, Bečići, Sveti Stefan & Petrovac)', [
      ['me_bud_kota', 'Budva, Bečići, Rafailovići, Sveti Stefan & Petrovac', 42.2864, 18.8400, 'pesisir', 'Budva Stari Grad|Jaz Beach|Bečići|Rafailovići|Pržno|Sveti Stefan|Petrovac|Buljarica']
    ]),
    me_bar: bangun(MP, 'Bar (Bar, Stari Bar, Sutomore, Čanj & Virpazar Skadar)', [
      ['me_bar_kota', 'Bar Port, Stari Bar, Sutomore, Dobra Voda & Virpazar', 42.0931, 19.1003, 'pesisir', 'Bar Port|Islamic Center Bar|Stari Bar|Šušanj|Sutomore|Čanj|Dobra Voda|Utjeha|Virpazar Skadar']
    ]),
    me_ulcinj: bangun(MP, 'Ulcinj (Ulcinj, Velika Plaža, Ada Bojana, Vladimir & Sukobin)', [
      ['me_ulc_kota', 'Ulcinj, Štoj, Ada Bojana, Vladimir & Sukobin', 41.9294, 19.2244, 'pesisir', 'Ulcinj Old Town|Valdanos|Velika Plaža|Donji Štoj|Ada Bojana|Vladimir|Sukobin (↔ Shkodër Albania)']
    ])
  };

  var MU = 'Pegunungan Utara Montenegro: Durmitor & Tara (14 Munisipalitas)';
  var ME_UTARA = {
    me_zabljak: bangun(MU, 'Žabljak (Durmitor UNESCO, Crno Jezero & Đurđevića Tara)', [
      ['me_zab_kota', 'Žabljak, Crno Jezero, Virak & Đurđevića Tara', 43.1544, 19.1233, 'gunung', 'Žabljak|Crno Jezero (Black Lake)|Savin Kuk|Virak|Njegovuđa|Đurđevića Tara Bridge']
    ]),
    me_pljevlja: bangun(MU, 'Pljevlja (Pljevlja, Gradac, Kosanica & Metaljka)', [
      ['me_plj_kota', 'Pljevlja, Gradac, Kosanica & Šula', 43.3567, 19.3584, 'gunung', 'Pljevlja Husein-paša Mosque|Holy Trinity|Gradac|Šula|Kosanica|Odžak (ME)|Ranče (↔ Serbia)']
    ]),
    me_bijelopolje: bangun(MU, 'Bijelo Polje (Bijelo Polje, Nedakusi, Bistrica & Dobrakovo)', [
      ['me_bp_kota', 'Bijelo Polje, Nedakusi, Ravna Rijeka & Dobrakovo', 43.0383, 19.7475, 'bukit', 'Bijelo Polje|Nedakusi|Sutivan|Dobrakovo (↔ Serbia)|Ravna Rijeka|Bistrica|Tomaševo']
    ]),
    me_kolasin: bangun(MU, 'Kolašin (Kolašin, Biogradska Gora, Mateševo & Morača)', [
      ['me_kol_kota', 'Kolašin, Jezerine, Mateševo & Manastir Morača', 42.8223, 19.5165, 'gunung', 'Kolašin|Biogradska Gora|Jezerine Ski 1450|Mateševo Tol|Crkvine|Manastir Morača']
    ]),
    me_mojkovac: bangun(MU, 'Mojkovac (Mojkovac, Polja, Bistrica & Ngarai Tara)', [
      ['me_moj_kota', 'Mojkovac, Polja, Podbišće & Dobrilovina', 42.9604, 19.5833, 'gunung', 'Mojkovac|Polja|Podbišće|Stevanovac|Prošćenje|Dobrilovina Tara']
    ]),
    me_berane: bangun(MU, 'Berane (Berane, Buče, Lubnice & Šekular)', [
      ['me_ber_kota', 'Berane, Buče, Polica, Lubnice & Jelovica', 42.8425, 19.8733, 'gunung', 'Berane|Đurđevi Stupovi|Buče|Polica|Lubnice|Jelovica|Šekular']
    ]),
    me_rozaje: bangun(MU, 'Rožaje (Rožaje, Bać, Bukovica & Celah Kula)', [
      ['me_roz_kota', 'Rožaje, Ibarac, Bać, Kalače & Kula Pass', 42.8328, 20.1664, 'gunung', 'Rožaje|Ibarac|Kalače|Bać|Bukovica (Rožaje)|Dračenovac (↔ Serbia)|Kula Pass']
    ]),
    me_plav: bangun(MU, 'Plav & Gusinje (Danau Plav, Murino, Gusinje & Grebaje)', [
      ['me_pla_kota', 'Plav, Brezojevice, Murino, Gusinje & Vusanje', 42.5969, 19.9456, 'gunung', 'Plav Lake|Brezojevice|Murino|Gusinje|Ali Pasha Springs|Vusanje|Grebaje Prokletije']
    ]),
    me_andrijevica: bangun(MU, 'Andrijevica & Petnjica (Komovi, Trešnjevik & Bihor)', [
      ['me_and_kota', 'Andrijevica, Slatina, Konjuhe & Petnjica', 42.7339, 19.7919, 'gunung', 'Andrijevica|Slatina (ME)|Konjuhe Komovi|Trešnjevik|Petnjica|Tucanje|Trpezi']
    ]),
    me_pluzine: bangun(MU, 'Plužine (Danau Piva, Trsa, Crkvičko Polje & Šćepan Polje)', [
      ['me_plz_kota', 'Plužine, Goransko, Trsa & Šćepan Polje', 43.1528, 18.8394, 'gunung', 'Plužine Piva Lake|Piva Monastery|Goransko|Trsa|Mratinje Dam|Šćepan Polje (↔ Bosnia)']
    ]),
    me_savnik: bangun(MU, 'Šavnik (Šavnik, Boan, Komarnica & Ngarai Nevidio)', [
      ['me_sav_kota', 'Šavnik, Boan, Pošćenje & Komarnica', 42.9564, 19.0967, 'gunung', 'Šavnik|Pošćenje|Nevidio Canyon|Komarnica|Boan|Bukovica (Šavnik)']
    ])
  };

  var PENDUDUK_ME = {
    me_podgorica: 186000, me_niksic: 67000, me_bar: 46000, me_bijelopolje: 41000, me_hercegnovi: 31000,
    me_budva: 26000, me_berane: 25000, me_pljevlja: 24000, me_rozaje: 23000, me_kotor: 22000,
    me_ulcinj: 21000, me_danilovgrad: 18000, me_tivat: 16000, me_zeta: 29000, me_cetinje: 14500,
    me_plav: 14000, me_kolasin: 7200, me_mojkovac: 6800, me_andrijevica: 9200, me_zabljak: 3100,
    me_pluzine: 2400, me_savnik: 1600
  };
  var IBADAH_ME = {
    me_tgd_kota: ['Osmanagić Mosque Podgorica', 'Starodoganjska Mosque'],
    me_cet_kota: ['Cetinje Monastery'],
    me_dan_kota: ['Ostrog Monastery Danilovgrad'],
    me_nik_kota: ['Cathedral of St. Basil of Ostrog Nikšić'],
    me_tuz_kota: ['Nizamska Mosque Tuzi'],
    me_kot_kota: ['Cathedral of Saint Tryphon Kotor'],
    me_tiv_kota: ['St. Sava Church Tivat'],
    me_hn_kota: ['Savina Monastery Herceg Novi'],
    me_bud_kota: ['Holy Trinity Church Budva'],
    me_bar_kota: ['Islamic Cultural Center Bar'],
    me_ulc_kota: ['Sailors\' Mosque Ulcinj'],
    me_zab_kota: ['Holy Transfiguration Church Žabljak'],
    me_plj_kota: ['Husein-paša Mosque Pljevlja'],
    me_bp_kota: ['Gušmirska Mosque Bijelo Polje'],
    me_kol_kota: ['Morača Monastery Kolašin'],
    me_moj_kota: ['Holy Ascension Church Mojkovac'],
    me_ber_kota: ['Đurđevi Stupovi Monastery Berane'],
    me_roz_kota: ['Sultan Murat II Mosque Rožaje'],
    me_pla_kota: ['Redžepagića Mosque Plav'],
    me_and_kota: ['St. Michael Church Andrijevica'],
    me_plz_kota: ['Piva Monastery Plužine'],
    me_sav_kota: ['Bijela Monastery Šavnik']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_ME, { luarNegeri: true, negara: 'me', penduduk: PENDUDUK_ME }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('me_tengah', 'Montenegro Tengah & Ibu Kota (5 Munisipalitas)', ME_TENGAH);
  daftar('me_pesisir', 'Montenegro Pesisir Adriatik (6 Munisipalitas)', ME_PESISIR);
  daftar('me_utara', 'Montenegro Pegunungan Utara (11 Area / 14 Munisipalitas)', ME_UTARA);
})(typeof window !== 'undefined' ? window : this);
