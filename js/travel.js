/* travel.js — usaha travel antarkota dengan mobil sendiri: tunggu penumpang di pool, pilih kota tujuan, berangkat,
   atur gigi (lima percepatan + satu khusus malam), tol dan kapal, istirahat, lalu penilaian penumpang.
   Jarak, tol, kapal, dan tarif dari data/rute.js. Frekuensi penumpang dan peluang kejadian adalah setelan. */
(function (g) {
  'use strict';
  var N = g.KK_NYATA, R = g.KK_RUTE;
  var CEPAT_JALAN = 3, CEPAT_TUNGGU = 1; /* P82 (Fase A): waktu 3x saat mengantar penumpang travel */
  var MULT_MIN = 0.6, MULT_MAKS = 1.6, JEMPUT_MAKS = 3, MAKS_SUPIR = 10;
  var VVIP_HARGA = 50000000; /* mode VVIP berbayar untuk membuka gembok Kecepatan Level 5 (Top Speed) */
  var KAS_MIN = 5000000; /* batas minimum Kas Travel: auto top-up dari bank jika di bawah Rp5.000.000 */
  var JAM_RAMAI = [0.2, 0.1, 0.1, 0.2, 0.8, 1.4, 1.6, 1.4, 1.1, 1, 1, 1.1, 1.2, 1.2, 1.3, 1.5, 1.7, 1.5, 1.1, 0.8, 0.5, 0.4, 0.3, 0.2];
  /* P600: Daftar calon Supir Pengganti NPC per trip (upah dasar IDR, diformat ke mata uang lokal saat tampil/bayar) */
  var SUPIR_PENGGANTI_NPC = [
    { id: 'npc_reg', nama: 'Supir Cadangan Reguler', upah: 180000, ket: 'Siap gantian nyetir jalur panjang saat kamu lelah' },
    { id: 'npc_snr', nama: 'Supir Cadangan Senior', upah: 240000, ket: 'Berpengalaman lintas provinsi & rute malam' },
    { id: 'npc_pro', nama: 'Supir Cadangan Pro', upah: 320000, ket: 'SIM B1 Umum · mahir rute jauh & lintas negara' }
  ];

  function rp(n) { return 'Rp' + Math.round(n).toLocaleString('id-ID'); }
  function waktu(S) { return S.hari * 1440 + S.menit; }
  function M() { return g.KK_MOTOR; }
  function siapkan(S) {
    if (!S.travel) S.travel = { aktif: false, di: null, status: 'tunggu', tujuan: null, mult: 1, gigi: 4, antri: [], jemput: 0, rating: 4.5, berikut: 0, trip: null, lompat: 0, laporan: null,
      hariIni: { trip: 0, bersih: 0 }, total: { trip: 0, bersih: 0, km: 0 } };
    if (!S.travel.total) S.travel.total = { trip: 0, bersih: 0, km: 0 };
    if (!S.travel.total.km) S.travel.total.km = 0;
    /* P666: Dihapus blok P540 auto-teleport mobil kembali ke S.kota agar mobil tetap di kota parkir aslinya! */
    if (!S.travel.supir) S.travel.supir = [];
    if (!Array.isArray(S.travel.pendampingIds)) S.travel.pendampingIds = [];
    if (typeof S.travel.supirGanti === 'undefined') S.travel.supirGanti = null;
    if (typeof S.travel.kas !== 'number' || isNaN(S.travel.kas)) S.travel.kas = 0;
    S.travel.autoTopupKas = false; /* P261 (Poin 12): Auto top-up Kas Travel dihapus permanen — isi manual saja */
    if (!Array.isArray(S.travel.kasMutasi)) S.travel.kasMutasi = [];
    if (!S.travel.kasLn || typeof S.travel.kasLn !== 'object') S.travel.kasLn = {};
    if (!S.travel.kasMutasiLn || typeof S.travel.kasMutasiLn !== 'object') S.travel.kasMutasiLn = {};
    if (!Array.isArray(S.travel.ulasan)) S.travel.ulasan = [];
    if (!S.travel.pool || typeof S.travel.pool !== 'object') S.travel.pool = { jadwal: 'bebas', minPnp: 1, tarifCustom: 0, level: 0, namaPO: '' };
    if (!S.travel.pool.jadwal) S.travel.pool.jadwal = 'bebas';
    S.travel.pool.minPnp = 1; /* P565: aturan tetap — minimal berangkat 1 penumpang (simpanan lama ikut terkoreksi) */
    if (typeof S.travel.pool.tarifCustom !== 'number' || isNaN(S.travel.pool.tarifCustom)) S.travel.pool.tarifCustom = 0;
    if (typeof S.travel.pool.level !== 'number' || isNaN(S.travel.pool.level)) S.travel.pool.level = 0;
    if (typeof S.travel.pool.namaPO !== 'string') S.travel.pool.namaPO = '';
    S.travel.supir.forEach(function (sp) {
      if (typeof sp.qrisSaldo !== 'number' || isNaN(sp.qrisSaldo)) sp.qrisSaldo = 0;
      if (!Array.isArray(sp.qrisRiwayat)) sp.qrisRiwayat = [];
      if (!sp.qrisKode) sp.qrisKode = 'QRIS-TRV-' + String(sp.id || '01').replace(/[^a-zA-Z0-9]/g, '').slice(-6).toUpperCase();
    });
    /* jika tidak sedang aktif travel, sinkronkan kota asal pool tanpa menimpa lokasi fisik di luar kota domisili (anti-teleport) */
    var fKpT = (S.kapalExpress && S.kapalExpress.aktif && g.KK_KAPAL && g.KK_KAPAL.lokasiSekarang) ? g.KK_KAPAL.lokasiSekarang(S) : null;
    var kabOjT = (S.ojek && S.ojek.lokasi && S.ojek.lokasi.kabId) || null;
    var diRumahT = !!(S.diri && S.diri.posisi === 'kos');
    var kotaFisikT = (S.kapalExpress && S.kapalExpress.trip && fKpT && fKpT.kabId)
      ? fKpT.kabId
      : ((fKpT && fKpT.kabId && fKpT.kabId !== S.kota)
        ? fKpT.kabId
        : (diRumahT
          ? S.kota
          : ((kabOjT && kabOjT !== S.kota)
            ? kabOjT
            : (S.travel.di || kabOjT || S.kota))));
    if (!S.travel.di || (diRumahT && !S.travel.aktif && !S.travel.trip) || (!S.travel.aktif && !S.travel.trip && kotaFisikT !== S.kota)) S.travel.di = kotaFisikT;
    var negPelTrv = (g.KK_LN && g.KK_LN.negaraKab && S.travel.di) ? g.KK_LN.negaraKab(S.travel.di) : ((g.KK_LN && g.KK_LN.negaraAktif) ? g.KK_LN.negaraAktif(S) : 'id');
    if (!S.travel.pelamar || !S.travel.pelamar.length || (S.travel.pelamarNegara || 'id') !== negPelTrv) {
      S.travel.pelamar = buatPelamarSupir(S, negPelTrv);
      S.travel.pelamarNegara = negPelTrv;
    }
    sinkronMobilSupir(S);
    return S.travel;
  }
  /* ---------- P678: Helper Mata Uang & Negara Operasi Supir / Kas Travel ---------- */
  function infoNegaraKota(S, kotaId) {
    var k = kotaId || ((g.KK_DIRI && g.KK_DIRI.kabDi) ? (g.KK_DIRI.kabDi(S) || S.kota) : S.kota);
    var neg = (g.KK_LN && g.KK_LN.negaraKab) ? (g.KK_LN.negaraKab(k) || 'id') : 'id';
    var im = (neg !== 'id' && g.KK_LN && g.KK_LN.infoMataUang)
      ? g.KK_LN.infoMataUang(S, neg)
      : { neg: 'id', mata: 'IDR', simbol: 'Rp', nama: 'Rupiah', namaNegara: 'Indonesia', kurs: 1, des: 0, asing: false };
    return { kota: k, neg: neg, im: im };
  }
  function infoNegaraSupir(S, sp, mobObj) {
    var m = mobObj || (mobilUntukSupir(S, sp) && mobilUntukSupir(S, sp).mobil) || null;
    var k = (m && m.kotaLokasi) || (sp && sp.kotaOperasi) || ((g.KK_DIRI && g.KK_DIRI.kabDi) ? (g.KK_DIRI.kabDi(S) || S.kota) : S.kota);
    var inf = infoNegaraKota(S, k);
    if (sp) {
      sp.kotaOperasi = inf.kota;
      sp.negaraOperasi = inf.neg;
      sp.mataUang = inf.im.mata;
    }
    return inf;
  }
  function fmtLok(nom, im) {
    if (!im || !im.asing) return 'Rp' + Math.round(nom || 0).toLocaleString('id-ID');
    if (g.KK_LN && g.KK_LN.formatNominalLokal) return g.KK_LN.formatNominalLokal(nom || 0, im);
    return (im.simbol || (im.mata + ' ')) + (im.des >= 2 ? (Number(nom || 0)).toFixed(2) : Math.round(nom || 0).toLocaleString('id-ID'));
  }
  function bulatLok(val, im) {
    if (!im || !im.asing) return Math.round(val || 0);
    return im.des >= 2 ? Math.round((+val || 0) * 100) / 100 : Math.round(+val || 0);
  }
  function rpKeLok(S, rpVal, im) {
    if (!im || !im.asing) return Math.round(+rpVal || 0);
    if (g.KK_LN && g.KK_LN.dariRupiah) return g.KK_LN.dariRupiah(S, rpVal, im);
    var v = (+rpVal || 0) / Math.max(0.1, im.kurs || 1);
    return bulatLok(v, im);
  }
  function lokKeRp(nomLok, im) {
    if (!im || !im.asing) return Math.round(+nomLok || 0);
    return Math.round((+nomLok || 0) * Math.max(0.05, im.kurs || 1));
  }
  function negaraKasAktif(S, negOpt) {
    if (negOpt) return negOpt;
    return infoNegaraKota(S, null).neg;
  }
  /* ---------- Kas Travel Per Negara (IDR di Indonesia, Mata Uang Lokal di Luar Negeri; Bank atau Dompet!) ---------- */
  function catatKas(S, ket, jml, n, negOpt) {
    var T = siapkan(S);
    var neg = negOpt || 'id';
    if (neg === 'id') {
      T.kasMutasi.unshift({ n: n != null ? n : (S.hari || 0), ket: ket, jml: Math.round(jml), neg: 'id', mata: 'IDR' });
      if (T.kasMutasi.length > 50) T.kasMutasi.length = 50;
      return;
    }
    var im = infoNegaraKota(S, null);
    if (im.neg !== neg && g.KK_LN && g.KK_LN.infoMataUang) im = { neg: neg, im: g.KK_LN.infoMataUang(S, neg) };
    T.kasMutasiLn[neg] = T.kasMutasiLn[neg] || [];
    T.kasMutasiLn[neg].unshift({ n: n != null ? n : (S.hari || 0), ket: ket, jml: bulatLok(jml, im.im), neg: neg, mata: im.im.mata, simbol: im.im.simbol });
    if (T.kasMutasiLn[neg].length > 50) T.kasMutasiLn[neg].length = 50;
  }
  function pastikanKasTravel(S) {
    if (S && S.travel) S.travel.autoTopupKas = false;
    return 0;
  }
  function danaKas(S, negOpt) {
    var T = siapkan(S);
    var neg = negOpt || 'id';
    if (neg === 'id') return Math.max(0, T.kas || 0);
    return Math.max(0, Number(T.kasLn[neg]) || 0);
  }
  function bayarKasTravel(S, jml, ket, n, fallbackDompet, negOpt) {
    var T = siapkan(S);
    var neg = negOpt || 'id';
    if (neg === 'id') {
      jml = Math.round(jml); if (jml <= 0) return 0;
      var sisa = jml;
      var dariKas = Math.min(Math.max(0, T.kas || 0), sisa);
      if (dariKas > 0) {
        T.kas -= dariKas;
        catatKas(S, ket, -dariKas, n, 'id');
        sisa -= dariKas;
      }
      if (sisa > 0 && fallbackDompet === true && S.uang && S.uang.dompet > 0) {
        var d = Math.min(Math.max(0, S.uang.dompet || 0), sisa);
        S.uang.dompet -= d; sisa -= d;
      }
      return jml - sisa;
    }
    var imL = (g.KK_LN && g.KK_LN.infoMataUang) ? g.KK_LN.infoMataUang(S, neg) : { des: 2, mata: 'USD', simbol: '$', asing: true };
    jml = bulatLok(jml, imL); if (jml <= 0) return 0;
    var curK = Math.max(0, Number(T.kasLn[neg]) || 0);
    var pakai = Math.min(curK, jml);
    if (pakai > 0) {
      T.kasLn[neg] = Math.max(0, bulatLok(curK - pakai, imL));
      catatKas(S, ket, -pakai, n, neg);
    }
    return pakai;
  }
  function isiKasTravel(S, jml, metode, negOpt) {
    var T = siapkan(S);
    var neg = negaraKasAktif(S, negOpt);
    var met = metode || S._metodeBayar || 'bank';
    if (neg === 'id') {
      jml = Math.round(+jml || 0);
      if (!isFinite(jml) || jml < 100000) return 'Nominal isi Kas Travel minimal Rp100.000.';
      if (met === 'dompet' || met === 'cash') {
        var dm = (S.uang && S.uang.dompet) || 0;
        if (dm < jml) return 'Uang tunai di dompet tidak cukup (' + rp(dm) + ').';
        S.uang.dompet = Math.max(0, Math.round(dm - jml));
        T.kas += jml;
        catatKas(S, 'Isi manual dari Dompet Tunai', jml, S.hari, 'id');
        return { ok: true, jml: jml, neg: 'id', teks: 'Berhasil mengisi Kas Travel sebesar ' + rp(jml) + ' dari Dompet. Saldo Kas kini ' + rp(T.kas) + '.' };
      }
      if (!S.bank || S.bank.saldo < jml) return 'Saldo rekening bank tidak cukup (' + rp((S.bank && S.bank.saldo) || 0) + ').';
      S.bank.saldo -= jml;
      if (g.KK_UANG && g.KK_UANG.sinkronRekeningIndo) g.KK_UANG.sinkronRekeningIndo(S);
      M().catatBank(S, 'Transfer manual ke Kas Travel', -jml);
      T.kas += jml;
      catatKas(S, 'Isi manual dari Bank' + (g.KK_UANG ? ' ' + g.KK_UANG.bankIni(S).nama : ''), jml, S.hari, 'id');
      return { ok: true, jml: jml, neg: 'id', teks: 'Berhasil mengisi Kas Travel sebesar ' + rp(jml) + ' dari Bank. Saldo Kas kini ' + rp(T.kas) + '.' };
    }
    /* Luar Negeri: Isi Kas Travel dalam mata uang negara setempat (EUR/ZAR/SGD/dll.) dari Bank Lokal atau Dompet Lokal! */
    var im = g.KK_LN.infoMataUang(S, neg);
    var nomL = bulatLok(+jml || 0, im);
    if (!isFinite(nomL) || nomL <= 0) return 'Nominal isi Kas Travel ' + im.mata + ' harus lebih dari 0.';
    var e = (g.KK_EKO && g.KK_EKO.siapkan) ? g.KK_EKO.siapkan(S) : (S.eko = S.eko || {});
    if (met === 'dompet' || met === 'cash') {
      var salDom = Math.max(0, Number(e[im.kunci]) || 0);
      if (salDom + 1e-6 < nomL) return 'Saldo Dompet ' + im.mata + ' tidak cukup (' + fmtLok(salDom, im) + ').';
      e[im.kunci] = Math.max(0, bulatLok(salDom - nomL, im));
      T.kasLn[neg] = bulatLok((Number(T.kasLn[neg]) || 0) + nomL, im);
      catatKas(S, 'Isi manual dari Dompet ' + im.mata, nomL, S.hari, neg);
      return { ok: true, jml: nomL, neg: neg, im: im, teks: 'Berhasil mengisi Kas Travel ' + im.namaNegara + ' sebesar ' + fmtLok(nomL, im) + ' dari Dompet. Saldo Kas kini ' + fmtLok(T.kasLn[neg], im) + '.' };
    }
    var bLn = g.KK_LN.bankLnAktif(S, neg);
    if (!bLn || (bLn.saldo || 0) + 1e-6 < nomL) return 'Saldo ' + ((bLn && bLn.nama) || ('Bank ' + im.namaNegara)) + ' tidak cukup (' + fmtLok((bLn && bLn.saldo) || 0, im) + ').';
    bLn.saldo = Math.max(0, bulatLok((bLn.saldo || 0) - nomL, im));
    if (bLn.rekening) bLn.rekening[bLn.id] = bLn.saldo;
    T.kasLn[neg] = bulatLok((Number(T.kasLn[neg]) || 0) + nomL, im);
    catatKas(S, 'Isi manual dari ' + bLn.nama, nomL, S.hari, neg);
    return { ok: true, jml: nomL, neg: neg, im: im, teks: 'Berhasil mengisi Kas Travel ' + im.namaNegara + ' sebesar ' + fmtLok(nomL, im) + ' dari ' + bLn.nama + '. Saldo Kas kini ' + fmtLok(T.kasLn[neg], im) + '.' };
  }
  function tarikKasTravel(S, jml, tujuan, negOpt) {
    var T = siapkan(S);
    var neg = negaraKasAktif(S, negOpt);
    var keDompet = tujuan === 'dompet' || tujuan === 'cash';
    if (neg === 'id') {
      var sld = Math.max(0, Math.round(T.kas || 0));
      if (sld <= 0) return 'Saldo Kas Travel sedang Rp0.';
      var ambil = jml === 'semua' ? sld : Math.min(sld, Math.round(+jml || 0));
      if (!isFinite(ambil) || ambil <= 0) return 'Nominal tarik tidak valid.';
      T.kas -= ambil;
      if (keDompet) {
        S.uang = S.uang || { kecil: 0, besar: 0, dompet: 0 };
        S.uang.dompet = Math.round((S.uang.dompet || 0) + ambil);
        catatKas(S, 'Tarik ke Dompet Tunai', -ambil, S.hari, 'id');
        return { ok: true, jml: ambil, neg: 'id', teks: 'Berhasil menarik ' + rp(ambil) + ' dari Kas Travel ke Dompet Tunai.' };
      }
      catatKas(S, 'Tarik ke Rekening Bank', -ambil, S.hari, 'id');
      S.bank.saldo += ambil;
      if (g.KK_UANG && g.KK_UANG.sinkronRekeningIndo) g.KK_UANG.sinkronRekeningIndo(S);
      M().catatBank(S, 'Tarik dari Kas Travel', ambil);
      return { ok: true, jml: ambil, neg: 'id', teks: 'Berhasil menarik ' + rp(ambil) + ' dari Kas Travel ke rekening bank.' };
    }
    var im = g.KK_LN.infoMataUang(S, neg);
    var sldL = Math.max(0, Number(T.kasLn[neg]) || 0);
    if (sldL <= 0) return 'Saldo Kas Travel ' + im.namaNegara + ' sedang ' + fmtLok(0, im) + '.';
    var ambilL = jml === 'semua' ? sldL : Math.min(sldL, bulatLok(+jml || 0, im));
    if (!isFinite(ambilL) || ambilL <= 0) return 'Nominal tarik tidak valid.';
    T.kasLn[neg] = Math.max(0, bulatLok(sldL - ambilL, im));
    if (keDompet) {
      var e = (g.KK_EKO && g.KK_EKO.siapkan) ? g.KK_EKO.siapkan(S) : (S.eko = S.eko || {});
      e[im.kunci] = bulatLok((Number(e[im.kunci]) || 0) + ambilL, im);
      catatKas(S, 'Tarik ke Dompet ' + im.mata, -ambilL, S.hari, neg);
      return { ok: true, jml: ambilL, neg: neg, im: im, teks: 'Berhasil menarik ' + fmtLok(ambilL, im) + ' dari Kas Travel ke Dompet ' + im.mata + '.' };
    }
    var bLn = g.KK_LN.bankLnAktif(S, neg);
    bLn.buka = true;
    bLn.saldo = bulatLok((bLn.saldo || 0) + ambilL, im);
    if (bLn.rekening) bLn.rekening[bLn.id] = bLn.saldo;
    catatKas(S, 'Tarik ke ' + bLn.nama, -ambilL, S.hari, neg);
    return { ok: true, jml: ambilL, neg: neg, im: im, teks: 'Berhasil menarik ' + fmtLok(ambilL, im) + ' dari Kas Travel ke ' + bLn.nama + '.' };
  }
  function toggleAutoKasTravel(S) {
    var T = siapkan(S);
    T.autoTopupKas = false;
    return { ok: true, aktif: false, teks: 'Auto top-up Kas Travel telah dihapus. Silakan isi Kas Travel secara manual.' };
  }
  function daftarMobilPenumpang(S) {
    var armada = S.armadaMobil || (S.mobil ? [S.mobil] : []);
    var out = [];
    armada.forEach(function (c, idx) { if (c && c.bentuk !== 'pikap') out.push({ idx: idx, mobil: c, utama: idx === (S.mobilAktif || 0) }); });
    return out;
  }
  function cariMobilBebasSupir(S, excludeSupirId) {
    var list = daftarMobilPenumpang(S), aktIdx = S.mobilAktif || 0;
    var dipakaiLain = {};
    ((S.travel && S.travel.supir) || []).forEach(function (x) {
      if (x.id !== excludeSupirId && x.mobilIdx != null) dipakaiLain[x.mobilIdx] = true;
    });
    var cadanganBebas = list.filter(function (x) { return x.idx !== aktIdx && !dipakaiLain[x.idx]; });
    if (cadanganBebas.length) return cadanganBebas[0].idx;
    var cadanganAda = list.filter(function (x) { return x.idx !== aktIdx; });
    if (cadanganAda.length) return cadanganAda[0].idx;
    return list.length === 1 ? list[0].idx : -1;
  }
  function sinkronMobilSupir(S) {
    if (!S || !S.travel || !S.travel.supir || !S.travel.supir.length) return;
    var list = daftarMobilPenumpang(S), aktIdx = S.mobilAktif || 0;
    var adaCadangan = list.some(function (x) { return x.idx !== aktIdx; });
    S.travel.supir.forEach(function (sp) {
      var valid = sp.mobilIdx != null && list.some(function (x) { return x.idx === sp.mobilIdx; });
      if (!valid || (adaCadangan && sp.mobilIdx === aktIdx)) {
        var baru = cariMobilBebasSupir(S, sp.id);
        sp.mobilIdx = baru >= 0 ? baru : null;
      }
    });
  }
  function mobilUntukSupir(S, sp) {
    var armada = S.armadaMobil || (S.mobil ? [S.mobil] : []), list = daftarMobilPenumpang(S), aktIdx = S.mobilAktif || 0;
    var adaCadangan = list.some(function (x) { return x.idx !== aktIdx; });
    if (sp && sp.mobilIdx != null && armada[sp.mobilIdx] && armada[sp.mobilIdx].bentuk !== 'pikap') {
      if (!adaCadangan || sp.mobilIdx !== aktIdx) return { idx: sp.mobilIdx, mobil: armada[sp.mobilIdx], berbagi: sp.mobilIdx === aktIdx };
    }
    var idx = cariMobilBebasSupir(S, sp ? sp.id : null);
    if (idx >= 0 && armada[idx]) {
      if (sp) sp.mobilIdx = idx;
      return { idx: idx, mobil: armada[idx], berbagi: idx === aktIdx };
    }
    return null;
  }
  function buatPelamarSupir(S, negOpt) {
    var sudah = [];
    ((S && S.travel && S.travel.supir) || []).forEach(function (sp) { sudah.push(sp.nama); });
    var kotaPel = (S && S.travel && S.travel.di) || (S && S.kota) || 'pontianak';
    var negPel = negOpt || ((g.KK_LN && g.KK_LN.negaraKab) ? g.KK_LN.negaraKab(kotaPel) : null) || ((g.KK_LN && g.KK_LN.negaraAktif) ? g.KK_LN.negaraAktif(S) : 'id');
    var hasil = [];
    for (var i = 0; i < 4; i++) {
      var nm = (g.KK_NAMA && g.KK_NAMA.acak) ? g.KK_NAMA.acak(S, { gender: 'cowok', kotaId: kotaPel, negara: negPel, hindari: sudah }) : ('Supir ' + ((S.hari || 0) + i + 1));
      sudah.push(nm);
      hasil.push({
        id: 'sp-' + ((S.hari || 0) + 1) + '-' + i + '-' + Math.floor(Math.random() * 999),
        nama: nm,
        sim: i % 2 === 0 ? 'SIM A Umum' : 'SIM B1 Umum',
        pengalaman: 2 + ((i * 3 + (S.hari || 0)) % 8),
        rating: Math.round((4.3 + (i % 4) * 0.15) * 10) / 10
      });
    }
    return hasil;
  }
  function umkKota(S, negOpt) {
    var neg = negOpt || ((g.KK_LN && g.KK_LN.negaraAktif) ? g.KK_LN.negaraAktif(S) : 'id');
    if (neg && neg !== 'id' && g.KK_LN && g.KK_LN.umrNegara) {
      return g.KK_LN.umrNegara(S, neg).rp;
    }
    if (g.KK_DIRI && g.KK_DIRI.kota) {
      var kD = g.KK_DIRI.kota(S);
      if (kD && kD.umk) return kD.umk;
    }
    var k = N.kota.filter(function (x) { return x.id === S.kota; })[0];
    return (k && k.umk) || 3500000;
  }
  /* P607: Upah supir pengganti NPC ikut negara aktif & tahun berjalan */
  function upahSupirGantiEfektif(S, baseUpah) {
    var fh = (g.KK_SEJARAH && g.KK_SEJARAH.fh && S) ? g.KK_SEJARAH.fh(S) : 1;
    var fNeg = (g.KK_LN && g.KK_LN.faktorGajiNegara && S) ? g.KK_LN.faktorGajiNegara(S) : 1;
    return Math.max(50000, Math.round((baseUpah || 180000) * fh * fNeg / 5000) * 5000);
  }
  /* hitung persenan kepuasan supir travel (0-100%) berdasarkan gaji pokok, uang makan, insentif, periode, & BPJS (sesuai negara operasi!) */
  function kepuasanSupir(S, sp) {
    var infSp = infoNegaraSupir(S, sp);
    var gp = Math.max(0, +sp.gajiPokok || 0);
    var um = Math.max(0, +sp.uangMakan || 0);
    var ins = Math.max(0, +sp.insentif || 0);
    var per = sp.periode || 'bulan';
    var eqBulan = per === 'jalan' ? (gp + um + ins) * 24 : per === 'minggu' ? (gp + um * 6 + ins * 6) * 4.2 : (gp + um * 24 + ins * 24);
    var wajar = Math.max(3600000, umkKota(S, infSp.neg) * 1.15);
    var rasio = eqBulan / wajar;
    var skor = rasio >= 1.35 ? 92 : rasio >= 1.0 ? (72 + (rasio - 1.0) / 0.35 * 20) : rasio >= 0.65 ? (42 + (rasio - 0.65) / 0.35 * 30) : (10 + rasio / 0.65 * 32);
    if (sp.bpjs) skor += 14;
    return Math.max(5, Math.min(100, Math.round(skor)));
  }
  function labelPuasSupir(p) {
    return p >= 85 ? 'Sangat Puas (Loyal & Rajin)' : p >= 65 ? 'Puas (Kerja Stabil)' : p >= 40 ? 'Kurang Puas (Sering Lambat)' : 'Tidak Puas (Rawan Resign!)';
  }
  function rekomendasiGajiSupir(S, per, kotaAsal) {
    var inf = infoNegaraKota(S, kotaAsal);
    var fGaji = (inf.neg !== 'id' && g.KK_LN && g.KK_LN.faktorGajiNegara) ? g.KK_LN.faktorGajiNegara(S, inf.neg) : 1;
    var gpRp = Math.round((per === 'jalan' ? 160000 : per === 'minggu' ? 950000 : 3800000) * fGaji / 5000) * 5000;
    var umRp = Math.round(45000 * fGaji / 1000) * 1000;
    var insRp = Math.round(30000 * fGaji / 1000) * 1000;
    return {
      neg: inf.neg, im: inf.im,
      gpRp: gpRp, umRp: umRp, insRp: insRp,
      gpLok: rpKeLok(S, gpRp, inf.im), umLok: rpKeLok(S, umRp, inf.im), insLok: rpKeLok(S, insRp, inf.im)
    };
  }
  function rekrutSupir(S, pelamarId, cfg) {
    var T = siapkan(S);
    var listM = daftarMobilPenumpang(S), aktIdx = S.mobilAktif || 0;
    if (!listM.length) return 'Butuh mobil penumpang (MPV/SUV/Sedan/Hatchback) untuk mempekerjakan supir travel.';
    var maksSpPool = Math.max(MAKS_SUPIR, infoPool(S).maksSupir || MAKS_SUPIR);
    if (T.supir.length >= maksSpPool) return 'Maksimal ' + maksSpPool + ' supir travel untuk level Pool saat ini. Upgrade Pool Travel untuk menambah slot supir.';
    var idx = -1;
    for (var i = 0; i < T.pelamar.length; i++) if (T.pelamar[i].id === pelamarId) { idx = i; break; }
    if (idx < 0) return 'Pelamar tidak ditemukan.';
    var adaCadangan = listM.some(function (x) { return x.idx !== aktIdx; });
    var mIdx = (cfg && cfg.mobilIdx != null && cfg.mobilIdx !== '' && listM.some(function (x) { return x.idx === +cfg.mobilIdx; })) ? +cfg.mobilIdx : cariMobilBebasSupir(S, null);
    if (adaCadangan && mIdx === aktIdx) mIdx = cariMobilBebasSupir(S, null);
    var armadaR = S.armadaMobil || (S.mobil ? [S.mobil] : []);
    var mobPilih = (mIdx >= 0 && armadaR[mIdx]) ? armadaR[mIdx] : null;
    var kotaOp = (mobPilih && mobPilih.kotaLokasi) || ((g.KK_DIRI && g.KK_DIRI.kabDi) ? (g.KK_DIRI.kabDi(S) || S.kota) : S.kota);
    var infSp = infoNegaraKota(S, kotaOp);
    var p = T.pelamar[idx];
    var per = (cfg && cfg.periode) || 'bulan';
    var rec = rekomendasiGajiSupir(S, per, kotaOp);
    var inputLokal = !!(cfg && cfg.dalamMataLokal && infSp.im.asing);
    var gpLok = inputLokal && cfg.gajiPokok != null ? Math.max(0, bulatLok(+cfg.gajiPokok, infSp.im)) : (cfg && cfg.gajiPokok != null && !infSp.im.asing ? Math.max(0, Math.round(+cfg.gajiPokok)) : rec.gpLok);
    var umLok = inputLokal && cfg.uangMakan != null ? Math.max(0, bulatLok(+cfg.uangMakan, infSp.im)) : (cfg && cfg.uangMakan != null && !infSp.im.asing ? Math.max(0, Math.round(+cfg.uangMakan)) : rec.umLok);
    var insLok = inputLokal && cfg.insentif != null ? Math.max(0, bulatLok(+cfg.insentif, infSp.im)) : (cfg && cfg.insentif != null && !infSp.im.asing ? Math.max(0, Math.round(+cfg.insentif)) : rec.insLok);
    var sp = {
      id: p.id, nama: p.nama, sim: p.sim, pengalaman: p.pengalaman, rating: p.rating,
      periode: per,
      kotaOperasi: infSp.kota, negaraOperasi: infSp.neg, mataUang: infSp.im.mata,
      gajiPokok: lokKeRp(gpLok, infSp.im),
      uangMakan: lokKeRp(umLok, infSp.im),
      insentif: lokKeRp(insLok, infSp.im),
      gajiPokokLokal: gpLok, uangMakanLokal: umLok, insentifLokal: insLok,
      bpjs: !!(cfg && cfg.bpjs),
      mobilIdx: mIdx >= 0 ? mIdx : null,
      ruteId: (cfg && cfg.ruteId) || 'otomatis',
      qrisSaldo: 0, qrisSaldoLokal: 0, qrisRiwayat: [], qrisKode: 'QRIS-TRV-' + String(p.id).replace(/[^a-zA-Z0-9]/g, '').slice(-6).toUpperCase(),
      aktif: true, totalTrip: 0, totalBersih: 0, totalBersihLokal: 0, hariMasuk: S.hari, terakhirGaji: S.hari,
      hariJalan: -1, slotJalan: 0, tripHariIni: 0, statusHariIni: '🚐 Siap narik di ' + R.nama(infSp.kota)
    };
    T.supir.push(sp);
    T.pelamar.splice(idx, 1);
    if (!T.pelamar.length) T.pelamar = buatPelamarSupir(S);
    var puas = kepuasanSupir(S, sp), mSp = mobilUntukSupir(S, sp);
    return { ok: true, teks: sp.nama + ' (' + sp.sim + ') resmi bekerja di ' + R.nama(infSp.kota) + ' (' + infSp.im.mata + ')' + (mSp ? ' memakai ' + mSp.mobil.nama : '') + '! Kepuasan gaji: ' + puas + '% (' + labelPuasSupir(puas) + ').' };
  }
  function aturSupir(S, id, cfg) {
    var T = siapkan(S);
    var sp = T.supir.filter(function (x) { return x.id === id; })[0];
    if (!sp) return 'Supir tidak ditemukan.';
    if (cfg.mobilIdx != null) {
      var mi = +cfg.mobilIdx, listM = daftarMobilPenumpang(S), aktIdx = S.mobilAktif || 0;
      var adaCadangan = listM.some(function (x) { return x.idx !== aktIdx; });
      if (!listM.some(function (x) { return x.idx === mi; })) return 'Mobil penumpang tidak ditemukan.';
      if (adaCadangan && mi === aktIdx) return 'Mobil ini sedang jadi mobil utamamu! Pilih mobil lain untuk supir, atau ganti mobil utamamu dulu di Garasi.';
      sp.mobilIdx = mi;
    }
    var infSp = infoNegaraSupir(S, sp);
    var isLok = !!(cfg.dalamMataLokal && infSp.im.asing);
    if (cfg.periode) sp.periode = cfg.periode;
    if (cfg.gajiPokok != null && !isNaN(+cfg.gajiPokok)) {
      var gpV = Math.max(0, bulatLok(+cfg.gajiPokok, isLok ? infSp.im : null));
      sp.gajiPokokLokal = isLok ? gpV : rpKeLok(S, gpV, infSp.im);
      sp.gajiPokok = isLok ? lokKeRp(gpV, infSp.im) : Math.round(gpV);
    }
    if (cfg.uangMakan != null && !isNaN(+cfg.uangMakan)) {
      var umV = Math.max(0, bulatLok(+cfg.uangMakan, isLok ? infSp.im : null));
      sp.uangMakanLokal = isLok ? umV : rpKeLok(S, umV, infSp.im);
      sp.uangMakan = isLok ? lokKeRp(umV, infSp.im) : Math.round(umV);
    }
    if (cfg.insentif != null && !isNaN(+cfg.insentif)) {
      var inV = Math.max(0, bulatLok(+cfg.insentif, isLok ? infSp.im : null));
      sp.insentifLokal = isLok ? inV : rpKeLok(S, inV, infSp.im);
      sp.insentif = isLok ? lokKeRp(inV, infSp.im) : Math.round(inV);
    }
    if (cfg.bpjs != null) sp.bpjs = !!cfg.bpjs;
    if (cfg.ruteId != null) sp.ruteId = cfg.ruteId;
    if (cfg.aktif != null) { sp.aktif = !!cfg.aktif; if (!sp.aktif) sp.statusHariIni = '⏸️ Sedang diliburkan'; }
    var puas = kepuasanSupir(S, sp), mSp2 = mobilUntukSupir(S, sp);
    var ruteInfo = cfg.ruteId != null ? (cfg.ruteId === 'otomatis' ? ' · rute: Otomatis' : ' · rute: ' + R.nama(cfg.ruteId)) : '';
    return { ok: true, teks: 'Pengaturan ' + sp.nama + (cfg.mobilIdx != null && mSp2 ? ' (mobil: ' + mSp2.mobil.nama + ')' : '') + ruteInfo + ' disimpan. Kepuasan: ' + puas + '% (' + labelPuasSupir(puas) + ').' };
  }
  function saldoQrisSupir(S, sp) {
    var inf = infoNegaraSupir(S, sp);
    if (inf.neg !== 'id') {
      if (typeof sp.qrisSaldoLokal === 'number' && !isNaN(sp.qrisSaldoLokal)) return Math.max(0, bulatLok(sp.qrisSaldoLokal, inf.im));
      /* Migrasi otomatis saldo lama IDR ke mata uang lokal supir */
      if ((sp.qrisSaldo || 0) > 0) {
        sp.qrisSaldoLokal = rpKeLok(S, sp.qrisSaldo, inf.im);
        sp.qrisSaldo = 0;
        return Math.max(0, sp.qrisSaldoLokal);
      }
      return 0;
    }
    return Math.max(0, Math.round(sp.qrisSaldo || 0));
  }
  function totalQrisSupir(S) {
    var T = S && S.travel;
    if (!T || !T.supir || !T.supir.length) return 0;
    return T.supir.reduce(function (a, sp) {
      var inf = infoNegaraSupir(S, sp);
      var s = saldoQrisSupir(S, sp);
      return a + lokKeRp(s, inf.im);
    }, 0);
  }
  function cairkanSaldoSupir(S, sp, tujuan) {
    var inf = infoNegaraSupir(S, sp);
    var sld = saldoQrisSupir(S, sp);
    if (sld <= 0) return null;
    var keDompet = tujuan === 'dompet' || tujuan === 'cash';
    if (inf.neg !== 'id') {
      sp.qrisSaldoLokal = 0;
      sp.qrisSaldo = 0;
      sp.qrisRiwayat = sp.qrisRiwayat || [];
      if (keDompet) {
        var e = (g.KK_EKO && g.KK_EKO.siapkan) ? g.KK_EKO.siapkan(S) : (S.eko = S.eko || {});
        e[inf.im.kunci] = bulatLok((Number(e[inf.im.kunci]) || 0) + sld, inf.im);
        sp.qrisRiwayat.unshift({ n: S.hari, ket: 'Ditarik ke Dompet ' + inf.im.mata, jml: -sld, mata: inf.im.mata, simbol: inf.im.simbol, neg: inf.neg });
        if (sp.qrisRiwayat.length > 25) sp.qrisRiwayat.length = 25;
        return { jml: sld, neg: inf.neg, im: inf.im, tujuanLabel: 'Dompet ' + inf.im.mata };
      }
      var bLn = g.KK_LN.bankLnAktif(S, inf.neg);
      bLn.buka = true;
      bLn.saldo = bulatLok((bLn.saldo || 0) + sld, inf.im);
      if (bLn.rekening) bLn.rekening[bLn.id] = bLn.saldo;
      sp.qrisRiwayat.unshift({ n: S.hari, ket: 'Ditarik ke ' + bLn.nama, jml: -sld, mata: inf.im.mata, simbol: inf.im.simbol, neg: inf.neg });
      if (sp.qrisRiwayat.length > 25) sp.qrisRiwayat.length = 25;
      return { jml: sld, neg: inf.neg, im: inf.im, tujuanLabel: bLn.nama };
    }
    sp.qrisSaldo = 0;
    sp.qrisSaldoLokal = 0;
    sp.qrisRiwayat = sp.qrisRiwayat || [];
    if (keDompet) {
      S.uang = S.uang || { kecil: 0, besar: 0, dompet: 0 };
      S.uang.dompet = Math.round((S.uang.dompet || 0) + sld);
      sp.qrisRiwayat.unshift({ n: S.hari, ket: 'Ditarik ke Dompet Tunai', jml: -sld, mata: 'IDR', simbol: 'Rp', neg: 'id' });
      if (sp.qrisRiwayat.length > 25) sp.qrisRiwayat.length = 25;
      return { jml: sld, neg: 'id', im: inf.im, tujuanLabel: 'Dompet Tunai' };
    }
    S.bank.saldo += sld;
    if (g.KK_UANG && g.KK_UANG.sinkronRekeningIndo) g.KK_UANG.sinkronRekeningIndo(S);
    M().catatBank(S, 'Tarik QRIS Karyawan · ' + sp.nama, sld);
    sp.qrisRiwayat.unshift({ n: S.hari, ket: 'Ditarik ke Rekening Bank', jml: -sld, mata: 'IDR', simbol: 'Rp', neg: 'id' });
    if (sp.qrisRiwayat.length > 25) sp.qrisRiwayat.length = 25;
    return { jml: sld, neg: 'id', im: inf.im, tujuanLabel: (g.KK_UANG ? g.KK_UANG.bankIni(S).nama : 'Bank') };
  }
  function tarikQrisSupir(S, id, tujuan) {
    var T = siapkan(S);
    if (!T.supir || !T.supir.length) return 'Belum ada karyawan Supir Travel.';
    var tj = tujuan || 'bank';
    if (id === 'semua') {
      var ringkas = {}, jmlSp = 0;
      T.supir.forEach(function (sp) {
        var rC = cairkanSaldoSupir(S, sp, tj);
        if (rC) {
          jmlSp++;
          var kR = rC.im.mata;
          if (!ringkas[kR]) ringkas[kR] = { jml: 0, im: rC.im, tujuanLabel: rC.tujuanLabel };
          ringkas[kR].jml = bulatLok(ringkas[kR].jml + rC.jml, rC.im);
        }
      });
      if (!jmlSp) return 'Semua saldo QRIS Karyawan sedang 0.';
      var bagian = Object.keys(ringkas).map(function (k) { return fmtLok(ringkas[k].jml, ringkas[k].im) + ' → ' + ringkas[k].tujuanLabel; });
      return { ok: true, jmlSp: jmlSp, teks: 'Berhasil tarik pendapatan ' + jmlSp + ' supir: ' + bagian.join(' · ') + '!' };
    }
    var sp = T.supir.filter(function (x) { return x.id === id; })[0];
    if (!sp) return 'Supir travel tidak ditemukan.';
    var rOne = cairkanSaldoSupir(S, sp, tj);
    if (!rOne) return 'Saldo QRIS ' + sp.nama + ' masih 0.';
    return { ok: true, jml: rOne.jml, neg: rOne.neg, im: rOne.im, teks: 'Berhasil tarik ' + fmtLok(rOne.jml, rOne.im) + ' dari ' + sp.nama + ' ke ' + rOne.tujuanLabel + '!' };
  }
  /* P694: Tarif & kapasitas rit supir travel karyawan realistis:
     - Rute otomatis wajib antarkota nyata (45–380 km), bukan bolak-balik 12 km dalam kota yang sama!
     - Jika rute sangat dekat (<45 km) tetap dipilih manual, tarif proporsional jarak (tidak diberi minimal antarkota × pengali sultan).
     - Pengali kelas mobil untuk shuttle reguler supir dibatasi realistis (1,00×..1,38×), ada tapering jarak jauh (>180 km),
       biaya BBM+tol memperhitungkan perjalanan pulang ke pool (1,65×), dan potongan komisi agen/pool/terminal 18%. */
  function faktorKelasSupir(m) {
    var raw = (R && R.pengaliKelasMobil) ? R.pengaliKelasMobil(m) : 1;
    if (raw <= 1.05) return 1.0;
    if (raw <= 1.60) return 1.18;
    if (raw <= 2.20) return 1.38;
    return 1.60;
  }
  function tarifKursiSupirRealistis(S, j, m, neg, ctxS) {
    var km = Math.max(5, +(j && j.km) || 50);
    /* Distance tapering realistis seperti shuttle/FlixBus: >180 km makin ekonomis per km */
    var kmEf = km > 180 ? (180 + (km - 180) * 0.52) : km;
    var jEf = Object.assign({}, j, { km: Math.round(kmEf) });
    var tarifDasarRp = (neg !== 'id' && g.KK_LN && g.KK_LN.tarifTravelNegara)
      ? g.KK_LN.tarifTravelNegara(ctxS, jEf, null)
      : R.tarifStandar(jEf, null, ctxS);
    /* Jika jarak sangat pendek (<45 km, bolak-balik dalam kota / aglomerasi), skalakan proporsional agar tidak meledak! */
    if (km < 45) {
      tarifDasarRp = Math.round(tarifDasarRp * Math.max(0.28, km / 45) / 1000) * 1000;
    }
    return Math.max(5000, Math.round(tarifDasarRp * faktorKelasSupir(m) / 1000) * 1000);
  }
  function maksTripSupirPerHari(km, puas, poolLv) {
    if (km > 420) return 1; /* jarak sangat jauh: maks 1 rit, lalu jeda 1 hari */
    if (km > 180) return 1; /* antarkota menengah-jauh (mis. >180 km): maks 1 rit/hari */
    return puas >= 70 ? (poolLv >= 1 ? 2 : (Math.random() < 0.6 ? 2 : 1)) : 1;
  }
  function ruteUntukSupir(S, kotaAsalOpt) {
    var asal = kotaAsalOpt || ((g.KK_DIRI && g.KK_DIRI.kabDi) ? (g.KK_DIRI.kabDi(S) || S.kota) : S.kota);
    var infA = infoNegaraKota(S, asal);
    var kAsal = R.kota[asal], outSemua = [];
    var ctxS = Object.assign({}, S, { kota: asal });
    Object.keys(R.kota).forEach(function (id) {
      if (id === asal) return;
      var k = R.kota[id];
      if (!k) return;
      var j = R.jalur(asal, id);
      if (!j || j.km > 1200) return; /* rute travel supir realistis maks 1.200 km */
      var samaNeg = (g.KK_LN && g.KK_LN.negaraKab) ? (g.KK_LN.negaraKab(id) === infA.neg) : true;
      var tarifRp = tarifKursiSupirRealistis(S, j, null, infA.neg, ctxS);
      outSemua.push({ id: id, nama: k.nama, prov: k.prov || k.pulau, pulau: k.pulau, samaNeg: samaNeg, samaPulau: !!(kAsal && k.pulau === kAsal.pulau), km: j.km, tarif: tarifRp, tarifLokal: rpKeLok(S, tarifRp, infA.im), im: infA.im });
    });
    /* Utamakan rute antarkota asli (>= 35 km) agar supir travel tidak bolak-balik 12 km dalam kota; fallback hanya utk negara kota */
    var outAntarkota = outSemua.filter(function (r) { return r.km >= 35; });
    var out = outAntarkota.length >= 3 ? outAntarkota : outSemua;
    out.sort(function (a, b) {
      if (a.samaNeg !== b.samaNeg) return a.samaNeg ? -1 : 1;
      if (a.samaPulau !== b.samaPulau) return a.samaPulau ? -1 : 1;
      return a.km - b.km;
    });
    return out;
  }
  function pecatSupir(S, id) {
    var T = siapkan(S);
    var sp = T.supir.filter(function (x) { return x.id === id; })[0];
    if (!sp) return 'Supir tidak ditemukan.';
    var rSisa = cairkanSaldoSupir(S, sp, 'bank');
    T.supir = T.supir.filter(function (x) { return x.id !== id; });
    return { ok: true, teks: sp.nama + ' diberhentikan dari tugas Supir Travel.' + (rSisa ? ' Sisa pendapatan ' + fmtLok(rSisa.jml, rSisa.im) + ' otomatis masuk ' + rSisa.tujuanLabel + '.' : '') };
  }
  /* P678: Jalankan 1 trip nyata untuk seorang supir dalam mata uang negara operasinya (dipanggil real-time di siang hari & saat gantiHari!) */
  function jalankanSatuTripSupir(S, sp, nHari) {
    var T = siapkan(S);
    if (!sp || !sp.aktif) { if (sp) sp.statusHariIni = '⏸️ Sedang diliburkan'; return null; }
    var resM = mobilUntukSupir(S, sp);
    if (!resM || !resM.mobil) { sp.statusHariIni = '⚠️ Belum ada mobil penumpang'; return null; }
    var pemainSedangNyetirMob = !!(T.aktif && T.trip) || !!(S.ojek && S.ojek.online && S.ojek.trip && (S.ojek.mode === 'mobil' || S.ojek.mode === 'pikap'));
    if (resM.berbagi && pemainSedangNyetirMob) {
      sp.statusHariIni = '⏳ Menunggu mobil utama selesai trip';
      return null;
    }
    var m = resM.mobil;
    var infSp = infoNegaraSupir(S, sp, m);
    var asal = infSp.kota, neg = infSp.neg, im = infSp.im;
    var tujuanId = sp.ruteId && sp.ruteId !== 'otomatis' && R.kota[sp.ruteId] ? sp.ruteId : null;
    if (tujuanId && (tujuanId === asal || !R.jalur(asal, tujuanId))) {
      sp.ruteId = 'otomatis';
      tujuanId = null;
    }
    if (!tujuanId) {
      /* P694: Pilih rute antarkota realistis (45–380 km dalam negara yang sama); hindari bolak-balik 12 km dalam kota maupun 800 km sehari! */
      var candIdeal = Object.keys(R.kota).filter(function (id) {
        if (id === asal) return false;
        var jC = R.jalur(asal, id);
        if (!jC || jC.km < 45 || jC.km > 380) return false;
        return (g.KK_LN && g.KK_LN.negaraKab) ? (g.KK_LN.negaraKab(id) === neg) : (R.kota[id].pulau === (R.kota[asal] && R.kota[asal].pulau));
      });
      var candNeg = candIdeal.length ? candIdeal : Object.keys(R.kota).filter(function (id) {
        if (id === asal) return false;
        var jC = R.jalur(asal, id);
        if (!jC || jC.km < 25 || jC.km > 550) return false;
        return (g.KK_LN && g.KK_LN.negaraKab) ? (g.KK_LN.negaraKab(id) === neg) : (R.kota[id].pulau === (R.kota[asal] && R.kota[asal].pulau));
      });
      var cand = candNeg.length ? candNeg : Object.keys(R.kota).filter(function (id) {
        if (id === asal) return false;
        var jC = R.jalur(asal, id);
        return !!(jC && jC.km <= 650 && R.kota[id].pulau === (R.kota[asal] && R.kota[asal].pulau));
      });
      if (!cand.length) cand = Object.keys(R.kota).filter(function (id) { return id !== asal && !!R.jalur(asal, id); });
      if (!cand.length) { sp.statusHariIni = '⚠️ Tidak ada rute darat dari ' + R.nama(asal); return null; }
      tujuanId = cand[Math.floor(Math.random() * cand.length)];
    }
    var j = R.jalur(asal, tujuanId);
    if (!j) return null;
    /* Rute ultra-jauh (>420 km) butuh 1 hari istirahat/kembali sebelum trip berikutnya */
    if (j.km > 420 && sp.hariTripJauh != null && (nHari - sp.hariTripJauh) < 2) {
      sp.statusHariIni = '🛣️ Sedang perjalanan kembali dari ' + R.nama(tujuanId);
      return null;
    }
    var poolInfH = infoPool(S);
    var krs = kursi(S, m) || Math.max(2, (m.bentuk === 'mpv' ? 7 : m.bentuk === 'suv' ? 7 : 4));
    var puasNow = kepuasanSupir(S, sp);
    var occBase = 0.42 + (poolInfH.level * 0.06) + Math.min(0.12, ((puasNow || 60) / 100) * 0.12);
    var occMax = Math.min(0.84, occBase + 0.24);
    var pnp = Math.max(1, Math.min(krs, Math.round(krs * (occBase + Math.random() * Math.max(0.08, occMax - occBase)))));
    /* Hitung tarif & BBM/tol/operasional PO realistis sesuai negara operasi supir */
    var ctxS = Object.assign({}, S, { kota: asal });
    var tarifDasarRp = tarifKursiSupirRealistis(S, j, m, neg, ctxS);
    var multEf = Math.max(0.75, Math.min(1.25, T.mult || 1));
    var tfRp = Math.round(tarifDasarRp * multEf * (1 + Math.min(0.20, poolInfH.bonusOmzetSupir || 0)) / 1000) * 1000;
    var indHarga = (neg !== 'id' && g.KK_LN && g.KK_LN.indeksHargaNegara) ? g.KK_LN.indeksHargaNegara(S, neg) : 1;
    var hargaBbmDasar = (M().hargaBbm ? M().hargaBbm(S, m.bbm || 'pertalite') : 10000) || 10000;
    /* Biaya BBM & Tol realistis (1,15x jarak untuk jemput/antar kota + 1x tol), plus komisi pool/agen 12% */
    var bbmRp = Math.round(((j.km * 1.15) / Math.max(1, m.kml || 12)) * hargaBbmDasar * indHarga);
    var tolRp = Math.round((j.tol || 0) * indHarga);
    var kotorRp = pnp * tfRp;
    var komisiPoRp = Math.round(kotorRp * 0.12);
    var opsRp = bbmRp + tolRp + komisiPoRp;
    var upahJalanRp = (sp.periode === 'jalan' ? (sp.gajiPokok || 0) : 0) + ((sp.tripHariIni || 0) === 0 ? (sp.uangMakan || 0) : 0) + (sp.insentif || 0);

    var kotorLok = rpKeLok(S, kotorRp, im);
    var opsLok = rpKeLok(S, opsRp, im);
    var upahLok = (sp.periode === 'jalan' ? (sp.gajiPokokLokal != null ? sp.gajiPokokLokal : rpKeLok(S, sp.gajiPokok || 0, im)) : 0)
      + ((sp.tripHariIni || 0) === 0 ? (sp.uangMakanLokal != null ? sp.uangMakanLokal : rpKeLok(S, sp.uangMakan || 0, im)) : 0)
      + (sp.insentifLokal != null ? sp.insentifLokal : rpKeLok(S, sp.insentif || 0, im));
    upahLok = bulatLok(upahLok, im);

    /* Bayar BBM & Tol: utamakan dari Kas Travel negara tsb; jika Kas Travel kosong/kurang, POTONG LANGSUNG dari uang ongkos penumpang (supir tidak pernah mogok 0 trip!) */
    var dariKasLok = opsLok > 0 ? bayarKasTravel(S, opsLok, 'BBM & Tol ' + sp.nama + ' (' + m.nama + ' → ' + R.nama(tujuanId) + ')', nHari, false, neg) : 0;
    var sisaOpsDariOmzet = Math.max(0, bulatLok(opsLok - dariKasLok, im));
    var setorLok = bulatLok(kotorLok - sisaOpsDariOmzet - upahLok, im);
    var bersihLok = bulatLok(kotorLok - opsLok - upahLok, im);
    var bersihRp = lokKeRp(bersihLok, im);
    var opsRpFinal = lokKeRp(opsLok, im);

    sp.qrisRiwayat = sp.qrisRiwayat || [];
    if (neg !== 'id') {
      sp.qrisSaldoLokal = Math.max(0, bulatLok((saldoQrisSupir(S, sp)) + setorLok, im));
      sp.totalBersihLokal = bulatLok((sp.totalBersihLokal || 0) + bersihLok, im);
    } else {
      sp.qrisSaldo = Math.max(0, Math.round((sp.qrisSaldo || 0) + setorLok));
    }
    sp.qrisRiwayat.unshift({
      n: nHari,
      ket: R.nama(asal) + ' → ' + R.nama(tujuanId) + ' (' + pnp + ' pnp · ' + m.nama + (sisaOpsDariOmzet > 0 ? ' · potong BBM' : '') + ')',
      jml: setorLok, mata: im.mata, simbol: im.simbol, neg: neg
    });
    if (sp.qrisRiwayat.length > 25) sp.qrisRiwayat.length = 25;

    m.km = (m.km || 0) + Math.round(j.km);
    m.totalTrip = (m.totalTrip || 0) + 1;
    m.totalHasil = (m.totalHasil || 0) + Math.max(0, bersihRp);
    m.biayaOpsTotal = (m.biayaOpsTotal || 0) + opsRpFinal;
    S.penghasilanBulanIni = (S.penghasilanBulanIni || 0) + Math.max(0, bersihRp);
    if (S.hariIni) S.hariIni.travel = (S.hariIni.travel || 0) + Math.max(0, bersihRp);
    T.total.trip += 1; T.total.bersih += bersihRp; T.total.km += Math.round(j.km);
    sp.totalTrip = (sp.totalTrip || 0) + 1;
    sp.totalBersih = (sp.totalBersih || 0) + bersihRp;
    sp.profitKemarin = bersihRp;
    sp.profitKemarinLokal = bersihLok;
    sp.ruteTerakhir = R.nama(asal) + ' → ' + R.nama(tujuanId) + ' (' + Math.round(j.km) + ' km)';
    sp.kmRuteTerakhir = Math.round(j.km);
    if (j.km > 420) sp.hariTripJauh = nHari;
    sp.tripHariIni = (sp.tripHariIni || 0) + 1;
    sp.statusHariIni = '🚐 ' + sp.tripHariIni + ' trip hari ini · ' + R.nama(asal) + ' → ' + R.nama(tujuanId) + ' (' + Math.round(j.km) + ' km)';
    return {
      km: Math.round(j.km),
      teks: '🚐 Supir ' + sp.nama + ' (' + m.nama + ' · ' + im.namaNegara + ') narik ' + R.nama(asal) + ' → ' + R.nama(tujuanId) + ' (' + Math.round(j.km) + ' km · ' + pnp + ' pnp): +' + fmtLok(setorLok, im) + ' bersih QRIS · Ops/BBM/Tol ' + fmtLok(opsLok, im) + '.'
    };
  }
  /* P678 + P694: Proses real-time supir travel di siang hari (jam 10:00 & 16:00) dengan batas rit realistis sesuai jarak rute! */
  function prosesSupirSiang(S) {
    var T = siapkan(S), kabar = [];
    if (!T.supir || !T.supir.length) return kabar;
    var hariKini = S.hari || 0, jamKini = ((S.menit || 0) % 1440) / 60;
    var slotTarget = jamKini >= 16 ? 2 : (jamKini >= 10 ? 1 : 0);
    if (slotTarget <= 0) return kabar;
    sinkronMobilSupir(S);
    var poolInfS = infoPool(S);
    T.supir.forEach(function (sp) {
      if (!sp || !sp.aktif) { if (sp) sp.statusHariIni = '⏸️ Sedang diliburkan'; return; }
      if (sp.hariJalan !== hariKini) { sp.hariJalan = hariKini; sp.slotJalan = 0; sp.tripHariIni = 0; }
      if ((sp.slotJalan || 0) >= slotTarget) return;
      var puas = kepuasanSupir(S, sp);
      var kmRef = sp.kmRuteTerakhir || 150;
      if (sp.ruteId && sp.ruteId !== 'otomatis') {
        var infSpR = infoNegaraSupir(S, sp);
        var jRef = R.jalur(infSpR.kota, sp.ruteId);
        if (jRef) kmRef = jRef.km;
      }
      var maksTripHari = maksTripSupirPerHari(kmRef, puas, poolInfS.level || 0);
      while ((sp.slotJalan || 0) < slotTarget) {
        sp.slotJalan = (sp.slotJalan || 0) + 1;
        if ((sp.tripHariIni || 0) < maksTripHari) {
          var resT = jalankanSatuTripSupir(S, sp, hariKini);
          if (resT && resT.teks) {
            kabar.push(resT.teks);
            if (resT.km > 180) maksTripHari = 1; /* jika trip pertama >180 km, tidak ada trip ke-2 di hari yang sama */
          }
        }
      }
    });
    return kabar;
  }
  function bayarBebanNegara(S, neg, im, nomLok, ket, nBaru, sp) {
    /* Bayar gaji/servis/ban/pajak supir dalam mata uang negara operasinya: Kas Travel negara -> Bank negara -> QRIS Supir */
    if (nomLok <= 0) return true;
    var pakaiKas = bayarKasTravel(S, nomLok, ket, nBaru, false, neg);
    var sisa = bulatLok(nomLok - pakaiKas, im);
    if (sisa <= 0) return true;
    if (neg === 'id') {
      if (S.bank && (S.bank.saldo || 0) >= sisa) {
        S.bank.saldo -= sisa;
        if (g.KK_UANG && g.KK_UANG.sinkronRekeningIndo) g.KK_UANG.sinkronRekeningIndo(S);
        M().catatBank(S, ket, -sisa, nBaru);
        return true;
      }
    } else if (g.KK_LN && g.KK_LN.bankLnAktif) {
      var bLn = g.KK_LN.bankLnAktif(S, neg);
      if (bLn && (bLn.saldo || 0) + 1e-6 >= sisa) {
        bLn.saldo = Math.max(0, bulatLok(bLn.saldo - sisa, im));
        if (bLn.rekening) bLn.rekening[bLn.id] = bLn.saldo;
        return true;
      }
    }
    if (sp) {
      var sq = saldoQrisSupir(S, sp);
      if (sq + 1e-6 >= sisa) {
        if (neg !== 'id') sp.qrisSaldoLokal = Math.max(0, bulatLok(sq - sisa, im));
        else sp.qrisSaldo = Math.max(0, Math.round(sq - sisa));
        sp.qrisRiwayat = sp.qrisRiwayat || [];
        sp.qrisRiwayat.unshift({ n: nBaru, ket: ket + ' (potong saldo)', jml: -sisa, mata: im.mata, simbol: im.simbol, neg: neg });
        return true;
      }
    }
    return false;
  }
  function gantiHari(S, nLama, nBaru) {
    var T = siapkan(S), kabar = [];
    if (!T.supir || !T.supir.length) return kabar;
    var tB = g.KK_KAL.tgl(nBaru), gantiBulan = tB.d === 1;
    sinkronMobilSupir(S);
    for (var i = T.supir.length - 1; i >= 0; i--) {
      var sp = T.supir[i], puas = kepuasanSupir(S, sp);
      var infSp = infoNegaraSupir(S, sp);
      var neg = infSp.neg, im = infSp.im;
      if (puas < 25 && Math.random() < 0.22) {
        var rRes = cairkanSaldoSupir(S, sp, 'bank');
        kabar.push('⚠️ Supir travel ' + sp.nama + ' mengundurkan diri (resign) karena gaji terlalu kecil (kepuasan ' + puas + '%).' + (rRes ? ' Sisa ' + fmtLok(rRes.jml, rRes.im) + ' masuk ' + rRes.tujuanLabel + '.' : ''));
        T.supir.splice(i, 1);
        continue;
      }
      /* Jika hari kemarin di-skip (tidur/kapal) sebelum prosesSupirSiang sempat berjalan, jalankan trip hari kemarin di sini */
      var sudahJalanKemarin = (sp.hariJalan === nLama && (sp.tripHariIni || 0) > 0);
      if (sp.aktif && !sudahJalanKemarin) {
        var poolInfH = infoPool(S);
        var kmRefH = sp.kmRuteTerakhir || 150;
        if (sp.ruteId && sp.ruteId !== 'otomatis') {
          var jRefH = R.jalur(infSp.kota, sp.ruteId);
          if (jRefH) kmRefH = jRefH.km;
        }
        var targetTrip = maksTripSupirPerHari(kmRefH, puas, poolInfH.level || 0);
        sp.tripHariIni = 0;
        for (var tt = 0; tt < targetTrip; tt++) {
          var rTr = jalankanSatuTripSupir(S, sp, nLama);
          if (rTr && rTr.teks) {
            kabar.push(rTr.teks);
            if (rTr.km > 180) break;
          } else break;
        }
        sp.hariAktif = (sp.hariAktif || 0) + (sp.tripHariIni > 0 ? 1 : 0);
      } else if (sudahJalanKemarin) {
        sp.hariAktif = (sp.hariAktif || 0) + 1;
      }
      /* Reset counter hari baru */
      sp.hariJalan = nBaru; sp.slotJalan = 0; sp.tripHariIni = 0;
      var resM = mobilUntukSupir(S, sp);
      var m = resM ? resM.mobil : null;
      if (sp.aktif && m) {
        var indH = (neg !== 'id' && g.KK_LN && g.KK_LN.indeksHargaNegara) ? g.KK_LN.indeksHargaNegara(S, neg) : 1;
        var rm = N.rawatMobil;
        if ((m.km || 0) - (m.kmServis || 0) >= (rm.servisKm || 25000)) {
          var hSrvLok = rpKeLok(S, Math.round(rm.servis * indH), im);
          if (bayarBebanNegara(S, neg, im, hSrvLok, 'Auto-servis ' + m.nama + ' (Supir ' + sp.nama + ')', nBaru, sp)) {
            m.kmServis = m.km;
            kabar.push('🔧 Supir ' + sp.nama + ' otomatis servis berkala ' + m.nama + ' (' + fmtLok(hSrvLok, im) + ').');
          }
        }
        if ((m.km || 0) - (m.kmBan || 0) >= (rm.banKm || 90000)) {
          var hBanRp = (g.KK_MOBIL && g.KK_MOBIL.hargaBan) ? g.KK_MOBIL.hargaBan(m) : 4200000;
          var hBanLok = rpKeLok(S, Math.round(hBanRp * indH), im);
          if (bayarBebanNegara(S, neg, im, hBanLok, 'Auto ganti 4 ban ' + m.nama + ' (Supir ' + sp.nama + ')', nBaru, sp)) {
            m.kmBan = m.km;
            kabar.push('🛞 Supir ' + sp.nama + ' otomatis mengganti 4 ban ' + m.nama + ' (' + fmtLok(hBanLok, im) + ').');
          }
        }
        if (m.pajakTempo && nBaru >= m.pajakTempo - 7) {
          var pjkM = Math.round(m.harga * rm.pkb / 1000) * 1000 + rm.swdkllj + (m.dendaPajak || 0);
          var pjkLok = rpKeLok(S, pjkM, im);
          if (bayarBebanNegara(S, neg, im, pjkLok, 'Auto pajak tahunan ' + m.nama + ' (Supir ' + sp.nama + ')', nBaru, sp)) {
            m.pajakTempo += 365; m.dendaPajak = 0;
            kabar.push('📄 Supir ' + sp.nama + ' otomatis membayar pajak tahunan ' + m.nama + ' (' + fmtLok(pjkLok, im) + ').');
          }
        }
      }
      /* Gaji mingguan & bulanan dalam mata uang negara operasi supir! */
      var gpLokPay = sp.gajiPokokLokal != null ? sp.gajiPokokLokal : rpKeLok(S, sp.gajiPokok || 0, im);
      if (sp.periode === 'minggu' && (nBaru - (sp.terakhirGaji || sp.hariMasuk || 0)) >= 7) {
        sp.terakhirGaji = nBaru;
        if (bayarBebanNegara(S, neg, im, gpLokPay, 'Gaji mingguan supir ' + sp.nama, nBaru, sp)) {
          kabar.push('💼 Gaji mingguan supir ' + sp.nama + ' (' + fmtLok(gpLokPay, im) + ') dibayar.');
        } else {
          kabar.push('⚠️ Dana ' + im.namaNegara + ' kurang untuk gaji mingguan supir ' + sp.nama + ' (' + fmtLok(gpLokPay, im) + ')!');
        }
      }
      if (gantiBulan) {
        if (sp.periode === 'bulan' && gpLokPay > 0) {
          if (bayarBebanNegara(S, neg, im, gpLokPay, 'Gaji bulanan supir ' + sp.nama, nBaru, sp)) {
            kabar.push('💼 Gaji bulanan supir ' + sp.nama + ' (' + fmtLok(gpLokPay, im) + ') dibayar.');
          } else {
            kabar.push('⚠️ Dana ' + im.namaNegara + ' kurang untuk gaji bulanan supir ' + sp.nama + ' (' + fmtLok(gpLokPay, im) + ')!');
          }
        }
        if (sp.bpjs) {
          var fGajiB = (neg !== 'id' && g.KK_LN && g.KK_LN.faktorGajiNegara) ? g.KK_LN.faktorGajiNegara(S, neg) : 1;
          var bjsLok = rpKeLok(S, Math.round(250000 * fGajiB), im);
          bayarBebanNegara(S, neg, im, bjsLok, 'Asuransi/BPJS Supir ' + sp.nama, nBaru, sp);
        }
      }
    }
    return kabar;
  }
  function kursiDasar(S, unit) {
    var m = unit || (S && S.mobil);
    if (!m || !g.KK_MOBIL || m.bentuk === 'pikap') return 0;
    var kap = g.KK_MOBIL.kapasitasPenumpang(S, m);
    /* P669 + P699: Kapasitas kursi realistis 100%:
       - Supercar/Roadster 2-seater asli (Aventador, Huracan, Ferrari F8, McLaren 720S, dll.): 1 kursi PNP (Private VVIP)!
       - Coupe 2+2 / Limousine 4-seater (Phantom VIII, Bentley Continental, Portofino, 911, Taycan): 3 kursi PNP!
       - MPV/SUV 3 baris sejati (kap >= 7: Alphard, Innova, Avanza, Xpander, Fortuner, dll.): 1 depan + 3 tengah + 3 belakang = 7 kursi PNP!
       - Sedan/Hatchback/SUV 2 baris (kap 5–6: Urus, Cullinan, HR-V, Yaris, Civic, Lexus LM 5-seat): 1 depan + 3 belakang = 4 kursi PNP!
       - Minibus/HiAce (kap >= 10): sesuai kapasitas tinggi. */
    var idL = String(m.id || '').toLowerCase();
    if (m.bentuk === 'minibus' || kap >= 10) return Math.max(0, kap - 1);
    if (kap <= 2) return 1;
    if (kap === 3) return 2;
    if (kap === 4) return 3;
    var tigaBaris = kap >= 7 && (m.bentuk === 'mpv' || m.bentuk === 'van' || m.bentuk === 'suv' || /alphard|vellfire|staria|innova|zenix|avanza|veloz|xpander|ertiga|xl7|brv|rush|terios|calya|sigra|stargazer|fortuner|pajerosport|palisade|landcruiser/.test(idL));
    if (tigaBaris) return Math.max(7, kap - 1);
    return Math.max(4, kap - 1);
  }
  function barisTigaKursi(S, unit) {
    var d = kursiDasar(S, unit);
    if (d >= 10) return 3;
    if (d >= 7) return 2; /* baris tengah (3) + baris belakang (3) -> maks +2 ekstra sepaket (total 8-9 pnp) */
    if (d >= 4) return 1; /* 1 baris belakang (3) -> maks +1 ekstra sepaket (total 5 pnp) */
    return 0;
  }
  function maksEkstraSepaket(S, unit) {
    return barisTigaKursi(S, unit);
  }
  function ekstraSepaketAktif(S) {
    var T = siapkan(S);
    if (!Array.isArray(T.antri)) return 0;
    var grup = {};
    T.antri.forEach(function (p) { if (p && p.sepaketId) grup[p.sepaketId] = true; });
    return Math.min(maksEkstraSepaket(S), Object.keys(grup).length);
  }
  function daftarKeluargaIkut(S) {
    var T = siapkan(S), asal = T.di || S.kota, DIRI = g.KK_DIRI;
    if (!S || !Array.isArray(S.keluarga)) return [];
    var out = [];
    S.keluarga.forEach(function (k) {
      if (!k || k.meninggal || k.phLuar) return;
      var kLok = (DIRI && DIRI.kotaKeluarga) ? DIRI.kotaKeluarga(S, k) : (k.kabId || S.kota);
      if (kLok !== asal) return;
      var isPas = !!(DIRI && DIRI.adalahPasangan && DIRI.adalahPasangan(k));
      var usia = typeof k.usia === 'number' ? k.usia : (isPas ? 24 : (k.peran === 'anak' ? 5 : 22));
      out.push({
        id: k.id,
        nama: k.nama,
        peran: k.peran || (isPas ? 'istri' : 'keluarga'),
        usia: usia,
        adalahPasangan: isPas,
        bisaNyetir: !isPas && usia >= 18 /* P600: Istri/pasangan tidak menggantikan menyetir */
      });
    });
    return out;
  }
  function daftarCalonSupirGanti(S) {
    var out = [];
    SUPIR_PENGGANTI_NPC.forEach(function (n) {
      out.push({ kode: 'npc:' + n.id, tipe: 'npc', id: n.id, nama: n.nama, upah: upahSupirGantiEfektif(S, n.upah), ket: n.ket });
    });
    daftarKeluargaIkut(S).forEach(function (k) {
      if (!k.bisaNyetir) return;
      out.push({ kode: 'kel:' + k.id, tipe: 'kel', id: k.id, nama: k.nama, peran: k.peran, upah: 0, ket: 'Keluarga (' + k.peran + ', ' + k.usia + ' thn) · gratis & siap gantian kemudi' });
    });
    return out;
  }
  /* P565: syarat minimal penumpang Pool — dipakai tombol Berangkat & pesan alasan agar sama persis */
  function minPnpBelumTerpenuhi(S) {
    var T = siapkan(S);
    var min = (T.pool && T.pool.minPnp) ? T.pool.minPnp : 0;
    var pa = pendampingAktif(S);
    if (min > 0 && T.antri.length < min && !(pa && pa.jumlah > 0)) return { min: min, sekarang: T.antri.length };
    return null;
  }

  function pendampingAktif(S) {
    var T = siapkan(S);
    if (T.trip && T.status !== 'tunggu') {
      var listTr = [];
      (T.trip.pendampingKeluarga || []).forEach(function (k) { listTr.push(k); });
      if (T.trip.supirGanti && T.trip.supirGanti.tipe === 'npc') listTr.push({ tipe: 'supir_npc', id: T.trip.supirGanti.id, nama: T.trip.supirGanti.nama });
      return {
        jumlah: typeof T.trip.pendampingAktifJml === 'number' ? T.trip.pendampingAktifJml : listTr.length,
        daftar: listTr,
        supirGanti: T.trip.supirGanti || null,
        pasangan: T.trip.penumpangPasangan || null
      };
    }
    var kelAda = daftarKeluargaIkut(S);
    var mapKel = {};
    kelAda.forEach(function (k) { mapKel[k.id] = k; });
    var seen = {}, daftar = [], pasObj = null;
    if (T.bawaIstri) {
      var pas0 = kelAda.filter(function (k) { return k.adalahPasangan; })[0];
      if (pas0) {
        pasObj = pas0;
        seen[pas0.id] = true;
        daftar.push({ tipe: 'pasangan', id: pas0.id, nama: pas0.nama, peran: pas0.peran });
      }
    }
    (T.pendampingIds || []).forEach(function (kid) {
      var k = mapKel[kid];
      if (!k || seen[k.id]) return;
      if (k.adalahPasangan) {
        if (!pasObj) pasObj = k;
        seen[k.id] = true;
        daftar.push({ tipe: 'pasangan', id: k.id, nama: k.nama, peran: k.peran });
        return;
      }
      seen[k.id] = true;
      daftar.push({ tipe: 'keluarga', id: k.id, nama: k.nama, peran: k.peran });
    });
    var sgValid = null;
    if (T.supirGanti) {
      if (T.supirGanti.tipe === 'npc') {
        var npc = SUPIR_PENGGANTI_NPC.filter(function (x) { return x.id === T.supirGanti.id; })[0];
        if (npc) {
          var upahNpc = upahSupirGantiEfektif(S, npc.upah);
          sgValid = { tipe: 'npc', id: npc.id, nama: npc.nama, upah: upahNpc };
          daftar.push({ tipe: 'supir_npc', id: npc.id, nama: npc.nama, upah: upahNpc });
        }
      } else if (T.supirGanti.tipe === 'kel') {
        var ks = mapKel[T.supirGanti.id];
        if (ks && ks.bisaNyetir) {
          sgValid = { tipe: 'kel', id: ks.id, nama: ks.nama, peran: ks.peran, upah: 0 };
          if (!seen[ks.id]) {
            seen[ks.id] = true;
            daftar.push({ tipe: 'supir_kel', id: ks.id, nama: ks.nama, peran: ks.peran });
          }
        }
      }
    }
    return { jumlah: daftar.length, daftar: daftar, supirGanti: sgValid, pasangan: pasObj };
  }
  function kursi(S, unit) {
    if (unit) return kursiDasar(S, unit); /* armada supir karyawan tidak dikurangi pendamping pribadi pemain */
    var dasar = kursiDasar(S);
    if (dasar <= 0) return 0;
    var pa = pendampingAktif(S);
    return Math.max(0, dasar - (pa ? pa.jumlah : 0));
  }
  function sinkronAntriKursi(S) {
    var T = siapkan(S), maks = kursi(S) + ekstraSepaketAktif(S);
    if (T.antri && T.antri.length > maks) T.antri.length = maks;
  }
  function togglePendamping(S, kelId) {
    var T = siapkan(S);
    if (T.status !== 'tunggu') return 'Tidak bisa mengubah pendamping saat perjalanan sedang berlangsung.';
    var kelAda = daftarKeluargaIkut(S);
    var target = kelAda.filter(function (k) { return k.id === kelId; })[0];
    if (!target) return 'Anggota keluarga tidak berada di kota ini.';
    var pa = pendampingAktif(S), dasar = kursiDasar(S);
    if (target.adalahPasangan) {
      if (T.bawaIstri) {
        T.bawaIstri = false;
        T.pendampingIds = (T.pendampingIds || []).filter(function (id) { return id !== kelId; });
        return { ok: true, teks: target.nama + ' tidak ikut perjalanan kali ini.' };
      }
      if (pa.jumlah >= dasar) return 'Kursi mobil sudah penuh (' + dasar + ' kursi penumpang). Lepas pendamping lain dulu.';
      T.bawaIstri = true;
      sinkronAntriKursi(S);
      return { ok: true, teks: '💑 ' + target.nama + ' ikut travel (slot PNP tersisa ' + kursi(S) + '/' + dasar + ').' };
    }
    var idx = (T.pendampingIds || []).indexOf(kelId);
    if (idx >= 0) {
      T.pendampingIds.splice(idx, 1);
      if (T.supirGanti && T.supirGanti.tipe === 'kel' && T.supirGanti.id === kelId) T.supirGanti = null;
      return { ok: true, teks: target.nama + ' dilepas dari daftar ikut.' };
    }
    var sudahJadiSupir = !!(T.supirGanti && T.supirGanti.tipe === 'kel' && T.supirGanti.id === kelId);
    if (!sudahJadiSupir && pa.jumlah >= dasar) return 'Kursi mobil sudah penuh (' + dasar + ' kursi penumpang). Lepas pendamping lain dulu.';
    T.pendampingIds.push(kelId);
    sinkronAntriKursi(S);
    return { ok: true, teks: '👨‍👩‍👧 ' + target.nama + ' ikut travel (slot PNP tersisa ' + kursi(S) + '/' + dasar + ').' };
  }
  function pilihSupirGanti(S, kode) {
    var T = siapkan(S);
    if (T.status !== 'tunggu') return 'Tidak bisa mengganti supir cadangan saat perjalanan sedang berlangsung.';
    if (!kode || kode === 'none') {
      T.supirGanti = null;
      return { ok: true, teks: 'Supir pengganti dilepas.' };
    }
    var dasar = kursiDasar(S);
    var parts = String(kode).split(':'), tipe = parts[0], id = parts.slice(1).join(':');
    if (tipe === 'npc') {
      var npc = SUPIR_PENGGANTI_NPC.filter(function (x) { return x.id === id; })[0];
      if (!npc) return 'Supir pengganti tidak ditemukan.';
      var lama = T.supirGanti;
      T.supirGanti = null;
      var paTanpa = pendampingAktif(S);
      if (paTanpa.jumlah >= dasar) { T.supirGanti = lama; return 'Kursi mobil sudah penuh (' + dasar + ' kursi penumpang). Kurangi pendamping dulu.'; }
      var upahNpcP = upahSupirGantiEfektif(S, npc.upah);
      T.supirGanti = { tipe: 'npc', id: npc.id, nama: npc.nama, upah: upahNpcP };
      sinkronAntriKursi(S);
      return { ok: true, teks: '🛞 ' + npc.nama + ' dipilih sebagai supir pengganti (upah ' + fmtUang(S, upahNpcP) + ', slot PNP sisa ' + kursi(S) + '/' + dasar + ').' };
    }
    if (tipe === 'kel') {
      var klRaw = (S.keluarga || []).filter(function (k) { return k && k.id === id; })[0];
      if (!klRaw) return 'Anggota keluarga tidak ditemukan.';
      if (g.KK_DIRI && g.KK_DIRI.adalahPasangan && g.KK_DIRI.adalahPasangan(klRaw)) {
        return 'Pasangan/istri tidak menggantikan menyetir. Pilih anggota keluarga dewasa lain atau sewa supir pengganti NPC.';
      }
      var kelAda = daftarKeluargaIkut(S);
      var k = kelAda.filter(function (x) { return x.id === id; })[0];
      if (!k) return 'Anggota keluarga tersebut tidak sedang di kota ini.';
      if (!k.bisaNyetir) return k.nama + ' belum cukup umur (minimal 18 tahun) untuk menjadi supir pengganti.';
      var lamaK = T.supirGanti;
      T.supirGanti = null;
      var paTanpaK = pendampingAktif(S);
      var sudahIkut = paTanpaK.daftar.some(function (x) { return x.id === k.id; });
      if (!sudahIkut && paTanpaK.jumlah >= dasar) { T.supirGanti = lamaK; return 'Kursi mobil sudah penuh (' + dasar + ' kursi penumpang). Kurangi pendamping dulu.'; }
      T.supirGanti = { tipe: 'kel', id: k.id, nama: k.nama, peran: k.peran, upah: 0 };
      sinkronAntriKursi(S);
      return { ok: true, teks: '🛞 ' + k.nama + ' siap menjadi supir pengganti (slot PNP sisa ' + kursi(S) + '/' + dasar + ').' };
    }
    return 'Pilihan supir pengganti tidak valid.';
  }
  function gantiSupirJalan(S) {
    var T = siapkan(S), tr = T.trip, d = S.diri;
    if (!tr || T.status !== 'jalan') return 'Hanya bisa berganti kemudi saat mobil sedang di jalan.';
    if (!tr.supirGanti) return 'Kamu tidak membawa supir pengganti pada perjalanan ini.';
    if (tr.sedangDiganti) {
      if ((d.stamina || 0) < 20) return 'Stamina kamu masih terlalu rendah (' + Math.round(d.stamina || 0) + '%). Biarkan ' + tr.supirGanti.nama + ' menyetir sebentar lagi.';
      tr.sedangDiganti = false;
      tr.menitNyetirTerus = 0;
      tr.wajibHenti = false;
      return { ok: true, teks: '🛞 Kamu kembali mengambil alih kemudi dari ' + tr.supirGanti.nama + '.' };
    }
    tr.sedangDiganti = true;
    tr.menitSupirGanti = 0;
    tr.wajibHenti = false;
    return { ok: true, teks: '🔄 ' + tr.supirGanti.nama + ' mengambil alih kemudi! Kamu bisa beristirahat sambil mobil tetap melaju.' };
  }

  /* ---------- P601 + P603: Kontrol Kabin Mobil — AC/Heater (16-30°C), Suhu Kabin, Sirkulasi Udara, 4 Jendela 0-100%, Hujan >10%, Bahaya Musim Dingin ---------- */
  var POSISI_JENDELA = ['fl', 'fr', 'rl', 'rr'];
  function unitMobilAktifKabin(S) {
    if (!S) return null;
    if (S.armadaMobil && S.armadaMobil[S.mobilAktif || 0]) return S.armadaMobil[S.mobilAktif || 0];
    return S.mobil || null;
  }
  function simpanSetelanMobil(S, k) {
    var u = unitMobilAktifKabin(S);
    var st = { modeAc: k.modeAc, kipasOn: !!k.kipasOn, targetAc: k.targetAc, targetHeater: k.targetHeater };
    if (u) u.setelanKabin = { modeAc: st.modeAc, kipasOn: st.kipasOn, targetAc: st.targetAc, targetHeater: st.targetHeater };
    if (S && S.mobil && S.mobil !== u) S.mobil.setelanKabin = { modeAc: st.modeAc, kipasOn: st.kipasOn, targetAc: st.targetAc, targetHeater: st.targetHeater };
  }
  function hitungOrangKabin(S) {
    var n = 1; /* pengemudi */
    var T = S && S.travel;
    if (T && Array.isArray(T.antri)) n += T.antri.length;
    try {
      var pa = pendampingAktif(S);
      if (pa && pa.jumlah > 0) n += pa.jumlah;
    } catch (e) {}
    return Math.max(1, n);
  }
  function siapkanKabin(S) {
    if (!S.kabinMobil) {
      S.kabinMobil = {
        acOn: true,
        modeAc: 'ac', /* 'ac' (16-25°C) | 'heater' (22-33°C) | 'off' */
        kipasOn: false, /* Fan bisa hidup di mode AC, Heater (untuk penyebaran), maupun saat AC/Heater Off */
        targetAc: 22,
        targetHeater: 26,
        acTarget: 22,
        jendela: { fl: 100, fr: 100, rl: 100, rr: 100 }, /* 100 = tertutup rapat, 0 = terbuka penuh */
        suhu: 23.0,
        udara: 100,
        basah: 0, /* 0-100% tingkat kebasahan kabin saat buka kaca >10% di hujan deras */
        menitDinginBuka: 0,
        peringatanTerakhir: 0
      };
    }
    var k = S.kabinMobil;
    var u = unitMobilAktifKabin(S);
    /* P627: Kunci setelan AC/Heater/Fan per unit mobil — tidak pernah ke-reset walau mobil lama tidak dipakai */
    if (u && u.setelanKabin) {
      var su = u.setelanKabin;
      if (['ac', 'heater', 'fan', 'off'].indexOf(su.modeAc) >= 0) k.modeAc = su.modeAc;
      if (typeof su.kipasOn === 'boolean') k.kipasOn = su.kipasOn;
      if (typeof su.targetAc === 'number' && !isNaN(su.targetAc)) k.targetAc = Math.max(16, Math.min(25, Math.round(su.targetAc)));
      if (typeof su.targetHeater === 'number' && !isNaN(su.targetHeater)) k.targetHeater = Math.max(22, Math.min(33, Math.round(su.targetHeater)));
    }
    if (k.modeAc === 'fan') { k.modeAc = 'off'; k.kipasOn = true; }
    if (!k.modeAc || ['ac', 'heater', 'off'].indexOf(k.modeAc) < 0) k.modeAc = (k.acOn === false) ? 'off' : 'ac';
    if (typeof k.kipasOn !== 'boolean') k.kipasOn = false;
    if (typeof k.targetAc !== 'number' || isNaN(k.targetAc)) k.targetAc = (k.modeAc === 'ac' && typeof k.acTarget === 'number') ? k.acTarget : 22;
    if (typeof k.targetHeater !== 'number' || isNaN(k.targetHeater)) k.targetHeater = (k.modeAc === 'heater' && typeof k.acTarget === 'number') ? k.acTarget : 26;
    k.targetAc = Math.max(16, Math.min(25, Math.round(k.targetAc)));
    k.targetHeater = Math.max(22, Math.min(33, Math.round(k.targetHeater)));
    k.acOn = k.modeAc !== 'off';
    k.acTarget = k.modeAc === 'heater' ? k.targetHeater : k.targetAc;
    if (u && !u.setelanKabin) simpanSetelanMobil(S, k);
    if (!k.jendela) k.jendela = { fl: 100, fr: 100, rl: 100, rr: 100 };
    POSISI_JENDELA.forEach(function (p) {
      if (typeof k.jendela[p] !== 'number' || isNaN(k.jendela[p])) k.jendela[p] = 100;
      k.jendela[p] = Math.max(0, Math.min(100, Math.round(k.jendela[p])));
    });
    if (typeof k.suhu !== 'number' || isNaN(k.suhu)) k.suhu = 23.0;
    if (typeof k.udara !== 'number' || isNaN(k.udara)) k.udara = 100;
    if (typeof k.basah !== 'number' || isNaN(k.basah)) k.basah = 0;
    if (typeof k.menitDinginBuka !== 'number' || isNaN(k.menitDinginBuka)) k.menitDinginBuka = 0;
    if (typeof k.peringatanTerakhir !== 'number' || isNaN(k.peringatanTerakhir)) k.peringatanTerakhir = 0;
    return k;
  }
  var _sedangCekCuacaKabin = false;
  function cuacaLuarKabin(S) {
    if (_sedangCekCuacaKabin) return { suhuLuar: 29, salju: false, badaiEs: false, badaiSalju: false, musimDingin: false, hujan: false, hujanLevel: 0, musim: '', label: 'Cerah' };
    _sedangCekCuacaKabin = true;
    var sw;
    try { sw = (g.KK_DUNIA && g.KK_DUNIA.suhuSekarang) ? g.KK_DUNIA.suhuSekarang(S) : { c: 29, musim: 'Musim kemarau', salju: false, ket: 'Cerah' }; }
    finally { _sedangCekCuacaKabin = false; }
    var suhuLuar = typeof sw.c === 'number' ? sw.c : 29;
    var salju = !!sw.salju;
    var badaiEs = !!(sw.badaiEs || suhuLuar <= -6);
    var badaiSalju = !!(sw.badaiSalju || (salju && suhuLuar <= -2));
    var musimDingin = !!(sw.musim === 'Musim dingin' || salju || badaiEs || badaiSalju || suhuLuar <= 6);
    var infoCw = (!sw.luar && g.KK_DUNIA && g.KK_DUNIA.infoCuacaSekarang) ? g.KK_DUNIA.infoCuacaSekarang(S) : (sw.cuaca || null);
    var hujanLuar = !sw.luar && !!(g.KK_DUNIA && g.KK_DUNIA.hujanSekarang && g.KK_DUNIA.hujanSekarang(S));
    var hujanLevel = (infoCw && typeof infoCw.hujan === 'number') ? infoCw.hujan : (hujanLuar ? 1 : 0);
    if (sw.luar) { hujanLuar = false; hujanLevel = 0; }
    if (hujanLevel > 0) hujanLuar = true;
    var label = badaiEs ? 'Badai Es 🧊' : badaiSalju ? 'Badai Salju 🌨️' : salju ? 'Salju ❄️' : musimDingin ? 'Musim Dingin ❄️' : hujanLevel >= 2 ? 'Hujan Deras ⛈️' : hujanLuar ? 'Hujan 🌧️' : (sw.ket || 'Cerah');
    return { suhuLuar: suhuLuar, salju: salju, badaiEs: badaiEs, badaiSalju: badaiSalju, musimDingin: musimDingin, hujan: hujanLuar, hujanLevel: hujanLevel, musim: sw.musim || '', label: label };
  }
  function faktorBbmKabin(S, kmh) {
    var k = siapkanKabin(S), j = k.jendela;
    var bukaRata = ((100 - j.fl) + (100 - j.fr) + (100 - j.rl) + (100 - j.rr)) / 400;
    var bebanFan = k.kipasOn ? 0.015 : 0;
    if (k.modeAc === 'off') {
      /* AC & Heater mati = hemat 10% BBM; jika Fan nyala hanya +1.5% untuk motor kipas */
      return Math.round((0.90 + (k.kipasOn ? 0.02 : 0) + ((kmh || 0) > 60 ? bukaRata * 0.04 : 0)) * 1000) / 1000;
    }
    var cBbm = cuacaLuarKabin(S);
    var suhuLuar = (cBbm && typeof cBbm.suhuLuar === 'number') ? cBbm.suhuLuar : 28;
    var lvAcU = (S && S.mobil && S.mobil.upg && S.mobil.upg.ac) || 0;
    var modAcVk = !!(S && S.mobil && S.mobil.modif && S.mobil.modif.kaca_film_vkool);
    var fHematAc = Math.max(0.28, (1 - lvAcU * 0.12) * (modAcVk ? 0.82 : 1));
    if (k.modeAc === 'heater') {
      /* P627 + P674: Heater 22-33°C — upgrade AC & Insulasi meringankan beban kompresor/heater */
      var bebanHeat = (Math.max(0, k.targetHeater - 22) * 0.011 + Math.max(0, k.targetHeater - suhuLuar) * 0.002) * fHematAc;
      return Math.round((0.96 + bebanHeat + bebanFan + bukaRata * 0.05) * 1000) / 1000;
    }
    /* P627 + P674: AC dingin 16-25°C — upgrade AC & Insulasi meringankan beban kompresor */
    var bebanAc = (Math.max(0, 25 - k.targetAc) * 0.013 + Math.max(0, suhuLuar - k.targetAc) * 0.003) * fHematAc;
    return Math.round((1.00 + bebanAc + bebanFan + bukaRata * 0.08) * 1000) / 1000;
  }
  function infoKabin(S) {
    var k = siapkanKabin(S), j = k.jendela, c = cuacaLuarKabin(S);
    var tertutupJml = 0;
    POSISI_JENDELA.forEach(function (p) { if (j[p] >= 98) tertutupJml++; });
    var bukaRata = ((100 - j.fl) + (100 - j.fr) + (100 - j.rl) + (100 - j.rr)) / 400;
    var bukaMaksPct = Math.max(100 - j.fl, 100 - j.fr, 100 - j.rl, 100 - j.rr);
    var adaBuka = bukaMaksPct >= 5;
    var T = S && S.travel;
    var pnpMin = 100, pnpTerancam = null;
    if (T && Array.isArray(T.antri) && T.antri.length) {
      T.antri.forEach(function (p) {
        var hp = typeof p.kesehatan === 'number' ? p.kesehatan : 100;
        if (hp < pnpMin) { pnpMin = hp; pnpTerancam = p.nama; }
      });
    }
    var bahayaDingin = !!((c.musimDingin && adaBuka && k.menitDinginBuka > 2) || (!adaBuka && k.suhu <= 5));
    var bahayaSesak = k.udara <= 0;
    var orgKabin = hitungOrangKabin(S);
    return {
      acOn: k.modeAc !== 'off',
      modeAc: k.modeAc,
      kipasOn: !!k.kipasOn,
      targetAc: k.targetAc,
      targetHeater: k.targetHeater,
      acTarget: k.modeAc === 'heater' ? k.targetHeater : k.targetAc,
      orangDiKabin: orgKabin,
      suhu: Math.round(k.suhu * 10) / 10,
      suhuLuar: c.suhuLuar,
      udara: Math.round(k.udara),
      basah: Math.round(k.basah || 0),
      jendela: { fl: j.fl, fr: j.fr, rl: j.rl, rr: j.rr },
      tertutupJml: tertutupJml,
      bukaRata: bukaRata,
      bukaMaksPct: bukaMaksPct,
      adaBuka: adaBuka,
      menitDinginBuka: Math.round(k.menitDinginBuka * 10) / 10,
      faktorBbm: faktorBbmKabin(S, 70),
      cuaca: c,
      bahayaDingin: bahayaDingin,
      bahayaSesak: bahayaSesak,
      pengap: k.modeAc === 'off' && k.udara < 35,
      panas: k.suhu >= 32,
      pnpKesehatanMin: Math.round(pnpMin),
      pnpTerancam: pnpTerancam
    };
  }
  function toggleKipasKabin(S) {
    var k = siapkanKabin(S);
    k.kipasOn = !k.kipasOn;
    simpanSetelanMobil(S, k);
    return {
      ok: true,
      modeAc: k.modeAc,
      kipasOn: k.kipasOn,
      teks: k.kipasOn
        ? (k.modeAc === 'off'
          ? '🌀 Kipas / Fan NYALA (sirkulasi 30% lebih awet, hemat BBM).'
          : ('🌀 Kipas / Fan NYALA bersama ' + (k.modeAc === 'heater' ? 'Heater' : 'AC') + ' — penyebaran suhu lebih cepat & merata!'))
        : '🌀 Kipas / Fan dimatikan.'
    };
  }
  function setModeAcKabin(S, mode) {
    var k = siapkanKabin(S);
    if (mode === 'fan') return toggleKipasKabin(S);
    if (['ac', 'heater', 'off'].indexOf(mode) < 0) return 'Mode AC/Heater tidak valid.';
    k.modeAc = mode;
    k.acOn = mode !== 'off';
    k.acTarget = mode === 'heater' ? k.targetHeater : k.targetAc;
    simpanSetelanMobil(S, k);
    return {
      ok: true,
      modeAc: k.modeAc,
      kipasOn: !!k.kipasOn,
      acOn: k.acOn,
      acTarget: k.acTarget,
      teks: mode === 'ac'
        ? ('❄️ AC Dingin NYALA (terkunci di ' + k.targetAc + '°C' + (k.kipasOn ? ' + 🌀 Fan penyebaran' : '') + ').')
        : mode === 'heater'
          ? ('🔥 Heater / Pemanas NYALA (terkunci di ' + k.targetHeater + '°C' + (k.kipasOn ? ' + 🌀 Fan penyebaran' : '') + ').')
          : (k.kipasOn ? '🌿 AC & Heater MATI — 🌀 Fan tetap nyala.' : '🌿 AC & Heater MATI — konsumsi BBM hemat 10%.')
    };
  }
  function ubahSuhuAcKabin(S, delta) {
    var k = siapkanKabin(S);
    var d = Math.round(+delta || 0);
    if (k.modeAc === 'off' || k.modeAc === 'fan') {
      k.modeAc = d > 0 ? 'heater' : 'ac';
      k.acOn = true;
    }
    if (k.modeAc === 'heater') {
      k.targetHeater = Math.max(22, Math.min(33, k.targetHeater + d));
      k.acTarget = k.targetHeater;
    } else {
      k.targetAc = Math.max(16, Math.min(25, k.targetAc + d));
      k.acTarget = k.targetAc;
    }
    simpanSetelanMobil(S, k);
    return { ok: true, modeAc: k.modeAc, acTarget: k.acTarget, targetAc: k.targetAc, targetHeater: k.targetHeater };
  }
  function toggleAcKabin(S) {
    var k = siapkanKabin(S);
    return setModeAcKabin(S, k.modeAc === 'off' ? 'ac' : 'off');
  }
  function aturJendela(S, posisi, persen) {
    var k = siapkanKabin(S);
    var v = Math.max(0, Math.min(100, Math.round(+persen || 0)));
    if (posisi === 'semua') {
      POSISI_JENDELA.forEach(function (p) { k.jendela[p] = v; });
      if (v >= 95) k.menitDinginBuka = 0;
      return { ok: true, persen: v, teks: v >= 98 ? '🔒 Semua 4 jendela mobil ditutup rapat (100%).' : '🪟 Semua 4 jendela diatur ke ' + v + '% tertutup.' };
    }
    if (POSISI_JENDELA.indexOf(posisi) < 0) return 'Posisi jendela tidak valid.';
    k.jendela[posisi] = v;
    var semuaTutup = POSISI_JENDELA.every(function (p) { return k.jendela[p] >= 95; });
    if (semuaTutup) k.menitDinginBuka = 0;
    return { ok: true, posisi: posisi, persen: v };
  }
  function geserJendela(S, posisi, delta) {
    var k = siapkanKabin(S);
    if (posisi === 'semua') {
      var ref = Math.max(0, Math.min(100, Math.round(k.jendela.fl + (+delta || 0))));
      POSISI_JENDELA.forEach(function (p) { k.jendela[p] = ref; });
      if (ref >= 95) k.menitDinginBuka = 0;
      return ref;
    }
    if (POSISI_JENDELA.indexOf(posisi) < 0) return null;
    var baru = Math.max(0, Math.min(100, Math.round(k.jendela[posisi] + (+delta || 0))));
    k.jendela[posisi] = baru;
    var semuaTutup = POSISI_JENDELA.every(function (p) { return k.jendela[p] >= 95; });
    if (semuaTutup) k.menitDinginBuka = 0;
    return baru;
  }
  function langkahKabin(S, dMenit, vKmh) {
    var T = S && S.travel, tr = T && T.trip, d = S && S.diri;
    var k = siapkanKabin(S), j = k.jendela, c = cuacaLuarKabin(S);
    var kabar = [], fatal = false;
    var bukaRata = ((100 - j.fl) + (100 - j.fr) + (100 - j.rl) + (100 - j.rr)) / 400;
    var bukaMaksPct = Math.max(100 - j.fl, 100 - j.fr, 100 - j.rl, 100 - j.rr);
    var adaBuka = bukaMaksPct >= 5;
    var w = waktu(S);
    var nOrg = hitungOrangKabin(S);

    /* 1. Sirkulasi udara kabin (0-100%) — AC/Heater menjaga udara tetap segar; Fan menurunkan sirkulasi 30% lebih pelan dari OFF */
    var udaraSebelum = k.udara;
    if (k.modeAc === 'ac' || k.modeAc === 'heater') {
      k.udara = Math.min(100, k.udara + dMenit * 1.5);
      if (adaBuka && c.musimDingin) k.menitDinginBuka += dMenit;
      else if (!adaBuka) k.menitDinginBuka = Math.max(0, k.menitDinginBuka - dMenit * 2);
    } else if (adaBuka) {
      k.udara = Math.min(100, k.udara + dMenit * (28 + bukaRata * 45));
      if (udaraSebelum < 65 && k.udara >= 90 && c.suhuLuar > 8 && !c.hujan) {
        if (d) d.stamina = Math.min(KK_STAMINA_MAKS(S), (d.stamina || 0) + 3);
        kabar.push('🌬️ Sirkulasi udara kabin kembali segar! Rasa pengap & kantuk berkurang.');
      }
      if (c.musimDingin) k.menitDinginBuka += dMenit;
    } else {
      k.menitDinginBuka = Math.max(0, k.menitDinginBuka - dMenit * 2);
      /* P611 & P627: OFF = 6 jam (360 mnt) 100 -> 0; FAN = 30% lebih pelan (0.70x) */
      var faktorFan = k.kipasOn ? 0.70 : 1.0;
      /* Makin ramai penumpang, konsumsi oksigen sedikit lebih terasa (+4% per orang ekstra) */
      var faktorOrgUdara = 1 + Math.max(0, nOrg - 1) * 0.04;
      k.udara = Math.max(0, k.udara - dMenit * (100 / 360) * faktorFan * faktorOrgUdara);
      if (k.udara <= 0) {
        if (d) {
          d.stamina = Math.max(0, (d.stamina || 0) - dMenit * 0.25);
          if (typeof d.kesehatan === 'number') d.kesehatan = Math.max(0, d.kesehatan - dMenit * (25 / 60));
        }
        if (tr && T.antri && T.antri.length) tr.penalti += 0.015 * dMenit;
        if (w >= (k.peringatanTerakhir || 0)) {
          k.peringatanTerakhir = w + 20;
          kabar.push('🫁 BAHAYA KEHABISAN OKSIGEN! Sirkulasi udara kabin 0% — kesehatan turun 25%/jam! Segera buka kaca atau nyalakan AC/Heater!');
        }
      } else if (k.udara < 30) {
        if (d) d.stamina = Math.max(1, (d.stamina || 0) - dMenit * (k.kipasOn ? 0.05 : 0.08));
        if (tr && T.antri && T.antri.length) tr.penalti += (k.kipasOn ? 0.0025 : 0.004) * dMenit;
        if (w >= (k.peringatanTerakhir || 0)) {
          k.peringatanTerakhir = w + 50;
          kabar.push('😮‍💨 Udara kabin mulai pengap (' + Math.round(k.udara) + '%)! Nyalakan AC/Heater atau buka kaca sebentar.');
        }
      }
    }

    /* 2. Suhu dalam kabin (°C) — Fisika realistis: efisiensi AC/Heater terhadap suhu luar + panas tubuh penumpang (1..7+ org) */
    var jamHari = ((S.menit || 480) % 1440) / 60;
    var panasTubuh = (1 - bukaRata * 0.85) * (0.45 + Math.max(0, nOrg - 1) * 0.55); /* 1 org +0.45°C, 7 org +3.75°C */
    var targetSuhu;
    if (k.modeAc === 'heater') {
      var bocorH = Math.min(0.88, bukaRata * 0.92 + (adaBuka ? 0.12 : 0));
      /* Di suhu luar ekstrem dingin (mis. -4°C), heater maks 33°C realistis mencapai ~22–28°C; Fan membantu penyebaran hangat */
      var rugiDingin = Math.max(0, (12 - c.suhuLuar) * (k.kipasOn ? 0.28 : 0.34));
      var baseH = Math.max(c.suhuLuar, k.targetHeater - rugiDingin + Math.min(2.0, Math.max(0, nOrg - 1) * 0.22));
      targetSuhu = baseH * (1 - bocorH) + c.suhuLuar * bocorH;
    } else if (k.modeAc === 'ac') {
      var bocorA = Math.min(0.88, bukaRata * 0.92 + (adaBuka ? 0.12 : 0));
      /* Di suhu luar panas (mis. 33°C), AC 16°C realistis mencapai ~17.5–18.5°C; Fan membantu penyebaran dingin */
      var selisihPanas = Math.max(0, c.suhuLuar - k.targetAc);
      var bebanPanasAc = selisihPanas * (k.kipasOn ? 0.065 : 0.085) + Math.max(0, nOrg - 1) * 0.14;
      var baseA = c.suhuLuar < k.targetAc
        ? Math.min(k.targetAc, c.suhuLuar + 2.5 + panasTubuh * 0.45)
        : Math.min(c.suhuLuar, k.targetAc + bebanPanasAc);
      targetSuhu = baseA * (1 - bocorA) + c.suhuLuar * bocorA;
    } else if (k.kipasOn) {
      /* Mode kipas saja (AC/Heater OFF, Fan ON): mengaduk udara kabin, sedikit meredam panas matahari */
      var efekKacaFan = (!adaBuka && c.suhuLuar >= 22) ? ((jamHari >= 9 && jamHari <= 16) ? 3.5 : 1.5) : 0;
      var tambahTubuhFan = (!adaBuka && c.suhuLuar < 18) ? Math.min(6.5, panasTubuh * 1.15) : panasTubuh * 0.78;
      targetSuhu = c.suhuLuar + efekKacaFan + tambahTubuhFan + (adaBuka ? (1 - bukaRata) * 0.6 : 0);
      if (tr && T.antri && T.antri.length && (c.suhuLuar >= 31 || c.suhuLuar <= 6)) {
        tr.penalti += 0.002 * dMenit;
      }
    } else {
      /* Mode OFF total: suhu kabin sangat dipengaruhi suhu luar + efek rumah kaca + panas tubuh semua orang di mobil */
      var efekKaca = (!adaBuka && c.suhuLuar >= 22) ? ((jamHari >= 9 && jamHari <= 16) ? 5.5 : 2.2) : 0;
      var tambahTubuhOff = (!adaBuka && c.suhuLuar < 18) ? Math.min(8.5, panasTubuh * 1.45) : panasTubuh;
      targetSuhu = c.suhuLuar + efekKaca + tambahTubuhOff + (adaBuka ? (1 - bukaRata) * 1.0 : 0);
    }
    var lajuAcHeat = k.kipasOn ? 0.24 : 0.15; /* Fan membuat penyebaran suhu AC/Heater 60% lebih cepat */
    var lajuSuhu = Math.min(1, dMenit * (adaBuka ? (0.22 + bukaRata * 0.38) : ((k.modeAc === 'ac' || k.modeAc === 'heater') ? lajuAcHeat : k.kipasOn ? 0.045 : 0.018)));
    k.suhu = Math.round((k.suhu + (targetSuhu - k.suhu) * lajuSuhu) * 100) / 100;

    /* 3. Dampak kabin panas & Efek Kebasahan Hujan Deras (P603: buka ≤10% TIDAK menyebabkan basah!) */
    if (k.suhu >= 33) {
      if (d) d.stamina = Math.max(1, (d.stamina || 0) - dMenit * 0.06);
      if (tr && T.antri && T.antri.length) tr.penalti += 0.006 * dMenit;
      if (w >= (k.peringatanTerakhir || 0)) {
        k.peringatanTerakhir = w + 60;
        kabar.push('🥵 Kabin sangat panas (' + k.suhu + '°C)! Nyalakan AC Dingin atau buka jendela sedikit.');
      }
    }
    if (c.hujan && !c.musimDingin && bukaMaksPct > 10) {
      var porsiLebih = (bukaMaksPct - 10) / 90; /* 0..1 di atas ambang aman 10% */
      var intensHujan = c.hujanLevel >= 2 ? 3.8 : 1.5;
      k.basah = Math.min(100, (k.basah || 0) + dMenit * intensHujan * (0.35 + porsiLebih * 0.95));
      if (tr && T.antri && T.antri.length) tr.penalti += (c.hujanLevel >= 2 ? 0.022 : 0.01) * dMenit * porsiLebih;
      if (k.basah >= 50 && d) {
        d.stamina = Math.max(1, (d.stamina || 0) - dMenit * 0.08);
        if (typeof d.kesehatan === 'number') d.kesehatan = Math.max(5, d.kesehatan - dMenit * 0.05);
      }
      if (k.basah >= 15 && w >= (k.peringatanTerakhir || 0)) {
        k.peringatanTerakhir = w + 30;
        kabar.push('💦 Air ' + (c.hujanLevel >= 2 ? 'hujan deras' : 'hujan') + ' masuk ke kabin (basah ' + Math.round(k.basah) + '%)! Tutup kaca hingga ≥90% (maks buka 10%) agar tidak kebasahan.');
      }
    } else if ((k.basah || 0) > 0) {
      var keringLaju = k.modeAc === 'heater' ? 3.5 : k.modeAc === 'ac' ? 2.2 : k.kipasOn ? 1.4 : 0.8;
      k.basah = Math.max(0, k.basah - dMenit * keringLaju);
    }

    /* 4. Bahaya Musim Dingin / Badai Salju / Badai Es -> Hipotermia PNP & Pemain! */
    var paparanDingin = (c.musimDingin && adaBuka && k.menitDinginBuka > 2) || (!adaBuka && k.suhu <= 5);
    if (paparanDingin) {
      var parah = (c.badaiEs || c.badaiSalju || k.suhu <= -4) ? 3.2 : (c.salju || k.suhu <= 2) ? 1.8 : 0.95;
      var faktorBuka = adaBuka ? (0.45 + bukaRata * 1.15) : 0.65;
      var turunPnp = dMenit * parah * faktorBuka * 1.1;
      var turunPemain = dMenit * parah * faktorBuka * 0.85;

      /* Penurunan kesehatan penumpang */
      if (T && Array.isArray(T.antri) && T.antri.length) {
        var pnpMeninggal = null;
        var pnpKritis = null;
        for (var i = 0; i < T.antri.length; i++) {
          var pn = T.antri[i];
          if (typeof pn.kesehatan !== 'number') pn.kesehatan = 100;
          pn.kesehatan = Math.max(0, pn.kesehatan - turunPnp);
          if (pn.kesehatan <= 0 && !pnpMeninggal) pnpMeninggal = pn;
          else if (pn.kesehatan < 65 && !pnpKritis) pnpKritis = pn;
        }
        if (tr) tr.penalti += 0.04 * dMenit * parah;
        if (pnpMeninggal) {
          /* PNP MENINGGAL -> TUNTUTAN HUKUM PIDANA! */
          var alasanHukum = 'Kelalaian berat: Penumpang ' + pnpMeninggal.nama + ' meninggal dunia akibat hipotermia (suhu kabin ' + k.suhu + '°C saat ' + c.label + ' ' + c.suhuLuar + '°C dengan kaca mobil terbuka).';
          S.diri.kasusHukum = S.diri.kasusHukum || [];
          S.diri.kasusHukum.unshift({ hari: S.hari, jenis: 'Pidana Kelalaian Travel', ket: alasanHukum });
          T.rating = Math.max(1, Math.round((T.rating - 2.0) * 100) / 100);
          T.aktif = false; T.status = 'tunggu'; T.trip = null; T.antri = [];
          POSISI_JENDELA.forEach(function (p) { k.jendela[p] = 100; });
          k.menitDinginBuka = 0;
          if (g.KK_DIRI && g.KK_DIRI.jalankanHukumanPenjara) {
            g.KK_DIRI.jalankanHukumanPenjara(S, 3, alasanHukum);
          }
          kabar.push('⚖️ TRAGEDI & TUNTUTAN HUKUM: ' + alasanHukum + ' Kamu dijatuhi hukuman penjara 3 tahun!');
          return { kabar: kabar, fatal: true };
        }
        if (pnpKritis && w >= (k.peringatanTerakhir || 0)) {
          k.peringatanTerakhir = w + 12;
          kabar.push('🥶 BAHAYA HIPOTERMIA! Kabin ' + k.suhu + '°C (' + c.label + ') — kesehatan penumpang ' + pnpKritis.nama + ' anjlok ke ' + Math.round(pnpKritis.kesehatan) + '%! Segera TUTUP JENDELA & nyalakan AC pemanas!');
        }
      }

      /* Penurunan kesehatan pemain */
      if (d) {
        if (typeof d.kesehatan !== 'number') d.kesehatan = 100;
        d.kesehatan = Math.max(0, d.kesehatan - turunPemain);
        if (d.kesehatan <= 0) {
          d.kesehatan = 0;
          d.memicuMeninggal = 'Meninggal dunia akibat hipotermia berat (kesehatan 0%) di dalam kabin mobil bersuhu ' + k.suhu + '°C saat ' + c.label + ' (' + c.suhuLuar + '°C).';
          kabar.push('🕊️ Kesehatan kamu mencapai 0% akibat hipotermia berat di dalam mobil!');
          return { kabar: kabar, fatal: true };
        } else if (d.kesehatan <= 35 && w >= (k.peringatanTerakhir || 0)) {
          k.peringatanTerakhir = w + 15;
          kabar.push('🥶 Tubuhmu membeku (' + k.suhu + '°C)! Kesehatan tinggal ' + Math.round(d.kesehatan) + '%. Tutup kaca & nyalakan pemanas sekarang atau kamu bisa meninggal!');
        }
      }
    } else if (k.suhu >= 16 && k.suhu <= 28 && T && Array.isArray(T.antri)) {
      /* Suhu nyaman -> kesehatan penumpang yang sempat kedinginan pulih perlahan */
      T.antri.forEach(function (pn) {
        if (typeof pn.kesehatan === 'number' && pn.kesehatan < 100) {
          pn.kesehatan = Math.min(100, pn.kesehatan + dMenit * 0.45);
        }
      });
    }

    return { kabar: kabar, fatal: fatal };
  }
  function gigiObj(n, S) { return R.gigiInfo ? R.gigiInfo(S, 'mobil', Math.max(1, Math.min(5, n))) : R.gigi[Math.max(1, Math.min(5, n)) - 1]; }
  function hujan(S) { return !!(g.KK_DUNIA && g.KK_DUNIA.hujanSekarang(S)); }
  function malam(S) { var m = S.menit % 1440; return m >= 1320 || m < 300; }
  function vvipAktif(S) { return false; /* Level 5 dipertahankan dalam keadaan tergembok 🔒 untuk sementara */ }
  function bukaVvip(S) {
    return '🔒 Kecepatan Level 5 (Mode VVIP) masih tergembok untuk saat ini.';
  }
  function kunciVvip(S) {
    S.vvip = S.vvip || { aktif: false };
    S.vvip.aktif = false;
    if (S.travel && S.travel.gigi > 4) S.travel.gigi = 4;
    if (S.gigiJalan && S.gigiJalan > 4) S.gigiJalan = 4;
    return { ok: true, teks: '🔒 Mode VVIP dikunci kembali. Kecepatan kembali ke mode normal (maks Level 4).' };
  }
  function bolehKhusus(S) { return !!S.mobil && vvipAktif(S); }

  /* ---------- uang (semua operasional Travel lewat Kas Travel & Universal Auto-FX lintas mata uang) ---------- */
  function dana(S) {
    var LN = g.KK_LN;
    if (LN && LN.totalDanaGlobalRp) {
      return LN.totalDanaGlobalRp(S, true) + danaKas(S);
    }
    return danaKas(S) + Math.max(0, (S.uang && S.uang.dompet) || 0) + Math.max(0, (S.bank && S.bank.saldo) || 0);
  }
  function bayar(S, jml, ket, opsi) {
    var LN = g.KK_LN;
    if (S._metodeBayar && g.KK_UANG && g.KK_UANG.bayarPilihan) {
      return g.KK_UANG.bayarPilihan(S, jml, ket, S._metodeBayar, opsi) === true ? Math.round(jml) : 0;
    }
    if (LN && LN.infoMataUang) {
      var im = LN.infoMataUang(S);
      if (im && im.asing && g.KK_UANG && g.KK_UANG.bayarPilihan) {
        return g.KK_UANG.bayarPilihan(S, jml, ket, 'bank', opsi) === true ? Math.round(jml) : 0;
      }
    }
    var dibK = bayarKasTravel(S, jml, ket, S.hari, true);
    if (dibK >= Math.round(jml)) return dibK;
    var sisaK = Math.max(0, Math.round(jml) - dibK);
    if (sisaK > 0 && g.KK_UANG && g.KK_UANG.bayarPilihan) {
      if (g.KK_UANG.bayarPilihan(S, sisaK, ket, 'bank', opsi) === true) return Math.round(jml);
    }
    return dibK;
  }
  function fmtUang(S, rpJml) {
    return (g.KK_LN && g.KK_LN.formatDariRp) ? g.KK_LN.formatDariRp(S, rpJml) : rp(rpJml);
  }

  /* ---------- perhitungan kecepatan per ruas (P82: otomatis realistis sesuai kondisi jalan & cuaca tanpa gigi 1–5) ---------- */
  function hashTeksJalan(teks) {
    var h = 17, s = String(teks || 'jalan');
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 9973;
    return h;
  }
  function infoTikunganRuas(r, kmPos, kId) {
    if (!r || kmPos == null) return { tikungan: false, tajam: 0, faktor: 1, alasan: '' };
    var pjg = Math.max(1, r.km || 10);
    var pos = Math.max(0, Math.min(pjg, kmPos));
    var kunci = r.jalan || ((r.a || '') + '-' + (r.b || '')) || kId || 'tol';
    var h = hashTeksJalan(kunci);
    var ramp = pjg >= 4 && (pos < 0.9 || (pjg - pos) < 0.9);
    var ph = pos * 0.68 + (h % 37) * 0.37;
    var kurva = Math.sin(ph) * 0.58 + Math.sin(pos * 1.42 + (h % 23) * 0.61) * 0.42;
    if (kId === 'tol') {
      if (ramp) return { tikungan: true, tajam: 0.45, faktor: 0.62, alasan: 'Akses ramp/gerbang tol — kurangi kecepatan' };
      if (kurva > 0.46) {
        var tTol = Math.min(1, (kurva - 0.46) / 0.54);
        return {
          tikungan: true,
          tajam: tTol,
          faktor: 0.72 - tTol * 0.20,
          alasan: tTol > 0.55 ? 'Tikungan tajam tol — kurangi kecepatan' : 'Jalan tol berkelok — kurangi kecepatan'
        };
      }
      return { tikungan: false, tajam: 0, faktor: 1, alasan: '' };
    }
    if (kId === 'mulus' || kId === 'bergelombang') {
      var berkelokKhas = r.kondisi === 'bergelombang' || (r.jalan && /bukit|gunung|kelok|puncak|cikidang/i.test(r.jalan));
      var ambang = berkelokKhas ? 0.32 : 0.48;
      if (kurva > ambang) {
        var tJ = Math.min(1, (kurva - ambang) / (1 - ambang));
        return {
          tikungan: true,
          tajam: tJ,
          faktor: 0.78 - tJ * 0.22,
          alasan: tJ > 0.55 ? 'Tikungan tajam — kurangi kecepatan' : 'Jalan berkelok — kurangi kecepatan'
        };
      }
    }
    return { tikungan: false, tajam: 0, faktor: 1, alasan: '' };
  }
  function kecepatanRuas(S, r, levelGigi, pakaiVariasi, kenaHujan, kmRuasPos) {
    var n = 4, ket = '', m = S.mobil;
    var isHujan = kenaHujan != null ? !!kenaHujan : hujan(S);
    var vmax = R.vmaxKendaraan ? R.vmaxKendaraan(S, 'mobil') : (R.vmax[m ? m.bentuk : 'mpv'] || 170);
    var kdJ = R.infoKondisi ? R.infoKondisi(r) : { faktorV: 0.92, vMaxJalan: 100, nama: 'Aspal Mulus' };
    var kId = (r && r.kondisi) || (r && r.tol > 0 ? 'tol' : 'mulus');
    var batasR = (r && typeof r.batasKmh === 'number' && r.batasKmh > 0) ? r.batasKmh : 0;
    var tanpaBatasTol = !!(r && r.tanpaBatas === true && kId === 'tol');
    var isSuvT = !!(m && (m.bentuk === 'suv' || m.bentuk === 'pikap'));
    var wave = pakaiVariasi ? (0.5 + 0.5 * Math.sin(S.menit / 3.5)) : 0.5;
    var kmPos = kmRuasPos != null ? kmRuasPos : (pakaiVariasi && S.travel && S.travel.trip ? S.travel.trip.kmRuas : null);
    var tk = pakaiVariasi ? infoTikunganRuas(r, kmPos, kId) : { tikungan: false, tajam: 0, faktor: 1, alasan: '' };
    var v, maxJ;
    if (kId === 'tol') {
      var vTolLurus = vmax * 0.88; /* P547: tol 93% -> 88% vmax */
      if (!pakaiVariasi) {
        /* Estimasi rata-rata gabungan jalur lurus (~78% @93% vmax) & tikungan/ramp tol */
        v = vTolLurus * (isHujan ? 0.84 : 1) * 0.87;
        maxJ = Math.max(kdJ.vMaxJalan || 285, Math.ceil(vTolLurus)) * (isHujan ? 0.84 : 1);
      } else if (tk.tikungan) {
        var batasBelok = (128 - tk.tajam * 38) * (isHujan ? 0.86 : 1);
        v = Math.min(vTolLurus * tk.faktor, batasBelok) * (isHujan ? 0.86 : 1);
        maxJ = batasBelok;
        n = tk.tajam > 0.55 ? 3 : 4;
        ket = tk.alasan;
      } else {
        v = vTolLurus * (isHujan ? 0.84 : (0.97 + 0.03 * wave));
        maxJ = Math.max(kdJ.vMaxJalan || 285, Math.ceil(vTolLurus)) * (isHujan ? 0.84 : 1);
        n = 5;
        ket = isHujan ? 'Tol lurus (hujan — jaga jarak)' : 'Tol lurus (hingga 88% vmax)';
      }
    } else if (kId === 'bergelombang') {
      var lvSu1 = (m && m.upg && m.upg.suspensi) || 0;
      v = (50 + 10 * wave) * (isHujan ? 0.88 : 1) * (1 + lvSu1 * 0.06);
      maxJ = Math.round((isHujan ? 54 : 60) * (1 + lvSu1 * 0.06));
      n = 3;
      if (tk.tikungan) { v *= tk.faktor; maxJ = Math.min(maxJ, Math.round(v + 4)); n = 2; }
    } else if (kId === 'rusak') {
      var lvSu2 = (m && m.upg && m.upg.suspensi) || 0;
      v = (35 + 10 * wave) * (isHujan ? 0.86 : 1) * (1 + lvSu2 * 0.08);
      maxJ = Math.round((isHujan ? 38 : 45) * (1 + lvSu2 * 0.08));
      if (isSuvT) { v *= 1.08; maxJ = Math.min(68, Math.round(maxJ * 1.1)); }
      if (m) {
        var spB = (m.suspensi == null ? 100 : m.suspensi) > 0 ? 100 : 0;
        var bonusB = 0.92 + 0.08 * spB / 100;
        v *= bonusB;
      }
      n = 2;
    } else if (kId === 'tanah') {
      var lvSu3 = (m && m.upg && m.upg.suspensi) || 0;
      v = (22 + 8 * wave) * (isHujan ? 0.72 : 1) * (1 + lvSu3 * 0.08);
      maxJ = Math.round((isHujan ? 22 : 30) * (1 + lvSu3 * 0.08));
      if (isSuvT) { v *= 1.18; maxJ = Math.round(maxJ * 1.2); }
      n = 1;
    } else {
      /* Jalan aspal mulus: hingga 88% vmax mobil di jalur lurus, kurangi kecepatan saat berkelok */
      var vMulusMob = vmax * 0.88;
      if (!pakaiVariasi) {
        v = vMulusMob * (isHujan ? 0.88 : 1) * 0.90;
        maxJ = Math.min(kdJ.vMaxJalan || 115, Math.ceil(vMulusMob)) * (isHujan ? 0.88 : 1); /* P547: aspal mulus maks 110-120 km/j */
      } else if (tk.tikungan) {
        var batasBelokM = Math.min(vMulusMob * tk.faktor, 105 - tk.tajam * 30) * (isHujan ? 0.88 : 1);
        v = batasBelokM;
        maxJ = batasBelokM;
        n = 3;
        ket = tk.alasan;
      } else {
        v = vMulusMob * (isHujan ? 0.88 : (0.96 + 0.04 * wave));
        maxJ = Math.min(kdJ.vMaxJalan || 115, Math.ceil(vMulusMob)) * (isHujan ? 0.88 : 1); /* P547: aspal mulus maks 110-120 km/j */
        n = 4;
        ket = isHujan ? 'Aspal mulus (hujan — jaga jarak)' : 'Aspal mulus (hingga 88% vmax)';
      }
    }
    var batasJalan = Math.min(vmax, maxJ);
    if (batasR > 0 && batasR < batasJalan) batasJalan = batasR * (isHujan ? (kId === 'tol' ? 0.85 : 0.88) : 1);
    if (v > batasJalan) v = batasJalan;
    if (tanpaBatasTol && !tk.tikungan && pakaiVariasi) {
      ket = isHujan ? 'Autobahn hujan (hati-hati aquaplaning!)' : 'Autobahn tanpa batas kecepatan!';
    } else if (batasR > 0 && !tk.tikungan && pakaiVariasi) {
      ket = (kId === 'tol' ? 'Autobahn/Tol' : 'Jalan Raya') + ' (batas ' + batasR + ' km/j' + (isHujan ? ' · hujan' : '') + ')';
    }
    if (kId === 'tanah' || kId === 'rusak' || kId === 'bergelombang') {
      ket = kdJ.nama + (tk.tikungan ? ' (' + tk.alasan.toLowerCase() + ')' : (kId === 'tanah' && isHujan ? ' (lumpur licin!)' : kId === 'rusak' && isHujan ? ' (lubang berair!)' : ''));
    }
    return { kmh: Math.max(8, Math.round(v * 10) / 10), gigi: n, ket: ket, batasJalan: Math.round(batasJalan), vmax: vmax, tikungan: !!tk.tikungan };
  }

  /* ---------- rencana perjalanan (mendukung jalur alternatif pilihan pemain & tujuan spesifik kecamatan/desa seluruh provinsi terpetakan) ---------- */
  function tambahSegmenDesa(S, jDasar, tujuan, detail) {
    if (!jDasar || !detail || !detail.kecId || !g.KK_WILAYAH || !(g.KK_WILAYAH.kab ? g.KK_WILAYAH.kab(tujuan) : (g.KK_WILAYAH.kalbar && g.KK_WILAYAH.kalbar[tujuan]))) return jDasar;
    var W = g.KK_WILAYAH;
    var ibu = W.titikAwal(tujuan);
    var tDesa = W.cariTitik ? W.cariTitik(tujuan, detail.kecId, detail.desa) : ibu;
    var intraKab = !jDasar.ruas || !jDasar.ruas.length;
    var titikAsal = ibu;
    if (intraKab && S && g.KK_OJEK && g.KK_OJEK.lokasiSekarang) {
      var lokS = g.KK_OJEK.lokasiSekarang(S);
      if (lokS && lokS.kabId === tujuan && lokS.lat != null) titikAsal = lokS;
    }
    var extraKm = Math.round(W.jarakKm(titikAsal, tDesa) * 10) / 10;
    if (intraKab) {
      if (extraKm < 2.5) extraKm = 2.5;
    } else if (extraKm < 1) {
      return {
        simpul: jDasar.simpul, ruas: jDasar.ruas, km: jDasar.km,
        tol: jDasar.tol || 0, laut: !!jDasar.laut,
        viaTeks: jDasar.viaTeks, label: jDasar.label, extraKm: 0, desaTujuan: tDesa
      };
    }
    var mdKode = (tDesa.medan === 'kota' || tDesa.medan === 'mulus' || tDesa.medan === 'pesisir') ? 'mulus'
      : (tDesa.medan === 'rusak' ? 'rusak' : tDesa.medan === 'tanah' ? 'tanah' : 'bergelombang');
    var ruasBaru = jDasar.ruas.slice();
    var simpulBaru = jDasar.simpul.slice();
    var namaJalanSeg = intraKab
      ? ('Travel Lokal ' + (titikAsal.kecNama && titikAsal.kecNama !== tDesa.kecNama ? ('Kec. ' + titikAsal.kecNama + ' → Kec. ' + tDesa.kecNama) : ('Kec. ' + tDesa.kecNama)) + ' (' + tDesa.desa + ')')
      : ('Akses Kec. ' + tDesa.kecNama + ' (' + tDesa.desa + ')');
    ruasBaru.push({
      a: tujuan, b: tujuan, km: extraKm, tol: 0,
      laut: !!tDesa.pulau, jam: tDesa.pulau ? Math.max(1.2, Math.round((extraKm / 24) * 10) / 10) : 0,
      kapalMobil: tDesa.pulau ? 180000 : 0, kapalOrang: tDesa.pulau ? 35000 : 0,
      jalan: namaJalanSeg,
      kondisi: mdKode, lokalDesa: tDesa
    });
    simpulBaru.push(tujuan);
    return {
      simpul: simpulBaru, ruas: ruasBaru, km: Math.round((jDasar.km + extraKm) * 10) / 10,
      tol: jDasar.tol || 0, laut: !!(jDasar.laut || tDesa.pulau),
      viaTeks: intraKab ? namaJalanSeg : jDasar.viaTeks, label: jDasar.label, extraKm: extraKm, desaTujuan: tDesa
    };
  }
  /* P134: ruas awal dari titik karakter (desa/kecamatan) menuju pusat kabupaten asal, untuk travel antarkabupaten */
  function tambahSegmenAwal(S, j, asal) {
    var W = g.KK_WILAYAH;
    if (!j || !j.ruas || !j.ruas.length || !W || !W.jarakKm || !W.titikAwal || !S || !S.ojek || !S.ojek.lokasi) return j;
    if (!(W.kab ? W.kab(asal) : (W.kalbar && W.kalbar[asal]))) return j;
    var lok = S.ojek.lokasi;
    if (lok.kabId !== asal || lok.lat == null) return j;
    var ibu = W.titikAwal(asal);
    if (!ibu || ibu.lat == null) return j;
    var km = Math.round(W.jarakKm(lok, ibu) * 10) / 10;
    if (km < 1) return j;
    var md = (lok.medan === 'kota' || lok.medan === 'mulus' || lok.medan === 'pesisir') ? 'mulus' : (lok.medan === 'rusak' ? 'rusak' : lok.medan === 'tanah' ? 'tanah' : 'bergelombang');
    var seg = { a: asal, b: asal, km: km, tol: 0, laut: false, jam: 0, kapalMobil: 0, kapalOrang: 0, jalan: 'Keluar dari Kec. ' + (lok.kecNama || '') + ' (' + (lok.desa || '') + ') menuju pusat ' + R.nama(asal), kondisi: md, lokalDesa: null, dariLok: lok, keLok: ibu };
    var r = {};
    for (var k in j) r[k] = j[k];
    r.ruas = [seg].concat(j.ruas); r.simpul = [asal].concat(j.simpul); r.km = Math.round((j.km + km) * 10) / 10; r.extraKmAwal = km;
    return r;
  }
  /* P684: Logika pelabuhan nyata — jika rute dimulai langsung dengan penyeberangan laut, wajib berkendara dulu ke pelabuhan keberangkatan;
     jika rute berakhir di penyeberangan laut (mis. sandar di Pelabuhan Fremantle/Perth), wajib berkendara keluar pelabuhan menuju pusat kota/pool tujuan! */
  function hashKotaKm(id, minKm, spanKm) {
    var h = 0, s = String(id || '');
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 997;
    return minKm + (h % Math.max(1, spanKm));
  }
  function tambahSegmenPelabuhan(S, j, asal, tujuan) {
    if (!j || !j.ruas || !j.ruas.length) return j;
    var ruas = j.ruas.slice();
    var simpul = j.simpul.slice();
    var kmTambah = 0;
    if (ruas[0] && ruas[0].laut) {
      var kmAsalPel = hashKotaKm(asal, 12, 7); /* 12–18 km dari pool ke pelabuhan keberangkatan */
      ruas.unshift({
        a: asal, b: asal, km: kmAsalPel, tol: 0, laut: false, jam: 0, kapalMobil: 0, kapalOrang: 0,
        jalan: 'Akses Jalan Menuju Pelabuhan ' + R.nama(asal),
        kondisi: 'kota', aksesPelabuhan: 'berangkat'
      });
      simpul.unshift(asal);
      kmTambah += kmAsalPel;
    }
    var akhir = ruas[ruas.length - 1];
    if (akhir && akhir.laut) {
      var kmTujPel = hashKotaKm(tujuan, 15, 8); /* 15–22 km keluar pelabuhan menuju pusat kota / pool tujuan */
      ruas.push({
        a: tujuan, b: tujuan, km: kmTujPel, tol: 0, laut: false, jam: 0, kapalMobil: 0, kapalOrang: 0,
        jalan: 'Keluar Pelabuhan ' + R.nama(tujuan) + ' menuju Pusat Kota / Pool',
        kondisi: 'mulus', aksesPelabuhan: 'tiba'
      });
      simpul.push(tujuan);
      kmTambah += kmTujPel;
    }
    if (kmTambah <= 0) return j;
    var out = {};
    for (var k in j) out[k] = j[k];
    out.ruas = ruas;
    out.simpul = simpul;
    out.km = Math.round(((j.km || 0) + kmTambah) * 10) / 10;
    return out;
  }
  /* ---------- P668: Tarif Musim Ramai / Surge Pricing Travel ---------- */
  function infoSurge(S) {
    var kal = g.KK_KAL, hari = (S && S.hari) || 0;
    var jamL = Math.floor(((S && S.menit) || 0) / 60) % 24;
    var t = (kal && kal.tgl) ? kal.tgl(hari) : { dow: 1, m: 1, d: 1 };
    if (kal && ((kal.statusLebaran && kal.statusLebaran(hari)) || (kal.apakahMalamTakbiran && kal.apakahMalamTakbiran(hari)))) {
      return { aktif: true, mult: 1.35, pct: 35, label: 'Mudik Lebaran', ikon: '🌙' };
    }
    if (kal && ((kal.apakahNatal && kal.apakahNatal(hari)) || (kal.apakahMalamTahunBaru && kal.apakahMalamTahunBaru(hari)))) {
      return { aktif: true, mult: 1.30, pct: 30, label: 'Libur Nataru', ikon: '🎄' };
    }
    if (kal && kal.apakahLibur && kal.apakahLibur(hari)) {
      return { aktif: true, mult: 1.25, pct: 25, label: 'Hari Libur', ikon: '🔥' };
    }
    if (t.dow === 0 || t.dow === 6 || (t.dow === 5 && jamL >= 16)) {
      return { aktif: true, mult: 1.20, pct: 20, label: 'Akhir Pekan', ikon: '🔥' };
    }
    if ((jamL >= 6 && jamL < 9) || (jamL >= 16 && jamL < 20)) {
      return { aktif: true, mult: 1.15, pct: 15, label: 'Jam Sibuk', ikon: '⚡' };
    }
    return { aktif: false, mult: 1, pct: 0, label: 'Normal', ikon: '' };
  }

  /* ---------- P669: Pool Travel (Jadwal Keberangkatan, Atur Tarif Custom, Minimal Penumpang) ---------- */
  var JADWAL_POOL = [
    { id: 'bebas', nama: 'Fleksibel (Bebas)', jam: -1 },
    { id: 'pagi', nama: 'Pagi · 06:00', jam: 6 },
    { id: 'siang', nama: 'Siang · 12:00', jam: 12 },
    { id: 'sore', nama: 'Sore · 16:00', jam: 16 },
    { id: 'malam', nama: 'Malam · 20:00', jam: 20 }
  ];
  function infoJadwalPool(S) {
    var T = siapkan(S), pl = T.pool || { jadwal: 'bebas', minPnp: 1, tarifCustom: 0 };
    var jd = JADWAL_POOL.filter(function (x) { return x.id === pl.jadwal; })[0] || JADWAL_POOL[0];
    var dekatJadwal = false, sisaMenit = 0;
    if (jd.jam >= 0) {
      var mNow = Math.floor((S.menit || 0) % 1440), targetM = jd.jam * 60;
      sisaMenit = targetM - mNow;
      if (sisaMenit < -30) sisaMenit += 1440;
      dekatJadwal = sisaMenit >= -30 && sisaMenit <= 90;
    }
    return { id: jd.id, nama: jd.nama, jam: jd.jam, dekatJadwal: dekatJadwal, sisaMenit: Math.max(0, sisaMenit), minPnp: pl.minPnp || 0, tarifCustom: pl.tarifCustom || 0, mult: T.mult || 1 };
  }
  function aturPool(S, cfg) {
    var T = siapkan(S);
    if (!cfg || typeof cfg !== 'object') return false;
    if (cfg.jadwal && JADWAL_POOL.some(function (x) { return x.id === cfg.jadwal; })) T.pool.jadwal = cfg.jadwal;
    T.pool.minPnp = 1; /* P565: aturan tetap 1 penumpang, pengaturan minimum dihapus */
    if (cfg.mult != null) {
      T.mult = Math.max(0.75, Math.min(1.5, Math.round((+cfg.mult || 1) * 100) / 100));
      T.pool.tarifCustom = 0;
    }
    if (cfg.tarifCustom != null) {
      var tc = Math.max(0, Math.round((+cfg.tarifCustom || 0) / 1000) * 1000);
      T.pool.tarifCustom = tc;
    }
    return true;
  }

  /* ---------- P670: Bangun/Upgrade Pool Travel, Analitik Armada, & Perawatan Massal ---------- */
  var POOL_TIER = [
    { level: 0, nama: 'Pangkalan Warkop', harga: 0, maksSupir: 4, bonusDemand: 0, diskonRawat: 0, bonusOmzetSupir: 0, ket: 'Standar awal — mangkal di warkop, maks 4 supir.' },
    { level: 1, nama: 'Pool Loket Sederhana', harga: 35000000, maksSupir: 8, bonusDemand: 0.18, diskonRawat: 0.10, bonusOmzetSupir: 0.08, ket: 'Loket tiket & ruang tunggu · +18% penumpang, −10% biaya rawat, maks 8 supir.' },
    { level: 2, nama: 'Pool Eksekutif & Lounge AC', harga: 120000000, maksSupir: 12, bonusDemand: 0.35, diskonRawat: 0.20, bonusOmzetSupir: 0.15, ket: 'Ruang tunggu AC, bengkel mini & cuci steam · +35% penumpang, −20% biaya rawat, maks 12 supir.' },
    { level: 3, nama: 'Terminal PO Travel Flagship', harga: 350000000, maksSupir: 18, bonusDemand: 0.55, diskonRawat: 0.30, bonusOmzetSupir: 0.22, ket: 'Terminal PO bintang 5 & VVIP Lounge · +55% penumpang, −30% biaya rawat, +22% omzet supir, maks 18 supir.' }
  ];
  function infoPool(S) {
    var T = siapkan(S);
    var lv = Math.max(0, Math.min(POOL_TIER.length - 1, (T.pool && T.pool.level) || 0));
    var curr = POOL_TIER[lv];
    var next = lv < POOL_TIER.length - 1 ? POOL_TIER[lv + 1] : null;
    var namaPO = (T.pool && T.pool.namaPO && T.pool.namaPO.trim()) ? T.pool.namaPO.trim() : ('PO ' + ((S.profil && S.profil.nama) ? S.profil.nama.split(' ')[0] : 'Driver') + ' Trans');
    return {
      level: lv, nama: curr.nama, namaPO: namaPO, maksSupir: curr.maksSupir,
      bonusDemand: curr.bonusDemand, diskonRawat: curr.diskonRawat, bonusOmzetSupir: curr.bonusOmzetSupir,
      ket: curr.ket, next: next
    };
  }
  function ubahNamaPO(S, namaBaru) {
    var T = siapkan(S);
    var clean = String(namaBaru || '').trim().slice(0, 32);
    if (!clean) return 'Nama PO Travel tidak boleh kosong.';
    T.pool.namaPO = clean;
    return { ok: true, namaPO: clean, teks: '🏢 Nama perusahaan travel diubah menjadi ' + clean + '!' };
  }
  function upgradePool(S) {
    var T = siapkan(S), inf = infoPool(S);
    if (!inf.next) return 'Pool Travel kamu sudah mencapai level tertinggi (Terminal PO Travel Flagship)!';
    var hrg = inf.next.harga;
    if (bayar(S, hrg, 'Upgrade Pool Travel → ' + inf.next.nama, { tanpaIndeks: true }) <= 0) {
      return 'Saldo tidak cukup untuk upgrade ke ' + inf.next.nama + ' (' + rp(hrg) + ').';
    }
    T.pool.level = inf.next.level;
    return { ok: true, level: inf.next.level, nama: inf.next.nama, biaya: hrg, teks: '🎉 Selamat! Pool Travel naik ke Lv ' + inf.next.level + ': ' + inf.next.nama + '!' };
  }
  function estimasiRawatMassal(S, jenis) {
    var list = daftarMobilPenumpang(S), pool = infoPool(S), disk = 1 - (pool.diskonRawat || 0);
    var rm = N.rawatMobil || { servis: 650000, servisKm: 25000, pkb: 0.015, swdkllj: 143000 };
    var target = [], totalBiaya = 0;
    list.forEach(function (item) {
      var m = item.mobil; if (!m) return;
      if (jenis === 'cuci') {
        if ((m.kotor || 0) >= 1.5) {
          var bC = Math.round(45000 * disk / 1000) * 1000;
          target.push({ idx: item.idx, mobil: m, biaya: bC }); totalBiaya += bC;
        }
      } else if (jenis === 'servis') {
        var telat = Math.max(0, (m.km || 0) - (m.kmServis || 0));
        if (telat >= (rm.servisKm || 25000) * 0.75) {
          var bS = Math.round((rm.servis || 650000) * disk / 1000) * 1000;
          target.push({ idx: item.idx, mobil: m, biaya: bS }); totalBiaya += bS;
        }
      } else if (jenis === 'bbm') {
        var tangki = Math.max(1, m.tangki || 40), kosong = Math.max(0, tangki - (m.isi || 0) * tangki);
        if (kosong >= 2) {
          var hBbm = M().hargaBbm(S, m.bbm || 'pertalite') || 10000;
          var bB = Math.round(kosong * hBbm / 100) * 100;
          target.push({ idx: item.idx, mobil: m, biaya: bB, liter: Math.round(kosong * 10) / 10 }); totalBiaya += bB;
        }
      } else if (jenis === 'pajak') {
        if (m.pajakTempo && (S.hari || 0) >= m.pajakTempo - 30) {
          var bP = Math.round((m.harga || 150000000) * (rm.pkb || 0.015) / 1000) * 1000 + (rm.swdkllj || 143000) + (m.dendaPajak || 0);
          target.push({ idx: item.idx, mobil: m, biaya: bP }); totalBiaya += bP;
        }
      }
    });
    return { jenis: jenis, jumlah: target.length, totalBiaya: totalBiaya, diskonPct: Math.round((pool.diskonRawat || 0) * 100), target: target };
  }
  function rawatMassalArmada(S, jenis) {
    var est = estimasiRawatMassal(S, jenis);
    if (!est.jumlah) return 'Semua unit armada sudah dalam kondisi baik untuk kategori ini.';
    if (bayar(S, est.totalBiaya, 'Perawatan massal armada (' + jenis + ' · ' + est.jumlah + ' unit)', { tanpaIndeks: true }) <= 0) {
      return 'Saldo tidak cukup untuk perawatan massal (' + rp(est.totalBiaya) + ').';
    }
    est.target.forEach(function (t) {
      var m = t.mobil;
      if (jenis === 'cuci') { m.kotor = 0; m.jenisKotor = ''; m.lunturHujan = 0; }
      else if (jenis === 'servis') { m.kmServis = m.km || 0; m.ngelitik = false; }
      else if (jenis === 'bbm') { m.isi = 1; }
      else if (jenis === 'pajak') { m.pajakTempo = (m.pajakTempo || S.hari) + 365; m.dendaPajak = 0; }
    });
    if (S.hariIni) {
      if (jenis === 'bbm') S.hariIni.bensin = (S.hariIni.bensin || 0) + est.totalBiaya;
      else S.hariIni.bengkel = (S.hariIni.bengkel || 0) + est.totalBiaya;
    }
    var lblJ = { cuci: 'Cuci Steam', servis: 'Servis Berkala', bbm: 'Isi Penuh BBM/EV', pajak: 'Bayar Pajak' }[jenis] || jenis;
    return { ok: true, jumlah: est.jumlah, biaya: est.totalBiaya, teks: '✅ ' + lblJ + ' massal selesai untuk ' + est.jumlah + ' unit armada (' + rp(est.totalBiaya) + (est.diskonPct ? ' · hemat diskon Pool ' + est.diskonPct + '%' : '') + ')!' };
  }
  function ringkasanArmada(S) {
    var T = siapkan(S), list = daftarMobilPenumpang(S), pool = infoPool(S);
    var rm = N.rawatMobil || { servisKm: 25000 };
    var spByMobil = {};
    (T.supir || []).forEach(function (sp) { if (sp && sp.mobilIdx != null) spByMobil[sp.mobilIdx] = sp; });
    var unitList = list.map(function (item) {
      var m = item.mobil, sp = spByMobil[item.idx] || null;
      var telatS = Math.max(0, (m.km || 0) - (m.kmServis || 0) - (rm.servisKm || 25000));
      var kenL = (m.kenBbm && m.kenBbm.liter) || 0;
      var banInf = (g.KK_MOBIL && g.KK_MOBIL.siapkanBan) ? (function () {
        var b = g.KK_MOBIL.siapkanBan(m), minS = 100, boc = false, kmM = m.km || 0;
        var umurMap = { gt_radial: 42000, dunlop: 50000, bridgestone: 60000, yokohama: 65000, continental: 72000, michelin: 85000, pirelli: 78000 };
        ['fl', 'fr', 'rl', 'rr'].forEach(function (p) {
          if (!b[p]) return;
          if (b[p].bocor) boc = true;
          var um = umurMap[b[p].brand] || 42000;
          var sisaP = Math.max(0, Math.min(100, Math.round((1 - Math.max(0, kmM - (b[p].km || 0)) / um) * 100)));
          if (sisaP < minS) minS = sisaP;
        });
        return { bocor: boc, minSisa: minS };
      })() : { bocor: false, minSisa: 100 };
      return {
        idx: item.idx, utama: item.idx === (S.mobilAktif || 0), nama: m.nama, kota: R.nama(m.kotaLokasi || S.kota),
        kursi: kursiDasar(S, m), km: Math.round(m.km || 0), bbmPct: Math.round((m.isi || 0) * 100), ev: m.bbm === 'listrik',
        kenLiter: kenL, kotor: Math.round((m.kotor || 0) * 10) / 10, telatServis: Math.round(telatS), banBocor: banInf.bocor,
        totalTrip: m.totalTrip || 0, totalHasil: Math.round(m.totalHasil || 0), biayaOps: Math.round(m.biayaOpsTotal || 0),
        supirNama: sp ? sp.nama : (item.idx === (S.mobilAktif || 0) ? 'Kamu (Utama)' : 'Idle / Parkir'),
        supirAktif: !!(sp && sp.aktif)
      };
    });
    unitList.sort(function (a, b) { return b.totalHasil - a.totalHasil; });
    var supirList = (T.supir || []).map(function (sp) {
      var mInf = mobilUntukSupir(S, sp);
      return {
        id: sp.id, nama: sp.nama, aktif: !!sp.aktif, rating: sp.rating || 4.5, puas: kepuasanSupir(S, sp),
        mobilNama: mInf && mInf.mobil ? mInf.mobil.nama : '—',
        ruteNama: sp.ruteId && sp.ruteId !== 'otomatis' && R.kota[sp.ruteId] ? R.nama(sp.ruteId) : (sp.ruteTerakhir || 'Otomatis'),
        totalTrip: sp.totalTrip || 0, totalBersih: Math.round(sp.totalBersih || 0),
        profitKemarin: Math.round(sp.profitKemarin || 0), qrisSaldo: Math.max(0, Math.round(sp.qrisSaldo || 0))
      };
    });
    supirList.sort(function (a, b) { return b.totalBersih - a.totalBersih; });
    return {
      pool: pool, totalUnit: unitList.length, totalSupir: supirList.length,
      totalQris: totalQrisSupir(S), totalBersih: Math.round((T.total && T.total.bersih) || 0),
      hariIniBersih: Math.round((T.hariIni && T.hariIni.bersih) || 0),
      rawat: {
        cuci: estimasiRawatMassal(S, 'cuci'),
        servis: estimasiRawatMassal(S, 'servis'),
        bbm: estimasiRawatMassal(S, 'bbm'),
        pajak: estimasiRawatMassal(S, 'pajak')
      },
      unitList: unitList, supirList: supirList
    };
  }

  function rencana(S, tujuan, jalurKustom, detailTujuan) {
    var T = siapkan(S);
    var asal = T.di || S.kota;
    var det = detailTujuan !== undefined ? detailTujuan : (tujuan === T.tujuan ? T.tujuanDetail : null);
    var jBase = jalurKustom || (tujuan === T.tujuan && T.jalurPilihan && T.jalurPilihan.simpul && T.jalurPilihan.simpul[0] === asal && T.jalurPilihan.simpul[T.jalurPilihan.simpul.length - 1] === tujuan ? T.jalurPilihan : null);
    if (!jBase) {
      if (asal === tujuan && det && det.kecId && g.KK_WILAYAH && (g.KK_WILAYAH.kab ? g.KK_WILAYAH.kab(tujuan) : (g.KK_WILAYAH.kalbar && g.KK_WILAYAH.kalbar[tujuan]))) {
        /* Travel dalam kabupaten menuju kecamatan/desa ujung (seluruh Kab/Kota Kalbar & Kalteng) */
        jBase = { simpul: [asal], ruas: [], km: 0, tol: 0, laut: false, viaTeks: 'Jalan Kabupaten/Kecamatan', label: '🛣️ Jalur Lokal Kabupaten' };
      } else {
        jBase = R.jalur(asal, tujuan);
      }
    }
    if (!jBase) return null;
    var j = tambahSegmenDesa(S, jBase, tujuan, det);
    /* P134: berangkat dari posisi karakter sekarang (mis. Kendawangan), bukan dari pusat kabupaten */
    j = tambahSegmenAwal(S, j, asal);
    /* P684: selalu ada perjalanan darat menuju pelabuhan & keluar pelabuhan menuju pusat kota tujuan */
    j = tambahSegmenPelabuhan(S, j, asal, tujuan);
    if (!j.ruas.length) return null;
    var m = S.mobil, gi = gigiObj(T.gigi, S), std = R.tarifStandar(j, m, S), pnp = Math.max(1, T.antri.length);
    var laut = 0, jamLaut = 0, kondisiTerburuk = 'mulus', bobotKond = { tol: 0, mulus: 1, bergelombang: 2, rusak: 3, tanah: 4 };
    var jamDarat = 0, liter = 0;
    var kmlM = Math.max(1, (m && m.kml) || 12);
    j.ruas.forEach(function (r, idxR) {
      if (r.laut) { laut += (r.kapalMobil || 0) + (r.kapalOrang || 0) * pnp; jamLaut += (r.jam || 2) + 1; return; }
      var kd = R.infoKondisi ? R.infoKondisi(r) : { faktorV: 0.76, vMaxJalan: 92, boros: 1 };
      var kId = r.kondisi || (r.tol > 0 ? 'tol' : 'mulus');
      if ((bobotKond[kId] || 1) > (bobotKond[kondisiTerburuk] || 1)) kondisiTerburuk = kId;
      var vr = kecepatanRuas(S, r, T.gigi, false, false);
      var kA = R.kota[j.simpul[idxR]], kB = R.kota[j.simpul[idxR + 1]];
      var kmPadat = Math.min(r.km, ((kA && kA.ramai >= 1.1) ? Math.min(14, r.km / 2) : 0) + ((kB && kB.ramai >= 1.1) ? Math.min(14, r.km / 2) : 0));
      var kmLancar = Math.max(0, r.km - kmPadat);
      jamDarat += kmLancar / vr.kmh + kmPadat / Math.max(6, vr.kmh * 0.72);
      if (m) liter += (r.km / kmlM) * gi.boros * kd.boros;
    });
    var jamJalan = jamDarat + jamLaut;
    var bbm = m ? (M().hargaBbm(S, m.bbm || 'pertalite') || 10000) : 0;
    var biayaBbm = Math.round(liter * bbm);
    var namaJalanUtama = j.ruas[0] && j.ruas[0].jalan ? j.ruas[0].jalan : '';
    var namaTuj = (det && det.desa) ? (det.desa + ', Kec. ' + det.kecNama + ' (' + R.nama(tujuan).replace(/^Kab\. |^Kota /, '') + ')') : R.nama(tujuan);
    var surgeR = infoSurge(S);
    var tarifCustomR = (T.pool && T.pool.tarifCustom > 0) ? T.pool.tarifCustom : 0;
    var tarifAkhir = tarifCustomR > 0
      ? Math.round(tarifCustomR * surgeR.mult / 1000) * 1000
      : Math.round(std * (T.mult || 1) * surgeR.mult / 1000) * 1000;
    return {
      jalur: j, km: j.km, tol: j.tol, laut: laut, biayaBbm: biayaBbm, totalBiayaOps: biayaBbm + (j.tol || 0) + laut,
      tarifStd: std, tarif: tarifAkhir, tarifCustom: tarifCustomR, surge: surgeR, jam: jamJalan, liter: liter,
      nama: namaTuj, kondisi: kondisiTerburuk, namaJalan: namaJalanUtama, viaTeks: j.viaTeks || namaJalanUtama, label: j.label || ''
    };
  }

  /* ---------- penumpang datang ---------- */
  function laju(S, tujuan) {
    var T = S.travel, rc = rencana(S, tujuan); if (!rc || !rc.jalur) return 0;
    var j = rc.jalur;
    var rA = (R.kota[T.di] && R.kota[T.di].ramai) || 1, rB = (R.kota[tujuan] && R.kota[tujuan].ramai) || 1;
    var jam = Math.floor(S.menit / 60) % 24, pop = (rA + rB) / 2;
    var jarak = j.km < 150 ? 1.2 : j.km < 400 ? 1 : j.km < 900 ? 0.7 : 0.4;
    var nyaman = R.nyaman ? R.nyaman(S.mobil, 'mobil') : 1;
    var rasioTarif = rc.tarifStd > 0 ? Math.max(0.6, Math.min(2.2, (rc.tarif / Math.max(1, (rc.surge && rc.surge.mult) || 1)) / rc.tarifStd)) : (T.mult || 1);
    var harga = Math.pow(nyaman / rasioTarif, 1.6), mutu = 0.6 + T.rating * 0.1;
    var surgeL = rc.surge || infoSurge(S);
    var boostSurge = surgeL.aktif ? (1 + (surgeL.mult - 1) * 0.9) : 1;
    var boostRating = (T.rating || 4.5) >= 4.7 ? 1.12 : 1;
    var jdwL = infoJadwalPool(S);
    var boostJadwal = jdwL.dekatJadwal ? 1.35 : 1;
    var boostPool = 1 + (infoPool(S).bonusDemand || 0);
    return 1.3 * JAM_RAMAI[jam] * pop * jarak * harga * mutu * boostSurge * boostRating * boostJadwal * boostPool * (hujan(S) ? 0.85 : 1) * g.KK_DIRI.faktorPromo(S);
  }
  function jeda(S, tujuan) { var l = Math.max(0.05, laju(S, tujuan)); return Math.max(2, -Math.log(1 - Math.random()) * 60 / l); }
  function penumpangBaru(S) {
    var T = S && S.travel;
    var r = Math.random(), tipe = r < 0.25 ? 'cepat' : r < 0.5 ? 'santai' : 'biasa';
    var hindari = ((T && T.antri) || []).map(function (x) { return x.nama; });
    var gTr = Math.random() < 0.5 ? 'cowok' : 'cewek'; /* P447: nama penumpang sesuai jenis kelaminnya */
    var nm = (g.KK_NAMA && g.KK_NAMA.acak) ? g.KK_NAMA.acak(S, { kotaId: (T && T.di) || S.kota, hindari: hindari, gender: gTr }) : N.namaOrang[Math.floor(Math.random() * N.namaOrang.length)];
    var turun = '';
    if (T && T.tujuan && g.KK_WILAYAH && (g.KK_WILAYAH.kab ? g.KK_WILAYAH.kab(T.tujuan) : (g.KK_WILAYAH.kalbar && g.KK_WILAYAH.kalbar[T.tujuan]))) {
      var td = (T.tujuanDetail && T.tujuanDetail.kecId) ? g.KK_WILAYAH.desaAcak(T.tujuan, T.tujuanDetail.kecId) : g.KK_WILAYAH.desaAcak(T.tujuan);
      if (td) turun = td.desa + ', Kec. ' + td.kecNama;
    }
    return { nama: nm, gender: gTr, tipe: tipe, naik: waktu(S), turun: turun, kesehatan: 100 };
  }
  function bisaMulai(S) {
    var kSup = g.KK_KERJA_SUPIR && g.KK_KERJA_SUPIR.terkunci(S); if (kSup) return kSup;
    if (g.KK_EKSPEDISI && g.KK_EKSPEDISI.sedangDiLuar(S)) return 'Pikapmu masih di luar kota (ekspedisi). Pulang dulu.';
    if (!S.mobil) return 'Travel butuh mobil. Beli mobil keluarga atau MPV dulu di aplikasi Kendaraan.';
    var kotaFisikCek = (g.KK_DIRI && g.KK_DIRI.kabDi) ? (g.KK_DIRI.kabDi(S) || S.kota) : S.kota;
    if (S.mobil.kotaLokasi && kotaFisikCek && S.mobil.kotaLokasi !== kotaFisikCek) {
      var nmMobT = (g.KK_RUTE && g.KK_RUTE.nama) ? g.KK_RUTE.nama(S.mobil.kotaLokasi) : S.mobil.kotaLokasi;
      var nmSkT = (g.KK_RUTE && g.KK_RUTE.nama) ? g.KK_RUTE.nama(kotaFisikCek) : kotaFisikCek;
      return '🚫 Mobilmu (' + S.mobil.nama + ') terparkir di ' + nmMobT + ', bukan di ' + nmSkT + '. Ambil/kirim mobil dulu atau ganti mobil yang ada di kota ini.';
    }
    if (g.KK_MOBIL && g.KK_MOBIL.disewakan && g.KK_MOBIL.disewakan(S)) return 'Mobil utama sedang disewakan di Sewa Aset. Hentikan sewa dulu atau pilih mobil lain di Garasi.';
    if (kursiDasar(S) < 1) return 'Mobil pikap tidak memiliki kursi penumpang untuk travel. Gunakan untuk Jasa Angkutan / Ekspedisi.';
    if (S.ojek && S.ojek.online) return 'Berhenti narik ojol dulu.';
    if (!(S.usaha && S.usaha.berhentiSewa) && S.fase === 'buka') return 'Tutup kedai dulu sebelum jalan.';
    if (S.mobil.kredit && S.mobil.kredit.tunggakan > 0) return 'Mobil masih menunggak cicilan. Lunasi tunggakan dulu.';
    return null;
  }
  function mulai(S) {
    var e = bisaMulai(S); if (e) return e;
    var kotaFisikM = (g.KK_DIRI && g.KK_DIRI.kabDi) ? (g.KK_DIRI.kabDi(S) || S.kota) : S.kota;
    /* P702: Saat mulai travel berarti keluar dari rumah ('kos') agar lokasi fisik & zona waktu tidak terpental balik ke domisili saat parkir di negara lain! */
    if (S.diri && S.diri.posisi === 'kos') S.diri.posisi = 'kedai';
    var T = siapkan(S); T.aktif = true; T.di = kotaFisikM; delete T._kelilingKota; T.status = 'tunggu'; T.tujuan = null; T.antri = []; T.jemput = 0; T.trip = null;
    if (g.KK_LN && g.KK_LN.sinkronNegaraLokasi) g.KK_LN.sinkronNegaraLokasi(S, kotaFisikM);
    return true;
  }
  function selesaiParkir(S, paksa) {
    /* P702: Baca lokasi aktual travel & keluar dari status 'kos' SEBELUM siapkan(S) agar tidak pernah di-reset balik ke kota rumah S.kota! */
    var kDiSebelum = (S && S.travel && S.travel.di) || (S && S.kota);
    if (kDiSebelum && S && kDiSebelum !== S.kota && S.diri && S.diri.posisi === 'kos') S.diri.posisi = 'kedai';
    var T = siapkan(S);
    if (T.status === 'jalan' || T.status === 'kapal') return 'Mobil sedang di jalan.';
    var kDiParkir = kDiSebelum || T.di || S.kota; /* P540 + P595 + P637 + P702: selalu parkir di kota lokasi fisik sekarang (tidak pernah teleport balik ke kota domisili) */
    var kParkirMobil = kDiParkir;
    T.aktif = false; T.di = kParkirMobil; delete T._kelilingKota; T.antri = []; T.tujuan = null; T.tujuanDetail = null; T.jalurPilihan = null;
    /* P702: Jika parkir di kota/negara berbeda dari rumah S.kota, pastikan posisi TIDAK 'kos' agar kabDi/lokasiSekarang/zonaWaktu tetap di negara yg dikunjungi! */
    if (kParkirMobil !== S.kota && S.diri && S.diri.posisi === 'kos') S.diri.posisi = 'kedai';
    if (S.mobil && S.mobil.bentuk !== 'pikap') S.mobil.kotaLokasi = kParkirMobil;
    if (S.armadaMobil && S.armadaMobil[S.mobilAktif || 0] && S.armadaMobil[S.mobilAktif || 0].bentuk !== 'pikap') S.armadaMobil[S.mobilAktif || 0].kotaLokasi = kParkirMobil;
    if (g.KK_LN && g.KK_LN.sinkronNegaraLokasi) g.KK_LN.sinkronNegaraLokasi(S, kParkirMobil);
    S.ojek = S.ojek || {};
    if (kParkirMobil !== S.kota && g.KK_WILAYAH && g.KK_WILAYAH.titikAwal) {
      S.ojek.lokasi = g.KK_WILAYAH.titikAwal(kParkirMobil);
    } else if (g.KK_OJEK && g.KK_OJEK.lokasiRumah && (!S.ojek.lokasi || S.ojek.lokasi.kabId !== S.kota)) {
      S.ojek.lokasi = g.KK_OJEK.lokasiRumah(S);
    }
    return true;
  }
  function pilihTujuan(S, id, jalurKustom, detailTujuan) {
    var T = siapkan(S); if (T.status !== 'tunggu') return 'Mobil sedang di jalan.';
    var samaKab = id === T.di;
    if (!R.kota[id] || (samaKab && !(detailTujuan && detailTujuan.kecId))) return 'Tujuan tidak valid.';
    var dL = T.tujuanDetail, dB = detailTujuan;
    var detSama = (!dL && !dB) || !!(dL && dB && dL.kecId === dB.kecId && dL.desa === dB.desa);
    if (T.tujuan !== id || !detSama) { T.tujuan = id; T.tujuanDetail = detailTujuan || null; T.antri = []; T.jemput = 0; T.berikut = waktu(S) + jeda(S, id); }
    T.jalurPilihan = jalurKustom || null;
    return true;
  }
  function ubahTarif(S, multBaru, customRp) {
    var T = siapkan(S);
    if (customRp != null) return aturPool(S, { tarifCustom: customRp });
    if (multBaru != null) return aturPool(S, { mult: multBaru });
    return true;
  }
  /* P669: Rombongan Sepaket Berempat (1 baris 3 kursi -> dipaksa 4 orang karena bawa anak/ramping, risiko sesak ditanggung sendiri) */
  function bisaTerimaSepaket(S) {
    var T = siapkan(S);
    if (!T.aktif || T.status !== 'tunggu' || !T.tujuan) return { ok: false, alasan: 'Pilih tujuan dulu di Pangkalan Travel.' };
    var maksEkstra = maksEkstraSepaket(S), sudahEkstra = ekstraSepaketAktif(S);
    if (sudahEkstra >= maksEkstra) return { ok: false, alasan: 'Semua baris penumpang (' + maksEkstra + ' baris) sudah maksimal diisi rombongan sepaket.' };
    var batasBaru = kursi(S) + sudahEkstra + 1;
    if (T.antri.length + 4 > batasBaru) {
      return { ok: false, alasan: 'Ruang tidak cukup untuk 1 rombongan sepaket berempat (butuh sisa minimal 3 kursi di 1 baris; sekarang ' + T.antri.length + '/' + batasBaru + ').' };
    }
    return { ok: true, barisKe: sudahEkstra + 1, batasBaru: batasBaru };
  }
  function terimaRombonganSepaket(S) {
    var cek = bisaTerimaSepaket(S);
    if (!cek.ok) return cek.alasan;
    var T = siapkan(S), grpId = 'pkt_' + Date.now() + '_' + cek.barisKe;
    var tipeR = Math.random() < 0.5 ? 'keluarga (3 dewasa + 1 anak)' : 'rombongan berbadan ramping';
    var namaList = [];
    for (var i = 0; i < 4; i++) {
      var p = penumpangBaru(S);
      p.sepaketId = grpId;
      p.sepaket = true;
      p.anak = (i === 3 && tipeR.indexOf('anak') >= 0);
      p.ketSepaket = 'Sepaket berempat 1 baris (risiko sesak tanggung sendiri)';
      T.antri.push(p);
      namaList.push(p.nama.split(' ')[0]);
    }
    var mnt = 10;
    return {
      ok: true, menit: mnt, jumlah: 4, totalPnp: T.antri.length,
      teks: '👨‍👩‍👧‍👦 Rombongan sepaket 4 org (' + namaList.join(', ') + ' · ' + tipeR + ') naik 1 baris berempat! Risiko sesak ditanggung sendiri. Total sekarang ' + T.antri.length + ' pnp!'
    };
  }
  function autoIsiBbmTravel(S, m) {
    if (!m) return null;
    var evM = m.bbm === 'listrik', jenis = m.bbm || 'pertalite', h = M().hargaBbm(S, jenis);
    var kosong = Math.max(0, Math.round((m.tangki - m.isi * m.tangki) * 10) / 10);
    if (kosong < 0.5) return null;
    var uangAda = dana(S);
    var literBisa = Math.min(kosong, Math.floor((uangAda / Math.max(1, h)) * 10) / 10);
    if (literBisa < 0.5) return null;
    var biaya = Math.round(literBisa * h / 100) * 100;
    if (biaya > uangAda) biaya = uangAda;
    var dibayar = bayar(S, biaya, (evM ? 'Auto cas SPKLU Travel ' : 'Auto isi ' + (N.bbm.nama[jenis] || jenis) + ' Travel ') + m.nama);
    var tangkiM = Math.max(1, m.tangki || 40);
    m.isi = Math.min(1, m.isi + literBisa / tangkiM);
    m.ngelitik = false;
    S.hariIni.bensin = (S.hariIni.bensin || 0) + dibayar;
    return { liter: literBisa, biaya: dibayar, ev: evM, namaBbm: N.bbm.nama[jenis] || jenis };
  }
  function jemput(S) {
    var T = siapkan(S);
    if (T.status !== 'tunggu' || !T.tujuan) return 'Pilih tujuan dulu.';
    var maksKursi = kursi(S), sisa = Math.max(0, maksKursi - T.antri.length);
    if (sisa <= 0) return 'Kursi sudah penuh.';
    var m = S.mobil;
    var kmPerPnp = 3, kmTotal = sisa * kmPerPnp;
    /* P244: beli BBM otomatis saat Travel dimatikan — isi manual di SPBU/SPKLU */
    if (!g.KK_MOBIL.cukup(S, kmTotal)) {
      var bisaPnp = 0;
      for (var k = sisa - 1; k >= 1; k--) { if (g.KK_MOBIL.cukup(S, k * kmPerPnp)) { bisaPnp = k; break; } }
      if (!bisaPnp) {
        return m && m.bbm === 'listrik' ? 'Baterai mobil listrik tidak cukup untuk menjemput. Cas dulu di SPKLU.' : 'BBM mobil tidak cukup untuk menjemput. Isi BBM dulu di SPBU.';
      }
      sisa = bisaPnp; kmTotal = sisa * kmPerPnp;
    }
    m.isi = Math.max(0, m.isi - kmTotal / Math.max(1, m.kml || 12) / Math.max(1, m.tangki || 40));
    m.km += kmTotal;
    if (g.KK_TANKI && g.KK_TANKI.ausServisBbm) g.KK_TANKI.ausServisBbm(m, kmTotal);
    T.jemput = (T.jemput || 0) + sisa;
    var namaJmp = [];
    for (var i = 0; i < sisa; i++) {
      var pb = penumpangBaru(S);
      T.antri.push(pb);
      namaJmp.push(pb.nama.split(' ')[0]);
    }
    var mnt = Math.min(60, Math.max(15, sisa * 12));
    return { ok: true, menit: mnt, teks: 'Menjemput ' + sisa + ' penumpang (' + namaJmp.slice(0, 3).join(', ') + (namaJmp.length > 3 ? ' dkk' : '') + '). Kursi terisi ' + T.antri.length + '/' + maksKursi + '.' };
  }

  /* ---------- berangkat ---------- */
  function berangkat(S) {
    var T = siapkan(S); if (T.status !== 'tunggu') return 'Mobil sedang di jalan.';
    if (!T.tujuan) return 'Pilih tujuan dulu.';
    var e = bisaMulai(S); if (e) return e;
    var rc = rencana(S, T.tujuan); if (!rc) return 'Rute tidak ditemukan.';
    /* Cek paspor & larangan imigrasi jika rute melewati negara asing */
    if (g.KK_LN && rc.jalur && Array.isArray(rc.jalur.simpul)) {
      var lnS = g.KK_LN.siapkan(S);
      var negTujuanList = [];
      rc.jalur.simpul.forEach(function (sid) {
        var nk = g.KK_LN.negaraKab(sid);
        if (nk && nk !== 'id' && negTujuanList.indexOf(nk) < 0) negTujuanList.push(nk);
      });
      if (negTujuanList.length) {
        if (g.KK_LN.punyaPaspor && !g.KK_LN.punyaPaspor(S)) {
          return '🛂 Rute travel ini melintasi batas negara! Wajib punya E-Paspor RI dulu di HP → Layanan Warga → Imigrasi & Paspor.';
        }
        for (var ni = 0; ni < negTujuanList.length; ni++) {
          var negCek = negTujuanList[ni];
          if (lnS && lnS.ban && (S.hari || 0) < (lnS.ban[negCek] || -1)) {
            var nmBan = (g.KK_LN.NEGARA[negCek] && g.KK_LN.NEGARA[negCek].nama) || negCek;
            return '🚫 Kamu masih dilarang masuk ' + nmBan + ' sampai hari ke-' + lnS.ban[negCek] + '.';
          }
        }
      }
    }
    var paBrk = pendampingAktif(S);
    var kurangPnp = minPnpBelumTerpenuhi(S);
    if (kurangPnp) {
      return '📋 Pool minimal ' + kurangPnp.min + ' penumpang untuk berangkat (sekarang ' + kurangPnp.sekarang + '). Jemput dulu atau turunkan syarat di Atur Pool.';
    }
    var sgBrk = paBrk && paBrk.supirGanti ? paBrk.supirGanti : null;
    var upahSg = (sgBrk && sgBrk.upah > 0) ? sgBrk.upah : 0;
    var wajib = rc.tol + rc.laut + upahSg;
    if (dana(S) < wajib) return 'Dana untuk tol, penyeberangan' + (upahSg ? ', dan upah supir pengganti' : '') + ' kurang. Butuh sekitar ' + fmtUang(S, wajib) + '.';
    if (S.diri.stamina < 12 && !sgBrk) return 'Kamu terlalu capek dan ngantuk untuk menyetir jauh. Istirahat dulu atau bawa Supir Pengganti.';
    var m = S.mobil, kabarAuto = [];
    /* P244: tidak ada auto isi BBM/cas otomatis sebelum berangkat Travel */
    if (m.isi * m.tangki < 2) return m.bbm === 'listrik' ? 'Baterai mobil listrik hampir habis! Cas dulu di SPKLU sebelum berangkat.' : 'Bensin hampir habis! Isi BBM dulu di SPBU sebelum berangkat.';
    sinkronAntriKursi(S);
    var pnp = T.antri.length;
    if (upahSg > 0) {
      bayar(S, upahSg, 'Upah Supir Pengganti ' + sgBrk.nama, { tanpaIndeks: true });
      kabarAuto.push('🛞 ' + sgBrk.nama + ' ikut sebagai supir pengganti (upah ' + fmtUang(S, upahSg) + ').');
    }
    S.hiburan = null;
    var pasTrv = null, pendKelList = [];
    if (paBrk && paBrk.daftar) {
      paBrk.daftar.forEach(function (x) {
        if (x.tipe === 'supir_npc') return;
        var kFull = (S.keluarga || []).filter(function (k) { return k && k.id === x.id; })[0];
        if (!kFull) return;
        pendKelList.push({ id: kFull.id, nama: kFull.nama, peran: kFull.peran || x.peran || 'keluarga' });
        if (x.tipe === 'pasangan' && !pasTrv) {
          pasTrv = { id: kFull.id, nama: kFull.nama, gender: kFull.gender, tampilan: kFull.tampilan };
        }
      });
    }
    var mulaiDiganti = !!(sgBrk && S.diri.stamina < 18);
    if (mulaiDiganti) kabarAuto.push('🔄 Karena stamina kamu rendah, ' + sgBrk.nama + ' langsung menyetir sejak awal.');
    T.trip = { lokAwal: (S.ojek && S.ojek.lokasi && S.ojek.lokasi.lat != null) ? { lat: S.ojek.lokasi.lat, lon: S.ojek.lokasi.lon, nama: S.ojek.lokasi.kecNama || '' } : null, dari: T.di, dariNama: (rc.jalur && rc.jalur.extraKmAwal && S.ojek && S.ojek.lokasi && S.ojek.lokasi.kecNama) ? ('Kec. ' + S.ojek.lokasi.kecNama) : '', ke: T.tujuan, tujuanDetail: T.tujuanDetail || null, tujuanNama: rc.nama, simpul: rc.jalur.simpul, ruas: rc.jalur.ruas, km: rc.km, idx: 0, kmRuas: 0, kmSelesai: 0, mulai: waktu(S), menitGerak: 0, menitHenti: 0, sisaKapal: 0,
      penumpangPasangan: pasTrv,
      pendampingKeluarga: pendKelList,
      pendampingAktifJml: paBrk ? paBrk.jumlah : 0,
      supirGanti: sgBrk ? { tipe: sgBrk.tipe, id: sgBrk.id, nama: sgBrk.nama, upah: upahSg } : null,
      sedangDiganti: mulaiDiganti,
      menitNyetirTerus: 0,
      menitSupirGanti: 0,
      wajibHenti: false,
      gigiMenit: [0, 0, 0, 0, 0, 0, 0], tarifKursi: rc.tarif, surge: rc.surge || infoSurge(S), tol: 0, kapal: 0, penalti: 0, penaltiTipe: { cepat: 0, santai: 0, biasa: 0 }, kejadian: [], bensin0: m.isi * Math.max(1, m.tangki || 40), bensinTerpakai: 0, peringatan: false, tolAsal: rc.tol,
      eventAktif: null, eventBerikutKm: Math.min(Math.max(18, rc.km * 0.28), 30 + Math.random() * 24), eventCount: 0, eventRiwayat: [], macetSampaiKm: 0, hatiHatiSampaiKm: 0, tipBonusEvent: 0, ratingBonusEvent: 0, kabinNyamanSkor: 0, kabinSample: 0 };
    T.status = 'jalan';
    var kabar = kabarAuto.concat(masukRuas(S));
    var ketIkut = [];
    if (pendKelList.length) ketIkut.push(pendKelList.map(function (k) { return k.nama; }).join(', '));
    if (sgBrk && sgBrk.tipe === 'npc') ketIkut.push(sgBrk.nama);
    return { ok: true, kabar: kabar, teks: 'Berangkat ke ' + rc.nama + (ketIkut.length ? ' bersama ' + ketIkut.join(' + ') : '') + (pnp ? ' & ' + pnp + ' penumpang.' : '.') };
  }
  function sinkronBatasNegara(S, simpulId, kabar) {
    var LN = g.KK_LN; if (!LN || !simpulId) return;
    var negBaru = LN.negaraKab(simpulId), lnS = LN.siapkan(S);
    var negLama = (S.sg && S.sg.diSG) ? 'sg' : (lnS && lnS.neg) || 'id';
    if (!negBaru || negBaru === negLama) return;
    if (negBaru === 'sg') {
      if (lnS) { lnS.neg = 'id'; lnS.batas = -1; }
      if (LN.setAksesLn) LN.setAksesLn('id');
      if (S.sg) { S.sg.diSG = true; S.sg.masuk = S.hari || 0; S.sg.batas = (S.hari || 0) + 30; g.KK_SG_AKSES = true; }
      if (kabar) kabar.push('🇸🇬 Melewati imigrasi Woodlands/Tuas masuk Singapura (mata uang SGD S$).');
      return;
    }
    if (S.sg && S.sg.diSG) { S.sg.diSG = false; g.KK_SG_AKSES = false; }
    if (negBaru === 'id') {
      if (lnS) { lnS.neg = 'id'; lnS.batas = -1; }
      if (LN.setAksesLn) LN.setAksesLn('id');
      if (kabar) kabar.push('🇮🇩 Melewati pos perbatasan kembali ke Indonesia (Rupiah).');
    } else if (lnS && LN.NEGARA[negBaru]) {
      var nCfg = LN.NEGARA[negBaru];
      lnS.neg = negBaru; lnS.masuk = S.hari || 0; lnS.batas = (S.hari || 0) + (nCfg.hari || 30);
      if (LN.setAksesLn) LN.setAksesLn(negBaru);
      if (kabar) kabar.push(nCfg.bendera + ' Memasuki ' + nCfg.nama + ' (izin ' + nCfg.hari + ' hari · mata uang wajib ' + nCfg.mata + ' ' + nCfg.simbol + ').');
    }
  }
  function masukRuas(S) {
    var T = S.travel, tr = T.trip, r = tr.ruas[tr.idx], kabar = [], pnp = T.antri.length;
    tr.kmRuas = 0;
    sinkronBatasNegara(S, tr.simpul[tr.idx], kabar);
    if (r.laut) {
      var kmM = (typeof r.kapalMobil === 'number' && isFinite(r.kapalMobil)) ? r.kapalMobil : Math.max(250000, Math.round(((r.km || 30) * 5500 + 350000) / 50000) * 50000);
      var kmO = (typeof r.kapalOrang === 'number' && isFinite(r.kapalOrang)) ? r.kapalOrang : Math.max(85000, Math.round((kmM * 0.34) / 10000) * 10000);
      var b = kmM + kmO * pnp, p = bayar(S, b, 'Kapal ' + R.nama(tr.simpul[tr.idx]) + ' ke ' + R.nama(tr.simpul[tr.idx + 1]));
      var jamLautSeg = (typeof r.jam === 'number' && isFinite(r.jam) && r.jam > 0) ? r.jam : Math.max(0.5, (r.km || 25) / 28);
      tr.kapal += p; tr.sisaKapal = Math.max(15, Math.round((jamLautSeg + 1) * 60)); T.status = 'kapal';
      kabar.push('Naik kapal penyeberangan ' + R.nama(tr.simpul[tr.idx]) + ' – ' + R.nama(tr.simpul[tr.idx + 1]) + '. Tiket mobil dan ' + pnp + ' penumpang ' + fmtUang(S, b) + '.');
    } else {
      T.status = 'jalan';
      if (r.tol > 0) {
        var ketTolT = 'Tol ' + R.nama(tr.simpul[tr.idx]) + ' – ' + R.nama(tr.simpul[tr.idx + 1]);
        /* P703: E-Toll International berlaku di tol seluruh 223 negara (saldo otomatis tampil & terpotong dalam mata uang negara yang dilintasi!) */
        var rEt = (g.KK_DIRI && g.KK_DIRI.pakaiEtoll) ? g.KK_DIRI.pakaiEtoll(S, r.tol, ketTolT) : { ok: false };
        if (rEt && rEt.ok) {
          tr.tol += r.tol;
          kabar.push(rEt.teks || ('🌐 E-Toll International: −' + fmtUang(S, r.tol) + ' otomatis.'));
        } else {
          var pt = bayar(S, r.tol, ketTolT);
          tr.tol += pt;
          kabar.push('Gerbang tol (' + ketTolT + '): saldo E-Toll Int\'l kurang, bayar otomatis ' + fmtUang(S, r.tol) + ' dari bank/kas.');
        }
      }
    }
    return kabar;
  }

  /* ---------- kecepatan ---------- */
  function macet(S) {
    var T = S.travel, tr = T.trip; if (!tr) return 1;
    var r = tr.ruas[tr.idx], sisa = r.km - tr.kmRuas, dekat = Math.min(tr.kmRuas, sisa);
    var kotaDekat = tr.kmRuas < sisa ? tr.simpul[tr.idx] : tr.simpul[tr.idx + 1];
    var ramai = (R.kota[kotaDekat] && R.kota[kotaDekat].ramai) || 1;
    if (dekat > 14 || ramai < 1.1) return 1;
    var jam = (S.menit % 1440) / 60, sibuk = (jam >= 6 && jam < 9.5) || (jam >= 16 && jam < 19.5);
    return sibuk ? 0.45 : 0.75;
  }
  function kecepatan(S) {
    var T = siapkan(S), rJalan = T.trip ? T.trip.ruas[T.trip.idx] : null;
    var kmPos = T.trip ? T.trip.kmRuas : null;
    var res = kecepatanRuas(S, rJalan, T.gigi || 3, true, null, kmPos);
    var v = res.kmh, ket = res.ket;
    var mc = macet(S);
    if (mc < 1) { v *= mc; if (!ket || res.tikungan) ket = (mc < 0.5 ? 'Macet parah masuk kota' : 'Jalan padat masuk kota') + (res.tikungan ? ' · tikungan' : '.'); }
    var diHotelTrv = !!(S && S.hotelAktif && S.hotelAktif.id);
    var berhentiLelah = !!(T.trip && T.trip.wajibHenti);
    if (berhentiLelah && S.diri && (S.diri.stamina || 0) >= 30) {
      T.trip.wajibHenti = false;
      T.trip.menitNyetirTerus = 0;
      berhentiLelah = false;
    }
    var berhentiEvent = !!(T.trip && T.trip.eventAktif && T.trip.eventAktif.wajibBerhenti);
    if (!berhentiEvent && T.trip && (T.trip.macetSampaiKm || 0) > (T.trip.kmSelesai || 0)) {
      v *= 0.52;
      ket = '🚧 Macet proyek jalan';
    } else if (!berhentiEvent && T.trip && (T.trip.hatiHatiSampaiKm || 0) > (T.trip.kmSelesai || 0)) {
      v = Math.min(v, 60);
      ket = '🛡️ Melaju hati-hati (cuaca buruk)';
    }
    if (diHotelTrv) ket = '🏨 Menginap di hotel (mobil parkir)';
    else if (berhentiLelah) ket = '😴 Wajib menepi berhenti (mengantuk/kelelahan)';
    else if (berhentiEvent) ket = (T.trip.eventAktif.jenis === 'ban_bocor') ? '🛞 Menepi darurat (ban bocor)' : ('🚔 Berhenti di pemeriksaan ' + (T.trip.eventAktif.petugas || 'petugas'));
    return { kmh: (diHotelTrv || berhentiEvent || (T.trip && (T.trip.mogokBbm || berhentiLelah))) ? 0 : Math.max(6, Math.round(v * 10) / 10), gigi: res.gigi, ket: ket, batasJalan: res.batasJalan, vmax: res.vmax, tikungan: !!res.tikungan };
  }
  function setGigi(S) {
    var T = siapkan(S);
    T.gigi = 3; return true;
  }

  /* ---------- selama jalan ---------- */
  function tambahKejadian(T, teks, denda, menit, penalti) {
    var tr = T.trip; tr.kejadian.push(teks); tr.penalti += penalti || 0; tr.menitHenti += menit || 0; T.lompat += menit || 0;
  }
  /* ---------- P668: Event Jalanan Dinamis Travel ---------- */
  function namaPolisiLokal(S) {
    var neg = (g.KK_LN && g.KK_LN.negaraAktif) ? g.KK_LN.negaraAktif(S) : 'id';
    if (neg === 'id') return 'Polantas RI';
    if (neg === 'de' || neg === 'at' || neg === 'ch') return 'Polizei';
    if (neg === 'jp') return 'Keisatsu (Polisi Jalan Raya)';
    if (neg === 'us' || neg === 'gb' || neg === 'au' || neg === 'ca' || neg === 'nz') return 'Highway Patrol';
    if (neg === 'fr' || neg === 'be') return 'Gendarmerie';
    if (neg === 'my' || neg === 'sg' || neg === 'bn') return 'Polis Trafik';
    if (neg === 'sa' || neg === 'ae' || neg === 'qa' || neg === 'kw' || neg === 'om') return 'Muroor (Traffic Police)';
    return 'Traffic Police';
  }
  function cobaMunculEventJalan(S, paksaJenis) {
    var T = S && S.travel, tr = T && T.trip;
    if (!T || !tr || T.status !== 'jalan') return null;
    if (tr.eventAktif && !paksaJenis) return null;
    if (!paksaJenis) {
      if ((tr.eventCount || 0) >= 3 || (tr.km || 0) < 25) return null;
      if ((tr.kmSelesai || 0) < (tr.eventBerikutKm || 30)) return null;
      if (((tr.km || 0) - (tr.kmSelesai || 0)) < 12) return null;
    }
    var riw = tr.eventRiwayat || [];
    var jenis = paksaJenis;
    if (!jenis) {
      var kandidat = [];
      if (T.antri.length > 0 || (tr.pendampingAktifJml || 0) > 0) kandidat.push('rest_area');
      kandidat.push('macet');
      kandidat.push('razia');
      var kbEv = infoKabin(S);
      var cuacaBuruk = hujan(S) || (kbEv && kbEv.suhuLuar <= 6);
      kandidat.push('cuaca');
      if (cuacaBuruk) kandidat.push('cuaca');
      var belum = kandidat.filter(function (k) { return riw.indexOf(k) < 0; });
      var pool = belum.length ? belum : kandidat;
      jenis = pool[Math.floor(Math.random() * pool.length)];
    }
    var ev = null, idUnik = jenis + '_' + Math.round(tr.kmSelesai || 0) + '_' + ((tr.eventCount || 0) + 1);
    if (jenis === 'rest_area') {
      ev = {
        id: idUnik, jenis: 'rest_area', wajibBerhenti: false,
        judul: '🚽 Penumpang Minta Mampir Rest Area',
        ket: 'Penumpang ingin ke toilet & beli camilan sebentar (15 menit). Singgah meningkatkan kepuasan & rating penumpang.',
        opsi: [
          { id: 'singgah', label: '☕ Singgah 15m (+Rating)', utama: true },
          { id: 'lanjut', label: '⏩ Lanjut Jalan' }
        ]
      };
    } else if (jenis === 'macet') {
      var biayaAlt = 35000 + Math.floor(Math.random() * 5) * 5000;
      ev = {
        id: idUnik, jenis: 'macet', wajibBerhenti: false, biayaAlt: biayaAlt,
        judul: '🚧 Kemacetan Proyek Jalan',
        ket: 'Ada perbaikan jalan di depan. Ambil jalur alternatif (' + fmtUang(S, biayaAlt) + ') atau antre pelan?',
        opsi: [
          { id: 'alternatif', label: '🛣️ Jalur Alternatif (' + fmtUang(S, biayaAlt) + ')', utama: true, biaya: biayaAlt },
          { id: 'tunggu', label: '🐢 Tetap di Jalur' }
        ]
      };
    } else if (jenis === 'razia') {
      var nmPol = namaPolisiLokal(S);
      ev = {
        id: idUnik, jenis: 'razia', wajibBerhenti: true, petugas: nmPol,
        judul: '🚔 Pemeriksaan ' + nmPol,
        ket: 'Petugas menghentikan mobil untuk mengecek SIM A, pajak kendaraan, dan kelayakan jalan.',
        opsi: [
          { id: 'periksa', label: '🪪 Tunjukkan Surat & Cek Mobil', utama: true }
        ]
      };
    } else if (jenis === 'ban_bocor') {
      var banMapB = (g.KK_MOBIL && g.KK_MOBIL.siapkanBan && S.mobil) ? g.KK_MOBIL.siapkanBan(S.mobil) : null;
      var posB = ['fl', 'fr', 'rl', 'rr'][Math.floor(Math.random() * 4)];
      var lblPos = { fl: 'Depan Kiri (FL)', fr: 'Depan Kanan (FR)', rl: 'Belakang Kiri (RL)', rr: 'Belakang Kanan (RR)' }[posB];
      if (banMapB && banMapB[posB]) banMapB[posB].bocor = true;
      ev = {
        id: idUnik, jenis: 'ban_bocor', wajibBerhenti: true, posBan: posB, petugas: 'Ban Bocor',
        judul: '🛞 Ban ' + lblPos + ' Bocor di Jalan!',
        ket: 'Mobil menepi darurat. Pilih tambal tubeless cepat (' + fmtUang(S, 55000) + ') atau masuk bengkel ganti ban baru sesuai brand & posisi.',
        opsi: [
          { id: 'tambal', label: '🔧 Tambal Ban (' + fmtUang(S, 55000) + ')', utama: true },
          { id: 'bengkel', label: '🛞 Bengkel & Ganti Ban' }
        ]
      };
    } else {
      var kbC = infoKabin(S), salju = !!(kbC && kbC.suhuLuar <= 2);
      ev = {
        id: idUnik, jenis: 'cuaca', wajibBerhenti: false, salju: salju,
        judul: salju ? '❄️ Jalan Licin & Badai Salju' : '🌧️ Kabut Tebal & Angin Kencang',
        ket: 'Jarak pandang menipis di ruas ini. Kurangi kecepatan ke 60 km/j agar aman atau tetap melaju normal?',
        opsi: [
          { id: 'hati', label: '🛡️ Hati-hati 60 km/j (+Aman)', utama: true },
          { id: 'gas', label: '⚡ Tetap Gas Normal' }
        ]
      };
    }
    tr.eventAktif = ev;
    tr.eventCount = (tr.eventCount || 0) + 1;
    if (riw.indexOf(jenis) < 0) riw.push(jenis);
    tr.eventRiwayat = riw;
    tr.eventBerikutKm = (tr.kmSelesai || 0) + 42 + Math.random() * 38;
    return ev;
  }
  function jawabEventJalan(S, pilihan) {
    var T = S && S.travel, tr = T && T.trip;
    if (!T || !tr || !tr.eventAktif) return 'Tidak ada kejadian jalan aktif.';
    var ev = tr.eventAktif, jmlPnp = Math.max(1, T.antri.length);
    var res = { ok: true, menit: 0, teks: '' };
    if (ev.jenis === 'rest_area') {
      if (pilihan === 'singgah') {
        segarUdaraKabin(S);
        if (S.diri) {
          S.diri.kebelet = 0;
          S.diri.stamina = Math.min(KK_STAMINA_MAKS(S), (S.diri.stamina || 0) + 5);
          S.diri.minum = Math.min(100, (S.diri.minum || 0) + 12);
        }
        tr.ratingBonusEvent = (tr.ratingBonusEvent || 0) + 0.25;
        tr.menitHenti += 15;
        tr.kejadian.push('☕ Singgah 15 menit di Rest Area sesuai permintaan penumpang (kabin segar, penumpang makin puas).');
        res.menit = 15;
        res.teks = '☕ Mampir Rest Area 15 menit — penumpang senang (+rating), udara kabin kembali 100% segar!';
      } else {
        tr.penalti = (tr.penalti || 0) + 0.2;
        tr.kejadian.push('⏩ Tidak jadi mampir Rest Area demi mengejar waktu.');
        res.teks = '⏩ Lanjut jalan tanpa mampir — perjalanan lebih cepat, sebagian penumpang agak kecewa.';
      }
    } else if (ev.jenis === 'macet') {
      if (pilihan === 'alternatif') {
        var biayaAlt = ev.biayaAlt || 40000;
        if (dana(S) < biayaAlt) {
          tr.macetSampaiKm = (tr.kmSelesai || 0) + 18;
          tr.kejadian.push('🚧 Dana kurang untuk jalur alternatif — terpaksa antre macet proyek jalan.');
          res.teks = 'Dana tidak cukup (' + fmtUang(S, biayaAlt) + ') — terpaksa antre di jalur proyek (kecepatan melambat sementara).';
        } else {
          bayar(S, biayaAlt, 'Jalur alternatif hindari macet');
          tr.ratingBonusEvent = (tr.ratingBonusEvent || 0) + 0.15;
          tr.kejadian.push('🛣️ Lewat jalur alternatif (' + fmtUang(S, biayaAlt) + ') — bebas macet, penumpang puas!');
          res.teks = '🛣️ Mengambil jalur alternatif (' + fmtUang(S, biayaAlt) + ') — jalan lancar & penumpang mengapresiasi (+rating)!';
        }
      } else {
        tr.macetSampaiKm = (tr.kmSelesai || 0) + 18;
        tr.kejadian.push('🚧 Antre di kemacetan proyek jalan sepanjang 18 km (hemat biaya).');
        res.teks = '🐢 Tetap di jalur utama — kecepatan turun sementara sekitar 18 km ke depan.';
      }
    } else if (ev.jenis === 'razia') {
      var nmPol = ev.petugas || namaPolisiLokal(S);
      var punyaSimA = !!(S.surat && S.surat.simA);
      var telatPajak = !!(S.mobil && g.KK_MOBIL && g.KK_MOBIL.tagihanPajak && g.KK_MOBIL.tagihanPajak(S) > 0);
      var telatServis = (g.KK_MOBIL && g.KK_MOBIL.telatServis) ? g.KK_MOBIL.telatServis(S) : 0;
      var pelanggaran = [];
      if (!punyaSimA) pelanggaran.push('belum punya SIM A');
      if (telatPajak) pelanggaran.push('pajak kendaraan menunggak');
      if (telatServis > 4000) pelanggaran.push('servis kendaraan terlewat ' + Math.round(telatServis) + ' km');
      if (!pelanggaran.length) {
        tr.ratingBonusEvent = (tr.ratingBonusEvent || 0) + 0.2;
        tr.menitHenti += 5;
        tr.kejadian.push('✅ Lolos pemeriksaan ' + nmPol + ' — SIM A, pajak & kondisi mobil lengkap.');
        res.menit = 5;
        res.teks = '✅ Surat & kondisi mobil lengkap! Petugas ' + nmPol + ' memuji kedisiplinanmu (+rating).';
      } else {
        var dendaR = Math.min(500000, pelanggaran.length * 250000);
        var terbayar = bayar(S, dendaR, 'Tilang pemeriksaan ' + nmPol);
        tr.penalti = (tr.penalti || 0) + 0.25;
        tr.menitHenti += 15;
        tr.kejadian.push('🚔 Kena tilang ' + nmPol + ' (' + pelanggaran.join(', ') + ') · denda ' + fmtUang(S, terbayar || dendaR) + '.');
        res.menit = 15;
        res.teks = '🚔 Ditegur ' + nmPol + ' (' + pelanggaran.join(', ') + '). Denda ' + fmtUang(S, terbayar || dendaR) + ' · telat 15 menit.';
      }
    } else if (ev.jenis === 'ban_bocor') {
      if (pilihan === 'tambal') {
        var rTb = (g.KK_MOBIL && g.KK_MOBIL.tambalBan) ? g.KK_MOBIL.tambalBan(S, ev.posBan) : null;
        if (rTb && rTb.ok) {
          tr.menitHenti += rTb.menit || 15;
          tr.kejadian.push(rTb.teks);
          res.menit = rTb.menit || 15;
          res.teks = rTb.teks + ' Mobil siap melaju lagi.';
        } else {
          return typeof rTb === 'string' ? rTb : 'Saldo tidak cukup untuk tambal ban.';
        }
      } else {
        return { ok: true, bukaBengkel: true, posBan: ev.posBan, menit: 0, teks: 'Membuka Bengkel Jalanan & Ganti Ban...' };
      }
    } else if (ev.jenis === 'cuaca') {
      if (pilihan === 'hati') {
        tr.hatiHatiSampaiKm = (tr.kmSelesai || 0) + 22;
        tr.ratingBonusEvent = (tr.ratingBonusEvent || 0) + 0.2;
        tr.kejadian.push('🛡️ Menurunkan kecepatan ke 60 km/j saat cuaca buruk — penumpang merasa aman.');
        res.teks = '🛡️ Mengemudi hati-hati (maks 60 km/j) selama 22 km ke depan — penumpang merasa sangat aman (+rating)!';
      } else {
        if (S.diri) S.diri.stamina = Math.max(0, (S.diri.stamina || 0) - 4);
        tr.penalti = (tr.penalti || 0) + 0.15;
        tr.kejadian.push('⚡ Tetap melaju normal menerjang cuaca buruk (stamina terkuras & penumpang tegang).');
        res.teks = '⚡ Tetap melaju normal — butuh konsentrasi ekstra (−4 stamina, sebagian penumpang sedikit tegang).';
      }
    }
    tr.eventAktif = null;
    return res;
  }

  function langkahJalan(S, dMenit) {
    var T = S.travel, tr = T.trip, m = S.mobil, kabar = [];
    if (!m) { T.status = 'tunggu'; T.trip = null; return ['Mobil tidak ada, perjalanan dibatalkan.']; }
    var r = tr.ruas[tr.idx], kdR = R.infoKondisi ? R.infoKondisi(r) : { boros: 1, risikoBan: 1 }, v = kecepatan(S), gi = gigiObj(v.gigi, S), km = Math.min(v.kmh * dMenit / 60, r.km - tr.kmRuas);
    var kmlL = Math.max(1, m.kml || 12), tangkiL = Math.max(1, m.tangki || 40);
    var infBanL = (g.KK_MOBIL && g.KK_MOBIL.infoBan) ? g.KK_MOBIL.infoBan(S) : null;
    var liter = km / kmlL * gi.boros * (kdR.boros || 1) * faktorBbmKabin(S, v.kmh) * (infBanL ? infBanL.hematBbm : 1);
    var evM = m.bbm === 'listrik';
    /* P559: BBM habis → kendaraan BERHENTI di pinggir jalan (bukan diderek otomatis). Pemain beli BBM eceran ala warung Madura (isiEceran) atau panggil derek (panggilDerek). */
    if (S && S.hotelAktif && S.hotelAktif.id) {
      tr.menitHenti += dMenit;
      return kabar;
    }
    if (tr.mogokBbm) {
      if (m.isi * tangkiL >= 1) { tr.mogokBbm = false; kabar.push('Mesin hidup lagi. Lanjut jalan.'); }
      else { tr.menitHenti += dMenit; return kabar; }
    }
    if (tr.eventAktif && tr.eventAktif.wajibBerhenti) {
      tr.menitHenti += dMenit;
      return kabar;
    }
    var d = S.diri, w = waktu(S);
    /* P600 + P640: Logika wajib berhenti saat kelelahan/mengantuk (hanya saat stamina < 30%) & gantian supir pengganti */
    if (tr.wajibHenti) {
      if (tr.sedangDiganti && tr.supirGanti) {
        tr.wajibHenti = false;
      } else if ((d.stamina || 0) >= 30) {
        tr.wajibHenti = false;
        tr.menitNyetirTerus = 0;
        kabar.push('Kondisi sudah segar setelah beristirahat. Mobil kembali melaju.');
      } else {
        tr.menitHenti += dMenit;
        return kabar;
      }
    }
    if (tr.sedangDiganti && tr.supirGanti) {
      /* Supir pengganti menyetir: pemain istirahat & stamina pulih di kursi penumpang */
      d.stamina = Math.min(KK_STAMINA_MAKS(S), (d.stamina || 0) + dMenit * 0.32);
      tr.menitNyetirTerus = 0;
      tr.menitSupirGanti = (tr.menitSupirGanti || 0) + dMenit;
      if (d._melekSejak != null) d._melekSejak = null;
      if ((d.stamina || 0) >= 88 && tr.menitSupirGanti >= 180) {
        tr.sedangDiganti = false;
        tr.menitSupirGanti = 0;
        kabar.push('🛞 Stamina kamu sudah pulih (' + Math.round(d.stamina) + '%) — giliran kamu mengambil alih kemudi dari ' + tr.supirGanti.nama + '.');
      }
    } else {
      tr.menitNyetirTerus = (tr.menitNyetirTerus || 0) + dMenit;
      if ((d.stamina || 0) < 30) {
        if (tr.supirGanti) {
          tr.sedangDiganti = true;
          tr.menitSupirGanti = 0;
          tr.menitNyetirTerus = 0;
          kabar.push('🔄 Stamina di bawah 30% (mulai lelah/mengantuk) — ' + tr.supirGanti.nama + ' mengambil alih kemudi! Kamu istirahat sambil perjalanan terus berlanjut.');
        } else {
          tr.wajibHenti = true;
          kabar.push('😴 Stamina di bawah 30% — kamu mulai mengantuk & kelelahan! Mobil WAJIB menepi berhenti. Istirahat, masuk hotel, atau bawa Supir Pengganti.');
          return kabar;
        }
      }
    }
    if (m.isi * tangkiL < liter + 0.2) {
      tr.mogokBbm = true; tr.mogokMulai = waktu(S);
      kabar.push(evM ? '🔋 Baterai mobil habis! Kendaraan berhenti di pinggir jalan. Numpang cas di warung terdekat atau panggil derek.' : '⛽ Bensin habis! Kendaraan berhenti di pinggir jalan. Beli bensin eceran di warung terdekat atau panggil derek.');
      return kabar;
    }
    m.isi = Math.max(0, m.isi - liter / tangkiL); tr.bensinTerpakai = (tr.bensinTerpakai || 0) + liter; m.km += km;
    if (g.KK_TANKI && g.KK_TANKI.ausServisBbm) g.KK_TANKI.ausServisBbm(m, km);
    /* P674: Catat kotor & aus perjalanan Travel sesuai kondisi ruas jalan nyata (aspal/tol/hujan/rusak/tanah) */
    if (km > 0 && g.KK_REAL && g.KK_REAL.catatAusPerjalanan) {
      var kMdTr = (r && r.kondisi) || (r && r.tol > 0 ? 'tol' : 'mulus');
      var ausTr = kMdTr === 'tanah' ? 2.5 : kMdTr === 'rusak' ? 1.9 : kMdTr === 'bergelombang' ? 1.35 : 0.85;
      g.KK_REAL.catatAusPerjalanan(S, 'mobil', km, { kode: kMdTr, aus: ausTr });
    }
    tr.kmRuas += km; tr.kmSelesai += km; tr.menitGerak += dMenit; tr.gigiMenit[v.gigi] += dMenit;
    /* P601: Simulasi kabin mobil (AC, suhu kabin, sirkulasi udara, 4 jendela & risiko hipotermia musim dingin) */
    var resKabin = langkahKabin(S, dMenit, v.kmh);
    if (resKabin && resKabin.kabar && resKabin.kabar.length) kabar = kabar.concat(resKabin.kabar);
    if (resKabin && resKabin.fatal) return kabar;
    /* P668 + P672: Sampling kenyamanan kabin (pakai kbSamp.suhu yg benar!) & pemicu event jalanan dinamis */
    var kbSamp = infoKabin(S);
    if (kbSamp) {
      var suhuKb = typeof kbSamp.suhu === 'number' ? kbSamp.suhu : 23;
      var skorKb = (!kbSamp.pengap && !kbSamp.bahayaDingin && suhuKb >= 18 && suhuKb <= 27) ? 1
        : (!kbSamp.pengap && suhuKb >= 15 && suhuKb <= 30) ? 0.6 : 0.15;
      tr.kabinNyamanSkor = (tr.kabinNyamanSkor || 0) + skorKb;
      tr.kabinSample = (tr.kabinSample || 0) + 1;
    }
    var evBaru = cobaMunculEventJalan(S);
    if (evBaru) kabar.push(evBaru.judul + ' — pilih tindakan di panel perjalanan!');
    var jamFrac = dMenit / 60, r2 = Math.random();
    var isTolRuas = !!(r && (r.kondisi === 'tol' || (r.tol || 0) > 0));
    var ngebutBatas = isTolRuas ? (v.gigi === 5 && v.kmh > Math.max(155, Math.round((v.vmax || 170) * 0.81))) : (v.gigi === 5 && v.kmh > 135);
    var lvRemIns = (m && m.upg && m.upg.rem) || 0;
    var modIns = (m && m.modif) || {};
    var fRisikoIns = Math.max(0.18, (1 - lvRemIns * 0.14) * (modIns.bbk_brembo ? 0.75 : 1) * (modIns.dashcam_adas ? 0.65 : 1));
    if (ngebutBatas && r2 < 0.008 * jamFrac * fRisikoIns) {
      var denda = bayar(S, 500000, 'Tilang kecepatan'); tambahKejadian(T, 'Kena tilang karena ngebut. Denda ' + rp(denda) + '.', denda, 15, 0.4);
      kabar.push('Kena tilang ngebut, denda ' + rp(denda) + '.');
    } else if (ngebutBatas && r2 < 0.011 * jamFrac * fRisikoIns) {
      var rusak = bayar(S, window.KK_HARGA ? window.KK_HARGA(S, 2000000) : 2000000, 'Perbaikan senggolan jalan'); tambahKejadian(T, 'Senggolan saat ngebut. Perbaikan ' + rp(rusak) + '.', rusak, 40, 1.5);
      kabar.push('Mobil menyenggol pembatas saat ngebut. Perbaikan ' + rp(rusak) + '.');
    } else if (!tr.eventAktif && r2 < (0.002 * (kdR.risikoBan || 1) * (infBanL ? infBanL.risikoBocor : 1) + (g.KK_MOBIL.telatServis(S) / 2500) * 0.01) * jamFrac) {
      var evBan = cobaMunculEventJalan(S, 'ban_bocor');
      if (evBan) kabar.push('🛞 ' + evBan.judul + ' — pilih tambal ban atau masuk bengkel ganti ban baru!');
    }
    if (w >= (T.peringatanLagi || 0) && (d.kenyang < 22 || d.minum < 22)) { T.peringatanLagi = w + 150; kabar.push((d.minum < d.kenyang ? 'Kamu mulai haus.' : 'Kamu mulai lapar.') + ' Berhenti di rumah makan.'); }
    /* henti otomatis hanya untuk lapar/haus darurat (kelelahan/ngantuk ditangani oleh P600 wajibHenti / supirGanti) */
    if (w >= (T.jedaAuto || 0)) {
      var auto = (d.kenyang <= 6 || d.minum <= 6) ? 'makan' : null;
      if (auto) {
        var h = ISTI(S, auto); if (!(h && h.ok) && auto === 'makan') h = ISTI(S, 'menepi');
        if (h && h.ok) { T.lompat += h.menit; kabar.push('Kamu berhenti otomatis: ' + h.teks); }
        T.jedaAuto = w + ((h && h.ok) ? h.menit : 0) + 45;
        return kabar;
      }
    }
    if (tr.kmRuas >= r.km - 1e-6) {
      tr.idx++;
      if (tr.idx >= tr.ruas.length) return kabar.concat(selesaiTrip(S));
      kabar.push('Tiba di ' + R.nama(tr.simpul[tr.idx]) + '.'); kabar = kabar.concat(masukRuas(S));
    }
    return kabar;
  }
  function langkahKapal(S, dMenit) {
    var T = S.travel, tr = T.trip, kabar = [], d = S.diri;
    if (!tr || !tr.ruas || tr.idx >= tr.ruas.length) { T.status = 'tunggu'; return tr ? selesaiTrip(S) : []; }
    if (!isFinite(tr.sisaKapal) || isNaN(tr.sisaKapal)) tr.sisaKapal = 0;
    tr.sisaKapal -= dMenit; tr.menitGerak += dMenit;
    d.stamina = Math.min(KK_STAMINA_MAKS(S), d.stamina + dMenit * 0.18); /* tidur di kapal */
    if (tr.sisaKapal <= 0) {
      var ruasLautTadi = tr.ruas[tr.idx];
      tr.kmSelesai += (ruasLautTadi && ruasLautTadi.km) || 0; tr.idx++; T.status = 'jalan';
      /* P684: Untuk save lama yang sedang di tengah kapal & berakhir langsung di ruas laut, tambahkan segmen keluar pelabuhan agar tetap berkendara ke pusat kota tujuan! */
      if (tr.idx >= tr.ruas.length && ruasLautTadi && ruasLautTadi.laut && !ruasLautTadi.lokalDesa) {
        var tujPel = tr.simpul[tr.idx] || tr.tujuan;
        var kmKeluarPel = hashKotaKm(tujPel, 15, 8);
        tr.ruas.push({
          a: tujPel, b: tujPel, km: kmKeluarPel, tol: 0, laut: false, jam: 0, kapalMobil: 0, kapalOrang: 0,
          jalan: 'Keluar Pelabuhan ' + R.nama(tujPel) + ' menuju Pusat Kota / Pool',
          kondisi: 'mulus', aksesPelabuhan: 'tiba'
        });
        tr.simpul.push(tujPel);
        tr.km = Math.round(((tr.km || 0) + kmKeluarPel) * 10) / 10;
      }
      if (tr.idx >= tr.ruas.length) return selesaiTrip(S);
      kabar.push('⛴️ Kapal sandar di Pelabuhan ' + R.nama(tr.simpul[tr.idx]) + ' — lanjut berkendara ke tujuan.'); kabar = kabar.concat(masukRuas(S));
    }
    return kabar;
  }
  /* P598: Tidur / Sewa Kamar Kabin di Kapal Penyeberangan — skip sampai sandar atau maks 5 jam (300 mnt) */
  function tidurDiKapal(S, mode) {
    var T = S && S.travel, tr = T && T.trip, d = S && S.diri;
    if (!T || !T.aktif || T.status !== 'kapal' || !tr || (tr.sisaKapal || 0) <= 0) {
      return 'Kamu tidak sedang berada di atas kapal penyeberangan.';
    }
    var pasTrv = (g.KK_DIRI && g.KK_DIRI.pasanganIkutTravel) ? g.KK_DIRI.pasanganIkutTravel(S) : null;
    var isKamar = mode === 'kamar';
    var hargaKamar = isKamar ? (pasTrv ? 250000 : 150000) : 0;
    if (hargaKamar > 0) {
      if (dana(S) < hargaKamar) return 'Uang tidak cukup untuk sewa kamar kabin kapal (' + fmtUang(S, hargaKamar) + ').';
      if (bayar(S, hargaKamar, 'Sewa Kamar Kabin Kapal' + (pasTrv ? ' bersama ' + pasTrv.nama : '')) <= 0) {
        return 'Uang tidak cukup untuk sewa kamar kabin kapal (' + fmtUang(S, hargaKamar) + ').';
      }
    }
    var sisaSebelum = Math.max(1, tr.sisaKapal || 0);
    var skipMenit = Math.min(300, Math.ceil(sisaSebelum));
    var sampaiPelabuhan = sisaSebelum <= 300;
    var maxStK = Math.max(100, g.KK_STAMINA_MAKS ? g.KK_STAMINA_MAKS(S) : 100);
    var kygAwal = d.kenyang || 50, mnmAwal = d.minum || 50;
    if (isKamar) {
      d.stamina = maxStK;
      d.kesehatan = Math.min(100, (d.kesehatan == null ? 100 : d.kesehatan) + 12);
      if (pasTrv) {
        pasTrv.bahagia = Math.min(100, (pasTrv.bahagia || 75) + 12);
        pasTrv.perasaan = Math.min(100, (pasTrv.perasaan || 75) + 8);
      }
    } else {
      d.stamina = Math.min(maxStK, (d.stamina || 0) + Math.round(skipMenit * 0.28));
    }
    var akhirTdr = (S.hari || 0) * 1440 + Math.floor(S.menit || 0) + skipMenit;
    d.riwayatTidur = (d.riwayatTidur || []).concat([{ akhir: akhirTdr, jam: Math.round((skipMenit / 60) * 10) / 10 }]).slice(-4);
    d._melekSejak = null;
    tr.wajibHenti = false;
    tr.menitNyetirTerus = 0;
    /* P669: Metabolisme saat tidur di kapal lebih hemat (35%) & hindari stuck sisaKapal pecahan */
    var tidurMetab = Math.min(90, Math.max(5, Math.round(skipMenit * 0.35)));
    var kabarDiri = (g.KK_DIRI && g.KK_DIRI.jalan) ? g.KK_DIRI.jalan(S, tidurMetab) : [];
    if (kygAwal >= 20) d.kenyang = Math.max(18, d.kenyang || 18);
    if (mnmAwal >= 20) d.minum = Math.max(18, d.minum || 18);
    if (sampaiPelabuhan) tr.sisaKapal = Math.min(tr.sisaKapal, skipMenit);
    var kabarKapal = langkahKapal(S, skipMenit);
    T.lompat = 0;
    var durTeks = skipMenit >= 60 ? (Math.floor(skipMenit / 60) + 'j ' + (skipMenit % 60 ? (skipMenit % 60) + 'm' : '')) : (skipMenit + ' menit');
    return {
      ok: true,
      menit: skipMenit,
      sampai: sampaiPelabuhan,
      mode: isKamar ? 'kamar' : 'dek',
      biaya: hargaKamar,
      kabar: (kabarDiri || []).concat(kabarKapal || []),
      teks: (isKamar ? ('🛏️ Tidur nyenyak di Kamar Kabin Kapal' + (pasTrv ? ' bersama ' + pasTrv.nama : '') + ' (' + fmtUang(S, hargaKamar) + ')') : '😴 Tidur di Dek Kapal') +
        ' selama ' + durTeks.trim() + (sampaiPelabuhan ? ' — kapal sudah sandar di pelabuhan!' : ' — kapal masih berlayar (sisa ' + Math.max(0, Math.ceil(tr.sisaKapal || 0)) + ' menit).')
    };
  }
  function jalan(S, dMenit) {
    var T = S.travel; if (!T || !T.aktif) return [];
    if (T.status === 'tunggu') {
      if (T.tujuan && T.antri.length < kursi(S) && waktu(S) >= T.berikut) {
        var pb = penumpangBaru(S);
        T.antri.push(pb); T.berikut = waktu(S) + jeda(S, T.tujuan);
        return ['🧳 ' + pb.nama + ' naik ke mobil (' + T.antri.length + '/' + kursi(S) + ' kursi).'];
      }
      return [];
    }
    if (!T.trip) { T.status = 'tunggu'; return []; }
    var resJ = T.status === 'kapal' ? langkahKapal(S, dMenit) : langkahJalan(S, dMenit);
    /* P677: Selalu sinkronkan kotaLokasi mobil aktif dengan kota koridor perjalanan saat ini agar Cuci Steam/Bengkel/SPBU tidak pernah mengira mobil tertinggal di kota sebelumnya! */
    if (T.aktif && T.trip && S.mobil) {
      var fNowT = fase(S);
      var kNowT = (fNowT && fNowT.lokSekarang && fNowT.lokSekarang.kabId) || T.di;
      if (kNowT) {
        S.mobil.kotaLokasi = kNowT;
        if (S.armadaMobil && S.armadaMobil[S.mobilAktif || 0]) S.armadaMobil[S.mobilAktif || 0].kotaLokasi = kNowT;
      }
    }
    return resJ;
  }

  /* ---------- istirahat ---------- */
  function ISTI(S, jenis) {
    var T = siapkan(S), x = R.istirahat[jenis], d = S.diri; if (!x) return 'Pilihan tidak ada.';
    var pnp = T.antri.length, tr = T.trip && T.status !== 'tunggu';
    if (T.status === 'kapal') return 'Kamu sedang di kapal. Tidur saja, badan otomatis pulih.';
    if (jenis === 'penginapan' && tr && pnp) {
      if (!T.konfirmasiInap) { T.konfirmasiInap = true; return 'Ada ' + pnp + ' penumpang di mobil. Menginap 7 jam membuat mereka kesal dan nilai turun. Tekan lagi untuk tetap menginap.'; }
    }
    T.konfirmasiInap = false;
    var pasTrvIst = (g.KK_DIRI && g.KK_DIRI.pasanganIkutTravel) ? g.KK_DIRI.pasanganIkutTravel(S) : null;
    var isMakanMinumIst = (jenis === 'makan' || jenis === 'kopi' || (x.kenyang || 0) > 0 || (x.minum || 0) > 0);
    var biayaIst = (x.biaya || 0) * (pasTrvIst && isMakanMinumIst ? 2 : 1);
    if (biayaIst > 0) {
      if (!S._metodeBayar && dana(S) < biayaIst) return 'Uang tidak cukup (' + fmtUang(S, biayaIst) + (pasTrvIst && isMakanMinumIst ? ' · 2× berdua ' + pasTrvIst.nama : '') + ').';
      if (bayar(S, biayaIst, (jenis === 'makan' ? 'Makan di rumah makan' : x.nama) + (pasTrvIst && isMakanMinumIst ? ' (2× berdua ' + pasTrvIst.nama + ')' : '')) <= 0) return 'Uang tidak cukup (' + fmtUang(S, biayaIst) + ').';
    }
    if (pasTrvIst && isMakanMinumIst) pasTrvIst.bahagia = Math.min(100, (pasTrvIst.bahagia || 75) + 3);
    if (x.kenyang) d.kenyang = Math.min(100, d.kenyang + x.kenyang); if (x.minum) d.minum = Math.min(100, d.minum + x.minum);
    d.stamina = Math.min(KK_STAMINA_MAKS(S), d.stamina + (x.stamina || 0) + (x.melek || 0));
    if (tr) {
      var t2 = T.trip; t2.menitHenti += x.menit;
      if ((x.stamina || 0) > 0 || jenis === 'rehat' || jenis === 'menepi' || jenis === 'penginapan') {
        t2.menitNyetirTerus = 0;
        if (d.stamina >= 30) t2.wajibHenti = false;
      }
      if (pnp) {
        if (jenis === 'penginapan') { t2.penalti += 1.5; t2.kejadian.push('Menginap 7 jam di tengah perjalanan.'); }
        else if (jenis === 'rehat') { t2.penaltiTipe.cepat += 1.5; t2.penaltiTipe.biasa += 0.4; }
        else if (jenis === 'makan') { t2.penalti -= 0.2; }
      }
    }
    return { ok: true, menit: x.menit, biaya: biayaIst, teks: x.nama + ' selesai (' + (x.menit >= 60 ? (x.menit / 60).toLocaleString('id-ID') + ' jam' : x.menit + ' menit') + (biayaIst ? ', ' + fmtUang(S, biayaIst) + (pasTrvIst && isMakanMinumIst ? ' · 2× berdua ' + pasTrvIst.nama : '') : '') + ').' };
  }
  function segarUdaraKabin(S) {
    if (!S || !S.mobil) return;
    var k = siapkanKabin(S);
    k.udara = 100;
    k.menitDinginBuka = 0;
  }
  function istirahat(S, jenis) { segarUdaraKabin(S); return ISTI(S, jenis); }
  /* P559: BBM eceran ala warung Madura (botol/jerigen) — lebih mahal dari SPBU, tapi ada di mana saja. */
  function infoEceran(S) {
    var m = S.mobil; if (!m) return null;
    var evM = m.bbm === 'listrik', tangkiL = Math.max(1, m.tangki || 40), kosong = Math.max(0, Math.round((tangkiL - m.isi * tangkiL) * 10) / 10);
    var dasar = 0;
    try { dasar = evM ? 3500 : (g.KK_MOTOR && g.KK_MOTOR.hargaBbm ? g.KK_MOTOR.hargaBbm(S, m.bbm) : 10000); } catch (e) { dasar = evM ? 3500 : 10000; }
    if (!(dasar > 0)) dasar = evM ? 3500 : (m.bbm === 'solar' ? 6800 : 10000);
    var harga = Math.round(dasar * (evM ? 1.8 : 1.35) / 500) * 500 + (evM ? 0 : 1000); /* eceran lebih mahal + ongkos botol */
    return { ev: evM, harga: harga, kosong: kosong, tangki: tangkiL, mogok: !!(S.travel && S.travel.trip && S.travel.trip.mogokBbm) };
  }
  function isiEceran(S, liter) {
    var m = S.mobil, T = S.travel; var inf = infoEceran(S); if (!inf) return 'Belum punya mobil.';
    if (inf.kosong < 0.5) return inf.ev ? 'Baterai sudah penuh.' : 'Tangki sudah penuh.';
    liter = Math.min(Math.max(1, +liter || 1), Math.max(1, Math.floor(inf.kosong)));
    var biaya = Math.round(liter * inf.harga / 100) * 100;
    if (!S._metodeBayar && dana(S) < biaya) return 'Uang tidak cukup (' + fmtUang(S, biaya) + ').';
    var bayarE = bayar(S, biaya, (inf.ev ? 'Numpang cas warung ' : 'BBM eceran warung ') + liter + (inf.ev ? ' kWh' : ' L'));
    if (bayarE <= 0) return 'Uang tidak cukup (' + fmtUang(S, biaya) + ').';
    m.isi = Math.min(1, m.isi + liter / inf.tangki);
    if (T && T.trip) { T.trip.menitHenti += 6; }
    if (T && T.trip && T.trip.mogokBbm && m.isi * inf.tangki >= 1) { T.trip.mogokBbm = false; }
    return { ok: true, menit: 6, teks: (inf.ev ? 'Numpang cas ' : 'Beli bensin eceran ') + liter + (inf.ev ? ' kWh, ' : ' L, ') + rp(bayarE) + '. Mesin siap jalan lagi.' };
  }
  function panggilDerek(S) {
    var T = S.travel, m = S.mobil; if (!m || !T || !T.trip) return 'Tidak sedang di perjalanan.';
    var evM = m.bbm === 'listrik', tangkiL = Math.max(1, m.tangki || 40);
    var derek = Math.min(750000, dana(S)); var bayarDerek = bayar(S, derek, evM ? 'Derek dan cas darurat' : 'Derek dan bensin darurat');
    m.isi = Math.min(1, m.isi + 8 / tangkiL); T.trip.mogokBbm = false;
    tambahKejadian(T, (evM ? 'Baterai habis di jalan. Derek ' : 'Bensin habis di jalan. Derek ') + rp(bayarDerek) + '.', bayarDerek, 90, 0.7);
    return { ok: true, menit: 90, teks: (evM ? 'Derek dan cas darurat ' : 'Derek dan bensin darurat ') + rp(bayarDerek) + ', telat sekitar 1,5 jam.' };
  }
  function isiBensin(S, liter) {
    var m = S.mobil; if (!m) return 'Belum punya mobil.';
    var r = g.KK_MOBIL.isiBensin(S, m.bbm, liter); if (!r || !r.ok) return r;
    if (S.travel.trip) S.travel.trip.menitHenti += 10;
    return { ok: true, menit: 10, teks: (m.bbm === 'listrik' ? 'Cas ' : 'Isi ') + r.liter.toLocaleString('id-ID') + (m.bbm === 'listrik' ? ' kWh, ' : ' liter, ') + rp(r.biaya) + '.' };
  }

  /* ---------- tiba dan penilaian ---------- */
  function selesaiTrip(S) {
    var T = S.travel, tr = T.trip, kabar = [], pnp = T.antri.length, total = 0, tip = 0, sumNilai = 0, rinci = [];
    var menitTotal = (waktu(S) - tr.mulai) + (T.lompat || 0); if (menitTotal < 1) menitTotal = tr.menitGerak + tr.menitHenti;
    /* waktu tempuh ideal sesuai kondisi jalan & kapal sebenarnya (patokan Level 4) */
    var jamIdeal = 0;
    tr.ruas.forEach(function (rr) {
      if (rr.laut) jamIdeal += rr.jam + 1;
      else jamIdeal += rr.km / kecepatanRuas(S, rr, 4, false, false).kmh;
    });
    var ideal = Math.max(30, jamIdeal * 60), telat = menitTotal / ideal;
    var gm = tr.gigiMenit, gerak = Math.max(1, tr.menitGerak), pangsa5 = (gm[5] + gm[6]) / gerak, pangsa6 = gm[6] / gerak, pangsa1 = (gm[1] + gm[2]) / gerak;
    /* P680: Penilaian kenyamanan kabin, kebersihan mobil, & bonus rating (tanpa tip dari penumpang) */
    var kabinAvg = (tr.kabinSample || 0) > 0 ? ((tr.kabinNyamanSkor || 0) / tr.kabinSample) : 0.85;
    var bonusKabin = kabinAvg >= 0.8 ? 0.2 : (kabinAvg < 0.45 ? -0.45 : 0);
    var kotorMbl = (S.mobil && typeof S.mobil.kotor === 'number') ? S.mobil.kotor : 0;
    var bonusBersih = kotorMbl <= 2.5 ? 0.1 : (kotorMbl >= 6.5 ? -0.35 : 0);
    var infBanS = (g.KK_MOBIL && g.KK_MOBIL.infoBan) ? g.KK_MOBIL.infoBan(S) : null;
    var upgTrip = (S.mobil && S.mobil.upg) || {};
    var modTrip = (S.mobil && S.mobil.modif) || {};
    var bonusUpgNyaman = (upgTrip.interior || 0) * 0.07 + (upgTrip.ac || 0) * 0.05 + (modTrip.peredam_kabin ? 0.10 : 0) + (modTrip.audio_hifi ? 0.06 : 0) + (modTrip.jok_kulit_vip ? 0.12 : 0);
    var bonusEv = Math.min(0.95, (tr.ratingBonusEvent || 0) + (infBanS ? infBanS.nyaman : 0) + bonusUpgNyaman);
    tip = 0;
    T.antri.forEach(function (p) {
      var n = 5 - tr.penalti - (tr.penaltiTipe[p.tipe] || 0) + bonusKabin + bonusBersih + bonusEv, bayarKursi = tr.tarifKursi, ket = '';
      if (p.tipe === 'cepat') {
        if (telat > 1.2) { n -= Math.min(3, (telat - 1.2) * 6); ket = 'minta cepat, merasa kelamaan'; }
        else { bayarKursi = Math.round(bayarKursi * 1.2 / 1000) * 1000; ket = 'minta cepat, puas (+20%)'; }
      } else if (p.tipe === 'santai') {
        if (pangsa5 > 0.45) { n -= Math.min(2, pangsa5 * 3); ket = 'minta santai, kurang nyaman karena ngebut'; }
        else { ket = 'minta santai, nyaman'; }
      } else {
        if (telat > 1.8) { n -= 1; ket = 'merasa kelamaan'; }
        if (pangsa5 > 0.85) n -= 0.3;
      }
      n = Math.max(1, Math.min(5, n)); sumNilai += n; total += bayarKursi; rinci.push({ nama: p.nama, tipe: p.tipe, nilai: Math.round(n * 10) / 10, bayar: bayarKursi, ket: ket, turun: p.turun || '' });
    });
    /* P668: Buat ulasan penumpang kontekstual berdasarkan pengalaman nyata di trip ini */
    var ulasanTrip = [];
    if (rinci.length) {
      var pUlas = rinci.slice(0, Math.min(2, rinci.length));
      var kjGab = (tr.kejadian || []).join(' ');
      pUlas.forEach(function (pu, idxU) {
        var teksU = '';
        if (pu.nilai >= 4.6) {
          if (idxU === 0 && kjGab.indexOf('Rest Area') >= 0) teksU = 'Mantap! Sopir mau mampir rest area sesuai permintaan, kabinnya juga nyaman banget.';
          else if (idxU === 0 && kjGab.indexOf('jalur alternatif') >= 0) teksU = 'Cerdas ambil jalur alternatif jadi bebas macet! Sampai tujuan on-time.';
          else if (idxU === 0 && kjGab.indexOf('60 km/j') >= 0) teksU = 'Sangat aman saat cuaca buruk, nyetirnya kalem & tidak ugal-ugalan. Recommended!';
          else if (kabinAvg >= 0.8 && kotorMbl <= 3.0) teksU = 'AC/suhu kabin pas & mobil bersih wangi banget! Bakal langganan travel ini.';
          else teksU = 'Perjalanan lancar, sopir ramah dan profesional. Bintang 5!';
        } else if (pu.nilai >= 3.7) {
          if (kotorMbl >= 6.0) teksU = 'Perjalanan oke, cuma mobilnya agak kotor — kalau dicuci pasti makin nyaman.';
          else if (kabinAvg < 0.55) teksU = 'Sampai dengan selamat, tapi suhu kabin sempat agak pengap/kurang pas.';
          else teksU = 'Cukup nyaman dan aman sampai tujuan, terima kasih Pak Sopir.';
        } else {
          if (kabinAvg < 0.45) teksU = 'Kabin terasa pengap dan kurang nyaman selama perjalanan, mohon perhatikan AC/jendela.';
          else if (telat > 1.35) teksU = 'Perjalanan terlalu lama dari jadwal yang dijanjikan.';
          else teksU = 'Kurang puas di perjalanan kali ini, semoga ke depan bisa lebih ditingkatkan.';
        }
        var uObj = { nama: pu.nama, bintang: pu.nilai, teks: teksU, rute: R.nama(tr.dari) + ' → ' + R.nama(tr.ke), hari: S.hari };
        ulasanTrip.push(uObj);
        T.ulasan.unshift(uObj);
      });
      if (T.ulasan.length > 20) T.ulasan.length = 20;
    }
    var tujuan = tr.ke, dari = tr.dari, bensin = tr.bensinTerpakai > 0 ? tr.bensinTerpakai : Math.max(0, tr.bensin0 - S.mobil.isi * S.mobil.tangki);
    sinkronBatasNegara(S, tujuan, kabar);
    segarUdaraKabin(S);
    var biayaPerjalanan = tr.tol + tr.kapal;
    var imAsal = (g.KK_LN && g.KK_LN.infoMataUang) ? g.KK_LN.infoMataUang(S, g.KK_LN.negaraKab(tujuan)) : null;
    if (pnp) {
      var bersihBayar = total + tip, bayarTunai = 0, bayarQris = 0;
      if (imAsal && imAsal.asing && g.KK_EKO && g.KK_EKO.terimaLn) {
        var nomMasukLn = g.KK_LN.dariRupiah(S, bersihBayar, imAsal);
        g.KK_EKO.terimaLn(S, imAsal.mata, nomMasukLn);
        bayarTunai = bersihBayar;
      } else {
        rinci.forEach(function (p) {
          if (Math.random() < 0.5 || !(g.KK_UANG && g.KK_UANG.terimaQris)) bayarTunai += p.bayar;
          else bayarQris += p.bayar;
        });
        bayarTunai += tip;
        if (bayarTunai > 0) S.uang.dompet = (S.uang.dompet || 0) + bayarTunai;
        if (bayarQris > 0 && g.KK_UANG && g.KK_UANG.terimaQris) g.KK_UANG.terimaQris(S, bayarQris);
      }
      var avg = sumNilai / pnp; T.rating = Math.round((T.rating * (1 - 0.12 * Math.min(1, pnp / 3)) + avg * 0.12 * Math.min(1, pnp / 3)) * 100) / 100;
      T.hariIni.trip++; T.hariIni.bersih += bersihBayar - biayaPerjalanan; T.total.trip++; T.total.bersih += bersihBayar - biayaPerjalanan;
      S.penghasilanBulanIni = (S.penghasilanBulanIni || 0) + Math.max(0, bersihBayar - biayaPerjalanan);
      if (S.mobil) {
        S.mobil.totalTrip = (S.mobil.totalTrip || 0) + 1;
        S.mobil.totalHasil = (S.mobil.totalHasil || 0) + Math.max(0, bersihBayar - biayaPerjalanan);
        S.mobil.biayaOpsTotal = (S.mobil.biayaOpsTotal || 0) + biayaPerjalanan;
      }
    }
    T.total.km += tr.km;
    S.hariIni.travel = (S.hariIni.travel || 0) + (pnp ? total + tip - biayaPerjalanan : -biayaPerjalanan);
    T.laporan = { dari: dari, dariNama: tr.dariNama || '', ke: tujuan, tujuanNama: tr.tujuanNama || R.nama(tujuan), km: tr.km, menit: Math.round(menitTotal), penumpang: rinci, pendapatan: total, tip: tip, tunai: bayarTunai || 0, qris: bayarQris || 0, tol: tr.tol, kapal: tr.kapal, bensinLiter: Math.round(bensin * 10) / 10, ev: !!(S.mobil && S.mobil.bbm === 'listrik'),
      mataTujuan: imAsal && imAsal.asing ? imAsal.mata : 'IDR',
      surge: tr.surge || null, ulasan: ulasanTrip,
      kejadian: tr.kejadian.slice(), rating: T.rating, hari: S.hari };
    /* Sinkronkan lokasi karakter ke desa/kecamatan/kota tujuan Travel (Kalbar, Kalteng, maupun seluruh Indonesia) */
    if (S.ojek && g.KK_WILAYAH) {
      if (g.KK_WILAYAH.kab ? g.KK_WILAYAH.kab(tujuan) : (g.KK_WILAYAH.kalbar && g.KK_WILAYAH.kalbar[tujuan])) {
        S.ojek.lokasi = (tr.tujuanDetail && tr.tujuanDetail.kecId && g.KK_WILAYAH.cariTitik)
          ? g.KK_WILAYAH.cariTitik(tujuan, tr.tujuanDetail.kecId, tr.tujuanDetail.desa)
          : g.KK_WILAYAH.titikAwal(tujuan);
      } else {
        S.ojek.lokasi = g.KK_WILAYAH.titikAwal ? g.KK_WILAYAH.titikAwal(tujuan) : { kabId: tujuan, kabNama: R.nama(tujuan), kecId: tujuan + '_0', kecNama: R.nama(tujuan), desa: R.nama(tujuan), lat: null, lon: null };
      }
    }
    if (S.mobil) S.mobil.kotaLokasi = tujuan;
    if (S.armadaMobil && S.armadaMobil[S.mobilAktif || 0]) S.armadaMobil[S.mobilAktif || 0].kotaLokasi = tujuan;
    var sudahSinkronKel = {};
    if (S.keluarga) {
      var daftarSync = (tr.pendampingKeluarga || []).slice();
      if (tr.penumpangPasangan && !daftarSync.some(function (x) { return x.id === tr.penumpangPasangan.id; })) {
        daftarSync.push({ id: tr.penumpangPasangan.id });
      }
      if (tr.supirGanti && tr.supirGanti.tipe === 'kel' && !daftarSync.some(function (x) { return x.id === tr.supirGanti.id; })) {
        daftarSync.push({ id: tr.supirGanti.id });
      }
      daftarSync.forEach(function (dk) {
        if (!dk || !dk.id || sudahSinkronKel[dk.id]) return;
        sudahSinkronKel[dk.id] = true;
        var kSync = S.keluarga.filter(function (k) { return k && k.id === dk.id; })[0];
        if (kSync) {
          kSync.kabId = tujuan;
          kSync.perasaan = Math.min(100, (kSync.perasaan || 75) + 4);
        }
      });
    }
    if (T.supirGanti && T.supirGanti.tipe === 'npc') T.supirGanti = null; /* kontrak supir NPC selesai per trip */
    sinkronBatasNegara(S, tujuan, kabar);
    segarUdaraKabin(S);
    if (S.ojek) { S.ojek.lokasi = lokasiPool(S, tujuan); S.ojek.pos = { x: 0, y: 0 }; }
    kabar.push('Tiba di ' + (tr.tujuanNama || R.nama(tujuan)) + (pnp ? '. Pendapatan ' + (imAsal && imAsal.asing ? g.KK_LN.formatDariRp(S, total + tip, { neg: imAsal.neg }) + ' (masuk Dompet ' + imAsal.mata + ')' : (rp(total + tip) + ' (Tunai ' + rp(bayarTunai || 0) + ', QRIS ' + rp(bayarQris || 0) + ' cair besok)')) + '.' : '.'));
    T.di = tujuan; T._kelilingKota = (tujuan !== S.kota); T.status = 'tunggu'; T.trip = null; T.antri = []; T.tujuan = null; T.tujuanDetail = null; T.jalurPilihan = null; T.jemput = 0; T.berikut = 0;
    if (tujuan !== S.kota && S.diri && S.diri.posisi === 'kos') S.diri.posisi = 'kedai';
    if (g.KK_LN && g.KK_LN.sinkronNegaraLokasi) g.KK_LN.sinkronNegaraLokasi(S, tujuan);
    if (tujuan !== S.kota && g.KK_WILAYAH && g.KK_WILAYAH.titikAwal) {
      S.ojek = S.ojek || {};
      S.ojek.lokasi = g.KK_WILAYAH.titikAwal(tujuan);
    }
    return kabar;
  }

  /* ---------- untuk adegan dan HUD ---------- */
  function lokasiPool(S, kotaId) {
    var W = g.KK_WILAYAH;
    if (W && (W.kab ? W.kab(kotaId) : (W.kalbar && W.kalbar[kotaId]))) {
      if (S && S.ojek && S.ojek.lokasi && S.ojek.lokasi.kabId === kotaId && S.ojek.lokasi.kecNama) return S.ojek.lokasi;
      return W.titikAwal(kotaId);
    }
    if (W && W.titikAwal) return W.titikAwal(kotaId);
    var nm = R.nama(kotaId);
    return { kabId: kotaId, kabNama: nm, kecId: kotaId + '_0', kecNama: nm, desa: nm, lat: null, lon: null };
  }
  function hargaBbmBandingRp(S, neg, jenis) {
    var j = jenis || 'pertalite';
    if (j === 'listrik') return 1700;
    var LN = g.KK_LN, SJ = g.KK_SEJARAH;
    if (neg && neg !== 'id' && SJ && SJ.bbmNegara) {
      var im = (LN && LN.infoMataUang) ? LN.infoMataUang(S, neg) : null;
      var ra = SJ.bbmNegara(S && S.hari, j, neg, null, im ? im.kurs : null);
      if (ra && ra.hargaRp > 0) return ra.hargaRp;
    }
    if (SJ && SJ.bbm) {
      var hs = SJ.bbm(S && S.hari, j, 'jawa');
      if (hs > 0) return hs;
    }
    if (j === 'solar') return (N && N.solar) || 6800;
    return (N && N.bbm && N.bbm.jawa && N.bbm.jawa[j]) || 10000;
  }
  function infoBatasNegara(S) {
    var T = S && S.travel, tr = T && T.trip;
    if (!T || !T.aktif || !tr || T.status !== 'jalan' || !tr.ruas || !tr.simpul) return null;
    var LN = g.KK_LN;
    if (!LN || !LN.negaraKab) return null;
    var negNow = LN.negaraKab(tr.simpul[tr.idx] || T.di || S.kota) || 'id';
    var kmAkum = 0, keNeg = null, lewatKapal = false, batasKm = -1;
    for (var i = tr.idx; i < tr.ruas.length; i++) {
      var rr = tr.ruas[i];
      if (!rr) continue;
      var sisaSeg = (i === tr.idx) ? Math.max(0, (rr.km || 0) - (tr.kmRuas || 0)) : (rr.km || 0);
      var negB = LN.negaraKab(tr.simpul[i + 1]) || 'id';
      if (negB !== negNow) {
        keNeg = negB;
        lewatKapal = !!rr.laut;
        batasKm = lewatKapal ? kmAkum : (kmAkum + sisaSeg);
        break;
      }
      if (rr.laut) break; /* berhenti pada feri domestik jika sebelumnya belum lintas negara */
      kmAkum += sisaSeg;
      if (kmAkum > 100.5) return null;
    }
    if (!keNeg || batasKm < 0 || batasKm > 100) return null;
    var m = S.mobil;
    var jenisBbm = (m && (m.bbmJenisAktif || m.bbm)) || 'pertalite';
    var isEv = jenisBbm === 'listrik';
    var hNow = hargaBbmBandingRp(S, negNow, jenisBbm);
    var hNext = hargaBbmBandingRp(S, keNeg, jenisBbm);
    var pct = isEv ? 0 : Math.round(((hNext - hNow) / Math.max(1, hNow)) * 100);
    var bbmStatus = isEv ? 'ev' : pct >= 8 ? 'lebih_mahal' : pct <= -8 ? 'lebih_murah' : 'setara';
    return {
      dariNeg: negNow,
      keNeg: keNeg,
      sisaKm: Math.round(batasKm * 10) / 10,
      lewatKapal: lewatKapal,
      jenisBbm: jenisBbm,
      hargaNowRp: Math.round(hNow),
      hargaNextRp: Math.round(hNext),
      pctBbm: pct,
      bbmStatus: bbmStatus,
      mendesak: batasKm <= 25
    };
  }
  function fase(S) {
    var T = S.travel; if (!T || !T.aktif) return null;
    var di = R.kota[T.di] || R.kota[S.kota] || { tema: 'kota', nama: T.di || S.kota };
    var surgeF = infoSurge(S), jdwF = infoJadwalPool(S), ekstraF = ekstraSepaketAktif(S), maksEkstraF = maksEkstraSepaket(S);
    if (T.status === 'tunggu') return { mode: 'kota', kota: T.di, tema: di.tema, penumpang: T.antri.length, kursi: kursi(S), kursiDasar: kursiDasar(S), ekstraSepaket: ekstraF, maksEkstraSepaket: maksEkstraF, pendampingJml: pendampingAktif(S).jumlah, tujuan: T.tujuan, surge: surgeF, jadwal: jdwF, rating: T.rating || 4.5, lokSekarang: lokasiPool(S, T.di) };
    var tr = T.trip; if (!tr) return { mode: 'kota', kota: T.di, tema: di.tema, penumpang: 0, kursi: kursi(S), kursiDasar: kursiDasar(S), ekstraSepaket: ekstraF, maksEkstraSepaket: maksEkstraF, pendampingJml: pendampingAktif(S).jumlah, surge: surgeF, jadwal: jdwF, rating: T.rating || 4.5, lokSekarang: lokasiPool(S, T.di) };
    var r = tr.ruas[tr.idx], a = tr.simpul[tr.idx], b = tr.simpul[tr.idx + 1], u = T.status === 'kapal' ? 1 - Math.max(0, tr.sisaKapal) / (((r.jam || 2) + 1) * 60) : Math.min(1, tr.kmRuas / Math.max(0.1, r.km));
    var v = T.status === 'kapal' ? { kmh: 0, gigi: 0 } : kecepatan(S);
    var kdF = R.infoKondisi ? R.infoKondisi(r) : { nama: 'Aspal Mulus' };
    var lokKoridor = null;
    if (T.status === 'kapal') {
      var nmA = R.nama(a).replace(/^Kab\. |^Kota /, '').split(' (')[0];
      var nmB = R.nama(b).replace(/^Kab\. |^Kota /, '').split(' (')[0];
      lokKoridor = { kabId: u < 0.5 ? a : b, kabNama: R.nama(u < 0.5 ? a : b), kecNama: nmA + ' → ' + nmB, desa: '⛴️ Laut' };
    } else if (r && r.dariLok && r.keLok) {
      /* P145: segmen keluar dari kecamatan: posisi bergerak dari titik awal menuju pusat kabupaten */
      var la = r.dariLok, lb = r.keLok, lu = Math.max(0, Math.min(1, u));
      lokKoridor = { kabId: a, kabNama: R.nama(a), kecId: la.kecId, kecNama: lu < 0.5 ? la.kecNama : (lb.kecNama || R.nama(a)), desa: lu < 0.5 ? la.desa : (lb.desa || ''), lat: la.lat + (lb.lat - la.lat) * lu, lon: la.lon + (lb.lon - la.lon) * lu, medan: lu < 0.5 ? la.medan : lb.medan, pulau: false };
    } else if (r && r.lokalDesa) {
      lokKoridor = r.lokalDesa;
    } else if (g.KK_WILAYAH && g.KK_WILAYAH.titikKoridorRuas) {
      lokKoridor = g.KK_WILAYAH.titikKoridorRuas(a, b, u);
    }
    if (!lokKoridor) lokKoridor = lokasiPool(S, u < 0.5 ? a : b);
    var kbFase = infoKabin(S);
    return { mode: T.status === 'kapal' ? 'kapal' : 'jalan', dari: a, ke: b, u: u, temaA: (R.kota[a] && R.kota[a].tema) || 'kota', temaB: (R.kota[b] && R.kota[b].tema) || 'kota', penumpang: T.antri.length, kursi: kursi(S), kursiDasar: kursiDasar(S), pendampingJml: pendampingAktif(S).jumlah, kmh: v.kmh, gigi: v.gigi, tol: (r.tol || 0) > 0, kondisi: r.kondisi || (r.tol > 0 ? 'tol' : 'mulus'), namaKondisi: kdF.nama, namaJalan: r.jalan || '', lokSekarang: lokKoridor, tujuanNama: tr.tujuanNama || R.nama(tr.ke),
      wajibHenti: !!tr.wajibHenti, sedangDiganti: !!tr.sedangDiganti, supirGantiNama: (tr.supirGanti && tr.supirGanti.nama) || '', menitNyetirTerus: tr.menitNyetirTerus || 0,
      eventAktif: tr.eventAktif || null, macetAktif: (tr.macetSampaiKm || 0) > (tr.kmSelesai || 0), hatiHatiAktif: (tr.hatiHatiSampaiKm || 0) > (tr.kmSelesai || 0), surge: tr.surge || surgeF, rating: T.rating || 4.5,
      kabin: kbFase,
      batasNegara: T.status === 'jalan' ? infoBatasNegara(S) : null,
      kemajuan: Math.min(1, tr.kmSelesai / Math.max(0.1, tr.km)), sisaKm: Math.max(0, tr.km - tr.kmSelesai),
      judulA: tr.dariNama || R.nama(tr.dari), judulB: tr.tujuanNama || R.nama(tr.ke),
      namaAwal: (tr.idx === 0 && tr.dariNama) ? tr.dariNama : '', namaAkhir: (tr.idx === tr.ruas.length - 1 && tr.tujuanNama) ? tr.tujuanNama : '' };
  }
  function cepatWaktu(S) {
    var T = S.travel; if (!T || !T.aktif) return 1;
    if (T.status === 'jalan' || T.status === 'kapal') return CEPAT_JALAN;
    return T.tujuan && T.antri.length < kursi(S) ? CEPAT_TUNGGU : 1;
  }
  function estimasi(S) { /* sisa jam perjalanan realistis sesuai sisa tiap ruas & kondisi jalan */
    var T = S.travel, tr = T && T.trip; if (!tr) return 0;
    var totalJam = 0;
    for (var i = tr.idx; i < tr.ruas.length; i++) {
      var rr = tr.ruas[i];
      if (rr.laut) {
        totalJam += (i === tr.idx && T.status === 'kapal') ? Math.max(0, tr.sisaKapal) / 60 : (rr.jam + 1);
      } else {
        var sisaRuas = i === tr.idx ? Math.max(0, rr.km - tr.kmRuas) : rr.km;
        var vR = kecepatanRuas(S, rr, T.gigi || 3, false).kmh;
        totalJam += sisaRuas / Math.max(6, vR);
      }
    }
    return totalJam;
  }

  g.KK_TRAVEL = { siapkan: siapkan, kursi: kursi, kursiDasar: kursiDasar, daftarKeluargaIkut: daftarKeluargaIkut, daftarCalonSupirGanti: daftarCalonSupirGanti, pendampingAktif: pendampingAktif, minPnpBelumTerpenuhi: minPnpBelumTerpenuhi, togglePendamping: togglePendamping, pilihSupirGanti: pilihSupirGanti, gantiSupirJalan: gantiSupirJalan, SUPIR_PENGGANTI_NPC: SUPIR_PENGGANTI_NPC, siapkanKabin: siapkanKabin, infoKabin: infoKabin, setModeAcKabin: setModeAcKabin, toggleKipasKabin: toggleKipasKabin, ubahSuhuAcKabin: ubahSuhuAcKabin, toggleAcKabin: toggleAcKabin, aturJendela: aturJendela, geserJendela: geserJendela, faktorBbmKabin: faktorBbmKabin, langkahKabin: langkahKabin, segarUdaraKabin: segarUdaraKabin, bisaMulai: bisaMulai, mulai: mulai, selesaiParkir: selesaiParkir, pilihTujuan: pilihTujuan, ubahTarif: ubahTarif, jemput: jemput, berangkat: berangkat,
    setGigi: setGigi, kecepatan: kecepatan, kecepatanRuas: kecepatanRuas, jalan: jalan, tidurDiKapal: tidurDiKapal, istirahat: istirahat, isiBensin: isiBensin, infoEceran: infoEceran, isiEceran: isiEceran, panggilDerek: panggilDerek, fase: fase, cepatWaktu: cepatWaktu, estimasi: estimasi, rencana: rencana, laju: laju, bolehKhusus: bolehKhusus,
    infoSurge: infoSurge, cobaMunculEventJalan: cobaMunculEventJalan, jawabEventJalan: jawabEventJalan,
    JADWAL_POOL: JADWAL_POOL, infoJadwalPool: infoJadwalPool, aturPool: aturPool,
    POOL_TIER: POOL_TIER, infoPool: infoPool, ubahNamaPO: ubahNamaPO, upgradePool: upgradePool,
    estimasiRawatMassal: estimasiRawatMassal, rawatMassalArmada: rawatMassalArmada, ringkasanArmada: ringkasanArmada,
    maksEkstraSepaket: maksEkstraSepaket, ekstraSepaketAktif: ekstraSepaketAktif, bisaTerimaSepaket: bisaTerimaSepaket, terimaRombonganSepaket: terimaRombonganSepaket,
    infoBatasNegara: infoBatasNegara,
    KAS_MIN: KAS_MIN, infoNegaraKota: infoNegaraKota, infoNegaraSupir: infoNegaraSupir, fmtLok: fmtLok, rekomendasiGajiSupir: rekomendasiGajiSupir, saldoQrisSupir: saldoQrisSupir, pastikanKasTravel: pastikanKasTravel, danaKas: danaKas, bayarKasTravel: bayarKasTravel, isiKasTravel: isiKasTravel, tarikKasTravel: tarikKasTravel, toggleAutoKasTravel: toggleAutoKasTravel,
    kepuasanSupir: kepuasanSupir, labelPuasSupir: labelPuasSupir, daftarMobilPenumpang: daftarMobilPenumpang, sinkronMobilSupir: sinkronMobilSupir, mobilUntukSupir: mobilUntukSupir, rekrutSupir: rekrutSupir, aturSupir: aturSupir, pecatSupir: pecatSupir, totalQrisSupir: totalQrisSupir, tarikQrisSupir: tarikQrisSupir, ruteUntukSupir: ruteUntukSupir, prosesSupirSiang: prosesSupirSiang, gantiHari: gantiHari,
    dana: dana, CEPAT_JALAN: CEPAT_JALAN, MULT_MIN: MULT_MIN, MULT_MAKS: MULT_MAKS, JEMPUT_MAKS: JEMPUT_MAKS, MAKS_SUPIR: MAKS_SUPIR,
    VVIP_HARGA: VVIP_HARGA, vvipAktif: vvipAktif, bukaVvip: bukaVvip, kunciVvip: kunciVvip };
})(window);
