/* kenya.js — Peta Wilayah Republik Kenya LENGKAP (Nairobi, Mombasa, Kisumu, Nakuru, Eldoret, Maasai Mara, Lamu, Garissa & Turkana). */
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

  var P_TGH = 'Nairobi Raya & Dataran Tinggi Tengah (Nairobi–Thika–Nyeri–Mount Kenya)';
  var KE_TGH = {
    ke_nairobi: bangun(P_TGH, 'Nairobi (Ibu Kota Kenya), Kiambu, Machakos & Nyeri', [
      ['ke_nbo_kota', 'Nairobi (CBD–Westlands–Karen), Bandara JKIA, Thika & Nyeri', -1.2921, 36.8219, 'kota', 'Nairobi CBD|Westlands|Kilimani|Karen|Lang\'ata (Nairobi National Park)|Bandara Jomo Kenyatta (JKIA)|Thika|Kiambu|Machakos|Nyeri|Nanyuki (Gunung Kenya)|Embu|Meru']
    ])
  };

  var P_PES = 'Pesisir Samudra Hindia Kenya (Mombasa–Diani–Malindi–Lamu)';
  var KE_PES = {
    ke_mombasa: bangun(P_PES, 'Mombasa, Kwale (Diani), Kilifi (Malindi) & Lamu', [
      ['ke_mba_kota', 'Mombasa (Fort Jesus), Diani Beach, Malindi & Pulau Lamu', -4.0435, 39.6682, 'pesisir', 'Pulau Mombasa (Old Town & Fort Jesus UNESCO)|Nyali|Likoni Ferry|Kilindini Port|Diani Beach (Kwale)|Lunga Lunga (↔ Tanga Tanzania)|Kilifi|Watamu|Malindi|Kota Tua Lamu (UNESCO)|Voi (Tsavo)']
    ])
  };

  var P_RIFT = 'Lembah Rift, Danau Victoria & Kenya Utara (Nakuru–Kisumu–Eldoret–Maasai Mara–Turkana)';
  var KE_RIFT = {
    ke_rift: bangun(P_RIFT, 'Nakuru, Naivasha, Narok (Maasai Mara) & Eldoret', [
      ['ke_nk_kota', 'Nakuru, Naivasha, Maasai Mara, Eldoret & Namanga (↔ Tanzania)', -0.3031, 36.0800, 'bukit', 'Nakuru (Danau Nakuru)|Naivasha|Hell\'s Gate|Narok|Maasai Mara National Reserve|Kericho|Eldoret|Kitale|Namanga Border (↔ Arusha Tanzania)|Amboseli']
    ]),
    ke_kisumu: bangun(P_RIFT, 'Kisumu (Danau Victoria), Kakamega, Busia (↔ Uganda) & Garissa–Turkana', [
      ['ke_ksm_kota', 'Kisumu, Kakamega, Busia, Malaba, Moyale & Lodwar', -0.0917, 34.7680, 'mulus', 'Kisumu (Danau Victoria)|Homa Bay|Kisii|Kakamega|Busia (↔ Uganda)|Malaba (↔ Uganda)|Lodwar (Danau Turkana)|Marsabit|Moyale (↔ Ethiopia)|Garissa']
    ])
  };

  var PENDUDUK_KE = { ke_nairobi: 15800000, ke_mombasa: 6200000, ke_rift: 16500000, ke_kisumu: 16800000 };
  var IBADAH_KE = {
    ke_nbo_kota: ['Jamia Mosque Nairobi', 'Holy Family Basilica Nairobi'],
    ke_mba_kota: ['Mandhry Mosque Mombasa', 'Riyadha Mosque Lamu']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_KE, { luarNegeri: true, negara: 'ke', penduduk: PENDUDUK_KE }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('ke_tengah', P_TGH, KE_TGH);
  daftar('ke_pesisir', P_PES, KE_PES);
  daftar('ke_rift_barat', P_RIFT, KE_RIFT);
})(typeof window !== 'undefined' ? window : this);
