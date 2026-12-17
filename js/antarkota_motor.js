/* antarkota_motor.js — Ojek Antarkota & Barang Titipan dengan motor sendiri (P495).
   Satu kali jalan jauh seperti travel, tetapi naik motor: carter penumpang atau antar barang titipan (dokumen, sparepart, obat, oleh-oleh).
   Rute dan jarak memakai peta KK_RUTE (hanya jalan darat, motor tidak masuk tol). Perjalanan berjalan langsung (S.transit.ke = 'antarmotor'),
   dengan peristiwa di jalan: SPBU, istirahat, hujan, ban bocor, jalan rusak. Barang kilat punya batas waktu. Upah memperhitungkan pulang kosong. */
(function (g) {
  'use strict';
  var N = g.KK_NYATA, R = g.KK_RUTE;
  function rp(n) { return 'Rp' + Math.round(n).toLocaleString('id-ID'); }
  function acak(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pilih(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function fh(S) { return g.KK_SEJARAH ? g.KK_SEJARAH.fh(S) : 1; }
  function MOT() { return g.KK_MOTOR; }
  function namaKota(id) { return (R && R.kota[id] && R.kota[id].nama) || id; }

  var KM_MIN = 45, KM_MAKS = 420, JAM_SETIR_HARI = 9, STAMINA_MIN = 30;
  var KECEPATAN = { tol: 65, mulus: 65, bergelombang: 44, rusak: 28, tanah: 20 }; /* fallback bila R.vmaxKendaraan belum tersedia */
  function kecepatanRuasMotor(S, r) {
    var k = kondRuas(r);
    var vmaxMot = (R && R.vmaxKendaraan) ? R.vmaxKendaraan(S, 'motor') : 100;
    if (k === 'tol' || k === 'mulus') return Math.max(35, Math.round(vmaxMot * 0.93));
    if (k === 'bergelombang') return Math.min(Math.round(vmaxMot * 0.72), 68);
    if (k === 'rusak') return Math.min(Math.round(vmaxMot * 0.45), 38);
    if (k === 'tanah') return Math.min(Math.round(vmaxMot * 0.34), 28);
    return KECEPATAN[k] || Math.round(vmaxMot * 0.85);
  }
  var TARIF_KM = { penumpang: 3000, barang: 2500 };
  var P_BALIK = 0.5, UNTUNG_MIN = 1.25;

  var BARANG = [
    { id: 'dokumen', nama: 'Dokumen & berkas penting', kg: [1, 2], rapuh: 0.1, tarif: 1.2, kilat: 0.7 },
    { id: 'sparepart', nama: 'Sparepart mesin pabrik', kg: [6, 18], rapuh: 0.5, tarif: 1.2, kilat: 0.6 },
    { id: 'obat', nama: 'Obat & alat kesehatan', kg: [3, 10], rapuh: 0.6, tarif: 1.5, kilat: 0.8 },
    { id: 'elektronik', nama: 'Paket elektronik', kg: [4, 12], rapuh: 1.3, tarif: 1.35, kilat: 0.3 },
    { id: 'kue', nama: 'Oleh-oleh & kue basah', kg: [6, 15], rapuh: 0.9, tarif: 1.05, kilat: 0.5, busuk: true },
    { id: 'pakaian', nama: 'Pakaian & konveksi', kg: [8, 20], rapuh: 0.3, tarif: 0.95, kilat: 0.1 }
  ];
  var PENUMPANG = [
    { id: 'pulang', ket: 'Pulang kampung', tarif: 1 }, { id: 'kerja', ket: 'Mendadak ke luar kota untuk urusan kerja', tarif: 1.15 },
    { id: 'kuliah', ket: 'Mahasiswa, ketinggalan travel', tarif: 0.95 }, { id: 'keluarga', ket: 'Menjenguk keluarga', tarif: 1.05 },
    { id: 'wisata', ket: 'Wisatawan solo ingin rute pelan', tarif: 1.1 }
  ];

  function A(S) {
    if (!S.antarMotor) S.antarMotor = { posisi: null, asal: null, tawaran: null, balik: null, total: { trip: 0, bersih: 0, km: 0 } };
    if (!S.antarMotor.total.km) S.antarMotor.total.km = 0;
    return S.antarMotor;
  }
  function posisi(S) { return S && S.antarMotor ? S.antarMotor.posisi : null; }
  function sedangDiLuar(S) { return !!posisi(S); }
  function letak(S) { return A(S).posisi || S.kota; }
  function dana(S) { return Math.max(0, (S.bank && S.bank.saldo) || 0) + Math.max(0, (S.uang && S.uang.dompet) || 0); }
  function bayar(S, jml, ket) {
    jml = Math.round(jml); if (jml <= 0) return 0; var sisa = jml;
    if (S.uang && S.uang.dompet > 0) { var d0 = Math.min(S.uang.dompet, sisa); S.uang.dompet -= d0; sisa -= d0; }
    if (sisa > 0 && S.bank && S.bank.saldo > 0) { var d = Math.min(S.bank.saldo, sisa); S.bank.saldo -= d; MOT().catatBank(S, ket, -d); sisa -= d; }
    return jml - sisa;
  }
  function stamMaks(S) { return g.KK_STAMINA_MAKS ? g.KK_STAMINA_MAKS(S) : 100; }
  function ubahStamina(S, d) { if (S.diri) S.diri.stamina = Math.max(0, Math.min(stamMaks(S), (S.diri.stamina || 0) + d)); }
  function kondRuas(r) { return r.kondisi || (r.tol > 0 ? 'tol' : 'mulus'); }
  function motorEv(m) { return !!(m && m.bbm === 'listrik'); }
  function hujan(S) { return !!(g.KK_DUNIA && g.KK_DUNIA.hujanSekarang && g.KK_DUNIA.hujanSekarang(S)); }

  /* biaya, waktu, dan jarak satu perjalanan searah dengan motor */
  function hitung(S, asal, tujuan, penumpang) {
    var m = S.motor, j = R.jalur(asal, tujuan); if (!j || j.laut || !m) return null;
    var jam = 0;
    j.ruas.forEach(function (r) { jam += r.km / Math.max(15, kecepatanRuasMotor(S, r)); });
    var istirahat = Math.floor(jam / 2.5) * 0.33, total = jam + istirahat;
    var malam = total > JAM_SETIR_HARI ? Math.ceil(total / JAM_SETIR_HARI) - 1 : 0;
    var menit = Math.round((total + malam * 8) * 60), hari = Math.max(1, Math.ceil(menit / 1440));
    var f = fh(S), beban = penumpang ? 1.12 : 1.04, liter = 0, bbm = 0, listrik = 0;
    if (motorEv(m)) listrik = Math.round(j.km * 420 * f);
    else { liter = j.km / Math.max(5, m.kml || 40) * beban; bbm = Math.round(liter * MOT().hargaBbm(S, m.bbm || 'pertalite')); }
    var kotaIni = (N.kota || []).filter(function (x) { return x.id === S.kota; })[0];
    var makan = Math.round(3 * hari * ((kotaIni && kotaIni.makan) || 14000) * 1.15);
    var inap = Math.round(malam * 110000 * f), aus = Math.round(j.km * 190 * f);
    return { j: j, km: j.km, jam: Math.round(total * 10) / 10, menit: menit, malam: malam, liter: liter, bbm: bbm + listrik, makan: makan, inap: inap, aus: aus, biaya: bbm + listrik + makan + inap + aus };
  }
  function faktorPasar(asal) {
    var rm = Math.max(0.5, Math.min(1.6, (R.kota[asal] && R.kota[asal].ramai) || 1));
    var tp = g.KK_DIRI && g.KK_DIRI.faktorTerpencil ? g.KK_DIRI.faktorTerpencil(asal) : 0;
    return { tarif: (1.1 - 0.1 * rm) * (1 + tp * 0.5), order: Math.max(3, Math.min(6, Math.round(2 + rm * 2))) };
  }
  function upahDari(S, h, jenisTarif, mult, asal) {
    var tarifKm = TARIF_KM[jenisTarif] * mult * fh(S) * faktorPasar(asal).tarif;
    return Math.round(Math.max(h.biaya * 2 * UNTUNG_MIN, h.km * tarifKm) / 5000) * 5000;
  }
  function namaOrang(S, gender) { return (g.KK_NAMA && g.KK_NAMA.acak) ? g.KK_NAMA.acak(S, { gender: gender }) : (gender === 'cewek' ? 'Penumpang' : 'Penumpang'); }

  function buatOrder(S, asal, tujuan) {
    var penumpang = Math.random() < 0.5, h = hitung(S, asal, tujuan, penumpang); if (!h) return null;
    if (h.km < KM_MIN || h.km > KM_MAKS) return null;
    if (motorEv(S.motor) && h.km > (S.motor.jarakPenuh || 0) * 0.92) return null;
    var o = { asal: asal, tujuan: tujuan, nama: namaKota(tujuan), km: Math.round(h.km), jam: h.jam, malam: h.malam, biaya: h.biaya };
    if (penumpang) {
      var p = pilih(PENUMPANG), gd = Math.random() < 0.5 ? 'cewek' : 'cowok';
      o.jenis = 'penumpang'; o.pid = p.id; o.penumpang = { nama: namaOrang(S, gd), gender: gd }; o.ket = p.ket; o.judul = 'Carter ' + o.penumpang.nama.split(' ')[0] + ' ke ' + o.nama;
      o.upah = upahDari(S, h, 'penumpang', p.tarif, asal); o.kg = 0;
    } else {
      var b = pilih(BARANG), kilat = h.malam === 0 && Math.random() < b.kilat; o.jenis = 'barang'; o.brg = b.id; o.barang = b.nama; o.kg = acak(b.kg[0], b.kg[1]);
      o.kilat = kilat; o.ket = kilat ? 'KILAT: harus tiba sebelum batas waktu' : 'Titipan biasa';
      o.judul = b.nama + ' ke ' + o.nama;
      o.upah = upahDari(S, h, 'barang', b.tarif * (kilat ? 1.3 : 1), asal);
      o.batasJam = kilat ? Math.round((h.jam * 1.25 + 1.5) * 10) / 10 : 0;
    }
    return o;
  }
  function tawaran(S) {
    var a = A(S), asal = letak(S);
    if (a.posisi) return { posisi: a.posisi, daftar: [] };
    if (a.tawaran && a.tawaran.hari === S.hari && a.tawaran.kota === asal) return a.tawaran;
    var pulau = R.kota[asal] && R.kota[asal].pulau;
    var ids = Object.keys(R.kota).filter(function (k) { return k !== asal && (!pulau || R.kota[k].pulau === pulau); }), daftar = [], pakai = {}, coba = 0, n = faktorPasar(asal).order;
    while (daftar.length < n && coba++ < 160) {
      var t = ids[Math.floor(Math.random() * ids.length)]; if (pakai[t]) continue;
      var o = buatOrder(S, asal, t); if (!o) continue;
      pakai[t] = true; daftar.push(o);
    }
    daftar.sort(function (x, y) { return x.km - y.km; });
    a.tawaran = { hari: S.hari, kota: asal, daftar: daftar };
    return a.tawaran;
  }
  /* muatan atau penumpang untuk pulang ke kota asal (ada kemungkinan, bukan kepastian) */
  function balikTampak(S) {
    var a = A(S); if (!a.posisi || !a.balik || !a.balik.ada) return null;
    if (!a.balik.order) { var o = buatOrder(S, a.posisi, a.asal); if (!o) { a.balik.ada = false; return null; } a.balik.order = o; }
    return a.balik.order;
  }

  /* ---------- perjalanan langsung ---------- */
  var SINGGAH = ['Pasar desa', 'Warung kopi pinggir jalan', 'Masjid', 'Bengkel tambal ban', 'Rumah makan Padang', 'Pos ronda', 'Sekolah dasar', 'Hamparan sawah', 'Jembatan sungai', 'Minimarket', 'Lampu merah pertigaan'];
  function W() { return g.KK_WILAYAH; }
  function titikKab(id) { var w = W(); return w && w.titikAwal ? w.titikAwal(id) : null; }
  function namaLok(asalT, tujT, u) {
    var w = W(); if (!w || !w.titikAntara || !asalT || !tujT) return '';
    var t = w.titikAntara(asalT, tujT, u); if (!t) return '';
    return t.desa ? (t.desa + (t.kecNama ? ', Kec. ' + t.kecNama : '')) : (t.kecNama || t.kabNama || '');
  }
  function cekSiap(S) {
    var m = S.motor;
    if (!m) return 'Kamu belum punya motor. Beli dulu di Dealer Motor.';
    if (MOT().disewakan && MOT().disewakan(S)) return 'Motor sedang disewakan. Hentikan sewa dulu.';
    if (S.transit || S.hbRun || S.kerjaRun || S.aktAnim) return 'Selesaikan perjalanan atau aktivitas saat ini dulu.';
    if (S.ojek && S.ojek.online) return 'Matikan aplikasi driver dulu (Berhenti Narik).';
    if (S.travel && S.travel.aktif) return 'Selesaikan Travel dulu.';
    if (g.KK_REAL) {
      if (g.KK_REAL.sedangDiKampung && g.KK_REAL.sedangDiKampung(S)) return 'Kamu sedang di kampung halaman. Pulang dulu ke kota tempat tinggalmu.';
      if (g.KK_REAL.isolasiCovid && g.KK_REAL.isolasiCovid(S)) return 'Kamu sedang isolasi mandiri.';
      var lm = g.KK_REAL.laranganMudik ? g.KK_REAL.laranganMudik(S) : '';
      if (lm) return 'Perjalanan antarkota dibatasi: ' + lm;
    }
    if (m.kredit && m.kredit.tunggakan > 0) return 'Motor menunggak cicilan. Lunasi tunggakan dulu.';
    if (m.mogokAir) return 'Motor mogok kena banjir. Kuras mesin dulu di Garasi.';
    if (S.diri && (S.diri.stamina || 0) < STAMINA_MIN) return 'Stamina terlalu rendah untuk jalan jauh (minimal ' + STAMINA_MIN + '%). Istirahat atau tidur dulu.';
    if (S.diri && S.diri.sakit) return 'Kamu sedang sakit. Sembuh dulu sebelum jalan jauh.';
    return null;
  }
  function rencana(S, order, bawa, asalT) {
    var m = S.motor, h = hitung(S, order.asal, order.tujuan, order.jenis === 'penumpang'); if (!h) return 'Rute tidak ditemukan.';
    var tunai = h.makan + h.inap;
    if (dana(S) < tunai + h.bbm * 0.3) return 'Uang jalan kurang. Perjalanan ini butuh bekal sekitar ' + rp(tunai + Math.round(h.bbm * 0.3)) + ' (makan, penginapan, BBM).';
    var tujT = titikKab(order.tujuan) || { kabId: order.tujuan, kabNama: namaKota(order.tujuan) };
    asalT = asalT || titikKab(order.asal);
    bayar(S, tunai, 'Bekal makan dan penginapan antarkota (motor)');
    var ev = [], tambah = 0, kmTot = Math.max(1, h.km), kmJalan = 0, ev6 = motorEv(m);
    function uKm(km) { return Math.max(0.02, Math.min(0.97, km / kmTot)); }
    var tangkiL = Math.max(1, m.tangki || 4), punyaL = Math.max(0, Math.min(1, Number(m.isi) || 0)) * tangkiL;
    var bbmAwal = 0;
    if (ev6) {
      if ((m.baterai || 0) < h.km * 1.05) return 'Baterai motor kurang (' + Math.round(m.baterai || 0) + ' km). Cas dulu sampai minimal ' + Math.ceil(h.km * 1.05) + ' km.';
      bbmAwal = h.km;
      bayar(S, h.bbm, 'Biaya listrik antarkota');
    } else {
      var hBbm = MOT().hargaBbm(S, m.bbm || 'pertalite');
      /* m.isi di game ini berupa liter (dipakai langsung oleh selesaiTransit), jadi bandingkan dengan liter */
      var literIsi = Math.max(0, Number(m.isi) || 0), lPerU = Math.max(0.01, h.liter), CAD = 0.25, uStop = 0, guard = 0;
      bbmAwal = Math.min(literIsi, h.liter);
      /* mampir SPBU saat sisa bensin tinggal cadangan; tangki kecil + jarak jauh = beberapa kali mampir */
      var uKering = Math.max(0.02, (literIsi - CAD) / lPerU);
      while (uKering < 0.97 && guard++ < 8) {
        uStop = Math.max(uStop + 0.03, uKering);
        if (uStop >= 0.97) break;
        var sisaButuh = (1 - uStop) * lPerU, isiSetelah = Math.min(tangkiL, sisaButuh + 0.6);
        ev.push({ u: uStop, jenis: 'spbu', liter: Math.max(0.5, isiSetelah - CAD), isiSetelah: isiSetelah, harga: hBbm, sisaPakai: sisaButuh, menit: 12 });
        tambah += 12; uKering = uStop + (isiSetelah - CAD) / lPerU;
      }
    }
    h.j.ruas.forEach(function (r, i) {
      var ke = h.j.simpul[i + 1];
      if (i > 0) ev.push({ u: uKm(kmJalan + 1), jenis: 'info', teks: '🪧 Masuk ' + namaKota(h.j.simpul[i]) + (r.jalan ? ', lanjut lewat ' + r.jalan : '') + '.' });
      var n = Math.max(0, Math.floor(r.km / 45));
      for (var k = 0; k < n; k++) {
        var uP = uKm(kmJalan + r.km * (k + 0.5) / n), lok = namaLok(asalT, tujT, uP);
        ev.push({ u: uP, jenis: 'info', teks: '📍 ' + pilih(SINGGAH) + (lok ? ' di ' + lok : '') + '.' });
      }
      var kond = kondRuas(r);
      if (kond === 'rusak' || kond === 'tanah') ev.push({ u: uKm(kmJalan + r.km * 0.3), jenis: 'info', teks: '🕳️ Jalan ' + (kond === 'tanah' ? 'tanah berlumpur' : 'rusak berlubang') + ' sepanjang ' + Math.round(r.km) + ' km. Pelan-pelan.' });
      kmJalan += r.km;
    });
    for (var jj = 2.5; jj < h.jam; jj += 2.5) ev.push({ u: Math.min(0.95, jj / h.jam), jenis: 'istirahat', menit: 20, teks: '☕ Istirahat 20 menit, minum kopi dan lurusin punggung' });
    for (var mm = 1; mm <= h.malam; mm++) ev.push({ u: Math.min(0.95, mm / (h.malam + 1)), jenis: 'inap', teks: '🛏️ Menginap di losmen pinggir jalan, lanjut besok pagi.' });
    /* risiko di jalan */
    var pBan = 0, rating = 4.9, rusak = 0, brg = BARANG.filter(function (b) { return b.id === order.brg; })[0];
    h.j.ruas.forEach(function (r) { pBan += r.km * 0.0011 * ((R.kondisiJalan[kondRuas(r)] || {}).risikoBan || 1); });
    var telat = MOT().telatServis ? MOT().telatServis(S) : 0; pBan += telat / 6000;
    if (Math.random() < pBan) { ev.push({ u: 0.15 + Math.random() * 0.7, jenis: 'biaya', biaya: acak(5, 11) * 10000, menit: 40, teks: '🛞 Ban bocor kena paku. Tambal di bengkel terdekat' }); tambah += 40; rating -= 0.4; }
    var pHujan = hujan(S) ? 0.85 : Math.min(0.35, 0.05 + h.km / 1500);
    if (Math.random() < pHujan) {
      ev.push({ u: 0.25 + Math.random() * 0.5, jenis: 'hujan', menit: 30, teks: '🌧️ Hujan deras. Berteduh dulu di emperan warung' }); tambah += 30; rating -= 0.3;
      if (brg && (brg.busuk || brg.rapuh > 1)) rusak += 0.08;
    }
    if (Math.random() < h.km * 0.00003 + telat / 9000) { ev.push({ u: 0.2 + Math.random() * 0.6, jenis: 'biaya', biaya: acak(2, 5) * 100000, menit: 80, teks: '🔧 Motor mogok. Derek dan bengkel' }); tambah += 80; rating -= 0.3; }
    if (bawa && brg) {
      var kmR = 0;
      h.j.ruas.forEach(function (r) {
        var k = kondRuas(r), risiko = { tol: 0.004, mulus: 0.01, bergelombang: 0.03, rusak: 0.08, tanah: 0.14 }[k] || 0.01;
        if (Math.random() < r.km / 100 * risiko * brg.rapuh) { var rr = 0.08 + Math.random() * 0.15; rusak += rr; ev.push({ u: uKm(kmR + r.km * Math.random()), jenis: 'info', teks: '📦 Guncangan keras di jalan ' + (k === 'rusak' ? 'rusak' : 'bergelombang') + ', sebagian barang tergencet.' }); }
        kmR += r.km;
      });
      if (brg.busuk && h.jam > 7) rusak += 0.1 + (h.jam - 7) * 0.025;
    }
    rusak = Math.min(0.7, rusak);
    ev.sort(function (a, b) { return a.u - b.u; });
    var ruasU = [], kmA = 0;
    h.j.ruas.forEach(function (r, i) { var k = kondRuas(r); if (k === 'tol') k = 'mulus'; var kt = R.kota[h.j.simpul[i + 1]] || {}; ruasU.push({ u0: kmA / kmTot, u1: (kmA + r.km) / kmTot, k: k, tema: kt.tema || '', km: r.km }); kmA += r.km; });
    var menitTot = h.menit + tambah;
    /* penilaian: telat untuk barang kilat memotong upah */
    var telatJam = 0, potongTelat = 0;
    if (bawa && order.kilat && order.batasJam) { telatJam = Math.max(0, (menitTot - h.malam * 480) / 60 - order.batasJam); potongTelat = Math.min(0.5, telatJam * 0.12); }
    if (bawa && order.jenis === 'penumpang') { var jamPas = menitTot / 60; if (jamPas > h.jam * 1.25) rating -= 0.3; }
    m.km = (m.km || 0) + h.km;
    return { ruasU: ruasU, menit: menitTot, km: h.km, biaya: h.biaya, bbmAwal: bbmAwal, asalT: asalT, tujT: tujT, peristiwa: ev, rusak: rusak, order: order, bawa: !!bawa,
      rating: Math.max(1, Math.min(5, rating)), telatJam: telatJam, potongTelat: potongTelat, jam: h.jam, ev: ev6, stamina: Math.round(h.jam * 5.5) };
  }

  /* berangkat: kembalikan rencana untuk dijalankan sebagai perjalanan langsung */
  function berangkat(S, mode, idx) {
    var a = A(S), er = cekSiap(S); if (er) return er;
    var order = null, bawa = true;
    if (mode === 'ambil') {
      if (a.posisi) return 'Motormu masih di ' + namaKota(a.posisi) + '. Pulang dulu.';
      order = tawaran(S).daftar[+idx]; if (!order) return 'Order sudah tidak tersedia.';
    } else {
      if (!a.posisi) return 'Kamu sudah di rumah.';
      if (mode === 'balik') { order = balikTampak(S); if (!order) return 'Muatan balik sudah tidak ada.'; }
      else { bawa = false; order = { asal: a.posisi, tujuan: a.asal, nama: namaKota(a.asal), jenis: 'kosong', judul: 'Pulang kosong', upah: 0, kg: 0 }; }
    }
    var rc = rencana(S, order, bawa, null); if (typeof rc === 'string') return rc;
    rc.mode = mode; a.tawaran = null;
    var teks = mode === 'ambil' ? (order.jenis === 'penumpang' ? '🏍️ Berangkat carter bersama ' + order.penumpang.nama.split(' ')[0] + ' ke ' + order.nama : '🏍️ Berangkat membawa ' + order.barang + ' ke ' + order.nama + (order.kilat ? ' (kilat)' : ''))
      : mode === 'balik' ? '🏍️ Pulang membawa ' + (order.jenis === 'penumpang' ? 'penumpang' : order.barang) + ' ke ' + order.nama : '🏍️ Pulang kosong ke ' + order.nama;
    return { ok: true, rencana: rc, teks: teks, penumpang: bawa && order.jenis === 'penumpang' ? { nama: order.penumpang.nama, gender: order.penumpang.gender, tampilan: null } : null };
  }
  /* dipanggil tiap langkah perjalanan: munculkan peristiwa yang sudah terlewati */
  function langkah(S, T, u) {
    var rc = T.ekspedisi, out = []; if (!rc || !rc.peristiwa) return out;
    rc.peristiwa.forEach(function (p) {
      if (p.sudah || u < p.u) return; p.sudah = true;
      if (p.jenis === 'spbu') {
        var biaya = Math.round(p.liter * p.harga / 100) * 100; bayar(S, biaya, 'BBM SPBU di jalan (antarkota motor)');
        S.hariIni.bensin = (S.hariIni.bensin || 0) + biaya;
        if (S.motor) S.motor.isi = Math.min(S.motor.tangki || 99, p.isiSetelah); T.bbmSisa = p.sisaPakai; T.bbmTarget = 'motor';
        out.push('⛽ BBM menipis. Isi bensin di SPBU' + (namaLok(rc.asalT, rc.tujT, u) ? ' dekat ' + namaLok(rc.asalT, rc.tujT, u) : '') + ', ' + rp(biaya) + '.');
      } else if (p.jenis === 'biaya') {
        var dib = bayar(S, p.biaya, p.teks); S.hariIni.bengkel = (S.hariIni.bengkel || 0) + dib;
        out.push(p.teks + ' ' + rp(dib) + '.');
      } else if (p.jenis === 'istirahat') { ubahStamina(S, 8); out.push(p.teks + '. Stamina pulih sedikit.'); }
      else if (p.jenis === 'inap') { ubahStamina(S, 40); out.push(p.teks); }
      else if (p.jenis === 'hujan') { out.push(p.teks + '.'); }
      else out.push(p.teks);
    });
    return out;
  }
  /* tiba di tujuan */
  function tiba(S, T) {
    var a = A(S), rc = T.ekspedisi, o = rc.order, terima = 0, tip = 0, teks, ket;
    ubahStamina(S, -Math.min(rc.stamina || 0, Math.max(0, (S.diri.stamina || 0) - 6)));
    if (rc.bawa) {
      var faktor = (1 - rc.rusak) * (1 - rc.potongTelat);
      terima = Math.round(o.upah * faktor / 5000) * 5000;
      tip = 0; /* P680: hilangkan tip dari penumpang */
      var bayarTotal = terima;
      if (o.jenis === 'penumpang') { S.uang.dompet += bayarTotal; }
      else { S.bank.saldo += bayarTotal; MOT().catatBank(S, 'Antar ' + o.barang + ' ke ' + namaKota(o.tujuan), bayarTotal); }
      var m = S.motor; if (m) m.totalHasil = (m.totalHasil || 0) + bayarTotal;
      S.penghasilanBulanIni = (S.penghasilanBulanIni || 0) + bayarTotal; S.hariIni.ojek = (S.hariIni.ojek || 0) + bayarTotal;
      a.total.trip++; a.total.bersih += bayarTotal; terima = bayarTotal;
      if (g.KK_DUNIA && g.KK_DUNIA.catatKepuasan) { /* opsional */ }
    }
    a.total.bersih -= rc.biaya; a.total.km += rc.km;
    var potong = '';
    if (rc.bawa && rc.rusak > 0.02) potong += ' Barang ' + Math.round(rc.rusak * 100) + '% rusak, upah dipotong.';
    if (rc.bawa && rc.potongTelat > 0) potong += ' Telat ' + (Math.round(rc.telatJam * 10) / 10) + ' jam dari batas, upah dipotong ' + Math.round(rc.potongTelat * 100) + '%.';
    var bintang = String(Math.round(rc.rating * 10) / 10).replace('.', ',');
    if (rc.mode === 'ambil') {
      a.posisi = o.tujuan; a.asal = S.kota; a.balik = { ada: Math.random() < P_BALIK, order: null };
      ket = o.jenis === 'penumpang' ? '👤 ' + o.penumpang.nama.split(' ')[0] + ' turun di ' + o.nama + ' (★' + bintang + ').' : '📦 ' + o.barang + ' diserahkan di ' + o.nama + '.';
      teks = ket + ' Upah +' + rp(terima) + '.' + potong;
    } else {
      a.posisi = null; a.asal = null; a.balik = null;
      teks = rc.bawa ? '🏠 Tiba di ' + o.nama + ' membawa ' + (o.jenis === 'penumpang' ? 'penumpang' : 'titipan') + '. Upah +' + rp(terima) + '.' + potong : '🏠 Tiba di ' + o.nama + ' (pulang kosong).';
    }
    return { teks: teks, diRumah: rc.mode !== 'ambil', titik: rc.tujT };
  }
  /* motor dibawa pulang lewat Peta & Pergi: anggap pulang kosong */
  function cekTibaRumah(S, T) {
    var a = A(S); if (!a.posisi || !T || T.kend !== 'motor' || !T.tujuanTitik) return;
    if (T.tujuanTitik.kabId === a.asal) { a.posisi = null; a.asal = null; a.balik = null; }
    else if (T.tujuanTitik.kabId && R.kota[T.tujuanTitik.kabId]) a.posisi = T.tujuanTitik.kabId;
  }
  function tunggu(S) {
    var a = A(S); if (!a.posisi) return 'Kamu sudah di rumah.';
    var biaya = Math.round((110000 + 3 * 18000) * fh(S));
    if (dana(S) < biaya) return 'Uang tidak cukup untuk menginap (' + rp(biaya) + ').';
    bayar(S, biaya, 'Menginap dan makan di ' + namaKota(a.posisi));
    if (a.balik && !a.balik.ada && Math.random() < 0.5) a.balik.ada = true;
    return { ok: true, menit: 540, teks: 'Menginap semalam di ' + namaKota(a.posisi) + ', biaya ' + rp(biaya) + '. Badan segar lagi. Tanya-tanya muatan di warung dan pangkalan.' };
  }
  /* dipanggil setelah waktu menginap berlalu: stamina pulih (waktu berjalan menguras stamina seperti biasa, jadi dipulihkan sesudahnya) */
  function pulih(S) { ubahStamina(S, 75); if (S.diri) { S.diri.kenyang = Math.max(S.diri.kenyang || 0, 70); S.diri.minum = Math.max(S.diri.minum || 0, 70); } }
  function perkiraanPulang(S) { var a = A(S); if (!a.posisi) return null; var h = hitung(S, a.posisi, a.asal, false); return h ? { biaya: h.biaya, jam: h.jam, km: h.km } : null; }

  g.KK_ANTARMOTOR = { tawaran: tawaran, balikTampak: balikTampak, berangkat: berangkat, langkah: langkah, tiba: tiba, cekTibaRumah: cekTibaRumah, tunggu: tunggu, pulih: pulih, perkiraanPulang: perkiraanPulang,
    posisi: posisi, sedangDiLuar: sedangDiLuar, nama: namaKota, total: function (S) { return A(S).total; }, cekSiap: cekSiap, faktorPasar: faktorPasar };
})(window);
