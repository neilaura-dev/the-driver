/* diri.js — kebutuhan pemain (kenyang, minum, stamina, melek), kos dan isinya, token listrik kos, makan dan tidur.
   Angka bertanda "setelan" disetel lewat uji main; harga dari data nyata.js. */
(function (g) {
  'use strict';
  var N = g.KK_NYATA, KAL = g.KK_KAL;
  /* turun per jam saat bangun (setelan) */
  var TURUN = { kenyang: 2.2, minum: 3.4, stamina: 2.94 }; /* P105: makan 3x sehari, kuat puasa seharian */

  function rp(n) { return 'Rp' + Math.round(n).toLocaleString('id-ID'); }
  function blnNo(n) { var t = KAL.tgl(n); return t.y * 12 + t.m; }
  var UMK_KALTENG_2026 = {
    palangkaraya: 3525154, kotawaringinbarat: 3700658, sukamara: 3716340, lamandau: 3781317,
    seruyan: 3870690, kotawaringintimur: 3559112, katingan: 3561258, pulangpisau: 3481226,
    kapuas: 3473621, gunungmas: 3544506, baritoselatan: 3829097, baritotimur: 3498701,
    baritoutara: 3900362, murungraya: 3968616
  };
  /* Perkiraan UMK Kaltim (bukan angka resmi), dipakai bila kabupaten dipilih lewat Peta Wilayah */
  var UMK_KALTIM = {
    samarinda: 3960000, balikpapan: 3980000, bontang: 4050000, ikn: 3900000, ppu: 3900000, paser: 3900000,
    kukar: 3950000, kubar: 3900000, mahakamulu: 3850000, kutim: 4150000, berau: 4050000
  };
  /* Perkiraan UMK Kalsel (bukan angka resmi) */
  var UMK_KALSEL = {
    banjarmasin: 3900000, banjarbaru: 3820000, kabbanjar: 3800000, baritokuala: 3700000, tanahlaut: 3850000, tapin: 3750000,
    hss: 3650000, hst: 3650000, hsu: 3650000, balangan: 3800000, tabalong: 3900000, tanahbumbu: 3950000, kotabaru: 3900000
  };
  /* Perkiraan UMK Kaltara (bukan angka resmi) */
  var UMK_KALTARA = { tanjungselor: 3680000, tarakan: 3800000, tanatidung: 3650000, malinau: 3720000, nunukan: 3650000 };
  /* Perkiraan UMK Aceh 2026 */
  var UMK_ACEH = { bandaaceh: 4070000, sabang: 3920000, lhokseumawe: 3860000, langsa: 3820000, subulussalam: 3800000 };
  /* Perkiraan UMK Sumatera Utara 2026 */
  var UMK_SUMUT = { medan: 4335198, deliserdang: 3945000, batubara: 3820000, kisaran: 3580000, siantar: 3420000, tebingtinggi: 3410000, binjai: 3420000, rantauprapat: 3560000, labuhanbatuutara: 3520000, labuhanbatuselatan: 3540000, padangsidimpuan: 3420000, sibolga: 3580000, tanjungbalai: 3440000, karo: 3650000 };
  /* Perkiraan UMK Sumatera Barat 2026 */
  var UMK_SUMBAR = { padang: 3180000, bukittinggi: 3150000, payakumbuh: 3100000, padangpanjang: 3100000, kotasolok: 3100000, sawahlunto: 3100000, pariaman: 3080000, dharmasraya: 3180000 };
  /* Perkiraan UMK Riau 2026 */
  var UMK_RIAU = { pekanbaru: 3998179, dumai: 4431174, bengkalis: 4120000, siak: 4001327, pelalawan: 3894260, kampar: 3890000, rokanhulu: 3810000, rokanhilir: 3780000, inhu: 3988000, inhil: 3710000, kuansing: 3949466, meranti: 3642000 };
  /* Perkiraan UMK Kepulauan Riau 2026 */
  var UMK_KEPRI = { batam: 4989600, bintan: 4207762, karimun: 3956475, tanjungpinang: 3890000, anambas: 4084919, natuna: 3628002, lingga: 3623654 };
  /* Perkiraan UMK Jambi 2026 */
  var UMK_JAMBI = { jambi: 3850000, bungo: 3560000, tanjabbarat: 3580000, sarolangun: 3520000, batanghari: 3500000, muarojambi: 3560000, tebo: 3480000, merangin: 3480000, kerinci: 3460000, sungaipenuh: 3460000, tanjabtimur: 3460000 };
  /* Perkiraan UMK Sumatera Selatan 2026 */
  var UMK_SUMSEL = { palembang: 4160000, muaraenim: 4120000, muba: 4040000, prabumulih: 3980000, banyuasin: 3980000, oki: 3960000, oganilir: 3960000, pali: 3960000, musirawas: 3980000, muratara: 3960000, lahat: 3960000, oku: 3960000, okutimur: 3960000, okuselatan: 3950000, lubuklinggau: 3960000, pagaralam: 3950000, empatlawang: 3950000 };
  /* Perkiraan UMK Kep. Bangka Belitung 2026 */
  var UMK_BABEL = { pangkalpinang: 4100000, bangka: 4100000, bangkabarat: 4100000, bangkatengah: 4100000, bangkaselatan: 4100000, belitung: 4100000, belitungtimur: 4100000 };
  /* P196: kab/kota hasil bangkitan (di luar N.kota) berbasis harga 2026, disesuaikan ke tahun game */
  function skalaKota(S, k) { var SJ = g.KK_SEJARAH; if (!SJ || !SJ.fh) return k; var f = SJ.fh(S), w = SJ.fu(S); k.makan = Math.round(k.makan * f / 500) * 500; k.kos = Math.round(k.kos * f / 25000) * 25000; k.umk = Math.round(k.umk * w / 1000) * 1000; return k; }
  function kotaId(S, id) {
    var k = N.kota.filter(function (x) { return x.id === id; })[0];
    if (k) return k;
    var km = kotaIdMentah(S, id);
    if (km && km.ln) return km; /* P607: kota luar negeri sudah memakai UMR & biaya tahun berjalan negara tsb (hindari skala ganda Indonesia) */
    return N.kota.indexOf(km) >= 0 ? km : skalaKota(S, km);
  }
  function kotaIdMentah(S, id) {
    var kb = g.KK_WILAYAH && (g.KK_WILAYAH.kab ? g.KK_WILAYAH.kab(id) : (g.KK_WILAYAH.kalbar && g.KK_WILAYAH.kalbar[id]));
    if (kb) {
      var negKb = (g.KK_LN && g.KK_LN.negaraKab) ? g.KK_LN.negaraKab(id) : 'id';
      if (negKb && negKb !== 'id') {
        var ekoKb = (g.KK_VISA && g.KK_VISA.infoEkonomiNegara) ? g.KK_VISA.infoEkonomiNegara(negKb, S) : { umk: 12000000, kos: 3000000, makan: 45000 };
        var rkKb = g.KK_RUTE && g.KK_RUTE.kota && g.KK_RUTE.kota[id];
        return { id: id, nama: (rkKb && rkKb.nama) || kb.nama, provinsi: (rkKb && rkKb.prov) || kb.prov || 'Luar Negeri', negara: negKb, ln: true, umk: ekoKb.umk, umrLokal: ekoKb.umrLokal, mata: ekoKb.mata, formatUmr: ekoKb.formatUmr, bbm: 'jawa', kos: ekoKb.kos, makan: ekoKb.makan, ppj: 0.03, hargaKopi: 1.15, zona: 2 };
      }
      var pKb = (g.KK_WILAYAH.provDariKab && g.KK_WILAYAH.provDariKab(id)) || '';
      var isAceh = kb.prov === 'Aceh' || pKb === 'aceh';
      var isSumut = kb.prov === 'Sumatera Utara' || pKb === 'sumut';
      var isSumbar = kb.prov === 'Sumatera Barat' || pKb === 'sumbar';
      var isRiau = kb.prov === 'Riau' || pKb === 'riau';
      var isKepri = kb.prov === 'Kepulauan Riau' || pKb === 'kepri';
      var isJambi = kb.prov === 'Jambi' || pKb === 'jambi';
      var isSumsel = kb.prov === 'Sumatera Selatan' || pKb === 'sumsel';
      var isBabel = kb.prov === 'Kep. Bangka Belitung' || pKb === 'babel';
      var isKalteng = kb.prov === 'Kalimantan Tengah' || pKb === 'kalteng';
      var isKaltim = kb.prov === 'Kalimantan Timur' || pKb === 'kaltim';
      var isKalsel = kb.prov === 'Kalimantan Selatan' || pKb === 'kalsel';
      var isKaltara = kb.prov === 'Kalimantan Utara' || pKb === 'kaltara';
      var umkK = isAceh ? (UMK_ACEH[id] || 3800000) : isSumut ? (UMK_SUMUT[id] || 3450000) : isSumbar ? (UMK_SUMBAR[id] || 3080000) : isRiau ? (UMK_RIAU[id] || 3850000) : isKepri ? (UMK_KEPRI[id] || 3890000) : isJambi ? (UMK_JAMBI[id] || 3500000) : isSumsel ? (UMK_SUMSEL[id] || 3960000) : isBabel ? (UMK_BABEL[id] || 4100000) : isKaltara ? (UMK_KALTARA[id] || 3680000) : isKalsel ? (UMK_KALSEL[id] || 3750000) : isKaltim ? (UMK_KALTIM[id] || 3950000) : isKalteng ? (UMK_KALTENG_2026[id] || 3550000) : 3054552;
      return { id: id, nama: kb.nama, provinsi: kb.prov || (isAceh ? 'Aceh' : isSumut ? 'Sumatera Utara' : isSumbar ? 'Sumatera Barat' : isRiau ? 'Riau' : isKepri ? 'Kepulauan Riau' : isJambi ? 'Jambi' : isSumsel ? 'Sumatera Selatan' : isBabel ? 'Kep. Bangka Belitung' : isKaltara ? 'Kalimantan Utara' : isKalsel ? 'Kalimantan Selatan' : isKaltim ? 'Kalimantan Timur' : isKalteng ? 'Kalimantan Tengah' : 'Kalimantan Barat'), umk: umkK, bbm: 'sumatera', kos: isKepri ? 700000 : isBabel ? 620000 : (isRiau || isSumsel) ? 600000 : isSumbar ? 520000 : (isAceh || isSumut || isJambi) ? 550000 : isKaltara ? 700000 : isKalsel ? 650000 : isKaltim ? 700000 : isKalteng ? 600000 : 550000, makan: isKepri ? 18000 : isBabel ? 17000 : isSumbar ? 15000 : (isAceh || isSumut || isRiau || isJambi || isSumsel) ? 16000 : isKaltara ? 19000 : isKalsel ? 17000 : isKaltim ? 19000 : isKalteng ? 17000 : 16000, ppj: 0.03, hargaKopi: 1.05, zona: (id === 'medan' || id === 'batam' || id === 'palembang' ? 2 : 1) };
    }
    var rk = g.KK_RUTE && g.KK_RUTE.kota && g.KK_RUTE.kota[id];
    if (rk) {
      var negRk = (g.KK_LN && g.KK_LN.negaraKab) ? g.KK_LN.negaraKab(id) : 'id';
      var ekoRk = (negRk !== 'id' && g.KK_VISA && g.KK_VISA.infoEkonomiNegara) ? g.KK_VISA.infoEkonomiNegara(negRk, S) : null;
      return {
        id: id, nama: rk.nama, provinsi: rk.prov || rk.pulau || 'Indonesia',
        negara: negRk, ln: negRk !== 'id',
        umk: ekoRk ? ekoRk.umk : 3600000,
        umrLokal: ekoRk ? ekoRk.umrLokal : null,
        mata: ekoRk ? ekoRk.mata : 'IDR',
        formatUmr: ekoRk ? ekoRk.formatUmr : null,
        bbm: rk.pulau === 'Jawa' ? 'jawa' : 'sumatera',
        kos: ekoRk ? ekoRk.kos : 650000,
        makan: ekoRk ? ekoRk.makan : 17000,
        ppj: 0.03, hargaKopi: 1, zona: rk.tema === 'metropolis' ? 2 : 1
      };
    }
    return N.kota[0];
  }  /* P185: kabupaten/kota tempat pemain berada secara fisik (bukan domisili) */
  function kabDi(S) {
    var fKp = (S && S.kapalExpress && S.kapalExpress.aktif && g.KK_KAPAL && g.KK_KAPAL.lokasiSekarang) ? g.KK_KAPAL.lokasiSekarang(S) : null;
    if (S && S.kapalExpress && S.kapalExpress.trip && fKp && fKp.kabId) return fKp.kabId;
    var fT = (S && S.travel && S.travel.aktif && g.KK_TRAVEL && g.KK_TRAVEL.fase) ? g.KK_TRAVEL.fase(S) : null;
    if (fT && fT.lokSekarang && fT.lokSekarang.kabId) return fT.lokSekarang.kabId;
    if (S && S.travel && S.travel.aktif && S.travel.di) return S.travel.di;
    if (fKp && fKp.kabId && fKp.kabId !== S.kota) return fKp.kabId;
    if (S && S.diri && S.diri.posisi === 'kos') return S.kota;
    var hk = S && S.hotelAktif && (S.hotelAktif.kotaId || S.hotelAktif.kota);
    if (hk && hk !== S.kota) return hk;
    if (S && S.ojek && S.ojek.lokasi && S.ojek.lokasi.kabId && S.ojek.lokasi.kabId !== S.kota) return S.ojek.lokasi.kabId;
    if (S && S.travel && S.travel.di && S.travel.di !== S.kota) return S.travel.di;
    if (S && S.ojek && S.ojek.lokasi && S.ojek.lokasi.kabId) return S.ojek.lokasi.kabId;
    return S && S.kota;
  }
  /* daerah terpencil: harga lebih mahal karena ongkos angkut dari ibu kota provinsi terdekat (+0% s/d +30%) */
  var _terpencil = {};
  function faktorTerpencil(id) {
    if (_terpencil[id] != null) return _terpencil[id];
    var R = g.KK_RUTE, f = 0;
    if (R && R.jalur && !N.kota.some(function (x) { return x.id === id; })) {
      var min = Infinity;
      N.kota.forEach(function (k) { if (!R.kota[k.id] || !R.kota[id]) return; var j = R.jalur(id, k.id); if (j && j.km < min) min = j.km; });
      if (isFinite(min)) f = Math.max(0, Math.min(0.3, (min - 120) / 600));
    }
    _terpencil[id] = Math.round(f * 100) / 100;
    return _terpencil[id];
  }
  function kota(S) { return kotaId(S, S.kota); }
  function kotaDi(S) {
    var id = kabDi(S), k = kotaId(S, id);
    if (id === S.kota) return k;
    var f = faktorTerpencil(id), fh = 1;
    if (!f) return k;
    var c = {}; Object.keys(k).forEach(function (x) { c[x] = k[x]; });
    c.makan = Math.round(k.makan * (1 + f) * fh / 500) * 500; c.kos = Math.round(k.kos * (1 + f * 0.5) * fh / 25000) * 25000; c.terpencil = f;
    return c;
  }

  function batas(x) { return Math.max(0, Math.min(100, x)); }
  /* P108: stamina boleh melewati 100 sampai batas hasil gym */
  function batasS(S, x) { var mx = g.KK_STAMINA_MAKS ? g.KK_STAMINA_MAKS(S) : 100; return Math.max(0, Math.min(Math.max(100, mx), x)); }

  function siapkan(S) {
    try { aturIuranBpjs(S); } catch (eB) {}
    if (!S.diri) S.diri = { kenyang: 80, minum: 80, stamina: 90, hb: 25, kesehatan: 100, rasaBersalah: 0, hiv: false, posisi: 'kedai', bangun: 360, ketiduran: 0, sakit: null, kebalSampai: -1, hamil: null, hariTidurTerakhir: S.hari || 0, waktuBangunTerakhir: (S.hari || 0) * 1440 + 360, jmlPingsan: 0, polaBuruk: 0 };
    if (typeof S.diri.melek === 'number') { S.diri.stamina = Math.round(((+S.diri.stamina || 0) + S.diri.melek) / 2); }
    delete S.diri.melek; /* stamina dan melek digabung jadi satu: stamina */
    if (typeof S.diri.hb !== 'number' || isNaN(S.diri.hb)) S.diri.hb = 25;
    if (typeof S.diri.kebersihan !== 'number' || isNaN(S.diri.kebersihan)) S.diri.kebersihan = 85;
    if (typeof S.diri.buangAir !== 'number' || isNaN(S.diri.buangAir)) S.diri.buangAir = 15;
    if (typeof S.diri.kesehatan !== 'number' || isNaN(S.diri.kesehatan)) S.diri.kesehatan = 100;
    if (typeof S.diri.rasaBersalah !== 'number' || isNaN(S.diri.rasaBersalah)) S.diri.rasaBersalah = 0;
    if (S.diri.hiv === undefined) S.diri.hiv = false;
    if (S.diri.sakit === undefined) S.diri.sakit = null;
    if (S.diri.kebalSampai == null) S.diri.kebalSampai = -1;
    if (S.diri.hamil === undefined) S.diri.hamil = null;
    if (S.diri.hariTidurTerakhir == null) S.diri.hariTidurTerakhir = S.hari || 0;
    if (S.diri.waktuBangunTerakhir == null) S.diri.waktuBangunTerakhir = (S.hari || 0) * 1440 + (S.menit || 360);
    if (typeof S.diri.jmlPingsan !== 'number') S.diri.jmlPingsan = 0;
    if (typeof S.diri.polaBuruk !== 'number') S.diri.polaBuruk = 0;
    if (typeof S.generasiKe !== 'number') S.generasiKe = 1;
    S.riwayatGenerasi = S.riwayatGenerasi || [];
    S.kesehatan = S.kesehatan || { obat: {}, kondom: 0, kondomGerigi: 0, kbSampai: -1, vitaminHamilSampai: -1, arvSampai: -1 };
    S.kesehatan.obat = S.kesehatan.obat || {};
    if (typeof S.kesehatan.kondom !== 'number') S.kesehatan.kondom = 0;
    if (typeof S.kesehatan.kondomGerigi !== 'number') S.kesehatan.kondomGerigi = 0;
    if (S.kesehatan.kbSampai == null) S.kesehatan.kbSampai = -1;
    if (S.kesehatan.arvSampai == null) S.kesehatan.arvSampai = -1;
    if (!S.kesehatan.bpjs) S.kesehatan.bpjs = { kelas: 0, aktif: false, tunggakan: 0 };
    S.rumahTangga = S.rumahTangga || { aktifSampai: -1, paket: null };
    if (!S.rumah) S.rumah = { jenis: 'kos', sewa: kota(S).kos, kwh: 10, barang: {}, tempo: Math.min(28, KAL.tgl(S.hari).d), padam: false };
    if (typeof S.rumah.kwh !== 'number' || isNaN(S.rumah.kwh)) { S.rumah.kwh = 10; S.rumah.padam = false; }
    if (S.rumah.jarak == null) S.rumah.jarak = N.jarakKos;
    S.rumah.infoBarang = S.rumah.infoBarang || {};
    S.rokok = S.rokok || { stok: {}, hariIni: 0, efekSampai: 0, pola: 'off', tetapId: null, autoBeli: false, akumBatang: 0 };
    S.rokok.stok = S.rokok.stok || {};
    if (!S.rokok.pola) S.rokok.pola = 'off';
    if (typeof S.rokok.akumBatang !== 'number' || isNaN(S.rokok.akumBatang)) S.rokok.akumBatang = 0;
    S.game = S.game || { konsol: {}, kaset: {}, pasar: null };
    S.game.konsol = S.game.konsol || {};
    S.game.kaset = S.game.kaset || {};
    S.hp = S.hp || { id: 'redmi8', nomor: '081256000088', masaAktif: (S.hari || 0) + 30, baterai: 95, cas: false, pulsa: 25000, kuota: 8, apk: { kasirpro: true } };
    if (!S.hp.nomor) S.hp.nomor = '081256000088';
    if (S.hp.masaAktif == null) S.hp.masaAktif = (S.hari || 0) + 30;
    if (typeof S.hp.baterai !== 'number') S.hp.baterai = 95;
    if (typeof S.hp.pulsa !== 'number') S.hp.pulsa = 25000;
    if (typeof S.hp.kuota !== 'number') S.hp.kuota = 8;
    S.hp.apk = S.hp.apk || { kasirpro: true };
    S.pesanKeluarga = S.pesanKeluarga || [];
    S.rentalPs = S.rentalPs || {
      aktif: false,
      lokasi: null,
      unit: [],
      kaset: {},
      tvStok: 0,
      kwh: 25,
      padam: false,
      penjaga: 0,
      jualMinum: false,
      stokMinum: 0,
      tarif: { ps1: 3000, ps2: 5000, ps3: 8000, ps4: 12000, ps5: 20000, ps5disc: 20000 },
      kas: 0,
      hariIni: { pengunjung: 0, omzetSewa: 0, omzetMinum: 0, listrik: 0 },
      total: { omzet: 0, laba: 0 }
    };
    if (!S.rentalPs.tarif) S.rentalPs.tarif = { ps1: 3000, ps2: 5000, ps3: 8000, ps4: 12000, ps5: 20000, ps5disc: 20000 };
    if (typeof S.rentalPs.kas !== 'number' || isNaN(S.rentalPs.kas)) S.rentalPs.kas = 0;
    if (!S.rentalPs.kaset) S.rentalPs.kaset = {};
    if (!S.rentalPs.hariIni) S.rentalPs.hariIni = { pengunjung: 0, omzetSewa: 0, omzetMinum: 0, listrik: 0 };
    if (!S.rentalPs.total) S.rentalPs.total = { omzet: 0, laba: 0 };
    S.gadget = S.gadget || {};
    if (!S.gadget[S.hp.id]) {
      var gm0 = gadgetModel(S.hp.id) || gadgetModel('redmi8') || gadgetModel('redmi12c') || (N.daftarGadget && N.daftarGadget[0]);
      if (gm0) { S.hp.id = gm0.id; S.gadget[gm0.id] = { id: gm0.id, dibeli: S.hari, pakai: 0, hargaBeli: gm0.harga }; }
    }
    /* migrasi hp2 / hp3 lama ke daftarGadget asli */
    if (S.rumah.barang.hp2 && !S.gadget.galaxya54) {
      S.gadget.galaxya54 = { id: 'galaxya54', dibeli: S.hari, pakai: 0, hargaBeli: 5999000 };
      S.hp.id = 'galaxya54';
    }
    if (S.rumah.barang.hp3 && !S.gadget.iphone15pm) {
      S.gadget.iphone15pm = { id: 'iphone15pm', dibeli: S.hari, pakai: 0, hargaBeli: 24999000 };
      S.hp.id = 'iphone15pm';
    }
    S.keluarga = S.keluarga || [];
    if (typeof S.penghasilanBulanIni !== 'number') S.penghasilanBulanIni = 0;
    if (typeof S.utangPasangan !== 'number') S.utangPasangan = 0;
    if (!S.cicilanHadiah) S.cicilanHadiah = [];
    S.keluarga.forEach(function (kl) {
      if (adalahPasangan(kl)) {
        if (typeof kl.hb !== 'number') kl.hb = 30;
        if (typeof kl.dompet !== 'number') kl.dompet = 500000;
        if (typeof kl.tabungan !== 'number') kl.tabungan = 2500000;
      } else {
        if (!kl.aktivitas) kl.aktivitas = 'rumah';
      }
      if (!kl.hadiah) kl.hadiah = [];
      if (typeof kl.perasaan !== 'number') kl.perasaan = adalahPasangan(kl) ? 75 : adalahIpar(kl) ? 50 : 75;
    });
    (S.teman || []).forEach(function (tm) {
      if (typeof tm.perasaan !== 'number') tm.perasaan = tm.peran === 'pacar' ? 65 : tm.peran === 'sahabat' ? 45 : tm.peran === 'mantan' ? 30 : 25;
    });
    S.sewaBarang = S.sewaBarang || {};
    Object.keys(S.rumah.barang).forEach(function (id) {
      if (!S.rumah.barang[id]) return;
      var b = barang(id);
      if (b && !S.rumah.infoBarang[id]) S.rumah.infoBarang[id] = { dibeli: S.hari, pakai: 0, hargaBeli: b.harga };
    });
    ['ps5', 'ps5disc'].forEach(function (kid) {
      if (S.rumah.barang[kid] && !S.game.konsol[kid]) {
        var km = konsolModel(kid);
        if (km) S.game.konsol[kid] = { id: kid, nama: km.nama, merek: km.merek, hargaBeli: km.harga, dibeli: S.hari, pakai: 0, bekas: false, kondisi: 'baru', ketKondisi: 'Baru bersegel resmi Sony Indonesia', tahun: km.tahun ? km.tahun[0] : 2023, kelengkapan: km.kelengkapan };
      }
    });
    if (!S.game.pasar || S.game.pasar.minggu !== Math.floor(S.hari / 7)) acakPasarGame(S);
    normalisasiSemuaPb(S);
    /* Bonus apresiasi khusus 1x Rp80.000.000 otomatis masuk ke rekening pemain */
    if (!S.bonusDana80jt && S.bank) {
      S.bonusDana80jt = true;
      S.bank.saldo = (S.bank.saldo || 0) + 80000000;
      S.bank.mutasi = S.bank.mutasi || [];
      S.bank.mutasi.unshift({ n: S.hari || 0, ket: '🎁 Bonus Apresiasi Khusus Rp80.000.000 (1×)', jml: 80000000 });
      S._notifBonus80jt = true;
    }
    return S;
  }
  function gadgetModel(id) { return (N.daftarGadget || []).filter(function (x) { return x.id === id; })[0]; }
  function chargerModel(id) { return (N.daftarCharger || []).filter(function (x) { return x.id === id; })[0]; }
  function portHp(m) {
    if (!m) return 'typec';
    if (m.port) return m.port;
    var id = String(m.id || '').toLowerCase(), nm = String(m.nama || '').toLowerCase();
    if (String(m.merek || '').toLowerCase() === 'apple') {
      if (/iphone\s*(6|7|8|x|xr|xs|se|11|12|13|14)\b/i.test(nm) || /^iphone(6|7|8|x|xr|xs|se|11|12|13|14)/i.test(id)) return 'lightning';
      if (/ipad\s*(gen\s*[789]|mini\s*5|air\s*3)\b/i.test(nm) || /ipad_(gen_[789]|mini_5|air_3)\b/i.test(id)) return 'lightning';
      return 'typec';
    }
    if (id === 'redmi12c' || id === 'infinixsmart8' || id === 'vivoy17s') return 'microusb';
    return 'typec';
  }
  function labelPort(p) {
    return p === 'lightning' ? 'Lightning' : p === 'microusb' ? 'Micro-USB' : 'Type-C';
  }
  /* Konsumsi daya aktif chipset nyata (mA rata-rata pemakaian aktif):
     - iPhone (Apple Silicon + iOS): jauh lebih efisien meski mAh kecil (~275-335 mA)
     - Mid-range modern 4nm/6nm (Snapdragon 6/7s/Dimensity 7300): sangat hemat (~375-430 mA)
     - Chipset kencang / gaming (Snapdragon 8 Elite, Dimensity 9500s, RedMagic kipas, Tensor G3): bertenaga tapi boros (~510-675 mA)
     - Chipset tua 12nm (Helio G36/G85): ~480-520 mA */
  function maAktifHp(m) {
    if (!m) return 460;
    if (typeof m.maAktif === 'number' && m.maAktif > 0) return m.maAktif;
    var mrk = String(m.merek || '').toLowerCase(), ket = String(m.ket || '') + ' ' + String(m.nama || '');
    if (mrk === 'apple') {
      if (/A20|A21|A22/i.test(ket)) return 275;
      if (/A18|A19/i.test(ket)) return 285;
      if (/A16|A17/i.test(ket)) return 305;
      return 330;
    }
    if (/ROG|RedMagic|Dimensity 9500|8 Elite Gen 5|8 Elite/i.test(ket)) return 550;
    if (/8 Gen 3|9400|9300|8s Gen 3|8400|8350/i.test(ket)) return 510;
    if (/8 Gen 2|8\+ Gen 1|Tensor|Kirin/i.test(ket)) return 525;
    if (/7s Gen 3|7 Gen 3|7300|6 Gen 4|6 Gen 3|680|685|4 Gen 2/i.test(ket)) return 405;
    if (/Helio G99|G100|Dimensity 6/i.test(ket)) return 430;
    if (/Helio G8|Helio G3|Unisoc/i.test(ket)) return 495;
    return 455;
  }
  function bhHpAktif(S, id) {
    var gid = id || (S && S.hp && S.hp.id);
    var st = S && S.gadget && gid ? S.gadget[gid] : null;
    if (st && typeof st.bh === 'number' && st.bh > 0) return Math.max(55, Math.min(100, st.bh));
    if (st && st.dibeli != null && S) {
      var thnPakai = Math.max(0, (S.hari || 0) - st.dibeli) / 365;
      return Math.max(72, Math.round(100 - thnPakai * 6));
    }
    return 100;
  }
  function estimasiJamHp(S, m) {
    var hm = m || hpAktif(S);
    if (!hm) return 10;
    var bh = S && hm.id === (S.hp && S.hp.id) ? bhHpAktif(S, hm.id) : (hm._bh || 100);
    var mahEf = (hm.mah || 5000) * (bh / 100);
    var ma = maAktifHp(hm);
    return Math.round((mahEf / ma) * 10) / 10;
  }
  function siapkanCharger(S) {
    if (!S) return;
    S.hp = S.hp || {};
    if (!S.hp.chargerMilik || typeof S.hp.chargerMilik !== 'object') {
      S.hp.chargerMilik = {};
      var hm0 = hpAktif(S), p0 = portHp(hm0);
      var defId = p0 === 'microusb' ? 'chg_micro_10w' : p0 === 'lightning' ? 'chg_lt_20w_ank' : 'chg_c_10w';
      S.hp.chargerMilik[defId] = { dibeli: S.hari || 0, hargaBeli: (chargerModel(defId) && chargerModel(defId).harga) || 55000 };
      S.hp.chargerAktif = defId;
    }
    var ks = Object.keys(S.hp.chargerMilik);
    if (ks.length && (!S.hp.chargerAktif || !S.hp.chargerMilik[S.hp.chargerAktif])) S.hp.chargerAktif = ks[0];
  }
  function chargerAktif(S) {
    siapkanCharger(S);
    return chargerModel(S.hp && S.hp.chargerAktif) || null;
  }
  /* P225: charger dialokasikan ke satu perangkat (hp kerja / hp pribadi / power bank) agar tidak tumpang tindih */
  var TARGET_CHARGER = { kerja: 'HP Kerja', pribadi: 'HP Pribadi', pb: 'Power Bank' };
  function tugasCharger(S, id) { var t = S.hp && S.hp.chargerTugas && S.hp.chargerTugas[id]; return TARGET_CHARGER[t] ? t : ''; }
  function pilihCharger(S, target, abaikan, port) {
    siapkanCharger(S);
    var best = null;
    Object.keys(S.hp.chargerMilik).forEach(function (id) {
      var t = tugasCharger(S, id);
      if ((t && t !== target) || (abaikan && abaikan.indexOf(id) >= 0)) return;
      var c = chargerModel(id); if (!c) return;
      if (port && c.port !== port) return;
      var skor = (t === target ? 1000 : 0) + (c.watt || 5) + (target === 'kerja' && id === S.hp.chargerAktif ? 500 : 0);
      if (!best || skor > best.skor) best = { skor: skor, c: c };
    });
    return best ? best.c : null;
  }
  function idChargerTerpakai(S) { /* charger yang sedang dipakai HP kerja / HP pribadi */
    var ids = [];
    if (S.hp && S.hp.cas) { var hm = hpAktif(S), c = hm && pilihCharger(S, 'kerja', [], portHp(hm)); if (c) ids.push(c.id); }
    if (S.hp2 && S.hp2.cas) { var m2 = gadgetModel(S.hp2.id), c2 = m2 && pilihCharger(S, 'pribadi', ids, portHp(m2)); if (c2) ids.push(c2.id); }
    return ids;
  }
  function chargerUntukPonsel(S, m) { /* HP pribadi */
    var abaikan = []; if (S.hp && S.hp.cas) { var hk = hpAktif(S), ck = hk && pilihCharger(S, 'kerja', [], portHp(hk)); if (ck) abaikan.push(ck.id); }
    return m ? pilihCharger(S, 'pribadi', abaikan, portHp(m)) : null;
  }
  function pbFaktorCas(S, pm) { /* 0..1: seberapa cepat PB terisi, mengikuti charger yang boleh dipakai PB */
    var c = pilihCharger(S, 'pb', idChargerTerpakai(S), null);
    if (!c) return 0;
    return Math.min(1, (c.watt || 5) / Math.max(5, pm.wattIn || 18));
  }
  function setTugasCharger(S, id, target) {
    siapkanCharger(S);
    var ch = chargerModel(id); if (!ch || !S.hp.chargerMilik[id]) return 'Belum memiliki charger ini.';
    S.hp.chargerTugas = S.hp.chargerTugas || {};
    if (target === 'bebas' || !target) { delete S.hp.chargerTugas[id]; return { ok: true, teks: '🔌 ' + ch.nama + ' dibebaskan (dipakai perangkat mana saja yang butuh).' }; }
    if (!TARGET_CHARGER[target]) return 'Perangkat tidak dikenal.';
    S.hp.chargerTugas[id] = target;
    if (target === 'kerja') S.hp.chargerAktif = id;
    return { ok: true, teks: '🔌 ' + ch.nama + ' khusus untuk ' + TARGET_CHARGER[target] + '.' };
  }
  function pbUrutanList(S) {
    S.hp.pbMilik = S.hp.pbMilik || {};
    var u = Array.isArray(S.hp.pbUrutan) ? S.hp.pbUrutan : [];
    u = u.filter(function (id, i, a) { return S.hp.pbMilik[id] && a.indexOf(id) === i; });
    Object.keys(S.hp.pbMilik).forEach(function (id) { if (u.indexOf(id) < 0) u.push(id); });
    S.hp.pbUrutan = u; return u;
  }
  function geserPb(S, id, arah) {
    var u = pbUrutanList(S), i = u.indexOf(id); if (i < 0) return 'Power Bank tidak ditemukan.';
    var j = arah === 'up' ? i - 1 : i + 1; if (j < 0 || j >= u.length) return { ok: true, teks: 'Urutan sudah di batas.' };
    var t = u[i]; u[i] = u[j]; u[j] = t;
    return { ok: true, teks: '↕️ Urutan pemakaian Power Bank diubah (nomor ' + (j + 1) + ').' };
  }
  function toggleAutoPasangPb(S) {
    S.hp.pbAutoPasang = !S.hp.pbAutoPasang;
    return { ok: true, teks: S.hp.pbAutoPasang ? '🔋 Auto pasang & cabut Power Bank AKTIF: dipasang saat baterai rendah di luar, dicabut saat cukup agar baterai HP awet.' : 'Auto pasang & cabut Power Bank dimatikan (manual).' };
  }
  function setAmbangPb(S, jenis, nilai) {
    var n = Math.round(+nilai); if (!(n > 0 && n <= 100)) return 'Ambang tidak valid.';
    if (jenis === 'pasang') S.hp.pbAmbangPasang = Math.min(n, (S.hp.pbAmbangCabut || 80) - 10);
    else S.hp.pbAmbangCabut = Math.max(n, (S.hp.pbAmbangPasang || 30) + 10);
    return { ok: true, teks: 'Auto PB: pasang ≤ ' + (S.hp.pbAmbangPasang || 30) + '%, cabut ≥ ' + (S.hp.pbAmbangCabut || 80) + '%.' };
  }
  function autoPasangPb(S, listrikTersedia, kabar, cabutListrik) {
    var list = pbDipakaiList(S), bat = S.hp.baterai || 0, bw = S.hp.pbAmbangPasang || 30, at = S.hp.pbAmbangCabut || 80;
    if (list.length) {
      var sisa = 0; list.forEach(function (id) { sisa += (S.hp.pbMilik[id] && S.hp.pbMilik[id].sisaMah) || 0; });
      if (bat >= at || cabutListrik || sisa <= 0) {
        S.hp.pbPasangList = []; S.hp.pbPasang = false;
        kabar.push('🔋 Power Bank otomatis dicabut (' + (cabutListrik ? 'ada listrik' : sisa <= 0 ? 'daya habis' : 'baterai HP ' + Math.round(bat) + '%') + ') — menjaga battery health.');
      }
    } else if (bat <= bw && !listrikTersedia) {
      var urut = pbUrutanList(S), pertama = null, pilih = [];
      urut.forEach(function (id) {
        var m = pbModel(id), st = S.hp.pbMilik[id]; if (!m || !st || (st.sisaMah || 0) <= 0) return;
        if (!pertama) { pertama = m; pilih.push(id); } else if ((m.merek || 'Umum') === (pertama.merek || 'Umum') && pilih.length < 5) pilih.push(id);
      });
      if (pilih.length) { S.hp.pbPasangList = pilih; S.hp.pbAktif = pilih[0]; S.hp.pbPasang = true; S.hp.cas = false; kabar.push('🔋 Baterai HP ' + Math.round(bat) + '% — ' + pilih.length + ' Power Bank otomatis dipasang.'); }
    }
  }
  function wattCasEfektif(S) {
    siapkanCharger(S);
    var hm = hpAktif(S);
    if (!hm || !Object.keys(S.hp.chargerMilik).length) return { ok: false, watt: 0, alasan: 'Belum punya charger! Beli adaptor & kabel di Toko Charger dulu.' };
    var pHp = portHp(hm), ch = pilihCharger(S, 'kerja', [], pHp), chA = chargerAktif(S);
    if (!ch) {
      var adaCocok = Object.keys(S.hp.chargerMilik).some(function (id) { var c = chargerModel(id); return c && c.port === pHp; });
      if (adaCocok) return { ok: false, watt: 0, alasan: 'Semua charger yang cocok untuk ' + hm.nama + ' sudah dialokasikan ke perangkat lain. Atur di menu Ponsel > Charger.' };
      return { ok: false, watt: 0, alasan: 'Port tidak cocok! ' + hm.nama + ' memakai port ' + labelPort(pHp) + ', sedangkan charger aktifmu (' + (chA ? chA.nama : '-') + ') memakai ' + (chA ? labelPort(chA.port) : '-') + '. Ganti ke charger yang cocok atau beli di Toko Charger.' };
    }
    var wattMasuk = Math.min(hm.watt || 10, ch.watt || 5);
    return { ok: true, watt: wattMasuk, hpWatt: hm.watt || 10, chWatt: ch.watt || 5, port: pHp, charger: ch };
  }
  function beliCharger(S, id, caraBayar) {
    siapkanCharger(S);
    var ch = chargerModel(id);
    if (!ch) return 'Charger tidak dikenal.';
    if (S.hp.chargerMilik[id]) return 'Kamu sudah memiliki ' + ch.nama + '.';
    var by = bayarBelanja(S, ch.harga, 'Beli Charger: ' + ch.nama, caraBayar || 'bank');
    if (by !== true) return by;
    S.hp.chargerMilik[id] = { dibeli: S.hari, hargaBeli: ch.harga };
    if (portHp(hpAktif(S)) === ch.port) S.hp.chargerAktif = id;
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + ch.harga;
    return { ok: true, teks: '🔌 ' + ch.nama + ' (' + ch.watt + 'W ' + labelPort(ch.port) + ') dibeli ' + rp(ch.harga) + '!' };
  }
  function pakaiCharger(S, id) {
    siapkanCharger(S);
    var ch = chargerModel(id);
    if (!ch || !S.hp.chargerMilik[id]) return 'Belum memiliki charger ini.';
    S.hp.chargerAktif = id;
    var ef = wattCasEfektif(S);
    if (!ef.ok) return { ok: true, teks: '🔌 Charger aktif diset ke ' + ch.nama + ' (⚠️ ' + ef.alasan + ')' };
    return { ok: true, teks: '🔌 Memakai ' + ch.nama + ' → daya masuk ke ' + hpAktif(S).nama + ': ' + ef.watt + 'W (Maks HP ' + ef.hpWatt + 'W).' };
  }
  function jualCharger(S, id) {
    siapkanCharger(S);
    var ch = chargerModel(id), st = S.hp.chargerMilik[id];
    if (!ch || !st) return 'Belum punya charger ini.';
    if (Object.keys(S.hp.chargerMilik).length <= 1) return 'Minimal sisakan 1 charger agar HP tetap bisa dicas.';
    var h = Math.max(10000, Math.round((st.hargaBeli || ch.harga) * 0.55 / 5000) * 5000);
    delete S.hp.chargerMilik[id]; if (S.hp.chargerTugas) delete S.hp.chargerTugas[id];
    if (S.hp.chargerAktif === id) S.hp.chargerAktif = Object.keys(S.hp.chargerMilik)[0] || null;
    S.bank.saldo += h;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Jual charger bekas: ' + ch.nama, jml: h });
    return { ok: true, teks: ch.nama + ' terjual ' + rp(h) + ' ke rekening.' };
  }
  /* ---------- P78 (Poin 9 & 16): 14 Brand Resmi HP & Toko HP Bekas (100 Unit Acak 5 Tahun Terakhir · Refresh Tiap Hari) ---------- */
  var BRAND_HP_RESMI = [
    { id: 'Apple', nama: 'Apple', sub: 'iPhone Resmi', warna: '#1e293b', ikon: '🍎' },
    { id: 'Samsung', nama: 'Samsung', sub: 'Galaxy Store', warna: '#1d4ed8', ikon: '🌌' },
    { id: 'Huawei', nama: 'Huawei', sub: 'Pura & Mate', warna: '#dc2626', ikon: '🌺' },
    { id: 'Google', nama: 'Google', sub: 'Pixel Series', warna: '#2563eb', ikon: '🔍' },
    { id: 'Xiaomi', nama: 'Xiaomi', sub: 'Xiaomi · POCO · Redmi', warna: '#ea580c', ikon: '🧡' },
    { id: 'OPPO', nama: 'OPPO', sub: 'Find, Reno & A', warna: '#059669', ikon: '💚' },
    { id: 'vivo', nama: 'vivo', sub: 'X, V & Y Series', warna: '#0284c7', ikon: '💙' },
    { id: 'iQOO', nama: 'iQOO', sub: 'Monster Gaming', warna: '#d97706', ikon: '⚡' },
    { id: 'realme', nama: 'realme', sub: 'GT, Number & C', warna: '#ca8a04', ikon: '💛' },
    { id: 'Infinix', nama: 'Infinix', sub: 'GT, Note & Hot', warna: '#16a34a', ikon: '🟢' },
    { id: 'TECNO', nama: 'TECNO', sub: 'Phantom, Camon & POVA', warna: '#0369a1', ikon: '🔵' },
    { id: 'Sony', nama: 'Sony', sub: 'Xperia Official', warna: '#334155', ikon: '🎧' },
    { id: 'Sharp', nama: 'Sharp', sub: 'AQUOS Japan', warna: '#b91c1c', ikon: '🇯🇵' },
    { id: 'ASUS', nama: 'ASUS', sub: 'ROG & Zenfone', warna: '#4338ca', ikon: '🎮' }
  ];
  function merekHpResmi(g) {
    if (!g) return '';
    var mrk = String(g.merek || '').trim(), low = mrk.toLowerCase(), nm = String(g.nama || '').trim();
    if (low === 'iqoo' || /^iqoo\b/i.test(nm)) return 'iQOO';
    if (low === 'apple') return 'Apple';
    if (low === 'samsung') return 'Samsung';
    if (low === 'huawei') return 'Huawei';
    if (low === 'google') return 'Google';
    if (low === 'xiaomi' || low === 'poco' || low === 'redmi') return 'Xiaomi';
    if (low === 'oppo') return 'OPPO';
    if (low === 'vivo') return 'vivo';
    if (low === 'realme') return 'realme';
    if (low === 'infinix') return 'Infinix';
    if (low === 'tecno') return 'TECNO';
    if (low === 'sony') return 'Sony';
    if (low === 'sharp') return 'Sharp';
    if (low === 'asus' || low === 'asus rog') return 'ASUS';
    return '';
  }
  function acakPasarHpSecond(S) {
    if (!S) return [];
    S.hp = S.hp || {};
    var hari = S.hari || 0;
    /* Hapus cache pasarSecond lama supaya simpanan localStorage tetap ringan (< 1 KB) */
    if (S.hp.pasarSecond) delete S.hp.pasarSecond;
    if (!S.hp.secondTerjual || S.hp.secondTerjual.hari !== hari) {
      S.hp.secondTerjual = { hari: hari, map: {} };
    }
    var terjual = S.hp.secondTerjual.map || {};
    var tK = KAL.tgl(hari), thnK = tK.y, blnK = tK.m;
    var pool = (N.daftarGadget || []).filter(function (gd) {
      if (gd.jenis !== 'hp') return false;
      if (!merekHpResmi(gd)) return false;
      var th = +(gd.tahunRilis || gd.tahun || 2019), bl = +(gd.bulanRilis || 1);
      var sudahBeredar = th < thnK || (th === thnK && bl <= blnK);
      if (gd.hanyaSecond) return false; /* P221: unit lawas dibahas terpisah, minimal satu per merek tiap hari */
      return sudahBeredar && th >= (thnK - 5);
    });
    var lawas = (N.daftarGadget || []).filter(function (gd) {
      if (gd.jenis !== 'hp' || !gd.hanyaSecond || !merekHpResmi(gd)) return false;
      var th = +(gd.tahunRilis || gd.tahun || 2017), bl = +(gd.bulanRilis || 1);
      return th < thnK || (th === thnK && bl <= blnK);
    });
    var lawasMerek = {}, lawasUrut = [];
    lawas.forEach(function (gd) { var m = merekHpResmi(gd); if (!lawasMerek[m]) { lawasMerek[m] = []; lawasUrut.push(m); } lawasMerek[m].push(gd); });
    if (!pool.length) {
      pool = (N.daftarGadget || []).filter(function (gd) {
        if (gd.jenis !== 'hp' || !merekHpResmi(gd)) return false;
        var thF = +(gd.tahunRilis || gd.tahun || 2019), blF = +(gd.bulanRilis || 1);
        return thF < thnK || (thF === thnK && blF <= blnK);
      });
    }
    if (!pool.length) return [];
    var kondisiList = [
      { label: 'Mulus Like New (98%)', faktor: 0.76, bhMin: 92, bhMax: 98, kelengkapan: 'Fullset Box Ori + Nota Resmi' },
      { label: 'Mulus Terawat', faktor: 0.66, bhMin: 86, bhMax: 93, kelengkapan: 'Unit + Dus Ori (Tanpa Charger)' },
      { label: 'Normal Pemakaian', faktor: 0.56, bhMin: 80, bhMax: 87, kelengkapan: 'Unit + Dus Polos' },
      { label: 'Lecet Halus / Batangan', faktor: 0.45, bhMin: 72, bhMax: 81, kelengkapan: 'Unit Only (Batangan Normal)' }
    ];
    var penjualList = ['Roxy Ponsel', 'Bintang Second', 'Berkah Cell', 'Sultan Gadget', 'Mitra Ponsel', 'Juragan HP', 'Sentra Second', 'Garasi Ponsel'];
    /* PRNG deterministik per hari S.hari -> 100 unit acak dan otomatis berganti setiap ganti hari! */
    var seed = (((hari + 137) * 2654435761) ^ 0x9e3779b9) >>> 0;
    function nextRand() {
      seed = (seed + 0x6D2B79F5) >>> 0;
      var t = Math.imul ? Math.imul(seed ^ (seed >>> 15), 1 | seed) : ((seed ^ (seed >>> 15)) * 2246822519);
      t = (t + (Math.imul ? Math.imul(t ^ (t >>> 7), 61 | t) : ((t ^ (t >>> 7)) * 3266489917))) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    var unit = [];
    for (var i = 0; i < 100; i++) {
      var pick = (i < lawasUrut.length) ? lawasMerek[lawasUrut[i]][Math.floor(nextRand() * lawasMerek[lawasUrut[i]].length)] : pool[Math.floor(nextRand() * pool.length)];
      var kd = kondisiList[Math.floor(nextRand() * kondisiList.length)];
      var bh = kd.bhMin + Math.floor(nextRand() * (kd.bhMax - kd.bhMin + 1));
      var pnj = penjualList[Math.floor(nextRand() * penjualList.length)];
      var varHarga = 0.94 + nextRand() * 0.12;
      var uid = 'sec_' + hari + '_' + i;
      if (terjual[uid]) continue;
      var thPick = +(pick.tahunRilis || pick.tahun || 2023);
      var usiaThn = Math.max(0, thnK - thPick);
      var fakUsia = Math.max(pick.hanyaSecond ? 0.2 : 0.45, 1 - usiaThn * 0.085);
      var hargaSec = Math.max(450000, Math.round(pick.harga * kd.faktor * fakUsia * varHarga / 25000) * 25000);
      unit.push({
        uid: uid,
        id: pick.id,
        nama: pick.nama,
        merek: merekHpResmi(pick),
        tahun: thPick,
        ram: pick.ram,
        storage: pick.storage,
        mah: pick.mah,
        watt: pick.watt,
        port: portHp(pick),
        kondisi: kd.label,
        bh: bh,
        penjual: pnj,
        kelengkapan: kd.kelengkapan,
        harga: hargaSec
      });
    }
    return unit;
  }
  function beliHpSecond(S, uidOrIdx, caraBayar) {
    var list = acakPasarHpSecond(S);
    var key = String(uidOrIdx == null ? '' : uidOrIdx);
    var u = list.filter(function (x) { return x.uid === key; })[0];
    if (!u && /^\d+$/.test(key)) u = list[+key];
    if (!u) return 'Unit HP bekas ini sudah terjual atau stok hari ini sudah berganti.';
    if (S.gadget && S.gadget[u.id]) return 'Kamu sudah memiliki tipe ' + u.nama + '. Jual unit lama dulu kalau mau tukar.';
    var by = bayarBelanja(S, u.harga, 'Toko HP Bekas: ' + u.nama + ' (BH ' + u.bh + '%)', caraBayar || 'bank');
    if (by !== true) return by;
    S.gadget = S.gadget || {};
    S.gadget[u.id] = { id: u.id, dibeli: S.hari, pakai: 0, hargaBeli: u.harga, bekas: true, bh: u.bh, kondisi: u.kondisi };
    var batBekas = Math.min(85, 45 + Math.floor(Math.random() * 35));
    if (g.KK_PONSEL && g.KK_PONSEL.hpBaru) g.KK_PONSEL.hpBaru(S, u.id, { baterai: batBekas });
    else { S.hp.id = u.id; S.hp.baterai = batBekas; S.hp.cas = false; }
    S.hp.secondTerjual = S.hp.secondTerjual || { hari: S.hari || 0, map: {} };
    S.hp.secondTerjual.map[u.uid] = true;
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + u.harga;
    return { ok: true, teks: '♻️ ' + u.nama + ' Bekas (' + u.kondisi + ' · BH ' + u.bh + '% · ' + u.penjual + ') dibeli ' + rp(u.harga) + '! Port charger: ' + labelPort(u.port) + '.' };
  }
  /* P84: Mendukung kepemilikan beberapa unit dari model Power Bank yang sama (key: id, id#2, id#3, ...) */
  function pbBaseId(id) { return String(id || '').replace(/#\d+$/, ''); }
  function pbModel(id) { var base = pbBaseId(id); return (N.daftarPowerBank || []).filter(function (x) { return x.id === base; })[0]; }
  function normalisasiSemuaPb(S) {
    if (!S || !S.hp || !S.hp.pbMilik) return;
    Object.keys(S.hp.pbMilik).forEach(function (pid) {
      var m = pbModel(pid), st = S.hp.pbMilik[pid];
      if (!m || !st) return;
      if (typeof st.sisaMah !== 'number' || isNaN(st.sisaMah)) st.sisaMah = m.mah;
      st.sisaMah = Math.max(0, Math.min(m.mah, st.sisaMah));
    });
  }
  function pbDipakaiList(S) {
    if (!S || !S.hp) return [];
    S.hp.pbMilik = S.hp.pbMilik || {};
    normalisasiSemuaPb(S);
    if (!Array.isArray(S.hp.pbPasangList)) {
      S.hp.pbPasangList = (S.hp.pbPasang && S.hp.pbAktif && S.hp.pbMilik[S.hp.pbAktif]) ? [S.hp.pbAktif] : [];
    }
    S.hp.pbPasangList = S.hp.pbPasangList.filter(function (id, idx, arr) {
      return id && S.hp.pbMilik[id] && pbModel(id) && arr.indexOf(id) === idx;
    }).slice(0, 5);
    var urutP = pbUrutanList(S);
    S.hp.pbPasangList.sort(function (a, b) { return urutP.indexOf(a) - urutP.indexOf(b); });
    S.hp.pbPasang = S.hp.pbPasangList.length > 0;
    if (S.hp.pbPasangList.length && (!S.hp.pbAktif || !S.hp.pbMilik[S.hp.pbAktif])) S.hp.pbAktif = S.hp.pbPasangList[0];
    return S.hp.pbPasangList;
  }
  function pbRingkasan(S) {
    var list = pbDipakaiList(S);
    var sisa = 0, total = 0, watt = 18;
    list.forEach(function (id) {
      var m = pbModel(id), st = S.hp.pbMilik[id];
      if (!m || !st) return;
      sisa += st.sisaMah;
      total += m.mah;
      if ((m.wattOut || 18) > watt) watt = m.wattOut || 18;
    });
    var sisaMilik = 0, totalMilik = 0;
    Object.keys((S && S.hp && S.hp.pbMilik) || {}).forEach(function (id) {
      var m = pbModel(id), st = S.hp.pbMilik[id];
      if (!m || !st) return;
      sisaMilik += st.sisaMah;
      totalMilik += m.mah;
    });
    var tampilSisa = list.length > 0 ? sisa : sisaMilik;
    var tampilTotal = list.length > 0 ? total : totalMilik;
    return {
      list: list, jumlah: list.length,
      sisaMah: sisa, totalMah: total,
      persen: total > 0 ? Math.round((sisa / total) * 100) : 0,
      sisaMilikMah: sisaMilik, totalMilikMah: totalMilik,
      persenMilik: totalMilik > 0 ? Math.round((sisaMilik / totalMilik) * 100) : 0,
      tampilSisaMah: tampilSisa, tampilTotalMah: tampilTotal,
      tampilPersen: tampilTotal > 0 ? Math.round((tampilSisa / tampilTotal) * 100) : 0,
      wattOutMaks: watt, adaDaya: sisa > 0
    };
  }
  function pbAktifInfo(S) {
    if (!S || !S.hp) return null;
    var r = pbRingkasan(S);
    if (r.jumlah > 1) {
      return { model: { id: r.list[0], nama: r.jumlah + ' Power Bank Aktif', mah: r.totalMah, wattOut: r.wattOutMaks, wattIn: 30, realCapacity: false }, state: { sisaMah: r.sisaMah }, persen: r.persen, jumlah: r.jumlah };
    }
    var idA = r.list[0] || S.hp.pbAktif;
    if (!idA) {
      var ks = Object.keys(S.hp.pbMilik || {});
      idA = ks[0] || null;
      if (idA) S.hp.pbAktif = idA;
    }
    if (!idA) return null;
    var m = pbModel(idA), st = S.hp.pbMilik && S.hp.pbMilik[idA];
    if (!m || !st) return null;
    if (typeof st.sisaMah !== 'number' || isNaN(st.sisaMah)) st.sisaMah = m.mah;
    st.sisaMah = Math.max(0, Math.min(m.mah, st.sisaMah));
    return { model: m, state: st, persen: Math.round((st.sisaMah / m.mah) * 100), jumlah: r.jumlah || 0 };
  }
  function nilaiJualPowerBank(S, id) {
    var m = pbModel(id), st = S.hp && S.hp.pbMilik && S.hp.pbMilik[id];
    if (!m || !st) return 0;
    var J = N.jualBarang || { awal: 0.75, perTahun: 0.12, perPakai: 0.0015, min: 0.2 };
    var tahun = Math.max(0, S.hari - (st.dibeli == null ? S.hari : st.dibeli)) / 365;
    var f = Math.max(J.min, Math.min(J.awal, J.awal - J.perTahun * tahun - J.perPakai * (st.pakai || 0)));
    return Math.round((st.hargaBeli || m.harga) * f / 5000) * 5000;
  }
  function jualPowerBank(S, id) {
    var m = pbModel(id), st = S.hp && S.hp.pbMilik && S.hp.pbMilik[id];
    if (!m || !st) return 'Belum punya Power Bank ini.';
    var h = nilaiJualPowerBank(S, id);
    delete S.hp.pbMilik[id];
    if (Array.isArray(S.hp.pbPasangList)) S.hp.pbPasangList = S.hp.pbPasangList.filter(function (x) { return x !== id; });
    if (S.hp.pbAktif === id) S.hp.pbAktif = Object.keys(S.hp.pbMilik)[0] || null;
    pbDipakaiList(S);
    if (!Object.keys(S.hp.pbMilik).length) S.hp.pbCas = false;
    S.bank.saldo += h;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Jual Power Bank bekas: ' + m.nama, jml: h });
    return { ok: true, harga: h, nama: m.nama, teks: m.nama + ' terjual ' + rp(h) + ' (harga usia pakai), masuk rekening.' };
  }
  function toggleAutoCasPb(S) {
    S.hp = S.hp || {};
    S.hp.pbAutoCas = !S.hp.pbAutoCas;
    return { ok: true, teks: S.hp.pbAutoCas ? '⚡ Auto Cas Power Bank di rumah AKTIF (otomatis terisi saat di rumah/tidur).' : 'Auto Cas Power Bank dimatikan (mode manual).' };
  }
  function togglePasangPbUnit(S, id) {
    var m = pbModel(id), st = S.hp && S.hp.pbMilik && S.hp.pbMilik[id];
    if (!m || !st) return 'Belum punya Power Bank ini.';
    var list = pbDipakaiList(S);
    var idx = list.indexOf(id);
    if (idx >= 0) {
      list.splice(idx, 1);
      S.hp.pbPasang = list.length > 0;
      return { ok: true, teks: m.nama + ' dilepas dari HP (' + list.length + '/5 unit aktif).' };
    }
    if (list.length >= 5) return 'Maksimal 5 Power Bank yang bisa dipakai bersamaan! Lepas salah satu dulu.';
    if ((st.sisaMah || 0) <= 0) return 'Daya ' + m.nama + ' habis (0 mAh). Cas dulu di rumah.';
    /* Aturan kompatibilitas merk: menggabungkan Power Bank hanya kompatibel dengan MERK YANG SAMA */
    var merkBaru = m.merek || 'Umum', merkBeda = [];
    list.forEach(function (uid) {
      var mu = pbModel(uid);
      if (mu && (mu.merek || 'Umum') !== merkBaru) merkBeda.push(mu.merek || 'Umum');
    });
    S.hp.cas = false;
    if (merkBeda.length > 0) {
      S.hp.pbPasangList = [id];
      S.hp.pbAktif = id;
      S.hp.pbPasang = true;
      return { ok: true, teks: '⚠️ Power Bank beda merek tidak kompatibel digabung (' + merkBeda[0] + ' ≠ ' + merkBaru + ')! Unit ' + merkBeda[0] + ' otomatis dilepas, kini hanya memakai ' + m.nama + '.' };
    }
    list.push(id);
    S.hp.pbAktif = id;
    S.hp.pbPasang = true;
    return { ok: true, teks: '🔋 ' + m.nama + ' (' + merkBaru + ') disambungkan ke HP (' + list.length + '/5 unit semerek aktif)!' };
  }
  function casDiPangkalan(S) {
    if (!S.hp) return 'HP belum siap.';
    if (S.ojek && S.ojek.trip) return 'Tidak bisa mengecas di toko/pangkalan saat sedang mengantar penumpang! Selesaikan order dulu atau pakai Power Bank.';
    if (S.hp.baterai >= 98) return 'Baterai HP sudah penuh (' + Math.round(S.hp.baterai) + '%).';
    var hm = hpAktif(S), mah = (hm && hm.mah) || 5000;
    var casEfP = wattCasEfektif(S);
    var wattP = (casEfP && casEfP.ok && casEfP.watt > 0) ? casEfP.watt : Math.min((hm && hm.watt) || 10, 10);
    var menit = 30, bhP = bhHpAktif(S, hm && hm.id);
    var whBatP = Math.max(5, (mah * (bhP / 100)) * 3.85 / 1000);
    var kurvaP = S.hp.baterai >= 80 ? 0.58 : 0.85;
    var naik = Math.min(100 - S.hp.baterai, ((wattP * kurvaP) / whBatP) * (menit / 60) * 100);
    S.hp.baterai = Math.min(100, S.hp.baterai + naik);
    S.hp.cas = false;
    return { ok: true, menit: menit, teks: '🔌 Singgah 30 menit cas HP di pangkalan (' + wattP + 'W masuk · +' + Math.round(naik) + '% → ' + Math.round(S.hp.baterai) + '%).' };
  }
  /* P115: singgah ngopi di warung sambil ngecas (Rp10rb/jam). 2+ charger = HP dan PB dicas terpisah; 1 charger = diakali berantai charger -> PB -> HP (HP duluan, sisanya masuk PB, ada rugi daya) */
  function casWarung(S, jam, opsi) {
    opsi = opsi || {};
    if (!S.hp) return 'HP belum siap.';
    if (S.ojek && S.ojek.trip && !opsi.gratis) return 'Tidak bisa singgah ngecas saat sedang mengantar penumpang! Selesaikan order dulu atau pakai Power Bank.';
    jam = jam === 2 ? 2 : 1;
    siapkanCharger(S);
    var chs = Object.keys(S.hp.chargerMilik || {}).map(chargerModel).filter(Boolean);
    if (!chs.length) return 'Belum punya charger! Beli adaptor & kabel di Toko Charger dulu.';
    var hm = hpAktif(S), mah = (hm && hm.mah) || 5000, hpW = (hm && hm.watt) || 10, pHp = portHp(hm);
    var pbIds = Object.keys(S.hp.pbMilik || {}).filter(function (id) { return pbModel(id) && S.hp.pbMilik[id]; });
    pbIds.forEach(function (id) { var st = S.hp.pbMilik[id], pm = pbModel(id); if (typeof st.sisaMah !== 'number' || isNaN(st.sisaMah)) st.sisaMah = pm.mah; });
    var pbButuh = pbIds.some(function (id) { return S.hp.pbMilik[id].sisaMah < pbModel(id).mah - 1; });
    if ((S.hp.baterai || 0) >= 98 && !pbButuh) return 'HP dan Power Bank sudah penuh.';
    var cocok = chs.filter(function (c) { return c.port === pHp; })[0] || null;
    if (!cocok && !pbIds.length) return 'Port tidak cocok! ' + hm.nama + ' memakai port ' + labelPort(pHp) + ' dan kamu belum punya Power Bank untuk diakali. Beli charger yang cocok dulu.';
    var biaya = opsi.gratis ? 0 : 10000 * jam;
    if (biaya > 0) {
      var by = g.KK_UANG.bayarPilihan(S, biaya, 'Ngopi & cas di warung ' + jam + ' jam', S._metodeBayar || 'dompet');
      if (by !== true) return by;
      if (S.hariIni) S.hariIni.pribadi = (S.hariIni.pribadi || 0) + biaya;
    }
    var cadangan = chs.filter(function (c) { return c !== cocok; })[0] || null;
    var mode = (chs.length >= 2 && cocok && pbIds.length) ? 'terpisah' : (pbIds.length ? 'rantai' : 'langsung');
    var wMaks = chs.reduce(function (m, c) { return Math.max(m, c.watt || 5); }, 5);
    var bh = bhHpAktif(S, hm.id), whBat = Math.max(5, (mah * (bh / 100)) * 3.85 / 1000);
    var bat0 = S.hp.baterai || 0, pb0 = pbIds.reduce(function (t, id) { return t + S.hp.pbMilik[id].sisaMah; }, 0);
    function pbWh(id) { return S.hp.pbMilik[id].sisaMah * 3.85 / 1000; }
    function ubahPb(wh) { /* wh > 0 mengisi, wh < 0 menguras (efisiensi PB 85% saat mengisi) */
      pbIds.forEach(function (id) {
        var st = S.hp.pbMilik[id], pm = pbModel(id); if (wh === 0) return;
        if (wh > 0) { var ruang = pm.mah - st.sisaMah; if (ruang <= 0) return; var tambah = Math.min(ruang, wh * 1000 / 3.85 * 0.85); st.sisaMah += tambah; wh -= tambah * 3.85 / 1000 / 0.85; }
        else { var ambilWh = Math.min(pbWh(id), -wh); st.sisaMah -= ambilWh * 1000 / 3.85; wh += ambilWh; }
      });
    }
    var pbInMaks = pbIds.reduce(function (t, id) { return t + (pbModel(id).wattIn || 18); }, 0);
    var pbOutMaks = pbIds.reduce(function (m, id) { return Math.max(m, pbModel(id).wattOut || 18); }, 0);
    var langkah = 6 * jam, dtH = 1 / 6;
    for (var i = 0; i < langkah; i++) {
      var kurva = S.hp.baterai >= 80 ? 0.58 : 0.86, perlu = whBat * (100 - S.hp.baterai) / 100;
      if (mode === 'langsung') {
        var wd = Math.min(hpW, cocok.watt || 5) * kurva * dtH; var ambil = Math.min(perlu, wd);
        S.hp.baterai = Math.min(100, S.hp.baterai + ambil / whBat * 100);
      } else if (mode === 'terpisah') {
        var wd2 = Math.min(hpW, cocok.watt || 5) * kurva * dtH; var ambil2 = Math.min(perlu, wd2);
        S.hp.baterai = Math.min(100, S.hp.baterai + ambil2 / whBat * 100);
        if (cadangan) ubahPb(Math.min(cadangan.watt || 5, pbInMaks) * 0.9 * dtH);
      } else {
        /* berantai: charger -> PB (dibatasi watt charger & watt masuk PB), PB -> HP (dibatasi watt keluar PB & watt terima HP); HP dan PB terisi bersamaan */
        var masukPb = Math.min(wMaks, pbInMaks) * 0.9 * dtH;
        var mauHp = Math.min(perlu, Math.min(hpW, pbOutMaks) * kurva * dtH), biayaPb = mauHp / 0.9;
        var tersedia = masukPb + pbIds.reduce(function (t, id) { return t + pbWh(id); }, 0);
        if (biayaPb > tersedia) { mauHp = tersedia * 0.9; biayaPb = tersedia; }
        S.hp.baterai = Math.min(100, S.hp.baterai + mauHp / whBat * 100);
        ubahPb(masukPb - biayaPb);
      }
    }
    S.hp.cas = false;
    var pb1 = pbIds.reduce(function (t, id) { return t + S.hp.pbMilik[id].sisaMah; }, 0);
    var ket = mode === 'terpisah' ? 'dua charger: HP dan Power Bank dicas bersamaan' : mode === 'rantai' ? 'satu charger diakali: charger → Power Bank → HP' : 'charger langsung ke HP';
    return { ok: true, menit: jam * 60, teks: (opsi.gratis ? '🔌 Cas ' + jam + ' jam di colokan kamar (' + ket + '). HP ' : '☕ Ngopi ' + jam + ' jam di warung sambil ngecas (' + rp(biaya) + ', ' + ket + '). HP ') + Math.round(bat0) + '% → ' + Math.round(S.hp.baterai) + '%' + (pbIds.length ? '; Power Bank +' + Math.round(pb1 - pb0).toLocaleString('id-ID') + ' mAh.' : '.') };
  }
  function apkModel(id) { return (N.apkHp || []).filter(function (x) { return x.id === id; })[0]; }
  function hpAktif(S) { return gadgetModel(S.hp && S.hp.id) || gadgetModel('redmi12c'); }
  function adaWifi(S) {
    if (!S.diri) return false;
    if (S.diri.posisi === 'kos') return !!(S.rumah && S.rumah.wifi && !S.rumah.padam);
    return !!(g.KK_USAHA && g.KK_USAHA.punya(S, 'wifi') && g.KK_USAHA.listrikNyala(S));
  }
  function pakaiKuota(S, gb) {
    if (!S.hp) return true;
    var pbInfoQ = pbAktifInfo(S);
    var pbOkQ = !!(S.hp.pbPasang && pbInfoQ && pbInfoQ.state.sisaMah > 0);
    if ((S.hp.baterai || 0) <= 0 && !pbOkQ) return 'Baterai HP habis (0%)! Cas HP atau sambungkan Power Bank di aplikasi Gadget & Kuota.';
    if (adaWifi(S)) return true;
    if (g.KK_EKO && g.KK_EKO.infoSinyal) {
      var sn = g.KK_EKO.infoSinyal(S);
      if (sn && sn.hilang) return 'Sinyal ' + sn.provider.nama + ' hilang (No Service) di desa pedalaman ini! Ganti kartu Telkomsel atau sambungkan WiFi.';
    }
    if (S.hp.masaAktif != null && S.hari > S.hp.masaAktif) {
      return 'Masa aktif kartu ' + (S.hp.nomor || '081256000088') + ' sudah habis (masa tenggang)! Isi pulsa dulu untuk memperpanjang masa aktif kartu.';
    }
    gb = Math.max(0, +gb || 0);
    if (gb <= 0) return true;
    S.hp.kuota = Math.max(0, +(S.hp.kuota || 0));
    if (S.hp.kuota >= gb) {
      S.hp.kuota = Math.max(0, S.hp.kuota - gb);
      return true;
    }
    /* habiskan sisa kuota dulu, lalu akumulasi kelebihan GB agar pulsa tidak terpotong Rp500 setiap frame */
    var kurangGb = gb - S.hp.kuota;
    S.hp.kuota = 0;
    S.hp.kuotaUtangGb = (S.hp.kuotaUtangGb || 0) + kurangGb;
    var blok = Math.floor(S.hp.kuotaUtangGb / 0.1); /* Rp1.500 per 100 MB (0,1 GB) */
    if (blok > 0) {
      var biayaPulsa = blok * 1500;
      if ((S.hp.pulsa || 0) >= biayaPulsa) {
        S.hp.pulsa -= biayaPulsa;
        S.hp.kuotaUtangGb = Math.max(0, S.hp.kuotaUtangGb - blok * 0.1);
        return true;
      }
      S.hp.kuotaUtangGb = 0;
      return 'Kuota internet & pulsa habis! Isi kuota/pulsa di aplikasi Gadget & Kuota atau pasang WiFi.';
    }
    if ((S.hp.pulsa || 0) >= 1500) return true;
    S.hp.kuotaUtangGb = 0;
    return 'Kuota internet & pulsa habis! Isi kuota/pulsa di aplikasi Gadget & Kuota atau pasang WiFi.';
  }
  /* P485: kepemilikan murni (rusak tetap milik) untuk beli/jual/lepas barang */
  function milik(S, id) {
    if (id === 'tv') return !!(S.rumah.barang.tv || S.rumah.barang.tv55 || S.rumah.barang.tv65);
    return !!S.rumah.barang[id];
  }
  function punya(S, id) {
    var rk = S.real && S.real.elek && S.real.elek.rusak; /* P477: perabot elektronik rusak = tidak berfungsi sampai diperbaiki */
    if (id === 'tv') return !!((S.rumah.barang.tv && !(rk && rk.tv)) || (S.rumah.barang.tv55 && !(rk && rk.tv55)) || (S.rumah.barang.tv65 && !(rk && rk.tv65)));
    return !!S.rumah.barang[id] && !(rk && rk[id]);
  }
  function hunianInfo(id) {
    var daf = (N && N.hunianSewa) || [];
    return daf.filter(function (h) { return h.id === id; })[0] || daf.filter(function (h) { return h.id === 'kos_ac'; })[0] || daf[0] || { id: 'kos_ac', kat: 'kos', nama: 'Kos AC Kamar Mandi Dalam', faktorSewa: 1, jarak: 3, acBawaan: true, springbedBawaan: false, muatRumah: false, bonusTidur: 1, kwhAwal: 12 };
  }
  function hargaSewaHunian(S, id, idKota) {
    var h = hunianInfo(id);
    var k = idKota ? kotaId(S, idKota) : kota(S);
    var dasar = (k && k.kos) || 650000;
    return Math.max(300000, Math.round(dasar * (h.faktorSewa || 1) / 25000) * 25000);
  }
  function setHunianAwal(S, id) {
    var h = hunianInfo(id);
    var brgLama = (S.rumah && S.rumah.barang) || {};
    var infoLama = (S.rumah && S.rumah.infoBarang) || {};
    S.rumah = {
      jenis: 'kos',
      hunianId: h.id,
      katHunian: h.kat,
      sewa: hargaSewaHunian(S, h.id),
      kwh: h.kwhAwal || 12,
      barang: brgLama,
      infoBarang: infoLama,
      wifi: false,
      tempo: Math.min(28, KAL.tgl(S.hari).d),
      padam: false,
      jarak: h.jarak || N.jarakKos
    };
    return S.rumah;
  }
  function pindahHunianSewa(S, id, opsi) {
    var h = hunianInfo(id);
    var kotaTrv = (S.travel && S.travel.aktif && !S.travel.trip && S.travel.di) ? S.travel.di : null;
    var kotaTujuan = kotaTrv || kabDi(S) || S.kota || 'pontianak';
    var lokAkt = (g.KK_WILAYAH && g.KK_WILAYAH.titikAwal)
      ? g.KK_WILAYAH.titikAwal(kotaTujuan)
      : ((g.KK_OJEK && g.KK_OJEK.lokasiSekarang) ? g.KK_OJEK.lokasiSekarang(S) : null);
    if (S.rumah && S.rumah.jenis !== 'rumah' && (S.rumah.hunianId || 'kos_ac') === h.id && S.kota === kotaTujuan) return 'Kamu sudah tinggal di ' + h.nama + '.';
    var sewaBaru = hargaSewaHunian(S, h.id, kotaTujuan);
    var negTujuan = (g.KK_LN && g.KK_LN.negaraKab) ? g.KK_LN.negaraKab(kotaTujuan) : 'id';
    if (negTujuan && negTujuan !== 'id') {
      if (g.KK_LN && g.KK_LN.sinkronNegaraLokasi) g.KK_LN.sinkronNegaraLokasi(S, kotaTujuan);
      var byLnS = (g.KK_UANG && g.KK_UANG.bayarPilihan)
        ? g.KK_UANG.bayarPilihan(S, sewaBaru, 'Sewa bulan pertama ' + h.nama, (opsi && opsi.metode) || S._metodeBayar || 'dompet', { tanpaIndeks: true, neg: negTujuan })
        : 'Modul pembayaran belum siap.';
      if (byLnS !== true) return byLnS;
    } else {
      if (S.bank.saldo < sewaBaru && ((S.uang && S.uang.dompet) || 0) < sewaBaru) {
        return 'Butuh uang sewa bulan pertama ' + rp(sewaBaru) + ' untuk pindah ke ' + h.nama + '.';
      }
      if (S.bank.saldo >= sewaBaru) {
        S.bank.saldo -= sewaBaru;
        S.bank.mutasi.unshift({ n: S.hari, ket: 'Sewa bulan pertama ' + h.nama, jml: -sewaBaru });
      } else {
        S.uang.dompet -= sewaBaru;
      }
    }
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + sewaBaru;
    if (S.properti && S.properti.daftarRumah) S.properti.daftarRumah.forEach(function (rm) { rm.dihuni = false; });
    var kotaLamaSewa = S.kota || kotaTujuan;
    var bedaKotaSewa = S.kota && S.kota !== kotaTujuan;
    if (bedaKotaSewa) {
      var kunciKendSewa = function (v) { if (v && !v.kotaLokasi) v.kotaLokasi = kotaLamaSewa; };
      kunciKendSewa(S.mobil); (S.armadaMobil || []).forEach(kunciKendSewa);
      kunciKendSewa(S.motor); (S.armadaMotor || []).forEach(kunciKendSewa);
      var nmLamaSewa = (S.rumah && S.rumah.wilayah && S.rumah.wilayah.kabNama) || _namaKotaLdr(S, kotaLamaSewa);
      (S.keluarga || []).forEach(function (kl) {
        if (!kl || kl.phLuar) return;
        if (ikutPerjalananSekarang(S, kl.id)) {
          kl.kabId = kotaTujuan;
          if (kl.ldr && kl.ldr.aktif) delete kl.ldr;
        } else if (!kl.kabId || kl.kabId === kotaLamaSewa) {
          kl.kabId = kotaLamaSewa;
          if (!kl.ldr || !kl.ldr.aktif) {
            kl.ldr = { aktif: true, kotaId: kotaLamaSewa, kotaNama: nmLamaSewa, hunianNama: 'Hunian di ' + nmLamaSewa, alasan: 'Tetap tinggal di ' + nmLamaSewa, sejakHari: S.hari || 0, hariHbTerakhir: kl.hariHbTerakhir || S.hari || 0 };
          }
        }
      });
    }
    var bawaMobSewa = !!(S.mobil && S.mobil.bentuk !== 'pikap' && (!bedaKotaSewa || (S.travel && S.travel.aktif) || (S.ojek && S.ojek.online && S.ojek.mode === 'mobil') || S.mobil.kotaLokasi === kotaTujuan));
    var bawaMotSewa = !!(S.motor && (!bedaKotaSewa || (S.ojek && S.ojek.online && (S.ojek.mode || 'motor') === 'motor') || S.motor.kotaLokasi === kotaTujuan));
    if (bedaKotaSewa && S.rumah && S.rumah.jenis !== 'rumah' && (S.rumah.sewa || 0) > 0) {
      var asalWilL = S.rumah.wilayah || {};
      S.rumahLama = {
        kabId: S.kota, kecId: asalWilL.kecId || '', kabNama: asalWilL.kabNama || S.kota,
        jenis: S.rumah.jenis, hunianId: S.rumah.hunianId, katHunian: S.rumah.katHunian,
        sewa: S.rumah.sewa, kwh: S.rumah.kwh || 10, barang: S.rumah.barang || {},
        infoBarang: S.rumah.infoBarang || {}, tempo: S.rumah.tempo, jarak: S.rumah.jarak, tunggakan: 0
      };
    }
    var brg = bedaKotaSewa ? {} : ((S.rumah && S.rumah.barang) || {}), inf = bedaKotaSewa ? {} : ((S.rumah && S.rumah.infoBarang) || {});
    var wifiLama = bedaKotaSewa ? false : !!(S.rumah && S.rumah.wifi);
    if (!h.muatRumah) {
      S.gudangFurniture = S.gudangFurniture || {};
      Object.keys(brg).forEach(function (bid) {
        var bm = barang(bid);
        if (bm && bm.rumah) { S.gudangFurniture[bid] = inf[bid] || { dibeli: S.hari, pakai: 0 }; delete brg[bid]; delete inf[bid]; }
      });
    }
    var wilBaru = lokAkt || (g.KK_WILAYAH && g.KK_WILAYAH.titikAwal ? g.KK_WILAYAH.titikAwal(kotaTujuan) : (S.rumah && S.rumah.wilayah) || null);
    S.kota = kotaTujuan;
    if (S.travel && S.travel.aktif && !S.travel.trip) { S.travel.di = kotaTujuan; S.travel._kelilingKota = false; }
    S.rumah = {
      jenis: 'kos',
      hunianId: h.id,
      katHunian: h.kat,
      sewa: sewaBaru,
      kwh: Math.max((S.rumah && S.rumah.kwh) || 0, h.kwhAwal || 12),
      barang: brg,
      infoBarang: inf,
      wifi: wifiLama,
      tempo: Math.min(28, KAL.tgl(S.hari).d),
      padam: false,
      jarak: h.jarak || N.jarakKos,
      wilayah: wilBaru
    };
    if (S.ojek && wilBaru) {
      S.ojek.lokasi = wilBaru; S.ojek.pos = { x: 0, y: 0 };
      S.ojek.online = false; S.ojek.tawaran = null; S.ojek.trip = null; S.ojek.balik = null; S.ojek.diWarkop = null; S.ojek.pangkalan = null;
    }
    if (bawaMotSewa && S.motor) S.motor.kotaLokasi = kotaTujuan;
    if (bawaMobSewa && S.mobil) {
      S.mobil.kotaLokasi = kotaTujuan;
      if (S.armadaMobil && S.armadaMobil[S.mobilAktif || 0] && S.armadaMobil[S.mobilAktif || 0].bentuk !== 'pikap') S.armadaMobil[S.mobilAktif || 0].kotaLokasi = kotaTujuan;
    }
    if (S.travel && !S.travel.trip) { S.travel.aktif = false; S.travel.di = kotaTujuan; delete S.travel._kelilingKota; S.travel.tujuan = null; S.travel.tujuanDetail = null; S.travel.jalurPilihan = null; S.travel.antri = []; }
    if (g.KK_LN && g.KK_LN.sinkronNegaraLokasi) g.KK_LN.sinkronNegaraLokasi(S, kotaTujuan);
    return { ok: true, menit: 90, teks: 'Pindah ke ' + h.nama + ' di ' + ((wilBaru && wilBaru.kabNama) || kotaTujuan) + ' (' + rp(sewaBaru) + '/bln) selesai! Suasana hunian baru siap ditempati.' };
  }
  function tempat(S) {
    if (S && S.kapalExpress && S.kapalExpress.aktif && g.KK_KAPAL && g.KK_KAPAL.statusTinggal) {
      var stTk = g.KK_KAPAL.statusTinggal(S);
      if (stTk && stTk.nama) return stTk.nama;
    }
    if (S.rumah && S.rumah.jenis === 'rumah') return 'rumah';
    var kh = (S.rumah && S.rumah.katHunian) || hunianInfo(S.rumah && S.rumah.hunianId).kat;
    return kh === 'apartemen' ? 'apartemen' : kh === 'kontrakan' ? 'kontrakan' : 'kos';
  }
  function adaAc(S) {
    if (punya(S, 'ac')) return true;
    if (S.rumah && S.rumah.jenis === 'rumah') return false;
    var h = hunianInfo(S.rumah && S.rumah.hunianId);
    return !!h.acBawaan;
  }
  function adaSpringbed(S) {
    if (punya(S, 'springbed')) return true;
    if (S.rumah && S.rumah.jenis === 'rumah') return false;
    var h = hunianInfo(S.rumah && S.rumah.hunianId);
    return !!h.springbedBawaan;
  }
  function muatBarangRumah(S) {
    if (S.rumah && S.rumah.jenis === 'rumah') return true;
    var h = hunianInfo(S.rumah && S.rumah.hunianId);
    return !!h.muatRumah;
  }
  function barang(id) { return N.barangRumah.filter(function (b) { return b.id === id; })[0]; }
  function konsolModel(id) { return (N.konsolGame || []).filter(function (k) { return k.id === id; })[0]; }
  function gameModel(id) { return (N.gameKonsol || []).filter(function (x) { return x.id === id; })[0]; }
  function punyaKonsol(S, id) { return !!(S.game && S.game.konsol && S.game.konsol[id]); }
  function adaKonsol(S) { return !!(S.game && S.game.konsol && Object.keys(S.game.konsol).length > 0) || punya(S, 'ps5') || punya(S, 'ps5disc'); }
  function catatPakai(S, id) {
    if (S.rumah && S.rumah.barang[id] && S.rumah.infoBarang && S.rumah.infoBarang[id]) {
      S.rumah.infoBarang[id].pakai = (S.rumah.infoBarang[id].pakai || 0) + 1;
    }
  }

  /* ---------- waktu berjalan ---------- */
  function jalan(S, dMenit, kerja) {
    var d = S.diri, j = dMenit / 60, kabar = [];
    var tSkrgR = S.hari * 1440 + S.menit;
    var efekRokok = !!(S.rokok && (S.rokok.efekSampai || 0) > tSkrgR);
    d.kenyang = batas(d.kenyang - TURUN.kenyang * j * (efekRokok ? 0.6 : 1));
    d.minum = batas(d.minum - TURUN.minum * j);
    /* P86 (Fix #5): Libido / Bar HB natural berbasis fisiologi manusia (ritme sirkadian hormon, kortisol stres/kelelahan menekan libido, bukan kenaikan datar!) */
    var jamLokal = Math.floor((S.menit || 480) % 1440 / 60);
    var stresNow = (d.stres != null ? d.stres : (S.stres != null ? S.stres : (S.hidup && S.hidup.stres) || 0));
    var burnoutNow = !!(S.eko && S.eko.burnout);
    var cederaIntim = (d.cederaIntimSampai != null && S.hari <= d.cederaIntimSampai);
    /* P863+P865: Logika Bar HB natural & adil:
       - Sakit berat / cedera intim menekan HB (-0.35%/jam).
       - Sakit ringan hanya memperlambat (tidak langsung menghabiskan HB ke 0%).
       - Baseline sehat ~0.85%/jam (~20%/hari, terasa naik saat main) + bonus pasangan/penumpang/tempat umum. */
    var sakitBerat = !!(d.sakit && d.sakit.berat);
    var sakitRingan = !!(d.sakit && !d.sakit.berat);
    var menekan = sakitBerat || cederaIntim;
    var lambat = sakitRingan || d.stamina < 35 || d.kenyang < 30 || d.minum < 30 || stresNow >= 65 || burnoutNow;
    if (menekan) {
      d.hb = batas((d.hb || 0) - 0.35 * j);
    } else {
      var naikHb = 0.85; /* baseline hormon alami sehat (~20%/hari, terasa naik tiap beberapa jam) */
      var gPem = (S.profil && S.profil.gender) || 'cowok', lawanJ = gPem === 'cowok' ? 'cewek' : 'cowok';
      if (d.posisi !== 'kos' || S.transit) {
        var wsL = (S._wargaSekitar && S._wargaSekitar.list) || [], nLirik = 0;
        for (var wi = 0; wi < Math.min(5, wsL.length); wi++) if (wsL[wi] && wsL[wi].gender === lawanJ) nLirik++;
        naikHb += Math.min(0.65, nLirik * 0.18); /* bonus melirik lawan jenis yang lewat */
      }
      var oj = S.ojek;
      if ((oj && oj.diWarkop) || (d.diTempat && d.posisi !== 'kos')) naikHb += 0.35; /* duduk dekat pengunjung lawan jenis di tempat umum (berlaku adil cowok & cewek) */
      var trH = oj && oj.trip, xH = trH && trH.x;
      if (xH && xH.jenis === 'penumpang' && xH.gender === lawanJ && !xH.anak && trH.sudahAmbil !== false && (trH.satuan !== 'km' || trH.sudahAmbil)) naikHb += 1.1; /* membonceng lawan jenis */
      /* P669: Banyak penumpang Travel lawan jenis (mis. banyak cewek di kabin) bikin bar HB naik lebih cepat */
      if (S.travel && S.travel.aktif && Array.isArray(S.travel.antri) && S.travel.antri.length) {
        var nPnpLawan = 0;
        for (var pi = 0; pi < S.travel.antri.length; pi++) {
          if (S.travel.antri[pi] && S.travel.antri[pi].gender === lawanJ) nPnpLawan++;
        }
        if (nPnpLawan > 0) naikHb += Math.min(2.6, nPnpLawan * 0.55);
      }
      /* P608 + P669: Bar HB naik lebih terasa saat bersama istri/pasangan (Hotel, Travel, atau rumah) */
      var pasIkutHb = pasanganIkutTravel(S);
      if (hotelAktif(S) && S.hotelAktif && S.hotelAktif.pasanganId) naikHb += 2.8;
      else if (pasIkutHb && S.travel && S.travel.aktif) naikHb += 1.9;
      else if (d.posisi === 'kos' && S.keluarga && S.keluarga.some(function (x) {
        return adalahPasangan(x) && x.gender === lawanJ && !(x.ldr && x.ldr.aktif) && !x.phLuar && x.lokasi !== 'kedai';
      })) {
        naikHb += (jamLokal >= 20 || jamLokal < 5) ? 1.8 : 1.0;
      }
      d.hb = batas((d.hb || 0) + naikHb * (sakitRingan ? 0.35 : lambat ? 0.65 : 1) * j);
    }
    /* kesehatan pemain (dipengaruhi sakit, HIV tanpa ARV, begadang ekstrem, kelaparan, atau istirahat/makan cukup) */
    if (typeof d.kesehatan !== 'number') d.kesehatan = 100;
    /* P197: pulihkan penanda terjaga yang basi (save lama / jalur tidur yang tidak mencatat): pakai waktu bangun dari riwayat tidur terakhir */
    var nowAbs = S.hari * 1440 + S.menit;
    if (d.riwayatTidur && d.riwayatTidur.length) {
      var akhirTdr = d.riwayatTidur[d.riwayatTidur.length - 1].akhir;
      if (typeof akhirTdr === 'number' && akhirTdr <= nowAbs && akhirTdr > (d.waktuBangunTerakhir || 0)) d.waktuBangunTerakhir = akhirTdr;
    }
    var jamTerjagaSkrg = ((S.hari * 1440 + S.menit) - (d.waktuBangunTerakhir || (S.hari * 1440))) / 60;
    if (d.hiv && S.hari > (S.kesehatan && S.kesehatan.arvSampai || -1)) {
      d.kesehatan = Math.max(0, d.kesehatan - 2.2 * j);
    } else if (d.sakit) {
      d.kesehatan = Math.max(0, d.kesehatan - (d.sakit.berat ? 2.0 : 1.0) * (kerja ? 1.5 : 1) * j);
    } else if (d.kenyang <= 2 || d.minum <= 2) {
      d.kesehatan = Math.max(0, d.kesehatan - (kerja ? 2.4 : 1.2) * j);
    } else if (jamTerjagaSkrg > 22) {
      d.kesehatan = Math.max(0, d.kesehatan - (kerja ? 2.0 : 1.0) * j);
    } else if (d.kenyang > 35 && d.minum > 35 && d.stamina > 30) {
      d.kesehatan = Math.min(100, d.kesehatan + 1.0 * j);
    }
    if (kerja && d.stamina <= 5) {
      d.kesehatan = Math.max(0, d.kesehatan - 3.2 * j);
    }
    /* pasangan & penghuni serumah memiliki bar HB — P289 FIX:
       - Sesama jenis (mis. teman serumah cowok) DILARANG mengajak pemain HB! Malah bisa diam-diam menggoda istri!
       - Ipar/sepupu lawan jenis yg tinggal serumah bisa punya kehendak sendiri menggoda pemain! */
    if (S.keluarga && S.keluarga.length) {
      var gPemJ = (S.profil && S.profil.gender) || 'cowok';
      var istRumah = S.keluarga.filter(function (x) { return adalahPasangan(x) && !apakahPasanganSedangIkut(S, x) && !(x.ldr && x.ldr.aktif) && !x.phLuar && !(x.sedangSyutingSampai && (S.hari * 1440 + Math.floor(S.menit)) < x.sedangSyutingSampai) && x.lokasi !== 'kedai' && !x.sakit; })[0] || null;
      var kbrPs = langkahSyutingPornstarIstri(S, dMenit);
      if (kbrPs && kbrPs.length) kabar = kabar.concat(kbrPs);
      S.keluarga.forEach(function (kl) {
        var isSdrHidup = ['adik', 'kakak', 'sepupu', 'adik_ipar', 'kakak_ipar'].indexOf(kl.peran) >= 0 && KAL.usia(S.hari, kl.tglLahir) >= 18;
        if (!adalahPasangan(kl) && !adalahSerumah(kl) && !isSdrHidup) return;
        var sdhHbK = (kl.pernahHb || 0) > 0 || adalahPasangan(kl) || kl.pernahMenikah || kl.statusNikah === 'cerai';
        var refSahK = kl.terakhirHbPemainHari != null ? kl.terakhirHbPemainHari : (kl.terakhirHbHari != null ? kl.terakhirHbHari : (S.hari || 0));
        var hariTanpaSahK = adalahPasangan(kl) ? Math.max(0, (S.hari || 0) - refSahK) : 0;
        var ekstraLamaK = hariTanpaSahK >= 14 ? Math.min(0.8, (hariTanpaSahK - 12) * 0.04) : 0;
        /* P669: Bar HB istri/pasangan terkontrol & tidak lagi ditahan di 50%; naik lebih cepat bila sering jumpa pasangan atau ngumpul dengan lawan jenis */
        var naikK = (sdhHbK ? 0.55 : 0.30) + ekstraLamaK;
        var sedangMessJ = !!(g.KK_KAPAL && ((g.KK_KAPAL.sedangDiMess && g.KK_KAPAL.sedangDiMess(S)) || (g.KK_KAPAL.sedangBertugas && g.KK_KAPAL.sedangBertugas(S)))); /* P303: bertugas di kapal juga tidak ketemu muka */
        var sedangKunjungiLnJ = !!(S.kunjunganIstriLn && S.kunjunganIstriLn.pasId === kl.id);
        var diKotaRumahJ = !sedangMessJ && (sedangKunjungiLnJ || kabDi(S) === kotaKeluarga(S, kl));
        var bersamaPemainK = (apakahPasanganSedangIkut(S, kl)) || (hotelAktif(S) && S.hotelAktif && S.hotelAktif.pasanganId === kl.id) || (diKotaRumahJ && d.posisi === 'kos' && !(kl.ldr && kl.ldr.aktif) && !kl.phLuar && kl.lokasi !== 'kedai');
        if (adalahPasangan(kl) && bersamaPemainK) naikK += 1.45;
        var sedangNgumpulLuarK = !!(kl.keluar && (S.hari * 24 + Math.floor(S.menit / 60)) < kl.keluar.sampai);
        var adaLawanSerumahK = S.keluarga.some(function (x) { return x && x.id !== kl.id && !adalahPasangan(x) && adalahSerumah(x) && x.gender !== kl.gender && kotaKeluarga(S, x) === kotaKeluarga(S, kl); });
        if (sedangNgumpulLuarK) naikK += 1.65;
        else if (adaLawanSerumahK && !bersamaPemainK) naikK += 0.75;
        kl.hb = batas((kl.hb == null ? 15 : kl.hb) + naikK * j);
        /* 1) Ajakan HB ke PEMAIN hanya boleh dari pasangan / serumah LAWAN JENIS yg tidak LDR & pemain benar-benar di rumah domisili (bukan beda kota / bukan di mess)! */
        if (diKotaRumahJ && kl.gender !== gPemJ && (adalahPasangan(kl) || adalahSerumah(kl)) && !(kl.ldr && kl.ldr.aktif) && (!kl.phLuar || sedangKunjungiLnJ) && d.posisi === 'kos' && (S.menit % 1440) >= 1200 && kl.lokasi !== 'kedai' && !kl.sakit && !(kl.keluar && (S.hari * 24 + Math.floor(S.menit / 60)) < kl.keluar.sampai) && !(kl.sedangSyutingSampai && (S.hari * 1440 + Math.floor(S.menit)) < kl.sedangSyutingSampai) && !d.sakit && kl.hb >= 65 && S.ajakanHbHari !== S.hari) {
          S.ajakanHbHari = S.hari;
          S.ajakanHbPasanganId = kl.id;
        }
        /* 2) P289 + P665: Teman serumah / kerabat lawan jenis istri di KOTA YANG SAMA dengan istri (bukan saat istri ikut di mobil!) */
        if (!adalahPasangan(kl) && kl.gender === gPemJ && istRumah && kotaKeluarga(S, kl) === kotaKeluarga(S, istRumah) && kl.gender !== istRumah.gender && kl.hb >= 75 && S.godaanHari !== S.hari && !S.godaanSerumah && Math.random() < 0.14 * j) {
          S.godaanHari = S.hari;
          var refIstSah = istRumah.terakhirHbPemainHari != null ? istRumah.terakhirHbPemainHari : (istRumah.terakhirHbHari != null ? istRumah.terakhirHbHari : (S.hari || 0));
          var lamaIstSah = Math.max(0, (S.hari || 0) - refIstSah);
          var pelIstMau = 0.45 + (lamaIstSah >= 10 ? Math.min(0.25, (lamaIstSah - 8) * 0.02) : 0);
          var istMau = istriBolehHbLuar(S, istRumah) && ((istRumah.hb || 55) >= 85 || (istRumah.bahagia || 80) < 45 || lamaIstSah >= 100) && Math.random() < pelIstMau;
          if (istMau) {
            kl.hb = 0; istRumah.hb = 0;
            if (g.KK_TEMAN && g.KK_TEMAN.catatSelingkuhPasangan) {
              g.KK_TEMAN.catatSelingkuhPasangan(S, istRumah, kl.nama + ' (' + labelPeran(S, kl) + ')', kl.gender, S.hari);
            }
            istRumah.ketahuan = { dengan: kl.nama + ' (' + labelPeran(S, kl) + ')', tempat: 'rumah', hari: S.hari, alasan: 'Digoda diam-diam saat serumah' };
            kabar.push('😳 ' + kl.nama + ' (' + labelPeran(S, kl) + ') diam-diam menggoda ' + istRumah.nama + ' saat bar HB tinggi — keduanya kepergok terlalu mesra di rumah!');
          } else {
            S.godaanSerumah = {
              target: 'pasangan', pelakuId: kl.id, pelakuNama: kl.nama, peran: labelPeran(S, kl),
              pasanganId: istRumah.id, pasanganNama: istRumah.nama, hari: S.hari,
              teks: istRumah.nama + ' mengadu padamu: "Sayang, ' + kl.nama + ' (' + labelPeran(S, kl) + ') tadi coba godain dan ngajak aku aneh-aneh diam-diam di rumah!"'
            };
            kabar.push('⚠️ ' + istRumah.nama + ' melapor: ' + kl.nama + ' (' + labelPeran(S, kl) + ') diam-diam mencoba menggodanya! Tap notifikasi untuk bersikap.');
          }
        }
        /* 3) P289 + P665: Ipar / Sepupu LAWAN JENIS serumah yg HB tinggi -> hanya jika benar-benar di KOTA RUMAH yg sama (tidak teleport ke luar negeri!) */
        if (diKotaRumahJ && !adalahPasangan(kl) && isSdrHidup && kl.gender !== gPemJ && d.posisi === 'kos' && kl.hb >= 72 && S.godaanHari !== S.hari && !S.godaanSerumah && Math.random() < 0.12 * j) {
          S.godaanHari = S.hari;
          S.godaanSerumah = {
            target: 'pemain', pelakuId: kl.id, pelakuNama: kl.nama, peran: labelPeran(S, kl), hari: S.hari,
            teks: kl.nama + ' (' + labelPeran(S, kl) + ') mendekatimu dengan tatapan manja di rumah: "Kak, lagi santai? Sini dong temenin aku berdua..." (Bar HB ' + Math.round(kl.hb) + '%)'
          };
          kabar.push('😏 ' + kl.nama + ' (' + labelPeran(S, kl) + ') mulai menggodamu di rumah! Tap notifikasi untuk merespons.');
        }
      });
      /* istri/pasangan kadang kirim pesan WA atau telepon saat pemain di luar rumah — P665: DILARANG jika istri sedang BERSAMA kita (di mobil/hotel/rumah)! */
      var pUtama = pasanganAktif(S);
      if (pUtama && d.posisi !== 'kos' && !apakahPasanganBersamaPemain(S, pUtama) && (S.menit % 1440) >= 540 && (S.menit % 1440) <= 1140 && S.pesanPasanganHari !== S.hari && Math.random() < 0.25 * j) {
        S.pesanPasanganHari = S.hari;
        var butuhDapur = !S.rumahTangga || (S.rumahTangga.aktifSampai || -1) <= S.hari;
        var teksPesan = butuhDapur
          ? 'Sayang, uang belanja dapur bulan ini udah menipis nih. Jangan lupa berikan nafkah bulanan di menu Keluarga ya biar aku bisa belanja keperluan rumah tangga!'
          : ['Sayang, lagi sibuk narik ya? Jangan lupa makan & jaga kesehatan ya!', 'Sayang, semangat kerjanya hari ini! Nanti malam pulang ke rumah ya, aku kangen.', 'Halo sayang, gimana narik hari ini? Lancar kan?'][S.hari % 3];
        var viaTelp = Math.random() < 0.35;
        S.pesanKeluarga = S.pesanKeluarga || [];
        S.pesanKeluarga.unshift({ hari: S.hari, jam: S.menit % 1440, dari: pUtama.nama, jenis: viaTelp ? 'Telepon Masuk' : 'WhatsApp Masuk', teks: teksPesan });
        if (S.pesanKeluarga.length > 25) S.pesanKeluarga.length = 25;
        kabar.push((viaTelp ? '📞 Telepon dari ' : '💬 WhatsApp dari ') + pUtama.nama + ': "' + teksPesan + '"');
      }
    }
    var turunStamina = TURUN.stamina * (kerja ? 1.5 : 1) * (efekRokok ? 0.65 : 1) + (kerja && (d.hb || 0) >= 95 ? 2.2 : 0) + (d.kenyang < 5 ? 8 : 0) + (d.minum < 5 ? 10 : 0) + (d.sakit ? (d.sakit.berat ? 5 : 2.5) : 0) + (d.kesehatan < 50 ? 2 : 0);
    if (d.posisi === 'kos' && !kerja) {
      var efR = efekRumah(S);
      /* P454: santai di rumah hanya memulihkan stamina bila belum terlalu lama melek; tanpa tidur >16 jam stamina tetap turun (wajib tidur) */
      var nowAbs = S.hari * 1440 + Math.floor(S.menit || 0);
      var rwT = d.riwayatTidur || [], akhirT = rwT.length ? rwT[rwT.length - 1].akhir : null;
      if (akhirT == null) { if (d._melekSejak == null) d._melekSejak = nowAbs; akhirT = d._melekSejak; }
      var jamMelek = Math.max(0, (nowAbs - akhirT) / 60);
      if (jamMelek < 16) turunStamina = -(6 + Math.min(22, efR.bonusIstirahat));
      else if (jamMelek < 24) turunStamina = TURUN.stamina * 0.5;
      else turunStamina = TURUN.stamina * 1.2;
    }
    d.stamina = batasS(S, d.stamina - turunStamina * j);
    /* peluang sakit akibat aktivitas berlebihan, telat makan, atau cuaca hujan */
    if (!d.sakit && S.hari > (d.kebalSampai || -1) && j > 0) {
      var hujan = g.KK_DUNIA && g.KK_DUNIA.hujanSekarang(S);
      var naikMobilOnline = S.ojek && S.ojek.online && (S.ojek.mode === 'mobil' || S.ojek.mode === 'pikap');
      var diluarHujan = hujan && d.posisi !== 'kos' && !(S.mobil && (!S.ojek.online || naikMobilOnline));
      var pakaiJas = diluarHujan && punyaJasHujan(S);
      S.pakaiJasHujanAktif = !!pakaiJas;
      var faktorJas = pakaiJas ? 0.15 : 1.0; /* Jas hujan melindungi 85% dari risiko sakit kehujanan */
      var pSakit = 0, idPenyakit = 'demam', lvParah = 'ringan';
      if (d.stamina < 12) { pSakit = 0.04; idPenyakit = 'tifus'; lvParah = 'berat'; }
      else if (d.kenyang < 8 || (d.asamLambung || 0) >= 82) { pSakit = 0.03; idPenyakit = 'maag'; lvParah = d.kenyang < 4 ? 'agak_parah' : 'sedang'; }
      else if (diluarHujan && S.ojek && S.ojek.online) { pSakit = 0.028 * faktorJas; idPenyakit = Math.random() < 0.5 ? 'masukangin' : 'flu'; lvParah = Math.random() < 0.35 ? 'agak_parah' : 'sedang'; }
      else if (diluarHujan) { pSakit = 0.012 * faktorJas; idPenyakit = 'masukangin'; lvParah = 'ringan'; }
      else if (d.stamina < 18) { pSakit = 0.018; idPenyakit = 'demam'; lvParah = d.stamina < 14 ? 'agak_parah' : 'ringan'; }
      if (pSakit > 0 && Math.random() < pSakit * j) {
        var pk = (N.penyakit || []).filter(function (x) { return x.id === idPenyakit; })[0] || { id: 'demam', nama: 'Demam & meriang', berat: false, obat: 'Paracetamol' };
        var dButuh = pk.berat ? 7 : (lvParah === 'agak_parah' ? (6 + Math.floor(Math.random() * 2)) : (lvParah === 'sedang' ? (3 + Math.floor(Math.random() * 2)) : (1 + Math.floor(Math.random() * 2))));
        d.sakit = { id: pk.id, nama: pk.nama, berat: !!pk.berat, keparahan: lvParah, dosisButuh: dButuh, dosisSisa: dButuh, sampai: S.hari + (pk.berat ? 5 : 3) };
        kabar.push('🤒 Kamu jatuh sakit (' + pk.nama + ' · butuh ' + dButuh + ' dosis obat bertahap) karena ' + (pk.sebab || 'kelelahan') + '. Minum obat di Kotak P3K / Apotek K-24!');
      }
    } else if (S) {
      var hNow = !!(g.KK_DUNIA && g.KK_DUNIA.hujanSekarang && g.KK_DUNIA.hujanSekarang(S));
      S.pakaiJasHujanAktif = !!(hNow && d.posisi !== 'kos' && punyaJasHujan(S));
    }
    /* P87 (Ide #6 & #8): Cuaca Panas Terik 35°C+ (jam 11-15 tidak hujan di luar) & Pola Makan/Asam Lambung */
    var jamSiang = Math.floor(S.menit % 1440) / 60;
    var terikSiang = jamSiang >= 11 && jamSiang <= 15 && !(g.KK_DUNIA && g.KK_DUNIA.hujanSekarang && g.KK_DUNIA.hujanSekarang(S));
    if (terikSiang && d.posisi !== 'kos' && j > 0) {
      d.minum = batas(d.minum - 1.2 * j);
      if (S.profil && S.profil.gender === 'cewek' && (!S.kecantikan || S.kecantikan.sunscreenHari !== S.hari) && Math.random() < 0.08 * j) {
        var kcT = siapkanKecantikan(S);
        kcT.mulus = Math.max(25, (kcT.mulus || 65) - 1);
      }
    }
    if (d.kenyang < 12 && j > 0) {
      d.asamLambung = Math.min(100, Math.round(((d.asamLambung || 15) + 4.5 * j) * 10) / 10);
    }
    listrikKos(S, dMenit, false);
    /* baterai HP, Power Bank (maks 5 unit bersamaan; UNEED Real Capacity 100% efisiensi, merk lain 80%), & charger stop otomatis saat mengantar penumpang */
    if (S.hp) {
      var hm = hpAktif(S), mah = (hm && hm.mah) || 5000, watt = (hm && hm.watt) || 10;
      var gerakAngkutan = !!(S.angkutanMitra && S.angkutanMitra.order && S.angkutanMitra.order.status && S.angkutanMitra.order.status !== 'tunggu');
      var gerakEkspedisi = !!(S.ekspedisi && S.ekspedisi.order);
      var diKapalSkrg = diKapalAktif(S);
      var diHotelSkrg = hotelAktif(S);
      var sedangGerak = !diKapalSkrg && !diHotelSkrg && !!(S.transit || (S.ojek && S.ojek.trip) || (S.travel && S.travel.aktif && S.travel.status !== 'tunggu') || gerakAngkutan || gerakEkspedisi);
      var diRumahListrik = d.posisi === 'kos' && !S.rumah.padam;
      var sedangWarkopTravel = !!(S.travel && S.travel.aktif && S.travel.status === 'tunggu');
      var diStop = !!d.diTempat && !sedangGerak; /* P553/P557: sedang singgah di tempat (berhenti, bukan saat jalan) */
      var listrikTersedia = !sedangGerak && (diRumahListrik || hotelAktif(S) || diStop || !!(S.ojek && S.ojek.diWarkop) || sedangWarkopTravel || !!(d.diTempat && d.diTempat.colokan) || diKapalSkrg || (d.posisi === 'kedai' && !(S.usaha && S.usaha.berhentiSewa) && (!g.KK_USAHA || g.KK_USAHA.listrikNyala(S)))); /* P415 + P556 + P598: colokan rumah, hotel, warkop, kapal penyeberangan */
      if (sedangGerak && S.hp.cas) S.hp.cas = false;
      var cabutListrikPb = !!(listrikTersedia && (diRumahListrik || S.hp.cas));
      if (S.hp.pbAutoPasang) autoPasangPb(S, listrikTersedia, kabar, cabutListrikPb);
      var bisaCas = S.hp.cas && listrikTersedia;
      /* cas semua Power Bank milik pemain di rumah / kapal / hotel / warung */
      var casPbAktif = !sedangGerak && listrikTersedia && (S.hp.pbCas || (S.hp.pbAutoCas && (diRumahListrik || diKapalSkrg))); /* P551+P598 */
      if (casPbAktif && S.hp.pbMilik) {
        var masihBelumPenuh = false;
        Object.keys(S.hp.pbMilik).forEach(function (pid) {
          var pm = pbModel(pid), stP = S.hp.pbMilik[pid];
          if (!pm || !stP) return;
          if (typeof stP.sisaMah !== 'number' || isNaN(stP.sisaMah)) stP.sisaMah = pm.mah;
          if (typeof stP.bh !== 'number' || isNaN(stP.bh)) stP.bh = 100;
          var capEfPb = Math.round(pm.mah * (Math.max(55, Math.min(100, stP.bh)) / 100));
          if (stP.sisaMah < capEfPb) {
            var sblmP = stP.sisaMah;
            var wattPbIn = (pm.wattIn || 18) * pbFaktorCas(S, pm);
            stP.sisaMah = Math.min(capEfPb, stP.sisaMah + (wattPbIn * 0.85 * 1000 / 3.85) * j);
            if (diKapalSkrg && j > 0) {
              var bhPb0 = stP.bh;
              stP.bh = Math.max(55, stP.bh - 0.55 * j);
              if (Math.floor(stP.bh) < Math.floor(bhPb0)) {
                kabar.push('⚠️ Listrik genset kapal tidak stabil! Battery Health ' + pm.nama + ' turun ke ' + Math.round(stP.bh) + '%.');
              }
            }
            if (sblmP < capEfPb && stP.sisaMah >= capEfPb) {
              kabar.push('🔋 Power Bank ' + pm.nama + ' penuh 100% (' + capEfPb.toLocaleString('id-ID') + ' mAh)!');
            } else {
              masihBelumPenuh = true;
            }
          }
        });
        if (!masihBelumPenuh && S.hp.pbCas) S.hp.pbCas = false;
      } else if (S.hp.pbCas && !listrikTersedia) {
        S.hp.pbCas = false;
      }
      if (bisaCas) {
        var casEf = wattCasEfektif(S);
        if (!casEf.ok || casEf.watt <= 0) {
          S.hp.cas = false;
          kabar.push('⚠️ ' + casEf.alasan);
        } else {
          /* kalkulasi waktu nyata: Wh baterai = (mAh * BH%) * 3.85V / 1000; daya efektif 84% (melambat di atas 80% kurva CC-CV) */
          var bhSkrg = bhHpAktif(S, hm.id);
          var whBat = Math.max(5, (mah * (bhSkrg / 100)) * 3.85 / 1000);
          var kurva = S.hp.baterai >= 80 ? 0.58 : 0.86;
          var naikBat = ((casEf.watt * kurva) / whBat) * j * 100;
          var batLama = S.hp.baterai;
          S.hp.baterai = Math.min(100, S.hp.baterai + naikBat);
          if (diKapalSkrg && j > 0 && hm && hm.id) {
            S.gadget = S.gadget || {};
            if (!S.gadget[hm.id]) S.gadget[hm.id] = { dibeli: S.hari || 0, pakai: 0, bh: bhSkrg };
            if (typeof S.gadget[hm.id].bh !== 'number') S.gadget[hm.id].bh = bhSkrg;
            var bhHp0 = S.gadget[hm.id].bh;
            S.gadget[hm.id].bh = Math.max(55, S.gadget[hm.id].bh - 0.45 * j);
            if (Math.floor(S.gadget[hm.id].bh) < Math.floor(bhHp0)) {
              kabar.push('⚠️ Tegangan listrik genset kapal tidak stabil! Battery Health ' + hm.nama + ' turun ke ' + Math.round(S.gadget[hm.id].bh) + '%.');
            }
          }
          if (batLama < 100 && S.hp.baterai >= 100) { S.hp.cas = false; kabar.push('⚡ Baterai ' + hm.nama + ' penuh 100% (' + casEf.watt + 'W masuk dari ' + casEf.charger.nama + ').'); }
        }
      } else {
        if (S.hp.cas && !bisaCas) S.hp.cas = false;
        var pakaiOjek = S.ojek && S.ojek.online;
        var sedangTrip = pakaiOjek && S.ojek.trip;
        var pakaiTravel = S.travel && S.travel.aktif;
        var sedangTransit = !!(S.transit);
        var apkNm = S._apkAktif || '';
        var fakApk = 0;
        if (apkNm === 'peta' || apkNm === 'driver') fakApk = 0.85;
        else if (apkNm === 'sosmed' || apkNm === 'mall' || apkNm === 'otomotif' || apkNm === 'toko') fakApk = 0.72;
        else if (apkNm) fakApk = 0.48;
        var maDasar = maAktifHp(hm);
        /* P382: Konsumsi baterai HP realistis sesuai APK yg dibuka, navigasi GPS trip, browsing, & standby */
        var fakAkt = sedangTrip ? 1.05 : Math.max(fakApk, pakaiOjek ? 0.55 : 0.015); /* P433: arus APK hiburan dihitung terpisah di hiburanJalan (tidak dobel) */
        var butuhMah = maDasar * fakAkt * j;
        var bhAkt = bhHpAktif(S, hm.id);
        var mahEfektif = Math.max(1200, mah * (bhAkt / 100));
        var pbList = pbDipakaiList(S), pbSum = pbRingkasan(S);
        if (pbList.length && pbSum.adaDaya) {
          /* suplai dari gabungan hingga 5 Power Bank aktif; UNEED Real Capacity = 100% efisiensi, merk standar = 80% */
          var wattEf = Math.min(pbSum.wattOutMaks || 18, watt || 10);
          var maksKirim = ((wattEf * 0.82) / 3.85) * 1000 * j;
          var kurangHpMah = Math.max(0, (100 - S.hp.baterai) / 100 * mahEfektif);
          var sisaTargetKirim = Math.min(maksKirim, butuhMah + kurangHpMah);
          var terkirimTotal = 0;
          for (var pi = 0; pi < pbList.length && sisaTargetKirim > 0.001; pi++) {
            var pidA = pbList[pi], pmA = pbModel(pidA), stA = S.hp.pbMilik[pidA];
            if (!pmA || !stA || stA.sisaMah <= 0) continue;
            var ef = pmA.realCapacity ? 1.0 : 0.8;
            var sedot = sisaTargetKirim / ef;
            if (sedot >= stA.sisaMah) {
              var kUnit = stA.sisaMah * ef;
              terkirimTotal += kUnit;
              sisaTargetKirim -= kUnit;
              stA.sisaMah = 0;
              stA.pakai = (stA.pakai || 0) + 1;
              kabar.push('🔋 Daya ' + pmA.nama + ' habis (0 mAh)! Cas di rumah.');
            } else {
              stA.sisaMah -= sedot;
              stA.pakai = (stA.pakai || 0) + (j * 0.2);
              terkirimTotal += sisaTargetKirim;
              sisaTargetKirim = 0;
            }
          }
          var deltaMah = terkirimTotal - butuhMah;
          S.hp.baterai = Math.max(0, Math.min(100, S.hp.baterai + (deltaMah / mahEfektif) * 100));
        } else {
          var turunBat = (butuhMah / mahEfektif) * 100;
          var sblm = S.hp.baterai;
          S.hp.baterai = Math.max(0, S.hp.baterai - turunBat);
          if (sblm > 15 && S.hp.baterai <= 15) kabar.push('Baterai ' + hm.nama + ' tinggal ' + Math.round(S.hp.baterai) + '%! Singgah cas di toko/pangkalan atau sambungkan Power Bank.');
          if (sblm > 0 && S.hp.baterai <= 0) {
            /* P84: Jika sedang mengantar penumpang, JANGAN batalkan trip! Tetap antar sampai tujuan, lalu auto-offline setelah selesai */
            if (pakaiOjek && S.ojek && S.ojek.trip) {
              S.ojek.offlineSetelahTrip = true;
              kabar.push('🔋 Baterai HP habis (0%)! Tetap antarkan penumpang sampai tujuan, akun otomatis offline setelah selesai.');
            } else if (pakaiOjek && g.KK_OJEK) {
              g.KK_OJEK.offline(S, true);
              kabar.push('HP mati kehabisan baterai karena GPS Maps ojol! Akun driver otomatis offline.');
            } else {
              kabar.push('Baterai HP habis (0%). Cas HP atau sambungkan Power Bank di menu HP.');
            }
          }
        }
      }
      /* kuota terpakai sangat presisi saat online narik ojol (Google Maps / Apple Maps & order) tanpa WiFi */
      if (S.ojek && S.ojek.online && !adaWifi(S)) {
        var kuotaMapsJam = S.ojek.trip ? 0.048 : 0.028; /* 48 MB/jam saat navigasi trip, 28 MB/jam saat standby */
        var ck = pakaiKuota(S, kuotaMapsJam * j);
        if (ck !== true) {
          if (S.ojek.trip) {
            S.ojek.offlineSetelahTrip = true;
          } else if (g.KK_OJEK) {
            g.KK_OJEK.offline(S, true);
            kabar.push('Akun driver ojol otomatis offline: ' + ck);
          }
        }
      }
      /* P84 (Fase C): Tingkat kebersihan & kebutuhan buang air (WC) berjalan alami tiap jam */
      /* P148: badan berkeringat hanya saat jalan kaki/kerja di luar; di mobil/motor (tanpa keringat) turun jauh lebih lambat */
      var diKendaraanBersih = !!((S.ojek && S.ojek.online) || (S.travel && S.travel.aktif) || S.transit);
      var turunBersih = (kerja ? 2.6 : 0.9) * (diKendaraanBersih ? 0.35 : 1) * ((g.KK_DUNIA && g.KK_DUNIA.hujanSekarang && g.KK_DUNIA.hujanSekarang(S) && S.diri.posisi !== 'kos') ? 1.45 : 1);
      S.diri.kebersihan = batas((S.diri.kebersihan == null ? 85 : S.diri.kebersihan) - turunBersih * j);
      S.diri.buangAir = batas((S.diri.buangAir == null ? 15 : S.diri.buangAir) + 4.8 * j);
      if (g.KK_EKO && g.KK_EKO.cekOverheatHp) {
        var kbOh = g.KK_EKO.cekOverheatHp(S, dMenit);
        if (kbOh) kabar.push(kbOh);
      }
    }
    if (g.KK_PONSEL && g.KK_PONSEL.tik) g.KK_PONSEL.tik(S, j, dMenit, kabar);
    /* simulasi usaha Rental PS berjalan tiap menit */
    var kbRental = jalanRentalPs(S, dMenit);
    if (kbRental && kbRental.length) kabar = kabar.concat(kbRental);
    /* anak / keluarga yang diminta bantu kerja ringan di kedai */
    if (S.fase === 'buka' && S.keluarga && S.keluarga.length) {
      var bantu = S.keluarga.filter(function (kl) { return kl.lokasi === 'kedai'; });
      if (bantu.length && S.dunia) {
        S.dunia.kotor = Math.max(0, S.dunia.kotor - dMenit * 0.25 * bantu.length);
      }
    }
    if (d.kesehatan <= 0) {
      d.memicuMeninggal = 'Pola hidup tidak sehat & mengabaikan kondisi tubuh yang kritis hingga kesehatan habis (0%).';
    } else if (kerja && (d.stamina <= 1.5 || (d.kesehatan <= 14 && d.stamina < 20))) {
      d.memicuPingsan = d.stamina <= 1.5
        ? 'Memaksakan terus bekerja saat stamina sudah habis total (' + Math.round(d.stamina) + '%).'
        : 'Memaksakan terus bekerja saat kondisi kesehatan tubuh kritis (' + Math.round(d.kesehatan) + '%).';
    } else if (d.stamina < 8 && !kerja && Math.random() < 0.15 * j) {
      kabar.push('⚠️ Badan sangat lelah dan mengantuk berat! Segera pulang dan tidur agar tidak pingsan.');
    }
    /* Auto-Merokok realistis sesuai pola perokok (hanya berjalan saat bangun; banyak tidur → lebih awet, begadang → bisa 2 bks!) */
    if (S.rokok && S.rokok.pola && S.rokok.pola !== 'off' && !S.tidurAnim && j > 0) {
      var prAuto = POLA_ROKOK[S.rokok.pola];
      if (prAuto && prAuto.btgPer16Jam > 0) {
        S.rokok.akumBatang = (S.rokok.akumBatang || 0) + (prAuto.btgPer16Jam / 16) * j;
        var batasLoop = 0;
        while (S.rokok.akumBatang >= 1 && batasLoop < 6) {
          batasLoop++;
          S.rokok.akumBatang -= 1;
          var idHisap = (S.rokok.tetapId && S.rokok.stok && S.rokok.stok[S.rokok.tetapId] > 0)
            ? S.rokok.tetapId
            : Object.keys((S.rokok && S.rokok.stok) || {}).filter(function (k) { return S.rokok.stok[k] > 0; })[0];
          if (!idHisap && S.rokok.autoBeli && S.rokok.tetapId) {
            var rbAuto = beliRokokAuto(S, S.rokok.tetapId);
            if (rbAuto && rbAuto.ok) {
              kabar.push(rbAuto.teks);
              idHisap = S.rokok.tetapId;
            } else {
              S.rokok.akumBatang = 0;
              if (rbAuto) kabar.push('🚬 Auto-beli rokok gagal: ' + rbAuto);
              break;
            }
          }
          if (!idHisap) { S.rokok.akumBatang = 0; break; }
          var rHisap = merokok(S, idHisap, true);
          if (rHisap && rHisap.ok && rHisap.warn) kabar.push(rHisap.warn);
        }
      }
    }
    /* Auto Makan & Minum (P148 + P244): di bawah 70% otomatis makan & minum, buang air otomatis di 70% (pakai dompet atau bank jika dompet kurang) */
    if (S.autoMakanMinum && j > 0) {
      if (d.minum < 70) {
        for (var miAuto = 0; miAuto < 2 && d.minum < 75; miAuto++) {
          var pMin = pilihAutoMakan(S, 'minum', 100 - d.minum);
          var rmAuto = pMin && eksekusiAutoMakan(S, pMin);
          if (rmAuto && rmAuto.ok) kabar.push('Auto Minum: ' + rmAuto.teks);
          else break;
        }
      }
      if (d.kenyang < 70) {
        var pMak = pilihAutoMakan(S, 'kenyang', 100 - d.kenyang);
        var rkAuto = pMak && eksekusiAutoMakan(S, pMak);
        if (rkAuto && rkAuto.ok) kabar.push('Auto Makan: ' + rkAuto.teks);
      }
      if ((d.buangAir || 0) >= 70) { var wcA = buangAir(S); if (wcA && wcA.ok) kabar.push('Auto Buang Air: ' + wcA.teks); }
    }
    return kabar;
  }
  /* pemakaian listrik kos (kW): kulkas 24 jam, AC saat di kos, TV/PS saat dipakai; Genset/EcoFlow menjaga listrik darurat tidak padam */
  function listrikKos(S, menit, tidur, alat) {
    var r = S.rumah;
    var cadangan = punya(S, 'gensetmini') || punya(S, 'panel_surya');
    if (r.kwh <= 0) { r.padam = !cadangan; return; }
    var kw = (punya(S, 'kulkas') ? 0.05 : 0) + (punya(S, 'kulkas2') ? 0.07 : 0) + (punya(S, 'kulkas_side') ? 0.08 : 0);
    if (S.diri.posisi === 'kos') kw += adaAc(S) ? (tidur ? 0.35 : 0.2) : 0.05; /* AC 1/2 PK; tanpa AC hanya lampu, perkiraan */
    if (alat) kw += alat;
    var hemPln = (g.KK_EKO && g.KK_EKO.faktorHematPln) ? g.KK_EKO.faktorHematPln(S) : 1.0;
    if (punya(S, 'panel_surya')) hemPln *= 0.55; /* Solar panel hemat listrik 45% */
    r.kwh = Math.max(0, r.kwh - kw * hemPln * menit / 60);
    if (r.kwh === 0) r.padam = !cadangan;
  }
  function beliTokenKos(S, nominal) {
    var t = g.KK_USAHA.token(S, nominal);
    var by = g.KK_UANG.bayarPilihan(S, t.bayar, 'Token listrik PLN ' + tempat(S) + ' ' + nominal.toLocaleString('id-ID'), S._metodeBayar || 'bank');
    if (by !== true) return by;
    S.rumah.kwh += t.kwh; S.rumah.padam = false;
    return { ok: true, kwh: t.kwh, bayar: t.bayar };
  }

  /* ---------- makan dan minum (pengeluaran pribadi di luar kedai HANYA memakai uang dompet pribadi, TIDAK menyentuh uang laci kedai) ---------- */
  function bayarTunai(S, jml) {
    if (g.KK_UANG.bayarDompet && g.KK_UANG.bayarDompet(S, jml)) {
      S.hariIni.pribadi = (S.hariIni.pribadi || 0) + jml; return true;
    }
    return false;
  }
  /* jenis: warung | ojol | masak | air | kopi. Hasil: { ok, menit (waktu yang dipakai), teks } atau teks alasan */
  /* P148: Auto Makan & Minum memilih kandidat yang paling murah dan cukup mengisi sampai penuh; jika tidak ada yang cukup, pilih yang paling banyak mengisi */
  function pilihAutoMakan(S, jenis, butuh) {
    var d = S.diri, kos = d.posisi === 'kos', dompet = (S.uang && S.uang.dompet) || 0, bankSaldo = (S.bank && S.bank.saldo) || 0;
    var danaBisa = Math.max(dompet, bankSaldo), daftar = [];
    if (jenis === 'kenyang') {
      if (kos && S.rumahTangga && (S.rumahTangga.aktifSampai || -1) >= S.hari) daftar.push({ kind: 'rumahMakan', efek: 80, harga: 0 });
      if (kos && (punya(S, 'ricecooker') || punya(S, 'kompor'))) daftar.push({ kind: 'rumahMasak', efek: 55 + efekRumah(S).bonusKenyang, harga: g.KK_HARGA ? g.KK_HARGA(S, 7000) : 7000 });
      (N.makanan || []).forEach(function (x) { if ((x.kenyang || 0) > 0) daftar.push({ kind: 'warung', id: x.id, efek: x.kenyang, harga: hargaItem(S, x) }); });
    } else {
      if (kos && punya(S, 'dispenser')) daftar.push({ kind: 'rumahAir', efek: 40 + (punya(S, 'kulkas2') ? 16 : punya(S, 'kulkas') ? 10 : 0), harga: ((siapkanKebutuhanRumah(S).galon || 0) > 0 ? 0 : (g.KK_HARGA ? g.KK_HARGA(S, 4000) : 4000)) });
      var itAir = itemMakan('air');
      if (itAir) daftar.push({ kind: 'warung', id: 'air', efek: itAir.minum || 35, harga: hargaItem(S, itAir) });
      (N.minuman || []).forEach(function (x) { if ((x.minum || 0) > 0) daftar.push({ kind: 'warung', id: x.id, efek: x.minum, harga: hargaItem(S, x) }); });
    }
    var ada = daftar.filter(function (c) { return !isNaN(c.harga) && c.harga <= danaBisa; });
    if (!ada.length) return null;
    var cukup = ada.filter(function (c) { return c.efek >= butuh; });
    if (cukup.length) return cukup.sort(function (a, b) { return a.harga - b.harga || a.efek - b.efek; })[0];
    return ada.sort(function (a, b) { return b.efek - a.efek || a.harga - b.harga; })[0];
  }
  function eksekusiAutoMakan(S, c) {
    if (c.kind === 'rumahMakan') return makanDiRumah(S);
    if (c.kind === 'rumahMasak') return makan(S, 'masak');
    if (c.kind === 'rumahAir') {
      var rAir = makan(S, 'air');
      if (rAir && rAir.ok) return rAir;
    }
    var metodeLama = S._metodeBayar;
    var dompet = (S.uang && S.uang.dompet) || 0;
    if (dompet < (c.harga || 0) + 5000 && S.bank && S.bank.saldo >= (c.harga || 0) + 5000) {
      S._metodeBayar = 'bank';
    }
    var resB = beli(S, c.id || 'air', 'warung');
    S._metodeBayar = metodeLama;
    return resB;
  }
  function makan(S, jenis) {
    var d = S.diri, k = kotaDi(S);
    if (jenis === 'warung') {
      return beli(S, 'nasi', 'warung');
    }
    if (jenis === 'ojol') {
      var biaya = Math.round(k.makan * N.makanOjol.tambahHarga / 500) * 500 + N.makanOjol.ongkir;
      if (g.KK_UANG.bayarQris(S, biaya)) { /* dari saldo QRIS */ }
      else if (S.bank.saldo >= biaya) S.bank.saldo -= biaya;
      else return 'Saldo tidak cukup untuk pesan makanan ' + rp(biaya) + '.';
      S.hariIni.pribadi = (S.hariIni.pribadi || 0) + biaya;
      d.pesananMakan = (S.hari * 1440 + S.menit) + N.makanOjol.tunggu;
      return { ok: true, menit: 0, teks: 'Pesan makanan lewat GoFood ' + rp(biaya) + ' termasuk ongkir. Sampai sekitar ' + N.makanOjol.tunggu + ' menit lagi.' };
    }
    if (jenis === 'masak') {
      if (d.posisi !== 'kos' || !(punya(S, 'ricecooker') || punya(S, 'kompor'))) return 'Masak sendiri butuh rice cooker atau kompor.';
      var kbM = siapkanKebutuhanRumah(S);
      if (punya(S, 'kompor') && (kbM.lpg || 0) <= 0 && !punya(S, 'ricecooker')) {
        return 'Tabung Gas LPG 3kg di dapur habis! Beli isi ulang Gas LPG 3kg (Rp22.000) di Kebutuhan Rumah dulu.';
      }
      var hMsk = g.KK_HARGA ? g.KK_HARGA(S, 7000) : 7000; if (!bayarTunai(S, hMsk)) return 'Uang tunai di dompet pribadi tidak cukup untuk beras dan lauk (' + rp(hMsk) + ').';
      if (punya(S, 'kompor') && (kbM.lpg || 0) > 0) kbM.lpg = Math.max(0, kbM.lpg - 1);
      catatPakai(S, 'ricecooker'); catatPakai(S, 'kompor'); catatPakai(S, 'mejamakan'); catatPakai(S, 'airfryer'); catatPakai(S, 'panciset');
      var efMsk = efekRumah(S);
      d.kenyang = batas(d.kenyang + 55 + efMsk.bonusKenyang);
      d.minum = batas((d.minum || 0) + 75);
      d.asamLambung = Math.max(0, (d.asamLambung || 15) - 10);
      d.imun = Math.min(100, (d.imun == null ? 75 : d.imun) + 4);
      if (efMsk.bonusSehatMakan > 0) d.kesehatan = batas((d.kesehatan == null ? 100 : d.kesehatan) + efMsk.bonusSehatMakan);
      return { ok: true, menit: 40, jenisAnim: 'masak', alatMakan: 'sendok', teks: '🍳 Masak di ' + tempat(S) + ' (Rp7.000 · +' + (55 + efMsk.bonusKenyang) + '% kenyang' + (punya(S, 'kompor') ? ' · Sisa Gas LPG: ' + kbM.lpg + 'x masak' : '') + ').' };
    }
    if (jenis === 'air') {
      var kbA = siapkanKebutuhanRumah(S);
      var pakaiGalon = false;
      if (d.posisi === 'kos') {
        if ((punya(S, 'dispenser') || (kbA.galon || 0) > 0) && (kbA.galon || 0) > 0) {
          kbA.galon = Math.max(0, kbA.galon - 1);
          pakaiGalon = true;
        } else if (!bayarTunai(S, g.KK_HARGA ? g.KK_HARGA(S, 4000) : 4000)) {
          return 'Air galon rumah habis & uang tunai di dompet tidak cukup (' + rp(g.KK_HARGA ? g.KK_HARGA(S, 4000) : 4000) + '). Isi ulang galon di Kebutuhan Rumah.';
        }
        catatPakai(S, 'dispenser'); catatPakai(S, 'kulkas'); catatPakai(S, 'kulkas2');
      } else if (!bayarTunai(S, g.KK_HARGA ? g.KK_HARGA(S, 4000) : 4000)) {
        return 'Uang tunai di dompet pribadi tidak cukup (' + rp(g.KK_HARGA ? g.KK_HARGA(S, 4000) : 4000) + ').';
      }
      var bnsMinum = (d.posisi === 'kos' ? (punya(S, 'kulkas2') ? 16 : punya(S, 'kulkas') ? 10 : 0) : 0);
      d.minum = batas(d.minum + 100 + bnsMinum); /* P428: minum sampai hilang dahaga */
      d.asamLambung = Math.max(0, (d.asamLambung || 15) - 4);
      if (d.posisi === 'kos' && (punya(S, 'blender') || punya(S, 'slowjuicer'))) d.kesehatan = batas((d.kesehatan == null ? 100 : d.kesehatan) + (punya(S, 'slowjuicer') ? 3 : 2));
      return { ok: true, menit: 2, jenisAnim: 'minum', warnaMinum: '#e0f2fe', labelMinum: 'Air Putih Bening', teks: pakaiGalon ? ('💧 Minum air galon segar di rumah (Sisa galon: ' + kbA.galon + ' gelas).') : '💧 Minum air mineral Rp4.000 (dari dompet).' };
    }
    return 'Tidak dikenal.';
  }
  /* beli makan atau minum: cara warung (datang sendiri, bayar tunai) atau gofood (diantar, bayar saldo QRIS atau rekening) */
  function hargaItem(S, x) { return x.harga || Math.round(kotaDi(S).makan * x.kali / 500) * 500; }
  function hargaGofood(S, x) { return Math.round(hargaItem(S, x) * N.makanOjol.tambahHarga / 500) * 500 + N.makanOjol.ongkir; }
  function itemMakan(id) { return N.makanan.concat(N.minuman).filter(function (x) { return x.id === id; })[0]; }
  function beli(S, id, cara) {
    var d = S.diri, x = itemMakan(id); if (!x) return 'Tidak dikenal.';
    var pasTrvB = pasanganIkutTravel(S);
    var multPorsi = pasTrvB ? 2 : 1;
    var isMinuman = (N.minuman || []).some(function (m) { return m.id === id; });
    var mnBeli = (!isMinuman && (x.kenyang || 0) > 0) ? Math.max(x.minum || 0, x.kenyang >= 50 ? 75 : 45) : (x.minum || 0);
    if (cara === 'gofood') {
      var biaya = hargaGofood(S, x) * multPorsi;
      var byGf = g.KK_UANG.bayarPilihan(S, biaya, 'GoFood ' + x.nama + (pasTrvB ? ' (2× berdua ' + pasTrvB.nama + ')' : ''), S._metodeBayar || 'bank');
      if (byGf !== true) return byGf;
      S.hariIni.pribadi = (S.hariIni.pribadi || 0) + biaya;
      d.kiriman = d.kiriman || []; d.kiriman.push({ tiba: S.hari * 1440 + S.menit + N.makanOjol.tunggu, kenyang: x.kenyang, minum: mnBeli, nama: x.nama });
      if (pasTrvB) pasTrvB.bahagia = Math.min(100, (pasTrvB.bahagia || 75) + 2);
      return { ok: true, menit: 0, teks: 'Pesan ' + x.nama + (pasTrvB ? ' (2× porsi berdua ' + pasTrvB.nama + ')' : '') + ' lewat GoFood ' + rp(biaya) + ' termasuk ongkir. Sampai sekitar ' + N.makanOjol.tunggu + ' menit lagi.' };
    }
    var h = hargaItem(S, x) * multPorsi;
    /* P87 (Ide #3): Biaya parkir receh realistis Rp2.000 (motor) / Rp5.000 (mobil) saat berhenti jajan di luar rumah (maks 1x per 3 jam) */
    var parkirRp = 0;
    var slotParkir = Math.floor((S.hari * 1440 + S.menit) / 180);
    if (d.posisi !== 'kos' && d.posisi !== 'kedai' && S._slotParkirTerakhir !== slotParkir && (S.motor || S.mobil)) {
      var pakaiMblP = (S.ojek && (S.ojek.mode === 'mobil' || S.ojek.mode === 'pikap') && S.mobil) || (!S.motor && S.mobil);
      parkirRp = pakaiMblP ? 5000 : 2000;
      S._slotParkirTerakhir = slotParkir;
    }
    var byW = g.KK_UANG.bayarPilihan(S, h + parkirRp, 'Warung: ' + x.nama + (pasTrvB ? ' (2× berdua)' : '') + (parkirRp ? ' + Parkir' : ''), S._metodeBayar || 'dompet');
    if (byW !== true) return byW;
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + h + parkirRp;
    d.kenyang = batas(d.kenyang + x.kenyang); d.minum = batas(d.minum + mnBeli);
    if (pasTrvB) pasTrvB.bahagia = Math.min(100, (pasTrvB.bahagia || 75) + 2);
    if (x.melek) d.stamina = batasS(S, d.stamina + x.melek);
    /* P87 (Ide #6): Dampak pola makan jangka panjang (Asam lambung, Kolesterol, Imun) */
    if (id === 'gorengan' || id === 'mie') {
      d.kolesterol = Math.min(100, (d.kolesterol || 20) + (id === 'gorengan' ? 4 : 2));
      d.asamLambung = Math.min(100, (d.asamLambung || 15) + (id === 'mie' ? 3 : 2));
    } else if (id === 'nasi' || id === 'ayam' || id === 'sate' || id === 'susu' || id === 'jus') {
      d.asamLambung = Math.max(0, (d.asamLambung || 15) - 6);
      d.imun = Math.min(100, (d.imun == null ? 75 : d.imun) + 3);
    }
    if (g.KK_REAL && g.KK_REAL.catatMakan) g.KK_REAL.catatMakan(S, id);
    var diKedai = d.posisi === 'kedai', menit = diKedai ? 10 : 15;
    var warnaM = id === 'air' ? '#e0f2fe' : id === 'susu' ? '#ffffff' : (id === 'kopi' || id === 'kopisusu') ? '#451a03' : id === 'teh' ? '#b45309' : '#f59e0b';
    var alatM = (id === 'mie' || id === 'bakso') ? 'sumpit' : (id === 'ayam' || id === 'gorengan' || id === 'pecel') ? 'tangan' : 'sendok';
    return {
      ok: true, menit: menit,
      jenisAnim: isMinuman ? 'minum' : 'makan',
      warnaMinum: warnaM,
      alatMakan: alatM,
      namaMenu: x.nama,
      teks: ('Beli ' + x.nama + (pasTrvB ? ' (2× berdua ' + pasTrvB.nama + ')' : '') + ' di warung terdekat ') + rp(h) + (parkirRp ? ' (+Parkir ' + rp(parkirRp) + ')' : '') + '.'
    };
  }
  /* makanan GoFood sampai */
  function cekKiriman(S) {
    var d = S.diri, t = S.hari * 1440 + S.menit, teks = [];
    if (d.pesananMakan && t >= d.pesananMakan) { d.pesananMakan = 0; d.kenyang = batas(d.kenyang + 70); d.minum = batas(d.minum + 20); teks.push('Makanan pesanan sudah sampai dan dimakan.'); }
    if (d.kiriman && d.kiriman.length) d.kiriman = d.kiriman.filter(function (k) {
      if (t < k.tiba) return true;
      d.kenyang = batas(d.kenyang + k.kenyang); d.minum = batas(d.minum + k.minum); teks.push(k.nama + ' pesanan GoFood sudah sampai.'); return false;
    });
    return teks.length ? teks.join(' ') : null;
  }

  /* ---------- istirahat dan tidur ---------- */
  function konsolTerbaik(S) {
    var urut = ['ps5disc', 'ps5', 'ps4', 'ps3', 'ps2', 'ps1'];
    for (var i = 0; i < urut.length; i++) {
      if (punyaKonsol(S, urut[i])) return S.game.konsol[urut[i]];
    }
    return null;
  }
  function bisaMainGame(S, gm) {
    if (!gm) return false;
    if (gm.konsol === 'pc') {
      return Object.keys((S && S.gadget) || {}).some(function (id) {
        var gd = gadgetModel(id);
        return gd && (gd.jenis === 'laptop' || gd.jenis === 'pc');
      });
    }
    if (punyaKonsol(S, gm.konsol)) return true;
    if (gm.konsol === 'ps1' && punyaKonsol(S, 'ps2')) return true;
    if (gm.konsol === 'ps4' && (punyaKonsol(S, 'ps5disc') || punyaKonsol(S, 'ps5'))) return true;
    if (gm.konsol === 'ps5' && (punyaKonsol(S, 'ps5') || punyaKonsol(S, 'ps5disc'))) return true;
    return false;
  }
  function gameTerbaik(S) {
    if (!S.game || !S.game.kaset) return null;
    var terbaik = null;
    Object.keys(S.game.kaset).forEach(function (id) {
      var gm = gameModel(id);
      if (gm && bisaMainGame(S, gm) && (!terbaik || gm.stamina > terbaik.stamina)) terbaik = gm;
    });
    return terbaik;
  }
  function istirahat(S, jenis) {
    var d = S.diri;
    if (jenis === 'olahraga') {
      if (d.sakit) return 'Sedang sakit, istirahat dulu sebelum olahraga.';
      if (d.stamina < 15) return 'Stamina terlalu rendah untuk olahraga.';
      var adaTread = punya(S, 'treadmill') && d.posisi === 'kos';
      d.hb = batas((d.hb || 0) - (adaTread ? 32 : 28));
      d.kesehatan = batas((d.kesehatan == null ? 100 : d.kesehatan) + (adaTread ? 9 : 6));
      d.stamina = batasS(S, d.stamina - 10);
      d.minum = batas(d.minum - 12);
      if (adaTread) catatPakai(S, 'treadmill');
      return { ok: true, menit: 30, teks: (adaTread ? 'Lari di Treadmill 30 menit' : 'Jogging & olahraga 30 menit') + '. Pikiran lebih segar (HB turun, kesehatan naik)!' };
    }
    if (d.posisi !== 'kos') return 'Pulang dulu.';
    if (jenis === 'ps' && !adaKonsol(S)) return 'Belum punya konsol PlayStation. Beli dulu di Toko Game.';
    if (jenis === 'tv' && !punya(S, 'tv')) return 'Belum punya TV.';
    if (S.rumah.padam && jenis !== 'tidurSiang') return 'Listrik ' + tempat(S) + ' padam. Beli token dulu.';
    var besar = punya(S, 'tv55') ? 4 : 0;
    var kAktif = jenis === 'ps' ? konsolTerbaik(S) : null;
    var km = kAktif ? konsolModel(kAktif.id) : null;
    var gAktif = jenis === 'ps' ? gameTerbaik(S) : null;
    var stamPs = (km ? (km.pulih || km.stamina || 16) : 16) + (gAktif ? gAktif.stamina : S.rumah.barang.kaset ? 6 : 0);
    var naik = jenis === 'ps' ? stamPs + besar : jenis === 'tv' ? 14 + besar : 20;
    if (jenis === 'ps') {
      if (kAktif) { kAktif.pakai = (kAktif.pakai || 0) + 1; catatPakai(S, kAktif.id); }
      if (gAktif && S.game.kaset[gAktif.id]) S.game.kaset[gAktif.id].pakai = (S.game.kaset[gAktif.id].pakai || 0) + 1;
      catatPakai(S, 'tv55'); catatPakai(S, 'tv');
      d.hb = batas((d.hb || 0) - 8);
    } else if (jenis === 'tv') {
      catatPakai(S, 'tv55'); catatPakai(S, 'tv'); catatPakai(S, 'sofa'); catatPakai(S, 'karpet');
    }
    d.stamina = batasS(S, d.stamina + naik);
    var kwPs = km ? (km.watt || km.kw || 0.2) : 0.2;
    listrikKos(S, 60, jenis === 'tidurSiang', jenis === 'ps' ? kwPs + 0.06 : jenis === 'tv' ? 0.06 : 0);
    var teksPs = 'Main ' + (kAktif ? kAktif.nama : 'PS') + (gAktif ? ' (' + gAktif.nama + ')' : '') + ' satu jam. Pikiran segar lagi (+' + naik + ' stamina).';
    return { ok: true, menit: 60, teks: jenis === 'ps' ? teksPs : jenis === 'tv' ? 'Nonton TV satu jam.' : 'Tidur siang satu jam.' };
  }
  /* P77 (Fase 2 - Poin 7 & 8): Tidur natural 5–9 jam tergantung sisa stamina hingga pulih,
     aturan anti-skip hari (minimal jam 21.00 di hari yg sama, atau bebas setelah lewat jam 00.00 tanpa skip hari esoknya),
     dan penalti "tidak fit" jika begadang parah baru tidur! */
  function bolehTidurSekarang(S) {
    if (!S || !S.diri) return { ok: false, alasan: 'Data karakter belum siap.' };
    var jamSkrg = ((Math.floor(S.menit) % 1440) + 1440) % 1440;
    var hariTerakhir = S.diri.hariTidurTerakhir != null ? S.diri.hariTidurTerakhir : -1;
    var sudahLewatHari = S.hari > hariTerakhir;
    /* P88 Fix: Tidur malam minimal pukul 21.00 (1260 mnt).
       Siang/pagi/sore (05.00 - 20.59, i.e. 300..1259) SELALU ditolak untuk tidur malam meski hari sudah berganti;
       setelah lewat pukul 00.00 hanya boleh lanjut tidur dini hari (00.00 - 04.59) jika memang belum tidur sejak kemarin. */
    if (jamSkrg >= 300 && jamSkrg < 1260) {
      var jamTeks = ('0' + Math.floor(jamSkrg / 60)).slice(-2) + '.' + ('0' + (jamSkrg % 60)).slice(-2);
      return {
        ok: false,
        alasan: '⏳ Belum bisa tidur malam sebelum pukul 21.00 (sekarang pukul ' + jamTeks + '). Tunggu minimal pukul 21.00, atau gunakan istirahat/tidur siang sebentar.'
      };
    }
    if (jamSkrg < 300 && !sudahLewatHari) {
      var jamTeks2 = ('0' + Math.floor(jamSkrg / 60)).slice(-2) + '.' + ('0' + (jamSkrg % 60)).slice(-2);
      return {
        ok: false,
        alasan: '⏳ Kamu baru saja bangun dini hari ini (pukul ' + jamTeks2 + '). Tidur malam berikutnya mulai pukul 21.00.'
      };
    }
    return { ok: true, lewatHari: sudahLewatHari, jamSekarang: jamSkrg };
  }
  function tidur(S, menitSekarang, bangun) {
    var d = S.diri, gelisah = (d.hb || 0) >= 95;
    var jamSkrg = Math.floor(S.menit) % 1440;
    var hariTerakhir = d.hariTidurTerakhir != null ? d.hariTidurTerakhir : -1;
    var lewatHari = S.hari > hariTerakhir;
    var stAwal = Math.max(0, Math.min(KK_STAMINA_MAKS(S), d.stamina || 0));

    /* Durasi tidur natural manusia: 5 s/d 9 jam tergantung sisa stamina (stamina 100% -> 5 jam, stamina 0% -> 9 jam) */
    var jamDasar = 5 + ((100 - stAwal) / 100) * 4;
    if (gelisah) jamDasar = Math.min(9, jamDasar + 0.4);
    var jam = Math.max(5, Math.min(9, Math.round(jamDasar * 10) / 10));
    var lama = Math.round(jam * 60); /* 300 .. 540 menit */

    /* Cek berapa lama karakter sudah terjaga & apakah begadang ekstrem (tidur setelah lewat jam 04.00 pagi / bertahan hingga siang/sore/malam misal jam 19) */
    var jamTerjaga = ((S.hari * 1440 + S.menit) - (d.waktuBangunTerakhir || (S.hari * 1440))) / 60;
    /* P531: tidur di jam siang/sore hanya dihitung begadang bila memang sudah terjaga lama (>16 jam). Sebelumnya bangun 06.00 lalu tidur siang 14.00 ikut dihitung begadang & kesehatan turun */
    var begadangParah = (lewatHari && jamSkrg >= 240 && jamSkrg < 1260 && jamTerjaga > 16) || jamTerjaga > 21;
    var tidakFit = false, batasStaminaFit = 100;
    if (begadangParah) {
      tidakFit = true;
      /* Semakin lama begadang (misal bertahan sampai jam 19 baru tidur), kondisi badan dianggap tidak fit sehingga saat bangun stamina tidak bisa full 100% */
      var penaltiBegadang = (lewatHari && jamSkrg >= 240 && jamSkrg < 1260)
        ? Math.min(34, Math.round(14 + ((jamSkrg - 240) / 60) * 1.35))
        : Math.min(30, Math.round(12 + Math.max(0, jamTerjaga - 20) * 1.5));
      batasStaminaFit = Math.max(62, Math.min(84, 100 - penaltiBegadang));
      d.kesehatan = Math.max(10, (d.kesehatan == null ? 100 : d.kesehatan) - (jamSkrg >= 720 ? 8 : 5));
      d.polaBuruk = (d.polaBuruk || 0) + 1;
    }

    /* Hitung waktu bangun & apakah melewati pergantian hari:
       - Jika tidur normal malam (pukul 21.00-23.59): melewati jam 00.00 -> ganti ke hari esoknya (gantiHariTidur = true).
       - Jika sudah lewat jam 00.00 (lewatHari = true, bertahan hingga pukul berapapun misal dini hari, siang, atau jam 19):
         TIDAK skip ke hari esoknya (gantiHariTidur = false)! */
    var gantiHariTidur = false, bangunEf = 360;
    if (lewatHari && jamSkrg < 1260) {
      gantiHariTidur = false;
      bangunEf = Math.min(1435, jamSkrg + lama);
    } else {
      /* Tidur mulai pukul 21.00 - 23.59 */
      var totalMnt = jamSkrg + lama;
      if (totalMnt >= 1440) {
        gantiHariTidur = true;
        bangunEf = totalMnt - 1440;
      } else {
        gantiHariTidur = false;
        bangunEf = totalMnt;
      }
    }

    var ac = !S.rumah.padam && adaAc(S);
    listrikKos(S, lama, true);
    catatPakai(S, 'springbed'); catatPakai(S, 'kipas'); catatPakai(S, 'ac');
    if (S.hp && !S.rumah.padam) {
      if (S.hp.cas) {
        var casTidur = wattCasEfektif(S);
        if (casTidur.ok && casTidur.watt > 0) {
          var hmTd = hpAktif(S), mahTd = (hmTd && hmTd.mah) || 5000, bhTd = bhHpAktif(S, hmTd && hmTd.id);
          var whTd = Math.max(5, (mahTd * (bhTd / 100)) * 3.85 / 1000);
          var naikTd = ((casTidur.watt * 0.78) / whTd) * jam * 100;
          S.hp.baterai = Math.min(100, (S.hp.baterai || 0) + naikTd);
        }
        if (S.hp.baterai >= 100) S.hp.cas = false;
      }
      if ((S.hp.pbCas || S.hp.pbAutoCas) && S.hp.pbMilik) {
        var adaBelumPenuh = false;
        Object.keys(S.hp.pbMilik).forEach(function (pid) {
          var pmT = pbModel(pid), stT = S.hp.pbMilik[pid];
          if (!pmT || !stT) return;
          stT.sisaMah = Math.min(pmT.mah, (stT.sisaMah || 0) + (pmT.wattIn || 18) * 200 * jam * pbFaktorCas(S, pmT));
          if (stT.sisaMah < pmT.mah) adaBelumPenuh = true;
        });
        if (!adaBelumPenuh) S.hp.pbCas = false;
      }
    }
    if (S.hp && pbDipakaiList(S).length) {
      var pbListT = pbDipakaiList(S), pbSumT = pbRingkasan(S);
      if (pbSumT.adaDaya) {
        var hmT = hpAktif(S), mahT = (hmT && hmT.mah) || 5000, wattT = (hmT && hmT.watt) || 18;
        var wattEfT = Math.min(pbSumT.wattOutMaks || 18, Math.max(15, wattT));
        var sisaKirimT = Math.min(wattEfT * 180 * jam, Math.max(0, (100 - (S.hp.baterai || 0)) / 100 * mahT));
        var terkirimT = 0;
        for (var pti = 0; pti < pbListT.length && sisaKirimT > 0.001; pti++) {
          var pmP = pbModel(pbListT[pti]), stP = S.hp.pbMilik[pbListT[pti]];
          if (!pmP || !stP || stP.sisaMah <= 0) continue;
          var efP = pmP.realCapacity ? 1.0 : 0.8;
          var sdP = sisaKirimT / efP;
          if (sdP >= stP.sisaMah) { terkirimT += stP.sisaMah * efP; sisaKirimT -= stP.sisaMah * efP; stP.sisaMah = 0; }
          else { stP.sisaMah -= sdP; terkirimT += sisaKirimT; sisaKirimT = 0; }
        }
        S.hp.baterai = Math.min(100, (S.hp.baterai || 0) + (terkirimT / mahT) * 100);
      }
    }
    var spb = adaSpringbed(S), bnsH = (S.rumah && S.rumah.jenis !== 'rumah') ? (hunianInfo(S.rumah && S.rumah.hunianId).bonusTidur || 1) : 0.92;
    var bonusL2 = (S.eko && S.eko.renovasi && S.eko.renovasi.lantai2) ? 1.12 : 1;
    var penBurn = (S.eko && S.eko.burnout) ? 0.75 : 1;
    var mutu = (ac && !S.rumah.padam ? 1 : punya(S, 'kipas') && !S.rumah.padam ? 0.85 : 0.72) * (spb ? 1.12 : 1) * bnsH * bonusL2 * penBurn * (punya(S, 'airpurifier') ? 1.05 : 1) * (gelisah ? 0.88 : 1);
    /* Tidur natural 5-9 jam memulihkan stamina hingga 100% (kecuali jika kondisi dianggap tidak fit karena begadang ekstrem / HB gelisah) */
    if (tidakFit) {
      d.stamina = batasStaminaFit;
    } else if (gelisah) {
      d.stamina = Math.max(stAwal, 92);
    } else {
      d.stamina = Math.max(100, g.KK_STAMINA_MAKS ? g.KK_STAMINA_MAKS(S) : 100);
      if (!d.sakit) d.kesehatan = Math.min(100, (d.kesehatan == null ? 100 : d.kesehatan) + 4);
      d.polaBuruk = Math.max(0, (d.polaBuruk || 0) - 1);
    }
    /* P195: catat tidur untuk menilai kurang tidur (kurang dari 5 jam dalam 24 jam) saat ganti hari */
    d.riwayatTidur = (d.riwayatTidur || []).concat([{ akhir: S.hari * 1440 + Math.floor(S.menit) + lama, jam: jam }]).slice(-4);
    d.bangun = bangunEf;
    d.kenyang = batas(d.kenyang - jam * 1); d.minum = batas(d.minum - jam * 1.5);
    /* P543: tidur tidak lagi menambah HB secara terjadwal (HB hanya naik karena pemicu) */
    return { jam: jam, lama: lama, ac: ac, mutu: mutu, gelisah: gelisah, tidakFit: tidakFit, batasStaminaFit: batasStaminaFit, bangunEf: bangunEf, gantiHariTidur: gantiHariTidur };
  }

  /* ---------- isi kos, toko game & jual barang ---------- */
  /* diskon tanggal kembar (1.1, 2.2, ..., 11.11, 12.12) untuk Shopee dan Tokopedia */
  function diskonToko(S, toko) {
    var tk = KAL.tanggalKembar ? KAL.tanggalKembar(S.hari) : null;
    if (!tk) return 0;
    var besar = tk === '11.11' || tk === '12.12';
    if (toko === 'shopee') return besar ? 0.25 : 0.18;
    return besar ? 0.20 : 0.12;
  }
  function hargaToko(S, b, toko) {
    var d = diskonToko(S, toko);
    if (!d) return b.harga;
    return Math.round(b.harga * (1 - d) / 5000) * 5000;
  }
  function bayarBelanja(S, harga, ket, caraBayar) {
    var m = S._metodeBayar || caraBayar || 'bank';
    return g.KK_UANG.bayarPilihan(S, harga, ket, m);
  }
  function beliBarang(S, id, caraBayar, toko) {
    var b = barang(id); if (!b) return 'Barang tidak dikenal.';
    if (id === 'ps5' || id === 'ps5disc') return beliKonsol(S, id, caraBayar);
    if (milik(S, id) && !b.banyak) return 'Sudah punya ' + b.nama + '.';
    if (b.rumah && !muatBarangRumah(S)) return b.nama + ' tidak muat di kamar kos ini. Pindah ke kontrakan, apartemen besar, atau beli rumah sendiri.';
    if (b.butuh && !punya(S, b.butuh)) return b.nama + ' butuh ' + barang(b.butuh).nama + ' dulu.';
    var namaToko = toko === 'shopee' ? 'Shopee' : 'Tokopedia';
    var h = hargaToko(S, b, toko || 'tokopedia');
    var by = bayarBelanja(S, h, namaToko + ': ' + b.nama + ' (' + b.merek + ')', caraBayar);
    if (by !== true) return by;
    S.rumah.barang[id] = b.banyak ? (S.rumah.barang[id] || 0) + 1 : true;
    S.rumah.infoBarang = S.rumah.infoBarang || {};
    S.rumah.infoBarang[id] = { dibeli: S.hari, pakai: 0, hargaBeli: h };
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + h;
    return true;
  }
  function infoUmurBarang(S, id) {
    var info = (S.rumah.infoBarang && S.rumah.infoBarang[id]) || { dibeli: S.hari, pakai: 0 };
    return { hari: Math.max(0, S.hari - (info.dibeli == null ? S.hari : info.dibeli)), pakai: info.pakai || 0 };
  }
  function nilaiJualBarang(S, id) {
    if (id === 'ps5' || id === 'ps5disc') return nilaiJualKonsol(S, id);
    var b = barang(id); if (!b || !milik(S, id)) return 0;
    var info = (S.rumah.infoBarang && S.rumah.infoBarang[id]) || { dibeli: S.hari, pakai: 0, hargaBeli: b.harga };
    var J = N.jualBarang || { awal: 0.75, awalBekas: 0.85, perTahun: 0.12, perPakai: 0.0015, min: 0.2 };
    var tahun = Math.max(0, S.hari - (info.dibeli == null ? S.hari : info.dibeli)) / 365;
    var f = J.awal - J.perTahun * tahun - J.perPakai * (info.pakai || 0);
    f = Math.max(J.min, Math.min(J.awal, f));
    return Math.round((info.hargaBeli || b.harga) * f / 5000) * 5000;
  }
  function jualBarang(S, id) {
    if (id === 'ps5' || id === 'ps5disc') return jualKonsol(S, id);
    var b = barang(id); if (!b || !milik(S, id)) return 'Belum punya barang ini.';
    if ((id === 'tv' || id === 'tv55') && !(id === 'tv' ? S.rumah.barang.tv55 : S.rumah.barang.tv) && adaKonsol(S)) {
      return 'Masih ada konsol PlayStation yang memakai TV ini. Jual konsolnya dulu atau punya TV pengganti.';
    }
    var dipakaiOleh = N.barangRumah.filter(function (x) { return x.butuh === id && x.id !== 'ps5' && x.id !== 'ps5disc' && S.rumah.barang[x.id]; })[0];
    if (dipakaiOleh && !(id === 'tv' && S.rumah.barang.tv55)) return 'Masih dibutuhkan oleh ' + dipakaiOleh.nama + '.';
    var h = nilaiJualBarang(S, id);
    if (b.banyak && S.rumah.barang[id] > 1) {
      S.rumah.barang[id]--;
    } else {
      delete S.rumah.barang[id];
      if (S.rumah.infoBarang) delete S.rumah.infoBarang[id];
    }
    S.bank.saldo += h;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Jual barang bekas: ' + b.nama, jml: h });
    return { ok: true, harga: h, nama: b.nama };
  }
  /* P85 (Fase D): Sistem Install / Uninstall Furniture agar perabot bisa dicopot & dipasang kembali saat pindah hunian */
  function uninstalBarang(S, id) {
    var b = barang(id);
    if (!b || !milik(S, id)) return 'Barang tidak terpasang di tempat tinggalmu.';
    if ((id === 'tv' || id === 'tv55') && !(id === 'tv' ? S.rumah.barang.tv55 : S.rumah.barang.tv) && adaKonsol(S)) {
      return 'Masih ada konsol PlayStation yang memakai TV ini.';
    }
    var dipakaiOleh = N.barangRumah.filter(function (x) { return x.butuh === id && x.id !== 'ps5' && x.id !== 'ps5disc' && S.rumah.barang[x.id]; })[0];
    if (dipakaiOleh && !(id === 'tv' && S.rumah.barang.tv55)) return 'Copot dulu ' + dipakaiOleh.nama + ' yang terhubung dengannya.';
    S.gudangFurniture = S.gudangFurniture || {};
    var infoLama = (S.rumah.infoBarang && S.rumah.infoBarang[id]) || { dibeli: S.hari, pakai: 0, hargaBeli: b.harga };
    S.gudangFurniture[id] = infoLama;
    delete S.rumah.barang[id];
    if (S.rumah.infoBarang) delete S.rumah.infoBarang[id];
    return { ok: true, teks: '📦 ' + b.nama + ' berhasil di-uninstal & dikemas rapi ke Gudang Furniture (siap dipasang lagi kapan saja).' };
  }
  function instalBarangGudang(S, id) {
    var b = barang(id);
    S.gudangFurniture = S.gudangFurniture || {};
    if (!b || !S.gudangFurniture[id]) return 'Barang tidak ada di Gudang Furniture.';
    if (b.rumah && !muatBarangRumah(S)) return b.nama + ' tidak muat dipasang di kos ini. Pindah ke kontrakan, apartemen besar, atau rumah dulu.';
    if (b.butuh && !punya(S, b.butuh)) return 'Pasang dulu ' + barang(b.butuh).nama + ' sebelum menginstal ' + b.nama + '.';
    S.rumah.barang[id] = true;
    S.rumah.infoBarang = S.rumah.infoBarang || {};
    S.rumah.infoBarang[id] = S.gudangFurniture[id];
    delete S.gudangFurniture[id];
    return { ok: true, teks: '🛠️ ' + b.nama + ' berhasil diinstal kembali di ' + tempat(S) + '!' };
  }

  /* P85 (Fase D + Butterfly Effect): Jejak Pilihan, Riwayat Partner HB, & Risiko Kesehatan Bertahap (IMS -> Kronis -> HIV) */
  function siapkanButterfly(S) {
    if (!S) return null;
    if (!S.butterfly) {
      S.butterfly = {
        jejakMichat: 0,
        reputasiSosial: 65,
        empati: 55,
        tahapIms: 0, /* 0=sehat, 1=IMS Ringan (bisa sembuh), 2=IMS Kronis (imun turun), 3=HIV+ (permanen wajib ARV) */
        namaIms: '',
        hariKenaIms: -1,
        hbHariIni: 0,
        hariHbTerakhir: -1,
        riwayatEfek: []
      };
    }
    if (S.diri && S.diri.hiv && S.butterfly.tahapIms < 3) {
      S.butterfly.tahapIms = 3;
      S.butterfly.namaIms = 'HIV+ (Kontrol ARV Rutin)';
    }
    return S.butterfly;
  }
  function migrasiHbP378(S) {
    if (!S || S._p378HbMigrasi) return;
    S._p378HbMigrasi = true;
    var nmPem = S.namaPemain || 'Suami';
    var pasanganSah = (S.keluarga || []).filter(function (kl) { return kl && adalahPasangan(kl); });
    var sahMap = {};
    pasanganSah.forEach(function (kl) { sahMap[kl.id] = kl; sahMap[kl.nama] = kl; });
    /* P378: Bersihkan riwayat HB istri Neil dari orang lain & pindahkan totalnya hanya ke pemain */
    pasanganSah.forEach(function (kl) {
      if (!/neil/i.test(kl.nama || '')) return;
      var rwK = kl.riwayatHb;
      var pindahJml = 0;
      if (rwK && Array.isArray(rwK.daftar)) {
        var milikPem = null;
        rwK.daftar.forEach(function (d) {
          if (!d) return;
          if (d.id === 'pemain' || d.nama === nmPem) milikPem = d;
          else pindahJml += (d.jml || 1);
        });
        if (milikPem) {
          milikPem.jml = (milikPem.jml || 0) + pindahJml;
          milikPem.nama = nmPem;
          rwK.daftar = [milikPem];
        } else if (pindahJml > 0 || (rwK.total || 0) > 0) {
          var totN = Math.max(pindahJml, rwK.total || 0);
          rwK.daftar = totN > 0 ? [{ id: 'pemain', nama: nmPem, jml: totN, terakhir: S.hari || 0 }] : [];
          rwK.total = totN;
        } else {
          rwK.daftar = [];
        }
      }
      if (kl.selingkuhDiam) kl.selingkuhDiam = [];
      if (kl.ldr && kl.ldr.riwayatPendampingHb) kl.ldr.riwayatPendampingHb = [];
      if (S.selingkuhan) {
        Object.keys(S.selingkuhan).forEach(function (kS) {
          if (S.selingkuhan[kS] && /neil/i.test(S.selingkuhan[kS].pasNama || '')) delete S.selingkuhan[kS];
        });
      }
    });
    /* P378: Reset riwayat HB pemain hanya kepada istri sah saat ini agar bisa mulai HB dgn org lain lagi */
    if (S.riwayatHb) {
      var daftarBaru = [];
      var totalBaru = 0;
      pasanganSah.forEach(function (kl) {
        var eks = (S.riwayatHb.daftar || []).filter(function (d) { return d && (d.id === kl.id || d.nama === kl.nama); })[0];
        var jmlK = (eks && eks.jml) || 0;
        if (/neil/i.test(kl.nama || '') && kl.riwayatHb && kl.riwayatHb.total) {
          jmlK = Math.max(jmlK, kl.riwayatHb.total);
        }
        if (jmlK > 0) {
          totalBaru += jmlK;
          daftarBaru.push({
            id: kl.id, nama: kl.nama, gender: kl.gender || 'cewek',
            usia: (eks && eks.usia) || 24, tampilan: kl.tampilan || (eks && eks.tampilan) || null,
            jumlah: jmlK, terakhirHari: (eks && eks.terakhirHari) || S.hari || 0,
            sumber: 'hubungan', sikapPasca: (eks && eks.sikapPasca) || 'mesra'
          });
        }
      });
      S.riwayatHb.daftar = daftarBaru;
      S.riwayatHb.total = totalBaru;
      S.riwayatHb.michatDaftar = [];
      S.riwayatHb.michatTotal = 0;
    }
  }
  /* P559: pasangan sah tidak HB dengan orang lain sebelum 100 hari menikah. */
  function hariNikahKl(S, kl) {
    if (kl.hariNikah == null) {
      var pp = S.pekanPengantin;
      /* istri dari save lama tanpa tanggal nikah: anggap sudah lewat 100 hari (tidak mengunci HB) */
      kl.hariNikah = (pp && (pp.pasanganId === kl.id || pp.pasanganNama === kl.nama) && pp.mulaiHari != null) ? pp.mulaiHari : (S.hari || 0) - 100;
    }
    return kl.hariNikah;
  }
  /* P562: pasangan sah baru boleh HB dgn orang lain setelah 100 hari tanpa HB dengan pemain. Setelah itu peluang 3,5%. */
  function hariTanpaHbPemainKl(S, kl) {
    var refs = [];
    if (kl.terakhirHbPemainHari != null) refs.push(kl.terakhirHbPemainHari);
    if (kl.temanId && S && Array.isArray(S.teman)) {
      var tmM = S.teman.filter(function (t) { return t && t.id === kl.temanId; })[0];
      if (tmM && tmM.terakhirHbPemainHari != null) refs.push(tmM.terakhirHbPemainHari);
    }
    if (kl.riwayatHb && Array.isArray(kl.riwayatHb.daftar)) {
      var dPem = kl.riwayatHb.daftar.filter(function (d) { return d && d.id === 'pemain'; })[0];
      if (dPem && typeof dPem.terakhir === 'number') refs.push(dPem.terakhir);
    }
    var ref = refs.length ? Math.max.apply(null, refs) : (kl.terakhirHbHari != null ? kl.terakhirHbHari : hariNikahKl(S, kl));
    return Math.max(0, (S.hari || 0) - ref);
  }
  function istriBolehHbLuar(S, kl) {
    if (!kl || !adalahPasangan(kl)) return true;
    return hariTanpaHbPemainKl(S, kl) > 100;
  }
  function targetHariSelingkuhIstri(S, kl) {
    if (!kl || !adalahPasangan(kl)) return null;
    var lama = hariTanpaHbPemainKl(S, kl);
    if (lama <= 100) {
      kl._targetHariSelingkuh = null;
      return null;
    }
    if (kl._targetHariSelingkuh == null || kl._targetHariSelingkuh < 101 || kl._targetHariSelingkuh > 199) {
      kl._targetHariSelingkuh = 101 + Math.floor(Math.random() * 99);
    }
    return kl._targetHariSelingkuh;
  }
  /* P645: Migrasi 1x riwayat HB pemain (637x Hubungan, BO reset 0) & istri (525x: Calvin 18x, Tim Cornel 7x, Finn Richter 450x; tanpa BO/selingkuh) */
  function migrasiP645HbDanIstri(S) {
    if (!S || S._p645HbReset) return false;
    S._p645HbReset = true;
    var hariNow = S.hari || 0;
    var pasAktif = (S.keluarga || []).filter(function (kl) { return kl && adalahPasangan(kl); });
    var istriNeil = pasAktif.filter(function (kl) { return /neil/i.test(kl.nama || ''); })[0] || pasAktif[0] || null;
    var neilId = (istriNeil && istriNeil.id) || 'istri_neil_aura';
    var neilTp = (istriNeil && istriNeil.tampilan) || null;
    var neilUsia = (istriNeil && istriNeil.tglLahir && KAL && KAL.usia) ? KAL.usia(hariNow, istriNeil.tglLahir) : 25;
    S.riwayatHb = {
      total: 637,
      hubunganTotal: 637,
      boTotal: 0,
      boDaftar: [],
      michatTotal: 0,
      michatDaftar: [],
      daftar: [
        { id: neilId, nama: 'Neil Aura', gender: 'cewek', usia: neilUsia, tampilan: neilTp, jumlah: 450, terakhirHari: hariNow, sumber: 'pasangan', kategori: 'hubungan', ket: 'Istri', durasiDetik: 0, sikapPasca: 'mesra' },
        { id: 'pacar_zee_asadel', nama: 'Zee Asadel', gender: 'cewek', usia: 23, tampilan: null, jumlah: 182, terakhirHari: Math.max(0, hariNow - 60), sumber: 'pacar', kategori: 'hubungan', ket: 'Pacar', durasiDetik: 0, sikapPasca: 'mesra' },
        { id: 'pacar_zara_adesthy', nama: 'Zara Adesthy', gender: 'cewek', usia: 22, tampilan: null, jumlah: 5, terakhirHari: Math.max(0, hariNow - 180), sumber: 'pacar', kategori: 'hubungan', ket: 'Pacar', durasiDetik: 0, sikapPasca: 'perhatian' }
      ]
    };
    pasAktif.forEach(function (kl) {
      var hNikah = hariNikahKl(S, kl);
      var hAkhirSuami = kl.terakhirHbPemainHari != null ? kl.terakhirHbPemainHari : hariNow;
      kl.pernahHb = 525;
      kl.pernahBo = 0;
      kl.selingkuh = 0;
      kl.selingkuhDiam = [];
      kl.pacarNpc = null;
      kl._targetHariSelingkuh = null;
      kl._sudahHbLuarSiklus = null;
      if (kl.ldr && kl.ldr.riwayatPendampingHb) kl.ldr.riwayatPendampingHb = [];
      kl.riwayatHb = {
        total: 525,
        daftar: [
          { id: 'pemain', nama: 'Finn Richter', jml: 450, terakhir: hAkhirSuami, sumber: 'suami' },
          { id: 'mantan_calvin', nama: 'Calvin', jml: 18, terakhir: Math.max(0, hNikah - 90), sumber: 'mantan' },
          { id: 'mantan_tim_cornel', nama: 'Tim Cornel', jml: 7, terakhir: Math.max(0, hNikah - 150), sumber: 'mantan' }
        ]
      };
      if (kl.temanId && Array.isArray(S.teman)) {
        var tmM = S.teman.filter(function (t) { return t && t.id === kl.temanId; })[0];
        if (tmM) {
          tmM.pernahHb = 525;
          tmM.riwayatHb = JSON.parse(JSON.stringify(kl.riwayatHb));
        }
      }
    });
    if (S.selingkuhan) S.selingkuhan = {};
    return true;
  }
  var PELUANG_PASANGAN_LUAR = 0.035;
  /* P559: perbaiki save lama — riwayat HB pasangan sah hanya dengan pemain; hitungan HB dengan orang lain pindah ke pemain (HB & jam terbang pemain ikut bertambah). */
  function migrasiIstriSetiaP559(S) {
    if (!S || !S.riwayatHb || !Array.isArray(S.keluarga)) return;
    var nmPem = S.namaPemain || 'Suami';
    S.keluarga.forEach(function (kl) {
      if (!kl || !adalahPasangan(kl) || kl._setiaP559) return;
      kl._setiaP559 = true; hariNikahKl(S, kl);
      var rwK = kl.riwayatHb, pindah = 0, milik = null;
      if (rwK && Array.isArray(rwK.daftar)) {
        rwK.daftar.forEach(function (d) {
          if (!d) return;
          if (d.id === 'pemain' || d.nama === nmPem) milik = d; else pindah += Math.max(1, d.jml || 1);
        });
        if (pindah > 0) {
          if (!milik) { milik = { id: 'pemain', nama: nmPem, jml: 0, terakhir: S.hari || 0 }; }
          milik.jml = (milik.jml || 0) + pindah; milik.nama = nmPem;
          rwK.daftar = [milik]; rwK.total = milik.jml;
        }
      }
      var punyaSelingkuh = (kl.selingkuhDiam && kl.selingkuhDiam.length) || kl.pacarNpc || (kl.ldr && kl.ldr.riwayatPendampingHb && kl.ldr.riwayatPendampingHb.length);
      if (kl.selingkuhDiam) kl.selingkuhDiam = [];
      if (kl.pacarNpc) kl.pacarNpc = null;
      if (kl.ldr && kl.ldr.riwayatPendampingHb) kl.ldr.riwayatPendampingHb = [];
      if (pindah <= 0 && !punyaSelingkuh) return;
      var jumlahPindah = Math.max(pindah, 0);
      if (jumlahPindah > 0) {
        var rw = S.riwayatHb;
        var eks = (rw.daftar || []).filter(function (d) { return d && (d.id === kl.id || d.nama === kl.nama); })[0];
        if (eks) { eks.jumlah = (eks.jumlah || 0) + jumlahPindah; eks.terakhirHari = S.hari || eks.terakhirHari || 0; }
        else (rw.daftar = rw.daftar || []).unshift({ id: kl.id, nama: kl.nama, gender: kl.gender || 'cewek', usia: 24, tampilan: kl.tampilan || null, jumlah: jumlahPindah, terakhirHari: S.hari || 0, sumber: 'hubungan', ket: '', durasiDetik: 0, sikapPasca: 'mesra' });
        rw.total = (rw.total || 0) + jumlahPindah;
        var detikPindah = jumlahPindah * (600 + Math.floor(Math.random() * 900));
        S.pornstarDetikHB = Math.max(0, Math.floor(Number(S.pornstarDetikHB) || 0)) + detikPindah;
        kl.pornstarDetikHB = Math.max(0, Math.floor(Number(kl.pornstarDetikHB) || 0)) + detikPindah;
        kl.pernahHb = Math.max(kl.pernahHb || 0, rwK ? rwK.total : jumlahPindah);
      }
    });
  }
  function siapkanRiwayatHb(S) {
    if (!S) return { total: 0, hubunganTotal: 0, boTotal: 0, daftar: [], boDaftar: [], michatTotal: 0, michatDaftar: [] };
    if (!S.riwayatHb) S.riwayatHb = { total: 0, hubunganTotal: 0, boTotal: 0, daftar: [], boDaftar: [], michatTotal: 0, michatDaftar: [] };
    if (!Array.isArray(S.riwayatHb.daftar)) S.riwayatHb.daftar = [];
    if (!Array.isArray(S.riwayatHb.boDaftar)) S.riwayatHb.boDaftar = [];
    if (!Array.isArray(S.riwayatHb.michatDaftar)) S.riwayatHb.michatDaftar = [];
    if (typeof S.riwayatHb.michatTotal !== 'number') S.riwayatHb.michatTotal = 0;
    if (typeof S.riwayatHb.boTotal !== 'number') S.riwayatHb.boTotal = 0;
    migrasiHbP378(S);
    migrasiIstriSetiaP559(S);
    migrasiP645HbDanIstri(S);
    if (typeof S.riwayatHb.hubunganTotal !== 'number') {
      S.riwayatHb.hubunganTotal = S.riwayatHb.daftar.reduce(function (a, x) { return a + (x && x.jumlah ? x.jumlah : 1); }, 0);
    }
    S.riwayatHb.total = Math.max(S.riwayatHb.total || 0, (S.riwayatHb.hubunganTotal || 0) + (S.riwayatHb.boTotal || 0));
    return S.riwayatHb;
  }
  function catatRiwayatHb(S, partner, opsi) {
    var rw = siapkanRiwayatHb(S);
    var bf = siapkanButterfly(S);
    opsi = opsi || {};
    var isJasaJual = !!(opsi.dariMichatJasa || opsi.sumber === 'michat' || opsi.sumber === 'tawar_jasa');
    var isNonHubungan = !!(isJasaJual || opsi.sumber === 'psk' || opsi.sumber === 'bo' || opsi.sumber === 'kasual' || opsi.kategori === 'non_hubungan');
    if (bf.hariHbTerakhir !== (S.hari || 0)) { bf.hariHbTerakhir = S.hari || 0; bf.hbHariIni = 0; }
    bf.hbHariIni = (bf.hbHariIni || 0) + 1;

    var pNama = (partner && partner.nama) || 'Seseorang';
    var pId = (partner && (partner.npcId || partner.id)) || ('hb_' + pNama.toLowerCase().replace(/\s+/g, '_'));
    if (isNonHubungan) {
      rw.boTotal = (rw.boTotal || 0) + 1;
      var adaBo = rw.boDaftar.filter(function (x) { return x.id === pId || x.nama === pNama; })[0];
      if (adaBo) {
        adaBo.jumlah = (adaBo.jumlah || 1) + 1;
        adaBo.terakhirHari = S.hari || 0;
        if (opsi.ket) adaBo.ket = opsi.ket;
        if (opsi.durasiDetik) adaBo.durasiDetik = (adaBo.durasiDetik || 0) + Math.round(opsi.durasiDetik);
        if (partner && partner.tampilan) adaBo.tampilan = partner.tampilan;
      } else {
        rw.boDaftar.unshift({
          id: pId,
          nama: pNama,
          gender: (partner && partner.gender) || (((S.profil && S.profil.gender) === 'cowok') ? 'cewek' : 'cowok'),
          usia: (partner && partner.usia) || 23,
          tampilan: (partner && partner.tampilan) || null,
          jumlah: 1,
          terakhirHari: S.hari || 0,
          sumber: opsi.sumber || 'bo',
          kategori: 'non_hubungan',
          ket: opsi.ket || 'Non-Hubungan / BO',
          durasiDetik: opsi.durasiDetik ? Math.round(opsi.durasiDetik) : 0,
          sikapPasca: opsi.sikapPasca || 'mau_gratis'
        });
      }
      if (rw.boDaftar.length > 80) rw.boDaftar.length = 80;
    } else {
      rw.hubunganTotal = (rw.hubunganTotal || 0) + 1;
      var ada = rw.daftar.filter(function (x) { return x.id === pId || x.nama === pNama; })[0];
      if (ada) {
        ada.jumlah = (ada.jumlah || 1) + 1;
        ada.terakhirHari = S.hari || 0;
        if (opsi.ket) ada.ket = opsi.ket;
        if (opsi.durasiDetik) ada.durasiDetik = (ada.durasiDetik || 0) + Math.round(opsi.durasiDetik);
        if (partner && partner.tampilan) ada.tampilan = partner.tampilan;
        if (opsi.sikapPasca) ada.sikapPasca = opsi.sikapPasca;
      } else {
        rw.daftar.unshift({
          id: pId,
          nama: pNama,
          gender: (partner && partner.gender) || (((S.profil && S.profil.gender) === 'cowok') ? 'cewek' : 'cowok'),
          usia: (partner && partner.usia) || 23,
          tampilan: (partner && partner.tampilan) || null,
          jumlah: 1,
          terakhirHari: S.hari || 0,
          sumber: opsi.sumber || 'hubungan',
          kategori: 'hubungan',
          ket: opsi.ket || '',
          durasiDetik: opsi.durasiDetik ? Math.round(opsi.durasiDetik) : 0,
          sikapPasca: opsi.sikapPasca || 'perhatian'
        });
      }
      if (rw.daftar.length > 80) rw.daftar.length = 80;
    }
    rw.total = (rw.hubunganTotal || 0) + (rw.boTotal || 0);

    /* P86 (Fix #6): Catat riwayat penjualan jasa MiChat terkelompok per klien (Nama N×) */
    if (isJasaJual) {
      rw.michatTotal = (rw.michatTotal || 0) + 1;
      var adaMc = rw.michatDaftar.filter(function (x) { return x.id === pId || x.nama === pNama; })[0];
      if (adaMc) {
        adaMc.jumlah = (adaMc.jumlah || 1) + 1;
        adaMc.terakhirHari = S.hari || 0;
        adaMc.totalTarif = (adaMc.totalTarif || 0) + (opsi.tarif || 0);
        if (partner && partner.tampilan) adaMc.tampilan = partner.tampilan;
      } else {
        rw.michatDaftar.unshift({
          id: pId, nama: pNama,
          gender: (partner && partner.gender) || (((S.profil && S.profil.gender) === 'cowok') ? 'cewek' : 'cowok'),
          usia: (partner && partner.usia) || 25, tampilan: (partner && partner.tampilan) || null,
          jumlah: 1, terakhirHari: S.hari || 0, totalTarif: opsi.tarif || 0
        });
      }
      if (rw.michatDaftar.length > 80) rw.michatDaftar.length = 80;
    }

    /* Reset target selingkuh istri bila HB dengan pasangan resmi */
    var isPasanganResmi = !isNonHubungan && (!!(partner && (adalahPasangan(partner) || partner.peran === 'Istri' || partner.peran === 'Suami')) || opsi.sumber === 'pasangan');
    if (isPasanganResmi && S.keluarga) {
      S.keluarga.forEach(function (kl) {
        if (kl && adalahPasangan(kl) && (kl.id === pId || kl.nama === pNama)) {
          kl.terakhirHbPemainHari = S.hari || 0;
          kl._targetHariSelingkuh = null;
          kl._sudahHbLuarSiklus = null;
        }
      });
    }
    if (S.diri) {
      if (isJasaJual) {
        S.diri.kebersihan = 0;
      } else if (!isPasanganResmi) {
        var turunMandi = 20 + Math.floor(Math.random() * 19) + (opsi.isLong ? 12 : 0);
        turunMandi = Math.max(20, Math.min(50, turunMandi));
        S.diri.kebersihan = Math.max(0, Math.round((S.diri.kebersihan == null ? 80 : S.diri.kebersihan) - turunMandi));
      }
      /* Catat hari HB tanpa pengaman untuk efektivitas Postinor-2 (khusus karakter cewek) */
      if (!opsi.pakaiKondom && S.profil && S.profil.gender === 'cewek') {
        S.diri.hbTanpaPengamanHari = S.hari || 0;
      }
    }

    /* Dampak tersembunyi (Butterfly Effect & Kesehatan Bertahap IMS -> HIV) untuk aktivitas berisiko/jasa */
    var kabarDampak = [];
    var berisiko = !!(opsi.berisiko || opsi.sumber === 'michat' || opsi.sumber === 'psk' || opsi.sumber === 'tawar_jasa');
    if (opsi.sumber === 'michat' || opsi.sumber === 'tawar_jasa') {
      bf.jejakMichat = (bf.jejakMichat || 0) + 1;
      bf.reputasiSosial = Math.max(10, (bf.reputasiSosial || 65) - (bf.jejakMichat > 3 ? 4 : 2));
      if (S.eko) S.eko.reputasi = Math.max(10, (S.eko.reputasi || 68) - 2);
      /* Butterfly effect: semakin sering membuka jasa, ada risiko dikenali kenalan / gosip beredar */
      if (bf.jejakMichat >= 3 && Math.random() < Math.min(0.45, 0.12 + bf.jejakMichat * 0.04)) {
        bf.riwayatEfek.unshift({ hari: S.hari || 0, teks: 'Jejak aktivitas online mulai terdengar di lingkaran sosial.' });
        var pasAda = pasanganAktif(S);
        if (pasAda) {
          pasAda.bahagia = Math.max(0, (pasAda.bahagia || 70) - 18);
          kabarDampak.push('⚠️ Seseorang mengenalimu di luar! Pasanganmu mulai curiga & hubungan memburuk.');
        } else {
          kabarDampak.push('⚠️ Ada kenalan yang tidak sengaja melihatmu keluar dari lokasi. Reputasi sosialmu menurun.');
        }
      }
    }
    if (berisiko) {
      var tanpaPengaman = !opsi.pakaiKondom;
      /* Lebih dari 1x per hari pada aktivitas jasa/berisiko -> langsung kena IMS Tahap 1; jika sudah IMS naik tahap! */
      var pemicuLangsung = bf.hbHariIni > 1;
      var kenaHariApes = tanpaPengaman ? (Math.random() < 0.24) : (Math.random() < 0.05);
      if (pemicuLangsung || kenaHariApes) {
        if (bf.tahapIms === 0) {
          bf.tahapIms = 1;
          bf.namaIms = ['Klamidia (IMS Tahap 1)', 'Gonore (IMS Tahap 1)', 'Sifilis Awal (IMS Tahap 1)'][Math.floor(Math.random() * 3)];
          bf.hariKenaIms = S.hari || 0;
          S.diri.kesehatan = Math.max(15, (S.diri.kesehatan == null ? 100 : S.diri.kesehatan) - 14);
          kabarDampak.push('🏥 Gejala tidak nyaman muncul — hasil cek menunjukkan ' + bf.namaIms + '! Segera berobat di Kesehatan/RS sebelum makin parah.');
        } else if (bf.tahapIms === 1) {
          bf.tahapIms = 2;
          bf.namaIms = 'Infeksi Menular Kronis & Imun Melemah (Tahap 2)';
          S.diri.kesehatan = Math.max(12, (S.diri.kesehatan == null ? 80 : S.diri.kesehatan) - 18);
          kabarDampak.push('⚠️ Karena tetap beraktivitas saat belum sembuh, infeksimu memburuk menjadi Tahap 2 (Imun Melemah)! Wajib segera berobat intensif.');
        } else if (bf.tahapIms === 2 && (tanpaPengaman || pemicuLangsung)) {
          bf.tahapIms = 3;
          bf.namaIms = 'HIV+ (Kontrol ARV Rutin)';
          S.diri.hiv = true;
          S.diri.kesehatan = Math.max(10, (S.diri.kesehatan == null ? 70 : S.diri.kesehatan) - 22);
          kabarDampak.push('🚨 Hasil laboratorium menyatakan kamu positif HIV! Kondisi ini permanen — wajib konsumsi obat ARV rutin di Apotek/RS agar tetap sehat.');
        }
      }
    }
    return { total: rw.total, tahapIms: bf.tahapIms, kabar: kabarDampak };
  }
  function obatiIms(S) {
    var bf = siapkanButterfly(S);
    if (!bf || bf.tahapIms <= 0) return 'Hasil cek laboratorium: kamu tidak sedang mengidap IMS.';
    if (bf.tahapIms >= 3 || (S.diri && S.diri.hiv)) {
      return 'HIV tidak bisa disembuhkan total — beli dan konsumsi Obat ARV rutin di Apotek untuk menjaga kesehatanmu stabil.';
    }
    var biaya = bf.tahapIms === 1 ? 350000 : 950000;
    var by = g.KK_UANG.bayarPilihan(S, biaya, 'Pengobatan Klinik IMS Tahap ' + bf.tahapIms, S._metodeBayar || 'bank');
    if (by !== true) return by;
    var nmLama = bf.namaIms || 'IMS';
    bf.tahapIms = 0;
    bf.namaIms = '';
    bf.hariKenaIms = -1;
    S.diri.kesehatan = Math.min(100, (S.diri.kesehatan == null ? 70 : S.diri.kesehatan) + 18);
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + biaya;
    return { ok: true, biaya: biaya, teks: '💊 Pengobatan ' + nmLama + ' (' + rp(biaya) + ') selesai! Kamu dinyatakan sembuh dan kesehatan membaik.' };
  }

  /* ---------- toko game (PS1-PS4 bekas original, PS5 baru, kaset original) ---------- */
  var KONDISI_BEKAS = [
    { id: 'mulus', label: 'Mulus (90%)', ket: 'Fisik mulus terawat, segel utuh, optik/mesin responsif', f: 0.88 },
    { id: 'normal', label: 'Normal (80%)', ket: 'Lecet halus pemakaian wajar, mesin & stik original normal', f: 0.5 },
    { id: 'lecet', label: 'Lecet Pemakaian (70%)', ket: 'Bodi baret pemakaian, fungsi mesin & pembacaan kaset normal', f: 0.15 }
  ];
  function acakPasarGame(S) {
    var bekasList = (N.konsolGame || []).filter(function (k) { return k.bekas; });
    var unit = [];
    bekasList.forEach(function (k, idx) {
      var kb = KONDISI_BEKAS[(S.hari + idx) % KONDISI_BEKAS.length];
      var tahun = k.tahun[0] + ((S.hari + idx * 3) % (k.tahun[1] - k.tahun[0] + 1));
      var harga = Math.round((k.min + (k.maks - k.min) * kb.f) / 25000) * 25000;
      unit.push({ id: k.id, nama: k.nama, merek: k.merek, tahun: tahun, kondisi: kb.label, ketKondisi: kb.ket, kelengkapan: k.kelengkapan, harga: harga });
      /* tambahkan varian kondisi kedua untuk tiap konsol supaya pembeli bisa pilih harga vs kondisi fisik */
      var kb2 = KONDISI_BEKAS[(S.hari + idx + 1) % KONDISI_BEKAS.length];
      var tahun2 = k.tahun[0] + ((S.hari + idx * 5 + 1) % (k.tahun[1] - k.tahun[0] + 1));
      var harga2 = Math.round((k.min + (k.maks - k.min) * kb2.f) / 25000) * 25000;
      unit.push({ id: k.id, nama: k.nama, merek: k.merek, tahun: tahun2, kondisi: kb2.label, ketKondisi: kb2.ket, kelengkapan: k.kelengkapan, harga: harga2 });
    });
    S.game = S.game || { konsol: {}, kaset: {} };
    S.game.pasar = { minggu: Math.floor(S.hari / 7), unit: unit };
  }
  function beliKonsol(S, kode, caraBayar) {
    if (String(kode).indexOf('pasar:') !== 0) {
      var kmCek = konsolModel(kode);
      if (kmCek && !kmCek.bekas) {
        var tKsl0 = KAL.tgl(S.hari), thKsl0 = +(kmCek.tahunRilis || (kmCek.tahun && kmCek.tahun[0]) || 2020), blKsl0 = +(kmCek.bulanRilis || 1);
        if (thKsl0 > tKsl0.y || (thKsl0 === tKsl0.y && blKsl0 > tKsl0.m)) {
          return kmCek.nama + ' baru rilis resmi di Indonesia ' + ((N.namaBulan && N.namaBulan[blKsl0 - 1]) || ('Bulan ' + blKsl0)) + ' ' + thKsl0 + '.';
        }
      }
    }
    if (!punya(S, 'tv')) return 'Butuh TV dulu di kamar untuk menyambungkan konsol PlayStation.';
    if (String(kode).indexOf('pasar:') === 0) {
      var idx = +kode.split(':')[1], u = S.game.pasar && S.game.pasar.unit[idx];
      if (!u) return 'Unit konsol bekas ini sudah terjual.';
      if (punyaKonsol(S, u.id)) return 'Sudah punya ' + u.nama + '. Jual dulu kalau mau ganti kondisi lain.';
      var by = bayarBelanja(S, u.harga, 'Toko Game: ' + u.nama + ' (' + u.kondisi + ')', caraBayar);
      if (by !== true) return by;
      S.game.konsol[u.id] = { id: u.id, nama: u.nama, merek: u.merek, hargaBeli: u.harga, dibeli: S.hari, pakai: 0, bekas: true, kondisi: u.kondisi, ketKondisi: u.ketKondisi, tahun: u.tahun, kelengkapan: u.kelengkapan };
      S.rumah.barang[u.id] = true;
      S.game.pasar.unit.splice(idx, 1);
      S.hariIni.pribadi = (S.hariIni.pribadi || 0) + u.harga;
      return true;
    }
    var km = konsolModel(kode); if (!km) return 'Konsol tidak dikenal.';
    var tKsl = KAL.tgl(S.hari), thKsl = +(km.tahunRilis || (km.tahun && km.tahun[0]) || 2020), blKsl = +(km.bulanRilis || 1);
    if (!km.bekas && (thKsl > tKsl.y || (thKsl === tKsl.y && blKsl > tKsl.m))) {
      return km.nama + ' baru rilis resmi di Indonesia ' + ((N.namaBulan && N.namaBulan[blKsl - 1]) || ('Bulan ' + blKsl)) + ' ' + thKsl + '.';
    }
    if (punyaKonsol(S, km.id)) return 'Sudah punya ' + km.nama + '.';
    var byBaru = bayarBelanja(S, km.harga, 'Toko Game: ' + km.nama + ' (Baru)', caraBayar);
    if (byBaru !== true) return byBaru;
    S.game.konsol[km.id] = { id: km.id, nama: km.nama, merek: km.merek, hargaBeli: km.harga, dibeli: S.hari, pakai: 0, bekas: false, kondisi: 'Baru Resmi', ketKondisi: 'Baru bersegel garansi resmi Sony Indonesia', tahun: km.tahun ? km.tahun[0] : 2023, kelengkapan: km.kelengkapan || 'Unit baru + DualSense + kabel' };
    S.rumah.barang[km.id] = true;
    S.rumah.infoBarang[km.id] = { dibeli: S.hari, pakai: 0, hargaBeli: km.harga };
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + km.harga;
    return true;
  }
  function nilaiJualKonsol(S, id) {
    var k = S.game && S.game.konsol && S.game.konsol[id];
    if (!k) return 0;
    var J = N.jualBarang || { awal: 0.75, awalBekas: 0.85, perTahun: 0.12, perPakai: 0.0015, min: 0.2 };
    var tahun = Math.max(0, S.hari - (k.dibeli == null ? S.hari : k.dibeli)) / 365;
    var awal = k.bekas ? J.awalBekas : J.awal;
    var f = awal - J.perTahun * tahun - J.perPakai * (k.pakai || 0);
    f = Math.max(J.min, Math.min(awal, f));
    return Math.round(k.hargaBeli * f / 10000) * 10000;
  }
  function jualKonsol(S, id) {
    var k = S.game && S.game.konsol && S.game.konsol[id];
    if (!k) return 'Belum punya konsol ini.';
    var h = nilaiJualKonsol(S, id);
    delete S.game.konsol[id];
    delete S.rumah.barang[id];
    if (S.sewaBarang) delete S.sewaBarang['konsol:' + id];
    if (S.rumah.infoBarang) delete S.rumah.infoBarang[id];
    S.bank.saldo += h;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Jual konsol: ' + k.nama, jml: h });
    return { ok: true, harga: h, nama: k.nama };
  }
  function beliGame(S, gameId, caraBayar) {
    var gm = gameModel(gameId); if (!gm) return 'Game tidak dikenal.';
    var tGm = KAL.tgl(S.hari), rilis = +(gm.tahun || 2015), blGm = +(gm.bulanRilis || 1);
    if (rilis > tGm.y || (rilis === tGm.y && blGm > tGm.m)) return gm.nama + ' baru rilis ' + ((N.namaBulan && N.namaBulan[blGm - 1]) || ('Bulan ' + blGm)) + ' ' + rilis + '.';
    if (S.game.kaset && S.game.kaset[gameId]) return 'Sudah punya ' + gm.nama + '.';
    if (!bisaMainGame(S, gm)) {
      if (gm.konsol === 'pc') return 'Butuh Laptop atau Desktop PC dulu (beli di Toko Online → Laptop & Tablet) untuk memainkan ' + gm.nama + '.';
      var km = konsolModel(gm.konsol);
      return 'Butuh ' + (km ? km.nama : gm.konsol.toUpperCase()) + ' dulu untuk memainkan ' + gm.nama + '.';
    }
    /* P86 (Fix #11): Game digital (PC/PS4/PS5) tanpa WiFi rumah memakan kuota HP besar; punya WiFi rumah = download gratis kuota! */
    var butuhDownload = (gm.konsol === 'pc' || gm.konsol === 'ps5' || gm.konsol === 'ps4') && (gm.gbDownload || 0) > 0;
    if (butuhDownload && !adaWifi(S)) {
      var ckDl = pakaiKuota(S, gm.gbDownload || 3.0);
      if (ckDl !== true) return 'Download ' + gm.nama + ' butuh ' + (gm.gbDownload || 3) + ' GB kuota (atau pasang WiFi Rumah agar bebas kuota!). ' + ckDl;
    }
    var by = bayarBelanja(S, gm.harga, 'Toko Game: ' + gm.nama, caraBayar);
    if (by !== true) return by;
    S.game.kaset[gameId] = { id: gm.id, nama: gm.nama, konsol: gm.konsol, format: gm.format || gm.ket, hargaBeli: gm.harga, dibeli: S.hari, pakai: 0, bekas: !!gm.bekas, langka: !!gm.langka };
    S.rumah.barang.kaset = Object.keys(S.game.kaset).length;
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + gm.harga;
    return true;
  }
  function nilaiJualGame(S, gameId) {
    var gk = S.game && S.game.kaset && S.game.kaset[gameId];
    if (!gk) return 0;
    var J = N.jualBarang || { awal: 0.75, awalBekas: 0.85, perTahun: 0.12, perPakai: 0.0015, min: 0.2 };
    var tahun = Math.max(0, S.hari - (gk.dibeli == null ? S.hari : gk.dibeli)) / 365;
    var awal = gk.langka ? 0.9 : gk.bekas ? J.awalBekas : J.awal;
    var f = awal - (gk.langka ? 0.04 : J.perTahun) * tahun - J.perPakai * (gk.pakai || 0);
    f = Math.max(gk.langka ? 0.65 : J.min, Math.min(awal, f));
    return Math.round(gk.hargaBeli * f / 5000) * 5000;
  }
  function jualGame(S, gameId) {
    var gk = S.game && S.game.kaset && S.game.kaset[gameId];
    if (!gk) return 'Belum punya game ini.';
    var h = nilaiJualGame(S, gameId);
    delete S.game.kaset[gameId];
    var sisa = Object.keys(S.game.kaset).length;
    if (sisa > 0) S.rumah.barang.kaset = sisa; else delete S.rumah.barang.kaset;
    S.bank.saldo += h;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Jual game: ' + gk.nama, jml: h });
    return { ok: true, harga: h, nama: gk.nama };
  }
  function kameraHp(S) {
    var hm = hpAktif(S), k = (hm && hm.kamera) || 1;
    if (S.hp && S.hp.apk) {
      if (S.hp.apk.capcut) k += 0.25;
      if (S.hp.apk.canva) k += 0.15;
    }
    var efR = efekRumah(S), efK = efekKomputer(S);
    k += (efR.bonusKonten || 0) + (efK.bonusKonten || 0);
    return k;
  }
  /* P79 (Fase 4 - Poin 13): Agregasi dampak nyata SEMUA barang rumah (zero item pajangan!) */
  function efekRumah(S) {
    var out = {
      bonusIstirahat: 0, bonusTidur: 0, bonusKenyang: 0, bonusSehatMakan: 0,
      bonusSehatHarian: 0, kurangStresHarian: 0, bonusKerja: 0, bonusSkripsi: 0,
      bonusBisnis: 0, bonusKarisma: 0, bonusPasangan: 0, bonusOrder: 0, bonusKonten: 0,
      antiMaling: false, cadanganListrik: false
    };
    if (!S || !S.rumah || !S.rumah.barang) return out;
    var p = function (id) { return !!S.rumah.barang[id]; };
    if (p('kipas')) out.bonusTidur += 0.05;
    if (p('ac')) out.bonusTidur += 0.18;
    if (p('springbed')) out.bonusTidur += 0.16;
    if (p('airpurifier')) { out.bonusTidur += 0.06; out.bonusSehatHarian += 3; }
    if (p('dehumidifier')) out.bonusSehatHarian += 3;
    if (p('vakumkasur')) { out.bonusTidur += 0.05; out.bonusSehatHarian += 2; }
    if (p('tv')) out.bonusIstirahat += 3;
    if (p('tv55')) { out.bonusIstirahat += 6; out.bonusKarisma += 4; }
    if (p('sofa')) out.bonusIstirahat += 5;
    if (p('sofabed')) out.bonusIstirahat += 3;
    if (p('karpet')) out.bonusIstirahat += 2;
    if (p('hometheater')) { out.bonusIstirahat += 3; out.kurangStresHarian += 6; }
    if (p('kursipijat')) { out.bonusIstirahat += 12; out.kurangStresHarian += 10; out.bonusPasangan += 3; }
    if (p('speakerjbl')) { out.bonusIstirahat += 2; out.kurangStresHarian += 5; }
    if (p('kursigaming')) { out.bonusIstirahat += 3; out.bonusKerja += 0.06; }
    if (p('proyektor')) out.bonusIstirahat += 4;
    if (p('ricecooker')) out.bonusKenyang += 10;
    if (p('kompor')) out.bonusKenyang += 15;
    if (p('microwave')) out.bonusKenyang += 8;
    if (p('airfryer')) { out.bonusKenyang += 8; out.bonusSehatMakan += 2; }
    if (p('ovenlistrik')) { out.bonusKenyang += 8; out.bonusPasangan += 2; }
    if (p('panciset')) out.bonusKenyang += 6;
    if (p('mejamakan')) { out.bonusKenyang += 10; out.bonusPasangan += 2; }
    if (p('blender')) out.bonusSehatHarian += 2;
    if (p('slowjuicer')) out.bonusSehatHarian += 3;
    if (p('treadmill')) out.bonusSehatHarian += 4;
    if (p('polygon')) out.bonusSehatHarian += 3;
    if (p('waterheater')) { out.bonusIstirahat += 2; out.kurangStresHarian += 4; }
    if (p('mesincuci')) { out.bonusPasangan += 2; out.bonusKarisma += 2; }
    if (p('robotvacuum')) { out.kurangStresHarian += 5; out.bonusPasangan += 2; }
    if (p('lemari3pintu')) out.bonusKarisma += 4;
    if (p('mejarias')) { out.bonusPasangan += 4; out.bonusKarisma += 4; }
    if (p('cerminled')) { out.bonusKarisma += 4; out.bonusKonten += 0.08; }
    if (p('lampugantung')) { out.bonusPasangan += 3; out.kurangStresHarian += 3; out.bonusKarisma += 3; }
    if (p('mejakerja')) { out.bonusKerja += 0.12; out.bonusSkripsi += 0.15; }
    if (p('rakbuku')) { out.bonusSkripsi += 0.12; out.bonusBisnis += 0.04; }
    if (p('cctvwifi')) { out.antiMaling = true; out.kurangStresHarian += 4; }
    if (p('smartlock')) { out.antiMaling = true; out.kurangStresHarian += 5; out.bonusKarisma += 3; }
    if (p('gensetmini')) out.cadanganListrik = true;
    if (p('smartwatch')) { out.bonusOrder += 0.06; out.bonusSehatHarian += 2; out.bonusKarisma += 3; }
    if (p('ringlight')) out.bonusKonten += 0.15;
    if (p('osmoaction')) out.bonusKonten += 0.35;
    if (p('micwireless')) out.bonusKonten += 0.12;
    if (p('kulkas_side')) { out.bonusKenyang += 12; out.bonusPasangan += 3; out.bonusSehatHarian += 2; }
    if (p('filter_ro')) { out.bonusSehatHarian += 3; out.bonusSehatMakan += 2; }
    if (p('tv65')) { out.bonusIstirahat += 9; out.bonusKarisma += 7; out.bonusPasangan += 3; }
    if (p('bathtub_spa')) { out.bonusIstirahat += 5; out.kurangStresHarian += 7; out.bonusPasangan += 4; }
    if (p('wardrobe_kaca')) { out.bonusKarisma += 7; out.bonusPasangan += 4; }
    if (p('aquarium_arwana')) { out.kurangStresHarian += 6; out.bonusKarisma += 4; }
    if (p('homegym_bench')) { out.bonusSehatHarian += 5; out.bonusKarisma += 4; }
    if (p('dryer_baju')) { out.bonusPasangan += 3; out.bonusKarisma += 3; }
    if (p('panel_surya')) out.cadanganListrik = true;
    if (p('mejamakan_6')) { out.bonusKenyang += 14; out.bonusPasangan += 4; out.bonusKarisma += 3; }
    return out;
  }
  /* P79 (Fase 4 - Poin 13): Agregasi dampak nyata Tablet/iPad, Laptop & Komputer PC milik pemain */
  function efekKomputer(S) {
    var out = { bonusFreelance: 0, bonusKonten: 0, bonusBisnis: 0, bonusSkripsi: 0, karisma: 0, terbaik: null };
    if (!S || !S.gadget) return out;
    var maksHarga = 0;
    Object.keys(S.gadget).forEach(function (id) {
      var gm = gadgetModel(id);
      if (!gm || gm.jenis === 'hp') return;
      if ((gm.harga || 0) > maksHarga) { maksHarga = gm.harga || 0; out.terbaik = gm; }
    });
    if (maksHarga <= 0) return out;
    if (maksHarga >= 50000000) { out.bonusFreelance = 0.65; out.bonusKonten = 0.50; out.bonusBisnis = 0.18; out.bonusSkripsi = 0.60; out.karisma = 18; }
    else if (maksHarga >= 28000000) { out.bonusFreelance = 0.52; out.bonusKonten = 0.45; out.bonusBisnis = 0.14; out.bonusSkripsi = 0.50; out.karisma = 14; }
    else if (maksHarga >= 16000000) { out.bonusFreelance = 0.36; out.bonusKonten = 0.32; out.bonusBisnis = 0.10; out.bonusSkripsi = 0.40; out.karisma = 10; }
    else if (maksHarga >= 9000000) { out.bonusFreelance = 0.24; out.bonusKonten = 0.20; out.bonusBisnis = 0.07; out.bonusSkripsi = 0.32; out.karisma = 6; }
    else { out.bonusFreelance = 0.16; out.bonusKonten = 0.12; out.bonusBisnis = 0.05; out.bonusSkripsi = 0.25; out.karisma = 3; }
    return out;
  }
  /* Dampak nyata spesifikasi HP: semakin tinggi kelas HP (Flagship/iPhone/Ultra), makin gacor GPS ojol, konten & prestise sosial, dan chip makin hemat baterai */
  function efekHp(S, model) {
    var m = model || hpAktif(S) || { harga: 1200000, ram: 4, kamera: 1, merek: 'Xiaomi', watt: 10, mah: 5000 };
    var h = +(m.harga || 1200000), ram = +(m.ram || 4), kam = +(m.kamera || 1);
    var isApple = String(m.merek || '').toLowerCase() === 'apple';
    var gpsBonus = h >= 22000000 ? 0.35 : h >= 14000000 ? 0.28 : h >= 8000000 ? 0.20 : h >= 4000000 ? 0.12 : h >= 2200000 ? 0.06 : 0;
    if (ram >= 12 && gpsBonus < 0.35) gpsBonus = Math.min(0.35, gpsBonus + 0.03);
    var kontenBonus = h >= 22000000 ? 1.20 : h >= 14000000 ? 0.85 : h >= 8000000 ? 0.55 : h >= 4000000 ? 0.30 : h >= 2200000 ? 0.12 : 0;
    if (kam >= 2.2) kontenBonus += 0.15;
    var prestiseBonus = (h >= 22000000 ? 0.22 : h >= 14000000 ? 0.16 : h >= 8000000 ? 0.10 : h >= 4000000 ? 0.05 : 0) + (isApple ? 0.06 : 0);
    var efisiensiBaterai = h >= 20000000 ? 0.74 : h >= 12000000 ? 0.80 : h >= 6000000 ? 0.88 : h >= 3000000 ? 0.94 : 1.0;
    var tierLabel = h >= 20000000 ? 'Ultra Flagship' : h >= 11000000 ? 'Flagship' : h >= 4500000 ? 'Menengah Pro' : h >= 2200000 ? 'Menengah' : 'Entry-Level';
    return {
      gpsBonus: Math.round(gpsBonus * 100) / 100,
      kontenBonus: Math.round(kontenBonus * 100) / 100,
      prestiseBonus: Math.round(prestiseBonus * 100) / 100,
      karisma: Math.round(prestiseBonus * 45),
      efisiensiBaterai: efisiensiBaterai,
      hematPersen: Math.round((1 - efisiensiBaterai) * 100),
      tierLabel: tierLabel
    };
  }

  /* ---------- pulsa, kuota, WiFi, gadget asli (HP, tablet, laptop) & instal APK ---------- */
  function toggleCasHp(S) {
    if (!S.hp) return 'HP belum siap.';
    if (!S.hp.cas) {
      if (S.diri.posisi === 'kos' && S.rumah.padam) return 'Listrik ' + tempat(S) + ' sedang padam. Isi token PLN dulu.';
      var adaColokTravel = !!(S.travel && S.travel.aktif && S.travel.status === 'tunggu');
      var adaColokWarkop = !!(S.ojek && S.ojek.diWarkop) || !!(S.diri.diTempat && S.diri.diTempat.colokan) || diKapalAktif(S) || hotelAktif(S) || !!(S.hotelAktif && S.hotelAktif.id); /* P597 */
      if (S.diri.posisi !== 'kos' && (S.usaha && S.usaha.berhentiSewa) && !adaColokWarkop && !adaColokTravel) return 'Kamu sedang di jalan! Pulang ke rumah/kos atau singgah di warkop untuk colok charger listrik.';
      if (!hotelAktif(S) && S.diri.posisi === 'kedai' && g.KK_USAHA && !g.KK_USAHA.listrikNyala(S)) return 'Listrik sedang padam.';
      if (S.hp.baterai >= 100) return 'Baterai HP sudah penuh 100%.';
      var efC = wattCasEfektif(S);
      if (!efC.ok) return efC.alasan;
      S.hp.pbPasang = false;
      S.hp.cas = true;
      return { ok: true, teks: '⚡ Ngecas pakai ' + efC.charger.nama + ' → daya masuk ' + efC.watt + 'W (Charger ' + efC.chWatt + 'W · Maks HP ' + efC.hpWatt + 'W).' };
    }
    S.hp.cas = false;
    return { ok: true, teks: '🔌 Charger dicabut dari HP.' };
  }
  function beliPulsa(S, nominal, caraBayar) {
    var h = +nominal; if (!h || h <= 0) return 'Nominal pulsa tidak valid.';
    var by = bayarBelanja(S, h + 1500, 'Isi pulsa seluler ' + (S.hp && S.hp.nomor || '081256000088') + ' ' + rp(h), caraBayar || 'bank');
    if (by !== true) return by;
    S.hp.pulsa = (S.hp.pulsa || 0) + h;
    /* masa aktif ala Telkomsel: 5rb=7 hari, 10rb=15, 20rb=30, 25rb=40, 50rb=60, 100rb=90, 200rb=120 */
    var tambahHari = h >= 200000 ? 120 : h >= 100000 ? 90 : h >= 50000 ? 60 : h >= 25000 ? 40 : h >= 20000 ? 30 : h >= 10000 ? 15 : h >= 5000 ? 7 : 3;
    S.hp.masaAktif = Math.max(S.hari, S.hp.masaAktif || S.hari) + tambahHari;
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + h + 1500;
    return true;
  }
  function beliKuota(S, idKuota, caraBayar) {
    var pk = (N.paketData && N.paketData.kuota || []).filter(function (x) { return x.id === idKuota; })[0];
    if (!pk) return 'Paket kuota tidak dikenal.';
    if (caraBayar === 'pulsa') {
      if ((S.hp.pulsa || 0) < pk.harga) return 'Pulsa tidak cukup (' + rp(S.hp.pulsa || 0) + '). Isi pulsa dulu atau bayar dari rekening.';
      S.hp.pulsa -= pk.harga;
    } else {
      var by = bayarBelanja(S, pk.harga, 'Beli ' + pk.nama, caraBayar || 'bank');
      if (by !== true) return by;
      S.hariIni.pribadi = (S.hariIni.pribadi || 0) + pk.harga;
    }
    S.hp.kuota = Math.round(((S.hp.kuota || 0) + pk.gb) * 1000) / 1000;
    return true;
  }
  /* P86 (Fase E + Fix #11): Instalasi WiFi multi-provider Indonesia (harga & Mbps update otomatis tiap tahun) + manfaat nyata */
  function infoWifiAktif(S) {
    if (!S || !S.rumah || !S.rumah.wifi) return null;
    var thn = KAL.tgl(S.hari || 0).y;
    var gw = g.KK_GAME_WIFI;
    if (S.rumah.wifiDetail && gw && gw.infoPaketWifi) {
      var live = gw.infoPaketWifi(S.rumah.wifiDetail.provId, S.rumah.wifiDetail.paketId, thn);
      if (live) return live;
    }
    var wfDef = N.paketData && N.paketData.wifiRumah;
    return {
      provId: 'telkom', provNama: 'Telkom Indonesia (IndiHome)', provIkon: '🔴',
      paketId: 'ih_30', nama: (wfDef && wfDef.nama) || 'IndiHome 30 Mbps',
      mbps: 30, fup: 'FUP 900 GB', pasang: 150000, hargaBulan: (wfDef && wfDef.hargaBulan) || 320000, tahun: thn,
      bonusStream: 0.18, bonusFreelance: 0.12, bonusRental: 0.10, antiMalingCctv: true, hematKuotaRumah: true,
      ringkasanManfaat: 'Live/Konten +18% · Freelance +12% · Rental PS +10% · Download game bebas kuota · CCTV aktif 24 jam'
    };
  }
  function efekWifi(S) {
    var wf = infoWifiAktif(S);
    if (!wf || (S.rumah && S.rumah.padam)) {
      return { aktif: false, mbps: 0, bonusStream: 0, bonusFreelance: 0, bonusRental: 0, antiMalingCctv: false };
    }
    return {
      aktif: true, mbps: wf.mbps, provNama: wf.provNama, nama: wf.nama, hargaBulan: wf.hargaBulan,
      bonusStream: wf.bonusStream || 0.18, bonusFreelance: wf.bonusFreelance || 0.12,
      bonusRental: wf.bonusRental || 0.10, antiMalingCctv: !!punya(S, 'cctvwifi') || !!punya(S, 'smartlock')
    };
  }
  function pasangWifiProvider(S, provId, paketId) {
    var gw = g.KK_GAME_WIFI;
    if (!gw || !gw.infoPaketWifi) return 'Katalog WiFi belum siap.';
    var thn = KAL.tgl(S.hari || 0).y;
    var pv = (gw.WIFI_PROVIDERS || []).filter(function (x) { return x.id === provId; })[0];
    if (!pv) return 'Provider tidak ditemukan.';
    if (thn < (pv.tahunRilis || 2020)) return pv.nama + ' baru resmi masuk Indonesia pada tahun ' + pv.tahunRilis + '.';
    var inf = gw.infoPaketWifi(provId, paketId, thn);
    if (!inf) return 'Paket WiFi tidak ditemukan.';
    var sudahSama = S.rumah.wifi && S.rumah.wifiDetail && S.rumah.wifiDetail.provId === provId && S.rumah.wifiDetail.paketId === paketId;
    if (sudahSama) return 'Paket ' + inf.nama + ' sudah terpasang aktif di ' + tempat(S) + '.';
    var biayaPasang = S.rumah.wifi && S.rumah.wifiDetail && S.rumah.wifiDetail.provId === provId ? 0 : inf.pasang;
    var total = biayaPasang + inf.hargaBulan;
    var by = g.KK_UANG.bayarPilihan(S, total, 'Instalasi WiFi ' + inf.nama, S._metodeBayar || 'bank');
    if (by !== true) return by;
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + total;
    S.rumah.wifi = true;
    S.rumah.wifiDetail = { provId: provId, paketId: paketId, nama: inf.nama, mbps: inf.mbps, hargaBulan: inf.hargaBulan, pasangHari: S.hari };
    return { ok: true, info: inf, teks: '📡 ' + inf.nama + ' (' + inf.mbps + ' Mbps · ' + rp(inf.hargaBulan) + '/bln) terpasang di ' + tempat(S) + '! ' + inf.ringkasanManfaat };
  }
  function toggleWifiRumah(S) {
    if (S.rumah.wifi) {
      S.rumah.wifi = false;
      S.rumah.wifiDetail = null;
      return true;
    }
    var r = pasangWifiProvider(S, 'telkom', 'ih_30');
    return (r && r.ok) ? true : r;
  }
  function infoStorageHp(S) {
    var hm = hpAktif(S), sistem = Math.min(18, Math.round(hm.storage * 0.18));
    var pakaiApk = 0, ramPakai = 1.5;
    Object.keys((S.hp && S.hp.apk) || {}).forEach(function (id) {
      if (!S.hp.apk[id]) return;
      var a = apkModel(id);
      if (a) { pakaiApk += a.rom; if (a.ram > ramPakai) ramPakai = a.ram; }
    });
    return { totalRom: hm.storage, terpakaiRom: sistem + pakaiApk, sisaRom: Math.max(0, hm.storage - sistem - pakaiApk), totalRam: hm.ram, butuhRamMaks: ramPakai };
  }
  function beliGadget(S, id, caraBayar) {
    var gm = gadgetModel(id); if (!gm) return 'Gadget tidak dikenal.';
    var tKini = KAL.tgl(S.hari), thnKini = tKini.y, blnKini = tKini.m;
    var rilis = +(gm.tahunRilis || gm.tahun || 2023), rilisBln = +(gm.bulanRilis || 1);
    if (rilis > thnKini || (rilis === thnKini && rilisBln > blnKini)) {
      var nmBlnR = (N.namaBulan && N.namaBulan[rilisBln - 1]) || ('Bulan ' + rilisBln);
      return gm.nama + ' belum rilis di Indonesia (jadwal rilis resmi: ' + nmBlnR + ' ' + rilis + ').';
    }
    if (S.gadget && S.gadget[id]) return 'Sudah punya ' + gm.nama + '.';
    var d = diskonToko(S, 'tokopedia');
    var h = d ? Math.round(gm.harga * (1 - d) / 5000) * 5000 : gm.harga;
    var by = bayarBelanja(S, h, 'Beli gadget: ' + gm.nama + ' (' + gm.merek + ')', caraBayar || 'bank');
    if (by !== true) return by;
    S.gadget = S.gadget || {};
    S.gadget[id] = { id: id, dibeli: S.hari, pakai: 0, hargaBeli: h, bh: 100 };
    if (gm.jenis === 'hp') {
      if (g.KK_PONSEL && g.KK_PONSEL.hpBaru) g.KK_PONSEL.hpBaru(S, id, { baterai: 75 });
      else { S.hp.id = id; S.hp.baterai = 75; S.hp.cas = false; }
    }
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + h;
    if (gm.jenis === 'hp') {
      var mrkL = String(gm.merek || '').toLowerCase(), thG = +(gm.tahunRilis || gm.tahun || 2020);
      var tanpaAdaptor = (mrkL === 'apple' && thG >= 2020) || (mrkL === 'samsung' && thG >= 2021) || (mrkL === 'google' && thG >= 2021) || (mrkL === 'sony' && thG >= 2021) || mrkL === 'nothing';
      var infoCas = tanpaAdaptor
        ? 'Tanpa adaptor charger di dalam kotak (sesuai kebijakan resmi ' + gm.merek + ' ' + thG + '+).'
        : 'Termasuk kabel & adaptor bawaan · bisa upgrade charger di Toko Charger.';
      return { ok: true, teks: '📱 ' + gm.nama + ' dibeli (' + rp(h) + ')! ' + infoCas + ' Port ' + labelPort(portHp(gm)) + ', maks ' + (gm.watt || 20) + 'W.' };
    }
    var ikG = gm.jenis === 'pc' ? '🖥️ ' : gm.jenis === 'laptop' ? '💻 ' : '📱 ';
    return { ok: true, teks: ikG + gm.nama + ' resmi dibeli (' + rp(h) + ')! Bonus kerja freelance, konten, skripsi & manajemen bisnis langsung aktif!' };
  }
  function pakaiHp(S, id) {
    var gm = gadgetModel(id);
    if (!gm || gm.jenis !== 'hp' || !S.gadget || !S.gadget[id]) return 'Belum punya HP ini.';
    if (g.KK_PONSEL && g.KK_PONSEL.pasang) return g.KK_PONSEL.pasang(S, 'kerja', id);
    S.hp.id = id;
    return true;
  }
  function beliPowerBank(S, id, caraBayar) {
    var baseId = pbBaseId(id);
    var pb = pbModel(baseId); if (!pb) return 'Power Bank tidak dikenal.';
    S.hp = S.hp || {}; S.hp.pbMilik = S.hp.pbMilik || {};
    var d = diskonToko(S, 'tokopedia');
    var h = d ? Math.round(pb.harga * (1 - d) / 5000) * 5000 : pb.harga;
    var by = bayarBelanja(S, h, 'Beli Power Bank: ' + pb.nama, caraBayar || 'bank');
    if (by !== true) return by;
    /* P84: Power Bank model yang sama bisa dibeli berkali-kali dengan UID unik (id, id#2, id#3, ...) */
    var keyBaru = baseId;
    if (S.hp.pbMilik[keyBaru]) {
      var no = 2;
      while (S.hp.pbMilik[baseId + '#' + no]) no++;
      keyBaru = baseId + '#' + no;
    }
    S.hp.pbMilik[keyBaru] = { modelId: baseId, sisaMah: pb.mah, dibeli: S.hari, hargaBeli: h, pakai: 0 };
    S.hp.pbAktif = keyBaru;
    var listPb = pbDipakaiList(S);
    if (listPb.length < 5 && listPb.indexOf(keyBaru) < 0) listPb.push(keyBaru);
    S.hp.pbPasang = listPb.length > 0;
    S.hp.pbCas = false;
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + h;
    return { ok: true, uid: keyBaru, teks: pb.nama + ' dibeli (' + rp(h) + ') & terhubung (' + listPb.length + '/5 unit aktif)!' };
  }
  function pakaiPowerBank(S, id) {
    if (!S.hp || !S.hp.pbMilik || !S.hp.pbMilik[id]) return 'Belum punya Power Bank ini.';
    S.hp.pbAktif = id;
    S.hp.pbCas = false;
    var pb = pbModel(id);
    return { ok: true, teks: 'Power Bank aktif diganti ke ' + (pb ? pb.nama : id) + '.' };
  }
  function togglePowerBank(S) {
    normalisasiSemuaPb(S);
    var list = pbDipakaiList(S), milik = Object.keys((S.hp && S.hp.pbMilik) || {});
    if (!milik.length) return 'Belum punya Power Bank. Beli dulu di Toko Online → Power Bank.';
    if (list.length > 0) {
      S.hp.pbPasangList = [];
      S.hp.pbPasang = false;
      return { ok: true, teks: 'Semua Power Bank (' + list.length + ' unit) dicabut dari HP.' };
    }
    var adaSemua = milik.filter(function (id) { return (S.hp.pbMilik[id].sisaMah || 0) > 0; });
    if (!adaSemua.length) return 'Semua Power Bank habis (0 mAh). Cas dulu di rumah/kos.';
    /* Patuhi aturan kompatibilitas merek: hanya gabungkan unit semerek dgn unit utama */
    var idUtama = (S.hp.pbAktif && adaSemua.indexOf(S.hp.pbAktif) >= 0) ? S.hp.pbAktif : adaSemua[0];
    var mUtama = pbModel(idUtama), merkUtama = (mUtama && mUtama.merek) || 'Umum';
    var ada = adaSemua.filter(function (id) { var mu = pbModel(id); return mu && (mu.merek || 'Umum') === merkUtama; }).slice(0, 5);
    S.hp.cas = false;
    S.hp.pbPasangList = ada;
    S.hp.pbAktif = ada[0];
    S.hp.pbPasang = true;
    var rSum = pbRingkasan(S);
    return { ok: true, teks: '🔋 ' + ada.length + ' Power Bank ' + merkUtama + ' tersambung ke HP (total ' + Math.round(rSum.sisaMah).toLocaleString('id-ID') + ' mAh)!' };
  }
  /* P551: hotel/penginapan dianggap ada listrik selama masih menginap (sampai pergi dari hotel / berangkat lagi) */
  function hotelAktif(S) { return !!((S && S.hotelAktif && S.hotelAktif.id) || (S.diri && S.diri.diHotelHari != null && S.diri.posisi !== 'kos')); } /* P597 */
  function diKapalAktif(S) {
    return !!(S && (
      (S.kapalExpress && S.kapalExpress.trip) ||
      (S.travel && S.travel.aktif && S.travel.status === 'kapal') ||
      (S.transit && S.transit.kend === 'kapal')
    ));
  } /* P556+P598: di kapal express, kapal penyeberangan travel, atau transit kapal laut ada colokan listrik */
  function listrikDiTempatIni(S) { /* P551: rumah, hotel, warung/kafe/minimarket dengan colokan, atau warkop pangkalan */
    var d = S.diri || {};
    if (d.posisi === 'kos' && !S.rumah.padam) return true;
    if (hotelAktif(S)) return true;
    if (diKapalAktif(S)) return true;
    if (d.diTempat) return true; /* P553: setiap tempat makan yang sedang disinggahi (colokan diaktifkan) */
    return !!((S.ojek && S.ojek.diWarkop) || (S.travel && S.travel.aktif && S.travel.status === 'tunggu'));
  }
  function toggleCasPowerBank(S) {
    normalisasiSemuaPb(S);
    var milik = Object.keys((S.hp && S.hp.pbMilik) || {});
    if (!milik.length) return 'Belum punya Power Bank.';
    if (S.hp.pbCas) { S.hp.pbCas = false; return { ok: true, teks: 'Cas Power Bank dicabut.' }; }
    var d = S.diri;
    if (d.posisi === 'kos' && S.rumah.padam) return 'Token listrik rumah/kos habis! Beli token di PLN Mobile dulu.';
    if (S.ojek && S.ojek.trip) return 'Tidak bisa mengecas saat sedang mengantar penumpang!';
    if (!listrikDiTempatIni(S)) return 'Cari colokan dulu: pulang ke rumah/kos, menginap di hotel, atau singgah di warung/kafe yang ada colokan.';
    if (!pilihCharger(S, 'pb', idChargerTerpakai(S), null)) return 'Kamu butuh charger untuk mengecas Power Bank. Beli atau pakai charger yang cocok dulu.';
    var adaKurang = milik.some(function (id) { var m = pbModel(id); var stU = S.hp.pbMilik[id]; var capU = m ? Math.round(m.mah * (Math.max(55, Math.min(100, (stU && typeof stU.bh === 'number') ? stU.bh : 100)) / 100)) : 0; return m && (stU.sisaMah || 0) < capU; });
    if (!adaKurang) return 'Semua Power Bank sudah penuh 100%.';
    S.hp.pbCas = true;
    return { ok: true, teks: '⚡ Semua Power Bank mulai dicas di ' + (diKapalAktif(S) ? 'kapal (⚠️ stabilisasi listrik kapal bisa menurunkan Battery Health)' : d.posisi === 'kos' ? 'rumah' : hotelAktif(S) ? 'hotel' : (d.diTempat && d.diTempat.nama) || 'warung') + '.' };
  }
  function nilaiJualGadget(S, id) {
    var gm = gadgetModel(id), info = S.gadget && S.gadget[id];
    if (!gm || !info) return 0;
    var J = N.jualBarang || { awal: 0.75, perTahun: 0.12, perPakai: 0.0015, min: 0.2 };
    var tahun = Math.max(0, S.hari - (info.dibeli == null ? S.hari : info.dibeli)) / 365;
    var f = Math.max(J.min, Math.min(J.awal, J.awal - J.perTahun * tahun - J.perPakai * (info.pakai || 0)));
    return Math.round((info.hargaBeli || gm.harga) * f / 10000) * 10000;
  }
  function jualGadget(S, id) {
    var gm = gadgetModel(id), info = S.gadget && S.gadget[id];
    if (!gm || !info) return 'Belum punya gadget ini.';
    if (gm.jenis === 'hp') {
      var hpLain = Object.keys(S.gadget).filter(function (k) { return k !== id && gadgetModel(k) && gadgetModel(k).jenis === 'hp'; });
      if (!hpLain.length) return 'Tidak bisa menjual satu-satunya HP milikmu. Beli HP pengganti dulu.';
      if (g.KK_PONSEL && g.KK_PONSEL.lepas) g.KK_PONSEL.lepas(S, id, hpLain);
      else if (S.hp.id === id) S.hp.id = hpLain[0];
    }
    var h = nilaiJualGadget(S, id);
    delete S.gadget[id];
    if (S.sewaBarang) delete S.sewaBarang['gadget:' + id];
    S.bank.saldo += h;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Jual gadget bekas: ' + gm.nama, jml: h });
    return { ok: true, harga: h, nama: gm.nama };
  }
  function instalApk(S, apkId) {
    var a = apkModel(apkId); if (!a) return 'Aplikasi tidak dikenal.';
    if (S.hp.apk && S.hp.apk[apkId]) return a.nama + ' sudah terinstal di HP ini.';
    var hm = hpAktif(S), st = infoStorageHp(S);
    if (hm.ram < a.ram) return 'RAM ' + hm.nama + ' (' + hm.ram + ' GB) tidak kuat menjalankan ' + a.nama + ' (minimal RAM ' + a.ram + ' GB). Upgrade HP dulu!';
    if (st.sisaRom < a.rom) return 'Storage internal ' + hm.nama + ' tidak cukup (sisa ' + st.sisaRom + ' GB, butuh ' + a.rom + ' GB). Hapus APK lain atau ganti HP storage lebih besar.';
    var cekK = pakaiKuota(S, a.kuotaGb || 0.5);
    if (cekK !== true) return cekK;
    S.hp.apk[apkId] = true;
    return true;
  }
  function hapusApk(S, apkId) {
    if (!S.hp || !S.hp.apk || !S.hp.apk[apkId]) return 'Aplikasi belum terinstal.';
    delete S.hp.apk[apkId];
    return true;
  }
  function mainGameHp(S, apkId) {
    var a = apkModel(apkId);
    if (!a || a.jenis !== 'game') return 'Game tidak dikenal.';
    if (!S.hp.apk || !S.hp.apk[apkId]) return 'Instal ' + a.nama + ' dulu di HP.';
    if (S.hp.baterai < 12) return 'Baterai HP terlalu lemah (' + Math.round(S.hp.baterai) + '%). Cas HP dulu.';
    var cekK = pakaiKuota(S, 0.15);
    if (cekK !== true) return cekK;
    var hm = hpAktif(S);
    var kuras = Math.round((5000 / (hm.mah || 5000)) * 7);
    S.hp.baterai = Math.max(0, S.hp.baterai - kuras);
    S.diri.stamina = batasS(S, S.diri.stamina + a.stamina);
    if (S.gadget && S.gadget[hm.id]) S.gadget[hm.id].pakai = (S.gadget[hm.id].pakai || 0) + 1;
    return { ok: true, menit: 30, teks: 'Main ' + a.nama + ' di ' + hm.nama + ' 30 menit (+' + a.stamina + ' stamina, baterai −' + kuras + '%).' };
  }

  /* ---------- keluarga: istri/suami (bisa poligami), adik/kakak ipar, anak, edit TTL, HB, selingkuh, cerai, risiko HIV, pesan/telepon, pasar pokok ---------- */
  var noKeluarga = 0;
  /* P224: pemain cowok yang punya istri → pekerjaan rumah (cuci, belanja pokok) diurus istri */
  function istriUrusRumah(S) {
    if (!S || !S.profil || S.profil.gender !== 'cowok') return false;
    var jam = S.hari * 24 + Math.floor((S.menit || 0) / 60);
    var nowTot = S.hari * 1440 + Math.floor(S.menit || 0);
    var kabPem = kabDi(S) || S.kota;
    return (S.keluarga || []).some(function (kl) {
      if (!kl || kl.peran !== 'istri' || kl.sakit || kl.phLuar) return false;
      if (kl.ldr && kl.ldr.aktif) return false;
      if (apakahPasanganSedangIkut(S, kl)) return false;
      if (kl.keluar && jam < kl.keluar.sampai) return false;
      if (kl.sedangSyutingSampai && nowTot < kl.sedangSyutingSampai) return false;
      return kotaKeluarga(S, kl) === kabPem && S.diri && S.diri.posisi === 'kos';
    });
  }
  /* P569/P859: istri yang sudah dinikahi (sehat & serumah/tidak LDR) otomatis mengurus cucian baju pemain */
  function istriPenjagaCucian(S) {
    if (!S || !S.keluarga) return null;
    return (S.keluarga || []).filter(function (kl) {
      if (!kl || kl.sakit || kl.phLuar) return false;
      var adlIstri = kl.peran === 'istri' || (kl.peran === 'pasangan' && kl.gender === 'cewek');
      if (!adlIstri) return false;
      if (kl.ldr && kl.ldr.aktif) return false;
      return true;
    })[0] || null;
  }
  function istriCuciDiRumah(S) {
    return !!istriPenjagaCucian(S);
  }
  function adalahPasangan(kl) { return kl && (kl.peran === 'istri' || kl.peran === 'suami' || kl.peran === 'pasangan'); }
  function adalahIpar(kl) { return kl && (kl.peran === 'adik_ipar' || kl.peran === 'kakak_ipar'); }
  function adalahSaudaraHb(kl) { return kl && (kl.peran === 'adik_ipar' || kl.peran === 'kakak_ipar' || kl.peran === 'adik'); }
  function adalahSerumah(kl) { return kl && (kl.peran === 'serumah' || kl.peran === 'teman_rumah' || kl.livingTogether); }
  function daftarPasangan(S) { return (S.keluarga || []).filter(adalahPasangan); }
  function pasanganAktif(S) { return daftarPasangan(S)[0] || null; }
  function labelPeran(S, kl) {
    if (!kl) return 'Keluarga';
    if (kl.peran === 'istri') return 'Istri';
    if (kl.peran === 'suami') return 'Suami';
    if (kl.peran === 'pasangan') return kl.gender === 'cewek' ? 'Istri' : 'Suami';
    if (kl.peran === 'adik_ipar') return 'Adik Ipar';
    if (kl.peran === 'kakak_ipar') return 'Kakak Ipar';
    if (kl.peran === 'adik') return 'Adik';
    if (kl.peran === 'kakak') return 'Kakak';
    if (kl.peran === 'sepupu') return 'Sepupu';
    if (kl.peran === 'ayah') return 'Ayah (Orang Tua)';
    if (kl.peran === 'ibu') return 'Ibu (Orang Tua)';
    if (kl.peran === 'saudara') return 'Saudara';
    if (kl.peran === 'teman_rumah') return 'Teman Serumah';
    if (kl.peran === 'serumah') return 'Living Together';
    return 'Anak';
  }
  function tglIso(n) {
    var t = KAL.tgl(n);
    return t.y + '-' + (t.m < 10 ? '0' : '') + t.m + '-' + (t.d < 10 ? '0' : '') + t.d;
  }
  function tambahKeluarga(S, nama, gender, tglLahir, peran, tampilan) {
    S.keluarga = S.keluarga || [];
    if (S.keluarga.length >= 12) return 'Jumlah penghuni di rumah sudah maksimal (12 orang).';
    var nm = (nama || '').trim();
    if (!nm) return 'Masukkan nama karakter dulu.';
    var gnd = gender === 'cowok' ? 'cowok' : 'cewek';
    var p = peran;
    if (p === 'pasangan') p = gnd === 'cewek' ? 'istri' : 'suami';
    var PERAN_SAH = ['istri', 'suami', 'anak', 'adik_ipar', 'kakak_ipar', 'adik', 'kakak', 'sepupu', 'ayah', 'ibu', 'saudara', 'teman_rumah', 'serumah'];
    if (PERAN_SAH.indexOf(p) < 0) p = 'anak';
    /* P256 (Poin 8): Hukum Poligami Indonesia — cowok boleh punya 4 istri sah; istri ke-5+ boleh (siri/ilegal) tapi merusak hubungan 4 istri yang sudah ada! Suami maks 1 */
    var daftarIstriAda = (S.keluarga || []).filter(function (x) { return x.peran === 'istri'; });
    var jmlIstri = daftarIstriAda.length;
    var jmlSuami = (S.keluarga || []).filter(function (x) { return x.peran === 'suami'; }).length;
    var nikahIlegal = (p === 'istri' && jmlIstri >= 4);
    if (p === 'suami' && jmlSuami >= 1) return 'Kamu sudah memiliki suami.';
    var gFinal = (p === 'istri' || p === 'ibu') ? 'cewek' : (p === 'suami' || p === 'ayah') ? 'cowok' : gnd;
    var defTtl = { anak: '2020-06-15', adik: '2004-03-10', adik_ipar: '2003-04-12', kakak: '1993-07-14', sepupu: '1999-05-18', ayah: '1968-05-12', ibu: '1971-08-18', saudara: '1996-11-05', teman_rumah: '1997-04-20', serumah: '1997-06-15' }[p] || '1999-08-20';
    var tl = tglLahir || defTtl;
    var tpBaru = tampilan
      ? JSON.parse(JSON.stringify(tampilan))
      : (p === 'anak'
        ? buatTampilanAnakDariOrtu(S, pasanganAktif(S), gFinal, (S.hari || 1) + (S.keluarga ? S.keluarga.length * 19 : 0))
        : ((g.KK_KARAKTER_ED && g.KK_KARAKTER_ED.acak) ? g.KK_KARAKTER_ED.acak(gFinal) : null));
    S.keluarga.push({
      id: 'kl' + (++noKeluarga) + '-' + S.hari,
      nama: nm.slice(0, 22),
      gender: gFinal,
      tglLahir: tl,
      peran: p,
      nikahIlegal: nikahIlegal,
      lokasi: 'rumah',
      bahagia: 90,
      hb: p === 'istri' ? 55 : (p === 'suami' || p === 'serumah') ? 35 : 20,
      hbSkill: (p === 'istri' || p === 'suami') ? (45 + Math.floor(Math.random() * 35)) : (10 + Math.floor(Math.random() * 25)),
      tampilan: tpBaru,
      sakit: null,
      hamil: null,
      kuliah: null,
      lulus: [],
      gelar: '',
      kerja: null,
      sekolah: null,
      jajanHari: -1
    });
    if (nikahIlegal) {
      terapkanDampakPoligamiIlegal(S, daftarIstriAda, nm);
    }
    return true;
  }
  function terapkanDampakPoligamiIlegal(S, daftarIstriAda, namaBaru) {
    (daftarIstriAda || []).forEach(function (ist) {
      ist.bahagia = Math.max(0, (ist.bahagia == null ? 80 : ist.bahagia) - 38);
      ist.perasaan = Math.max(0, (ist.perasaan == null ? 75 : ist.perasaan) - 36);
      if (!ist.prosesCerai && Math.random() < 0.62) {
        ajukanCerai(S, ist.id, 'Pernikahan ilegal ke-' + ((daftarIstriAda.length || 4) + 1) + ' (' + namaBaru + ') melanggar batas hukum 4 istri', true, { kekuatanIstri: 92, sebabSalahSuami: true });
      }
    });
  }
  function ubahTtlKeluarga(S, id, tglLahirBaru) {
    var kl = (S.keluarga || []).filter(function (x) { return x.id === id; })[0];
    if (!kl) return 'Anggota keluarga tidak ditemukan.';
    var s = String(tglLahirBaru || '').trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return 'Format tanggal lahir tidak valid (gunakan YYYY-MM-DD).';
    kl.tglLahir = s;
    return { ok: true, teks: 'Tanggal lahir ' + kl.nama + ' diperbarui menjadi ' + s + ' (Usia: ' + KAL.usia(S.hari, s) + ' tahun).' };
  }
  function ubahStatusKeluarga(S, id, peranBaru) {
    var kl = (S.keluarga || []).filter(function (x) { return x.id === id; })[0];
    if (!kl) return 'Anggota keluarga tidak ditemukan.';
    if (peranBaru === 'istri') {
      var listLainI = (S.keluarga || []).filter(function (x) { return x.peran === 'istri' && x.id !== kl.id; });
      kl.peran = 'istri'; kl.gender = 'cewek'; kl.livingTogether = false;
      kl.nikahIlegal = listLainI.length >= 4;
      if (typeof kl.hb !== 'number') kl.hb = 20;
      if (kl.nikahIlegal) terapkanDampakPoligamiIlegal(S, listLainI, kl.nama);
      return true;
    }
    if (peranBaru === 'suami') {
      var lainS = (S.keluarga || []).filter(function (x) { return x.peran === 'suami' && x.id !== kl.id; })[0];
      if (lainS) return 'Sudah ada suami (' + lainS.nama + ').';
      kl.peran = 'suami'; kl.gender = 'cowok'; if (typeof kl.hb !== 'number') kl.hb = 35;
      return true;
    }
    if (peranBaru === 'adik_ipar' || peranBaru === 'kakak_ipar') {
      kl.peran = peranBaru;
      return true;
    }
    kl.peran = 'anak';
    return true;
  }
  /* P253 + P256 (Poin 8, 9 & 10): Proses Perceraian Realistis Indonesia — Pengajuan Surat Nikah -> Mediasi (bisa rujuk/perbaiki hubungan/pengacara) -> Sidang Gono-Gini (80% & hak asuh anak bila istri lebih kuat) -> Akte Cerai -> Kunjungan Anak & Penegakan Nafkah Anak (Vonis Penjara + Skip Waktu) */
  function ajukanCerai(S, id, alasan, olehNpc, opsi) {
    opsi = opsi || {};
    var kl = (S.keluarga || []).filter(function (x) { return x.id === id; })[0] || pasanganAktif(S);
    if (!kl || !adalahPasangan(kl)) return 'Tidak ada pasangan sah untuk diajukan gugatan cerai.';
    if (kl.prosesCerai) {
      var sisaC = Math.max(1, (kl.prosesCerai.putusanHari || (S.hari + 14)) - S.hari);
      return '⚖️ Gugatan cerai dengan ' + kl.nama + ' sudah terdaftar (Surat Nikah ' + kl.prosesCerai.suratNikahNo + '). Akte Cerai terbit dalam ' + sisaC + ' hari lagi — selama belum terbit kamu masih bisa memperbaiki hubungan & memilih Rujuk.';
    }
    var thnC = KAL && KAL.tgl ? KAL.tgl(S.hari).y : 2020;
    var noSn = 'SN/' + thnC + '/' + (1000 + ((S.hari * 37 + kl.nama.length * 13) % 8999));
    var salahSuami = !!(opsi.sebabSalahSuami || kl.ketahuan || /selingkuh|hamil|ilegal|nafkah/i.test(alasan || '') || (S.bulanTanpaNafkah || 0) >= 2 || (S.diri && (S.diri.rasaBersalah || 0) >= 35));
    var kuatIstri = opsi.kekuatanIstri != null ? opsi.kekuatanIstri : Math.min(98, 48 + (salahSuami ? 28 : 0) + (olehNpc ? 10 : 0) + (kl.kerja ? 8 : 0) + ((kl.lulus && kl.lulus.length) ? 6 : 0));
    var kuatSuami = Math.min(95, 50 + (S.real && S.real.prenup ? 15 : 0) - (salahSuami ? 16 : 0));
    kl.prosesCerai = {
      mulaiHari: S.hari,
      sidangHari: S.hari + 5,
      putusanHari: S.hari + 14,
      alasan: alasan || (olehNpc ? 'Hubungan rumah tangga sudah tidak sehat' : 'Keputusan perceraian'),
      olehNpc: !!olehNpc,
      suratNikahNo: noSn,
      tahap: 'pendaftaran',
      kekuatanIstri: kuatIstri,
      kekuatanSuami: kuatSuami,
      pengacara: false,
      sebabSalahSuami: salahSuami
    };
    return {
      ok: true,
      menungguAkte: true,
      nama: kl.nama,
      suratNikahNo: noSn,
      kekuatanIstri: kuatIstri,
      kekuatanSuami: kuatSuami,
      teks: '⚖️ ' + (olehNpc ? (kl.nama + ' mendaftarkan gugatan cerai') : ('Gugatan cerai dengan ' + kl.nama + ' resmi didaftarkan')) + ' ke Pengadilan dengan lampiran Buku/Surat Nikah (' + noSn + '). Posisi hukum Istri ' + kuatIstri + ' vs Suami ' + kuatSuami + ' (jika istri lebih kuat, istri berhak 80% harta & hak asuh anak). Akte Cerai terbit 14 hari lagi — masih bisa memperbaiki hubungan / Rujuk!'
    };
  }
  function perbaikiHubunganCerai(S, id, cara) {
    var kl = (S.keluarga || []).filter(function (x) { return x.id === id; })[0];
    if (!kl || !kl.prosesCerai) return 'Tidak ada proses gugatan cerai aktif.';
    var biaya = cara === 'kado' ? 500000 : cara === 'poligami_damai' ? 1000000 : 0;
    if (biaya > 0) {
      var by = g.KK_UANG && g.KK_UANG.bayarPilihan ? g.KK_UANG.bayarPilihan(S, biaya, 'Upaya damai rumah tangga (' + kl.nama + ')', S._metodeBayar || 'bank') : true;
      if (by !== true && g.KK_UANG && g.KK_UANG.bayarPilihan) by = g.KK_UANG.bayarPilihan(S, biaya, 'Upaya damai rumah tangga (' + kl.nama + ')', 'dompet');
      if (by !== true) return 'Dana tidak cukup (' + rp(biaya) + ').';
    }
    var naik = cara === 'poligami_damai' ? 24 : cara === 'kado' ? 20 : 12;
    kl.bahagia = Math.min(100, (kl.bahagia || 30) + naik);
    kl.perasaan = Math.min(100, (kl.perasaan || 30) + naik);
    kl.prosesCerai.putusanHari = (kl.prosesCerai.putusanHari || (S.hari + 14)) + 4;
    kl.prosesCerai.kekuatanIstri = Math.max(30, (kl.prosesCerai.kekuatanIstri || 70) - 8);
    var ketCara = cara === 'poligami_damai'
      ? 'Negosiasi terbuka (komitmen adil 2 istri & nafkah terjamin)'
      : cara === 'kado'
        ? 'Memberi kado tulus & mengajak bicara hati ke hati (Rp500rb)'
        : 'Meminta maaf tulus & berjanji memperbaiki rumah tangga';
    return { ok: true, teks: '💐 ' + ketCara + ' meluluhkan hati ' + kl.nama + ' (Bahagia kini ' + Math.round(kl.bahagia) + '%, jadwal sidang mundur +4 hari). Ketuk tombol Rujuk untuk mencabut gugatan!' };
  }
  function sewaPengacaraCerai(S, id) {
    var kl = (S.keluarga || []).filter(function (x) { return x.id === id; })[0];
    if (!kl || !kl.prosesCerai) return 'Tidak ada proses gugatan cerai aktif.';
    if (kl.prosesCerai.pengacara) return 'Kamu sudah memakai jasa pengacara untuk perkara ini.';
    var biaya = 3000000;
    var by = g.KK_UANG && g.KK_UANG.bayarPilihan ? g.KK_UANG.bayarPilihan(S, biaya, 'Jasa Pengacara Sidang Gono-Gini (' + kl.nama + ')', S._metodeBayar || 'bank') : true;
    if (by !== true) return 'Saldo tidak cukup untuk menyewa pengacara (' + rp(biaya) + ').';
    kl.prosesCerai.pengacara = true;
    kl.prosesCerai.kekuatanSuami = Math.min(98, (kl.prosesCerai.kekuatanSuami || 50) + 26);
    return { ok: true, teks: '👨‍⚖️ Pengacara resmi mendampingi sidangmu (' + rp(biaya) + '). Kekuatan hukum Suami naik ke ' + kl.prosesCerai.kekuatanSuami + ' vs Istri ' + kl.prosesCerai.kekuatanIstri + '!' };
  }
  function rujukPasangan(S, id) {
    var kl = (S.keluarga || []).filter(function (x) { return x.id === id; })[0];
    if (!kl || !kl.prosesCerai) return 'Tidak ada proses gugatan cerai aktif untuk ' + (kl ? kl.nama : 'pasangan') + '.';
    if (S.hari >= (kl.prosesCerai.putusanHari || 999999)) return 'Akte Cerai sudah terbit — perceraian sudah berkekuatan hukum tetap.';
    if (kl.prosesCerai.olehNpc && (kl.bahagia || 0) < 42) {
      return '😢 ' + kl.nama + ' masih kecewa berat (Bahagia ' + Math.round(kl.bahagia || 0) + '% < 42%). Perbaiki hubungan dulu lewat tombol Minta Maaf / Kado / Negosiasi sebelum mengajak Rujuk!';
    }
    kl.prosesCerai = null;
    kl.bahagia = Math.min(100, Math.max(58, (kl.bahagia || 45) + 22));
    kl.perasaan = Math.min(100, Math.max(58, (kl.perasaan || 45) + 20));
    kl.ketahuan = null;
    return { ok: true, teks: '🕊️ Alhamdulillah! Kamu dan ' + kl.nama + ' sepakat rujuk di masa mediasi. Gugatan cerai dicabut & Buku Nikah tetap sah!' };
  }
  function selesaikanCeraiResmi(S, id, alasan) {
    var kl = (S.keluarga || []).filter(function (x) { return x.id === id; })[0] || pasanganAktif(S);
    if (!kl || !adalahPasangan(kl)) return 'Tidak ada pasangan untuk diselesaikan perceraiannya.';
    var pc = kl.prosesCerai || {};
    var als = alasan || pc.alasan || 'Putusan Pengadilan';
    var adaPrenup = !!(S.real && S.real.prenup);
    var kuatIstri = pc.kekuatanIstri != null ? pc.kekuatanIstri : ((pc.sebabSalahSuami || kl.ketahuan) ? 84 : 58);
    var kuatSuami = pc.kekuatanSuami != null ? pc.kekuatanSuami : (adaPrenup ? 65 : 50);
    var istriLebihKuat = (kl.gender === 'cewek') && (kuatIstri > kuatSuami);
    /* P256 (Poin 9): Sidang Pembagian Harta Gono-Gini & Hak Asuh Anak */
    var persenGono = istriLebihKuat ? (adaPrenup ? 0.25 : 0.80) : (adaPrenup ? 0 : 0.50);
    var totalHarta = Math.max(0, (S.bank && S.bank.saldo || 0) + ((S.uang && S.uang.dompet) || 0));
    var gonoGini = Math.max(0, Math.round(totalHarta * persenGono / 50000) * 50000);
    var dariBank = Math.min((S.bank && S.bank.saldo) || 0, gonoGini);
    if (dariBank > 0) {
      S.bank.saldo -= dariBank;
      S.bank.mutasi.unshift({ n: S.hari, ket: 'Putusan Gono-Gini ' + Math.round(persenGono * 100) + '% (' + kl.nama + ')', jml: -dariBank });
    }
    var sisaDomp = gonoGini - dariBank;
    if (sisaDomp > 0 && S.uang) S.uang.dompet = Math.max(0, (S.uang.dompet || 0) - sisaDomp);

    var thnA = KAL && KAL.tgl ? KAL.tgl(S.hari).y : 2020;
    var noAc = 'AC/' + thnA + '/' + (1000 + ((S.hari * 53 + kl.nama.length * 17) % 8999));

    /* Pindah hak asuh anak ke mantan istri jika istri lebih kuat di pengadilan (tetap bisa dikunjungi & wajib dinafkahi!) */
    var anakDibawa = [];
    if (istriLebihKuat) {
      S.anakTerpisah = S.anakTerpisah || [];
      (S.keluarga || []).forEach(function (ak) {
        if (ak && ak.peran === 'anak') {
          anakDibawa.push(ak);
          S.anakTerpisah.push({
            id: ak.id,
            nama: ak.nama,
            gender: ak.gender || 'cewek',
            tglLahir: ak.tglLahir || tglIso(S.hari),
            tampilan: ak.tampilan ? JSON.parse(JSON.stringify(ak.tampilan)) : null,
            ibuId: kl.temanId || kl.id,
            ibuNama: kl.nama,
            nafkahBulan: 1200000,
            terbayarBulan: blnNo(S.hari),
            tunggakanBulan: 0,
            terakhirDikunjungi: S.hari,
            hubunganAnak: Math.max(60, Math.round(ak.bahagia || 85)),
            status: 'asuh_mantan_istri'
          });
        }
      });
      if (anakDibawa.length) {
        var idsBawa = anakDibawa.map(function (a) { return a.id; });
        S.keluarga = (S.keluarga || []).filter(function (x) { return idsBawa.indexOf(x.id) < 0; });
      }
    }

    S.akteCerai = S.akteCerai || [];
    S.akteCerai.unshift({
      no: noAc, nama: kl.nama, gender: kl.gender, hari: S.hari, alasan: als,
      gonoGini: gonoGini, persenGonoGini: Math.round(persenGono * 100),
      hakAsuh: istriLebihKuat ? 'ibu' : 'bersama', jumlahAnakDiIbu: anakDibawa.length
    });
    S.keluarga = (S.keluarga || []).filter(function (x) { return x.id !== kl.id; });
    if (S.profil) {
      S.profil.pernahMenikah = true;
      if (!daftarPasangan(S).length) S.profil.statusNikah = 'cerai';
    }
    var mantanRef = g.KK_TEMAN ? g.KK_TEMAN.tambahMantan(S, kl, als) : null;
    if (mantanRef) {
      mantanRef.mantanIstriPemain = true;
      mantanRef.hubungan = Math.max(32, Math.round((kl.bahagia || 45) * 0.72));
      mantanRef.uang = (mantanRef.uang || 0) + gonoGini;
      /* Tautkan anakTerpisah ke id mantan istri di S.teman */
      (S.anakTerpisah || []).forEach(function (at) {
        if (at.ibuNama === kl.nama) at.ibuId = mantanRef.id;
      });
    }
    S.diri.stamina = Math.max(10, S.diri.stamina - 20);
    var stDj = kl.gender === 'cowok' ? 'Duda' : 'Janda';
    var ketAsuh = anakDibawa.length ? (' Hak asuh ' + anakDibawa.length + ' anak jatuh ke ' + kl.nama + ' (tetap bisa kamu kunjungi & wajib dinafkahi di Menu Keluarga).') : '';
    return {
      ok: true, resmi: true, noAkte: noAc, nama: kl.nama, gonoGini: gonoGini,
      persenGonoGini: Math.round(persenGono * 100), hakAsuh: istriLebihKuat ? 'ibu' : 'bersama',
      teks: '📜 Akte Cerai (' + noAc + ') resmi terbit! Pernikahan dengan ' + kl.nama + ' sah berakhir (status ' + stDj + '). Putusan Gono-Gini: ' + Math.round(persenGono * 100) + '% = ' + rp(gonoGini) + '.' + ketAsuh + ' Hubungan baik dengan mantan istri masih bisa diperbaiki untuk rujuk menikah kembali.'
    };
  }
  function kunjungiAnakTerpisah(S, anakId, bawaKado) {
    var ank = (S.anakTerpisah || []).filter(function (a) { return a.id === anakId; })[0];
    if (!ank) return 'Data anak tidak ditemukan.';
    if (S.kunjunganIstriLn || (g.KK_LN && g.KK_LN.diLuarNegeri && g.KK_LN.diLuarNegeri(S))) return '✈️ Kamu sedang di luar negeri, pulang ke kota asal dulu untuk mengunjungi anak.';
    if ((S.travel && S.travel.trip) || (S.kapalExpress && S.kapalExpress.trip) || S.transit) return '⏳ Selesaikan perjalananmu dulu sebelum mengunjungi anak.';
    if (kabDi(S) !== S.kota) return '📍 Kamu sedang berada di luar kota domisili. Kembali ke kota asal dulu untuk menjenguk anak.';
    var biaya = bawaKado ? 150000 : 0;
    if (biaya > 0) {
      var by = g.KK_UANG && g.KK_UANG.bayarPilihan ? g.KK_UANG.bayarPilihan(S, biaya, 'Jajan & mainan untuk ' + ank.nama, S._metodeBayar || 'dompet') : true;
      if (by !== true && g.KK_UANG && g.KK_UANG.bayarPilihan) by = g.KK_UANG.bayarPilihan(S, biaya, 'Jajan & mainan untuk ' + ank.nama, 'bank');
      if (by !== true) return 'Saldo tidak cukup (' + rp(biaya) + ').';
    }
    ank.terakhirDikunjungi = S.hari;
    ank.hubunganAnak = Math.min(100, (ank.hubunganAnak || 65) + (bawaKado ? 18 : 11));
    /* Menjalin silaturahmi baik saat mengunjungi anak juga memperbaiki hubungan dengan mantan istri / ibu anak! */
    var ibu = g.KK_TEMAN && (g.KK_TEMAN.cari(S, ank.ibuId) || (S.teman || []).filter(function (t) { return t.nama === ank.ibuNama; })[0]);
    if (ibu) {
      ibu.hubungan = Math.min(100, (ibu.hubungan || 35) + (bawaKado ? 9 : 6));
      ibu.perasaan = Math.min(100, (ibu.perasaan || 30) + (bawaKado ? 8 : 5));
    }
    var usA = KAL.usia(S.hari, ank.tglLahir);
    return { ok: true, menit: 60, teks: '👨‍👧 Kamu berjumpa dengan anakmu ' + ank.nama + ' (' + usA + ' thn) di rumah ' + ank.ibuNama + (bawaKado ? ' sambil membawa jajan & kado (Rp150rb)' : '') + '. Kedekatan anak ' + Math.round(ank.hubunganAnak) + '%' + (ibu ? (' · Hubungan dgn ' + ibu.nama + ' membaik ke ' + Math.round(ibu.hubungan) + '%') : '') + '!' };
  }
  function bayarNafkahAnak(S, anakId) {
    var list = (S.anakTerpisah || []).filter(function (a) { return KAL.usia(S.hari, a.tglLahir) < 18 && (anakId === 'semua' || a.id === anakId); });
    if (!list.length) return 'Tidak ada tagihan nafkah anak terpisah saat ini.';
    var total = list.reduce(function (s, a) { return s + (a.nafkahBulan || 1200000); }, 0);
    var by = g.KK_UANG && g.KK_UANG.bayarPilihan ? g.KK_UANG.bayarPilihan(S, total, 'Nafkah anak kandung (' + list.map(function (a) { return a.nama; }).join(', ') + ')', S._metodeBayar || 'bank') : true;
    if (by !== true && g.KK_UANG && g.KK_UANG.bayarPilihan) by = g.KK_UANG.bayarPilihan(S, total, 'Nafkah anak kandung', 'dompet');
    if (by !== true) return 'Dana tidak cukup untuk bayar nafkah anak (' + rp(total) + ').';
    var blnSkrg = blnNo(S.hari);
    list.forEach(function (a) {
      a.terbayarBulan = blnSkrg;
      a.tunggakanBulan = 0;
      a.hubunganAnak = Math.min(100, (a.hubunganAnak || 65) + 6);
      var ibu = g.KK_TEMAN && (g.KK_TEMAN.cari(S, a.ibuId) || (S.teman || []).filter(function (t) { return t.nama === a.ibuNama; })[0]);
      if (ibu) { ibu.uang = (ibu.uang || 0) + (a.nafkahBulan || 1200000); ibu.hubungan = Math.min(100, (ibu.hubungan || 40) + 5); }
    });
    S.tunggakanNafkahAnak = 0;
    return { ok: true, teks: '💝 Nafkah anak kandung ' + rp(total) + ' berhasil ditransfer untuk ' + list.map(function (a) { return a.nama; }).join(', ') + '. Status hukum aman & hubungan membaik!' };
  }
  /* P256 (Poin 10): Hukuman Penjara akibat tidak menafkahi anak kandung -> Skip Waktu (mis. 5 tahun: 2020 -> 2025), keluar miskin, anak menua, mantan istri & pacar berkembang realistis! */
  function jalankanHukumanPenjara(S, tahunVonis, alasan) {
    var thn = Math.max(1, Math.min(10, Math.round(tahunVonis || 5)));
    var tMasuk = KAL && KAL.tgl ? KAL.tgl(S.hari) : { y: 2020, m: 1, d: 1 };
    S.hari = (S.hari || 0) + thn * 365;
    S.hariKe = (S.hariKe || 1) + thn * 365;
    S.menit = 480;
    var tBebas = KAL && KAL.tgl ? KAL.tgl(S.hari) : { y: tMasuk.y + thn, m: 1, d: 1 };
    var perubahan = [];

    /* 1. Keluar dalam keadaan miskin (aset cair habis untuk denda/biaya hukum & bisnis/pekerjaan lama tutup) */
    var ketVonis = alasan || 'Perkara Pidana';
    if (S.bank) { S.bank.saldo = 0; S.bank.mutasi = S.bank.mutasi || []; S.bank.mutasi.unshift({ n: S.hari, ket: '⛓️ Sita denda & biaya perkara pidana (' + ketVonis + ' · ' + thn + ' thn)', jml: 0 }); }
    if (S.uang) { S.uang.dompet = 50000; S.uang.kecil = 0; S.uang.besar = 0; }
    if (S.rentalPs && S.rentalPs.aktif) { S.rentalPs.aktif = false; S.rentalPs.kas = 0; perubahan.push('🎮 Usaha Rental PS tutup permanen selama kamu di penjara.'); }
    if (S.karier && S.karier.id) { S.karier.id = null; S.karier.hadirBulan = 0; perubahan.push('💼 Pekerjaan kantoranmu dihentikan (PHK) akibat vonis pidana.'); }
    if (S.kerjaKarier && S.kerjaKarier.aktif) { S.kerjaKarier.aktif = false; }
    if (S.distrib && S.distrib.aktif) { S.distrib.aktif = false; S.distrib.minggu = null; S.distrib.fase = null; S.distrib.dipos = false; perubahan.push('🚛 Kontrak Supir Distrik Distributor diputus akibat vonis pidana.'); }
    if (S.kerjaSupir && S.kerjaSupir.aktif) { S.kerjaSupir.aktif = false; S.kerjaSupir.posisi = null; S.kerjaSupir.fase = null; perubahan.push('🚚 Pekerjaan Supir Ekspedisi dihentikan selama masa hukuman.'); }
    if (S.kerjaBus && S.kerjaBus.aktif) { S.kerjaBus.aktif = false; S.kerjaBus.tripAktif = null; S.kerjaBus.fase = null; perubahan.push('🚌 Kontrak Supir Bus dihentikan akibat vonis pidana.'); }
    if (S.onlyfans) { S.onlyfans.live = null; S.onlyfans.ancamanViral = null; }
    S.transit = null; S.kerjaRun = null; S.aktAnim = null; S.hbRun = null;
    if (S.diri) { S.diri.posisi = 'kos'; S.diri.stamina = 65; S.diri.kenyang = 65; S.diri.minum = 65; S.diri.hb = 60; }
    S.tunggakanNafkahAnak = 0;
    S.bulanTanpaNafkah = 0;
    perubahan.push('💸 Kamu bebas dalam keadaan miskin (Rekening Rp0 · Dompet uang saku bebas Rp50.000).');

    /* 2. Usia seluruh anak kandung otomatis bertambah sesuai tahun yang dilewati */
    var semuaAnak = (S.anakTerpisah || []).concat((S.keluarga || []).filter(function (k) { return k.peran === 'anak'; }));
    semuaAnak.forEach(function (ak) {
      if (ak.tunggakanBulan != null) { ak.tunggakanBulan = 0; ak.terbayarBulan = blnNo(S.hari); }
      var usBaru = KAL.usia(S.hari, ak.tglLahir);
      perubahan.push('🧒 Anakmu ' + ak.nama + ' kini sudah berusia ' + usBaru + ' tahun.');
    });

    /* 3. Evolusi Mantan Istri (bisa sudah menikah lagi & punya anak baru) dan Pacar yang ditinggalkan */
    var nmSuamiBaru = ['Rizky Pratama', 'Andi Kurniawan', 'Bagas Saputra', 'Hendra Wijaya', 'Dimas Nugroho', 'Fajar Hidayat', 'Yoga Santoso'];
    var nmBayiBaru = ['Kiano', 'Zara', 'Alfarezi', 'Mikayla', 'Naufal', 'Alesha', 'Rayyan'];
    (S.teman || []).forEach(function (t) {
      if (!t || t.gender === ((S.profil && S.profil.gender) || 'cowok')) return;
      if (t.mantanIstriPemain || (t.peran === 'mantan' && t.pernahMenikah)) {
        if (!t.menikah && Math.random() < 0.65) {
          var sBaru = (g.KK_NAMA && g.KK_NAMA.acak) ? g.KK_NAMA.acak(S, { gender: 'cowok' }) : nmSuamiBaru[Math.floor(Math.random() * nmSuamiBaru.length)];
          t.menikah = true; t.menikahDenganNama = sBaru; t.pacarNama = sBaru; t.statusNikah = 'menikah';
          var punyaBayi = Math.random() < 0.55;
          if (punyaBayi) {
            t.anak = (t.anak || []).concat([{ nama: nmBayiBaru[Math.floor(Math.random() * nmBayiBaru.length)], gender: Math.random() < 0.5 ? 'cowok' : 'cewek', lahirHari: S.hari - 365, keluarga: 'Keluarga ' + sBaru.split(' ').pop() }]);
          }
          perubahan.push('💍 Mantan istrimu ' + t.nama + ' telah menikah lagi dengan ' + sBaru + (punyaBayi ? ' dan sudah dikaruniai anak baru.' : '.'));
        } else {
          perubahan.push('👩 Mantan istrimu ' + t.nama + ' membesarkan anak sendiri selama kamu dipenjara.');
        }
      } else if (t.peran === 'pacar') {
        var rPac = Math.random();
        var bonusSetia = (t.hubungan || 50) >= 85 ? 0.14 : 0;
        if (rPac < (0.26 + bonusSetia)) {
          t.hubungan = Math.max(55, (t.hubungan || 75) - 10);
          perubahan.push('❤️ Pacarmu ' + t.nama + ' SETIA menunggumu bebas selama ' + thn + ' tahun!');
        } else if (rPac < 0.54) {
          var pBaru1 = nmSuamiBaru[Math.floor(Math.random() * nmSuamiBaru.length)];
          t.peran = 'mantan'; t.pacarNama = pBaru1; t.livingTogether = false;
          S.keluarga = (S.keluarga || []).filter(function (kl) { return kl.temanId !== t.id && kl.id !== ('kl_lt_' + t.id); });
          perubahan.push('💔 Mantan pacarmu ' + t.nama + ' tidak sanggup menunggu dan kini sudah memulai hubungan baru dengan ' + pBaru1 + '.');
        } else if (rPac < 0.78) {
          var sBaru2 = nmSuamiBaru[Math.floor(Math.random() * nmSuamiBaru.length)];
          t.peran = 'mantan'; t.menikah = true; t.menikahDenganNama = sBaru2; t.pacarNama = sBaru2; t.statusNikah = 'menikah'; t.livingTogether = false;
          S.keluarga = (S.keluarga || []).filter(function (kl) { return kl.temanId !== t.id && kl.id !== ('kl_lt_' + t.id); });
          perubahan.push('💍💔 Mantan pacarmu ' + t.nama + ' sudah menikah dengan ' + sBaru2 + ' selama kamu di penjara.');
        } else {
          var sBaru3 = nmSuamiBaru[Math.floor(Math.random() * nmSuamiBaru.length)];
          t.peran = 'mantan'; t.menikah = true; t.menikahDenganNama = sBaru3; t.pacarNama = sBaru3; t.statusNikah = 'menikah'; t.livingTogether = false;
          t.anak = (t.anak || []).concat([{ nama: nmBayiBaru[Math.floor(Math.random() * nmBayiBaru.length)], gender: Math.random() < 0.5 ? 'cowok' : 'cewek', lahirHari: S.hari - 420, keluarga: 'Keluarga ' + sBaru3.split(' ').pop() }]);
          S.keluarga = (S.keluarga || []).filter(function (kl) { return kl.temanId !== t.id && kl.id !== ('kl_lt_' + t.id); });
          perubahan.push('👶💍 Mantan pacarmu ' + t.nama + ' sudah menikah dengan ' + sBaru3 + ' dan kini telah memiliki anak.');
        }
      }
    });

    /* Istri aktif yang ditinggal dipenjara bisa menggugat cerai atau setia */
    (S.keluarga || []).slice().forEach(function (ist) {
      if (!adalahPasangan(ist)) return;
      if (Math.random() < 0.55) {
        var sBaruI = nmSuamiBaru[Math.floor(Math.random() * nmSuamiBaru.length)];
        var mI = g.KK_TEMAN ? g.KK_TEMAN.tambahMantan(S, ist, 'Suami dipenjara ' + thn + ' tahun') : null;
        if (mI) { mI.mantanIstriPemain = true; mI.menikah = true; mI.menikahDenganNama = sBaruI; mI.statusNikah = 'menikah'; }
        S.keluarga = (S.keluarga || []).filter(function (k) { return k.id !== ist.id; });
        perubahan.push('📜 Istrimu ' + ist.nama + ' menggugat cerai saat kamu dipenjara dan kini menikah dengan ' + sBaruI + '.');
      } else {
        ist.bahagia = Math.max(35, (ist.bahagia || 70) - 25);
        perubahan.push('🏠 Istrimu ' + ist.nama + ' bertahan menunggumu bebas dengan penuh kesabaran.');
      }
    });

    S.rekapBebasPenjara = {
      tahun: thn,
      tahunMasuk: tMasuk.y,
      tahunBebas: tBebas.y,
      alasan: alasan || 'Penelantaran & Tidak Menafkahi Anak Kandung (UU Perlindungan Anak)',
      perubahan: perubahan
    };
    return S.rekapBebasPenjara;
  }
  function ceraiPasangan(S, id, alasan, paksaResmi) {
    if (paksaResmi) return selesaikanCeraiResmi(S, id, alasan);
    return ajukanCerai(S, id, alasan, false);
  }
  function cekCeraiHarian(S) {
    var kabar = [];
    if (!S || !Array.isArray(S.keluarga)) return kabar;
    var butuhDapur = !S.rumahTangga || (S.rumahTangga.aktifSampai || -1) < (S.hari - 5);
    S.keluarga.slice().forEach(function (kl) {
      if (!adalahPasangan(kl)) return;
      if (kl.prosesCerai) {
        if (S.hari >= (kl.prosesCerai.putusanHari || 0)) {
          var rs = selesaikanCeraiResmi(S, kl.id, kl.prosesCerai.alasan);
          if (rs && rs.ok) kabar.unshift(rs.teks);
        } else if (S.hari >= (kl.prosesCerai.sidangHari || 0) && kl.prosesCerai.tahap === 'pendaftaran') {
          kl.prosesCerai.tahap = 'mediasi';
          kabar.push('⚖️ Sidang Mediasi perceraian dengan ' + kl.nama + ' dimulai. Kamu masih bisa memilih Rujuk di menu Keluarga sebelum Akte Cerai terbit.');
        }
      } else {
        /* Pasangan NPC menggugat cerai secara otomatis jika hubungan rumah tangga sudah tidak sehat */
        var takSehat = (kl.bahagia != null && kl.bahagia < 25) || (kl.perasaan != null && kl.perasaan < 25) || (butuhDapur && (kl.bahagia || 70) < 38) || !!kl.ketahuan;
        if (takSehat && Math.random() < 0.22) {
          var rg = ajukanCerai(S, kl.id, kl.ketahuan ? 'Perselingkuhan' : 'Hubungan rumah tangga tidak sehat & kurang perhatian', true);
          if (rg && rg.ok) kabar.unshift(rg.teks);
        }
      }
    });
    return kabar;
  }
  /* kirim pesan WA atau telepon ke pasangan, ipar, atau anak (minimal usia 10 tahun) */
  function kirimPesanKeluarga(S, id, jenis) {
    var kl = (S.keluarga || []).filter(function (x) { return x.id === id; })[0];
    if (!kl) return 'Anggota keluarga tidak ditemukan.';
    if (adalahPasangan(kl) && apakahPasanganBersamaPemain(S, kl)) {
      return kl.nama + ' sedang bersamamu sekarang! Kamu bisa langsung ngobrol tanpa perlu telepon atau WA.';
    }
    if (! S.hp || S.hp.baterai <= 0) return 'Baterai HP habis (0%)! Cas HP dulu.';
    if (S.hp.masaAktif != null && S.hari > S.hp.masaAktif) return 'Masa aktif kartu ' + (S.hp.nomor || '081256000088') + ' sudah habis! Isi pulsa dulu.';
    var usia = KAL.usia(S.hari, kl.tglLahir);
    if (kl.peran === 'anak' && usia < 10) return kl.nama + ' masih berusia ' + usia + ' tahun (belum cukup umur pegang HP sendiri, minimal usia 10 tahun).';
    if (jenis === 'telepon') {
      var biayaTelp = 1500;
      if ((S.hp.pulsa || 0) < biayaTelp) return 'Pulsa tidak cukup untuk menelepon (' + rp(biayaTelp) + '). Isi pulsa dulu di Gadget & Kuota.';
      S.hp.pulsa -= biayaTelp;
    } else {
      var ck = pakaiKuota(S, 0.002); /* 2 MB per chat WA */
      if (ck !== true) return ck;
    }
    var balasan;
    if (adalahPasangan(kl)) {
      balasan = jenis === 'telepon'
        ? '"Halo sayang! Senang banget ditelepon. Aku di rumah sehat-sehat, semangat cari rezekinya ya, hati-hati di jalan!"'
        : '"Sayang, makasih udah kabarin ya ❤️ Nanti pulang kerja kita makan bareng di rumah!"';
    } else if (adalahIpar(kl)) {
      balasan = '"Halo kak! Aman kok di rumah, nanti kalau butuh bantuan kabarin aja ya."';
    } else {
      balasan = jenis === 'telepon'
        ? '"Halo Ayah/Ibu! ' + kl.nama + ' baru selesai belajar nih. Nanti pulang bawain jajan ya!"'
        : '"Siap Ayah/Ibu! ' + kl.nama + ' baik-baik di rumah, semangat kerjanya ya!"';
    }
    kl.bahagia = Math.min(100, (kl.bahagia || 80) + (jenis === 'telepon' ? 10 : 6));
    S.diri.stamina = batasS(S, S.diri.stamina + (jenis === 'telepon' ? 4 : 2));
    S.pesanKeluarga = S.pesanKeluarga || [];
    S.pesanKeluarga.unshift({ hari: S.hari, jam: S.menit % 1440, dari: kl.nama + ' (' + labelPeran(S, kl) + ')', jenis: jenis === 'telepon' ? 'Telepon (081256000088)' : 'Chat WhatsApp', teks: balasan });
    if (S.pesanKeluarga.length > 25) S.pesanKeluarga.length = 25;
    return { ok: true, teks: (jenis === 'telepon' ? '📞 Menelepon ' : '💬 Kirim WA ke ') + kl.nama + ': ' + balasan };
  }
  /* Pasar Pokok di HP: belanja kebutuhan pokok rumah tangga (bisa karakter utama atau suruh pasangan yang belanja) */
  function belanjaPasarPokok(S, itemId, siapa, caraBayar) {
    var it = (N.pasarPokok || []).filter(function (x) { return x.id === itemId; })[0];
    if (!it) return 'Barang kebutuhan pokok tidak ditemukan.';
    var pasangan = pasanganAktif(S);
    if (siapa === 'pasangan') {
      if (!pasangan) return 'Kamu belum punya pasangan (Istri/Suami) untuk disuruh belanja ke pasar. Belanja sendiri atau tambahkan pasangan dulu.';
      if (apakahPasanganSedangIkut(S, pasangan)) return pasangan.nama + ' sedang ikut bersamamu di perjalanan/hotel, tidak sedang di rumah untuk belanja ke pasar.';
      if (pasangan.phLuar) return pasangan.nama + ' sedang bekerja di luar negeri (' + (pasangan.phLuar.negaraNama || 'luar negeri') + '), tidak bisa disuruh belanja ke pasar rumah.';
      if (pasangan.sakit) return pasangan.nama + ' sedang sakit (' + pasangan.sakit.nama + '), tidak bisa disuruh ke pasar.';
    }
    /* bayar HANYA dari dompet pribadi atau rekening bank (tidak pernah dari laci kedai) */
    if (caraBayar === 'dompet' || !caraBayar) {
      if (!bayarTunai(S, it.harga)) {
        if (S.bank.saldo < it.harga) return 'Uang di dompet pribadi maupun rekening bank tidak cukup untuk membeli ' + it.nama + ' (' + rp(it.harga) + ').';
        S.bank.saldo -= it.harga;
        S.bank.mutasi.unshift({ n: S.hari, ket: 'Pasar Pokok: ' + it.nama, jml: -it.harga });
        S.hariIni.pribadi = (S.hariIni.pribadi || 0) + it.harga;
      }
    } else {
      var by = bayarBelanja(S, it.harga, 'Pasar Pokok: ' + it.nama, caraBayar);
      if (by !== true) return by;
      S.hariIni.pribadi = (S.hariIni.pribadi || 0) + it.harga;
    }
    S.rumahTangga = S.rumahTangga || { aktifSampai: -1, paket: null };
    var mulai = Math.max(S.hari, (S.rumahTangga.aktifSampai || -1) + 1);
    S.rumahTangga.aktifSampai = mulai + (it.hariDapur || 3) - 1;
    S.rumahTangga.paket = it.id;
    (S.keluarga || []).forEach(function (kl) { kl.bahagia = Math.min(100, (kl.bahagia || 80) + (it.bonusBahagia || 6)); });
    var tglSampai = KAL.tgl(S.rumahTangga.aktifSampai);
    var infoSampai = tglSampai.d + ' ' + N.namaBulan[tglSampai.m - 1];
    if (siapa === 'pasangan') {
      return { ok: true, menit: 0, teks: pasangan.nama + ' berangkat ke pasar membeli ' + it.nama + ' (' + rp(it.harga) + '). Stok dapur rumah aman untuk makan gratis s/d ' + infoSampai + ' tanpa menyita waktumu!' };
    }
    return { ok: true, menit: 30, teks: 'Belanja ' + it.nama + ' di pasar (' + rp(it.harga) + ', 30 menit). Stok dapur rumah aman untuk makan gratis s/d ' + infoSampai + '!' };
  }
  function aturLokasiKeluarga(S, id, lokasi) {
    var kl = (S.keluarga || []).filter(function (x) { return x.id === id; })[0];
    if (!kl) return 'Anggota keluarga tidak ditemukan.';
    if (kl.sakit && lokasi === 'kedai') return kl.nama + ' sedang sakit (' + kl.sakit.nama + '). Obati dulu di Apotek agar bisa beraktivitas.';
    var usia = KAL.usia(S.hari, kl.tglLahir);
    if (lokasi === 'kedai' && usia < 7) return kl.nama + ' masih berusia ' + usia + ' tahun (terlalu kecil untuk bantu di kedai, minimal 7 tahun).';
    kl.lokasi = lokasi === 'kedai' ? 'kedai' : 'rumah';
    return true;
  }
  function beriBiayaKeluarga(S, id, jenis) {
    var kl = (S.keluarga || []).filter(function (x) { return x.id === id; })[0];
    if (!kl) return 'Anggota keluarga tidak ditemukan.';
    var mapBiaya = {
      jajan: { rp: 20000, ket: 'Uang jajan ' + kl.nama, naik: 10, stam: 4 },
      pendidikan: { rp: 350000, ket: 'Uang buku / les ' + kl.nama, naik: 14, stam: 5 }
    };
    var b = mapBiaya[jenis]; if (!b) return 'Jenis biaya tidak dikenal.';
    if (!bayarTunai(S, b.rp)) {
      if (S.bank.saldo < b.rp) return 'Uang di dompet maupun rekening tidak cukup untuk ' + b.ket + ' (' + rp(b.rp) + ').';
      S.bank.saldo -= b.rp;
      S.bank.mutasi.unshift({ n: S.hari, ket: b.ket, jml: -b.rp });
      S.hariIni.pribadi = (S.hariIni.pribadi || 0) + b.rp;
    }
    kl.bahagia = Math.min(100, (kl.bahagia || 80) + b.naik);
    if (jenis === 'jajan') kl.jajanHari = S.hari;
    S.diri.stamina = batasS(S, S.diri.stamina + b.stam);
    return { ok: true, teks: 'Memberi ' + b.ket.toLowerCase() + ' ' + rp(b.rp) + '. ' + kl.nama + ' senang banget (+' + b.stam + ' stamina untukmu)!' };
  }
  /* biaya rumah tangga: menggantikan biaya makan keluarga; sudah mencakup makan suami, istri, & anak di rumah */
  function hargaRumahTangga(S, paketId) {
    var pk = (N.rumahTangga || []).filter(function (x) { return x.id === paketId; })[0];
    if (!pk) return 0;
    var jmlAnak = (S.keluarga || []).filter(function (kl) { return !adalahPasangan(kl); }).length;
    return pk.dasar + jmlAnak * pk.perAnak;
  }
  function beriRumahTangga(S, paketId) {
    var pk = (N.rumahTangga || []).filter(function (x) { return x.id === paketId; })[0];
    if (!pk) return 'Paket biaya rumah tangga tidak dikenal.';
    var h = hargaRumahTangga(S, paketId);
    if (!bayarTunai(S, h)) {
      if (S.bank.saldo < h) return 'Saldo dompet dan rekening tidak cukup untuk ' + pk.nama + ' (' + rp(h) + ').';
      S.bank.saldo -= h;
      S.bank.mutasi.unshift({ n: S.hari, ket: 'Biaya rumah tangga: ' + pk.nama, jml: -h });
      S.hariIni.pribadi = (S.hariIni.pribadi || 0) + h;
    }
    S.rumahTangga = S.rumahTangga || { aktifSampai: -1, paket: null };
    var mulai = Math.max(S.hari, (S.rumahTangga.aktifSampai || -1) + 1);
    S.rumahTangga.aktifSampai = mulai + pk.hari - 1;
    S.rumahTangga.paket = pk.id;
    (S.keluarga || []).forEach(function (kl) { kl.bahagia = Math.min(100, (kl.bahagia || 80) + 8); });
    return { ok: true, teks: 'Biaya rumah tangga (' + pk.nama + ') ' + rp(h) + ' dibayarkan. Makan sekeluarga di rumah gratis sampai ' + KAL.tgl(S.rumahTangga.aktifSampai).d + ' ' + N.namaBulan[KAL.tgl(S.rumahTangga.aktifSampai).m - 1] + '!' };
  }
  function makanDiRumah(S) {
    if (S.diri.posisi !== 'kos') return 'Pulang ke rumah/kos dulu untuk makan & minum gratis di rumah.';
    var rtAktifR = !!(S.rumahTangga && (S.rumahTangga.aktifSampai || -1) >= S.hari);
    S.diri.kenyang = 100;
    S.diri.minum = 100;
    S.diri.stamina = batasS(S, (S.diri.stamina || 0) + 10);
    S.diri.asamLambung = Math.max(0, (S.diri.asamLambung || 15) - 10);
    return { ok: true, menit: 20, teks: rtAktifR ? '🏠 Makan & minum masakan rumah bersama keluarga (Gratis · Kenyang 100%, Minum 100%).' : '🏠 Makan & minum di rumah (Gratis · Kenyang 100%, Minum 100%).' };
  }
  /* pendidikan kuliah & pekerjaan luar rumah (pasangan atau anggota keluarga usia >= 18; bisa dibayar suami, istri, atau patungan 50/50) */
  function bayarPendidikan(S, biaya, ket, sumber) {
    var ps = pasanganAktif(S), danaPs = ps ? ((ps.dompet || 0) + (ps.tabungan || 0)) : 0;
    if (sumber === 'istri') {
      if (!ps) return 'Belum punya pasangan.';
      if (danaPs < biaya) return 'Uang ' + ps.nama + ' (' + rp(danaPs) + ') tidak cukup untuk ' + ket + ' (' + rp(biaya) + ').';
      potongDanaPasangan(ps, biaya);
      return { ok: true, ketSumber: 'uang ' + ps.nama };
    }
    if (sumber === 'patungan') {
      if (!ps) return 'Belum punya pasangan untuk patungan.';
      var sep = Math.round(biaya / 2), sisaS = biaya - sep;
      if (danaPs < sep) return 'Uang ' + ps.nama + ' (' + rp(danaPs) + ') kurang untuk patungan (' + rp(sep) + ').';
      if (S.bank.saldo < sisaS && (S.uang.dompet || 0) < sisaS) return 'Uangmu tidak cukup untuk patungan (' + rp(sisaS) + ').';
      potongDanaPasangan(ps, sep);
      if (S.bank.saldo >= sisaS) { S.bank.saldo -= sisaS; S.bank.mutasi.unshift({ n: S.hari, ket: 'Patungan ' + ket, jml: -sisaS }); }
      else S.uang.dompet -= sisaS;
      S.hariIni.pribadi = (S.hariIni.pribadi || 0) + sisaS;
      return { ok: true, ketSumber: 'patungan 50/50' };
    }
    if (S.bank.saldo >= biaya) { S.bank.saldo -= biaya; S.bank.mutasi.unshift({ n: S.hari, ket: ket, jml: -biaya }); S.hariIni.pribadi = (S.hariIni.pribadi || 0) + biaya; return { ok: true, ketSumber: 'rekeningmu' }; }
    if ((S.uang.dompet || 0) >= biaya) { S.uang.dompet -= biaya; S.hariIni.pribadi = (S.hariIni.pribadi || 0) + biaya; return { ok: true, ketSumber: 'dompetmu' }; }
    return 'Saldo tidak cukup untuk ' + ket + ' (' + rp(biaya) + ').';
  }
  function daftarKuliahPasangan(S, id, jurusanId, sumber) {
    var kl = (S.keluarga || []).filter(function (x) { return x.id === id; })[0];
    if (!kl) return 'Anggota keluarga tidak ditemukan.';
    var usia = KAL.usia(S.hari, kl.tglLahir);
    if (!adalahPasangan(kl) && usia < 17) return kl.nama + ' masih ' + usia + ' tahun (minimal 17 tahun untuk kuliah).';
    var jr = (N.pendidikanPasangan || []).filter(function (x) { return x.id === jurusanId; })[0];
    if (!jr) return 'Jurusan kuliah tidak ditemukan.';
    kl.lulus = kl.lulus || [];
    if (kl.lulus.indexOf(jr.id) >= 0) return kl.nama + ' sudah lulus ' + jr.nama + '.';
    if (kl.kuliah) return kl.nama + ' sedang berkuliah di ' + kl.kuliah.nama + '.';
    var by = bayarPendidikan(S, jr.ukt, 'UKT Kuliah ' + kl.nama + ' (' + jr.nama + ')', sumber || 'suami');
    if (!by || !by.ok) return by;
    kl.kuliah = { id: jr.id, nama: jr.nama, gelar: jr.gelar, semester: 1, totalSemester: jr.semester, ukt: jr.ukt, tagihBerikut: S.hari + 180 };
    kl.bahagia = Math.min(100, (kl.bahagia || 80) + 15);
    return { ok: true, teks: kl.nama + ' resmi kuliah ' + jr.nama + '! UKT semester 1 ' + rp(jr.ukt) + ' lunas via ' + by.ketSumber + '.' };
  }
  function aturKerjaPasangan(S, id, kerjaId) {
    var kl = (S.keluarga || []).filter(function (x) { return x.id === id; })[0];
    if (!kl || !adalahPasangan(kl)) return 'Anggota keluarga bukan pasangan.';
    if (!kerjaId || kerjaId === 'berhenti') {
      if (kl.kontrakKerja && (S.hari || 0) < kl.kontrakKerja.selesaiHari) {
        return '⚖️ ' + kl.nama + ' terikat kontrak ' + kl.kontrakKerja.nama + ' (sisa ' + (kl.kontrakKerja.selesaiHari - (S.hari || 0)) + ' hr)! Tidak bisa berhenti sepihak tanpa membayar denda putus kontrak ' + rp(kl.kontrakKerja.dendaPutus || 45000000) + '.';
      }
      kl.kerja = null;
      return { ok: true, teks: kl.nama + ' berhenti bekerja di luar dan fokus di rumah.' };
    }
    var kj = (N.kerjaPasangan || []).filter(function (x) { return x.id === kerjaId; })[0];
    if (!kj) return 'Pekerjaan tidak ditemukan.';
    kl.lulus = kl.lulus || [];
    if (kj.butuh && kl.lulus.indexOf(kj.butuh) < 0) {
      var jrB = (N.pendidikanPasangan || []).filter(function (x) { return x.id === kj.butuh; })[0];
      return 'Profesi ' + kj.nama + ' membutuhkan lulusan ' + (jrB ? jrB.nama : kj.butuh) + ' terlebih dahulu.';
    }
    var kabPasK = kotaKeluarga(S, kl);
    var negPasK = (g.KK_LN && g.KK_LN.negaraKab) ? g.KK_LN.negaraKab(kabPasK) : 'id';
    var fGajiPas = (g.KK_LN && g.KK_LN.faktorGajiNegara) ? g.KK_LN.faktorGajiNegara(S, negPasK) : 1;
    var gajiPasReal = Math.max(500000, Math.round(kj.gaji * fGajiPas / 50000) * 50000);
    kl.kerja = { id: kj.id, nama: kj.nama, gaji: gajiPasReal, negara: negPasK, mulai: S.hari };
    kl.lokasi = 'rumah';
    var fmtGajiP = (g.KK_LN && g.KK_LN.formatDariRp) ? g.KK_LN.formatDariRp(S, gajiPasReal, { neg: negPasK }) : rp(gajiPasReal);
    return { ok: true, teks: kl.nama + ' mulai bekerja sebagai ' + kj.nama + ' (gaji ' + fmtGajiP + '/bulan, masuk rekening tiap ganti bulan).' };
  }
  /* pendidikan anak sesuai usia nyata: usia 4 PAUD/TK, usia 6 SD, usia 12 SMP, usia 15 SMA */
  function daftarSekolahAnak(S, id, sekolahId, sumber) {
    var kl = (S.keluarga || []).filter(function (x) { return x.id === id; })[0];
    if (!kl || adalahPasangan(kl)) return 'Pilih karakter anak/adik untuk didaftarkan sekolah.';
    var sk = (N.sekolahAnak || []).filter(function (x) { return x.id === sekolahId; })[0];
    if (!sk) return 'Jenjang sekolah tidak ditemukan.';
    var usia = KAL.usia(S.hari, kl.tglLahir);
    if (usia < sk.minUsia) return kl.nama + ' masih berusia ' + usia + ' tahun. Syarat minimal masuk ' + sk.nama + ' adalah ' + sk.minUsia + ' tahun.';
    if (kl.sekolah && kl.sekolah.id === sk.id) return kl.nama + ' sudah bersekolah di ' + sk.nama + '.';
    var ketS = 'rekeningmu';
    if (sk.pangkal > 0) {
      var by = bayarPendidikan(S, sk.pangkal, 'Daftar sekolah ' + kl.nama + ' (' + sk.nama + ')', sumber || 'suami');
      if (!by || !by.ok) return by;
      ketS = by.ketSumber;
    }
    kl.sekolah = { id: sk.id, nama: sk.nama, spp: sk.spp, sejak: S.hari };
    kl.bahagia = Math.min(100, (kl.bahagia || 80) + 12);
    return { ok: true, teks: kl.nama + ' resmi masuk ' + sk.nama + (sk.pangkal > 0 ? ' (via ' + ketS + ')' : '') + '!' + (sk.spp ? ' SPP bulanan ' + rp(sk.spp) + '.' : ' SPP gratis pemerintah.') };
  }
  /* apotek: beli obat, vitamin, kondom, pil KB, suntik KB, testpack, dokter */
  function itemApotek(id) { return (N.apotek || []).filter(function (x) { return x.id === id; })[0]; }
  function beliApotek(S, itemId, caraBayar, targetId) {
    var it = itemApotek(itemId); if (!it) return 'Produk apotek tidak ditemukan.';
    if (it.postinor) {
      if (!S.profil || S.profil.gender !== 'cewek') return 'Postinor-2 adalah pil kontrasepsi darurat khusus untuk karakter perempuan.';
      var hHPre = S.diri && S.diri.hamil;
      if (hHPre && (S.hari - hHPre.mulai) > 3) {
        return '⚠️ Kehamilan sudah lewat 72 jam (' + (S.hari - hHPre.mulai) + ' hari). Postinor-2 tidak efektif lagi untuk kehamilan yang sudah berkembang.';
      }
    }
    var by = bayarBelanja(S, it.harga, 'Apotek K-24: ' + it.nama, caraBayar || 'dompet');
    if (by !== true) return by;
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + it.harga;
    S.kesehatan = S.kesehatan || { obat: {}, kondom: 0, kbSampai: -1 };
    if (it.stokKb === 'kondom') {
      S.kesehatan.kondom = (S.kesehatan.kondom || 0) + (it.isi || 3);
      if (it.gerigi) S.kesehatan.kondomGerigi = (S.kesehatan.kondomGerigi || 0) + (it.isi || 3);
      return { ok: true, teks: 'Beli ' + it.nama + ' (+' + (it.isi || 3) + ' pengaman' + (it.gerigi ? ' bergerigi' : '') + '). Total stok kondom: ' + S.kesehatan.kondom + '.' };
    }
    if (it.arvHari) {
      S.kesehatan.arvSampai = Math.max(S.hari, S.kesehatan.arvSampai || -1) + it.arvHari;
      S.diri.kesehatan = Math.min(100, (S.diri.kesehatan || 70) + 20);
      return { ok: true, teks: 'Terapi ARV aktif 30 hari! Kondisi kesehatan & imun tubuh terjaga stabil.' };
    }
    if (it.kbHari) {
      S.kesehatan.kbSampai = Math.max(S.hari, S.kesehatan.kbSampai || -1) + it.kbHari;
      return { ok: true, teks: it.nama + ' aktif! Perlindungan kontrasepsi aman selama ' + it.kbHari + ' hari.' };
    }
    if (it.postinor) {
      if (!S.profil || S.profil.gender !== 'cewek') return 'Postinor-2 adalah pil kontrasepsi darurat khusus untuk karakter perempuan.';
      var hH = S.diri && S.diri.hamil;
      var selHari = S.diri && S.diri.hbTanpaPengamanHari != null ? (S.hari - S.diri.hbTanpaPengamanHari) : 99;
      if (hH && (S.hari - hH.mulai) > 3) {
        return '⚠️ Kehamilan sudah lewat 72 jam (' + (S.hari - hH.mulai) + ' hari). Postinor-2 tidak efektif lagi untuk kehamilan yang sudah berkembang.';
      }
      if (selHari > 3 && !hH) {
        return { ok: true, teks: '💊 Postinor-2 diminum sebagai pencegahan (efektif maksimal dalam 72 jam / 3 hari setelah HB tanpa pengaman).' };
      }
      var ef = selHari <= 0 ? 0.95 : selHari === 1 ? 0.88 : 0.78;
      S.diri.hbTanpaPengamanHari = null;
      if (hH && Math.random() < ef) {
        S.diri.hamil = null;
        S.diri.stamina = batasS(S, (S.diri.stamina || 60) - 8);
        return { ok: true, teks: '💊 Postinor-2 diminum tepat waktu! Pembuahan dini berhasil dicegah (sedikit mual ringan, stamina -8%).' };
      }
      return { ok: true, teks: '💊 Postinor-2 sudah diminum dalam masa 72 jam. Pantau kondisi tubuhmu beberapa minggu ke depan.' };
    }
    if (it.cekHamil) {
      var p = pasanganAktif(S);
      var hObj = (p && p.hamil) || S.diri.hamil;
      if (hObj) {
        hObj.terdeteksi = true;
        var mgg = Math.max(1, Math.floor((S.hari - hObj.mulai) / 7));
        return { ok: true, teks: 'Hasil Test Pack: POSITIF (2 garis merah)! Usia kehamilan sekitar ' + mgg + ' minggu. Selamat!' };
      }
      return { ok: true, teks: 'Hasil Test Pack: Negatif (1 garis). Belum ada tanda kehamilan.' };
    }
    if (it.vitaminHamil) {
      S.kesehatan.vitaminHamilSampai = Math.max(S.hari, S.kesehatan.vitaminHamilSampai || -1) + 1;
      var sisaFol = Math.max(0, (it.butir || 30) - 1);
      if (sisaFol > 0) S.kesehatan.obat[it.id] = (S.kesehatan.obat[it.id] || 0) + sisaFol;
      return { ok: true, teks: '💊 ' + it.nama + ' (+30 kapsul) diminum 1 kapsul, sisa ' + (S.kesehatan.obat[it.id] || 0) + ' kapsul tersimpan di Kotak P3K!' };
    }
    if (it.sembuhSemua) {
      return pakaiObat(S, it.id, targetId || 'pemain', true, true);
    }
    var jmlButir = it.butir || 1;
    var satuanObat = it.satuan || 'tablet';
    if (it.kebalHari) {
      /* Enervon-C / Imboost 1 strip isi 10 tablet: otomatis minum 1 tablet sekarang, sisa 9 tablet masuk Kotak P3K! */
      S.diri.kebalSampai = Math.max(S.hari, S.diri.kebalSampai || -1) + it.kebalHari;
      S.diri.stamina = batasS(S, S.diri.stamina + (it.stamina || 20));
      S.diri.imun = Math.min(100, (S.diri.imun == null ? 75 : S.diri.imun) + 12);
      var sisaStrip = Math.max(0, jmlButir - 1);
      if (sisaStrip > 0) S.kesehatan.obat[it.id] = (S.kesehatan.obat[it.id] || 0) + sisaStrip;
      return { ok: true, teks: '💊 Beli 1 strip ' + it.nama + ' (' + jmlButir + ' ' + satuanObat + ') & minum 1 ' + satuanObat + '! Stamina +' + (it.stamina || 20) + ', kebal sakit ' + it.kebalHari + ' hari (Sisa ' + (S.kesehatan.obat[it.id] || 0) + ' ' + satuanObat + ' tersimpan di Kotak P3K).' };
    }
    /* P87 (Fix #3): Beli 1 strip/kotak menambah sejumlah butir/sachet asli (misal Sanmol +10 tablet) ke Kotak P3K */
    S.kesehatan.obat[it.id] = (S.kesehatan.obat[it.id] || 0) + jmlButir;
    return { ok: true, teks: '💊 ' + it.nama + ' (+' + jmlButir + ' ' + satuanObat + ') masuk ke Kotak P3K (Total stok: ' + S.kesehatan.obat[it.id] + ' ' + satuanObat + '). Bisa diminum bertahap per ' + satuanObat + ' saat sakit tanpa harus beli lagi!' };
  }
  function pastikanDosisSakit(objSakit) {
    if (!objSakit) return;
    if (typeof objSakit.dosisButuh !== 'number' || objSakit.dosisButuh <= 0) {
      objSakit.dosisButuh = objSakit.berat ? 7 : (objSakit.keparahan === 'agak_parah' ? 7 : (objSakit.keparahan === 'sedang' ? 3 : 1));
    }
    if (typeof objSakit.dosisSisa !== 'number' || objSakit.dosisSisa <= 0) {
      objSakit.dosisSisa = objSakit.dosisButuh;
    }
  }
  function pakaiObat(S, itemId, targetId, langsungDokter, modePenuh) {
    var it = itemApotek(itemId); if (!it) return 'Obat tidak ditemukan.';
    S.kesehatan = S.kesehatan || { obat: {}, kondom: 0, kbSampai: -1 };
    if (!langsungDokter && !(S.kesehatan.obat[itemId] > 0)) return 'Stok ' + it.nama + ' di Kotak P3K habis (0). Beli dulu 1 strip/kotak di Apotek.';
    var satuanObat = it.satuan || 'tablet';
    /* Jika minum vitamin dari stok P3K */
    if (!langsungDokter && (it.kebalHari || it.vitaminHamil)) {
      S.kesehatan.obat[itemId] = Math.max(0, (S.kesehatan.obat[itemId] || 0) - 1);
      if (it.vitaminHamil) {
        S.kesehatan.vitaminHamilSampai = Math.max(S.hari, S.kesehatan.vitaminHamilSampai || -1) + 1;
        S.diri.kesehatan = batas((S.diri.kesehatan == null ? 80 : S.diri.kesehatan) + 5);
        return { ok: true, teks: '💊 Minum 1 ' + satuanObat + ' ' + it.nama + ' dari P3K! Kesehatan ibu & janin terjaga (Sisa di P3K: ' + S.kesehatan.obat[itemId] + ' ' + satuanObat + ').' };
      }
      S.diri.kebalSampai = Math.max(S.hari, S.diri.kebalSampai || -1) + it.kebalHari;
      S.diri.stamina = batasS(S, S.diri.stamina + (it.stamina || 20));
      S.diri.kesehatan = batas((S.diri.kesehatan == null ? 80 : S.diri.kesehatan) + 6);
      S.diri.imun = Math.min(100, (S.diri.imun == null ? 75 : S.diri.imun) + 10);
      return { ok: true, teks: '💊 Minum 1 ' + satuanObat + ' ' + it.nama + ' dari P3K! Stamina +' + (it.stamina || 20) + ', Kesehatan +6% & kebal sakit ' + it.kebalHari + ' hari (Sisa di P3K: ' + S.kesehatan.obat[itemId] + ' ' + satuanObat + ').' };
    }
    var namaTarget = 'Kamu', objSakit = null, sembuhkan = null;
    if (!targetId || targetId === 'pemain') {
      objSakit = S.diri.sakit;
      sembuhkan = function () { S.diri.sakit = null; S.diri.stamina = batasS(S, S.diri.stamina + 25); S.diri.kesehatan = batas((S.diri.kesehatan == null ? 80 : S.diri.kesehatan) + 12); };
    } else if (String(targetId).indexOf('staf:') === 0) {
      var sid = String(targetId).slice(5);
      var ks = (S.staf || []).filter(function (x) { return x.id === sid; })[0];
      if (!ks) return 'Karyawan tidak ditemukan.';
      namaTarget = ks.nama;
      if (S.hari < ks.sakitSampai) objSakit = { id: 'demam', nama: 'Sakit / kecapekan', berat: false, dosisButuh: 2, dosisSisa: 2 };
      sembuhkan = function () { ks.sakitSampai = 0; ks.tenaga = 95; ks.setia = Math.min(100, ks.setia + 8); };
    } else {
      var kl = (S.keluarga || []).filter(function (x) { return x.id === targetId; })[0];
      if (!kl) return 'Anggota keluarga tidak ditemukan.';
      namaTarget = kl.nama;
      objSakit = kl.sakit;
      sembuhkan = function () { kl.sakit = null; kl.bahagia = Math.min(100, (kl.bahagia || 80) + 12); };
    }
    if (!objSakit) return namaTarget + ' saat ini sehat, tidak perlu minum obat. Stok obat tetap utuh di Kotak P3K.';
    pastikanDosisSakit(objSakit);
    if (!it.sembuhSemua && objSakit.berat && objSakit.id !== 'demam' && objSakit.id !== 'flu' && objSakit.id !== 'masukangin' && objSakit.id !== 'maag') {
      return objSakit.nama + ' tergolong sakit berat! Butuh Berobat ke Klinik / Dokter Umum (atau minum bertahap ' + objSakit.dosisSisa + ' dosis jika obat cocok).';
    }
    if (!it.sembuhSemua && it.sembuh && it.sembuh.indexOf(objSakit.id) < 0) return it.nama + ' kurang cocok untuk ' + objSakit.nama + '. Cek keterangan obat yang sesuai.';
    if (langsungDokter || it.sembuhSemua) {
      sembuhkan();
      return { ok: true, sembuhTotal: true, teks: '🩺 ' + namaTarget + ' selesai diperiksa dokter & sembuh total dari ' + objSakit.nama + '!' };
    }
    var stokTersedia = S.kesehatan.obat[itemId] || 0;
    var butirDiminum = modePenuh ? Math.min(stokTersedia, objSakit.dosisSisa) : 1;
    S.kesehatan.obat[itemId] = Math.max(0, stokTersedia - butirDiminum);
    objSakit.dosisSisa = Math.max(0, objSakit.dosisSisa - butirDiminum);
    objSakit.dosisTerpakai = (objSakit.dosisTerpakai || 0) + butirDiminum;
    if (!targetId || targetId === 'pemain') {
      S.diri.stamina = batasS(S, (S.diri.stamina || 40) + butirDiminum * 6);
      S.diri.kesehatan = batas((S.diri.kesehatan == null ? 75 : S.diri.kesehatan) + butirDiminum * 4);
      if (itemId === 'promag') S.diri.asamLambung = Math.max(0, (S.diri.asamLambung || 30) - butirDiminum * 18);
    }
    if (objSakit.dosisSisa <= 0) {
      var nmSakit = objSakit.nama;
      sembuhkan();
      return {
        ok: true, sembuhTotal: true, butirDiminum: butirDiminum, sisaStok: S.kesehatan.obat[itemId],
        teks: '💊 ' + namaTarget + ' minum ' + butirDiminum + ' ' + satuanObat + ' ' + it.nama + ' dan SEMBUH TOTAL dari ' + nmSakit + '! (Masih sisa ' + S.kesehatan.obat[itemId] + ' ' + satuanObat + ' di Kotak P3K untuk sakit berikutnya).'
      };
    }
    return {
      ok: true, sembuhTotal: false, butirDiminum: butirDiminum, dosisSisa: objSakit.dosisSisa, sisaStok: S.kesehatan.obat[itemId],
      teks: '💊 ' + namaTarget + ' minum ' + butirDiminum + ' ' + satuanObat + ' ' + it.nama + ' · Tahap penyembuhan membaik! Butuh ' + objSakit.dosisSisa + ' ' + satuanObat + ' lagi agar sembuh total (Sisa stok P3K: ' + S.kesehatan.obat[itemId] + ' ' + satuanObat + ').'
    };
  }
  /* HB (Hubungan Suami-Istri / Poligami / Selingkuh dengan Adik Ipar atau Karyawan / Jajan Nakal PSK)
     - Peluang hamil tanpa kontrasepsi: 65% (0.65)
     - HB dengan pasangan sah: Stamina 100%, Kesehatan 100%, Bahagia 100%, HB bar 0%, Rasa bersalah 0
     - HB dengan PSK (jajan nakal): Bahagia 100%, muncul Rasa Bersalah, Kesehatan menurun;
       Risiko HIV: jika kesehatan < 50% -> 89% tanpa kondom, 30% dengan kondom; jika kesehatan >= 50% -> 1,3% (0.013) dengan kondom, 18% tanpa kondom
     - Selingkuh (dengan adik ipar / karyawan / PSK saat punya pasangan sah) berisiko ketahuan & memicu Perceraian! */
  /* P86 (Fix #7): Cek apakah ketahuan ciuman/HB dengan pacar atau suami/istri dari teman/sahabat pemain */
  function cekPengkhianatanTeman(S, target, jenisAksi) {
    if (!S || !target || !target.pacarId || !S.teman) return null;
    var pemilik = S.teman.filter(function (t) { return t.id === target.pacarId; })[0];
    if (!pemilik) return null;
    /* Peluang ketahuan tinggi (55% ciuman, 75% HB) */
    var peluang = jenisAksi === 'hb' ? 0.75 : 0.55;
    if (Math.random() > peluang) return null;
    pemilik.hubungan = 0;
    pemilik.perasaan = 0;
    /* Kehendak sistem (takdir sifat NPC): ~50% permanen tidak bisa memaafkan (terkunci 0%), ~50% masih bisa diluluhkan */
    var permanenTolak = Math.random() < 0.52;
    pemilik.khianat = {
      hari: S.hari || 0,
      targetNama: target.nama,
      jenis: jenisAksi,
      terkunciNol: permanenTolak,
      cobaMaaf: 0
    };
    if (S.eko) S.eko.reputasi = Math.max(10, (S.eko.reputasi || 68) - 8);
    return '💥 KETAHUAN! ' + pemilik.nama + ' mengetahui kamu ' + (jenisAksi === 'hb' ? 'HB' : 'ciuman') + ' dengan pasangannya (' + target.nama + ')! Hubungan dengan ' + pemilik.nama + ' hancur menjadi 0%!';
  }

  /* P86 (Fix #9): Opsi Aborsi khusus karakter cewek hamil — berisiko kesehatan berat, nyeri intim jangka panjang, hingga kematian */
  function aborsiKehamilan(S) {
    if (!S || !S.profil || S.profil.gender !== 'cewek') return 'Fitur ini hanya berlaku untuk karakter perempuan yang sedang hamil.';
    if (!S.diri || !S.diri.hamil) return 'Kamu saat ini tidak sedang hamil.';
    var usiaMgg = Math.max(1, Math.floor((S.hari - S.diri.hamil.mulai) / 7));
    var biaya = usiaMgg >= 12 ? 4500000 : 2500000;
    var by = g.KK_UANG.bayarPilihan(S, biaya, 'Tindakan Medis Aborsi (Usia ' + usiaMgg + ' mgg)', S._metodeBayar || 'bank');
    if (by !== true) return by;
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + biaya;
    S.diri.hamil = null;
    /* Risiko berat sesuai usia kehamilan & kesehatan tubuh */
    var turunSehat = Math.min(68, 35 + Math.floor(usiaMgg * 1.6) + Math.floor(Math.random() * 14));
    var hariNyeri = 14 + Math.floor(Math.random() * 17) + (usiaMgg >= 14 ? 10 : 0);
    S.diri.kesehatan = Math.max(0, Math.round((S.diri.kesehatan == null ? 80 : S.diri.kesehatan) - turunSehat));
    S.diri.stamina = Math.max(5, Math.round((S.diri.stamina || 50) - 45));
    S.diri.rasaBersalah = Math.min(100, (S.diri.rasaBersalah || 0) + 42);
    S.diri.cederaIntimSampai = (S.hari || 0) + hariNyeri;
    S.diri.hb = 0;
    if (g.KK_HIDUP && g.KK_HIDUP.ubahStres) g.KK_HIDUP.ubahStres(S, 38);
    /* Risiko komplikasi fatal / kematian bila kesehatan anjlok parah atau kehamilan sudah besar */
    var peluangFatal = usiaMgg >= 16 ? 0.35 : (S.diri.kesehatan <= 12 ? 0.45 : 0.08);
    if (S.diri.kesehatan <= 0 || Math.random() < peluangFatal) {
      S.diri.kesehatan = 0;
      S.diri.memicuMeninggal = 'Komplikasi pendarahan berat akibat tindakan aborsi berisiko tinggi';
      return { ok: true, fatal: true, teks: '🚨 KOMPLIKASI BERAT! Terjadi pendarahan hebat saat tindakan aborsi (kesehatan 0%). Kondisi nyawa kritis!' };
    }
    S.diri.sakit = { id: 'infeksi_pasca', nama: 'Pemulihan & Nyeri Pasca Aborsi', berat: true, sampai: (S.hari || 0) + 7 };
    return {
      ok: true, fatal: false,
      teks: '⚠️ Tindakan aborsi selesai (' + rp(biaya) + '). Kesehatan anjlok −' + turunSehat + '% (kini ' + S.diri.kesehatan + '%), tubuh sangat lemah & nyeri — kamu TIDAK BISA HB selama ' + hariNyeri + ' hari ke depan. Wajib istirahat & berobat!'
    };
  }

  /* P86 + P88: Sistem Kecantikan, Barbershop, Skincare, Kosmetik, Klinik & Rambut Dinamis */
  var KATALOG_KECANTIKAN = [
    /* Rambut & Salon / Barbershop */
    { id: 'potong_rambut', kat: 'salon', unisex: true, nama: 'Potong & Styling Gaya Rambut Baru', harga: 95000, cantik: 9, mulus: 3, manis: 10, seksi: 6, ubahRambut: true, ket: 'Ubah gaya rambut & pangkas ujung rambut (reset tumbuh 0 cm)' },
    { id: 'barber_rapih', kat: 'barber', unisex: true, nama: 'Barbershop: Pangkas Rapi + Cuci + Pijat', harga: 45000, cantik: 5, mulus: 2, manis: 5, seksi: 3, ubahRambut: true, ket: 'Potong rapi presisi + keramas segar & pijat bahu' },
    { id: 'cat_rambut', kat: 'salon', unisex: true, nama: 'Pewarnaan / Balayage / Highlight Rambut', harga: 420000, cantik: 12, mulus: 4, manis: 10, seksi: 11, ubahWarnaRambut: true, ket: 'Ganti warna rambut baru langsung terlihat di avatar' },
    { id: 'cuci_blow', kat: 'salon', nama: 'Salon: Cuci Blow Variasi & Catok Sutra', harga: 75000, cantik: 6, mulus: 2, manis: 8, seksi: 6, ket: 'Rambut bervolume rapi seharian anti kusut' },
    { id: 'creambath', kat: 'salon', unisex: true, nama: 'Creambath & Hair Spa Keratin', harga: 135000, cantik: 8, mulus: 5, manis: 9, seksi: 7, ket: 'Rambut berkilau, wangi, & anti lepek helm' },
    { id: 'hair_tonic', kat: 'salon', unisex: true, nama: 'Hair Mask & Vitamin Tonic Anti-Rontok', harga: 110000, cantik: 6, mulus: 4, manis: 6, seksi: 5, ket: 'Nutrisi akar rambut agar tebal sehat & lembut' },
    { id: 'smoothing_keratin', kat: 'salon', nama: 'Salon: Smoothing Keratin Permanen', harga: 550000, cantik: 14, mulus: 6, manis: 12, seksi: 10, ket: 'Rambut lurus halus jatuh mempesona berminggu-minggu' },
    { id: 'pomade_groom', kat: 'barber', unisex: true, nama: 'Barbershop: Styling Pomade & Perawatan Wajah Pria', harga: 65000, cantik: 4, mulus: 4, manis: 3, seksi: 4, ket: 'Tampil klimis, wangi maskulin & rapi seharian' },
    { id: 'body_spa', kat: 'salon', unisex: true, nama: 'Body Spa, Lulur Tradisional & Aromaterapi', harga: 260000, cantik: 8, mulus: 14, manis: 7, seksi: 12, ket: 'Kulit tubuh makin mulus, wangi & stres turun' },
    { id: 'mani_pedi', kat: 'salon', nama: 'Salon: Manicure, Pedicure & Nail Art Gel', harga: 185000, cantik: 7, mulus: 6, manis: 9, seksi: 8, ket: 'Kuku tangan & kaki terawat bersih berkilau' },
    /* Skincare */
    { id: 'fw_wardah', kat: 'skincare', unisex: true, nama: 'Facial Wash & Toner Wardah / Somethinc', harga: 55000, cantik: 4, mulus: 6, manis: 3, seksi: 1, ket: 'Bersihkan debu jalanan & cegah jerawat harian' },
    { id: 'micellar_balm', kat: 'skincare', nama: 'Micellar Water & Cleansing Balm Garnier', harga: 62000, cantik: 4, mulus: 7, manis: 3, seksi: 1, ket: 'Angkat sisa polusi & makeup hingga ke pori' },
    { id: 'hydrating_toner', kat: 'skincare', unisex: true, nama: 'Hydrating Toner & Essence Hada Labo', harga: 98000, cantik: 5, mulus: 8, manis: 4, seksi: 2, ket: 'Kunci kelembapan kulit agar kenyal & segar' },
    { id: 'sunscreen50', kat: 'skincare', unisex: true, nama: 'Sunscreen SPF 50+ PA++++ Azarine / Biore', harga: 85000, cantik: 5, mulus: 8, manis: 3, seksi: 2, ket: 'Lindungi kulit dari terik matahari saat di jalan' },
    { id: 'serum_vitc', kat: 'skincare', unisex: true, nama: 'Serum Niacinamide & Vitamin C Glowing', harga: 155000, cantik: 8, mulus: 10, manis: 5, seksi: 3, ket: 'Cerahkan kulit kusam & bikin wajah glowing' },
    { id: 'serum_retinol', kat: 'skincare', nama: 'Serum Retinol & Peptide Night Repair', harga: 195000, cantik: 9, mulus: 12, manis: 5, seksi: 4, ket: 'Haluskan tekstur kulit & samarkan noda hitam' },
    { id: 'sheet_mask', kat: 'skincare', unisex: true, nama: 'Paket Sheet Mask Collagen & Ceramide (5 pcs)', harga: 70000, cantik: 5, mulus: 7, manis: 5, seksi: 2, ket: 'Relaksasi wajah instan sebelum tidur malam' },
    { id: 'lotion_body', kat: 'skincare', nama: 'Body Lotion & Scrub Scarlett / Vaseline', harga: 75000, cantik: 4, mulus: 9, manis: 4, seksi: 6, ket: 'Kulit tubuh halus, cerah, wangi & lembut' },
    { id: 'skincare_kr', kat: 'skincare', nama: 'Paket Skincare Korea Premium (Laneige/SK-II)', harga: 780000, cantik: 16, mulus: 18, manis: 10, seksi: 8, ket: 'Perawatan kulit intensif kelas atas' },
    /* Kosmetik Khusus Cewek */
    { id: 'lip_serum', kat: 'kosmetik', nama: 'Lip Balm & Peony Lip Serum Glossy', harga: 68000, cantik: 5, mulus: 3, manis: 8, seksi: 5, ket: 'Bibir lembap merona alami tanpa pecah-pecah' },
    { id: 'makeup_set', kat: 'kosmetik', nama: 'Set Makeup Daily (Cushion, Lip Tint, Blush)', harga: 245000, cantik: 11, mulus: 5, manis: 12, seksi: 7, ket: 'Tampil segar & mempesona setiap keluar rumah' },
    { id: 'eyeliner_mascara', kat: 'kosmetik', nama: 'Eyeliner Waterproof & Mascara Lentik', harga: 145000, cantik: 8, mulus: 2, manis: 9, seksi: 7, ket: 'Tatapan mata lebih tajam, lentik & ekspresif' },
    { id: 'eyeshadow_pal', kat: 'kosmetik', nama: 'Eyeshadow Palette Natural Nude & Shimmer', harga: 189000, cantik: 9, mulus: 3, manis: 10, seksi: 8, ket: 'Riasan mata hangat menawan untuk hangout' },
    /* Klinik Estetika */
    { id: 'facial_klinik', kat: 'klinik', unisex: true, nama: 'Klinik Kecantikan: Facial Detox & Peeling', harga: 350000, cantik: 12, mulus: 15, manis: 8, seksi: 5, ket: 'Angkat komedo & sel kulit mati secara profesional' },
    { id: 'infus_whitening', kat: 'klinik', nama: 'Klinik Estetika: Infus Booster Vit C & Kolagen', harga: 650000, cantik: 14, mulus: 17, manis: 10, seksi: 9, ket: 'Cerahkan rona kulit seluruh tubuh secara merata' },
    { id: 'laser_glow', kat: 'klinik', nama: 'Klinik Estetika: Treatment Laser Pico Glowing', harga: 1250000, cantik: 20, mulus: 22, manis: 14, seksi: 12, ket: 'Perawatan estetika premium bikin kulit sebening kaca' }
  ];
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) window.KK_SEJARAH.daftar(KATALOG_KECANTIKAN, ['harga'], 'harga'); /* P196: harga ikut tahun game */
  function siapkanKecantikan(S) {
    if (!S) return { cantik: 65, mulus: 65, manis: 68, seksi: 60, terakhirHari: 0 };
    if (!S.kecantikan) S.kecantikan = { cantik: 65, mulus: 65, manis: 68, seksi: 60, terakhirHari: S.hari || 0 };
    return S.kecantikan;
  }
  function skorKecantikan(S) {
    if (!S || !S.profil || S.profil.gender !== 'cewek') return 0;
    var k = siapkanKecantikan(S);
    return Math.round(((k.cantik || 60) + (k.mulus || 60) + (k.manis || 60) + (k.seksi || 55)) / 4);
  }
  function skorPenampilan(S) {
    if (!S) return 60;
    var k = siapkanKecantikan(S);
    var base = Math.round(((k.cantik || 62) + (k.mulus || 62) + (k.manis || 62) + (k.seksi || 58)) / 4);
    var efR = efekRumah(S);
    var bonusKar = Math.min(12, Math.round((efR.bonusKarisma || 0) * 0.45));
    var rapih = (S.diri && S.diri.kebersihan != null && S.diri.kebersihan < 40) ? -12 : 0;
    return Math.max(25, Math.min(100, base + bonusKar + rapih));
  }
  function skorKecantikanIstri(S, kl) {
    if (!kl) return 65;
    if (typeof kl.kecantikan === 'number' && kl.kecantikan > 0) return Math.max(30, Math.min(100, Math.round(kl.kecantikan)));
    var nm = String(kl.nama || 'a');
    var h = 0; for (var i = 0; i < nm.length; i++) h = (h * 31 + nm.charCodeAt(i)) >>> 0;
    var base = 66 + (h % 25); /* Istri default menarik (66-90), tetap bisa dirawat/naik */
    kl.kecantikan = base;
    return base;
  }
  function rawatKecantikan(S, itemId, opsiStyle) {
    var isCewek = !!(S && S.profil && S.profil.gender === 'cewek');
    var reqId = itemId === 'salon_potong' ? 'potong_rambut' : itemId === 'salon_cat' ? 'cat_rambut' : itemId;
    var it = KATALOG_KECANTIKAN.filter(function (x) { return x.id === reqId; })[0];
    if (!it) return 'Layanan / produk kecantikan tidak ditemukan.';
    if (!isCewek && !it.unisex && !it.ubahRambut && !it.ubahWarnaRambut && it.kat !== 'klinik' && it.kat !== 'skincare') return 'Menu perawatan khusus ini membutuhkan klinik/skincare unisex atau barber.';
    var hargaPakai = (!isCewek && it.ubahRambut) ? 45000 : (!isCewek && it.ubahWarnaRambut ? 220000 : it.harga);
    var by = g.KK_UANG.bayarPilihan(S, hargaPakai, 'Salon/Barbershop: ' + it.nama, S._metodeBayar || 'dompet');
    if (by !== true && !S._metodeBayar) by = g.KK_UANG.bayarPilihan(S, hargaPakai, 'Salon/Barbershop: ' + it.nama, 'bank');
    if (by !== true) return by;
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + hargaPakai;
    var k = siapkanKecantikan(S);
    if (isCewek || it.unisex || it.kat === 'klinik' || it.kat === 'skincare' || it.kat === 'barber' || it.ubahRambut || it.ubahWarnaRambut) {
      var multC = isCewek ? 1 : 0.75;
      k.cantik = Math.min(100, (k.cantik || 62) + Math.round((it.cantik || 4) * multC));
      k.mulus = Math.min(100, (k.mulus || 62) + Math.round((it.mulus || 4) * multC));
      k.manis = Math.min(100, (k.manis || 62) + Math.round((it.manis || 3) * multC));
      k.seksi = Math.min(100, (k.seksi || 58) + Math.round((it.seksi || 2) * multC));
      k.terakhirHari = S.hari || 0;
      if (it.id === 'sunscreen50') k.sunscreenHari = S.hari || 0;
    }
    if ((it.kat === 'salon' || it.kat === 'barber') && g.KK_HIDUP && g.KK_HIDUP.ubahStres) g.KK_HIDUP.ubahStres(S, -12);
    var extraTeks = '';
    if (it.ubahRambut && opsiStyle) {
      S.profil = S.profil || {};
      S.profil.tampilan = S.profil.tampilan || {};
      S.profil.tampilan.rambut = opsiStyle;
      if (S.tampilan) S.tampilan.rambut = opsiStyle;
      S.rambutPotongHari = S.hari || 0;
      S.rambutTumbuhCm = 0;
      extraTeks = ' Gaya rambut baru (' + opsiStyle + ') diterapkan & panjang tambahan di-reset (tumbuh alami ~1,5 cm/bulan)!';
    }
    if (it.ubahWarnaRambut && opsiStyle) {
      S.profil = S.profil || {};
      S.profil.tampilan = S.profil.tampilan || {};
      S.profil.tampilan.warnaRambut = opsiStyle;
      if (S.tampilan) S.tampilan.warnaRambut = opsiStyle;
      var edWr = (g.KK_KARAKTER_ED && g.KK_KARAKTER_ED.WARNA_RAMBUT) || [];
      var wrObj = (N.karakterOpsi && N.karakterOpsi.warnaRambut || []).concat(edWr).filter(function (w) { return w.id === opsiStyle; })[0];
      if (wrObj) { S.profil.tampilan.rambutHex = wrObj.hex; if (S.tampilan) S.tampilan.rambutHex = wrObj.hex; }
      extraTeks = ' Warna rambut baru langsung terlihat di avatar!';
    }
    return {
      ok: true,
      jenisAnim: (it.ubahRambut || it.ubahWarnaRambut || it.kat === 'salon' || it.kat === 'barber') ? 'salon' : null,
      skor: skorKecantikan(S),
      teks: (isCewek ? '💅 ' : '💈 ') + it.nama + ' selesai (' + rp(hargaPakai) + ')!' + (isCewek ? (' Skor Pesona kini ' + skorKecantikan(S) + '/100.') : '') + extraTeks
    };
  }

  /* Berobat ke dokter saat kesehatan rendah atau sedang sakit */
  function berobatDokter(S, caraBayar) {
    if (!S || !S.diri) return 'Data karakter belum siap.';
    var kesNow = Math.round(S.diri.kesehatan == null ? 100 : S.diri.kesehatan);
    if (!S.diri.sakit && kesNow >= 70) return 'Kondisi kesehatanmu masih cukup (' + kesNow + '%), belum perlu berobat ke dokter.';
    var bpK = S.kesehatan && S.kesehatan.bpjs, bpjsAktif = !!((bpK && bpK.kelas > 0 && bpK.aktif) || (S.bpjs && S.bpjs.kelas > 0 && (S.bpjs.tunggakan || 0) <= 0)); /* P215: kartu BPJS di S.kesehatan.bpjs */
    var biaya = bpjsAktif ? 35000 : 120000;
    var by = bayarBelanja(S, biaya, 'Berobat ke Dokter / Klinik' + (bpjsAktif ? ' (BPJS)' : ''), caraBayar || 'dompet');
    if (by !== true) {
      by = bayarBelanja(S, biaya, 'Berobat ke Dokter / Klinik', 'bank');
    }
    var utangKlinik = false;
    if (by !== true) {
      S.rs = S.rs || { tunggakan: 0 };
      S.rs.tunggakan = (S.rs.tunggakan || 0) + biaya;
      utangKlinik = true;
    } else {
      S.hariIni.pribadi = (S.hariIni.pribadi || 0) + biaya;
    }
    var sakitLama = S.diri.sakit ? S.diri.sakit.nama : null;
    S.diri.sakit = null;
    S.diri.sakitPms = null;
    S.diri.kesehatan = Math.max(96, Math.min(100, kesNow + 55));
    S.diri.stamina = batasS(S, (S.diri.stamina || 50) + 25);
    S.kesehatan = S.kesehatan || { obat: {}, kondom: 0, kbSampai: -1 };
    S.kesehatan.obat = S.kesehatan.obat || {};
    S.kesehatan.obat.enervon = (S.kesehatan.obat.enervon || 0) + 2;
    return {
      ok: true,
      menit: 45,
      teks: '🩺 Selesai berobat ke Dokter' + (sakitLama ? (' (' + sakitLama + ' sembuh total)') : '') + '! Kesehatan pulih menjadi ' + Math.round(S.diri.kesehatan) + '%, Stamina +25%, & dapat resep +2 tablet Enervon-C ke Kotak P3K' + (utangKlinik ? ' (Biaya ' + rp(biaya) + ' masuk tagihan RS).' : ' (' + rp(biaya) + ').')
    };
  }
  function lakukanHb(S, pakaiKondom, targetKode, lokasiObj, modeDurasi, targetKode2) {
    if (g.KK_KAPAL && g.KK_KAPAL.sedangBertugas && g.KK_KAPAL.sedangBertugas(S)) return '⚓ Kamu sedang bertugas di kapal (boarding/berlayar) — tidak bisa HB. Tunggu sandar & ketemu muka dulu.'; /* P304 */
    S.kesehatan = S.kesehatan || { obat: {}, kondom: 0, kondomGerigi: 0, kbSampai: -1 };
    if (S.diri && S.diri.cederaIntimSampai != null && S.hari <= S.diri.cederaIntimSampai) {
      var sisaHr = S.diri.cederaIntimSampai - S.hari + 1;
      return '⚠️ Kondisi tubuh masih nyeri & dalam pemulihan medis pasca aborsi. Belum bisa HB selama ' + sisaHr + ' hari lagi.';
    }
    /* P282 + P316: Jika pasangan sedang LDR di KOTA BERBEDA, tidak bisa HB instan!
       Tapi jika pemain SUDAH PULANG ke kota domisili pasangan (satu kota & tidak sedang menyusul), langsung bisa HB tanpa harus matikan tombol LDR dulu! */
    if (targetKode && String(targetKode).indexOf('teman:') !== 0 && targetKode !== 'psk' && String(targetKode).indexOf('staf:') !== 0 && String(targetKode).indexOf('krukapal:') !== 0) {
      var pasCekLdr = (S.keluarga || []).filter(function (k) { return k.id === targetKode; })[0];
      if (!pasCekLdr && !targetKode) pasCekLdr = pasanganAktif(S);
      if (pasCekLdr && pasCekLdr.ldr && pasCekLdr.ldr.aktif && !ikutPerjalananSekarang(S, pasCekLdr.id)) {
        var kotaPemLdr = kabDi(S) || S.kota || 'pontianak';
        var sedangMenyusulLdr = !!(pasCekLdr.ldr.menyusulSampai && (S.hari || 0) < pasCekLdr.ldr.menyusulSampai);
        if (sedangMenyusulLdr || (pasCekLdr.ldr.kotaId && pasCekLdr.ldr.kotaId !== kotaPemLdr)) {
          return '✈️ ' + pasCekLdr.nama + ' sedang LDR tinggal di ' + (pasCekLdr.ldr.kotaNama || 'kota lain') + '. Pulang ke kotanya atau panggil menyusul dulu.';
        }
      }
    }
    /* P256 + P289: Mendukung HB grup 3-7 orang (termasuk suami mengajak pria lain untuk HB bersama istri dgn persetujuan istri!) */
    var extras = [], listK2 = Array.isArray(targetKode2) ? targetKode2 : (targetKode2 ? [targetKode2] : []), gPemX = (S.profil && S.profil.gender) || 'cowok';
    var targetUtamaPas = (!targetKode || (S.keluarga || []).some(function (k) { return k.id === targetKode && adalahPasangan(k); }));
    if (listK2.length > 6) return 'HB paling banyak dengan 7 orang sekaligus (kamu + 7 partner).';
    for (var ik = 0; ik < listK2.length; ik++) {
      var k2 = String(listK2[ik]); if (!k2 || k2 === targetKode) continue;
      var ex = null, exJenis = null;
      if (k2.indexOf('teman:') === 0) {
        var c2 = g.KK_TEMAN.syaratHb(S, k2.slice(6), targetUtamaPas);
        if (typeof c2 === 'string') return 'Pasangan tambahan: ' + c2;
        ex = c2; exJenis = 'teman';
      } else if (k2.indexOf('crew:') === 0) {
        ex = g.KK_DISTRIBUTOR && g.KK_DISTRIBUTOR.kruPartner ? g.KK_DISTRIBUTOR.kruPartner(S, k2.slice(5)) : null;
        if (!ex) return 'Kru tidak ditemukan.';
        if (!targetUtamaPas && ex.gender === gPemX) return ex.nama + ' bukan lawan jenis, tidak bisa ikut.';
        exJenis = 'kru';
      } else {
        var id2 = k2.indexOf('ipar:') === 0 ? k2.slice(5) : k2;
        ex = (S.keluarga || []).filter(function (x) { return x.id === id2; })[0];
        if (!ex) return 'Pasangan tambahan tidak ditemukan.';
        if (ex.peran === 'anak' || KAL.usia(S.hari, ex.tglLahir) < 18) return 'HB bersama hanya untuk karakter dewasa (18+).';
        if (!targetUtamaPas && ex.gender === gPemX) return 'Pasangan tambahan harus lawan jenis.';
        exJenis = adalahPasangan(ex) ? 'pasangan' : (adalahSerumah(ex) ? 'serumah' : 'ipar');
      }
      if (extras.some(function (e) { return e.o === ex || (e.o.nama && ex.nama && e.o.nama === ex.nama); })) continue;
      extras.push({ o: ex, j: exJenis });
    }
    function terapkanP2(res) {
      if (!res || !res.ok) return res;
      var hamilEx = [];
      if (extras.length) {
        extras.forEach(function (e) {
          var p2 = e.o;
          /* P291: Jika target utama adalah Istri/Pasangan dan partner tambahan sesama jenis dengan pemain
             (mis. Fajar Sanjaya cowok ikut HB bertiga dengan Istri), catat riwayat HB p2 dengan NAMA ISTRI — BUKAN 'Pemain'! */
          var untukIstriSaja = !!(targetUtamaPas && p && p2.gender === gPemX);
          if (g.KK_TEMAN && g.KK_TEMAN.catatSesiHbPartner) {
            var opsiEx = {
              adaForeplay: isLong,
              pakaiKondom: !!pakaiKondom
            };
            if (untukIstriSaja) {
              opsiEx.partnerId = p.temanId || p.id;
              opsiEx.partnerNama = p.nama;
              opsiEx.lewatiHamil = true;
            }
            var rEx = g.KK_TEMAN.catatSesiHbPartner(S, p2, opsiEx);
            if (rEx && rEx.hamilBaru) hamilEx.push(p2.nama);
          } else {
            p2.hb = 0;
            p2.pernahHb = (p2.pernahHb || 0) + 1;
            p2.perasaan = Math.min(100, (p2.perasaan == null ? 60 : p2.perasaan) + 22);
          }
          if (untukIstriSaja && g.KK_TEMAN && g.KK_TEMAN.catatRiwayatHbNpc) {
            g.KK_TEMAN.catatRiwayatHbNpc(p, p2.temanId || p2.id, p2.nama, S.hari);
            if (g.KK_TEMAN.sinkronPartnerKeluarga) g.KK_TEMAN.sinkronPartnerKeluarga(S, null, p);
          }
          if (g.KK_TEMAN && g.KK_TEMAN.hitungKepuasanHb) {
            g.KK_TEMAN.hitungKepuasanHb(S, p2, { foreplay: isLong, isLong: isLong });
          }
        });
        var jmlTotP = extras.length + 1;
        res.teks = '❤️‍🔥 HB Grup (' + jmlTotP + ' partner: +' + extras.map(function (e) { return e.o.nama; }).join(', ') + ')! ' + res.teks +
          (hamilEx.length ? (' ⚠️ ' + hamilEx.join(', ') + ' berisiko HAMIL!') : '');
      }
      res.extraObjects = extras.map(function (e) { return { o: e.o, j: e.j }; });
      return res;
    }
    var diHotel = !!(lokasiObj && !lokasiObj.diRumah);
    /* P294: Kamar Mess adalah kamar pribadi sendiri — boleh HB di kamar mess maupun di Losmen/Hotel! */
    var jenisTarget = 'pasangan', p = null, stafTarget = null;
    if (targetKode === 'psk') {
      jenisTarget = 'psk';
    } else if (String(targetKode || '').indexOf('staf:') === 0) {
      var sid = String(targetKode).slice(5);
      stafTarget = (S.staf || []).filter(function (k) { return k.id === sid; })[0];
      if (!stafTarget) return 'Karyawan tidak ditemukan.';
      var gPemain = (S.profil && S.profil.gender) || 'cowok';
      if (stafTarget.gender === gPemain) return 'HB dengan karyawan hanya bisa dilakukan dengan lawan jenis.';
      jenisTarget = 'staf';
    } else if (String(targetKode || '').indexOf('ipar:') === 0) {
      var iid = String(targetKode).slice(5);
      p = (S.keluarga || []).filter(function (x) { return x.id === iid; })[0];
      if (!p) return 'Anggota keluarga tidak ditemukan.';
      if (KAL.usia(S.hari, p.tglLahir) < 18) return p.nama + ' masih di bawah 18 tahun.';
      if (p.gender === ((S.profil && S.profil.gender) || 'cowok')) return 'HB hanya bisa dilakukan dengan lawan jenis.';
      jenisTarget = 'ipar';
    } else if (String(targetKode || '').indexOf('krukapal:') === 0) {
      var kkid = String(targetKode).slice(9);
      stafTarget = (g.KK_KAPAL && g.KK_KAPAL.kruPartner) ? g.KK_KAPAL.kruPartner(S, kkid) : null;
      if (!stafTarget) return 'Kru kapal tidak ditemukan.';
      if (stafTarget.gender === ((S.profil && S.profil.gender) || 'cowok')) return 'HB dengan kru kapal hanya bisa dilakukan dengan lawan jenis.';
      jenisTarget = 'krukapal';
    } else if (String(targetKode || '').indexOf('teman:') === 0) {
      var tid = String(targetKode).slice(6);
      var tcek = g.KK_TEMAN.syaratHb(S, tid);
      if (typeof tcek === 'string') return tcek;
      stafTarget = tcek; jenisTarget = 'teman';
    } else if (targetKode) {
      p = (S.keluarga || []).filter(function (x) { return x.id === targetKode; })[0];
      if (p && (adalahIpar(p) || p.peran === 'adik')) jenisTarget = 'ipar';
    }
    if (jenisTarget === 'pasangan' && !p) p = pasanganAktif(S);

    if (jenisTarget === 'pasangan' || jenisTarget === 'ipar') {
      var bkkHb = bisaKetemuKeluarga(S, p, diHotel);
      if (!bkkHb.ok) return bkkHb.alasan;
      if (!p) return 'Kamu belum memiliki pasangan (Istri/Suami). Tambahkan dulu di aplikasi Keluarga.';
      if (p.gender === ((S.profil && S.profil.gender) || 'cowok')) return 'HB hanya bisa dilakukan dengan lawan jenis.';
      if (!diHotel && p.lokasi === 'kedai') return p.nama + ' sedang tidak di rumah. Minta pulang dulu di aplikasi Keluarga.';
      if (S.diri.sakit || p.sakit) return 'Salah satu sedang sakit. Obati dulu di Apotek & RS agar sehat kembali.';
      if (!diHotel && !ikutPerjalananSekarang(S, p.id) && g.KK_TEMAN.sedangKeluar(p, S)) return p.nama + ' sedang tidak di rumah (' + g.KK_TEMAN.alasanTeks(p) + '). Suruh pulang dulu di aplikasi Keluarga.';
      if (jenisTarget === 'ipar' && !adalahSerumah(p) && g.KK_TEMAN.hubunganKl(p) <= g.KK_TEMAN.MIN_HB) return 'Hubungan dengan ' + p.nama + ' baru ' + Math.round(g.KK_TEMAN.hubunganKl(p)) + '%. Butuh di atas ' + g.KK_TEMAN.MIN_HB + '%.';
      if (!diHotel && !ikutPerjalananSekarang(S, p.id) && adalahSerumah(p) && (p.hb || 0) < 100 && g.KK_TEMAN.hubunganKl(p) < 45) return p.nama + ' belum mood sekarang (Bahagia ' + Math.round(g.KK_TEMAN.hubunganKl(p)) + '%). Ajak ngobrol atau ciuman dulu.';
      if (jenisTarget === 'pasangan' && g.KK_TEMAN.hubunganKl(p) < 25) return p.nama + ' lagi marah besar dan menolak. Perbaiki hubungan dulu.';
      /* P289 + P290: Sistem Izin Per-Sesi (Single-Use, Bukan 1x Selamanya!).
         Wajib ada izin sesi aktif untuk HB Grup (cewek), Ajak Pria Lain (cowok), & Tukar Pasangan. */
      if (jenisTarget === 'pasangan' && extras.length > 0 && !isIstriPornstar(p)) {
        var adaCewekEx = extras.some(function (e) { return e.o && e.o.gender === 'cewek'; });
        var adaCowokEx = extras.some(function (e) { return e.o && e.o.gender === 'cowok'; });
        var butuhJenisG = adaCowokEx ? 'cowok' : 'cewek';
        var izAktG = cekIzinSesiAktif(S, p, butuhJenisG);
        if (!izAktG) {
          p.bahagia = Math.max(0, (p.bahagia == null ? 80 : p.bahagia) - 22);
          p.perasaan = Math.max(0, (p.perasaan == null ? 75 : p.perasaan) - 18);
          return '😡 ' + p.nama + ' MARAH BESAR! Kamu langsung mau ' + (adaCowokEx ? 'mengajak pria lain' : 'HB grup ramai-ramai') + ' tanpa izin dia untuk sesi ini (Bahagia −22%, Perasaan −18%)! Minta izin & sampaikan alasanmu dulu.';
        }
      }
    }
    /* P290: Jika punya pasangan sah & target HB adalah orang lain (teman/ipar/staf/PSK):
       - Istri yang berprofesi pornstar OTOMATIS mengizinkan suaminya HB dengan siapapun tanpa perlu konfirmasi lagi!
       - Jika istri bukan pornstar: wajib ada izinSesi aktif atau mode diam-diam. */
    var pasIzinLain = null, modeSelingkuhDiam = false;
    if (jenisTarget !== 'pasangan') {
      pasIzinLain = daftarPasangan(S).filter(function (p) { return !(p.ldr && p.ldr.aktif); })[0] || pasanganAktif(S);
      if (pasIzinLain && !(pasIzinLain.ldr && pasIzinLain.ldr.aktif)) {
        if (isIstriPornstar(pasIzinLain)) {
          S._hbDenganIzinResmi = true;
        } else {
          var izLain = cekIzinSesiAktif(S, pasIzinLain, 'orang_lain') || cekIzinSesiAktif(S, pasIzinLain, 'cewek');
          if (!izLain) {
            var diMessPrivHb = !!(g.KK_KAPAL && g.KK_KAPAL.sedangDiMess && g.KK_KAPAL.sedangDiMess(S));
            if ((lokasiObj && lokasiObj.pakaiModeDiam) || diMessPrivHb) {
              if (pasIzinLain.hariDitolakTerakhir === S.hari) {
                return '⚠️ ' + pasIzinLain.nama + ' barusan MENOLAK izinmu hari ini dan sedang curiga penuh! Kamu tidak bisa diam-diam hari ini.';
              }
              modeSelingkuhDiam = true;
            } else {
              return '💬 Kamu memiliki pasangan (' + pasIzinLain.nama + '). Setiap mau HB dengan orang lain, sampaikan alasan & minta izin dulu (berlaku 1× sesi), atau pilih opsi diam-diam di tempat privat.';
            }
          }
        }
      }
    }

    var pakaiGerigi = false;
    if (pakaiKondom && (S.kesehatan.kondom || 0) <= 0) {
      return 'Stok kondom habis! Beli dulu di aplikasi Apotek & RS.';
    }

    var biayaPsk = 300000;
    if (jenisTarget === 'teman' && !lokasiObj) {
      var hotel = g.KK_TEMAN.HOTEL;
      if (!bayarTunai(S, hotel)) {
        if (S.bank.saldo < hotel) return 'Uang tidak cukup untuk kamar hotel (' + rp(hotel) + ').';
        S.bank.saldo -= hotel; S.bank.mutasi.unshift({ n: S.hari, ket: 'Kamar hotel', jml: -hotel });
        S.hariIni.pribadi = (S.hariIni.pribadi || 0) + hotel;
      }
    }
    if (jenisTarget === 'psk') {
      if (!bayarTunai(S, biayaPsk)) {
        if (S.bank.saldo < biayaPsk) return 'Uang di dompet maupun rekening tidak cukup untuk jajan nakal (' + rp(biayaPsk) + ').';
        S.bank.saldo -= biayaPsk;
        S.bank.mutasi.unshift({ n: S.hari, ket: 'Hiburan malam / jajan luar', jml: -biayaPsk });
        S.hariIni.pribadi = (S.hariIni.pribadi || 0) + biayaPsk;
      }
    }

    if (pakaiKondom) {
      S.kesehatan.kondom--;
      if ((S.kesehatan.kondomGerigi || 0) > 0) {
        S.kesehatan.kondomGerigi--;
        pakaiGerigi = true;
      }
    }

    /* P290: Konsumsi izin sekali pakai begitu HB dieksekusi! */
    if (jenisTarget === 'pasangan' && p && extras.length > 0) {
      var adaCwkEx2 = extras.some(function (e) { return e.o && e.o.gender === 'cowok'; });
      pakaiIzinSesi(S, p, adaCwkEx2 ? 'cowok' : 'cewek');
    } else if (jenisTarget !== 'pasangan' && pasIzinLain && !modeSelingkuhDiam) {
      var izTerpakai = pakaiIzinSesi(S, pasIzinLain, 'orang_lain') || pakaiIzinSesi(S, pasIzinLain, 'cewek');
      if (izTerpakai) {
        /* Karena diizinkan resmi oleh pasangan, kurangi rasa bersalah & tandai resmi! */
        S._hbDenganIzinResmi = true;
      }
    }

    var jamSekarang = S.menit % 1440;
    var malamSkipSubuh = false;
    var isLong = modeDurasi === 'long';
    var durasiMenit = isLong ? (110 + Math.floor(Math.random() * 51)) : (40 + Math.floor(Math.random() * 21)); /* Short Time: 40-60 mnt; Long Time + Foreplay: 110-160 mnt */
    if (isLong && stafTarget) stafTarget.foreplayHari = S.hari;
    if (isLong && p) p.foreplayHari = S.hari;

    /* KASUS 1: JAJAN NAKAL (PSK) -> bahagia full, rasa bersalah naik, kesehatan turun, risiko HIV presisi */
    if (jenisTarget === 'psk') {
      var kesSebelum = typeof S.diri.kesehatan === 'number' ? S.diri.kesehatan : 100;
      var peluangHiv = kesSebelum < 50
        ? (pakaiKondom ? 0.30 : 0.89)
        : (pakaiKondom ? 0.013 : 0.18);
      var kenaHivBaru = false;
      if (!S.diri.hiv && Math.random() < peluangHiv) {
        S.diri.hiv = true;
        kenaHivBaru = true;
      }
      S.diri.hb = 0;
      S.diri.stamina = Math.max(100, g.KK_STAMINA_MAKS ? g.KK_STAMINA_MAKS(S) : 100);
      S.diri.rasaBersalah = Math.min(100, (S.diri.rasaBersalah || 0) + 45);
      S.diri.kesehatan = Math.max(10, Math.round(kesSebelum - (pakaiKondom ? 16 : 24)));
      var teksPsk = 'Jajan nakal selesai (' + rp(biayaPsk) + '). Bahagia penuh, namun muncul Rasa Bersalah (' + S.diri.rasaBersalah + '%) dan Kesehatan menurun ke ' + S.diri.kesehatan + '%!';
      if (kenaHivBaru) {
        teksPsk += ' ⚠️ PERINGATAN MEDIS: Kamu tertular HIV (risiko ' + (peluangHiv * 100).toFixed(1).replace('.0', '') + '% saat kesehatan ' + Math.round(kesSebelum) + '%)! Segera beli Terapi ARV di Apotek K-24.';
      }
      var psSah = pasanganAktif(S);
      var denganIzin1 = !!(S._hbDenganIzinResmi);
      delete S._hbDenganIzinResmi;
      if (denganIzin1) S.diri.rasaBersalah = Math.max(0, (S.diri.rasaBersalah || 0) - 45);
      var psDiLuar1 = !psSah || (psSah.ldr && psSah.ldr.aktif) || psSah.lokasi === 'kedai' || (g.KK_TEMAN && g.KK_TEMAN.sedangKeluar && g.KK_TEMAN.sedangKeluar(psSah, S));
      if (!denganIzin1 && psSah && !diHotel && !psDiLuar1 && Math.random() < 0.25) {
        var crPsk = ceraiPasangan(S, psSah.id, 'Ketahuan selingkuh / jajan nakal');
        if (crPsk && crPsk.ok) teksPsk += ' 💔 ' + psSah.nama + ' memergoki perselingkuhanmu di rumah dan langsung menggugat CERAI!' + (crPsk.gonoGini != null ? (' (Gono-gini ' + rp(crPsk.gonoGini) + ').') : ' (Proses sidang 14 hari).');
      }
      return { ok: true, denganIzin: denganIzin1, malam: malamSkipSubuh, menit: durasiMenit, bangun: 240, kenaHiv: kenaHivBaru, teks: teksPsk };
    }

    /* KASUS 1B: TEMAN / SAHABAT / PACAR / MANTAN (menggunakan 1 fungsi kanonik catatSesiHbPartner!) */
    if (jenisTarget === 'teman' && stafTarget) {
      var tm = stafTarget, sebelum = typeof S.diri.kesehatan === 'number' ? S.diri.kesehatan : 100;
      var adaFpT = tm.foreplayHari === S.hari;
      S.diri.hb = 0; S.diri.stamina = Math.max(100, g.KK_STAMINA_MAKS ? g.KK_STAMINA_MAKS(S) : 100);
      var resCatatT = (g.KK_TEMAN && g.KK_TEMAN.catatSesiHbPartner)
        ? g.KK_TEMAN.catatSesiHbPartner(S, tm, { adaForeplay: adaFpT || isLong, pakaiKondom: !!pakaiKondom })
        : { hamilBaru: false };
      tm.hariHbTerakhir = S.hari || 0;
      if (!pakaiKondom) S.diri.kesehatan = Math.max(10, Math.round(sebelum - 8));
      var nmLokT = (lokasiObj && lokasiObj.nama) || 'hotel';
      var teksT = 'Waktu berdua bersama ' + tm.nama + ' (' + g.KK_TEMAN.PERAN[tm.peran].toLowerCase() + ') di ' + nmLokT + ' selesai.' + (adaFpT ? ' Didahului foreplay hangat — suasana makin romantis!' : '') + ' Stamina penuh, hubungan ' + Math.round(tm.hubungan) + '%, perasaan ' + Math.round(tm.perasaan) + '%.' + (pakaiKondom ? ' (Memakai kondom · proteksi 99%).' : ' (Tanpa pengaman, kesehatan turun).');
      var kKhianatHb = cekPengkhianatanTeman(S, tm, 'hb');
      if (kKhianatHb) teksT += ' ' + kKhianatHb;
      var kbAktifT = (S.kesehatan && (S.kesehatan.kbSampai || -1) >= S.hari);
      var terlindungT = !!pakaiKondom || kbAktifT;
      if (S.profil && S.profil.gender === 'cewek' && !S.diri.hamil) {
        if (!pakaiKondom && !kbAktifT) S.diri.hbTanpaPengamanHari = S.hari || 0;
        var pHT = kbAktifT ? 0 : (pakaiKondom ? 0.005 : 0.87);
        if (pHT > 0 && Math.random() < pHT) {
          S.diri.hamil = { mulai: S.hari, lahir: S.hari + 270, terdeteksi: false, pilihGender: null };
        }
      } else if (resCatatT && resCatatT.hamilBaru) {
        teksT += ' ⚠️ ' + tm.nama + ' HAMIL (' + (terlindungT ? 'kebobolan 0,5%' : 'tanpa pengaman 87%') + ') dan mulai menuntut kejelasan pernikahan! Cek profilnya di aplikasi Teman.';
      }
      var psT = pasanganAktif(S);
      var denganIzinT = !!(S._hbDenganIzinResmi);
      delete S._hbDenganIzinResmi;
      if (psT && !denganIzinT) {
        S.diri.rasaBersalah = Math.min(100, (S.diri.rasaBersalah || 0) + 20);
        var psTDiLuar = (psT.ldr && psT.ldr.aktif) || psT.lokasi === 'kedai' || (g.KK_TEMAN && g.KK_TEMAN.sedangKeluar && g.KK_TEMAN.sedangKeluar(psT, S));
        if (!diHotel && !psTDiLuar && Math.random() < 0.25) {
          var crT = ceraiPasangan(S, psT.id, 'Ketahuan selingkuh dengan ' + tm.nama);
          if (crT && crT.ok) teksT += ' 💔 ' + psT.nama + ' memergokimu di rumah dan mendaftarkan gugatan CERAI!';
        }
      } else if (denganIzinT) {
        teksT += ' (✅ Atas izin resmi pasanganmu untuk sesi ini).';
      }
      return terapkanP2({ ok: true, denganIzin: denganIzinT, malam: false, menit: durasiMenit, bangun: 240, teks: (isLong ? '🔥 Long Time + Foreplay: ' : '⚡ Short Time: ') + teksT, tempat: diHotel ? 'hotel' : 'rumah', nama: tm.nama });
    }

    /* KASUS 2B (P316): HB DENGAN KRU KAPAL / SIMPANAN DI KABIN KAPAL ATAU RUMAH DINAS */
    if (jenisTarget === 'krukapal' && stafTarget) {
      S.diri.hb = 0;
      S.diri.stamina = Math.max(100, g.KK_STAMINA_MAKS ? g.KK_STAMINA_MAKS(S) : 100);
      stafTarget.hb = 10;
      stafTarget.hubungan = Math.min(100, (stafTarget.hubungan || 50) + 10);
      stafTarget.pernahHb = (stafTarget.pernahHb || 0) + 1;
      if (g.KK_TEMAN && g.KK_TEMAN.catatRiwayatHbNpc) {
        g.KK_TEMAN.catatRiwayatHbNpc(stafTarget, 'pemain', S.namaPemain || 'Kamu', S.hari);
      }
      catatRiwayatHb(S, { id: 'krukapal:' + stafTarget.id, nama: stafTarget.nama, peran: stafTarget.jabatan || 'Kru Kapal', gender: stafTarget.gender }, { ket: 'Kru Kapal / Simpanan' });
      var teksKru = 'Momen intim diam-diam bersama ' + stafTarget.nama + ' (' + (stafTarget.jabatan || 'Kru Kapal') + ') selesai. Stamina penuh ' + Math.round(S.diri.stamina) + '%, hubungan naik ke ' + Math.round(stafTarget.hubungan) + '%.';
      delete S._hbDenganIzinResmi;
      return { ok: true, malam: false, menit: durasiMenit, bangun: 240, teks: (isLong ? '🔥 Long Time + Foreplay: ' : '⚡ Short Time: ') + teksKru, tempat: diHotel ? 'hotel' : 'kabin', nama: stafTarget.nama };
    }

    /* KASUS 2: SELINGKUH DENGAN KARYAWAN LAWAN JENIS */
    if (jenisTarget === 'staf' && stafTarget) {
      S.diri.hb = 0;
      S.diri.stamina = Math.max(100, g.KK_STAMINA_MAKS ? g.KK_STAMINA_MAKS(S) : 100);
      stafTarget.setia = 100;
      var hamilStaf = false;
      var pHamilSt = pakaiKondom ? 0.01 : 0.87;
      if (stafTarget.gender === 'cewek' && !stafTarget.hamil && Math.random() < pHamilSt) {
        stafTarget.hamil = { mulai: S.hari, lahir: S.hari + 270 };
        hamilStaf = true;
      }
      var teksStaf = 'Hubungan rahasia bersama karyawan ' + stafTarget.nama + ' selesai. Stamina penuh ' + Math.round(S.diri.stamina) + '%, kesetiaan ' + stafTarget.nama + ' naik ke 100%!' +
        (hamilStaf ? ' ⚠️ ' + (pakaiKondom ? 'Meski pakai kondom (risiko 1%): ' : 'Tanpa pengaman (peluang 87%): ') + stafTarget.nama + ' positif HAMIL anakmu!' : '');
      var psSah2 = pasanganAktif(S);
      var denganIzinS = !!(S._hbDenganIzinResmi);
      delete S._hbDenganIzinResmi;
      if (psSah2 && !denganIzinS) {
        S.diri.rasaBersalah = Math.min(100, (S.diri.rasaBersalah || 0) + 20);
        var ps2DiLuar = (psSah2.ldr && psSah2.ldr.aktif) || psSah2.lokasi === 'kedai' || (g.KK_TEMAN && g.KK_TEMAN.sedangKeluar && g.KK_TEMAN.sedangKeluar(psSah2, S));
        if (!diHotel && !ps2DiLuar && Math.random() < 0.25) {
          var crStaf = ceraiPasangan(S, psSah2.id, 'Ketahuan selingkuh dengan karyawan ' + stafTarget.nama);
          if (crStaf && crStaf.ok) teksStaf += ' 💔 ' + psSah2.nama + ' memergoki perselingkuhanmu di rumah dan langsung menggugat CERAI!' + (crStaf.gonoGini != null ? (' (Gono-gini ' + rp(crStaf.gonoGini) + ').') : ' (Proses sidang 14 hari).');
        }
      }
      return { ok: true, denganIzin: denganIzinS, malam: false, menit: 60, bangun: 240, hamilBaru: hamilStaf, teks: teksStaf };
    }

    /* KASUS 3: PASANGAN SAH (ISTRI/SUAMI), LIVING TOGETHER (SERUMAH), ATAU ADIK/KAKAK IPAR — 100% terhitung lewat catatSesiHbPartner! */
    var isSerumahK3 = adalahSerumah(p);
    var kbAktif = jenisTarget === 'pasangan' && (S.kesehatan.kbSampai || -1) >= S.hari;
    var terlindungi = !!pakaiKondom || kbAktif;
    var adaFp = p.foreplayHari === S.hari;
    S.diri.hb = 0;
    S.diri.stamina = Math.max(100, g.KK_STAMINA_MAKS ? g.KK_STAMINA_MAKS(S) : 100);
    var resCatatK3 = (g.KK_TEMAN && g.KK_TEMAN.catatSesiHbPartner)
      ? g.KK_TEMAN.catatSesiHbPartner(S, p, { adaForeplay: adaFp || isLong, pakaiKondom: !!pakaiKondom, kbAktif: !!kbAktif })
      : { hamilBaru: false };
    p.bahagia = 100;
    p.hb = 0;
    p.hariHbTerakhir = S.hari || 0;
    if (p.ldr && p.ldr.aktif) p.ldr.hariHbTerakhir = S.hari || 0;
    p.perasaan = adaFp ? 100 : Math.min(100, (p.perasaan == null ? 75 : p.perasaan) + 18);
    p.foreplayHari = -1;
    if (jenisTarget === 'pasangan') { g.KK_TEMAN.resetTolak(S, p.id); p.ketahuan = null; }
    if (jenisTarget === 'pasangan' || isSerumahK3) {
      S.diri.kesehatan = 100;
      if (jenisTarget === 'pasangan') S.diri.rasaBersalah = 0;
    } else {
      S.diri.rasaBersalah = Math.min(100, (S.diri.rasaBersalah || 0) + 35);
    }
    var hamilBaru = !!(resCatatK3 && resCatatK3.hamilBaru);
    if (!hamilBaru && S.profil && S.profil.gender === 'cewek' && !S.diri.hamil) {
      var pHK3 = kbAktif ? 0 : (pakaiKondom ? 0.005 : 0.87);
      if (pHK3 > 0 && Math.random() < pHK3) {
        S.diri.hamil = { mulai: S.hari, lahir: S.hari + 270, terdeteksi: false, pilihGender: null };
        hamilBaru = true;
      }
    }
    var teks = (isLong ? '🔥 Long Time + Foreplay bersama ' : '⚡ Short Time bersama ') + p.nama + ' (' + labelPeran(S, p) + ') selesai' + (adaFp || isLong ? ' (didahului foreplay hangat — kepuasan & romansa maksimal!)' : '') + (pakaiGerigi ? ' (memakai Kondom Bergerigi — kepuasan maksimal!)' : '') + '. HB bar 0%, Perasaan ' + Math.round(p.perasaan) + '%, Stamina penuh ' + Math.round(S.diri.stamina) + '%' + (jenisTarget === 'pasangan' ? ', Kesehatan & Kebahagiaan penuh!' : ' & Bahagia penuh!') +
      (malamSkipSubuh ? ' Tidur nyenyak hingga pukul 04.00 subuh.' : ' (' + durasiMenit + ' menit).') +
      (kbAktif ? ' (KB Aktif · proteksi 100% aman).' : (pakaiKondom ? ' (Memakai kondom · proteksi 99,5%).' : ' (Tanpa kontrasepsi — peluang hamil 87%).')) +
      (hamilBaru && isSerumahK3 ? (' ⚠️ ' + p.nama + ' HAMIL dan mulai menuntut kejelasan pernikahan!') : '');
    if (jenisTarget === 'ipar') {
      var psSah3 = pasanganAktif(S);
      var dowHb = KAL.tgl(S.hari).dow, jamHb = Math.floor((S.menit % 1440) / 60);
      var pasSedangKerja = !!(psSah3 && psSah3.kerja && dowHb >= 1 && dowHb <= 5 && jamHb >= 8 && jamHb < 17);
      var pasDiLuar = !psSah3 || psSah3.lokasi === 'kedai' || pasSedangKerja || (g.KK_TEMAN && g.KK_TEMAN.sedangKeluar(psSah3, S));
      var denganIzinI = !!(S._hbDenganIzinResmi);
      delete S._hbDenganIzinResmi;
      /* Aman (0% ketahuan) bila sudah diizinkan untuk sesi ini, di hotel, atau saat pasangan di luar */
      if (!denganIzinI && psSah3 && !diHotel && !pasDiLuar && Math.random() < 0.38) {
        var crIpar = ceraiPasangan(S, psSah3.id, 'Ketahuan selingkuh dengan ' + labelPeran(S, p) + ' (' + p.nama + ')');
        if (crIpar && crIpar.ok) teks += ' 💔 GAWAT! ' + psSah3.nama + ' memergoki kamu selingkuh dengan ' + p.nama + ' dan langsung menuntut CERAI!' + (crIpar.gonoGini != null ? (' (Gono-gini ' + rp(crIpar.gonoGini) + ').') : ' (Proses sidang 14 hari).');
      } else if (psSah3 && (denganIzinI || diHotel || pasDiLuar)) {
        teks += ' (' + (denganIzinI ? '✅ Diizinkan resmi ' : 'Aman, tidak diketahui ') + psSah3.nama + ').';
      }
    }
    return terapkanP2({ ok: true, denganIzin: !!(jenisTarget === 'pasangan' || (typeof denganIzinI !== 'undefined' && denganIzinI)), malam: malamSkipSubuh, menit: durasiMenit, bangun: 240, hamilBaru: hamilBaru, teks: teks });
  }

  /* P291: Istri HB berdua dengan pria lain (suami menonton / merekam saja, tanpa suami ikut HB) */
  function lakukanHbIstriDenganPria(S, pasId, priaKode, pakaiKondom, lokasiObj, modeDurasi) {
    if (g.KK_KAPAL && g.KK_KAPAL.sedangBertugas && g.KK_KAPAL.sedangBertugas(S)) return '⚓ Kamu sedang bertugas di kapal — tidak bisa HB sekarang.'; /* P304 */
    S.kesehatan = S.kesehatan || { obat: {}, kondom: 0, kondomGerigi: 0, kbSampai: -1 };
    var ps = (S.keluarga || []).filter(function (k) { return k.id === pasId && adalahPasangan(k); })[0] || pasanganAktif(S);
    if (!ps) return 'Kamu belum memiliki pasangan sah.';
    if (ps.ldr && ps.ldr.aktif && !ikutPerjalananSekarang(S, ps.id)) {
      var kotaPemIp = kabDi(S) || S.kota || 'pontianak';
      if ((ps.ldr.menyusulSampai && (S.hari || 0) < ps.ldr.menyusulSampai) || (ps.ldr.kotaId && ps.ldr.kotaId !== kotaPemIp)) {
        return '✈️ ' + ps.nama + ' sedang LDR di ' + (ps.ldr.kotaNama || 'kota lain') + '. Pulang ke kotanya atau panggil menyusul dulu.';
      }
    }
    var diHotel = !!(lokasiObj && !lokasiObj.diRumah);
    /* P294: Kamar Mess pribadi boleh dipakai untuk HB, selain Losmen/Hotel */
    var bkk = bisaKetemuKeluarga(S, ps, diHotel);
    if (!bkk.ok) return bkk.alasan;
    if (!diHotel && ps.lokasi === 'kedai') return ps.nama + ' sedang berada di kedai. Minta pulang dulu.';
    if (ps.sakit) return ps.nama + ' sedang sakit. Obati dulu sebelum beraktivitas.';
    if (g.KK_TEMAN && g.KK_TEMAN.sedangKeluar && g.KK_TEMAN.sedangKeluar(ps, S)) return ps.nama + ' sedang di luar (' + g.KK_TEMAN.alasanTeks(ps) + ').';

    var kd = String(priaKode || ''), pria = null;
    if (!kd) return 'Pilih pria partner yang akan bersama ' + ps.nama + '.';
    if (kd.indexOf('teman:') === 0) {
      var chk = g.KK_TEMAN.syaratHb(S, kd.slice(6), true);
      if (typeof chk === 'string') return chk;
      pria = chk;
    } else if (kd.indexOf('crew:') === 0) {
      pria = g.KK_DISTRIBUTOR && g.KK_DISTRIBUTOR.kruPartner ? g.KK_DISTRIBUTOR.kruPartner(S, kd.slice(5)) : null;
      if (!pria) return 'Kru tidak ditemukan.';
    } else {
      var idK = kd.indexOf('ipar:') === 0 ? kd.slice(5) : kd;
      pria = (S.keluarga || []).filter(function (k) { return k.id === idK; })[0];
      if (!pria) return 'Karakter pria tidak ditemukan.';
      if (pria.peran === 'anak' || KAL.usia(S.hari, pria.tglLahir) < 18) return 'Hanya berlaku untuk karakter dewasa (18+).';
    }
    if (pria.gender !== 'cowok') return pria.nama + ' bukan laki-laki.';

    var iz = cekIzinSesiAktif(S, ps, 'cowok');
    if (!iz) {
      return '💬 Belum ada kesepakatan/izin 1× sesi dari ' + ps.nama + ' untuk HB bersama ' + pria.nama + '. Minta izin dulu (berlaku 1× saja).';
    }
    if (pakaiKondom && (S.kesehatan.kondom || 0) <= 0) {
      return 'Stok kondom habis! Beli dulu di aplikasi Apotek & RS.';
    }

    pakaiIzinSesi(S, ps, 'cowok');
    if (pakaiKondom) {
      S.kesehatan.kondom--;
      if ((S.kesehatan.kondomGerigi || 0) > 0) S.kesehatan.kondomGerigi--;
    }

    var isLong = modeDurasi === 'long';
    var durasiMenit = isLong ? (105 + Math.floor(Math.random() * 46)) : (40 + Math.floor(Math.random() * 21));
    var kbAktif = (S.kesehatan.kbSampai || -1) >= S.hari;
    var terlindung = !!pakaiKondom || kbAktif;

    if (g.KK_TEMAN && g.KK_TEMAN.catatSesiHbPartner) {
      /* Catat riwayat HB pria dengan ISTRI (bukan dengan Pemain!), & riwayat HB istri dengan PRIA */
      g.KK_TEMAN.catatSesiHbPartner(S, pria, { adaForeplay: isLong, pakaiKondom: terlindung, partnerId: ps.temanId || ps.id, partnerNama: ps.nama, lewatiHamil: true });
      g.KK_TEMAN.catatSesiHbPartner(S, ps, { adaForeplay: isLong, pakaiKondom: terlindung, partnerId: pria.temanId || pria.id, partnerNama: pria.nama, lewatiHamil: true });
    } else {
      pria.pernahHb = (pria.pernahHb || 0) + 1;
      pria.hb = 0;
      ps.pernahHb = (ps.pernahHb || 0) + 1;
    }
    if (g.KK_TEMAN && g.KK_TEMAN.hitungKepuasanHb) {
      g.KK_TEMAN.hitungKepuasanHb(S, pria, { foreplay: isLong, isLong: isLong });
      g.KK_TEMAN.hitungKepuasanHb(S, ps, { foreplay: isLong, isLong: isLong });
    }
    ps.hb = 0;
    ps.bahagia = 100;
    ps.perasaan = 100;
    ps.hariHbTerakhir = S.hari || 0;
    pria.hb = 0;
    if (S.diri) S.diri.bahagia = Math.min(100, (S.diri.bahagia || 70) + 14);

    var hamilBaru = false;
    var pHIp = kbAktif ? 0 : (pakaiKondom ? 0.005 : 0.87);
    if (ps.gender === 'cewek' && !ps.hamil && pHIp > 0 && Math.random() < pHIp) {
      hamilBaru = true;
      ps.hamil = { mulai: S.hari || 0, hari: S.hari || 0, lahir: (S.hari || 0) + 270, lahirPada: (S.hari || 0) + 270, terdeteksi: false, ayahId: pria.temanId || pria.id, ayahNama: pria.nama, pilihGender: null };
      if (g.KK_TEMAN && g.KK_TEMAN.sinkronPartnerKeluarga) g.KK_TEMAN.sinkronPartnerKeluarga(S, null, ps);
    }

    var teks = '🔥 ' + ps.nama + ' & ' + pria.nama + ' selesai HB berdua (' + durasiMenit + ' menit' + (kbAktif ? ' · KB Aktif 100% aman' : (pakaiKondom ? ' · kondom 99,5%' : ' · tanpa pengaman')) + ') atas kesepakatanmu berdua!' +
      (hamilBaru ? (' ⚠️ ' + ps.nama + ' berisiko HAMIL dari ' + pria.nama + '!') : '');
    return { ok: true, denganIzin: true, istriDanPriaSaja: true, malam: false, menit: durasiMenit, bangun: 240, ps: ps, pria: pria, hamilBaru: hamilBaru, teks: teks };
  }
  /* ---------- stamina: kopi / minuman energi (harga warung) ---------- */
  var ENERGI = [
    { id: 'kopisachet', nama: 'Kopi sachet seduh', harga: 4000, stamina: 14, minum: 10 },
    { id: 'kopibotol', nama: 'Kopi susu botol', harga: 10000, stamina: 22, minum: 12 },
    { id: 'energi', nama: 'Minuman energi (Extra Joss)', harga: 7000, stamina: 30, minum: 6 },
    { id: 'energikaleng', nama: 'Energy drink kaleng', harga: 12000, stamina: 40, minum: 8 }
  ];
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) window.KK_SEJARAH.daftar(ENERGI, ['harga'], 'harga'); /* P196: harga ikut tahun game */
  function minumEnergi(S, id, otomatis) {
    var x = ENERGI.filter(function (e) { return e.id === id; })[0]; if (!x) return 'Pilihan tidak dikenal.';
    var d = S.diri;
    if (!otomatis) {
      var byE = g.KK_UANG.bayarPilihan(S, x.harga, x.nama, S._metodeBayar || 'dompet');
      if (byE !== true) return byE;
      S.hariIni.pribadi = (S.hariIni.pribadi || 0) + x.harga;
    }
    d.stamina = batasS(S, d.stamina + x.stamina); d.minum = batas(d.minum + x.minum);
    if (d.energiHari !== S.hari) { d.energiHari = S.hari; d.energiJml = 0; }
    d.energiJml = (d.energiJml || 0) + 1;
    var teks = x.nama + ' ' + rp(x.harga) + ' (ke-' + d.energiJml + ' hari ini). Stamina +' + x.stamina + '.';
    /* P77 (Poin 8): Jika terus menekan minuman penambah stamina, merusak kesehatan hingga bisa pingsan / meninggal! */
    if (d.energiJml === 2) {
      d.kesehatan = Math.max(0, (d.kesehatan == null ? 100 : d.kesehatan) - 5);
      teks += ' ⚠️ Konsumsi ke-2 hari ini: jantung mulai berdebar (Kesehatan −5% → ' + Math.round(d.kesehatan) + '%).';
    } else if (d.energiJml === 3) {
      d.kesehatan = Math.max(0, (d.kesehatan == null ? 100 : d.kesehatan) - 12);
      d.polaBuruk = (d.polaBuruk || 0) + 1;
      teks += ' ⚠️ BAHAYA! Konsumsi ke-3 hari ini merusak kesehatanmu (Kesehatan −12% → ' + Math.round(d.kesehatan) + '%).';
    } else if (d.energiJml >= 4) {
      var kurangSehat = 16 + (d.energiJml - 4) * 5;
      d.kesehatan = Math.max(0, (d.kesehatan == null ? 100 : d.kesehatan) - kurangSehat);
      d.polaBuruk = (d.polaBuruk || 0) + 2;
      teks += ' 🚨 OVERDOSIS KAFEIN/ENERGI (' + d.energiJml + '× hari ini)! Kesehatan anjlok −' + kurangSehat + '% → ' + Math.round(d.kesehatan) + '%!';
      if (!d.sakit && Math.random() < 0.45) {
        d.sakit = { id: 'tifus', nama: 'Kelelahan Akut & Gangguan Jantung/Lambung', berat: true, sampai: S.hari + 4 };
      }
    }
    if (d.kesehatan <= 0) {
      d.memicuMeninggal = 'Overdosis minuman penambah stamina (' + d.energiJml + '× dalam sehari) & pola hidup tidak sehat hingga gagal jantung.';
    } else if (d.energiJml >= 4 && d.kesehatan <= 18) {
      d.memicuPingsan = 'Tubuh kolaps setelah memaksakan minum penambah stamina berulang-ulang (' + d.energiJml + '× hari ini) saat kesehatan kritis!';
    }
    return { ok: true, teks: teks, bahaya: d.energiJml >= 2 };
  }
  /* meredakan bar HB sendiri: hanya mengurangi sebagian */
  function meTime(S) {
    var d = S.diri;
    if (d.posisi !== 'kos') return 'Pulang dulu ke ' + tempat(S) + '.';
    if ((d.hb || 0) < 15) return 'Bar HB masih rendah.';
    var kurang = 25 + Math.floor(Math.random() * 11);
    d.hb = Math.max(0, d.hb - kurang); d.stamina = batasS(S, d.stamina - 3);
    return { ok: true, menit: 20, teks: 'Me time sebentar. Bar HB turun ' + kurang + '%.' };
  }
  /* hiburan HP saat menunggu (Relax): beragam aktivitas acak yang memakan kuota & baterai */
  /* P433: pemakaian nyata per APK (data seluler & arus baterai rata-rata HP 4G, layar menyala):
     YouTube 480p ±0,56 GB/jam · ±560 mA | game online (MLBB/FF) ±45 MB/jam · ±1.050 mA (layar + GPU berat)
     Netflix (seluler standar) ±0,7 GB/jam · ±540 mA | musik streaming 160 kbps ±72 MB/jam · ±170 mA (layar mati)
     sosmed video pendek (TikTok/IG Reels) ±0,8 GB/jam · ±650 mA. gbMenit = GB per menit game, mA = arus rata-rata. */
  var HIBURAN = {
    youtube: { nama: 'Lagi nonton YouTube', gbMenit: 0.56 / 60, mA: 560 },
    gaming: { nama: 'Lagi main game online', gbMenit: 0.045 / 60, mA: 1050 },
    netflix: { nama: 'Lagi nonton Netflix', gbMenit: 0.70 / 60, mA: 540 },
    musik: { nama: 'Lagi dengar musik', gbMenit: 0.072 / 60, mA: 170 },
    sosmed: { nama: 'Lagi buka sosmed', gbMenit: 0.80 / 60, mA: 650 }
  };
  function hiburanJalan(S, dMenit) {
    var h = S.hiburan && HIBURAN[S.hiburan]; if (!h || !S.hp) return null;
    var r = pakaiKuota(S, h.gbMenit * dMenit);
    if (r !== true) { S.hiburan = null; return r; }
    var mahHp = (hpAktif(S) && hpAktif(S).mah) || 5000;
    var butuhMah = (h.mA || 500) * dMenit / 60; /* mAh = arus (mA) × jam */
    var pbList = pbDipakaiList(S);
    for (var pi = 0; pi < pbList.length && butuhMah > 0.001; pi++) {
      var pm = pbModel(pbList[pi]), st = S.hp.pbMilik && S.hp.pbMilik[pbList[pi]];
      if (!pm || !st || st.sisaMah <= 0) continue;
      var ef = pm.realCapacity ? 1.0 : 0.8;
      var sedot = butuhMah / ef;
      if (sedot <= st.sisaMah) { st.sisaMah -= sedot; return null; }
      butuhMah -= st.sisaMah * ef;
      st.sisaMah = 0;
    }
    S.hp.baterai = Math.max(0, S.hp.baterai - (butuhMah / mahHp) * 100);
    return null;
  }
  /* ---------- P87 (Ide #7): Pernikahan Realistis (Negosiasi Mahar, 4 Paket Konsep & Budget, Wajib Scene Akad + Scene Pelaminan, & 7 Hari Pengantin Baru) ---------- */
  var PAKET_NIKAH = [
    { id: 'kua', tier: 1, adaPelaminan: false, konsep: 'Akad Khidmat KUA / Pemberkatan Intim', nama: 'Akad Nikah di KUA / Pemberkatan Intim (Tanpa Pelaminan)', biaya: 3500000, ket: 'Wajib Scene Akad Nikah sakral + syukuran keluarga inti' },
    { id: 'tenda', tier: 2, adaPelaminan: true, konsep: 'Tenda Tradisional Kampung Hijau-Emas', nama: 'Akad + Resepsi Tenda Tradisional Kampung', biaya: 18000000, ket: 'Scene Akad + Scene Pelaminan Tenda Kampung & Prasmanan Warga' },
    { id: 'sedang', tier: 3, adaPelaminan: true, konsep: 'Gedung Adat Nusantara Gebyok Ukiran', nama: 'Akad + Resepsi Gedung Serbaguna Adat Nusantara', biaya: 55000000, ket: 'Scene Akad + Scene Pelaminan Gebyok Adat Megah & Musik Live' },
    { id: 'besar', tier: 4, adaPelaminan: true, konsep: 'Grand Ballroom Royal Crystal Bintang 5', nama: 'Akad + Royal Wedding Grand Ballroom Hotel ★5', biaya: 160000000, ket: 'Scene Akad + Scene Pelaminan Kristal Bunga Mewah & Karpet Merah' }
  ];
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) window.KK_SEJARAH.daftar(PAKET_NIKAH, ['biaya'], 'harga'); /* P196: harga ikut tahun game */
  function ajukanMaharNikah(S, temanId, nominalMahar) {
    var T = g.KK_TEMAN, x = T && T.cari(S, temanId);
    if (!x) return 'Calon pasangan tidak ditemukan.';
    var pg = (S.profil && S.profil.gender) || 'cowok';
    if (pg !== 'cewek' || x.gender !== 'cowok') return 'Negosiasi permintaan mahar ke calon suami khusus untuk pemain perempuan dengan calon suami laki-laki.';
    var minta = Math.max(1000000, Math.round(+nominalMahar || 15000000));
    var krj = String(x.kerja || '').toLowerCase();
    var mapan = /dokter|manajer|pilot|pengusaha|arsitek|konsultan|bumn|programmer|analis/.test(krj);
    var batasWajar = mapan ? 65000000 : 25000000;
    var pr = x.perasaan == null ? (x.hubungan || 75) : x.perasaan;
    if (minta <= batasWajar) {
      x.maharDisetujui = minta;
      x.statusMahar = 'setuju';
      return {
        ok: true, status: 'setuju', maharDisetujui: minta,
        teks: '💍 ' + x.nama + ' tersenyum bahagia: "InsyaAllah aku sanggup dan ikhlas memenuhi mahar ' + rp(minta) + ' untuk meminangmu, sayang!"'
      };
    }
    if (minta <= batasWajar * 2.6 && (pr >= 78 || (x.hubungan || 0) >= 85)) {
      x.maharDisetujui = minta;
      x.statusMahar = 'perjuangkan';
      return {
        ok: true, status: 'perjuangkan', maharDisetujui: minta,
        teks: '🔥 ' + x.nama + ' menggenggam tanganmu dengan mata berkaca-kaca: "Mahar ' + rp(minta) + ' itu besar buatku (' + (x.kerja || 'Pekerja') + '), tapi demi kamu aku akan kerja keras & lembur memperjuangkannya sampai terkumpul!"'
      };
    }
    var sanggup = Math.round(Math.max(batasWajar * 0.8, Math.min(minta * 0.55, batasWajar * 1.4)) / 1000000) * 1000000;
    x.maharDisetujui = sanggup;
    x.statusMahar = 'keberatan';
    return {
      ok: true, status: 'keberatan', maharDisetujui: sanggup, mintaAwal: minta,
      teks: '😥 ' + x.nama + ' tampak keberatan & jujur: "Sayang, jujur kalau mahar ' + rp(minta) + ' aku berat banget dengan gajiku sebagai ' + (x.kerja || 'karyawan') + '... Gimana kalau ' + rp(sanggup) + ' dulu? Aku janji bakal bahagiain kamu seumur hidup."'
    };
  }
  function nikahiTeman(S, id, paketId, konsepKustom, opsiNikah) {
    opsiNikah = opsiNikah || {};
    var T = g.KK_TEMAN, x = T.cari(S, id), pk = PAKET_NIKAH.filter(function (q) { return q.id === paketId; })[0] || PAKET_NIKAH[0];
    if (!x || !pk) return 'Data tidak ditemukan.';
    if (T && T.bisaKetemuFisik) {
      var bkfNk = T.bisaKetemuFisik(S, x);
      if (!bkfNk.ok) return bkfNk.alasan;
    }
    var sedangHamilPemain = !!(x.hamil && x.hamil.ayahId === 'pemain');
    var adalahMantanIstri = !!(x.peran === 'mantan' && (x.mantanIstriPemain || x.pernahMenikah || x.statusNikah === 'cerai'));
    if (x.peran === 'mantan' && !adalahMantanIstri) return 'Mantan pacar tidak bisa dinikahi langsung. Perbaiki hubungan & ubah perannya jadi pacar dulu.';
    if (adalahMantanIstri && (x.hubungan || 0) < 75) return 'Hubungan dengan mantan istri ' + x.nama + ' baru ' + Math.round(x.hubungan || 0) + '%. Jalin hubungan baik minimal 75% dulu untuk menikah kembali (rujuk ulang).';
    if (!sedangHamilPemain && !adalahMantanIstri && x.hubungan <= 70) return 'Hubungan dengan ' + x.nama + ' baru ' + Math.round(x.hubungan) + '%. Butuh di atas 70% untuk menikah.';
    var peran = x.gender === 'cewek' ? 'istri' : 'suami';
    var pg = (S.profil && S.profil.gender) || 'cowok';
    if (x.gender === pg) return 'Menikah hanya bisa dengan lawan jenis.';
    var jmlIstriSebelum = (S.keluarga || []).filter(function (k) { return k.peran === 'istri'; }).length;
    var biayaPemain = pg === 'cewek' ? Math.round(pk.biaya * 0.5) : pk.biaya;
    if (S.bank.saldo + ((S.uang && S.uang.dompet) || 0) < biayaPemain) {
      return 'Uang tidak cukup untuk ' + pk.nama + ' (' + rp(biayaPemain) + (pg === 'cewek' ? ' patungan 50% dengan calon suami' : '') + ').';
    }
    /* P256 (Poin 3): Jika sebelumnya Living Together di S.keluarga, upgrade entry yang sama agar tidak pernah duplikat! */
    var klExist = (S.keluarga || []).filter(function (k) { return k && (k.temanId === x.id || (k.nama === x.nama && k.gender === x.gender && adalahSerumah(k))); })[0];
    var baru = null;
    if (klExist) {
      var rUp = ubahStatusKeluarga(S, klExist.id, peran);
      if (typeof rUp === 'string') return rUp;
      baru = klExist;
    } else {
      var r = tambahKeluarga(S, x.nama, x.gender, x.tglLahir, peran, x.tampilan);
      if (typeof r === 'string') return r;
      baru = S.keluarga[S.keluarga.length - 1];
    }
    var dompet = (S.uang && S.uang.dompet) || 0, dariDompet = Math.min(dompet, biayaPemain);
    if (dariDompet > 0 && g.KK_UANG.bayarDompet) g.KK_UANG.bayarDompet(S, dariDompet);
    var sisa = biayaPemain - dariDompet;
    if (sisa > 0) { S.bank.saldo -= sisa; S.bank.mutasi.unshift({ n: S.hari, ket: 'Biaya pernikahan (' + pk.nama + ')', jml: -sisa }); }
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + biayaPemain;
    var maharDiterima = 0;
    if (pg === 'cewek') {
      maharDiterima = x.maharDisetujui || (pk.tier >= 3 ? 50000000 : 15000000);
      S.bank.saldo += maharDiterima;
      S.bank.mutasi.unshift({ n: S.hari, ket: '💍 Mahar pernikahan dari suami (' + x.nama + ')', jml: maharDiterima });
    }
    baru.bahagia = 100;
    baru.perasaan = 100;
    baru.hariNikah = S.hari || 0; baru._setiaP559 = true; /* P559 */
    baru.livingTogether = false;
    baru.pernahHb = Math.max(baru.pernahHb || 0, x.pernahHb || 0);
    baru.hbSkill = Math.max(baru.hbSkill || 35, x.hbSkill || 35);
    if (x.riwayatHb) baru.riwayatHb = JSON.parse(JSON.stringify(x.riwayatHb));
    if (x.hamil) baru.hamil = Object.assign({ terdeteksi: true, lahir: x.hamil.lahirPada || ((x.hamil.mulai || S.hari) + 270) }, x.hamil);
    if (opsiNikah.nikahSementara) baru.nikahSementara = true;
    if (x.tampilan) baru.tampilan = JSON.parse(JSON.stringify(x.tampilan));
    /* Jika menikah kembali dengan mantan istri, kembalikan anak-anaknya yang terpisah ke rumah! */
    if (adalahMantanIstri && Array.isArray(S.anakTerpisah)) {
      var balikAnak = S.anakTerpisah.filter(function (a) { return a.ibuId === x.id || a.ibuNama === x.nama; });
      balikAnak.forEach(function (ak) {
        S.keluarga.push({
          id: ak.id, nama: ak.nama, gender: ak.gender, tglLahir: ak.tglLahir, peran: 'anak',
          lokasi: 'rumah', bahagia: 95, tampilan: ak.tampilan || null, sakit: null, hamil: null, kuliah: null, lulus: [], gelar: '', kerja: null, sekolah: null, jajanHari: -1
        });
      });
      if (balikAnak.length) S.anakTerpisah = S.anakTerpisah.filter(function (a) { return a.ibuId !== x.id && a.ibuNama !== x.nama; });
    }
    var konsepFinal = konsepKustom || pk.konsep;
    S.pekanPengantin = {
      aktif: true,
      mulaiHari: S.hari,
      sampaiHari: S.hari + 6,
      pasanganId: baru.id,
      pasanganNama: baru.nama,
      pasanganGender: baru.gender,
      pasanganTampilan: baru.tampilan || null,
      tierNikah: pk.tier,
      adaPelaminan: !!pk.adaPelaminan,
      konsep: konsepFinal,
      maharRp: maharDiterima
    };
    S.dekorasiAcara = {
      jenis: 'nikah',
      tier: pk.tier,
      nama: 'Dekorasi Kamar Pengantin (' + konsepFinal + ')',
      sampaiHari: S.hari + 6
    };
    T.hapus(S, id);
    if (S.tamuRumah && S.tamuRumah.id === id) S.tamuRumah = null;
    S.diri.rasaBersalah = 0;
    var infoPoligami = baru.nikahIlegal
      ? ' ⚠️ PERINGATAN HUKUM: Ini pernikahan ke-' + (jmlIstriSebelum + 1) + ' (ILEGAL melebihi batas 4 istri di Indonesia) — hubungan 4 istrimu yang sah terguncang hebat!'
      : (jmlIstriSebelum >= 1 ? (' 💍 Poligami sah Indonesia (Istri ke-' + (jmlIstriSebelum + 1) + '/4).') : '');
    return {
      ok: true,
      tier: pk.tier,
      adaPelaminan: !!pk.adaPelaminan,
      konsep: konsepFinal,
      pasanganNama: baru.nama,
      pasanganGender: baru.gender,
      pasanganTampilan: baru.tampilan || null,
      maharRp: maharDiterima,
      teks: '💍 Sah! Kamu resmi ' + (adalahMantanIstri ? 'menikah kembali (rujuk ulang)' : opsiNikah.nikahSementara ? 'menikah sementara sampai melahirkan' : 'menikah') + ' dengan ' + baru.nama + ' (' + pk.nama + ', konsep: ' + konsepFinal + ')' + (maharDiterima ? ' + menerima Mahar ' + rp(maharDiterima) : '') + '!' + infoPoligami
    };
  }
  var DAFTAR_AKSI_PENGANTIN = [
    { id: 'layani', nama: '💑 Layani Pasangan & Kemesraan Pengantin Baru', biaya: 0, menit: 90, ket: 'Momen intim penuh cinta di kamar pengantin yang didekorasi' },
    { id: 'mertua', nama: '🏡 Silaturahmi & Sungkem ke Rumah Mertua', biaya: 150000, menit: 120, ket: 'Bawa buah tangan ke orang tua pasangan & dapat doa restu (+amplop mertua!)' },
    { id: 'dinner', nama: '🕯️ Masak & Candle-Light Dinner Berdua', biaya: 120000, menit: 75, ket: 'Makan malam romantis berdua sebagai suami-istri baru' },
    { id: 'honeymoon_pantai', nama: '🏖️ Bulan Madu Sunset Pantai Romantis', biaya: 750000, menit: 240, ket: 'Jalan-jalan sore & menikmati sunset romantis di tepi pantai' },
    { id: 'honeymoon_villa', nama: '⛰️ Bulan Madu Villa Sejuk Pegunungan', biaya: 2200000, menit: 300, ket: 'Menginap di villa pegunungan dengan pemandangan kabut & api unggun' },
    { id: 'honeymoon_bali', nama: '✈️ Bulan Madu Private Resort Bali', biaya: 6500000, menit: 360, ket: 'Liburan bulan madu mewah di resort private pool Bali' }
  ];
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) window.KK_SEJARAH.daftar(DAFTAR_AKSI_PENGANTIN, ['biaya'], 'harga'); /* P196: harga ikut tahun game */
  function aksiPekanPengantin(S, aksiId) {
    var pp = S && S.pekanPengantin;
    if (!pp || !pp.aktif || S.hari > pp.sampaiHari) return 'Masa 7 hari pengantin baru sudah selesai.';
    var pasCek = (pp.pasanganId ? (S.keluarga || []).filter(function (k) { return k && k.id === pp.pasanganId; })[0] : null) || pasanganAktif(S);
    if (pasCek) {
      var bkkPp = bisaKetemuKeluarga(S, pasCek, true);
      if (!bkkPp.ok) return bkkPp.alasan;
    }
    var act = DAFTAR_AKSI_PENGANTIN.filter(function (x) { return x.id === aksiId; })[0];
    if (!act) return 'Pilihan aktivitas pengantin tidak ditemukan.';
    if (act.biaya > 0) {
      var by = g.KK_UANG.bayarPilihan(S, act.biaya, 'Pengantin Baru: ' + act.nama, S._metodeBayar || 'bank');
      if (by !== true && !S._metodeBayar) by = g.KK_UANG.bayarPilihan(S, act.biaya, 'Pengantin Baru: ' + act.nama, 'dompet');
      if (by !== true) return by;
      S.hariIni.pribadi = (S.hariIni.pribadi || 0) + act.biaya;
    }
    var pas = pasCek;
    if (pas) {
      pas.bahagia = 100;
      pas.perasaan = 100;
      if (aksiId === 'layani') pas.hb = 0;
    }
    S.diri.stamina = Math.max(100, g.KK_STAMINA_MAKS ? g.KK_STAMINA_MAKS(S) : 100);
    S.diri.kesehatan = Math.min(100, (S.diri.kesehatan || 85) + 12);
    S.diri.rasaBersalah = 0;
    if (aksiId === 'layani' || aksiId.indexOf('honeymoon') === 0) S.diri.hb = 0;
    if (aksiId === 'dinner' || aksiId === 'mertua') { S.diri.kenyang = 100; S.diri.minum = 100; }
    var ekstra = '';
    if (aksiId === 'mertua') {
      var amplop = (5 + Math.floor(Math.random() * 16)) * 100000;
      S.uang.dompet = (S.uang.dompet || 0) + amplop;
      ekstra = ' Mertua sangat terharu dan memberi amplop bekal rumah tangga ' + rp(amplop) + '!';
    }
    var hariKe = Math.max(1, Math.min(7, (S.hari - pp.mulaiHari) + 1));
    return {
      ok: true,
      jenisAnim: 'pengantin',
      subJenis: aksiId,
      pasanganNama: (pas && pas.nama) || pp.pasanganNama,
      pasanganGender: (pas && pas.gender) || pp.pasanganGender,
      pasanganTampilan: (pas && pas.tampilan) || pp.pasanganTampilan,
      menit: act.menit,
      teks: '💍 Hari ke-' + hariKe + '/7 Pengantin Baru — ' + act.nama + ' bersama ' + ((pas && pas.nama) || pp.pasanganNama) + ' selesai! Kebahagiaan & Stamina 100%.' + ekstra
    };
  }
  /* ---------- P87 (Ide #7): Ulang Tahun Sendiri & 3 Paket Dekorasi Ruangan ---------- */
  var PAKET_DEKOR_ULTAH = [
    { id: 'dekor_hemat', tier: 1, nama: 'Dekorasi Balon & Pita Ceria (Di Rumah)', biaya: 250000, bahagia: 18, hubTeman: 5, ket: 'Hiasan balon warna-warni, banner Happy Birthday & kue bolu di ruangan' },
    { id: 'dekor_estetik', tier: 2, nama: 'Dekorasi Backdrop Pastel, Lampu Tumblr & Tart', biaya: 850000, bahagia: 32, hubTeman: 9, ket: 'Backdrop arch balon pastel estetik, lampu hangat & meja kue tart bertingkat' },
    { id: 'dekor_royal', tier: 3, nama: 'Dekorasi Royal Gold Glamour & Pesta Meriah', biaya: 2500000, bahagia: 50, hubTeman: 15, ket: 'Backdrop Shimmer Royal Gold, balon helium, bunga segar & prasmanan lengkap' }
  ];
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) window.KK_SEJARAH.daftar(PAKET_DEKOR_ULTAH, ['biaya'], 'harga'); /* P196: harga ikut tahun game */
  function rayakanUltahSendiri(S, paketId) {
    if (!S.diri || S.diri.posisi !== 'kos' || kabDi(S) !== S.kota) return '🏠 Perayaan & dekorasi ulang tahun hanya bisa diadakan saat kamu berada di rumah/kos domisilimu.';
    var pk = PAKET_DEKOR_ULTAH.filter(function (x) { return x.id === paketId; })[0] || PAKET_DEKOR_ULTAH[0];
    var by = g.KK_UANG.bayarPilihan(S, pk.biaya, 'Acara Ulang Tahun: ' + pk.nama, S._metodeBayar || 'bank');
    if (by !== true && !S._metodeBayar) by = g.KK_UANG.bayarPilihan(S, pk.biaya, 'Acara Ulang Tahun: ' + pk.nama, 'dompet');
    if (by !== true) return by;
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + pk.biaya;
    S.dekorasiAcara = {
      jenis: 'ultah',
      tier: pk.tier,
      nama: pk.nama,
      sampaiHari: S.hari + 2
    };
    S.diri.stamina = Math.max(100, g.KK_STAMINA_MAKS ? g.KK_STAMINA_MAKS(S) : 100);
    S.diri.kenyang = 100;
    S.diri.minum = 100;
    S.diri.rasaBersalah = 0;
    if (g.KK_HIDUP && g.KK_HIDUP.ubahStres) g.KK_HIDUP.ubahStres(S, -30);
    (S.keluarga || []).forEach(function (kl) { kl.bahagia = Math.min(100, (kl.bahagia || 80) + pk.bahagia); });
    (S.teman || []).slice(0, 8).forEach(function (t) { t.hubungan = Math.min(100, (t.hubungan || 50) + pk.hubTeman); });
    var kadoUang = pk.tier * (100000 + Math.floor(Math.random() * 150000));
    S.uang.dompet = (S.uang.dompet || 0) + kadoUang;
    return {
      ok: true,
      jenisAnim: 'ultah',
      tier: pk.tier,
      menit: 90,
      teks: '🎂 Perayaan Ulang Tahun dengan ' + pk.nama + ' (' + rp(pk.biaya) + ') berlangsung meriah! Ruangan rumahmu kini tampil terdekorasi & teman-teman memberi amplop kado ' + rp(kadoUang) + '!'
    };
  }
  /* ---------- P87 (Ide #1, #2, #3, #9, #10): Kebutuhan Rumah Habis Pakai, Laundry, Jas Hujan, E-Toll, Kasbon Warung & Pinjol ---------- */
  var KATALOG_KEBUTUHAN_RUMAH = [
    { id: 'galon_isi', jenis: 'galon', isi: 19, satuan: 'gelas', nama: 'Isi Ulang Air Galon RO 19L', harga: 6000, ket: '19 gelas air minum bersih di rumah' },
    { id: 'galon_aqua', jenis: 'galon', isi: 22, satuan: 'gelas', nama: 'Galon Aqua / Le Minerale Asli 19L', harga: 22000, sehat: 2, ket: '22 gelas air mineral pegunungan (+kesehatan)' },
    { id: 'gas_lpg3', jenis: 'lpg', isi: 15, satuan: '× masak', nama: 'Tabung Gas LPG 3kg (Melon)', harga: 22000, ket: 'Untuk 15× memasak dengan kompor gas di dapur' },
    { id: 'sabun_sampo', jenis: 'sabun', isi: 20, satuan: '× mandi', nama: 'Paket Sabun Mandi, Sampo & Odol', harga: 35000, ket: 'Stok 20× mandi wangi & segar maksimal' },
    { id: 'deterjen', jenis: 'deterjen', isi: 12, satuan: '× cuci', nama: 'Deterjen Cair & Pewangi Pakaian', harga: 25000, ket: 'Stok 12× mencuci baju kotor di rumah' }
  ];
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) window.KK_SEJARAH.daftar(KATALOG_KEBUTUHAN_RUMAH, ['harga'], 'harga'); /* P196: harga ikut tahun game */
  function siapkanKebutuhanRumah(S) {
    if (!S) return { galon: 19, lpg: 12, sabun: 18, deterjen: 10 };
    if (!S.kebutuhanRumah) S.kebutuhanRumah = { galon: 19, lpg: 12, sabun: 18, deterjen: 10 };
    return S.kebutuhanRumah;
  }
  function beliKebutuhanRumah(S, itemId) {
    var kb = siapkanKebutuhanRumah(S);
    var it = KATALOG_KEBUTUHAN_RUMAH.filter(function (x) { return x.id === itemId; })[0];
    if (!it) return 'Barang kebutuhan rumah tidak ditemukan.';
    var by = g.KK_UANG.bayarPilihan(S, it.harga, 'Kebutuhan Rumah: ' + it.nama, S._metodeBayar || 'dompet');
    if (by !== true && !S._metodeBayar) by = g.KK_UANG.bayarPilihan(S, it.harga, 'Kebutuhan Rumah: ' + it.nama, 'bank');
    if (by !== true) return by;
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + it.harga;
    kb[it.jenis] = (kb[it.jenis] || 0) + it.isi;
    if (it.sehat && S.diri) S.diri.kesehatan = batas((S.diri.kesehatan || 85) + it.sehat);
    var sat = it.satuan || '× pakai';
    return { ok: true, teks: '🛒 ' + it.nama + ' (' + rp(it.harga) + ') dibeli! Stok ' + it.jenis.toUpperCase() + ' kini: ' + kb[it.jenis] + ' ' + sat + '.' };
  }
  function cuciBajuSendiri(S) {
    if (!S || !S.diri) return 'Data karakter belum siap.';
    var istC = istriPenjagaCucian(S);
    if (istC) return 'Cucian rumah sudah diurus istrimu (' + (istC.nama || 'Istri') + '). Kamu tidak perlu mencuci.';
    if (S.diri.posisi !== 'kos') return 'Pulang ke rumah/kos dulu untuk mencuci baju.';
    var kotor = S.bajuKotor || 0;
    if (kotor <= 0) return 'Semua pakaianmu sudah bersih dan wangi!';
    var kb = siapkanKebutuhanRumah(S);
    if ((kb.deterjen || 0) > 0) {
      kb.deterjen--;
    } else {
      var hDtj = g.KK_HARGA ? g.KK_HARGA(S, 3000) : 3000; if (!bayarTunai(S, hDtj)) return 'Deterjen di rumah habis & uang dompet kurang untuk beli deterjen sachet (' + rp(hDtj) + ').';
    }
    var adaMesin = punya(S, 'mesincuci');
    if (adaMesin) catatPakai(S, 'mesincuci');
    var mnt = adaMesin ? 15 : 35;
    S.bajuKotor = 0;
    S.diri.kebersihan = batas((S.diri.kebersihan || 70) + 15);
    S.diri.stamina = batasS(S, (S.diri.stamina || 60) - (adaMesin ? 2 : 7));
    return {
      ok: true, menit: mnt, jenisAnim: 'cuci', pakaiMesin: adaMesin,
      teks: '🧺 Selesai mencuci ' + kotor + ' stel baju kotor ' + (adaMesin ? 'dengan Mesin Cuci (' + mnt + ' mnt)' : 'secara manual (' + mnt + ' mnt)') + '! Semua pakaian bersih & wangi (Sisa deterjen: ' + kb.deterjen + '×).'
    };
  }
  function laundryKiloan(S) {
    if (!S || !S.diri) return 'Data karakter belum siap.';
    var istL = istriPenjagaCucian(S);
    if (istL) return 'Cucian rumah sudah diurus istrimu (' + (istL.nama || 'Istri') + '). Tidak perlu ke laundry.';
    var kotor = S.bajuKotor || 0;
    if (kotor <= 0) return 'Tidak ada tumpukan baju kotor untuk dibawa ke laundry.';
    var kg = Math.max(2, Math.ceil(kotor * 0.7));
    var biaya = kg * 7000;
    var by = g.KK_UANG.bayarPilihan(S, biaya, 'Laundry Kiloan (' + kg + ' kg)', S._metodeBayar || 'dompet');
    if (by !== true && !S._metodeBayar) by = g.KK_UANG.bayarPilihan(S, biaya, 'Laundry Kiloan (' + kg + ' kg)', 'bank');
    if (by !== true) return by;
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + biaya;
    S.bajuKotor = 0;
    S.diri.kebersihan = batas((S.diri.kebersihan || 75) + 18);
    return {
      ok: true, menit: 12, jenisAnim: 'cuci', pakaiMesin: true,
      teks: '🏪 Laundry Kiloan Express (' + kg + ' kg · ' + rp(biaya) + ') selesai! Pakaian disetrika rapi & harum.'
    };
  }
  function punyaJasHujan(S) {
    if (!S) return false;
    return !!(S.jasHujan || (S.motor && S.motor.aksesoris && S.motor.aksesoris.jashujan) || (S.rumah && S.rumah.barang && S.rumah.barang.jashujan));
  }
  function beliJasHujan(S) {
    if (punyaJasHujan(S)) return 'Kamu sudah punya Jas Hujan! Jas hujan otomatis dipakai saat hujan turun.';
    var h = 85000;
    var by = g.KK_UANG.bayarPilihan(S, h, 'Beli Jas Hujan Ponco & Setelan Anti-Air', S._metodeBayar || 'dompet');
    if (by !== true && !S._metodeBayar) by = g.KK_UANG.bayarPilihan(S, h, 'Beli Jas Hujan Ponco & Setelan Anti-Air', 'bank');
    if (by !== true) return by;
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + h;
    S.jasHujan = true;
    if (S.motor) { S.motor.aksesoris = S.motor.aksesoris || {}; S.motor.aksesoris.jashujan = true; }
    return { ok: true, teks: '🧥 Jas Hujan Anti-Tembus (Rp85.000) berhasil dibeli! Sekarang otomatis terpakai di karakter & motor setiap kali hujan turun.' };
  }
  function siapkanEtoll(S) {
    if (!S) return { saldo: 0, internasional: true, riwayat: [] };
    if (!S.etoll) S.etoll = { saldo: 0, internasional: true, riwayat: [] };
    S.etoll.internasional = true;
    if (!Array.isArray(S.etoll.riwayat)) S.etoll.riwayat = [];
    if (typeof S.etoll.saldo !== 'number' || !isFinite(S.etoll.saldo)) S.etoll.saldo = 0;
    return S.etoll;
  }
  function infoEtoll(S, negOpt) {
    var et = siapkanEtoll(S);
    var saldoRp = Math.max(0, Math.round(et.saldo || 0));
    var LN = g.KK_LN;
    var neg = negOpt || ((LN && LN.negaraAktif) ? LN.negaraAktif(S) : 'id') || 'id';
    if (neg !== 'id' && LN && LN.infoMataUang && LN.dariRupiah && LN.formatNominalLokal) {
      var im = LN.infoMataUang(S, neg);
      if (im && im.asing) {
        var lok = LN.dariRupiah(S, saldoRp, im);
        var fmtLok = LN.formatNominalLokal(lok, im);
        return {
          internasional: true, saldoRp: saldoRp, neg: im.neg, mata: im.mata, simbol: im.simbol,
          namaNegara: im.namaNegara, bendera: (LN.NEGARA && LN.NEGARA[im.neg] && LN.NEGARA[im.neg].bendera) || '🌍',
          asing: true, saldoLokal: lok, formatLokal: fmtLok, formatRp: rp(saldoRp), im: im, riwayat: et.riwayat
        };
      }
    }
    return {
      internasional: true, saldoRp: saldoRp, neg: 'id', mata: 'IDR', simbol: 'Rp',
      namaNegara: 'Indonesia', bendera: '🇮🇩', asing: false,
      saldoLokal: saldoRp, formatLokal: rp(saldoRp), formatRp: rp(saldoRp), im: null, riwayat: et.riwayat
    };
  }
  function topupEtoll(S, nominal, opsi) {
    var et = siapkanEtoll(S);
    var jml = Math.max(10000, Math.round(+nominal || 50000));
    var opsiB = Object.assign({ rp: true }, opsi || {});
    var by = g.KK_UANG.bayarPilihan(S, jml, 'Top-Up E-Toll International', S._metodeBayar || 'bank', opsiB);
    if (by !== true && !S._metodeBayar) by = g.KK_UANG.bayarPilihan(S, jml, 'Top-Up E-Toll International', 'dompet', opsiB);
    if (by !== true) return by;
    if (S.hariIni) S.hariIni.pribadi = (S.hariIni.pribadi || 0) + jml;
    et.saldo = Math.round((et.saldo || 0) + jml);
    var inf = infoEtoll(S);
    et.riwayat.unshift({ n: S.hari || 0, ket: 'Top-Up E-Toll Int\'l (' + inf.mata + ')', jmlRp: jml, neg: inf.neg, mata: inf.mata });
    if (et.riwayat.length > 20) et.riwayat.length = 20;
    var tksJml = inf.asing && g.KK_LN && g.KK_LN.formatDariRp ? (g.KK_LN.formatDariRp(S, jml, { neg: inf.neg }) + ' / ' + rp(jml)) : rp(jml);
    return {
      ok: true, saldo: et.saldo, info: inf,
      teks: '🌐 Top-Up E-Toll International +' + tksJml + ' berhasil! Saldo kini: ' + inf.formatLokal + (inf.asing ? ' (≈ ' + inf.formatRp + ')' : '') + '.'
    };
  }
  function pakaiEtoll(S, tarif, ket) {
    var et = siapkanEtoll(S);
    var inf = infoEtoll(S);
    var tarifDasar = Math.max(0, Math.round(+tarif || 0));
    var idxNeg = (inf.asing && g.KK_LN && g.KK_LN.indeksHargaNegara) ? g.KK_LN.indeksHargaNegara(S, inf.neg) : 1;
    var tarifRp = Math.max(0, Math.round(tarifDasar * idxNeg));
    if ((et.saldo || 0) >= tarifRp) {
      et.saldo = Math.max(0, Math.round((et.saldo || 0) - tarifRp));
      var infBaru = infoEtoll(S);
      var tarifTeks = inf.asing && g.KK_LN && g.KK_LN.formatDariRp ? g.KK_LN.formatDariRp(S, tarifRp, { neg: inf.neg }) : rp(tarifRp);
      et.riwayat.unshift({ n: S.hari || 0, ket: (inf.bendera + ' ' + (ket || 'Gerbang Tol')), jmlRp: -tarifRp, neg: inf.neg, mata: inf.mata });
      if (et.riwayat.length > 20) et.riwayat.length = 20;
      return {
        ok: true, dariEtoll: true, internasional: true, tarifRp: tarifRp, sisa: et.saldo,
        tarifTeks: tarifTeks, sisaTeks: infBaru.formatLokal, info: infBaru,
        teks: '🌐 E-Toll International (' + (ket || 'Tol') + '): −' + tarifTeks + ' otomatis (Sisa ' + infBaru.formatLokal + ').'
      };
    }
    return { ok: false, sisa: et.saldo || 0, tarifRp: tarifRp, info: inf };
  }
  function siapkanKasbonPinjol(S) {
    if (!S) return { kasbon: { utang: 0, limit: 300000 }, pinjol: { pokok: 0, bunga: 0, totalTagihan: 0, limit: 15000000 } };
    S.kasbonWarung = S.kasbonWarung || { utang: 0, tempoHari: -1 };
    S.pinjol = S.pinjol || { pokok: 0, totalTagihan: 0, ambilHari: -1, tempoHari: -1, terorCount: 0 };
    var bungaPj = Math.max(0, (S.pinjol.totalTagihan || 0) - (S.pinjol.pokok || 0));
    return {
      kasbon: { utang: S.kasbonWarung.utang || 0, limit: 300000, tempoHari: S.kasbonWarung.tempoHari },
      pinjol: { pokok: S.pinjol.pokok || 0, bunga: bungaPj, totalTagihan: S.pinjol.totalTagihan || 0, limit: 15000000 }
    };
  }
  function siapkanRentalPs(S) {
    if (!S) return null;
    S.rentalPs = S.rentalPs || {
      aktif: false, lokasi: null, unit: [], kaset: {}, tvStok: 0, kwh: 25, padam: false, penjaga: 0,
      jualMinum: false, stokMinum: 0, tarif: { ps1: 3000, ps2: 5000, ps3: 8000, ps4: 12000, ps5: 20000, ps5disc: 20000 },
      kas: 0, hariIni: { pengunjung: 0, omzetSewa: 0, omzetMinum: 0, listrik: 0 }, total: { omzet: 0, laba: 0 }
    };
    return S.rentalPs;
  }
  function ambilKasbonWarung(S, nominal) {
    S.kasbonWarung = S.kasbonWarung || { utang: 0, tempoHari: -1 };
    var jml = Math.max(25000, Math.min(300000, Math.round(+nominal || 100000)));
    if ((S.kasbonWarung.utang || 0) + jml > 300000) return 'Limit Kasbon Warung Bu Siti maksimal Rp300.000 (utang saat ini ' + rp(S.kasbonWarung.utang || 0) + '). Lunasi dulu kasbon sebelumnya!';
    S.kasbonWarung.utang = (S.kasbonWarung.utang || 0) + jml;
    if (S.kasbonWarung.tempoHari < S.hari) S.kasbonWarung.tempoHari = S.hari + 7;
    S.uang = S.uang || { dompet: 0 };
    S.uang.dompet = (S.uang.dompet || 0) + jml;
    S.diri.kenyang = batas((S.diri.kenyang || 40) + 35);
    S.diri.minum = batas((S.diri.minum || 40) + 25);
    return { ok: true, teks: '📒 Kasbon Warung Bu Siti ' + rp(jml) + ' dicatat di buku bon (Tanpa bunga, jatuh tempo 7 hari) + dapat nasi bungkus hangat!' };
  }
  function bayarKasbonWarung(S) {
    if (!S.kasbonWarung || !(S.kasbonWarung.utang > 0)) return 'Tidak ada utang kasbon di Warung Bu Siti.';
    var u = S.kasbonWarung.utang;
    var by = g.KK_UANG.bayarPilihan(S, u, 'Lunasi Kasbon Warung Bu Siti', S._metodeBayar || 'dompet');
    if (by !== true && !S._metodeBayar) by = g.KK_UANG.bayarPilihan(S, u, 'Lunasi Kasbon Warung Bu Siti', 'bank');
    if (by !== true) return by;
    S.kasbonWarung = { utang: 0, tempoHari: -1 };
    if (S.eko) S.eko.reputasi = Math.min(100, (S.eko.reputasi || 68) + 3);
    return { ok: true, teks: '✅ Kasbon Warung Bu Siti sebesar ' + rp(u) + ' LUNAS! Bu Siti senang & percaya penuh padamu.' };
  }
  function ambilPinjol(S, nominal) {
    S.pinjol = S.pinjol || { pokok: 0, totalTagihan: 0, ambilHari: -1, tempoHari: -1, terorCount: 0 };
    var jml = Math.max(500000, Math.min(15000000, Math.round(+nominal || 2000000)));
    if ((S.pinjol.totalTagihan || 0) + jml > 15000000) return 'Limit maksimal Pinjol Cepat Cair adalah Rp15.000.000 (tagihan berjalan: ' + rp(S.pinjol.totalTagihan || 0) + ').';
    var bungaAwal = Math.round(jml * 0.12); /* bunga & biaya layanan 12% untuk 14 hari */
    S.pinjol.pokok = (S.pinjol.pokok || 0) + jml;
    S.pinjol.totalTagihan = (S.pinjol.totalTagihan || 0) + jml + bungaAwal;
    S.pinjol.ambilHari = S.hari;
    S.pinjol.tempoHari = S.hari + 14;
    S.bank.saldo += jml;
    S.bank.mutasi.unshift({ n: S.hari, ket: '⚡ Pencairan Pinjol Cepat Cair (Tempo 14 hr)', jml: jml });
    return { ok: true, teks: '⚡ Pinjol Cepat Cair ' + rp(jml) + ' langsung masuk ke rekening! Total tagihan ' + rp(S.pinjol.totalTagihan) + ' (Jatuh tempo 14 hari — hati-hati teror Debt Collector ke kontak teman jika menunggak!).' };
  }
  function bayarPinjol(S, nominal) {
    if (!S.pinjol || !(S.pinjol.totalTagihan > 0)) return 'Tidak ada tagihan Pinjol aktif.';
    var tagih = S.pinjol.totalTagihan;
    var byr = nominal === 'lunas' ? tagih : Math.min(tagih, Math.max(100000, Math.round(+nominal || tagih)));
    var by = g.KK_UANG.bayarPilihan(S, byr, 'Bayar Tagihan Pinjol', S._metodeBayar || 'bank');
    if (by !== true && !S._metodeBayar) by = g.KK_UANG.bayarPilihan(S, byr, 'Bayar Tagihan Pinjol', 'dompet');
    if (by !== true) return by;
    S.pinjol.totalTagihan = Math.max(0, tagih - byr);
    if (S.pinjol.totalTagihan <= 0) {
      S.pinjol = { pokok: 0, totalTagihan: 0, ambilHari: -1, tempoHari: -1, terorCount: 0 };
      if (g.KK_HIDUP && g.KK_HIDUP.ubahStres) g.KK_HIDUP.ubahStres(S, -18);
      return { ok: true, teks: '🎉 Tagihan Pinjol LUNAS TOTAL! Tidak ada lagi bunga berjalan maupun ancaman Debt Collector.' };
    }
    return { ok: true, teks: 'Cicilan Pinjol dibayar ' + rp(byr) + '. Sisa tagihan: ' + rp(S.pinjol.totalTagihan) + '.' };
  }
  /* ---------- P84 (Fase C): Tingkat Kebersihan, Mandi (Centong/Shower/Bathtub) & WC (Jongkok/Duduk) ---------- */
  var ALAT_MANDI = [
    { id: 'centong', nama: 'Bak Mandi & Gayung (Centong)', harga: 250000, bersih: 75, stamina: 4, stres: 4, ket: 'Mandi tradisional segar dengan bak air & gayung/centong' },
    { id: 'shower', nama: 'Shower Modern + Water Heater', harga: 1350000, bersih: 92, stamina: 9, stres: 8, ket: 'Pancuran shower hangat, cepat bersih & bikin bugar' },
    { id: 'bathtub', nama: 'Bathtub Porcelain Mewah', harga: 6800000, bersih: 100, stamina: 16, stres: 15, ket: 'Berendam busa hangat mewah, kebersihan 100% & anti stres' }
  ];
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) window.KK_SEJARAH.daftar(ALAT_MANDI, ['harga'], 'harga'); /* P196: harga ikut tahun game */
  var ALAT_WC = [
    { id: 'jongkok', nama: 'WC Jongkok Keramik', harga: 450000, stamina: 2, ket: 'WC jongkok standar dengan bak air & gayung' },
    { id: 'duduk', nama: 'WC Duduk Flush Modern', harga: 1850000, stamina: 5, ket: 'Kloset duduk nyaman dengan jet shower higienis' }
  ];
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) window.KK_SEJARAH.daftar(ALAT_WC, ['harga'], 'harga'); /* P196: harga ikut tahun game */
  function infoKamarMandi(S) {
    if (!S || !S.rumah) return { mandi: 'centong', wc: 'jongkok', bisaUbah: false };
    var hid = String(S.rumah.hunianId || ''), jns = S.rumah.jenis || 'kos';
    var isKos = tempat(S) === 'kos';
    if (isKos) {
      /* Jika kos, fasilitas kamar mandi mengikuti jenis kosnya */
      var eks = /eksklusif|vip|apart/i.test(hid);
      var ac = /ac/i.test(hid);
      return { mandi: eks ? 'shower' : ac ? 'shower' : 'centong', wc: (eks || ac) ? 'duduk' : 'jongkok', bisaUbah: false };
    }
    if (!S.rumah.kamarMandi) {
      var mewah = /mewah|villa/i.test(hid) || S.rumah.tipe === 'mewah' || S.rumah.tipe === 'besar';
      var apt = /apart|minimalis|cluster/i.test(hid) || jns === 'rumah';
      S.rumah.kamarMandi = {
        mandi: mewah ? 'bathtub' : apt ? 'shower' : 'centong',
        wc: (mewah || apt) ? 'duduk' : 'jongkok'
      };
    }
    return { mandi: S.rumah.kamarMandi.mandi || 'centong', wc: S.rumah.kamarMandi.wc || 'jongkok', bisaUbah: true };
  }
  function instalKamarMandi(S, kategori, id) {
    var km = infoKamarMandi(S);
    if (!km.bisaUbah) return 'Kamar mandi kos mengikuti tipe kosmu. Pindah ke kontrakan, apartemen, atau rumah sendiri untuk instal/ganti kamar mandi.';
    var list = kategori === 'wc' ? ALAT_WC : ALAT_MANDI;
    var item = list.filter(function (x) { return x.id === id; })[0];
    if (!item) return 'Perlengkapan kamar mandi tidak dikenal.';
    if (km[kategori] === id) return item.nama + ' sudah terpasang di kamar mandimu.';
    var by = bayarBelanja(S, item.harga, 'Instal Kamar Mandi: ' + item.nama, 'bank');
    if (by !== true) return by;
    S.rumah.kamarMandi = S.rumah.kamarMandi || { mandi: km.mandi, wc: km.wc };
    S.rumah.kamarMandi[kategori] = id;
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + item.harga;
    return { ok: true, teks: '🛁 ' + item.nama + ' berhasil dipasang di kamar mandimu (' + rp(item.harga) + ')!' };
  }
  function mandi(S) {
    if (!S || !S.diri) return 'Data karakter belum siap.';
    var H = S.hotelAktif && S.hotelAktif.id ? S.hotelAktif : null;
    if (H) {
      var isJacuzzi = (H.kelas || 1) >= 4;
      S.diri.kebersihan = 100;
      S.diri.buangAir = 0;
      S.diri.stamina = batasS(S, (S.diri.stamina || 0) + (isJacuzzi ? 18 : 10));
      S.diri.kesehatan = batas((S.diri.kesehatan == null ? 100 : S.diri.kesehatan) + (isJacuzzi ? 6 : 2));
      if (g.KK_HIDUP && g.KK_HIDUP.ubahStres) g.KK_HIDUP.ubahStres(S, -(isJacuzzi ? 10 : 6));
      return {
        ok: true, tipe: isJacuzzi ? 'bathtub' : 'shower', nama: isJacuzzi ? 'Jacuzzi Hotel' : 'Shower Hotel',
        menit: isJacuzzi ? 25 : 15,
        teks: (isJacuzzi ? '🛁 Berendam air hangat Jacuzzi mewah & WC di ' : '🚿 Mandi air hangat & WC di ') + H.nama + '! Kebersihan 100% & lega.'
      };
    }
    if (S.diri.posisi !== 'kos' || kabDi(S) !== S.kota) {
      return '🚿 Kamu sedang di luar rumah/kota. Pulang ke rumah atau check-in hotel dulu untuk mandi.';
    }
    var km = infoKamarMandi(S);
    var mObj = ALAT_MANDI.filter(function (x) { return x.id === km.mandi; })[0] || ALAT_MANDI[0];
    var literMandi = mObj.id === 'bathtub' ? 150 : mObj.id === 'shower' ? 45 : 25;
    if (g.KK_REAL && g.KK_REAL.pakaiAir && !g.KK_REAL.pakaiAir(S, literMandi)) return '🚰 Air PDAM mati dan stok air habis! Beli air tangki di Layanan > Rumah, Air & Daya PLN.';
    var kb = siapkanKebutuhanRumah(S);
    var adaSabun = (kb.sabun || 0) > 0;
    if (adaSabun) kb.sabun--;
    var bersihTambah = adaSabun ? mObj.bersih : Math.round(mObj.bersih * 0.65);
    S.diri.kebersihan = batas(Math.max(S.diri.kebersihan || 0, bersihTambah === 100 ? 100 : Math.min(100, (S.diri.kebersihan || 0) + bersihTambah)));
    S.diri.buangAir = 0;
    S.diri.stamina = batasS(S, (S.diri.stamina || 0) + mObj.stamina);
    if (g.KK_HIDUP && g.KK_HIDUP.ubahStres) g.KK_HIDUP.ubahStres(S, -mObj.stres);
    return {
      ok: true, tipe: mObj.id, nama: mObj.nama, menit: mObj.id === 'bathtub' ? 25 : 15,
      teks: '🚿 Selesai mandi (' + mObj.nama + ')! Kebersihan ' + Math.round(S.diri.kebersihan) + '%' + (adaSabun ? (' · Sisa Sabun/Sampo: ' + kb.sabun + 'x.') : ' (⚠️ Sabun & sampo habis, beli di Kebutuhan Rumah agar bersih 100%).')
    };
  }
  function buangAir(S) {
    if (!S || !S.diri) return 'Data karakter belum siap.';
    var H = S.hotelAktif && S.hotelAktif.id ? S.hotelAktif : null;
    if (H) {
      S.diri.buangAir = 0;
      S.diri.stamina = batasS(S, (S.diri.stamina || 0) + 3);
      return { ok: true, tipe: 'duduk', nama: 'WC Hotel', menit: 8, teks: '🚽 Selesai buang air di kamar mandi ' + H.nama + '! Perut lega & siap lanjut aktivitas.' };
    }
    if (S.diri.posisi !== 'kos' || kabDi(S) !== S.kota) {
      S.diri.buangAir = 0;
      S.diri.stamina = batasS(S, (S.diri.stamina || 0) + 2);
      if (S.kabinMobil) S.kabinMobil.udara = 100;
      return { ok: true, tipe: 'umum', nama: 'Toilet Umum / SPBU / Rest Area', menit: 8, teks: '🚽 Selesai buang air di toilet umum (SPBU / Rest Area / Masjid)! Perut lega & siap lanjut jalan.' };
    }
    var km = infoKamarMandi(S);
    var wObj = ALAT_WC.filter(function (x) { return x.id === km.wc; })[0] || ALAT_WC[0];
    if (g.KK_REAL && g.KK_REAL.pakaiAir && !g.KK_REAL.pakaiAir(S, 8)) return '🚰 Air habis, tidak bisa menyiram. Beli air tangki dulu.';
    S.diri.buangAir = 0;
    S.diri.stamina = batasS(S, (S.diri.stamina || 0) + wObj.stamina);
    return { ok: true, tipe: wObj.id, nama: wObj.nama, menit: 8, teks: '🚽 Selesai buang air di ' + wObj.nama + '! Perut lega & siap lanjut aktivitas.' };
  }

  function faktorPromo(S, opsi) {
    /* P82 (Fase A): Mode Promo manual dihapus, diganti Sistem Keramaian Dinamis (Hari Rame / Normal / Sepi) */
    if (g.KK_DUNIA && g.KK_DUNIA.faktorKeramaian) return g.KK_DUNIA.faktorKeramaian(S, opsi);
    if (g.KK_KAL && g.KK_KAL.apakahRamadan && g.KK_KAL.apakahRamadan(S.hari) > 0) return 1.6;
    return 1;
  }
  function hapusKeluarga(S, id) {
    S.keluarga = (S.keluarga || []).filter(function (x) { return x.id !== id; });
    return true;
  }

  /* ---------- sewakan barang yang dimiliki (PS1-PS5, motor nganggur, mobil, tablet, laptop, kamera, sepeda) ---------- */
  var TARIF_SEWA_KONSOL = { ps1: 25000, ps2: 35000, ps3: 55000, ps4: 85000, ps5: 150000, ps5disc: 165000 };
  function daftarBisaDisewa(S) {
    var list = [], sw = S.sewaBarang || {};
    /* konsol PlayStation */
    Object.keys((S.game && S.game.konsol) || {}).forEach(function (id) {
      var k = S.game.konsol[id], kunci = 'konsol:' + id;
      list.push({ kunci: kunci, nama: k.nama, kat: 'Rental PS', tarif: TARIF_SEWA_KONSOL[id] || 50000, aktif: !!sw[kunci], ket: 'Disewa harian oleh anak kos/tetangga sekitar' });
    });
    /* motor di armada */
    var armada = S.armadaMotor || (S.motor ? [S.motor] : []);
    armada.forEach(function (m, idx) {
      var kunci = 'motor:' + idx;
      var tarif = Math.max(45000, Math.min(350000, Math.round((m.harga || m.hargaBeli || 18000000) * 0.0032 / 5000) * 5000));
      var ketMtr = sw[kunci]
        ? 'Sedang disewa orang (tidak bisa dipakai narik ojol selama disewakan)'
        : (idx === (S.motorAktif || 0) ? 'Motor utama · selama disewakan tidak bisa dipakai ngojol' : 'Motor cadangan armada · lepas kunci harian');
      list.push({ kunci: kunci, nama: m.nama + (armada.length > 1 ? ' (Motor #' + (idx + 1) + ')' : ''), kat: 'Rental Motor', tarif: tarif, aktif: !!sw[kunci], ket: ketMtr });
    });
    /* semua mobil di armada */
    var armadaC = S.armadaMobil || (S.mobil ? [S.mobil] : []);
    var supirAktifMap = {};
    if (S.travel && S.travel.supir) {
      S.travel.supir.forEach(function (sp) {
        if (sp && sp.aktif && sp.mobilIdx != null) supirAktifMap[sp.mobilIdx] = sp.nama;
      });
    }
    armadaC.forEach(function (mb, idx) {
      var kunciM = 'mobil:' + idx;
      if (supirAktifMap[idx] && sw[kunciM]) delete sw[kunciM];
      var tarifM = Math.max(220000, Math.min(2500000, Math.round((mb.harga || mb.hargaBeli || 200000000) * 0.0014 / 10000) * 10000));
      var ketM = supirAktifMap[idx]
        ? ('Sedang dipakai Supir Travel ' + supirAktifMap[idx] + ' (tidak bisa disewakan bersamaan)')
        : (idx === (S.mobilAktif || 0) ? 'Mobil utama · lepas kunci harian dalam kota' : 'Mobil cadangan armada · lepas kunci harian');
      list.push({ kunci: kunciM, nama: mb.nama + (armadaC.length > 1 ? ' (Mobil #' + (idx + 1) + ')' : ''), kat: 'Rental Mobil', tarif: tarifM, aktif: !!sw[kunciM], terkunciSupir: supirAktifMap[idx] || '', ket: ketM });
    });
    /* tablet & laptop di S.gadget */
    Object.keys(S.gadget || {}).forEach(function (id) {
      var gm = gadgetModel(id);
      if (!gm || !gm.sewaHarian) return;
      var kunci = 'gadget:' + id;
      list.push({ kunci: kunci, nama: gm.nama, kat: 'Sewa Gadget', tarif: gm.sewaHarian, aktif: !!sw[kunci], ket: 'Disewa mahasiswa / pekerja lepas harian' });
    });
    /* barang rumah/toko yang punya sewaHarian (Sepeda Polygon, DJI Osmo Action, Proyektor) */
    N.barangRumah.forEach(function (b) {
      if (!b.sewaHarian || !punya(S, b.id)) return;
      var kunci = 'barang:' + b.id;
      list.push({ kunci: kunci, nama: b.nama + ' (' + b.merek + ')', kat: 'Sewa Alat', tarif: b.sewaHarian, aktif: !!sw[kunci], ket: 'Disewakan harian lewat komunitas lokal' });
    });
    return list;
  }
  function toggleSewaBarang(S, kunci) {
    S.sewaBarang = S.sewaBarang || {};
    if (!S.sewaBarang[kunci] && String(kunci || '').indexOf('motor:') === 0) {
      var idxMt = +String(kunci).slice(6);
      if (S.ojek && S.ojek.online && S.ojek.mode !== 'mobil' && S.ojek.mode !== 'pikap' && idxMt === (S.motorAktif || 0)) {
        return 'Motor ini sedang dipakai narik ojol! Berhenti narik dulu jika ingin menyewakannya.';
      }
      S.sewaBarang[kunci] = true;
      /* jika motor utama disewakan dan ada motor lain yang tidak disewakan, otomatis alihkan motor utama */
      if (idxMt === (S.motorAktif || 0) && S.armadaMotor && S.armadaMotor.length > 1 && g.KK_MOTOR && g.KK_MOTOR.pilihAktif) {
        for (var mi = 0; mi < S.armadaMotor.length; mi++) {
          if (mi !== idxMt && !S.sewaBarang['motor:' + mi]) { g.KK_MOTOR.pilihAktif(S, mi); break; }
        }
      }
      return true;
    }
    if (!S.sewaBarang[kunci] && String(kunci || '').indexOf('mobil:') === 0) {
      var idxM = +String(kunci).slice(6);
      if (idxM === (S.mobilAktif || 0) && ((S.ojek && S.ojek.online && (S.ojek.mode === 'mobil' || S.ojek.mode === 'pikap')) || (S.travel && S.travel.aktif))) {
        return 'Mobil ini sedang kamu pakai jalan (GoCar/Travel)! Berhenti dulu sebelum menyewakannya.';
      }
      if (S.travel && S.travel.supir) {
        var spPakai = S.travel.supir.filter(function (sp) { return sp && sp.aktif && sp.mobilIdx === idxM; })[0];
        if (spPakai) return 'Mobil ini sedang dipakai Supir Travel ' + spPakai.nama + '. Alihkan mobil supir dulu di aplikasi Travel jika ingin disewakan.';
      }
      S.sewaBarang[kunci] = true;
      if (idxM === (S.mobilAktif || 0) && S.armadaMobil && S.armadaMobil.length > 1 && g.KK_MOBIL && g.KK_MOBIL.pilihAktif) {
        for (var ci = 0; ci < S.armadaMobil.length; ci++) {
          if (ci !== idxM && !S.sewaBarang['mobil:' + ci]) { g.KK_MOBIL.pilihAktif(S, ci); break; }
        }
      }
      return true;
    }
    S.sewaBarang[kunci] = !S.sewaBarang[kunci];
    if (!S.sewaBarang[kunci]) delete S.sewaBarang[kunci];
    return true;
  }

  /* ---------- USAHA RENTAL PLAYSTATION DETAIL (Konsol, TV, Kaset Game, Penjaga, Jualan Minuman, Token PLN, Lokasi Ruko Terpisah / Ruko 2 Lantai) ---------- */
  function infoLokasiRental(id) {
    var list = (N.rentalPsConfig && N.rentalPsConfig.lokasi) || [];
    return list.filter(function (x) { return x.id === id; })[0] || list[0];
  }
  function bukaRentalPs(S, lokasiId) {
    var rpCfg = N.rentalPsConfig, lok = infoLokasiRental(lokasiId);
    if (!lok) return 'Lokasi rental tidak ditemukan.';
    if (S.rentalPs && S.rentalPs.aktif && S.rentalPs.lokasi === lokasiId) return 'Rental PS sudah aktif di lokasi ini.';
    if (lok.butuhRuko2Lantai && (!S.usaha || !S.usaha.ruko2Lantai)) {
      return 'Untuk menempatkan Rental PS di Lantai 2, sewa/upgrade ke Ruko 2 Lantai terlebih dahulu (bisa dari tombol di bawah atau aplikasi Usaha).';
    }
    var biaya = lok.biayaBuka + (lok.butuhRuko2Lantai ? 0 : lok.sewaBulan);
    if (S.bank.saldo < biaya) return 'Saldo rekening tidak cukup untuk membuka Rental PS di ' + lok.nama + ' (' + rp(biaya) + ').';
    S.bank.saldo -= biaya;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Buka Usaha Rental PS (' + lok.nama + ')', jml: -biaya });
    S.rentalPs.aktif = true;
    S.rentalPs.lokasi = lok.id;
    S.rentalPs.tutupSementara = false;
    if (S.rentalPs.jamBuka == null) S.rentalPs.jamBuka = 9;
    if (S.rentalPs.jamTutup == null) S.rentalPs.jamTutup = 23;
    if (S.rentalPs.kwh < 25) S.rentalPs.kwh = 25;
    S.rentalPs.padam = false;
    return true;
  }
  function toggleTutupRentalPs(S) {
    if (!S.rentalPs || !S.rentalPs.aktif) return 'Usaha Rental PS belum dibuka.';
    S.rentalPs.tutupSementara = !S.rentalPs.tutupSementara;
    return true;
  }
  function tutupUsahaRentalPs(S) {
    if (!S.rentalPs || !S.rentalPs.aktif) return 'Usaha Rental PS belum aktif.';
    S.game = S.game || { konsol: {}, kaset: {} };
    S.game.konsol = S.game.konsol || {};
    var balik = 0;
    (S.rentalPs.unit || []).forEach(function (u) {
      if (u && u.konsolId && (!S.game.konsol[u.konsolId] || typeof S.game.konsol[u.konsolId] !== 'object')) {
        var kmU = konsolModel(u.konsolId) || { id: u.konsolId, nama: u.nama || u.konsolId.toUpperCase(), merek: 'Sony', harga: u.harga || 3500000 };
        S.game.konsol[u.konsolId] = {
          id: kmU.id, nama: kmU.nama, merek: kmU.merek || 'Sony',
          hargaBeli: kmU.harga || u.harga || 3500000, dibeli: S.hari || 0, pakai: 10,
          bekas: true, kondisi: 'Ex-Rental Terawat', ketKondisi: 'Unit eks usaha rental PS',
          tahun: kmU.tahun ? kmU.tahun[0] : 2022, kelengkapan: kmU.kelengkapan || 'Unit + stik + kabel'
        };
        if (S.rumah && S.rumah.barang) S.rumah.barang[u.konsolId] = true;
        balik++;
      }
    });
    var sisaKas = S.rentalPs.kas || 0;
    if (sisaKas > 0) {
      S.bank.saldo += sisaKas;
      S.bank.mutasi.unshift({ n: S.hari, ket: 'Pencairan sisa Kas Rental PS (tutup usaha)', jml: sisaKas });
      S.rentalPs.kas = 0;
    }
    S.rentalPs.unit = [];
    S.rentalPs.aktif = false;
    S.rentalPs.tutupSementara = false;
    S.rentalPs.penjaga = 0;
    return { ok: true, teks: 'Usaha Rental PS resmi ditutup.' + (balik ? ' ' + balik + ' unit konsol dipindahkan ke koleksi rumah.' : '') + (sisaKas > 0 ? ' Sisa kas ' + rp(sisaKas) + ' dicairkan ke rekening.' : '') };
  }
  function tarikKasRentalPs(S, tujuan) {
    if (!S.rentalPs) return 'Usaha Rental PS belum dibuka.';
    var j = Math.round(S.rentalPs.kas || 0);
    if (j <= 0) return 'Kas Rental PS masih kosong.';
    S.rentalPs.kas = 0;
    if (tujuan === 'dompet') {
      S.uang = S.uang || { kecil: 0, besar: 0, dompet: 0 };
      S.uang.dompet = (S.uang.dompet || 0) + j;
      return { ok: true, jml: j, teks: 'Kas Rental PS ' + rp(j) + ' diambil ke dompet pribadi.' };
    }
    S.bank.saldo += j;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Tarik Kas Usaha Rental PS', jml: j });
    return { ok: true, jml: j, teks: 'Kas Rental PS ' + rp(j) + ' disetor ke rekening bank.' };
  }
  function aturJamRentalPs(S, apa, d) {
    if (!S.rentalPs || !S.rentalPs.aktif) return 'Buka usaha Rental PS dulu.';
    var jb = S.rentalPs.jamBuka != null ? S.rentalPs.jamBuka : 9;
    var jt = S.rentalPs.jamTutup != null ? S.rentalPs.jamTutup : 23;
    if (apa === 'buka') jb = Math.max(5, Math.min(jt - 2, jb + d));
    else jt = Math.max(jb + 2, Math.min(24, jt + d));
    S.rentalPs.jamBuka = jb;
    S.rentalPs.jamTutup = jt;
    return true;
  }
  function beliTvRentalPs(S) {
    if (!S.rentalPs || !S.rentalPs.aktif) return 'Buka usaha Rental PS dulu.';
    var h = (N.rentalPsConfig && N.rentalPsConfig.hargaTvUnit) || 1950000;
    if (S.bank.saldo < h) return 'Saldo rekening tidak cukup untuk membeli TV LED 32" Rental (' + rp(h) + ').';
    S.bank.saldo -= h;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Beli TV LED 32" untuk Rental PS', jml: -h });
    S.rentalPs.tvStok = (S.rentalPs.tvStok || 0) + 1;
    return true;
  }
  var LEVEL_TEMPAT_RPS = [
    { lv: 1, nama: 'Ruang Standar', maksUnit: 8, multRamai: 1.0, biayaUp: 12000000, ket: 'Maks 8 bilik · Kipas & kursi standar' },
    { lv: 2, nama: 'AC + Sofa Gaming', maksUnit: 12, multRamai: 1.18, biayaUp: 28000000, ket: 'Maks 12 bilik · Ruangan sejuk AC + sofa empuk' },
    { lv: 3, nama: 'VIP Lounge & Audio', maksUnit: 18, multRamai: 1.36, biayaUp: 65000000, ket: 'Maks 18 bilik · Bilik VIP + sound system mantap' },
    { lv: 4, nama: 'Esports Arena Pro', maksUnit: 24, multRamai: 1.56, biayaUp: 0, ket: 'Maks 24 bilik · Arena turnamen & lounge premium' }
  ];
  var SHIFT_PENJAGA_RPS = {
    pagi: { id: 'pagi', nama: 'Pagi (08.00–16.00)', jamA: 8, jamB: 16, mult: 0.95 },
    sore: { id: 'sore', nama: 'Sore (15.00–23.00)', jamA: 15, jamB: 23, mult: 1.12 },
    penuh: { id: 'penuh', nama: 'Full (09.00–23.00)', jamA: 9, jamB: 23, mult: 1.18 },
    malam: { id: 'malam', nama: 'Malam (18.00–24.00)', jamA: 18, jamB: 24, mult: 1.08 }
  };
  function infoLevelRentalPs(lv) {
    return LEVEL_TEMPAT_RPS[Math.max(0, Math.min(LEVEL_TEMPAT_RPS.length - 1, (lv || 1) - 1))];
  }
  function tambahUnitRentalPs(S, cara, konsolId) {
    if (!S.rentalPs || !S.rentalPs.aktif) return 'Buka usaha Rental PS terlebih dahulu.';
    var lvInfo = infoLevelRentalPs(S.rentalPs.levelTempat || 1);
    if (S.rentalPs.unit.length >= lvInfo.maksUnit) return 'Kapasitas ' + lvInfo.nama + ' penuh (maks ' + lvInfo.maksUnit + ' bilik). Upgrade tempat atau pindah lokasi lebih besar!';
    var km = konsolModel(konsolId);
    if (!km) return 'Tipe konsol tidak dikenal.';
    var thnU = g.KK_KAL && g.KK_KAL.tgl ? g.KK_KAL.tgl(S.hari).y : 2020;
    if ((konsolId === 'ps5' || konsolId === 'ps5disc') && thnU < 2021) return 'PS5 baru rilis resmi di Indonesia mulai tahun 2021.';
    var hTv = (N.rentalPsConfig && N.rentalPsConfig.hargaTvUnit) || 1950000;
    if (cara === 'pindah') {
      if (!punyaKonsol(S, konsolId)) return 'Kamu belum punya ' + km.nama + ' di koleksi pribadimu.';
      if ((S.rentalPs.tvStok || 0) <= 0) {
        if (S.bank.saldo < hTv) return 'Butuh 1 unit TV LED untuk bilik rental (' + rp(hTv) + '). Saldo rekening tidak cukup.';
        S.bank.saldo -= hTv;
        S.bank.mutasi.unshift({ n: S.hari, ket: 'Beli TV LED 32" bilik Rental PS', jml: -hTv });
      } else {
        S.rentalPs.tvStok--;
      }
      delete S.game.konsol[konsolId];
      if (S.rumah && S.rumah.barang) delete S.rumah.barang[konsolId];
    } else {
      /* beli paket langsung Konsol + TV LED + 2 Stik untuk bilik rental */
      var hKonsol = km.harga || Math.round((km.min + km.maks) / 2);
      var pakaiTvStok = (S.rentalPs.tvStok || 0) > 0;
      var totalPaket = hKonsol + (pakaiTvStok ? 0 : hTv);
      if (S.bank.saldo < totalPaket) return 'Saldo rekening tidak cukup untuk membeli paket bilik ' + km.nama + (pakaiTvStok ? '' : ' + TV LED') + ' (' + rp(totalPaket) + ').';
      S.bank.saldo -= totalPaket;
      S.bank.mutasi.unshift({ n: S.hari, ket: 'Beli bilik Rental: ' + km.nama + (pakaiTvStok ? '' : ' + TV LED'), jml: -totalPaket });
      if (pakaiTvStok) S.rentalPs.tvStok--;
    }
    var noUnit = S.rentalPs.unit.length + 1;
    S.rentalPs.unit.push({
      id: 'rps' + S.hari + '-' + noUnit + '-' + Math.floor(Math.random() * 99),
      konsolId: km.id,
      nama: 'Bilik #' + noUnit + ' · ' + km.nama.replace(' Original', ''),
      watt: (km.watt || 0.12) + 0.05 /* konsol + TV LED */
    });
    return true;
  }
  function aturTarifRentalPs(S, konsolId, d) {
    if (!S.rentalPs) return false;
    var cur = S.rentalPs.tarif[konsolId] || 10000;
    S.rentalPs.tarif[konsolId] = Math.max(2000, Math.min(40000, cur + d * 1000));
    return true;
  }
  function beliKasetRentalPs(S, gameId) {
    if (!S.rentalPs || !S.rentalPs.aktif) return 'Buka usaha Rental PS dulu.';
    var gm = gameModel(gameId); if (!gm) return 'Kaset game tidak ditemukan.';
    var thn = g.KK_KAL && g.KK_KAL.tgl ? g.KK_KAL.tgl(S.hari).y : 2020;
    if ((gm.konsol === 'ps5' && thn < 2021) || (gm.tahun && gm.tahun > thn)) return gm.nama + ' belum rilis di tahun ' + thn + '.';
    if (S.rentalPs.kaset[gameId]) return gm.nama + ' sudah tersedia di rak kaset Rental PS.';
    if (S.bank.saldo < gm.harga) return 'Saldo rekening tidak cukup untuk membeli kaset ' + gm.nama + ' (' + rp(gm.harga) + ').';
    S.bank.saldo -= gm.harga;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Kaset Rental PS: ' + gm.nama, jml: -gm.harga });
    S.rentalPs.kaset[gameId] = true;
    return true;
  }
  function aturPenjagaRentalPs(S, d) {
    if (!S.rentalPs || !S.rentalPs.aktif) return 'Buka usaha Rental PS dulu.';
    var baru = Math.max(0, Math.min(6, (S.rentalPs.penjaga || 0) + d));
    S.rentalPs.penjaga = baru;
    if (!S.rentalPs.gajiPenjaga) S.rentalPs.gajiPenjaga = (N.rentalPsConfig && N.rentalPsConfig.gajiPenjaga) || 1350000;
    if (!S.rentalPs.shiftPenjaga) S.rentalPs.shiftPenjaga = 'penuh';
    return true;
  }
  function jualUnitRentalPs(S, idx) {
    if (!S.rentalPs || !S.rentalPs.aktif) return 'Usaha Rental PS belum aktif.';
    var u = S.rentalPs.unit && S.rentalPs.unit[idx];
    if (!u) return 'Unit bilik tidak ditemukan.';
    var km = konsolModel(u.konsolId);
    var hKon = km ? (km.harga || Math.round(((km.min || 1000000) + (km.maks || 2000000)) / 2)) : 1500000;
    var hTv = (N.rentalPsConfig && N.rentalPsConfig.hargaTvUnit) || 1950000;
    var hargaJual = Math.round((hKon + hTv) * 0.65 / 50000) * 50000;
    S.rentalPs.unit.splice(idx, 1);
    S.rentalPs.kas = (S.rentalPs.kas || 0) + hargaJual;
    return { ok: true, harga: hargaJual, teks: 'Unit ' + u.nama + ' terjual ' + rp(hargaJual) + ', masuk ke Kas Rental PS!' };
  }
  function aturGajiPenjagaRentalPs(S, d) {
    if (!S.rentalPs || !S.rentalPs.aktif) return 'Buka usaha Rental PS dulu.';
    var cur = S.rentalPs.gajiPenjaga || ((N.rentalPsConfig && N.rentalPsConfig.gajiPenjaga) || 1350000);
    S.rentalPs.gajiPenjaga = Math.max(1000000, Math.min(5000000, cur + d * 100000));
    return true;
  }
  function aturShiftPenjagaRentalPs(S, shift) {
    if (!S.rentalPs || !S.rentalPs.aktif) return 'Buka usaha Rental PS dulu.';
    if (!SHIFT_PENJAGA_RPS[shift]) return 'Jadwal shift tidak valid.';
    S.rentalPs.shiftPenjaga = shift;
    return true;
  }
  function upgradeTempatRentalPs(S) {
    if (!S.rentalPs || !S.rentalPs.aktif) return 'Buka usaha Rental PS dulu.';
    var lv = S.rentalPs.levelTempat || 1;
    var cur = infoLevelRentalPs(lv);
    if (lv >= LEVEL_TEMPAT_RPS.length || !cur.biayaUp) return 'Tempat usaha Rental PS sudah di level maksimal (Esports Arena Pro)!';
    var next = infoLevelRentalPs(lv + 1);
    if (S.bank.saldo < cur.biayaUp) return 'Saldo rekening kurang untuk upgrade ke ' + next.nama + ' (' + rp(cur.biayaUp) + ').';
    S.bank.saldo -= cur.biayaUp;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Upgrade Tempat Rental PS → ' + next.nama, jml: -cur.biayaUp });
    S.rentalPs.levelTempat = lv + 1;
    return { ok: true, teks: '🏢 Tempat Rental PS naik ke Lv.' + (lv + 1) + ' (' + next.nama + ') · Kapasitas maks ' + next.maksUnit + ' bilik!' };
  }
  function pindahLokasiRentalPs(S, lokasiId) {
    if (!S.rentalPs || !S.rentalPs.aktif) return 'Buka usaha Rental PS dulu.';
    if (S.rentalPs.lokasi === lokasiId) return 'Usaha sudah berada di lokasi ini.';
    var lok = infoLokasiRental(lokasiId);
    if (!lok) return 'Lokasi tidak ditemukan.';
    if (lok.butuhRuko2Lantai && (!S.usaha || !S.usaha.ruko2Lantai)) return 'Butuh Ruko 2 Lantai untuk pindah ke lokasi ini.';
    var biayaPindah = Math.round((lok.biayaBuka * 0.6) + (lok.butuhRuko2Lantai ? 0 : lok.sewaBulan));
    if (S.bank.saldo < biayaPindah) return 'Saldo rekening kurang untuk pindah & renovasi ke ' + lok.nama + ' (' + rp(biayaPindah) + ').';
    S.bank.saldo -= biayaPindah;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Pindah Lokasi Rental PS → ' + lok.nama, jml: -biayaPindah });
    S.rentalPs.lokasi = lok.id;
    return { ok: true, teks: '🚚 Usaha Rental PS berhasil pindah ke ' + lok.nama + '! Seluruh unit, kaset & kas ikut terbawa.' };
  }
  function stokMinumRentalPs(S) {
    if (!S.rentalPs || !S.rentalPs.aktif) return 'Buka usaha Rental PS dulu.';
    var modal = (N.rentalPsConfig && N.rentalPsConfig.modalStokMinum) || 250000;
    var isi = (N.rentalPsConfig && N.rentalPsConfig.isiStokMinum) || 60;
    if (S.bank.saldo < modal) return 'Saldo rekening tidak cukup untuk kulakan minuman dingin & mie instan rental (' + rp(modal) + ').';
    S.bank.saldo -= modal;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Stok kulkas minuman & mie Rental PS (60 porsi)', jml: -modal });
    S.rentalPs.jualMinum = true;
    S.rentalPs.stokMinum = (S.rentalPs.stokMinum || 0) + isi;
    return true;
  }
  function beliTokenRentalPs(S, nominal) {
    if (!S.rentalPs || !S.rentalPs.aktif) return 'Buka usaha Rental PS dulu.';
    var t = g.KK_USAHA.token(S, nominal);
    if (S.bank.saldo < t.bayar) return 'Saldo rekening tidak cukup.';
    S.bank.saldo -= t.bayar;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Token listrik PLN Rental PS ' + nominal.toLocaleString('id-ID'), jml: -t.bayar });
    S.rentalPs.kwh = Math.round(((S.rentalPs.kwh || 0) + t.kwh) * 10) / 10;
    S.rentalPs.padam = false;
    return { ok: true, kwh: t.kwh, bayar: t.bayar };
  }
  /* simulasi pelanggan & listrik Rental PS setiap menit (sesuai jamBuka - jamTutup) */
  function jalanRentalPs(S, dMenit) {
    var rpObj = S.rentalPs, kabar = [];
    if (!rpObj || !rpObj.aktif || rpObj.tutupSementara || dMenit <= 0 || !rpObj.unit.length) return kabar;
    var m = S.menit % 1440;
    var mBuka = (rpObj.jamBuka != null ? rpObj.jamBuka : 9) * 60;
    var mTutup = (rpObj.jamTutup != null ? rpObj.jamTutup : 23) * 60;
    if (m < mBuka || m >= mTutup) return kabar;
    if (rpObj.kwh <= 0) { rpObj.padam = true; return kabar; }
    /* syarat jalan: ada penjaga di jam shift-nya ATAU pemain tidak sedang sibuk narik ojol */
    var jamSkrg = m / 60;
    var shObj = SHIFT_PENJAGA_RPS[rpObj.shiftPenjaga || 'penuh'] || SHIFT_PENJAGA_RPS.penuh;
    var penjagaJaga = (rpObj.penjaga || 0) > 0 && jamSkrg >= shObj.jamA && jamSkrg < shObj.jamB;
    if (!penjagaJaga && S.ojek && S.ojek.online) return kabar;
    var lok = infoLokasiRental(rpObj.lokasi);
    var lvInfoR = infoLevelRentalPs(rpObj.levelTempat || 1);
    var fLokasi = ((lok && lok.ramai) || 1.1) * lvInfoR.multRamai;
    var jmlKaset = Object.keys(rpObj.kaset || {}).length + Object.keys((S.game && S.game.kaset) || {}).length;
    var bonusKaset = Math.min(1.45, 0.85 + jmlKaset * 0.04);
    var bonusPromo = faktorPromo(S);
    /* fluktuasi permintaan harian dinamis (turun-naik realistis: akhir pekan ramai, hari kerja/hujan bervariasi) */
    if (rpObj._faktorHariTgl !== S.hari) {
      var dowR = (g.KK_KAL && g.KK_KAL.tgl) ? g.KK_KAL.tgl(S.hari).dow : 3;
      var baseDow = (dowR === 0 || dowR === 6) ? 1.25 : (dowR === 5 ? 1.12 : 0.88);
      rpObj._faktorHari = Math.round((baseDow * (0.68 + Math.random() * 0.62)) * 100) / 100;
      rpObj._faktorHariTgl = S.hari;
    }
    var gajiP = rpObj.gajiPenjaga || ((N.rentalPsConfig && N.rentalPsConfig.gajiPenjaga) || 1350000);
    var moralGaji = gajiP >= 2200000 ? 1.16 : gajiP >= 1500000 ? 1.05 : gajiP < 1200000 ? 0.78 : 0.96;
    var fPenjaga = penjagaJaga ? Math.min(1.38, (0.9 + rpObj.penjaga * 0.12) * shObj.mult * moralGaji) : 0.65;
    var okupansi = Math.min(0.96, 0.38 * fLokasi * bonusKaset * bonusPromo * fPenjaga * (rpObj._faktorHari || 1));
    var j = dMenit / 60;
    var kwTotal = 0.08; /* lampu & kipas ruko rental */
    var sewaMenit = 0;
    rpObj.unit.forEach(function (u) {
      var tarifJam = rpObj.tarif[u.konsolId] || 10000;
      var wajar = (N.rentalPsConfig && N.rentalPsConfig.tarifDefault[u.konsolId]) || 10000;
      var fHarga = tarifJam > wajar * 1.4 ? 0.55 : tarifJam < wajar * 0.85 ? 1.15 : 1;
      var terpakai = Math.min(0.98, okupansi * fHarga);
      sewaMenit += tarifJam * terpakai * j;
      kwTotal += (u.watt || 0.15) * terpakai;
    });
    var kwhPakai = kwTotal * j;
    rpObj.kwh = Math.max(0, rpObj.kwh - kwhPakai);
    rpObj.hariIni.listrik = (rpObj.hariIni.listrik || 0) + Math.round(kwhPakai * N.pln.tarif);
    if (rpObj.kwh <= 0) {
      rpObj.padam = true;
      kabar.push('Token listrik PLN Rental PS habis! Semua TV & PS di rental mati. Segera isi token di aplikasi Rental PS.');
      return kabar;
    }
    var omzetSewa = Math.round(sewaMenit);
    rpObj.hariIni.omzetSewa = (rpObj.hariIni.omzetSewa || 0) + omzetSewa;
    if (Math.random() < rpObj.unit.length * okupansi * j * 0.6) {
      rpObj.hariIni.pengunjung = (rpObj.hariIni.pengunjung || 0) + 1;
      /* pembeli sewa PS juga beli minuman dingin / mie di rental jika stok tersedia */
      if (rpObj.jualMinum && (rpObj.stokMinum || 0) > 0 && Math.random() < 0.55) {
        rpObj.stokMinum--;
        var hjMinum = (N.rentalPsConfig && N.rentalPsConfig.hargaJualMinum) || 7000;
        rpObj.hariIni.omzetMinum = (rpObj.hariIni.omzetMinum || 0) + hjMinum;
      }
    }
    return kabar;
  }

  /* ---------- ganti hari: sewa kos, WiFi, pendapatan rental barang & stok pasar game bekas ---------- */
  /* uang jajan harian: pilihan 10rb/20rb/50rb/100rb, tetap aktif sampai dimatikan */
  function aturJajan(S, id, nilai) {
    var kl = (S.keluarga || []).filter(function (x) { return x.id === id; })[0];
    if (!kl) return 'Anggota keluarga tidak ditemukan.';
    nilai = +nilai || 0;
    kl.jajanRp = (kl.jajanRp === nilai) ? 0 : nilai;
    if (kl.jajanRp) return { ok: true, teks: 'Uang jajan ' + kl.nama + ' ' + rp(kl.jajanRp) + ' per hari, dibayar tiap pagi.' };
    return { ok: true, teks: 'Uang jajan ' + kl.nama + ' dihentikan.' };
  }
  function ubahNamaKeluarga(S, id, nama) {
    var kl = (S.keluarga || []).filter(function (x) { return x.id === id; })[0];
    nama = String(nama || '').trim().slice(0, 24);
    if (!kl) return 'Karakter tidak ditemukan.';
    if (!nama) return 'Nama tidak boleh kosong.';
    kl.nama = nama; return { ok: true, teks: 'Nama diubah menjadi ' + nama + '.' };
  }
  function bayarJajanHarian(S, kabar) {
    (S.keluarga || []).forEach(function (kl) {
      if (!kl.jajanRp) return;
      var b = kl.jajanRp;
      if (bayarTunai(S, b)) { }
      else if (S.bank.saldo >= b) { S.bank.saldo -= b; S.bank.mutasi.unshift({ n: S.hari, ket: 'Uang jajan ' + kl.nama, jml: -b }); }
      else { kl.jajanRp = 0; kabar.push('Uang jajan ' + kl.nama + ' dihentikan karena uangmu tidak cukup.'); return; }
      S.hariIni.pribadi = (S.hariIni.pribadi || 0) + b;
      kl.bahagia = Math.min(100, (kl.bahagia || 80) + (b >= 50000 ? 6 : b >= 20000 ? 4 : 2));
    });
  }
  function gantiHari(S, nLama, nBaru) {
    var kabar = [], r = S.rumah, t = KAL.tgl(nBaru);
    bayarJajanHarian(S, kabar);
    aturIuranBpjs(S);
    /* P253 (Poin 3 & 4): Cek proses gugatan cerai / mediasi / terbit Akte Cerai & penurunan alami bar kepuasan */
    var kbCerai = cekCeraiHarian(S);
    if (kbCerai && kbCerai.length) kabar = kbCerai.concat(kabar);
    var kbLdr = cekLdrHarian(S, nBaru);
    if (kbLdr && kbLdr.length) kabar = kbLdr.concat(kabar);
    if (S.diri) {
      if (typeof S.diri.kepuasan !== 'number') S.diri.kepuasan = 65;
      S.diri.kepuasan = Math.max(0, Math.round((S.diri.kepuasan - 5) * 10) / 10);
    }
    /* P195: tidur kurang dari 5 jam dalam 24 jam terakhir menurunkan kesehatan (stamina tetap stabil); beruntun makin berat */
    if (S.diri.riwayatTidur === undefined) S.diri.riwayatTidur = [];
    else {
      var batasTdr = nBaru * 1440 - 1440, jamTdr = 0;
      S.diri.riwayatTidur.forEach(function (x) { if (x.akhir > batasTdr) jamTdr += x.jam; });
      if (jamTdr < 5) {
        S.diri.kurangTidurBeruntun = (S.diri.kurangTidurBeruntun || 0) + 1;
        var potSh = Math.min(12, 3 + 2 * (S.diri.kurangTidurBeruntun - 1));
        S.diri.kesehatan = Math.max(0, (S.diri.kesehatan == null ? 100 : S.diri.kesehatan) - potSh);
        kabar.push('😴 Tidurmu kurang dari 5 jam dalam 24 jam terakhir. Kesehatan turun −' + potSh + '% (kini ' + Math.round(S.diri.kesehatan) + '%)' + (S.diri.kurangTidurBeruntun >= 2 ? ', sudah ' + S.diri.kurangTidurBeruntun + ' hari beruntun.' : '.'));
      } else S.diri.kurangTidurBeruntun = 0;
    }
    /* efek Bar HB penuh berhari-hari: hubungan pasangan menegang & diingatkan pagi hari */
    if ((S.diri.hb || 0) >= 95) {
      S.diri.hariHbPenuh = (S.diri.hariHbPenuh || 0) + 1;
      if (S.diri.hariHbPenuh >= 2) {
        var pasHb = pasanganAktif(S);
        if (pasHb) {
          pasHb.bahagia = Math.max(0, (pasHb.bahagia == null ? 80 : pasHb.bahagia) - 4);
          pasHb.perasaan = Math.max(0, (pasHb.perasaan == null ? 70 : pasHb.perasaan) - 4);
          kabar.push('Bar HB penuh ' + S.diri.hariHbPenuh + ' hari berturut-turut: tidur kurang nyenyak & ' + pasHb.nama + ' merasa diabaikan. Atasi dengan HB, Me Time, atau Olahraga.');
        } else {
          kabar.push('Bar HB penuh ' + S.diri.hariHbPenuh + ' hari: fokus kerja menurun & tidur kurang nyenyak. Atasi dengan Me Time atau Olahraga.');
        }
      }
    } else {
      S.diri.hariHbPenuh = 0;
    }
    listrikKos(S, 0, false);
    /* P79 (Poin 13): Dampak harian furniture & elektronik rumah (kesehatan, anti-stres, keharmonisan pasangan) */
    var efRh = efekRumah(S);
    if (efRh.bonusSehatHarian > 0 && !S.diri.sakit) {
      S.diri.kesehatan = batas((S.diri.kesehatan == null ? 100 : S.diri.kesehatan) + efRh.bonusSehatHarian);
    }
    if (efRh.kurangStresHarian > 0 && g.KK_HIDUP && g.KK_HIDUP.ubahStres) {
      g.KK_HIDUP.ubahStres(S, -efRh.kurangStresHarian);
    }
    if (efRh.bonusPasangan > 0) {
      var pasRh = pasanganAktif(S);
      if (pasRh) {
        pasRh.bahagia = Math.min(100, (pasRh.bahagia == null ? 80 : pasRh.bahagia) + efRh.bonusPasangan);
        pasRh.perasaan = Math.min(100, (pasRh.perasaan == null ? 70 : pasRh.perasaan) + Math.max(1, Math.round(efRh.bonusPasangan * 0.6)));
      }
    }
    if (!S.game || !S.game.pasar || S.game.pasar.minggu !== Math.floor(nBaru / 7)) acakPasarGame(S);
    if (r.jenis === 'kos' && t.d === r.tempo) {
      if (S.bank.saldo >= r.sewa) { S.bank.saldo -= r.sewa; S.bank.mutasi.unshift({ n: nBaru, ket: 'Sewa kos bulan ini', jml: -r.sewa }); kabar.push('Sewa kos ' + rp(r.sewa) + ' sudah dibayar.'); }
      else { r.tunggakan = (r.tunggakan || 0) + r.sewa; kabar.push('Saldo kurang untuk sewa kos. Ibu kos menagih.'); }
    }
    /* P563: visa tinggal, kewarganegaraan & hari tinggal di luar negeri */
    if (g.KK_VISA && g.KK_VISA.tickHari) g.KK_VISA.tickHari(S, nBaru, kabar);
    /* P568: mobil yang dikirim pulang sampai di rumah */
    if (g.KK_PULANG && g.KK_PULANG.tick) g.KK_PULANG.tick(S, nBaru, kabar);
    /* P563: sewa hunian lama yang ditinggal saat pindah (pesawat/kapal) tetap dibayar tiap tanggal yang sama */
    var rlSewa = S.rumahLama;
    if (rlSewa && rlSewa.sewa > 0 && t.d === rlSewa.tempo) {
      if (S.bank.saldo >= rlSewa.sewa) { S.bank.saldo -= rlSewa.sewa; S.bank.mutasi.unshift({ n: nBaru, ket: 'Sewa hunian lama ' + (rlSewa.kabNama || ''), jml: -rlSewa.sewa }); kabar.push('Sewa hunian lama ' + rp(rlSewa.sewa) + ' sudah dibayar.'); }
      else { rlSewa.tunggakan = (rlSewa.tunggakan || 0) + rlSewa.sewa; kabar.push('Saldo kurang untuk sewa hunian lama. Tunggakan ' + rp(rlSewa.tunggakan) + ' menumpuk.'); }
    }
    /* tagihan WiFi bulanan kos/rumah (mengikuti harga dinamis provider & tahun berjalan!) */
    if (r.wifi && t.d === r.tempo) {
      var wf = infoWifiAktif(S) || (N.paketData && N.paketData.wifiRumah) || { nama: 'WiFi Fiber', hargaBulan: 285000 };
      if (S.bank.saldo >= wf.hargaBulan) {
        S.bank.saldo -= wf.hargaBulan;
        S.bank.mutasi.unshift({ n: nBaru, ket: 'Tagihan ' + wf.nama, jml: -wf.hargaBulan });
        kabar.push('Tagihan bulanan ' + wf.nama + ' ' + rp(wf.hargaBulan) + ' lunas.');
      } else {
        r.wifi = false;
        r.wifiDetail = null;
        kabar.push('Saldo kurang untuk bayar WiFi rumah/kos. Layanan WiFi diputus sementara.');
      }
    }
    /* P86 (Fix #10): Penurunan alami skor kecantikan karakter cewek jika jarang merawat diri / sering kotor di jalan */
    if (S.profil && S.profil.gender === 'cewek') {
      var kcH = siapkanKecantikan(S);
      var turunKc = (S.diri && (S.diri.kebersihan != null && S.diri.kebersihan < 40)) ? 3 : 1;
      kcH.cantik = Math.max(20, (kcH.cantik || 65) - turunKc);
      kcH.mulus = Math.max(20, (kcH.mulus || 65) - turunKc);
      kcH.manis = Math.max(25, (kcH.manis || 68) - (turunKc > 1 ? 2 : 1));
      kcH.seksi = Math.max(20, (kcH.seksi || 60) - (turunKc > 1 ? 2 : 1));
    }
    /* pendapatan pasif dari menyewakan barang (PS, motor, mobil, laptop/tablet, kamera, dll.) */
    var disewa = daftarBisaDisewa(S).filter(function (x) { return x.aktif; });
    if (disewa.length) {
      var totalSewa = 0, namaSewa = [];
      disewa.forEach(function (x) {
        totalSewa += x.tarif;
        namaSewa.push(x.nama);
        var bag = x.kunci.split(':');
        if (bag[0] === 'konsol' && S.game.konsol[bag[1]]) S.game.konsol[bag[1]].pakai = (S.game.konsol[bag[1]].pakai || 0) + 2;
        else if (bag[0] === 'motor' && S.armadaMotor && S.armadaMotor[+bag[1]]) S.armadaMotor[+bag[1]].km = (S.armadaMotor[+bag[1]].km || 0) + 35;
        else if (bag[0] === 'mobil') { var mbS = (S.armadaMobil && S.armadaMobil[+bag[1]]) || S.mobil; if (mbS) mbS.km = (mbS.km || 0) + 60; }
        else if (bag[0] === 'gadget' && S.gadget && S.gadget[bag[1]]) S.gadget[bag[1]].pakai = (S.gadget[bag[1]].pakai || 0) + 1;
        else if (bag[0] === 'barang') catatPakai(S, bag[1]);
      });
      S.bank.saldo += totalSewa;
      S.bank.mutasi.unshift({ n: nBaru, ket: 'Pendapatan sewa/rental (' + disewa.length + ' unit)', jml: totalSewa });
      S.hariIni.rental = totalSewa;
      kabar.push('Pendapatan sewa barang kemarin (' + namaSewa.slice(0, 3).join(', ') + (namaSewa.length > 3 ? ', dll.' : '') + ') cair ' + rp(totalSewa) + ' ke rekening.');
    }
    /* pencairan pendapatan harian Usaha Rental PS + tagihan bulanan sewa ruko terpisah & gaji penjaga rental */
    if (S.rentalPs && S.rentalPs.aktif) {
      var hiRp = S.rentalPs.hariIni || { pengunjung: 0, omzetSewa: 0, omzetMinum: 0, listrik: 0 };
      var efWfRp = efekWifi(S);
      var multWfRp = efWfRp.aktif ? (1 + (efWfRp.bonusRental || 0.1)) : 1;
      var omzetRp = Math.round(((hiRp.omzetSewa || 0) + (hiRp.omzetMinum || 0)) * multWfRp / 1000) * 1000;
      if (omzetRp > 0) {
        /* P239: uang rental tertahan di Kas Rental PS sampai diambil sendiri oleh pemain */
        S.rentalPs.kas = (S.rentalPs.kas || 0) + omzetRp;
        S.rentalPs.total.omzet = (S.rentalPs.total.omzet || 0) + omzetRp;
        S.rentalPs.total.laba = (S.rentalPs.total.laba || 0) + omzetRp - (hiRp.listrik || 0);
        S.hariIni.rentalPs = omzetRp;
        kabar.push('Usaha Rental PS kemarin: ' + (hiRp.pengunjung || 1) + ' pelanggan, omzet sewa ' + rp(hiRp.omzetSewa || 0) + (hiRp.omzetMinum ? ' + minuman/mie ' + rp(hiRp.omzetMinum) : '') + ' = ' + rp(omzetRp) + ' tertahan di Kas Rental PS (total kas ' + rp(S.rentalPs.kas) + ').');
      }
      S.rentalPs.hariIni = { pengunjung: 0, omzetSewa: 0, omzetMinum: 0, listrik: 0 };
      if (S.rentalPs.kwh < 5) kabar.push('Token listrik PLN Usaha Rental PS tinggal ' + S.rentalPs.kwh.toFixed(1).replace('.', ',') + ' kWh.');
      var tL0 = KAL.tgl(nLama);
      if (t.m !== tL0.m) {
        var lokRp = infoLokasiRental(S.rentalPs.lokasi);
        var sewaRp = (lokRp && !lokRp.butuhRuko2Lantai) ? lokRp.sewaBulan : 0;
        if (g.KK_STAF && g.KK_STAF.bisnis) g.KK_STAF.bisnis.pastikanDaftar(S, S.rentalPs, 'penjaga', 'gajiPenjaga', 'shiftPenjaga', 'Rental PS');
        var gajiPenjagaRp = (g.KK_STAF && g.KK_STAF.bisnis) ? g.KK_STAF.bisnis.totalGajiBulan(S.rentalPs, 'penjaga', 'gajiPenjaga') : ((S.rentalPs.penjaga || 0) * (S.rentalPs.gajiPenjaga || (N.rentalPsConfig && N.rentalPsConfig.gajiPenjaga) || 1350000));
        var tagihBulanRp = sewaRp + gajiPenjagaRp;
        if (tagihBulanRp > 0) {
          if (S.bank.saldo >= tagihBulanRp) {
            S.bank.saldo -= tagihBulanRp;
            S.bank.mutasi.unshift({ n: nBaru, ket: 'Biaya bulanan Rental PS (sewa/penjaga)', jml: -tagihBulanRp });
            kabar.push('Biaya bulanan Rental PS (' + (sewaRp ? 'sewa ruko ' + rp(sewaRp) : 'Ruko 2 Lantai') + (gajiPenjagaRp ? ' + gaji penjaga ' + rp(gajiPenjagaRp) : '') + ') lunas.');
          } else {
            kabar.push('Saldo rekening kurang untuk biaya bulanan Rental PS (' + rp(tagihBulanRp) + ').');
          }
        }
      }
    }
    if (r.kwh < 4) kabar.push('Token listrik ' + tempat(S) + ' tinggal ' + r.kwh.toFixed(1).replace('.', ',') + ' kWh.');
    /* kesehatan pemain & keluarga saat ganti hari */
    var tL = KAL.tgl(nLama), gantiBulan = t.m !== tL.m;
    if (S.diri.sakit && nBaru >= S.diri.sakit.sampai) {
      kabar.push('Kondisi badanmu pulih dari ' + S.diri.sakit.nama + '.');
      S.diri.sakit = null;
    }
    /* P88: Pertumbuhan rambut alami bertahap tiap hari (~0.045–0.062 cm/hari ≈ 1.35–1.85 cm/bulan), tidak melompat tiba-tiba */
    if (S.rambutPotongHari == null) S.rambutPotongHari = nBaru;
    if (S.rambutTumbuhCm == null) S.rambutTumbuhCm = 0;
    var tpR = (S.profil && S.profil.tampilan) || S.tampilan;
    var gCharR = (S.profil && S.profil.gender) || 'cowok';
    if (tpR && tpR.rambut !== 'hijab' && tpR.rambut !== 'peci') {
      var lamaCm = Number(S.rambutTumbuhCm) || 0;
      var maksCm = gCharR === 'cewek' ? 28 : 6.5;
      var selisihHr = Math.max(1, Math.min(7, nBaru - nLama));
      var tumbuhHari = selisihHr * (0.045 + Math.random() * 0.017);
      var baruCm = Math.min(maksCm, Math.round((lamaCm + tumbuhHari) * 100) / 100);
      S.rambutTumbuhCm = baruCm;
      if (Math.floor(lamaCm / 3) < Math.floor(baruCm / 3) && baruCm >= 3) {
        kabar.push('✂️ Rambutmu terus memanjang alami (+' + baruCm.toFixed(1).replace('.', ',') + ' cm). Bisa dirapikan kapan saja di ' + (gCharR === 'cowok' ? 'Barbershop.' : 'Salon.'));
      }
    }
    /* P87 (Ide #2): Tumpukan baju kotor harian + dampak jika terlalu banyak belum dicuci */
    if (istriCuciDiRumah(S)) S.bajuKotor = 0; /* P569: istri mencuci di rumah, pemain tidak perlu peduli walau sedang di luar */
    else S.bajuKotor = Math.min(12, (S.bajuKotor || 0) + 1);
    if (istriUrusRumah(S)) {
      var kbI = siapkanKebutuhanRumah(S);
      ['galon', 'lpg', 'sabun', 'deterjen'].forEach(function (k) { if ((kbI[k] || 0) < 8) kbI[k] = 12; }); /* istri belanja pokok rumah tangga */
    }
    if (S.bajuKotor >= 5) {
      S.diri.kebersihan = Math.max(10, (S.diri.kebersihan || 70) - 6);
      kabar.push('🧺 Baju kotormu sudah menumpuk (' + S.bajuKotor + ' stel)! Cuci sendiri di rumah atau antar ke Laundry Kiloan agar penampilan tetap bersih.');
    }
    /* P87 (Ide #7): Cek masa aktif dekorasi acara & 7 hari pengantin baru + Ulang Tahun pemain sendiri */
    if (S.dekorasiAcara && nBaru > S.dekorasiAcara.sampaiHari) S.dekorasiAcara = null;
    if (S.pekanPengantin && S.pekanPengantin.aktif && nBaru > S.pekanPengantin.sampaiHari) {
      S.pekanPengantin.aktif = false;
      kabar.push('💍 Masa 7 Hari Pekan Pengantin Baru telah usai. Selamat mengarungi bahtera rumah tangga bersama ' + S.pekanPengantin.pasanganNama + '!');
    }
    var tlPemain = ((S.profil && S.profil.tglLahir) || '').split('-');
    if (tlPemain.length === 3 && t.m === (+tlPemain[1]) && t.d === (+tlPemain[2])) {
      var usP = KAL.usia(nBaru, S.profil.tglLahir);
      S.ultahPemainHariIni = nBaru;
      kabar.unshift('🎂 SELAMAT ULANG TAHUN KE-' + usP + '! Kamu bisa mengadakan acara & memasang Dekorasi Ruangan Ulang Tahun dari Menu Karakter / Rumah!');
    }
    /* P87 (Ide #10): Cek jatuh tempo Kasbon Warung & Teror Debt Collector Pinjol ke kontak teman */
    if (S.kasbonWarung && S.kasbonWarung.utang > 0 && nBaru > S.kasbonWarung.tempoHari) {
      if (S.eko) S.eko.reputasi = Math.max(10, (S.eko.reputasi || 68) - 2);
      kabar.push('📒 Bu Siti menagih kasbon warung yang sudah lewat jatuh tempo (' + rp(S.kasbonWarung.utang) + ')!');
    }
    if (S.pinjol && S.pinjol.totalTagihan > 0) {
      var bungaHarian = Math.round(S.pinjol.totalTagihan * 0.008 / 1000) * 1000;
      S.pinjol.totalTagihan += bungaHarian;
      if (nBaru > S.pinjol.tempoHari) {
        S.pinjol.terorCount = (S.pinjol.terorCount || 0) + 1;
        if (g.KK_HIDUP && g.KK_HIDUP.ubahStres) g.KK_HIDUP.ubahStres(S, 12);
        if (S.eko) S.eko.reputasi = Math.max(10, (S.eko.reputasi || 68) - 5);
        var tKontak = (S.teman && S.teman.length) ? S.teman[Math.floor(Math.random() * S.teman.length)] : null;
        if (tKontak) {
          tKontak.hubungan = Math.max(0, (tKontak.hubungan || 50) - 6);
          kabar.unshift('🚨 TEROR DEBT COLLECTOR PINJOL! Karena menunggak (' + rp(S.pinjol.totalTagihan) + '), DC Pinjol meneror kontak temanmu (' + tKontak.nama + ')! Hubungan dengan ' + tKontak.nama + ' turun −6% & reputasi anjlok!');
        } else {
          kabar.unshift('🚨 TEROR DEBT COLLECTOR PINJOL! Tagihan ' + rp(S.pinjol.totalTagihan) + ' sudah jatuh tempo & bunga terus membengkak!');
        }
      }
    }
    /* cek kehamilan (pada istri atau pemain cewek) */
    function cekKehamilan(pemilik, namaIbu) {
      if (!pemilik || !pemilik.hamil) return;
      var h = pemilik.hamil, usiaHari = Math.max(0, nBaru - (h.mulai || nBaru));
      if (!h.terdeteksi && usiaHari >= 14) {
        h.terdeteksi = true;
        kabar.push('🤰 Kabar gembira! ' + namaIbu + ' positif hamil (usia ' + Math.max(2, Math.floor(usiaHari / 7)) + ' minggu). Penanda kehamilan tampil di HUD & menu Keluarga!');
      }
      if (nBaru >= h.lahir) {
        pemilik.hamil = null;
        if (Array.isArray(S.teman)) {
          S.teman.forEach(function (tmH) {
            if (tmH && (tmH.id === pemilik.temanId || (pemilik.nama && tmH.nama === pemilik.nama && tmH.gender === pemilik.gender))) {
              tmH.hamil = null;
              tmH.tuntutanHamil = null;
            }
          });
        }
        var gBayi = (h.pilihGender === 'cewek' || h.pilihGender === 'cowok') ? h.pilihGender : (Math.random() < 0.5 ? 'cewek' : 'cowok');
        var nmBayi = gBayi === 'cewek' ? (N.namaCewek ? N.namaCewek[nBaru % N.namaCewek.length] : 'Ayu') : (N.namaCowok ? N.namaCowok[nBaru % N.namaCowok.length] : 'Rafa');
        var tpBayi = buatTampilanAnakDariOrtu(S, pemilik, gBayi, nBaru + (noKeluarga + 1) * 17);
        var ibuNamaFix = pemilik === S.diri ? (S.namaPemain || 'Ibu') : (pemilik.nama || 'Ibu');
        var ayahNamaFix = h.ayahNama || ((S.profil && S.profil.gender === 'cowok') ? (S.namaPemain || 'Ayah') : ((pasanganAktif(S) && pasanganAktif(S).nama) || 'Ayah'));
        S.keluarga.push({
          id: 'kl' + (++noKeluarga) + '-' + nBaru, nama: nmBayi, gender: gBayi, tglLahir: tglIso(nBaru), peran: 'anak',
          lokasi: 'rumah', bahagia: 100, tampilan: tpBayi, ibuId: pemilik.id || (pemilik === S.diri ? 'pemain' : null), ibuNama: ibuNamaFix, ayahId: h.ayahId || 'pemain', ayahNama: ayahNamaFix,
          sakit: null, hamil: null, kuliah: null, lulus: [], gelar: '', kerja: null, sekolah: null, jajanHari: -1
        });
        kabar.unshift('SELAMAT! Bayi ' + (gBayi === 'cewek' ? 'perempuan' : 'laki-laki') + ' bernama ' + nmBayi + ' telah lahir dengan selamat (mewarisi kombinasi wajah Ayah & Ibu)! Lihat di aplikasi Keluarga.' + (pemilik.cutiHamil ? (' (' + namaIbu + ' kini bisa diizinkan kembali berkarir di menu Keluarga/Istri).') : ''));
      }
    }
    cekKehamilan(S.diri, S.namaPemain || 'Kamu');
    (S.keluarga || []).slice().forEach(function (kl) {
      if (kl.sakit && nBaru >= kl.sakit.sampai) {
        kabar.push(kl.nama + ' sudah sembuh dari ' + kl.sakit.nama + '.');
        kl.sakit = null;
      } else if (!kl.sakit && Math.random() < (S.dunia && S.dunia.cuaca ? 0.035 : 0.012) * (kl.peran === 'anak' && g.KK_REAL && g.KK_REAL.imunTelat && g.KK_REAL.imunTelat(S, kl) ? 2.2 : 1)) {
        var pkK = (N.penyakit || [])[Math.floor(Math.random() * 3)] || { id: 'flu', nama: 'Flu & batuk', berat: false };
        kl.sakit = { id: pkK.id, nama: pkK.nama, berat: false, sampai: nBaru + 3 };
        kl.lokasi = 'rumah';
        kabar.push(kl.nama + ' sedang kurang sehat (' + pkK.nama + '). Belikan obat di Apotek K-24!');
      }
      cekKehamilan(kl, kl.nama);
      /* kuliah pasangan / adik ipar / anak tiap semester (180 hari) */
      if (kl.kuliah && nBaru >= kl.kuliah.tagihBerikut) {
        if (kl.kuliah.semester >= kl.kuliah.totalSemester) {
          kl.lulus = kl.lulus || [];
          if (kl.lulus.indexOf(kl.kuliah.id) < 0) kl.lulus.push(kl.kuliah.id);
          kl.gelar = kl.kuliah.gelar;
          kabar.push('WISUDA! ' + kl.nama + ' resmi lulus ' + kl.kuliah.nama + ' (' + kl.gelar + ')! Kini bisa bekerja di profesi barunya.');
          kl.kuliah = null;
        } else {
          var psBayar = pasanganAktif(S);
          var danaIstri = psBayar ? ((psBayar.tabungan || 0) + (psBayar.dompet || 0)) : 0;
          var istriDuluan = adalahIpar(kl) && psBayar && danaIstri >= kl.kuliah.ukt;
          if (istriDuluan) {
            potongDanaPasangan(psBayar, kl.kuliah.ukt);
            kl.kuliah.semester++;
            kl.kuliah.tagihBerikut = nBaru + 180;
            kabar.push(psBayar.nama + ' memakai uangnya sendiri untuk membayar UKT kuliah adiknya (' + kl.nama + ', ' + rp(kl.kuliah.ukt) + ').');
          } else if (S.bank.saldo >= kl.kuliah.ukt) {
            S.bank.saldo -= kl.kuliah.ukt;
            S.bank.mutasi.unshift({ n: nBaru, ket: 'UKT Smt ' + (kl.kuliah.semester + 1) + ' ' + kl.nama, jml: -kl.kuliah.ukt });
            kl.kuliah.semester++;
            kl.kuliah.tagihBerikut = nBaru + 180;
            kabar.push(kl.nama + ' naik ke semester ' + kl.kuliah.semester + '/' + kl.kuliah.totalSemester + ' (' + kl.kuliah.nama + '), UKT ' + rp(kl.kuliah.ukt) + ' lunas.');
          } else if (psBayar && danaIstri >= kl.kuliah.ukt) {
            potongDanaPasangan(psBayar, kl.kuliah.ukt);
            kl.kuliah.semester++;
            kl.kuliah.tagihBerikut = nBaru + 180;
            kabar.push(psBayar.nama + ' memakai uangnya sendiri untuk membayar UKT ' + kl.nama + ' (' + rp(kl.kuliah.ukt) + ').');
          } else {
            kl.kuliah.tagihBerikut = nBaru + 7;
            kabar.push('Saldo kurang untuk UKT kuliah ' + kl.nama + ' (' + rp(kl.kuliah.ukt) + '). Ditagih lagi minggu depan.');
          }
        }
      }
      /* gaji bulanan pasangan yang bekerja: disesuaikan negara domisili pasangan & tahun berjalan (lewati jika sudah dibayar kontrakKerja di cekLdrHarian) */
      if (gantiBulan && kl.kerja && kl.kerja.gaji > 0 && !kl.kontrakKerja && !kl.kerja.kontrak) {
        var kabPasG = kotaKeluarga(S, kl);
        var negPasG = (g.KK_LN && g.KK_LN.negaraKab) ? g.KK_LN.negaraKab(kabPasG) : 'id';
        var kjRefP = (N.kerjaPasangan || []).filter(function (x) { return x.id === kl.kerja.id; })[0];
        var fGPas = (g.KK_LN && g.KK_LN.faktorGajiNegara) ? g.KK_LN.faktorGajiNegara(S, negPasG) : 1;
        var gP = kjRefP ? Math.max(500000, Math.round(kjRefP.gaji * fGPas / 50000) * 50000) : kl.kerja.gaji;
        kl.kerja.gaji = gP;
        kl.kerja.negara = negPasG;
        var keDom = Math.round(gP * 0.3), keTab = gP - keDom;
        kl.dompet = (kl.dompet || 0) + keDom;
        kl.tabungan = (kl.tabungan || 0) + keTab;
        var fmtGP = (g.KK_LN && g.KK_LN.formatDariRp) ? g.KK_LN.formatDariRp(S, gP, { neg: negPasG }) : rp(gP);
        kabar.push('Gaji bulanan ' + kl.nama + ' (' + kl.kerja.nama + ') ' + fmtGP + ' masuk ke dompet & tabungan ' + kl.nama + '.');
      }
      /* anggota keluarga lain yang bekerja ikut membantu kebutuhan rumah tangga; yang di rumah bantu masak & jaga rumah */
      if (!adalahPasangan(kl)) {
        var usKl = KAL.usia(nBaru, kl.tglLahir);
        if (gantiBulan && kl.aktivitas === 'kerja' && usKl >= 17) {
          var bantuRt = Math.round((kota(S).umk || 4000000) * 0.35 / 10000) * 10000;
          if (g.KK_UANG && g.KK_UANG.tambahBank) g.KK_UANG.tambahBank(S, bantuRt, 'Bantuan rumah tangga dari ' + kl.nama);
          else {
            S.bank.saldo += bantuRt;
            S.bank.mutasi.unshift({ n: nBaru, ket: 'Bantuan rumah tangga dari ' + kl.nama, jml: bantuRt });
          }
          var fmtBantu = (g.KK_LN && g.KK_LN.formatDariRp) ? g.KK_LN.formatDariRp(S, bantuRt) : rp(bantuRt);
          kabar.push(kl.nama + ' bekerja dan ikut membantu biaya rumah tangga sebesar ' + fmtBantu + '.');
        } else if (kl.aktivitas === 'rumah' && usKl >= 12) {
          kl.bahagia = Math.min(100, (kl.bahagia || 80) + 1);
        }
        var tl = (kl.tglLahir || '').split('-');
        if (tl.length === 3 && t.m === (+tl[1]) && t.d === (+tl[2])) {
          var usB = KAL.usia(nBaru, kl.tglLahir);
          var catatanUsia = usB === 4 ? ' Sudah bisa didaftarkan PAUD / TK!' : usB === 6 ? ' Sudah cukup umur masuk SD!' : usB === 12 ? ' Sudah waktunya masuk SMP!' : usB === 15 ? ' Sudah waktunya masuk SMA!' : '';
          kabar.push('Selamat ulang tahun ke-' + usB + ' untuk ' + kl.nama + '!' + catatanUsia);
        }
        if (gantiBulan && kl.sekolah && kl.sekolah.spp > 0) {
          var psSpp = pasanganAktif(S), danaPsSpp = psSpp ? ((psSpp.tabungan || 0) + (psSpp.dompet || 0)) : 0;
          if (S.bank.saldo >= kl.sekolah.spp) {
            S.bank.saldo -= kl.sekolah.spp;
            S.bank.mutasi.unshift({ n: nBaru, ket: 'SPP ' + kl.sekolah.nama + ' ' + kl.nama, jml: -kl.sekolah.spp });
            kabar.push('SPP bulanan ' + kl.nama + ' (' + kl.sekolah.nama + ') ' + rp(kl.sekolah.spp) + ' dibayar.');
          } else if (psSpp && danaPsSpp >= kl.sekolah.spp) {
            potongDanaPasangan(psSpp, kl.sekolah.spp);
            kabar.push(psSpp.nama + ' membayarkan SPP bulanan ' + kl.nama + ' (' + rp(kl.sekolah.spp) + ') dari uangnya sendiri.');
          } else {
            kabar.push('Saldo rekening kurang untuk SPP bulanan ' + kl.nama + ' (' + rp(kl.sekolah.spp) + ').');
          }
        }
      }
    });
    /* nafkah bulanan (nominal bebas): jika tidak memberi nafkah, keharmonisan turun bertahap 1..6 bulan hingga 0% */
    if (gantiBulan) {
      var blnBaruD = blnNo(nBaru);
      var blnLaluD = blnNo(nLama);
      var gPemain = (S.profil && S.profil.gender) || 'cewek';
      var pasList = daftarPasangan(S);
      if (pasList.length) {
        if (gPemain === 'cowok') {
          S.tagihanNafkah = null;
          if ((S.nafkahTerbayarSampai || 0) >= blnLaluD) {
            S.bulanTanpaNafkah = 0;
          } else {
            S.bulanTanpaNafkah = Math.min(6, (S.bulanTanpaNafkah || 0) + 1);
            var blnKosong = S.bulanTanpaNafkah;
            if (blnKosong >= 6) {
              pasList.forEach(function (ps) { ps.bahagia = 0; });
              kabar.push('⚠️ Sudah 6 bulan berturut-turut tidak memberi nafkah! Keharmonisan pasangan turun ke 0%. Segera beri nafkah di aplikasi Keluarga.');
            } else {
              var batasHrm = Math.round(((6 - blnKosong) / 6) * 100);
              pasList.forEach(function (ps) {
                var hLama = ps.bahagia == null ? 80 : ps.bahagia;
                ps.bahagia = Math.max(0, Math.min(batasHrm, Math.round(hLama - 17)));
              });
              kabar.push('⚠️ Bulan ke-' + blnKosong + '/6 tanpa nafkah: keharmonisan pasangan menurun! Beri nafkah berapa pun nominalnya di aplikasi Keluarga (di bulan ke-6 keharmonisan menjadi 0%).');
            }
          }
        } else {
          var nafkahMasuk = Math.round((kota(S).umk || 4000000) * 1.15 * 0.4 / 1000) * 1000;
          S.bank.saldo += nafkahMasuk;
          S.bank.mutasi.unshift({ n: nBaru, ket: 'Nafkah bulanan dari ' + pasList[0].nama, jml: nafkahMasuk });
          S.rumahTangga = { aktifSampai: Math.max((S.rumahTangga && S.rumahTangga.aktifSampai) || nBaru, nBaru) + 30, paket: 'cukup' };
          kabar.push('💝 ' + pasList[0].nama + ' mengirimkan nafkah bulanan ' + rp(nafkahMasuk) + ' ke rekeningmu.');
        }
      }
      /* P256 (Poin 10): Penegakan hukum kewajiban nafkah anak kandung (UU Perlindungan Anak / UU PKDRT) -> Somasi -> Polisi -> Vonis Penjara 5 Tahun (skip waktu)! */
      var ankWajib = (S.anakTerpisah || []).filter(function (a) { return KAL.usia(nBaru, a.tglLahir) < 18; });
      if (ankWajib.length) {
        var maksTunggak = 0;
        ankWajib.forEach(function (a) {
          if ((a.terbayarBulan || 0) < blnLaluD) {
            a.tunggakanBulan = (a.tunggakanBulan || 0) + 1;
            a.hubunganAnak = Math.max(0, (a.hubunganAnak || 60) - 10);
          }
          if ((a.tunggakanBulan || 0) > maksTunggak) maksTunggak = a.tunggakanBulan;
        });
        S.tunggakanNafkahAnak = maksTunggak;
        if (maksTunggak === 1) {
          kabar.unshift('⚠️ PERINGATAN NAFKAH ANAK: Kamu belum menafkahi anak kandung bulan lalu! Segera transfer di Menu Keluarga sebelum terkena sanksi hukum.');
        } else if (maksTunggak === 2) {
          kabar.unshift('⚖️ SOMASI HUKUM (Bulan 2/4): Menelantarkan nafkah anak kandung melanggar Pasal 49 UU PKDRT & Pasal 77B UU Perlindungan Anak! Lunasi di Menu Keluarga.');
        } else if (maksTunggak === 3) {
          kabar.unshift('🚨 PANGGILAN POLISI & KEJAKSAAN (Bulan 3/4): Kamu resmi dilaporkan atas penelantaran anak kandung! Jika tidak membayar nafkah bulan ini, kamu akan divonis PENJARA 5 TAHUN!');
        } else if (maksTunggak >= 4) {
          var rPj = jalankanHukumanPenjara(S, 5, 'Pidana Penelantaran & Tidak Menafkahi Anak Kandung (UU Perlindungan Anak)');
          kabar.unshift('⛓️ VONIS PENGADILAN: Kamu divonis PENJARA ' + rPj.tahun + ' TAHUN (' + rPj.tahunMasuk + ' → ' + rPj.tahunBebas + ') karena menelantarkan nafkah anak kandung!');
        }
      } else if (gPemain === 'cowok' && (S.bulanTanpaNafkah || 0) >= 6 && (S.keluarga || []).some(function (k) { return k.peran === 'anak' && KAL.usia(nBaru, k.tglLahir) < 18; })) {
        var rPj2 = jalankanHukumanPenjara(S, 5, 'Pidana Penelantaran Nafkah Anak Kandung & Keluarga selama 6 bulan');
        kabar.unshift('⛓️ VONIS PENGADILAN: Kamu divonis PENJARA ' + rPj2.tahun + ' TAHUN (' + rPj2.tahunMasuk + ' → ' + rPj2.tahunBebas + ') karena tidak menafkahi anak kandung selama 6 bulan berturut-turut!');
      }
      /* cicilan hadiah (HP/Motor/Rumah untuk keluarga/teman) bulanan — maksimal 2 bulan menunggak unit ditarik */
      if (S.cicilanHadiah && S.cicilanHadiah.length) {
        for (var ci = S.cicilanHadiah.length - 1; ci >= 0; ci--) {
          var ch = S.cicilanHadiah[ci];
          if ((ch.terbayarSampai || 0) >= blnBaruD) continue;
          ch.terbayarSampai = blnBaruD;
          if (S.bank.saldo >= ch.angsuran) {
            S.bank.saldo -= ch.angsuran;
            S.bank.mutasi.unshift({ n: nBaru, ket: 'Cicilan ' + ch.nama + ' (' + ch.untuk + ')', jml: -ch.angsuran });
            ch.sisa--;
            ch.bulanTunggak = 0;
            if (ch.sisa <= 0) { kabar.push('Cicilan ' + ch.nama + ' untuk ' + ch.untuk + ' sudah LUNAS!'); S.cicilanHadiah.splice(ci, 1); }
          } else {
            if (g.KK_UANG && g.KK_UANG.tandaiKreditBuruk) g.KK_UANG.tandaiKreditBuruk(S, nBaru); else { S.kreditBuruk = true; S.kreditBurukSampai = nBaru + 365; }
            ch.bulanTunggak = (ch.bulanTunggak || 0) + 1;
            if (ch.bulanTunggak >= 2) {
              kabar.unshift('🚨 PENARIKAN UNIT KREDIT! Karena menunggak 2 bulan, unit hadiah ' + ch.nama + ' (untuk ' + ch.untuk + ') resmi ditarik kembali oleh pihak leasing!');
              S.cicilanHadiah.splice(ci, 1);
            } else {
              kabar.push('⚠️ Saldo kurang untuk cicilan ' + ch.nama + ' (' + rp(ch.angsuran) + ') · Tunggakan bulan ke-1/2 (maks 2 bulan unit ditarik!).');
            }
          }
        }
      }
      /* istri otomatis pakai uangnya untuk belanja pokok rumah tangga & kebutuhan adik ipar yang belum bekerja/menikah */
      if (pasList.length) {
        var psU = pasList[0], danaU = (psU.tabungan || 0) + (psU.dompet || 0);
        if ((!S.rumahTangga || (S.rumahTangga.aktifSampai || -1) < nBaru) && danaU >= 450000) {
          potongDanaPasangan(psU, 450000);
          S.rumahTangga = { aktifSampai: nBaru + 30, paket: 'cukup' };
          kabar.push(psU.nama + ' membelanjakan kebutuhan pokok rumah tangga bulan ini dari uangnya sendiri (Rp450.000).');
        }
        (S.keluarga || []).forEach(function (ip) {
          if (adalahIpar(ip) && ip.aktivitas !== 'kerja') {
            var kbt = 350000;
            if (((psU.tabungan || 0) + (psU.dompet || 0)) >= kbt) {
              potongDanaPasangan(psU, kbt);
              ip.bahagia = Math.min(100, (ip.bahagia || 80) + 6);
              kabar.push(psU.nama + ' menggunakan uangnya untuk kebutuhan bulanan adiknya (' + ip.nama + ', ' + rp(kbt) + ').');
            }
          }
        });
      }
      /* iuran bulanan BPJS Kesehatan (Kelas 1/2/3 asli) */
      var bp = S.kesehatan && S.kesehatan.bpjs;
      if (bp && bp.ppu) { bp.terbayarSampai = blnBaruD; bp.aktif = true; } /* P215: BPJS PPU dibayar kantor (supir distrik) */
      else if (bp && bp.kelas > 0 && BPJS_KELAS[bp.kelas] && (bp.terbayarSampai || 0) < blnBaruD) {
        bp.terbayarSampai = blnBaruD;
        var jmlP = 1 + (S.keluarga ? S.keluarga.length : 0);
        var iuranB = BPJS_KELAS[bp.kelas].iuran * jmlP;
        if (S.bank.saldo >= iuranB) {
          S.bank.saldo -= iuranB;
          S.bank.mutasi.unshift({ n: nBaru, ket: 'Iuran ' + BPJS_KELAS[bp.kelas].nama + ' (' + jmlP + ' org)', jml: -iuranB });
          bp.aktif = true;
        } else {
          bp.aktif = false;
          bp.tunggakan = (bp.tunggakan || 0) + iuranB;
          kabar.push('⚠️ Saldo kurang untuk iuran ' + BPJS_KELAS[bp.kelas].nama + ' (' + rp(iuranB) + '). Kartu BPJS nonaktif sementara hingga tunggakan dilunasi.');
        }
      }
      S.penghasilanBulanIni = 0;
    }
    /* kondisi kritis saat ganti hari: jika kesehatan <= 0 maka meninggal, jika <= 15 dilarikan ke IGD Rumah Sakit */
    if (S.diri.kesehatan != null && S.diri.kesehatan <= 0) {
      S.diri.memicuMeninggal = 'Penyakit berat / pola hidup tidak sehat yang tidak diobati hingga kesehatan habis (0%).';
    } else if ((S.diri.kesehatan != null && S.diri.kesehatan <= 15) || (S.diri.sakit && S.diri.sakit.berat && S.diri.kesehatan <= 25)) {
      var biayaIgd = hargaRs(S, 'opname');
      var bpDar = S.kesehatan && S.kesehatan.bpjs;
      if (S.bank.saldo >= biayaIgd) { S.bank.saldo -= biayaIgd; S.bank.mutasi.unshift({ n: nBaru, ket: 'Darurat Masuk RS' + (bpDar && bpDar.aktif ? ' (BPJS)' : ' (Umum)'), jml: -biayaIgd }); }
      else S.uang.dompet = Math.max(0, (S.uang.dompet || 0) - biayaIgd);
      S.diri.sakit = null; S.diri.kesehatan = 65; S.diri.stamina = 65;
      S.diri.jmlPingsan = (S.diri.jmlPingsan || 0) + 1;
      if (g.KK_DISTRIBUTOR && g.KK_DISTRIBUTOR.tawarKlaim) g.KK_DISTRIBUTOR.tawarKlaim(S, biayaIgd, 'rawat darurat rumah sakit');
      kabar.unshift('🚑 DARURAT! Kondisimu drop & kamu dilarikan ke Rumah Sakit! Biaya perawatan ' + rp(biayaIgd) + (bpDar && bpDar.aktif ? ' (ditanggung BPJS Kelas ' + bpDar.kelas + ')' : ' (tarif Umum — aktifkan BPJS agar jauh lebih murah!)') + '.');
    }
    return kabar;
  }
  function potongDanaPasangan(ps, jml) {
    if (!ps || jml <= 0) return;
    siapkanKeuanganIstri(ps);
    var drDom = Math.min(ps.dompet || 0, jml);
    ps.dompet = (ps.dompet || 0) - drDom;
    ps.tabungan = Math.max(0, (ps.tabungan || 0) - (jml - drDom));
    if (ps.keuangan) { ps.keuangan.dompet = ps.dompet; ps.keuangan.tabungan = ps.tabungan; }
  }
  function sisaHariNafkah(S) {
    var t = KAL.tgl(S.hari), b = t.m, y = t.y;
    var h = S.hari + 1;
    while (h < S.hari + 35 && KAL.tgl(h).d !== 1) h++;
    return Math.max(1, h - S.hari);
  }
  /* bayar kebutuhan / sekolah / kuliah anggota keluarga: sumber = 'suami' | 'istri' | 'patungan' */
  function bayarKebutuhanKeluarga(S, targetId, biaya, ket, sumber) {
    var kl = (S.keluarga || []).filter(function (x) { return x.id === targetId; })[0];
    if (!kl) return 'Anggota keluarga tidak ditemukan.';
    biaya = Math.round(+biaya || 0);
    if (biaya <= 0) return 'Nominal tidak valid.';
    var ps = pasanganAktif(S), danaPs = ps ? ((ps.tabungan || 0) + (ps.dompet || 0)) : 0;
    if (sumber === 'istri') {
      if (!ps) return 'Belum punya pasangan.';
      if (danaPs < biaya) return 'Uang ' + ps.nama + ' tidak cukup (' + rp(danaPs) + ').';
      potongDanaPasangan(ps, biaya);
      kl.bahagia = Math.min(100, (kl.bahagia || 80) + 12);
      return { ok: true, teks: ps.nama + ' membayarkan ' + ket + ' untuk ' + kl.nama + ' (' + rp(biaya) + ') dari uangnya sendiri.' };
    }
    if (sumber === 'patungan') {
      if (!ps) return 'Belum punya pasangan untuk patungan.';
      var separuh = Math.round(biaya / 2), sisaS = biaya - separuh;
      if (danaPs < separuh) return 'Uang ' + ps.nama + ' tidak cukup untuk patungan (' + rp(separuh) + ').';
      if (S.bank.saldo < sisaS && (S.uang.dompet || 0) < sisaS) return 'Uangmu tidak cukup untuk patungan (' + rp(sisaS) + ').';
      potongDanaPasangan(ps, separuh);
      if (S.bank.saldo >= sisaS) { S.bank.saldo -= sisaS; S.bank.mutasi.unshift({ n: S.hari, ket: 'Patungan ' + ket + ' ' + kl.nama, jml: -sisaS }); }
      else S.uang.dompet -= sisaS;
      kl.bahagia = Math.min(100, (kl.bahagia || 80) + 15);
      ps.bahagia = Math.min(100, (ps.bahagia || 80) + 6);
      return { ok: true, teks: 'Patungan 50/50 dengan ' + ps.nama + ' untuk ' + ket + ' ' + kl.nama + ' (' + rp(sisaS) + ' + ' + rp(separuh) + ') berhasil!' };
    }
    /* default: dibayar suami/pemain */
    if (S.bank.saldo >= biaya) { S.bank.saldo -= biaya; S.bank.mutasi.unshift({ n: S.hari, ket: ket + ' ' + kl.nama, jml: -biaya }); }
    else if ((S.uang.dompet || 0) >= biaya) { S.uang.dompet -= biaya; }
    else return 'Saldo tidak cukup untuk ' + ket + ' (' + rp(biaya) + ').';
    kl.bahagia = Math.min(100, (kl.bahagia || 80) + 15);
    return { ok: true, teks: 'Kamu membayarkan ' + ket + ' untuk ' + kl.nama + ' (' + rp(biaya) + ').' };
  }
  /* jalan-jalan bersama keluarga dengan mobil sendiri */
  var JALAN_KELUARGA = [
    { id: 'keliling', nama: 'Keliling Kota & Streetfood', biaya: 150000, km: 15, jam: 2, bahagia: 12, sehat: 2, bersalah: 0, hb: 5, ket: 'Santai keliling kota sambil jajan kuliner' },
    { id: 'mall', nama: 'Jalan-jalan ke Mall & Makan', biaya: 500000, km: 20, jam: 3, bahagia: 22, sehat: 5, bersalah: 8, hb: 12, ket: 'Belanja & makan enak bareng keluarga di mall' },
    { id: 'wisata', nama: 'Wisata Pantai / Taman Bermain', biaya: 1500000, km: 40, jam: 5, bahagia: 35, sehat: 12, bersalah: 15, hb: 18, ket: 'Liburan seru seharian, semua makin harmonis' },
    { id: 'resort', nama: 'Staycation Resort & Shopping Mewah', biaya: 4500000, km: 50, jam: 6, bahagia: 50, sehat: 20, bersalah: 30, hb: 28, ket: 'Liburan mewah, kebahagiaan keluarga maksimal!' }
  ];
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) window.KK_SEJARAH.daftar(JALAN_KELUARGA, ['biaya'], 'harga'); /* P196: harga ikut tahun game */
  function jalanKeluarga(S, id) {
    var kotaPem = kabDi(S) || S.kota || 'pontianak';
    var nmKotaPem = _namaKotaLdr(S, kotaPem);
    var nmKotaDom = _namaKotaLdr(S, S.kota || 'pontianak');
    if (!S.keluarga || !S.keluarga.length) return 'Belum ada anggota keluarga untuk diajak jalan-jalan.';
    var kelDiSini = S.keluarga.filter(function (kl) {
      if (!kl || kl.sakit || kl.phLuar) return false;
      if (g.KK_TEMAN && g.KK_TEMAN.sedangKeluar && g.KK_TEMAN.sedangKeluar(kl, S)) return false;
      var kKl = kotaKeluarga(S, kl);
      return kKl === kotaPem;
    });
    if (!kelDiSini.length) {
      return '📍 Keluargamu sedang berada di ' + nmKotaDom + ', sedangkan kamu di ' + nmKotaPem + '. Tidak bisa jalan-jalan bareng saat beda kota!';
    }
    if (!S.mobil) return 'Butuh mobil sendiri untuk jalan-jalan bersama keluarga.';
    if ((S.mobil.kotaLokasi || S.kota) !== kotaPem) {
      return '🚫 Mobil pribadimu sedang terparkir di ' + _namaKotaLdr(S, S.mobil.kotaLokasi || S.kota) + ', bukan di ' + nmKotaPem + '.';
    }
    if (g.KK_MOBIL && g.KK_MOBIL.pikap(S)) return 'Mobil pikap kurang nyaman untuk jalan-jalan keluarga. Pakai MPV/SUV/Hatchback/Sedan.';
    var x = JALAN_KELUARGA.filter(function (j) { return j.id === id; })[0];
    if (!x) return 'Tujuan tidak ditemukan.';
    if (!g.KK_MOBIL.cukup(S, x.km)) return S.mobil.bbm === 'listrik' ? 'Baterai mobil listrik tidak cukup untuk jalan-jalan ' + x.km + ' km.' : 'Bensin mobil tidak cukup untuk jalan-jalan ' + x.km + ' km.';
    if ((S.uang.dompet || 0) >= x.biaya) S.uang.dompet -= x.biaya;
    else if (S.bank.saldo >= x.biaya) { S.bank.saldo -= x.biaya; S.bank.mutasi.unshift({ n: S.hari, ket: 'Jalan-jalan keluarga: ' + x.nama, jml: -x.biaya }); }
    else return 'Uang tidak cukup untuk ' + x.nama + ' (' + rp(x.biaya) + ').';
    g.KK_MOBIL.jalan(S, x.km, 1);
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + x.biaya;
    S.diri.kenyang = Math.min(100, S.diri.kenyang + 45);
    S.diri.minum = Math.min(100, S.diri.minum + 45);
    S.diri.stamina = Math.min(KK_STAMINA_MAKS(S), S.diri.stamina + 15);
    S.diri.kesehatan = Math.min(100, (S.diri.kesehatan == null ? 100 : S.diri.kesehatan) + x.sehat);
    if (x.bersalah) S.diri.rasaBersalah = Math.max(0, (S.diri.rasaBersalah || 0) - x.bersalah);
    kelDiSini.forEach(function (kl) {
      kl.bahagia = Math.min(100, (kl.bahagia || 80) + x.bahagia);
      if (adalahPasangan(kl)) kl.hb = Math.min(100, (kl.hb || 30) + x.hb);
    });
    return { ok: true, menit: x.jam * 60, teks: '🚗 Jalan-jalan ke ' + x.nama + ' (' + rp(x.biaya) + ', ' + x.km + ' km) selesai! Kebahagiaan keluarga +' + x.bahagia + '%!' };
  }
  /* belikan / kredit hadiah (HP, Motor, Rumah) untuk keluarga atau teman — mengikuti tahun rilis game */
  var KATALOG_HADIAH = [
    { id: 'hp_redmi9a', kat: 'HP', tahun: 2020, sampai: 2022, nama: 'Xiaomi Redmi 9A', harga: 1200000, dp: 0.1, tenor: 12, naik: 14 },
    { id: 'hp_a51', kat: 'HP', tahun: 2020, sampai: 2022, nama: 'Samsung Galaxy A51', harga: 4300000, dp: 0.1, tenor: 12, naik: 22 },
    { id: 'hp_iphone11', kat: 'HP', tahun: 2020, sampai: 2022, nama: 'iPhone 11 Pro Max', harga: 20000000, dp: 0.1, tenor: 12, naik: 34 },
    { id: 'hp_redmi12c', kat: 'HP', tahun: 2023, nama: 'Xiaomi Redmi 12C', harga: 1400000, dp: 0.1, tenor: 12, naik: 16 },
    { id: 'hp_a54', kat: 'HP', tahun: 2023, nama: 'Samsung Galaxy A54 5G', harga: 6000000, dp: 0.1, tenor: 12, naik: 24 },
    { id: 'hp_iphone15', kat: 'HP', tahun: 2023, nama: 'iPhone 15 Pro Max', harga: 24500000, dp: 0.1, tenor: 12, naik: 36 },
    { id: 'hp_redmi', kat: 'HP', tahun: 2024, nama: 'Xiaomi Redmi 14C', harga: 1800000, dp: 0.1, tenor: 12, naik: 17 },
    { id: 'hp_samsung', kat: 'HP', tahun: 2024, nama: 'Samsung Galaxy A55 5G', harga: 6000000, dp: 0.1, tenor: 12, naik: 25 },
    { id: 'hp_iphone', kat: 'HP', tahun: 2024, nama: 'iPhone 16 Pro Max', harga: 25500000, dp: 0.1, tenor: 12, naik: 38 },
    { id: 'mtr_beat', kat: 'Motor', tahun: 2020, nama: 'Honda BeAT CBS', harga: 19400000, dp: 0.1, tenor: 24, naik: 32 },
    { id: 'mtr_nmax', kat: 'Motor', tahun: 2020, nama: 'Yamaha NMAX 155', harga: 32200000, dp: 0.1, tenor: 24, naik: 40 },
    { id: 'mtr_vespa', kat: 'Motor', tahun: 2020, nama: 'Vespa Primavera 150', harga: 54100000, dp: 0.1, tenor: 24, naik: 48 },
    { id: 'rmh_subsidi', kat: 'Rumah', tahun: 2020, nama: 'Rumah Subsidi Tipe 36', harga: 166000000, dp: 0.05, tenor: 180, naik: 50 },
    { id: 'rmh_45', kat: 'Rumah', tahun: 2020, nama: 'Rumah Tipe 45', harga: 450000000, dp: 0.1, tenor: 180, naik: 60 },
    { id: 'rmh_mewah', kat: 'Rumah', tahun: 2020, nama: 'Rumah Mewah Tipe 200', harga: 2500000000, dp: 0.1, tenor: 180, naik: 80 }
  ];
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) window.KK_SEJARAH.daftar(KATALOG_HADIAH.filter(function (x) { return x.kat !== 'HP'; }), ['harga'], 'harga'); /* P196: motor dan rumah ikut harga tahun game */
  function belikanHadiah(S, targetJenis, targetId, itemId, kredit) {
    var it = KATALOG_HADIAH.filter(function (x) { return x.id === itemId; })[0];
    if (!it) return 'Barang tidak ditemukan.';
    var thnH = KAL.tgl(S.hari).y;
    if ((it.tahun || 2023) > thnH) return it.nama + ' baru rilis tahun ' + it.tahun + ' (tahun saat ini ' + thnH + ').';
    if (it.sampai && it.sampai < thnH) return it.nama + ' sudah tidak dijual baru.';
    var target = targetJenis === 'teman'
      ? (S.teman || []).filter(function (x) { return x.id === targetId; })[0]
      : (S.keluarga || []).filter(function (x) { return x.id === targetId; })[0];
    if (!target) return 'Penerima tidak ditemukan.';
    if (kredit) {
      if (S.kreditBuruk) return 'Pengajuan kredit ditolak: ada riwayat telat bayar cicilan.';
      var dpRp = Math.round(it.harga * it.dp / 10000) * 10000;
      var pokok = it.harga - dpRp;
      var angs = Math.round((pokok * (1 + 0.008 * it.tenor) / it.tenor) / 1000) * 1000;
      if (S.bank.saldo < dpRp) return 'Saldo rekening tidak cukup untuk DP ' + rp(dpRp) + '.';
      S.bank.saldo -= dpRp;
      S.bank.mutasi.unshift({ n: S.hari, ket: 'DP Kredit ' + it.nama + ' untuk ' + target.nama, jml: -dpRp });
      S.cicilanHadiah = S.cicilanHadiah || [];
      S.cicilanHadiah.push({ nama: it.nama, untuk: target.nama, angsuran: angs, sisa: it.tenor, terbayarSampai: blnNo(S.hari) });
      target.hadiah = target.hadiah || [];
      target.hadiah.push(it.nama + ' (Kredit)');
      if (targetJenis === 'teman') { target.hubungan = Math.min(100, (target.hubungan || 50) + it.naik); if (g.KK_TEMAN) g.KK_TEMAN.tambahPdkt(S, target, it.naik * 0.4); }
      else target.bahagia = Math.min(100, (target.bahagia || 80) + it.naik);
      return { ok: true, teks: '🎁 Kredit ' + it.nama + ' untuk ' + target.nama + ' disetujui! DP ' + rp(dpRp) + ', angsuran ' + rp(angs) + '/bln (' + it.tenor + ' bln).' };
    }
    if (S.bank.saldo >= it.harga) { S.bank.saldo -= it.harga; S.bank.mutasi.unshift({ n: S.hari, ket: 'Belikan ' + it.nama + ' untuk ' + target.nama, jml: -it.harga }); }
    else if ((S.uang.dompet || 0) >= it.harga) S.uang.dompet -= it.harga;
    else return 'Saldo tidak cukup untuk membelikan ' + it.nama + ' (' + rp(it.harga) + ').';
    target.hadiah = target.hadiah || [];
    target.hadiah.push(it.nama);
    if (targetJenis === 'teman') { target.hubungan = Math.min(100, (target.hubungan || 50) + it.naik); if (g.KK_TEMAN) g.KK_TEMAN.tambahPdkt(S, target, it.naik * 0.4); }
    else target.bahagia = Math.min(100, (target.bahagia || 80) + it.naik);
    return { ok: true, teks: '🎁 Kamu membelikan ' + it.nama + ' (' + rp(it.harga) + ') untuk ' + target.nama + '! Dia sangat senang!' };
  }
  function bayarCicilanHadiah(S, idx) {
    if (!S.cicilanHadiah || !S.cicilanHadiah[idx]) return 'Cicilan hadiah tidak ditemukan.';
    var ch = S.cicilanHadiah[idx];
    if (S.bank.saldo < ch.angsuran) return 'Saldo rekening tidak cukup untuk bayar cicilan ' + ch.nama + ' (' + rp(ch.angsuran) + ').';
    S.bank.saldo -= ch.angsuran;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Bayar cicilan ' + ch.nama + ' (' + ch.untuk + ')', jml: -ch.angsuran });
    ch.sisa--;
    var blnNext = blnNo(S.hari) + 1;
    ch.terbayarSampai = Math.max(ch.terbayarSampai || (blnNext - 1), blnNext - 1) + 1;
    if (ch.sisa <= 0) {
      S.cicilanHadiah.splice(idx, 1);
      return { ok: true, teks: '🎉 Cicilan ' + ch.nama + ' untuk ' + ch.untuk + ' sudah LUNAS!' };
    }
    return { ok: true, teks: 'Cicilan ' + ch.nama + ' (' + rp(ch.angsuran) + ') dibayar (bulan ini lunas, tidak ditagih lagi). Sisa ' + ch.sisa + ' bln.' };
  }
  /* ---------- keuangan pasangan, nafkah bebas nominal, pinjam/bantuan beli, aktivitas keluarga, penginapan/hotel ---------- */
  function bayarNafkah(S, nominal) {
    var pasList = daftarPasangan(S), pas = pasList[0] || pasanganAktif(S);
    if (!pas) return 'Belum punya pasangan.';
    var jml = Math.round(+(nominal != null ? nominal : 500000) || 0);
    if (jml < 1000) return 'Nominal nafkah minimal Rp1.000.';
    if (S.bank.saldo >= jml) {
      S.bank.saldo -= jml;
      S.bank.mutasi.unshift({ n: S.hari, ket: 'Nafkah untuk ' + pas.nama, jml: -jml });
    } else if ((S.uang.dompet || 0) >= jml) {
      S.uang.dompet -= jml;
    } else return 'Uang tidak cukup untuk nafkah (' + rp(jml) + ').';
    siapkanKeuanganIstri(pas, S);
    pas.dompet = (pas.dompet || 0) + Math.round(jml * 0.35);
    pas.tabungan = (pas.tabungan || 0) + (jml - Math.round(jml * 0.35));
    if (pas.keuangan) {
      pas.keuangan.dompet = pas.dompet;
      pas.keuangan.tabungan = pas.tabungan;
      pas.keuangan.totalMasuk = (pas.keuangan.totalMasuk || 0) + jml;
      pas.keuangan.totalPendapatan = (pas.keuangan.totalPendapatan || 0) + jml;
      pas.keuangan.log.unshift({ hari: S.hari || 0, ket: 'Nafkah bulanan dari suami', jumlah: jml, jml: jml, tipe: 'masuk', masuk: true });
      if (pas.keuangan.log.length > 15) pas.keuangan.log.length = 15;
    }
    var bonusHrm = jml >= 5000000 ? 24 : jml >= 2000000 ? 18 : jml >= 500000 ? 14 : 10;
    var bonusPrs = jml >= 2000000 ? 8 : 5;
    (pasList.length ? pasList : [pas]).forEach(function (ps) {
      ps.bahagia = Math.min(100, (ps.bahagia == null ? 80 : ps.bahagia) + bonusHrm);
      ps.perasaan = Math.min(100, (ps.perasaan == null ? 75 : ps.perasaan) + bonusPrs);
    });
    var blnIni = blnNo(S.hari);
    S.nafkahTerbayarSampai = Math.max(S.nafkahTerbayarSampai || 0, blnIni);
    S.bulanTanpaNafkah = 0;
    S.nafkahTerakhirHari = S.hari;
    S.tagihanNafkah = null;
    /* uang istri dipakai untuk seluruh kebutuhan rumah tangga sebulan */
    S.rumahTangga = { aktifSampai: Math.max((S.rumahTangga && S.rumahTangga.aktifSampai) || S.hari, S.hari) + 30, paket: 'cukup' };
    return { ok: true, teks: '💝 Nafkah ' + rp(jml) + ' diberikan ke ' + pas.nama + '! Keharmonisan +' + bonusHrm + '% & kebutuhan rumah tangga 30 hari terjamin.' };
  }
  function pinjamPasangan(S, id, jml) {
    var ps = (S.keluarga || []).filter(function (x) { return x.id === id; })[0] || pasanganAktif(S);
    if (!ps) return 'Pasangan tidak ditemukan.';
    siapkanKeuanganIstri(ps, S);
    var danaPs = (ps.tabungan || 0) + (ps.dompet || 0);
    if (danaPs <= 0) return 'Tabungan & dompet ' + ps.nama + ' sedang kosong (Rp0).';
    jml = (jml === 'semua') ? danaPs : Math.round(+jml || 0);
    if (jml <= 0) return 'Masukkan nominal pinjaman.';
    if (danaPs < jml) return 'Tabungan & dompet ' + ps.nama + ' hanya ' + rp(danaPs) + '.';
    var hrm = ps.bahagia == null ? 80 : ps.bahagia;
    var peluang = hrm > 90 ? 0.96 : hrm >= 70 ? 0.72 : 0.3;
    if (Math.random() > peluang) return ps.nama + ' belum bersedia meminjamkan uang sekarang (hubungan ' + Math.round(hrm) + '%).';
    var drTab = Math.min(ps.tabungan || 0, jml);
    ps.tabungan = (ps.tabungan || 0) - drTab;
    ps.dompet = Math.max(0, (ps.dompet || 0) - (jml - drTab));
    if (ps.keuangan) {
      ps.keuangan.dompet = ps.dompet;
      ps.keuangan.tabungan = ps.tabungan;
      ps.keuangan.log.unshift({ hari: S.hari || 0, ket: 'Dipinjam suami', jumlah: jml, jml: -jml, tipe: 'keluar', masuk: false });
      if (ps.keuangan.log.length > 15) ps.keuangan.log.length = 15;
    }
    S.bank.saldo += jml;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Pinjam uang dari ' + ps.nama, jml: jml });
    S.utangPasangan = (S.utangPasangan || 0) + jml;
    return { ok: true, teks: ps.nama + ' meminjamkan ' + rp(jml) + ' (dari total tabungan & dompet gabungan) ke rekeningmu. Total utang ke pasangan: ' + rp(S.utangPasangan) + '.' };
  }
  function bayarUtangPasangan(S, jml) {
    var ps = pasanganAktif(S); if (!ps) return 'Pasangan tidak ditemukan.';
    siapkanKeuanganIstri(ps, S);
    var ut = S.utangPasangan || 0; if (ut <= 0) return 'Tidak ada utang ke pasangan.';
    jml = Math.min(ut, Math.round(+jml || ut));
    if (S.bank.saldo >= jml) { S.bank.saldo -= jml; S.bank.mutasi.unshift({ n: S.hari, ket: 'Bayar utang ke ' + ps.nama, jml: -jml }); }
    else if ((S.uang.dompet || 0) >= jml) { S.uang.dompet -= jml; }
    else return 'Uang tidak cukup untuk bayar utang (' + rp(jml) + ').';
    ps.tabungan = (ps.tabungan || 0) + jml;
    if (ps.keuangan) {
      ps.keuangan.tabungan = ps.tabungan;
      ps.keuangan.log.unshift({ hari: S.hari || 0, ket: 'Pelunasan utang dari suami', jumlah: jml, jml: jml, tipe: 'masuk', masuk: true });
      if (ps.keuangan.log.length > 15) ps.keuangan.log.length = 15;
    }
    S.utangPasangan = Math.max(0, ut - jml);
    ps.bahagia = Math.min(100, (ps.bahagia || 80) + 5);
    return { ok: true, teks: 'Utang ke ' + ps.nama + ' dibayar ' + rp(jml) + '. Sisa utang: ' + rp(S.utangPasangan) + '.' };
  }
  function mintaBantuanPasangan(S, jml) {
    var ps = pasanganAktif(S); if (!ps) return 'Belum punya pasangan.';
    siapkanKeuanganIstri(ps, S);
    var danaPs = (ps.tabungan || 0) + (ps.dompet || 0);
    if (danaPs < 100000) return 'Tabungan & dompet ' + ps.nama + ' belum cukup (' + rp(danaPs) + ').';
    jml = jml === 'semua' ? danaPs : Math.min(danaPs, Math.round(+jml || 0));
    if (jml <= 0) return 'Nominal tidak valid.';
    var hrm = ps.bahagia == null ? 80 : ps.bahagia;
    var peluang = hrm > 90 ? 0.95 : hrm >= 75 ? 0.65 : 0.22;
    if (Math.random() > peluang) {
      return ps.nama + ' menolak bantu beli saat ini ("Hubungan kita lagi kurang harmonis, ' + Math.round(hrm) + '%"). Jaga keharmonisan >90% agar mudah setuju!';
    }
    var drTab = Math.min(ps.tabungan || 0, jml);
    ps.tabungan = (ps.tabungan || 0) - drTab;
    ps.dompet = Math.max(0, (ps.dompet || 0) - (jml - drTab));
    if (ps.keuangan) { ps.keuangan.dompet = ps.dompet; ps.keuangan.tabungan = ps.tabungan; }
    S.bank.saldo += jml;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Bantuan belanja dari ' + ps.nama, jml: jml });
    return { ok: true, teks: '❤️ ' + ps.nama + ' setuju membantu! ' + rp(jml) + ' ditransfer ke rekeningmu untuk kebutuhan belanjamu.' };
  }
  function aturAktivitasKeluarga(S, id, mode) {
    var kl = (S.keluarga || []).filter(function (x) { return x.id === id; })[0];
    if (!kl || adalahPasangan(kl)) return 'Anggota keluarga tidak ditemukan.';
    var us = KAL.usia(S.hari, kl.tglLahir);
    if (mode === 'kerja' && us < 17) return kl.nama + ' masih ' + us + ' tahun (minimal 17 tahun untuk bekerja).';
    kl.aktivitas = mode === 'kerja' ? 'kerja' : 'rumah';
    return { ok: true, teks: kl.nama + (kl.aktivitas === 'kerja' ? ' sekarang bekerja dan ikut membantu kebutuhan rumah tangga tiap bulan.' : ' sekarang di rumah (membantu memasak & mengurus rumah).') };
  }
  var PENGINAPAN_LUAR = [
    { id: 'melati', nama: 'Penginapan Melati', harga: 50000, jam: 6, stamina: 75, sehat: 2, bersalah: 0, kebal: 0, ket: 'Hemat, aman dari angin malam' },
    { id: 'wisma', nama: 'Wisma / Losmen AC', harga: 120000, jam: 7, stamina: 90, sehat: 6, bersalah: 5, kebal: 0, ket: 'Kamar AC nyaman, tidur lebih nyenyak' },
    { id: 'hotel3', nama: 'Hotel Bintang 3', harga: 350000, jam: 8, stamina: 100, sehat: 14, bersalah: 15, kebal: 1, ket: 'Kasur empuk + sarapan, tubuh segar & kebal sakit 1 hr' },
    { id: 'hotel4', nama: 'Hotel Bintang 4', harga: 750000, jam: 8, stamina: 100, sehat: 22, bersalah: 25, kebal: 2, ket: 'Fasilitas lengkap, pulihkan kesehatan & kebal sakit 2 hr' },
    { id: 'hotel5', nama: 'Hotel Bintang 5 Mewah', harga: 1800000, jam: 8, stamina: 100, sehat: 40, bersalah: 40, kebal: 3, ket: 'Kamar mewah + spa, stamina & kesehatan prima, kebal sakit 3 hr' }
  ];
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) window.KK_SEJARAH.daftar(PENGINAPAN_LUAR, ['harga'], 'harga'); /* P196: harga ikut tahun game */
  function pasanganIkutTravel(S) {
    if (!S || !S.keluarga) return null;
    if (S.hotelAktif && S.hotelAktif.pasanganId) {
      var kHot = S.keluarga.filter(function (k) { return k && k.id === S.hotelAktif.pasanganId; })[0];
      if (kHot) return kHot;
    }
    if (S.sedangJalanPasangan) {
      var sj = S.sedangJalanPasangan;
      var kSj = S.keluarga.filter(function (k) {
        return k && adalahPasangan(k) && ((sj.id && k.id === sj.id) || (sj.nama && k.nama === sj.nama));
      })[0];
      if (kSj) return kSj;
    }
    if (S.transit) {
      if (S.transit.penumpangPasangan) {
        var tp = S.transit.penumpangPasangan;
        var kTns = S.keluarga.filter(function (k) {
          return k && adalahPasangan(k) && ((tp.id && k.id === tp.id) || (tp.nama && k.nama === tp.nama));
        })[0];
        if (kTns) return kTns;
      }
      if (Array.isArray(S.transit.bawaKeluargaIds) && S.transit.bawaKeluargaIds.length) {
        var kBawa = S.keluarga.filter(function (k) {
          return k && adalahPasangan(k) && S.transit.bawaKeluargaIds.indexOf(k.id) >= 0;
        })[0];
        if (kBawa) return kBawa;
      }
    }
    var T = S.travel;
    if (T) {
      if (T.trip && T.trip.penumpangPasangan) {
        var trp = T.trip.penumpangPasangan;
        var kTr = S.keluarga.filter(function (k) {
          return k && ((trp.id && k.id === trp.id) || (trp.nama && k.nama === trp.nama));
        })[0];
        if (kTr) return kTr;
      }
      if (T.trip && Array.isArray(T.trip.pendampingKeluarga)) {
        for (var pi = 0; pi < T.trip.pendampingKeluarga.length; pi++) {
          var dk = T.trip.pendampingKeluarga[pi];
          var kPd = dk && S.keluarga.filter(function (k) { return k && k.id === dk.id && adalahPasangan(k); })[0];
          if (kPd) return kPd;
        }
      }
      if (T.aktif) {
        if (T.bawaIstri && daftarPasangan) {
          var kotaT = T.di || S.kota;
          var kBw = daftarPasangan(S).filter(function (p) {
            if (!p || p.phLuar) return false;
            var kP = kotaKeluarga(S, p);
            return kP === kotaT;
          })[0];
          if (kBw) return kBw;
        }
        if (Array.isArray(T.pendampingIds)) {
          for (var pii = 0; pii < T.pendampingIds.length; pii++) {
            var kPi = S.keluarga.filter(function (k) { return k && k.id === T.pendampingIds[pii] && adalahPasangan(k); })[0];
            if (kPi) return kPi;
          }
        }
      }
    }
    return null;
  }
  /* P665: Cek apakah pasangan sedang ikut di mobil/travel/transit/hotel, atau benar-benar bersama pemain saat ini */
  function apakahPasanganSedangIkut(S, kl) {
    if (!S || !kl) return false;
    var pIkut = pasanganIkutTravel(S);
    return !!(pIkut && pIkut.id === kl.id);
  }
  function apakahPasanganBersamaPemain(S, kl) {
    if (!S || !kl) return false;
    if (apakahPasanganSedangIkut(S, kl)) return true;
    var d = S.diri;
    var sedangMessB = !!(g.KK_KAPAL && ((g.KK_KAPAL.sedangDiMess && g.KK_KAPAL.sedangDiMess(S)) || (g.KK_KAPAL.sedangBertugas && g.KK_KAPAL.sedangBertugas(S))));
    if (d && d.posisi === 'kos' && !sedangMessB && kabDi(S) === kotaKeluarga(S, kl) && !(kl.ldr && kl.ldr.aktif) && !kl.phLuar && kl.lokasi !== 'kedai' && !(kl.sedangSyutingSampai && ((S.hari || 0) * 1440 + Math.floor(S.menit || 0)) < kl.sedangSyutingSampai)) {
      return true;
    }
    if (S.kunjunganIstriLn && S.kunjunganIstriLn.pasId === kl.id) return true;
    return false;
  }
  /* P608+P612: Pasangan hanya ada di kamar hotel jika memang ikut dibawa (tidak otomatis muncul jika pergi sendiri) */
  function pasanganUntukHotel(S) {
    return pasanganIkutTravel(S);
  }
  var HOTEL_ROOM_SERVICE = [
    { id: 'nasgor_hotel', nama: 'Nasi Goreng & Teh Hangat Hotel', harga: 65000, ky: 85, mn: 75, st: 8, sehat: 2, ket: 'Hidangan hangat diantar langsung ke kamar' },
    { id: 'buffet_hotel', nama: 'Sarapan / Brunch Buffet Hotel', harga: 95000, ky: 92, mn: 88, st: 12, sehat: 4, ket: 'Menu lengkap prasmanan + kopi & jus segar' },
    { id: 'steak_hotel', nama: 'Wagyu Tenderloin Steak & Mocktail', harga: 185000, ky: 100, mn: 95, st: 18, sehat: 6, ket: 'Fine dining mewah di kamar suite' },
    { id: 'dessert_hotel', nama: 'Kopi Specialty, Dessert & Buah Segar', harga: 55000, ky: 45, mn: 85, st: 10, sehat: 2, ket: 'Camilan & minuman santai sambil menonton TV' }
  ];
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) window.KK_SEJARAH.daftar(HOTEL_ROOM_SERVICE, ['harga'], 'harga');
  function masukHotel(S, id) {
    var x = PENGINAPAN_LUAR.filter(function (p) { return p.id === id; })[0];
    if (!x) return 'Pilihan penginapan tidak ditemukan.';
    var fmtH = function (v) { return (g.KK_LN && g.KK_LN.formatDariRp) ? g.KK_LN.formatDariRp(S, v, { pakaiIndeks: true }) : rp(v); };
    var byrH = g.KK_UANG && g.KK_UANG.bayarPilihan
      ? (g.KK_UANG.bayarPilihan(S, x.harga, 'Check-in ' + x.nama, S._metodeBayar || 'dompet') === true ||
         g.KK_UANG.bayarPilihan(S, x.harga, 'Check-in ' + x.nama, 'bank') === true ||
         g.KK_UANG.bayarPilihan(S, x.harga, 'Check-in ' + x.nama, 'ewallet') === true)
      : false;
    if (!byrH) return 'Uang tidak cukup untuk check-in ' + x.nama + ' (' + fmtH(x.harga) + ').';
    S.hariIni = S.hariIni || {};
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + x.harga;
    var pasIkut = pasanganUntukHotel(S);
    var kelasMap = { melati: 1, wisma: 2, hotel3: 3, hotel4: 4, hotel5: 5 };
    var kotaAkt = kabDi(S) || S.kota || 'pontianak';
    var kotaNama = (g.KK_RUTE && g.KK_RUTE.nama) ? g.KK_RUTE.nama(kotaAkt) : kotaAkt;
    var hariNowH = S.hari || 0, mntNowH = Math.floor(S.menit || 0) % 1440;
    /* P599: Check-in sebelum atau sesudah jam 12:00 siang -> batas check-out selalu jam 12:00 siang ESOKNYA (check-in pagi sebelum 12:00 lebih untung durasi!) */
    var checkoutAtH = (hariNowH + 1) * 1440 + 720;
    S.hotelAktif = {
      id: x.id,
      nama: x.nama,
      kelas: kelasMap[x.id] || 3,
      harga: x.harga,
      jam: x.jam,
      stamina: x.stamina,
      sehat: x.sehat,
      bersalah: x.bersalah || 0,
      kebal: x.kebal || 0,
      kotaId: kotaAkt,
      kotaNama: kotaNama,
      hariMasuk: hariNowH,
      menitMasuk: mntNowH,
      checkoutAt: checkoutAtH,
      pasanganId: pasIkut ? pasIkut.id : null,
      pasanganNama: pasIkut ? pasIkut.nama : null,
      sudahTidur: false,
      dariTravel: !!(S.travel && S.travel.aktif)
    };
    S.diri.diHotelHari = S.hari;
    S.diri.posisi = 'luar';
    if (pasIkut) pasIkut.bahagia = Math.min(100, (pasIkut.bahagia || 75) + (kelasMap[x.id] >= 4 ? 10 : 5));
    var jamDurasiH = Math.round(((checkoutAtH - (hariNowH * 1440 + mntNowH)) / 60) * 10) / 10;
    return {
      ok: true,
      hotel: S.hotelAktif,
      teks: '🏨 Check-in di ' + x.nama + ' (' + kotaNama + ', ' + fmtH(x.harga) + ')' + (pasIkut ? ' bersama ' + pasIkut.nama : '') + '! Batas check-out besok pukul 12.00 siang (~' + String(jamDurasiH).replace('.', ',') + ' jam).'
    };
  }
  function cekCheckoutHotel(S) {
    var H = S && S.hotelAktif;
    if (!H || !H.id) return null;
    if (typeof H.checkoutAt !== 'number') H.checkoutAt = ((H.hariMasuk || S.hari || 0) + 1) * 1440 + 720;
    var nowM = (S.hari || 0) * 1440 + Math.floor(S.menit || 0);
    if (nowM <= H.checkoutAt) return null;
    var hariTambah = Math.floor((nowM - H.checkoutAt) / 1440) + 1;
    var biayaTambah = (H.harga || 0) * hariTambah;
    var fmtH = function (v) { return (g.KK_LN && g.KK_LN.formatDariRp) ? g.KK_LN.formatDariRp(S, v, { pakaiIndeks: true }) : rp(v); };
    var ketExt = 'Perpanjang ' + H.nama + ' (+' + hariTambah + ' hari, lewat jam 12:00)';
    var byrExt = biayaTambah <= 0 || (g.KK_UANG && g.KK_UANG.bayarPilihan && (
      g.KK_UANG.bayarPilihan(S, biayaTambah, ketExt, S._metodeBayar || 'dompet') === true ||
      g.KK_UANG.bayarPilihan(S, biayaTambah, ketExt, 'bank') === true ||
      g.KK_UANG.bayarPilihan(S, biayaTambah, ketExt, 'ewallet') === true
    ));
    if (byrExt) {
      S.hariIni = S.hariIni || {};
      S.hariIni.pribadi = (S.hariIni.pribadi || 0) + biayaTambah;
      H.checkoutAt += hariTambah * 1440;
      return { extended: true, hari: hariTambah, biaya: biayaTambah, teks: '🕛 Lewat batas check-out 12.00 siang — sewa ' + H.nama + ' otomatis diperpanjang +' + hariTambah + ' hari (' + fmtH(biayaTambah) + '). Batas check-out baru: besok 12.00.' };
    }
    var nmOut = H.nama;
    S.hotelAktif = null;
    if (S.diri) S.diri.diHotelHari = null;
    if (S.hp) S.hp.cas = false;
    return { autoCheckout: true, teks: '🕛 Lewat batas check-out 12.00 siang & saldo tidak cukup untuk perpanjang ' + nmOut + ' (' + fmtH(biayaTambah) + '). Otomatis check-out.' };
  }
  function tidurDiHotel(S) {
    var H = S && S.hotelAktif;
    if (!H) return 'Kamu tidak sedang berada di kamar hotel.';
    var maxStIn = g.KK_STAMINA_MAKS ? g.KK_STAMINA_MAKS(S) : 100;
    var stAwal = Math.max(0, Math.min(maxStIn, S.diri.stamina || 0));
    var jamNatural = Math.max(5, Math.min(9, Math.round((5 + ((Math.max(0, 100 - stAwal)) / 100) * 4) * 10) / 10));
    S.diri.stamina = H.kelas >= 3 ? maxStIn : Math.min(maxStIn, Math.max(S.diri.stamina || 0, H.stamina || 85));
    S.diri.kesehatan = Math.min(100, (S.diri.kesehatan == null ? 100 : S.diri.kesehatan) + (H.sehat || 6));
    var akhirInap = S.hari * 1440 + Math.floor(S.menit || 0) + Math.round(jamNatural * 60);
    S.diri.riwayatTidur = (S.diri.riwayatTidur || []).concat([{ akhir: akhirInap, jam: jamNatural }]).slice(-4);
    S.diri._melekSejak = null;
    if (H.bersalah) S.diri.rasaBersalah = Math.max(0, (S.diri.rasaBersalah || 0) - H.bersalah);
    if (H.kebal) S.diri.kebalSampai = Math.max(S.diri.kebalSampai || -1, S.hari + H.kebal);
    if ((H.kelas || 1) >= 3) { S.diri.kenyang = Math.min(100, (S.diri.kenyang || 50) + 35); S.diri.minum = Math.min(100, (S.diri.minum || 50) + 35); }
    H.sudahTidur = true;
    return {
      ok: true,
      menit: Math.round(jamNatural * 60),
      jam: jamNatural,
      teks: '😴 Tidur nyenyak di ' + H.nama + ' (' + String(jamNatural).replace('.', ',') + ' jam). Stamina ' + Math.round(S.diri.stamina) + '%, kesehatan ' + Math.round(S.diri.kesehatan) + '%!'
    };
  }
  function roomServiceHotel(S, menuId) {
    var H = S && S.hotelAktif;
    if (!H) return 'Kamu tidak sedang berada di kamar hotel.';
    var m = HOTEL_ROOM_SERVICE.filter(function (x) { return x.id === menuId; })[0];
    if (!m) return 'Menu room service tidak ditemukan.';
    var pas = pasanganIkutTravel(S);
    var total = m.harga * (pas ? 2 : 1);
    var fmtH = function (v) { return (g.KK_LN && g.KK_LN.formatDariRp) ? g.KK_LN.formatDariRp(S, v, { pakaiIndeks: true }) : rp(v); };
    var ket = 'Room Service ' + H.nama + ': ' + m.nama + (pas ? ' (2× berdua ' + pas.nama + ')' : '');
    var byr = g.KK_UANG && g.KK_UANG.bayarPilihan
      ? (g.KK_UANG.bayarPilihan(S, total, ket, S._metodeBayar || 'dompet') === true ||
         g.KK_UANG.bayarPilihan(S, total, ket, 'bank') === true ||
         g.KK_UANG.bayarPilihan(S, total, ket, 'ewallet') === true)
      : false;
    if (!byr) return 'Saldo tidak cukup untuk Room Service ' + m.nama + ' (' + fmtH(total) + ').';
    S.hariIni = S.hariIni || {};
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + total;
    S.diri.kenyang = batas((S.diri.kenyang || 0) + m.ky);
    S.diri.minum = batas((S.diri.minum || 0) + m.mn);
    S.diri.stamina = batasS(S, (S.diri.stamina || 0) + (m.st || 0));
    if (m.sehat) S.diri.kesehatan = batas((S.diri.kesehatan == null ? 100 : S.diri.kesehatan) + m.sehat);
    if (pas) { pas.bahagia = Math.min(100, (pas.bahagia || 75) + 6); pas.perasaan = Math.min(100, (pas.perasaan || 75) + 4); }
    return { ok: true, menit: 20, teks: '🍽️ Room Service: ' + m.nama + (pas ? ' (2× berdua ' + pas.nama + ')' : '') + ' (' + fmtH(total) + ') — kenyang ' + Math.round(S.diri.kenyang) + '%, minum ' + Math.round(S.diri.minum) + '%!' };
  }
  function aktivitasHotel(S, jenis) {
    var H = S && S.hotelAktif;
    if (!H) return 'Kamu tidak sedang berada di kamar hotel.';
    var pas = pasanganIkutTravel(S);
    if (jenis === 'mandi') {
      var isJacuzzi = (H.kelas || 1) >= 4;
      S.diri.kebersihan = 100;
      S.diri.buangAir = 0;
      S.diri.stamina = batasS(S, (S.diri.stamina || 50) + (isJacuzzi ? 18 : 10));
      S.diri.kesehatan = batas((S.diri.kesehatan == null ? 100 : S.diri.kesehatan) + (isJacuzzi ? 6 : 2));
      if (pas) { pas.bahagia = Math.min(100, (pas.bahagia || 75) + (isJacuzzi ? 8 : 4)); pas.perasaan = Math.min(100, (pas.perasaan || 75) + (isJacuzzi ? 6 : 3)); }
      return { ok: true, menit: isJacuzzi ? 30 : 15, teks: isJacuzzi ? ('🛁 Berendam air hangat Jacuzzi mewah & WC di ' + H.nama + (pas ? ' bersama ' + pas.nama : '') + '! Badan segar, lega & stamina +18%.') : ('🚿 Mandi air hangat & WC di ' + H.nama + '! Kebersihan 100%, lega & stamina +10%.') };
    }
    if (jenis === 'berak' || jenis === 'wc') {
      S.diri.buangAir = 0;
      S.diri.stamina = batasS(S, (S.diri.stamina || 50) + 3);
      return { ok: true, menit: 8, teks: '🚽 Selesai buang air di WC ' + H.nama + '! Perut lega & siap lanjut aktivitas.' };
    }
    if (jenis === 'tv') {
      S.diri.stamina = batasS(S, (S.diri.stamina || 50) + 8);
      S.diri.rasaBersalah = Math.max(0, (S.diri.rasaBersalah || 0) - 8);
      if (pas) { pas.bahagia = Math.min(100, (pas.bahagia || 75) + 6); pas.perasaan = Math.min(100, (pas.perasaan || 75) + 5); }
      return { ok: true, menit: 45, teks: '📺 Santai nonton film & TV kabel di ' + H.nama + (pas ? ' berdua ' + pas.nama : '') + '. Pikiran segar & stamina +8%.' };
    }
    if (jenis === 'cas') {
      return toggleCasHp(S);
    }
    return 'Aktivitas hotel tidak dikenal.';
  }
  function keluarHotel(S) {
    var H = S && S.hotelAktif;
    if (!H) return { ok: false, teks: 'Tidak sedang di hotel.' };
    var nmH = H.nama;
    S.hotelAktif = null;
    if (S.diri) S.diri.diHotelHari = null;
    if (S.hp) S.hp.cas = false;
    return { ok: true, teks: '🧳 Check-out dari ' + nmH + '. Kembali ke perjalanan!' };
  }
  function menginapLuar(S, id) {
    var x = PENGINAPAN_LUAR.filter(function (p) { return p.id === id; })[0];
    if (!x) return 'Pilihan penginapan tidak ditemukan.';
    var fmtM = function (v) { return (g.KK_LN && g.KK_LN.formatDariRp) ? g.KK_LN.formatDariRp(S, v, { pakaiIndeks: true }) : rp(v); };
    var byrM = g.KK_UANG && g.KK_UANG.bayarPilihan
      ? (g.KK_UANG.bayarPilihan(S, x.harga, 'Menginap di ' + x.nama, S._metodeBayar || 'dompet') === true ||
         g.KK_UANG.bayarPilihan(S, x.harga, 'Menginap di ' + x.nama, 'bank') === true ||
         g.KK_UANG.bayarPilihan(S, x.harga, 'Menginap di ' + x.nama, 'ewallet') === true)
      : false;
    if (!byrM) return 'Uang tidak cukup untuk ' + x.nama + ' (' + fmtM(x.harga) + ').';
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + x.harga;
    var maxStIn = g.KK_STAMINA_MAKS ? g.KK_STAMINA_MAKS(S) : 100;
    var stAwal = Math.max(0, Math.min(maxStIn, S.diri.stamina || 0));
    var jamNatural = Math.max(5, Math.min(9, Math.round((5 + ((Math.max(0, 100 - stAwal)) / 100) * 4) * 10) / 10));
    S.diri.stamina = x.harga >= 350000 ? maxStIn : Math.min(maxStIn, Math.max(S.diri.stamina || 0, x.stamina));
    S.diri.kesehatan = Math.min(100, (S.diri.kesehatan == null ? 100 : S.diri.kesehatan) + x.sehat);
    S.diri.diHotelHari = S.hari; S.diri.posisi = 'luar'; /* P552: di hotel = bukan di rumah; listrik hotel dipakai (sampai pergi) */
    /* P544: catat tidur hotel ke riwayat tidur (sebelumnya tidak tercatat → dianggap kurang tidur & kesehatan turun) */
    var akhirInap = S.hari * 1440 + Math.floor(S.menit || 0) + Math.round(jamNatural * 60);
    S.diri.riwayatTidur = (S.diri.riwayatTidur || []).concat([{ akhir: akhirInap, jam: jamNatural }]).slice(-4);
    S.diri._melekSejak = null;
    if (x.bersalah) S.diri.rasaBersalah = Math.max(0, (S.diri.rasaBersalah || 0) - x.bersalah);
    if (x.kebal) S.diri.kebalSampai = Math.max(S.diri.kebalSampai || -1, S.hari + x.kebal);
    if (x.harga >= 350000) { S.diri.kenyang = Math.min(100, S.diri.kenyang + 35); S.diri.minum = Math.min(100, S.diri.minum + 35); }
    return { ok: true, menit: Math.round(jamNatural * 60), jam: jamNatural, lewatHari: false, teks: 'Menginap di ' + x.nama + ' (' + fmtM(x.harga) + ', tidur ' + String(jamNatural).replace('.', ',') + ' jam). Stamina ' + Math.round(S.diri.stamina) + '%, kesehatan ' + Math.round(S.diri.kesehatan) + '%!' };
  }
  var PAKET_BO_HOTEL = [
    { id: 'short', nama: 'Short Time (45 Menit)', pendek: 'Short Time', menit: 45, durLabel: '45 menit', faktor: 1, staminaGain: 12, sehatGain: 0, penuhMalam: false, ket: 'Sesi singkat 45 menit (langsung penetrasi & puas)' },
    { id: 'long', nama: 'Long Time (2 Jam)', pendek: 'Long Time', menit: 120, durLabel: '2 jam', faktor: 2.2, staminaGain: 25, sehatGain: 2, penuhMalam: false, ket: 'Kencan hangat 2 jam dengan foreplay & ganti gaya' },
    { id: 'extra_long', nama: 'Extra Long Time (3 Jam)', pendek: 'Extra Long Time', menit: 180, durLabel: '3 jam', faktor: 3.1, staminaGain: 35, sehatGain: 4, penuhMalam: false, ket: 'Ekstra puas 3 jam dengan beberapa ronde variasi' },
    { id: 'full_inap', nama: 'Full Selama Menginap (7–8 Jam)', pendek: 'Full Menginap', menit: 450, durLabel: '7 jam 30 menit', faktor: 4.8, staminaGain: 100, sehatGain: 12, penuhMalam: true, ket: 'Ditemani penuh selama menginap semalaman (7–8 jam) sampai pagi' }
  ];
  function bookingHotelBo(S, hotelId, cewekObj, paketId, pakaiKondom, modeDiam, kolabIstri) {
    if (!S || !S.diri) return 'Data karakter tidak ditemukan.';
    if (g.KK_KAPAL && g.KK_KAPAL.sedangBertugas && g.KK_KAPAL.sedangBertugas(S)) return '⚓ Kamu sedang bertugas di kapal — tidak bisa check-in hotel sekarang.';
    if (S.diri.cederaIntimSampai != null && S.hari <= S.diri.cederaIntimSampai) return '⚠️ Kondisi tubuh masih dalam pemulihan medis pasca aborsi.';
    var hotel = PENGINAPAN_LUAR.filter(function (p) { return p.id === hotelId; })[0] || PENGINAPAN_LUAR[2] || PENGINAPAN_LUAR[0];
    var paket = PAKET_BO_HOTEL.filter(function (pk) { return pk.id === paketId; })[0] || PAKET_BO_HOTEL[0];
    if (!cewekObj || !cewekObj.nama) return 'Pilih cewek/partner BO terlebih dahulu.';
    if (pakaiKondom) {
      var stokK = (S.kesehatan && S.kesehatan.kondom) || 0;
      if (stokK <= 0) return 'Stok kondom habis! Beli kondom di Apotek dulu atau pilih Tanpa Kondom.';
    }
    var pasKolab = kolabIstri ? pasanganIkutTravel(S) : null;
    if (kolabIstri) {
      if (!pasKolab || pasKolab.sakit || pasKolab.phLuar) return 'Tidak ada istri/pasangan yang sedang ikut bersamamu di hotel untuk kolab.';
      if (!isIstriPornstar(pasKolab)) {
        var izKol = cekIzinSesiAktif(S, pasKolab, 'cewek', cewekObj.nama) || cekIzinSesiAktif(S, pasKolab, 'orang_lain', cewekObj.nama);
        if (!izKol) {
          return '💬 Minta izin 1× dulu ke ' + pasKolab.nama + ' sebelum BO kolab bertiga di kamar hotel bersama ' + cewekObj.nama + '!';
        }
        pakaiIzinSesi(S, pasKolab, 'cewek') || pakaiIzinSesi(S, pasKolab, 'orang_lain');
      }
    } else {
      var pasSah = (!modeDiam) ? pasanganAktif(S) : null;
      if (pasSah && !isIstriPornstar(pasSah) && (!pasSah.ldr || !pasSah.ldr.aktif) && !(S.kunjunganIstriLn && S.kunjunganIstriLn.pasId !== pasSah.id)) {
        var izSesi = cekIzinSesiAktif(S, pasSah, 'orang_lain', cewekObj.nama);
        if (!izSesi) {
          return '💬 Minta izin 1× dulu ke ' + pasSah.nama + ' (atau aktifkan Mode Diam-Diam di Hotel) sebelum check-in BO bersama ' + cewekObj.nama + '!';
        }
        pakaiIzinSesi(S, pasSah, 'orang_lain');
      }
    }
    var baseTarif = Math.max(250000, Math.round(Number(cewekObj.tarifShort) || 400000));
    var tarifCewek = Math.round((baseTarif * paket.faktor) / 10000) * 10000;
    var sudahCheckIn = !!(S.hotelAktif && S.hotelAktif.id === hotel.id);
    var hargaKamar = sudahCheckIn ? 0 : (hotel ? (hotel.harga || 0) : 0);
    var totalBiaya = hargaKamar + tarifCewek;
    var ketBayar = hotel.nama + ' + ' + paket.pendek + (kolabIstri ? ' Kolab Istri' : '') + ' (' + cewekObj.nama + ')';
    var byrOk = g.KK_UANG && g.KK_UANG.bayarPilihan
      ? (g.KK_UANG.bayarPilihan(S, totalBiaya, ketBayar, S._metodeBayar || 'dompet') === true ||
         g.KK_UANG.bayarPilihan(S, totalBiaya, ketBayar, 'bank') === true ||
         g.KK_UANG.bayarPilihan(S, totalBiaya, ketBayar, 'ewallet') === true)
      : false;
    if (!byrOk) return 'Dana tidak cukup untuk ' + hotel.nama + ' + ' + paket.pendek + ' bersama ' + cewekObj.nama + ' (' + rp(totalBiaya) + ').';
    S.hariIni = S.hariIni || {};
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + totalBiaya;
    if (pakaiKondom && S.kesehatan) S.kesehatan.kondom = Math.max(0, (S.kesehatan.kondom || 0) - 1);
    var kotaId = cewekObj.boKota || cewekObj.kabId || kabDi(S) || S.kota || 'pontianak';
    var kotaNama = cewekObj.boKotaNama || ((g.KK_RUTE && g.KK_RUTE.nama) ? g.KK_RUTE.nama(kotaId) : kotaId);
    var boTeman = (g.KK_TEMAN && g.KK_TEMAN.simpanKontakBo)
      ? g.KK_TEMAN.simpanKontakBo(S, cewekObj, kotaId, kotaNama, baseTarif)
      : cewekObj;
    var maxStBo = Math.max(100, g.KK_STAMINA_MAKS ? g.KK_STAMINA_MAKS(S) : 100);
    S.diri.stamina = maxStBo;
    if (paket.penuhMalam) {
      S.diri.kesehatan = Math.min(100, (S.diri.kesehatan == null ? 100 : S.diri.kesehatan) + (hotel.sehat || 10));
      if (hotel.kebal) S.diri.kebalSampai = Math.max(S.diri.kebalSampai || -1, (S.hari || 0) + hotel.kebal);
      if ((hotel.harga || 0) >= 350000) { S.diri.kenyang = Math.min(100, (S.diri.kenyang || 60) + 30); S.diri.minum = Math.min(100, (S.diri.minum || 60) + 30); }
    }
    if (kolabIstri && pasKolab) {
      pasKolab.hb = 0;
      pasKolab.bahagia = 100;
      pasKolab.hariHbTerakhir = S.hari || 0;
      pasKolab.perasaan = Math.min(100, (pasKolab.perasaan || 75) + 12);
    }
    return {
      ok: true,
      menit: paket.menit,
      paket: paket,
      hotel: hotel,
      cewek: boTeman || cewekObj,
      kolabIstri: !!kolabIstri,
      pasanganKolab: pasKolab || null,
      tarifCewek: tarifCewek,
      hargaKamar: hargaKamar,
      totalBiaya: totalBiaya,
      kotaId: kotaId,
      kotaNama: kotaNama,
      penuhMalam: !!paket.penuhMalam,
      pakaiKondom: !!pakaiKondom,
      teks: '🏨🔥 ' + (kolabIstri && pasKolab ? ('Kolab bertiga bersama ' + pasKolab.nama + ' & ' + cewekObj.nama) : ('Check-in ' + hotel.nama + ' (' + kotaNama + ') bersama ' + cewekObj.nama)) + ' · Paket ' + paket.nama + ' (' + rp(totalBiaya) + ') selesai! Stamina penuh ' + Math.round(maxStBo) + '%.'
    };
  }
  /* ---------- BPJS Kesehatan (Kelas 1, 2, 3 asli) & Masuk Rumah Sakit ---------- */
  var BPJS_KELAS = {
    0: { kelas: 0, nama: 'Umum (Tanpa BPJS)', iuran: 0, diskon: 0, ket: 'Bayar 100% tarif rumah sakit umum' },
    3: { kelas: 3, nama: 'BPJS Kelas 3', iuran: 35000, diskon: 0.88, ket: 'Iuran Rp35.000/org/bln (bersubsidi) · diskon RS 88%' },
    2: { kelas: 2, nama: 'BPJS Kelas 2', iuran: 100000, diskon: 0.92, ket: 'Iuran Rp100.000/org/bln · kamar Kelas 2, diskon RS 92%' },
    1: { kelas: 1, nama: 'BPJS Kelas 1', iuran: 150000, diskon: 0.95, ket: 'Iuran Rp150.000/org/bln · kamar Kelas 1 AC, diskon RS 95%' }
  };
  /* P196: iuran BPJS mandiri mengikuti aturan per periode (Perpres 75/2019, putusan MA Apr–Jun 2020, Perpres 64/2020), basis Nov 2026 sesudahnya */
  function iuranBpjsPada(kelas, n) {
    var d = function (y, m) { return Date.UTC(y, m - 1, 1) / 864e5; };
    if (kelas === 0) return 0;
    if (n < d(2020, 4)) return { 3: 42000, 2: 110000, 1: 160000 }[kelas];
    if (n < d(2020, 7)) return { 3: 25500, 2: 51000, 1: 80000 }[kelas];
    if (n < d(2021, 1)) return { 3: 25500, 2: 100000, 1: 150000 }[kelas];
    return { 3: 35000, 2: 100000, 1: 150000 }[kelas];
  }
  function aturIuranBpjs(S) {
    if (!S || S.hari == null) return;
    [1, 2, 3].forEach(function (kl) { var b = BPJS_KELAS[kl]; if (!b) return; b.iuran = iuranBpjsPada(kl, S.hari); b.ket = String(b.ket).replace(/Rp[0-9.]+(?=\/org)/, rp(b.iuran)); });
  }
  var LAYANAN_RS = [
    { id: 'igd', nama: 'IGD & Rawat Jalan Spesialis', umum: 450000, jam: 2, sehat: 35, stamina: 20, kebal: 1, sembuh: true, ket: 'Penanganan cepat IGD & obat dokter spesialis' },
    { id: 'opname', nama: 'Rawat Inap / Opname (1 Hari)', umum: 1850000, jam: 12, sehat: 100, stamina: 95, kebal: 3, sembuh: true, ket: 'Rawat inap, infus & pemulihan penuh dari sakit berat' },
    { id: 'vip', nama: 'Perawatan Intensif / Operasi RS', umum: 6500000, jam: 24, sehat: 100, stamina: 100, kebal: 7, sembuh: true, ket: 'Tindakan medis menyeluruh, pulih 100% & kebal 7 hari' }
  ];
  function hargaRs(S, layananId) {
    var l = LAYANAN_RS.filter(function (x) { return x.id === layananId; })[0];
    if (!l) return 0;
    if (S.real && S.real.asuransi && S.real.asuransi.aktif) return 0; /* Ditanggung 100% Asuransi Swasta VIP */
    var bp = (S.kesehatan && S.kesehatan.bpjs) || { kelas: 0, aktif: false };
    var k = bp.aktif && BPJS_KELAS[bp.kelas] ? BPJS_KELAS[bp.kelas] : BPJS_KELAS[0];
    return Math.round(l.umum * (1 - k.diskon) / 5000) * 5000;
  }
  function daftarBpjs(S, kelas) {
    kelas = +kelas || 0;
    S.kesehatan = S.kesehatan || { obat: {}, kondom: 0, kbSampai: -1 };
    S.kesehatan.bpjs = S.kesehatan.bpjs || { kelas: 0, aktif: false, tunggakan: 0 };
    if (kelas === 0) {
      S.kesehatan.bpjs = { kelas: 0, aktif: false, tunggakan: 0 };
      return { ok: true, teks: 'Kepesertaan BPJS Kesehatan dinonaktifkan (kembali ke pasien Umum).' };
    }
    var k = BPJS_KELAS[kelas]; if (!k) return 'Kelas BPJS tidak valid.';
    var jmlOrg = 1 + (S.keluarga ? S.keluarga.length : 0);
    var totalIuran = k.iuran * jmlOrg;
    if (S.bank.saldo >= totalIuran) { S.bank.saldo -= totalIuran; S.bank.mutasi.unshift({ n: S.hari, ket: 'Iuran ' + k.nama + ' (' + jmlOrg + ' org)', jml: -totalIuran }); }
    else if ((S.uang.dompet || 0) >= totalIuran) S.uang.dompet -= totalIuran;
    else return 'Saldo tidak cukup untuk iuran bulan pertama ' + k.nama + ' (' + rp(totalIuran) + ' untuk ' + jmlOrg + ' org).';
    S.kesehatan.bpjs = { kelas: kelas, aktif: true, tunggakan: 0, terbayarSampai: blnNo(S.hari) };
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + totalIuran;
    return { ok: true, teks: '🏥 ' + k.nama + ' aktif untuk ' + jmlOrg + ' orang! Iuran ' + rp(totalIuran) + '/bln. Biaya Rumah Sakit kini jauh lebih murah!' };
  }
  function bayarTunggakanBpjs(S) {
    var bp = S.kesehatan && S.kesehatan.bpjs;
    if (!bp || !(bp.tunggakan > 0)) return 'Tidak ada tunggakan BPJS Kesehatan.';
    var tg = bp.tunggakan;
    if (S.bank.saldo >= tg) { S.bank.saldo -= tg; S.bank.mutasi.unshift({ n: S.hari, ket: 'Lunasi tunggakan BPJS Kesehatan', jml: -tg }); }
    else if ((S.uang.dompet || 0) >= tg) S.uang.dompet -= tg;
    else return 'Saldo tidak cukup untuk melunasi tunggakan BPJS (' + rp(tg) + ').';
    bp.tunggakan = 0; bp.aktif = true;
    return { ok: true, teks: 'Tunggakan BPJS Kesehatan ' + rp(tg) + ' lunas! Kartu BPJS Kelas ' + bp.kelas + ' kembali AKTIF.' };
  }
  function masukRumahSakit(S, layananId, targetId) {
    var l = LAYANAN_RS.filter(function (x) { return x.id === layananId; })[0];
    if (!l) return 'Layanan rumah sakit tidak ditemukan.';
    var kl = null;
    if (targetId && targetId !== 'pemain') {
      kl = (S.keluarga || []).filter(function (x) { return x.id === targetId; })[0];
      if (!kl) return 'Pasien tidak ditemukan.';
    }
    var bp = (S.kesehatan && S.kesehatan.bpjs) || { kelas: 0, aktif: false };
    var biaya = hargaRs(S, layananId);
    if (biaya > 0) {
      var byRs = bayarBelanja(S, biaya, 'RS: ' + l.nama + (bp.aktif ? ' (BPJS Kls ' + bp.kelas + ')' : ' (Umum)'), S._metodeBayar || 'bank');
      if (byRs !== true) return byRs;
      S.hariIni.pribadi = (S.hariIni.pribadi || 0) + biaya;
    }
    var namaP = S.namaPemain || 'Kamu';
    if (!kl) {
      S.diri.sakit = null;
      S.diri.kesehatan = l.sehat >= 100 ? 100 : Math.min(100, (S.diri.kesehatan || 60) + l.sehat);
      S.diri.stamina = Math.min(KK_STAMINA_MAKS(S), Math.max(S.diri.stamina, l.stamina));
      S.diri.kebalSampai = Math.max(S.diri.kebalSampai || -1, S.hari + l.kebal);
    } else {
      namaP = kl.nama;
      kl.sakit = null;
      kl.bahagia = Math.min(100, (kl.bahagia || 80) + 18);
    }
    var hemat = l.umum - biaya;
    return { ok: true, menit: l.jam * 60, teks: '🏥 ' + namaP + ' selesai menjalani ' + l.nama + ' (' + rp(biaya) + (hemat > 0 ? ', hemat ' + rp(hemat) + ' pakai BPJS Kls ' + bp.kelas : ' · Tarif Umum') + '). Sehat & bugar kembali!' };
  }
  /* bar perasaan, ciuman, dan foreplay untuk pasangan, keluarga dewasa (ipar), dan teman */
  function labelPerasaan(v) {
    var n = Math.round(v == null ? 50 : v);
    return n >= 85 ? 'Penuh Cinta' : n >= 60 ? 'Sayang & Terbuka' : n >= 35 ? 'Mulai Nyaman' : 'Dingin';
  }
  function momenMesra(S, aksi, targetJenis, targetId) {
    if (S.diri.sakit) return 'Kamu sedang sakit. Obati dulu di Apotek K-24.';
    var isTeman = targetJenis === 'teman';
    var target = isTeman
      ? (S.teman || []).filter(function (x) { return x.id === targetId; })[0]
      : (S.keluarga || []).filter(function (x) { return x.id === targetId; })[0];
    if (!target) return 'Karakter tidak ditemukan.';
    var usia = KAL.usia(S.hari, target.tglLahir);
    var isPas = !isTeman && adalahPasangan(target);
    var gPem = (S.profil && S.profil.gender) || 'cowok';
    if (target.gender === gPem) return 'Aksi mesra hanya bisa dilakukan dengan lawan jenis. Sesama jenis hanya untuk persahabatan.';
    /* P468: aksi mesra hanya untuk dewasa (18+), termasuk pasangan & pemain sendiri */
    if (isPas ? usia < 18 : !(usia >= 18)) return 'Aksi ini hanya untuk karakter usia 18 tahun ke atas.';
    var usiaPem = (S.profil && S.profil.tglLahir) ? KAL.usia(S.hari, S.profil.tglLahir) : 99;
    if (usiaPem < 18) return 'Aksi ini hanya untuk usia 18 tahun ke atas.';
    if (!isTeman && !isPas && target.peran === 'anak') return 'Aksi mesra tidak bisa dilakukan ke anak.';
    if (isTeman && g.KK_TEMAN && g.KK_TEMAN.bisaKetemuFisik) {
      var bkfT = g.KK_TEMAN.bisaKetemuFisik(S, target);
      if (!bkfT.ok) return bkfT.alasan;
    }
    if (!isTeman) {
      var bkkM = bisaKetemuKeluarga(S, target, false);
      if (!bkkM.ok) return bkkM.alasan;
      if (target.sakit) return target.nama + ' sedang sakit. Obati dulu di Apotek K-24.';
    }
    var pr = typeof target.perasaan === 'number' ? target.perasaan : (isPas ? 75 : isTeman ? (target.hubungan || 45) : 50);
    var hub = isTeman ? (target.hubungan || 45) : (target.bahagia == null ? 80 : target.bahagia);
    var hbPenuhT = (target.hb || 0) >= 100;
    var punyaPas = !!pasanganAktif(S);

    if (aksi === 'ciuman') {
      if (!hbPenuhT && isPas && pr < 20 && hub < 25) return target.nama + ' masih kesal (perasaan ' + Math.round(pr) + '%). Perbaiki hubungan atau ajak jalan-jalan dulu.';
      if (!hbPenuhT && !isPas && isTeman && pr < 35 && hub < 50) {
        target.hubungan = Math.max(0, hub - 3);
        return target.nama + ' menghindar malu: "Eh, kita belum sedekat itu..." (butuh hubungan ≥50%, perasaan ≥35%, atau Bar HB 100%).';
      }
      if (!hbPenuhT && !isPas && !isTeman && pr < 40 && hub < 55) {
        return target.nama + ' masih canggung (butuh perasaan ≥40%, bahagia ≥55%, atau Bar HB 100%).';
      }
      var prst = 1 + (efekHp(S).prestiseBonus || 0);
      target.perasaan = Math.min(100, pr + Math.round((isPas ? 15 : 16) * prst));
      target.hb = Math.min(100, (target.hb == null ? 30 : target.hb) + 15);
      if (isTeman) target.hubungan = Math.min(100, hub + Math.round(8 * prst));
      else target.bahagia = Math.min(100, hub + Math.round((isPas ? 10 : 8) * prst));
      S.diri.hb = Math.min(100, (S.diri.hb || 0) + 16);
      S.diri.stamina = Math.min(KK_STAMINA_MAKS(S), (S.diri.stamina || 50) + 5);
      if (!isPas && punyaPas) S.diri.rasaBersalah = Math.min(100, (S.diri.rasaBersalah || 0) + 6);
      var kKhianatC = isTeman ? cekPengkhianatanTeman(S, target, 'ciuman') : null;
      return { ok: true, menit: 12, teks: '💋 Ciuman hangat bersama ' + target.nama + '! Bar Perasaan naik ke ' + Math.round(target.perasaan) + '% (' + labelPerasaan(target.perasaan) + '), Bar HB ' + Math.round(target.hb) + '%.' + (kKhianatC ? (' ' + kKhianatC) : '') };
    }

    if (aksi === 'foreplay') {
      if (!hbPenuhT && isPas && pr < 40) return 'Perasaan ' + target.nama + ' baru ' + Math.round(pr) + '%. Mulai dengan 💋 Ciuman dulu sampai perasaan minimal 40%!';
      if (!hbPenuhT && !isPas && pr < 55 && hub < 60) return 'Perasaan ' + target.nama + ' baru ' + Math.round(pr) + '%. Mulai dengan 💋 Ciuman dulu (perasaan ≥55%, hubungan ≥60%, atau Bar HB 100%).';
      target.perasaan = Math.min(100, pr + 22);
      target.hb = Math.min(100, (target.hb == null ? 30 : target.hb) + 28);
      if (isTeman) target.hubungan = Math.min(100, hub + 12);
      else target.bahagia = Math.min(100, hub + 14);
      target.foreplayHari = S.hari;
      S.diri.hb = Math.min(100, (S.diri.hb || 0) + 25);
      if (!isPas && punyaPas) S.diri.rasaBersalah = Math.min(100, (S.diri.rasaBersalah || 0) + 12);
      return { ok: true, menit: 25, teks: '🔥 Foreplay romantis bersama ' + target.nama + '! Bar Perasaan ' + Math.round(target.perasaan) + '%, Bar HB ' + Math.round(target.hb) + '% · Siap lanjut HB dengan kepuasan maksimal!' };
    }
    return 'Aksi tidak dikenal.';
  }
  /* ---------- Rokok Legal & Rokok Ilegal per Daerah Indonesia + Pola Konsumsi Otomatis ---------- */
  var POLA_ROKOK = {
    off: { id: 'off', nama: 'Manual', btgPer16Jam: 0, ket: 'Hisap rokok manual saja' },
    ringan: { id: 'ringan', nama: 'Ringan', btgPer16Jam: 6, ket: '1 bungkus habis 2–3 hari' },
    normal: { id: 'normal', nama: 'Normal', btgPer16Jam: 16, ket: '±1 bungkus/hari (banyak tidur → 2 hr; begadang → 2 bks)' },
    berat: { id: 'berat', nama: 'Berat', btgPer16Jam: 32, ket: '±2 bungkus/hari' },
    gila: { id: 'gila', nama: 'Gila', btgPer16Jam: 56, ket: '±3–4 bungkus/hari (rantai nonstop)' }
  };
  function aturPolaRokok(S, pola) {
    S.rokok = S.rokok || { stok: {}, hariIni: 0, efekSampai: 0, pola: 'off', tetapId: null, autoBeli: false, akumBatang: 0 };
    if (!POLA_ROKOK[pola]) return 'Pola perokok tidak dikenal.';
    S.rokok.pola = pola;
    if (pola !== 'off' && !S.rokok.tetapId) {
      var stK = Object.keys(S.rokok.stok || {}).filter(function (k) { return S.rokok.stok[k] > 0; })[0];
      if (stK) S.rokok.tetapId = stK;
    }
    return { ok: true, teks: '🚬 Mode konsumsi rokok diubah ke ' + POLA_ROKOK[pola].nama + ' (' + POLA_ROKOK[pola].ket + ').' };
  }
  function setRokokTetap(S, id) {
    var rk = cariRokok(S, id);
    if (!rk) return 'Merek rokok tidak ditemukan.';
    S.rokok = S.rokok || { stok: {}, hariIni: 0, efekSampai: 0, pola: 'off', tetapId: null, autoBeli: false, akumBatang: 0 };
    S.rokok.tetapId = id;
    return { ok: true, teks: '⭐ ' + rk.item.nama + ' ditetapkan sebagai Rokok Tetap harianmu!' };
  }
  function toggleAutoBeliRokok(S) {
    S.rokok = S.rokok || { stok: {}, hariIni: 0, efekSampai: 0, pola: 'off', tetapId: null, autoBeli: false, akumBatang: 0 };
    if (!S.rokok.autoBeli && !S.rokok.tetapId) {
      var stK = Object.keys(S.rokok.stok || {}).filter(function (k) { return S.rokok.stok[k] > 0; })[0];
      S.rokok.tetapId = stK || (N.rokokLegal && N.rokokLegal[0] && N.rokokLegal[0].id) || 'sampoerna_mild16';
    }
    S.rokok.autoBeli = !S.rokok.autoBeli;
    var rk = S.rokok.tetapId ? cariRokok(S, S.rokok.tetapId) : null;
    return { ok: true, teks: S.rokok.autoBeli ? ('🚬 Auto-Beli Rokok Tetap AKTIF (' + (rk ? rk.item.nama : 'otomatis') + ' saat stok habis).') : 'Auto-Beli Rokok Tetap dimatikan.' };
  }
  function beliRokokAuto(S, id) {
    var rk = cariRokok(S, id);
    if (!rk) return 'Rokok tetap tidak ditemukan.';
    var h = rk.item.harga, qty = rk.item.isi || 16;
    if (g.KK_UANG.bayarDompet && g.KK_UANG.bayarDompet(S, h)) { /* cash */ }
    else if (g.KK_UANG.bayarQris && g.KK_UANG.bayarQris(S, h)) { /* e-wallet */ }
    else if (S.bank && S.bank.saldo >= h) { S.bank.saldo -= h; S.bank.mutasi.unshift({ n: S.hari, ket: 'Auto-beli rokok: ' + rk.item.nama, jml: -h }); }
    else return 'Saldo tidak cukup untuk auto-beli ' + rk.item.nama + ' (' + rp(h) + ').';
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + h;
    S.rokok.stok[id] = (S.rokok.stok[id] || 0) + qty;
    return { ok: true, teks: '🚬 Auto-beli 1 bks ' + rk.item.nama + ' (' + rp(h) + ', +' + qty + ' btg).' };
  }
  function daftarRokok(S) {
    var k = kota(S), pulau = (k && k.pulau) || 'Kalimantan';
    var ilMap = N.rokokIlegal || {};
    var il = ilMap[pulau] || ilMap.Kalimantan || [];
    return { legal: N.rokokLegal || [], ilegal: il, pulau: pulau };
  }
  function cariRokok(S, id) {
    var dr = daftarRokok(S);
    var fL = dr.legal.filter(function (x) { return x.id === id; })[0];
    if (fL) return { item: fL, ilegal: false };
    var fI = dr.ilegal.filter(function (x) { return x.id === id; })[0];
    if (fI) return { item: fI, ilegal: true };
    /* cek semua wilayah bila sudah punya stok dari kota sebelumnya */
    var ilMap = N.rokokIlegal || {}, ks = Object.keys(ilMap);
    for (var i = 0; i < ks.length; i++) {
      var fi2 = (ilMap[ks[i]] || []).filter(function (x) { return x.id === id; })[0];
      if (fi2) return { item: fi2, ilegal: true };
    }
    return null;
  }
  function totalBatangRokok(S) {
    var st = (S && S.rokok && S.rokok.stok) || {}, tot = 0;
    Object.keys(st).forEach(function (k) { tot += Math.max(0, +st[k] || 0); });
    return tot;
  }
  function beliRokok(S, id, mode) {
    var rk = cariRokok(S, id);
    if (!rk) return 'Merek rokok tidak ditemukan.';
    var isEcer = mode === 'ecer';
    var qty = isEcer ? 1 : (rk.item.isi || 16);
    var harga = isEcer ? (rk.item.eceran || 2500) : rk.item.harga;
    var by = g.KK_UANG.bayarPilihan(S, harga, 'Beli ' + rk.item.nama + (isEcer ? ' (1 btg)' : ' (1 bks)'), S._metodeBayar || 'dompet');
    if (by !== true) return by;
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + harga;
    S.rokok = S.rokok || { stok: {}, hariIni: 0, efekSampai: 0, pola: 'off', tetapId: null, autoBeli: false, akumBatang: 0 };
    S.rokok.stok[id] = (S.rokok.stok[id] || 0) + qty;
    if (!S.rokok.tetapId) S.rokok.tetapId = id;
    return { ok: true, teks: '🚬 Membeli ' + rk.item.nama + ' (+' + qty + ' batang, ' + rp(harga) + '). Total stok: ' + totalBatangRokok(S) + ' batang.' };
  }
  function merokok(S, id, otomatis) {
    S.rokok = S.rokok || { stok: {}, hariIni: 0, efekSampai: 0, pola: 'off', tetapId: null, autoBeli: false, akumBatang: 0 };
    if (S.rokok.hariTercatat !== S.hari) { S.rokok.hariTercatat = S.hari; S.rokok.hariIni = 0; }
    var targetId = id;
    if (!targetId || !(S.rokok.stok[targetId] > 0)) {
      targetId = Object.keys(S.rokok.stok).filter(function (k) { return S.rokok.stok[k] > 0; })[0];
    }
    if (!targetId) return 'Stok rokok kosong! Beli dulu di menu Makan & Warung → tab 🚬 Rokok.';
    var rk = cariRokok(S, targetId);
    if (!rk) return 'Rokok tidak dikenal.';
    S.rokok.stok[targetId]--;
    if (S.rokok.stok[targetId] <= 0) delete S.rokok.stok[targetId];
    S.rokok.hariIni = (S.rokok.hariIni || 0) + 1;
    S.rokok.efekSampai = S.hari * 1440 + S.menit + 120; /* 2 jam efek tahan lapar & lambatkan turun stamina */
    var d = S.diri;
    d.kenyang = batas((d.kenyang || 0) + (otomatis ? 3 : 6));
    d.rasaBersalah = Math.max(0, (d.rasaBersalah || 0) - (otomatis ? 3 : 8));
    /* P865: Merokok tidak lagi menguras HB habis-habisan (auto-rokok sebelumnya -2%/btg membuat HB stuck di 0–2%!).
       Rokok hanya memberi efek rileks ringan: auto = tanpa pengurangan HB berlebih (0%), manual = -1.5%. */
    if (!otomatis) d.hb = batas((d.hb || 0) - 1.5);
    if (typeof d.stres === 'number') d.stres = Math.max(0, d.stres - (otomatis ? 2 : 6));
    var bebanSehat = (rk.ilegal ? 0.55 : 0.25) + (S.rokok.hariIni > 24 ? 1.4 : S.rokok.hariIni > 16 ? 0.6 : 0);
    d.kesehatan = Math.max(10, (d.kesehatan == null ? 100 : d.kesehatan) - bebanSehat);
    var warnBatuk = '';
    if (S.rokok.hariIni > 22 && !d.sakit && Math.random() < (otomatis ? 0.04 : 0.15)) {
      d.sakit = { id: 'flu', nama: 'Batuk & Sesak Napas (ISPA)', berat: false, sampai: S.hari + 3 };
      warnBatuk = '⚠️ Kebanyakan merokok hari ini (' + S.rokok.hariIni + ' btg) membuatmu batuk/ISPA!';
    }
    return {
      ok: true, menit: otomatis ? 0 : 5, warn: warnBatuk,
      teks: '🚬 Menikmati 1 batang ' + rk.item.nama + (rk.ilegal ? ' (tanpa cukai)' : '') + ' · lapar tertahan & stamina lebih awet 2 jam, stres reda! (Hari ini: ' + S.rokok.hariIni + ' btg)' + (warnBatuk ? ' ' + warnBatuk : '')
    };
  }

  /* ---------- Aktivitas Akhir Pekan & Hobi (biar tidak monoton ngojek/HB terus) ---------- */
  function jalankanHobi(S, id) {
    var list = N.aktivitasAkhirPekan || [];
    var act = list.filter(function (x) { return x.id === id; })[0];
    if (!act) return 'Aktivitas tidak ditemukan.';
    if (S.diri.sakit) return 'Sedang sakit (' + S.diri.sakit.nama + '). Istirahat atau berobat dulu.';
    if (act.stamina < 0 && S.diri.stamina < 18) return 'Stamina terlalu rendah untuk aktivitas ini. Istirahat dulu.';
    if (act.biaya > 0) {
      var by = g.KK_UANG.bayarPilihan(S, act.biaya, 'Akhir Pekan: ' + act.nama, S._metodeBayar || 'dompet');
      if (by !== true) return by;
      S.hariIni.pribadi = (S.hariIni.pribadi || 0) + act.biaya;
    }
    var d = S.diri;
    d.stamina = batasS(S, (d.stamina || 50) + (act.stamina || 0));
    d.kesehatan = batas((d.kesehatan == null ? 100 : d.kesehatan) + (act.sehat || 0));
    d.hb = batas((d.hb || 0) + (act.hb || 0));
    d.rasaBersalah = Math.max(0, (d.rasaBersalah || 0) + (act.bersalah || 0));
    var ekstra = [];
    if (act.hasilUang) {
      var dapatIkan = Math.round((act.hasilUang[0] + Math.random() * (act.hasilUang[1] - act.hasilUang[0])) / 5000) * 5000;
      S.uang.dompet = (S.uang.dompet || 0) + dapatIkan;
      ekstra.push('dapat ikan segar laku ' + rp(dapatIkan) + ' (tunai)');
    }
    if (act.menangUang) {
      if (Math.random() < 0.45) {
        var hadiah = Math.round((act.menangUang[0] + Math.random() * (act.menangUang[1] - act.menangUang[0])) / 10000) * 10000;
        S.uang.dompet = (S.uang.dompet || 0) + hadiah;
        ekstra.push('🏆 JUARA turnamen, menang ' + rp(hadiah) + '!');
      } else {
        ekstra.push('seru banget mabar bareng komunitas lokal');
      }
    }
    if (act.sosmed && S.dunia && S.dunia.sosmed) {
      var fol = Math.round(act.sosmed * (0.7 + Math.random() * 0.8));
      S.dunia.sosmed.ig = (S.dunia.sosmed.ig || 0) + fol;
      S.dunia.sosmed.tiktok = (S.dunia.sosmed.tiktok || 0) + Math.round(fol * 1.2);
      ekstra.push('konten wisata viral (+' + fol + ' IG, +' + Math.round(fol * 1.2) + ' TikTok)');
    }
    if (act.ratingBonus && S.ojek) {
      S.ojek.cuciSampai = S.hari + 3;
      S.ojek.rating = Math.min(5, Math.round(((S.ojek.rating || 4.85) + act.ratingBonus) * 100) / 100);
      ekstra.push('kendaraan kinclong 3 hari (Rating ★' + S.ojek.rating.toFixed(2) + ')');
    }
    if (act.hubTeman && S.teman && S.teman.length) {
      var tm = S.teman[Math.floor(Math.random() * S.teman.length)];
      if (tm) { tm.hubungan = Math.min(100, (tm.hubungan || 40) + act.hubTeman); ekstra.push('hubungan dgn ' + tm.nama + ' +' + act.hubTeman + '%'); }
    }
    if (act.hubPasangan) {
      var ps = pasanganAktif(S);
      if (ps) { ps.bahagia = Math.min(100, (ps.bahagia || 80) + act.hubPasangan); ps.perasaan = Math.min(100, (ps.perasaan || 75) + Math.round(act.hubPasangan * 0.7)); ekstra.push(ps.nama + ' makin bahagia'); }
    }
    return {
      ok: true, menit: act.menit || 90,
      teks: act.ikon + ' ' + act.nama + ' selesai (' + (act.menit || 90) + ' mnt)' + (ekstra.length ? ' · ' + ekstra.join(', ') : '') + '!'
    };
  }

  /* ---------- Rincian Pemakaian Listrik Harian Rumah (kWh/hari & estimasi sisa hari) ---------- */
  function rincianListrikRumah(S) {
    var items = [];
    if (adaAc(S)) items.push({ nama: '❄️ AC Kamar (1/2 PK · ~9 jam/hr)', kwh: 2.7 });
    if (punya(S, 'kulkas')) items.push({ nama: '🧊 Kulkas 1 Pintu (24 jam)', kwh: 1.2 });
    if (punya(S, 'kulkas2')) items.push({ nama: '🧊 Kulkas 2 Pintu (24 jam)', kwh: 1.7 });
    if (punya(S, 'tv') || punya(S, 'tv55')) items.push({ nama: '📺 TV & Hiburan (~3 jam/hr)', kwh: 0.45 });
    if (adaKonsol(S)) items.push({ nama: '🎮 Konsol PlayStation (~2 jam/hr)', kwh: 0.35 });
    if (S.hp && S.hp.pbAutoCas && Object.keys(S.hp.pbMilik || {}).length) items.push({ nama: '🔋 Auto Cas Power Bank', kwh: 0.25 });
    items.push({ nama: '💡 Lampu, Charger HP & Kipas', kwh: 0.55 });
    var totalKwh = Math.round(items.reduce(function (t, x) { return t + x.kwh; }, 0) * 100) / 100;
    var sisaKwh = (S.rumah && S.rumah.kwh) || 0;
    var estimasiHari = totalKwh > 0 ? Math.max(0, Math.floor(sisaKwh / totalKwh)) : 99;
    var biayaHari = Math.round(totalKwh * ((N.pln && N.pln.tarif) || 1445));
    return { items: items, totalKwh: totalKwh, estimasiHari: estimasiHari, biayaHari: biayaHari };
  }

  /* ibadah harian / hari besar sesuai agama di tempat ibadah terdekat */
  function ibadah(S, namaIbadah, namaTempat) {
    var d = S.diri;
    if (!d) return 'Data karakter belum siap.';
    var mnt = /Tarawih|Misa|Kebaktian|Natal/i.test(namaIbadah || '') ? 30 : 15;
    d.stamina = batasS(S, (d.stamina || 50) + (mnt >= 30 ? 12 : 8));
    d.kesehatan = batas((d.kesehatan == null ? 100 : d.kesehatan) + 4);
    d.rasaBersalah = Math.max(0, (d.rasaBersalah || 0) - 12);
    S.ibadahHariIni = S.ibadahHariIni || {};
    S.ibadahHariIni[namaIbadah || 'Ibadah'] = S.hari;
    var di = namaTempat ? (' di ' + namaTempat) : '';
    return { ok: true, menit: mnt, teks: '🙏 Selesai ' + (namaIbadah || 'beribadah') + di + ' (' + mnt + ' mnt). Hati tenang, stamina & kesehatan pulih.' };
  }
  /* ---------- P77 (Fase 2 - Poin 8): Sistem Suksesi Generasi Tanpa Akhir (Meninggal -> Pasangan -> Anak >= 18 Tahun / Menikah Lagi / Game Over) ---------- */
  function daftarAnak(S) {
    return (S.keluarga || []).filter(function (kl) { return kl && kl.peran === 'anak'; });
  }
  function anakDewasaTerdekat(S) {
    var list = daftarAnak(S).filter(function (a) { return KAL.usia(S.hari, a.tglLahir) >= 18; });
    list.sort(function (a, b) { return KAL.usia(S.hari, b.tglLahir) - KAL.usia(S.hari, a.tglLahir); });
    return list[0] || null;
  }
  function beralihKePewaris(S, pewaris, jenisPewaris, sebabWafat, masihHidup) {
    var namaLama = S.namaPemain || 'Driver';
    var genderLama = (S.profil && S.profil.gender) || 'cewek';
    var usiaLama = KAL.usia(S.hari, S.profil && S.profil.tglLahir);
    var tampilanLama = (S.profil && S.profil.tampilan) ? JSON.parse(JSON.stringify(S.profil.tampilan)) : null;
    var genLama = S.generasiKe || 1;
    if (!masihHidup) {
      S._bakSebelumSuksesi = {
        namaPemain: namaLama,
        profil: S.profil ? JSON.parse(JSON.stringify(S.profil)) : null,
        keluarga: S.keluarga ? JSON.parse(JSON.stringify(S.keluarga)) : [],
        generasiKe: genLama,
        riwayatGenerasi: S.riwayatGenerasi ? JSON.parse(JSON.stringify(S.riwayatGenerasi)) : [],
        riwayatHb: S.riwayatHb ? JSON.parse(JSON.stringify(S.riwayatHb)) : null
      };
    }
    S.riwayatGenerasi = S.riwayatGenerasi || [];
    S.riwayatGenerasi.unshift({
      generasi: genLama,
      nama: namaLama,
      gender: genderLama,
      usia: usiaLama,
      hari: S.hari,
      status: masihHidup ? 'Pensiun & Meneruskan ke Anak' : 'Meninggal Dunia',
      sebab: sebabWafat || (masihHidup ? 'Melanjutkan tongkat estafet keluarga kepada anak dewasa (18+)' : 'Pola hidup tidak sehat'),
      penerus: pewaris.nama,
      peranPenerus: jenisPewaris === 'pasangan' ? labelPeran(S, pewaris) : 'Anak Kandung'
    });
    S.generasiKe = genLama + 1;

    /* Wariskan dana pribadi pasangan jika pewaris adalah pasangan */
    var tambahanDana = (pewaris.dompet || 0) + (pewaris.tabungan || 0);
    if (tambahanDana > 0 && S.bank) {
      S.bank.saldo = (S.bank.saldo || 0) + tambahanDana;
      S.bank.mutasi = S.bank.mutasi || [];
      S.bank.mutasi.unshift({ n: S.hari, ket: 'Dana tabungan ' + pewaris.nama + ' (Penerus Generasi ke-' + S.generasiKe + ')', jml: tambahanDana });
    }

    /* Terapkan identitas, profil, dan tampilan pewaris sebagai karakter utama baru */
    var gBaru = pewaris.gender === 'cowok' ? 'cowok' : 'cewek';
    S.namaPemain = pewaris.nama;
    S.profil = S.profil || {};
    S.profil.gender = gBaru;
    S.profil.tglLahir = pewaris.tglLahir || (jenisPewaris === 'anak' ? '2006-05-15' : '2000-05-15');
    if (pewaris.tampilan) S.profil.tampilan = pewaris.tampilan;
    S.tampilan = S.profil.tampilan;

    /* Hapus pewaris dari daftar anggota S.keluarga karena kini menjadi karakter utama */
    S.keluarga = (S.keluarga || []).filter(function (kl) { return kl.id !== pewaris.id; });

    if (jenisPewaris === 'pasangan') {
      /* Pasangan yang ditinggal wafat kini berstatus Janda/Duda (single parent) dan bebas membesarkan anak hingga 18 thn atau menikah lagi */
      S.keluarga = S.keluarga.filter(function (kl) { return !adalahPasangan(kl); });
      /* P271: Reset riwayat HB agar tidak membawa riwayat almarhum — set 1 partner (almarhum) dengan 451x HB */
      S._migWarisHb451 = true;
      S.riwayatHb = {
        total: 451,
        daftar: [{
          id: 'almarhum_gen_' + genLama,
          nama: namaLama + ' (Almarhum)',
          gender: genderLama,
          usia: usiaLama,
          tampilan: tampilanLama,
          jumlah: 451,
          terakhirHari: S.hari || 0,
          sumber: 'pasangan',
          sikapPasca: 'perhatian'
        }],
        michatTotal: 0,
        michatDaftar: []
      };
    } else if (jenisPewaris === 'anak') {
      /* Anak dewasa menjadi karakter utama; anggota keluarga lain yang tersisa (adik) tetap di rumah, pasangan orangtua dihapus dari slot istri/suami pemain */
      S.keluarga = S.keluarga.filter(function (kl) { return !adalahPasangan(kl); });
      S._migWarisHb451 = true;
      S.riwayatHb = { total: 0, daftar: [], michatTotal: 0, michatDaftar: [] };
    }

    /* Pulihkan kondisi fisik karakter penerus yang baru memulai gilirannya */
    S.diri.kenyang = 85;
    S.diri.minum = 85;
    S.diri.stamina = 95;
    S.diri.kesehatan = 100;
    S.diri.hb = 15;
    S.diri.rasaBersalah = 0;
    S.diri.sakit = null;
    S.diri.hiv = false;
    S.diri.hamil = (gBaru === 'cewek' && pewaris.hamil) ? pewaris.hamil : null;
    S.diri.posisi = 'kos';
    S.diri.energiJml = 0;
    S.diri.jmlPingsan = 0;
    S.diri.polaBuruk = 0;
    S.diri.memicuPingsan = null;
    S.diri.memicuMeninggal = null;
    S.diri.hariTidurTerakhir = S.hari;
    S.diri.waktuBangunTerakhir = S.hari * 1440 + S.menit;

    var anakSisa = daftarAnak(S);
    var usiaPewaris = KAL.usia(S.hari, S.profil.tglLahir);
    return {
      ok: true,
      gameOver: false,
      generasiKe: S.generasiKe,
      namaLama: namaLama,
      usiaLama: usiaLama,
      pewarisNama: S.namaPemain,
      pewarisGender: gBaru,
      pewarisUsia: usiaPewaris,
      jenisPewaris: jenisPewaris,
      anakCount: anakSisa.length,
      teks: masihHidup
        ? ('👑 Tongkat estafet keluarga resmi diteruskan kepada anakmu: ' + S.namaPemain + ' (' + usiaPewaris + ' tahun, Generasi ke-' + S.generasiKe + ')! Seluruh harta, kendaraan, rumah, dan usaha kini dikelola oleh ' + S.namaPemain + '.')
        : ('🕊️ ' + namaLama + ' (' + usiaLama + ' thn) telah meninggal dunia karena ' + (sebabWafat || 'pola hidup tidak sehat') + '. Perjuangan hidup & seluruh aset keluarga kini diteruskan oleh ' + (jenisPewaris === 'pasangan' ? ('pasangannya: ' + S.namaPemain + ' (' + usiaPewaris + ' thn). Rawat anak hingga berusia 18 tahun untuk meneruskan generasi, atau menikah lagi!') : ('anak kandungnya yang telah dewasa: ' + S.namaPemain + ' (' + usiaPewaris + ' thn, Generasi ke-' + S.generasiKe + ')!')))
    };
  }
  function pulihkanRiwayatHbIstri(S, klOpt, jmlFallback, hariFallback) {
    if (!S || !Array.isArray(S.keluarga)) return false;
    var berubah = false;
    var daftarPas = klOpt ? [klOpt] : S.keluarga.filter(function (k) { return k && adalahPasangan(k); });
    daftarPas.forEach(function (kl) {
      if (!kl) return;
      var tmMatch = Array.isArray(S.teman)
        ? S.teman.filter(function (t) { return t && ((kl.temanId && t.id === kl.temanId) || (t.nama === kl.nama && t.gender === kl.gender)); })[0]
        : null;
      if (tmMatch) {
        if (!kl.temanId) { kl.temanId = tmMatch.id; berubah = true; }
        if (tmMatch.hariNikah != null && kl.hariNikah == null) { kl.hariNikah = tmMatch.hariNikah; berubah = true; }
        if (tmMatch.terakhirHbPemainHari != null && (kl.terakhirHbPemainHari == null || tmMatch.terakhirHbPemainHari > kl.terakhirHbPemainHari)) {
          kl.terakhirHbPemainHari = tmMatch.terakhirHbPemainHari;
          kl.terakhirHbHari = tmMatch.terakhirHbPemainHari;
          berubah = true;
        }
        if ((tmMatch.pernahHb || 0) > (kl.pernahHb || 0)) { kl.pernahHb = tmMatch.pernahHb; berubah = true; }
        if (tmMatch.riwayatHb && (!kl.riwayatHb || (tmMatch.riwayatHb.total || 0) > (kl.riwayatHb.total || 0))) {
          kl.riwayatHb = JSON.parse(JSON.stringify(tmMatch.riwayatHb));
          berubah = true;
        }
      }
      var rwS = S.riwayatHb && Array.isArray(S.riwayatHb.daftar) ? S.riwayatHb.daftar : [];
      var entS = rwS.filter(function (e) { return e && (e.id === kl.id || e.nama === kl.nama); })[0];
      var jmlAda = Math.max(kl.pernahHb || 0, (kl.riwayatHb && kl.riwayatHb.total) || 0, (entS && entS.jumlah) || 0, jmlFallback || 0);
      if (jmlAda > 0 && (kl.pernahHb || 0) < jmlAda) { kl.pernahHb = jmlAda; berubah = true; }
      var hariRef = kl.terakhirHbPemainHari != null ? kl.terakhirHbPemainHari
        : (entS && entS.terakhirHari != null ? entS.terakhirHari
          : (kl.terakhirHbHari != null ? kl.terakhirHbHari
            : (hariFallback != null ? hariFallback : (S.hari != null ? S.hari : 0))));
      if (kl.terakhirHbPemainHari == null && hariRef != null) {
        kl.terakhirHbPemainHari = hariRef;
        kl.terakhirHbHari = hariRef;
        berubah = true;
      }
      if (kl.hariNikah == null) {
        kl.hariNikah = (S.pekanPengantin && S.pekanPengantin.mulaiHari != null) ? S.pekanPengantin.mulaiHari : Math.max(0, (hariRef != null ? hariRef : (S.hari || 0)) - 30);
        berubah = true;
      }
      if (jmlAda > 0) {
        if (!kl.riwayatHb || !Array.isArray(kl.riwayatHb.daftar) || (kl.riwayatHb.total || 0) < jmlAda) {
          kl.riwayatHb = {
            total: jmlAda,
            daftar: [{ id: 'pemain', nama: S.namaPemain || 'Suami', jumlah: jmlAda, terakhir: hariRef }]
          };
          berubah = true;
        }
        if (!S.riwayatHb || !Array.isArray(S.riwayatHb.daftar)) S.riwayatHb = { total: 0, daftar: [], michatTotal: 0, michatDaftar: [] };
        if (!entS) {
          S.riwayatHb.daftar.unshift({
            id: kl.id, nama: kl.nama, gender: kl.gender || 'cewek',
            usia: (g.KK_KAL && g.KK_KAL.usia) ? g.KK_KAL.usia(S.hari, kl.tglLahir) : 24,
            tampilan: kl.tampilan || null, jumlah: jmlAda, terakhirHari: hariRef,
            sumber: 'pasangan', sikapPasca: 'perhatian'
          });
          S.riwayatHb.total = S.riwayatHb.daftar.reduce(function (a, b) { return a + (b.jumlah || 0); }, 0);
          berubah = true;
        }
      }
    });
    return berubah;
  }
  function pulihkanDariModePewaris(S) {
    if (!S || !S.diri) return false;
    var bak = S._bakSebelumSuksesi;
    if (bak) {
      S.namaPemain = bak.namaPemain || S.namaPemain;
      if (bak.profil) { S.profil = bak.profil; S.tampilan = bak.profil.tampilan || S.tampilan; }
      if (Array.isArray(bak.keluarga)) S.keluarga = bak.keluarga;
      S.generasiKe = bak.generasiKe || 1;
      S.riwayatGenerasi = Array.isArray(bak.riwayatGenerasi) ? bak.riwayatGenerasi : [];
      if (bak.riwayatHb) S.riwayatHb = bak.riwayatHb;
      delete S._bakSebelumSuksesi;
    } else if (S.riwayatGenerasi && S.riwayatGenerasi[0] && S.riwayatGenerasi[0].status === 'Meninggal Dunia') {
      var rg0 = S.riwayatGenerasi.shift();
      var alm = S.riwayatHb && S.riwayatHb.daftar && S.riwayatHb.daftar[0];
      var isAnak = rg0.peranPenerus === 'Anak Kandung';
      var tpPewaris = (S.profil && S.profil.tampilan) ? JSON.parse(JSON.stringify(S.profil.tampilan)) : null;
      var adaLagi = (S.keluarga || []).some(function (k) { return k && k.nama === S.namaPemain; });
      var klBaru = null;
      if (!adaLagi && S.namaPemain && S.namaPemain !== rg0.nama) {
        var dftRmD = (g.KK_PROPERTI && g.KK_PROPERTI.daftarRumah) ? g.KK_PROPERTI.daftarRumah(S) : ((S.properti && S.properti.daftarRumah) || (S.properti && S.properti.rumah ? [S.properti.rumah] : []));
        var rmLainD = dftRmD.filter(function (r) { return r && r.kota && r.kota !== S.kota; })[0];
        var kotaAsalPas = (rmLainD && rmLainD.kota)
          || ((S.rumahLama && (S.rumahLama.kabId || S.rumahLama.kota) && (S.rumahLama.kabId || S.rumahLama.kota) !== S.kota) ? (S.rumahLama.kabId || S.rumahLama.kota) : null);
        S.keluarga = S.keluarga || [];
        klBaru = {
          id: 'pulih_' + Date.now(),
          nama: S.namaPemain,
          gender: (S.profil && S.profil.gender) || 'cewek',
          tglLahir: (S.profil && S.profil.tglLahir) || '2000-05-15',
          tampilan: tpPewaris,
          peran: isAnak ? 'anak' : 'pasangan',
          menikah: !isAnak,
          perasaan: 90,
          bahagia: 85,
          kabId: kotaAsalPas || undefined,
          ldr: kotaAsalPas ? { aktif: true, kotaId: kotaAsalPas } : undefined,
          hamil: (!isAnak && S.diri.hamil) ? S.diri.hamil : null
        };
        S.keluarga.unshift(klBaru);
      }
      S.namaPemain = rg0.nama || 'Driver';
      S.profil = S.profil || {};
      S.profil.gender = rg0.gender || 'cowok';
      if (alm && alm.tampilan) S.profil.tampilan = JSON.parse(JSON.stringify(alm.tampilan));
      S.tampilan = S.profil.tampilan;
      S.generasiKe = rg0.generasi || Math.max(1, (S.generasiKe || 2) - 1);
      var almHari = (alm && alm.terakhirHari != null) ? alm.terakhirHari : rg0.hari;
      if (S.riwayatHb && Array.isArray(S.riwayatHb.daftar)) {
        S.riwayatHb.daftar = S.riwayatHb.daftar.filter(function (e) { return e && !/^almarhum_gen_/.test(e.id || ''); });
        S.riwayatHb.total = S.riwayatHb.daftar.reduce(function (a, b) { return a + (b.jumlah || 0); }, 0);
      }
      pulihkanRiwayatHbIstri(S, klBaru, null, almHari);
    } else {
      return false;
    }
    S.diri.kesehatan = Math.max(80, S.diri.kesehatan || 0);
    S.diri.stamina = Math.max(70, S.diri.stamina || 0);
    S.diri.kenyang = Math.max(65, S.diri.kenyang || 0);
    S.diri.minum = Math.max(65, S.diri.minum || 0);
    S.diri.sakit = null;
    S.diri.hamil = null;
    S.diri.memicuMeninggal = null;
    S.diri.memicuPingsan = null;
    S.diri.jmlPingsan = 0;
    S.diri.polaBuruk = 0;
    if (S.kabinMobil) { S.kabinMobil.udara = 100; S.kabinMobil.menitDinginBuka = 0; }
    var kabFisikP = (S.travel && S.travel.di && S.travel.di !== S.kota)
      ? S.travel.di
      : ((S.ojek && S.ojek.lokasi && S.ojek.lokasi.kabId && S.ojek.lokasi.kabId !== S.kota)
        ? S.ojek.lokasi.kabId
        : ((S.mobil && S.mobil.kotaLokasi && S.mobil.kotaLokasi !== S.kota) ? S.mobil.kotaLokasi : null));
    if (kabFisikP) {
      S.diri.posisi = 'kedai';
      if (S.travel) S.travel.di = kabFisikP;
      if (S.ojek && g.KK_WILAYAH && g.KK_WILAYAH.titikAwal && (!S.ojek.lokasi || S.ojek.lokasi.kabId !== kabFisikP)) {
        S.ojek.lokasi = g.KK_WILAYAH.titikAwal(kabFisikP);
      }
      if (g.KK_LN && g.KK_LN.sinkronNegaraLokasi) g.KK_LN.sinkronNegaraLokasi(S, kabFisikP);
    }
    if (S.travel && S.travel.trip) { S.travel.trip.wajibHenti = false; S.travel.trip.menitNyetirTerus = 0; }
    return true;
  }
  function teruskanKeAnakManual(S, anakId) {
    var ank = (S.keluarga || []).filter(function (x) { return x.id === anakId && x.peran === 'anak'; })[0];
    if (!ank) return 'Anak tidak ditemukan.';
    var us = KAL.usia(S.hari, ank.tglLahir);
    if (us < 18) return ank.nama + ' masih berusia ' + us + ' tahun. Permainan baru bisa diteruskan ke anak setelah anak berusia minimal 18 tahun!';
    return beralihKePewaris(S, ank, 'anak', null, true);
  }
  function prosesKematianPemain(S, sebab) {
    var namaLama = S.namaPemain || 'Driver';
    var usiaLama = KAL.usia(S.hari, S.profil && S.profil.tglLahir);
    /* 1. Jika memiliki pasangan sah (suami/istri — termasuk jika sudah menikah lagi), permainan diteruskan ke pasangannya! */
    var pas = pasanganAktif(S);
    if (pas) {
      return beralihKePewaris(S, pas, 'pasangan', sebab, false);
    }
    /* 2. Jika pasangan tetap sendiri (tidak menikah lagi) dan meninggal: cek apakah ada anak yang sudah berusia >= 18 tahun */
    var ankDewasa = anakDewasaTerdekat(S);
    if (ankDewasa) {
      return beralihKePewaris(S, ankDewasa, 'anak', sebab, false);
    }
    /* 3. Jika tidak ada pasangan dan anak belum berusia 18 tahun (atau belum punya anak) -> GAME OVER! */
    var anakBelum18 = daftarAnak(S);
    return {
      ok: true,
      gameOver: true,
      namaLama: namaLama,
      usiaLama: usiaLama,
      generasiKe: S.generasiKe || 1,
      sebab: sebab || 'Pola hidup tidak sehat & kelelahan ekstrem hingga kesehatan 0%.',
      anakBelum18: anakBelum18.map(function (a) { return a.nama + ' (' + KAL.usia(S.hari, a.tglLahir) + ' thn)'; }),
      alasanGameOver: anakBelum18.length
        ? ('Kamu meninggal dunia tanpa pasangan pendamping, sementara anakmu (' + anakBelum18.map(function (a) { return a.nama + ' · ' + KAL.usia(S.hari, a.tglLahir) + ' thn'; }).join(', ') + ') belum berusia 18 tahun sehingga belum bisa meneruskan permainan.')
        : 'Kamu meninggal dunia dalam keadaan sendiri tanpa pasangan maupun anak berusia 18 tahun yang dapat meneruskan perjuanganmu.'
    };
  }

  /* ---------- P282: Sistem LDR / Pisah Domisili Sementara dengan Pasangan (Merantau Kerja) ---------- */
  function _namaKotaLdr(S, kotaId) {
    var R = g.KK_RUTE;
    if (R && R.nama && kotaId) return R.nama(kotaId);
    if (S && S.rumah && S.rumah.wilayah && S.rumah.wilayah.kabNama) return S.rumah.wilayah.kabNama;
    return kotaId || (S && S.kota) || 'Kota Asal';
  }
  function _pulauKotaLdr(kotaId) {
    var R = g.KK_RUTE;
    return (R && R.kota && R.kota[kotaId] && R.kota[kotaId].pulau) || '';
  }
  /* P288: Cek apakah anggota keluarga / pasangan benar-benar berada di depan muka (serumah & satu kota, NO teleport jarak jauh!) */
  function faktorHargaTahun(S) {
    var thn = (g.KK_KAL && g.KK_KAL.tgl) ? g.KK_KAL.tgl(S && S.hari ? S.hari : 18262).y : 2020;
    return { thn: thn, faktor: Math.pow(1.045, Math.max(0, thn - 2020)) };
  }
  function _bulat5kD(n) { return Math.max(5000, Math.round(n / 5000) * 5000); }
  function opsiTiketAntarKota(S, asalKab, tujuanKab) {
    if (!S || !asalKab || !tujuanKab || asalKab === tujuanKab) return [];
    var R = g.KK_RUTE;
    var j = (R && R.jalur) ? R.jalur(asalKab, tujuanKab) : null;
    var km = (j && j.km) ? j.km : 320;
    var adaLaut = !!(j && j.laut);
    var pAs = _pulauKotaLdr(asalKab), pTj = _pulauKotaLdr(tujuanKab);
    var bedaPulau = (pAs && pTj && pAs !== pTj);
    var fh = faktorHargaTahun(S);
    var out = [];
    if (km >= 100 || bedaPulau) {
      var basePsw = km < 300 ? 485000 : km < 700 ? 785000 : km < 1400 ? 1150000 : 1650000;
      out.push({
        moda: 'pesawat', ikon: '✈️', label: 'Pesawat Terbang',
        harga: _bulat5kD(basePsw * fh.faktor), tahun: fh.thn,
        menit: Math.max(45, Math.min(180, Math.round(km * 0.14))),
        ket: 'Cepat lewat bandara · Tarif real ' + fh.thn
      });
    }
    if (!bedaPulau && !adaLaut) {
      var baseTrv = Math.max(95000, _bulat5kD(km * 650 + 45000));
      out.push({
        moda: 'travel', ikon: '🚐', label: 'Travel Antarkota',
        harga: _bulat5kD(baseTrv * fh.faktor), tahun: fh.thn,
        menit: Math.max(60, Math.min(600, Math.round((km / 65) * 60))),
        ket: 'Antar-jemput darat (' + Math.round(km) + ' km)'
      });
      var baseBus = Math.max(65000, _bulat5kD(km * 420 + 25000));
      out.push({
        moda: 'bus', ikon: '🚌', label: 'Bus AKAP',
        harga: _bulat5kD(baseBus * fh.faktor), tahun: fh.thn,
        menit: Math.max(75, Math.min(720, Math.round((km / 55) * 60))),
        ket: 'Ekonomi terminal (' + Math.round(km) + ' km)'
      });
    }
    var adaPel = (R && R.kota && R.kota[asalKab] && R.kota[asalKab].tema === 'pelabuhan') || (R && R.kota && R.kota[tujuanKab] && R.kota[tujuanKab].tema === 'pelabuhan');
    if (bedaPulau || adaLaut || adaPel || asalKab === 'pontianak' || tujuanKab === 'pontianak' || asalKab === 'ketapang' || tujuanKab === 'ketapang') {
      var baseKpl = Math.max(120000, _bulat5kD(km * 450 + 75000));
      out.push({
        moda: 'kapal', ikon: '⛴️', label: 'Kapal Express / Feri',
        harga: _bulat5kD(baseKpl * fh.faktor), tahun: fh.thn,
        menit: Math.max(120, Math.min(960, Math.round((km / 40) * 60))),
        ket: 'Jalur laut / sungai (' + Math.round(km) + ' km)'
      });
    }
    if (!bedaPulau && !adaLaut) {
      var mobDi = S.mobil && S.mobil.punya && (S.mobil.kotaLokasi || S.kota) === asalKab;
      var motDi = S.motor && S.motor.punya && (S.motor.kotaLokasi || S.kota) === asalKab;
      if (mobDi || motDi) {
        out.push({
          moda: mobDi ? 'mobil' : 'motor', ikon: mobDi ? '🚗' : '🏍️',
          label: mobDi ? ('Bawa Mobil (' + S.mobil.nama + ')') : ('Bawa Motor (' + S.motor.nama + ')'),
          harga: 0, tahun: fh.thn,
          menit: Math.max(60, Math.min(540, Math.round((km / 62) * 60))),
          ket: 'Kendaraan terparkir di kota ini'
        });
      }
    }
    return out;
  }
  function kotaKeluarga(S, kl) {
    if (!S || !kl) return (S && S.kota) || 'pontianak';
    if (kl.phLuar && !(S.kunjunganIstriLn && S.kunjunganIstriLn.pasId === kl.id)) return 'ph_' + (kl.phLuar.negaraId || 'luar');
    if (kl.ikutKapal && S.kapalExpress && S.kapalExpress.aktif) return kabDi(S) || S.kota || 'pontianak';
    if (kl.ldr && kl.ldr.aktif && kl.ldr.kotaId) return kl.ldr.kotaId;
    if (kl.rumahSewa && kl.rumahSewa.kabId && (kl.rumahSewa.sampaiHari == null || (S.hari || 0) <= kl.rumahSewa.sampaiHari)) return kl.rumahSewa.kabId;
    if (kl.kabId) return kl.kabId;
    return S.kota || 'pontianak';
  }
  function ikutPerjalananSekarang(S, kelId) {
    if (!S || !kelId) return false;
    if (S.hotelAktif && S.hotelAktif.pasanganId === kelId) return true;
    var pasT = pasanganIkutTravel(S);
    if (pasT && pasT.id === kelId) return true;
    var tr = S.travel && S.travel.aktif && S.travel.trip;
    if (tr && Array.isArray(tr.pendampingKeluarga) && tr.pendampingKeluarga.some(function (k) { return k && k.id === kelId; })) return true;
    return false;
  }
  function bisaKetemuKeluarga(S, kl, diHotel) {
    if (!S || !kl) return { ok: false, alasan: 'Karakter tidak ditemukan.' };
    if (ikutPerjalananSekarang(S, kl.id)) return { ok: true };
    var nowMen = (S.hari || 0) * 1440 + Math.floor(S.menit || 0);
    if (kl.sedangSyutingSampai && nowMen < kl.sedangSyutingSampai) {
      var jSlsSyt = ('0' + Math.floor((kl.sedangSyutingSampai % 1440) / 60)).slice(-2) + '.' + ('0' + (kl.sedangSyutingSampai % 60)).slice(-2);
      return { ok: false, alasan: '🎬 ' + kl.nama + ' sedang berangkat syuting di studio hingga pukul ' + jSlsSyt + '.' };
    }
    var sedangKunjungiLn = !!(S.kunjunganIstriLn && S.kunjunganIstriLn.pasId === kl.id);
    if (kl.phLuar && !sedangKunjungiLn) {
      return { ok: false, alasan: (kl.phLuar.bendera || '✈️') + ' ' + kl.nama + ' sedang kontrak PH ' + kl.phLuar.phNama + ' di ' + kl.phLuar.negaraNama + '. Kunjungi ke negaranya lewat menu Keluarga / Istri!' };
    }
    if (sedangKunjungiLn) return { ok: true };
    var kotaPem = kabDi(S) || S.kota || 'pontianak';
    var kotaKl = kotaKeluarga(S, kl);
    if (kl.ldr && kl.ldr.aktif && kl.ldr.menyusulSampai && (S.hari || 0) < kl.ldr.menyusulSampai) {
      return { ok: false, alasan: '🛫 ' + kl.nama + ' sedang dalam perjalanan menyusulmu. Belum bisa ketemu langsung!' };
    }
    if (kotaPem !== kotaKl) {
      return { ok: false, alasan: '📍 ' + kl.nama + ' sedang berada di ' + _namaKotaLdr(S, kotaKl) + ', sedangkan kamu di ' + _namaKotaLdr(S, kotaPem) + '. Harus ketemu langsung — tidak bisa ciuman/foreplay/HB jarak jauh!' };
    }
    var diRumahSewa = !!(kl.rumahSewa && kl.rumahSewa.kabId === kotaPem && (kl.rumahSewa.sampaiHari == null || (S.hari || 0) <= kl.rumahSewa.sampaiHari));
    var diKotaLuar = !!(kl.kabId && kl.kabId === kotaPem && kotaPem !== (S.kota || 'pontianak'));
    if (!diHotel && S.diri && S.diri.posisi !== 'kos' && !kl.ikutKapal && !diRumahSewa && !diKotaLuar) {
      return { ok: false, alasan: '🏠 Kamu belum di rumah (' + kl.nama + ' ada di rumah). Pulang ke rumah dulu agar ketemu langsung!' };
    }
    if (!diHotel && kl.lokasi === 'kedai') {
      return { ok: false, alasan: '📍 ' + kl.nama + ' sedang di kedai, bukan di depan muka. Minta pulang dulu.' };
    }
    if (g.KK_TEMAN && g.KK_TEMAN.sedangKeluar && g.KK_TEMAN.sedangKeluar(kl, S)) {
      return { ok: false, alasan: '📍 ' + kl.nama + ' sedang tidak di rumah (' + g.KK_TEMAN.alasanTeks(kl) + ').' };
    }
    return { ok: true };
  }

  function aturLdrPasangan(S, id, aksi, moda, arg2) {
    var kl = (S.keluarga || []).filter(function (k) { return k.id === id && adalahPasangan(k); })[0];
    if (!kl) return 'Pasangan tidak ditemukan.';
    var kotaSkrg = S.kota || (S.rumah && S.rumah.wilayah && S.rumah.wilayah.kabId) || 'pontianak';
    var namaKotaSkrg = _namaKotaLdr(S, kotaSkrg);
    if (aksi === 'pisah') {
      if (kl.ldr && kl.ldr.aktif) return kl.nama + ' sudah menetap di ' + kl.ldr.hunianNama + ' (mode LDR).';
      var isRumahSendiri = !!(S.rumah && S.rumah.jenis === 'rumah');
      var rAktif = (S.properti && S.properti.rumah) ? S.properti.rumah : null;
      var sewaKos = isRumahSendiri ? 0 : ((S.rumah && (S.rumah.sewa || S.rumah.sewaBulanan)) || 900000);
      var namaHunian = (isRumahSendiri && rAktif ? rAktif.nama : (typeof tempat === 'function' ? tempat(S) : 'Kos')) + ' di ' + namaKotaSkrg;
      kl.lokasi = 'rumah';
      kl.ldr = {
        aktif: true,
        kotaId: kotaSkrg,
        kotaNama: namaKotaSkrg,
        hunianNama: namaHunian,
        rumahTetap: isRumahSendiri,
        biayaKosBln: isRumahSendiri ? 0 : Math.max(450000, Math.min(3500000, sewaKos)),
        sejakHari: S.hari || 0,
        hariHbTerakhir: kl.hariHbTerakhir || S.hari || 0,
        menyusulSampai: 0,
        moda: '',
        pendamping: null,
        riwayatPendampingHb: []
      };
      return { ok: true, teks: '🏠 ' + kl.nama + ' tetap tinggal di ' + namaHunian + (isRumahSendiri ? ' (rumah sendiri, bebas biaya kos, tidak pindah ke mana-mana!)' : ' (mode LDR)') + '. Kamu bebas merantau/dinas ke kota lain!' };
    }
    if (aksi === 'pendamping') {
      if (!kl.ldr || !kl.ldr.aktif) return 'Aktifkan mode LDR untuk ' + kl.nama + ' dulu agar bisa menempatkan teman tinggal bersama selama LDR.';
      if (!moda || moda === 'lepas') {
        var nmLama = kl.ldr.pendamping ? kl.ldr.pendamping.nama : 'pendamping';
        kl.ldr.pendamping = null;
        return { ok: true, teks: '👋 ' + nmLama + ' sudah pulang dan tidak lagi tinggal menemani ' + kl.nama + '.' };
      }
      var pArr = String(moda).split(':'), pTipe = pArr[0], pId = pArr.slice(1).join(':');
      var targetP = null, peranLbl = 'Teman';
      if (pTipe === 'keluarga') {
        targetP = (S.keluarga || []).filter(function (k) { return k.id === pId && k.id !== kl.id; })[0];
        if (!targetP) return 'Anggota keluarga tidak ditemukan.';
        if (KAL.usia(S.hari, targetP.tglLahir) < 17) return targetP.nama + ' masih di bawah 17 tahun.';
        peranLbl = labelPeran(S, targetP);
      } else if (pTipe === 'teman') {
        targetP = (S.teman || []).filter(function (t) { return t.id === pId; })[0];
        if (!targetP) return 'Kontak teman tidak ditemukan.';
        if (KAL.usia(S.hari, targetP.tglLahir) < 17) return targetP.nama + ' masih di bawah 17 tahun.';
        peranLbl = (g.KK_TEMAN && g.KK_TEMAN.PERAN && g.KK_TEMAN.PERAN[targetP.peran]) || 'Teman';
      }
      if (!targetP) return 'Karakter pendamping tidak ditemukan.';
      kl.ldr.pendamping = {
        tipe: pTipe,
        id: targetP.id,
        nama: targetP.nama,
        gender: targetP.gender || 'cowok',
        peranLabel: peranLbl,
        sejakHari: S.hari || 0
      };
      kl.bahagia = Math.min(100, (kl.bahagia || 70) + 12);
      var warnLawan = (targetP.gender !== kl.gender) ? ' (⚠️ Lawan jenis — hati-hati ada risiko 80% HB jika bar HB salah satu memuncak!)' : '';
      return { ok: true, teks: '🏠 ' + targetP.nama + ' (' + peranLbl + ') ditempatkan tinggal serumah menemani ' + kl.nama + ' di ' + kl.ldr.hunianNama + ' selama kamu LDR!' + warnLawan };
    }
    if (aksi === 'nafkah_kos') {
      if (!kl.ldr || !kl.ldr.aktif) return kl.nama + ' sedang serumah denganmu.';
      var nomNaf = 1000000;
      var sD = (S.uang && S.uang.dompet) || 0, sB = (S.bank && S.bank.saldo) || 0;
      if (sD + sB < nomNaf) return 'Saldo tidak cukup (butuh Rp1.000.000 untuk kirim nafkah & kebutuhan).';
      if (sB >= nomNaf) S.bank.saldo -= nomNaf; else { if (S.bank) S.bank.saldo = 0; S.uang.dompet -= (nomNaf - sB); }
      kl.bahagia = Math.min(100, (kl.bahagia || 70) + 14);
      kl.perasaan = Math.min(100, (kl.perasaan || 70) + 10);
      return { ok: true, teks: '💸 Kamu mentransfer Rp1.000.000 nafkah & kebutuhan hidup ke ' + kl.nama + ' di ' + kl.ldr.kotaNama + '. ' + kl.nama + ' sangat senang (Bahagia +14%)!' };
    }
    if (aksi === 'susul') {
      if (!kl.ldr || !kl.ldr.aktif) return kl.nama + ' sudah serumah denganmu.';
      if (kl.ldr.menyusulSampai && (S.hari || 0) < kl.ldr.menyusulSampai) {
        return '🛫 ' + kl.nama + ' sudah dalam perjalanan menyusulmu (tiba ' + (kl.ldr.menyusulSampai - (S.hari || 0)) + ' hari lagi).';
      }
      if (kl.ldr.kotaId === kotaSkrg) {
        kl.ldr = null;
        kl.bahagia = Math.min(100, (kl.bahagia || 75) + 10);
        return { ok: true, teks: '🏠💕 Kamu sedang di ' + namaKotaSkrg + ', ' + kl.nama + ' langsung kembali serumah denganmu!' };
      }
      var pAsal = _pulauKotaLdr(kl.ldr.kotaId), pSkrg = _pulauKotaLdr(kotaSkrg);
      var bedaPulau = !!(pAsal && pSkrg && pAsal !== pSkrg);
      var mPil = moda || (bedaPulau ? 'pesawat' : 'darat');
      var biayaTiket = bedaPulau ? (mPil === 'kapal' ? 420000 : 1350000) : 250000;
      var lamaHari = bedaPulau ? (mPil === 'kapal' ? 3 : 1) : 1;
      var sD2 = (S.uang && S.uang.dompet) || 0, sB2 = (S.bank && S.bank.saldo) || 0;
      if (sD2 + sB2 < biayaTiket) return 'Uang kurang untuk membelikan tiket menyusul (butuh Rp' + biayaTiket.toLocaleString('id-ID') + ').';
      if (sB2 >= biayaTiket) S.bank.saldo -= biayaTiket; else { if (S.bank) S.bank.saldo = 0; S.uang.dompet -= (biayaTiket - sB2); }
      kl.ldr.menyusulSampai = (S.hari || 0) + lamaHari;
      kl.ldr.moda = mPil;
      kl.ldr.tujuanKota = namaKotaSkrg;
      return { ok: true, teks: (mPil === 'pesawat' ? '✈️' : mPil === 'kapal' ? '⛴️' : '🚐') + ' Tiket ' + mPil + ' (Rp' + biayaTiket.toLocaleString('id-ID') + ') sudah dibelikan! ' + kl.nama + ' berangkat dari ' + kl.ldr.kotaNama + ' dan akan tiba menyusulmu di ' + namaKotaSkrg + ' dalam ' + lamaHari + ' hari.' };
    }
    return 'Aksi LDR tidak dikenal.';
  }

  /* P289 (Poin 2, 3, 4, 5, 7, 11, 12): Info Kehamilan Jelas, Persetujuan HB Grup/Cowok/Tukar Pasangan,
     Jalan-Jalan Motor/Mobil Bareng Istri, Usulan Karier Kontrak Istri (termasuk Pornstar dgn denda putus kontrak) & Respon Godaan NPC */
  /* P679: Kombinasi Genetika Ayah + Ibu untuk Anak, Pilih Gender Saat Hamil, Ubah Gender Anak 1x, & Hapus Kehamilan Salah KB */
  function buatTampilanAnakDariOrtu(S, pemilikIbu, genderBayi, seed) {
    var ED = g.KK_KARAKTER_ED;
    if (!ED) return null;
    var gPem = (S && S.profil && S.profil.gender) || 'cowok';
    var pas = pasanganAktif(S);
    var tpPem = (S && S.profil && S.profil.tampilan) || (S && S.tampilan) || {};
    var tpAyah = gPem === 'cowok' ? tpPem : ((pas && pas.tampilan) || {});
    var tpIbu = (pemilikIbu && pemilikIbu !== S.diri && pemilikIbu.tampilan)
      ? pemilikIbu.tampilan
      : (gPem === 'cewek' ? tpPem : ((pas && pas.tampilan) || {}));
    if (ED.warisiGenetikAnak) return ED.warisiGenetikAnak(tpAyah, tpIbu, genderBayi, seed);
    return ED.acak ? ED.acak(genderBayi, 0) : null;
  }

  function gabungGenetikAnak(S, anakId) {
    var kl = (S && S.keluarga || []).filter(function (x) { return x && x.id === anakId && x.peran === 'anak'; })[0];
    if (!kl) return 'Data anak tidak ditemukan.';
    var ibu = (kl.ibuId && kl.ibuId !== 'pemain')
      ? (S.keluarga || []).filter(function (x) { return x && x.id === kl.ibuId; })[0]
      : pasanganAktif(S);
    var seed = (S.hari || 1) * 13 + Math.floor(Math.random() * 997);
    kl.tampilan = buatTampilanAnakDariOrtu(S, ibu, kl.gender === 'cowok' ? 'cowok' : 'cewek', seed);
    return { ok: true, tampilan: kl.tampilan, teks: '🧬 Wajah ' + kl.nama + ' berhasil dipadukan ulang dari kombinasi genetika Ayah & Ibu!' };
  }

  function pilihGenderKehamilan(S, targetId, gender) {
    if (!S) return 'Data belum siap.';
    var pemilik = null, namaPem = 'Kamu';
    if (!targetId || targetId === 'pemain') {
      pemilik = S.diri; namaPem = S.namaPemain || 'Kamu';
    } else {
      pemilik = (S.keluarga || []).filter(function (k) { return k && k.id === targetId; })[0];
      if (pemilik) namaPem = pemilik.nama;
    }
    if (!pemilik || !pemilik.hamil) return 'Saat ini tidak ada kehamilan aktif pada ' + namaPem + '.';
    var gPil = (gender === 'cewek' || gender === 'cowok') ? gender : null;
    pemilik.hamil.pilihGender = gPil;
    /* Sinkronkan jika ada mirror di S.teman */
    if (pemilik !== S.diri && Array.isArray(S.teman)) {
      S.teman.forEach(function (tm) {
        if (tm && tm.hamil && (tm.id === pemilik.temanId || (pemilik.nama && tm.nama === pemilik.nama && tm.gender === pemilik.gender))) {
          tm.hamil.pilihGender = gPil;
        }
      });
    }
    var lbl = gPil === 'cewek' ? '👧 Perempuan' : gPil === 'cowok' ? '👦 Laki-laki' : '🎲 Acak Alami';
    return { ok: true, teks: '✅ Jenis kelamin janin ' + namaPem + ' diatur ke: ' + lbl + '!' };
  }

  function ubahGenderAnakSekali(S, anakId, genderBaru, namaBaruOpt) {
    var kl = (S && S.keluarga || []).filter(function (x) { return x && x.id === anakId && x.peran === 'anak'; })[0];
    if (!kl) return 'Data anak tidak ditemukan.';
    if (kl._ubahGenderTerpakai) return '⚠️ Kesempatan ubah gender untuk ' + kl.nama + ' sudah terpakai (hanya berlaku 1×).';
    var gBaru = genderBaru === 'cowok' ? 'cowok' : 'cewek';
    if (kl.gender === gBaru && !namaBaruOpt) return kl.nama + ' sudah berjenis kelamin ' + (gBaru === 'cewek' ? 'Perempuan' : 'Laki-laki') + '.';
    kl.gender = gBaru;
    kl._ubahGenderTerpakai = true;
    var nmBaru = String(namaBaruOpt || '').trim();
    if (nmBaru) kl.nama = nmBaru.slice(0, 24);
    var ED = g.KK_KARAKTER_ED;
    if (ED) {
      var tpLama = kl.tampilan ? JSON.parse(JSON.stringify(kl.tampilan)) : buatTampilanAnakDariOrtu(S, pasanganAktif(S), gBaru, (S.hari || 1) + 77);
      var poolAnak = gBaru === 'cowok' ? [60, 61, 62, 63, 66, 24] : [64, 65, 66, 67, 14, 15];
      tpLama.rambut = poolAnak[(S.hari || 0) % poolAnak.length];
      if (gBaru === 'cewek' && (tpLama.detailWajah === 'kumis_rapi' || tpLama.detailWajah === 'jenggot_tipis' || tpLama.detailWajah === 'brewok_maskulin' || tpLama.detailWajah === 'goatee')) {
        tpLama.detailWajah = 'polos';
      }
      if (gBaru === 'cowok' && (tpLama.detailWajah === 'anting_mutiara' || tpLama.detailWajah === 'anting_emas' || tpLama.detailWajah === 'jepit_rambut' || tpLama.detailWajah === 'bando_pita')) {
        tpLama.detailWajah = 'polos';
      }
      tpLama.warnaBaju = gBaru === 'cowok' ? '#60a5fa' : '#f9a8d4';
      tpLama.warnaCelana = gBaru === 'cowok' ? '#3b82f6' : '#ec4899';
      tpLama.bawahan = gBaru === 'cowok' ? 'pendek' : 'rok';
      kl.tampilan = ED.normalisasi(tpLama, gBaru);
    }
    return {
      ok: true,
      teks: '✨ Gender ' + kl.nama + ' berhasil diubah menjadi ' + (gBaru === 'cewek' ? '👧 Perempuan' : '👦 Laki-laki') + ' (kesempatan 1× selesai digunakan, wajah & genetika orang tua tetap terjaga).'
    };
  }

  function hapusKehamilanSekarang(S) {
    if (!S) return false;
    var ada = false;
    if (S.diri && S.diri.hamil) { S.diri.hamil = null; ada = true; }
    (S.keluarga || []).forEach(function (kl) {
      if (kl && kl.hamil) {
        kl.hamil = null;
        kl.cutiHamil = false;
        ada = true;
      }
    });
    if (Array.isArray(S.teman)) {
      var namaPas = (S.keluarga || []).filter(function (k) { return k && adalahPasangan(k); });
      S.teman.forEach(function (tm) {
        if (!tm || !tm.hamil) return;
        var cocokPas = namaPas.some(function (ps) {
          return (ps.temanId && ps.temanId === tm.id) || (ps.nama && tm.nama && ps.nama.toLowerCase() === tm.nama.toLowerCase());
        });
        if (cocokPas || tm.hamil.ayahId === 'pemain') {
          tm.hamil = null;
          tm.tuntutanHamil = null;
          ada = true;
        }
      });
    }
    return ada;
  }

  function infoKehamilan(S, pemilik) {
    if (!pemilik || !pemilik.hamil) return null;
    var h = pemilik.hamil;
    var hariIni = (S && S.hari) || 18500;
    var mulai = h.mulai || h.hari || hariIni;
    var lahir = h.lahir || h.lahirPada || (mulai + 270);
    var usiaHari = Math.max(1, hariIni - mulai);
    var minggu = Math.max(1, Math.min(40, Math.floor(usiaHari / 7) + 1));
    var sisaHari = Math.max(0, lahir - hariIni);
    var trimester = minggu <= 13 ? 1 : minggu <= 27 ? 2 : 3;
    var persen = Math.min(100, Math.round((usiaHari / 270) * 100));
    return { terdeteksi: !!(h.terdeteksi || usiaHari >= 14), minggu: minggu, trimester: trimester, sisaHari: sisaHari, persen: persen, lahirHari: lahir, pilihGender: h.pilihGender || null };
  }

  /* P290: Sistem Izin Per-Sesi (Single-Use, Punya Kehendak Sendiri, Alasan Pemain & Pertanyaan Balik Istri!) */
  var ALASAN_IZIN_PEMAIN = {
    orang_lain: [
      { id: 'kebutuhan', bobot: 12, label: 'Kamu sedang capek/hamil/jauh, aku butuh penyaluran resmi tanpa berbohong padamu' },
      { id: 'suasana', bobot: 8, label: 'Aku ingin jujur terbuka & tetap menjadikanmu prioritas utama di rumah' },
      { id: 'bantu_kenalan', bobot: 4, label: 'Dia lagi kesepian & kami dekat, aku izin sekali ini saja dengan jujur' },
      { id: 'iseng', bobot: -10, label: 'Cuma penasaran dan pengen coba-coba aja sih sebentar' }
    ],
    cewek: [
      { id: 'fantasi_bareng', bobot: 14, label: 'Aku ingin kita bertiga eksplorasi bareng biar gairah kita berdua makin menyala' },
      { id: 'hadiah_istri', bobot: 10, label: 'Biar kamu juga dimanjakan & kita merasakan hal baru bersama-sama' },
      { id: 'terbuka', bobot: 6, label: 'Lebih baik jujur menikmati bersama daripada punya rahasia di belakangmu' },
      { id: 'bosen', bobot: -14, label: 'Aku agak bosan kalau cuma berdua terus, butuh penyegaran' }
    ],
    cowok: [
      { id: 'puaskan_istri', bobot: 16, label: 'Aku ingin melihatmu benar-benar terpuaskan maksimal dengan sensasi berbeda' },
      { id: 'fantasi_suami', bobot: 10, label: 'Ini fantasi kita bersama, aku tetap mendampingimu dari awal sampai selesai' },
      { id: 'tamu_dekat', bobot: 4, label: 'Dia teman yang bisa dipercaya, aman & saling menghormati batas' },
      { id: 'asal', bobot: -12, label: 'Penasaran saja pengen lihat gimana reaksinya nanti' }
    ],
    tukarPasangan: [
      { id: 'kepercayaan', bobot: 14, label: 'Mereka pasangan baik & sudah menikah, kita lakukan terbuka dengan persetujuan 4 pihak' },
      { id: 'hangat_lagi', bobot: 10, label: 'Sebagai pengalaman dewasa bersama pasangan lain tanpa ada kebohongan' },
      { id: 'ikut_tren', bobot: -8, label: 'Teman yang ngajak duluan, gak enak kalau nolak ajakan mereka' }
    ]
  };

  function cekIzinSesiAktif(S, ps, jenis) {
    if (!ps || !ps.izinSesi || !ps.izinSesi.aktif) return null;
    var iz = ps.izinSesi;
    if ((S.hari || 0) - (iz.hari || 0) > 1) { ps.izinSesi = null; return null; } /* Hangus otomatis lewat 1 hari kalau tidak dipakai */
    if (!jenis || iz.jenis === jenis) return iz;
    if (jenis === 'orang_lain' && iz.jenis === 'cewek') return iz;
    return null;
  }

  function pakaiIzinSesi(S, ps, jenis) {
    var iz = cekIzinSesiAktif(S, ps, jenis);
    if (!iz) return null;
    ps.izinSesi = null; /* P290: HANYA BERLAKU 1× SESI! Langsung hangus saat dipakai */
    return iz;
  }

  function _kalimatTanyaIstri(S, ps, jenis, alasanTeks, targetNama) {
    var hariIni = S.hari || 0;
    var rwy = ps.riwayatIzin || [];
    var pernahSetuju = rwy.filter(function (x) { return x.setuju; });
    var terakhirSetuju = pernahSetuju[0] || null;
    var pernahTolak = rwy.filter(function (x) { return !x.setuju; })[0] || null;
    var jarakSetuju = terakhirSetuju ? (hariIni - terakhirSetuju.hari) : 999;
    var ih = infoKehamilan(S, ps);
    var namaTg = targetNama ? ('dengan ' + targetNama) : (jenis === 'cowok' ? 'mengajak pria lain' : jenis === 'tukarPasangan' ? 'tukar pasangan' : jenis === 'cewek' ? 'HB ramai-ramai' : 'dengan orang lain');

    var pembuka = [];
    if (jarakSetuju <= 3) {
      pembuka.push('"' + ps.nama + ' menatapmu heran: \'Baru ' + (jarakSetuju === 0 ? 'tadi' : jarakSetuju + ' hari lalu') + ' aku kasih kelonggaran, sekarang kamu minta lagi ' + namaTg + '? Memangnya kurang cukup ya bersamaku?\'');
    } else if (pernahTolak && (hariIni - pernahTolak.hari) <= 7) {
      pembuka.push('"' + ps.nama + ' menghela napas panjang mengingat permintaanmu tempo hari: \'Kamu masih membahas soal ' + namaTg + ' lagi... Sebenarnya apa sih yang ada di pikiranmu sekarang?\'');
    } else if (ih && ih.terdeteksi) {
      pembuka.push('"' + ps.nama + ' memegang perutnya (hamil ' + ih.minggu + ' minggu) lalu menatap matamu: \'Di kondisiku yang lagi hamil begini, kenapa kamu tiba-tiba minta izin ' + namaTg + '?\'');
    } else if ((ps.bahagia || 80) < 60) {
      pembuka.push('"' + ps.nama + ' mengerutkan kening sedikit dingin: \'Hubungan kita lagi kurang hangat belakangan ini, tapi kamu malah datang minta izin ' + namaTg + '. Kenapa harus begini?\'');
    } else {
      pembuka.push('"' + ps.nama + ' duduk menatapmu serius: \'Aku dengar alasanmu soal "' + alasanTeks + '". Tapi aku bukan boneka — jelaskan dulu, kenapa aku harus percaya & mengizinkanmu ' + namaTg + ' kali ini?\'');
    }
    return pembuka[0] + '"';
  }

  /* Tahap 1 Dialog: Pemain sampaikan alasan -> Istri mempertanyakan kembali ("kenapa?") */
  function bukaPertanyaanIzinHb(S, pasId, jenis, alasanIdOrTeks, targetNama) {
    var ps = (S.keluarga || []).filter(function (k) { return k.id === pasId && adalahPasangan(k); })[0] || pasanganAktif(S);
    if (!ps) return 'Pasangan tidak ditemukan.';
    if (cekIzinSesiAktif(S, ps, jenis)) {
      return { ok: true, sudahAdaIzin: true, teks: '✅ ' + ps.nama + ' sudah memberi izin untuk sesi ini (berlaku 1× saja).' };
    }
    var daftarAl = ALASAN_IZIN_PEMAIN[jenis] || ALASAN_IZIN_PEMAIN.orang_lain;
    var foundAl = daftarAl.filter(function (a) { return a.id === alasanIdOrTeks; })[0];
    var alasanTeks = foundAl ? foundAl.label : String(alasanIdOrTeks || '').trim();
    if (!alasanTeks || alasanTeks.length < 6) {
      return '💬 Sampaikan alasanmu dengan jelas dulu sebelum meminta izin ke ' + ps.nama + '!';
    }
    var bobotAl = foundAl ? foundAl.bobot : (alasanTeks.length >= 20 ? 10 : 4);
    var pertanyaan = _kalimatTanyaIstri(S, ps, jenis, alasanTeks, targetNama);
    return {
      ok: true,
      tahap: 'istri_bertanya',
      pasId: ps.id,
      pasNama: ps.nama,
      jenis: jenis,
      targetNama: targetNama || '',
      alasanTeks: alasanTeks,
      bobotAlasan: bobotAl,
      pertanyaanIstri: pertanyaan
    };
  }

  /* Tahap 2 Dialog: Setelah menjawab pertanyaan istri, istri memutuskan berdasar kehendak & alasannya sendiri! */
  function putuskanIzinHb(S, pasId, jenis, alasanTeks, bobotAlasan, sikapJawab, targetNama) {
    var ps = (S.keluarga || []).filter(function (k) { return k.id === pasId && adalahPasangan(k); })[0] || pasanganAktif(S);
    if (!ps) return 'Pasangan tidak ditemukan.';
    ps.riwayatIzin = ps.riwayatIzin || [];
    var hariIni = S.hari || 0;
    var bah = ps.bahagia == null ? 80 : ps.bahagia;
    var per = ps.perasaan == null ? 75 : ps.perasaan;
    var hbPs = ps.hb == null ? 55 : ps.hb;
    var skillPs = ps.hbSkill == null ? 55 : ps.hbSkill;
    var ih = infoKehamilan(S, ps);
    var nafkahOk = !!(S.rumahTangga && (S.rumahTangga.aktifSampai || -1) > hariIni) && (S.bulanTanpaNafkah || 0) === 0;

    /* Cek recency: kalau baru saja diizinkan hari ini / 1-3 hari terakhir -> kehendak menolak sangat kuat!
       Sebaliknya kalau sebelumnya ditolak & sekarang baik -> melunak! */
    var rwy = ps.riwayatIzin;
    var setujuAkh = rwy.filter(function (x) { return x.setuju; })[0] || null;
    var tolakAkh = rwy.filter(function (x) { return !x.setuju; })[0] || null;
    var jarakSetujuRwy = setujuAkh ? (hariIni - setujuAkh.hari) : 999;
    var jarakSetujuHr = ps.hariDiizinkanTerakhir != null ? (hariIni - ps.hariDiizinkanTerakhir) : 999;
    var jarakSetuju = Math.min(jarakSetujuRwy, jarakSetujuHr);
    var baruSajaDiizinkan = jarakSetuju <= 3;
    var tolakHariAkh = Math.max(tolakAkh ? tolakAkh.hari : -1, ps.hariDitolakTerakhir != null ? ps.hariDitolakTerakhir : -1);
    var setujuHariAkh = Math.max(setujuAkh ? setujuAkh.hari : -1, ps.hariDiizinkanTerakhir != null ? ps.hariDiizinkanTerakhir : -1);
    var pernahDitolakLaluBaik = !!(tolakHariAkh >= 0 && (hariIni - tolakHariAkh) >= 1 && (setujuHariAkh < 0 || tolakHariAkh > setujuHariAkh));

    var bonusSikap = sikapJawab === 'jujur_prioritas' ? 12 : sikapJawab === 'rayu_kencan' ? 10 : sikapJawab === 'janji_nafkah' ? 14 : 4;
    if (/bosen|asal|iseng|ikut_tren/i.test(alasanTeks)) bonusSikap -= 16;

    /* P290 + Pornstar: Istri yg berprofesi pornstar selalu mengizinkan suaminya HB dengan siapa pun asal izin */
    if (isIstriPornstar(ps)) {
      var ketPsIz = 'karena profesiku terbuka di dunia studio dewasa, asal kamu jujur izin begini aku izinkan penuh untuk sesi ini!';
      var teksPsIz = '💞 ' + ps.nama + ' Mengizinkan: "' + ketPsIz + '"';
      ps.izinSesi = {
        id: 'iz_' + hariIni + '_' + Math.floor(Math.random() * 9999),
        aktif: true, jenis: jenis, targetNama: targetNama || '',
        alasanPemain: alasanTeks, alasanIstri: teksPsIz, hari: hariIni
      };
      ps.hariDiizinkanTerakhir = hariIni;
      ps.riwayatIzin.unshift({ hari: hariIni, jenis: jenis, target: targetNama || '', alasanPemain: alasanTeks, setuju: true, catatan: ketPsIz });
      if (ps.riwayatIzin.length > 15) ps.riwayatIzin.pop();
      return { ok: true, setuju: true, izin: ps.izinSesi, teks: teksPsIz };
    }

    /* Hitung probabilitas murni kehendak istri (TIDAK pernah 100% pasti ya & TIDAK pernah 100% pasti tidak kecuali syarat keras!) */
    var peluang = 0.42;
    peluang += ((bah - 65) * 0.005) + ((per - 65) * 0.005) + ((skillPs - 50) * 0.003);
    peluang += ((bobotAlasan || 0) + bonusSikap) * 0.008;
    if (nafkahOk) peluang += 0.06;
    if (hbPs >= 80 && (jenis === 'cowok' || jenis === 'cewek' || jenis === 'tukarPasangan')) peluang += 0.08;
    if (ih && ih.terdeteksi && jenis === 'orang_lain' && /hamil|capek|kebutuhan/i.test(alasanTeks)) peluang += 0.07;
    if (ps.sakit || (ih && ih.terdeteksi && ih.trimester === 3 && jenis !== 'orang_lain')) peluang -= 0.18;
    if (pernahDitolakLaluBaik && bah >= 68) peluang += 0.24;

    /* Aturan kunci user: "misal kali ini diizinkan, kalo hb lagi, dia tidak akan terima. begitupula sebaliknya." */
    if (jarakSetuju === 0) peluang = 0.05;
    else if (baruSajaDiizinkan) peluang -= 0.48;
    if (bah < 45 || per < 45) peluang -= 0.30;

    peluang = Math.max(0.04, Math.min(0.88, peluang));
    var setuju = Math.random() < peluang;

    /* Susun alasan otentik sang istri berdasar kondisi riil & riwayatnya (bukan kalimat template statis!) */
    var faktorAlasan = [];
    if (setuju) {
      if (pernahDitolakLaluBaik) faktorAlasan.push('kemarin sempat kutolak, tapi melihat sikapmu belakangan ini aku luluh dan mau coba percaya sekali ini');
      else if (ih && ih.terdeteksi) faktorAlasan.push('aku tahu lagi hamil ' + ih.minggu + ' minggu & tidak selalu bisa mengimbangimu');
      else if (nafkahOk) faktorAlasan.push('kamu bertanggung jawab ke keluarga dan mau jujur bicara baik-baik dulu');
      else faktorAlasan.push('aku menghargai kejujuran alasanmu ("' + alasanTeks.slice(0, 48) + '")');

      if (jenis === 'cowok') faktorAlasan.push('dan jujur aku juga penasaran tapi dengan syarat kamu tetap di sisiku selama sesi ini');
      else if (jenis === 'tukarPasangan') faktorAlasan.push('asal batas aman tetap dijaga dan tidak ada perasaan ke pasangan mereka');
      else faktorAlasan.push('tapi ingat, izin ini HANYA untuk satu kali sesi ini saja, jangan minta seenaknya lagi nanti');

      var teksSetuju = '💞 ' + ps.nama + ' Mengizinkan (Hanya 1× Sesi Ini): "' + faktorAlasan.join(', ') + '."';
      ps.izinSesi = {
        id: 'iz_' + hariIni + '_' + Math.floor(Math.random() * 9999),
        aktif: true,
        jenis: jenis,
        targetNama: targetNama || '',
        alasanPemain: alasanTeks,
        alasanIstri: teksSetuju,
        hari: hariIni
      };
      ps.hariDiizinkanTerakhir = hariIni;
      ps.riwayatIzin.unshift({ hari: hariIni, jenis: jenis, target: targetNama || '', alasanPemain: alasanTeks, setuju: true, catatan: faktorAlasan[0] });
      if (ps.riwayatIzin.length > 15) ps.riwayatIzin.pop();
      return { ok: true, setuju: true, izin: ps.izinSesi, teks: teksSetuju };
    }

    /* Ditolak istri — bangun alasan penolakan yang realistis sesuai situasi! */
    if (baruSajaDiizinkan) {
      faktorAlasan.push('baru ' + (jarakSetuju === 0 ? 'hari ini' : jarakSetuju + ' hari lalu') + ' aku kasih izin! Aku bukan orang yang mau terus-menerus berbagi begitu');
    } else if (bah < 60 || per < 60) {
      faktorAlasan.push('perasaanku saja belum nyaman (' + Math.round(bah) + '% bahagia), masa kamu malah mikirin yang begini');
    } else if (!nafkahOk) {
      faktorAlasan.push('urusan nafkah & perhatian di rumah saja masih keteteran, aku belum bisa rela');
    } else if (/bosen|asal|iseng/i.test(alasanTeks)) {
      faktorAlasan.push('alasanmu terdengar cuma main-main & egois ("' + alasanTeks.slice(0, 40) + '"), hatiku tidak sreg');
    } else {
      faktorAlasan.push('hari ini aku benar-benar lagi ingin menjaga kehormatan & hatiku sendiri, perasaanku bilang tidak');
    }
    var teksTolak = '🙅 ' + ps.nama + ' TIDAK Mengizinkan: "' + faktorAlasan.join('. ') + '."';
    ps.izinSesi = null;
    ps.hariDitolakTerakhir = hariIni;
    ps.bahagia = Math.max(20, bah - (baruSajaDiizinkan ? 10 : 4));
    ps.riwayatIzin.unshift({ hari: hariIni, jenis: jenis, target: targetNama || '', alasanPemain: alasanTeks, setuju: false, catatan: faktorAlasan[0] });
    if (ps.riwayatIzin.length > 15) ps.riwayatIzin.pop();
    return { ok: true, setuju: false, teks: teksTolak };
  }

  function mintaIzinHbGrup(S, pasId, jenis, alasanPemain, sikapJawab, targetNama) {
    var r = putuskanIzinHb(S, pasId, jenis, alasanPemain || 'Aku ingin jujur & tetap memprioritaskanmu', 10, sikapJawab || 'jujur_prioritas', targetNama || '');
    return r;
  }

  var PH_DUNIA_ISTRI = [
    { id: 'ph_id', nama: 'Studio Nusantara Dewasa', negaraId: 'id', negaraNama: 'Indonesia', kota: 'Jakarta', bendera: '🇮🇩', luar: false, tiketPP: 0, biayaHari: 0, jamTerbang: 0, transit: 'Domestik', honorMin: 1100000, honorMax: 2200000, gajiBlnMin: 10000000, gajiBlnMax: 15000000, negaraFilter: 'Indonesia' },
    { id: 'ph_sg', nama: 'Orchard Velvet PH', negaraId: 'sg', negaraNama: 'Singapura', kota: 'Orchard Road', bendera: '🇸🇬', luar: true, tiketPP: 2800000, biayaHari: 2100000, jamTerbang: 3, transit: 'Langsung Jakarta → Changi (±3 jam + imigrasi)', honorMin: 2400000, honorMax: 4200000, gajiBlnMin: 22000000, gajiBlnMax: 34000000, negaraFilter: 'Singapura' },
    { id: 'ph_th', nama: 'Bangkok Siam Studio', negaraId: 'th', negaraNama: 'Thailand', kota: 'Bangkok', bendera: '🇹🇭', luar: true, tiketPP: 3800000, biayaHari: 900000, jamTerbang: 4.5, transit: 'Langsung Jakarta → Bangkok Suvarnabhumi (±4,5 jam)', honorMin: 1800000, honorMax: 3200000, gajiBlnMin: 16000000, gajiBlnMax: 24000000, negaraFilter: 'Thailand' },
    { id: 'ph_ph', nama: 'Manila Pearl Adult PH', negaraId: 'ph', negaraNama: 'Filipina', kota: 'Manila (Makati)', bendera: '🇵🇭', luar: true, tiketPP: 4800000, biayaHari: 950000, jamTerbang: 5, transit: 'Langsung Jakarta → Manila NAIA (±5 jam)', honorMin: 1700000, honorMax: 3000000, gajiBlnMin: 15000000, gajiBlnMax: 22000000, negaraFilter: 'Filipina' },
    { id: 'ph_tw', nama: 'Taipei Neon Studio', negaraId: 'tw', negaraNama: 'Taiwan', kota: 'Taipei', bendera: '🇹🇼', luar: true, tiketPP: 7800000, biayaHari: 1600000, jamTerbang: 6.5, transit: 'Langsung Jakarta → Taipei Taoyuan (±6,5 jam)', honorMin: 3000000, honorMax: 5000000, gajiBlnMin: 28000000, gajiBlnMax: 42000000, negaraFilter: 'Taiwan' },
    { id: 'ph_kr', nama: 'Seoul Hanbit Studio', negaraId: 'kr', negaraNama: 'Korea Selatan', kota: 'Seoul (Gangnam)', bendera: '🇰🇷', luar: true, tiketPP: 10500000, biayaHari: 2100000, jamTerbang: 8, transit: 'Langsung Jakarta → Seoul Incheon (±8 jam)', honorMin: 3500000, honorMax: 6200000, gajiBlnMin: 35000000, gajiBlnMax: 50000000, negaraFilter: 'Korea' },
    { id: 'ph_jp', nama: 'Tokyo Sakura AV Studio', negaraId: 'jp', negaraNama: 'Jepang', kota: 'Tokyo (Shibuya)', bendera: '🇯🇵', luar: true, tiketPP: 12800000, biayaHari: 2400000, jamTerbang: 8.5, transit: 'Langsung Jakarta → Tokyo Haneda/Narita (±8,5 jam)', honorMin: 4200000, honorMax: 7800000, gajiBlnMin: 44000000, gajiBlnMax: 66000000, negaraFilter: 'Jepang' },
    { id: 'ph_au', nama: 'Sydney Harbour Studio', negaraId: 'au', negaraNama: 'Australia', kota: 'Sydney', bendera: '🇦🇺', luar: true, tiketPP: 13500000, biayaHari: 2600000, jamTerbang: 8, transit: 'Langsung Jakarta → Sydney Kingsford (±8 jam)', honorMin: 3800000, honorMax: 6800000, gajiBlnMin: 38000000, gajiBlnMax: 54000000, negaraFilter: 'Australia' },
    { id: 'ph_ae', nama: 'Dubai Oasis Studio', negaraId: 'ae', negaraNama: 'Uni Emirat Arab', kota: 'Dubai Marina', bendera: '🇦🇪', luar: true, tiketPP: 14800000, biayaHari: 3200000, jamTerbang: 9.5, transit: 'Langsung Jakarta → Dubai DXB (±9,5 jam)', honorMin: 4600000, honorMax: 8800000, gajiBlnMin: 48000000, gajiBlnMax: 72000000, negaraFilter: 'Dubai' },
    { id: 'ph_tr', nama: 'Istanbul Bosphorus PH', negaraId: 'tr', negaraNama: 'Turki', kota: 'Istanbul', bendera: '🇹🇷', luar: true, tiketPP: 16800000, biayaHari: 1750000, jamTerbang: 13, transit: 'Langsung Jakarta → Istanbul IST (±13 jam)', honorMin: 2800000, honorMax: 4800000, gajiBlnMin: 26000000, gajiBlnMax: 38000000, negaraFilter: 'Turki' },
    { id: 'ph_ru', nama: 'Moscow Velvet PH', negaraId: 'ru', negaraNama: 'Rusia', kota: 'Moskow', bendera: '🇷🇺', luar: true, tiketPP: 19800000, biayaHari: 1900000, jamTerbang: 20, transit: '1× Transit Dubai/Istanbul → Moskow (±20 jam)', honorMin: 3200000, honorMax: 5800000, gajiBlnMin: 32000000, gajiBlnMax: 48000000, negaraFilter: 'Rusia' },
    { id: 'ph_hu', nama: 'Budapest Danube Studio', negaraId: 'hu', negaraNama: 'Hungaria', kota: 'Budapest', bendera: '🇭🇺', luar: true, tiketPP: 21200000, biayaHari: 1950000, jamTerbang: 21, transit: '1× Transit Doha/Istanbul → Budapest (±21 jam)', honorMin: 3600000, honorMax: 6400000, gajiBlnMin: 38000000, gajiBlnMax: 54000000, negaraFilter: 'Hungaria' },
    { id: 'ph_cz', nama: 'Prague Gold Cinema', negaraId: 'cz', negaraNama: 'Ceko', kota: 'Praha', bendera: '🇨🇿', luar: true, tiketPP: 21800000, biayaHari: 2100000, jamTerbang: 22, transit: '1× Transit Doha/Dubai → Praha (±22 jam)', honorMin: 4000000, honorMax: 7200000, gajiBlnMin: 42000000, gajiBlnMax: 62000000, negaraFilter: 'Ceko' },
    { id: 'ph_it', nama: 'Milan Moda Adult PH', negaraId: 'it', negaraNama: 'Italia', kota: 'Milan', bendera: '🇮🇹', luar: true, tiketPP: 23200000, biayaHari: 2700000, jamTerbang: 20, transit: '1× Transit Doha/Dubai → Milan (±20 jam)', honorMin: 4400000, honorMax: 7800000, gajiBlnMin: 46000000, gajiBlnMax: 66000000, negaraFilter: 'Italia' },
    { id: 'ph_de', nama: 'Berlin Noir Production', negaraId: 'de', negaraNama: 'Jerman', kota: 'Berlin', bendera: '🇩🇪', luar: true, tiketPP: 23800000, biayaHari: 2900000, jamTerbang: 21, transit: '1× Transit Singapura/Doha → Berlin (±21 jam)', honorMin: 4800000, honorMax: 8400000, gajiBlnMin: 50000000, gajiBlnMax: 72000000, negaraFilter: 'Jerman' },
    { id: 'ph_es', nama: 'Barcelona Sol Studio', negaraId: 'es', negaraNama: 'Spanyol', kota: 'Barcelona', bendera: '🇪🇸', luar: true, tiketPP: 24200000, biayaHari: 2600000, jamTerbang: 22, transit: '1× Transit Doha → Barcelona (±22 jam)', honorMin: 4300000, honorMax: 7500000, gajiBlnMin: 45000000, gajiBlnMax: 64000000, negaraFilter: 'Spanyol' },
    { id: 'ph_nl', nama: 'Amsterdam Redlight PH', negaraId: 'nl', negaraNama: 'Belanda', kota: 'Amsterdam', bendera: '🇳🇱', luar: true, tiketPP: 24500000, biayaHari: 3100000, jamTerbang: 18, transit: '1× Transit Kuala Lumpur/Doha → Amsterdam (±18 jam)', honorMin: 5000000, honorMax: 8600000, gajiBlnMin: 52000000, gajiBlnMax: 74000000, negaraFilter: 'Belanda' },
    { id: 'ph_za', nama: 'Cape Town Sunset PH', negaraId: 'za', negaraNama: 'Afrika Selatan', kota: 'Cape Town', bendera: '🇿🇦', luar: true, tiketPP: 24500000, biayaHari: 1900000, jamTerbang: 19, transit: '1× Transit Singapura/Doha → Cape Town (±19 jam)', honorMin: 3100000, honorMax: 5500000, gajiBlnMin: 28000000, gajiBlnMax: 42000000, negaraFilter: 'Afrika' },
    { id: 'ph_fr', nama: 'Paris Lumiere Cinema', negaraId: 'fr', negaraNama: 'Prancis', kota: 'Paris', bendera: '🇫🇷', luar: true, tiketPP: 25400000, biayaHari: 3500000, jamTerbang: 20, transit: '1× Transit Doha/Singapura → Paris CDG (±20 jam)', honorMin: 5400000, honorMax: 9200000, gajiBlnMin: 56000000, gajiBlnMax: 80000000, negaraFilter: 'Prancis' },
    { id: 'ph_gb', nama: 'London Crown Studio', negaraId: 'gb', negaraNama: 'Inggris', kota: 'London (Soho)', bendera: '🇬🇧', luar: true, tiketPP: 26500000, biayaHari: 3800000, jamTerbang: 21, transit: '1× Transit Dubai/Singapura → London LHR (±21 jam)', honorMin: 5600000, honorMax: 9500000, gajiBlnMin: 58000000, gajiBlnMax: 82000000, negaraFilter: 'Inggris' },
    { id: 'ph_ca', nama: 'Toronto Maple Adult PH', negaraId: 'ca', negaraNama: 'Kanada', kota: 'Toronto', bendera: '🇨🇦', luar: true, tiketPP: 29500000, biayaHari: 3300000, jamTerbang: 30, transit: '1–2× Transit Tokyo/London → Toronto (±30 jam)', honorMin: 5800000, honorMax: 10000000, gajiBlnMin: 60000000, gajiBlnMax: 86000000, negaraFilter: 'Kanada' },
    { id: 'ph_us', nama: 'LA Vivid Studio', negaraId: 'us', negaraNama: 'Amerika Serikat', kota: 'Los Angeles', bendera: '🇺🇸', luar: true, tiketPP: 31800000, biayaHari: 3900000, jamTerbang: 38, transit: '2× Transit Singapura & Tokyo/Incheon → Los Angeles (±38 jam)', honorMin: 6500000, honorMax: 12000000, gajiBlnMin: 70000000, gajiBlnMax: 105000000, negaraFilter: 'Amerika' },
    { id: 'ph_br', nama: 'Rio Carnaval Studio', negaraId: 'br', negaraNama: 'Brasil', kota: 'Rio de Janeiro', bendera: '🇧🇷', luar: true, tiketPP: 33200000, biayaHari: 2000000, jamTerbang: 44, transit: '2× Transit Dubai & São Paulo → Rio de Janeiro (±44 jam)', honorMin: 3800000, honorMax: 6600000, gajiBlnMin: 36000000, gajiBlnMax: 54000000, negaraFilter: 'Brasil' },
    { id: 'ph_co', nama: 'Medellin Latina PH', negaraId: 'co', negaraNama: 'Kolombia', kota: 'Medellin', bendera: '🇨🇴', luar: true, tiketPP: 34800000, biayaHari: 1750000, jamTerbang: 46, transit: '2× Transit Istanbul & Bogotá → Medellin (±46 jam)', honorMin: 3400000, honorMax: 6000000, gajiBlnMin: 32000000, gajiBlnMax: 48000000, negaraFilter: 'Kolombia' }
  ];
  var AKTOR_PH_LUAR = {
    id: ['Raka Pratama', 'Dimas Anggara', 'Bima Putra', 'Arif Wijaya', 'Reza Mahendra', 'Bayu Kusuma'],
    sg: ['Brandon Tan', 'Jason Lim', 'Ryan Koh', 'Marcus Ng', 'Kenrick Yeo'],
    th: ['Somchai Chai', 'Narin Kanya', 'Preecha Watt', 'Kittisak Chaiyaphum', 'Tawan Srisai'],
    ph: ['Marco Reyes', 'Carlo Mendoza', 'Rafael Santos', 'Luis Bautista'],
    tw: ['Kevin Chen', 'Dylan Lin', 'Ethan Wu', 'Victor Hsu'],
    kr: ['Min-ho Lee', 'Joon-ki Park', 'Seo-jun Kang', 'Hyun-woo Choi', 'Tae-yang Kim'],
    jp: ['Kenji Takahashi', 'Haruto Sato', 'Daiki Tanaka', 'Ryo Nakamura', 'Kaito Yamamoto', 'Takumi Suzuki'],
    ae: ['Tariq Al-Mansoor', 'Zayd Karim', 'Rami Haddad', 'Fares Nabil'],
    tr: ['Emre Kaya', 'Kerem Demir', 'Arda Yilmaz', 'Caner Aydin'],
    ru: ['Alexei Volkov', 'Dmitri Ivanov', 'Sergei Petrov', 'Nikolai Sokolov'],
    cz: ['Lukas Novak', 'Tomas Svoboda', 'Jakub Dvorak', 'Martin Prochazka'],
    hu: ['Gabor Kovacs', 'Bence Nagy', 'Zoltan Szabo', 'Adam Toth'],
    de: ['Max Weber', 'Lukas Becker', 'Felix Hoffman', 'Julian Richter'],
    nl: ['Bram De Vries', 'Daan Bakker', 'Sander Jansen', 'Thijs Visser'],
    fr: ['Pierre Moreau', 'Julien Laurent', 'Antoine Dubois', 'Lucas Lefevre'],
    es: ['Mateo Garcia', 'Diego Navarro', 'Carlos Ruiz', 'Pablo Torres'],
    it: ['Marco Rossi', 'Lorenzo Conti', 'Matteo Ricci', 'Luca Romano'],
    gb: ['Oliver Bennett', 'Harry Fletcher', 'Liam Sterling', 'Arthur Shaw', 'Jack Turner'],
    au: ['Lachlan Reid', 'Cooper Evans', 'Mitchell Hunt', 'Blake Taylor'],
    ca: ['Noah Tremblay', 'Owen Gagnon', 'Connor Roy', 'Hunter Scott'],
    us: ['Johnny Sins', 'Manuel Ferrara', 'Keiran Lee', 'Mick Blue', 'Jordi El Nino', 'Lucas Frost', 'Tyler Nixon'],
    br: ['Rafael Silva', 'Thiago Santos', 'Bruno Costa', 'Gabriel Almeida'],
    co: ['Mateo Morales', 'Santiago Castro', 'Andres Vargas', 'Juan Rojas'],
    za: ['Liam Van Dijk', 'Thabo Mokoena', 'Kieran Botha', 'Dylan Nkosi']
  };
  var AKTRIS_PH_LUAR = {
    id: ['Siskaeee', 'Vina Garut', 'Nadia Putri', 'Bella Kirana', 'Citra Dewi'],
    sg: ['Evelyn Tan', 'Chloe Lim', 'Mei Ling', 'Sienna Koh'],
    th: ['Ploy Nattaya', 'May Suthida', 'Kanya Pim', 'Mint Natthida'],
    ph: ['Alona Flores', 'Bea Dela Cruz', 'Katrina Ramos', 'Camille Navarro'],
    tw: ['Vivian Chang', 'Ariel Lin', 'Claire Huang', 'Ruby Tsai'],
    kr: ['Ji-yeon Park', 'Soo-jin Han', 'Yuna Choi', 'Min-seo Kang'],
    jp: ['Yua Mikami', 'Eimi Fukada', 'Aoi Sora', 'Saika Kawakita', 'Minami Aizawa'],
    ae: ['Layla Al-Zahra', 'Nadia Mansour', 'Yasmin Farid', 'Soraya Aziz'],
    tr: ['Elif Yilmaz', 'Selin Demir', 'Defne Kaya', 'Melis Sahin'],
    ru: ['Anastasia Orlova', 'Katerina Smirnova', 'Olga Morozova', 'Daria Ivanova'],
    cz: ['Tereza Novakova', 'Karolina Horakova', 'Klara Kralova', 'Veronika Svobodova'],
    hu: ['Reka Varga', 'Petra Molnar', 'Nora Kiss', 'Dora Farkas'],
    de: ['Lena Meyer', 'Hannah Schultz', 'Mia Wagner', 'Sophie Fischer'],
    nl: ['Lotte Bakker', 'Eva Jansen', 'Emma De Groot', 'Julia Smit'],
    fr: ['Amelie Laurent', 'Chloé Moreau', 'Camille Girard', 'Manon Roux'],
    es: ['Lucia Fernandez', 'Valentina Lopez', 'Sofia Martinez', 'Carmen Sanchez'],
    it: ['Giulia Bianchi', 'Valentina Nappi', 'Elena Rossi', 'Chiara Esposito'],
    gb: ['Sophie Anderson', 'Rebecca More', 'Ella Hughes', 'Amberleigh West'],
    au: ['Chloe Fraser', 'Savannah Bond', 'Ruby White', 'Mackenzie Mitchell'],
    ca: ['Shyla Jennings', 'Natalie Brooks', 'Aubrey Sinclair', 'Claire Tremblay'],
    us: ['Eva Elfie', 'Mia Malkova', 'Lana Rhoades', 'Abella Danger', 'Angela White'],
    br: ['Camila Oliveira', 'Juliana Lima', 'Bruna Souza', 'Larissa Ferreira'],
    co: ['Esperanza Gomez', 'Valentina Torres', 'Sofia Morales', 'Catalina Cruz'],
    za: ['Zanele Dlamini', 'Tayla Botha', 'Nadia Naidoo', 'Megan Pretorius']
  };

  function isIstriPornstar(kl) {
    if (!kl) return false;
    return !!((kl.kontrakKerja && (kl.kontrakKerja.jenis === 'pornstar' || /pornstar/i.test(String(kl.kontrakKerja.id || '') + ' ' + String(kl.kontrakKerja.nama || '')))) ||
      (kl.kerja && /pornstar/i.test(String(kl.kerja.id || '') + ' ' + String(kl.kerja.nama || ''))) ||
      kl.phLuar);
  }

  function cariPhDunia(phId) {
    return PH_DUNIA_ISTRI.filter(function (x) { return x.id === phId; })[0] || PH_DUNIA_ISTRI[0];
  }

  function siapkanKeuanganIstri(kl, S) {
    if (!kl) return { dompet: 0, tabungan: 0, totalPendapatan: 0, totalMasuk: 0, totalBelanja: 0, totalKeluar: 0, log: [] };
    if (typeof kl.dompet !== 'number') kl.dompet = 0;
    if (typeof kl.tabungan !== 'number') kl.tabungan = 0;
    if (!kl.keuangan) {
      var gajiRef = (kl.kontrakKerja && kl.kontrakKerja.gajiBln) || (kl.kerja && kl.kerja.gaji) || 0;
      if (kl.dompet === 0 && kl.tabungan === 0) {
        kl.dompet = gajiRef > 0 ? Math.round(gajiRef * 0.15) : 350000;
        kl.tabungan = gajiRef > 0 ? Math.round(gajiRef * 0.45) : 500000;
      }
      var initTot = kl.dompet + kl.tabungan;
      kl.keuangan = {
        _disatukan: true,
        dompet: kl.dompet, tabungan: kl.tabungan,
        totalPendapatan: initTot, totalMasuk: initTot, totalBelanja: 0, totalKeluar: 0,
        log: initTot > 0 ? [{ hari: (S && S.hari) || 0, ket: 'Saldo awal gabungan', jumlah: initTot, jml: initTot, tipe: 'masuk', masuk: true }] : []
      };
    } else if (!kl.keuangan._disatukan) {
      /* Migrasikan save lama: satukan saldo penghasilan (kl.keuangan) dengan dompet & tabungan nafkah (kl) */
      kl.dompet += Math.max(0, kl.keuangan.dompet || 0);
      kl.tabungan += Math.max(0, kl.keuangan.tabungan || 0);
      kl.keuangan._disatukan = true;
    }
    kl.keuangan.dompet = kl.dompet;
    kl.keuangan.tabungan = kl.tabungan;
    if (kl.keuangan.totalMasuk == null) kl.keuangan.totalMasuk = kl.keuangan.totalPendapatan || (kl.dompet + kl.tabungan);
    if (kl.keuangan.totalKeluar == null) kl.keuangan.totalKeluar = kl.keuangan.totalBelanja || 0;
    if (!Array.isArray(kl.keuangan.log)) kl.keuangan.log = [];
    return kl.keuangan;
  }

  function tambahUangIstri(kl, jml, ket, S) {
    if (!kl || !(jml > 0)) return;
    var ku = siapkanKeuanganIstri(kl, S);
    var keDomp = Math.round(jml * 0.30);
    var keTab = jml - keDomp;
    kl.dompet = (kl.dompet || 0) + keDomp;
    kl.tabungan = (kl.tabungan || 0) + keTab;
    ku.dompet = kl.dompet;
    ku.tabungan = kl.tabungan;
    ku.totalPendapatan = (ku.totalPendapatan || 0) + jml;
    ku.totalMasuk = (ku.totalMasuk || 0) + jml;
    ku.log.unshift({ hari: (S && S.hari) || 0, ket: ket || 'Pendapatan', jumlah: jml, jml: jml, tipe: 'masuk', masuk: true });
    if (ku.log.length > 15) ku.log.length = 15;
  }

  function pakaiUangIstri(kl, jml, ket, S) {
    var ku = siapkanKeuanganIstri(kl, S);
    if ((kl.dompet || 0) < jml && (kl.tabungan || 0) > 0) {
      var tarik = Math.min(kl.tabungan, Math.max(jml - (kl.dompet || 0), 500000));
      kl.tabungan -= tarik;
      kl.dompet = (kl.dompet || 0) + tarik;
    }
    if ((kl.dompet || 0) < jml) {
      ku.dompet = kl.dompet; ku.tabungan = kl.tabungan;
      return false;
    }
    kl.dompet -= jml;
    ku.dompet = kl.dompet;
    ku.tabungan = kl.tabungan;
    ku.totalBelanja = (ku.totalBelanja || 0) + jml;
    ku.totalKeluar = (ku.totalKeluar || 0) + jml;
    ku.log.unshift({ hari: (S && S.hari) || 0, ket: ket || 'Belanja pribadi', jumlah: jml, jml: -jml, tipe: 'keluar', masuk: false });
    if (ku.log.length > 15) ku.log.length = 15;
    return true;
  }

  function suamiPornstarCitra(S) {
    if (!S) return 0;
    var adaPs = (S.keluarga || []).some(function (k) { return adalahPasangan(k) && isIstriPornstar(k); });
    var base = adaPs ? 18 : 0;
    return Math.min(100, Math.max(base, Math.round(S.citraPornstar || 0)));
  }

  var KARIR_USUL_ISTRI = [
    { id: 'pornstar_kontrak', nama: 'Artis Kontrak Studio Dewasa (Pornstar)', jenis: 'pornstar', gajiBln: 12000000, durasiHari: 180, dendaPutus: 25000000, ket: 'Kontrak resmi 6 bulan · Gaji baru Rp10–15jt/bln (persaingan aktris ketat) · Denda putus Rp25jt' },
    { id: 'model_kontrak', nama: 'Model Brand Eksklusif (Kontrak)', jenis: 'model', gajiBln: 14500000, durasiHari: 180, dendaPutus: 20000000, ket: 'Kontrak 6 bulan · Gaji Rp14,5jt/bln · Denda putus kontrak Rp20jt.' },
    { id: 'desainer_kontrak', nama: 'Senior Desainer Agency (Kontrak)', jenis: 'kantor', gajiBln: 11500000, durasiHari: 180, dendaPutus: 15000000, ket: 'Kontrak 6 bulan · Gaji Rp11,5jt/bln · Denda putus kontrak Rp15jt.' }
  ];

  function ajukanUsulKerjaIstri(S, pasId, idKarir) {
    var ps = (S.keluarga || []).filter(function (k) { return k.id === pasId && adalahPasangan(k); })[0];
    if (!ps) return 'Pasangan tidak ditemukan.';
    if (ps.kontrakKerja && (S.hari || 0) < ps.kontrakKerja.selesaiHari) return ps.nama + ' masih terikat kontrak ' + ps.kontrakKerja.nama + '.';
    var basePil = idKarir ? KARIR_USUL_ISTRI.filter(function (x) { return x.id === idKarir; })[0] : KARIR_USUL_ISTRI[Math.floor(Math.random() * KARIR_USUL_ISTRI.length)];
    if (!basePil) return 'Pilihan karir tidak ditemukan.';
    var pil = Object.assign({}, basePil, { hariUsul: S.hari || 0 });
    if (pil.jenis === 'pornstar') {
      var cantikPs = skorKecantikanIstri(S, ps);
      if (cantikPs < 58 && Math.random() < 0.78) {
        return '💄 Audisi PH Ditolak! Persaingan menjadi pornstar sangat ketat & kecantikan wajah jadi nilai jual utama (Skor pesona ' + ps.nama + ': ' + cantikPs + '/100, minimal 58). Tunggu dia merawat diri & skincare dulu.';
      }
      pil.gajiBln = 10000000 + Math.floor(Math.random() * 6) * 1000000; /* 10-15 jt/bln untuk kontrak baru */
      pil.ket = 'Kontrak resmi 6 bulan · Gaji baru ' + rp(pil.gajiBln) + '/bln (persaingan aktris ketat, pesona ' + cantikPs + '/100) · Denda putus Rp25jt';
    }
    ps.usulKerja = pil;
    return { ok: true, teks: '💼 ' + ps.nama + ' menyampaikan keinginannya untuk mengambil pekerjaan: ' + pil.nama + ' (' + pil.ket + '). Putuskan izinnya di menu Keluarga!' };
  }

  function responUsulKerjaIstri(S, pasId, setuju) {
    var ps = (S.keluarga || []).filter(function (k) { return k.id === pasId && adalahPasangan(k); })[0];
    if (!ps || !ps.usulKerja) return 'Tidak ada usulan pekerjaan yang menunggu izin.';
    var u = ps.usulKerja;
    ps.usulKerja = null;
    if (!setuju) {
      ps.bahagia = Math.max(25, (ps.bahagia || 80) - 6);
      return { ok: true, teks: '🙅 Kamu menolak izin ' + ps.nama + ' untuk bekerja sebagai ' + u.nama + '. Dia menghormati keputusanmu meski sedikit kecewa.' };
    }
    ps.kontrakKerja = {
      id: u.id, nama: u.nama, jenis: u.jenis, gajiBln: u.gajiBln,
      mulaiHari: S.hari || 0, selesaiHari: (S.hari || 0) + (u.durasiHari || 180),
      dendaPutus: u.dendaPutus || 25000000
    };
    ps.kerja = { id: u.id, nama: u.nama, gaji: u.gajiBln, mulai: S.hari || 0, kontrak: true };
    ps.bahagia = Math.min(100, (ps.bahagia || 80) + 14);
    siapkanKeuanganIstri(ps, S);
    if (u.jenis === 'pornstar') {
      ps.hbSkill = Math.min(100, (ps.hbSkill || 55) + 20);
      ps.cutiHamil = false;
      ps.phAktif = ps.phAktif || { id: 'ph_id', nama: 'Studio Nusantara Dewasa', negaraId: 'id', negaraNama: 'Indonesia', bendera: '🇮🇩' };
      siapkanRankingPornstar(ps, S);
      siapkanKatalogVideoIstri(ps, S);
      var nowM0 = (S.hari || 0) * 1440 + Math.floor(S.menit || 0);
      ps._syutingBerikutMenit = nowM0 + 90;
      S.citraPornstar = Math.min(100, Math.max(20, (S.citraPornstar || 0) + 18));
      return { ok: true, teks: '📝 Izin diberikan! ' + ps.nama + ' resmi kontrak ' + u.nama + ' (Gaji ' + rp(u.gajiBln) + '/bln · Rank Dunia #' + (ps.pornstarRank || 7500).toLocaleString('id-ID') + '). Tiap mau syuting, dia akan pamit minta izinmu dulu!' };
    }
    return { ok: true, teks: '📝 Izin diberikan! ' + ps.nama + ' resmi menandatangani kontrak ' + u.nama + ' (Gaji ' + rp(u.gajiBln) + '/bln selama ' + Math.round((u.durasiHari || 180) / 30) + ' bulan · Denda putus kontrak ' + rp(u.dendaPutus) + ').' };
  }

  function putusKontrakKerjaIstri(S, pasId) {
    var ps = (S.keluarga || []).filter(function (k) { return k.id === pasId && adalahPasangan(k); })[0];
    if (!ps || (!ps.kontrakKerja && !ps.phLuar && !ps.phAktif)) return 'Tidak ada kontrak kerja aktif.';
    var kt = ps.kontrakKerja || { nama: 'Kontrak Studio', selesaiHari: 0, dendaPutus: 0 };
    var bersihkanKontrak = function () {
      ps.kontrakKerja = null; ps.kerja = null;
      ps.phLuar = null; ps.phAktif = null; ps.tawaranPh = null; ps.tawaranPhLuar = null;
      ps.pamitSyuting = null; ps.sedangSyuting = null; ps.sedangSyutingSampai = null; ps._syutingBerikutMenit = null;
      ps.cutiHamil = false; ps.ldr = null; ps.lokasi = 'kos';
      if (S.kunjunganIstriLn && S.kunjunganIstriLn.pasId === ps.id) S.kunjunganIstriLn = null;
    };
    if ((S.hari || 0) >= (kt.selesaiHari || 0)) {
      bersihkanKontrak();
      return { ok: true, teks: '✅ Masa kontrak ' + kt.nama + ' milik ' + ps.nama + ' sudah selesai dengan baik dan dia kembali pulang ke rumah!' };
    }
    var denda = kt.dendaPutus || 45000000;
    if (!S.bank || (S.bank.saldo || 0) < denda) {
      return '⚖️ TIDAK BISA PUTUS KONTRAK SEPIHAK! ' + ps.nama + ' terikat kontrak ' + kt.nama + ' (sisa ' + (kt.selesaiHari - S.hari) + ' hari). Butuh bayar denda penalti ' + rp(denda) + ' dari rekening bank untuk membatalkan kontrak!';
    }
    S.bank.saldo -= denda;
    if (Array.isArray(S.bank.mutasi)) S.bank.mutasi.unshift({ n: S.hari || 0, ket: 'Denda Putus Kontrak ' + kt.nama, jml: -denda });
    bersihkanKontrak();
    return { ok: true, teks: '💸 Denda penalti putus kontrak sebesar ' + rp(denda) + ' telah dibayarkan! ' + ps.nama + ' resmi berhenti dari ' + kt.nama + ' dan kembali pulang ke rumah.' };
  }

  function responGodaanSerumah(S, pilihan) {
    var gd = S && S.godaanSerumah;
    if (!gd) return 'Tidak ada kejadian godaan saat ini.';
    S.godaanSerumah = null;
    var pel = (S.keluarga || []).filter(function (k) { return k.id === gd.pelakuId; })[0];
    if (gd.target === 'pemain') {
      if (pilihan === 'terima') {
        if (pel) { pel.perasaan = Math.min(100, (pel.perasaan || 50) + 18); pel.bahagia = Math.min(100, (pel.bahagia || 70) + 12); }
        return { ok: true, lanjutHbId: gd.pelakuId, teks: '🔥 Kamu meladeni godaan ' + gd.pelakuNama + ' (' + gd.peran + ')! Suasana rumah langsung memanas.' };
      }
      if (pel) { pel.hb = Math.max(20, (pel.hb || 70) - 20); }
      return { ok: true, teks: '🛡️ Kamu menolak dengan tegas godaan ' + gd.pelakuNama + ' dan menjaga batas di rumah.' };
    }
    /* target === 'pasangan' */
    if (pilihan === 'usir' && pel) {
      S.keluarga = (S.keluarga || []).filter(function (k) { return k.id !== pel.id; });
      if (pel.temanId) { var tRef = (S.teman || []).filter(function (t) { return t.id === pel.temanId; })[0]; if (tRef) tRef.livingTogether = false; }
      return { ok: true, teks: '🚪 Kamu langsung menegur keras & meminta ' + gd.pelakuNama + ' pindah keluar dari rumah demi menjaga ' + gd.pasanganNama + '!' };
    }
    if (pilihan === 'izinkan') {
      var psG = (S.keluarga || []).filter(function (k) { return k.id === gd.pasanganId; })[0];
      if (psG) {
        psG.izinSesi = { id: 'iz_gd_' + (S.hari || 0), aktif: true, jenis: 'cowok', targetNama: gd.pelakuNama, alasanPemain: 'Izin terbuka berdua saat serumah', hari: S.hari || 0 };
      }
      return { ok: true, teks: '💬 Kamu membicarakan hal ini terbuka dengan ' + gd.pasanganNama + ' dan memberi izin 1× sesi bila sama-sama sepakat.' };
    }
    if (pel) pel.hb = Math.max(20, (pel.hb || 70) - 25);
    return { ok: true, teks: '⚠️ Kamu memperingatkan ' + gd.pelakuNama + ' agar menjaga sopan santun terhadap ' + gd.pasanganNama + '!' };
  }

  var TUJUAN_JALAN_ISTRI = [
    { id: 'mall', nama: 'Mall & Belanja Santai', biaya: 150000, menit: 90, bahagia: 15, perasaan: 12, jenisAnim: 'mall' },
    { id: 'kuliner', nama: 'Wisata Kuliner & Kafe', biaya: 120000, menit: 75, bahagia: 14, perasaan: 12, jenisAnim: 'kuliner' },
    { id: 'pantai', nama: 'Pantai Sore & Sunset', biaya: 60000, menit: 100, bahagia: 18, perasaan: 16, jenisAnim: 'pantai' },
    { id: 'bioskop', nama: 'Nonton Bioskop Bareng', biaya: 110000, menit: 110, bahagia: 16, perasaan: 14, jenisAnim: 'bioskop' },
    { id: 'taman', nama: 'Taman Kota & Jajan', biaya: 40000, menit: 70, bahagia: 13, perasaan: 11, jenisAnim: 'taman' },
    { id: 'keliling', nama: 'Keliling Kota Santai', biaya: 25000, menit: 60, bahagia: 12, perasaan: 10, jenisAnim: 'keliling' }
  ];

  function jalanBarengIstri(S, tujuanId, kendaraan) {
    var kotaPem = kabDi(S) || S.kota || 'pontianak';
    var ps = daftarPasangan(S).filter(function (p) {
      if (!p || p.sakit || p.phLuar) return false;
      if (g.KK_TEMAN && g.KK_TEMAN.sedangKeluar && g.KK_TEMAN.sedangKeluar(p, S)) return false;
      var kPs = kotaKeluarga(S, p);
      return kPs === kotaPem || apakahPasanganSedangIkut(S, p);
    })[0];
    if (!ps) {
      var psLain = daftarPasangan(S)[0];
      if (psLain) {
        var kLain = (psLain.ldr && psLain.ldr.aktif && psLain.ldr.kotaId) ? psLain.ldr.kotaId : (S.kota || 'pontianak');
        return '📍 ' + psLain.nama + ' sedang berada di ' + _namaKotaLdr(S, kLain) + ', sedangkan kamu di ' + _namaKotaLdr(S, kotaPem) + '. Tidak bisa jalan-jalan bareng saat beda domisili!';
      }
      return 'Belum ada pasangan di rumah yang bisa diajak jalan-jalan.';
    }
    var bkkJ = bisaKetemuKeluarga(S, ps, true);
    if (!bkkJ.ok) return bkkJ.alasan;
    var tj = TUJUAN_JALAN_ISTRI.filter(function (x) { return x.id === tujuanId; })[0] || TUJUAN_JALAN_ISTRI[0];
    var pakaiMobil = kendaraan === 'mobil';
    if (pakaiMobil) {
      if (!S.mobil || !S.mobil.id || S.mobil.punya === false) return 'Kamu belum punya mobil pribadi. Pilih naik Motor atau beli mobil dulu.';
      if ((S.mobil.kotaLokasi || S.kota) !== kotaPem) return '🚫 Mobil pribadimu terparkir di ' + _namaKotaLdr(S, S.mobil.kotaLokasi || S.kota) + ', bukan di ' + _namaKotaLdr(S, kotaPem) + '.';
    } else {
      if (!S.motor || !S.motor.id || S.motor.punya === false) return 'Kamu belum punya motor pribadi.';
      if ((S.motor.kotaLokasi || S.kota) !== kotaPem) return '🚫 Motor pribadimu terparkir di ' + _namaKotaLdr(S, S.motor.kotaLokasi || S.kota) + ', bukan di ' + _namaKotaLdr(S, kotaPem) + '.';
    }
    var biaya = tj.biaya || 0;
    if (biaya > 0) {
      var by = g.KK_UANG && g.KK_UANG.bayarPilihan ? g.KK_UANG.bayarPilihan(S, biaya, 'Jalan-jalan bareng ' + ps.nama + ' (' + tj.nama + ')', 'dompet') : true;
      if (by !== true && g.KK_UANG && g.KK_UANG.bayarPilihan) by = g.KK_UANG.bayarPilihan(S, biaya, 'Jalan-jalan bareng ' + ps.nama, 'bank');
      if (by !== true) return 'Uang kurang untuk jalan-jalan (butuh ' + rp(biaya) + ').';
    }
    ps.bahagia = Math.min(100, (ps.bahagia || 75) + tj.bahagia);
    ps.perasaan = Math.min(100, (ps.perasaan || 70) + tj.perasaan);
    if (S.diri) S.diri.stamina = Math.min(KK_STAMINA_MAKS(S), (S.diri.stamina || 60) + 12);
    return {
      ok: true,
      pasangan: ps,
      kendaraan: pakaiMobil ? 'mobil' : 'motor',
      tujuan: tj,
      teks: (pakaiMobil ? '🚗' : '🏍️') + ' Jalan-jalan romantis ke ' + tj.nama + ' bareng ' + ps.nama + ' naik ' + (pakaiMobil ? 'mobil pribadi' : 'motor') + '! Bahagia +' + tj.bahagia + '%, Perasaan +' + tj.perasaan + '%.'
    };
  }

  function carikanPacarAdik(S, klId, paksaGanti) {
    if (!S || !S.keluarga) return 'Keluarga tidak ditemukan.';
    var kl = S.keluarga.filter(function (x) { return x && x.id === klId; })[0];
    if (!kl) return 'Anggota keluarga tidak ditemukan.';
    if (kl.peran !== 'adik' || kl.gender !== 'cewek') return 'Fitur pacar NPC ini khusus untuk adik perempuan.';
    if (KAL.usia(S.hari, kl.tglLahir) < 18) return kl.nama + ' harus berusia minimal 18 tahun untuk mulai berpacaran.';
    if (kl.pacarNpc && !paksaGanti) return { ok: true, pacar: kl.pacarNpc, teks: kl.nama + ' sudah berpacaran dengan ' + kl.pacarNpc.nama + '.' };
    var calonT = (S.teman || []).filter(function (t) {
      return t && t.gender === 'cowok' && !t.menikah && !t.pacarId && KAL.usia(S.hari, t.tglLahir) >= 18 && (!kl.pacarNpc || t.id !== kl.pacarNpc.id);
    });
    var pc = null;
    if (calonT.length) {
      var pickT = calonT[Math.floor(Math.random() * calonT.length)];
      pc = { id: pickT.id, nama: pickT.nama, gender: 'cowok', usia: KAL.usia(S.hari, pickT.tglLahir), tampilan: pickT.tampilan || null, sejakHari: S.hari, hbBersama: 0 };
    } else {
      var nmB = (g.KK_NAMA && g.KK_NAMA.acak) ? g.KK_NAMA.acak(S, { gender: 'cowok' }) : ('Rizky ' + (10 + Math.floor(Math.random() * 89)));
      var tpB = (g.KK_KARAKTER_ED && g.KK_KARAKTER_ED.acak) ? g.KK_KARAKTER_ED.acak('cowok') : null;
      pc = { id: 'pcr_' + kl.id + '_' + S.hari, nama: nmB, gender: 'cowok', usia: 21 + Math.floor(Math.random() * 6), tampilan: tpB, sejakHari: S.hari, hbBersama: 0 };
    }
    kl.pacarNpc = pc;
    return { ok: true, pacar: pc, teks: '💘 ' + kl.nama + ' sekarang resmi berpacaran dengan ' + pc.nama + '!' };
  }

  function cekHbKeluargaSaatPulang(S, opsi) {
    if (!S || !S.keluarga || S.diri.posisi !== 'kos') return null;
    var nowTot = (S.hari || 0) * 1440 + Math.floor(S.menit || 0);
    var jamM = Math.floor(S.menit || 0) % 1440;
    S.keluarga.forEach(function (kl) {
      if (kl && kl.sedangHb && nowTot >= (kl.sedangHb.sampaiTotal || 0)) kl.sedangHb = null;
    });
    var sudahAda = S.keluarga.filter(function (kl) { return kl && kl.sedangHb && nowTot < kl.sedangHb.sampaiTotal; })[0];
    if (sudahAda) return { ok: true, anggota: sudahAda, lokasi: sudahAda.sedangHb.lokasi };
    if (jamM < 420 || jamM >= 1320) return null;
    var paksa = !!(opsi && opsi.paksa);
    var kabNow = kabDi(S);
    var kandidat = S.keluarga.filter(function (kl) {
      if (!kl || kl.sakit || kl.lokasi === 'kedai') return false;
      if (kl.ldr && kl.ldr.aktif) return false;
      if (g.KK_TEMAN && g.KK_TEMAN.sedangKeluar && g.KK_TEMAN.sedangKeluar(kl, S)) return false;
      if (kotaKeluarga(S, kl) !== kabNow) return false;
      if (KAL.usia(S.hari, kl.tglLahir) < 18) return false;
      if (kl.peran === 'adik' && kl.gender === 'cewek') {
        if (!kl.pacarNpc && paksa) carikanPacarAdik(S, kl.id);
        return !!kl.pacarNpc && ((kl.hb || 20) >= 45 || paksa);
      }
      if ((adalahPasangan(kl) || adalahSerumah(kl) || adalahIpar(kl)) && (kl.hb || 35) >= 72) {
        if (adalahPasangan(kl) && !istriBolehHbLuar(S, kl)) return false; /* P559: belum 100 hari menikah */
        var adaPria = !!(kl.pacarNpc || (kl.selingkuhDiam && kl.selingkuhDiam.length) || (S.teman || []).some(function (t) { return t && t.gender === 'cowok'; }));
        return adaPria;
      }
      return false;
    });
    if (!kandidat.length) return null;
    var pilihK = kandidat[Math.floor(Math.random() * kandidat.length)];
    var peluang = paksa ? 1.0 : ((pilihK.hb || 35) >= 75 ? 0.65 : 0.40);
    if (Math.random() > peluang) return null;
    if (pilihK.peran === 'adik' && !pilihK.pacarNpc) carikanPacarAdik(S, pilihK.id);
    var pNpc = pilihK.pacarNpc;
    if (!pNpc) {
      var tmC = (S.teman || []).filter(function (t) { return t && t.gender !== pilihK.gender && KAL.usia(S.hari, t.tglLahir) >= 18; })[0];
      pNpc = tmC
        ? { id: tmC.id, nama: tmC.nama, gender: tmC.gender, tampilan: tmC.tampilan || null }
        : { id: 'npc_tamu_' + S.hari, nama: (g.KK_NAMA && g.KK_NAMA.acak) ? g.KK_NAMA.acak(S, { gender: pilihK.gender === 'cewek' ? 'cowok' : 'cewek' }) : 'Dimas', gender: pilihK.gender === 'cewek' ? 'cowok' : 'cewek', tampilan: (g.KK_KARAKTER_ED && g.KK_KARAKTER_ED.acak) ? g.KK_KARAKTER_ED.acak('cowok') : null };
    }
    var opsiLok = ['kasur'];
    var lok = (opsi && opsi.lokasi && opsiLok.indexOf(opsi.lokasi) >= 0) ? opsi.lokasi : 'kasur';
    pilihK.sedangHb = {
      lokasi: lok,
      partnerId: pNpc.id,
      partnerNama: pNpc.nama,
      partnerGender: pNpc.gender || 'cowok',
      partnerTp: pNpc.tampilan || null,
      mulaiTotal: nowTot,
      sampaiTotal: nowTot + 40
    };
    pilihK.hb = 15;
    pilihK.pernahHb = (pilihK.pernahHb || 0) + 1;
    if (pilihK.pacarNpc) pilihK.pacarNpc.hbBersama = (pilihK.pacarNpc.hbBersama || 0) + 1;
    if (g.KK_TEMAN && g.KK_TEMAN.catatRiwayatHbNpc) {
      g.KK_TEMAN.catatRiwayatHbNpc(pilihK, pNpc.id, pNpc.nama, S.hari);
    } else {
      pilihK.riwayatHb = pilihK.riwayatHb || { total: 0, daftar: [] };
      pilihK.riwayatHb.total = (pilihK.riwayatHb.total || 0) + 1;
      var exR = pilihK.riwayatHb.daftar.filter(function (r) { return r.nama === pNpc.nama; })[0];
      if (exR) { exR.jml = (exR.jml || 1) + 1; exR.terakhir = S.hari; }
      else pilihK.riwayatHb.daftar.unshift({ id: pNpc.id, nama: pNpc.nama, jml: 1, terakhir: S.hari });
    }
    var lblLok = lok === 'sofa' ? 'sofa ruang tamu' : lok === 'tv' ? 'depan TV' : 'atas kasur';
    return { ok: true, anggota: pilihK, lokasi: lok, teks: '👀 Kamu pulang dan melihat ' + pilihK.nama + ' sedang HB bersama ' + pNpc.nama + ' di ' + lblLok + '!' };
  }

  function pilihPoolAktorPh(kl, phObj) {
    var negId = (phObj && phObj.negaraId) || 'id';
    var negFilt = (phObj && phObj.negaraFilter) || '';
    var listBank = kl.gender === 'cowok' ? (AKTRIS_PH_LUAR[negId] || AKTRIS_PH_LUAR.us) : (AKTOR_PH_LUAR[negId] || AKTOR_PH_LUAR.us);
    var pool = listBank.map(function (nm) { return { id: 'ph_' + negId + '_' + nm.toLowerCase().replace(/[^a-z0-9]+/g, '_'), nama: nm }; });
    if (g.KK_ONLYFANS && Array.isArray(g.KK_ONLYFANS.DAFTAR_PORNSTAR)) {
      g.KK_ONLYFANS.DAFTAR_PORNSTAR.forEach(function (p) {
        if (!p || p.gender === kl.gender) return;
        if (negFilt && String(p.negara || '').indexOf(negFilt) < 0 && pool.length >= 4) return;
        if (!pool.some(function (x) { return x.nama === p.nama; })) pool.push({ id: p.id, nama: p.nama });
      });
    }
    return pool;
  }

  function formatMenitDurasi(menit) {
    var mTot = Math.max(1, Math.round(Number(menit) || 0));
    var j = Math.floor(mTot / 60), m = mTot % 60;
    if (j > 0 && m > 0) return j + ' jam ' + m + ' menit';
    if (j > 0) return j + ' jam';
    return m + ' menit';
  }

  /* Logika produksi studio nyata:
     - Total waktu kerja syuting di studio: 2 - 12 jam (120 - 720 menit), meliputi setup, make-up, lighting, retake, jeda CUT, & istirahat kru
     - Video hasil edit rilis: 30 menit - 4 jam (30 - 240 menit), selalu lebih pendek minimal 1 jam kerja dibanding total waktu syuting! */
  function hitungJadwalSyutingRealistis(sesi, jmlOrg, seedStr) {
    var sN = Math.max(1, Math.min(7, Math.round(Number(sesi) || 2)));
    var oN = Math.max(1, Math.min(7, Math.round(Number(jmlOrg) || 1)));
    var r1 = seedStr ? _seedRand01(seedStr, 11) : Math.random();
    var r2 = seedStr ? _seedRand01(seedStr, 17) : Math.random();
    var videoMenit = Math.max(30, Math.min(240, Math.round(28 + sN * 24 + (oN - 1) * 9 + (r1 - 0.35) * 42)));
    var ekstraKerjaMenit = 60 + Math.round((sN - 1) * 32 + r2 * 95);
    var syutingMenit = Math.max(videoMenit + 60, Math.min(720, Math.max(120, Math.round(videoMenit * 1.45 + ekstraKerjaMenit))));
    /* Jika video dekat 240 menit dan syuting menyentuh cap 720, tetap pastikan syuting >= videoMenit + 60 */
    if (syutingMenit - videoMenit < 60) {
      videoMenit = Math.max(30, syutingMenit - 60);
    }
    return {
      sesi: sN,
      jmlOrg: oN,
      videoMenit: videoMenit,
      videoDurasiLabel: formatMenitDurasi(videoMenit),
      videoDurasiHms: formatHmsDetik(videoMenit * 60),
      syutingMenit: syutingMenit,
      durasiSyutingTeks: formatMenitDurasi(syutingMenit)
    };
  }

  function buatTawaranSyutingIstri(S, kl, nowMen) {
    var ph = kl.phLuar ? cariPhDunia(kl.phLuar.phId) : (kl.phAktif ? cariPhDunia(kl.phAktif.id) : PH_DUNIA_ISTRI[0]);
    kl.phAktif = { id: ph.id, nama: ph.nama, negaraId: ph.negaraId, negaraNama: ph.negaraNama, bendera: ph.bendera };
    kl.aktorPh = kl.aktorPh || {};
    var regPh = kl.aktorPh[ph.id] || (kl.aktorPh[ph.id] = []);
    /* Jika belum punya daftar aktor di PH saat ini, tapi di riwayatHb sudah ada aktor NON-pemain dan masih di PH lokal awal, sinkronkan sebagian ke regPh */
    if (!regPh.length && ph.id === 'ph_id' && kl.riwayatHb && Array.isArray(kl.riwayatHb.daftar)) {
      var nmPem = S.namaPemain || '';
      kl.riwayatHb.daftar.forEach(function (r) {
        if (r && r.nama && r.id !== 'pemain' && r.nama !== nmPem && regPh.length < 6) {
          regPh.push({ id: r.id || r.nama, nama: r.nama });
        }
      });
    }
    var poolBaru = pilihPoolAktorPh(kl, ph);
    var rW = Math.random();
    var jmlOrg = rW < 0.62 ? 1 : rW < 0.80 ? 2 : rW < 0.90 ? 3 : rW < 0.96 ? (4 + Math.floor(Math.random() * 2)) : (6 + Math.floor(Math.random() * 2));
    var sesi = 2 + Math.floor(Math.random() * 5); /* 2-6 sesi/take di studio */
    var cast = [], pakaiId = {};
    for (var i = 0; i < jmlOrg; i++) {
      var pilihReg = regPh.length > 0 && Math.random() < 0.72;
      var cand = null;
      if (pilihReg) {
        var candsReg = regPh.filter(function (a) { return a && !pakaiId[a.id]; });
        if (candsReg.length) cand = candsReg[Math.floor(Math.random() * candsReg.length)];
      }
      if (!cand) {
        var candsBaru = poolBaru.filter(function (a) { return a && !pakaiId[a.id]; });
        if (!candsBaru.length) candsBaru = poolBaru;
        cand = candsBaru[Math.floor(Math.random() * candsBaru.length)];
        if (cand && !regPh.some(function (r) { return r.id === cand.id || r.nama === cand.nama; }) && regPh.length < 10) {
          regPh.push({ id: cand.id, nama: cand.nama });
        }
      }
      if (cand) {
        pakaiId[cand.id] = true;
        var sdhPernah = !!(kl.riwayatHb && Array.isArray(kl.riwayatHb.daftar) && kl.riwayatHb.daftar.some(function (r) { return r && (r.id === cand.id || r.nama === cand.nama); }));
        cast.push({ id: cand.id, nama: cand.nama, sudahPernah: sdhPernah });
      }
    }
    var ih = infoKehamilan(S, kl);
    var usiaMgg = ih ? ih.minggu : 0;
    var jadwal = hitungJadwalSyutingRealistis(sesi, cast.length);
    var honorBase = ph.honorMin + Math.floor(Math.random() * Math.max(1, ph.honorMax - ph.honorMin));
    var honor = Math.round((honorBase * (1 + (sesi - 2) * 0.12 + (cast.length - 1) * 0.10)) / 50000) * 50000;
    return {
      id: 'syt_' + nowMen + '_' + Math.floor(Math.random() * 999),
      phId: ph.id, phNama: ph.nama, kota: ph.kota || 'Jakarta', negaraId: ph.negaraId, negaraNama: ph.negaraNama, bendera: ph.bendera,
      cast: cast, jmlOrg: cast.length, sesi: sesi,
      durasiMenit: jadwal.syutingMenit,
      durasiSyutingTeks: jadwal.durasiSyutingTeks,
      videoMenit: jadwal.videoMenit,
      videoDurasiLabel: jadwal.videoDurasiLabel,
      videoDurasiHms: jadwal.videoDurasiHms,
      honor: honor, usiaMinggu: usiaMgg, risikoHamil7Bln: usiaMgg >= 28, jamBuat: nowMen
    };
  }

  /* ==========================================================================
     JAM TERBANG HB PORNSTAR (JAM, MENIT, DETIK — HANYA SAAT PENETRASI AKTIF)
     - Foreplay, intro/outro & jeda pindah variasi HB TIDAK dihitung!
     - 5 Gelar Resmi:
       0–100 jam = Amatir
       101–1.000 jam = Bintang Naik Daun
       1.001–10.000 jam = Bintang Profesional
       10.001–100.000 jam = Superstar Global
       >100.000 (100.001+) jam = Master Pornstar
     ========================================================================== */
  function gelarJamTerbang(detik) {
    var dTot = Math.max(0, Math.floor(Number(detik) || 0));
    var jamExact = dTot / 3600;
    var jamFloor = Math.floor(jamExact);
    var menit = Math.floor((dTot % 3600) / 60);
    var dtk = dTot % 60;
    var tier;
    if (dTot <= 100 * 3600) tier = { level: 1, gelar: 'Amatir', ikon: '🌱', warna: '#64748b', rentang: '0 – 100 jam' };
    else if (dTot <= 1000 * 3600) tier = { level: 2, gelar: 'Bintang Naik Daun', ikon: '✨', warna: '#0284c7', rentang: '101 – 1.000 jam' };
    else if (dTot <= 10000 * 3600) tier = { level: 3, gelar: 'Bintang Profesional', ikon: '🔥', warna: '#9333ea', rentang: '1.001 – 10.000 jam' };
    else if (dTot <= 100000 * 3600) tier = { level: 4, gelar: 'Superstar Global', ikon: '⭐', warna: '#ea580c', rentang: '10.001 – 100.000 jam' };
    else tier = { level: 5, gelar: 'Master Pornstar', ikon: '👑', warna: '#be123c', rentang: '100.001+ jam' };
    return {
      level: tier.level,
      gelar: tier.gelar,
      ikon: tier.ikon,
      warna: tier.warna,
      rentang: tier.rentang,
      jam: jamFloor,
      menit: menit,
      detik: dtk,
      totalDetik: dTot
    };
  }

  function formatJamTerbang(detik, pendek) {
    var dTot = Math.max(0, Math.floor(Number(detik) || 0));
    var jam = Math.floor(dTot / 3600);
    var menit = Math.floor((dTot % 3600) / 60);
    var dtk = dTot % 60;
    if (pendek) return jam.toLocaleString('id-ID') + 'j ' + menit + 'm ' + dtk + 'd';
    return jam.toLocaleString('id-ID') + ' jam ' + menit + ' menit ' + dtk + ' detik';
  }

  function formatHmsDetik(detik) {
    var dTot = Math.max(0, Math.floor(Number(detik) || 0));
    var jam = Math.floor(dTot / 3600);
    var menit = Math.floor((dTot % 3600) / 60);
    var dtk = dTot % 60;
    return (jam < 10 ? '0' : '') + jam + ':' + (menit < 10 ? '0' : '') + menit + ':' + (dtk < 10 ? '0' : '') + dtk;
  }

  function _seedRand01(seedStr, salt) {
    if (!seedStr) return Math.random();
    var s = String(seedStr) + '#' + (salt || 0);
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return ((h >>> 0) % 100000) / 100000;
  }

  /* Hitung penetrasi aktif: kurangi foreplay/intro/outro & jeda saat pindah variasi gaya HB */
  function hitungPenetrasiSesi(totalMenit, jmlVariasi, adaForeplay, seedStr) {
    var totD = Math.max(60, Math.round((Number(totalMenit) || 120) * 60));
    var varN = Math.max(1, Math.round(Number(jmlVariasi) || 2));
    var r1 = _seedRand01(seedStr, 1), r2 = _seedRand01(seedStr, 2), r3 = _seedRand01(seedStr, 3);
    var skala = Math.min(1.4, Math.max(0.18, totD / 7200));
    var fpFrac = (adaForeplay === false) ? (0.04 + r1 * 0.03) : (0.18 + r1 * 0.11);
    var foreplayDetik = Math.min(Math.round(totD * 0.40), Math.round(totD * fpFrac + (13 + Math.floor(r2 * 41))));
    var jmlJeda = varN > 1 ? (varN - 1) : (totD >= 3600 ? 1 : 0);
    var jedaPerSwitch = (165 + r3 * 145) * skala;
    var jedaDetik = Math.min(Math.round(totD * 0.34), Math.round(jmlJeda * jedaPerSwitch + jmlJeda * (9 + Math.floor(r1 * 23))));
    if (foreplayDetik + jedaDetik > Math.round(totD * 0.72)) {
      var rasio = (totD * 0.68) / Math.max(1, foreplayDetik + jedaDetik);
      foreplayDetik = Math.round(foreplayDetik * rasio);
      jedaDetik = Math.round(jedaDetik * rasio);
    }
    var penetrasiDetik = Math.max(60, totD - foreplayDetik - jedaDetik);
    foreplayDetik = Math.max(0, totD - penetrasiDetik - jedaDetik);
    return {
      totalDetik: totD,
      penetrasiDetik: penetrasiDetik,
      foreplayDetik: foreplayDetik,
      jedaDetik: jedaDetik,
      jumlahJeda: jmlJeda,
      penetrasiHms: formatHmsDetik(penetrasiDetik),
      penetrasiTeks: formatJamTerbang(penetrasiDetik, true),
      foreplayTeks: formatJamTerbang(foreplayDetik, true),
      jedaTeks: formatJamTerbang(jedaDetik, true)
    };
  }

  function siapkanJamTerbangPornstar(kl, S) {
    if (!kl) return { totalDetik: 0, info: gelarJamTerbang(0), teks: '0 jam 0 menit 0 detik', singkat: '0j 0m 0d', rincian: { videoCount: 0, totalVideoDetik: 0, foreplayDetik: 0, jedaDetik: 0, penetrasiDetik: 0 } };
    kl.pornstarDetikHB = Math.max(0, Math.floor(Number(kl.pornstarDetikHB) || 0));
    kl.pornstarJamRincian = kl.pornstarJamRincian || { videoCount: 0, totalVideoDetik: 0, foreplayDetik: 0, jedaDetik: 0, penetrasiDetik: 0 };
    var rc = kl.pornstarJamRincian;
    var vids = kl.videoRilis || [];
    for (var i = 0; i < vids.length; i++) {
      var v = vids[i];
      if (!v) continue;
      if (v.penetrasiDetik == null || v.totalDetik == null) {
        var pen = hitungPenetrasiSesi((v.durasiJam || 2) * 60, v.sesi || 2, true, v.id || (kl.id + '_v_' + i));
        v.totalDetik = pen.totalDetik;
        v.penetrasiDetik = pen.penetrasiDetik;
        v.foreplayDetik = pen.foreplayDetik;
        v.jedaDetik = pen.jedaDetik;
        v.jumlahJeda = pen.jumlahJeda;
        v.penetrasiHms = pen.penetrasiHms;
        v.penetrasiTeks = pen.penetrasiTeks;
      }
      if (!v._hbSynced) {
        v._hbSynced = true;
        kl.pornstarDetikHB += Math.max(0, Math.floor(v.penetrasiDetik || 0));
        rc.videoCount = (rc.videoCount || 0) + 1;
        rc.totalVideoDetik = (rc.totalVideoDetik || 0) + (v.totalDetik || 7200);
        rc.foreplayDetik = (rc.foreplayDetik || 0) + (v.foreplayDetik || 0);
        rc.jedaDetik = (rc.jedaDetik || 0) + (v.jedaDetik || 0);
        rc.penetrasiDetik = (rc.penetrasiDetik || 0) + (v.penetrasiDetik || 0);
      }
    }
    /* Backfill jam terbang dari riwayat syuting lampau di riwayatHb yang belum masuk videoRilis */
    if (!kl._hbBackfillPastDone && isIstriPornstar(kl) && kl.riwayatHb && Array.isArray(kl.riwayatHb.daftar)) {
      kl._hbBackfillPastDone = true;
      var totSesiVideo = 0;
      vids.forEach(function (vx) { if (vx) totSesiVideo += (vx.sesi || 2); });
      var nonPemR = kl.riwayatHb.daftar.filter(function (r) {
        return r && r.nama && r.id !== 'pemain' && (!S || r.nama !== S.namaPemain);
      });
      var totNonPemKali = 0;
      nonPemR.forEach(function (r) { totNonPemKali += Math.max(1, r.jml || 1); });
      var selisihSesi = Math.max(0, totNonPemKali - totSesiVideo);
      if (selisihSesi > 0) {
        var estShootLama = Math.max(1, Math.round(selisihSesi / 3));
        for (var kS = 0; kS < estShootLama; kS++) {
          var sBagi = (kS === estShootLama - 1) ? Math.max(1, selisihSesi - kS * 3) : 3;
          var penPast = hitungPenetrasiSesi(120, Math.min(5, Math.max(2, sBagi)), true, (kl.id || 'kl') + '_past_' + kS);
          kl.pornstarDetikHB += penPast.penetrasiDetik;
          rc.videoCount = (rc.videoCount || 0) + 1;
          rc.totalVideoDetik = (rc.totalVideoDetik || 0) + penPast.totalDetik;
          rc.foreplayDetik = (rc.foreplayDetik || 0) + penPast.foreplayDetik;
          rc.jedaDetik = (rc.jedaDetik || 0) + penPast.jedaDetik;
          rc.penetrasiDetik = (rc.penetrasiDetik || 0) + penPast.penetrasiDetik;
        }
      }
    }
    return {
      totalDetik: kl.pornstarDetikHB,
      info: gelarJamTerbang(kl.pornstarDetikHB),
      teks: formatJamTerbang(kl.pornstarDetikHB, false),
      singkat: formatJamTerbang(kl.pornstarDetikHB, true),
      rincian: rc
    };
  }

  function parseDurasiMenitStr(durStr, defMenit) {
    if (typeof durStr === 'number' && durStr > 0) return durStr;
    var m = String(durStr || '').match(/^(\d+):(\d+)$/);
    if (m) return Math.max(1, parseInt(m[1], 10) + (parseInt(m[2], 10) / 60));
    return defMenit || 45;
  }

  function siapkanJamTerbangPemain(S) {
    if (!S) return { aktif: false, totalDetik: 0, info: gelarJamTerbang(0), teks: '0 jam 0 menit 0 detik', singkat: '0j 0m 0d', rincian: { videoCount: 0, totalVideoDetik: 0, foreplayDetik: 0, jedaDetik: 0, penetrasiDetik: 0 } };
    S.pornstarDetikHB = Math.max(0, Math.floor(Number(S.pornstarDetikHB) || 0));
    S.pornstarJamRincian = S.pornstarJamRincian || { videoCount: 0, totalVideoDetik: 0, foreplayDetik: 0, jedaDetik: 0, penetrasiDetik: 0 };
    var rp = S.pornstarJamRincian;
    var of = S.onlyfans;
    if (of) {
      (of.video || []).forEach(function (v, idx) {
        if (!v) return;
        if (v.penetrasiDetik == null) {
          var menV = parseDurasiMenitStr(v.durasi, 45);
          var penV = hitungPenetrasiSesi(menV, Math.max(2, (v.jmlPartner || 0) + 2), true, v.id || ('of_' + idx));
          v.totalDetik = penV.totalDetik;
          v.penetrasiDetik = penV.penetrasiDetik;
          v.foreplayDetik = penV.foreplayDetik;
          v.jedaDetik = penV.jedaDetik;
          v.jumlahJeda = penV.jumlahJeda;
          v.penetrasiHms = penV.penetrasiHms;
          v.penetrasiTeks = penV.penetrasiTeks;
        }
        if (!v._hbSynced) {
          v._hbSynced = true;
          S.pornstarDetikHB += Math.max(0, Math.floor(v.penetrasiDetik || 0));
          rp.videoCount = (rp.videoCount || 0) + 1;
          rp.totalVideoDetik = (rp.totalVideoDetik || 0) + (v.totalDetik || 2700);
          rp.foreplayDetik = (rp.foreplayDetik || 0) + (v.foreplayDetik || 0);
          rp.jedaDetik = (rp.jedaDetik || 0) + (v.jedaDetik || 0);
          rp.penetrasiDetik = (rp.penetrasiDetik || 0) + (v.penetrasiDetik || 0);
        }
      });
      (of.riwayatPhSg || []).forEach(function (rw, idx) {
        if (!rw) return;
        if (rw.penetrasiDetik == null) {
          var penSg = hitungPenetrasiSesi(360, 4, true, 'phsg_' + (rw.hari || idx) + '_' + (rw.phNama || idx));
          rw.totalDetik = penSg.totalDetik;
          rw.penetrasiDetik = penSg.penetrasiDetik;
          rw.foreplayDetik = penSg.foreplayDetik;
          rw.jedaDetik = penSg.jedaDetik;
          rw.jumlahJeda = penSg.jumlahJeda;
          rw.penetrasiHms = penSg.penetrasiHms;
          rw.penetrasiTeks = penSg.penetrasiTeks;
        }
        if (!rw._hbSynced) {
          rw._hbSynced = true;
          S.pornstarDetikHB += Math.max(0, Math.floor(rw.penetrasiDetik || 0));
          rp.videoCount = (rp.videoCount || 0) + 1;
          rp.totalVideoDetik = (rp.totalVideoDetik || 0) + (rw.totalDetik || 21600);
          rp.foreplayDetik = (rp.foreplayDetik || 0) + (rw.foreplayDetik || 0);
          rp.jedaDetik = (rp.jedaDetik || 0) + (rw.jedaDetik || 0);
          rp.penetrasiDetik = (rp.penetrasiDetik || 0) + (rw.penetrasiDetik || 0);
        }
      });
    }
    var ph = S.pornhub;
    if (ph) {
      [].concat(ph.arsip || [], ph.upload || []).forEach(function (pv, idx) {
        if (!pv) return;
        if (pv.penetrasiDetik == null) {
          var penPv = hitungPenetrasiSesi(90, 3, true, pv.id || ('phv_' + idx));
          pv.totalDetik = penPv.totalDetik;
          pv.penetrasiDetik = penPv.penetrasiDetik;
          pv.foreplayDetik = penPv.foreplayDetik;
          pv.jedaDetik = penPv.jedaDetik;
          pv.jumlahJeda = penPv.jumlahJeda;
          pv.penetrasiHms = penPv.penetrasiHms;
          pv.penetrasiTeks = penPv.penetrasiTeks;
        }
        if (!pv._hbSynced) {
          pv._hbSynced = true;
          S.pornstarDetikHB += Math.max(0, Math.floor(pv.penetrasiDetik || 0));
          rp.videoCount = (rp.videoCount || 0) + 1;
          rp.totalVideoDetik = (rp.totalVideoDetik || 0) + (pv.totalDetik || 5400);
          rp.foreplayDetik = (rp.foreplayDetik || 0) + (pv.foreplayDetik || 0);
          rp.jedaDetik = (rp.jedaDetik || 0) + (pv.jedaDetik || 0);
          rp.penetrasiDetik = (rp.penetrasiDetik || 0) + (pv.penetrasiDetik || 0);
        }
      });
    }
    /* Backfill jam terbang HB dari riwayatHb pemain yang sudah lewat (agar profilku tidak tampil 0 jam!) */
    if (!S._hbBackfillPastDone && S.riwayatHb) {
      S._hbBackfillPastDone = true;
      var sumDaftar = 0;
      (S.riwayatHb.daftar || []).forEach(function (rd) { if (rd) sumDaftar += Math.max(1, rd.jumlah || 1); });
      var totRwHb = Math.max(S.riwayatHb.total || 0, sumDaftar);
      var sudahTerhitung = (rp.videoCount || 0) + (rp.liveHbCount || 0);
      var sisaPast = Math.max(0, totRwHb - sudahTerhitung);
      for (var ip = 0; ip < sisaPast; ip++) {
        var penPastP = hitungPenetrasiSesi(55, 2, true, (S.namaPemain || 'pem') + '_rw_' + ip);
        S.pornstarDetikHB += penPastP.penetrasiDetik;
        rp.penetrasiDetik = (rp.penetrasiDetik || 0) + penPastP.penetrasiDetik;
        rp.foreplayDetik = (rp.foreplayDetik || 0) + penPastP.foreplayDetik;
        rp.jedaDetik = (rp.jedaDetik || 0) + penPastP.jedaDetik;
        rp.totalVideoDetik = (rp.totalVideoDetik || 0) + penPastP.totalDetik;
        rp.liveHbCount = (rp.liveHbCount || 0) + 1;
      }
    }
    var liveSec = (S.hbRun && !S.hbRun.metime && !S.hbRun.mesra && !S.hbRun.soloOf && !S.hbRun.istriDanPriaSaja)
      ? Math.max(0, Math.floor(Number(S.hbRun.penetrasiDetik) || 0))
      : 0;
    var totDetikTampil = S.pornstarDetikHB + liveSec;
    var aktif = !!((of && (of.aktif || (of.video && of.video.length) || (of.riwayatPhSg && of.riwayatPhSg.length))) ||
      (ph && ((ph.arsip && ph.arsip.length) || (ph.upload && ph.upload.length))) || totDetikTampil > 0);
    return {
      aktif: aktif,
      totalDetik: totDetikTampil,
      info: gelarJamTerbang(totDetikTampil),
      teks: formatJamTerbang(totDetikTampil, false),
      singkat: formatJamTerbang(totDetikTampil, true),
      rincian: rp
    };
  }

  function catatLivePenetrasiPemain(S, ukurObj, itemRef) {
    if (!S || !ukurObj) return 0;
    siapkanJamTerbangPemain(S);
    var pBaru = Math.max(0, Math.floor(Number(ukurObj.penetrasiDetik) || 0));
    var fBaru = Math.max(0, Math.floor(Number(ukurObj.foreplayDetik) || 0));
    var jBaru = Math.max(0, Math.floor(Number(ukurObj.jedaDetik) || 0));
    var tBaru = Math.max(pBaru + fBaru + jBaru, Math.floor(Number(ukurObj.totalDetik) || (pBaru + fBaru + jBaru)));
    var rp = S.pornstarJamRincian;
    if (itemRef) {
      var prevP = Math.max(0, Math.floor(itemRef.penetrasiDetik || 0));
      var prevF = Math.max(0, Math.floor(itemRef.foreplayDetik || 0));
      var prevJ = Math.max(0, Math.floor(itemRef.jedaDetik || 0));
      var prevT = Math.max(0, Math.floor(itemRef.totalDetik || 0));
      if (itemRef._hbSynced) {
        S.pornstarDetikHB = Math.max(0, S.pornstarDetikHB - prevP + pBaru);
        rp.penetrasiDetik = Math.max(0, (rp.penetrasiDetik || 0) - prevP + pBaru);
        rp.foreplayDetik = Math.max(0, (rp.foreplayDetik || 0) - prevF + fBaru);
        rp.jedaDetik = Math.max(0, (rp.jedaDetik || 0) - prevJ + jBaru);
        rp.totalVideoDetik = Math.max(0, (rp.totalVideoDetik || 0) - prevT + tBaru);
      } else {
        itemRef._hbSynced = true;
        S.pornstarDetikHB += pBaru;
        rp.videoCount = (rp.videoCount || 0) + 1;
        rp.penetrasiDetik = (rp.penetrasiDetik || 0) + pBaru;
        rp.foreplayDetik = (rp.foreplayDetik || 0) + fBaru;
        rp.jedaDetik = (rp.jedaDetik || 0) + jBaru;
        rp.totalVideoDetik = (rp.totalVideoDetik || 0) + tBaru;
      }
      itemRef.penetrasiDetik = pBaru;
      itemRef.foreplayDetik = fBaru;
      itemRef.jedaDetik = jBaru;
      itemRef.totalDetik = tBaru;
      itemRef.jumlahJeda = ukurObj.jumlahJeda || 0;
      itemRef.penetrasiHms = formatHmsDetik(pBaru);
      itemRef.penetrasiTeks = formatJamTerbang(pBaru, true);
    } else if (pBaru > 0) {
      S.pornstarDetikHB += pBaru;
      rp.liveHbCount = (rp.liveHbCount || 0) + 1;
      rp.penetrasiDetik = (rp.penetrasiDetik || 0) + pBaru;
      rp.foreplayDetik = (rp.foreplayDetik || 0) + fBaru;
      rp.jedaDetik = (rp.jedaDetik || 0) + jBaru;
      rp.totalVideoDetik = (rp.totalVideoDetik || 0) + tBaru;
    }
    return S.pornstarDetikHB;
  }

  function siapkanRankingPornstar(kl, S) {
    if (!kl) return { rank: 7800, subs: 1200, views: 0, tier: 'Pendatang Baru' };
    var cantik = skorKecantikanIstri(S, kl);
    if (!kl.pornstarRank || kl.pornstarRank < 1) {
      /* Pendatang baru dimulai di ranking ribuan dunia (sekitar #5.800 - #9.400) */
      var awal = 6200 + Math.floor(Math.random() * 3100) - Math.max(0, (cantik - 70) * 28);
      kl.pornstarRank = Math.max(2400, Math.min(9850, Math.round(awal)));
    }
    if (kl.pornstarSubs == null) kl.pornstarSubs = 1400 + Math.floor(Math.random() * 2200);
    if (kl.pornstarViewsTotal == null) kl.pornstarViewsTotal = 0;
    var tr = kl.pornstarRank <= 50 ? 'Top 50 Global Legend' : kl.pornstarRank <= 300 ? 'Bintang Papan Atas Dunia' : kl.pornstarRank <= 1000 ? 'Top 1.000 Dunia' : kl.pornstarRank <= 3500 ? 'Naik Daun Internasional' : 'Pendatang Baru Dunia';
    return { rank: kl.pornstarRank, subs: kl.pornstarSubs, views: kl.pornstarViewsTotal, cantik: cantik, tier: tr };
  }

  function buatJudulVideoPornhub(kl, phNama, negaraNama, castArr, sesi, labelDurasi) {
    var nama1 = kl.nama || 'Bintang';
    var pat = castArr && castArr.length ? (castArr.length === 1 ? castArr[0] : (castArr[0] + ' & ' + (castArr.length - 1) + ' Lainnya')) : 'Studio Partner';
    var durTag = labelDurasi || 'Full Cut';
    var poolJudul = [
      nama1 + ' Hot Session di ' + phNama + ' ft. ' + pat + ' (' + durTag + ')',
      '[' + negaraNama + ' Exclusive] ' + nama1 + ' & ' + pat + ' (' + sesi + ' Sesi Nonstop)',
      'Behind The Scene ' + nama1 + ' · ' + phNama + ' Uncut ' + sesi + ' Babak (' + durTag + ')',
      nama1 + ' Steamy ' + (castArr.length >= 3 ? ('Group (' + castArr.length + ' Orang)') : 'Collab') + ' w/ ' + pat
    ];
    return poolJudul[Math.floor(Math.random() * poolJudul.length)];
  }

  function siapkanKatalogVideoIstri(kl, S) {
    if (!kl) return [];
    siapkanRankingPornstar(kl, S);
    kl.videoRilis = kl.videoRilis || [];
    if (!kl.videoRilis.length && kl.riwayatHb && Array.isArray(kl.riwayatHb.daftar) && isIstriPornstar(kl)) {
      var phDef = kl.phAktif || PH_DUNIA_ISTRI[0];
      var cantikV = skorKecantikanIstri(S, kl);
      var nonPem = kl.riwayatHb.daftar.filter(function (r) { return r && r.nama && r.id !== 'pemain' && (!S || r.nama !== S.namaPemain); }).slice(0, 6);
      nonPem.forEach(function (r, idx) {
        var vw = Math.round((8500 + (cantikV * 240) + Math.random() * 14000) * (r.jml || 1));
        var nSesiLama = Math.max(2, Math.min(5, r.jml || 2));
        var idLama = 'phvid_' + (r.terakhir || (S && S.hari) || 1) + '_' + idx;
        var jdwLama = hitungJadwalSyutingRealistis(nSesiLama, 1, idLama);
        var penLama = hitungPenetrasiSesi(jdwLama.videoMenit, nSesiLama, true, idLama);
        kl.videoRilis.push({
          id: idLama,
          judul: buatJudulVideoPornhub(kl, phDef.nama, phDef.negaraNama || 'Indonesia', [r.nama], nSesiLama, jdwLama.videoDurasiLabel),
          hari: r.terakhir || ((S && S.hari) || 1),
          phId: phDef.id, phNama: phDef.nama, negaraId: phDef.negaraId || 'id',
          negaraNama: phDef.negaraNama || 'Indonesia', bendera: phDef.bendera || '🇮🇩',
          cast: [r.nama], sesi: nSesiLama,
          durasiJam: Math.round((jdwLama.videoMenit / 60) * 100) / 100,
          durasiMenit: jdwLama.videoMenit,
          durasiTeks: jdwLama.videoDurasiHms,
          durasiSyutingMenit: jdwLama.syutingMenit,
          durasiSyutingTeks: jdwLama.durasiSyutingTeks,
          totalDetik: penLama.totalDetik, penetrasiDetik: penLama.penetrasiDetik,
          foreplayDetik: penLama.foreplayDetik, jedaDetik: penLama.jedaDetik,
          jumlahJeda: penLama.jumlahJeda, penetrasiHms: penLama.penetrasiHms, penetrasiTeks: penLama.penetrasiTeks,
          honor: 1200000, views: vw, thumbSeed: (idx * 37 + 11) % 6
        });
        kl.pornstarViewsTotal += vw;
      });
    }
    siapkanJamTerbangPornstar(kl, S);
    return kl.videoRilis;
  }

  function catatSyutingPornstarIstri(S, kl, hariKe, twOverride, opsi) {
    if (!kl) return '';
    var tw = twOverride || buatTawaranSyutingIstri(S, kl, (S.hari || 0) * 1440 + Math.floor(S.menit || 0));
    var castPs = tw.cast || [];
    if (!castPs.length) return '';
    var totSesi = Math.max(tw.sesi || 2, castPs.length);
    var ketPh = 'Syuting ' + tw.phNama + (tw.negaraNama ? ' (' + tw.negaraNama + ')' : '');
    for (var sIdx = 0; sIdx < totSesi; sIdx++) {
      var cp = castPs[sIdx % castPs.length];
      kl.pernahHb = (kl.pernahHb || 0) + 1;
      if (g.KK_TEMAN && g.KK_TEMAN.catatRiwayatHbNpc) {
        g.KK_TEMAN.catatRiwayatHbNpc(kl, cp.id, cp.nama, hariKe, ketPh);
      } else {
        kl.riwayatHb = kl.riwayatHb || { total: 0, daftar: [] };
        kl.riwayatHb.total = (kl.riwayatHb.total || 0) + 1;
        var exPs = kl.riwayatHb.daftar.filter(function (r) { return r.id === cp.id || r.nama === cp.nama; })[0];
        if (exPs) { exPs.jml = (exPs.jml || 1) + 1; exPs.terakhir = hariKe; if (!exPs.ket) exPs.ket = ketPh; }
        else kl.riwayatHb.daftar.unshift({ id: cp.id, nama: cp.nama, jml: 1, terakhir: hariKe, ket: ketPh });
      }
    }
    kl.hb = Math.max(15, (kl.hb || 50) - 24);
    kl.hbSkill = Math.min(100, (kl.hbSkill || 60) + 1);
    var rkInfo = siapkanRankingPornstar(kl, S);
    var cantikSk = rkInfo.cantik || 72;
    var castNames = castPs.map(function (c) { return c.nama; });
    var multLuar = tw.phId !== 'ph_id' ? 1.65 : 1.0;
    var viewsVid = Math.round((12000 + Math.random() * 26000) * (0.65 + cantikSk / 100) * (1 + (castPs.length - 1) * 0.18) * multLuar);
    kl.pornstarViewsTotal = (kl.pornstarViewsTotal || 0) + viewsVid;
    kl.pornstarSubs = (kl.pornstarSubs || 1200) + Math.round(120 + (viewsVid / 140) * (cantikSk / 80));
    var naikRank = Math.max(18, Math.round((32 + Math.random() * 68) * (cantikSk / 75) * multLuar));
    kl.pornstarRank = Math.max(1, (kl.pornstarRank || 7800) - naikRank);
    kl.videoRilis = kl.videoRilis || [];
    var idBaru = 'phvid_' + hariKe + '_' + Math.floor(Math.random() * 9999);
    var jdwFallback = hitungJadwalSyutingRealistis(totSesi, castPs.length, idBaru);
    var vidMen = tw.videoMenit || jdwFallback.videoMenit;
    var sytMen = tw.durasiMenit || jdwFallback.syutingMenit;
    var penBaru = hitungPenetrasiSesi(vidMen, totSesi, true, idBaru);
    if (opsi && opsi.livePenetrasiDetik > 0) {
      penBaru.penetrasiDetik = Math.min(penBaru.totalDetik, Math.max(60, Math.round(opsi.livePenetrasiDetik)));
      penBaru.penetrasiHms = formatHmsDetik(penBaru.penetrasiDetik);
      penBaru.penetrasiTeks = formatJamTerbang(penBaru.penetrasiDetik, true);
    }
    var recVid = {
      id: idBaru,
      judul: buatJudulVideoPornhub(kl, tw.phNama, tw.negaraNama || 'Indonesia', castNames, totSesi, formatMenitDurasi(vidMen)),
      hari: hariKe, phId: tw.phId, phNama: tw.phNama, negaraId: tw.negaraId || 'id',
      negaraNama: tw.negaraNama || 'Indonesia', bendera: tw.bendera || '🇮🇩',
      cast: castNames, sesi: totSesi,
      durasiJam: Math.round((vidMen / 60) * 100) / 100,
      durasiMenit: vidMen,
      durasiTeks: formatHmsDetik(vidMen * 60),
      durasiSyutingMenit: sytMen,
      durasiSyutingTeks: formatMenitDurasi(sytMen),
      honor: tw.honor || 0,
      totalDetik: penBaru.totalDetik, penetrasiDetik: penBaru.penetrasiDetik,
      foreplayDetik: penBaru.foreplayDetik, jedaDetik: penBaru.jedaDetik,
      jumlahJeda: opsi && opsi.jumlahJeda != null ? opsi.jumlahJeda : penBaru.jumlahJeda,
      penetrasiHms: penBaru.penetrasiHms, penetrasiTeks: penBaru.penetrasiTeks,
      _hbSynced: true,
      views: viewsVid, thumbSeed: Math.floor(Math.random() * 6)
    };
    kl.videoRilis.unshift(recVid);
    siapkanJamTerbangPornstar(kl, S);
    kl.pornstarDetikHB += penBaru.penetrasiDetik;
    if (kl.pornstarJamRincian) {
      kl.pornstarJamRincian.videoCount = (kl.pornstarJamRincian.videoCount || 0) + 1;
      kl.pornstarJamRincian.totalVideoDetik = (kl.pornstarJamRincian.totalVideoDetik || 0) + penBaru.totalDetik;
      kl.pornstarJamRincian.foreplayDetik = (kl.pornstarJamRincian.foreplayDetik || 0) + penBaru.foreplayDetik;
      kl.pornstarJamRincian.jedaDetik = (kl.pornstarJamRincian.jedaDetik || 0) + penBaru.jedaDetik;
      kl.pornstarJamRincian.penetrasiDetik = (kl.pornstarJamRincian.penetrasiDetik || 0) + penBaru.penetrasiDetik;
    }
    if (kl.videoRilis.length > 30) kl.videoRilis.length = 30;
    if (tw.honor > 0) tambahUangIstri(kl, tw.honor, 'Honor ' + tw.phNama + ' (' + totSesi + ' sesi)', S);
    S.citraPornstar = Math.min(100, Math.max(20, (S.citraPornstar || 18) + (tw.phId !== 'ph_id' ? 4 : 3)));
    return castNames.join(', ');
  }

  function langkahSyutingPornstarIstri(S, dMenit) {
    var out = [];
    if (!S || !Array.isArray(S.keluarga)) return out;
    var nowMen = (S.hari || 0) * 1440 + Math.floor(S.menit || 0);
    S.keluarga.forEach(function (kl) {
      if (!kl || !adalahPasangan(kl)) return;
      if (kl.phLuar && !kl.kontrakKerja && !kl.kerja) {
        kl.phLuar = null; kl.phAktif = null; kl.tawaranPh = null; kl.tawaranPhLuar = null;
        kl.pamitSyuting = null; kl.sedangSyuting = null; kl.sedangSyutingSampai = null; kl._syutingBerikutMenit = null;
        if (S.kunjunganIstriLn && S.kunjunganIstriLn.pasId === kl.id) S.kunjunganIstriLn = null;
      }
      if (!isIstriPornstar(kl)) return;
      if (apakahPasanganSedangIkut(S, kl)) return; /* P665: tidak pamit syuting studio jika sedang ikut di mobil/hotel bersama pemain */
      siapkanKeuanganIstri(kl, S);
      if (kl.cutiHamil) return;
      if (kl.sedangSyutingSampai && nowMen < kl.sedangSyutingSampai) return;
      if (kl.sedangSyuting && nowMen >= kl.sedangSyuting.sampaiMenit) kl.sedangSyuting = null;
      if (kl.pamitSyuting) {
        if ((nowMen - (kl.pamitSyuting.jamBuat || 0)) >= 360) {
          kl.pamitSyuting = null;
          kl._syutingBerikutMenit = nowMen + 240 + Math.floor(Math.random() * 480);
        }
        return;
      }
      if (!kl._syutingBerikutMenit || kl._syutingBerikutMenit > nowMen + 2880) {
        kl._syutingBerikutMenit = nowMen + 180 + Math.floor(Math.random() * 540);
        return;
      }
      if (nowMen >= kl._syutingBerikutMenit) {
        kl.pamitSyuting = buatTawaranSyutingIstri(S, kl, nowMen);
        var pS = kl.pamitSyuting;
        out.push('📱 ' + kl.nama + ' pamit syuting studio ' + (pS.durasiSyutingTeks || '2 jam') + ' (' + pS.sesi + ' sesi · video ~' + (pS.videoDurasiLabel || '1 jam') + ') di ' + pS.phNama + ' bersama ' + pS.cast.map(function (c) { return c.nama; }).join(', ') + ' — tunggu izinmu!');
      }
    });
    return out;
  }

  function responPamitSyutingIstri(S, pasId, aksi, opsi) {
    var ps = (S.keluarga || []).filter(function (k) { return k.id === pasId && adalahPasangan(k); })[0];
    if (!ps || !ps.pamitSyuting) return 'Tidak ada permintaan izin syuting saat ini.';
    var p = ps.pamitSyuting;
    ps.pamitSyuting = null;
    var nowMen = (S.hari || 0) * 1440 + Math.floor(S.menit || 0);
    if (aksi === 'cuti') {
      ps.cutiHamil = true;
      return { ok: true, teks: '🛑 Kamu meminta ' + ps.nama + ' mengambil cuti hamil & istirahat di rumah sampai melahirkan demi keselamatan bayi.' };
    }
    if (aksi === 'larang') {
      ps._syutingBerikutMenit = nowMen + 360 + Math.floor(Math.random() * 600);
      ps.bahagia = Math.max(25, (ps.bahagia || 75) - 2);
      return { ok: true, teks: '🚫 Kamu melarang ' + ps.nama + ' berangkat syuting kali ini. Dia membatalkan jadwalnya.' };
    }
    var durSyt = Math.max(120, p.durasiMenit || 120);
    var namaCast = (opsi && opsi.deferCatat)
      ? (p.cast || []).map(function (c) { return c.nama; }).join(', ')
      : catatSyutingPornstarIstri(S, ps, S.hari || 0, p);
    ps.sedangSyutingSampai = nowMen + durSyt;
    ps.sedangSyuting = {
      id: p.id, phId: p.phId, phNama: p.phNama, negaraId: p.negaraId, negaraNama: p.negaraNama, bendera: p.bendera, kota: p.kota || '',
      cast: p.cast || [], jmlOrg: p.jmlOrg || 1, sesi: p.sesi || 2,
      durasiMenit: durSyt, durasiSyutingTeks: p.durasiSyutingTeks || formatMenitDurasi(durSyt),
      videoMenit: p.videoMenit || 60, videoDurasiLabel: p.videoDurasiLabel || formatMenitDurasi(p.videoMenit || 60),
      honor: p.honor || 0, mulaiMenit: nowMen, sampaiMenit: nowMen + durSyt,
      sudahCatat: !(opsi && opsi.deferCatat)
    };
    ps._syutingBerikutMenit = nowMen + durSyt + (300 + Math.floor(Math.random() * 720)); /* jeda setelah syuting selesai */
    var pesanHamil = '';
    if (p.risikoHamil7Bln && ps.hamil) {
      if (Math.random() < 0.28) {
        ps.hamil = null;
        ps.bahagia = Math.max(15, (ps.bahagia || 70) - 28);
        pesanHamil = ' 💔 PERINGATAN: Karena memaksakan syuting saat hamil 7 bulan+, ' + ps.nama + ' mengalami keguguran!';
      } else {
        pesanHamil = ' ⚠️ Kondisi kehamilan 7+ bulan cukup melemahkan setelah syuting, pertimbangkan cuti hamil.';
      }
    }
    return {
      ok: true,
      jadwal: ps.sedangSyuting,
      teks: '🎬 ' + ps.nama + ' syuting ' + (p.durasiSyutingTeks || formatMenitDurasi(durSyt)) + ' (' + p.sesi + ' sesi · video ~' + (p.videoDurasiLabel || formatMenitDurasi(p.videoMenit || 60)) + ') bersama ' + namaCast + ' di ' + p.phNama + ' (Tayang di ' + p.negaraNama + ' · +' + rp(p.honor) + ').' + pesanHamil
    };
  }

  /* Siapkan jadwal nonton langsung di studio saat suami mengunjungi istri atau mengantar ke set PH */
  function mulaiSaksikanSyutingStudio(S, pasId) {
    var ps = (S.keluarga || []).filter(function (k) { return k && k.id === pasId && adalahPasangan(k); })[0] || pasanganAktif(S);
    if (!ps || !isIstriPornstar(ps)) return 'Pasangan belum berkarir di studio film dewasa.';
    var nowMen = (S.hari || 0) * 1440 + Math.floor(S.menit || 0);
    if (ps.pamitSyuting) {
      var resP = responPamitSyutingIstri(S, ps.id, 'izinkan', { deferCatat: true });
      if (!resP || !resP.ok) return resP || 'Gagal masuk studio.';
      return { ok: true, pasangan: ps, jadwal: resP.jadwal, sudahCatat: false };
    }
    if (ps.sedangSyuting && nowMen < (ps.sedangSyuting.sampaiMenit || 0)) {
      var sisaM = Math.max(30, ps.sedangSyuting.sampaiMenit - nowMen);
      return { ok: true, pasangan: ps, jadwal: Object.assign({}, ps.sedangSyuting, { sisaMenit: sisaM }), sudahCatat: !!ps.sedangSyuting.sudahCatat };
    }
    var twBaru = buatTawaranSyutingIstri(S, ps, nowMen);
    ps.sedangSyutingSampai = nowMen + twBaru.durasiMenit;
    ps.sedangSyuting = {
      id: twBaru.id, phId: twBaru.phId, phNama: twBaru.phNama, negaraId: twBaru.negaraId, negaraNama: twBaru.negaraNama, bendera: twBaru.bendera, kota: twBaru.kota || '',
      cast: twBaru.cast || [], jmlOrg: twBaru.jmlOrg || 1, sesi: twBaru.sesi || 2,
      durasiMenit: twBaru.durasiMenit, durasiSyutingTeks: twBaru.durasiSyutingTeks,
      videoMenit: twBaru.videoMenit, videoDurasiLabel: twBaru.videoDurasiLabel,
      honor: twBaru.honor || 0, mulaiMenit: nowMen, sampaiMenit: nowMen + twBaru.durasiMenit,
      sudahCatat: false
    };
    ps._syutingBerikutMenit = nowMen + twBaru.durasiMenit + 360;
    return { ok: true, pasangan: ps, jadwal: ps.sedangSyuting, sudahCatat: false };
  }

  function lanjutKarirPornstarPascaLahir(S, pasId) {
    var ps = (S.keluarga || []).filter(function (k) { return k.id === pasId && adalahPasangan(k); })[0];
    if (!ps) return 'Pasangan tidak ditemukan.';
    ps.cutiHamil = false;
    var nowMen = (S.hari || 0) * 1440 + Math.floor(S.menit || 0);
    ps._syutingBerikutMenit = nowMen + 120;
    return { ok: true, teks: '🎬 ' + ps.nama + ' kembali aktif berkarir di dunia studio dewasa!' };
  }

  function tawarkanPhLuarIstri(S, pasId, phIdOpt) {
    var ps = (S.keluarga || []).filter(function (k) { return k.id === pasId && adalahPasangan(k); })[0];
    if (!ps || !isIstriPornstar(ps)) return 'Pasangan belum berkarier di studio dewasa.';
    var nSkrg = S.hari || 0;
    if (ps.tawaranPh) return { ok: true, tawaran: ps.tawaranPh, teks: (ps.tawaranPh.bendera || '🌏') + ' Masih ada tawaran kontrak di ' + ps.tawaranPh.phNama + ' yang menunggu keputusanmu!' };
    var kontrakLnHabis = !!(ps.phLuar && nSkrg >= (ps.phLuar.sampaiHari || 0));
    if (ps.phLuar && !kontrakLnHabis && phIdOpt !== '__perpanjang__') {
      var sisaHr = Math.max(1, (ps.phLuar.sampaiHari || nSkrg) - nSkrg);
      return '⏳ ' + ps.nama + ' masih terikat kontrak aktif di ' + ps.phLuar.phNama + ' (' + ps.phLuar.negaraNama + ', sisa ' + sisaHr + ' hari). Tunggu kontrak selesai sebelum kontrak PH lain!';
    }
    if (kontrakLnHabis || phIdOpt === '__perpanjang__') {
      if (!ps.phLuar) return 'Tidak ada kontrak luar negeri yang sedang berakhir.';
      var phCur = cariPhDunia(ps.phLuar.phId);
      var durEx = 1 + Math.floor(Math.random() * 3);
      var gajiLama = ps.phLuar.gajiBln || phCur.gajiBlnMin;
      var naikRatio = 1.08 + Math.random() * 0.12;
      var gajiEx = Math.min(Math.round(phCur.gajiBlnMax * 1.25), Math.round((gajiLama * naikRatio) / 500000) * 500000);
      gajiEx = Math.max(gajiLama + 500000, gajiEx);
      ps.tawaranPh = {
        isPerpanjangan: true,
        phId: phCur.id, phNama: phCur.nama, negaraId: phCur.negaraId, negaraNama: phCur.negaraNama,
        kota: phCur.kota, bendera: phCur.bendera, durasiBln: durEx, durasiHari: durEx * 30,
        gajiLama: gajiLama, gajiBln: gajiEx, tiketPP: phCur.tiketPP, biayaHari: phCur.biayaHari,
        honorMin: phCur.honorMin, honorMax: phCur.honorMax
      };
      return { ok: true, tawaran: ps.tawaranPh, teks: phCur.bendera + ' Kontrak ' + ps.nama + ' di ' + phCur.nama + ' selesai! Studio menawari perpanjangan +' + durEx + ' bln (' + rp(gajiEx) + '/bln). Putuskan: perpanjang atau suruh pulang dulu!' };
    }
    var luarList = PH_DUNIA_ISTRI.filter(function (x) { return x.luar; });
    var ph = phIdOpt ? cariPhDunia(phIdOpt) : luarList[Math.floor(Math.random() * luarList.length)];
    if (!ph) return 'PH tujuan tidak ditemukan.';
    var durBln = 1 + Math.floor(Math.random() * 3); /* 1-3 bulan */
    var rankInfo = siapkanRankingPornstar(ps, S);
    var bonusRank = rankInfo && rankInfo.rank <= 500 ? 1.2 : rankInfo && rankInfo.rank <= 2000 ? 1.1 : 1.0;
    var gajiBaru = ph.gajiBlnMin + Math.floor(Math.random() * Math.max(1, ((ph.gajiBlnMax - ph.gajiBlnMin) / 500000 + 1))) * 500000;
    var gajiFinal = Math.round((gajiBaru * bonusRank) / 500000) * 500000;
    ps.tawaranPh = {
      isPerpanjangan: false,
      phId: ph.id, phNama: ph.nama, negaraId: ph.negaraId, negaraNama: ph.negaraNama,
      kota: ph.kota, bendera: ph.bendera, durasiBln: durBln, durasiHari: durBln * 30,
      gajiBln: gajiFinal, tiketPP: ph.tiketPP, biayaHari: ph.biayaHari,
      honorMin: ph.honorMin, honorMax: ph.honorMax
    };
    return { ok: true, tawaran: ps.tawaranPh, teks: ph.bendera + ' ' + ph.nama + ' (' + ph.negaraNama + ') menawari ' + ps.nama + ' kontrak ' + durBln + ' bulan (Gaji ' + rp(gajiFinal) + '/bln, video tayang di ' + ph.negaraNama + '). Putuskan izinmu di menu Keluarga!' };
  }

  function responTawaranPhIstri(S, pasId, terima) {
    var ps = (S.keluarga || []).filter(function (k) { return k.id === pasId && adalahPasangan(k); })[0];
    if (!ps || !ps.tawaranPh) return 'Tidak ada tawaran PH luar negeri saat ini.';
    var tw = ps.tawaranPh;
    ps.tawaranPh = null;
    var nSkrg = S.hari || 0;
    if (!terima) {
      ps._cooldownTawarPhSampai = nSkrg + 12;
      if (tw.isPerpanjangan) {
        ps.phLuar = null;
        ps.phAktif = { id: 'ph_id', nama: 'Studio Nusantara Dewasa', negaraId: 'id', negaraNama: 'Indonesia', bendera: '🇮🇩' };
        if (S.kunjunganIstriLn && S.kunjunganIstriLn.pasId === ps.id) S.kunjunganIstriLn = null;
        if (ps.kontrakKerja) ps.kontrakKerja.gajiBln = Math.min(ps.kontrakKerja.gajiBln || 15000000, 15000000);
        if (ps.kerja) ps.kerja.gaji = (ps.kontrakKerja && ps.kontrakKerja.gajiBln) || 12000000;
        return { ok: true, teks: '🏠 Kamu menolak perpanjangan di ' + tw.phNama + '. ' + ps.nama + ' selesai kontrak dan terbang pulang dulu ke Indonesia!' };
      }
      return { ok: true, teks: '🙅 Kamu menolak tawaran kontrak ' + tw.phNama + ' (' + tw.negaraNama + '). ' + ps.nama + ' tetap di studio saat ini.' };
    }
    ps.phLuar = {
      phId: tw.phId, phNama: tw.phNama, negaraId: tw.negaraId, negaraNama: tw.negaraNama,
      kota: tw.kota, bendera: tw.bendera,
      mulaiHari: tw.isPerpanjangan && ps.phLuar ? ps.phLuar.mulaiHari : nSkrg,
      sampaiHari: nSkrg + tw.durasiHari,
      tiketPP: tw.tiketPP, biayaHari: tw.biayaHari, gajiBln: tw.gajiBln
    };
    ps.phAktif = { id: tw.phId, nama: tw.phNama, negaraId: tw.negaraId, negaraNama: tw.negaraNama, bendera: tw.bendera };
    if (ps.kontrakKerja) {
      ps.kontrakKerja.gajiBln = tw.gajiBln;
      ps.kontrakKerja.selesaiHari = Math.max(ps.kontrakKerja.selesaiHari || 0, nSkrg + tw.durasiHari);
    }
    if (ps.kerja) ps.kerja.gaji = tw.gajiBln;
    var nowMen = nSkrg * 1440 + Math.floor(S.menit || 0);
    ps._syutingBerikutMenit = nowMen + 180;
    return { ok: true, teks: tw.bendera + (tw.isPerpanjangan ? ' Kontrak diperpanjang +' : ' Izin diberikan! ' + ps.nama + ' berangkat kontrak ') + tw.durasiBln + ' bln di ' + tw.phNama + ' (' + tw.negaraNama + ', gaji ' + rp(tw.gajiBln) + '/bln)!' };
  }

  function hitungEstimasiTerbangPh(S, ph) {
    var jam = +(ph && ph.jamTerbang) || 4;
    var durMnt = Math.max(120, Math.round(jam * 60));
    var h0 = (S && S.hari) || 0, m0 = Math.floor((S && S.menit) || 480);
    var totTiba = h0 * 1440 + m0 + durMnt;
    var hariTiba = Math.floor(totTiba / 1440);
    var menitTiba = totTiba % 1440;
    return {
      jamTerbang: jam,
      menitTerbang: durMnt,
      transit: (ph && ph.transit) || 'Penerbangan Internasional',
      hariBerangkat: h0,
      menitBerangkat: m0,
      hariTiba: hariTiba,
      menitTiba: menitTiba,
      selisihHari: hariTiba - h0
    };
  }

  function kunjungiIstriPhLuar(S, pasId, hariNginap) {
    var ps = (S.keluarga || []).filter(function (k) { return k.id === pasId && adalahPasangan(k); })[0];
    if (!ps || !ps.phLuar) return 'Pasangan sedang tidak dikontrak PH luar negeri.';
    var ph = cariPhDunia(ps.phLuar.phId);
    var hNg = Math.max(1, Math.min(14, Math.round(+hariNginap || 3)));
    var biaya = (ph.tiketPP || 10000000) + hNg * (ph.biayaHari || 1500000);
    /* Tiket penerbangan internasional + hotel dari Indonesia dibayar dalam Rupiah (bank/rekening/cash IDR) */
    if (!g.KK_UANG || g.KK_UANG.bayarPilihan(S, biaya, 'Terbang kunjungi ' + ps.nama + ' di ' + ps.phLuar.negaraNama + ' (' + hNg + ' hr)', S._metodeBayar || 'bank', { rp: true }) !== true) {
      return 'Saldo tidak cukup untuk tiket pesawat + akomodasi ' + hNg + ' hari (' + rp(biaya) + ').';
    }
    var estT = hitungEstimasiTerbangPh(S, ph);
    if (S.ojek) S.ojek.online = false;
    if (S.travel) S.travel.aktif = false;
    S.tamuRumah = null;
    if (S.diri) S.diri.posisi = 'kos';
    S.kunjunganIstriLn = {
      pasId: ps.id, pasNama: ps.nama, phId: ps.phLuar.phId, phNama: ps.phLuar.phNama,
      negaraId: ps.phLuar.negaraId, negaraNama: ps.phLuar.negaraNama, kota: ps.phLuar.kota,
      bendera: ps.phLuar.bendera, hariNginap: hNg,
      berangkatHari: estT.hariBerangkat,
      mulaiHari: estT.hariTiba,
      sampaiHari: estT.hariTiba + hNg,
      jamTerbang: estT.jamTerbang,
      transit: estT.transit
    };
    return {
      ok: true, biaya: biaya, menit: estT.menitTerbang, estimasi: estT,
      teks: '✈️ Terbang ' + estT.jamTerbang + ' jam (' + estT.transit + ') & tiba di apartemen ' + ps.nama + ' di ' + ps.phLuar.kota + ', ' + ps.phLuar.negaraNama + ' untuk ' + hNg + ' hari (' + rp(biaya) + ')!'
    };
  }

  function pulangDariPhLuar(S) {
    if (!S || !S.kunjunganIstriLn) return 'Kamu tidak sedang berkunjung ke luar negeri.';
    var kn = S.kunjunganIstriLn;
    var ph = cariPhDunia(kn.phId);
    var estP = hitungEstimasiTerbangPh(S, ph);
    var negN = kn.negaraNama || 'luar negeri';
    S.kunjunganIstriLn = null;
    if (S.diri) S.diri.posisi = 'kos';
    return { ok: true, menit: estP.menitTerbang, estimasi: estP, teks: '✈️ Penerbangan pulang ' + estP.jamTerbang + ' jam (' + estP.transit + ') dari ' + negN + ' mendarat kembali di Indonesia.' };
  }

  function cekLdrHarian(S, nBaru) {
    var kabar = [];
    if (!S || !S.keluarga) return kabar;
    var tglB = KAL.tgl(nBaru);
    /* P340: Adik perempuan dewasa bisa otomatis mulai pacaran dengan NPC lain */
    S.keluarga.forEach(function (ad) {
      if (!ad || ad.peran !== 'adik' || ad.gender !== 'cewek') return;
      if (KAL.usia(nBaru, ad.tglLahir) < 18) return;
      if (!ad.pacarNpc && Math.random() < 0.35) {
        var rPc = carikanPacarAdik(S, ad.id);
        if (rPc && rPc.ok) kabar.push(rPc.teks);
      }
      if (ad.pacarNpc && (ad.hb || 20) >= 65 && Math.random() < 0.45) {
        ad.hb = 15;
        ad.pacarNpc.hbBersama = (ad.pacarNpc.hbBersama || 0) + 1;
        ad.pernahHb = (ad.pernahHb || 0) + 1;
        if (g.KK_TEMAN && g.KK_TEMAN.catatRiwayatHbNpc) g.KK_TEMAN.catatRiwayatHbNpc(ad, ad.pacarNpc.id, ad.pacarNpc.nama, nBaru);
      }
    });
    var kotaSkrg = S.kota || (S.rumah && S.rumah.wilayah && S.rumah.wilayah.kabId) || 'pontianak';
    var namaKotaSkrg = _namaKotaLdr(S, kotaSkrg);
    var negAktL = (g.KK_LN && g.KK_LN.negaraAktif) ? g.KK_LN.negaraAktif(S) : 'id';
    var acakNamaNeg = function (gdr) {
      if (g.KK_NAMA && g.KK_NAMA.acak) return g.KK_NAMA.acak(S, { gender: gdr, negara: negAktL });
      return gdr === 'cewek' ? 'Nadia Putri' : 'Rama Wijaya';
    };

    /* Penggemar cewek muda (< 25 thn) tertarik pada suami seorang pornstar -> ajak HB gratis (suka sama suka, Rp0) */
    var citraPsSuami = suamiPornstarCitra(S);
    if (citraPsSuami > 0 && !S.hadiahMasuk && S._ajakanFansHari !== nBaru && Math.random() < (0.16 + citraPsSuami * 0.0025)) {
      var uFans = 19 + Math.floor(Math.random() * 6); /* 19-24 tahun (< 25) */
      var nmFans = acakNamaNeg('cewek');
      var thnSkrg = (KAL && KAL.tgl) ? KAL.tgl(nBaru).y : 2020;
      var tpFans = (g.KK_KARAKTER_ED && g.KK_KARAKTER_ED.acak) ? g.KK_KARAKTER_ED.acak('cewek') : null;
      var dafT = (g.KK_TEMAN && g.KK_TEMAN.siap) ? g.KK_TEMAN.siap(S) : (S.teman = S.teman || []);
      var tmFans = dafT.filter(function (t) { return t && t.gender === 'cewek' && (g.KK_KAL ? g.KK_KAL.usia(nBaru, t.tglLahir) : 25) < 25; });
      var chosenF = tmFans.length && Math.random() < 0.45 ? tmFans[Math.floor(Math.random() * tmFans.length)] : null;
      if (!chosenF) {
        chosenF = {
          id: 'fans_' + nBaru + '_' + Math.floor(Math.random() * 9999),
          nama: nmFans, gender: 'cewek', peran: 'teman',
          tglLahir: (thnSkrg - uFans) + '-06-14',
          kerja: 'Mahasiswi / Penggemar', bio: 'Ngefans sama aura suami aktris terkenal — pengen dekat tanpa pamrih.',
          sifat: 'santai_hb', hubungan: 78, perasaan: 76, hb: 92, fansPornstarSuami: true,
          tampilan: tpFans
        };
        dafT.push(chosenF);
      } else {
        chosenF.hb = Math.max(85, chosenF.hb || 85);
        chosenF.hubungan = Math.max(75, chosenF.hubungan || 75);
        chosenF.fansPornstarSuami = true;
      }
      var uCho = (KAL && KAL.usia) ? KAL.usia(nBaru, chosenF.tglLahir) : uFans;
      S._ajakanFansHari = nBaru;
      S.hadiahMasuk = {
        id: 'fans_' + nBaru + '_' + chosenF.id,
        dariId: chosenF.id, dariNama: chosenF.nama, gender: 'cewek', usia: uCho,
        tampilan: chosenF.tampilan, peran: 'Cewek Muda ' + uCho + ' thn · Gratis (Suka Sama Suka)',
        jenis: 'ajak_hb_gratis', nilai: 0,
        judul: '🔥 Ajakan Gratis (Suka Sama Suka) · ' + chosenF.nama + ' (' + uCho + ' thn)',
        pesan: '"Kak, aku tahu istrimu pornstar terkenal... auramu bikin aku penasaran banget! Mau ketemuan HB gratis sama aku hari ini? Suka sama suka, Rp0 kok!"'
      };
      kabar.push('🔥 Pesona suami pornstar memikat ' + chosenF.nama + ' (' + uCho + ' thn)! Dia mengajakmu HB gratis (suka sama suka). Cek notifikasi atas!');
    }

    if (S.kunjunganIstriLn && nBaru >= S.kunjunganIstriLn.sampaiHari) {
      kabar.push('✈️ Masa kunjunganmu menemui ' + S.kunjunganIstriLn.pasNama + ' di ' + S.kunjunganIstriLn.negaraNama + ' selesai. Kamu kembali ke Indonesia.');
      S.kunjunganIstriLn = null;
    }

    S.keluarga.forEach(function (kl) {
      if (!kl || !adalahPasangan(kl)) return;
      var sedangLdr = !!(kl.ldr && kl.ldr.aktif) || (kabDi(S) !== kotaSkrg) || !!kl.phLuar;

      /* Kehidupan & keuangan mandiri istri: bebas membelanjakan uangnya sesuka hati + kadang beli kebutuhan rumah */
      siapkanKeuanganIstri(kl, S);
      var keuI = kl.keuangan || { dompet: 0, tabungan: 0 };
      var istriBersamaSkrg = apakahPasanganBersamaPemain(S, kl);
      var istriIkutJalan = apakahPasanganSedangIkut(S, kl);
      var istriDiRumahDom = !sedangLdr && !istriIkutJalan && !kl.phLuar && kotaKeluarga(S, kl) === S.kota;
      if ((keuI.dompet + keuI.tabungan) >= 120000 && Math.random() < 0.85) {
        var aktivitasBelanja = [
          { ket: 'Skincare & perawatan wajah klinik', min: 220000, max: 750000, bah: 4, cantikNaik: 1 },
          { ket: 'Belanja fashion, tas & parfum', min: 280000, max: 1100000, bah: 4 },
          { ket: 'Ngopi & hangout bersama sahabat', min: 95000, max: 320000, bah: 3 },
          { ket: 'Fitness & pilates studio', min: 150000, max: 380000, bah: 3 }
        ];
        if (istriDiRumahDom) {
          aktivitasBelanja.push(
            { ket: 'Belanja sembako, daging & isi kulkas rumah', min: 165000, max: 480000, bah: 4, rumahSembako: true },
            { ket: 'Beli galon, LPG, sabun & kebutuhan rumah tangga', min: 110000, max: 260000, bah: 3, rumahStok: true }
          );
        }
        if (istriBersamaSkrg || istriDiRumahDom) {
          aktivitasBelanja.push({ ket: 'Beri hadiah & traktir suami', min: 200000, max: 650000, bah: 5, kadoSuami: true });
        }
        var ab = aktivitasBelanja[Math.floor(Math.random() * aktivitasBelanja.length)];
        var nomAb = Math.round((ab.min + Math.random() * (ab.max - ab.min)) / 10000) * 10000;
        if (pakaiUangIstri(kl, nomAb, ab.ket, S)) {
          kl.bahagia = Math.min(100, (kl.bahagia || 75) + ab.bah);
          if (ab.cantikNaik) {
            kl.kecantikan = Math.min(100, skorKecantikanIstri(S, kl) + ab.cantikNaik);
          }
          if (ab.rumahStok) {
            var kbI = siapkanKebutuhanRumah(S);
            kbI.galon = (kbI.galon || 0) + 19;
            kbI.lpg = (kbI.lpg || 0) + 6;
            kbI.sabun = (kbI.sabun || 0) + 12;
            kbI.deterjen = (kbI.deterjen || 0) + 8;
            kabar.push('🛒 ' + kl.nama + ' membelikan stok galon, gas LPG, sabun & deterjen untuk rumah (' + rp(nomAb) + ')!');
          } else if (ab.rumahSembako) {
            if (S.diri) { S.diri.kenyang = batas((S.diri.kenyang || 60) + 18); S.diri.imun = Math.min(100, (S.diri.imun == null ? 75 : S.diri.imun) + 4); }
            if (S.rumahTangga) S.rumahTangga.aktifSampai = Math.max(S.rumahTangga.aktifSampai || 0, nBaru + 2);
            kabar.push('🍲 ' + kl.nama + ' belanja bahan makanan & lauk segar untuk mengisi kulkas rumah (' + rp(nomAb) + ').');
          } else if (ab.kadoSuami && S.uang) {
            var untukSuami = Math.round(nomAb * 0.65);
            S.uang.dompet = (S.uang.dompet || 0) + untukSuami;
            kabar.push('💝 ' + kl.nama + ' memakai uangnya untuk mentraktir & memberi jajan padamu (+' + rp(untukSuami) + ').');
          }
        }
      }
      /* Gaya hidup & belanja mandiri istri pakai uangnya sendiri (ganti HP flagship, beli barang branded, tanpa minta ke suami) */
      var danaIstriTot = (keuI.dompet || 0) + (keuI.tabungan || 0);
      if (!Array.isArray(kl.koleksiBranded)) kl.koleksiBranded = [];
      var katalogHpIstri = [
        { tahun: 2019, bln: 9, nama: 'iPhone 11 Pro Max', harga: 19999000 },
        { tahun: 2020, bln: 3, nama: 'Samsung Galaxy S20 Ultra', harga: 18499000 },
        { tahun: 2020, bln: 11, nama: 'iPhone 12 Pro Max', harga: 20500000 },
        { tahun: 2021, bln: 2, nama: 'Samsung Galaxy S21 Ultra', harga: 18999000 },
        { tahun: 2022, bln: 9, nama: 'iPhone 14 Pro Max', harga: 22999000 },
        { tahun: 2023, bln: 2, nama: 'Samsung Galaxy S23 Ultra', harga: 19999000 },
        { tahun: 2023, bln: 9, nama: 'iPhone 15 Pro Max', harga: 24500000 },
        { tahun: 2024, bln: 9, nama: 'iPhone 16 Pro Max', harga: 25500000 },
        { tahun: 2025, bln: 2, nama: 'Samsung Galaxy S25 Ultra', harga: 23500000 },
        { tahun: 2025, bln: 4, nama: 'HUAWEI Mate XT Tri-Fold', harga: 52999000 }
      ];
      var blnKalAbs = tglB.y * 12 + (tglB.m || 1);
      if (kl.hpPribadi && kl.hpPribadi.nama) {
        var hpMeta = katalogHpIstri.filter(function (hp) { return hp.nama === kl.hpPribadi.nama; })[0];
        if (hpMeta && blnKalAbs < (hpMeta.tahun * 12 + hpMeta.bln)) {
          var hpRilisSkrg = katalogHpIstri.filter(function (hp) { return (hp.tahun * 12 + hp.bln) <= blnKalAbs; });
          var hpCocok = hpRilisSkrg[hpRilisSkrg.length - 1] || katalogHpIstri[0];
          kl.hpPribadi = { nama: hpCocok.nama, harga: hpCocok.harga, tahun: hpCocok.tahun, bln: hpCocok.bln, hari: kl.hpPribadi.hari || nBaru };
        }
      }
      var hpTersedia = katalogHpIstri.filter(function (hp) { return (hp.tahun * 12 + hp.bln) <= blnKalAbs; });
      if (hpTersedia.length && Math.random() < 0.14) {
        var targetHp = hpTersedia[hpTersedia.length - 1];
        if (hpTersedia.length >= 2 && Math.random() < 0.45) targetHp = hpTersedia[hpTersedia.length - 2];
        var sdhPunyaHpSama = kl.hpPribadi && kl.hpPribadi.nama === targetHp.nama;
        var blnHpLama = kl.hpPribadi ? ((kl.hpPribadi.tahun || 0) * 12 + (kl.hpPribadi.bln || (kl.hpPribadi.nama === 'iPhone 12 Pro Max' ? 11 : 1))) : 0;
        var blnTargetHp = targetHp.tahun * 12 + targetHp.bln;
        if (!sdhPunyaHpSama && blnHpLama < blnTargetHp && danaIstriTot >= targetHp.harga * 1.35) {
          if (pakaiUangIstri(kl, targetHp.harga, 'Beli HP flagship: ' + targetHp.nama, S)) {
            kl.hpPribadi = { nama: targetHp.nama, harga: targetHp.harga, tahun: targetHp.tahun, bln: targetHp.bln, hari: nBaru };
            kl.bahagia = Math.min(100, (kl.bahagia || 80) + 6);
            kabar.push('📱 ' + kl.nama + ' mengganti HP-nya menjadi ' + targetHp.nama + ' (' + rp(targetHp.harga) + ') pakai uangnya sendiri!');
            danaIstriTot -= targetHp.harga;
          }
        }
      }
      var katalogBrandedIstri = [
        { nama: 'Set Skincare & Parfum Chanel / Dior', harga: 6500000, bah: 4, ctk: 1 },
        { nama: 'Sepatu Christian Louboutin So Kate', harga: 15500000, bah: 5, ctk: 1 },
        { nama: 'Tas Louis Vuitton Neverfull MM', harga: 31500000, bah: 6, ctk: 1 },
        { nama: 'Jam Tangan Cartier Tank Must', harga: 56000000, bah: 7, ctk: 1 },
        { nama: 'Tas Dior Lady Dior Medium', harga: 68000000, bah: 7, ctk: 2 },
        { nama: 'Tas Chanel Classic Flap', harga: 86000000, bah: 8, ctk: 2 },
        { nama: 'Tas Hermès Birkin 25', harga: 148000000, bah: 10, ctk: 3 }
      ];
      if (Math.random() < 0.12) {
        var belumBranded = katalogBrandedIstri.filter(function (br) {
          return danaIstriTot >= br.harga * 1.45 && !kl.koleksiBranded.some(function (x) { return x && x.nama === br.nama; });
        });
        if (belumBranded.length) {
          var brPil = belumBranded[Math.floor(Math.random() * belumBranded.length)];
          if (pakaiUangIstri(kl, brPil.harga, 'Beli barang branded: ' + brPil.nama, S)) {
            kl.koleksiBranded.unshift({ nama: brPil.nama, harga: brPil.harga, hari: nBaru });
            if (kl.koleksiBranded.length > 15) kl.koleksiBranded.length = 15;
            kl.bahagia = Math.min(100, (kl.bahagia || 80) + brPil.bah);
            kl.kecantikan = Math.min(100, skorKecantikanIstri(S, kl) + (brPil.ctk || 1));
            kabar.push('👜 ' + kl.nama + ' membeli ' + brPil.nama + ' (' + rp(brPil.harga) + ') dari penghasilan & tabungannya sendiri!');
          }
        }
      }
      /* Sesekali istri inisiatif beli perabotan/kebutuhan kecil rumah yang belum dimiliki jika sedang di rumah & dananya lega */
      if (istriDiRumahDom && (keuI.dompet + keuI.tabungan) >= 4500000 && Math.random() < 0.14 && S.rumah && S.rumah.barang) {
        var kandidatPrb = ['karpet', 'dispenser', 'ricecooker', 'blender', 'rak_sepatu', 'gorden_blackout', 'airpurifier', 'mejarias'].filter(function (pid) { return !S.rumah.barang[pid]; });
        if (kandidatPrb.length) {
          var pidBeli = kandidatPrb[Math.floor(Math.random() * kandidatPrb.length)];
          var bObj = barang(pidBeli);
          if (bObj && pakaiUangIstri(kl, bObj.harga, 'Beli kebutuhan rumah: ' + bObj.nama, S)) {
            S.rumah.barang[pidBeli] = true;
            S.rumah.infoBarang = S.rumah.infoBarang || {};
            S.rumah.infoBarang[pidBeli] = { dibeli: nBaru, pakai: 0, hargaBeli: bObj.harga };
            kabar.push('🛋️ ' + kl.nama + ' berinisiatif membelikan "' + bObj.nama + '" (' + rp(bObj.harga) + ') pakai uangnya sendiri untuk mengisi rumah!');
          }
        }
      }

      /* 1. P288 + P378 + P665: Jika Bar HB istri penuh (>=95%), VCS/masturbasi HANYA jika sedang BERJAUHAN (bukan di sebelahmu di mobil/hotel/rumah!) */
      if ((kl.hb || 0) >= 95) {
        var bahKlHb = kl.bahagia == null ? 70 : kl.bahagia;
        if (istriBersamaSkrg) {
          kabar.push('💕 ' + kl.nama + ' berbisik manja di sebelahmu — sepertinya ingin segera beristirahat berdua di kamar/hotel.');
        } else if (bahKlHb >= 50 && Math.random() < 0.65) {
          kl.hb = Math.max(0, Math.round((kl.hb || 100) - 20));
          if (S.diri) S.diri.hb = Math.max(0, Math.round((S.diri.hb || 0) - 10));
          kl.bahagia = Math.min(100, bahKlHb + 1);
          kabar.push('📹💕 ' + kl.nama + ' mengajakmu VCS untuk melepas rindu! (Bar HB ' + kl.nama + ' −20% → ' + kl.hb + '%).');
        } else {
          var kurHb = 8 + Math.floor(Math.random() * 8); /* 8% - 15% */
          kl.hb = Math.max(0, Math.round((kl.hb || 100) - kurHb));
          kabar.push('🌙 ' + kl.nama + ' masturbasi sendiri di kamar untuk meredakan rindu (Bar HB −' + kurHb + '% → ' + kl.hb + '%).');
        }
      }

      /* 1b. Kontrak kerja istri, kontrak PH luar negeri, dan gaji bulanan masuk ke tabungan/dompet istri (juga bantu rumah tangga) */
      if (kl.phLuar && nBaru >= kl.phLuar.sampaiHari) {
        if (kl.cutiHamil || nBaru >= (kl.phLuar.sampaiHari + 5)) {
          var nmNegPlg = kl.phLuar.negaraNama;
          kl.phLuar = null;
          if (kl.tawaranPh && kl.tawaranPh.isPerpanjangan) kl.tawaranPh = null;
          kl.phAktif = { id: 'ph_id', nama: 'Studio Nusantara Dewasa', negaraId: 'id', negaraNama: 'Indonesia', bendera: '🇮🇩' };
          if (S.kunjunganIstriLn && S.kunjunganIstriLn.pasId === kl.id) S.kunjunganIstriLn = null;
          kabar.push('🏠 Kontrak luar negeri ' + kl.nama + ' di ' + nmNegPlg + ' selesai! Dia sudah terbang pulang ke rumah.');
        } else if (!kl.tawaranPh) {
          var rExt = tawarkanPhLuarIstri(S, kl.id, '__perpanjang__');
          if (rExt && rExt.ok && rExt.teks) kabar.push(rExt.teks);
        }
      } else if (isIstriPornstar(kl) && !kl.phLuar && !kl.tawaranPh && !kl.cutiHamil && nBaru >= (kl._cooldownTawarPhSampai || 0) && Math.random() < 0.08) {
        var rTw = tawarkanPhLuarIstri(S, kl.id);
        if (rTw && rTw.ok && rTw.teks) kabar.push(rTw.teks);
      }
      if (kl.kontrakKerja) {
        if (tglB.d === 1) {
          var gjK = kl.kontrakKerja.gajiBln || 12000000;
          tambahUangIstri(kl, gjK, 'Gaji bulanan ' + kl.kontrakKerja.nama, S);
          var setorKlg = Math.round(gjK * 0.25);
          if (S.bank) S.bank.saldo = (S.bank.saldo || 0) + setorKlg;
          kabar.push('💼 Gaji kontrak ' + kl.nama + ' cair (' + rp(gjK) + ' → dompet & tabungan pribadinya, ' + rp(setorKlg) + ' disisihkan ke kas keluarga).');
        }
        if (nBaru >= kl.kontrakKerja.selesaiHari) {
          var nmSls = kl.kontrakKerja.nama;
          kl.kontrakKerja = null; kl.kerja = null; kl.phLuar = null; kl.phAktif = null; kl.tawaranPh = null; kl.pamitSyuting = null; kl.sedangSyuting = null; kl.sedangSyutingSampai = null;
          if (S.kunjunganIstriLn && S.kunjunganIstriLn.pasId === kl.id) S.kunjunganIstriLn = null;
          kabar.push('✅ Kontrak kerja ' + kl.nama + ' sebagai ' + nmSls + ' telah berakhir resmi tanpa penalti.');
        }
      } else if (!kl.usulKerja && Math.random() < 0.04) {
        var usPil = KARIR_USUL_ISTRI[Math.floor(Math.random() * KARIR_USUL_ISTRI.length)];
        var usObj = Object.assign({}, usPil, { hariUsul: nBaru });
        if (usObj.jenis === 'pornstar') {
          usObj.gajiBln = 10000000 + Math.floor(Math.random() * 6) * 1000000;
          usObj.ket = 'Kontrak 6 bln · Gaji baru ' + rp(usObj.gajiBln) + '/bln · Denda putus Rp25jt';
        }
        kl.usulKerja = usObj;
        kabar.push('💼 ' + kl.nama + ' ingin melamar pekerjaan: ' + usObj.nama + ' (' + rp(usObj.gajiBln) + '/bln). Cek & putuskan izinnya di menu Keluarga!');
      }

      /* 2. P288: Cek adik/kakak/sepupu/pendamping yang tinggal serumah dengan pasangan -> 80% HB jika bar HB salah satu memuncak! */
      var daftarTemanSerumah = [];
      if (kl.ldr && kl.ldr.aktif && kl.ldr.pendamping) {
        var pd = kl.ldr.pendamping;
        var objPd = pd.tipe === 'keluarga'
          ? (S.keluarga || []).filter(function (x) { return x.id === pd.id; })[0]
          : (S.teman || []).filter(function (x) { return x.id === pd.id; })[0];
        if (objPd && objPd.gender !== kl.gender) daftarTemanSerumah.push({ obj: objPd, nama: objPd.nama, peran: pd.peranLabel || 'Pendamping LDR' });
      }
      /* Adik / Kakak / Sepupu lawan jenis dewasa yang tinggal serumah dengan pasangan di kota yang sama */
      var kotaKlSerumah = kotaKeluarga(S, kl);
      if (!kl.phLuar) {
        (S.keluarga || []).forEach(function (sd) {
          if (!sd || sd.id === kl.id || sd.phLuar) return;
          if (['adik', 'kakak', 'sepupu', 'adik_ipar', 'kakak_ipar'].indexOf(sd.peran) < 0) return;
          if (sd.gender === kl.gender) return;
          if (KAL.usia(nBaru, sd.tglLahir) < 17) return;
          if (kotaKeluarga(S, sd) !== kotaKlSerumah) return;
          if (!daftarTemanSerumah.some(function (u) { return u.obj.id === sd.id; })) {
            daftarTemanSerumah.push({ obj: sd, nama: sd.nama, peran: labelPeran(S, sd) });
          }
        });
      }
      if (!istriBersamaSkrg && daftarTemanSerumah.length && istriBolehHbLuar(S, kl) && (sedangLdr || (S.diri && S.diri.posisi !== 'kos'))) {
        for (var di = 0; di < daftarTemanSerumah.length; di++) {
          var tmS = daftarTemanSerumah[di];
          var hbPas = kl.hb || 55, hbTm = tmS.obj.hb || 30, hubPas = kl.bahagia == null ? 70 : kl.bahagia;
          var lamaHbS = nBaru - ((kl.ldr && kl.ldr.hariHbTerakhir) || kl.hariHbTerakhir || nBaru);
          var peluangSlg = adalahPasangan(kl) ? PELUANG_PASANGAN_LUAR : hubPas < 50 ? 0.18 : lamaHbS >= 10 ? 0.15 : 0.03;
          if ((hbPas >= 85 || (hubPas < 50 && hbPas >= 75)) && Math.random() < peluangSlg) {
              /* P316: Berjalan DIAM-DIAM tanpa notif ketahuan! Murni kebutuhan biologis — tambah riwayat HB & turunkan bar HB */
              kl.hb = kl.peran === 'istri' ? 28 : 10;
              tmS.obj.hb = 10;
              kl.pernahHb = (kl.pernahHb || 0) + 1;
              if (g.KK_TEMAN && g.KK_TEMAN.catatRiwayatHbNpc) {
                g.KK_TEMAN.catatRiwayatHbNpc(kl, tmS.obj.id || ('diam_' + di), tmS.nama, nBaru);
              } else {
                kl.riwayatHb = kl.riwayatHb || { total: 0, daftar: [] };
                kl.riwayatHb.total = (kl.riwayatHb.total || 0) + 1;
                var exR1 = kl.riwayatHb.daftar.filter(function (r) { return r.nama === tmS.nama; })[0];
                if (exR1) { exR1.jml = (exR1.jml || 1) + 1; exR1.terakhir = nBaru; }
                else kl.riwayatHb.daftar.unshift({ id: tmS.obj.id || tmS.nama, nama: tmS.nama, jml: 1, terakhir: nBaru });
              }
              kl.selingkuhDiam = kl.selingkuhDiam || [];
              kl.selingkuhDiam.unshift({ hari: nBaru, dengan: tmS.nama, peran: tmS.peran, alasan: 'Kebutuhan biologis saat ditinggal' });
              if (kl.selingkuhDiam.length > 20) kl.selingkuhDiam.length = 20;
              if (kl.ldr && kl.ldr.aktif) {
                kl.ldr.hariHbTerakhir = nBaru;
                kl.ldr.riwayatPendampingHb = kl.ldr.riwayatPendampingHb || [];
                kl.ldr.riwayatPendampingHb.unshift({ hari: nBaru, dengan: tmS.nama, peran: tmS.peran });
              }
              break;
            }
        }
      }

      if (kl.ldr && kl.ldr.aktif && kl.ldr.menyusulSampai && nBaru >= kl.ldr.menyusulSampai) {
        var dariK = kl.ldr.kotaNama || 'kota asal';
        kl.ldr = null;
        kl.bahagia = Math.min(100, (kl.bahagia || 70) + 18);
        kl.perasaan = Math.min(100, (kl.perasaan || 70) + 12);
        kabar.push('✈️💕 ' + kl.nama + ' sudah tiba menyusulmu dari ' + dariK + ' ke ' + namaKotaSkrg + '! Kalian resmi kembali serumah.');
        return;
      }

      /* 4. P645: Aturan ketat >100 hari tanpa HB suami -> pasti terjadi di hari ke-101..199 (acak, <200 hari) */
      var hariHbAkhir = (kl.ldr && kl.ldr.hariHbTerakhir) || kl.hariHbTerakhir || (kl.ldr && kl.ldr.sejakHari) || nBaru;
      var lamaTanpaHb = nBaru - hariHbAkhir;
      var hubP = kl.bahagia == null ? 70 : kl.bahagia;
      var lamaTanpaSuami = adalahPasangan(kl) ? hariTanpaHbPemainKl(S, kl) : lamaTanpaHb;
      var tgtSlg = adalahPasangan(kl) ? targetHariSelingkuhIstri(S, kl) : null;
      var paksaSiklus101 = !!(adalahPasangan(kl) && lamaTanpaSuami > 100 && tgtSlg && lamaTanpaSuami >= tgtSlg && kl._sudahHbLuarSiklus !== (kl.terakhirHbPemainHari || 0));
      var peluangLuar = adalahPasangan(kl) ? PELUANG_PASANGAN_LUAR : hubP < 50 ? 0.18 : lamaTanpaHb >= 10 ? 0.15 : 0.03;
      if (!istriBersamaSkrg && istriBolehHbLuar(S, kl) && (paksaSiklus101 || ((kl.hb || 0) >= 85 && (sedangLdr || hubP < 50 || (S.diri && S.diri.posisi !== 'kos')) && Math.random() < peluangLuar))) {
        var nmSlg = acakNamaNeg(kl.gender === 'cewek' ? 'cowok' : 'cewek');
        kl.hb = kl.peran === 'istri' ? 28 : 10;
        kl.pernahHb = (kl.pernahHb || 0) + 1;
        kl.hariHbTerakhir = nBaru;
        if (adalahPasangan(kl)) {
          kl._sudahHbLuarSiklus = (kl.terakhirHbPemainHari || 0);
          kl._targetHariSelingkuh = null;
        }
        if (kl.ldr) kl.ldr.hariHbTerakhir = nBaru;
        if (g.KK_TEMAN && g.KK_TEMAN.catatRiwayatHbNpc) {
          g.KK_TEMAN.catatRiwayatHbNpc(kl, 'asing_' + nmSlg.toLowerCase().replace(/\s+/g, '_'), nmSlg, nBaru);
        } else {
          kl.riwayatHb = kl.riwayatHb || { total: 0, daftar: [] };
          kl.riwayatHb.total = (kl.riwayatHb.total || 0) + 1;
          var exR2 = kl.riwayatHb.daftar.filter(function (r) { return r.nama === nmSlg; })[0];
          if (exR2) { exR2.jml = (exR2.jml || 1) + 1; exR2.terakhir = nBaru; }
          else kl.riwayatHb.daftar.unshift({ id: nmSlg, nama: nmSlg, jml: 1, terakhir: nBaru });
        }
        kl.selingkuhDiam = kl.selingkuhDiam || [];
        kl.selingkuhDiam.unshift({ hari: nBaru, dengan: nmSlg, peran: 'Kenalan Luar', alasan: lamaTanpaSuami > 100 ? ('Lebih dari 100 hari tanpa HB suami (' + lamaTanpaSuami + ' hr)') : hubP < 50 ? 'Hubungan renggang (<50%)' : 'Khilaf sesaat' });
        if (kl.selingkuhDiam.length > 20) kl.selingkuhDiam.length = 20;
      }

      if (!kl.ldr || !kl.ldr.aktif) return;

      /* 5. Biaya kos bulanan (0 jika tinggal di rumah sendiri!) */
      if (tglB.d === 1 && !kl.ldr.rumahTetap && (kl.ldr.biayaKosBln || 0) > 0) {
        var kosLdr = kl.ldr.biayaKosBln || 900000;
        var sB = (S.bank && S.bank.saldo) || 0, sD = (S.uang && S.uang.dompet) || 0;
        if (sB >= kosLdr) {
          S.bank.saldo -= kosLdr;
          kabar.push('🏠 Biaya kos bulanan ' + kl.nama + ' di ' + kl.ldr.kotaNama + ' terbayar otomatis: −Rp' + kosLdr.toLocaleString('id-ID') + '.');
        } else if (sD >= kosLdr) {
          S.uang.dompet -= kosLdr;
          kabar.push('🏠 Biaya kos bulanan ' + kl.nama + ' di ' + kl.ldr.kotaNama + ' dibayar dari dompet: −Rp' + kosLdr.toLocaleString('id-ID') + '.');
        } else {
          kl.bahagia = Math.max(10, (kl.bahagia || 70) - 12);
          kabar.push('⚠️ Saldo kurang untuk bayar kos bulanan ' + kl.nama + ' di ' + kl.ldr.kotaNama + ' (Rp' + kosLdr.toLocaleString('id-ID') + '). Bahagia -12%!');
        }
      }
    });
    return kabar;
  }

  /* P316: Tombol Tuduhan Selingkuh saat pulang ke rumah — NPC punya kehendak sendiri untuk JUJUR mengaku atau tetap BERBOHONG! */
  function tuduhPasanganSelingkuh(S, idPas) {
    var kl = (S.keluarga || []).filter(function (k) { return k && k.id === idPas && adalahPasangan(k); })[0] || pasanganAktif(S);
    if (!kl) return 'Pasangan tidak ditemukan.';
    var bkk = bisaKetemuKeluarga(S, kl, false);
    if (!bkk.ok) return bkk.alasan;
    var riwDiam = Array.isArray(kl.selingkuhDiam) ? kl.selingkuhDiam : [];
    var pernahDiam = riwDiam.length > 0;
    if (!pernahDiam) {
      kl.bahagia = Math.max(0, (kl.bahagia || 75) - 8);
      kl.perasaan = Math.max(0, (kl.perasaan || 75) - 5);
      return {
        ok: true,
        mengaku: false,
        bersih: true,
        teks: '😢 ' + kl.nama + ' tampak sedih & kecewa: "Aku setia menunggumu di rumah, nggak pernah macam-macam sama siapa pun. Kenapa kamu menuduhku seperti itu?" (Bahagia −8%, Perasaan −5%).'
      };
    }
    /* Kehendak NPC sendiri: bisa jujur mengaku atau memilih menyangkal/berbohong */
    var peluangJujur = 0.38;
    if ((kl.hb || 50) <= 45) peluangJujur += 0.22; /* petunjuk bar HB rendah saat kamu baru pulang */
    if ((kl.perasaan || 70) >= 75) peluangJujur += 0.15;
    if (riwDiam.length >= 2) peluangJujur += 0.12;
    var jujur = Math.random() < Math.min(0.85, peluangJujur);
    var terakhir = riwDiam[0];
    if (jujur) {
      kl.perasaan = Math.max(10, (kl.perasaan || 75) - 4);
      return {
        ok: true,
        mengaku: true,
        bersih: false,
        dengan: terakhir.dengan,
        jumlah: riwDiam.length,
        teks: '😔 ' + kl.nama + ' akhirnya MENGAKU JUJUR sambil menunduk: "Maaf... aku memang sempat HB diam-diam ' + riwDiam.length + '× (terakhir dengan ' + terakhir.dengan + '). Sumpah bukan karena cinta, murni karena kebutuhan biologis saat lama ditinggal dan aku nggak enak mau bilang langsung ke kamu..."'
      };
    }
    kl.bahagia = Math.max(0, (kl.bahagia || 75) - 6);
    return {
      ok: true,
      mengaku: false,
      bersih: false,
      teks: '😤 ' + kl.nama + ' MENYANGKAL keras & memilih berbohong: "Apa sih?! Aku nggak pernah selingkuh sama siapa-siapa! Bar HB turun ya wajar karena capek urus rumah sendiri. Jangan asal menuduh dong!" (Bahagia −6%).'
    };
  }

  /* pemain sedang melayani: stamina rendah atau sakit membuat lambat dan kurang ramah */
  function ramah(S) { var d = S.diri; return d ? 4.4 - (d.stamina < 25 ? 1.2 : 0) - (d.kenyang < 15 || d.minum < 15 ? 0.5 : 0) - (d.sakit ? 0.6 : 0) : 4.4; }
  function lambat(S) { var d = S.diri; return d && (d.stamina < 20 || d.sakit) ? 2 : 1; }

  g.KK_DIRI = { istriCuciDiRumah: istriCuciDiRumah, istriPenjagaCucian: istriPenjagaCucian, tugasCharger: tugasCharger, setTugasCharger: setTugasCharger, pilihCharger: pilihCharger, chargerUntukPonsel: chargerUntukPonsel, pbUrutanList: pbUrutanList, geserPb: geserPb, toggleAutoPasangPb: toggleAutoPasangPb, setAmbangPb: setAmbangPb, TARGET_CHARGER: TARGET_CHARGER, istriUrusRumah: istriUrusRumah, beli: beli, hargaItem: hargaItem, hargaGofood: hargaGofood, diskonToko: diskonToko, hargaToko: hargaToko, siapkan: siapkan, jalan: jalan, makan: makan, ibadah: ibadah, POLA_ROKOK: POLA_ROKOK, aturPolaRokok: aturPolaRokok, setRokokTetap: setRokokTetap, toggleAutoBeliRokok: toggleAutoBeliRokok, daftarRokok: daftarRokok, beliRokok: beliRokok, merokok: merokok, totalBatangRokok: totalBatangRokok, efekHp: efekHp, efekRumah: efekRumah, efekKomputer: efekKomputer, jalankanHobi: jalankanHobi, rincianListrikRumah: rincianListrikRumah, cekKiriman: cekKiriman, istirahat: istirahat, bolehTidurSekarang: bolehTidurSekarang, tidur: tidur, daftarAnak: daftarAnak, anakDewasaTerdekat: anakDewasaTerdekat, teruskanKeAnakManual: teruskanKeAnakManual, pulihkanDariModePewaris: pulihkanDariModePewaris, pulihkanRiwayatHbIstri: pulihkanRiwayatHbIstri, prosesKematianPemain: prosesKematianPemain,
    beliBarang: beliBarang, infoUmurBarang: infoUmurBarang, nilaiJualBarang: nilaiJualBarang, jualBarang: jualBarang, uninstalBarang: uninstalBarang, instalBarangGudang: instalBarangGudang,
    siapkanButterfly: siapkanButterfly, siapkanRiwayatHb: siapkanRiwayatHb, catatRiwayatHb: catatRiwayatHb, obatiIms: obatiIms,
    cekPengkhianatanTeman: cekPengkhianatanTeman, aborsiKehamilan: aborsiKehamilan,
    KATALOG_KECANTIKAN: KATALOG_KECANTIKAN, siapkanKecantikan: siapkanKecantikan, skorKecantikan: skorKecantikan, skorPenampilan: skorPenampilan, skorKecantikanIstri: skorKecantikanIstri, rawatKecantikan: rawatKecantikan,
    infoWifiAktif: infoWifiAktif, efekWifi: efekWifi, pasangWifiProvider: pasangWifiProvider,
    konsolModel: konsolModel, gameModel: gameModel, punyaKonsol: punyaKonsol, adaKonsol: adaKonsol, bisaMainGame: bisaMainGame,
    beliKonsol: beliKonsol, nilaiJualKonsol: nilaiJualKonsol, jualKonsol: jualKonsol, beliGame: beliGame, nilaiJualGame: nilaiJualGame, jualGame: jualGame,
    gadgetModel: gadgetModel, BRAND_HP_RESMI: BRAND_HP_RESMI, merekHpResmi: merekHpResmi, chargerModel: chargerModel, portHp: portHp, labelPort: labelPort, maAktifHp: maAktifHp, bhHpAktif: bhHpAktif, estimasiJamHp: estimasiJamHp, siapkanCharger: siapkanCharger, chargerAktif: chargerAktif, wattCasEfektif: wattCasEfektif, beliCharger: beliCharger, pakaiCharger: pakaiCharger, jualCharger: jualCharger, acakPasarHpSecond: acakPasarHpSecond, beliHpSecond: beliHpSecond,
    pbModel: pbModel, pbDipakaiList: pbDipakaiList, pbRingkasan: pbRingkasan, pbAktifInfo: pbAktifInfo, beliPowerBank: beliPowerBank, pakaiPowerBank: pakaiPowerBank, togglePowerBank: togglePowerBank, togglePasangPbUnit: togglePasangPbUnit, toggleCasPowerBank: toggleCasPowerBank, toggleAutoCasPb: toggleAutoCasPb, nilaiJualPowerBank: nilaiJualPowerBank, jualPowerBank: jualPowerBank, casDiPangkalan: casDiPangkalan, casWarung: casWarung, apkModel: apkModel, hpAktif: hpAktif, adaWifi: adaWifi, pakaiKuota: pakaiKuota, toggleCasHp: toggleCasHp, diKapalAktif: diKapalAktif,
    beliPulsa: beliPulsa, beliKuota: beliKuota, toggleWifiRumah: toggleWifiRumah, infoStorageHp: infoStorageHp,
    beliGadget: beliGadget, pakaiHp: pakaiHp, nilaiJualGadget: nilaiJualGadget, jualGadget: jualGadget, instalApk: instalApk, hapusApk: hapusApk, mainGameHp: mainGameHp,
    adalahPasangan: adalahPasangan, adalahIpar: adalahIpar, adalahSaudaraHb: adalahSaudaraHb, adalahSerumah: adalahSerumah, daftarPasangan: daftarPasangan, pasanganAktif: pasanganAktif, labelPeran: labelPeran,
    carikanPacarAdik: carikanPacarAdik, cekHbKeluargaSaatPulang: cekHbKeluargaSaatPulang,
    ajukanCerai: ajukanCerai, perbaikiHubunganCerai: perbaikiHubunganCerai, sewaPengacaraCerai: sewaPengacaraCerai, rujukPasangan: rujukPasangan, selesaikanCeraiResmi: selesaikanCeraiResmi, cekCeraiHarian: cekCeraiHarian, kotaKeluarga: kotaKeluarga, opsiTiketAntarKota: opsiTiketAntarKota, bisaKetemuKeluarga: bisaKetemuKeluarga, aturLdrPasangan: aturLdrPasangan, cekLdrHarian: cekLdrHarian, tuduhPasanganSelingkuh: tuduhPasanganSelingkuh,
    infoKehamilan: infoKehamilan, buatTampilanAnakDariOrtu: buatTampilanAnakDariOrtu, gabungGenetikAnak: gabungGenetikAnak, pilihGenderKehamilan: pilihGenderKehamilan, ubahGenderAnakSekali: ubahGenderAnakSekali, hapusKehamilanSekarang: hapusKehamilanSekarang, ALASAN_IZIN_PEMAIN: ALASAN_IZIN_PEMAIN, cekIzinSesiAktif: cekIzinSesiAktif, pakaiIzinSesi: pakaiIzinSesi, bukaPertanyaanIzinHb: bukaPertanyaanIzinHb, putuskanIzinHb: putuskanIzinHb, mintaIzinHbGrup: mintaIzinHbGrup, KARIR_USUL_ISTRI: KARIR_USUL_ISTRI, ajukanUsulKerjaIstri: ajukanUsulKerjaIstri, responUsulKerjaIstri: responUsulKerjaIstri, putusKontrakKerjaIstri: putusKontrakKerjaIstri, responGodaanSerumah: responGodaanSerumah, TUJUAN_JALAN_ISTRI: TUJUAN_JALAN_ISTRI, jalanBarengIstri: jalanBarengIstri,
    PH_DUNIA_ISTRI: PH_DUNIA_ISTRI, cariPhDunia: cariPhDunia, hitungEstimasiTerbangPh: hitungEstimasiTerbangPh, isIstriPornstar: isIstriPornstar, siapkanKeuanganIstri: siapkanKeuanganIstri, suamiPornstarCitra: suamiPornstarCitra, siapkanRankingPornstar: siapkanRankingPornstar, siapkanKatalogVideoIstri: siapkanKatalogVideoIstri, formatMenitDurasi: formatMenitDurasi, hitungJadwalSyutingRealistis: hitungJadwalSyutingRealistis, catatSyutingPornstarIstri: catatSyutingPornstarIstri, mulaiSaksikanSyutingStudio: mulaiSaksikanSyutingStudio, gelarJamTerbang: gelarJamTerbang, formatJamTerbang: formatJamTerbang, formatHmsDetik: formatHmsDetik, hitungPenetrasiSesi: hitungPenetrasiSesi, siapkanJamTerbangPornstar: siapkanJamTerbangPornstar, siapkanJamTerbangPemain: siapkanJamTerbangPemain, catatLivePenetrasiPemain: catatLivePenetrasiPemain, responPamitSyutingIstri: responPamitSyutingIstri, lanjutKarirPornstarPascaLahir: lanjutKarirPornstarPascaLahir, tawarkanPhLuarIstri: tawarkanPhLuarIstri, responTawaranPhIstri: responTawaranPhIstri, kunjungiIstriPhLuar: kunjungiIstriPhLuar, pulangDariPhLuar: pulangDariPhLuar,
    kunjungiAnakTerpisah: kunjungiAnakTerpisah, bayarNafkahAnak: bayarNafkahAnak, jalankanHukumanPenjara: jalankanHukumanPenjara,
    bayarNafkah: bayarNafkah, sisaHariNafkah: sisaHariNafkah, bayarCicilanHadiah: bayarCicilanHadiah, bayarKebutuhanKeluarga: bayarKebutuhanKeluarga, JALAN_KELUARGA: JALAN_KELUARGA, jalanKeluarga: jalanKeluarga, KATALOG_HADIAH: KATALOG_HADIAH, belikanHadiah: belikanHadiah, pinjamPasangan: pinjamPasangan, bayarUtangPasangan: bayarUtangPasangan, mintaBantuanPasangan: mintaBantuanPasangan, aturAktivitasKeluarga: aturAktivitasKeluarga, PENGINAPAN_LUAR: PENGINAPAN_LUAR, HOTEL_ROOM_SERVICE: HOTEL_ROOM_SERVICE, pasanganIkutTravel: pasanganIkutTravel, pasanganUntukHotel: pasanganUntukHotel, apakahPasanganSedangIkut: apakahPasanganSedangIkut, apakahPasanganBersamaPemain: apakahPasanganBersamaPemain, masukHotel: masukHotel, cekCheckoutHotel: cekCheckoutHotel, tidurDiHotel: tidurDiHotel, roomServiceHotel: roomServiceHotel, aktivitasHotel: aktivitasHotel, keluarHotel: keluarHotel, menginapLuar: menginapLuar, PAKET_BO_HOTEL: PAKET_BO_HOTEL, bookingHotelBo: bookingHotelBo,
    tambahKeluarga: tambahKeluarga, ubahTtlKeluarga: ubahTtlKeluarga, aturJajan: aturJajan, ENERGI: ENERGI, minumEnergi: minumEnergi, meTime: meTime, HIBURAN: HIBURAN, hiburanJalan: hiburanJalan, PAKET_NIKAH: PAKET_NIKAH, ajukanMaharNikah: ajukanMaharNikah, nikahiTeman: nikahiTeman, DAFTAR_AKSI_PENGANTIN: DAFTAR_AKSI_PENGANTIN, aksiPekanPengantin: aksiPekanPengantin, PAKET_DEKOR_ULTAH: PAKET_DEKOR_ULTAH, rayakanUltahSendiri: rayakanUltahSendiri, KATALOG_KEBUTUHAN_RUMAH: KATALOG_KEBUTUHAN_RUMAH, siapkanKebutuhanRumah: siapkanKebutuhanRumah, beliKebutuhanRumah: beliKebutuhanRumah, cuciBajuSendiri: cuciBajuSendiri, laundryKiloan: laundryKiloan, punyaJasHujan: punyaJasHujan, beliJasHujan: beliJasHujan, siapkanEtoll: siapkanEtoll, infoEtoll: infoEtoll, topupEtoll: topupEtoll, pakaiEtoll: pakaiEtoll, siapkanKasbonPinjol: siapkanKasbonPinjol, siapkanRentalPs: siapkanRentalPs, ambilKasbonWarung: ambilKasbonWarung, bayarKasbonWarung: bayarKasbonWarung, ambilPinjol: ambilPinjol, bayarPinjol: bayarPinjol, pastikanDosisSakit: pastikanDosisSakit, faktorPromo: faktorPromo, ubahNamaKeluarga: ubahNamaKeluarga, ubahStatusKeluarga: ubahStatusKeluarga, ceraiPasangan: ceraiPasangan,
    ALAT_MANDI: ALAT_MANDI, ALAT_WC: ALAT_WC, infoKamarMandi: infoKamarMandi, instalKamarMandi: instalKamarMandi, mandi: mandi, buangAir: buangAir, pbBaseId: pbBaseId,
    kirimPesanKeluarga: kirimPesanKeluarga, belanjaPasarPokok: belanjaPasarPokok,
    aturLokasiKeluarga: aturLokasiKeluarga, beriBiayaKeluarga: beriBiayaKeluarga, hapusKeluarga: hapusKeluarga,
    hargaRumahTangga: hargaRumahTangga, beriRumahTangga: beriRumahTangga, makanDiRumah: makanDiRumah,
    daftarKuliahPasangan: daftarKuliahPasangan, aturKerjaPasangan: aturKerjaPasangan, daftarSekolahAnak: daftarSekolahAnak,
    itemApotek: itemApotek, beliApotek: beliApotek, pakaiObat: pakaiObat, berobatDokter: berobatDokter, lakukanHb: lakukanHb, lakukanHbIstriDenganPria: lakukanHbIstriDenganPria, momenMesra: momenMesra, labelPerasaan: labelPerasaan,
    BPJS_KELAS: BPJS_KELAS, aturIuranBpjs: aturIuranBpjs, LAYANAN_RS: LAYANAN_RS, hargaRs: hargaRs, daftarBpjs: daftarBpjs, bayarTunggakanBpjs: bayarTunggakanBpjs, masukRumahSakit: masukRumahSakit,
    daftarBisaDisewa: daftarBisaDisewa, toggleSewaBarang: toggleSewaBarang,
    LEVEL_TEMPAT_RPS: LEVEL_TEMPAT_RPS, SHIFT_PENJAGA_RPS: SHIFT_PENJAGA_RPS, infoLevelRentalPs: infoLevelRentalPs,
    infoLokasiRental: infoLokasiRental, bukaRentalPs: bukaRentalPs, toggleTutupRentalPs: toggleTutupRentalPs, tutupUsahaRentalPs: tutupUsahaRentalPs, tarikKasRentalPs: tarikKasRentalPs, aturJamRentalPs: aturJamRentalPs, beliTvRentalPs: beliTvRentalPs, tambahUnitRentalPs: tambahUnitRentalPs, jualUnitRentalPs: jualUnitRentalPs,
    aturTarifRentalPs: aturTarifRentalPs, beliKasetRentalPs: beliKasetRentalPs, aturPenjagaRentalPs: aturPenjagaRentalPs, aturGajiPenjagaRentalPs: aturGajiPenjagaRentalPs, aturShiftPenjagaRentalPs: aturShiftPenjagaRentalPs, upgradeTempatRentalPs: upgradeTempatRentalPs, pindahLokasiRentalPs: pindahLokasiRentalPs,
    stokMinumRentalPs: stokMinumRentalPs, beliTokenRentalPs: beliTokenRentalPs, jalanRentalPs: jalanRentalPs,
    beliTokenKos: beliTokenKos, punya: punya, milik: milik, tempat: tempat, adaAc: adaAc, adaSpringbed: adaSpringbed, muatBarangRumah: muatBarangRumah, hunianInfo: hunianInfo, hargaSewaHunian: hargaSewaHunian, setHunianAwal: setHunianAwal, pindahHunianSewa: pindahHunianSewa, barang: barang, kameraHp: kameraHp, istriBolehHbLuar: istriBolehHbLuar, targetHariSelingkuhIstri: targetHariSelingkuhIstri, migrasiP645HbDanIstri: migrasiP645HbDanIstri, gantiHari: gantiHari, ramah: ramah, lambat: lambat, kota: kota, kotaDi: kotaDi, kabDi: kabDi, faktorTerpencil: faktorTerpencil };
})(window);
