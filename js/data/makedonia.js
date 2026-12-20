/* makedonia.js — Peta Wilayah Republik Makedonia Utara LENGKAP 8/8 Region Statistik hingga level opština/kota & desa.
   Menghubungkan Serbia (Tabanovce), Bulgaria (Deve Bair), Yunani (Evzoni), dan Albania (Qafë Thanë). Zona waktu CET (UTC+1). */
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

  var MK_P = 'Makedonia Utara (8/8 Region)';
  var MK_DATA = {
    mk_skopje: bangun(MK_P, 'Skopje Region (Ibu Kota · 10 Munisipalitas & Ngarai Matka)', [
      ['mk_skp_kota', 'Skopje Centar, Čair, Aerodrom, Karpoš & Matka', 41.9981, 21.4254, 'kota', 'Macedonia Square|Old Bazaar Čair|Mustafa Pasha Mosque|Vodno Mountain|Matka Canyon|Aerodrom|Karpoš|Gazi Baba|Petrovec Airport|Aračinovo']
    ]),
    mk_polog: bangun(MK_P, 'Polog (Tetovo, Gostivar, Popova Šapka & Mavrovo)', [
      ['mk_pol_kota', 'Tetovo, Gostivar, Bogovinje, Tearce & Mavrovo', 42.0069, 20.9715, 'gunung', 'Tetovo Šarena Džamija|Popova Šapka|Tearce|Jegunovce|Želino|Bogovinje|Vrapčište|Gostivar|Mavrovo Lake|Rostuše']
    ]),
    mk_baratdaya: bangun(MK_P, 'Southwest / Ohrid (Ohrid, Struga, Kičevo, Debar & Makedonski Brod)', [
      ['mk_sw_kota', 'Ohrid, Struga, Kičevo, Debar & Qafë Thanë', 41.1231, 20.8016, 'gunung', 'Ohrid Old Town (UNESCO)|St. John Kaneo|Sveti Naum|Peštani|Struga|Vevčani|Qafë Thanë (↔ Albania)|Debar|Kičevo|Makedonski Brod']
    ]),
    mk_pelagonia: bangun(MK_P, 'Pelagonia (Bitola, Prilep, Resen Prespa, Kruševo & Demir Hisar)', [
      ['mk_pel_kota', 'Bitola, Prilep, Resen, Kruševo & Demir Hisar', 41.0297, 21.3292, 'bukit', 'Bitola Širok Sokak|Heraclea Lyncestis|Pelister Park|Medžitlija (↔ Yunani)|Resen Lake Prespa|Prilep Markovi Kuli|Kruševo|Demir Hisar|Krivogaštani']
    ]),
    mk_vardar: bangun(MK_P, 'Vardar (Veles, Kavadarci, Negotino, Demir Kapija & Sveti Nikole)', [
      ['mk_var_kota', 'Veles, Kavadarci, Negotino, Demir Kapija & Sveti Nikole', 41.7156, 21.7756, 'tol', 'Veles|Gradsko Stobi|Kavadarci|Tikveš Lake|Negotino|Demir Kapija Gorge|Sveti Nikole|Lozovo|Čaška']
    ]),
    mk_tenggara: bangun(MK_P, 'Southeast (Strumica, Gevgelija, Radoviš, Valandovo & Dojran)', [
      ['mk_se_kota', 'Strumica, Gevgelija, Radoviš, Valandovo & Dojran', 41.4375, 22.6433, 'tol', 'Strumica|Smolare Falls|Novo Selo (↔ Bulgaria)|Radoviš|Valandovo|Dojran Lake|Gevgelija|Bogorodica/Evzoni (↔ Yunani)|Bogdanci']
    ]),
    mk_timur: bangun(MK_P, 'East Region (Štip, Kočani, Vinica, Probištip, Delčevo & Berovo)', [
      ['mk_est_kota', 'Štip, Kočani, Vinica, Delčevo, Pehčevo & Berovo', 41.7458, 22.1958, 'bukit', 'Štip Isar Fortress|Probištip Kratovo Road|Kočani|Vinica|Makedonska Kamenica|Delčevo|Pehčevo|Berovo Lake']
    ]),
    mk_timurlaut: bangun(MK_P, 'Northeast (Kumanovo, Kriva Palanka, Kratovo & Tabanovce)', [
      ['mk_ne_kota', 'Kumanovo, Kriva Palanka, Kratovo & Tabanovce', 42.1322, 21.7144, 'tol', 'Kumanovo|Tabanovce E75 (↔ Serbia)|Lipkovo|Staro Nagoričane Kokino|Kratovo|Rankovce|Kriva Palanka|Deve Bair (↔ Bulgaria)']
    ])
  };

  var PENDUDUK_MK = {
    mk_skopje: 607000, mk_polog: 251000, mk_pelagonia: 210000, mk_tenggara: 148000,
    mk_timurlaut: 152000, mk_baratdaya: 177000, mk_timur: 150000, mk_vardar: 138000
  };
  var IBADAH_MK = {
    mk_skp_kota: ['Mustafa Pasha Mosque Skopje', 'Sultan Murad Mosque Skopje'],
    mk_pol_kota: ['Šarena Džamija (Painted Mosque) Tetovo'],
    mk_sw_kota: ['Church of St. Sophia Ohrid', 'Ali Pasha Mosque Ohrid'],
    mk_pel_kota: ['Ishak Çelebi Mosque Bitola'],
    mk_var_kota: ['Church of St. Panteleimon Veles'],
    mk_se_kota: ['Orta Mosque Strumica'],
    mk_est_kota: ['Husamedin Pasha Mosque Štip'],
    mk_ne_kota: ['Tatar Sinan Beg Mosque Kumanovo']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_MK, { luarNegeri: true, negara: 'mk', penduduk: PENDUDUK_MK }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('mk_makedonia', 'Makedonia Utara (8/8 Region)', MK_DATA);
})(typeof window !== 'undefined' ? window : this);
