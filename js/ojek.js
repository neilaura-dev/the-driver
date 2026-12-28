/* ojek.js — ngojek pakai motor sendiri: daftar aplikasi driver, online di pangkalan dekat kedai, terima order
   penumpang, barang, atau makanan. Hanya tap: ambil atau lewati. Tarif dan potongan aplikasi dari nyata.js;
   frekuensi order, tip, dan waktu tunggu adalah setelan. */
(function (g) {
  'use strict';
  var N = g.KK_NYATA, KAL = g.KK_KAL, O = N.ojol;
  /* order per jam saat online (setelan) */
  var PERMINTAAN = [0.3, 0.3, 0.2, 0.2, 0.3, 0.8, 2.6, 3.2, 3, 1.6, 1.4, 2.2, 2.6, 2, 1.4, 1.6, 2.6, 3.2, 3, 2.4, 1.8, 1.4, 1, 0.6];
  var CEPAT_TRIP = 3; /* P82 (Fase A): waktu 3x saat menunggu sambil browsing */
  var CEPAT_ANTAR = 1; /* P427: perjalanan berjalan 1x (sama dengan waktu game) */

  /* P419: mangkal otomatis di warkop/kafe terdekat; selesai antar → otomatis balik ke pangkalan (order tetap bisa masuk di jalan) */
  var WARKOP = [
    { id: 'wk1', nama: 'Warkop Mang Ujang', kafe: false },
    { id: 'wk2', nama: 'Warung Kopi & Gorengan Mbak Yanti', kafe: false },
    { id: 'wk3', nama: 'Kafe Kopi Nusantara', kafe: true }
  ];
  /* P423: jenis bangunan tujuan (gambar berbeda di adegan tiba) */
  var TUJUAN = { rumah: '🏠 Rumah', kos: '🏘️ Kos', apartemen: '🏢 Apartemen', hotel: '🏨 Hotel', warung: '🏪 Warung', mall: '🛍️ Mall', kantor: '🏬 Kantor', sekolah: '🏫 Sekolah', rumahsakit: '🏥 Rumah Sakit' };
  var BOBOT_TUJUAN = {
    penumpang: [['rumah', 28], ['kos', 12], ['apartemen', 10], ['kantor', 12], ['mall', 10], ['hotel', 6], ['sekolah', 6], ['rumahsakit', 6], ['warung', 10]],
    makanan: [['rumah', 40], ['kos', 22], ['apartemen', 15], ['kantor', 15], ['hotel', 8]],
    barang: [['rumah', 40], ['warung', 20], ['kantor', 18], ['kos', 12], ['apartemen', 10]],
    belanja: [['rumah', 46], ['kos', 20], ['apartemen', 18], ['kantor', 10], ['hotel', 6]]
  };
  /* P424: bangunan yang wajar dituju menurut jam (sekolah pagi–sore, kantor jam kerja, mall 10–22, toko 8–21) */
  function jamJemputSekolah(h) { return (h >= 9 && h < 9.5) || (h >= 12 && h < 12.5) || (h >= 13 && h < 13.5) || (h >= 14 && h < 14.5) || (h >= 15 && h < 15.5); }
  function bukaJam(jb, S, peran) {
    var h = S ? ((Math.floor(S.menit) % 1440) / 60) : 12;
    if (jb === 'sekolah') return peran === 'asal' ? jamJemputSekolah(h) : (h >= 6 && h < 7); /* P427: antar anak sekolah 06.00–07.00; jemput anak pulang 09/12/13/14/15 */
    if (jb === 'kantor') return h >= 7 && h < 19;
    if (jb === 'mall') return h >= 10 && h < 22;
    if (jb === 'toko') return h >= 8 && h < 21;
    return true;
  }
  function pilihTujuan(jenis, S) {
    var b = (BOBOT_TUJUAN[jenis] || BOBOT_TUJUAN.penumpang).filter(function (w) { return bukaJam(w[0], S); }), tot = 0, i;
    if (!b.length) return 'rumah';
    for (i = 0; i < b.length; i++) tot += b[i][1];
    var r = Math.random() * tot;
    for (i = 0; i < b.length; i++) { r -= b[i][1]; if (r <= 0) return b[i][0]; }
    return 'rumah';
  }
  /* P424: titik ambil — GoFood dari restoran, paket dari toko/pengirim, penumpang dijemput dari bangunan asal */
  var RESTO = [
    { id: 'bakso', ikon: '🍜', nama: ['Bakso Pak Kumis', 'Bakso Solo Samrat', 'Mie Ayam Bakso Pak Gino', 'Bakso Malang Cak Man'] },
    { id: 'padang', ikon: '🍛', nama: ['RM Padang Sederhana', 'RM Padang Simpang Raya', 'RM Minang Saiyo', 'RM Padang Pagi Sore'] },
    { id: 'nasgor', ikon: '🍳', nama: ['Nasi Goreng Kambing Kebon Sirih', 'Nasgor Gila Mas Bro', 'Nasi Goreng Pak Ndut'] },
    { id: 'geprek', ikon: '🍗', nama: ['Ayam Geprek Bensu', 'Geprek Sa\'i', 'Ayam Geprek Mbak Rara'] },
    { id: 'sate', ikon: '🍢', nama: ['Sate Ayam Madura Cak Ali', 'Sate Padang Ajo Ramon', 'Sate Kambing Pak Haji'] },
    { id: 'soto', ikon: '🥣', nama: ['Soto Betawi H. Ma\'ruf', 'Soto Ayam Lamongan Cak Har', 'Soto Kudus Bu Ning'] },
    { id: 'warteg', ikon: '🍚', nama: ['Warteg Bahari', 'Warteg Kharisma', 'Warteg Sinar Tegal'] },
    { id: 'coffeeshop', ikon: '🧋', nama: ['Kopi Kenangan', 'Janji Jiwa', 'Kopi Soe', 'Fore Coffee'] }
  ];
  var TOKO = ['Toko Elektronik Jaya', 'Toko Baju Mode', 'Toko Sepatu Prima', 'Apotek Sehat', 'Toko Kue Bu Ani', 'Toko Sembako Berkah', 'Toko HP Mandiri'];
  var MINIMARKET = [
    { nama: 'Alfamart', ikon: '🛒', jam24: true },
    { nama: 'Indomaret', ikon: '🛒', jam24: true },
    { nama: 'Super Indo', ikon: '🛍️', jam24: false },
    { nama: 'Hypermart', ikon: '🛍️', jam24: false },
    { nama: 'Apotek K-24', ikon: '💊', jam24: true },
    { nama: 'Guardian', ikon: '💊', jam24: false },
    { nama: 'Transmart Fresh', ikon: '🛍️', jam24: false }
  ];
  var BELANJA_ITEM = ['Sembako & Beras 5 kg', 'Obat & Vitamin Apotek', 'Popok Bayi & Susu Kaleng', 'Snack, Kopi & Minuman', 'Bumbu Dapur & Sayur Segar', 'Sabun, Deterjen & Toiletries'];
  var PAKET_OJOL_ITEM = ['Dokumen Kantor Penting', 'Kue Tart & Hampers', 'Sparepart & Aksesoris HP', 'Paket Pakaian Online Shop', 'Kunci & Barang Tertinggal', 'Oleh-oleh & Buah Tangan'];
  var ASAL_PNP = ['rumah', 'rumah', 'kos', 'apartemen', 'kantor', 'mall', 'hotel', 'sekolah', 'rumahsakit', 'warung'];
  function acakDari(a) { return a[Math.floor(Math.random() * a.length)]; }
  function buatAsal(jenis, tujuanJenis, S) {
    if (jenis === 'makanan') {
      var T = g.KK_TEMPAT, bukaR = RESTO.filter(function (r) { var jj = T && T.jenis(r.id); return !jj || !S || T.buka(S, jj); });
      var r = acakDari(bukaR.length ? bukaR : RESTO.filter(function (x) { return x.id === 'warteg'; })); return { asalJenis: 'resto', asalResto: r.id, asalNama: acakDari(r.nama), asalIkon: r.ikon }; }
    if (jenis === 'belanja') {
      var hM = S ? ((Math.floor(S.menit) % 1440) / 60) : 12;
      var bukaM = MINIMARKET.filter(function (m) { return m.jam24 || (hM >= 8 && hM < 22); });
      var mk = acakDari(bukaM.length ? bukaM : MINIMARKET);
      return { asalJenis: 'toko', asalNama: mk.nama, asalIkon: mk.ikon, itemKet: acakDari(BELANJA_ITEM) };
    }
    if (jenis === 'barang' || jenis === 'angkutan') { var tk = Math.random() < 0.65 && bukaJam('toko', S); return { asalJenis: tk ? 'toko' : 'rumah', asalNama: tk ? acakDari(TOKO) : 'Rumah pengirim', asalIkon: tk ? '🏬' : '🏠', itemKet: acakDari(PAKET_OJOL_ITEM) }; }
    var asP = ASAL_PNP.filter(function (a) { return bukaJam(a, S, 'asal') && (a !== 'sekolah' || Math.random() < 0.5); }), aj = acakDari(asP.length ? asP : ['rumah']); if (aj === tujuanJenis) aj = aj === 'rumah' ? 'kos' : 'rumah';
    return { asalJenis: aj, asalNama: (TUJUAN[aj] || '').replace(/^\S+\s/, ''), asalIkon: (TUJUAN[aj] || '🏠').split(' ')[0] };
  }
  var DATANG_MS = 3600; /* P429: melambat & menepi di adegan perjalanan yang sama sebelum berhenti */
  function ambilMs(jenis) { return (jenis === 'penumpang' ? 5200 : 6800) + DATANG_MS; }
  var TURUN_MS = 5200 + DATANG_MS; /* durasi adegan tiba: berhenti, turun / serah pesanan */
  function pakaiPangkalan(o) { return !!o; }
  function duduk(S, wk, tanpaAnim) { /* P421: warkop pangkalan = tempat makan yang sedang dikunjungi (menu warkop / coffee shop) */
    var o = S.ojek; o.diWarkop = wk || null;
    if (!S.diri) return;
    if (wk) {
      var jdT = wk.jenis || (wk.kafe ? 'coffeeshop' : 'warkop'), jT = g.KK_TEMPAT && g.KK_TEMPAT.jenis(jdT);
      S.diri.diTempat = { id: jdT, nama: wk.nama, colokan: jT ? !!jT.colokan : true, pangkalan: true };
      if (!tanpaAnim) o.parkirMulai = Date.now();
    }
    else if (S.diri.diTempat && S.diri.diTempat.pangkalan) S.diri.diTempat = null;
  }
  function salinTitik(t) { if (!t) return null; var c = {}; for (var k in t) if (Object.prototype.hasOwnProperty.call(t, k)) c[k] = t[k]; return c; }
  function rp(n) { return 'Rp' + Math.round(n).toLocaleString('id-ID'); }
  function kota(S) {
    if (g.KK_DIRI && g.KK_DIRI.kota) return g.KK_DIRI.kota(S);
    return N.kota.filter(function (k) { return k.id === S.kota; })[0] || N.kota[0];
  }
  function waktu(S) { return S.hari * 1440 + S.menit; }
  function isR4(md) { return md === 'mobil' || md === 'pikap'; }
  var PIKAP_PLATFORMS = [
    { id: 'lalamove', nama: 'Lalamove Pick Up', tag: 'Lalamove', warna: '#f97316' },
    { id: 'deliveree', nama: 'Deliveree Kargo', tag: 'Deliveree', warna: '#2563eb' }
  ];
  var BARANG_PIKAP = [
    { id: 'pindah_kos', nama: 'Perabot & Pindahan Kos/Kontrakan', kg: [180, 460], tarif: 1.08 },
    { id: 'material', nama: 'Semen, Besi & Material Bangunan', kg: [350, 880], tarif: 1.05 },
    { id: 'sayur_kebun', nama: 'Sayur, Buah & Hasil Kebun', kg: [260, 740], tarif: 1.02 },
    { id: 'elektronik', nama: 'Elektronik & Peralatan Usaha', kg: [140, 420], tarif: 1.28 },
    { id: 'sembako', nama: 'Stok Sembako & Grosir Toko', kg: [320, 860], tarif: 1.06 },
    { id: 'pindah_rumah', nama: 'Muatan Pindahan Rumah & Furnitur', kg: [420, 960], tarif: 1.24 },
    { id: 'mesin', nama: 'Kargo Mesin & Sparepart Industri', kg: [380, 1020], tarif: 1.32 }
  ];
  function platform(id) {
    if (id === 'lalamove') return PIKAP_PLATFORMS[0];
    if (id === 'deliveree') return PIKAP_PLATFORMS[1];
    return O.platform.filter(function (p) { return p.id === id; })[0];
  }
  function namaMode(o) {
    if (!o) return 'Ojol';
    if (o.mode === 'pikap') return o.platform === 'deliveree' ? 'Deliveree Kargo' : 'Lalamove Pick Up';
    if (o.mode === 'mobil') return o.platform === 'grab' ? 'GrabCar' : 'GoCar';
    var p = O.platform.filter(function (x) { return x.id === (o.platform || 'gojek'); })[0];
    return p ? p.nama : 'Ojol';
  }

  function siapkan(S) {
    if (!S.ojek) S.ojek = { daftar: {}, daftarMobil: {}, daftarPikap: {}, platform: null, mode: 'motor', online: false, dompet: 0, tawaran: null, trip: null, berikut: 0, tolak: 0, mult: 1, jauhHariIni: 0, jatahJauh: 2, pos: { x: 0, y: 0 }, hariIni: { trip: 0, bersih: 0 }, total: { trip: 0, bersih: 0 } };
    if (!S.ojek.daftarMobil) S.ojek.daftarMobil = {};
    if (!S.ojek.daftarPikap) S.ojek.daftarPikap = {};
    if (!S.ojek.mode) S.ojek.mode = 'motor';
    if (typeof S.ojek.mult !== 'number' || isNaN(S.ojek.mult)) S.ojek.mult = 1;
    if (S.ojek.jauhHariIni == null) S.ojek.jauhHariIni = 0;
    if (S.ojek.jatahJauh == null) S.ojek.jatahJauh = Math.floor(Math.random() * 3);
    if (S.ojek.jauhCarHariIni == null) S.ojek.jauhCarHariIni = 0;
    if (S.ojek.jatahJauhCar == null) S.ojek.jatahJauhCar = Math.floor(Math.random() * 2);
    if (S.ojek.jauhPikapHariIni == null) S.ojek.jauhPikapHariIni = 0;
    if (!S.ojek.pos) S.ojek.pos = { x: 0, y: 0 };
    if (typeof S.ojek.rating !== 'number' || isNaN(S.ojek.rating)) S.ojek.rating = 4.85;
    if (typeof S.ojek.ratingCount !== 'number') S.ojek.ratingCount = 0;
    if (!S.ojek.ulasan) S.ojek.ulasan = [];
    if (!S.ojek.layananAktif || typeof S.ojek.layananAktif !== 'object') {
      S.ojek.layananAktif = { penumpang: true, makanan: true, barang: true, belanja: true };
    } else {
      if (S.ojek.layananAktif.penumpang == null) S.ojek.layananAktif.penumpang = true;
      if (S.ojek.layananAktif.makanan == null) S.ojek.layananAktif.makanan = true;
      if (S.ojek.layananAktif.barang == null) S.ojek.layananAktif.barang = true;
      if (S.ojek.layananAktif.belanja == null) S.ojek.layananAktif.belanja = true;
    }
    if (!S.ojek.layananCarAktif || typeof S.ojek.layananCarAktif !== 'object') {
      S.ojek.layananCarAktif = { penumpang: true, barang: true, belanja: true };
    }
    return S;
  }
  /* P870: Pengaturan layanan aktif Gojek/Grab (Lengkap/Semua atau pilih satuan seperti aplikasi Driver asli) */
  var LAYANAN_MOTOR = [
    { id: 'penumpang', ikon: '🛵', gojek: 'GoRide', grab: 'GrabBike', label: 'Penumpang' },
    { id: 'makanan',   ikon: '🍔', gojek: 'GoFood', grab: 'GrabFood', label: 'Makanan' },
    { id: 'barang',    ikon: '📦', gojek: 'GoSend', grab: 'GrabExpress', label: 'Paket' },
    { id: 'belanja',   ikon: '🛒', gojek: 'GoMart', grab: 'GrabMart', label: 'Belanja' }
  ];
  var LAYANAN_CAR = [
    { id: 'penumpang', ikon: '🚗', gojek: 'GoCar', grab: 'GrabCar', label: 'Penumpang' },
    { id: 'barang',    ikon: '📦', gojek: 'GoSend Car', grab: 'GrabExpress Car', label: 'Paket Besar' },
    { id: 'belanja',   ikon: '🛒', gojek: 'GoMart Car', grab: 'GrabMart Car', label: 'Belanja Besar' }
  ];
  function layananAktif(S, modeOpt) {
    siapkan(S);
    var md = modeOpt || (S.ojek && S.ojek.mode) || 'motor';
    return md === 'mobil' ? S.ojek.layananCarAktif : S.ojek.layananAktif;
  }
  function daftarLayananTersedia(modeOpt) {
    return modeOpt === 'mobil' ? LAYANAN_CAR : LAYANAN_MOTOR;
  }
  function adalahLengkap(S, modeOpt) {
    var list = daftarLayananTersedia(modeOpt), mp = layananAktif(S, modeOpt);
    return list.every(function (x) { return !!mp[x.id]; });
  }
  function toggleLayanan(S, jenis, modeOpt) {
    siapkan(S);
    var md = modeOpt || (S.ojek && S.ojek.mode) || 'motor';
    var list = daftarLayananTersedia(md), mp = layananAktif(S, md);
    if (!list.some(function (x) { return x.id === jenis; })) return 'Layanan tidak dikenal.';
    var aktifSkrg = list.filter(function (x) { return !!mp[x.id]; });
    if (mp[jenis] && aktifSkrg.length <= 1) return 'Minimal 1 layanan harus aktif agar bisa menerima order.';
    mp[jenis] = !mp[jenis];
    return true;
  }
  function setLayananLengkap(S, modeOpt) {
    siapkan(S);
    var md = modeOpt || (S.ojek && S.ojek.mode) || 'motor';
    var list = daftarLayananTersedia(md), mp = layananAktif(S, md);
    list.forEach(function (x) { mp[x.id] = true; });
    return true;
  }
  function ringkasLayanan(S, modeOpt, pidOpt) {
    siapkan(S);
    var md = modeOpt || (S.ojek && S.ojek.mode) || 'motor';
    if (md === 'pikap') return 'Kargo & Angkut';
    var pid = pidOpt || (S.ojek && S.ojek.platform) || 'gojek';
    var list = daftarLayananTersedia(md), mp = layananAktif(S, md);
    var akt = list.filter(function (x) { return !!mp[x.id]; });
    if (akt.length >= list.length) return 'Lengkap (' + list.length + ' layanan)';
    return akt.map(function (x) { return pid === 'grab' ? x.grab : x.gojek; }).join(' · ');
  }
  /* Status arus mudik / arus balik Lebaran: 'mudik' (H-7..H-1), 'balik' (H+2..H+7), atau '' */
  function statusMudik(n) {
    if (!KAL || !KAL.liburTahun) return '';
    var y = KAL.tgl(n).y, peta = KAL.liburTahun(y), leb = null, ks = Object.keys(peta);
    for (var i = 0; i < ks.length; i++) {
      if (peta[ks[i]].some(function (x) { return x.nama === 'Idulfitri' && x.jenis === 'libur'; })) {
        var dnL = +ks[i];
        if (leb === null || dnL < leb) leb = dnL;
      }
    }
    if (leb === null) return '';
    if (n >= leb - 7 && n <= leb - 1) return 'mudik';
    if (n >= leb + 2 && n <= leb + 7) return 'balik';
    return '';
  }
  function _titikTinggalKapal(S) {
    if (!S || !S.kapalExpress || !S.kapalExpress.aktif || !g.KK_KAPAL) return null;
    var stT = g.KK_KAPAL.statusTinggal ? g.KK_KAPAL.statusTinggal(S) : null;
    if (!stT || !stT.kabId || stT.kabId === S.kota) return null;
    var lokK = g.KK_KAPAL.lokasiSekarang ? g.KK_KAPAL.lokasiSekarang(S) : null;
    if (lokK && lokK.kabId === stT.kabId) return lokK;
    var W = g.KK_WILAYAH;
    return W && W.titikAwal ? W.titikAwal(stT.kabId) : { kabId: stT.kabId, kabNama: stT.kota || stT.kabId, kecId: 'pusat', kecNama: stT.kota || stT.kabId, desa: stT.pelabuhan || stT.kota || stT.kabId, lat: null, lon: null };
  }
  function lokasiRumah(S) {
    if (!S) return null;
    var tkKp = _titikTinggalKapal(S);
    if (tkKp) return tkKp;
    var W = g.KK_WILAYAH;
    if (S.rumah && S.rumah.wilayah && S.rumah.wilayah.kabId) {
      var punyaWil = !W || (W.kab ? !!W.kab(S.rumah.wilayah.kabId) : (W.kalbar && !!W.kalbar[S.rumah.wilayah.kabId]));
      if (punyaWil || S.rumah.wilayah.kabId === S.kota) return S.rumah.wilayah;
    }
    var t0 = W ? W.titikAwal(S.kota) : { kabId: S.kota || 'pontianak', kabNama: kota(S).nama, kecId: 'pusat', kecNama: kota(S).nama, desa: kota(S).nama, lat: null, lon: null };
    if (S.rumah) S.rumah.wilayah = t0;
    return t0;
  }
  function lokasiSekarang(S) {
    if (!S) return null;
    var rm = lokasiRumah(S);
    if (S.diri && S.diri.posisi === 'kos') {
      if (S.ojek && (!S.ojek.lokasi || S.ojek.lokasi.kabId !== rm.kabId)) S.ojek.lokasi = rm;
      return rm;
    }
    var tkKp = _titikTinggalKapal(S);
    if (tkKp && S.ojek && S.ojek.lokasi && S.ojek.lokasi.kabId !== tkKp.kabId) {
      /* P326: Sinkronkan lokasi jalanan saat berada di kota dinas kapal (Bali/Pontianak/transit), jangan nyangkut di domisili lama! */
      S.ojek.lokasi = tkKp;
      S.ojek.pos = { x: 0, y: 0 };
      return tkKp;
    }
    if (S.ojek && S.ojek.lokasi && S.ojek.lokasi.kecNama) return S.ojek.lokasi;
    if (S.ojek) S.ojek.lokasi = rm;
    return rm;
  }
  function jarakRumah(S) {
    if (S && S.diri && S.diri.posisi === 'kos') return 0;
    var rm = lokasiRumah(S), sk = lokasiSekarang(S);
    if (g.KK_WILAYAH && rm && sk && rm.lat != null && sk.lat != null) {
      return g.KK_WILAYAH.jarakKm(rm, sk);
    }
    var p = (S && S.ojek && S.ojek.pos) || { x: 0, y: 0 };
    return Math.round(Math.hypot(p.x || 0, p.y || 0) * 10) / 10;
  }
  function resetPos(S, x, y) {
    if (!S.ojek) return;
    S.ojek.pos = { x: x || 0, y: y || 0 };
    if (!x && !y) S.ojek.lokasi = lokasiRumah(S);
  }
  function aktif(S, pid) { var d = S.ojek.daftar[pid]; return !!d && d.status === 'aktif'; }
  function daftar(S, pid) {
    if (g.KK_VISA && g.KK_VISA.isWargaAsing && g.KK_VISA.isWargaAsing(S)) return 'Mitra ojol Indonesia (Gojek/Grab) khusus untuk Warga Negara Indonesia (WNI).';
    if (!g.KK_MOTOR.punya(S)) return 'Daftar driver butuh motor sendiri, SIM C, dan STNK. Beli motor dulu di Dealer Motor atau Agen Bekas.';
    if (S.ojek.daftar[pid] && S.ojek.daftar[pid].status === 'aktif') return 'Sudah aktif sebagai mitra ' + platform(pid).nama + '.';
    /* verifikasi e-KYC digital langsung aktif hari itu juga agar pemain bisa langsung bekerja */
    S.ojek.daftar[pid] = { status: 'aktif', aktifPada: S.hari };
    return true;
  }
  function putus(S, pid) {
    var p = platform(pid);
    if (!p || !S.ojek.daftar[pid]) return 'Belum terdaftar sebagai mitra ' + (p ? p.nama : pid) + '.';
    if (S.ojek.online && S.ojek.platform === pid) offline(S, true);
    delete S.ojek.daftar[pid];
    if (S.ojek.platform === pid) {
      var sisa = O.platform.filter(function (x) { return aktif(S, x.id); })[0];
      S.ojek.platform = sisa ? sisa.id : null;
    }
    return true;
  }
  function aktifCar(S, pid) {
    var dm = S && S.ojek && S.ojek.daftarMobil;
    return !!(dm && dm[pid] && dm[pid].status === 'aktif');
  }
  function daftarCar(S, pid) {
    var id = pid === 'grab' ? 'grab' : 'gojek';
    var namaCar = id === 'grab' ? 'GrabCar' : 'GoCar';
    if (g.KK_VISA && g.KK_VISA.isWargaAsing && g.KK_VISA.isWargaAsing(S)) return 'Mitra ' + namaCar + ' Indonesia khusus untuk Warga Negara Indonesia (WNI).';
    if (!S.mobil) return 'Daftar ' + namaCar + ' butuh mobil sendiri dan SIM A. Beli mobil dulu di Dealer Mobil.';
    if (g.KK_MOBIL && g.KK_MOBIL.pikap && g.KK_MOBIL.pikap(S)) return 'Mobil pikap tidak bisa didaftarkan untuk ' + namaCar + '.';
    S.ojek.daftarMobil = S.ojek.daftarMobil || {};
    if (aktifCar(S, id)) return 'Sudah aktif sebagai mitra ' + namaCar + '.';
    S.ojek.daftarMobil[id] = { status: 'aktif', aktifPada: S.hari };
    return true;
  }
  function putusCar(S, pid) {
    var id = pid === 'grab' ? 'grab' : 'gojek';
    var namaCar = id === 'grab' ? 'GrabCar' : 'GoCar';
    if (!S.ojek.daftarMobil || !S.ojek.daftarMobil[id]) return 'Belum terdaftar sebagai mitra ' + namaCar + '.';
    if (S.ojek.online && S.ojek.mode === 'mobil' && S.ojek.platform === id) offline(S, true);
    delete S.ojek.daftarMobil[id];
    if (S.ojek.mode === 'mobil' && S.ojek.platform === id) {
      var sisaC = ['gojek', 'grab'].filter(function (x) { return aktifCar(S, x); })[0];
      S.ojek.platform = sisaC || null;
    }
    return true;
  }
  function aktifPikap(S, pid) {
    var dp = S && S.ojek && S.ojek.daftarPikap;
    return !!(dp && dp[pid] && dp[pid].status === 'aktif');
  }
  function daftarPikap(S, pid) {
    var id = pid === 'deliveree' ? 'deliveree' : 'lalamove';
    var nmP = id === 'deliveree' ? 'Deliveree Kargo' : 'Lalamove Pick Up';
    if (g.KK_VISA && g.KK_VISA.isWargaAsing && g.KK_VISA.isWargaAsing(S)) return 'Mitra ' + nmP + ' Indonesia khusus untuk Warga Negara Indonesia (WNI).';
    if (!S.mobil || !(g.KK_MOBIL && g.KK_MOBIL.pikap && g.KK_MOBIL.pikap(S))) {
      return 'Daftar ' + nmP + ' butuh mobil pikap sendiri (Gran Max, Carry, L300, Super Cab, D-Max, dll). Beli pikap dulu di Dealer Mobil.';
    }
    S.ojek.daftarPikap = S.ojek.daftarPikap || {};
    if (aktifPikap(S, id)) return 'Sudah aktif sebagai mitra ' + nmP + '.';
    S.ojek.daftarPikap[id] = { status: 'aktif', aktifPada: S.hari };
    return true;
  }
  function putusPikap(S, pid) {
    var id = pid === 'deliveree' ? 'deliveree' : 'lalamove';
    var nmP = id === 'deliveree' ? 'Deliveree Kargo' : 'Lalamove Pick Up';
    if (!S.ojek.daftarPikap || !S.ojek.daftarPikap[id]) return 'Belum terdaftar sebagai mitra ' + nmP + '.';
    if (S.ojek.online && S.ojek.mode === 'pikap' && S.ojek.platform === id) offline(S, true);
    delete S.ojek.daftarPikap[id];
    if (S.ojek.mode === 'pikap' && S.ojek.platform === id) {
      var sisaP = ['lalamove', 'deliveree'].filter(function (x) { return aktifPikap(S, x); })[0];
      S.ojek.platform = sisaP || null;
    }
    return true;
  }

  /* tarif standar dunia nyata per zona (P82: fitur naik-turunkan tarif dihapus, selalu tarif standar resmi) */
  /* P195: zona dan tarif ojol mengikuti tahun. KP 348/2019 (berlaku Sep 2019), revisi zona II 16 Mar 2020, KP 564/2022 (4 Agu 2022). Angka = tengah batas bawah dan batas atas resmi. */
  function zonaOjol(S) {
    var k = kota(S) || {}; if (k.zona === 2) return 2;
    return /Kalimantan|Sulawesi|Gorontalo|Nusa Tenggara|Maluku|Papua/i.test((k.pulau || '') + ' ' + (k.provinsi || '')) ? 3 : 1;
  }
  function hariTgl(y, m, d) { return Date.UTC(y, m - 1, d) / 86400000; }
  function tabelTarif(S, zona) {
    if (g.KK_LN && g.KK_LN.tarifOjolNegara && g.KK_LN.negaraAktif && g.KK_LN.negaraAktif(S) !== 'id') {
      var tLn = g.KK_LN.tarifOjolNegara(S);
      if (tLn) return tLn;
    }
    var h = S.hari;
    if (h < hariTgl(2022, 8, 4)) {
      var Z = { 1: { minimal: 8500, kmMinimal: 4, perKm: 2075 }, 2: { minimal: h < hariTgl(2020, 3, 16) ? 9000 : 9750, kmMinimal: 4, perKm: h < hariTgl(2020, 3, 16) ? 2250 : 2450 }, 3: { minimal: 8500, kmMinimal: 4, perKm: 2350 } };
      return Z[zona];
    }
    if (h < hariTgl(2026, 1, 1)) return { 1: { minimal: 9000, kmMinimal: 4, perKm: 2250 }, 2: { minimal: 10700, kmMinimal: 4, perKm: 2675 }, 3: { minimal: 9500, kmMinimal: 4, perKm: 2525 } }[zona];
    return O.zona[zona] || (zona === 3 ? { minimal: 11000, kmMinimal: 4, perKm: 2750 } : O.zona[1]);
  }
  function infoTarif(S) { var zn = zonaOjol(S); var t = tabelTarif(S, zn); return { zona: zn, minimal: t.minimal, kmMinimal: t.kmMinimal, perKm: t.perKm, potongan: O.potongan }; }
  function tarifStandar(S, km) {
    var z = tabelTarif(S, zonaOjol(S));
    var t = km <= z.kmMinimal ? z.minimal : z.minimal + (km - z.kmMinimal) * z.perKm;
    return Math.round(t / 500) * 500;
  }
  function tarif(S, km) {
    return tarifStandar(S, km);
  }
  function ubahTarif(S) {
    siapkan(S);
    S.ojek.mult = 1;
    return true;
  }
  function bisaOnline(S, mode) {
    if (g.KK_VISA && g.KK_VISA.isWargaAsing && g.KK_VISA.isWargaAsing(S)) return 'Akun driver ojol Indonesia ditutup karena kewarganegaraanmu bukan WNI.';
    var lgSg = g.KK_SG && g.KK_SG.larangOjol(S); if (lgSg) return lgSg;
    var lgLn = g.KK_LN && g.KK_LN.larangOjol(S); if (lgLn) return lgLn;
    var kSup = g.KK_KERJA_SUPIR && g.KK_KERJA_SUPIR.terkunci(S); if (kSup) return kSup;
    if (g.KK_EKSPEDISI && g.KK_EKSPEDISI.sedangDiLuar(S)) return 'Pikapmu masih di ' + g.KK_EKSPEDISI.nama(g.KK_EKSPEDISI.posisi(S)) + ' (ekspedisi). Pulang dulu sebelum narik.';
    if (S.eko && S.hari <= (S.eko.suspendOjolSampai || -1)) return 'Akun driver sedang kena suspend sementara karena viral negatif! Buat klarifikasi di APK Sosmed atau tunggu besok.';
    if (S.hp && (S.hp.baterai || 0) <= 0 && !(S.hp.pbPasang && g.KK_DIRI && g.KK_DIRI.pbRingkasan && g.KK_DIRI.pbRingkasan(S).adaDaya)) {
      return 'Baterai HP habis (0%)! Cas HP atau sambungkan Power Bank dulu sebelum mulai online.';
    }
    var kotaFisikOj = (g.KK_DIRI && g.KK_DIRI.kabDi) ? (g.KK_DIRI.kabDi(S) || S.kota) : (lokasiSekarang(S).kabId || S.kota);
    var nmKotaOj = function (k) { return (g.KK_RUTE && g.KK_RUTE.nama) ? g.KK_RUTE.nama(k) : k; };
    if (mode === 'pikap') {
      var cp = S.mobil;
      if (!cp || !(g.KK_MOBIL && g.KK_MOBIL.pikap && g.KK_MOBIL.pikap(S))) return 'Belum punya mobil pikap aktif untuk Mode Pick Up.';
      if (cp.kotaLokasi && kotaFisikOj && cp.kotaLokasi !== kotaFisikOj) return '🚫 Pikapmu terparkir di ' + nmKotaOj(cp.kotaLokasi) + ', bukan di ' + nmKotaOj(kotaFisikOj) + '.';
      if (cp.mogokAir) return 'Pikap sedang mogok kena banjir (Water Hammer)! Kuras mesin dulu di Garasi.';
      if (g.KK_MOBIL && g.KK_MOBIL.disewakan && g.KK_MOBIL.disewakan(S)) return 'Pikap utama sedang disewakan di Sewa Aset. Hentikan sewa dulu atau ganti mobil di Garasi.';
      if (!['lalamove', 'deliveree'].some(function (id) { return aktifPikap(S, id); })) return 'Belum terdaftar sebagai mitra Lalamove / Deliveree Pick Up. Daftar dulu di menu Driver.';
      if (!g.KK_MOBIL.cukup(S, 8)) return cp.bbm === 'listrik' ? 'Baterai pikap listrik hampir habis. Cas dulu.' : 'Bensin/Solar pikap hampir habis. Isi dulu.';
      if (S.diri && S.diri.stamina < 15) return 'Stamina terlalu rendah untuk narik angkut barang. Istirahat dulu.';
      return null;
    }
    if (mode === 'mobil') {
      var c = S.mobil;
      if (!c) return 'Belum punya mobil untuk GoCar/GrabCar.';
      if (c.kotaLokasi && kotaFisikOj && c.kotaLokasi !== kotaFisikOj) return '🚫 Mobilmu (' + c.nama + ') terparkir di ' + nmKotaOj(c.kotaLokasi) + ', bukan di ' + nmKotaOj(kotaFisikOj) + '.';
      if (c.mogokAir) return 'Mobil sedang mogok kena banjir (Water Hammer)! Kuras mesin dulu di Garasi.';
      if (g.KK_MOBIL && g.KK_MOBIL.disewakan && g.KK_MOBIL.disewakan(S)) return 'Mobil utama sedang disewakan di Sewa Aset. Hentikan sewa dulu atau ganti mobil utama di Garasi.';
      if (g.KK_MOBIL && g.KK_MOBIL.pikap(S)) return 'Mobil pikap tidak bisa untuk GoCar/GrabCar. Gunakan Mode Pick Up!';
      if (!['gojek', 'grab'].some(function (id) { return aktifCar(S, id); })) return 'Belum terdaftar sebagai mitra GoCar / GrabCar. Daftar dulu di menu Ojol.';
      if (!g.KK_MOBIL.cukup(S, 6)) return c.bbm === 'listrik' ? 'Baterai mobil listrik hampir habis. Cas dulu.' : 'Bensin mobil hampir habis. Isi dulu.';
      if (S.diri && S.diri.stamina < 15) return 'Stamina terlalu rendah untuk narik. Istirahat dulu.';
      return null;
    }
    var m = S.motor;
    if (!m) return 'Belum punya motor.';
    if (m.kotaLokasi && kotaFisikOj && m.kotaLokasi !== kotaFisikOj) return '🚫 Motormu (' + m.nama + ') terparkir di ' + nmKotaOj(m.kotaLokasi) + ', bukan di ' + nmKotaOj(kotaFisikOj) + '.';
    if (m.mogokAir) return 'Motor sedang mogok kemasukan air banjir (Water Hammer)! Kuras mesin dulu di Garasi.';
    if (g.KK_MOTOR && g.KK_MOTOR.disewakan && g.KK_MOTOR.disewakan(S)) return 'Motor utama sedang disewakan di Sewa Aset. Hentikan sewa dulu atau ganti motor utama di Garasi.';
    if (!O.platform.some(function (p) { return aktif(S, p.id); })) return 'Akun driver belum aktif.';
    /* P244: tidak ada isi BBM otomatis saat Ojol — isi manual di SPBU/warung */
    if (!g.KK_MOTOR.cukup(S, 6)) return m.bbm === 'listrik' ? 'Baterai motor hampir habis.' : 'Bensin motor hampir habis. Isi dulu.';
    if (S.diri && S.diri.stamina < 15) return 'Stamina terlalu rendah untuk narik. Istirahat dulu.';
    return null;
  }
  function online(S, pid, mode) {
    if (S.diri) S.diri.diHotelHari = null; /* P551: pergi dari hotel */
    var md = mode === 'mobil' ? 'mobil' : mode === 'pikap' ? 'pikap' : 'motor';
    var e = bisaOnline(S, md); if (e) return e;
    /* P152: aki lemah (di bawah 30%) bisa gagal starter saat mau online */
    var kdStart = isR4(md) ? S.mobil : S.motor;
    if (kdStart && typeof kdStart.aki === 'number' && kdStart.aki < 30 && Math.random() < 0.25) return 'Starter gagal, aki ' + (isR4(md) ? 'mobil' : 'motor') + ' lemah (' + Math.round(kdStart.aki) + '%). Coba lagi atau ganti aki di Garasi.';
    if (md === 'pikap') {
      pid = pid === 'deliveree' ? 'deliveree' : 'lalamove';
      if (!aktifPikap(S, pid)) pid = ['lalamove', 'deliveree'].filter(function (id) { return aktifPikap(S, id); })[0] || pid;
      if (!aktifPikap(S, pid)) return 'Belum terdaftar sebagai mitra Pick Up. Daftar dulu di menu Driver.';
    } else if (md === 'mobil') {
      pid = pid === 'grab' ? 'grab' : 'gojek';
      if (!aktifCar(S, pid)) return 'Belum terdaftar sebagai mitra ' + (pid === 'grab' ? 'GrabCar' : 'GoCar') + '. Daftar dulu di menu Ojol.';
    }
    else if (!aktif(S, pid)) { pid = O.platform.filter(function (p) { return aktif(S, p.id); })[0].id; }
    if (S.distrib) S.distrib.dipos = false;
    var o = S.ojek; o.online = true; o.mode = md; o.modeTerakhir = md; o.platform = pid; o.tawaran = null; o.trip = null;
    o.berikut = waktu(S) + jeda(S);
    o.balik = null; o.pangkalan = null; o.diWarkop = null;
    if (pakaiPangkalan(o)) {
      var wk = WARKOP[Math.floor(Math.random() * WARKOP.length)];
      var dRmh = lokasiSekarang(S), tWk = titikWarkopDekat(dRmh); /* P542: warkop beda desa → ada perjalanan rumah → warkop */
      o.pangkalan = { titik: salinTitik(tWk || dRmh), wk: wk };
    }
    return true;
  }
  /* P542: titik warkop di desa lain dalam kecamatan yang sama (agar perjalanan dari rumah terlihat) */
  function titikWarkopDekat(dRmh) {
    var W = g.KK_WILAYAH;
    if (!W || !W.daftarKecamatan || !W.cariTitik || !dRmh || !dRmh.kabId) return null;
    var kcs = W.daftarKecamatan(dRmh.kabId) || [];
    var kc = kcs.filter(function (k) { return k.id === dRmh.kecId; })[0] || kcs[0];
    if (!kc || !kc.desa) return null;
    var lain = kc.desa.filter(function (d) { return d !== dRmh.desa; });
    if (!lain.length) return null;
    return W.cariTitik(dRmh.kabId, kc.id, lain[Math.floor(Math.random() * lain.length)]);
  }
  function offline(S, paksa) {
    var o = S.ojek;
    if (o.trip && !paksa) return 'Selesaikan order dulu atau tekan Batalkan order.';
    var diPkl = !o.trip && !o.balik && !!o.diWarkop && !!o.pangkalan; /* P427: offline di pangkalan = tetap duduk di sana, hanya berhenti terima order */
    if (o.trip) { o.trip = null; o.tolak++; }
    o.online = false; o.tawaran = null; o.tungguSpbu = null; o.balik = null; o.turun = null;
    if (!diPkl || paksa === 'pulang') { o.pangkalan = null; duduk(S, null); if (S.hp) S.hp.cas = false; }
    return true;
  }
  function batalTrip(S) {
    var o = S.ojek;
    if (!o.trip) return 'Tidak ada order yang sedang berjalan.';
    o.trip = null; o.tolak++; o.berikut = waktu(S) + jeda(S);
    return true;
  }

  var SKALA_ORDER = 0.3; /* P195: dikalibrasi lewat simulasi sehari penuh agar ojol bersih sekitar 1,3x UMK */
  function laju(S) {
    var jam = Math.floor(S.menit / 60) % 24, r = PERMINTAAN[jam] * SKALA_ORDER;
    if (g.KK_DUNIA && g.KK_DUNIA.hujanSekarang(S)) r *= 1.6;
    /* P176: pola permintaan akhir pekan — Senin–Kamis normal, Jumat +60%, Sabtu +80%, Minggu +100%; Ramadan mengalikan lagi di akhir pekan */
    var dowO = KAL.tgl(S.hari).dow, liburO = KAL.apakahLibur(S.hari);
    if (liburO && dowO !== 0) r *= 0.85;
    var fPekan = dowO === 5 ? 1.1 : dowO === 6 ? 1.15 : dowO === 0 ? 1.2 : 1; /* P195: akhir pekan naik wajar, tidak lagi 2x */
    r *= fPekan;
    if (fPekan > 1 && KAL.apakahRamadan && KAL.apakahRamadan(S.hari) > 0) r *= 1.1;
    if ((kota(S).zona || 1) === 2) r *= 1.2;
    if (g.KK_WILAYAH && g.KK_WILAYAH.faktorPenduduk) r *= g.KK_WILAYAH.faktorPenduduk(S); /* populasi kota/kabupaten memengaruhi volume order */
    if (g.KK_EKO && g.KK_EKO.infoSinyal) r *= g.KK_EKO.infoSinyal(S).faktorOjol; /* kekuatan sinyal provider SIM di kota vs desa */
    if (g.KK_REAL && g.KK_REAL.faktorPandemi) r *= g.KK_REAL.faktorPandemi(S, 'ojek'); /* P475: pandemi 2020–2022 */
    if (g.KK_REAL && g.KK_REAL.faktorEventBudaya) r *= g.KK_REAL.faktorEventBudaya(S); /* event budaya: Cap Go Meh Singkawang +250% dll */
    r *= g.KK_DIRI.faktorPromo(S, { tanpaPekan: true }); /* promo/keramaian harian; pola akhir pekan diatur di atas */
    var mudik = statusMudik(S.hari);
    if (mudik === 'mudik') r *= 2.1;
    else if (mudik === 'balik') r *= 1.85;
    if ((S.ojek.rating || 4.85) >= 4.75) r *= 1.18; /* rating tinggi buka order prioritas */
    var efHp = (g.KK_DIRI && g.KK_DIRI.efekHp) ? g.KK_DIRI.efekHp(S) : null;
    if (efHp && efHp.gpsBonus > 0) r *= (1 + efHp.gpsBonus); /* sinyal & GPS flagship bikin order masuk lebih gacor */
    var efRmh = (g.KK_DIRI && g.KK_DIRI.efekRumah) ? g.KK_DIRI.efekRumah(S) : null;
    if (efRmh && efRmh.bonusOrder > 0) r *= (1 + efRmh.bonusOrder); /* smartwatch bikin order lebih sigap */
    var isCar = isR4(S.ojek && S.ojek.mode);
    var nyaman = (g.KK_RUTE && g.KK_RUTE.nyaman) ? g.KK_RUTE.nyaman(isCar ? S.mobil : S.motor, isCar ? 'mobil' : 'motor') : 1;
    r *= Math.max(0.5, Math.min(1.6, Math.pow(nyaman, 1.2)));
    if (S.ojek && S.ojek.mode === 'pikap') r *= 0.85;
    else if (S.ojek && S.ojek.mode === 'mobil') {
      r *= 0.65; /* P195: GoCar order lebih sedikit tapi lebih besar; modal kendaraan jauh lebih mahal */
      var mpC = layananAktif(S, 'mobil');
      var wC = (mpC.penumpang ? 0.68 : 0) + (mpC.barang ? 0.18 : 0) + (mpC.belanja ? 0.14 : 0);
      r *= Math.max(0.32, wC);
    } else if (S.ojek) {
      var mpM = layananAktif(S, 'motor');
      var wM = (mpM.penumpang ? 0.44 : 0) + (mpM.makanan ? 0.28 : 0) + (mpM.barang ? 0.15 : 0) + (mpM.belanja ? 0.13 : 0);
      r *= Math.max(0.28, wM);
    }
    return r * Math.max(0.6, 1 - S.ojek.tolak * 0.05);
  }
  function jeda(S) { return Math.max(3, -Math.log(1 - Math.random()) * 60 / laju(S)); }

  function _buatTawaranPikap(S) {
    var asalT = lokasiSekarang(S);
    var asalKab = (asalT && asalT.kabId) || S.kota || 'pontianak';
    var R = g.KK_RUTE;
    var rkAsal = (R && R.kota && R.kota[asalKab]) || {};
    var asalProv = rkAsal.prov || (S.rumah && S.rumah.wilayah && S.rumah.wilayah.provNama) || '';
    var roll = Math.random();
    /* ~25% Lintas Provinsi, ~25% Antarkota Dalam Provinsi, ~50% Dalam Kota / Kab. Tetangga */
    var wantLintas = roll < 0.28;
    var wantAntarkota = !wantLintas && roll < 0.54;
    var tj = null, km = 15, tujuanTitik = null, lintasProv = false, tol = 0, kapalMob = 0, keProv = asalProv;
    var jalurR = null;
    if ((wantLintas || wantAntarkota) && R && R.kota && R.jalur) {
      var kIds = Object.keys(R.kota), kand = [];
      for (var i = 0; i < kIds.length; i++) {
        var cid = kIds[i];
        if (cid === asalKab) continue;
        var ck = R.kota[cid];
        if (wantLintas && ck.prov === asalProv) continue;
        if (wantAntarkota && ck.prov !== asalProv) continue;
        var j = R.jalur(asalKab, cid);
        if (!j) continue;
        if (wantLintas && j.km >= 65 && j.km <= 820) kand.push({ id: cid, k: ck, j: j });
        else if (wantAntarkota && j.km >= 38 && j.km <= 240) kand.push({ id: cid, k: ck, j: j });
      }
      if (kand.length) {
        var pick = kand[Math.floor(Math.random() * kand.length)];
        jalurR = pick.j;
        km = Math.round(pick.j.km);
        tol = pick.j.tol || 0;
        kapalMob = pick.j.kapalMobil || 0;
        keProv = pick.k.prov || '';
        lintasProv = !!(asalProv && keProv && keProv !== asalProv);
        tujuanTitik = (g.KK_WILAYAH && g.KK_WILAYAH.titikAwal) ? g.KK_WILAYAH.titikAwal(pick.id) : null;
        if (!tujuanTitik) tujuanTitik = { kabId: pick.id, kabNama: pick.k.nama, provNama: keProv, kecId: 'pusat', kecNama: pick.k.nama, desa: pick.k.nama, lat: null, lon: null };
      }
    }
    if (!tujuanTitik) {
      var minK = wantAntarkota ? 28 : 5, maxK = wantAntarkota ? 120 : 42;
      S.ojek.riwayatDesa = S.ojek.riwayatDesa || [];
      tj = (g.KK_WILAYAH && g.KK_WILAYAH.pilihTujuan) ? g.KK_WILAYAH.pilihTujuan(asalT, minK, maxK, S.ojek.riwayatDesa) : null;
      km = tj ? tj.km : Math.round((minK + Math.random() * (maxK - minK)) * 10) / 10;
      tujuanTitik = tj ? tj.titik : null;
    }
    var medan = (tj && tj.medan) || (g.KK_WILAYAH && g.KK_WILAYAH.medanJalan && tujuanTitik ? g.KK_WILAYAH.medanJalan(asalT, tujuanTitik) : null);
    if (jalurR && jalurR.ruas && jalurR.ruas.length && !medan) {
      var cond = jalurR.ruas[0].kondisi || (tol > 0 ? 'tol' : 'mulus');
      medan = infoMedanKode(cond === 'tol' ? 'kota' : cond);
    }
    var tujuanLabel = tujuanTitik ? (lintasProv
      ? (tujuanTitik.kabNama + ' (' + keProv + ')')
      : (tujuanTitik.desa + (tujuanTitik.kecNama && tujuanTitik.kecNama !== tujuanTitik.desa ? ', ' + tujuanTitik.kecNama : '') + (tujuanTitik.kabNama && tujuanTitik.kabId !== asalKab ? ' · ' + tujuanTitik.kabNama : ''))) : 'Lokasi Tujuan';
    var kapKg = Math.max(400, ((S.mobil && S.mobil.muat) || 400) * 2);
    var brg = BARANG_PIKAP[Math.floor(Math.random() * BARANG_PIKAP.length)];
    var kg = Math.max(80, Math.min(kapKg, Math.round((brg.kg[0] + Math.random() * (brg.kg[1] - brg.kg[0])) / 10) * 10));
    var jemput = Math.round((0.8 + Math.random() * 2.8) * 10) / 10;
    var arah = Math.random() * Math.PI * 2;
    var dx = Math.round(km * Math.cos(arah) * 100) / 100, dy = Math.round(km * Math.sin(arah) * 100) / 100;
    var isHujanO = !!(g.KK_DUNIA && g.KK_DUNIA.hujanSekarang && g.KK_DUNIA.hujanSekarang(S));
    var tuslah = (statusMudik(S.hari) ? 1.25 : 1) * (isHujanO ? 1.15 : 1);
    var fhPk = (g.KK_SEJARAH && g.KK_SEJARAH.fh && S) ? g.KK_SEJARAH.fh(S) : 1;
    var fTrPk = (g.KK_LN && g.KK_LN.faktorTarifTransport && S) ? g.KK_LN.faktorTarifTransport(S) : 1;
    var fPkTot = fhPk * fTrPk;
    var tarifKm = (4200 + 2600 * Math.min(1.5, kg / 800)) * brg.tarif * fPkTot;
    var muatBonus = 1 + Math.max(0, (((S.mobil && S.mobil.muat) || 400) - 400) / 900);
    var baseT = Math.max(Math.round(75000 * fPkTot), km * tarifKm * muatBonus * tuslah) + (lintasProv ? Math.round(180000 * fPkTot) : 0) + tol + kapalMob;
    var t = Math.round(baseT / 5000) * 5000;
    var pot = 0.15;
    var pId = S.ojek && S.ojek.platform === 'deliveree' ? 'deliveree' : 'lalamove';
    var lay = (pId === 'deliveree' ? 'Deliveree Kargo' : 'Lalamove Pick Up') + (lintasProv ? ' [Lintas Provinsi]' : km >= 45 ? ' [Antarkota]' : '');
    var tip = 0;
    var gPk = Math.random() < 0.5 ? 'cowok' : 'cewek'; /* P447: nama pengirim sesuai jenis kelaminnya */
    return {
      asalJenis: 'toko', asalNama: 'Gudang pengirim', asalIkon: '🏬', asalSeed: Math.floor(Math.random() * 1e6), tujuanJenis: Math.random() < 0.5 ? 'rumah' : 'warung', tujuanSeed: Math.floor(Math.random() * 1e6),
      jenis: 'angkutan', pikap: true, mobil: true, layanan: lay, barang: brg.nama, kg: kg,
      lintasProvinsi: lintasProv, dariProv: asalProv, keProv: keProv, tol: tol, kapalMobil: kapalMob,
      km: km, jemput: jemput, dx: dx, dy: dy, tujuanTitik: tujuanTitik, tujuanLabel: tujuanLabel,
      medan: medan, jarakJauh: km >= 45 || lintasProv, tarif: t, bersih: Math.round(t * (1 - pot)),
      tunai: false, gender: gPk, nama: (g.KK_NAMA && g.KK_NAMA.acak) ? g.KK_NAMA.acak(S, { gender: gPk }) : (gPk === 'cewek' ? (N.namaCewek || N.namaOrang) : (N.namaCowok || N.namaOrang))[0],
      tip: tip, sifatPnp: Math.random() < 0.18 ? 'dermawan' : 'normal'
    };
  }

  function buatTawaran(S) {
    if (S.ojek && S.ojek.mode === 'pikap') return _buatTawaranPikap(S);
    var jam = Math.floor(S.menit / 60) % 24, makan = (jam >= 11 && jam < 14) || (jam >= 18 && jam < 21);
    var isCar = isR4(S.ojek && S.ojek.mode);
    var isHujanO = !!(g.KK_DUNIA && g.KK_DUNIA.hujanSekarang && g.KK_DUNIA.hujanSekarang(S));
    /* P870: Pilih jenis order berdasarkan toggle layanan aktif pemain (Lengkap/Semua atau layanan spesifik!) */
    var mpLay = layananAktif(S, isCar ? 'mobil' : 'motor');
    var bobotJenis = [];
    if (isCar) {
      if (mpLay.penumpang) bobotJenis.push(['penumpang', 68]);
      if (mpLay.barang) bobotJenis.push(['barang', 18]);
      if (mpLay.belanja) bobotJenis.push(['belanja', isHujanO ? 19 : 14]);
      if (!bobotJenis.length) bobotJenis.push(['penumpang', 100]);
    } else {
      var bMakan = (makan ? 38 : 16) * (isHujanO ? 1.35 : 1);
      var bBelanja = ((jam >= 8 && jam < 12) || (jam >= 16 && jam < 21) ? 16 : 10) * (isHujanO ? 1.25 : 1);
      if (mpLay.penumpang) bobotJenis.push(['penumpang', makan ? 32 : 46]);
      if (mpLay.makanan) bobotJenis.push(['makanan', bMakan]);
      if (mpLay.barang) bobotJenis.push(['barang', 17]);
      if (mpLay.belanja) bobotJenis.push(['belanja', bBelanja]);
      if (!bobotJenis.length) bobotJenis.push(['penumpang', 100]);
    }
    var totBJ = bobotJenis.reduce(function (a, b) { return a + b[1]; }, 0), rBJ = Math.random() * totBJ, jenis = bobotJenis[0][0];
    for (var bi = 0; bi < bobotJenis.length; bi++) { rBJ -= bobotJenis[bi][1]; if (rBJ <= 0) { jenis = bobotJenis[bi][0]; break; } }
    /* GoCar: dalam kota 2-25 km, dan 1-5 kali sehari muncul order jarak jauh hingga 300 km; Ojol motor: 1-10 km + 1-4x 11-30 km */
    var bisaJauh = false, minKm, maxKm;
    if (isCar) {
      bisaJauh = (S.ojek.jauhCarHariIni || 0) < (S.ojek.jatahJauhCar == null ? 1 : S.ojek.jatahJauhCar) && Math.random() < 0.05;
      if (bisaJauh) { S.ojek.jauhCarHariIni = (S.ojek.jauhCarHariIni || 0) + 1; minKm = 35; maxKm = 280; }
      else { minKm = 2; maxKm = 14; }
    } else {
      bisaJauh = (S.ojek.jauhHariIni || 0) < (S.ojek.jatahJauh == null ? 1 : S.ojek.jatahJauh) && Math.random() < 0.2;
      if (bisaJauh) { S.ojek.jauhHariIni = (S.ojek.jauhHariIni || 0) + 1; minKm = 11; maxKm = 35; }
      else { minKm = 1; maxKm = 10; }
    }
    var asalT = lokasiSekarang(S);
    S.ojek.riwayatDesa = S.ojek.riwayatDesa || [];
    var tj = (g.KK_WILAYAH && g.KK_WILAYAH.pilihTujuan) ? g.KK_WILAYAH.pilihTujuan(asalT, minKm, maxKm, S.ojek.riwayatDesa) : null;
    /* P178: order jarak jauh tidak boleh membuat driver terlalu jauh dari rumah (maks 120 km garis lurus); bila lewat, pakai order dalam kota */
    var rmJ = lokasiRumah(S);
    if (bisaJauh && tj && tj.titik && rmJ && g.KK_WILAYAH.jarakKm && g.KK_WILAYAH.jarakKm(rmJ, tj.titik) > 120) {
      tj = g.KK_WILAYAH.pilihTujuan(asalT, 2, 25, S.ojek.riwayatDesa);
    }
    var km = tj ? tj.km : Math.round((minKm + Math.random() * (maxKm - minKm)) * 10) / 10;
    var tujuanTitik = tj ? tj.titik : null;
    var medan = (tj && tj.medan) || (g.KK_WILAYAH && g.KK_WILAYAH.medanJalan ? g.KK_WILAYAH.medanJalan(asalT, tujuanTitik) : null);
    var tujuanLabel = tujuanTitik ? (tujuanTitik.desa + (tujuanTitik.kecNama && tujuanTitik.kecNama !== tujuanTitik.desa ? ', ' + tujuanTitik.kecNama : '')) : '';
    var jemput = Math.round((0.5 + Math.random() * 2.5) * 10) / 10; /* P426: driver terdekat 0,5–3 km dari titik jemput */
    var arah = Math.random() * Math.PI * 2;
    var dx = Math.round(km * Math.cos(arah) * 100) / 100;
    var dy = Math.round(km * Math.sin(arah) * 100) / 100;
    var p = platform(S.ojek.platform || 'gojek');
    var dmpMbl = (isCar && g.KK_RUTE && g.KK_RUTE.infoDampakMobil) ? g.KK_RUTE.infoDampakMobil(S.mobil) : null;
    var dmpMtr = (!isCar && g.KK_RUTE && g.KK_RUTE.infoDampakMotor) ? g.KK_RUTE.infoDampakMotor(S.motor) : null;
    var pengaliMbl = dmpMbl ? dmpMbl.pengali : ((isCar && g.KK_RUTE && g.KK_RUTE.pengaliKelasMobil) ? g.KK_RUTE.pengaliKelasMobil(S.mobil) : 1);
    var kaliCar = isCar ? (((N.bisnisMobil && N.bisnisMobil.kaliTarifCar) || 2.3) * pengaliMbl) : 1;
    var pot = isCar ? ((N.bisnisMobil && N.bisnisMobil.potonganCar) || 0.2) : O.potongan;
    var jamMntO = (S.menit || 0) % 1440;
    var jamSibukO = (jamMntO >= 390 && jamMntO <= 540) || (jamMntO >= 990 && jamMntO <= 1170);
    var tuslah = (statusMudik(S.hari) ? 1.3 : 1) * (isHujanO ? 1.2 : 1) * (jamSibukO ? 1.2 : 1); /* tuslah Lebaran +30%, lonjakan hujan +20%, jam sibuk +20% */
    var asalLabel = asalT ? (asalT.desa + (asalT.kecNama && asalT.kecNama !== asalT.desa ? ', ' + asalT.kecNama : '')) : '';
    var surgePct = Math.round((tuslah - 1) * 100);
    var surgeSebab = isHujanO ? 'Hujan' : jamSibukO ? 'Jam Sibuk' : statusMudik(S.hari) ? 'Mudik' : '';
    var efHpT = (g.KK_DIRI && g.KK_DIRI.efekHp) ? g.KK_DIRI.efekHp(S) : null;
    var gpsB = efHpT ? (efHpT.gpsBonus || 0) : 0;
    var prioritas = (S.ojek.rating || 4.85) >= 4.75 && Math.random() < (0.35 + gpsB * 0.45);
    var t = Math.round(tarif(S, km) * kaliCar * tuslah * (jenis === 'belanja' ? 1.12 : 1) * (prioritas ? 1.15 : 1) / 500) * 500;
    var sufLayanan = (isCar && jenis === 'penumpang' && dmpMbl && dmpMbl.label !== 'Reguler') ? (' ' + dmpMbl.label) : (prioritas ? ' Prioritas' : '');
    var namaCarLay = (p.layananCar && p.layananCar[jenis]) ? p.layananCar[jenis] : (p.id === 'grab' ? 'GrabCar' : 'GoCar');
    var namaMtrLay = (p.layanan && p.layanan[jenis]) ? p.layanan[jenis] : (p.layanan ? p.layanan.penumpang : 'Ojol');
    var lay = (isCar ? namaCarLay : namaMtrLay) + sufLayanan;
    /* P680: hilangkan semua tip dari penumpang; sifat 'dermawan' tetap memberi rating 5 & apresiasi */
    var rSifat = Math.random();
    var sifatPnp = rSifat < 0.025 ? 'cancel_tengah' : (jenis === 'makanan' && rSifat < 0.045) ? 'order_fiktif' : rSifat < 0.18 ? 'dermawan' : rSifat < 0.30 ? 'rewel' : 'normal';
    var tipJauh = 0;
    var tjJ = pilihTujuan(jenis, S), gPnp = Math.random() < 0.5 ? 'cewek' : 'cowok', asalO = buatAsal(jenis, tjJ, S);
    var anakSkl = jenis === 'penumpang' && (tjJ === 'sekolah' || asalO.asalJenis === 'sekolah');
    return { anak: anakSkl, asalJenis: asalO.asalJenis, asalResto: asalO.asalResto || null, asalNama: asalO.asalNama, asalIkon: asalO.asalIkon, itemKet: asalO.itemKet || '', asalSeed: Math.floor(Math.random() * 1e6), tujuanJenis: tjJ, tujuanSeed: Math.floor(Math.random() * 1e6), jenis: jenis, layanan: lay, mobil: isCar, km: km, jemput: jemput, dx: dx, dy: dy, asalLabel: asalLabel, tujuanTitik: tujuanTitik, tujuanLabel: tujuanLabel, medan: medan, jarakJauh: bisaJauh, tarif: t, bersih: Math.round(t * (1 - pot)),
      surge: surgePct, surgeSebab: surgeSebab, tunai: false, gender: gPnp, nama: (g.KK_NAMA && g.KK_NAMA.acak) ? g.KK_NAMA.acak(S, { gender: gPnp }) : N.namaOrang[Math.floor(Math.random() * N.namaOrang.length)],
      tip: tipJauh, sifatPnp: sifatPnp };
  }
  function ambil(S) {
    var o = S.ojek, x = o.tawaran; if (!x) return 'Order sudah tidak ada.';
    if (S.diri && S.diri.stamina < 10) return 'Kamu terlalu capek untuk menerima order. Istirahat sebentar dulu.';
    var km = x.jemput + x.km, isCar = isR4(o.mode);
    var kend = isCar ? g.KK_MOBIL : g.KK_MOTOR;
    var extraSpbu = 0;
    if (!kend.cukup(S, km)) {
      if (isCar && S.mobil && (o.mode === 'pikap' || x.jarakJauh) && (S.mobil.isi || 0) >= 0.12) {
        var punyaL = (S.mobil.isi || 0) * (S.mobil.tangki || 43);
        var butuhL = km / Math.max(1, S.mobil.kml || 11);
        var kurangL = Math.max(0, butuhL - punyaL + 2);
        var hBbmE = (g.KK_MOTOR && g.KK_MOTOR.hargaBbm) ? g.KK_MOTOR.hargaBbm(S, S.mobil.bbmJenisAktif || S.mobil.bbm || 'pertalite') : 10000;
        extraSpbu = Math.round((kurangL * hBbmE) / 1000) * 1000;
        var danaTersedia = ((S.bank && S.bank.saldo) || 0) + ((S.uang && S.uang.dompet) || 0);
        if (danaTersedia < extraSpbu) return 'Bensin / saldo tidak cukup untuk isi ulang di SPBU selama perjalanan jauh ini (butuh ~' + rp(extraSpbu) + ').';
      } else {
        return isCar ? 'Bensin / baterai mobil tidak cukup untuk order ini.' : 'Bensin tidak cukup untuk order ini.';
      }
    }
    /* ukur pemakaian BBM trip lalu kembalikan dulu agar berkurang bertahap selama perjalanan (tidak langsung loncat 100→94) */
    var bbmTarget = null, bbmSebelum = 0, bbmDipakai = 0;
    if (isCar && S.mobil) { bbmTarget = 'mobil'; bbmSebelum = S.mobil.isi; }
    else if (!isCar && S.motor) {
      if (S.motor.bbm === 'listrik') { bbmTarget = 'motorEv'; bbmSebelum = S.motor.baterai; }
      else { bbmTarget = 'motor'; bbmSebelum = S.motor.isi; }
    }
    var r = kend.jalan(S, km, 1);
    if (!r || !r.ok) {
      if (extraSpbu > 0 && isCar && S.mobil) {
        /* Perjalanan lintas provinsi dengan isi ulang SPBU di tengah rute */
        var menitEst = Math.round(km / 48 * 60) + 18;
        r = { ok: true, menit: menitEst, kabar: ['⛽ Mampir isi BBM di SPBU lintas provinsi selama pengiriman (±' + rp(extraSpbu) + ').'] };
        bbmDipakai = Math.max(0.05, bbmSebelum - 0.15);
      } else {
        return (r && r.alasan) || 'Kendaraan tidak siap.';
      }
    } else {
      if (bbmTarget === 'mobil' && S.mobil) { bbmDipakai = Math.max(0, bbmSebelum - S.mobil.isi); S.mobil.isi = bbmSebelum; }
      else if (bbmTarget === 'motorEv' && S.motor) { bbmDipakai = Math.max(0, bbmSebelum - S.motor.baterai); S.motor.baterai = bbmSebelum; }
      else if (bbmTarget === 'motor' && S.motor) { bbmDipakai = Math.max(0, bbmSebelum - S.motor.isi); S.motor.isi = bbmSebelum; }
    }
    if (S.hp && S.hp.cas) S.hp.cas = false; /* berhenti cas stopkontak toko saat berangkat antar penumpang */
    if (o.balik) { /* P419: order masuk saat balik ke pangkalan — sudah lewat setengah jalan berarti posisi dekat pangkalan */
      var lkB = lokasiLive(S);
      if (lkB && lkB.kecNama) o.lokasi = salinTitik(lkB);
      else if (o.pangkalan && o.pangkalan.titik && o.balik.kmSelesai >= o.balik.km / 2) o.lokasi = salinTitik(o.pangkalan.titik);
      o.balik = null;
    }
    var dariWk = (o.diWarkop && !o.balik) ? o.diWarkop : null;
    var asalTitik = lokasiSekarang(S);
    var tunggu = x.jenis === 'angkutan' ? 12 : x.jenis === 'makanan' ? 8 + Math.floor(Math.random() * 10) : x.jenis === 'belanja' ? 6 + Math.floor(Math.random() * 7) : x.jenis === 'barang' ? 4 : 2;
    var fakMedan = (x.medan && x.medan.kec) ? Math.max(0.45, x.medan.kec) : 1;
    var dmpCpt = (!isCar && g.KK_RUTE && g.KK_RUTE.infoDampakMotor) ? (g.KK_RUTE.infoDampakMotor(S.motor).cepatBonus || 0) : 0;
    var mntJalan = Math.max(3, Math.round((r.menit / fakMedan) * (1 - dmpCpt)));
    var menitJemput = Math.round(mntJalan * x.jemput / km) + tunggu, total = mntJalan + tunggu;
    var kmTot = Math.round(km * 10) / 10; /* P426: perjalanan dihitung dalam km (jemput lalu antar), maju sesuai kecepatan kendaraan */
    o.trip = { satuan: 'km', menitEstimasi: total, x: x, tunggu: 0, total: kmTot, jemput: Math.round((x.jemput || 0) * 10) / 10, jalan: 0, kmTotal: Math.round(km * 10) / 10, kmSelesai: 0, asalTitik: asalTitik, kabar: r.kabar, bbmTarget: bbmTarget, bbmSisa: bbmDipakai, extraSpbu: extraSpbu };
    o.tawaran = null; o.turun = null;
    /* P516: langsung narik, tanpa adegan naik motor dari pangkalan */
    duduk(S, null);
    return true;
  }
  /* P431: berangkat dari pangkalan — selesai saat adegan memberi tanda (motor sudah masuk lajur), batas aman 16 detik */
  function berangkatAktif(o) {
    var b = o && o.trip && o.trip.berangkat; if (!b) return false;
    if ((g.KK_SINYAL_BERANGKAT === b.kunci) || Date.now() - b.mulai > 16000) { o.trip.berangkat = null; return false; }
    return true;
  }
  function lewati(S) { var o = S.ojek; o.tawaran = null; o.tolak++; o.berikut = waktu(S) + jeda(S); return true; }
  function kedaluwarsa(S) { var o = S.ojek; o.tawaran = null; o.berikut = waktu(S) + jeda(S); }

  function selesai(S) {
    var o = S.ojek, tr = o.trip, x = tr.x, kabar = tr.kabar.slice(), dapat = x.bersih;
    if (g.KK_SUARA && g.KK_SUARA.bunyi) g.KK_SUARA.bunyi('koin'); /* P489: order selesai, uang masuk */
    if (tr.extraSpbu > 0) {
      var spC = tr.extraSpbu;
      if (S.bank && S.bank.saldo >= spC) { S.bank.saldo -= spC; if (g.KK_MOTOR && g.KK_MOTOR.catatBank) g.KK_MOTOR.catatBank(S, 'Isi BBM SPBU perjalanan jauh', -spC); }
      else if (S.uang && (S.uang.dompet || 0) >= spC) { S.uang.dompet -= spC; }
      else if (S.bank) { S.bank.saldo = Math.max(0, (S.bank.saldo || 0) - spC); }
    }
    if (tr.bbmSisa > 0 && tr.bbmTarget) {
      if (tr.bbmTarget === 'mobil' && S.mobil) S.mobil.isi = Math.max(0, S.mobil.isi - tr.bbmSisa);
      else if (tr.bbmTarget === 'motorEv' && S.motor) S.motor.baterai = Math.max(0, S.motor.baterai - tr.bbmSisa);
      else if (tr.bbmTarget === 'motor' && S.motor) S.motor.isi = Math.max(0, S.motor.isi - tr.bbmSisa);
      tr.bbmSisa = 0;
    }
    /* P239: seluruh pembayaran ojol / GoCar / GrabCar / Pick Up non-tunai, langsung masuk Saldo Driver */
    o.dompet += dapat;
    var caraTeks = ' (Saldo Driver)';
    o.pos = o.pos || { x: 0, y: 0 };
    o.pos.x += (x.dx != null ? x.dx : x.km);
    o.pos.y += (x.dy != null ? x.dy : 0);
    if (x.tujuanTitik) {
      o.lokasi = x.tujuanTitik;
      if (x.tujuanTitik.kabId) {
        if (isR4(o.mode) && S.mobil) S.mobil.kotaLokasi = x.tujuanTitik.kabId;
        else if (!isR4(o.mode) && S.motor) S.motor.kotaLokasi = x.tujuanTitik.kabId;
      }
      o.riwayatDesa = o.riwayatDesa || [];
      if (x.tujuanTitik.desa) {
        o.riwayatDesa.push(x.tujuanTitik.desa);
        if (o.riwayatDesa.length > 5) o.riwayatDesa.shift();
      }
    }
    o.hariIni.trip++; o.hariIni.bersih += dapat; o.total.trip++; o.total.bersih += dapat;
    if (isR4(o.mode)) {
      if (S.mobil) S.mobil.totalHasil = (S.mobil.totalHasil || 0) + dapat;
      S.hariIni.mobil = (S.hariIni.mobil || 0) + dapat;
    } else {
      if (S.motor) S.motor.totalHasil = (S.motor.totalHasil || 0) + dapat;
      S.hariIni.ojek = (S.hariIni.ojek || 0) + dapat;
    }
    S.penghasilanBulanIni = (S.penghasilanBulanIni || 0) + dapat;
    /* evaluasi rating & komentar penumpang nyata berdasarkan kondisi kendaraan, stamina, & kebersihan */
    var skor = 4.85;
    var isCarS = isR4(o.mode);
    var knd = isCarS ? S.mobil : S.motor;
    if (knd) {
      var kmNowK = knd.km || 0;
      if ((kmNowK - (knd.kmServis || 0)) > (isCarS ? 10000 : 4000)) skor -= 0.55;
      if (!isCarS && knd.bbm !== 'listrik' && (kmNowK - (knd.kmOli || 0)) > 2500) skor -= 0.4;
      if ((kmNowK - (knd.kmBan || 0)) > (isCarS ? 40000 : 15000)) skor -= 0.35;
      if (knd.suspensi != null && knd.suspensi < 45) skor -= 0.45;
      if (knd.modif && (knd.modif.shock || knd.modif.shockbreaker || knd.modif.suspensi)) {
        skor += 0.25;
        if (x.medan && (x.medan.kode === 'rusak' || x.medan.kode === 'tanah' || x.medan.kode === 'bergelombang')) {
          skor += 0.15;
          kabar.push('🛞 Shock upgrade menjaga kestabilan & kenyamanan di jalan ' + (x.medan.nama || 'rusak') + ' (+Rating)!');
        }
      }
      if ((knd.kotor || 0) >= 6.5) skor -= 0.45;
      else if ((knd.kotor || 0) <= 1.5) skor += 0.15;
    }
    if (S.diri && S.diri.stamina < 25) skor -= 0.35;
    if (S.ojek.cuciSampai && S.hari <= S.ojek.cuciSampai) skor += 0.2;
    var dmpNyaman = isCarS
      ? (g.KK_RUTE && g.KK_RUTE.infoDampakMobil ? g.KK_RUTE.infoDampakMobil(S.mobil) : null)
      : (g.KK_RUTE && g.KK_RUTE.infoDampakMotor ? g.KK_RUTE.infoDampakMotor(S.motor) : null);
    if (dmpNyaman) {
      skor += (dmpNyaman.ratingBonus || 0);
      if (S.diri && dmpNyaman.hematStamina > 0) {
        S.diri.stamina = Math.min(KK_STAMINA_MAKS(S), (S.diri.stamina || 0) + Math.min(8, Math.round((tr.kmTotal || 4) * 0.25 * dmpNyaman.hematStamina * 10) / 10));
      }
    }
    var bintangTrip = Math.max(2, Math.min(5, Math.round(skor + (Math.random() - 0.35) * 0.7)));
    var nRat = Math.min(50, (o.ratingCount || 0));
    o.rating = Math.round((((o.rating || 4.85) * (nRat + 10) + bintangTrip) / (nRat + 11)) * 100) / 100;
    o.ratingCount = (o.ratingCount || 0) + 1;
    var komPos = ['Driver ramah, kendaraan bersih & nyaman!', 'Mantap, cepat sampai & sopan.', 'Kendaraan wangi terawat, jempol 5!', 'Pelayanan bintang 5, recommended!'];
    var komNeg = ['Kendaraan agak bergetar, perlu servis.', 'Driver terlihat capek, hati-hati di jalan.', 'Lumayan, tapi mesin agak kasar.'];
    var kom = bintangTrip >= 5 ? komPos[o.ratingCount % komPos.length] : (bintangTrip >= 4 ? 'Perjalanan aman dan lancar.' : komNeg[o.ratingCount % komNeg.length]);
    o.ulasan = o.ulasan || [];
    o.ulasan.unshift({ nama: x.nama, bintang: bintangTrip, teks: kom, hari: S.hari });
    if (o.ulasan.length > 15) o.ulasan.length = 15;

    var diLok = (o.lokasi && o.lokasi.kecNama) ? (' di ' + o.lokasi.desa + ', ' + o.lokasi.kecNama) : '';
    kabar.unshift(x.layanan + ' selesai (' + x.km.toLocaleString('id-ID') + ' km)' + diLok + ' · ★' + bintangTrip + ' · +' + rp(dapat) + caraTeks + '.');
    /* P383 (#4): Penumpang yang nyaman ngobrol & beri ★5 berpeluang bertukar WA -> masuk Kontak / Chat */
    if (bintangTrip >= 5 && x.nama && x.sifatPnp !== 'rewel' && x.sifatPnp !== 'order_fiktif' && g.KK_TEMAN && g.KK_TEMAN.tambah) {
      var sudahKenal = (S.teman || []).some(function (t) { return t && t.nama && String(t.nama).toLowerCase() === String(x.nama).toLowerCase(); });
      var pelKenal = x.sifatPnp === 'dermawan' ? 0.25 : 0.14;
      if (!sudahKenal && Math.random() < pelKenal) {
        var gPnp = Math.random() < 0.55 ? ((S.profil && S.profil.gender === 'cowok') ? 'cewek' : 'cowok') : ((S.profil && S.profil.gender === 'cowok') ? 'cowok' : 'cewek');
        var thnLahirP = (g.KK_KAL ? g.KK_KAL.tgl(S.hari).y : 2020) - (19 + Math.floor(Math.random() * 13));
        var tglLP = thnLahirP + '-0' + (1 + Math.floor(Math.random() * 9)) + '-' + (10 + Math.floor(Math.random() * 18));
        var rKenal = g.KK_TEMAN.tambah(S, x.nama, gPnp, 'kenalan', tglLP, null, { asal: 'Penumpang ' + x.layanan });
        if (rKenal && rKenal.ok) kabar.push('💬 ' + x.nama + ' (penumpang ' + x.layanan + ') cocok ngobrol di jalan & bertukar nomor WA! Kini ada di menu Kontak / Chat.');
      }
    }
    /* P87 (Ide #5, #4, #9): Dinamika Penumpang (Dermawan/Order Fiktif), E-Toll Otomatis, & Razia Polisi STNK/Plat */
    if (x.sifatPnp === 'dermawan') {
      kabar.push('🌟 Penumpang Ramah (' + x.nama + '): Sangat puas dengan pelayananmu dan memberi ulasan bintang 5!');
    } else if (x.sifatPnp === 'order_fiktif') {
      if (S.diri) { S.diri.kenyang = Math.min(100, (S.diri.kenyang || 50) + 45); S.diri.minum = Math.min(100, (S.diri.minum || 50) + 45); }
      kabar.push('📦 Order Fiktif! Nomor pemesan tidak aktif saat tiba di titik antar — pihak aplikasi mengganti rugi saldo & makanan+minumannya boleh kamu santap (+45% kenyang & +45% minum)!');
    }
    if (isCarS && x.km >= 18 && g.KK_DIRI && g.KK_DIRI.pakaiEtoll) {
      var tarifTol = x.km >= 60 ? 35000 : 14000;
      var rTol = g.KK_DIRI.pakaiEtoll(S, tarifTol, 'Tol Dalam/Antarkota');
      if (rTol && rTol.ok) { o.dompet += tarifTol; kabar.push(rTol.teks + ' Tarif tol diganti penumpang (+' + rp(tarifTol) + ').'); }
    }
    if (knd && knd.pajakTempo && S.hari > knd.pajakTempo && Math.random() < 0.14) {
      var dendaRazia = isCarS ? 250000 : 100000;
      if (S.uang && (S.uang.dompet || 0) >= dendaRazia) S.uang.dompet -= dendaRazia;
      else if (S.bank) S.bank.saldo = Math.max(0, (S.bank.saldo || 0) - dendaRazia);
      kabar.push('🚓 RAZIA POLISI LALU LINTAS! Pajak STNK ' + knd.nama + ' mati/menunggak — kamu kena tilang ' + rp(dendaRazia) + '! Segera perpanjang STNK di menu Kendaraan.');
    }
    if (g.KK_EKO && g.KK_EKO.cekBanjirMogok) {
      var kbAir = g.KK_EKO.cekBanjirMogok(S, o.mode);
      if (kbAir) { kabar.push(kbAir); o.online = false; }
    }
    if (g.KK_REAL && g.KK_REAL.catatAusPerjalanan) {
      var kbAus = g.KK_REAL.catatAusPerjalanan(S, o.mode, x.km, x.medan);
      if (kbAus) kabar.push(kbAus);
    }
    o.trip = null; o.berikut = waktu(S) + jeda(S);
    o.turun = null; /* P515: tanpa jeda adegan turun/serah pesanan (seperti travel); adegan jemput/ambil tetap ada */
    mulaiBalik(S, kabar);
    if (o.offlineSetelahTrip || (S.hp && (S.hp.baterai || 0) <= 0 && !(S.hp.pbPasang && g.KK_DIRI && g.KK_DIRI.pbRingkasan && g.KK_DIRI.pbRingkasan(S).adaDaya))) {
      o.online = false; o.offlineSetelahTrip = false;
      kabar.push('🔋 Penumpang sampai tujuan! Karena baterai HP 0% / kuota habis, akun driver otomatis offline.');
    }
    return kabar;
  }

  /* Kecepatan dinamis realistis untuk Ojol & GoCar sesuai medan jalan, hujan/lumpur, jenis kendaraan (Trail/SUV tangguh!), jam sibuk kota, dan level gigi */
  var MOTOR_TRAIL = { klx150: 1, crf150: 1, wr155: 1, adv160: 1, xsr155: 1 };
  function infoMedanKode(kode) {
    var MI = g.KK_WILAYAH && g.KK_WILAYAH.MEDAN_INFO;
    if (MI && MI[kode]) return MI[kode];
    return { kode: kode || 'kota', nama: 'Aspal Perkotaan', ikon: '🛣️', kec: 1.0 };
  }
  function lokasiLive(S) {
    var o = S && S.ojek;
    if (o && !o.trip && o.balik && o.pangkalan && o.pangkalan.titik && o.balik.dari && g.KK_WILAYAH && g.KK_WILAYAH.titikAntara) { /* P419: posisi saat balik ke pangkalan */
      return g.KK_WILAYAH.titikAntara(o.balik.dari, o.pangkalan.titik, Math.min(1, o.balik.kmSelesai / Math.max(0.1, o.balik.km)));
    }
    if (!o || !o.trip) return lokasiSekarang(S);
    var tr = o.trip, x = tr.x;
    var uAntar = tr.total > tr.jemput ? Math.max(0, Math.min(1, (tr.jalan - tr.jemput) / Math.max(0.5, tr.total - tr.jemput))) : 0;
    if (tr.asalTitik && x && x.tujuanTitik && g.KK_WILAYAH && g.KK_WILAYAH.titikAntara) {
      return g.KK_WILAYAH.titikAntara(tr.asalTitik, x.tujuanTitik, uAntar);
    }
    return uAntar >= 0.5 && x && x.tujuanTitik ? x.tujuanTitik : (tr.asalTitik || lokasiSekarang(S));
  }
  function kecepatan(S, medanOpsi) {
    var o = S && S.ojek, isCar = !!(o && isR4(o.mode));
    var tr = o && o.trip;
    var lokNow = lokasiLive(S);
    var mdKode = medanOpsi || (lokNow && lokNow.medan) || (tr && tr.x && tr.x.medan && tr.x.medan.kode) || 'kota';
    var md = infoMedanKode(mdKode);
    var isHujan = !!(g.KK_DUNIA && g.KK_DUNIA.hujanSekarang && g.KK_DUNIA.hujanSekarang(S));
    var mId = S && S.motor ? String(S.motor.id || '').replace(/-bekas$/, '') : '';
    var isTrail = !isCar && (!!MOTOR_TRAIL[mId] || !!(S && S.motor && S.motor.kuat));
    var isNonMatic = !isCar && (isTrail || /^(satriafu|cb150r|w175|gsxr150|cbr150|r15|r15m|mt25|cbr250|cbr250sp|ninja250|r25|zx25r|zx25rr|zx4rr|zx6r|zx10r|harleysport|r1m|cbr1000|rxking|r6)$/.test(mId));
    var isMoge = !isCar && /^(zx4rr|zx6r|zx10r|harleysport|r1m|cbr1000|r6)$/.test(mId);
    var isSuv = isCar && S && S.mobil && (S.mobil.bentuk === 'suv' || S.mobil.bentuk === 'pikap');
    var vmaxKend = (g.KK_RUTE && g.KK_RUTE.vmaxKendaraan) ? g.KK_RUTE.vmaxKendaraan(S, isCar ? 'mobil' : 'motor') : (isCar ? 170 : 100);
    var mulusCap = Math.round(isCar ? Math.min(115, vmaxKend * 0.88) : vmaxKend * 0.85); /* P547: mobil maks 115 km/j & 88% vmax; motor 85% vmax di aspal mulus */
    var loNorm = isCar ? Math.max(54, Math.round(mulusCap * 0.58)) : isMoge ? Math.max(68, Math.round(mulusCap * 0.56)) : isNonMatic ? Math.max(56, Math.round(mulusCap * 0.62)) : Math.max(46, Math.round(mulusCap * 0.62));
    var hiNorm = mulusCap;
    var mnK = ((S && S.hari) || 0) * 1440 + ((S && S.menit) || 0);
    var base = loNorm + (hiNorm - loNorm) * (0.52 + 0.16 * Math.sin(mnK * 0.045) + 0.08 * Math.sin(mnK * 0.017 + 1.3)); /* P430: variasi kecepatan pelan & halus (tidak naik-turun tiap beberapa detik) */
    var bonusOffroad = (isTrail || isSuv) ? 1.48 : (isNonMatic ? 1.28 : 1.0);
    var capLo = 14, capHi = hiNorm, fMd = 1.0, ket = md.nama;
    if (mdKode === 'tanah') {
      fMd = isHujan ? 0.30 : 0.48;
      capLo = isHujan ? 10 : 18; capHi = Math.round((isHujan ? 22 : 34) * bonusOffroad);
      ket = isHujan ? 'Tanah Lumpur Becek' + (isTrail || isSuv ? ' (Offroad+)' : isNonMatic ? ' (Non-Matic+)' : ' (Matic Berat)') : 'Jalan Tanah Laterit';
    } else if (mdKode === 'rusak') {
      fMd = isHujan ? 0.40 : 0.50;
      capLo = isNonMatic || isTrail ? 26 : 16;
      capHi = Math.round((isHujan ? 28 : 34) * bonusOffroad);
      ket = isHujan ? 'Jalan Rusak · Lubang Berair' : ('Jalan Rusak Berlubang' + (isTrail ? ' (Trail Stabil)' : isNonMatic ? ' (Non-Matic Stabil)' : ' (Matic Pelan · Pegal)'));
    } else if (mdKode === 'perbukitan') {
      fMd = isHujan ? 0.64 : 0.76;
      capLo = 34; capHi = Math.round((isHujan ? 54 : 68) * (isNonMatic ? 1.12 : 1));
      ket = 'Perbukitan Berkelok';
    } else if (mdKode === 'bergelombang') {
      fMd = isHujan ? 0.72 : 0.84;
      capLo = 38; capHi = Math.round((isHujan ? 60 : 76) * (isNonMatic ? 1.1 : 1));
      ket = 'Aspal Bergelombang';
    } else if (mdKode === 'pesisir') {
      fMd = isHujan ? 0.80 : 0.96;
      capLo = 44; capHi = Math.round(hiNorm * (isHujan ? 0.82 : 1.0));
      ket = 'Jalan Pesisir Mulus';
    } else {
      /* kota / mulus */
      var jamH = ((S && S.menit) || 480) % 1440 / 60;
      var sibuk = mdKode === 'kota' && ((jamH >= 6.5 && jamH < 9.0) || (jamH >= 16.5 && jamH < 19.0));
      fMd = (sibuk ? 0.52 : 0.96) * (isHujan ? 0.84 : 1.0);
      capLo = sibuk ? 20 : 42;
      capHi = sibuk ? 38 : Math.round(hiNorm * (isHujan ? 0.84 : 1.0));
      ket = sibuk ? 'Lalu Lintas Padat Kota' : (isHujan ? 'Aspal Basah Hujan' : md.nama);
    }
    var v = base * fMd * (mdKode === 'tanah' || mdKode === 'rusak' ? bonusOffroad : 1);
    if (tr && tr.jalan < tr.jemput) { v *= 0.84; }
    v = Math.max(capLo, Math.min(capHi, v));
    /* P153: jalan rusak berlubang, suspensi 100% = +35% (motor maupun mobil ojol), makin aus makin kecil bonusnya */
    if (mdKode === 'rusak') {
      var kdSu = isCar ? (S && S.mobil) : (S && S.motor);
      var spSu = kdSu && (kdSu.suspensi == null ? 100 : kdSu.suspensi) > 0 ? 100 : 0;
      var bSu = 1 + 0.35 * spSu / 100;
      v = Math.max(capLo, Math.min(capHi * bSu, v * bSu));
    }
    if (!isFinite(v) || isNaN(v)) v = capLo;
    return { kmh: Math.round(v * 10) / 10, medan: mdKode, ikon: md.ikon || '🛣️', namaKondisi: ket, isMatic: !isCar && !isNonMatic, gigi: 2 };
  }

  /* dipanggil tiap langkah waktu saat online. Hasil: kabar (teks) */
  function mulaiBalik(S, kabar) {
    var o = S.ojek; o.balik = null;
    if (S.diri && S.diri.diTempat && !S.diri.diTempat.pangkalan) S.diri.diTempat = null; /* P427: selesai isi BBM → tinggalkan SPBU */
    if (!o.online || !pakaiPangkalan(o) || !o.pangkalan || !o.pangkalan.titik) return;
    var W = g.KK_WILAYAH, dari = lokasiSekarang(S), ke = o.pangkalan.titik, km = 0;
    if (W && W.jarakKm && dari && ke && dari.lat != null && ke.lat != null) km = W.jarakKm(dari, ke) * 1.25; /* garis lurus → jarak jalan */
    else if (o.trip == null && o.pos) km = Math.hypot(o.pos.x || 0, o.pos.y || 0);
    km = Math.round(km * 10) / 10;
    var bedaDesa = !!(dari && ke && (dari.desa !== ke.desa || dari.kecId !== ke.kecId || dari.kabId !== ke.kabId)); /* P542 */
    if (km < 0.3 && !bedaDesa) { o.lokasi = salinTitik(ke); duduk(S, o.pangkalan.wk); return; }
    if (bedaDesa && km < 0.8) km = 0.8; /* P542: jarak minimal rumah → warkop agar animasi perjalanan tampil */
    /* P422: perjalanan balik ditampilkan cukup lama agar animasinya terlihat (±6–18 detik pada kecepatan 1×) */
    var mntB = km / 50 * 60, dtkB = Math.max(6, Math.min(18, km * 1.2));
    o.balik = { km: km, kmSelesai: 0, dari: salinTitik(dari), lambat: Math.max(0.15, Math.min(1, mntB / (dtkB * 2))) };
    if (kabar) kabar.push('↩️ Balik ke pangkalan ' + o.pangkalan.wk.nama + ' (' + km.toLocaleString('id-ID') + ' km). Order tetap bisa masuk di jalan.');
  }
  function turunAktif(o) { return !!(o && o.turun && (Date.now() - o.turun.mulai) < TURUN_MS); }
  /* P430: balik ke pangkalan — putar arah dulu (pelan), lalu melaju, dan melambat halus menjelang pangkalan */
  var PUTAR_MS = 6000, REM_KM = 0.6; /* P431: menepi, tunggu lajur lawan kosong, putar, lalu menambah kecepatan */
  function faktorBalik(b, o) {
    var fPutar = 1; /* P493: animasi putar balik dihapus — jarak balik langsung berjalan normal */
    var sisa = Math.max(0, b.km - b.kmSelesai), fRem = Math.max(0.18, Math.min(1, sisa / REM_KM));
    return Math.min(fPutar, fRem);
  }
  function langkahBalik(S, dMenit) {
    var o = S.ojek, b = o.balik; if (!b) return [];
    if (turunAktif(o)) return []; /* P423: tunggu penumpang turun / pesanan diserahkan dulu */
    if (S.aktAnim && S.aktAnim.jenis === 'spbu') return [];
    if (!b.mulaiMs) b.mulaiMs = Date.now();
    var v = kecepatan(S), step = Math.max(0, (v.kmh || 30) * dMenit / 60) * faktorBalik(b, o);
    step = Math.min(step, b.km - b.kmSelesai);
    var isCar = isR4(o.mode);
    if (isCar && S.mobil) {
      if (S.mobil.bbm === 'listrik' && typeof S.mobil.baterai === 'number') S.mobil.baterai = Math.max(0, S.mobil.baterai - step * 0.5);
      else S.mobil.isi = Math.max(0, S.mobil.isi - (step / Math.max(1, S.mobil.kml || 12)) / Math.max(1, S.mobil.tangki || 45));
      S.mobil.km = (S.mobil.km || 0) + step;
    } else if (S.motor) {
      if (S.motor.bbm === 'listrik') S.motor.baterai = Math.max(0, S.motor.baterai - step);
      else S.motor.isi = Math.max(0, S.motor.isi - step / Math.max(1, S.motor.kml || 45));
      S.motor.km = (S.motor.km || 0) + step;
    }
    b.kmSelesai += step;
    if (b.kmSelesai >= b.km - 0.001) {
      o.balik = null;
      if (o.pangkalan) { o.lokasi = salinTitik(o.pangkalan.titik); duduk(S, o.pangkalan.wk); }
      return ['☕ Sampai lagi di pangkalan ' + (o.pangkalan ? o.pangkalan.wk.nama : 'warkop') + '. Mangkal sambil menunggu order.'];
    }
    return [];
  }
  /* P426: maju sesuai km — ke titik jemput dulu (berhenti tepat di sana), adegan jemput/ambil, lalu antar sampai tujuan */
  function jalanKm(S, tr, dMenit) {
    if (!tr.sudahAmbil && tr.jalan >= tr.jemput - 0.001) { /* P426: tiba di titik jemput — penumpang naik dulu */
      if (!tr.ambil) tr.ambil = { mulai: Date.now() };
      if (Date.now() - tr.ambil.mulai < ambilMs(tr.x.jenis)) return [];
      tr.sudahAmbil = true; tr.jalan = tr.jemput;
    }
    var v = kecepatan(S), step = Math.max(0, (v.kmh || 30) * dMenit / 60);
    var batasKm = tr.sudahAmbil ? tr.total : tr.jemput;
    step = Math.min(step, Math.max(0, batasKm - tr.jalan));
    if (tr.bbmSisa > 0 && tr.bbmTarget && step > 0) {
      var kur = Math.min(tr.bbmSisa, tr.bbmSisa * step / Math.max(0.01, tr.total - tr.jalan));
      tr.bbmSisa = Math.max(0, tr.bbmSisa - kur);
      if (tr.bbmTarget === 'mobil' && S.mobil) S.mobil.isi = Math.max(0, S.mobil.isi - kur);
      else if (tr.bbmTarget === 'motorEv' && S.motor) S.motor.baterai = Math.max(0, S.motor.baterai - kur);
      else if (tr.bbmTarget === 'motor' && S.motor) S.motor.isi = Math.max(0, S.motor.isi - kur);
    }
    if (v.isMatic && (v.medan === 'rusak' || v.medan === 'tanah') && S.diri) S.diri.stamina = Math.max(5, (S.diri.stamina || 60) - 0.04 * dMenit);
    tr.jalan += step; tr.kmTotal = tr.total; tr.kmSelesai = tr.jalan;
    if (tr.sudahAmbil && tr.jalan >= tr.total - 0.001) return selesai(S);
    return [];
  }
  function jalan(S, dMenit) {
    var o = S.ojek; if (!o.online) return [];
    if (o.diWarkop && S.diri && !S.diri.diTempat) duduk(S, o.diWarkop, true); /* P422: save lama di warkop → menu warung bisa dibuka */
    if (pakaiPangkalan(o) && o.pangkalan && !o.diWarkop && !o.trip && !o.balik && !o.tawaran && !S.transit && !S.aktAnim && !(S.diri && S.diri.diTempat && !S.diri.diTempat.pangkalan && !S.diri.diTempat.selesai)) mulaiBalik(S, null); /* P422: online tapi belum di pangkalan → balik ke pangkalan */
    if (pakaiPangkalan(o) && !o.pangkalan && !o.trip && !o.balik) { /* P419: save lama yang sudah online → langsung mangkal di warkop */
      var wk0 = WARKOP[Math.floor(Math.random() * WARKOP.length)];
      o.pangkalan = { titik: salinTitik(lokasiSekarang(S)), wk: wk0 }; duduk(S, wk0);
    }
    /* P115: saat isi BBM, antaran berhenti dulu (waktu, jarak, dan BBM trip tidak berjalan) */
    if (o.trip && S.aktAnim && S.aktAnim.jenis === 'spbu') return [];
    if (berangkatAktif(o)) return [];
    if (o.trip) {
      var tr = o.trip;
      if (tr.satuan === 'km') return jalanKm(S, tr, dMenit); /* P426 */
      if (!tr.sudahAmbil && tr.jalan >= tr.jemput - (tr.tunggu || 0)) { /* P424: tiba di titik ambil — adegan jemput/ambil pesanan dulu */
        if (!tr.ambil) tr.ambil = { mulai: Date.now() };
        if (Date.now() - tr.ambil.mulai < ambilMs(tr.x.jenis)) return [];
        tr.sudahAmbil = true; tr.jalan = Math.max(tr.jalan, tr.jemput);
      }
      if (tr.bbmSisa > 0 && tr.bbmTarget && tr.total > 0) {
        var sisaMnt = Math.max(0.1, tr.total - tr.jalan);
        var kur = Math.min(tr.bbmSisa, (tr.bbmSisa / sisaMnt) * dMenit);
        tr.bbmSisa = Math.max(0, tr.bbmSisa - kur);
        if (tr.bbmTarget === 'mobil' && S.mobil) S.mobil.isi = Math.max(0, S.mobil.isi - kur);
        else if (tr.bbmTarget === 'motorEv' && S.motor) S.motor.baterai = Math.max(0, S.motor.baterai - kur);
        else if (tr.bbmTarget === 'motor' && S.motor) S.motor.isi = Math.max(0, S.motor.isi - kur);
      }
      var vNow = kecepatan(S);
      var fSpeed = Math.max(0.45, Math.min(2.6, vNow.kmh / 38));
      var stepMnt = dMenit * fSpeed;
      if (vNow.isMatic && (vNow.medan === 'rusak' || vNow.medan === 'tanah') && S.diri) {
        S.diri.stamina = Math.max(5, (S.diri.stamina || 60) - 0.04 * dMenit);
      }
      tr.jalan += stepMnt;
      if (tr.kmTotal == null) tr.kmTotal = Math.round(((tr.x.jemput || 0) + (tr.x.km || 1)) * 10) / 10;
      tr.kmSelesai = Math.min(tr.kmTotal, tr.kmTotal * Math.min(1, tr.jalan / Math.max(0.5, tr.total)));
      if (tr.jalan >= tr.total) return selesai(S);
      return [];
    }
    var kabarBalik = o.balik ? langkahBalik(S, dMenit) : [];
    if (!o.tawaran && waktu(S) >= o.berikut && !o.trip) {
      /* P454: bensin/baterai habis (<3 km) → tidak ada order masuk; game mengarahkan isi BBM lalu offline otomatis */
      var kendT = isR4(o.mode) ? g.KK_MOBIL : g.KK_MOTOR;
      if (kendT && kendT.cukup && !kendT.cukup(S, 3)) { o.berikut = waktu(S) + jeda(S); return kabarBalik; }
    }
    if (!o.tawaran && waktu(S) >= o.berikut) {
      /* P113: saat isi BBM tidak bisa menerima order; penumpang yang masuk diminta menunggu sampai pengisian selesai */
      if (S.aktAnim && S.aktAnim.jenis === 'spbu') {
        if (!o.tungguSpbu) o.tungguSpbu = buatTawaran(S);
        o.berikut = waktu(S) + jeda(S);
      } else {
        o.tawaran = buatTawaran(S);
        /* P454: motor dengan sisa bensin tak cukup untuk jarak order → order tidak dimunculkan (tidak bisa diambil) */
        var xT = o.tawaran;
        if (xT && !isR4(o.mode) && g.KK_MOTOR && g.KK_MOTOR.cukup && !g.KK_MOTOR.cukup(S, (xT.jemput || 0) + (xT.km || 0))) { o.tawaran = null; o.berikut = waktu(S) + jeda(S); }
      }
    }
    return kabarBalik;
  }
  /* dipanggil setelah pengisian BBM selesai: penumpang yang diminta menunggu memutuskan menunggu atau batal */
  function lepasTungguSpbu(S) {
    var o = S && S.ojek; if (!o || !o.tungguSpbu) return null;
    var x = o.tungguSpbu; o.tungguSpbu = null;
    if (!o.online || o.trip || o.tawaran) return null;
    var tunggu = Math.random() < 0.55;
    if (tunggu) o.tawaran = x; else o.berikut = waktu(S) + jeda(S);
    return { nama: x.nama, layanan: x.layanan, tunggu: tunggu };
  }
  function fase(S) {
    var o = S.ojek; if (!o || !o.online) return null;
    if (o.trip && berangkatAktif(o)) { /* P431: masih di pangkalan — jalan ke motor, naik, angkat standar, keluar ke jalan */
      var bk = o.trip.berangkat;
      return { status: 'berangkat', mode: o.mode || 'motor', warkop: bk.wk, diWarkop: true, kunci: bk.kunci, dtk: (Date.now() - bk.mulai) / 1000, jenis: o.trip.x.jenis, nama: o.trip.x.nama, asalNama: o.trip.x.asalNama || '', lokSekarang: lokasiSekarang(S), parkirMulai: 0 };
    }
    if (o.trip) {
      var tr = o.trip, x = tr.x;
      var prog = Math.min(1, tr.jalan / Math.max(0.5, tr.total));
      var totKm = tr.kmTotal != null ? tr.kmTotal : ((x.jemput || 0) + (x.km || 1));
      var sisaKm = Math.max(0, totKm * (1 - prog));
      if (tr.satuan === 'km') { /* P426: sisa km per tahap (ke titik jemput / ke tujuan) */
        var keJemput = !tr.sudahAmbil;
        totKm = keJemput ? tr.jemput : Math.max(0.1, tr.total - tr.jemput);
        sisaKm = keJemput ? Math.max(0, tr.jemput - tr.jalan) : Math.max(0, tr.total - tr.jalan);
        prog = Math.min(1, 1 - sisaKm / Math.max(0.1, totKm));
      }
      var v = kecepatan(S);
      var lok = lokasiLive(S);
      var md = v.medan;
      var kondisi = md === 'tanah' ? 'tanah' : md === 'rusak' ? 'rusak' : (md === 'bergelombang' || md === 'perbukitan') ? 'bergelombang' : 'mulus';
      var lagiAmbil = !!(tr.ambil && !tr.sudahAmbil);
      return {
        status: lagiAmbil ? 'ambil' : (tr.satuan === 'km' ? (tr.sudahAmbil ? 'antar' : 'jemput') : (tr.jalan < tr.jemput ? 'jemput' : 'antar')),
        u: lagiAmbil ? (Date.now() - tr.ambil.mulai) / ambilMs(x.jenis) : 0,
        asalJenis: x.asalJenis || (x.jenis === 'penumpang' ? 'rumah' : x.jenis === 'makanan' ? 'resto' : 'toko'), asalNama: x.asalNama || '', asalResto: x.asalResto || null, asalIkon: x.asalIkon || '📍', seed: x.asalSeed || 7, gender: x.gender || null, anak: !!x.anak, nama: x.nama || '',
        namaTujuan: TUJUAN[x.tujuanJenis] || TUJUAN.rumah,
        mode: o.mode || 'motor',
        kernetN: (o.mode === 'pikap' && S.angkutanMitra && Array.isArray(S.angkutanMitra.kernetDipilih)) ? S.angkutanMitra.kernetDipilih.length : 0,
        jenis: x.jenis,
        kemajuan: prog,
        sisaKm: Math.round(sisaKm * 10) / 10,
        totalKm: Math.round(totKm * 10) / 10,
        kmh: lagiAmbil ? 0 : v.kmh,
        gigi: v.gigi,
        medan: md,
        kondisi: kondisi,
        ikonKondisi: v.ikon,
        namaKondisi: v.namaKondisi,
        lokSekarang: lok,
        tujuanLabel: x.tujuanLabel || (x.tujuanTitik ? (x.tujuanTitik.desa + ', ' + x.tujuanTitik.kecNama) : ''),
        x: x
      };
    }
    if (turunAktif(o)) {
      var tr0 = o.turun;
      return { status: 'turun', mode: o.mode || 'motor', jenis: tr0.jenis, tujuan: tr0.tujuan, seed: tr0.seed, nama: tr0.nama, gender: tr0.gender, anak: tr0.anak, tujuanLabel: tr0.label, namaTujuan: TUJUAN[tr0.tujuan] || TUJUAN.rumah, u: (Date.now() - tr0.mulai) / TURUN_MS, kmh: 0, kondisi: 'mulus', lokSekarang: lokasiSekarang(S) };
    }
    if (o.balik) {
      var bl = o.balik, vb = kecepatan(S), mdb = vb.medan;
      return {
        status: 'balik', mode: o.mode || 'motor', jenis: null, x: null,
        kemajuan: Math.min(1, bl.kmSelesai / Math.max(0.1, bl.km)),
        sisaKm: Math.round(Math.max(0, bl.km - bl.kmSelesai) * 10) / 10, totalKm: bl.km,
        kmh: Math.round(vb.kmh * faktorBalik(bl, o) * 10) / 10, gigi: vb.gigi, medan: mdb, sisaKmTepat: Math.max(0, bl.km - bl.kmSelesai), mulaiMs: bl.mulaiMs || 0, putarMs: PUTAR_MS,
        kondisi: mdb === 'tanah' ? 'tanah' : mdb === 'rusak' ? 'rusak' : (mdb === 'bergelombang' || mdb === 'perbukitan') ? 'bergelombang' : 'mulus',
        ikonKondisi: vb.ikon, namaKondisi: vb.namaKondisi, lokSekarang: lokasiLive(S), /* P430: posisi bergerak menuju pangkalan */
        tujuanLabel: o.pangkalan ? o.pangkalan.wk.nama : 'Pangkalan',
        warkopTujuan: o.pangkalan ? o.pangkalan.wk : null
      };
    }
    return { status: 'standby', mode: o.mode || 'motor', diWarkop: !!o.diWarkop, warkop: o.diWarkop || null, parkirMulai: o.parkirMulai || 0, lokSekarang: lokasiSekarang(S) };
  }
  /* tarik saldo ojek: 'bank' (ke rekening), 'ewallet' (ke saldo e-wallet/QRIS), atau 'dompet' (tarik ATM ke dompet pribadi) */
  function tarikSaldo(S, tujuan, qrisId) {
    var o = S.ojek; if (o.dompet <= 0) return 'Saldo ojek kosong.';
    var j = o.dompet;
    if (tujuan === 'ewallet') {
      var id = qrisId || Object.keys(S.merchants || {})[0];
      if (!id || !S.merchants[id]) return 'Belum ada e-wallet/QRIS terpasang.';
      o.dompet = 0; S.merchants[id].tersedia += j;
      return { ok: true, jml: j, ket: 'masuk e-wallet ' + g.KK_UANG.qrisData(id).nama };
    }
    if (tujuan === 'dompet') {
      o.dompet = 0; S.uang.dompet = (S.uang.dompet || 0) + j;
      return { ok: true, jml: j, ket: 'ditarik lewat ATM ke dompet pribadi' };
    }
    o.dompet = 0; S.bank.saldo += j; g.KK_MOTOR.catatBank(S, 'Tarik saldo ' + namaMode(o), j);
    return { ok: true, jml: j, ket: 'masuk rekening ' + g.KK_UANG.bankIni(S).nama };
  }
  function gantiHari(S, nLama, nBaru, lanjut) {
    var o = S.ojek, kabar = [], on = o.online, tw = o.tawaran, tr = o.trip, ps = o.pos;
    O.platform.forEach(function (p) { var d = o.daftar[p.id]; if (d && d.status === 'proses' && nBaru >= d.aktifPada) { d.status = 'aktif'; kabar.push('Akun ' + p.app + ' sudah aktif. Bisa mulai narik.'); } });
    if (o.hariIni.trip) kabar.push('Kemarin narik ' + o.hariIni.trip + ' order, pendapatan bersih ' + rp(o.hariIni.bersih) + '.');
    o.hariIni = { trip: 0, bersih: 0 }; o.tolak = 0; o.jauhHariIni = 0; o.jatahJauh = Math.floor(Math.random() * 3); o.jauhCarHariIni = 0; o.jatahJauhCar = Math.floor(Math.random() * 2); o.jauhPikapHariIni = 0; o.online = false; o.tawaran = null; o.trip = null; o.pos = (S.diri && S.diri.posisi === 'kedai' && ps) ? ps : { x: 0, y: 0 };
    if (lanjut) { o.online = on; o.tawaran = tw; o.trip = tr; o.pos = ps; }
    return kabar;
  }

  g.KK_OJEK = { __buat: buatTawaran, isR4: isR4, PIKAP_PLATFORMS: PIKAP_PLATFORMS, LAYANAN_MOTOR: LAYANAN_MOTOR, LAYANAN_CAR: LAYANAN_CAR, layananAktif: layananAktif, daftarLayananTersedia: daftarLayananTersedia, adalahLengkap: adalahLengkap, toggleLayanan: toggleLayanan, setLayananLengkap: setLayananLengkap, ringkasLayanan: ringkasLayanan, namaMode: namaMode, aktifPikap: aktifPikap, daftarPikap: daftarPikap, putusPikap: putusPikap, infoTarif: infoTarif, zonaOjol: zonaOjol, laju: laju, siapkan: siapkan, daftar: daftar, putus: putus, aktif: aktif, aktifCar: aktifCar, daftarCar: daftarCar, putusCar: putusCar, tarif: tarif, tarifStandar: tarifStandar, ubahTarif: ubahTarif, bisaOnline: bisaOnline, online: online, offline: offline, batalTrip: batalTrip, buatTawaran: buatTawaran, ambil: ambil, lewati: lewati,
    kedaluwarsa: kedaluwarsa, lepasTungguSpbu: lepasTungguSpbu, jalan: jalan, fase: fase, kecepatan: kecepatan, lokasiLive: lokasiLive, tarikSaldo: tarikSaldo, gantiHari: gantiHari, platform: platform, lokasiRumah: lokasiRumah, lokasiSekarang: lokasiSekarang, jarakRumah: jarakRumah, resetPos: resetPos, statusMudik: statusMudik, CEPAT_TRIP: CEPAT_TRIP, CEPAT_ANTAR: CEPAT_ANTAR, TUJUAN: TUJUAN, WARKOP: WARKOP, duduk: duduk };
})(window);
