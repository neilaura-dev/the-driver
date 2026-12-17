/* kerja_supir.js — Kerja jadi supir ekspedisi upahan (P187).
   Pemain bekerja untuk bos ekspedisi: setir pikap milik bos lewat mesin perjalanan langsung (rute nyata, tanpa teleport).
   Jam kerja Senin–Sabtu 07.00–17.00 (masuk paling lambat 10.00), Minggu libur. BBM, tol, kapal, penginapan, servis ditanggung bos.
   Upah: harian + uang makan (cair saat rit pertama hari itu selesai) + premi persen dari upah muatan tiap antar + uang jalan menginap.
   Tanpa ijazah. Jenjang naik menurut jumlah hari hadir. Bolos, telat, dan muatan rusak mengurangi upah atau berujung dipecat. */
(function (g) {
  'use strict';
  var KAL = function () { return g.KK_KAL; }, EK = function () { return g.KK_EKSPEDISI; }, R = function () { return g.KK_RUTE; };
  var JAM_MASUK = 7 * 60, MASUK_AWAL = 6 * 60 + 30, MASUK_AKHIR = 10 * 60, JAM_PULANG = 17 * 60, MUAT = 30;
  /* P194: kuota harian 4 poin. Dekat (≤80 km) 1 poin, sedang (≤260 km) 2 poin, jauh 4 poin. Jadi 3–4 rit dekat, 2 rit sedang, atau 1 rit jauh. */
  var KUOTA = 4;
  function poinKm(km) { return km <= 80 ? 1 : km <= 260 ? 2 : 4; }
  function kelasKm(km) { return km <= 80 ? 'Dekat' : km <= 260 ? 'Sedang' : 'Jauh'; }
  function sisaPoin(S) { return Math.max(0, KUOTA - ((K(S).hariIni.poin) || 0)); }
  var JENJANG = [
    { id: 'percobaan', nama: 'Supir Percobaan', dari: 0, harian: 85000, makan: 25000, premi: 0.06, maksKm: 260, inap: false },
    { id: 'tetap', nama: 'Supir Tetap', dari: 25, harian: 100000, makan: 30000, premi: 0.08, maksKm: 480, inap: true },
    { id: 'senior', nama: 'Supir Senior', dari: 120, harian: 120000, makan: 35000, premi: 0.10, maksKm: 650, inap: true }
  ];
  var UNIT = [
    { id: 'granmax', nama: 'Daihatsu Gran Max PU milik bos', muat: 400, kml: 11, tangki: 43, bbm: 'pertalite' },
    { id: 'carry', nama: 'Suzuki Carry Pickup milik bos', muat: 400, kml: 11, tangki: 46, bbm: 'pertalite' },
    { id: 'l300', nama: 'Mitsubishi L300 milik bos', muat: 600, kml: 10, tangki: 47, bbm: 'solar' }
  ];
  function rp(n) { return 'Rp' + Math.round(n).toLocaleString('id-ID'); }
  function acak(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function fh(S) { return g.KK_SEJARAH ? g.KK_SEJARAH.fh(S) : 1; }
  function bulat(n, p) { return Math.round(n / p) * p; }
  function mnt(S) { return Math.floor(S.menit) % 1440; }
  function dow(n) { return KAL().tgl(n).dow; }
  function hariKerja(n) { var d = dow(n); return d >= 1 && d <= 6; }
  function namaKota(id) { return EK().nama(id); }
  function K(S) {
    if (!S.kerjaSupir) S.kerjaSupir = { aktif: false, kota: null, mulai: 0, hadir: 0, bolosHari: [], tegurHari: [], hariIni: { masuk: -1, rit: 0, antar: 0, dibayar: false, potong: 0, premi: 0, lembur: false }, posisi: null, hariPergi: 0, unit: null, orders: null, total: { rit: 0, premi: 0, gaji: 0 } };
    return S.kerjaSupir;
  }
  function aktif(S) { return !!(S && S.kerjaSupir && S.kerjaSupir.aktif); }
  function jenjang(S) { var k = K(S), j = JENJANG[0]; JENJANG.forEach(function (x) { if (k.hadir >= x.dari) j = x; }); return j; }
  function jenjangBerikut(S) { var k = K(S), j = jenjang(S), i = JENJANG.indexOf(j); return JENJANG[i + 1] || null; }
  function gudang(S) { var k = K(S); return EK().titikKab(k.kota) || null; }
  function diGudang(S) {
    var k = K(S), t = gudang(S), lp = g.KK_OJEK && g.KK_OJEK.lokasiSekarang ? g.KK_OJEK.lokasiSekarang(S) : null;
    return !!(S.diri && S.diri.posisi !== 'kos' && lp && t && lp.kabId === t.kabId && lp.kecId === t.kecId && lp.desa === t.desa);
  }
  function hitungTeguran(S) { var k = K(S); k.tegurHari = (k.tegurHari || []).filter(function (h) { return S.hari - h < 30; }); return k.tegurHari.length; }
  function hitungBolos(S) { var k = K(S); k.bolosHari = (k.bolosHari || []).filter(function (h) { return S.hari - h < 30; }); return k.bolosHari.length; }
  function pecat(S, alasan) {
    var k = K(S); k.aktif = false; k.posisi = null; k.orders = null; k.hariIni.masuk = -1;
    return '🚫 Kamu dipecat dari ekspedisi: ' + alasan + ' Pikap bos diambil kembali.';
  }
  function bayar(S, jml) { jml = Math.round(jml); if (jml <= 0) return 0; S.uang.dompet = (S.uang.dompet || 0) + jml; S.penghasilanBulanIni = (S.penghasilanBulanIni || 0) + jml; return jml; }

  /* ---------- lamaran ---------- */
  function lamar(S) {
    var k = K(S);
    if (k.aktif) return 'Kamu sudah bekerja sebagai supir ekspedisi.';
    if (S.distrib && S.distrib.aktif) return 'Kamu masih bekerja sebagai supir distrik distributor. Resign dulu.';
    if (S.kerjaBus && S.kerjaBus.aktif) return 'Kamu masih bekerja sebagai Supir Bus. Resign dulu.';
    if (S.karier && S.karier.id) return 'Kamu masih terikat kerja kantor. Resign dulu.';
    var kota = S.kota, u = UNIT[acak(0, UNIT.length - 1)];
    k.aktif = true; k.kota = kota; k.mulai = S.hari; k.hadir = 0; k.bolosHari = []; k.tegurHari = []; k.posisi = null; k.orders = null;
    k.hariIni = { masuk: -1, rit: 0, antar: 0, dibayar: false, potong: 0, premi: 0, lembur: false };
    k.unit = { id: u.id, nama: u.nama, bentuk: 'pikap', muat: u.muat, kml: u.kml, tangki: u.tangki, bbm: u.bbm, isi: 1, km: acak(60000, 180000), bekas: true };
    k.total = { rit: 0, premi: 0, gaji: 0 };
    k.kru = bentukKru(3);
    return { ok: true, teks: '🚚 Diterima jadi supir percobaan di Ekspedisi ' + namaKota(kota) + '. Senin–Sabtu 07.00–17.00, masuk paling lambat 10.00. Pikap bos: ' + u.nama + '.' };
  }
  function resign(S) {
    var k = K(S); if (!k.aktif) return 'Kamu tidak sedang bekerja sebagai supir ekspedisi.';
    if (k.posisi) return 'Pikap bos masih di ' + namaKota(k.posisi) + '. Bawa pulang dulu sebelum resign.';
    k.aktif = false; k.orders = null; k.hariIni.masuk = -1;
    return { ok: true, teks: 'Kamu resign dari ekspedisi. Total ' + k.hadir + ' hari hadir.' };
  }

  /* ---------- jam kerja ---------- */
  function sedangShift(S) {
    var k = K(S); return aktif(S) && k.hariIni.masuk === S.hari && hariKerja(S.hari) && mnt(S) < JAM_PULANG;
  }
  /* alasan kendaraan atau waktu pemain terkunci, null bila bebas */
  function terkunci(S) {
    var dk = g.KK_DISTRIBUTOR && g.KK_DISTRIBUTOR.terkunci(S); if (dk) return dk; /* P201: dinas distributor ikut mengunci ojol, kedai, dan kendaraan pribadi */
    if (g.KK_KERJA_BUS && g.KK_KERJA_BUS.aktif(S) && S.kerjaBus && (S.kerjaBus.tripAktif || S.kerjaBus.fase)) return 'Kamu sedang bertugas membawa armada Bus (' + g.KK_KERJA_BUS.poAktif(S).singkat + ').';
    if (!aktif(S)) return null;
    var k = K(S);
    if (k.posisi) return 'Pikap bos masih di ' + namaKota(k.posisi) + '. Bawa pulang ke gudang dulu.';
    if (sedangShift(S)) return 'Kamu sedang jam kerja supir ekspedisi (sampai 17.00).';
    return null;
  }
  var NAMA_KERNET = ['Udin', 'Tono', 'Bayu', 'Rudi', 'Joko', 'Anto', 'Dedi', 'Maman', 'Ucok', 'Dani', 'Agus', 'Hendra'];
  function bentukKru(n, S) {
    var negK = (S && g.KK_LN && g.KK_LN.negaraAktif) ? g.KK_LN.negaraAktif(S) : 'id';
    if (negK && negK !== 'id' && g.KK_NAMA && g.KK_NAMA.acak) {
      var rL = [], sudahL = [];
      for (var i = 0; i < n; i++) {
        var nmL = g.KK_NAMA.acak(S, { gender: 'cowok', negara: negK, hindari: sudahL });
        sudahL.push(nmL);
        rL.push(nmL.split(' ')[0]);
      }
      return rL;
    }
    var p = NAMA_KERNET.slice(), r = []; while (r.length < n) r.push(p.splice(acak(0, p.length - 1), 1)[0]); return r;
  }
  function kruHari(S, n) {
    var k = K(S);
    var negK = (S && g.KK_LN && g.KK_LN.negaraAktif) ? g.KK_LN.negaraAktif(S) : 'id';
    if (!k.kru || k.kru.length < 3 || (k.kruNegara || 'id') !== negK) { k.kru = bentukKru(3, S); k.kruNegara = negK; }
    return k.kru.slice(0, n || 3);
  }
  function cekMasuk(S) {
    var k = K(S);
    if (!k.aktif) return 'Kamu belum bekerja sebagai supir ekspedisi.';
    if (k.kota !== S.kota) return 'Gudang ekspedisimu ada di ' + namaKota(k.kota) + '.';
    if (!hariKerja(S.hari)) return 'Hari Minggu gudang libur.';
    if (k.hariIni.masuk === S.hari) return 'Kamu sudah masuk shift hari ini.';
    if (S.karier && S.karier.id && S.karier.kerjaHariIni === S.hari) return 'Hari ini kamu sudah masuk kerja kantor. Jadwal supir hanya bisa dijalani di hari yang berbeda.';
    var m = mnt(S);
    if (m < MASUK_AWAL) return 'Gudang baru buka pukul 06.30.';
    if (m > MASUK_AKHIR) return 'Sudah lewat pukul 10.00, hari ini dihitung tidak masuk.';
    if (k.posisi) return 'Pikap bos belum kembali ke gudang.';
    if ((S.diri.stamina || 0) < 20) return 'Stamina terlalu rendah untuk menyetir seharian. Istirahat dulu.';
    if (S.ojek && S.ojek.online) return 'Matikan aplikasi driver dulu.';
    if (S.travel && S.travel.aktif) return 'Selesaikan Travel dulu.';
    return null;
  }
  /* tiba di gudang: mulai shift, telat dipotong */
  function masuk(S) {
    var k = K(S), m = mnt(S), telat = Math.max(0, m - JAM_MASUK - 15), pot = Math.min(0.5, Math.floor(telat / 15) * 0.1);
    k.hariIni = { masuk: S.hari, rit: 0, antar: 0, dibayar: false, potong: pot, premi: 0, lembur: false };
    k.orders = null;
    var jam = ('0' + Math.floor(m / 60)).slice(-2) + '.' + ('0' + (m % 60)).slice(-2);
    return 'Masuk shift pukul ' + jam + (pot > 0 ? ', telat. Upah harian dipotong ' + Math.round(pot * 100) + '%' : ', tepat waktu') + '. Pilih muatan dari bos.';
  }

  /* ---------- muatan hari ini ---------- */
  function tawaran(S) {
    var k = K(S); if (!aktif(S)) return { daftar: [] };
    if (k.orders && k.orders.hari === S.hari) return k.orders;
    var j = jenjang(S), asal = k.kota, R0 = R(), ids = Object.keys(R0.kota).filter(function (x) { return x !== asal; }), kap = Math.round((k.unit.muat || 400) * 2);
    var kand = [];
    ids.forEach(function (t) {
      var jl = R0.jalur(asal, t); if (!jl || jl.km < 8) return; kand.push({ t: t, km: jl.km });
    });
    kand.sort(function (a, b) { return a.km - b.km; });
    var dalam = kand.filter(function (x) { return x.km <= j.maksKm; });
    if (!dalam.length) dalam = kand.slice(0, 3);
    var BR = EK().BARANG, daftar = [], pakai = {};
    function acakUrut(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var r = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[r]; a[r] = t; } return a; }
    function bikin(c) {
      var brg = BR[Math.floor(Math.random() * BR.length)], kg = Math.min(kap, acak(brg.kg[0], brg.kg[1]));
      var h = EK().hitung(S, asal, c.t, kg, k.unit), hp = EK().hitung(S, c.t, asal, 0, k.unit); if (!h || !hp) return;
      pakai[c.t] = true;
      daftar.push({ asal: asal, tujuan: c.t, nama: namaKota(c.t), brg: brg.id, barang: brg.nama, kg: kg, km: h.km, poin: poinKm(h.km), kelas: kelasKm(h.km), jam: h.jam, malam: h.malam + hp.malam, biaya: h.biaya, upah: EK().upahUnit(S, h, kg, brg, asal, k.unit), menit: h.menit, menitPulang: hp.menit });
    }
    /* campur dekat, sedang, jauh agar tujuan bervariasi dan tidak itu-itu saja */
    [[0, 80, 2], [80, 260, 3], [260, 99999, 2]].forEach(function (b) {
      acakUrut(dalam.filter(function (x) { return x.km > b[0] && x.km <= b[1] && !pakai[x.t]; })).slice(0, b[2]).forEach(bikin);
    });
    if (daftar.length < 3) acakUrut(dalam.filter(function (x) { return !pakai[x.t]; })).slice(0, 3 - daftar.length).forEach(bikin);
    daftar.sort(function (a, b) { return a.km - b.km; });
    k.orders = { hari: S.hari, daftar: daftar };
    return k.orders;
  }
  /* muat dan jam: boleh diambil sekarang? */
  function layak(S, o) {
    var k = K(S), j = jenjang(S), m = mnt(S), total = o.menit + o.menitPulang + MUAT;
    if ((o.poin || poinKm(o.km)) > sisaPoin(S)) return { ok: false, ket: 'Kuota harian kurang (sisa ' + sisaPoin(S) + ' dari ' + KUOTA + ')' };
    if (m + total <= JAM_PULANG + 30) return { ok: true, ket: '' };
    if (j.inap && m <= 13 * 60) return { ok: true, ket: 'Selesai besok, menginap di jalan' };
    if (m + total <= 22 * 60 && !o.malam) return { ok: true, ket: 'Lewat jam pulang, dihitung lembur' };
    return { ok: false, ket: j.inap ? 'Terlalu sore untuk rit panjang' : 'Terlalu sore. Perlu jabatan Supir Tetap untuk rit menginap' };
  }
  function cekShift(S) {
    var k = K(S);
    if (!k.aktif) return 'Kamu belum bekerja sebagai supir ekspedisi.';
    if (k.hariIni.masuk !== S.hari && !(k.posisi)) return 'Masuk shift dulu (berangkat ke gudang).';
    if ((S.diri.stamina || 0) < 15) return 'Stamina terlalu rendah. Istirahat sebentar dulu.';
    return null;
  }
  function lokPemain(S) { return g.KK_OJEK && g.KK_OJEK.lokasiSekarang ? g.KK_OJEK.lokasiSekarang(S) : null; }
  function berangkat(S, idx) {
    var k = K(S), er = cekShift(S); if (er) return er;
    if (k.posisi) return 'Pikap bos masih di ' + namaKota(k.posisi) + '. Bawa pulang dulu.';
    if (!diGudang(S)) return 'Kamu tidak sedang di gudang. Berangkat ke gudang dulu.';
    if (sisaPoin(S) <= 0) return 'Kuota antar hari ini sudah habis. Tunggu jam pulang; lewat 17.00 dihitung lembur.';
    if (mnt(S) >= JAM_PULANG) return 'Sudah jam pulang. Tidak ada rit baru hari ini.';
    var o = tawaran(S).daftar[+idx]; if (!o) return 'Muatan sudah tidak tersedia.';
    var ly = layak(S, o); if (!ly.ok) return ly.ket + '.';
    var lp = lokPemain(S), rc = EK().rencana(S, o, true, lp && lp.lat != null ? lp : null, { bos: true, unit: k.unit, kerja: true }); if (typeof rc === 'string') return rc;
    rc.mode = 'kerja-antar'; rc.kernetN = o.kg >= 500 ? 3 : 2; rc.kru = kruHari(S, rc.kernetN); k.orders.daftar.splice(+idx, 1); k.hariPergi = S.hari;
    return { ok: true, rencana: rc, teks: '🚚 Antar ' + o.barang + ' (' + o.kg + ' kg) ke ' + o.nama + ', ' + Math.round(rc.km) + ' km, ditemani kernet ' + rc.kru.join(' & ') + '. Pikap, BBM, dan tol ditanggung bos.' };
  }
  function pulang(S) {
    var k = K(S); if (!k.aktif) return 'Kamu belum bekerja sebagai supir ekspedisi.';
    if (!k.posisi) return 'Pikap bos sudah di gudang.';
    var lp = lokPemain(S), o = { asal: k.posisi, tujuan: k.kota, nama: namaKota(k.kota), barang: 'kosong', brg: '', kg: 0, upah: 0 };
    var rc = EK().rencana(S, o, false, lp && lp.lat != null ? lp : null, { bos: true, unit: k.unit, kerja: true }); if (typeof rc === 'string') return rc;
    rc.mode = 'kerja-pulang'; rc.kernetN = 2; rc.kru = kruHari(S, 2);
    return { ok: true, rencana: rc, teks: '🚚 Pulang kosong ke gudang ' + namaKota(k.kota) + ', ' + Math.round(rc.km) + ' km.' };
  }

  /* ---------- tiba (dipanggil dari KK_EKSPEDISI.tiba) ---------- */
  function tiba(S, T) {
    var k = K(S), rc = T.ekspedisi, o = rc.order, j = jenjang(S), teks;
    if (S.diri) {
      S.diri.stamina = Math.max(0, (S.diri.stamina || 0) - Math.round(rc.km / 14));
      S.diri.kenyang = Math.max(0, (S.diri.kenyang || 0) - Math.round(rc.km / 25));
      S.diri.minum = Math.max(0, (S.diri.minum || 0) - Math.round(rc.km / 30));
    }
    if (rc.mode === 'kerja-antar') {
      var fSpN = fh(S) * ((g.KK_LN && g.KK_LN.faktorGajiNegara) ? g.KK_LN.faktorGajiNegara(S) : 1);
      var terima = bulat(o.upah * (1 - rc.rusak), 5000), premi = bulat(terima * j.premi, 1000), jalan = rc.malam ? bulat(rc.malam * 70000 * fSpN, 5000) : 0, info = '';
      if (rc.rusak > 0.15) {
        premi = 0; k.tegurHari.push(S.hari);
        info = ' Muatan ' + Math.round(rc.rusak * 100) + '% rusak, premi hangus dan kamu ditegur bos (' + hitungTeguran(S) + '/3).';
        if (rc.rusak > 0.3) { var ganti = Math.min(S.uang.dompet || 0, bulat(o.upah * rc.rusak * 0.25, 1000)); S.uang.dompet -= ganti; if (ganti) info += ' Ganti rugi ' + rp(ganti) + '.'; }
      }
      k.hariIni.premi += premi; k.hariIni.antar++; k.hariIni.poin = (k.hariIni.poin || 0) + (o.poin || poinKm(o.km)); k.total.premi += premi + jalan; k.posisi = o.tujuan;
      k.tunda = { bayar: premi + jalan, premi: premi, jalan: jalan, info: info, barang: o.barang, nama: o.nama };
      return { teks: '📦 Tiba di ' + o.nama + '. Menurunkan muatan ' + o.barang.toLowerCase() + '...', diRumah: false, titik: rc.tujT, bongkar: true };
    }
    /* pulang ke gudang: rit selesai */
    var h = k.hariIni, kabar = [];
    k.posisi = null; k.orders = null; h.rit++; k.total.rit++;
    var fSpN2 = fh(S) * ((g.KK_LN && g.KK_LN.faktorGajiNegara) ? g.KK_LN.faktorGajiNegara(S) : 1);
    if (!h.dibayar) {
      var gaji = bulat(j.harian * fSpN2 * (1 - h.potong), 1000) + bulat(j.makan * fSpN2, 1000);
      bayar(S, gaji); k.total.gaji += gaji; h.dibayar = true; k.hadir++;
      kabar.push('Upah harian + uang makan ' + rp(gaji));
      var jb = jenjang(S); if (jb.id !== j.id) kabar.push('🎉 Naik jabatan jadi ' + jb.nama + '! Gaji dan premi naik.');
    }
    if (mnt(S) >= JAM_PULANG && !h.lembur) { var lb = bulat(25000 * fSpN2, 1000); bayar(S, lb); h.lembur = true; k.total.gaji += lb; kabar.push('lembur ' + rp(lb)); }
    teks = '🏠 Pikap kembali ke gudang pukul ' + ('0' + Math.floor(mnt(S) / 60)).slice(-2) + '.' + ('0' + (mnt(S) % 60)).slice(-2) + '.' + (kabar.length ? ' ' + kabar.join(', ') + '.' : '') + (mnt(S) < JAM_PULANG - 60 ? ' Masih bisa ambil muatan lagi.' : '');
    return { teks: teks, diRumah: false, titik: rc.tujT };
  }

  /* ---------- fase muat dan bongkar di gudang (animasi, memakan waktu) ---------- */
  function mulaiMuat(S, rc, teks) { var k = K(S); k.fase = { jenis: 'muat', total: MUAT, sisa: MUAT, mult: MUAT / (7 * 2), rc: rc, teks: teks }; }
  function selesaiMuat(S) { var k = K(S), f = k.fase; k.fase = null; return f ? { rc: f.rc, teks: f.teks } : null; }
  function mulaiBongkar(S) { var k = K(S); k.fase = { jenis: 'bongkar', total: 20, sisa: 20, mult: 20 / (5 * 2) }; }
  function selesaiBongkar(S) {
    var k = K(S), t = k.tunda; k.fase = null; k.tunda = null; if (!t) return '';
    bayar(S, t.bayar);
    var teks = '📦 Muatan ' + String(t.barang).toLowerCase() + ' diterima di ' + t.nama + '. Premi ' + rp(t.premi) + (t.jalan ? ' + uang jalan menginap ' + rp(t.jalan) : '') + '.' + (t.info || '') + ' Sekarang pulang ke gudang.';
    if (hitungTeguran(S) >= 3) teks += ' ' + pecat(S, 'tiga kali teguran karena muatan rusak.');
    return teks;
  }
  function fase(S) { var k = S && S.kerjaSupir; return k && k.fase ? k.fase : null; }

  /* ---------- pergantian hari ---------- */
  function gantiHari(S, nLama, nBaru) {
    var k = S.kerjaSupir; if (!k || !k.aktif) return [];
    var kabar = [], h = k.hariIni;
    if (S.kota !== k.kota && !k.posisi) { k.aktif = false; k.orders = null; return ['Kamu pindah domisili. Kontrak supir ekspedisi di ' + namaKota(k.kota) + ' berakhir.']; }
    if (k.posisi) {
      if (nBaru - (k.hariPergi || nBaru) >= 3) { kabar.push(pecat(S, 'pikap bos tidak kunjung pulang ke gudang.')); }
      return kabar;
    }
    var hariLama = nLama;
    if (hariKerja(hariLama)) {
      if (h.masuk !== hariLama) {
        k.bolosHari.push(hariLama);
        var n = hitungBolos(S);
        kabar.push('⚠️ Kamu tidak masuk kerja supir kemarin (bolos ' + n + '/4 dalam sebulan).');
        if (n >= 4) kabar.push(pecat(S, 'terlalu sering bolos.'));
      } else if (!h.dibayar && h.rit === 0) {
        var fSpN3 = fh(S) * ((g.KK_LN && g.KK_LN.faktorGajiNegara) ? g.KK_LN.faktorGajiNegara(S) : 1);
        var j = jenjang(S), gaji = bulat(j.harian * fSpN3 * (1 - h.potong) * 0.5, 1000) + bulat(j.makan * fSpN3, 1000);
        bayar(S, gaji); k.total.gaji += gaji; h.dibayar = true; k.hadir++;
        kabar.push('🚚 Hari kerja kemarin tanpa antaran. Bos tetap membayar setengah upah harian + uang makan ' + rp(gaji) + '.');
      }
    }
    k.orders = null;
    return kabar;
  }

  function tarif(S) { var j = jenjang(S), f = fh(S) * ((g.KK_LN && g.KK_LN.faktorGajiNegara) ? g.KK_LN.faktorGajiNegara(S) : 1); return { harian: bulat(j.harian * f, 1000), makan: bulat(j.makan * f, 1000), premi: j.premi, jalan: bulat(70000 * f, 5000) }; }

  g.KK_KERJA_SUPIR = {
    kruHari: kruHari,
    tarif: tarif, mulaiMuat: mulaiMuat, selesaiMuat: selesaiMuat, mulaiBongkar: mulaiBongkar, selesaiBongkar: selesaiBongkar, fase: fase,
    JENJANG: JENJANG, JAM_MASUK: JAM_MASUK, JAM_PULANG: JAM_PULANG, MASUK_AKHIR: MASUK_AKHIR,
    siapkan: K, aktif: aktif, jenjang: jenjang, jenjangBerikut: jenjangBerikut, lamar: lamar, resign: resign, cekMasuk: cekMasuk, masuk: masuk,
    sedangShift: sedangShift, terkunci: terkunci, tawaran: tawaran, layak: layak, berangkat: berangkat, pulang: pulang, tiba: tiba, gantiHari: gantiHari,
    KUOTA: KUOTA, sisaPoin: sisaPoin, poinKm: poinKm, kelasKm: kelasKm, diGudang: diGudang, gudang: gudang, hitungBolos: hitungBolos, hitungTeguran: hitungTeguran, hariKerja: hariKerja
  };
})(window);
