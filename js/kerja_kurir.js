/* kerja_kurir.js — P870: Sistem Kerja Kurir Paket Ekspedisi Dunia Nyata Indonesia (Shopee Express / SPX, J&T Express, JNE, SiCepat, Anteraja, Ninja Xpress, ID Express, Pos Indonesia).
   100% mengikuti realita kerja kurir paket:
   - 2 skema nyata: Mitra Borongan per-paket + insentif harian/mingguan (SPX, ID Express, Ninja) vs Sprinter/Karyawan Gaji Pokok UMK + insentif paket + uang bensin/makan + THR (J&T, JNE, SiCepat, Anteraja, Pos).
   - Alur harian nyata: Berangkat ke Hub/Drop Point (07.00–10.00) → Scan Barcode & Sortir Manifest Area Kecamatan → Antar Paket per Kloter (live berkendara + bensin/oli/ban nyata) → Kelola COD (wajib setor 100% ke Admin Hub!) + Pick Up Seller Sore → Closing Manifest & Audit SLA/POD.
   - Peak Season nyata: Tanggal Kembar (1.1–12.12), Payday (tgl 25–28), & Ramadan/Harbolnas → volume paket +60% & insentif +30%.
   - Upgrade Tas Kurir / Bronjong Motor (25 / 50 / 85 paket per kloter) & Armada Mobil/Pikap (75 / 120 paket per kloter). */
(function (g) {
  'use strict';

  var KAL = function () { return g.KK_KAL; };
  var WIL = function () { return g.KK_WILAYAH; };
  var MOT = function () { return g.KK_MOTOR; };
  var MOB = function () { return g.KK_MOBIL; };
  var RUTE = function () { return g.KK_RUTE; };

  function rp(n, S) {
    if (S && g.KK_LN && g.KK_LN.formatDariRp) return g.KK_LN.formatDariRp(S, n);
    return 'Rp' + Math.round(n || 0).toLocaleString('id-ID');
  }
  function acak(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function bulat(n, p) { return Math.round(n / (p || 500)) * (p || 500); }
  function mnt(S) { return Math.floor((S && S.menit) || 0) % 1440; }
  function dow(n) { return (KAL() && KAL().tgl) ? KAL().tgl(n).dow : 1; }
  function skalaUpah(S) {
    var fu = (g.KK_SEJARAH && g.KK_SEJARAH.fu && S && S.hari != null) ? g.KK_SEJARAH.fu(S) : 1;
    var fNeg = (g.KK_LN && g.KK_LN.faktorGajiNegara && S) ? g.KK_LN.faktorGajiNegara(S) : 1;
    return fu * fNeg;
  }
  function umkKota(S) {
    var N = g.KK_NYATA;
    var kt = N && N.kota ? N.kota.filter(function (x) { return x.id === (S && S.kota); })[0] : null;
    var dasar = (kt && kt.umk) || 3400000;
    return bulat(dasar * skalaUpah(S), 50000);
  }
  function namaKota(id) {
    return (RUTE() && RUTE().nama) ? RUTE().nama(id) : (id || 'Kota');
  }

  /* 8 Perusahaan Ekspedisi Nyata Indonesia */
  var PERUSAHAAN = [
    {
      id: 'spx', nama: 'Shopee Express (SPX)', singkat: 'SPX', warna: '#ee4d2d', ikon: '🟠',
      sebutan: 'Mitra Rider / Driver SPX', hubNama: 'SPX Hub',
      skema: 'mitra', /* dibayar per paket + bonus target harian, cair fleksibel ke Saldo Kurir */
      gajiUmkRasio: 0, makanHarian: 0, bensinHarian: 0,
      tarifPaketMotor: 2500, tarifPaketMobil: 4200,
      pickupPerPaket: 1200,
      targetHarian: 45, bonusTarget: 45000, bonusSuperTarget: 80, bonusSuper: 95000,
      volumeMult: 1.35, codRasio: 0.42, slaMin: 95, hariKerja: 6,
      seragam: '#ee4d2d',
      ket: 'Mitra borongan paket terbanyak! Upah Rp2.500/pkt (motor) atau Rp4.200/pkt (mobil) + bonus tembus 45 & 80 paket/hari. Ramai luar biasa saat tanggal kembar & payday! COD wajib setor Hub.'
    },
    {
      id: 'jnt', nama: 'J&T Express', singkat: 'J&T', warna: '#dc2626', ikon: '🔴',
      sebutan: 'Sprinter J&T', hubNama: 'Drop Point J&T',
      skema: 'karyawan', /* gaji pokok mendekati UMK + insentif per paket + uang bensin/makan + THR */
      gajiUmkRasio: 0.92, makanHarian: 25000, bensinHarian: 22000,
      tarifPaketMotor: 1100, tarifPaketMobil: 1900,
      pickupPerPaket: 900,
      targetHarian: 40, bonusTarget: 30000, bonusSuperTarget: 75, bonusSuper: 65000,
      volumeMult: 1.25, codRasio: 0.40, slaMin: 95, hariKerja: 6,
      seragam: '#dc2626',
      ket: 'Sprinter resmi Drop Point! Gaji pokok ~92% UMK + uang makan & bensin harian + insentif tiap resi sukses + THR. Apel pagi 07.30–10.00, SLA ketat ≥95%, setor COD wajib lunas hari itu.'
    },
    {
      id: 'jne', nama: 'JNE Express', singkat: 'JNE', warna: '#1d4ed8', ikon: '🔵',
      sebutan: 'Kurir Rider / Driver JNE', hubNama: 'Gudang Sortir JNE',
      skema: 'karyawan',
      gajiUmkRasio: 1.0, makanHarian: 30000, bensinHarian: 25000,
      tarifPaketMotor: 950, tarifPaketMobil: 1800,
      pickupPerPaket: 850,
      targetHarian: 35, bonusTarget: 28000, bonusSuperTarget: 65, bonusSuper: 60000,
      volumeMult: 1.05, codRasio: 0.24, slaMin: 96, hariKerja: 6,
      seragam: '#1d4ed8',
      ket: 'Gaji pokok 100% UMK + uang makan & transport + BPJS & THR! Fokus kiriman REG, YES (prioritas cepat), & JTR Cargo. Rasio COD lebih kecil namun ketepatan SLA YES sangat dijaga.'
    },
    {
      id: 'sicepat', nama: 'SiCepat Ekspres', singkat: 'SiCepat', warna: '#b91c1c', ikon: '⚡',
      sebutan: 'Kurir SiGesit', hubNama: 'Gerai SiCepat',
      skema: 'karyawan',
      gajiUmkRasio: 0.95, makanHarian: 25000, bensinHarian: 24000,
      tarifPaketMotor: 1050, tarifPaketMobil: 1850,
      pickupPerPaket: 900,
      targetHarian: 42, bonusTarget: 32000, bonusSuperTarget: 72, bonusSuper: 68000,
      volumeMult: 1.15, codRasio: 0.34, slaMin: 96, hariKerja: 6,
      seragam: '#b91c1c',
      ket: 'Kurir SiGesit! Gaji pokok 95% UMK + uang bensin + insentif per paket BEST/HALU/GOKIL. Bonus performa bulanan bila POD rate ≥96%.'
    },
    {
      id: 'anteraja', nama: 'Anteraja', singkat: 'Anteraja', warna: '#7c3aed', ikon: '🟣',
      sebutan: 'Satria Anteraja', hubNama: 'Staging Store Anteraja',
      skema: 'karyawan',
      gajiUmkRasio: 0.94, makanHarian: 25000, bensinHarian: 22000,
      tarifPaketMotor: 1000, tarifPaketMobil: 1750,
      pickupPerPaket: 850,
      targetHarian: 38, bonusTarget: 30000, bonusSuperTarget: 68, bonusSuper: 62000,
      volumeMult: 1.0, codRasio: 0.28, slaMin: 96, hariKerja: 6,
      seragam: '#7c3aed',
      ket: 'Satria Anteraja berseragam ungu! Routing otomatis per kelurahan, banyak paket Same Day & Next Day, wajib foto POD rapi di setiap alamat.'
    },
    {
      id: 'ninja', nama: 'Ninja Xpress', singkat: 'Ninja', warna: '#be123c', ikon: '🥷',
      sebutan: 'Ninja Rider / Driver', hubNama: 'Ninja Station',
      skema: 'mitra',
      gajiUmkRasio: 0, makanHarian: 15000, bensinHarian: 0,
      tarifPaketMotor: 2400, tarifPaketMobil: 4000,
      pickupPerPaket: 1150,
      targetHarian: 40, bonusTarget: 42000, bonusSuperTarget: 75, bonusSuper: 88000,
      volumeMult: 1.12, codRasio: 0.38, slaMin: 94, hariKerja: 6,
      seragam: '#be123c',
      ket: 'Mitra Ninja Xpress! Bayaran borongan tinggi Rp2.400/pkt + uang makan harian + komisi pickup seller. Banyak paket e-commerce & COD.'
    },
    {
      id: 'idexpress', nama: 'ID Express', singkat: 'IDX', warna: '#e11d48', ikon: '📦',
      sebutan: 'Mitra Kurir IDX', hubNama: 'Hub ID Express',
      skema: 'mitra',
      gajiUmkRasio: 0, makanHarian: 0, bensinHarian: 0,
      tarifPaketMotor: 2450, tarifPaketMobil: 4100,
      pickupPerPaket: 1150,
      targetHarian: 42, bonusTarget: 44000, bonusSuperTarget: 76, bonusSuper: 90000,
      volumeMult: 1.18, codRasio: 0.40, slaMin: 94, hariKerja: 6,
      seragam: '#e11d48',
      ket: 'Mitra ID Express (favorit seller TikTok Shop & Shopee)! Borongan Rp2.450/pkt + insentif lonjakan Harbolnas & tanggal kembar.'
    },
    {
      id: 'pos', nama: 'Pos Indonesia (PosAja!)', singkat: 'PosAja', warna: '#ea580c', ikon: '🕊️',
      sebutan: 'O-Ranger / Pengantar Pos', hubNama: 'Kantor Pos Cabang',
      skema: 'karyawan',
      gajiUmkRasio: 0.98, makanHarian: 28000, bensinHarian: 24000,
      tarifPaketMotor: 900, tarifPaketMobil: 1700,
      pickupPerPaket: 800,
      targetHarian: 32, bonusTarget: 26000, bonusSuperTarget: 60, bonusSuper: 55000,
      volumeMult: 0.95, codRasio: 0.22, slaMin: 95, hariKerja: 6,
      seragam: '#ea580c',
      ket: 'BUMN Logistik jangkauan terluas hingga pelosok kecamatan! Antar paket PosAja!, surat dinas, dokumen resmi & kargo. Stabil, gaji pokok 98% UMK + THR.'
    }
  ];

  /* Upgrade Tas Kurir / Bronjong untuk Rider Motor */
  var TAS_KURIR = [
    { id: 'tas_kecil', nama: 'Tas Selempang & Jok Standar', kap: 25, harga: 0, ket: 'Bawaan standar, muat 25 paket/kloter.' },
    { id: 'bronjong_m', nama: 'Tas Bronjong / Obrok Terpal Anti-Air', kap: 50, harga: 185000, ket: 'Muat 50 paket/kloter + melindungi paket saat hujan!' },
    { id: 'bronjong_xl', nama: 'Tas Kurir Jumbo Rangka Besi (Pro)', kap: 85, harga: 420000, ket: 'Kapasitas maksimal 85 paket/kloter + tahan hujan deras & anti penyok!' }
  ];

  var JENJANG = [
    { lvl: 1, nama: 'Kurir Baru / Probation', minPaket: 0, multInsentif: 1.0, bonusBulan: 0 },
    { lvl: 2, nama: 'Kurir Senior / Andalan', minPaket: 600, multInsentif: 1.12, bonusBulan: 250000 },
    { lvl: 3, nama: 'Koordinator Lapangan (Korlap)', minPaket: 2000, multInsentif: 1.25, bonusBulan: 600000 },
    { lvl: 4, nama: 'PIC Hub / Area Leader', minPaket: 5000, multInsentif: 1.40, bonusBulan: 1200000 }
  ];

  var ISI_PAKET = [
    'Pakaian & Fashion', 'Skincare & Kosmetik', 'Aksesoris HP & Kabel', 'Sepatu & Tas',
    'Alat Rumah Tangga', 'Mainan & Perlengkapan Bayi', 'Buku & Alat Tulis', 'Snack & Makanan Kering',
    'Sparepart Motor', 'Elektronik Kecil (Fragile)', 'Sembako & Kopi', 'Obat & Suplemen'
  ];

  function perusahaanDari(id) {
    return PERUSAHAAN.filter(function (p) { return p.id === id; })[0] || PERUSAHAAN[0];
  }
  function tasInfo(id) {
    return TAS_KURIR.filter(function (t) { return t.id === id; })[0] || TAS_KURIR[0];
  }

  /* Peak Season nyata: Tanggal Kembar (1.1..12.12), Payday (tgl 25–28), & Ramadan */
  function infoPeakSeason(S) {
    var t = (KAL() && KAL().tgl && S) ? KAL().tgl(S.hari) : { d: 10, m: 3, y: 2020 };
    var kembar = (t.d === t.m) || (t.d === t.m + 1 && t.m >= 1 && t.m <= 12); /* H & H+1 tanggal kembar */
    var payday = t.d >= 25 && t.d <= 28;
    var ramadan = !!(KAL() && KAL().apakahRamadan && KAL().apakahRamadan(S.hari) > 0);
    if (kembar) return { aktif: true, label: '🔥 Promo ' + t.m + '.' + t.m + ' (Banjir Paket!)', volMult: 1.65, bonusMult: 1.30 };
    if (ramadan) return { aktif: true, label: '🌙 Peak Ramadan (Lonjakan Paket)', volMult: 1.45, bonusMult: 1.25 };
    if (payday) return { aktif: true, label: '💸 Promo Payday Sale', volMult: 1.30, bonusMult: 1.15 };
    return { aktif: false, label: 'Volume Reguler', volMult: 1.0, bonusMult: 1.0 };
  }

  function siapkan(S) {
    if (!S) return null;
    if (!S.kurirEks) {
      S.kurirEks = {
        aktif: false,
        perusahaan: null,
        armada: 'motor', /* 'motor' | 'mobil' */
        kota: null,
        mulai: 0,
        tasId: 'tas_kecil',
        tasMilik: { tas_kecil: true },
        saldoMitra: 0,
        codPegangan: 0,      /* uang tunai COD milik Hub yg sedang dipegang kurir */
        codTunggakan: 0,     /* COD belum disetor lewat ganti hari */
        totalPaket: 0,
        totalSukses: 0,
        totalGagal: 0,
        totalPickup: 0,
        hadirBulan: 0,
        hadirTotal: 0,
        insentifBulan: 0,
        makanBensinBulan: 0,
        potonganBulan: 0,
        sp: [],
        thrTahun: 0,
        riwayatSlip: [],
        harian: null
      };
    }
    var k = S.kurirEks;
    if (!k.tasMilik) k.tasMilik = { tas_kecil: true };
    if (!k.tasId) k.tasId = 'tas_kecil';
    if (!Array.isArray(k.sp)) k.sp = [];
    if (!Array.isArray(k.riwayatSlip)) k.riwayatSlip = [];
    if (k.harian && k.harian.hari !== S.hari) {
      /* Reset harian dilakukan di gantiHari; jika ada save loncat hari, amankan */
    }
    return k;
  }

  function aktif(S) { return !!(S && S.kurirEks && S.kurirEks.aktif); }

  function jenjang(S) {
    var k = siapkan(S), j = JENJANG[0];
    JENJANG.forEach(function (x) { if ((k.totalSukses || 0) >= x.minPaket) j = x; });
    return j;
  }
  function jenjangBerikut(S) {
    var j = jenjang(S), idx = JENJANG.indexOf(j);
    return JENJANG[idx + 1] || null;
  }
  function slaRate(S) {
    var k = siapkan(S), tot = (k.totalSukses || 0) + (k.totalGagal || 0);
    if (tot <= 0) return 100;
    return Math.round((k.totalSukses / tot) * 1000) / 10;
  }
  function kapasitasKloter(S, armadaOpt) {
    var k = siapkan(S), arm = armadaOpt || k.armada || 'motor';
    if (arm === 'mobil') {
      var m = S && S.mobil;
      if (m && m.bentuk === 'pikap') return 130;
      if (m && (m.bentuk === 'van' || m.bentuk === 'mpv' || m.bentuk === 'suv')) return 95;
      return 75;
    }
    return tasInfo(k.tasId).kap;
  }
  function hariKerja(n) {
    var d = dow(n);
    return d >= 1 && d <= 6; /* Senin–Sabtu (Minggu libur/opsional mitra SPX) */
  }
  function bolehKerjaHariIni(S) {
    var k = siapkan(S), p = perusahaanDari(k.perusahaan);
    if (p.skema === 'mitra') return true; /* Mitra SPX/Ninja/IDX bebas narik Minggu juga! */
    return hariKerja(S.hari);
  }

  /* ---------- Lamar / Daftar & Resign ---------- */
  function lamar(S, perusahaanId, armada) {
    var k = siapkan(S);
    if (k.aktif) return 'Kamu sudah terdaftar di ' + perusahaanDari(k.perusahaan).nama + '. Resign dulu jika ingin pindah ekspedisi.';
    if (S.distrib && S.distrib.aktif) return 'Kamu masih bekerja sebagai supir distrik distributor. Resign dulu.';
    if (S.kerjaBus && S.kerjaBus.aktif) return 'Kamu masih bekerja sebagai Supir Bus. Resign dulu.';
    if (S.kerjaSupir && S.kerjaSupir.aktif) return 'Kamu masih bekerja sebagai Supir Ekspedisi Pikap. Resign dulu.';
    if (S.karier && S.karier.id) return 'Kamu masih terikat kerja tetap kantor. Resign dulu agar jadwal tidak bentrok.';
    var arm = armada === 'mobil' ? 'mobil' : 'motor';
    if (arm === 'motor') {
      if (!S.motor) return 'Daftar Kurir Rider butuh motor sendiri (SIM C & STNK). Beli motor dulu di Dealer atau Agen Bekas.';
      if (MOT() && MOT().disewakan && MOT().disewakan(S)) return 'Motor utamamu sedang disewakan. Hentikan sewa atau ganti motor aktif di Garasi.';
    } else {
      if (!S.mobil) return 'Daftar Kurir Driver Mobil/Van butuh mobil atau pikap sendiri (SIM A). Beli di Dealer Mobil dulu.';
      if (MOB() && MOB().disewakan && MOB().disewakan(S)) return 'Mobil utamamu sedang disewakan. Hentikan sewa atau ganti mobil aktif di Garasi.';
    }
    var p = perusahaanDari(perusahaanId);
    k.aktif = true;
    k.perusahaan = p.id;
    k.armada = arm;
    k.kota = S.kota || 'pontianak';
    k.mulai = S.hari;
    k.hadirBulan = 0;
    k.insentifBulan = 0;
    k.makanBensinBulan = 0;
    k.potonganBulan = 0;
    k.sp = [];
    k.harian = null;
    return {
      ok: true,
      teks: p.ikon + ' Resmi bergabung sebagai ' + p.sebutan + ' (' + (arm === 'mobil' ? 'Armada Mobil/Van' : 'Armada Motor') + ') di ' + p.hubNama + ' ' + namaKota(k.kota) + '! Berangkat ke Hub mulai pukul 07.00 untuk scan & sortir paket.'
    };
  }

  function resign(S) {
    var k = siapkan(S);
    if (!k.aktif) return 'Kamu sedang tidak bekerja di ekspedisi paket.';
    if ((k.codPegangan || 0) > 0 || (k.codTunggakan || 0) > 0) {
      return '⚠️ Masih ada uang COD Hub sebesar ' + rp((k.codPegangan || 0) + (k.codTunggakan || 0), S) + ' yang belum disetor! Setor COD dulu ke Hub sebelum resign.';
    }
    if (k.harian && k.harian.hari === S.hari && k.harian.bawaPaket > 0) {
      return '⚠️ Kamu masih membawa ' + k.harian.bawaPaket + ' paket di kendaraan! Selesaikan antar atau kembalikan ke Hub dulu.';
    }
    var p = perusahaanDari(k.perusahaan);
    k.aktif = false;
    k.harian = null;
    return { ok: true, teks: 'Kamu resmi resign dari ' + p.nama + '. Total paket sukses terkirim: ' + (k.totalSukses || 0).toLocaleString('id-ID') + ' resi (SLA ' + slaRate(S) + '%).' };
  }

  function gantiArmada(S, armBaru) {
    var k = siapkan(S);
    if (!k.aktif) return 'Belum aktif bekerja di ekspedisi.';
    if (k.harian && k.harian.hari === S.hari && k.harian.bawaPaket > 0) return 'Selesaikan kloter paket yang sedang dibawa dulu.';
    var arm = armBaru === 'mobil' ? 'mobil' : 'motor';
    if (arm === 'motor' && !S.motor) return 'Belum punya motor di garasi.';
    if (arm === 'mobil' && !S.mobil) return 'Belum punya mobil/pikap di garasi.';
    k.armada = arm;
    return { ok: true, teks: 'Armada kurir diganti ke ' + (arm === 'mobil' ? ('🚗 ' + S.mobil.nama + ' (kapasitas ' + kapasitasKloter(S, 'mobil') + ' paket/kloter)') : ('🏍️ ' + S.motor.nama + ' (kapasitas ' + kapasitasKloter(S, 'motor') + ' paket/kloter)')) + '.' };
  }

  function beliTas(S, tasId) {
    var k = siapkan(S), t = tasInfo(tasId);
    if (!t) return 'Tas kurir tidak ditemukan.';
    if (k.tasMilik && k.tasMilik[t.id]) {
      k.tasId = t.id;
      return { ok: true, teks: 'Memakai ' + t.nama + ' (kapasitas ' + t.kap + ' paket/kloter).' };
    }
    var harga = bulat(t.harga * skalaUpah(S), 5000);
    var U = g.KK_UANG;
    var metode = S._metodeBayar || 'auto';
    var okBayar = false;
    if (U && U.bayarPilihan && metode !== 'auto') {
      okBayar = U.bayarPilihan(S, harga, 'Beli ' + t.nama, metode) === true;
    } else if (S.bank && S.bank.saldo >= harga) {
      S.bank.saldo -= harga;
      if (MOT() && MOT().catatBank) MOT().catatBank(S, 'Beli ' + t.nama, -harga);
      okBayar = true;
    } else if (S.uang && (S.uang.dompet || 0) >= harga) {
      S.uang.dompet -= harga;
      okBayar = true;
    }
    if (!okBayar) return 'Saldo tidak cukup untuk membeli ' + t.nama + ' (' + rp(harga, S) + ').';
    k.tasMilik[t.id] = true;
    k.tasId = t.id;
    return { ok: true, teks: '🎒 Berhasil membeli & memasang ' + t.nama + '! Kapasitas motor naik jadi ' + t.kap + ' paket/kloter.' };
  }

  /* ---------- Operasional Harian Dunia Nyata ---------- */
  function harian(S) {
    var k = siapkan(S);
    if (!k.aktif) return null;
    if (!k.harian || k.harian.hari !== S.hari) {
      var p = perusahaanDari(k.perusahaan), peak = infoPeakSeason(S);
      var kap = kapasitasKloter(S);
      var baseVol = k.armada === 'mobil' ? acak(85, 145) : acak(42, 82);
      var totalJatah = Math.max(25, Math.round(baseVol * p.volumeMult * peak.volMult));
      /* Pilih 2–3 kecamatan area sortir nyata di kota pemain */
      var areas = [];
      var kcs = (WIL() && WIL().daftarKecamatan) ? (WIL().daftarKecamatan(k.kota || S.kota) || []) : [];
      if (kcs.length) {
        var copy = kcs.slice();
        while (areas.length < Math.min(3, copy.length)) {
          var pick = copy.splice(acak(0, copy.length - 1), 1)[0];
          if (pick && pick.nama) areas.push({ id: pick.id, nama: pick.nama, desa: (pick.desa && pick.desa[0]) || pick.nama });
        }
      }
      if (!areas.length) areas.push({ id: 'pusat', nama: namaKota(k.kota || S.kota), desa: namaKota(k.kota || S.kota) });
      k.harian = {
        hari: S.hari,
        diHub: false,
        absen: false,
        telat: false,
        closing: false,
        peak: peak,
        areas: areas,
        jatahHub: totalJatah,    /* total paket yg masuk di rak areamu hari ini */
        sisaHub: totalJatah,     /* sisa paket menunggu di rak Hub */
        bawaPaket: 0,            /* paket sedang dibawa di tas/mobil */
        bawaCod: 0,              /* jumlah paket COD di kloter sekarang */
        bawaArea: areas[0],
        kloterKe: 0,
        terkirim: 0,
        gagal: 0,
        codMasukHari: 0,         /* total COD berhasil ditagih hari ini */
        codDisetorHari: 0,       /* total COD yg sudah disetor ke Admin Hub hari ini */
        pickupDone: false,
        pickupPaket: 0,
        upahHari: 0,
        bonusHari: 0,
        log: []
      };
    }
    return k.harian;
  }

  function cekKendaraanSiap(S) {
    var k = siapkan(S);
    if (S.ojek && S.ojek.online) return 'Matikan aplikasi ojol (Gojek/Grab) dulu sebelum shift kurir.';
    if (S.travel && S.travel.aktif) return 'Selesaikan Travel dulu.';
    if (S.transit || S.aktAnim || S.hbRun || S.kerjaRun) return 'Tunggu perjalanan/aktivitas sekarang selesai dulu.';
    if (k.armada === 'mobil') {
      if (!S.mobil) return 'Mobil/pikap untuk kurir tidak tersedia.';
      if (S.mobil.mogokAir) return 'Mobil sedang mogok banjir! Kuras mesin di Garasi dulu.';
      if (MOB() && MOB().cukup && !MOB().cukup(S, 10)) return 'BBM/Baterai mobil hampir habis! Isi di SPBU dulu sebelum antar paket.';
    } else {
      if (!S.motor) return 'Motor untuk kurir tidak tersedia.';
      if (S.motor.mogokAir) return 'Motor sedang mogok banjir! Kuras mesin di Garasi dulu.';
      if (MOT() && MOT().cukup && !MOT().cukup(S, 8)) return 'Bensin/Baterai motor hampir habis! Isi bensin dulu sebelum antar paket.';
    }
    if (S.diri && (S.diri.stamina || 0) < 15) return 'Stamina terlalu rendah (<15%). Makan / istirahat sebentar dulu.';
    return null;
  }

  /* 1. Berangkat ke Hub / Drop Point pagi */
  function cekBerangkatHub(S) {
    var k = siapkan(S);
    if (!k.aktif) return 'Belum bekerja di ekspedisi paket.';
    if (!bolehKerjaHariIni(S)) return 'Hari Minggu Hub tutup libur (khusus karyawan). Istirahat atau narik ojol!';
    var h = harian(S);
    if (h.closing) return 'Shift & closing manifest hari ini sudah selesai. Istirahat & lanjut besok pagi!';
    if (h.diHub) return 'Kamu sudah berada di ' + perusahaanDari(k.perusahaan).hubNama + '.';
    var m = mnt(S);
    if (m < 6 * 60 + 30) return 'Hub/Gudang sortir baru buka pukul 06.30.';
    if (!h.absen && m > 12 * 60 && perusahaanDari(k.perusahaan).skema === 'karyawan') {
      return 'Sudah lewat pukul 12.00 — apel & sortir pagi di Drop Point sudah tutup untuk hari ini.';
    }
    if (m >= 20 * 60) return 'Hub sudah tutup (jam operasional 06.30–20.00).';
    return cekKendaraanSiap(S);
  }

  function tibaDiHub(S) {
    var k = siapkan(S), h = harian(S), p = perusahaanDari(k.perusahaan);
    h.diHub = true;
    var m = mnt(S), teks = '';
    if (!h.absen) {
      h.absen = true;
      var telat = p.skema === 'karyawan' && m > (8 * 60 + 30);
      h.telat = telat;
      if (telat) {
        var potT = bulat(25000 * skalaUpah(S), 1000);
        k.potonganBulan = (k.potonganBulan || 0) + potT;
        teks = p.ikon + ' Tiba di ' + p.hubNama + ' ' + namaKota(k.kota) + ' (telat apel pagi, potong ' + rp(potT, S) + '). Paket areamu siap di-scan & sortir (' + h.sisaHub + ' resi)!';
      } else {
        teks = p.ikon + ' Absen pagi tepat waktu di ' + p.hubNama + ' ' + namaKota(k.kota) + '! Ada ' + h.sisaHub + ' paket di rak areamu (' + h.areas.map(function (a) { return a.nama; }).join(', ') + ').';
      }
      if (h.peak && h.peak.aktif) teks += ' ' + h.peak.label + '!';
      h.log.unshift('🏢 Absen di ' + p.hubNama + ' · ' + h.sisaHub + ' resi siap sortir.');
    } else {
      teks = '🏢 Kembali di ' + p.hubNama + '. ' + (h.sisaHub > 0 ? ('Masih ada ' + h.sisaHub + ' paket kloter berikutnya, atau langsung Setor COD & Closing.') : 'Semua paket rak sudah keluar! Silakan Setor COD & Closing manifest.');
    }
    return teks;
  }

  /* 2. Scan Barcode, Sortir & Muat Kloter Paket */
  function scanMuatKloter(S) {
    var k = siapkan(S), h = harian(S), p = perusahaanDari(k.perusahaan);
    if (!k.aktif) return 'Belum bekerja di ekspedisi paket.';
    if (h.closing) return 'Shift hari ini sudah closing.';
    if (!h.diHub) return 'Kamu belum di Hub. Berangkat ke Hub dulu.';
    if (h.bawaPaket > 0) return 'Kendaraanmu sudah memuat ' + h.bawaPaket + ' paket! Berangkat antar dulu.';
    if (h.sisaHub <= 0) return 'Semua paket jatah areamu di Hub sudah diambil habis! Silakan Pick Up Seller atau Setor COD & Closing.';
    var kap = kapasitasKloter(S);
    var ambil = Math.min(kap, h.sisaHub);
    var jmlCod = Math.max(1, Math.round(ambil * (p.codRasio + (Math.random() - 0.5) * 0.12)));
    jmlCod = Math.min(ambil, jmlCod);
    h.sisaHub -= ambil;
    h.bawaPaket = ambil;
    h.bawaCod = jmlCod;
    h.kloterKe++;
    h.bawaArea = h.areas[(h.kloterKe - 1) % h.areas.length] || h.areas[0];
    /* Memakan 20 menit sortir & scan barcode di rak */
    S.menit = (S.menit || 0) + 20;
    if (S.diri) S.diri.stamina = Math.max(5, (S.diri.stamina || 60) - 4);
    var kmEst = Math.round((4.5 + ambil * (k.armada === 'mobil' ? 0.34 : 0.28) + Math.random() * 3.5) * 10) / 10;
    h.kmKloter = kmEst;
    h.log.unshift('📱 Scan & muat Kloter #' + h.kloterKe + ': ' + ambil + ' paket (' + jmlCod + ' COD) → Kec. ' + h.bawaArea.nama + '.');
    return {
      ok: true,
      ambil: ambil,
      cod: jmlCod,
      km: kmEst,
      area: h.bawaArea.nama,
      teks: '📱 Selesai scan barcode & susun ' + ambil + ' paket (' + jmlCod + ' COD, ' + (ambil - jmlCod) + ' Non-COD) ke ' + (k.armada === 'mobil' ? 'bagasi mobil' : tasInfo(k.tasId).nama) + ' — rute Kec. ' + h.bawaArea.nama + ' (~' + kmEst + ' km).'
    };
  }

  /* 3. Mulai Berangkat Antar Kloter (mengembalikan konfigurasi transit berkendara live) */
  function rencanaAntarKloter(S) {
    var k = siapkan(S), h = harian(S), p = perusahaanDari(k.perusahaan);
    var er = cekKendaraanSiap(S); if (er) return er;
    if (!h || h.bawaPaket <= 0) return 'Belum ada paket dimuat. Scan & muat paket di Hub dulu.';
    var km = h.kmKloter || Math.round((5 + h.bawaPaket * 0.3) * 10) / 10;
    var isHujan = !!(g.KK_DUNIA && g.KK_DUNIA.hujanSekarang && g.KK_DUNIA.hujanSekarang(S));
    /* Waktu realistis antar paket: ~2.6 menit per paket + waktu tempuh antar gang/desa */
    var mntAntar = Math.max(25, Math.min(240, Math.round(h.bawaPaket * (isHujan ? 3.2 : 2.5) + km * 1.4)));
    h.diHub = false;
    return {
      ok: true,
      km: km,
      menit: mntAntar,
      kend: k.armada === 'mobil' ? 'mobil' : 'motor',
      namaArea: (h.bawaArea && h.bawaArea.nama) || namaKota(k.kota),
      judul: p.ikon + ' Antar ' + h.bawaPaket + ' Paket ' + p.singkat + ' (Kec. ' + ((h.bawaArea && h.bawaArea.nama) || namaKota(k.kota)) + ')'
    };
  }

  /* 4. Selesai Antar Kloter: hitung POD sukses, Pending/RTH, Drama COD, Uang COD masuk, & upah/insentif */
  function selesaiAntarKloter(S, kmTempuh) {
    var k = siapkan(S), h = harian(S), p = perusahaanDari(k.perusahaan), j = jenjang(S);
    var n = h.bawaPaket || 0;
    if (n <= 0) return { teks: 'Kloter selesai.', kabar: [] };
    var nCod = h.bawaCod || 0;
    var isHujan = !!(g.KK_DUNIA && g.KK_DUNIA.hujanSekarang && g.KK_DUNIA.hujanSekarang(S));
    var antiAir = k.armada === 'mobil' || k.tasId !== 'tas_kecil';
    var fUp = skalaUpah(S);
    var peak = h.peak || infoPeakSeason(S);
    var kabar = [];

    /* Hitung paket gagal / pending realistis (2%–7% rumah kosong / nomor tidak aktif / drama COD) */
    var pGagal = 0.03 + (isHujan && !antiAir ? 0.03 : 0);
    var gagal = 0, dramaCod = 0, paketBasah = 0;
    for (var i = 0; i < n; i++) {
      if (Math.random() < pGagal) gagal++;
    }
    var sukses = Math.max(1, n - gagal);
    var codSukses = Math.min(nCod, Math.max(0, Math.round(nCod * (sukses / n))));
    var codGagal = Math.max(0, nCod - codSukses);
    if (codGagal > 0 && Math.random() < 0.55) {
      dramaCod = 1;
      kabar.push('😤 Drama COD: 1 pembeli ngotot minta buka paket dulu sebelum bayar! Kamu tegas sesuai SOP & tandai RTS (aman tanpa penalti).');
    }
    /* Hitung nominal uang tunai COD rata-rata Rp45rb–Rp165rb per paket COD */
    var nominalCod = 0;
    for (var c = 0; c < codSukses; c++) {
      nominalCod += bulat(acak(35000, 175000) * fUp, 1000);
    }
    k.codPegangan = (k.codPegangan || 0) + nominalCod;
    h.codMasukHari = (h.codMasukHari || 0) + nominalCod;

    /* Risiko paket basah jika hujan deras dan masih pakai tas standar */
    var klaimRusak = 0;
    if (isHujan && !antiAir && Math.random() < 0.30) {
      paketBasah = acak(1, 2);
      klaimRusak = bulat(paketBasah * 35000 * fUp, 5000);
      k.potonganBulan = (k.potonganBulan || 0) + klaimRusak;
      kabar.push('🌧️ Hujan deras & belum pakai Tas Bronjong anti-air! ' + paketBasah + ' paket lembap — kena klaim ganti rugi ' + rp(klaimRusak, S) + '. Beli Tas Bronjong biar aman!');
    }

    /* Hitung upah / insentif paket kloter ini */
    var tarifPerPkt = bulat((k.armada === 'mobil' ? p.tarifPaketMobil : p.tarifPaketMotor) * j.multInsentif * peak.bonusMult * fUp, 100);
    var upahKloter = sukses * tarifPerPkt;
    h.upahHari = (h.upahHari || 0) + upahKloter;
    h.terkirim = (h.terkirim || 0) + sukses;
    h.gagal = (h.gagal || 0) + gagal;
    k.totalPaket = (k.totalPaket || 0) + n;
    k.totalSukses = (k.totalSukses || 0) + sukses;
    k.totalGagal = (k.totalGagal || 0) + gagal;

    /* Aus stamina, lapar/haus & kendaraan */
    if (S.diri) {
      var stmTurun = Math.min(28, Math.round(n * (k.armada === 'mobil' ? 0.24 : 0.34) + (isHujan ? 5 : 0)));
      S.diri.stamina = Math.max(4, (S.diri.stamina || 60) - stmTurun);
      S.diri.kenyang = Math.max(0, (S.diri.kenyang || 60) - Math.round(n * 0.28));
      S.diri.minum = Math.max(0, (S.diri.minum || 60) - Math.round(n * 0.35));
    }
    if (g.KK_REAL && g.KK_REAL.catatAusPerjalanan) {
      var kbAus = g.KK_REAL.catatAusPerjalanan(S, k.armada === 'mobil' ? 'mobil' : 'motor', kmTempuh || h.kmKloter || 10, null);
      if (kbAus) kabar.push(kbAus);
    }

    var areaNm = (h.bawaArea && h.bawaArea.nama) || namaKota(k.kota);
    h.bawaPaket = 0;
    h.bawaCod = 0;
    /* Cek bonus target harian tercapai */
    var bnsT = bulat(p.bonusTarget * peak.bonusMult * fUp, 5000);
    var bnsS = bulat(p.bonusSuper * peak.bonusMult * fUp, 5000);
    if (h.terkirim >= p.bonusSuperTarget && !h._superBonus) {
      h._superBonus = true;
      var tambahS = h._targetBonus ? (bnsS - bnsT) : bnsS;
      h._targetBonus = true;
      h.bonusHari = (h.bonusHari || 0) + tambahS;
      kabar.push('🏆 SUPER TARGET TEMBUS ' + p.bonusSuperTarget + ' PAKET! Bonus ekstra +' + rp(tambahS, S) + '!');
    } else if (h.terkirim >= p.targetHarian && !h._targetBonus) {
      h._targetBonus = true;
      h.bonusHari = (h.bonusHari || 0) + bnsT;
      kabar.push('🎯 Target harian ' + p.targetHarian + ' paket tercapai! Bonus +' + rp(bnsT, S) + '!');
    }

    var isiSample = ISI_PAKET[acak(0, ISI_PAKET.length - 1)];
    h.log.unshift('✅ Kloter #' + h.kloterKe + ' (Kec. ' + areaNm + '): ' + sukses + '/' + n + ' terkirim (POD foto)' + (gagal ? ', ' + gagal + ' RTH/pending' : '') + (nominalCod ? ' · COD ' + rp(nominalCod, S) : '') + ' · +' + rp(upahKloter, S) + '.');
    var ringkas = p.ikon + ' Kloter #' + h.kloterKe + ' selesai (' + sukses + '/' + n + ' POD · ' + isiSample + ', dll)! ' +
      (gagal ? (gagal + ' paket RTH dibawa balik ke Hub. ') : '') +
      (nominalCod ? ('💵 Terima COD ' + rp(nominalCod, S) + ' (wajib setor ke Hub!). ') : '') +
      'Insentif kloter +' + rp(upahKloter, S) + '.';
    return { teks: ringkas, kabar: kabar, sukses: sukses, gagal: gagal, cod: nominalCod, upah: upahKloter };
  }

  /* 5. Pick Up Seller Online Sore Hari (opsional, ekstra penghasilan!) */
  function rencanaPickupSeller(S) {
    var k = siapkan(S), h = harian(S), p = perusahaanDari(k.perusahaan);
    var er = cekKendaraanSiap(S); if (er) return er;
    if (!h || !h.absen) return 'Absen & sortir pagi di Hub dulu sebelum mengambil tugas Pick Up Seller.';
    if (h.closing) return 'Shift hari ini sudah closing.';
    if (h.bawaPaket > 0) return 'Selesaikan antar kloter paket yang sedang dibawa dulu.';
    if (h.pickupDone) return 'Tugas Pick Up Seller hari ini sudah selesai.';
    if (mnt(S) < 12 * 60) return 'Pick Up paket dari Seller Online (Shopee/Tokopedia/TikTok) baru dibuka mulai pukul 12.00 siang.';
    var jml = k.armada === 'mobil' ? acak(35, 75) : acak(15, Math.min(45, kapasitasKloter(S)));
    var km = Math.round((3.5 + Math.random() * 5.5) * 10) / 10;
    h._pendingPickup = jml;
    return {
      ok: true,
      km: km,
      menit: Math.max(25, Math.round(18 + jml * 0.7)),
      kend: k.armada === 'mobil' ? 'mobil' : 'motor',
      jml: jml,
      judul: '🏪 Pick Up ' + jml + ' Paket Seller Online → ' + p.hubNama
    };
  }

  function selesaiPickupSeller(S) {
    var k = siapkan(S), h = harian(S), p = perusahaanDari(k.perusahaan), j = jenjang(S);
    var jml = h._pendingPickup || 20;
    delete h._pendingPickup;
    h.pickupDone = true;
    h.pickupPaket = jml;
    h.diHub = true; /* langsung tiba kembali di Hub membawa karung pick up */
    k.totalPickup = (k.totalPickup || 0) + jml;
    var fee = jml * bulat(p.pickupPerPaket * j.multInsentif * skalaUpah(S), 100);
    h.upahHari = (h.upahHari || 0) + fee;
    if (S.diri) S.diri.stamina = Math.max(5, (S.diri.stamina || 60) - 10);
    h.log.unshift('🏪 Pick Up ' + jml + ' paket dari 3 toko online → tiba di ' + p.hubNama + ' (+' + rp(fee, S) + ').');
    return { teks: '🏪 Pick Up ' + jml + ' paket seller online selesai di-scan masuk ' + p.hubNama + '! Fee Pick Up +' + rp(fee, S) + '.', fee: fee };
  }

  /* 6. Setor Uang COD & Closing Manifest di Hub */
  function setorCodDanClosing(S) {
    var k = siapkan(S), h = harian(S), p = perusahaanDari(k.perusahaan);
    if (!k.aktif) return 'Belum bekerja di ekspedisi paket.';
    if (!h || !h.absen) return 'Kamu belum berangkat absen di Hub hari ini.';
    if (h.closing) return 'Manifest hari ini sudah closing.';
    if (h.bawaPaket > 0) return 'Masih ada ' + h.bawaPaket + ' paket di kendaraan! Selesaikan antar dulu baru closing di Hub.';

    var totCod = (k.codPegangan || 0) + (k.codTunggakan || 0);
    k.codPegangan = 0;
    k.codTunggakan = 0;
    h.codDisetorHari = (h.codDisetorHari || 0) + totCod;
    h.diHub = true;
    h.closing = true;
    k.hadirBulan = (k.hadirBulan || 0) + 1;
    k.hadirTotal = (k.hadirTotal || 0) + 1;

    var fUp = skalaUpah(S);
    var totalInsentif = (h.upahHari || 0) + (h.bonusHari || 0);
    var makanBensin = bulat((p.makanHarian + p.bensinHarian) * fUp, 1000);
    var pesan = '';

    if (p.skema === 'mitra') {
      var masukSaldo = totalInsentif + makanBensin;
      k.saldoMitra = (k.saldoMitra || 0) + masukSaldo;
      S.penghasilanBulanIni = (S.penghasilanBulanIni || 0) + masukSaldo;
      S.hariIni.ojek = (S.hariIni.ojek || 0) + masukSaldo;
      pesan = '✅ Closing ' + p.hubNama + ' selesai! ' +
        (totCod > 0 ? ('Setor COD ' + rp(totCod, S) + ' LUNAS ke Admin Hub. ') : '') +
        'Total ' + h.terkirim + ' paket terkirim' + (h.pickupPaket ? (' + ' + h.pickupPaket + ' pickup') : '') +
        ' → +' + rp(masukSaldo, S) + ' masuk Saldo Mitra ' + p.singkat + ' (siap tarik ke Bank)!';
    } else {
      /* Karyawan / Sprinter: uang makan+bensin langsung cair harian ke dompet/bank, insentif paket masuk slip gaji bulanan */
      if (makanBensin > 0) {
        S.uang.dompet = (S.uang.dompet || 0) + makanBensin;
        k.makanBensinBulan = (k.makanBensinBulan || 0) + makanBensin;
      }
      k.insentifBulan = (k.insentifBulan || 0) + totalInsentif;
      S.penghasilanBulanIni = (S.penghasilanBulanIni || 0) + makanBensin;
      pesan = '✅ Closing ' + p.hubNama + ' selesai! ' +
        (totCod > 0 ? ('Setor COD ' + rp(totCod, S) + ' LUNAS ke Admin DP. ') : '') +
        'Uang makan & bensin +' + rp(makanBensin, S) + ' cair ke Dompet · Insentif ' + h.terkirim + ' paket (+' + rp(totalInsentif, S) + ') tercatat di Slip Gaji Bulanan!';
    }
    /* Cek apakah sisa paket di rak masih sangat banyak (>40%) pada karyawan → teguran ringan */
    if (p.skema === 'karyawan' && h.jatahHub > 0 && (h.sisaHub / h.jatahHub) > 0.45 && h.terkirim < p.targetHarian) {
      pesan += ' ⚠️ Korlap mengingatkan masih ada ' + h.sisaHub + ' resi tersisa di rak (besok usahakan tambah 1 kloter lagi).';
    }
    h.log.unshift('🏁 Closing Manifest · COD ' + rp(totCod, S) + ' lunas · ' + h.terkirim + ' POD.');
    return { ok: true, teks: pesan, cod: totCod, upah: totalInsentif + makanBensin };
  }

  /* 7. Tarik Saldo Mitra (SPX / Ninja / ID Express) ke Bank atau Dompet */
  function tarikSaldoMitra(S, tujuan) {
    var k = siapkan(S), jml = Math.round(k.saldoMitra || 0);
    if (jml <= 0) return 'Saldo Mitra Kurir masih kosong.';
    var p = perusahaanDari(k.perusahaan);
    k.saldoMitra = 0;
    if (tujuan === 'dompet') {
      S.uang.dompet = (S.uang.dompet || 0) + jml;
      return { ok: true, teks: '💸 Saldo Mitra ' + p.singkat + ' ' + rp(jml, S) + ' ditarik ke Dompet Tunai.' };
    }
    S.bank.saldo += jml;
    if (MOT() && MOT().catatBank) MOT().catatBank(S, 'Pencairan Saldo Mitra ' + p.nama, jml);
    return { ok: true, teks: '🏦 Saldo Mitra ' + p.singkat + ' ' + rp(jml, S) + ' cair ke Rekening Bank!' };
  }

  /* Estimasi slip bulanan (untuk skema karyawan/sprinter) */
  function estimasiSlip(S) {
    var k = siapkan(S), p = perusahaanDari(k.perusahaan), j = jenjang(S);
    var pokok = bulat(umkKota(S) * (p.gajiUmkRasio || 0), 50000);
    var targetHr = 24;
    var rasio = Math.min(1, Math.max(0.25, (k.hadirBulan || 0) / targetHr));
    var pokokPro = p.skema === 'karyawan' ? bulat(pokok * rasio, 10000) : 0;
    var bonusJab = p.skema === 'karyawan' ? bulat(j.bonusBulan * skalaUpah(S), 10000) : 0;
    var bonusSla = (p.skema === 'karyawan' && slaRate(S) >= p.slaMin && (k.hadirBulan || 0) >= 18) ? bulat(200000 * skalaUpah(S), 10000) : 0;
    var ins = Math.round(k.insentifBulan || 0);
    var pot = Math.round(k.potonganBulan || 0);
    var total = Math.max(0, pokokPro + bonusJab + bonusSla + ins - pot);
    return {
      skema: p.skema, pokok: pokok, pokokPro: pokokPro, hadir: k.hadirBulan || 0, targetHr: targetHr,
      bonusJab: bonusJab, bonusSla: bonusSla, insentif: ins, potongan: pot, total: total,
      sla: slaRate(S), slaMin: p.slaMin, pangkat: j.nama
    };
  }

  /* ---------- Pergantian Hari (COD Check, Bolos Check, Gajian Bulanan & THR) ---------- */
  function gantiHari(S, nLama, nBaru) {
    var k = S && S.kurirEks;
    if (!k || !k.aktif) return [];
    var kabar = [], p = perusahaanDari(k.perusahaan);
    var h = k.harian;

    /* 1. Cek COD belum disetor! Di dunia nyata, kurir bawa kabur/nahan uang COD langsung kena SP keras! */
    if ((k.codPegangan || 0) > 0) {
      k.codTunggakan = (k.codTunggakan || 0) + k.codPegangan;
      k.codPegangan = 0;
      k.sp.push({ hari: nBaru, alasan: 'Telat setor uang COD Hub (' + rp(k.codTunggakan, S) + ')' });
      kabar.push('🚨 PERINGATAN SP ' + k.sp.length + '/3 (' + p.singkat + '): Uang COD ' + rp(k.codTunggakan, S) + ' kemarin belum disetor ke Admin Hub! Segera setor hari ini atau akun dibekukan!');
    }

    /* 2. Cek kehadiran kemarin (untuk skema karyawan/sprinter) */
    if (p.skema === 'karyawan' && hariKerja(nLama)) {
      var masukKemarin = h && h.hari === nLama && h.absen;
      if (!masukKemarin) {
        var potM = bulat(95000 * skalaUpah(S), 5000);
        k.potonganBulan = (k.potonganBulan || 0) + potM;
        k.sp.push({ hari: nBaru, alasan: 'Mangkir kerja tanpa keterangan' });
        kabar.push('⚠️ Mangkir kerja ' + p.nama + ' kemarin (potong ' + rp(potM, S) + ' · SP ' + k.sp.length + '/3).');
      } else if (!h.closing && h.terkirim > 0) {
        /* Auto-catat insentif walau lupa tekan closing, namun beri peringatan */
        k.insentifBulan = (k.insentifBulan || 0) + (h.upahHari || 0);
        k.hadirBulan = (k.hadirBulan || 0) + 1;
        k.hadirTotal = (k.hadirTotal || 0) + 1;
      }
    } else if (p.skema === 'mitra' && h && h.hari === nLama && !h.closing && h.terkirim > 0) {
      var upM = (h.upahHari || 0) + (h.bonusHari || 0);
      k.saldoMitra = (k.saldoMitra || 0) + upM;
      kabar.push(p.ikon + ' Auto-rekap ' + h.terkirim + ' paket ' + p.singkat + ' kemarin (+' + rp(upM, S) + ' masuk Saldo Mitra).');
    }

    /* 3. Cek SP ≥ 3 → Pemecatan */
    k.sp = (k.sp || []).filter(function (x) { return nBaru - x.hari < 60; });
    if (k.sp.length >= 3) {
      k.aktif = false;
      k.harian = null;
      kabar.push('🚫 Kamu diberhentikan dari ' + p.nama + ' karena mencapai SP 3 (mangkir / telat setor COD).');
      return kabar;
    }

    /* 4. Gajian bulanan (tanggal 1 / ganti bulan) untuk skema Karyawan / Sprinter */
    var tL = (KAL() && KAL().tgl) ? KAL().tgl(nLama) : null;
    var tB = (KAL() && KAL().tgl) ? KAL().tgl(nBaru) : null;
    if (p.skema === 'karyawan' && tL && tB && tB.m !== tL.m && (k.hadirBulan || 0) > 0) {
      var sl = estimasiSlip(S);
      if (sl.total > 0) {
        S.bank.saldo += sl.total;
        if (MOT() && MOT().catatBank) MOT().catatBank(S, 'Gaji & Insentif ' + p.nama, sl.total);
        S.penghasilanBulanIni = (S.penghasilanBulanIni || 0) + sl.total;
        k.riwayatSlip.unshift({ hari: nBaru, bulan: tL.m + '/' + tL.y, hadir: sl.hadir, pokok: sl.pokokPro, insentif: sl.insentif, bonus: sl.bonusJab + sl.bonusSla, potong: sl.potongan, total: sl.total });
        if (k.riwayatSlip.length > 12) k.riwayatSlip.length = 12;
        kabar.push('💰 Gajian ' + p.nama + ' cair ke Bank: +' + rp(sl.total, S) + ' (Hadir ' + sl.hadir + ' hr · Insentif paket ' + rp(sl.insentif, S) + (sl.bonusSla ? ' · Bonus SLA ✓' : '') + ').');
      }
      k.hadirBulan = 0;
      k.insentifBulan = 0;
      k.makanBensinBulan = 0;
      k.potonganBulan = 0;
    }

    /* 5. THR Lebaran (1× gaji pokok) untuk karyawan ekspedisi */
    if (p.skema === 'karyawan' && tB && k.thrTahun !== tB.y && KAL() && KAL().apakahRamadan && KAL().apakahRamadan(nBaru) >= 18) {
      var thr = bulat(umkKota(S) * (p.gajiUmkRasio || 0.9), 50000);
      if (thr > 0) {
        k.thrTahun = tB.y;
        S.bank.saldo += thr;
        if (MOT() && MOT().catatBank) MOT().catatBank(S, 'THR Lebaran ' + p.nama, thr);
        kabar.push('🌙 THR Lebaran ' + p.nama + ' cair +' + rp(thr, S) + ' ke Rekening Bank!');
      }
    }

    k.harian = null;
    return kabar;
  }

  function infoHud(S) {
    if (!aktif(S)) return null;
    var k = siapkan(S), p = perusahaanDari(k.perusahaan), h = harian(S);
    if (!h) return null;
    if (h.closing) return null;
    if (h.bawaPaket > 0) return { teks: p.ikon + ' ' + p.singkat + ': ' + h.bawaPaket + ' pkt siap antar', warna: p.warna, kritis: false };
    if (h.diHub) return { teks: p.ikon + ' Di ' + p.hubNama + ' · sisa ' + h.sisaHub + ' pkt', warna: p.warna, kritis: (k.codPegangan || 0) > 0 };
    if ((k.codPegangan || 0) > 0 || (k.codTunggakan || 0) > 0) return { teks: '💵 COD ' + p.singkat + ' ' + rp((k.codPegangan || 0) + (k.codTunggakan || 0), S) + ' wajib setor', warna: '#b91c1c', kritis: true };
    if (bolehKerjaHariIni(S) && !h.absen && mnt(S) >= 6 * 60 + 30 && mnt(S) < 12 * 60) {
      return { teks: p.ikon + ' Shift ' + p.singkat + ' (' + h.sisaHub + ' resi)', warna: p.warna, kritis: false };
    }
    return null;
  }

  g.KK_KURIR = {
    PERUSAHAAN: PERUSAHAAN,
    TAS_KURIR: TAS_KURIR,
    JENJANG: JENJANG,
    perusahaanDari: perusahaanDari,
    tasInfo: tasInfo,
    infoPeakSeason: infoPeakSeason,
    siapkan: siapkan,
    aktif: aktif,
    jenjang: jenjang,
    jenjangBerikut: jenjangBerikut,
    slaRate: slaRate,
    kapasitasKloter: kapasitasKloter,
    bolehKerjaHariIni: bolehKerjaHariIni,
    lamar: lamar,
    resign: resign,
    gantiArmada: gantiArmada,
    beliTas: beliTas,
    harian: harian,
    cekBerangkatHub: cekBerangkatHub,
    tibaDiHub: tibaDiHub,
    scanMuatKloter: scanMuatKloter,
    rencanaAntarKloter: rencanaAntarKloter,
    selesaiAntarKloter: selesaiAntarKloter,
    rencanaPickupSeller: rencanaPickupSeller,
    selesaiPickupSeller: selesaiPickupSeller,
    setorCodDanClosing: setorCodDanClosing,
    tarikSaldoMitra: tarikSaldoMitra,
    estimasiSlip: estimasiSlip,
    gantiHari: gantiHari,
    infoHud: infoHud,
    umkKota: umkKota,
    skalaUpah: skalaUpah
  };
})(typeof window !== 'undefined' ? window : this);
