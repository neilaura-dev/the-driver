/* siprus.js — Peta Wilayah Republik Siprus LENGKAP 6/6 Distrik hingga level munisipalitas & desa.
   Terhubung lewat Feri Laut Mediterania Taşucu/Mersin (Turki) ↔ Kyrenia & Limassol ↔ Piraeus (Yunani). Zona waktu EET (UTC+2). */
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

  var CY_P = 'Republik Siprus (6/6 Distrik)';
  var CY_DATA = {
    cy_nicosia: bangun(CY_P, 'Nicosia / Lefkosia (Ibu Kota, Strovolos, Morphou & Troodos Utara)', [
      ['cy_nic_kota', 'Nicosia, Strovolos, Lakatamia, Morphou & Kakopetria', 35.1856, 33.3823, 'kota', 'Nicosia Venetian Walls|Ledra Street|Selimiye Mosque|Strovolos|Lakatamia|Engomi|Dali|Morphou (Güzelyurt)|Kakopetria|Pedoulas', 1]
    ]),
    cy_kyrenia: bangun(CY_P, 'Kyrenia / Girne (Pelabuhan Feri ↔ Taşucu Turki, Lapta & Bellapais)', [
      ['cy_kyr_kota', 'Kyrenia Harbour, Bellapais, Lapta & Alsancak', 35.3411, 33.3189, 'pesisir', 'Kyrenia Harbour (↔ Taşucu Turki)|Kyrenia Castle|Bellapais Abbey|St. Hilarion|Alsancak|Lapta|Çatalköy|Esentepe|Karşıyaka', 1]
    ]),
    cy_limassol: bangun(CY_P, 'Limassol / Lemesos (Pelabuhan Utama, Kourion & Pegunungan Troodos)', [
      ['cy_lim_kota', 'Limassol, Germasogeia, Kourion & Omodos', 34.6851, 33.0442, 'pesisir', 'Limassol Marina|Limassol Port|Germasogeia|Ypsonas|Kolossi Castle|Kourion Ancient|Pissouri|Platres|Omodos|Mount Olympus', 1]
    ]),
    cy_larnaca: bangun(CY_P, 'Larnaca (Bandara Internasional, Hala Sultan Tekke & Lefkara)', [
      ['cy_lar_kota', 'Larnaca, Aradippou, Pervolia, Zygi & Lefkara', 34.9003, 33.6232, 'pesisir', 'Finikoudes Larnaca|Hala Sultan Tekke|Larnaca Airport|Aradippou|Livadia|Kiti|Pervolia|Zygi|Lefkara Village|Choirokoitia (UNESCO)', 1]
    ]),
    cy_paphos: bangun(CY_P, 'Paphos (Kota Pusaka UNESCO, Coral Bay & Polis Akamas)', [
      ['cy_paf_kota', 'Paphos, Geroskipou, Peyia Coral Bay & Polis', 34.7754, 32.4245, 'pesisir', 'Kato Paphos (UNESCO)|Tomb of the Kings|Geroskipou|Petra tou Romiou|Peyia Coral Bay|Polis Chrysochous|Latchi|Akamas Peninsula|Panagia', 1]
    ]),
    cy_famagusta: bangun(CY_P, 'Famagusta / Ammochostos (Famagusta, Ayia Napa, Protaras & Karpas)', [
      ['cy_fam_kota', 'Famagusta, Salamis, Paralimni, Ayia Napa & Karpas', 35.1264, 33.9411, 'pesisir', 'Famagusta Othello Castle|Salamis Ruins|Paralimni|Protaras|Ayia Napa|Cape Greco|Deryneia|İskele (Trikomo)|Dipkarpaz Golden Beach', 1]
    ])
  };

  /* Total seluruh pulau Siprus (RoC ~925k + Siprus Utara ~335k ≈ 1,260,000 jiwa) */
  var PENDUDUK_CY = {
    cy_nicosia: 410000, cy_limassol: 268000, cy_larnaca: 162000,
    cy_paphos: 106000, cy_famagusta: 192000, cy_kyrenia: 122000
  };
  var IBADAH_CY = {
    cy_nic_kota: ['Selimiye Mosque Nicosia', 'St. John Cathedral Nicosia'],
    cy_kyr_kota: ['Ağa Cafer Pasha Mosque Kyrenia'],
    cy_lim_kota: ['Grand Mosque of Limassol (Cami Kebir)'],
    cy_lar_kota: ['Hala Sultan Tekke Larnaca', 'Church of Saint Lazarus'],
    cy_paf_kota: ['Ayios Georgios Cathedral Paphos', 'Cami Kebir Paphos'],
    cy_fam_kota: ['Lala Mustafa Pasha Mosque Famagusta']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_CY, { luarNegeri: true, negara: 'cy', penduduk: PENDUDUK_CY }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('cy_siprus', 'Siprus (6/6 Distrik Mediterania Timur)', CY_DATA);
})(typeof window !== 'undefined' ? window : this);
