/* motor.js — beli motor (tunai, kredit, bekas), bensin, perawatan, pajak tahunan, dan perjalanan.
   Rancangan bagian "Motor & bensin". Angka bertanda "perkiraan" atau "setelan" disetel di tahap 10. */
(function (g) {
  'use strict';
  var N = g.KK_NYATA, KAL = g.KK_KAL, R = N.rawat, KR = N.kreditMotor;
  var KECEPATAN = { biasa: 25, pulangKantor: 18, hujan: 15 };

  function rp(n) { return 'Rp' + Math.round(n).toLocaleString('id-ID'); }
  function blnNo(n) { var t = KAL.tgl(n); return t.y * 12 + t.m; }
  function blnTagih(S, tempo) { var t = KAL.tgl(S.hari); return t.y * 12 + t.m + (t.d > tempo ? 1 : 0); }
  function wilayah(S) { var k = N.kota.filter(function (x) { return x.id === S.kota; })[0]; return (k && k.bbm) || 'sumatera'; }
  function catatBank(S, ket, jml, n) { S.bank.mutasi.unshift({ n: n == null ? S.hari : n, ket: ket, jml: jml }); if (S.bank.mutasi.length > 40) S.bank.mutasi.length = 40; }

  function sinkronAktif(S) {
    S.armadaMotor = S.armadaMotor || [];
    if (!S.armadaMotor.length) { S.motorAktif = 0; S.motor = null; return; }
    if (S.motorAktif == null || S.motorAktif < 0 || S.motorAktif >= S.armadaMotor.length) S.motorAktif = 0;
    S.motor = S.armadaMotor[S.motorAktif];
  }
  /* P211 + P385: upgrade & modifikasi spek motor maksimal 3 level */
  var UPGRADE_MAKS = 3;
  var UPGRADE_INFO = {
    mesin: { nama: 'Mesin & Performa', ket: '+5 km/j top speed & tarikan lebih halus tiap level', persenHarga: 0.06, naikHarga: 0.04, minHarga: 900000 },
    tangki: { nama: 'Tangki BBM / Baterai EV', ket: '+15% kapasitas tangki/baterai tiap level', persenHarga: 0.035, naikHarga: 0.025, minHarga: 600000 },
    efisiensi: { nama: 'Efisiensi / Tune-Up Eco', ket: '+12% lebih irit km/liter (atau jarak baterai EV lebih jauh) tiap level', persenHarga: 0.04, naikHarga: 0.03, minHarga: 700000 }
  };
  function normMotor(m) {
    if (!m || !m.id) return;
    if (!m.upg) m.upg = { mesin: 0, tangki: 0, efisiensi: 0 };
    if (m.baseKml == null) m.baseKml = m.kml || 45;
    if (m.baseTangki == null) m.baseTangki = m.tangki || 0;
    if (m.baseJarak == null) m.baseJarak = m.jarakPenuh || 0;
    if (m.id === 'satriafu' || m.id === 'satriafu-bekas') m.baseTangki = 4.9;
    var u = m.upg;
    if (m.bbm === 'listrik') { m.jarakPenuh = Math.round(m.baseJarak * (1 + 0.15 * (u.tangki || 0)) * (1 + 0.12 * (u.efisiensi || 0))); if (m.baterai > m.jarakPenuh) m.baterai = m.jarakPenuh; }
    else { m.kml = Math.round(m.baseKml * (1 + 0.12 * (u.efisiensi || 0)) * 10) / 10; m.tangki = Math.round(m.baseTangki * (1 + 0.15 * (u.tangki || 0)) * 100) / 100; if (m.isi > m.tangki) m.isi = m.tangki; }
  }
  function biayaUpgrade(m, jenis) {
    var info = UPGRADE_INFO[jenis]; if (!m || !info) return 0;
    var lvl = (m.upg && m.upg[jenis]) || 0, h = m.harga || 20000000;
    return Math.max(info.minHarga, Math.round(h * (info.persenHarga + lvl * info.naikHarga) / 10000) * 10000);
  }
  function upgrade(S, jenis) {
    var m = S.motor; if (!m) return 'Belum punya motor.';
    var info = UPGRADE_INFO[jenis]; if (!info) return 'Jenis upgrade tidak dikenal.';
    if (disewakan(S)) return 'Motor sedang disewakan. Hentikan sewa dulu.';
    normMotor(m);
    var lvl = m.upg[jenis] || 0;
    if (lvl >= UPGRADE_MAKS) return info.nama + ' sudah level maksimal (Lv ' + UPGRADE_MAKS + ').';
    var biaya = biayaUpgrade(m, jenis);
    if (g.KK_UANG && g.KK_UANG.bayarPilihan) {
      var byUm = g.KK_UANG.bayarPilihan(S, biaya, 'Upgrade ' + info.nama + ' ' + m.nama + ' (Lv ' + (lvl + 1) + ')', S._metodeBayar || 'bank');
      if (byUm !== true) return byUm;
    } else if (S.bank.saldo >= biaya) { S.bank.saldo -= biaya; catatBank(S, 'Upgrade ' + info.nama + ' ' + m.nama + ' (Lv ' + (lvl + 1) + ')', -biaya); }
    else if ((S.uang && S.uang.dompet || 0) >= biaya) { S.uang.dompet -= biaya; }
    else return 'Dana tidak cukup untuk upgrade ' + info.nama + ' (' + rp(biaya) + ').';
    m.upg[jenis] = lvl + 1; m.totalUpgrade = (m.totalUpgrade || 0) + biaya;
    S.hariIni.bengkel = (S.hariIni.bengkel || 0) + biaya;
    normMotor(m);
    return { ok: true, biaya: biaya, level: m.upg[jenis], teks: 'Upgrade ' + info.nama + ' ' + m.nama + ' naik ke Lv ' + m.upg[jenis] + '/' + UPGRADE_MAKS + ' (' + rp(biaya) + ')!' };
  }
  function siapkan(S) {
    if (!S.armadaMotor) {
      S.armadaMotor = S.motor ? [S.motor] : [];
      S.motorAktif = 0;
    }
    S.armadaMotor.forEach(function (mt) {
      if (mt.kmBan == null) mt.kmBan = mt.km || 0;
      if (mt.totalHasil == null) mt.totalHasil = 0;
      if (mt.id === 'satriafu' || mt.id === 'satriafu-bekas') mt.tangki = 4.9;
      normMotor(mt);
    });
    sinkronAktif(S);
    S.bbmFaktor = S.bbmFaktor || { pertamax: 1, turbo: 1 };
    if (!S.pasarBekas) bekasBaru(S);
    return S;
  }
  function pilihAktif(S, idx) {
    if (!S.armadaMotor || !S.armadaMotor[idx]) return 'Motor tidak ditemukan.';
    if (S.ojek && S.ojek.online && S.ojek.mode !== 'mobil' && S.ojek.mode !== 'pikap') return 'Berhenti narik ojol motor dulu sebelum ganti motor utama.';
    S.motorAktif = idx;
    S.armadaMotor.forEach(function (mt) {
      if (mt.kmBan == null) mt.kmBan = mt.km || 0;
      if (mt.totalHasil == null) mt.totalHasil = 0;
      if (mt.id === 'satriafu' || mt.id === 'satriafu-bekas') mt.tangki = 4.9;
      normMotor(mt);
    });
    sinkronAktif(S);
    return true;
  }
  function jumlah(S) { return S.armadaMotor ? S.armadaMotor.length : (S.motor ? 1 : 0); }
  function infoSpbuNegara(S) {
    var LN = g.KK_LN;
    var neg = (LN && LN.negaraAktif) ? LN.negaraAktif(S) : 'id';
    var SJ = g.KK_SEJARAH;
    var sp = (SJ && SJ.spbuNegara) ? SJ.spbuNegara(neg) : {
      neg: neg, mata: 'IDR', spbu: 'SPBU Pertamina', ev: 'SPKLU PLN Fast Charging', adaEcer: true, ecerNama: 'Warung Madura',
      label: N.bbm && N.bbm.nama ? N.bbm.nama : { pertalite: 'Pertalite', pertamax: 'Pertamax', turbo: 'Pertamax Turbo', solar: 'Bio Solar', dexlite: 'Dexlite', dex: 'Pertamina Dex', listrik: 'SPKLU Fast DC' },
      ket: { pertalite: 'RON 90 · Subsidi', pertamax: 'RON 92 · Bersih', turbo: 'RON 98 · Performa', solar: 'CN 48 · Subsidi', dexlite: 'CN 51 · Premium', dex: 'CN 53 · Performa', listrik: 'SPKLU Fast DC' }
    };
    var infoM = (LN && LN.infoMataUang) ? LN.infoMataUang(S, neg) : { neg: 'id', mata: 'IDR', simbol: 'Rp', kurs: 1, des: 0, asing: false };
    sp.simbol = infoM.simbol || 'Rp';
    sp.asing = !!infoM.asing;
    sp.kurs = infoM.kurs || 1;
    sp.des = infoM.des || 0;
    sp.namaNegara = infoM.namaNegara || 'Indonesia';
    sp.infoMata = infoM;
    return sp;
  }
  function hargaBbmAsing(S, jenis) {
    var sp = infoSpbuNegara(S);
    if (!sp.asing || !(g.KK_SEJARAH && g.KK_SEJARAH.bbmNegara)) {
      var hrId = hargaBbm(S, jenis);
      return { mata: 'IDR', simbol: 'Rp', asing: false, hargaLokal: hrId, hargaRp: hrId, labelJenis: (sp.label && sp.label[jenis]) || jenis, spbu: sp.spbu, ev: sp.ev };
    }
    var r = g.KK_SEJARAH.bbmNegara(S.hari, jenis, sp.neg, wilayah(S), sp.kurs);
    return {
      mata: sp.mata, simbol: sp.simbol, asing: true, des: sp.des, infoMata: sp.infoMata,
      hargaLokal: r.hargaLokal, hargaRp: r.hargaRp,
      labelJenis: (sp.label && sp.label[jenis]) || jenis,
      spbu: sp.spbu, ev: sp.ev
    };
  }
  function hargaBbm(S, jenis) {
    var LN = g.KK_LN;
    var neg = (LN && LN.negaraAktif) ? LN.negaraAktif(S) : 'id';
    if (neg && neg !== 'id' && g.KK_SEJARAH && g.KK_SEJARAH.bbmNegara) {
      var im = LN.infoMataUang ? LN.infoMataUang(S, neg) : null;
      var ra = g.KK_SEJARAH.bbmNegara(S && S.hari, jenis, neg, wilayah(S), im ? im.kurs : null);
      if (ra && ra.hargaRp > 0) return ra.hargaRp;
    }
    if (jenis === 'listrik') return R.tarifListrik;
    var hs = g.KK_SEJARAH ? g.KK_SEJARAH.bbm(S.hari, jenis, wilayah(S)) : null;
    if (hs) return hs; /* harga nyata sesuai tanggal game (P180) */
    if (jenis === 'solar') return N.solar;
    var h = (N.bbm[wilayah(S)] && N.bbm[wilayah(S)][jenis]) || 10000;
    return jenis === 'pertalite' ? h : Math.round(h * ((S && S.bbmFaktor && S.bbmFaktor[jenis]) || 1) / 50) * 50;
  }
  function punya(S) { return !!S.motor; }
  function disewakan(S, idx) {
    var i = idx != null ? +idx : ((S && S.motorAktif) || 0);
    return !!(S && S.sewaBarang && S.sewaBarang['motor:' + i]);
  }
  function siapPakai(S) { return !!S.motor && !disewakan(S); }

  /* ---------- beli ---------- */
  function motorBaru(model) {
    return { id: model.id, nama: model.nama, harga: model.harga, kml: model.kml, bbm: model.bbm, tangki: model.tangki || 0, muat: model.muat,
      jarakPenuh: model.jarakPenuh || 0, kwh: model.kwh || 0, kuat: !!model.kuat, olisamping: !!model.olisamping,
      isi: model.bbm === 'listrik' ? 0 : 1, baterai: model.bbm === 'listrik' ? model.jarakPenuh : 0, km: 0, kmOli: 0, kmServis: 0, kmBan: 0, totalHasil: 0, kelas: model.kelas || 'harian', bekas: null, aks: {}, kredit: null };
  }
  function cekGarasi(S) {
    S.armadaMotor = S.armadaMotor || (S.motor ? [S.motor] : []);
    return null; /* bisa punya lebih dari 1 motor tanpa batas */
  }
  function bayarDealer(S, jml, ket, cara) {
    return g.KK_UANG.bayarPilihan(S, jml, 'Dealer Motor: ' + ket, S._metodeBayar || cara || 'bank', { tanpaIndeks: true, rp: true });
  }
  function kotaBeliMotor(S) {
    return (g.KK_DIRI && g.KK_DIRI.kabDi) ? (g.KK_DIRI.kabDi(S) || S.kota) : S.kota;
  }
  function tambahArmada(S, m) {
    S.armadaMotor = S.armadaMotor || [];
    S.armadaMotor.push(m);
    S.motorAktif = S.armadaMotor.length - 1;
    S.armadaMotor.forEach(function (mt) {
      if (mt.kmBan == null) mt.kmBan = mt.km || 0;
      if (mt.totalHasil == null) mt.totalHasil = 0;
      if (mt.id === 'satriafu' || mt.id === 'satriafu-bekas') mt.tangki = 4.9;
      normMotor(mt);
    });
    sinkronAktif(S);
  }
  function beliTunai(S, id, cara) {
    var e = cekGarasi(S); if (e) return e;
    var m = N.motor.filter(function (x) { return x.id === id; })[0]; if (!m) return 'Motor tidak dikenal.';
    var tK = KAL.tgl(S.hari), thM = m.tahun || 2020, blM = m.bulanRilis || 1;
    if (thM > tK.y || (thM === tK.y && blM > tK.m)) return m.nama + ' baru rilis ' + ((N.namaBulan && N.namaBulan[blM - 1]) || ('Bulan ' + blM)) + ' ' + thM + '.';
    var inf = (g.KK_PASAR_KEND && g.KK_PASAR_KEND.infoPasar) ? g.KK_PASAR_KEND.infoPasar(S, m, 'motor') : null;
    var totalHrg = inf ? inf.totalHarga : m.harga;
    var by = bayarDealer(S, totalHrg, (inf && inf.impor ? 'Impor ' : 'Beli ') + m.nama + ' tunai', cara);
    if (by !== true) return by;
    var unit = motorBaru(m); unit.harga = totalHrg; unit.pajakTempo = S.hari + 365; unit.dibeli = S.hari;
    unit.kotaLokasi = kotaBeliMotor(S);
    if (inf && inf.impor && inf.hariInden > 0 && g.KK_PASAR_KEND && g.KK_PASAR_KEND.catatInden) {
      var rec = g.KK_PASAR_KEND.catatInden(S, 'motor', unit, inf, unit.kotaLokasi);
      return { ok: true, inden: true, hariInden: inf.hariInden, hariTiba: rec.hariTiba, asalNama: inf.asalNama, bendera: inf.bendera, nama: m.nama, totalHarga: totalHrg, biayaPajak: inf.biayaPajak, biayaOngkir: inf.biayaOngkir };
    }
    tambahArmada(S, unit);
    return true;
  }
  /* nilai jual ke pedagang (perkiraan, data jualKendaraan) */
  function nilaiJual(S, k) {
    var J = N.jualKendaraan, tahun = (S.hari - (k.dibeli == null ? S.hari : k.dibeli)) / 365;
    var f = k.bekas ? 0.85 : J.awal; f -= J.perTahun * tahun + J.perKm * k.km;
    var bonusUpg = Math.round((k.totalUpgrade || 0) * 0.4);
    return Math.round((k.harga * Math.max(J.min, Math.min(k.bekas ? 0.9 : J.awal, f)) + bonusUpg) / 100000) * 100000;
  }
  function jual(S, idx) {
    var i = idx != null ? +idx : (S.motorAktif || 0);
    var m = (S.armadaMotor && S.armadaMotor[i]) || S.motor;
    if (!m) return 'Belum punya motor.';
    if (m.kredit) return 'Motor masih kredit. Lunasi dulu sebelum dijual.';
    if (S.ojek && S.ojek.online && i === (S.motorAktif || 0)) return 'Matikan aplikasi driver dulu.';
    var h = nilaiJual(S, m); S.bank.saldo += h; catatBank(S, 'Jual ' + m.nama, h);
    if (S.armadaMotor && S.armadaMotor.length) {
      S.armadaMotor.splice(i, 1); S.motorAktif = 0; sinkronAktif(S);
      if (S.sewaBarang) {
        var baruSw = {};
        Object.keys(S.sewaBarang).forEach(function (k) {
          if (k.indexOf('motor:') === 0) {
            var ki = +k.slice(6);
            if (ki < i) baruSw[k] = S.sewaBarang[k];
            else if (ki > i) baruSw['motor:' + (ki - 1)] = S.sewaBarang[k];
          } else baruSw[k] = S.sewaBarang[k];
        });
        S.sewaBarang = baruSw;
      }
    }
    else { S.motor = null; if (S.sewaBarang) delete S.sewaBarang['motor:0']; }
    return { ok: true, harga: h };
  }
  function bayarCicilan(S) {
    var m = S.motor; if (!m || !m.kredit) return 'Tidak ada cicilan motor.';
    var k = m.kredit;
    if (k.tunggakan > 0) {
      var bT = Math.round(k.tunggakan + (k.denda || 0));
      var rBt = g.KK_UANG && g.KK_UANG.bayarGlobalRp ? g.KK_UANG.bayarGlobalRp(S, bT, 'Bayar tunggakan cicilan ' + m.nama) : (S.bank.saldo >= bT ? (S.bank.saldo -= bT, catatBank(S, 'Bayar tunggakan cicilan ' + m.nama, -bT), true) : 'Saldo rekening tidak cukup untuk bayar tunggakan + denda ' + rp(bT) + '.');
      if (rBt !== true) return rBt;
      k.tunggakan = 0; k.denda = 0; k.bulanTelat = 0;
      if (k.sisa <= 0) m.kredit = null;
      return { ok: true, jml: bT, teks: 'Tunggakan cicilan motor ' + rp(bT) + ' berhasil dilunasi!' + (!m.kredit ? ' Kredit motor LUNAS!' : '') };
    }
    if (k.sisa <= 0) { m.kredit = null; return { ok: true, jml: 0, teks: 'Kredit motor sudah lunas.' }; }
    var bA = k.angsuran;
    var rBa = g.KK_UANG && g.KK_UANG.bayarGlobalRp ? g.KK_UANG.bayarGlobalRp(S, bA, 'Bayar angsuran ' + KR.leasing + ' ' + m.nama) : (S.bank.saldo >= bA ? (S.bank.saldo -= bA, catatBank(S, 'Bayar angsuran ' + KR.leasing + ' ' + m.nama, -bA), true) : 'Saldo rekening tidak cukup untuk bayar angsuran ' + rp(bA) + '.');
    if (rBa !== true) return rBa;
    k.sisa--;
    var nb = blnTagih(S, k.tempo);
    k.terbayarSampai = Math.max(k.terbayarSampai || (nb - 1), nb - 1) + 1;
    if (k.sisa <= 0 && !k.tunggakan) { m.kredit = null; return { ok: true, jml: bA, teks: 'Angsuran terakhir ' + rp(bA) + ' dibayar! Kredit motor LUNAS.' }; }
    return { ok: true, jml: bA, teks: 'Angsuran motor ' + rp(bA) + ' dibayar (bulan ini lunas, tidak ditagih lagi). Sisa ' + k.sisa + ' bulan.' };
  }
  function lunasi(S) {
    var m = S.motor; if (!m || !m.kredit) return 'Tidak ada kredit motor.';
    var k = m.kredit, sisa = k.sisa * k.angsuran * 0.9 + k.tunggakan + k.denda; /* pelunasan dipercepat: diskon bunga, perkiraan */
    sisa = Math.round(sisa / 1000) * 1000;
    var rLn = g.KK_UANG && g.KK_UANG.bayarGlobalRp ? g.KK_UANG.bayarGlobalRp(S, sisa, 'Pelunasan kredit ' + m.nama) : (S.bank.saldo >= sisa ? (S.bank.saldo -= sisa, catatBank(S, 'Pelunasan kredit ' + m.nama, -sisa), true) : 'Pelunasan ' + rp(sisa) + '. Saldo rekening tidak cukup.');
    if (rLn !== true) return rLn;
    m.kredit = null;
    return { ok: true, jml: sisa };
  }
  function hitungKredit(harga, dp, tenor) {
    var uangMuka = Math.round(harga * dp / 100000) * 100000, pokok = harga - uangMuka;
    var angsuran = Math.round((pokok * (1 + KR.bungaFlat * tenor) / tenor + harga * KR.asuransi) / 1000) * 1000;
    return { dp: uangMuka, angsuran: angsuran, total: uangMuka + angsuran * tenor };
  }
  function beliKredit(S, id, dp, tenor, cara) {
    var e = cekGarasi(S); if (e) return e;
    if (S.kreditBuruk) return KR.leasing + ' menolak: ada riwayat telat bayar cicilan.';
    var m = N.motor.filter(function (x) { return x.id === id; })[0]; if (!m) return 'Motor tidak dikenal.';
    var tK = KAL.tgl(S.hari), thM = m.tahun || 2020, blM = m.bulanRilis || 1;
    if (thM > tK.y || (thM === tK.y && blM > tK.m)) return m.nama + ' baru rilis ' + ((N.namaBulan && N.namaBulan[blM - 1]) || ('Bulan ' + blM)) + ' ' + thM + '.';
    var inf = (g.KK_PASAR_KEND && g.KK_PASAR_KEND.infoPasar) ? g.KK_PASAR_KEND.infoPasar(S, m, 'motor') : null;
    var totalHrg = inf ? inf.totalHarga : m.harga;
    var k = hitungKredit(totalHrg, dp, tenor);
    var by = bayarDealer(S, k.dp, 'Uang muka kredit ' + (inf && inf.impor ? 'Impor ' : '') + m.nama, cara || 'bank');
    if (by !== true) return by;
    var unit = motorBaru(m); unit.harga = totalHrg; unit.pajakTempo = S.hari + 365; unit.dibeli = S.hari;
    unit.kotaLokasi = kotaBeliMotor(S);
    unit.kredit = { angsuran: k.angsuran, sisa: tenor, tenor: tenor, tempo: Math.min(28, KAL.tgl(S.hari).d), terbayarSampai: blnNo(S.hari), tunggakan: 0, bulanTelat: 0, denda: 0 };
    if (inf && inf.impor && inf.hariInden > 0 && g.KK_PASAR_KEND && g.KK_PASAR_KEND.catatInden) {
      var rec = g.KK_PASAR_KEND.catatInden(S, 'motor', unit, inf, unit.kotaLokasi);
      return { ok: true, inden: true, hariInden: inf.hariInden, hariTiba: rec.hariTiba, asalNama: inf.asalNama, bendera: inf.bendera, nama: m.nama, totalHarga: totalHrg, biayaPajak: inf.biayaPajak, biayaOngkir: inf.biayaOngkir };
    }
    tambahArmada(S, unit);
    return true;
  }
  function bekasBaru(S) {
    var tK = KAL.tgl(S.hari), thnKini = tK.y, blnKini = tK.m;
    var unit = [], pool = N.motorBekas.filter(function (x) {
      var th0 = x.tahun ? x.tahun[0] : 2019;
      var bl0 = x.bulanRilis || 1;
      return th0 < thnKini || (th0 === thnKini && bl0 <= blnKini);
    }), dipakai = {};
    if (!pool.length) { S.pasarBekas = { minggu: Math.floor(S.hari / 7), unit: [] }; return; }
    /* P271: Tampilkan hingga 18 unit motor bekas beragam dari seluruh model yg sudah rilis */
    var murah = pool.filter(function (x) { return x.min <= 7e6; });
    var batas = Math.min(24, pool.length);
    for (var i = 0; i < batas; i++) {
      var calon = i < 2 && murah.length ? murah[i % murah.length] : pool[Math.floor(Math.random() * pool.length)];
      if (calon.jarang && Math.random() > calon.jarang) calon = pool[Math.floor(Math.random() * Math.min(12, pool.length))];
      var coba = 0;
      while (dipakai[calon.id] && coba++ < 20) calon = pool[Math.floor(Math.random() * pool.length)];
      dipakai[calon.id] = true;
      var thnMaks = Math.min(calon.tahun[1], thnKini), thnMin = Math.min(calon.tahun[0], thnMaks);
      var tahun = thnMin + Math.floor(Math.random() * (thnMaks - thnMin + 1));
      var kondisi = ['baik', 'sedang', 'kurang'][Math.floor(Math.random() * 3)];
      var mutu = { baik: 0.8, sedang: 0.48, kurang: 0.16 }[kondisi] + (Math.random() - 0.5) * 0.16;
      var harga = Math.round((calon.min + (calon.maks - calon.min) * Math.max(0, Math.min(1, mutu))) / 100000) * 100000;
      unit.push({ id: calon.id, tahun: tahun, kondisi: kondisi, km: 12000 + Math.floor(Math.random() * 62000), harga: harga });
    }
    unit.sort(function (a, b) { return a.harga - b.harga; });
    S.pasarBekas = { minggu: Math.floor(S.hari / 7), unit: unit };
  }
  function beliBekas(S, i, cara) {
    var e = cekGarasi(S); if (e) return e;
    var u = S.pasarBekas.unit[i]; if (!u) return 'Unit sudah laku.';
    var b = N.motorBekas.filter(function (x) { return x.id === u.id; })[0];
    var by = bayarDealer(S, u.harga, 'Beli ' + b.nama + ' ' + u.tahun, cara);
    if (by !== true) return by;
    var m = motorBaru({ id: b.id, nama: b.nama.replace(' (bekas)', '') + ' ' + u.tahun, harga: u.harga, kml: b.kml, bbm: b.bbm, tangki: b.tangki, muat: b.muat, kuat: b.kuat, olisamping: b.olisamping });
    m.dibeli = S.hari; m.bekas = { kondisi: u.kondisi, tahun: u.tahun }; m.km = u.km; m.kmOli = u.km - Math.floor(Math.random() * 2500); m.kmServis = u.km - Math.floor(Math.random() * 5000); m.kmBan = u.km - Math.floor(Math.random() * 15000);
    m.pajakTempo = S.hari + 30 + Math.floor(Math.random() * 300);
    m.kotaLokasi = (g.KK_DIRI && g.KK_DIRI.kabDi) ? (g.KK_DIRI.kabDi(S) || S.kota) : S.kota;
    tambahArmada(S, m); S.pasarBekas.unit.splice(i, 1);
    return true;
  }

  /* ---------- bensin, perawatan, aksesoris ---------- */
  /* isi bensin per liter atau penuh; jenis bisa dipilih. Bensin di bawah anjuran pabrik (mis. Pertalite di motor
     yang dianjurkan Pertamax) membuat mesin ngelitik: sedikit lebih sering mogok sampai diisi bensin yang sesuai */
  var RON = { pertalite: 90, pertamax: 92, turbo: 98 };
  function bayarTunaiMotor(S, biaya, ket, opsi) {
    if (S._metodeBayar) {
      return g.KK_UANG.bayarPilihan(S, biaya, ket || 'Biaya kendaraan motor', S._metodeBayar, opsi) === true;
    }
    var LN = g.KK_LN;
    if (LN && LN.negaraAktif && LN.negaraAktif(S) !== 'id') {
      return g.KK_UANG.bayarPilihan(S, biaya, ket || 'Biaya kendaraan motor', 'dompet', opsi) === true;
    }
    if (S.usaha && S.usaha.berhentiSewa) {
      return g.KK_UANG.bayarPilihan(S, biaya, ket || 'Biaya kendaraan motor', 'dompet', opsi) === true;
    }
    if (g.KK_UANG.laci(S) >= biaya) { bayarLaci(S, biaya); return true; }
    return g.KK_UANG.bayarPilihan(S, biaya, ket || 'Biaya kendaraan motor', 'dompet', opsi) === true;
  }
  function isiBensin(S, jenis, liter, pratinjau) {
    var m = S.motor; if (!m) return 'Belum punya motor.';
    if (m.bbm === 'listrik') return 'Motor listrik dicas otomatis tiap malam di tempat tinggal.';
    jenis = RON[jenis] ? jenis : m.bbm;
    var kosong = Math.round((m.tangki - m.isi) * 100) / 100; if (kosong < 0.2) return 'Tangki sudah penuh.';
    liter = liter === 'penuh' || !liter ? kosong : Math.min(+liter, kosong);
    var inf = hargaBbmAsing(S, jenis);
    var biaya = inf.asing ? Math.round(liter * inf.hargaRp) : Math.round(liter * inf.hargaRp / 100) * 100;
    var nomLokal = inf.asing ? (inf.des >= 2 ? Math.round(liter * inf.hargaLokal * 100) / 100 : Math.max(1, Math.round(liter * inf.hargaLokal))) : biaya;
    if (pratinjau) return { ok: true, pratinjau: true, biaya: biaya, liter: liter, jenis: jenis, mataLokal: inf.mata, nominalLokal: nomLokal, asing: !!inf.asing, labelJenis: inf.labelJenis };
    var opsiB = inf.asing ? { mataLokal: inf.mata, nominalLokal: nomLokal } : null;
    if (!bayarTunaiMotor(S, biaya, 'Bensin motor ' + (inf.labelJenis || N.bbm.nama[jenis]) + ' ' + liter.toLocaleString('id-ID') + ' L', opsiB)) {
      if (inf.asing && g.KK_LN) return 'Saldo seluruh bank, dompet & Kartu BBM tidak cukup untuk beli bensin di ' + inf.spbu + ' (' + g.KK_LN.formatNominalLokal(nomLokal, inf.infoMata) + ').';
      return 'Saldo seluruh dompet, bank & valas tidak cukup untuk bensin ' + rp(biaya) + '.';
    }
    m.isi = Math.min(m.tangki, m.isi + liter); S.hariIni.bensin = (S.hariIni.bensin || 0) + biaya;
    if (g.KK_TANKI && g.KK_TANKI.catatKml) g.KK_TANKI.catatKml(m, jenis);
    else m.ngelitik = RON[jenis] < RON[m.bbm];
    return { ok: true, liter: liter, biaya: biaya, jenis: jenis, ngelitik: m.ngelitik, mataLokal: inf.mata, nominalLokal: nomLokal, asing: !!inf.asing, labelJenis: inf.labelJenis, spbu: inf.spbu };
  }
  function bayarLaci(S, jml) {
    var dariBesar = Math.min(S.uang.besar, Math.floor(jml / 50000) * 50000), sisa = jml - dariBesar;
    if (sisa > S.uang.kecil) { dariBesar = Math.min(S.uang.besar, jml); sisa = jml - dariBesar; }
    S.uang.besar -= dariBesar; S.uang.kecil -= sisa;
  }
  function rawat(S, jenis) {
    var m = S.motor; if (!m) return 'Belum punya motor.';
    if (jenis === 'oli' && m.bbm === 'listrik') return 'Motor listrik (EV) tidak menggunakan oli mesin.';
    var biaya = jenis === 'oli' ? R.oli : R.servis;
    if (!bayarTunaiMotor(S, biaya, (jenis === 'oli' ? 'Ganti oli ' : 'Servis ') + m.nama)) return 'Dana tidak cukup untuk ' + jenis + ' (' + rp(biaya) + ').';
    S.hariIni.bengkel = (S.hariIni.bengkel || 0) + biaya;
    if (jenis === 'oli') m.kmOli = m.km; else { m.kmServis = m.km; m.kmOli = m.km; }
    return true;
  }
  function beliAks(S, id) {
    var m = S.motor; if (!m) return 'Belum punya motor.';
    var a = N.aksesoris.filter(function (x) { return x.id === id; })[0];
    if (m.aks[id]) return 'Sudah terpasang.';
    if (!bayarTunaiMotor(S, a.harga, 'Perlengkapan motor: ' + a.nama)) return 'Dana tidak cukup.';
    m.aks[id] = true; S.hariIni.belanja = (S.hariIni.belanja || 0) + a.harga;
    return true;
  }
  function bayarPajak(S) {
    var m = S.motor; if (!m) return 'Belum punya motor.';
    var t = tagihanPajak(S); if (!t) return 'Pajak belum jatuh tempo.';
    var by = g.KK_UANG.bayarPilihan(S, t, 'Pajak tahunan ' + m.nama + ' (PKB + SWDKLLJ)', S._metodeBayar || 'bank');
    if (by !== true) return by;
    m.pajakTempo += 365; m.dendaPajak = 0; return true;
  }
  function tagihanPajak(S) {
    var m = S.motor; if (!m || S.hari < m.pajakTempo - 30) return 0;
    return Math.round(m.harga * R.pkb / 1000) * 1000 + R.swdkllj + (m.dendaPajak || 0);
  }
  function muatan(S) {
    var m = S.motor; if (!m) return 0;
    return Math.max(m.muat, m.aks.box ? 20 : 0, m.aks.tas ? 12 : 0);
  }
  function telatOli(S) { var m = S.motor; return (m && m.bbm !== 'listrik') ? Math.max(0, m.km - m.kmOli - (m.awetOliKm || R.oliKm)) : 0; }
  function servisKmMotor(m) { return m && m.olisamping ? Math.round(R.servisKm * 0.4) : R.servisKm; } /* 2-tak: busi, ring piston, dan kampas kopling lebih cepat habis */
  function telatServis(S) { var m = S.motor; return m ? Math.max(0, m.km - m.kmServis - servisKmMotor(m)) : 0; }
  function peluangMogok(S) {
    var m = S.motor; if (!m) return 0;
    var p = m.bekas ? { baik: 0.008, sedang: 0.02, kurang: 0.04 }[m.bekas.kondisi] : 0.0015;
    if (m.olisamping) p += 0.008;
    if (m.ngelitik) p += 0.012;
    p += (telatOli(S) + telatServis(S) + telatBan(S) * 0.4) / 2500 * 0.015;
    return Math.min(0.3, p);
  }
  function telatBan(S) { var m = S.motor; return m ? Math.max(0, m.km - (m.kmBan || 0) - (R.banKm || 40000)) : 0; }
  function hargaBan(m) {
    if (!m) return 420000;
    var ref = N.motor.filter(function (x) { return x.id === m.id; })[0];
    var kls = (ref && ref.kelas) || m.kelas || 'harian';
    return (R.banHarga && R.banHarga[kls]) || 420000;
  }
  function gantiBan(S) {
    var m = S.motor; if (!m) return 'Belum punya motor.';
    var h = hargaBan(m);
    var by = g.KK_UANG.bayarPilihan(S, h, 'Ganti ban ' + m.nama, S._metodeBayar || 'dompet');
    if (by !== true) return by;
    m.kmBan = m.km; S.hariIni.bengkel = (S.hariIni.bengkel || 0) + h;
    return { ok: true, biaya: h, teks: 'Ban ' + m.nama + ' diganti baru (' + rp(h) + ').' };
  }

  /* ---------- perjalanan (km pulang-pergi) ---------- */
  function kecepatan(S) {
    var menit = S.menit % 1440;
    if (g.KK_DUNIA && g.KK_DUNIA.hujanSekarang(S)) return S.dunia.cuaca.banjir ? 10 : KECEPATAN.hujan;
    if (menit >= 990 && menit <= 1110) return KECEPATAN.pulangKantor;
    return KECEPATAN.biasa;
  }
  function cukup(S, km) {
    var m = S.motor; if (!m) return false;
    var kml = Math.max(1, m.kml || 45);
    return m.bbm === 'listrik' ? m.baterai >= km : m.isi >= km / kml * borosGigi(S);
  }
  /* kecepatan normal realistis motor (P82: tanpa mode gigi 1–5 / VVIP) */
  function gigi(S) { return g.KK_RUTE ? g.KK_RUTE.gigiInfo(S, 'motor', 2) : { id: 2, mid: 38, boros: 1, nama: '2', lo: 34, hi: 54 }; }
  function borosGigi(S) { return 1; }
  function kmhGigi(S, km) {
    var m = S && S.motor;
    var mId = m ? String(m.id || '').replace(/-bekas$/, '') : '';
    var isMoge = /^(zx4rr|zx6r|zx10r|harleysport|r1m|cbr1000|r6)$/.test(mId);
    var isNonMatic = !!(m && m.kuat) || /^(satriafu|cb150r|w175|gsxr150|cbr150|r15|r15m|mt25|cbr250|cbr250sp|ninja250|r25|zx25r|zx25rr|rxking)$/.test(mId) || isMoge;
    var kNow = kecepatan(S);
    var lvM = (m && m.upg && m.upg.mesin) || 0;
    var dasar = (isMoge ? 78 : isNonMatic ? 66 : 52) + lvM * 2.5;
    if ((km || 0) >= 15) dasar += 12;
    var v = dasar * (kNow / KECEPATAN.biasa);
    if (!isFinite(v) || isNaN(v)) v = dasar;
    var batasMax = (isMoge ? 110 : isNonMatic ? 92 : 70) + lvM * 5;
    return Math.max(12, Math.min(batasMax, Math.round(v)));
  }
  /* jalan: kurangi bensin, tambah km, hitung waktu dan kejadian */
  function jalan(S, km, stop) {
    var m = S.motor;
    if (disewakan(S)) return { ok: false, alasan: 'Motor ini sedang disewakan di Sewa Aset. Hentikan sewa atau ganti motor utama dulu.' };
    if (!cukup(S, km)) return { ok: false, alasan: m.bbm === 'listrik' ? 'Baterai motor tidak cukup.' : 'Bensin tidak cukup. Isi bensin dulu di aplikasi Motor.' };
    var menit = Math.round(km / kmhGigi(S, km) * 60) + 3 * (stop || 1), kabar = [];
    var kmlM = Math.max(1, m.kml || 45);
    if (m.bbm === 'listrik') m.baterai = Math.max(0, m.baterai - km); else m.isi = Math.max(0, m.isi - km / kmlM * borosGigi(S));
    if (m.olisamping) {
      var biayaOli2t = Math.round(km / kmlM * 1500 / 100) * 100; /* oli samping campur bensin sekitar Rp1.500 per liter bensin */
      if (biayaOli2t > 0 && bayarTunaiMotor(S, biayaOli2t, 'Oli samping 2-tak ' + m.nama)) S.hariIni.bensin = (S.hariIni.bensin || 0) + biayaOli2t;
    }
    m.km += km;
    if (g.KK_TANKI && g.KK_TANKI.ausServisBbm) g.KK_TANKI.ausServisBbm(m, km);
    if (Math.random() < peluangMogok(S) * Math.min(4, km / 20)) {
      var bengkel = 50000 + Math.floor(Math.random() * 3) * 50000;
      menit += 60; S.hariIni.bengkel = (S.hariIni.bengkel || 0) + bengkel; bayarTunaiMotor(S, bengkel, 'Bengkel motor mogok ' + m.nama);
      kabar.push('Motor mogok di jalan. Ke bengkel ' + rp(bengkel) + ', telat sekitar 1 jam.');
    }
    /* biaya kecil yang sering muncul: ban bocor dan rantai kendor (lebih sering di motor bekas) */
    var tuaM = m.bekas ? 2 : 1;
    if (Math.random() < km * 0.0006 * tuaM) {
      var tambal = 15000 + Math.floor(Math.random() * 3) * 5000;
      if (bayarTunaiMotor(S, tambal, 'Tambal ban bocor ' + m.nama)) { S.hariIni.bengkel = (S.hariIni.bengkel || 0) + tambal; menit += 20; kabar.push('Ban bocor kena paku. Tambal ban ' + rp(tambal) + ', telat sekitar 20 menit.'); }
    } else if (Math.random() < km * 0.0004 * tuaM) {
      var rantai = 20000 + Math.floor(Math.random() * 3) * 10000;
      if (bayarTunaiMotor(S, rantai, 'Setel rantai ' + m.nama)) { S.hariIni.bengkel = (S.hariIni.bengkel || 0) + rantai; menit += 15; kabar.push('Rantai kendor. Setel dan lumasi di bengkel ' + rp(rantai) + '.'); }
    }
    return { ok: true, menit: menit, kabar: kabar };
  }

  /* motor lama bawaan karakter baru (bekas, km tinggi, 2-tak) */
  function motorAwal(S, id) {
    var b = N.motorBekas.filter(function (x) { return x.id === id; })[0]; if (!b) return false;
    var th = KAL.tgl(S.hari).y, tahun = Math.min(b.tahun[1], b.tahun[0] + 6 + Math.floor(Math.random() * 6));
    var harga = Math.round((b.min + (b.maks - b.min) * 0.35) / 100000) * 100000;
    var m = motorBaru({ id: b.id, nama: b.nama.replace(' (bekas)', '') + ' ' + tahun, harga: harga, kml: b.kml, bbm: b.bbm, tangki: b.tangki, muat: b.muat, olisamping: true });
    var km = 60000 + Math.floor(Math.random() * 30000);
    m.dibeli = S.hari; m.bekas = { kondisi: 'sedang', tahun: tahun }; m.km = km; m.kmOli = km - 2000; m.kmServis = km - 3000; m.kmBan = km - 20000; m.isi = Math.min(b.tangki, 1.5);
    m.pajakTempo = S.hari + 120;
    tambahArmada(S, m);
    return true;
  }

  /* ---------- ganti hari ---------- */
  function gantiHari(S, nLama, nBaru) {
    var kabar = [], tB = KAL.tgl(nBaru);
    if (g.KK_SEJARAH) g.KK_SEJARAH.terapkan(S); /* P196: harian (faktor harga bergeser tiap hari, upah tiap tahun) */
    if (tB.d === 1) {
      if (!(g.KK_SEJARAH && nBaru <= g.KK_SEJARAH.AKHIR_NYATA)) ['pertamax', 'turbo'].forEach(function (j) { S.bbmFaktor[j] = Math.max(0.9, Math.min(1.15, S.bbmFaktor[j] * (1 + (Math.random() - 0.5) * 0.06))); });
      kabar.push('Harga Pertamax bulan ini ' + rp(hargaBbm(S, 'pertamax')) + ' per liter.');
    }
    if (Math.floor(nBaru / 7) !== S.pasarBekas.minggu) bekasBaru(S);
    S.armadaMotor = S.armadaMotor || (S.motor ? [S.motor] : []);
    var armadaM = S.armadaMotor;
    if (!armadaM.length) return kabar;
    var blnBaruM = blnNo(nBaru);
    for (var mi = armadaM.length - 1; mi >= 0; mi--) {
      var mt = armadaM[mi];
      if (mt.bbm === 'listrik' && mt.baterai < mt.jarakPenuh) {
        if (S.rumah && S.rumah.padam) {
          kabar.push('⚡ Listrik tempat tinggal padam — motor listrik ' + mt.nama + ' tidak bisa dicas semalam.');
        } else {
          var kwh = (mt.jarakPenuh - mt.baterai) / mt.jarakPenuh * mt.kwh, biaya = Math.round(kwh * R.tarifListrik);
          if (S.rumah && typeof S.rumah.kwh === 'number') {
            S.rumah.kwh = Math.max(0, S.rumah.kwh - kwh);
            if (S.rumah.kwh <= 0) S.rumah.padam = true;
          }
          mt.baterai = mt.jarakPenuh; S.hariIni.listrikMotor = (S.hariIni.listrikMotor || 0) + biaya;
        }
      }
      var k = mt.kredit;
      if (k && (k.sisa > 0 || k.tunggakan > 0)) {
        if (k.sisa > 0 && tB.d === k.tempo && (k.terbayarSampai || 0) < blnBaruM) {
          k.terbayarSampai = blnBaruM;
          if (S.bank.saldo >= k.angsuran) { S.bank.saldo -= k.angsuran; k.sisa--; catatBank(S, 'Autodebit angsuran ' + KR.leasing + ' ' + mt.nama, -k.angsuran, nBaru); kabar.push('🏍️ Autodebit angsuran ' + mt.nama + ' ' + rp(k.angsuran) + ' berhasil. Sisa ' + k.sisa + ' bulan.'); }
          else { k.tunggakan += k.angsuran; k.sisa--; k.bulanTelat++; if (g.KK_UANG && g.KK_UANG.tandaiKreditBuruk) g.KK_UANG.tandaiKreditBuruk(S, nBaru); else { S.kreditBuruk = true; S.kreditBurukSampai = nBaru + 365; } kabar.push('⚠️ Saldo kurang untuk autodebit angsuran ' + mt.nama + ' (' + rp(k.angsuran) + '). Denda harian berjalan.'); }
        }
        if (k.tunggakan > 0) {
          k.denda += Math.round(k.tunggakan * KR.dendaHarian);
          var bayar = Math.min(k.tunggakan + k.denda, S.bank.saldo);
          if (bayar >= k.tunggakan + k.denda) { S.bank.saldo -= bayar; catatBank(S, 'Autodebit tunggakan + denda ' + mt.nama, -bayar, nBaru); kabar.push('🏍️ Tunggakan ' + mt.nama + ' & denda ' + rp(bayar) + ' dibayar otomatis.'); k.tunggakan = 0; k.denda = 0; k.bulanTelat = 0; }
          else if (k.bulanTelat >= KR.tarikSetelahBulan) {
            kabar.push(KR.leasing + ' menarik ' + mt.nama + ' karena menunggak ' + k.bulanTelat + ' bulan.');
            if (S.sewaBarang) {
              var swBaruM = {};
              Object.keys(S.sewaBarang).forEach(function (ky) {
                if (ky.indexOf('motor:') === 0) {
                  var ixM = +ky.slice(6);
                  if (ixM < mi) swBaruM[ky] = S.sewaBarang[ky];
                  else if (ixM > mi) swBaruM['motor:' + (ixM - 1)] = S.sewaBarang[ky];
                } else swBaruM[ky] = S.sewaBarang[ky];
              });
              S.sewaBarang = swBaruM;
            }
            if (mi === (S.motorAktif || 0) && S.ojek && S.ojek.online && S.ojek.mode === 'motor') {
              S.ojek.online = false; S.ojek.tawaran = null; S.ojek.trip = null;
            }
            armadaM.splice(mi, 1);
            if ((S.motorAktif || 0) >= armadaM.length) S.motorAktif = Math.max(0, armadaM.length - 1);
            sinkronAktif(S);
            continue;
          }
        }
        if (k.sisa <= 0 && k.tunggakan === 0) { mt.kredit = null; kabar.push('🎉 Kredit ' + mt.nama + ' lunas! BPKB diambil di ' + KR.leasing + '.'); }
      }
      if (nBaru === mt.pajakTempo - 14) kabar.push('Pajak tahunan ' + mt.nama + ' jatuh tempo 2 minggu lagi.');
      if (nBaru > mt.pajakTempo && (nBaru - mt.pajakTempo) % 30 === 1) { mt.dendaPajak = (mt.dendaPajak || 0) + Math.round(mt.harga * R.pkb * R.dendaPajak); kabar.push('Pajak ' + mt.nama + ' telat, denda bertambah.'); }
    }
    sinkronAktif(S);
    if (S.motor && telatOli(S) > 0 && tB.dow === 1) kabar.push('Oli motor sudah lewat waktunya. Motor lebih sering mogok.');
    return kabar;
  }

  g.KK_MOTOR = { motorAwal: motorAwal, siapkan: siapkan, pilihAktif: pilihAktif, jumlah: jumlah, hargaBbm: hargaBbm, infoSpbuNegara: infoSpbuNegara, hargaBbmAsing: hargaBbmAsing, punya: punya, disewakan: disewakan, siapPakai: siapPakai, beliTunai: beliTunai, beliKredit: beliKredit, hitungKredit: hitungKredit,
    beliBekas: beliBekas, isiBensin: isiBensin, rawat: rawat, beliAks: beliAks, bayarPajak: bayarPajak, tagihanPajak: tagihanPajak,
    muatan: muatan, telatOli: telatOli, telatServis: telatServis, telatBan: telatBan, hargaBan: hargaBan, gantiBan: gantiBan, peluangMogok: peluangMogok, cukup: cukup, jalan: jalan, kecepatan: kecepatan, gigi: gigi, kmhGigi: kmhGigi,
    upgrade: upgrade, biayaUpgrade: biayaUpgrade, UPGRADE_MAKS: UPGRADE_MAKS, UPGRADE_INFO: UPGRADE_INFO, normMotor: normMotor, gantiHari: gantiHari, bayarLaci: bayarLaci, RON: RON, nilaiJual: nilaiJual, jual: jual, bayarCicilan: bayarCicilan, lunasi: lunasi, catatBank: catatBank };
})(window);
