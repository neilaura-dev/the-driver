/* togo.js — Peta Wilayah Republik Togo LENGKAP 5 Region (Maritime Lomé, Plateaux Atakpamé, Centrale Sokodé, Kara, Savanes Dapaong). */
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

  var P_TG = 'Togo (Lomé–Kpalimé–Sokodé–Kara–Dapaong)';
  var TG_DATA = {
    tg_lome: bangun(P_TG, 'Maritime & Plateaux (Lomé–Aného–Kpalimé–Atakpamé ↔ Ghana/Benin)', [
      ['tg_lfw_kota', 'Lomé, Aného, Togoville, Kpalimé & Atakpamé', 6.1375, 1.2123, 'pesisir', 'Lomé Pusat (Grand Marché)|Pelabuhan Lomé|Kodjoviakopé (↔ Aflao Ghana)|Baguida|Aného|Sanvee Condji (↔ Hillacondji Benin)|Togoville|Tsévié|Kpalimé (Gunung Agou)|Atakpamé']
    ]),
    tg_kara: bangun(P_TG, 'Centrale, Kara & Savanes (Sokodé–Kara–Koutammakou–Dapaong ↔ Burkina Faso)', [
      ['tg_kr_kota', 'Sokodé, Kara, Kanté & Dapaong', 9.5511, 1.1861, 'bukit', 'Sokodé|Tchamba|Bassar|Kara|Niamtougou|Koutammakou (UNESCO)|Mango|Dapaong|Cinkassé (↔ Bittou Burkina Faso)']
    ])
  };

  var PENDUDUK_TG = { tg_lome: 5400000, tg_kara: 3800000 };
  var IBADAH_TG = { tg_lfw_kota: ['Grande Mosquée de Lomé', 'Cathédrale du Sacré-Cœur Lomé'] };

  var a = ['tg_utama', P_TG, TG_DATA, null, IBADAH_TG, { luarNegeri: true, negara: 'tg', penduduk: PENDUDUK_TG }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
})(typeof window !== 'undefined' ? window : this);
