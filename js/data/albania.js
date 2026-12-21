/* albania.js — Peta Wilayah Republik Albania LENGKAP 12/12 Qark hingga level bashki/kota & desa.
   Menghubungkan Yunani (Kakavia), Makedonia Utara (Qafë Thanë), Montenegro (Hani i Hotit), serta Feri Laut Adriatik Durrës/Vlorë ↔ Italia. Zona waktu CET (UTC+1). */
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

  var AL_P = 'Republik Albania (12/12 Qark / County)';
  var AL_DATA = {
    al_tirana: bangun(AL_P, 'Tirana (Tirana, Kamëz, Vorë, Kavajë & Rrogozhinë)', [
      ['al_tia_kota', 'Tirana, Kamëz, Vorë, Kavajë & Rrogozhinë', 41.3275, 19.8187, 'kota', 'Skanderbeg Square|Blloku|Et\'hem Bey Mosque|Namazgah Mosque|Dajti|Kamëz|Vorë|Rinas Airport|Kavajë|Golem|Rrogozhinë']
    ]),
    al_durres: bangun(AL_P, 'Durrës (Durrës, Shijak, Krujë & Fushë-Krujë)', [
      ['al_dur_kota', 'Durrës Port, Shijak, Krujë & Fushë-Krujë', 41.3246, 19.4565, 'pesisir', 'Durrës Port (↔ Bari/Ancona Italia)|Plazhi Durrës|Sukth|Shijak|Manëz|Cape of Rodon|Fushë-Krujë|Krujë Castle']
    ]),
    al_shkoder: bangun(AL_P, 'Shkodër (Shkodër, Koplik, Theth, Pukë & Vau i Dejës)', [
      ['al_shk_kota', 'Shkodër, Velipojë, Koplik, Theth & Pukë', 42.0693, 19.5033, 'gunung', 'Shkodër Rozafa|Shirokë|Velipojë Beach|Vau i Dejës|Koman Lake|Koplik|Hani i Hotit (↔ Montenegro)|Theth Alps|Pukë|Fushë-Arrëz']
    ]),
    al_lezhe: bangun(AL_P, 'Lezhë (Lezhë, Shëngjin, Laç & Rrëshen Mirditë)', [
      ['al_lez_kota', 'Lezhë, Shëngjin, Laç, Milot & Rrëshen', 41.7836, 19.6436, 'pesisir', 'Lezhë Memorial|Shëngjin Beach|Rana e Hedhun|Tale|Patok Lagoon|Milot|Laç|Rrëshen|Rubik']
    ]),
    al_kukes: bangun(AL_P, 'Kukës (Kukës, Bajram Curri Tropojë, Valbona & Krumë Has)', [
      ['al_kuk_kota', 'Kukës, Morina, Krumë, Bajram Curri & Valbona', 42.0769, 20.4219, 'gunung', 'Kukës|Morina A1 (↔ Kosovo)|Shishtavec|Krumë Has|Fierzë Lake|Bajram Curri Tropojë|Valbona Valley']
    ]),
    al_diber: bangun(AL_P, 'Dibër (Peshkopi, Burrel, Bulqizë & Klos)', [
      ['al_dib_kota', 'Peshkopi, Maqellarë, Bulqizë, Burrel & Klos', 41.6850, 20.4289, 'gunung', 'Peshkopi|Mount Korab|Lura Lakes|Maqellarë|Bulqizë|Klos|Burrel Mat|Ulëz Lake']
    ]),
    al_elbasan: bangun(AL_P, 'Elbasan (Elbasan, Librazhd, Gramsh, Peqin, Cërrik & Belsh)', [
      ['al_elb_kota', 'Elbasan, Peqin, Cërrik, Belsh, Gramsh & Librazhd', 41.1125, 20.0822, 'bukit', 'Elbasan Castle|Peqin|Cërrik|Belsh Dumrea Lakes|Gramsh|Librazhd|Prrenjas|Shebenik Park']
    ]),
    al_fier: bangun(AL_P, 'Fier (Fier, Lushnjë, Patos, Roskovec, Mallakastër & Divjakë)', [
      ['al_fie_kota', 'Fier, Apollonia, Lushnjë, Divjakë & Ballsh', 40.7239, 19.5561, 'mulus', 'Fier|Apollonia Ancient City|Seman|Patos|Roskovec|Ballsh Mallakastër|Lushnjë|Divjakë-Karavasta Lagoon']
    ]),
    al_berat: bangun(AL_P, 'Berat (Berat, Kuçovë, Poliçan, Ura Vajgurore & Çorovodë Skrapar)', [
      ['al_ber_kota', 'Berat, Kuçovë, Poliçan & Çorovodë Osum Canyon', 40.7058, 19.9522, 'bukit', 'Berat Castle (UNESCO)|Mangalem|Gorica|Dimal (Ura Vajgurore)|Kuçovë|Poliçan|Çorovodë|Osum Canyon|Bogovë']
    ]),
    al_korce: bangun(AL_P, 'Korçë (Korçë, Pogradec, Bilisht, Ersekë & Maliq)', [
      ['al_kor_kota', 'Korçë, Pogradec, Voskopojë, Bilisht & Ersekë', 40.6186, 20.7808, 'gunung', 'Korçë Old Bazaar|Voskopojë|Dardhë|Maliq|Pogradec Lake Ohrid|Lin|Qafë Thanë (↔ Makedonia Utara)|Bilisht Kapshticë (↔ Yunani)|Ersekë Kolonjë']
    ]),
    al_vlore: bangun(AL_P, 'Vlorë (Vlorë, Orikum, Himarë, Sarandë, Ksamil & Delvinë)', [
      ['al_vlo_kota', 'Vlorë, Orikum, Dhërmi, Himarë, Sarandë & Butrint', 40.4661, 19.4914, 'pesisir', 'Vlorë Port|Narta Lagoon|Orikum|Llogara Pass|Dhërmi|Himarë|Qeparo|Borsh|Sarandë|Ksamil|Butrint (UNESCO)|Delvinë|Selenicë']
    ]),
    al_gjirokaster: bangun(AL_P, 'Gjirokastër (Gjirokastër, Tepelenë, Përmet, Memaliaj & Kakavia)', [
      ['al_gjr_kota', 'Gjirokastër, Libohovë, Tepelenë, Përmet & Kakavia', 40.0758, 20.1389, 'bukit', 'Gjirokastër Castle (UNESCO)|Libohovë|Blue Eye (Syri i Kaltër)|Kakavia (↔ Yunani)|Tepelenë|Memaliaj|Këlcyrë|Përmet Benja Thermal']
    ])
  };

  /* Sensus resmi INSTAT 2023/2024: ~2,402,000 jiwa */
  var PENDUDUK_AL = {
    al_tirana: 758000, al_durres: 245000, al_fier: 240000, al_elbasan: 232000,
    al_shkoder: 165000, al_vlore: 158000, al_korce: 173000, al_lezhe: 102000,
    al_berat: 108000, al_diber: 107000, al_kukes: 62000, al_gjirokaster: 52000
  };
  var IBADAH_AL = {
    al_tia_kota: ['Et\'hem Bey Mosque Tirana', 'Namazgah Great Mosque Tirana'],
    al_dur_kota: ['Great Mosque of Durrës', 'St. Lucia Co-Cathedral'],
    al_shk_kota: ['Ebu Bekr Mosque Shkodër', 'Lead Mosque Shkodër'],
    al_lez_kota: ['Church of St. Nicholas Lezhë', 'Lezhë Mosque'],
    al_kuk_kota: ['Kukës Great Mosque'],
    al_dib_kota: ['Peshkopi Great Mosque'],
    al_elb_kota: ['King Mosque Elbasan', 'Naziresha Mosque'],
    al_fie_kota: ['Fier Great Mosque', 'St. George Church Fier'],
    al_ber_kota: ['Lead Mosque Berat', 'King Mosque Berat'],
    al_kor_kota: ['Iljaz Mirahori Mosque Korçë'],
    al_vlo_kota: ['Muradie Mosque Vlorë'],
    al_gjr_kota: ['Bazaar Mosque Gjirokastër']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_AL, { luarNegeri: true, negara: 'al', penduduk: PENDUDUK_AL }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('al_albania', 'Albania (12/12 Qark)', AL_DATA);
})(typeof window !== 'undefined' ? window : this);
