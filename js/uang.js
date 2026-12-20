/* uang.js — laci kas (pecahan kecil dan besar), saldo merchant QRIS, rekening bank, pajak, NIB, dan KUR.
   Aturan dari rancangan bagian "Pembayaran: tunai, QRIS, bank". Angka bertanda "setelan" disetel di tahap 10. */
(function (g) {
  'use strict';
  var N = g.KK_NYATA, KAL = g.KK_KAL;
  var MODAL_BANK = 9850000, MODAL_DOMPET = 150000, MODAL_RECEH = 0; /* P250: modal awal game baru Rp10.000.000 (Rp9.850.000 bank + Rp150.000 dompet) */
  var BATAS_TUKAR_RECEH = 200000;                    /* setelan: tukar ke pecahan kecil di warung/minimarket per hari */

  function bankIni(S) { return N.bank.filter(function (b) { return b.id === S.bank.id; })[0] || N.bank[0]; }
  function qrisIni(S) { return N.qris.filter(function (q) { return q.id === S.qris; })[0] || N.qris[0]; }
  function qrisData(id) { return N.qris.filter(function (q) { return q.id === id; })[0]; }
  /* QRIS bisa dipasang sampai 3 sekaligus; tiap penyedia punya saldo dan aturan tarik sendiri */
  function migrasi(S) {
    if (!S.merchants) { S.merchants = {}; if (S.qris) S.merchants[S.qris] = S.merchant || { tersedia: 0, menunggu: [], tarikBulanIni: 0 }; }
    if (S.qris && !Object.keys(S.merchants).length) S.merchants[S.qris] = { tersedia: 0, menunggu: [], tarikBulanIni: 0 };
    delete S.merchant;
    if (S.bank) {
      S.bank.transferBulanIni = S.bank.transferBulanIni || 0; S.bank.tarikHariIni = S.bank.tarikHariIni || 0; S.bank.tabunganGaji = S.bank.tabunganGaji || 0;
      sinkronRekeningIndo(S);
    }
    siapkanKk(S);
    return S;
  }
  function siapkanKk(S) {
    if (!S.kk) S.kk = { status: 'tidak', limit: 0, pakai: 0, tagihan: 0, minBayar: 0, dibayarBulanIni: 0, denda: 0, sejak: 0, iuranTempo: 0, mutasi: [] };
    S.kk.mutasi = S.kk.mutasi || [];
    siapkanPaylater(S);
    siapkanKkBbm(S);
  }
  /* ---------- P703: Kartu Kredit BBM Global (Berlaku Semua Negara · Daftar Rp300jt = Saldo Awal Rp300jt · Cicilan Maks 3 Bln) ---------- */
  var HARGA_DAFTAR_KK_BBM = 300000000;
  var LIMIT_KREDIT_KK_BBM = 300000000;
  var TENOR_KK_BBM = [1, 2, 3];
  var BUNGA_KK_BBM = 0.015;
  var TEMPO_KK_BBM = 15;
  function siapkanKkBbm(S) {
    if (!S) return { aktif: false, saldo: 0, limitKredit: LIMIT_KREDIT_KK_BBM, tagihan: 0, pakaiKredit: 0, denda: 0, cicilan: [], mutasi: [], sejak: 0 };
    if (!S.kkBbm) {
      S.kkBbm = { aktif: false, saldo: 0, limitKredit: LIMIT_KREDIT_KK_BBM, tagihan: 0, pakaiKredit: 0, denda: 0, cicilan: [], mutasi: [], sejak: 0 };
    }
    var kb = S.kkBbm;
    if (typeof kb.saldo !== 'number' || !isFinite(kb.saldo)) kb.saldo = 0;
    if (typeof kb.limitKredit !== 'number' || kb.limitKredit < LIMIT_KREDIT_KK_BBM) kb.limitKredit = LIMIT_KREDIT_KK_BBM;
    if (typeof kb.tagihan !== 'number' || !isFinite(kb.tagihan)) kb.tagihan = 0;
    if (typeof kb.pakaiKredit !== 'number' || !isFinite(kb.pakaiKredit)) kb.pakaiKredit = 0;
    if (typeof kb.denda !== 'number' || !isFinite(kb.denda)) kb.denda = 0;
    if (!Array.isArray(kb.cicilan)) kb.cicilan = [];
    if (!Array.isArray(kb.mutasi)) kb.mutasi = [];
    return kb;
  }
  function catatKkBbm(S, ket, jml, n) {
    var kb = siapkanKkBbm(S);
    kb.mutasi.unshift({ n: n == null ? (S.hari || 0) : n, ket: ket, jml: Math.round(jml || 0) });
    if (kb.mutasi.length > 35) kb.mutasi.length = 35;
  }
  function terpakaiKreditBbm(S) {
    var kb = siapkanKkBbm(S);
    var cc = (kb.cicilan || []).reduce(function (t, c) { return t + Math.round((c.pokok || 0) * (c.sisa || 0) / Math.max(1, c.n || 1)); }, 0);
    return Math.max(0, Math.round((kb.tagihan || 0) + (kb.pakaiKredit || 0) + (kb.denda || 0) + cc));
  }
  function sisaLimitKkBbm(S) {
    var kb = siapkanKkBbm(S);
    if (!kb.aktif) return 0;
    return Math.max(0, Math.round(kb.limitKredit - terpakaiKreditBbm(S)));
  }
  function totalDayaBeliKkBbm(S) {
    var kb = siapkanKkBbm(S);
    if (!kb.aktif) return 0;
    return Math.max(0, Math.round((kb.saldo || 0) + sisaLimitKkBbm(S)));
  }
  function cicilanKkBbm(pokok, tenor) {
    pokok = Math.max(0, Math.round(+pokok || 0));
    tenor = Math.max(1, Math.min(3, Math.round(+tenor || 1)));
    if (tenor <= 1) return Math.ceil(pokok / 100) * 100; /* 1 bulan = bebas bunga 0% */
    var r = BUNGA_KK_BBM;
    return Math.ceil((pokok * r / (1 - Math.pow(1 + r, -tenor))) / 100) * 100;
  }
  function infoKkBbm(S, negOpt) {
    var kb = siapkanKkBbm(S);
    var LN = g.KK_LN;
    var neg = negOpt || ((LN && LN.negaraAktif) ? LN.negaraAktif(S) : 'id') || 'id';
    var fmt = function (rpV) {
      if (neg !== 'id' && LN && LN.formatDariRp) return LN.formatDariRp(S, rpV, { neg: neg });
      return rp(rpV);
    };
    var im = (neg !== 'id' && LN && LN.infoMataUang) ? LN.infoMataUang(S, neg) : null;
    var sisaLim = sisaLimitKkBbm(S);
    var terp = terpakaiKreditBbm(S);
    return {
      aktif: !!kb.aktif, saldoRp: Math.round(kb.saldo || 0), limitRp: kb.limitKredit,
      sisaLimitRp: sisaLim, terpakaiRp: terp, tagihanRp: Math.round((kb.tagihan || 0) + (kb.denda || 0)),
      pakaiKreditRp: Math.round(kb.pakaiKredit || 0), totalDayaRp: totalDayaBeliKkBbm(S),
      hargaDaftarRp: HARGA_DAFTAR_KK_BBM, neg: neg, mata: (im && im.mata) || 'IDR', asing: !!(im && im.asing),
      saldoLokal: fmt(kb.saldo || 0), limitLokal: fmt(kb.limitKredit), sisaLimitLokal: fmt(sisaLim),
      hargaDaftarLokal: fmt(HARGA_DAFTAR_KK_BBM), tagihanLokal: fmt((kb.tagihan || 0) + (kb.denda || 0)),
      cicilan: kb.cicilan, mutasi: kb.mutasi
    };
  }
  function daftarKkBbm(S, metode) {
    var kb = siapkanKkBbm(S);
    if (kb.aktif) return 'Kartu Kredit BBM Global sudah aktif.';
    var by = bayarPilihan(S, HARGA_DAFTAR_KK_BBM, 'Aktivasi Kartu Kredit BBM Global (+Saldo Rp300jt)', metode || S._metodeBayar || 'bank', { rp: true });
    if (by !== true) return by;
    kb.aktif = true;
    kb.saldo = HARGA_DAFTAR_KK_BBM;
    kb.limitKredit = LIMIT_KREDIT_KK_BBM;
    kb.sejak = S.hari || 0;
    catatKkBbm(S, 'Aktivasi Kartu Kredit BBM Global (Saldo Awal Rp300jt)', HARGA_DAFTAR_KK_BBM);
    var inf = infoKkBbm(S);
    return {
      ok: true, info: inf,
      teks: '⛽ Kartu Kredit BBM Global AKTIF! Saldo awal ' + inf.saldoLokal + (inf.asing ? ' (Rp300jt)' : '') + ' langsung masuk + Plafon Kredit BBM ' + inf.limitLokal + ' (cicilan maks 3 bln, berlaku di semua negara)!'
    };
  }
  function topupKkBbm(S, nominalRp, metode) {
    var kb = siapkanKkBbm(S);
    if (!kb.aktif) return 'Aktifkan dulu Kartu Kredit BBM Global (daftar Rp300jt → langsung jadi saldo).';
    var jml = Math.max(100000, Math.round(+nominalRp || 0));
    var by = bayarPilihan(S, jml, 'Isi Saldo Kartu Kredit BBM Global', metode || S._metodeBayar || 'bank', { rp: true });
    if (by !== true) return by;
    kb.saldo = Math.round((kb.saldo || 0) + jml);
    catatKkBbm(S, 'Isi Saldo Kartu BBM Global', jml);
    var inf = infoKkBbm(S);
    return {
      ok: true, jml: jml, info: inf,
      teks: '⛽ Isi Saldo Kartu Kredit BBM +' + rp(jml) + ' berhasil! Saldo BBM kini: ' + inf.saldoLokal + (inf.asing ? ' (≈ ' + rp(kb.saldo) + ')' : '') + '.'
    };
  }
  function pakaiKkBbm(S, jmlRp, ket, modeAtauTenor) {
    var kb = siapkanKkBbm(S);
    if (!kb.aktif) return 'Belum punya Kartu Kredit BBM Global. Daftar di HP → Bank → Kartu (Rp300jt langsung masuk saldo).';
    jmlRp = Math.max(0, Math.round(+jmlRp || 0));
    if (jmlRp <= 0) return true;
    var tenor = 0;
    if (typeof modeAtauTenor === 'number' && modeAtauTenor >= 1) tenor = Math.min(3, Math.round(modeAtauTenor));
    else if (typeof modeAtauTenor === 'string' && modeAtauTenor.indexOf(':') >= 0) {
      var tp = +modeAtauTenor.split(':')[1] || 0;
      if (tp >= 1) tenor = Math.min(3, Math.round(tp));
    }
    var infNeg = infoKkBbm(S);
    var labelNeg = infNeg.asing ? (' [' + infNeg.mata + ']') : '';
    if (tenor >= 1) {
      /* Mode Cicilan Kredit BBM (1–3 bulan maks) */
      var sisaL = sisaLimitKkBbm(S);
      if (jmlRp > sisaL) return 'Limit kredit Kartu BBM tidak cukup (butuh ' + rp(jmlRp) + ', sisa limit ' + rp(sisaL) + ').';
      var per = cicilanKkBbm(jmlRp, tenor);
      kb.cicilan.push({ ket: (ket || 'BBM Global') + labelNeg, pokok: jmlRp, n: tenor, sisa: tenor, per: per, mulai: S.hari || 0 });
      catatKkBbm(S, (ket || 'BBM Global') + labelNeg + ' (Cicilan ' + tenor + '× ' + rp(per) + '/bln)', -jmlRp);
      return true;
    }
    /* Mode Default: Potong Saldo BBM dulu; kalau kurang, otomatis tutup kekurangan pakai Plafon Kredit BBM! */
    if ((kb.saldo || 0) >= jmlRp) {
      kb.saldo = Math.max(0, Math.round(kb.saldo - jmlRp));
      catatKkBbm(S, (ket || 'BBM Global') + labelNeg + ' (Saldo)', -jmlRp);
      return true;
    }
    var kurang = jmlRp - Math.max(0, Math.round(kb.saldo || 0));
    var sisaK = sisaLimitKkBbm(S);
    if (kurang > sisaK) {
      return 'Saldo & limit kredit Kartu BBM tidak cukup (butuh ' + rp(jmlRp) + ', saldo ' + rp(kb.saldo || 0) + ', sisa limit ' + rp(sisaK) + '). Isi saldo dulu di Bank → Kartu.';
    }
    var pakaiSal = Math.max(0, Math.round(kb.saldo || 0));
    kb.saldo = 0;
    kb.pakaiKredit = Math.round((kb.pakaiKredit || 0) + kurang);
    catatKkBbm(S, (ket || 'BBM Global') + labelNeg + (pakaiSal > 0 ? ' (Saldo ' + rp(pakaiSal) + ' + Kredit ' + rp(kurang) + ')' : ' (Kredit BBM)'), -jmlRp);
    return true;
  }
  function cicilKkBbm(S, tenor) {
    var kb = siapkanKkBbm(S);
    tenor = Math.max(1, Math.min(3, Math.round(+tenor || 1)));
    if (!kb.aktif) return 'Kartu Kredit BBM Global belum aktif.';
    var dasar = Math.round((kb.tagihan || 0) + (kb.pakaiKredit || 0));
    if (dasar < 50000) return 'Pemakaian kredit BBM minimal Rp50.000 untuk diubah ke cicilan.';
    var per = cicilanKkBbm(dasar, tenor);
    kb.cicilan.push({ ket: 'Cicilan Tagihan BBM (' + tenor + ' bln)', pokok: dasar, n: tenor, sisa: tenor, per: per, mulai: S.hari || 0 });
    kb.tagihan = 0;
    kb.pakaiKredit = 0;
    catatKkBbm(S, 'Ubah tagihan ' + rp(dasar) + ' jadi cicilan ' + tenor + '× ' + rp(per) + '/bln', 0);
    return { ok: true, tenor: tenor, per: per, pokok: dasar };
  }
  function bayarKkBbm(S, mode) {
    var kb = siapkanKkBbm(S);
    if (!kb.aktif) return 'Kartu Kredit BBM Global belum aktif.';
    var totTagih = Math.round((kb.tagihan || 0) + (kb.denda || 0));
    var sisaCc = (kb.cicilan || []).reduce(function (t, c) { return t + Math.round((c.pokok || 0) * (c.sisa || 0) / Math.max(1, c.n || 1)); }, 0);
    var jml = mode === 'semua' ? (totTagih + Math.round(kb.pakaiKredit || 0) + sisaCc) : totTagih;
    if (jml <= 0) return 'Tidak ada tagihan kredit BBM yang perlu dibayar.';
    var rBy = bayarGlobalRp(S, jml, mode === 'semua' ? 'Pelunasan penuh Kartu Kredit BBM Global' : 'Bayar tagihan Kartu Kredit BBM Global');
    if (rBy !== true) return rBy;
    kb.tagihan = 0; kb.denda = 0;
    if (mode === 'semua') { kb.pakaiKredit = 0; kb.cicilan = []; }
    catatKkBbm(S, mode === 'semua' ? 'Pelunasan penuh kredit BBM' : 'Pembayaran tagihan bulan ini', jml);
    return { ok: true, jml: jml };
  }
  /* P703: Bayar kewajiban berbasis IDR secara otomatis dari bank aktif atau konversi otomatis mata uang lain */
  function bayarGlobalRp(S, jmlRp, ket) {
    jmlRp = Math.max(0, Math.round(+jmlRp || 0));
    if (jmlRp <= 0) return true;
    if (S.bank && (S.bank.saldo || 0) >= jmlRp) {
      S.bank.saldo -= jmlRp;
      sinkronRekeningIndo(S);
      catat(S, ket || 'Pembayaran', -jmlRp);
      return true;
    }
    if (g.KK_LN && g.KK_LN.bayarAutoFxUniversal) {
      var rFx = g.KK_LN.bayarAutoFxUniversal(S, 'id', jmlRp, ket || 'Pembayaran', 'bank');
      if (rFx && rFx.ok) return true;
    }
    if (S.uang && (S.uang.dompet || 0) >= jmlRp) {
      S.uang.dompet -= jmlRp;
      return true;
    }
    return 'Saldo seluruh rekening & dompet tidak mencukupi untuk ' + rp(jmlRp) + '.';
  }
  function siapkanPaylater(S) {
    var PL = N.paylater || { limitAwal: 3000000, limitMaks: 1000000000, bungaBulan: 0.0295, jatuhTempo: 5, dendaPersen: 0.05 };
    if (!S.paylater) {
      S.paylater = { status: 'aktif', limit: PL.limitAwal, tagihan: 0, denda: 0, cicilan: [], mutasi: [], sejak: S.hari || 0 };
    }
    S.paylater.cicilan = S.paylater.cicilan || [];
    S.paylater.mutasi = S.paylater.mutasi || [];
    if (typeof S.paylater.limit !== 'number' || S.paylater.limit < PL.limitAwal) S.paylater.limit = PL.limitAwal;
    if (S.paylater.limit > PL.limitMaks) S.paylater.limit = PL.limitMaks;
    return S.paylater;
  }
  function terpakaiPaylater(S) {
    var p = siapkanPaylater(S);
    var cc = (p.cicilan || []).reduce(function (t, c) { return t + Math.round((c.pokok || 0) * (c.sisa || 0) / Math.max(1, c.n || 1)); }, 0);
    return Math.max(0, (p.tagihan || 0) + (p.denda || 0) + cc);
  }
  function sisaLimitPaylater(S) {
    var p = siapkanPaylater(S);
    if (p.status !== 'aktif') return 0;
    return Math.max(0, p.limit - terpakaiPaylater(S));
  }
  function cicilanPaylater(pokok, tenor) {
    var PL = N.paylater || { bungaBulan: 0.0295 };
    tenor = Math.max(1, +tenor || 1);
    if (tenor === 1) return Math.ceil(pokok * (1 + PL.bungaBulan) / 100) * 100;
    var r = PL.bungaBulan;
    return Math.ceil((pokok * r / (1 - Math.pow(1 + r, -tenor))) / 100) * 100;
  }
  function catatPaylater(S, ket, jml, n) {
    var p = siapkanPaylater(S);
    p.mutasi.unshift({ n: n == null ? S.hari : n, ket: ket, jml: jml });
    if (p.mutasi.length > 30) p.mutasi.length = 30;
  }
  function pakaiPaylater(S, jml, ket, tenor) {
    var p = siapkanPaylater(S);
    if (p.status === 'beku') return 'Akun PayLater sedang dibekukan karena telat bayar. Lunasi tagihan di menu Bank → PayLater.';
    var sisa = sisaLimitPaylater(S);
    if (jml > sisa) return 'Limit PayLater tidak cukup (butuh ' + rp(jml) + ', sisa limit ' + rp(sisa) + ').';
    tenor = Math.max(1, +tenor || 3);
    var per = cicilanPaylater(jml, tenor);
    p.cicilan.push({ ket: ket || 'Belanja PayLater', pokok: jml, n: tenor, sisa: tenor, per: per, mulai: S.hari });
    catatPaylater(S, (ket || 'Belanja PayLater') + ' (' + tenor + 'x ' + rp(per) + ')', -jml);
    return true;
  }
  function bayarPaylater(S, mode) {
    var p = siapkanPaylater(S);
    var totTagih = (p.tagihan || 0) + (p.denda || 0);
    var sisaPokokCc = (p.cicilan || []).reduce(function (t, c) { return t + Math.round((c.pokok || 0) * (c.sisa || 0) / Math.max(1, c.n || 1)); }, 0);
    var jml = mode === 'semua' ? (totTagih + sisaPokokCc) : totTagih;
    if (jml <= 0) return 'Belum ada tagihan PayLater yang perlu dibayar.';
    var rByPl = bayarGlobalRp(S, jml, 'Bayar tagihan PayLater');
    if (rByPl !== true) return rByPl;
    catatPaylater(S, mode === 'semua' ? 'Pelunasan penuh PayLater' : 'Bayar tagihan bulan ini', jml);
    p.tagihan = 0; p.denda = 0;
    if (mode === 'semua') p.cicilan = [];
    if (p.status === 'beku') p.status = 'aktif';
    /* naikkan limit otomatis jika rajin bayar (maks Rp1 Miliar) */
    var PL = N.paylater || { limitMaks: 1000000000 };
    var depPl = ((S.invest && S.invest.milik && S.invest.milik.deposito && S.invest.milik.deposito.qty) || 0) * 1000000;
    var totAsetPl = totalBankIndo(S) + ((S.bank && S.bank.tabunganGaji) || 0) + depPl;
    var saldoPl = totAsetPl > 0 ? totAsetPl * 0.20 : 0;
    var targetLim = Math.min(PL.limitMaks, Math.max(p.limit, Math.round(Math.max(penghasilanKk(S) * 2.0, saldoPl, p.limit + 1000000) / 500000) * 500000));
    if (targetLim > p.limit) p.limit = targetLim;
    return { ok: true, jml: jml, limit: p.limit };
  }
  function naikLimitPaylater(S) {
    var p = siapkanPaylater(S), PL = N.paylater || { limitMaks: 1000000000 };
    if (p.status !== 'aktif' || p.denda > 0) return 'Lunasi dulu tagihan & denda PayLater sebelum menaikkan limit.';
    var gj = penghasilanKk(S);
    var depPl = ((S.invest && S.invest.milik && S.invest.milik.deposito && S.invest.milik.deposito.qty) || 0) * 1000000;
    var totAsetPl = totalBankIndo(S) + ((S.bank && S.bank.tabunganGaji) || 0) + depPl;
    var saldoPl = totAsetPl > 0 ? totAsetPl * 0.25 : 0;
    var baru = Math.min(PL.limitMaks, Math.max(p.limit, Math.round(Math.max(gj * 2.5, saldoPl) / 500000) * 500000));
    if (baru <= p.limit) return 'Penghasilan atau saldo saat ini belum cukup untuk naikkan limit di atas ' + rp(p.limit) + '.';
    p.limit = baru;
    return { ok: true, limit: baru };
  }
  function qrisAktif(S) { if (!S.merchants) return []; return Object.keys(S.merchants).filter(function (id) { var m = S.merchants[id]; return !m.aktifPada || S.hari >= m.aktifPada; }); }
  function tersedia(S) { if (!S.merchants) return 0; var t = 0; for (var id in S.merchants) t += (S.merchants[id].tersedia || 0); return t; }
  /* bayar dari salah satu saldo QRIS yang cukup (satu pembayaran tidak bisa digabung dari dua aplikasi) */
  function bayarQris(S, jml) {
    var ids = Object.keys(S.merchants).sort(function (a, b) { return S.merchants[b].tersedia - S.merchants[a].tersedia; });
    for (var i = 0; i < ids.length; i++) if (S.merchants[ids[i]].tersedia >= jml) { S.merchants[ids[i]].tersedia -= jml; return qrisData(ids[i]); }
    return null;
  }
  function pasangQris(S, id) {
    if (S.merchants[id]) return 'QRIS ' + qrisData(id).nama + ' sudah terpasang.';
    S.merchants[id] = { tersedia: 0, menunggu: [], tarikBulanIni: 0, aktifPada: S.hari + 1 };
    if (!S.qris || !S.merchants[S.qris]) S.qris = id;
    return true;
  }
  function tutupQris(S, id) {
    if (!S.merchants || !S.merchants[id]) return 'Akun QRIS tersebut tidak terdaftar.';
    var q = qrisData(id), m = S.merchants[id];
    var sisaTersedia = Math.max(0, Math.round(m.tersedia || 0));
    var sisaTunggu = Math.max(0, Math.round((m.menunggu || []).reduce(function (t, x) { return t + (x.jml || 0); }, 0)));
    var totalSisa = sisaTersedia + sisaTunggu;
    if (totalSisa > 0) {
      S.bank.saldo += totalSisa;
      catat(S, 'Penutupan akun ' + (q ? q.app : id) + ' (sisa saldo cair)', totalSisa);
    }
    delete S.merchants[id];
    var sisaIds = Object.keys(S.merchants);
    if (S.qris === id) S.qris = sisaIds[0] || null;
    return { ok: true, nama: q ? q.app : id, sisa: totalSisa, teks: 'Akun ' + (q ? q.app : id) + ' berhasil ditutup.' + (totalSisa > 0 ? ' Sisa saldo ' + rp(totalSisa) + ' otomatis ditransfer ke rekening bank.' : '') };
  }
  function biayaTransfer(S) { var b = bankIni(S); return b.gratisTransfer && S.bank.transferBulanIni < b.gratisTransfer ? 0 : N.biFast; }
  function catatTransfer(S) { S.bank.transferBulanIni = (S.bank.transferBulanIni || 0) + 1; }
  function hariKerja(n) { var d = KAL.tgl(n).dow; return d !== 0 && d !== 6 && !KAL.apakahLibur(n); }

  function catat(S, ket, jml, n) {
    if (!S.bank) S.bank = { saldo: 0, mutasi: [] };
    if (!Array.isArray(S.bank.mutasi)) S.bank.mutasi = [];
    S.bank.mutasi.unshift({ n: n == null ? S.hari : n, ket: ket, jml: jml });
    if (S.bank.mutasi.length > 40) S.bank.mutasi.length = 40;
  }

  /* isi awal; juga melengkapi simpanan tahap 2 */
  function siapkan(S, bankId) {
    var lamaLaci = S.uang && typeof S.uang.laci === 'number' ? S.uang.laci : 0;
    var lamaMerchant = S.uang && typeof S.uang.merchant === 'number' ? S.uang.merchant : 0;
    if (!S.uang || typeof S.uang.kecil !== 'number') S.uang = { kecil: MODAL_RECEH, besar: lamaLaci, dompet: MODAL_DOMPET, tukarHariIni: 0 };
    if (typeof S.uang.dompet !== 'number') S.uang.dompet = MODAL_DOMPET;
    if (!S.merchants) { S.merchants = {}; S.merchants[S.qris || 'gopay'] = S.merchant || { tersedia: lamaMerchant, menunggu: [], tarikBulanIni: 0 }; delete S.merchant; }
    if (!S.bank) { S.bank = { id: bankId, saldo: 0, tabunganGaji: 0, mutasi: [], transferBulanIni: 0, tarikHariIni: 0 }; S.bank.saldo = MODAL_BANK; catat(S, 'Modal awal (total Rp10.000.000 dgn dompet)', MODAL_BANK); }
    if (typeof S.bank.tabunganGaji !== 'number') S.bank.tabunganGaji = 0;
    S.pajak = S.pajak || { tagihan: [], omzetBulan: 0 };
    S.nib = S.nib || null;
    S.kur = S.kur || { status: 'tidak' };
    S.kreditBuruk = S.kreditBuruk || false;
    if (S.kreditBuruk && !S.kreditBurukSampai) S.kreditBurukSampai = (S.hari || 0) + 365;
    siapkanKk(S);
    return S;
  }

  function tandaiKreditBuruk(S, hari) {
    if (!S) return;
    var h = hari != null ? hari : (S.hari || 0);
    S.kreditBuruk = true;
    S.kreditBurukPada = h;
    S.kreditBurukSampai = h + 365; /* Pemutihan otomatis berlaku 1 tahun sejak tunggakan */
  }
  function pemutihanCicilan(S) {
    if (!S) return 'Data tidak ditemukan.';
    if (S.pemutihanSekaliDipakai) return 'Pemutihan cicilan 1× sudah pernah digunakan di save ini.';
    S.pemutihanSekaliDipakai = true;
    S.kreditBuruk = false;
    S.kreditBurukPada = 0;
    S.kreditBurukSampai = 0;
    if (S.kur && S.kur.tunggakan > 0) S.kur.tunggakan = 0;
    if (S.kk) {
      if ((S.kk.denda || 0) > 0) S.kk.denda = 0;
      if (S.kk.status === 'blokir') S.kk.status = 'aktif';
    }
    if (S.paylater) {
      if ((S.paylater.denda || 0) > 0) S.paylater.denda = 0;
      if (S.paylater.status === 'beku') S.paylater.status = 'aktif';
    }
    if (S.kkBbm && (S.kkBbm.denda || 0) > 0) S.kkBbm.denda = 0;
    (S.armadaMotor || (S.motor ? [S.motor] : [])).forEach(function (m) {
      if (m && m.kredit) { m.kredit.tunggakan = 0; m.kredit.denda = 0; m.kredit.bulanTelat = 0; }
    });
    (S.armadaMobil || (S.mobil ? [S.mobil] : [])).forEach(function (m) {
      if (m && m.kredit) { m.kredit.tunggakan = 0; m.kredit.denda = 0; m.kredit.bulanTelat = 0; }
    });
    if (S.properti && Array.isArray(S.properti.rumah)) {
      S.properti.rumah.forEach(function (r) {
        if (r && r.kredit) { r.kredit.tunggakan = 0; r.kredit.bulanTelat = 0; }
      });
    }
    if (Array.isArray(S.cicilanHadiah)) {
      S.cicilanHadiah.forEach(function (c) { if (c) c.bulanTunggak = 0; });
    }
    if (S.eko) S.eko.slikKol = 1;
    return { ok: true, teks: '✨ Pemutihan Cicilan 1× berhasil! Seluruh tunggakan, denda & catatan kredit buruk (SLIK) dibersihkan — kamu bisa mengajukan kredit lagi!' };
  }

  /* ---------- tunai dan kembalian ---------- */
  /* uang kecil = pecahan sampai Rp20.000; uang besar = Rp50.000 dan Rp100.000 */
  function pilihUang(harga) {
    var calon = [[harga, 40], [10000, 30], [20000, 18], [50000, 9], [100000, 3]].filter(function (x, i) { return i === 0 || x[0] > harga; });
    var total = calon.reduce(function (t, x) { return t + x[1]; }, 0), r = Math.random() * total;
    for (var i = 0; i < calon.length; i++) { r -= calon[i][1]; if (r <= 0) return calon[i][0]; }
    return harga;
  }
  /* hasil: { ok, uang, kembalian } — ok false berarti kembalian tidak cukup */
  function bayarTunai(S, harga) {
    var uang = pilihUang(harga), kembali = uang - harga, u = S.uang;
    var dariBesar = Math.min(Math.floor(kembali / 50000) * 50000, Math.floor(u.besar / 50000) * 50000), dariKecil = kembali - dariBesar;
    if (dariKecil > u.kecil) return { ok: false, uang: uang, kembalian: kembali };
    u.besar -= dariBesar; u.kecil -= dariKecil;
    if (uang >= 50000) u.besar += uang; else u.kecil += uang;
    return { ok: true, uang: uang, kembalian: kembali };
  }
  /* penumpang / pembeli memindai salah satu stiker QRIS yang terpasang; jika semua akun QRIS ditutup, otomatis masuk bank */
  function terimaQris(S, bersih) {
    if (!S.merchants) S.merchants = {};
    var a = qrisAktif(S);
    if (!a.length) {
      var keys = Object.keys(S.merchants);
      if (!keys.length) {
        S.bank.saldo += bersih;
        catat(S, 'Pembayaran transfer langsung (QRIS nonaktif)', bersih);
        return;
      }
      a = keys;
    }
    var id = a[Math.floor(Math.random() * a.length)];
    S.merchants[id].menunggu.push({ n: S.hari, jml: bersih });
  }
  function laci(S) { return S.uang.kecil + S.uang.besar; }
  function dompet(S) { return (S.uang && S.uang.dompet) || 0; }
  function infoAsingAktif(S, opsi) {
    if (opsi && opsi.rp) return null;
    if (g.KK_LN && g.KK_LN.infoMataUang) {
      var im = g.KK_LN.infoMataUang(S);
      if (im && im.asing) return im;
    }
    return null;
  }
  function bayarDompet(S, jml, ket, opsi) {
    opsi = opsi || {};
    var im = infoAsingAktif(S, opsi);
    if (im && g.KK_EKO && g.KK_EKO.bayarLn) {
      var nomInd = (!opsi.mataLokal && !opsi.tanpaIndeks && g.KK_LN.indeksHargaNegara) ? Math.round(jml * g.KK_LN.indeksHargaNegara(S, im.neg)) : jml;
      var nomL = (opsi.mataLokal === im.mata && opsi.nominalLokal > 0) ? opsi.nominalLokal : g.KK_LN.dariRupiah(S, nomInd, im);
      if (g.KK_EKO.bayarLn(S, im.mata, nomL, ket) === true) return true;
      if (g.KK_LN && g.KK_LN.bayarAutoFxUniversal) {
        var rFxD = g.KK_LN.bayarAutoFxUniversal(S, im.neg, nomL, ket || 'Transaksi', 'dompet');
        if (rFxD && rFxD.ok) return true;
      }
      return false;
    }
    if (S.uang && (S.uang.dompet || 0) >= jml) {
      S.uang.dompet -= jml;
      return true;
    }
    if (g.KK_LN && g.KK_LN.bayarAutoFxUniversal) {
      var rFxId = g.KK_LN.bayarAutoFxUniversal(S, 'id', jml, ket || 'Transaksi', 'dompet');
      if (rFxId && rFxId.ok) return true;
    }
    return false;
  }
  /* P293/P607: Fungsi resmi tambahDompet & tambahBank (otomatis ke mata uang/bank negara aktif saat di luar negeri) */
  function tambahDompet(S, jml, ket, opsi) {
    jml = Math.max(0, Math.round(+jml || 0));
    if (!S || jml <= 0) return false;
    var im = infoAsingAktif(S, opsi);
    if (im && im.asing && g.KK_EKO && g.KK_EKO.terimaLn && g.KK_LN && g.KK_LN.dariRupiah) {
      var nomLok = g.KK_LN.dariRupiah(S, jml, im);
      g.KK_EKO.terimaLn(S, im.mata, nomLok);
      S.penghasilanBulanIni = (S.penghasilanBulanIni || 0) + jml;
      return true;
    }
    S.uang = S.uang || { kecil: 0, besar: 0, dompet: 0 };
    S.uang.dompet = (S.uang.dompet || 0) + jml;
    S.penghasilanBulanIni = (S.penghasilanBulanIni || 0) + jml;
    if (ket && S.bank && Array.isArray(S.bank.mutasi)) {
      S.bank.mutasi.unshift({ n: S.hari || 0, ket: '💵 ' + ket, jml: jml });
      if (S.bank.mutasi.length > 80) S.bank.mutasi.length = 80;
    }
    return true;
  }
  function tambahBank(S, jml, ket, opsi) {
    jml = Math.max(0, Math.round(+jml || 0));
    if (!S || jml <= 0) return false;
    var im = infoAsingAktif(S, opsi);
    if (im && im.asing && g.KK_LN && g.KK_LN.bankLnAktif && g.KK_LN.dariRupiah) {
      var bLn = g.KK_LN.bankLnAktif(S, im.neg);
      var nomLokB = g.KK_LN.dariRupiah(S, jml, im);
      bLn.buka = true;
      bLn.saldo = Math.round(((bLn.saldo || 0) + nomLokB) * 100) / 100;
      if (bLn.rekening) bLn.rekening[bLn.id] = bLn.saldo;
      S.penghasilanBulanIni = (S.penghasilanBulanIni || 0) + jml;
      return true;
    }
    S.bank = S.bank || { id: 'bca', saldo: 0, mutasi: [] };
    S.bank.saldo = (S.bank.saldo || 0) + jml;
    S.penghasilanBulanIni = (S.penghasilanBulanIni || 0) + jml;
    catat(S, ket || 'Pemasukan rekening', jml);
    return true;
  }
  /* P703: Pembayaran Universal Lintas Mata Uang — mendukung Kartu Kredit BBM Global (0% FX di semua negara),
     Kartu Kredit & PayLater Internasional, serta konversi otomatis real-time dari bank/dompet mata uang manapun (dengan biaya FX + pajak/admin realistis). */
  function bayarPilihan(S, jml, ket, metode, opsi) {
    opsi = opsi || {};
    var m = metode || (S && S._metodeBayar) || 'bank';
    jml = Math.max(0, Math.round(+jml || 0));
    if (jml <= 0) return true;
    var im = infoAsingAktif(S, opsi);
    var nomIndP = (im && !opsi.mataLokal && !opsi.tanpaIndeks && g.KK_LN && g.KK_LN.indeksHargaNegara) ? Math.round(jml * g.KK_LN.indeksHargaNegara(S, im.neg)) : jml;
    var nomAsing = (im && g.KK_LN) ? ((opsi.mataLokal === im.mata && opsi.nominalLokal > 0) ? opsi.nominalLokal : g.KK_LN.dariRupiah(S, nomIndP, im)) : jml;
    var rpNilaiEfektif = (im && opsi.mataLokal === im.mata && opsi.nominalLokal > 0) ? Math.max(100, Math.round(opsi.nominalLokal * Math.max(0.05, im.kurs || 1))) : nomIndP;

    /* 1. Kartu Kredit BBM Global — berlaku di seluruh 223 negara (0% FX markup!) */
    if (String(m).indexOf('kkbbm') === 0) {
      return pakaiKkBbm(S, rpNilaiEfektif, ket || 'Pengisian BBM Global', m);
    }
    /* 2. Kartu Kredit Utama — berlaku di Indonesia & seluruh dunia (biaya FX kartu int'l 2,25% saat di LN) */
    if (m === 'kk') {
      var rpKk = im ? Math.round(rpNilaiEfektif * 1.0225) : jml;
      return pakaiKk(S, rpKk, (ket || 'Transaksi') + (im ? ' (Int\'l ' + im.mata + ' +FX 2,25%)' : ''));
    }
    /* 3. PayLater — berlaku di Indonesia & luar negeri (+FX 2,25% saat di LN) */
    if (String(m).indexOf('paylater') === 0) {
      var tn = +(String(m).split(':')[1] || 3);
      var rpPl = im ? Math.round(rpNilaiEfektif * 1.0225) : jml;
      return pakaiPaylater(S, rpPl, (ket || 'Belanja PayLater') + (im ? ' (' + im.mata + ')' : ''), tn);
    }
    /* 4. Pembayaran Luar Negeri: coba mata uang lokal (0% FX), lalu AUTO-CONVERT dari bank/dompet mata uang manapun! */
    if (im && g.KK_EKO && g.KK_EKO.bayarLn) {
      var bLnU = g.KK_LN && g.KK_LN.bankLnAktif ? g.KK_LN.bankLnAktif(S, im.neg) : null;
      var pakaiBankLnDulu = (m === 'bankln' || m === 'bank');
      var cobaBankLn = function () {
        if (bLnU && bLnU.buka && (bLnU.saldo || 0) + 1e-6 >= nomAsing && g.KK_LN.pindahBankLnDompet) {
          var rTrk = g.KK_LN.pindahBankLnDompet(S, im.neg, 'tarik', nomAsing);
          if (rTrk && rTrk.ok && g.KK_EKO.bayarLn(S, im.mata, nomAsing, ket || 'Transaksi Luar Negeri') === true) return true;
        }
        return false;
      };
      if (pakaiBankLnDulu) {
        if (cobaBankLn()) return true;
        if (g.KK_EKO.bayarLn(S, im.mata, nomAsing, ket || 'Transaksi Luar Negeri') === true) return true;
      } else {
        if (g.KK_EKO.bayarLn(S, im.mata, nomAsing, ket || 'Transaksi Luar Negeri') === true) return true;
        if (cobaBankLn()) return true;
      }
      /* Auto-FX Universal: potong otomatis dari Bank Indonesia, Bank Negara Lain, atau Dompet Mata Uang Lain (termasuk biaya FX + pajak/admin realistis)! */
      if (g.KK_LN && g.KK_LN.bayarAutoFxUniversal) {
        var rFxLn = g.KK_LN.bayarAutoFxUniversal(S, im.neg, nomAsing, ket || 'Transaksi ' + im.namaNegara, pakaiBankLnDulu ? 'bank' : 'dompet');
        if (rFxLn && rFxLn.ok) return true;
      }
      return 'Saldo seluruh bank & dompet di semua mata uang tidak cukup untuk ' + g.KK_LN.formatNominalLokal(nomAsing, im) + ' (≈ ' + rp(rpNilaiEfektif) + ').';
    }
    /* 5. Pembayaran di Indonesia (IDR): coba lokal dulu, lalu AUTO-CONVERT dari bank/dompet luar negeri bila IDR kurang! */
    function bayarBank() {
      if (!S.bank || S.bank.saldo < jml) return null;
      S.bank.saldo -= jml;
      sinkronRekeningIndo(S);
      catat(S, ket || 'Pembayaran', -jml);
      return true;
    }
    function cobaAutoFxId(pref) {
      if (g.KK_LN && g.KK_LN.bayarAutoFxUniversal) {
        var rFxI = g.KK_LN.bayarAutoFxUniversal(S, 'id', jml, ket || 'Pembayaran', pref);
        if (rFxI && rFxI.ok) return true;
      }
      return false;
    }
    if (m === 'ewallet' || m === 'qris') {
      if (bayarQris(S, jml)) return true;
      if (bayarBank()) return true;
      if (cobaAutoFxId('bank')) return true;
      return 'Saldo Dompet Digital, rekening bank & valas tidak cukup untuk ' + rp(jml) + '.';
    }
    if (m === 'dompet' || m === 'cash') {
      if (S.uang && (S.uang.dompet || 0) >= jml) { S.uang.dompet -= jml; return true; }
      if (bayarQris(S, jml)) return true;
      if (bayarBank()) return true;
      if (cobaAutoFxId('dompet')) return true;
      return 'Saldo tunai, Dompet Digital, bank & valas tidak cukup untuk ' + rp(jml) + '.';
    }
    if (bayarBank()) return true;
    if (cobaAutoFxId('bank')) return true;
    if (S.uang && (S.uang.dompet || 0) >= jml) { S.uang.dompet -= jml; return true; }
    return 'Saldo seluruh rekening bank & valas tidak cukup untuk ' + rp(jml) + '.';
  }
  function pindahKeDompet(S, jml) {
    jml = Math.min(jml, laci(S));
    if (jml <= 0) return 'Laci kas kosong.';
    var dariBesar = Math.min(jml, S.uang.besar);
    S.uang.besar -= dariBesar;
    S.uang.kecil -= (jml - dariBesar);
    S.uang.dompet = (S.uang.dompet || 0) + jml;
    return true;
  }
  function pindahKeLaci(S, jml) {
    jml = Math.min(jml, dompet(S));
    if (jml <= 0) return 'Dompet kosong.';
    S.uang.dompet -= jml;
    if (jml >= 50000) S.uang.besar += jml; else S.uang.kecil += jml;
    return true;
  }
  /* Tabungan Khusus: tidak akan tertarik otomatis oleh sistem/gaji/pembelian kecuali diambil sendiri */
  function isiTabunganGaji(S, jml) {
    var nom = (jml === 'semua' || jml === Infinity) ? S.bank.saldo : Math.min(+jml || 0, S.bank.saldo);
    nom = Math.floor(nom);
    if (nom <= 0) return 'Saldo rekening utama tidak cukup untuk dipindahkan ke Tabungan Khusus.';
    S.bank.saldo -= nom;
    S.bank.tabunganGaji = (S.bank.tabunganGaji || 0) + nom;
    catat(S, 'Sisihkan ke Tabungan Khusus', -nom);
    return true;
  }
  function tarikTabunganGaji(S, jml) {
    var tab = S.bank.tabunganGaji || 0;
    var nom = (jml === 'semua' || jml === Infinity) ? tab : Math.min(+jml || 0, tab);
    nom = Math.floor(nom);
    if (nom <= 0) return 'Saldo Tabungan Khusus kosong.';
    S.bank.tabunganGaji -= nom;
    S.bank.saldo += nom;
    catat(S, 'Tarik dari Tabungan Khusus', nom);
    return true;
  }
  function saldoMerchant(m) { return m.tersedia + m.menunggu.reduce(function (t, x) { return t + x.jml; }, 0); }
  function merchantTotal(S) { var t = 0; for (var id in S.merchants) t += saldoMerchant(S.merchants[id]); return t; }

  /* ---------- aksi pemain (jawab: teks hasil, atau Error dengan alasan) ---------- */
  function bolehKeAtm(S) {
    if (S.fase !== 'buka' || S.tutupSementara) return true;
    return !!(g.KK_STAF && S.staf && S.staf.some(function (k) { return !k.cabang && g.KK_STAF.hadir(S, k); }));
  }
  function setor(S, jml, sumber) {
    var b = bankIni(S), T = b.tunai, tempat = T ? T.tempat : 'ATM / Teller';
    if (!bolehKeAtm(S)) return 'Kedai sedang buka tanpa karyawan. Tutup sementara dulu atau rekrut karyawan agar bisa ke ' + tempat + '.';
    var dariDompet = sumber === 'dompet' || (S.usaha && S.usaha.berhentiSewa);
    var stok = Math.max(0, Math.floor(dariDompet ? dompet(S) : (S.uang.besar + S.uang.kecil)));
    if (jml !== 'semua' && jml !== Infinity && (!isFinite(+jml) || +jml <= 0)) return 'Nominal setor tidak valid.';
    jml = (jml === 'semua' || jml === Infinity) ? stok : Math.min(Math.floor(+jml || 0), stok);
    if (jml <= 0) return dariDompet ? 'Dompet kosong.' : 'Laci kosong.';
    var kenaIndomaret = !!(T && jml <= T.maks);
    if (kenaIndomaret && jml < T.min) return 'Setor di ' + tempat + ' minimal ' + rp(T.min) + '.';
    var biaya = kenaIndomaret ? T.biaya : 0;
    if (S.bank.saldo + jml < biaya) return 'Saldo tidak cukup untuk biaya ' + rp(biaya) + '.';
    if (dariDompet) { S.uang.dompet = Math.max(0, Math.round((S.uang.dompet || 0) - jml)); }
    else { var dariBesar = Math.min(jml, S.uang.besar); S.uang.besar -= dariBesar; S.uang.kecil -= jml - dariBesar; }
    S.bank.saldo += jml; catat(S, 'Setor tunai ' + (kenaIndomaret ? tempat : 'Teller') + (dariDompet ? ' (dari dompet)' : ''), jml);
    if (biaya > 0) { S.bank.saldo -= biaya; catat(S, 'Biaya setor tunai ' + tempat, -biaya); }
    sinkronRekeningIndo(S);
    return true;
  }
  function tarik(S, jml, tujuan) {
    var b = bankIni(S), T = b.tunai, tempat = T ? T.tempat : 'ATM / Teller';
    if (!bolehKeAtm(S)) return 'Kedai sedang buka tanpa karyawan. Tutup sementara dulu atau rekrut karyawan agar bisa ke ' + tempat + '.';
    if (!isFinite(+jml) || +jml <= 0) return 'Nominal tarik tidak valid.';
    jml = Math.floor(+jml || 0);
    if (jml <= 0) return 'Nominal tarik tidak valid.';
    var kenaIndomaret = !!(T && jml <= T.maks);
    var biaya = kenaIndomaret ? T.biaya : 0;
    if (S.bank.saldo < jml + biaya) return 'Saldo rekening tidak cukup (' + rp(S.bank.saldo) + ').';
    S.bank.saldo -= jml + biaya;
    if (tujuan === 'dompet') S.uang.dompet = (S.uang.dompet || 0) + jml;
    else S.uang.besar += jml;
    S.bank.tarikHariIni += jml;
    catat(S, 'Tarik tunai ' + (kenaIndomaret ? tempat : 'Teller') + (tujuan === 'dompet' ? ' (ke dompet)' : '') + (biaya ? ' (biaya ' + rp(biaya) + ')' : ''), -(jml + biaya));
    sinkronRekeningIndo(S);
    return true;
  }
  function tukarReceh(S, jml) {
    if (!bolehKeAtm(S)) return 'Kedai sedang buka tanpa karyawan. Tutup sementara dulu atau rekrut karyawan untuk tukar uang kecil.';
    var sisa = BATAS_TUKAR_RECEH - S.uang.tukarHariIni;
    if (sisa <= 0) return 'Warung dan minimarket sekitar hanya bisa menukar ' + BATAS_TUKAR_RECEH.toLocaleString('id-ID') + ' sehari.';
    jml = Math.min(jml, sisa, Math.floor(S.uang.besar / 50000) * 50000);
    if (jml <= 0) return 'Tidak ada uang Rp50.000 atau Rp100.000 di laci untuk ditukar.';
    S.uang.besar -= jml; S.uang.kecil += jml; S.uang.tukarHariIni += jml;
    return true;
  }
  function tarikMerchant(S, id) {
    id = id || S.qris;
    var q = qrisData(id), m = S.merchants[id]; if (!m) return 'QRIS belum terpasang.';
    var jml = m.tersedia;
    if (jml <= 0) return 'Belum ada saldo yang bisa ditarik. Uang QRIS hari ini cair besok hari kerja.';
    var biaya = m.tarikBulanIni >= q.gratis ? q.biayaLebih : 0;
    if (jml <= biaya) return 'Saldo terlalu kecil untuk biaya transfer.';
    m.tersedia = 0; m.tarikBulanIni++;
    S.bank.saldo += jml - biaya; catat(S, 'Transfer dari ' + q.app + (biaya ? ' (biaya ' + biaya.toLocaleString('id-ID') + ')' : ''), jml - biaya);
    return true;
  }
  function topupEwallet(S, id, jml) {
    S.merchants = S.merchants || {};
    var q = qrisData(id) || qrisIni(S);
    if (!q) return 'Dompet digital tidak ditemukan.';
    jml = Math.floor(+jml || 0);
    if (jml < 10000) return 'Minimal Top Up Dompet Digital Rp10.000.';
    var admin = 1000;
    var rTop = bayarGlobalRp(S, jml + admin, 'Top Up ' + q.app + ' (+admin Rp1.000)');
    if (rTop !== true) return rTop;
    if (!S.merchants[q.id]) S.merchants[q.id] = { tersedia: 0, menunggu: [], tarikBulanIni: 0 };
    S.merchants[q.id].tersedia = (S.merchants[q.id].tersedia || 0) + jml;
    return { ok: true, jml: jml, nama: q.app, teks: '💸 Top Up ' + q.app + ' ' + rp(jml) + ' berhasil (admin Rp1.000)! Saldo langsung aktif untuk pembayaran.' };
  }
  function bayarPajak(S, i) {
    var t = S.pajak.tagihan[i]; if (!t || t.dibayar) return 'Tagihan tidak ditemukan.';
    var total = t.jml + t.denda;
    var rPjk = bayarGlobalRp(S, total, 'Setor PPh final ' + t.bulan);
    if (rPjk !== true) return rPjk;
    t.dibayar = true;
    return true;
  }
  function daftarNib(S) {
    if (S.nib) return 'NIB sudah terbit.';
    S.nib = { nomor: String(9120000000000 + Math.floor(Math.random() * 999999999)), n: S.hari };
    return true;
  }

  /* ---------- KUR ---------- */
  function angsuran(plafon, tenor) { var r = N.kur.bunga / 12; return Math.round(plafon * r / (1 - Math.pow(1 + r, -tenor))); }
  /* setelan: bank menyetujui kalau angsuran tidak lebih dari separuh rata-rata laba kotor sebulan */
  function labaBulanan(S) {
    if (S.usaha && S.usaha.berhentiSewa && g.KK_PROPERTI && g.KK_PROPERTI.penghasilan) return g.KK_PROPERTI.penghasilan(S);
    var r = S.riwayat.slice(-30); if (!r.length) return 0;
    return r.reduce(function (t, x) { return t + x.laba; }, 0) / r.length * 30;
  }
  function syaratKur(S) {
    return [
      { ok: S.hariKe >= N.kur.syaratHari, teks: 'Usaha berjalan 6 bulan (sekarang hari ke-' + S.hariKe + ')' },
      { ok: !!S.nib, teks: 'Punya NIB dari OSS' },
      { ok: !S.kreditBuruk, teks: 'Tidak ada riwayat telat bayar cicilan' },
      { ok: S.kur.status !== 'aktif' && S.kur.status !== 'menunggu', teks: 'Tidak sedang punya KUR berjalan' }
    ];
  }
  function ajukanKur(S, plafon, tenor) {
    if (!syaratKur(S).every(function (x) { return x.ok; })) return 'Syarat KUR belum terpenuhi.';
    var a = angsuran(plafon, tenor), batas = labaBulanan(S) / 2;
    if (a > batas) return 'Ditolak: angsuran ' + a.toLocaleString('id-ID') + ' sebulan terlalu besar dibanding penghasilan bulanan. Coba plafon lebih kecil atau tenor lebih panjang.';
    S.kur = { status: 'menunggu', plafon: plafon, tenor: tenor, angsuran: a, siapPada: S.hari + N.kur.hariProses };
    return true;
  }

  /* ---------- Kartu Kredit (aturan Bank Indonesia) ---------- */
  function penghasilanKk(S) {
    if (g.KK_PROPERTI && g.KK_PROPERTI.penghasilan) return g.KK_PROPERTI.penghasilan(S);
    return Math.max(0, Math.round(labaBulanan(S)));
  }
  function hitungLimitKk(S) {
    var KK = N.kartuKredit, gj = penghasilanKk(S);
    var depKk = ((S.invest && S.invest.milik && S.invest.milik.deposito && S.invest.milik.deposito.qty) || 0) * 1000000;
    var totAsetKk = totalBankIndo(S) + ((S.bank && S.bank.tabunganGaji) || 0) + depKk;
    var dasarSaldo = totAsetKk > 0 ? totAsetKk * 0.35 : 0;
    var acuan = Math.max(gj * KK.kaliLimit, dasarSaldo);
    if (gj < KK.syaratGaji && dasarSaldo < KK.limitMin) return KK.limitMin;
    return Math.min(KK.limitMaks, Math.max(KK.limitMin, Math.round(acuan / 1000000) * 1000000));
  }
  function syaratKk(S) {
    var KK = N.kartuKredit, gj = penghasilanKk(S);
    return [
      { ok: S.hariKe >= KK.syaratHari, teks: 'Usaha berjalan minimal 1 bulan (sekarang hari ke-' + S.hariKe + ')' },
      { ok: gj >= KK.syaratGaji, teks: 'Penghasilan minimal ' + rp(KK.syaratGaji) + ' sebulan (sekarang ' + rp(gj) + ')' },
      { ok: !S.kreditBuruk, teks: 'Riwayat kredit lancar (SLIK OJK bersih)' },
      { ok: !S.kk || S.kk.status === 'tidak', teks: 'Belum punya kartu kredit di ' + bankIni(S).nama }
    ];
  }
  function ajukanKk(S) {
    siapkanKk(S);
    if (!syaratKk(S).every(function (x) { return x.ok; })) return 'Syarat pengajuan kartu kredit belum terpenuhi.';
    var lim = hitungLimitKk(S);
    S.kk = { status: 'aktif', limit: lim, pakai: 0, tagihan: 0, minBayar: 0, dibayarBulanIni: 0, denda: 0, sejak: S.hari, iuranTempo: S.hari + 365, mutasi: [] };
    return true;
  }
  function naikLimitKk(S) {
    siapkanKk(S);
    if (S.kk.status !== 'aktif') return 'Kartu kredit tidak aktif.';
    if (S.kreditBuruk || S.kk.denda > 0) return 'Tidak bisa naik limit saat ada tunggakan atau riwayat telat bayar.';
    var baru = hitungLimitKk(S);
    if (baru <= S.kk.limit) return 'Penghasilan saat ini belum cukup untuk menaikkan limit di atas ' + rp(S.kk.limit) + '.';
    S.kk.limit = baru;
    return true;
  }
  function sisaLimitKk(S) {
    siapkanKk(S);
    if (S.kk.status !== 'aktif') return 0;
    var cc = S.kk.cicilan ? Math.round(S.kk.cicilan.pokok * S.kk.cicilan.sisa / S.kk.cicilan.n) : 0;
    return Math.max(0, S.kk.limit - S.kk.pakai - S.kk.tagihan - S.kk.denda - cc);
  }
  function catatKk(S, ket, jml, n) {
    siapkanKk(S);
    S.kk.mutasi.unshift({ n: n == null ? S.hari : n, ket: ket, jml: jml });
    if (S.kk.mutasi.length > 30) S.kk.mutasi.length = 30;
  }
  function pakaiKk(S, jml, ket) {
    siapkanKk(S);
    if (S.kk.status === 'tidak') return 'Belum punya kartu kredit. Ajukan dulu di aplikasi ' + bankIni(S).app + '.';
    if (S.kk.status === 'blokir') return 'Kartu kredit sedang diblokir karena telat bayar tagihan. Lunasi tagihan di aplikasi ' + bankIni(S).app + '.';
    var sisa = sisaLimitKk(S);
    if (jml > sisa) return 'Limit kartu kredit tidak cukup (butuh ' + rp(jml) + ', sisa limit ' + rp(sisa) + ').';
    S.kk.pakai += jml;
    catatKk(S, ket, -jml);
    return true;
  }
  /* ubah tagihan tercetak jadi cicilan tenor 3/6/9/12/18/24 bulan, bunga 1,75% sebulan (anuitas) */
  var TENOR_KK = [3, 6, 9, 12, 18, 24];
  function cicilanKk(tagihan, tenor) {
    var r = N.kartuKredit.bungaBulan;
    return Math.ceil(tagihan * r / (1 - Math.pow(1 + r, -tenor)));
  }
  function cicilKk(S, tenor) {
    siapkanKk(S);
    var k = S.kk; tenor = Number(tenor);
    if (TENOR_KK.indexOf(tenor) < 0) return 'Tenor tidak tersedia.';
    if (k.cicilan) return 'Masih ada cicilan kartu kredit yang berjalan. Lunasi dulu jika ingin membuat cicilan baru.';
    if (k.denda > 0) return 'Lunasi denda dulu sebelum mencicil.';
    var dasar = Math.round((k.tagihan || 0) + (k.pakai || 0));
    if (dasar < 500000) return 'Total pemakaian & tagihan minimal Rp500.000 untuk dicicil.';
    var per = cicilanKk(dasar, tenor);
    k.cicilan = { n: tenor, sisa: tenor, per: per, pokok: dasar };
    catatKk(S, 'Tagihan ' + rp(dasar) + ' dicicil ' + tenor + ' bln', 0);
    k.tagihan = 0; k.pakai = 0; k.minBayar = 0; k.dibayarBulanIni = 0;
    if (k.status === 'blokir') k.status = 'aktif';
    return { ok: true, per: per, tenor: tenor, pokok: dasar };
  }
  function lunasiCicilanKk(S) {
    siapkanKk(S);
    var k = S.kk;
    if (!k.cicilan || k.cicilan.sisa <= 0) return 'Tidak ada cicilan kartu kredit berjalan.';
    var sisaPokok = Math.round(k.cicilan.pokok * k.cicilan.sisa / k.cicilan.n);
    var rLc = bayarGlobalRp(S, sisaPokok, 'Pelunasan cicilan kartu kredit ' + bankIni(S).nama);
    if (rLc !== true) return rLc;
    catatKk(S, 'Pelunasan penuh cicilan KK', sisaPokok);
    k.cicilan = null;
    return { ok: true, jml: sisaPokok };
  }
  function bayarKk(S, jenis) {
    siapkanKk(S);
    var k = S.kk, KK = N.kartuKredit;
    var totalTagihan = k.tagihan + k.denda;
    var jml = 0;
    if (jenis === 'semua') jml = totalTagihan + k.pakai;
    else if (jenis === 'minimal') {
      if (totalTagihan <= 0) return 'Belum ada tagihan cetak yang perlu dibayar.';
      var kurangMin = Math.max(0, k.minBayar - k.dibayarBulanIni);
      jml = Math.min(totalTagihan, Math.max(kurangMin || KK.minRp, Math.min(totalTagihan, KK.minRp)));
    } else {
      if (totalTagihan <= 0) return 'Tagihan bulan ini sudah lunas.';
      jml = totalTagihan;
    }
    if (jml <= 0) return 'Tidak ada tagihan kartu kredit.';
    var rBk = bayarGlobalRp(S, jml, 'Bayar kartu kredit ' + bankIni(S).nama);
    if (rBk !== true) return rBk;
    catatKk(S, 'Pembayaran tagihan', jml);
    var sisaBayar = jml;
    var potongDenda = Math.min(k.denda, sisaBayar); k.denda -= potongDenda; sisaBayar -= potongDenda;
    var potongTagihan = Math.min(k.tagihan, sisaBayar); k.tagihan -= potongTagihan; sisaBayar -= potongTagihan;
    k.dibayarBulanIni += potongDenda + potongTagihan;
    if (sisaBayar > 0) k.pakai = Math.max(0, k.pakai - sisaBayar);
    if (k.status === 'blokir' && k.denda === 0 && (k.tagihan === 0 || k.dibayarBulanIni >= k.minBayar)) k.status = 'aktif';
    return { ok: true, jml: jml };
  }

  /* ---------- pergantian hari: pencairan, akhir bulan, cicilan ---------- */
  function gantiHari(S, nLama, nBaru) {
    var kabar = [], tL = KAL.tgl(nLama), tB = KAL.tgl(nBaru), b = bankIni(S);
    S.uang.tukarHariIni = 0; S.bank.tarikHariIni = 0;
    /* QRIS cair ke saldo tersedia pada hari kerja berikutnya */
    var adaMenunggu = false;
    Object.keys(S.merchants).forEach(function (id) {
      var m = S.merchants[id], q = qrisData(id);
      if (m.aktifPada && nBaru === m.aktifPada) kabar.push('QRIS ' + q.nama + ' sudah aktif.');
      if (!hariKerja(nBaru)) { if (m.menunggu.length) adaMenunggu = true; return; }
      var cair = 0;
      m.menunggu = m.menunggu.filter(function (x) { if (x.n < nBaru) { cair += x.jml; return false; } return true; });
      if (cair) { m.tersedia += cair; kabar.push('Uang QRIS ' + rp(cair) + ' sudah cair di ' + q.app + '. Tarik ke rekening lewat HP.'); }
    });
    if (adaMenunggu) kabar.push('Hari ini libur bank. Uang QRIS cair di hari kerja berikutnya.');
    /* akhir bulan */
    if (tB.m !== tL.m) {
      var adm = Math.min(S.bank.saldo, b.admin);
      if (adm > 0) { S.bank.saldo -= adm; catat(S, 'Biaya administrasi bulanan', -adm, nLama); kabar.push('Biaya admin ' + b.nama + ' ' + rp(adm) + ' dipotong dari rekening.'); }
      for (var mid in S.merchants) S.merchants[mid].tarikBulanIni = 0;
      S.bank.transferBulanIni = 0;
      /* pajak bulan lalu */
      var p = N.pajak, ob = S.pajak.omzetBulan, sebelum = S.omzetTahun - ob;
      var kena = Math.max(0, S.omzetTahun - Math.max(p.bebas, sebelum)), pjk = Math.round(kena * p.tarif);
      var namaBln = N.namaBulan[tL.m - 1];
      if (pjk > 0) { S.pajak.tagihan.push({ bulan: namaBln, jml: pjk, denda: 0, jatuhTempo: KAL.dn(tB.y, tB.m, p.jatuhTempo), dibayar: false }); kabar.push('PPh final ' + namaBln + ' ' + rp(pjk) + ', setor paling lambat tanggal ' + p.jatuhTempo + '.'); }
      S.pajak.omzetBulan = 0;
      S.pajak.tagihan.forEach(function (t) { if (!t.dibayar && nBaru > t.jatuhTempo) { t.denda += Math.round(t.jml * p.dendaPerBulan); } });
    }
    S.pajak.tagihan.forEach(function (t) { if (!t.dibayar && nBaru === t.jatuhTempo + 1) kabar.push('PPh final ' + t.bulan + ' lewat jatuh tempo. Denda berjalan tiap bulan.'); });
    /* KUR */
    var k = S.kur;
    if (k.status === 'menunggu' && nBaru >= k.siapPada) {
      k.status = 'aktif'; k.sisa = k.tenor; k.tempo = Math.min(28, tB.d); k.tunggakan = 0;
      S.bank.saldo += k.plafon; catat(S, 'Pencairan KUR', k.plafon, nBaru);
      kabar.push('KUR ' + rp(k.plafon) + ' disetujui dan cair ke rekening. Angsuran ' + rp(k.angsuran) + ' tiap tanggal ' + k.tempo + '.');
    } else if (k.status === 'aktif') {
      var blnBaruK = tB.y * 12 + tB.m;
      if (tB.d === k.tempo && k.sisa > 0 && (k.terbayarSampai || 0) < blnBaruK) { k.terbayarSampai = blnBaruK; k.tunggakan += k.angsuran; k.sisa--; }
      if (k.tunggakan > 0) {
        var bayar = Math.min(k.tunggakan, S.bank.saldo);
        if (bayar > 0) { S.bank.saldo -= bayar; k.tunggakan -= bayar; catat(S, 'Angsuran KUR', -bayar, nBaru); }
        if (k.tunggakan > 0 && tB.d === k.tempo) { tandaiKreditBuruk(S, nBaru); kabar.push('Saldo kurang untuk angsuran KUR. Tunggakan ' + rp(k.tunggakan) + ' tercatat di riwayat kredit (pemutihan otomatis 1 tahun).'); }
        else if (bayar > 0) kabar.push('Angsuran KUR ' + rp(bayar) + ' dipotong dari rekening.');
      }
      if (k.sisa === 0 && k.tunggakan === 0) { k.status = 'lunas'; kabar.push('KUR lunas.'); }
    }
    /* Kartu Kredit: cetak tagihan tiap ganti bulan, jatuh tempo tanggal 18 (aturan BI) */
    siapkanKk(S);
    var kk = S.kk, KK = N.kartuKredit;
    if (kk.status !== 'tidak') {
      if (tB.m !== tL.m) {
        var bunga = 0;
        /* jika tagihan bulan lalu belum lunas penuh, kena bunga BI maks 1,75% sebulan (hanya atas sisa tagihan tercetak, bukan pemakaian baru) */
        if (kk.tagihan > 0) {
          bunga = Math.round(kk.tagihan * KK.bungaBulan);
          kk.tagihan += bunga;
          catatKk(S, 'Bunga kartu kredit 1,75%', -bunga, nBaru);
        }
        if (kk.cicilan) {
          kk.tagihan += kk.cicilan.per; kk.cicilan.sisa--;
          catatKk(S, 'Cicilan kartu kredit (sisa ' + kk.cicilan.sisa + ' bln)', -kk.cicilan.per, nBaru);
          if (kk.cicilan.sisa <= 0) kk.cicilan = null;
        }
        kk.tagihan += kk.pakai;
        kk.pakai = 0;
        kk.dibayarBulanIni = 0;
        kk.minBayar = kk.tagihan > 0 ? Math.min(kk.tagihan, Math.max(KK.minRp, Math.round(kk.tagihan * KK.minPersen))) : 0;
        if (kk.tagihan > 0) kabar.push('Tagihan kartu kredit ' + b.nama + ' tercetak ' + rp(kk.tagihan) + (bunga ? ' (termasuk bunga 1,75% ' + rp(bunga) + ')' : '') + '. Bayar minimal ' + rp(kk.minBayar) + ' paling lambat tanggal ' + KK.jatuhTempo + '.');
      }
      /* Autodebit otomatis tagihan kartu kredit pada tanggal jatuh tempo (tgl 18) agar tidak kena denda */
      if (tB.d === KK.jatuhTempo && (kk.tagihan + kk.denda) > 0) {
        var totKk = kk.tagihan + kk.denda;
        if (S.bank.saldo >= totKk) {
          var rAutoPenuh = bayarKk(S, 'penuh');
          if (rAutoPenuh && rAutoPenuh.ok) kabar.push('💳 Autodebit Kartu Kredit ' + b.nama + ' penuh ' + rp(rAutoPenuh.jml) + ' berhasil (bebas bunga & denda).');
        } else if (kk.dibayarBulanIni < kk.minBayar) {
          var rAutoMin = bayarKk(S, 'minimal');
          if (rAutoMin && rAutoMin.ok) kabar.push('💳 Autodebit minimum Kartu Kredit ' + b.nama + ' ' + rp(rAutoMin.jml) + ' berhasil (saldo belum cukup untuk bayar penuh).');
        }
      }
      if (tB.d === KK.jatuhTempo + 1 && kk.tagihan > 0 && kk.dibayarBulanIni < kk.minBayar) {
        var dnd = Math.min(KK.dendaMaks, Math.max(10000, Math.round(kk.tagihan * KK.dendaPersen)));
        kk.denda += dnd;
        kk.status = 'blokir';
        tandaiKreditBuruk(S, nBaru);
        catatKk(S, 'Denda keterlambatan BI', -dnd, nBaru);
        kabar.push('Kartu kredit lewat jatuh tempo tanggal ' + KK.jatuhTempo + '. Kena denda BI ' + rp(dnd) + ' dan kartu diblokir sampai dibayar.');
      }
      if (kk.iuranTempo && nBaru >= kk.iuranTempo) {
        kk.pakai += KK.iuranTahunan;
        kk.iuranTempo = nBaru + 365;
        catatKk(S, 'Iuran tahunan kartu kredit', -KK.iuranTahunan, nBaru);
        kabar.push('Iuran tahunan kartu kredit ' + rp(KK.iuranTahunan) + ' masuk ke pemakaian bulan ini.');
      }
    }
    /* PayLater: cetak cicilan bulanan tiap ganti bulan, jatuh tempo tgl 5 */
    var pl = siapkanPaylater(S), PL = N.paylater || { jatuhTempo: 5, dendaPersen: 0.05 };
    if (tB.m !== tL.m && pl.cicilan.length) {
      var totBlnPl = 0;
      pl.cicilan = pl.cicilan.filter(function (c) {
        if (c.sisa > 0) {
          totBlnPl += c.per;
          c.sisa--;
          catatPaylater(S, 'Tagihan ' + c.ket + ' (sisa ' + c.sisa + ' bln)', -c.per, nBaru);
        }
        return c.sisa > 0;
      });
      if (totBlnPl > 0) {
        pl.tagihan = (pl.tagihan || 0) + totBlnPl;
        kabar.push('🧾 Tagihan PayLater bulan ini tercetak ' + rp(pl.tagihan) + '. Jatuh tempo tanggal ' + PL.jatuhTempo + '.');
      }
    }
    if (tB.d === PL.jatuhTempo && (pl.tagihan + pl.denda) > 0 && S.bank.saldo >= (pl.tagihan + pl.denda)) {
      var rPlAuto = bayarPaylater(S, 'tagihan');
      if (rPlAuto && rPlAuto.ok) kabar.push('🧾 Autodebit PayLater ' + rp(rPlAuto.jml) + ' lunas tepat waktu.');
    } else if (tB.d === PL.jatuhTempo + 1 && pl.tagihan > 0) {
      var dndPl = Math.max(10000, Math.round(pl.tagihan * PL.dendaPersen));
      pl.denda = (pl.denda || 0) + dndPl;
      pl.status = 'beku';
      tandaiKreditBuruk(S, nBaru);
      catatPaylater(S, 'Denda telat bayar PayLater 5%', -dndPl, nBaru);
      kabar.push('⚠️ PayLater lewat jatuh tempo tanggal ' + PL.jatuhTempo + '! Kena denda ' + rp(dndPl) + ' dan akun dibekukan sementara.');
    }
    /* P703: Kartu Kredit BBM Global — cetak cicilan bulanan (maks 3 bln) tiap tgl 1, autodebit jatuh tempo tgl 15 */
    var kb = siapkanKkBbm(S);
    if (kb.aktif) {
      if (tB.m !== tL.m) {
        var totBlnBbm = 0;
        if ((kb.pakaiKredit || 0) > 0) {
          totBlnBbm += Math.round(kb.pakaiKredit);
          kb.pakaiKredit = 0;
        }
        kb.cicilan = (kb.cicilan || []).filter(function (c) {
          if (c.sisa > 0) {
            totBlnBbm += c.per;
            c.sisa--;
            catatKkBbm(S, 'Cicilan ' + c.ket + ' (sisa ' + c.sisa + ' bln)', -c.per, nBaru);
          }
          return c.sisa > 0;
        });
        if (totBlnBbm > 0) {
          kb.tagihan = Math.round((kb.tagihan || 0) + totBlnBbm);
          kabar.push('⛽ Tagihan Kartu Kredit BBM Global tercetak ' + rp(kb.tagihan) + '. Jatuh tempo tgl ' + TEMPO_KK_BBM + ' (bisa dicicil maks 3 bln di Bank → Kartu).');
        }
      }
      if (tB.d === TEMPO_KK_BBM && ((kb.tagihan || 0) + (kb.denda || 0)) > 0) {
        var rAutoBbm = bayarKkBbm(S, 'tagihan');
        if (rAutoBbm && rAutoBbm.ok) kabar.push('⛽ Autodebit Kartu Kredit BBM Global ' + rp(rAutoBbm.jml) + ' lunas tepat waktu.');
      } else if (tB.d === TEMPO_KK_BBM + 1 && (kb.tagihan || 0) > 0) {
        var dndBbm = Math.min(250000, Math.max(15000, Math.round(kb.tagihan * 0.02)));
        kb.denda = (kb.denda || 0) + dndBbm;
        catatKkBbm(S, 'Denda keterlambatan Kartu BBM (2%)', -dndBbm, nBaru);
        kabar.push('⚠️ Tagihan Kartu Kredit BBM Global lewat tgl ' + TEMPO_KK_BBM + ' (+denda ' + rp(dndBbm) + '). Bayar di HP → Bank → Kartu.');
      }
    }
    /* Pemutihan otomatis SLIK / riwayat kredit 1 tahun (365 hari) sejak tunggakan terakhir */
    if (S.kreditBuruk) {
      if (!S.kreditBurukSampai) S.kreditBurukSampai = nBaru + 365;
      if (nBaru >= S.kreditBurukSampai) {
        S.kreditBuruk = false;
        S.kreditBurukPada = 0;
        S.kreditBurukSampai = 0;
        if (S.eko) S.eko.slikKol = 1;
        kabar.push('✨ Pemutihan SLIK OJK 1 tahun selesai! Riwayat kreditmu kembali bersih (Kol 1) dan bisa mengajukan kredit lagi.');
      }
    }
    return kabar;
  }
  function sinkronRekeningIndo(S) {
    if (!S || !S.bank) return {};
    if (!S.bank.id) S.bank.id = (N.bank[0] && N.bank[0].id) || 'bca';
    if (!S.bank.rekening || typeof S.bank.rekening !== 'object') S.bank.rekening = {};
    (N.bank || []).forEach(function (bk) {
      if (typeof S.bank.rekening[bk.id] !== 'number' || isNaN(S.bank.rekening[bk.id])) S.bank.rekening[bk.id] = 0;
    });
    S.bank.rekening[S.bank.id] = Math.max(0, Math.round(S.bank.saldo || 0));
    return S.bank.rekening;
  }
  function daftarBankIndo(S) {
    var rek = sinkronRekeningIndo(S);
    return (N.bank || []).map(function (bk) {
      return { id: bk.id, nama: bk.nama, app: bk.app, admin: bk.admin || 0, batasTransfer: bk.batasTransfer || 0, gratisTransfer: bk.gratisTransfer || 0, saldo: rek[bk.id] || 0, aktif: bk.id === (S && S.bank && S.bank.id) };
    });
  }
  function totalBankIndo(S) {
    return daftarBankIndo(S).reduce(function (t, x) { return t + (x.saldo || 0); }, 0);
  }
  function pilihBankIndo(S, bankId) {
    if (!S || !S.bank) return 'Rekening belum siap.';
    var bk = (N.bank || []).filter(function (x) { return x.id === bankId; })[0];
    if (!bk) return 'Bank Indonesia tidak ditemukan.';
    sinkronRekeningIndo(S);
    S.bank.id = bk.id;
    S.bank.saldo = S.bank.rekening[bk.id] || 0;
    return { ok: true, bank: bk, saldo: S.bank.saldo };
  }
  function transferAntarBankIndo(S, dariId, keId, jml) {
    if (!S || !S.bank) return 'Rekening belum siap.';
    if (!dariId || !keId || dariId === keId) return 'Pilih bank asal dan tujuan yang berbeda.';
    var bkDari = (N.bank || []).filter(function (x) { return x.id === dariId; })[0];
    var bkKe = (N.bank || []).filter(function (x) { return x.id === keId; })[0];
    if (!bkDari || !bkKe) return 'Bank asal/tujuan tidak valid.';
    var rek = sinkronRekeningIndo(S);
    var salDari = rek[dariId] || 0;
    var nom = jml === 'semua' ? salDari : Math.max(0, Math.round(+jml || 0));
    if (nom <= 0) return 'Nominal transfer tidak valid.';
    var gratisB = bkDari.gratisTransfer && (S.bank.transferBulanIni || 0) < bkDari.gratisTransfer;
    var fee = (jml === 'semua' || gratisB) ? 0 : (N.biFast || 2500);
    if (jml === 'semua' && !gratisB && nom > (N.biFast || 2500)) {
      fee = N.biFast || 2500;
      nom = nom - fee;
    }
    if (salDari < nom + fee) return 'Saldo ' + bkDari.nama + ' tidak cukup (' + rp(salDari) + ').';
    rek[dariId] = salDari - nom - fee;
    rek[keId] = (rek[keId] || 0) + nom;
    if (S.bank.id === dariId) S.bank.saldo = rek[dariId];
    if (S.bank.id === keId) S.bank.saldo = rek[keId];
    S.bank.transferBulanIni = (S.bank.transferBulanIni || 0) + 1;
    catat(S, 'Transfer ' + bkDari.nama + ' → ' + bkKe.nama + (fee ? ' (biaya ' + rp(fee) + ')' : ''), -(nom + fee));
    return { ok: true, dari: bkDari, ke: bkKe, jml: nom, fee: fee };
  }
  function bayarDariBankIndo(S, bankId, rpTotal, ket) {
    if (!S || !S.bank) return 'Rekening belum siap.';
    var id = bankId || S.bank.id;
    var rek = sinkronRekeningIndo(S);
    var bk = (N.bank || []).filter(function (x) { return x.id === id; })[0] || bankIni(S);
    var rpTot = Math.max(0, Math.round(+rpTotal || 0));
    if (rpTot <= 0) return 'Nominal tidak valid.';
    if ((rek[id] || 0) < rpTot) return 'Saldo ' + bk.nama + ' tidak cukup (' + rp(rek[id] || 0) + ', butuh ' + rp(rpTot) + ').';
    rek[id] = (rek[id] || 0) - rpTot;
    if (S.bank.id === id) S.bank.saldo = rek[id];
    catat(S, (ket || 'Pembayaran') + ' (' + bk.nama + ')', -rpTot);
    return { ok: true, bank: bk, rp: rpTot };
  }
  function rp(n) { return 'Rp' + Math.round(n).toLocaleString('id-ID'); }

  g.KK_UANG = { siapkan: siapkan, migrasi: migrasi, qrisData: qrisData, qrisAktif: qrisAktif, tersedia: tersedia, bayarQris: bayarQris, pasangQris: pasangQris, tutupQris: tutupQris,
    biayaTransfer: biayaTransfer, catatTransfer: catatTransfer, saldoMerchant: saldoMerchant, bayarTunai: bayarTunai, terimaQris: terimaQris, laci: laci, dompet: dompet, bayarDompet: bayarDompet, tambahDompet: tambahDompet, tambahBank: tambahBank, bayarPilihan: bayarPilihan, pindahKeDompet: pindahKeDompet, pindahKeLaci: pindahKeLaci, isiTabunganGaji: isiTabunganGaji, tarikTabunganGaji: tarikTabunganGaji, merchantTotal: merchantTotal,
    bolehKeAtm: bolehKeAtm, setor: setor, tarik: tarik, tukarReceh: tukarReceh, tarikMerchant: tarikMerchant, topupEwallet: topupEwallet, bayarPajak: bayarPajak, daftarNib: daftarNib,
    angsuran: angsuran, syaratKur: syaratKur, ajukanKur: ajukanKur,
    penghasilanKk: penghasilanKk, cicilKk: cicilKk, lunasiCicilanKk: lunasiCicilanKk, cicilanKk: cicilanKk, TENOR_KK: TENOR_KK, hitungLimitKk: hitungLimitKk, syaratKk: syaratKk, ajukanKk: ajukanKk, naikLimitKk: naikLimitKk, sisaLimitKk: sisaLimitKk, pakaiKk: pakaiKk, bayarKk: bayarKk,
    siapkanPaylater: siapkanPaylater, terpakaiPaylater: terpakaiPaylater, sisaLimitPaylater: sisaLimitPaylater, cicilanPaylater: cicilanPaylater, pakaiPaylater: pakaiPaylater, bayarPaylater: bayarPaylater, naikLimitPaylater: naikLimitPaylater,
    siapkanKkBbm: siapkanKkBbm, terpakaiKreditBbm: terpakaiKreditBbm, sisaLimitKkBbm: sisaLimitKkBbm, totalDayaBeliKkBbm: totalDayaBeliKkBbm, cicilanKkBbm: cicilanKkBbm, infoKkBbm: infoKkBbm, daftarKkBbm: daftarKkBbm, topupKkBbm: topupKkBbm, pakaiKkBbm: pakaiKkBbm, cicilKkBbm: cicilKkBbm, bayarKkBbm: bayarKkBbm, HARGA_DAFTAR_KK_BBM: HARGA_DAFTAR_KK_BBM, LIMIT_KREDIT_KK_BBM: LIMIT_KREDIT_KK_BBM, TENOR_KK_BBM: TENOR_KK_BBM,
    bayarGlobalRp: bayarGlobalRp,
    gantiHari: gantiHari, bankIni: bankIni, qrisIni: qrisIni, catat: catat,
    sinkronRekeningIndo: sinkronRekeningIndo, daftarBankIndo: daftarBankIndo, totalBankIndo: totalBankIndo, pilihBankIndo: pilihBankIndo, transferAntarBankIndo: transferAntarBankIndo, bayarDariBankIndo: bayarDariBankIndo,
    tandaiKreditBuruk: tandaiKreditBuruk, pemutihanCicilan: pemutihanCicilan,
    hariKerja: hariKerja, BATAS_TUKAR_RECEH: BATAS_TUKAR_RECEH };
})(window);
