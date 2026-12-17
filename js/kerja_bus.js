/* js/kerja_bus.js — P257 (Poin 9): Karier Supir Bus Super Detail (3 PO Bus dengan Kebijakan Berbeda, Pre-Trip Check, Terminal, Rest Area RM, Cuci Bus, Rating & Kenaikan Pangkat) */
(function (g) {
  'use strict';

  var PERUSAHAAN = [
    {
      id: 'damri',
      nama: 'Perum DAMRI Kalbar',
      singkat: 'DAMRI BUMN',
      tipe: 'BUMN · Perintis & Lintas Batas',
      warna: '#1d4ed8',
      unitId: 'bus_damri',
      armada: [
        { minTrip: 0, nama: 'DAMRI Medium Bus 30 Seat', kursi: 30, bbm: 180, kml: 4.4 },
        { minTrip: 12, nama: 'DAMRI Big Bus Executive 44 Seat', kursi: 44, bbm: 260, kml: 3.6 },
        { minTrip: 30, nama: 'DAMRI Royal Class Lintas Batas', kursi: 36, bbm: 300, kml: 3.4 }
      ],
      kebijakan: {
        gajiPokok: 4200000,
        premiPerTrip: 145000,
        uangMakanTrip: 45000,
        bonusOnTime: 40000,
        komisiTiketPct: 0,
        tipsMult: 0.4,
        maksKecepatan: 80,
        wajibPreTrip: true,
        bpjs: true,
        hariKerja: '5 hari kerja · 2 libur bergilir (Shift resmi 06.00–20.00)',
        ringkas: 'Gaji tetap BUMN Rp4,2jt/bln + premi Rp145rb/trip + BPJS & THR. Wajib Pre-Trip Check & patuh batas 80 km/j (ketat SP).'
      },
      pool: { nama: 'Pool DAMRI Sungai Raya', kab: 'pontianak', kec: 'sungai_raya' },
      rute: [
        { id: 'ptk_skw', nama: 'Pontianak ↔ Singkawang', tujuan: 'Terminal Singkawang', kab: 'singkawang', km: 145, menit: 195, medan: 'pesisir', tiket: 75000, restArea: false },
        { id: 'ptk_ent', nama: 'Pontianak ↔ Entikong (PLBN)', tujuan: 'Terminal Lintas Batas Entikong', kab: 'sanggau', km: 235, menit: 300, medan: 'perbukitan', tiket: 145000, restArea: true, rmNama: 'RM Sosok Tayan' },
        { id: 'ptk_stg', nama: 'Pontianak ↔ Sintang', tujuan: 'Terminal Sungai Ukoi Sintang', kab: 'sintang', km: 315, menit: 410, medan: 'bergelombang', tiket: 165000, restArea: true, rmNama: 'RM Simpang Ampar' },
        { id: 'ptk_nng', nama: 'Pontianak ↔ Nanga Pinoh', tujuan: 'Terminal Sidomulyo Melawi', kab: 'melawi', km: 360, menit: 465, medan: 'rusak', tiket: 195000, restArea: true, rmNama: 'RM Tayan Hilir' }
      ]
    },
    {
      id: 'borneo',
      nama: 'PO Borneo Trans Express',
      singkat: 'Borneo AKAP',
      tipe: 'Swasta · Bus AKAP Eksekutif & Sleeper',
      warna: '#b91c1c',
      unitId: 'bus_borneo',
      armada: [
        { minTrip: 0, nama: 'Mercedes-Benz OH 1626 Jetbus 3+ HD', kursi: 40, bbm: 280, kml: 3.5 },
        { minTrip: 15, nama: 'Hino RM 280 Space Frame Executive', kursi: 38, bbm: 300, kml: 3.4 },
        { minTrip: 35, nama: 'Scania K410iB Sleeper Double Decker', kursi: 32, bbm: 360, kml: 3.0 }
      ],
      kebijakan: {
        gajiPokok: 2100000,
        premiPerTrip: 295000,
        uangMakanTrip: 65000,
        bonusOnTime: 85000,
        komisiTiketPct: 0.04,
        tipsMult: 0.9,
        maksKecepatan: 95,
        wajibPreTrip: false,
        bpjs: false,
        hariKerja: 'Fleksibel (Trayek AKAP Pagi & Bus Malam)',
        ringkas: 'Gaji pokok Rp2,1jt + Premi ritase besar Rp295rb/trip + komisi 4% tiket + bonus On-Time Rp85rb & makan gratis di Rumah Makan!'
      },
      pool: { nama: 'Garasi Borneo Trans Ambawang', kab: 'pontianak', kec: 'sungai_ambawang' },
      rute: [
        { id: 'brn_sbs', nama: 'Pontianak ↔ Sambas (AKAP)', tujuan: 'Terminal Sambas', kab: 'sambas', km: 225, menit: 280, medan: 'pesisir', tiket: 120000, restArea: true, rmNama: 'RM Pantai Pasir Panjang' },
        { id: 'brn_stg', nama: 'Pontianak ↔ Sintang (Eksekutif)', tujuan: 'Terminal Sintang', kab: 'sintang', km: 315, menit: 390, medan: 'bergelombang', tiket: 185000, restArea: true, rmNama: 'RM Trans Kalimantan Tayan' },
        { id: 'brn_ktp', nama: 'Pontianak ↔ Ketapang (Bus Malam)', tujuan: 'Terminal Payak Kumang Ketapang', kab: 'ketapang', km: 410, menit: 520, medan: 'rusak', tiket: 245000, restArea: true, rmNama: 'RM Sandai Permai' },
        { id: 'brn_pts', nama: 'Pontianak ↔ Putussibau (Lintas Kapuas)', tujuan: 'Terminal Kedamin Putussibau', kab: 'kapuas_hulu', km: 560, menit: 680, medan: 'tanah', tiket: 310000, restArea: true, rmNama: 'RM Sintang Jaya' }
      ]
    },
    {
      id: 'khatulistiwa',
      nama: 'PO Khatulistiwa Pariwisata',
      singkat: 'Khatulistiwa Tour',
      tipe: 'Charter Wisata · Rombongan & VIP',
      warna: '#0f766e',
      unitId: 'bus_pariwisata',
      armada: [
        { minTrip: 0, nama: 'Hino RK8 Jetbus 3+ SHD Pariwisata', kursi: 45, bbm: 270, kml: 3.6 },
        { minTrip: 10, nama: 'Mercedes-Benz O500RS Luxury Touring', kursi: 38, bbm: 310, kml: 3.3 },
        { minTrip: 25, nama: 'Volvo B11R Super VIP Karaoke Lounge', kursi: 28, bbm: 340, kml: 3.1 }
      ],
      kebijakan: {
        gajiPokok: 0,
        premiPerTrip: 580000,
        uangMakanTrip: 80000,
        bonusOnTime: 0,
        komisiTiketPct: 0,
        tipsMult: 2.2,
        maksKecepatan: 85,
        wajibPreTrip: true,
        bpjs: false,
        hariKerja: 'Sistem Borongan Charter (Bebas ambil order kapan saja!)',
        ringkas: 'Tanpa gaji bulanan — dibayar borongan besar Rp580rb–Rp1,2jt/charter + tips rombongan wisata melimpah! Kebersihan bus wajib dijaga.'
      },
      pool: { nama: 'Pool Khatulistiwa Tour Supadio', kab: 'pontianak', kec: 'sungai_raya' },
      rute: [
        { id: 'par_bnd', nama: 'Charter VIP Bandara ↔ Hotel Kota', tujuan: 'Kawasan Hotel Pontianak', kab: 'pontianak', km: 42, menit: 75, medan: 'kota', tiket: 0, borongan: 480000, restArea: false },
        { id: 'par_skw', nama: 'Wisata Rombongan Pantai Singkawang', tujuan: 'Pasir Panjang & Sinka Island', kab: 'singkawang', km: 152, menit: 210, medan: 'pesisir', tiket: 0, borongan: 760000, restArea: true, rmNama: 'RM Seafood Mempawah' },
        { id: 'par_tmj', nama: 'Study Tour & Wisata Temajuk', tujuan: 'Pantai Temajuk Perbatasan', kab: 'sambas', km: 295, menit: 385, medan: 'bergelombang', tiket: 0, borongan: 1120000, restArea: true, rmNama: 'RM Sambas Nusantara' },
        { id: 'par_corp', nama: 'Gathering Perusahaan Sanggau–Tayan', tujuan: 'Jembatan Tayan & Bukit Kelam', kab: 'sanggau', km: 210, menit: 265, medan: 'perbukitan', tiket: 0, borongan: 920000, restArea: true, rmNama: 'RM Kapuas Indah' }
      ]
    }
  ];

  var PANGKAT = [
    { min: 0, nama: 'Supir Bus Cadangan', mult: 1.0 },
    { min: 8, nama: 'Supir Bus Reguler', mult: 1.15 },
    { min: 20, nama: 'Supir Utama Eksekutif', mult: 1.32 },
    { min: 40, nama: 'Kapten Armada VIP', mult: 1.55 }
  ];

  var KERNET_NAMA = ['Bang Hendra', 'Mas Rudi', 'Bang Arman', 'Udin Kondektur', 'Dedi Pratama', 'Yusuf Saputra'];
  var BIAYA_SIM_B2 = 1650000;

  function rp(n, S) {
    if (S && g.KK_LN && g.KK_LN.formatDariRp) return g.KK_LN.formatDariRp(S, n);
    return 'Rp' + Math.round(n || 0).toLocaleString('id-ID');
  }
  function fh(S) { return (g.KK_SEJARAH && g.KK_SEJARAH.fh) ? g.KK_SEJARAH.fh(S) : 1; }
  function fGajiBus(S) { return (g.KK_LN && g.KK_LN.faktorGajiNegara && S) ? g.KK_LN.faktorGajiNegara(S) : 1; }
  function nilai(S, x, step) { var s = step || 5000; return Math.round(x * fh(S) * fGajiBus(S) / s) * s; }
  function cariPO(id) {
    for (var i = 0; i < PERUSAHAAN.length; i++) if (PERUSAHAAN[i].id === id) return PERUSAHAAN[i];
    return PERUSAHAAN[0];
  }

  function siapkan(S) {
    if (!S.kerjaBus) {
      S.kerjaBus = {
        aktif: false,
        poId: null,
        simB2: false,
        trip: 0,
        rating: 4.75,
        sp: 0,
        kernet: KERNET_NAMA[0],
        masukHari: 0,
        gajiBulanTerakhir: -1,
        pendapatanBulan: 0,
        tripBulan: 0,
        bus: { bbm: 220, maksBbm: 260, kotor: 0, jenisKotor: '', cekHari: -1, km: 0 },
        tripAktif: null,
        fase: null,
        riwayat: []
      };
    }
    var kb = S.kerjaBus;
    if (!kb.bus) kb.bus = { bbm: 220, maksBbm: 260, kotor: 0, jenisKotor: '', cekHari: -1, km: 0 };
    if (!kb.riwayat) kb.riwayat = [];
    return kb;
  }

  function aktif(S) { return !!(S && S.kerjaBus && S.kerjaBus.aktif); }
  function poAktif(S) { var kb = siapkan(S); return kb.poId ? cariPO(kb.poId) : null; }
  function pangkat(S) {
    var kb = siapkan(S), p = PANGKAT[0];
    for (var i = 0; i < PANGKAT.length; i++) if ((kb.trip || 0) >= PANGKAT[i].min) p = PANGKAT[i];
    return p;
  }
  function armadaAktif(S) {
    var kb = siapkan(S), po = poAktif(S);
    if (!po) return null;
    var a = po.armada[0];
    for (var i = 0; i < po.armada.length; i++) if ((kb.trip || 0) >= po.armada[i].minTrip) a = po.armada[i];
    kb.bus.maksBbm = a.bbm;
    return a;
  }

  function buatSimB2(S) {
    var kb = siapkan(S);
    if (kb.simB2) return 'Kamu sudah memiliki SIM B2 Umum aktif.';
    var biaya = nilai(S, BIAYA_SIM_B2, 10000);
    var res = g.KK_UANG && g.KK_UANG.bayarPilihan ? g.KK_UANG.bayarPilihan(S, biaya, 'Pembuatan SIM B2 Umum (Supir Bus)', S._metodeBayar || 'bank') : 'Saldo tidak cukup.';
    if (res !== true) return res;
    kb.simB2 = true;
    return { ok: true, teks: '🪪 SIM B2 Umum resmi terbit! Sekarang kamu memenuhi syarat melamar menjadi Supir Bus di semua PO.' };
  }

  function lamar(S, poId) {
    var kb = siapkan(S);
    if (kb.aktif) return 'Kamu sudah bekerja sebagai Supir Bus di ' + poAktif(S).nama + '. Resign dulu jika ingin pindah PO.';
    if (g.KK_LN && g.KK_LN.negaraAktif && g.KK_LN.negaraAktif(S) !== 'id') return '✈️ PO Bus Kalimantan Barat hanya beroperasi di Indonesia. Pulang ke Indonesia dulu sebelum melamar.';
    if (S.distrib && S.distrib.aktif) return 'Resign dulu dari pekerjaan Supir Distrik Gudang Garam sebelum melamar Supir Bus.';
    if (S.kerjaSupir && S.kerjaSupir.aktif) return 'Resign dulu dari Supir Ekspedisi sebelum melamar Supir Bus.';
    if (S.karier && S.karier.id) return 'Resign dulu dari pekerjaan kantoran sebelum melamar Supir Bus.';
    if (S.kapalExpress && S.kapalExpress.aktif) return 'Resign dulu dari Nahkoda Kapal Express sebelum melamar Supir Bus.';
    if (!kb.simB2) return 'Syarat wajib Supir Bus adalah SIM B2 Umum! Urus SIM B2 Umum dulu di menu ini (' + rp(nilai(S, BIAYA_SIM_B2, 10000), S) + ').';
    var po = cariPO(poId);
    kb.aktif = true;
    kb.poId = po.id;
    kb.sp = 0;
    kb.rating = Math.max(4.6, kb.rating || 4.75);
    kb.kernet = KERNET_NAMA[Math.floor(Math.random() * KERNET_NAMA.length)];
    kb.masukHari = S.hari || 0;
    kb.gajiBulanTerakhir = g.KK_KAL ? (g.KK_KAL.tgl(S.hari || 0).y * 12 + g.KK_KAL.tgl(S.hari || 0).m) : 0;
    var arm = armadaAktif(S);
    kb.bus = { bbm: arm.bbm, maksBbm: arm.bbm, kotor: 0, jenisKotor: '', cekHari: -1, km: 0 };
    kb.tripAktif = null;
    kb.fase = null;
    return { ok: true, teks: '🚌 Selamat! Kamu resmi diterima sebagai ' + pangkat(S).nama + ' di ' + po.nama + ' (' + po.tipe + '). Armada: ' + arm.nama + ', didampingi kernet ' + kb.kernet + '!' };
  }

  function resign(S) {
    var kb = siapkan(S);
    if (!kb.aktif) return 'Kamu tidak sedang bekerja sebagai Supir Bus.';
    if (kb.tripAktif || kb.fase) return 'Selesaikan dulu trayek bus yang sedang berjalan sebelum resign.';
    var nm = poAktif(S).nama;
    kb.aktif = false;
    kb.poId = null;
    return { ok: true, teks: '📄 Kamu resmi mengundurkan diri dari ' + nm + '. Riwayat jam terbang (' + kb.trip + ' trip) & SIM B2 Umum tetap tersimpan.' };
  }

  function mulaiPreTrip(S) {
    var kb = siapkan(S), po = poAktif(S);
    if (!kb.aktif || !po) return 'Belum terdaftar di PO Bus.';
    if (kb.fase || S.transit) return 'Selesaikan aktivitas saat ini dulu.';
    if (kb.bus.cekHari === S.hari) return 'Pre-Trip Inspection hari ini sudah selesai! Bus dinyatakan laik jalan.';
    kb.fase = { jenis: 'pretrip', total: 18, sisa: 18, mult: 2.5 };
    return { ok: true, teks: '🔧 Melakukan Pre-Trip Check di ' + po.pool.nama + ' (cek angin rem, ban, AC kabin, lampu & solar)... (±18 menit).' };
  }

  function mulaiCuciBus(S) {
    var kb = siapkan(S), po = poAktif(S);
    if (!kb.aktif || !po) return 'Belum terdaftar di PO Bus.';
    if (kb.fase || S.transit) return 'Selesaikan aktivitas saat ini dulu.';
    if ((kb.bus.kotor || 0) < 0.5) return 'Bus masih bersih mengkilap, siap angkut penumpang!';
    var dur = 45 + Math.floor(Math.random() * 35);
    kb.fase = { jenis: 'cuciBus', total: dur, sisa: dur, mult: 5 };
    return { ok: true, teks: '🚿 Mencuci bodi, kaca panoramik & kolong bus di ' + po.pool.nama + ' (±' + dur + ' menit, biaya ditanggung PO).' };
  }

  function isiSolarPool(S) {
    var kb = siapkan(S), po = poAktif(S), arm = armadaAktif(S);
    if (!kb.aktif || !po) return 'Belum terdaftar di PO Bus.';
    if (kb.fase || S.transit) return 'Selesaikan aktivitas saat ini dulu.';
    var kurang = Math.max(0, Math.round(arm.bbm - (kb.bus.bbm || 0)));
    if (kurang < 10) return 'Tangki solar bus masih penuh (' + Math.round(kb.bus.bbm) + '/' + arm.bbm + ' L).';
    kb.bus.bbm = arm.bbm;
    return { ok: true, teks: '⛽ Tangki solar bus diisi penuh +' + kurang + ' L di Pool ' + po.singkat + ' (kupon solar perusahaan).' };
  }

  function mulaiBoarding(S, ruteId, arahBalik) {
    var kb = siapkan(S), po = poAktif(S), arm = armadaAktif(S);
    if (!kb.aktif || !po) return 'Belum terdaftar di PO Bus.';
    if (kb.fase || S.transit) return 'Selesaikan aktivitas saat ini dulu.';
    if (po.kebijakan.wajibPreTrip && kb.bus.cekHari !== S.hari) {
      return '⚠️ Kebijakan ' + po.nama + ': WAJIB lakukan Pre-Trip Inspection di Pool dulu sebelum naik penumpang!';
    }
    if (po.id === 'khatulistiwa' && (kb.bus.kotor || 0) >= 6) {
      return '🚿 Kebijakan PO Khatulistiwa Pariwisata: Bus terlalu berlumpur (' + Math.round(kb.bus.kotor) + '/10)! Cuci bus dulu di Pool sebelum menjemput rombongan wisata.';
    }
    var rt = null;
    for (var i = 0; i < po.rute.length; i++) if (po.rute[i].id === ruteId) rt = po.rute[i];
    if (!rt) return 'Trayek tidak ditemukan.';
    var butuhSolar = Math.ceil(rt.km / arm.kml) + 8;
    if ((kb.bus.bbm || 0) < butuhSolar) {
      return '⛽ Solar bus tinggal ' + Math.round(kb.bus.bbm || 0) + ' L (butuh ±' + butuhSolar + ' L). Isi solar gratis dulu di Pool!';
    }
    var rasioIsi = 0.58 + Math.random() * 0.42;
    if (kb.rating >= 4.8) rasioIsi = Math.min(1, rasioIsi + 0.12);
    if ((kb.bus.kotor || 0) >= 5) rasioIsi = Math.max(0.35, rasioIsi - 0.18);
    var pnp = Math.max(8, Math.round(arm.kursi * rasioIsi));
    kb.tripAktif = {
      ruteId: rt.id,
      nama: rt.nama,
      tujuan: arahBalik ? po.pool.nama : rt.tujuan,
      kab: arahBalik ? po.pool.kab : rt.kab,
      km: rt.km,
      menit: rt.menit,
      medan: rt.medan,
      tiket: rt.tiket || 0,
      borongan: rt.borongan || 0,
      restArea: !!rt.restArea,
      rmNama: rt.rmNama || 'RM Trans Kalimantan',
      sudahRest: false,
      penumpang: pnp,
      kursi: arm.kursi,
      arahBalik: !!arahBalik,
      status: 'boarding',
      berangkatJam: S.menit || 480
    };
    kb.fase = { jenis: 'boarding', total: 20, sisa: 20, mult: 2.5 };
    return { ok: true, teks: '🎫 Boarding ' + pnp + '/' + arm.kursi + ' penumpang & muat koper bagasi untuk trayek ' + rt.nama + ' (' + kb.kernet + ' cek tiket)...' };
  }

  function berangkatTrayek(S) {
    var kb = siapkan(S), po = poAktif(S), tr = kb.tripAktif;
    if (!kb.aktif || !po || !tr) return 'Belum ada trayek aktif.';
    if (tr.status === 'boarding') return 'Tunggu boarding penumpang selesai dulu.';
    var isLeg1 = tr.restArea && !tr.sudahRest;
    var kmJalan = isLeg1 ? Math.round(tr.km * 0.55) : (tr.restArea ? Math.round(tr.km * 0.45) : tr.km);
    var mntJalan = isLeg1 ? Math.round(tr.menit * 0.55) : (tr.restArea ? Math.round(tr.menit * 0.45) : tr.menit);
    tr.status = isLeg1 ? 'ke_rm' : 'ke_tujuan';
    return {
      ok: true,
      rencana: {
        km: kmJalan,
        menit: mntJalan,
        medan: tr.medan,
        tujuanNama: isLeg1 ? ('Rest Area ' + tr.rmNama) : tr.tujuan,
        unitId: po.unitId,
        isRestLeg: isLeg1
      },
      teks: isLeg1
        ? ('🚌 Berangkat ' + tr.nama + ' (' + tr.penumpang + ' penumpang) — etape 1 menuju ' + tr.rmNama + ' (' + kmJalan + ' km).')
        : ('🚌 Melanjutkan perjalanan menuju ' + tr.tujuan + ' (' + kmJalan + ' km, ' + tr.penumpang + ' penumpang).')
    };
  }

  function tibaTransitBus(S, rc) {
    var kb = siapkan(S), po = poAktif(S), arm = armadaAktif(S), tr = kb.tripAktif;
    if (!kb.aktif || !po || !tr) return 'Perjalanan bus selesai.';
    var kmD = (rc && rc.km) || tr.km;
    var solarPakai = Math.round((kmD / arm.kml) * 10) / 10;
    kb.bus.bbm = Math.max(0, Math.round(((kb.bus.bbm || arm.bbm) - solarPakai) * 10) / 10);
    kb.bus.km = Math.round(((kb.bus.km || 0) + kmD) * 10) / 10;
    if (S.diri) {
      S.diri.stamina = Math.max(0, (S.diri.stamina || 0) - Math.round(kmD / 24));
      S.diri.kenyang = Math.max(0, (S.diri.kenyang || 0) - Math.round(kmD / 36));
      S.diri.minum = Math.max(0, (S.diri.minum || 0) - Math.round(kmD / 34));
    }
    if (rc && rc.isRestLeg) {
      tr.status = 'di_rm';
      return '🍽️ Bus tiba di ' + tr.rmNama + '! Istirahatkan penumpang 30 menit — supir & kernet dapat makan/minum gratis dari Rumah Makan!';
    }
    /* Tiba di Terminal Tujuan! Hitung Premi, Komisi Tiket / Borongan, Bonus On-Time, Tips & Rating */
    var kbJ = po.kebijakan;
    var pnk = pangkat(S);
    var premi = tr.borongan > 0
      ? Math.round(nilai(S, tr.borongan, 5000) * pnk.mult)
      : Math.round(nilai(S, kbJ.premiPerTrip, 5000) * pnk.mult);
    var komisi = (kbJ.komisiTiketPct > 0 && tr.tiket > 0) ? nilai(S, Math.round(tr.penumpang * tr.tiket * kbJ.komisiTiketPct), 5000) : 0;
    var uangMakan = nilai(S, kbJ.uangMakanTrip, 5000);
    var bonusOnTime = (kbJ.bonusOnTime > 0 && Math.random() < 0.78) ? nilai(S, kbJ.bonusOnTime, 5000) : 0;
    var bersihBonus = (kb.bus.kotor || 0) < 4 ? 1.15 : 0.72;
    var tips = nilai(S, Math.round((25000 + Math.random() * 55000) * kbJ.tipsMult * bersihBonus), 5000);
    var totalTerima = premi + komisi + uangMakan + bonusOnTime + tips;
    if (g.KK_UANG && g.KK_UANG.tambahDompet) g.KK_UANG.tambahDompet(S, totalTerima, 'Upah Supir Bus ' + po.singkat + ' (' + tr.nama + ')');
    else if (S.uang) S.uang.dompet = (S.uang.dompet || 0) + totalTerima;
    kb.trip = (kb.trip || 0) + 1;
    kb.tripBulan = (kb.tripBulan || 0) + 1;
    kb.pendapatanBulan = (kb.pendapatanBulan || 0) + totalTerima;
    var dRate = (kb.bus.kotor || 0) >= 7 ? -0.06 : (bonusOnTime > 0 ? 0.04 : 0.02);
    kb.rating = Math.max(3.2, Math.min(5.0, Math.round(((kb.rating || 4.75) + dRate) * 100) / 100));
    kb.riwayat.unshift({ hari: S.hari || 0, po: po.singkat, rute: tr.nama, pnp: tr.penumpang, total: totalTerima, km: tr.km });
    if (kb.riwayat.length > 15) kb.riwayat.length = 15;
    var rNm = tr.nama, tNm = tr.tujuan, pCnt = tr.penumpang;
    kb.tripAktif = null;
    return '🏁 Tiba di ' + tNm + '! ' + pCnt + ' penumpang turun dengan selamat. Terima ' + rp(totalTerima, S) + ' (Premi/Borongan ' + rp(premi, S) + (komisi ? ', Komisi tiket ' + rp(komisi, S) : '') + (bonusOnTime ? ', Bonus On-Time ' + rp(bonusOnTime, S) : '') + ', Uang makan ' + rp(uangMakan, S) + ', Tips ' + rp(tips, S) + '). Rating ★' + kb.rating.toFixed(2) + '!';
  }

  function mulaiIstirahatRm(S) {
    var kb = siapkan(S), tr = kb.tripAktif;
    if (!kb.aktif || !tr || tr.status !== 'di_rm') return 'Tidak sedang berada di Rest Area / Rumah Makan.';
    if (kb.fase || S.transit) return 'Tunggu aktivitas saat ini selesai dulu.';
    kb.fase = { jenis: 'restRm', total: 30, sisa: 30, mult: 3 };
    return { ok: true, teks: '🍲 Istirahat 30 menit di ' + tr.rmNama + ' — supir & ' + kb.kernet + ' menikmati servis makan gratis RM!' };
  }

  function selesaiFase(S) {
    var kb = siapkan(S), f = kb.fase, po = poAktif(S);
    kb.fase = null;
    if (!f) return '';
    if (f.jenis === 'pretrip') {
      kb.bus.cekHari = S.hari || 0;
      return '✅ Pre-Trip Inspection lolos! Rem angin, AC, ban & lampu aman — armada siap boarding penumpang.';
    }
    if (f.jenis === 'cuciBus') {
      kb.bus.kotor = 0;
      kb.bus.jenisKotor = '';
      kb.bus.lunturHujan = 0;
      return '✨ Bus selesai dicuci kinclong di Pool! Penumpang makin nyaman & rating tetap tinggi.';
    }
    if (f.jenis === 'boarding') {
      if (kb.tripAktif) kb.tripAktif.status = 'siap_jalan';
      return '🎫 Boarding selesai (' + (kb.tripAktif ? kb.tripAktif.penumpang : 0) + ' penumpang duduk rapi & bagasi terkunci). Ketuk Berangkat untuk langsung jalan!';
    }
    if (f.jenis === 'restRm') {
      if (kb.tripAktif) { kb.tripAktif.sudahRest = true; kb.tripAktif.status = 'siap_jalan'; }
      if (S.diri) {
        S.diri.kenyang = Math.min(100, (S.diri.kenyang || 60) + 42);
        S.diri.minum = Math.min(100, (S.diri.minum || 60) + 40);
        S.diri.stamina = Math.min(g.KK_STAMINA_MAKS ? g.KK_STAMINA_MAKS(S) : 100, (S.diri.stamina || 50) + 22);
      }
      return '🍽️ Istirahat di Rumah Makan selesai! Perut kenyang, stamina pulih +22%, semua penumpang naik bus kembali. Lanjutkan perjalanan!';
    }
    return '';
  }

  function cekGajian(S) {
    var kb = siapkan(S), po = poAktif(S);
    if (!kb.aktif || !po || !g.KK_KAL) return null;
    var tg = g.KK_KAL.tgl(S.hari || 0);
    var ym = tg.y * 12 + tg.m;
    if (tg.d >= 28 && kb.gajiBulanTerakhir < ym) {
      kb.gajiBulanTerakhir = ym;
      var gp = po.kebijakan.gajiPokok > 0 ? Math.round(nilai(S, po.kebijakan.gajiPokok, 10000) * pangkat(S).mult) : 0;
      var bonusTrip = kb.tripBulan >= 10 ? nilai(S, 350000, 10000) : 0;
      var tot = gp + bonusTrip;
      kb.tripBulan = 0; kb.pendapatanBulan = 0;
      if (tot > 0) {
        if (g.KK_UANG && g.KK_UANG.tambahBank) g.KK_UANG.tambahBank(S, tot, 'Gaji Bulanan Supir Bus ' + po.nama);
        else if (S.bank) S.bank.saldo = (S.bank.saldo || 0) + tot;
        return '🚌 Gajian ' + po.nama + ': ' + rp(tot, S) + ' masuk rekening bank (' + (gp ? ('Gaji pokok ' + rp(gp, S)) : '') + (bonusTrip ? (' + Bonus kerajinan ' + rp(bonusTrip, S)) : '') + ')!';
      }
    }
    return null;
  }

  function adegan(S) {
    if (!aktif(S) || S.transit || !S.diri || S.diri.posisi === 'kos') return null;
    var kb = siapkan(S), po = poAktif(S), f = kb.fase, tr = kb.tripAktif;
    if (!f && !tr) return null;
    var an = f ? { jenis: f.jenis, u: Math.max(0, Math.min(1, 1 - f.sisa / f.total)) } : null;
    var ktr = (kb.bus && kb.bus.kotor) || 0;
    if (f && f.jenis === 'cuciBus' && an) ktr = Math.max(0, ktr * (1 - an.u));
    return {
      bus: true,
      mode: f && f.jenis === 'cuciBus' ? 'cuci' : (tr && tr.status === 'di_rm') ? 'rm' : 'terminal',
      unitId: po.unitId,
      kotor: ktr,
      jenisKotor: (kb.bus && kb.bus.jenisKotor) || '',
      nama: (tr && tr.status === 'di_rm') ? tr.rmNama : (tr ? tr.nama : po.pool.nama),
      sub: f ? (f.jenis === 'pretrip' ? 'Pre-Trip Check rem, ban & AC bus...' : f.jenis === 'cuciBus' ? 'Steam cuci bodi & kolong bus di Pool...' : f.jenis === 'boarding' ? 'Penumpang naik & bagasi dimuat...' : 'Istirahat makan gratis di Rumah Makan...')
        : (tr && tr.status === 'di_rm' ? 'Bus parkir di Rest Area RM. Ketuk Istirahat RM dulu!' : 'Bus siap berangkat dari Terminal!'),
      kru: [kb.kernet + ' (Kernet)'],
      anim: an
    };
  }

  function gantiHari(S) {
    var pesan = cekGajian(S);
    return pesan ? [pesan] : [];
  }

  g.KK_KERJA_BUS = {
    PERUSAHAAN: PERUSAHAAN, PANGKAT: PANGKAT, BIAYA_SIM_B2: BIAYA_SIM_B2,
    siapkan: siapkan, aktif: aktif, poAktif: poAktif, cariPO: cariPO, pangkat: pangkat, armadaAktif: armadaAktif,
    buatSimB2: buatSimB2, lamar: lamar, resign: resign,
    mulaiPreTrip: mulaiPreTrip, mulaiCuciBus: mulaiCuciBus, isiSolarPool: isiSolarPool,
    mulaiBoarding: mulaiBoarding, berangkatTrayek: berangkatTrayek, tibaTransitBus: tibaTransitBus,
    mulaiIstirahatRm: mulaiIstirahatRm, selesaiFase: selesaiFase, cekGajian: cekGajian, gantiHari: gantiHari, adegan: adegan,
    fase: function (S) { return S && S.kerjaBus && S.kerjaBus.fase ? S.kerjaBus.fase : null; },
    nilai: nilai
  };
})(window);
