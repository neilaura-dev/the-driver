/* kerja_kapal.js — Tahap 2 (P284): Karir Nahkoda Kapal Express Aluminium (224 Kursi: Ekonomi 120, VIP 64, VVIP 40),
   Jadwal Berselang-Seling Hari (Ketapang ↔ Pontianak 5,5 jam), Cek Syahbandar (SIB) & BMKG, serta Canvas Denah 224 Kursi Real-Time. */
(function (g) {
  'use strict';

  var SPEK_KAPAL = {
    seri: 2,
    nama: 'KM. Express Poly Nusantara 02',
    material: 'Marine-Grade Aluminium Alloy',
    panjangM: 36.5,
    lebarM: 7.4,
    solarMaks: 2400,
    mesinSungai: { jumlah: 1, maksKmh: 15, nama: 'Mesin Tunggal Sungai (0–15 km/j)' },
    mesinUtama: { jumlah: 4, v2Kmh: 55, v3Kmh: 70, v4Kmh: 85, nama: '4× Marine Diesel HSD Upgrade V2' },
    kelas: {
      ekonomi: { nama: 'Ekonomi (Dek Bawah Belakang)', baris: 15, kiri: 4, kanan: 4, total: 120, warnaIsi: '#0284c7', hargaTiket: 260000 },
      vip:     { nama: 'VIP (Dek Bawah Depan)',        baris: 8,  kiri: 4, kanan: 4, total: 64,  warnaIsi: '#0f766e', hargaTiket: 340000 },
      vvip:    { nama: 'VVIP (Dek Atas Depan)',        baris: 5,  kiri: 4, kanan: 4, total: 40,  warnaIsi: '#d97706', hargaTiket: 450000 }
    },
    totalKursi: 224 /* 120 + 64 + 40 */
  };

  /* P315: Seri Baru 2× Kapasitas (448 Kursi, Tangki 10.000 L + Refuel Transit, Anti-Overheat 2-3 Mesin 45-55 km/j) */
  var SPEK_KAPAL_SERI3 = {
    seri: 3,
    nama: 'KM. Express Poly Nusantara 3',
    material: 'Marine-Grade Aluminium Alloy · Seri Samudra (2× Kapasitas)',
    panjangM: 54.0,
    lebarM: 11.2,
    solarMaks: 10000,
    mesinSungai: { jumlah: 1, maksKmh: 15, nama: 'Mesin Tunggal Sungai (0–15 km/j)' },
    mesinUtama: { jumlah: 4, v2Kmh: 45, v3Kmh: 55, v4Kmh: 65, nama: '4× Heavy Marine Diesel HSD Seri 3 (2–3 Mesin Anti-Overheat)' },
    kelas: {
      ekonomi: { nama: 'Ekonomi (Dek Bawah Belakang)', baris: 30, kiri: 4, kanan: 4, total: 240, warnaIsi: '#0284c7', hargaTiket: 450000 },
      vip:     { nama: 'VIP (Dek Bawah Depan)',        baris: 16, kiri: 4, kanan: 4, total: 128, warnaIsi: '#0f766e', hargaTiket: 620000 },
      vvip:    { nama: 'VVIP (Dek Atas Depan)',        baris: 10, kiri: 4, kanan: 4, total: 80,  warnaIsi: '#d97706', hargaTiket: 850000 }
    },
    totalKursi: 448 /* 240 + 128 + 80 = tepat 2× Seri 02 */
  };

  function spekAktif(S) {
    var rid = S && S.kapalExpress && S.kapalExpress.ruteId;
    var rt = rid && g.KK_MARITIM && g.KK_MARITIM.RUTE_LAUT && g.KK_MARITIM.RUTE_LAUT[rid];
    return (rid === 'pontianak_bali_transit' || (rt && rt.kapalSeri === 3)) ? SPEK_KAPAL_SERI3 : SPEK_KAPAL;
  }

  var KRU_DEFAULT = [
    { id: 'kru_mualim1',  nama: 'Hendra Wijaya',   gender: 'cowok', jabatan: 'Mualim I (Chief Officer)',   tglLahir: '1989-04-12', hubungan: 50, hb: 35, pernahHb: 0, tampilan: { kulit: '#d9a47b', rambut: '#1e1b18', baju: '#1e3a8a' } },
    { id: 'kru_kkm',      nama: 'Rudi Hartono',    gender: 'cowok', jabatan: 'KKM (Kepala Kamar Mesin)',   tglLahir: '1986-09-21', hubungan: 48, hb: 30, pernahHb: 0, tampilan: { kulit: '#c88d65', rambut: '#18181b', baju: '#334155' } },
    { id: 'kru_purser',   nama: 'Nadia Kusuma',    gender: 'cewek', jabatan: 'Purser / Administrasi',      tglLahir: '1995-03-18', hubungan: 52, hb: 45, pernahHb: 0, tampilan: { kulit: '#e6b89c', rambut: '#271c19', baju: '#0284c7' } },
    { id: 'kru_steward1', nama: 'Bella Oktaviani', gender: 'cewek', jabatan: 'Pramugari Kabin VVIP',       tglLahir: '1997-08-05', hubungan: 55, hb: 50, pernahHb: 0, tampilan: { kulit: '#f1c7a6', rambut: '#3b2416', baju: '#0f766e' } },
    { id: 'kru_steward2', nama: 'Sinta Wulandari', gender: 'cewek', jabatan: 'Pramugari Kabin VIP',        tglLahir: '1996-11-14', hubungan: 50, hb: 45, pernahHb: 0, tampilan: { kulit: '#e3b28e', rambut: '#1f1612', baju: '#be185d' } },
    { id: 'kru_abk',      nama: 'Fajar Pratama',   gender: 'cowok', jabatan: 'Juru Mudi / ABK Dek',        tglLahir: '1994-06-27', hubungan: 48, hb: 35, pernahHb: 0, tampilan: { kulit: '#c68a62', rambut: '#1c1917', baju: '#0369a1' } }
  ];

  function _siapkanKru(K) {
    if (!Array.isArray(K.kru) || !K.kru.length) {
      K.kru = KRU_DEFAULT.map(function (c) {
        return Object.assign({}, c, { riwayatHb: { total: 0, daftar: [] } });
      });
    }
    return K.kru;
  }

  function daftarKru(S) {
    var K = siapkan(S);
    return _siapkanKru(K);
  }

  function kruPartner(S, kruId) {
    var list = daftarKru(S);
    for (var i = 0; i < list.length; i++) if (list[i].id === kruId) return list[i];
    return null;
  }

  function ngobrolKru(S, kruId) {
    var K = siapkan(S);
    if (!K.aktif) return 'Lamar jadi Nahkoda dulu.';
    var kr = kruPartner(S, kruId);
    if (!kr) return 'Kru kapal tidak ditemukan.';
    kr.hubungan = Math.min(100, (kr.hubungan || 45) + 8);
    kr.hb = Math.min(100, (kr.hb || 40) + 6);
    return { ok: true, menit: 15, teks: '💬 Ngobrol santai dengan ' + kr.nama + ' (' + kr.jabatan + '). Hubungan +8% (' + Math.round(kr.hubungan) + '%).' };
  }

  /* P316: Cek apakah pasangan sah sedang ikut bersama pemain di lokasi kapal/rumah dinas */
  function pasanganSahIkutDiKapal(S) {
    if (!S || !Array.isArray(S.keluarga)) return false;
    var D = g.KK_DIRI;
    var stT = statusTinggal(S);
    if (!stT) return false;
    return S.keluarga.some(function (kl) {
      if (!kl || !(D && D.adalahPasangan && D.adalahPasangan(kl))) return false;
      if (kl.ikutKapal) return true;
      if (kl.ldr && kl.ldr.aktif) return kl.ldr.kotaId === stT.kabId;
      return S.kota === stT.kabId;
    });
  }

  /* P332: Unlimited multi-person Simpanan (kompatibel penuh dengan simpanan tunggal lama K.simpanan) */
  function daftarSimpanan(S) {
    var K = siapkan(S);
    if (!Array.isArray(K.simpananList)) {
      K.simpananList = K.simpanan ? [K.simpanan] : [];
    } else if (K.simpanan && !K.simpananList.some(function (x) { return x && x.id === K.simpanan.id; })) {
      K.simpananList.unshift(K.simpanan);
    }
    K.simpananList = K.simpananList.filter(function (x) { return !!(x && x.id); });
    K.simpanan = K.simpananList[0] || null;
    return K.simpananList;
  }
  function cariSimpanan(S, targetId) {
    var list = daftarSimpanan(S);
    if (!targetId || targetId === '1') return list[0] || null;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === targetId || list[i].kode === targetId) return list[i];
    }
    return null;
  }

  /* P316 + P332: Simpanan di Kapal / Rumah Dinas / Kota Singgah (tanpa batasan jumlah orang!) */
  function jadikanSimpanan(S, kode) {
    var K = siapkan(S);
    var gPem = (S.profil && S.profil.gender) || 'cowok';
    var src = null, tipe = '', asalKota = '';
    var kd = String(kode || '');
    if (kd.indexOf('krukapal:') === 0) {
      if (!K.aktif) return 'Lamar jadi Nahkoda dulu untuk menjadikan kru kapal sebagai simpanan.';
      src = kruPartner(S, kd.slice(9));
      tipe = 'krukapal';
      asalKota = 'Kru Kapal';
    } else if (kd.indexOf('teman:') === 0 && g.KK_TEMAN && g.KK_TEMAN.cari) {
      src = g.KK_TEMAN.cari(S, kd.slice(6));
      tipe = 'teman';
      asalKota = (src && (src.kotaNama || src.kabId)) || 'Kota Singgah';
    }
    if (!src) return 'Karakter tidak ditemukan.';
    if (src.gender === gPem) return 'Simpanan hanya bisa dari lawan jenis.';
    if ((src.hubungan || 0) < 55 && (src.pernahHb || 0) < 1) {
      return 'Dekati ' + src.nama + ' dulu (Hubungan minimal 55% atau sudah pernah HB) sebelum mengajaknya jadi simpanan.';
    }
    var sudahMenikah = !!(src.menikah || src.menikahDenganId);
    var sedangBerlayar = !!(K.aktif && K.trip);
    var stSekarang = statusTinggal(S);
    var diKotaSrc = !!(stSekarang && (!src.kabId || src.kabId === stSekarang.kabId));
    var bisaIkutSekarang = !!(K.aktif && !sedangBerlayar && !sudahMenikah && diKotaSrc);
    src.ikutKapal = (tipe === 'krukapal') ? !sudahMenikah : bisaIkutSekarang;
    src.simpanan = true;
    if (Array.isArray(S.keluarga)) {
      S.keluarga.forEach(function (kl) {
        if (kl && (kl.temanId === src.id || (kl.nama && src.nama && kl.nama.toLowerCase() === src.nama.toLowerCase() && kl.gender === src.gender))) {
          kl.simpanan = true;
          kl.ikutKapal = src.ikutKapal;
        }
      });
    }
    var tNowSmp = (g.KK_KAL && g.KK_KAL.tgl) ? g.KK_KAL.tgl(S.hari || 18500) : { y: 2020, m: 1, d: 1 };
    var listSmp = daftarSimpanan(S);
    var eksSmp = listSmp.filter(function (x) { return x.id === src.id && x.tipe === tipe; })[0];
    if (!eksSmp) {
      eksSmp = {
        kode: kd,
        tipe: tipe,
        id: src.id,
        nama: src.nama,
        gender: src.gender,
        jabatan: src.jabatan || 'Simpanan Pribadi',
        asalKota: asalKota,
        tglLahir: src.tglLahir || '1996-05-10',
        tampilan: src.tampilan || null,
        biayaHidupBln: 2500000,
        biayaTerbayarBln: 0,
        tunggakanBln: 0,
        menikahSimpanan: sudahMenikah,
        sejakHari: S.hari || 18500,
        sejakBln: tNowSmp.y * 12 + tNowSmp.m
      };
      listSmp.push(eksSmp);
    } else {
      eksSmp.menikahSimpanan = sudahMenikah;
      eksSmp.asalKota = asalKota;
      eksSmp.tampilan = src.tampilan || eksSmp.tampilan;
    }
    K.simpanan = listSmp[0] || null;
    var pasIkut = pasanganSahIkutDiKapal(S);
    var mkhSmp = sudahMenikah;
    return {
      ok: true,
      teks: '💋 ' + src.nama + ' resmi menjadi simpananmu (total ' + listSmp.length + ' simpanan · status tetap ' + (mkhSmp ? 'menikah dengan pasangannya' : src.pacarId ? 'pacaran' : 'lajang') + ', biaya hidup Rp2.500.000/bulan).' + (mkhSmp ? ' Karena sudah menikah, dia tidak bisa dibawa berlayar ikut kapal dan tetap tinggal di kotanya.' : sedangBerlayar ? ' Karena kapal sedang berlayar di laut, dia tidak langsung teleport ke kapal dan baru bisa ditemui saat kapal sandar di kotanya.' : !diKotaSrc && tipe === 'teman' ? ' Dia tetap di kotanya (' + asalKota + ') dan baru bisa naik saat kapal sandar di sana.' : pasIkut ? ' Karena kamu sedang membawa pasangan sah, ' + src.nama + ' mengerti dan tidak ikut naik kapal dulu.' : ' Dia kini ada bersamamu di ' + (stSekarang ? stSekarang.nama : 'kotanya') + '!')
    };
  }

  function lepasSimpanan(S, targetId) {
    var K = siapkan(S);
    var list = daftarSimpanan(S);
    var sp = cariSimpanan(S, targetId);
    if (!sp) return 'Kamu tidak memiliki simpanan aktif.';
    var nm = sp.nama, spId = sp.id;
    K.simpananList = list.filter(function (x) { return !(x.id === spId && x.tipe === sp.tipe); });
    K.simpanan = K.simpananList[0] || null;
    if (Array.isArray(S.teman)) {
      S.teman.forEach(function (t) { if (t && (t.id === spId || t.nama === nm)) { t.simpanan = false; t.ikutKapal = false; } });
    }
    if (Array.isArray(S.keluarga)) {
      S.keluarga.forEach(function (kl) { if (kl && (kl.temanId === spId || kl.nama === nm)) kl.simpanan = false; });
    }
    return { ok: true, teks: '👋 Hubungan simpanan dengan ' + nm + ' diakhiri baik-baik. Biaya hidup bulanan dihentikan.' };
  }

  /* P318 + P332: Bayar / kirim biaya hidup simpanan manual (per orang) + atur nominal bulanan */
  function bayarBiayaSimpanan(S, targetId) {
    var sp = cariSimpanan(S, targetId);
    if (!sp) return 'Kamu belum memiliki simpanan aktif.';
    var tNow = (g.KK_KAL && g.KK_KAL.tgl) ? g.KK_KAL.tgl(S.hari || 18500) : { y: 2020, m: 1, d: 1 };
    var blnIni = tNow.y * 12 + tNow.m;
    var tunggak = Math.max(0, sp.tunggakanBln || 0);
    if ((sp.biayaTerbayarBln || 0) >= blnIni && tunggak <= 0) {
      return '✅ Biaya hidup bulan ini untuk ' + sp.nama + ' sudah lunas.';
    }
    var bSmp = (sp.biayaHidupBln || 2500000) * Math.max(1, tunggak || 1);
    var sB = (S.bank && S.bank.saldo) || 0, sD = (S.uang && S.uang.dompet) || 0;
    var sumber = '';
    if (sB >= bSmp) {
      S.bank.saldo -= bSmp;
      sumber = 'rekening bank';
    } else if (sD >= bSmp) {
      S.uang.dompet -= bSmp;
      sumber = 'tunai dompet';
    } else {
      return '⚠️ Saldo tidak cukup! Butuh Rp' + bSmp.toLocaleString('id-ID') + ' untuk biaya hidup ' + sp.nama + '.';
    }
    sp.biayaTerbayarBln = blnIni;
    sp.tunggakanBln = 0;
    sp.terakhirBayarHari = S.hari || 18500;
    var src = sp.tipe === 'krukapal' ? kruPartner(S, sp.id) : (g.KK_TEMAN && g.KK_TEMAN.cari ? g.KK_TEMAN.cari(S, sp.id) : null);
    if (src) src.hubungan = Math.min(100, (src.hubungan || 65) + 6);
    if (S.diri) S.diri.mood = Math.min(100, (S.diri.mood || 60) + 4);
    return { ok: true, teks: '💋 Biaya hidup ' + sp.nama + ' sebesar Rp' + bSmp.toLocaleString('id-ID') + ' dibayar via ' + sumber + '. Hubungan makin mesra (+6%)!' };
  }

  function aturBiayaSimpanan(S, nominal, targetId) {
    var sp = cariSimpanan(S, targetId);
    if (!sp) return 'Kamu belum memiliki simpanan aktif.';
    var nom = Math.max(1000000, Math.min(15000000, Number(nominal) || 2500000));
    sp.biayaHidupBln = nom;
    return { ok: true, teks: '💸 Biaya hidup bulanan ' + sp.nama + ' diatur menjadi Rp' + nom.toLocaleString('id-ID') + '/bulan.' };
  }

  function simpananAktifDiRuanganList(S) {
    var K = S && S.kapalExpress;
    if (!K || !K.aktif) return [];
    var stT = statusTinggal(S);
    if (!stT) return [];
    if (pasanganSahIkutDiKapal(S)) return [];
    var list = daftarSimpanan(S);
    var out = [];
    list.forEach(function (sp) {
      var src = sp.tipe === 'krukapal' ? kruPartner(S, sp.id) : (g.KK_TEMAN && g.KK_TEMAN.cari ? g.KK_TEMAN.cari(S, sp.id) : null);
      if (src && sp.tipe === 'teman') {
        var kotaSrc = src.kabId || S.kota;
        if (src.menikah || src.menikahDenganId || sp.menikahSimpanan) {
          if (stT.mode === 'kabin_kapal' || (kotaSrc && stT.kabId !== kotaSrc)) return;
        } else if (!src.ikutKapal && kotaSrc && stT.kabId !== kotaSrc) {
          return;
        }
      }
      out.push({
        id: sp.id,
        kode: sp.kode,
        tipe: sp.tipe,
        nama: sp.nama,
        gender: sp.gender,
        jabatan: sp.jabatan,
        tglLahir: (src && src.tglLahir) || sp.tglLahir,
        tampilan: (src && src.tampilan) || sp.tampilan,
        hubungan: (src && src.hubungan) || 75,
        hb: (src && src.hb) || 60,
        pernahHb: (src && src.pernahHb) || 0,
        biayaHidupBln: sp.biayaHidupBln || 2500000,
        adalahSimpanan: true
      });
    });
    return out;
  }

  function simpananAktifDiRuangan(S, targetId) {
    var list = simpananAktifDiRuanganList(S);
    if (!list.length) return null;
    if (!targetId) return list[0];
    for (var i = 0; i < list.length; i++) if (list[i].id === targetId) return list[i];
    return list[0];
  }

  var PANGKAT = [
    { minTrip: 0,  nama: 'Nahkoda Junior',  multGaji: 1.0,  ket: 'Kontrak tahun ke-1 · Rute Ketapang ↔ Pontianak' },
    { minTrip: 25, nama: 'Nahkoda Madya',   multGaji: 1.15, ket: 'Pengalaman pesisir mantap · Bonus gaji +15%' },
    { minTrip: 40, nama: 'Kapten Senior',   multGaji: 1.30, ket: 'Buka rute Jakarta & Nusantara Bali Seri 3 · Bonus gaji +30%' },
    { minTrip: 140, nama: 'Master Mariner', multGaji: 1.50, ket: 'Kapten elit samudra · Bonus gaji +50%' }
  ];

  /* P286: Paket Kompensasi, Tunjangan, Cuti & Sampingan Nahkoda */
  var TUNJANGAN = {
    gajiTripDasar: 1000000,   /* P307: Rp1.000.000 per PP (Ketapang → Pontianak → Ketapang), naik 5–8% tiap pergantian tahun */
    uangMakanBln: 4500000,    /* Rp4.500.000 per bulan (cair tiap tgl 1) */
    uangTinggalThn: 15000000, /* Rp15.000.000 per tahun (cair awal kontrak & tiap 1 Jan) */
    klaimSehatThn: 12000000,  /* Plafon Rp12.000.000 per tahun (reset 1 Jan) */
    jhtBln: 650000,           /* Saldo JHT bertambah Rp650.000/bulan, cair saat resign */
    tarifTitipan: 30000,      /* P297: Rp30.000 per titipan dokumen/paket kilat (tunai) */
    cutiPerBulan: 2,          /* 2 hari/bulan, hangus di pergantian tahun (1 Jan) */
    bonusMisi: 1500000        /* Bonus Misi Medevac / VIP Charter */
  };

  function _tgl(hari) {
    if (g.KK_KAL && g.KK_KAL.tgl) return g.KK_KAL.tgl(hari || 18500);
    var d = new Date((hari || 18500) * 864e5);
    return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), dow: d.getUTCDay() };
  }

  function _masukBank(S, jml, ket) {
    var n = Math.round(jml || 0);
    if (!S || n <= 0) return;
    if (!S.bank) S.bank = { saldo: 0, mutasi: [] };
    S.bank.saldo = (S.bank.saldo || 0) + n;
    if (Array.isArray(S.bank.mutasi)) {
      S.bank.mutasi.unshift({ n: S.hari || 18500, ket: ket || 'Gaji Nahkoda Express', jml: n });
      if (S.bank.mutasi.length > 40) S.bank.mutasi.length = 40;
    }
  }

  function _masukDompet(S, jml) {
    var n = Math.round(jml || 0);
    if (!S || n <= 0) return;
    if (!S.uang) S.uang = { dompet: 0 };
    S.uang.dompet = (S.uang.dompet || 0) + n;
  }

  /* P297: kapal maintenance — belum ada keberangkatan sebelum 27 Jan 2020 */
  function masaMaintenance(S) {
    var mulai = (g.KK_KAL && g.KK_KAL.dn) ? g.KK_KAL.dn(2020, 1, 27) : 18288;
    return ((S && S.hari) || 18500) < mulai;
  }
  /* P300: aturan libur pelayaran — hari merah nasional libur, cuti bersama TIDAK dianggap libur;
     libur panjang hanya Idulfitri (H-1 s.d. H+5) & Tahun Baru (31 Des–1 Jan); Natal 24–26 Des; Iduladha 1 hari */
  function alasanLiburPelayaran(S) {
    var h = (S && S.hari) || 18500, K = S && S.kapalExpress;
    if (K && K.ruteId && K.ruteId !== 'sukabangun_senghi') return ''; /* trip panjang: hari libur digeser, tidak libur serentak */
    var t = _tgl(h), KAL = g.KK_KAL;
    if (t.m === 12 && t.d >= 24 && t.d <= 26) return 'Libur Natal';
    if ((t.m === 12 && t.d === 31) || (t.m === 1 && t.d === 1)) return 'Libur Tahun Baru';
    if (KAL && KAL.liburTahun) {
      var peta = KAL.liburTahun(t.y), n0 = null, nm;
      Object.keys(peta).forEach(function (k) {
        peta[k].forEach(function (x) { if (x.jenis === 'libur' && x.nama === 'Idulfitri' && (n0 === null || +k < n0)) n0 = +k; });
      });
      if (n0 !== null && h >= n0 - 1 && h <= n0 + 5) return 'Libur Panjang Idulfitri';
      var ent = peta[h] || [];
      for (var i = 0; i < ent.length; i++) if (ent[i].jenis === 'libur') { nm = ent[i].nama; break; }
      if (nm) return 'Libur Nasional · ' + nm;
    }
    return '';
  }
  /* P302: hari ke-n Idulfitri (hari pertama) pada tahun y */
  function _hariIdulfitri(y) {
    var KAL = g.KK_KAL, n0 = null;
    if (!KAL || !KAL.liburTahun) return null;
    var peta = KAL.liburTahun(y);
    Object.keys(peta).forEach(function (k) {
      peta[k].forEach(function (x) { if (x.jenis === 'libur' && x.nama === 'Idulfitri' && (n0 === null || +k < n0)) n0 = +k; });
    });
    return n0;
  }
  /* P309: atur jadwal bebas rute yang sedang dipegang: opsi = {hari:[0..6], out:menit, balik:menit} */
  function aturJadwal(S, opsi) {
    var K = S && S.kapalExpress;
    if (!K || !K.aktif) return 'Lamar jadi Nahkoda dulu.';
    if (K.trip) return 'Tidak bisa ubah jadwal saat sedang berlayar.';
    if (K.standby) return 'Tidak bisa ubah jadwal saat boarding sudah dibuka. Selesaikan dulu pelayaran hari ini.';
    var id = K.ruteId || 'sukabangun_senghi';
    var M = g.KK_MARITIM, rt = M && M.RUTE_LAUT && M.RUTE_LAUT[id];
    var cur = jadwalRute(K, rt);
    var hari = (opsi && opsi.hari) ? opsi.hari.map(Number).filter(function (d, ix, a) { return d >= 0 && d <= 6 && a.indexOf(d) === ix; }).sort() : cur.hari;
    if (!hari.length) return 'Pilih minimal satu hari berlayar.';
    var o = (opsi && opsi.out != null) ? Math.round(opsi.out) : cur.out;
    var b = (opsi && opsi.balik != null) ? Math.round(opsi.balik) : cur.balik;
    if (!(o >= 0 && o <= 1439) || !(b >= 0 && b <= 1439)) return 'Jam harus antara 00.00 – 23.59.';
    if (!K.jadwalRute) K.jadwalRute = {};
    K.jadwalRute[id] = { hari: hari, out: o, balik: b };
    var NM = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
    function f(m) { return ('0' + Math.floor(m / 60)).slice(-2) + '.' + ('0' + (m % 60)).slice(-2); }
    var asalN = rt ? (M.PELABUHAN[rt.asal].kota) : 'Ketapang', tujN = rt ? (M.PELABUHAN[rt.tujuan].kota) : 'Pontianak';
    return { ok: true, teks: '🕒 Jadwal tersimpan: ' + hari.map(function (d) { return NM[d]; }).join('·') + ' — ' + f(o) + ' ' + asalN + ' → ' + tujN + ', ' + f(b) + ' ' + tujN + ' → ' + asalN + '. Boarding dibuka 90 menit sebelumnya.' };
  }
  function ketLibur(S) { var d = _tgl((S && S.hari) || 18500).dow; return alasanLiburPelayaran(S) || ((d === 0 || d === 6) ? 'Sabtu/Minggu' : 'Di luar hari jadwal'); }
  /* P321 + P666: Jadwal resmi per rute, tetap menghormati jadwal kustom dari aturJadwal bila ada */
  function jadwalRute(K, rt) {
    var id = (K && K.ruteId) || 'sukabangun_senghi';
    if (K && K.jadwalRute && K.jadwalRute[id] && Array.isArray(K.jadwalRute[id].hari) && K.jadwalRute[id].hari.length) {
      return K.jadwalRute[id];
    }
    var r1 = (id === 'sukabangun_senghi');
    return r1
      ? { hari: [1, 2, 3, 4, 5], out: 480, balik: 960 }
      : { hari: [1, 2, 3, 4, 5], out: (rt && rt.jadwalJam) || 420, balik: (rt && rt.jadwalJam) || 420 };
  }
  function isHariMinggu(S) {
    var h = (S && S.hari) || 18500;
    if (masaMaintenance(S)) return true;
    var dw = _tgl(h).dow, K = S && S.kapalExpress, M = g.KK_MARITIM;
    var rt = K && M && M.RUTE_LAUT && M.RUTE_LAUT[K.ruteId || 'sukabangun_senghi'];
    /* P321: Jika sedang di pelabuhan transit tengah koridor (Jakarta/Surabaya/Makassar), tetap boleh lanjutkan pelayaran walau kena akhir pekan! */
    if (rt && rt.etape && rt.etape.length && K && (K.etapeIdx || 0) > 0) return false;
    var J = jadwalRute(K, rt);
    if (J.hari.indexOf(dw) < 0) return true;
    return !!alasanLiburPelayaran(S);
  }


  function pangkatDariTrip(nTrip) {
    var cur = PANGKAT[0];
    for (var i = 0; i < PANGKAT.length; i++) {
      if ((nTrip || 0) >= PANGKAT[i].minTrip) cur = PANGKAT[i];
    }
    return cur;
  }

  function siapkan(S) {
    if (!S) return null;
    var tNow = _tgl(S.hari || 18500);
    /* P296: migrasi sekali — save yang tersangkut di mess Pontianak dikembalikan ke rumah Ketapang */
    if (S.kapalExpress && S.kapalExpress.aktif && !S.kapalExpress.migP296) {
      S.kapalExpress.migP296 = true;
      if (!S.kapalExpress.trip) { S.kapalExpress.pelabuhanDi = 'sukabangun'; S.kapalExpress.standby = null; }
    }
    /* P310: pemain yang terjebak di mess pelabuhan lain dipulangkan ke rumah di Ketapang (rute kembali ke Ketapang–Pontianak) */
    if (S.kapalExpress && S.kapalExpress.aktif && !S.kapalExpress.migP310) {
      S.kapalExpress.migP310 = true;
      if (!S.kapalExpress.trip && S.kapalExpress.ruteId === 'senghi_tgpriok') {
        S.kapalExpress.ruteId = 'sukabangun_senghi'; S.kapalExpress.pelabuhanDi = 'sukabangun'; S.kapalExpress.standby = null;
        S.kapalExpress.migP309 = true;
      }
    }
    /* P309: save yang kapalnya tertarik pulang ke Pontianak saat rute Priok — kembalikan ke Tanjung Priok (posisi terakhir pelayaran) */
    if (S.kapalExpress && S.kapalExpress.ruteId === 'senghi_tgpriok' && !S.kapalExpress.migP309) {
      S.kapalExpress.migP309 = true;
      if (!S.kapalExpress.trip && S.kapalExpress.pelabuhanDi !== 'tgpriok' && (S.kapalExpress.totalTrip || 0) > 0 && S.kapalExpress.pelabuhanDi === 'sukabangun') S.kapalExpress.pelabuhanDi = 'tgpriok';
    }
    /* P297: standby/boarding yang sudah terlanjur dibuka sebelum 27 Jan dibatalkan (kapal maintenance) */
    if (S.kapalExpress && !S.kapalExpress.trip && S.kapalExpress.standby && masaMaintenance(S)) S.kapalExpress.standby = null;
    if (!S.kapalExpress) {
      S.kapalExpress = {
        aktif: false,
        ruteId: 'sukabangun_senghi',
        pelabuhanDi: 'sukabangun',
        hariMulai: S.hari || 18500,
        totalTrip: 0,
        totalGaji: 0,
        rating: 4.8,
        reputasiLaut: 80,
        hariTripTerakhir: -1,
        cutiSaldo: 2,
        cutiTahun: tNow.y,
        hariCuti: -1,
        klaimSehatSisa: TUNJANGAN.klaimSehatThn,
        klaimSehatTahun: tNow.y,
        uangTinggalTahun: 0,
        jhtSaldo: 0,
        bpjsKelas1: true,
        asuransiJiwa: true,
        totalTitipan: 0,
        arahTransit: 'pergi',
        etapeIdx: 0,
        migP296: true,
        migP309: true,
        migP310: true,
        standby: null,
        trip: null
      };
    } else {
      var K = S.kapalExpress;
      if (typeof K.cutiSaldo !== 'number') K.cutiSaldo = 2;
      if (K.aktif && !K.trip && K.ruteId === 'pontianak_bali_transit' && g.KK_MARITIM && g.KK_MARITIM.RUTE_LAUT && g.KK_MARITIM.RUTE_LAUT.pontianak_bali_transit) {
        var rtSync = g.KK_MARITIM.RUTE_LAUT.pontianak_bali_transit;
        var urSync = (K.arahTransit === 'balik') ? rtSync.transitPelabuhan.slice().reverse() : rtSync.transitPelabuhan.slice();
        var idxSync = urSync.indexOf(K.pelabuhanDi);
        if (idxSync >= 0 && idxSync < rtSync.etape.length && idxSync !== K.etapeIdx) {
          K.etapeIdx = idxSync;
        }
      }
      if (typeof K.cutiTahun !== 'number') K.cutiTahun = tNow.y;
      if (typeof K.hariCuti !== 'number') K.hariCuti = -1;
      if (typeof K.klaimSehatSisa !== 'number') K.klaimSehatSisa = TUNJANGAN.klaimSehatThn;
      if (typeof K.klaimSehatTahun !== 'number') K.klaimSehatTahun = tNow.y;
      if (typeof K.uangTinggalTahun !== 'number') K.uangTinggalTahun = 0;
      if (typeof K.jhtSaldo !== 'number') K.jhtSaldo = 0;
      if (typeof K.bpjsKelas1 !== 'boolean') K.bpjsKelas1 = true;
      if (typeof K.asuransiJiwa !== 'boolean') K.asuransiJiwa = true;
      if (typeof K.totalTitipan !== 'number') K.totalTitipan = 0;
      if (K.arahTransit !== 'pergi' && K.arahTransit !== 'balik') K.arahTransit = 'pergi';
      if (typeof K.etapeIdx !== 'number' || K.etapeIdx < 0) K.etapeIdx = 0;
    }
    _siapkanKru(S.kapalExpress);
    return S.kapalExpress;
  }

  function aktif(S) { return !!(S && S.kapalExpress && S.kapalExpress.aktif); }

  function lamarNahkoda(S) {
    var K = siapkan(S);
    if (K.aktif) return 'Kamu sudah bekerja sebagai Nahkoda ' + SPEK_KAPAL.nama + '.';
    if (g.KK_LN && g.KK_LN.negaraAktif && g.KK_LN.negaraAktif(S) !== 'id') return '✈️ Kamu sedang di luar negeri. Pulang ke Indonesia (Kalimantan Barat) dulu untuk melamar Nahkoda Kapal Express.';
    if (S.karier && S.karier.id) return 'Resign dulu dari pekerjaan kantoran sebelum melamar Nahkoda Kapal Express.';
    if (S.distrib && S.distrib.aktif) return 'Resign dulu dari Supir Distrik Distributor sebelum melamar Nahkoda Kapal Express.';
    if (S.kerjaBus && S.kerjaBus.aktif) return 'Resign dulu dari Supir Bus sebelum melamar Nahkoda Kapal Express.';
    var tNow = _tgl(S.hari || 18500);
    K.aktif = true;
    K.ruteId = 'sukabangun_senghi';
    K.pelabuhanDi = 'sukabangun';
    K.hariMulai = S.hari || 18500;
    K.cutiSaldo = TUNJANGAN.cutiPerBulan;
    K.cutiTahun = tNow.y;
    K.hariCuti = -1;
    K.klaimSehatSisa = TUNJANGAN.klaimSehatThn;
    K.klaimSehatTahun = tNow.y;
    K.bpjsKelas1 = true;
    K.asuransiJiwa = true;
    K.standby = null;
    K.trip = null;
    var bonusTinggalTeks = '';
    if (K.uangTinggalTahun !== tNow.y) {
      K.uangTinggalTahun = tNow.y;
      _masukBank(S, TUNJANGAN.uangTinggalThn, 'Uang Tempat Tinggal Nahkoda (Tahunan)');
      bonusTinggalTeks = ' Uang tempat tinggal tahunan Rp15.000.000 langsung cair ke rekening!';
    }
    return {
      ok: true,
      teks: '⚓ Resmi diterima sebagai ' + pangkatDariTrip(K.totalTrip).nama + ' ' + SPEK_KAPAL.nama + '! Gaji Rp1.000.000 per PP, dibayar saat kembali ke Ketapang, naik 5–8% tiap tahun (Senin–Jumat, Sabtu & Minggu libur maintenance), Uang Makan Rp4,5jt/bln, Klaim Kesehatan Rp12jt/thn, BPJS Kelas 1 (Istri+2 Anak), Asuransi Jiwa & JHT.' + bonusTinggalTeks
    };
  }

  function berhentiNahkoda(S) {
    var K = siapkan(S);
    if (!K.aktif) return 'Kamu belum bekerja sebagai Nahkoda.';
    if (K.trip) return 'Selesaikan pelayaran dulu sebelum berhenti.';
    var jhtCair = Math.round(K.jhtSaldo || 0);
    if (jhtCair > 0) {
      _masukBank(S, jhtCair, 'Pencairan Saldo JHT Nahkoda Express');
      K.jhtSaldo = 0;
    }
    K.aktif = false;
    K.standby = null;
    return {
      ok: true,
      teks: '⚓ Kamu resmi mengundurkan diri dari tugas Nahkoda Kapal Express.' + (jhtCair > 0 ? (' Saldo JHT sebesar Rp' + jhtCair.toLocaleString('id-ID') + ' langsung dicairkan ke rekening bank!') : '')
    };
  }

  function ambilCuti(S) {
    var K = siapkan(S);
    if (!K.aktif) return 'Lamar jadi Nahkoda dulu.';
    if (K.trip) return 'Tidak bisa ambil cuti saat kapal sedang berlayar.';
    if (masaMaintenance(S)) return 'Kapal masih maintenance — belum ada keberangkatan sampai 27 Januari 2020, tidak perlu pakai cuti!';
    if (isHariMinggu(S)) return ketLibur(S) + ' — pelayaran memang LIBUR resmi hari ini, tidak perlu pakai cuti!';
    if (K.hariCuti === (S.hari || 0)) return 'Kamu sudah mengambil cuti hari ini.';
    if (K.hariTripTerakhir === (S.hari || 0)) return 'Trip hari ini sudah selesai dikerjakan.';
    if ((K.cutiSaldo || 0) <= 0) return 'Saldo cuti habis (0 hari). Jatah +2 hari cuti masuk tiap tanggal 1 bulan baru.';
    K.cutiSaldo -= 1;
    K.hariCuti = S.hari || 0;
    K.standby = null;
    if (S.diri) {
      var maxStKp = g.KK_STAMINA_MAKS ? g.KK_STAMINA_MAKS(S) : 100;
      S.diri.stamina = Math.min(maxStKp, (S.diri.stamina || 60) + 35);
      if (typeof S.diri.melek === 'number') S.diri.melek = Math.min(100, S.diri.melek + 25);
    }
    return { ok: true, teks: '🏖️ Cuti 1 hari disetujui! Kapal digantikan nahkoda cadangan hari ini. Sisa cuti: ' + K.cutiSaldo + ' hari (hangus di pergantian tahun).' };
  }

  function klaimKesehatan(S) {
    var K = siapkan(S);
    if (!K.aktif) return 'Lamar jadi Nahkoda dulu.';
    var sisa = K.klaimSehatSisa || 0;
    if (sisa <= 0) return 'Plafon Klaim Kesehatan tahun ini (Rp12.000.000) sudah habis. Reset otomatis 1 Januari.';
    var sakit = !!(S.diri && S.diri.sakit);
    var biaya = sakit ? 1500000 : 750000;
    if (biaya > sisa) biaya = sisa;
    K.klaimSehatSisa = Math.max(0, sisa - biaya);
    if (S.diri) {
      var maxStKl = g.KK_STAMINA_MAKS ? g.KK_STAMINA_MAKS(S) : 100;
      S.diri.sakit = false;
      S.diri.stamina = Math.min(maxStKl, (S.diri.stamina || 50) + (sakit ? 50 : 30));
      if (typeof S.diri.melek === 'number') S.diri.melek = Math.min(100, S.diri.melek + 25);
    }
    return {
      ok: true,
      teks: '🏥 Klaim Kesehatan perusahaan cair Rp' + biaya.toLocaleString('id-ID') + ' (ditanggung penuh via BPJS Kelas 1 & plafon kesehatan)! ' + (sakit ? 'Sakit sembuh total & stamina pulih.' : 'Medical check-up & vitamin selesai, tubuh kembali bugar.') + ' Sisa plafon tahun ini: Rp' + K.klaimSehatSisa.toLocaleString('id-ID') + '.'
    };
  }

  function terimaTitipan(S) {
    var K = siapkan(S);
    if (!K.aktif || !K.standby) return 'Buka boarding di dermaga dulu untuk menerima titipan dokumen/paket kilat.';
    var st = K.standby;
    if (st.titipanDiambil) return 'Semua ' + st.titipanTersedia + ' titipan dokumen/paket untuk trip ini sudah masuk ruang nahkoda.';
    st.titipanDiambil = true;
    var totRp = st.titipanTersedia * TUNJANGAN.tarifTitipan;
    return {
      ok: true,
      teks: '📦 Menerima ' + st.titipanTersedia + ' titipan dokumen & paket kilat (@Rp30.000)! Total Rp' + totRp.toLocaleString('id-ID') + ' tunai akan dibayar saat kapal sandar di ' + (g.KK_MARITIM && g.KK_MARITIM.PELABUHAN[st.tujuanId] ? g.KK_MARITIM.PELABUHAN[st.tujuanId].kota : 'tujuan') + '.'
    };
  }

  function istirahatMess(S) {
    var K = siapkan(S);
    if (!K.aktif) return 'Lamar jadi Nahkoda dulu.';
    if (K.trip) return 'Selesaikan pelayaran dulu sebelum istirahat di Mess Nahkoda.';
    var jd = infoJadwalHariIni(S);
    if (S.diri) {
      var maxStMs = g.KK_STAMINA_MAKS ? g.KK_STAMINA_MAKS(S) : 100;
      S.diri.stamina = Math.min(maxStMs, (S.diri.stamina || 50) + 45);
      if (typeof S.diri.melek === 'number') S.diri.melek = Math.min(100, S.diri.melek + 45);
    }
    return {
      ok: true,
      menit: 120,
      teks: '🛏️ Istirahat 2 jam di Mess Nahkoda Gratis dekat ' + (jd ? jd.asal.nama : 'pelabuhan') + ' (fasilitas perusahaan)! Stamina & kesegaran pulih tanpa biaya hotel.'
    };
  }

  function pilihRuteTugas(S, ruteId) {
    var K = siapkan(S), M = g.KK_MARITIM;
    if (!K.aktif) return 'Lamar jadi Nahkoda dulu.';
    if (K.trip) return 'Tidak bisa ganti rute saat sedang berlayar.';
    if (!M || !M.RUTE_LAUT || !M.RUTE_LAUT[ruteId]) return 'Rute tidak ditemukan.';
    var rt = M.RUTE_LAUT[ruteId];
    if ((K.totalTrip || 0) < (rt.syaratTrip || 0)) {
      return '🔒 Rute ' + rt.nama + ' membutuhkan minimal ' + rt.syaratTrip + ' trip (pangkat Kapten Senior). Saat ini baru ' + (K.totalTrip || 0) + ' trip.';
    }
    if (!M.pelabuhanBisaDikunjungi(rt.asal) || !M.pelabuhanBisaDikunjungi(rt.tujuan)) {
      return '🔒 Salah satu pelabuhan pada rute ini belum dipetakan provinsinya.';
    }
    if (rt.transitPelabuhan && !rt.transitPelabuhan.every(function (pid) { return M.pelabuhanBisaDikunjungi(pid); })) {
      return '🔒 Salah satu pelabuhan transit pada rute ini belum aktif.';
    }
    K.ruteId = ruteId;
    K.pelabuhanDi = rt.asal;
    K.arahTransit = 'pergi';
    K.etapeIdx = 0;
    K.standby = null;
    var spBaru = spekAktif(S);
    return { ok: true, teks: '🗺️ Rute tugas dipindah ke ' + rt.nama + ' (' + spBaru.nama + ' · ' + spBaru.totalKursi + ' kursi · posisi dermaga: ' + M.PELABUHAN[rt.asal].nama + ').' };
  }

  /* Jadwal berselang-seling hari (Senin–Jumat, Sabtu & Minggu LIBUR / Standby di pelabuhan akhir!) */
  function infoJadwalHariIni(S) {
    var K = siapkan(S), M = g.KK_MARITIM;
    var rt = (M && M.RUTE_LAUT && M.RUTE_LAUT[K.ruteId]) || null;
    if (!rt) return null;
    var sp = spekAktif(S);
    var isTransit = !!(rt.etape && rt.etape.length);
    var balik = isTransit ? (K.arahTransit === 'balik') : (K.pelabuhanDi === rt.tujuan);
    var etIdx = isTransit ? Math.max(0, Math.min(rt.etape.length - 1, K.etapeIdx || 0)) : null;
    var etInfo = isTransit && M.detailEtapeRute ? M.detailEtapeRute(K.ruteId, balik, etIdx) : null;
    var asal = M.PELABUHAN[etInfo ? etInfo.asalId : (balik ? rt.tujuan : rt.asal)];
    var tujuan = M.PELABUHAN[etInfo ? etInfo.tujuanId : (balik ? rt.asal : rt.tujuan)];
    var maksTrip = (K.ruteId === 'sukabangun_senghi') ? 2 : 1;
    var tripHariIni = (K.hariTripHitung === (S.hari || 0)) ? (K.tripHariIni || 0) : 0;
    var sudahTripHariIni = isTransit
      ? (K.etapeSelesaiHari === (S.hari || 0) && (K.etapeIdx || 0) === 0)
      : (tripHariIni >= maksTrip);
    var minggu = isHariMinggu(S);
    var sedangCuti = (K.hariCuti === (S.hari || 0));
    var pk = pangkatDariTrip(K.totalTrip);
    var gajiTrip = Math.round((rt.gajiPerTrip || TUNJANGAN.gajiTripDasar) * pk.multGaji * (K.gajiNaik || 1) / 1000) * 1000;
    var est = M.estimasiPelayaran(K.ruteId, balik, S.hari || 18500, 2, 13, etIdx);
    var est3 = M.estimasiPelayaran(K.ruteId, balik, S.hari || 18500, 3, 13, etIdx);
    var est4 = M.estimasiPelayaran(K.ruteId, balik, S.hari || 18500, 4, 13, etIdx);
    var Jd = jadwalRute(K, rt);
    var jamBrg = (isTransit && etInfo) ? etInfo.jamBerangkat : (balik ? Jd.balik : Jd.out);
    var jamTibaMenit = jamBrg + (est ? est.totalMenit : 330);
    function fmtJam(mn) {
      var m2 = ((Math.round(mn) % 1440) + 1440) % 1440;
      return ('0' + Math.floor(m2 / 60)).slice(-2) + ':' + ('0' + (m2 % 60)).slice(-2);
    }
    return {
      rute: rt,
      spek: sp,
      isTransit: isTransit,
      etapeIdx: etIdx,
      totalEtape: isTransit ? rt.etape.length : 1,
      etapeInfo: etInfo,
      arahTransit: K.arahTransit || 'pergi',
      urutanPelabuhan: isTransit ? (balik ? rt.transitPelabuhan.slice().reverse() : rt.transitPelabuhan.slice()) : null,
      balik: balik,
      asal: asal,
      tujuan: tujuan,
      sudahTripHariIni: sudahTripHariIni,
      jamBerangkatMenit: jamBrg,
      isMinggu: minggu,
      sedangCuti: sedangCuti,
      pangkat: pk,
      gajiTrip: gajiTrip,
      jamBerangkatTeks: fmtJam(jamBrg),
      jamTibaEstimasiTeks: fmtJam(jamTibaMenit),
      estimasi2Mesin: est,
      estimasi3Mesin: est3,
      estimasi4Mesin: est4
    };
  }

  /* Generate seat occupancy array secara individual (selalu >80% terisi, real-time 1:1 antara angka & kursi!) */
  function _buatKursiKelas(total, rasioTarget) {
    var jmlIsi = Math.max(Math.ceil(total * 0.81), Math.min(total, Math.round(total * rasioTarget)));
    var arr = [];
    for (var i = 0; i < total; i++) arr.push(i < jmlIsi ? 1 : 0);
    /* Acak posisi kursi kosong secara natural (Fisher-Yates) supaya kursi kosong tersebar realistis */
    for (var j = total - 1; j > 0; j--) {
      var k = Math.floor(Math.random() * (j + 1));
      var tmp = arr[j]; arr[j] = arr[k]; arr[k] = tmp;
    }
    return { arr: arr, isi: jmlIsi };
  }

  function mulaiStandbyBoarding(S) {
    var K = siapkan(S);
    if (!K.aktif) return 'Lamar jadi Nahkoda dulu.';
    if (K.trip) return 'Kapal sedang berlayar.';
    var jd = infoJadwalHariIni(S);
    if (!jd) return 'Jadwal rute tidak tersedia.';
    if (masaMaintenance(S)) return '🛠️ Kapal sedang maintenance besar oleh tim teknisi perusahaan. Belum ada keberangkatan — kapal mulai berlayar kembali Senin, 27 Januari 2020 dari Ketapang.';
    if (jd.isMinggu) {
      if (jd.isTransit) {
        return '🏖️ Akhir Pekan (' + ketLibur(S) + ')! ' + jd.spek.nama + ' sedang STANDBY & perawatan mesin di ' + jd.asal.nama + '. Pelayaran rute ' + (jd.balik ? 'balik (Bali → Makassar → Surabaya → Jakarta → Pontianak)' : 'pergi (Pontianak → Jakarta → Surabaya → Makassar → Bali)') + ' dimulai hari kerja berikutnya pukul ' + jd.jamBerangkatTeks + '.';
      }
      return '🛠️ Hari LIBUR (' + ketLibur(S) + ')! Pelayaran libur dan kapal dirawat tim teknisi perusahaan. Jadwal layar kembali di hari kerja berikutnya pukul 08:00 WIB dari Ketapang.';
    }
    if (jd.sedangCuti) {
      return '🏖️ Kamu sedang CUTI hari ini! Nikmati hari liburmu, jadwal layar kembali esok hari.';
    }
    if (jd.sudahTripHariIni) {
      return '📅 Jadwal trip hari ini sudah selesai! Hari kerja berikutnya (Senin–Jumat) pukul ' + jd.jamBerangkatTeks + ' WIB giliran berangkat dari ' + jd.asal.nama + ' → ' + jd.tujuan.nama + '.';
    }
    var mNowB = typeof S.menit === 'number' ? (((Math.floor(S.menit) % 1440) + 1440) % 1440) : 480;
    if (jd.jamBerangkatMenit && mNowB < jd.jamBerangkatMenit - 90) {
      var mb = jd.jamBerangkatMenit - 90;
      return '⏳ Boarding ' + jd.asal.nama + ' → ' + jd.tujuan.nama + ' dibuka pukul ' + ('0' + Math.floor(mb / 60)).slice(-2) + ':' + ('0' + (mb % 60)).slice(-2) + ' (berangkat ' + jd.jamBerangkatTeks + ').';
    }
    /* Selalu di atas 80% penumpang (82% - 97%) per kelas sesuai seri kapal aktif (224 atau 448 kursi!) */
    var sp = jd.spek || spekAktif(S);
    var rEko = 0.82 + Math.random() * 0.15;
    var rVip = 0.81 + Math.random() * 0.17;
    var rVvip = 0.82 + Math.random() * 0.18;
    var kEko = _buatKursiKelas(sp.kelas.ekonomi.total, rEko);
    var kVip = _buatKursiKelas(sp.kelas.vip.total, rVip);
    var kVvip = _buatKursiKelas(sp.kelas.vvip.total, rVvip);
    var totPnp = kEko.isi + kVip.isi + kVvip.isi;
    var persen = Math.round((totPnp / sp.totalKursi) * 100);
    var bagasiKg = Math.round(totPnp * (11 + Math.random() * 6));
    /* Titipan Dokumen / Paket Kilat (seri 3 kapasitas 2× lebih banyak!) */
    var titipanTersedia = (sp.seri === 3 ? 12 : 6) + Math.floor(Math.random() * (sp.seri === 3 ? 18 : 13));
    /* 22% peluang Misi Darurat Medevac / VIP Charter (+Rp1.500.000) */
    var misiKhusus = null;
    var rMisi = Math.random();
    if (rMisi < 0.12) {
      misiKhusus = { id: 'medevac', nama: '🚑 Medevac Darurat', ket: 'Rujukan pasien darurat! Wajib tiba tepat waktu tanpa insiden.', bonus: TUNJANGAN.bonusMisi };
    } else if (rMisi < 0.22) {
      misiKhusus = { id: 'vip_charter', nama: '🎖️ Pengawalan Rombongan VIP', ket: 'Pejabat daerah di kabin VVIP! Tiba tepat waktu & mulus untuk bonus.', bonus: TUNJANGAN.bonusMisi };
    }

    K.standby = {
      hari: S.hari || 18500,
      ruteId: K.ruteId,
      balik: jd.balik,
      etapeIdx: jd.isTransit ? jd.etapeIdx : null,
      totalEtape: jd.isTransit ? jd.totalEtape : 1,
      kapalSeri: sp.seri || 2,
      kapalNama: sp.nama,
      totalKursi: sp.totalKursi,
      solarMaks: sp.solarMaks || 2400,
      asalId: jd.asal.id,
      tujuanId: jd.tujuan.id,
      kursi: { ekonomi: kEko.arr, vip: kVip.arr, vvip: kVvip.arr },
      jml: { ekonomi: kEko.isi, vip: kVip.isi, vvip: kVvip.isi, total: totPnp, persen: persen },
      bagasiKg: bagasiKg,
      titipanTersedia: titipanTersedia,
      titipanDiambil: false,
      misiKhusus: misiKhusus,
      sib: null,
      cuaca: jd.estimasi2Mesin ? jd.estimasi2Mesin.cuaca : null,
      estimasi: jd.estimasi2Mesin || null,
      siapBerlayar: false
    };
    return {
      ok: true,
      teks: '🎫 Boarding ' + sp.nama + ' dibuka di ' + jd.asal.nama + (jd.isTransit ? (' (Etape ' + (jd.etapeIdx + 1) + '/' + jd.totalEtape + ')') : '') + '! Terisi ' + totPnp + '/' + sp.totalKursi + ' kursi (' + persen + '%). Tangki BBM ' + (sp.solarMaks || 2400).toLocaleString('id-ID') + 'L penuh. Ada ' + titipanTersedia + ' titipan dokumen (@Rp30rb)' + (misiKhusus ? (' & ' + misiKhusus.nama + ' (+Rp1,5jt)') : '') + '. Lanjut urus Syahbandar (SIB)!'
    };
  }

  function urusSyahbandar(S) {
    var K = siapkan(S);
    if (!K.aktif || !K.standby) return 'Buka boarding & standby di pelabuhan dulu.';
    var st = K.standby;
    var M = g.KK_MARITIM;
    var sp = spekAktif(S);
    var cw = M ? M.kondisiLautHari(S.hari || 18500, st.ruteId) : { gelombangM: 0.9, anginKmh: 14, statusBmkg: 'AMAN', bolehBerlayar: true };
    st.cuaca = cw;
    var noSib = 'SIB-' + String((S.hari || 18500) % 10000) + '-' + (st.asalId.slice(0, 3).toUpperCase());
    var batasGelTolak = (sp.seri === 3) ? 3.4 : 2.8;
    if ((cw.gelombangM || 0) >= batasGelTolak) {
      st.sib = { nomor: noSib, terbit: false, ditunda: true, alasan: 'Gelombang ekstrem ' + cw.gelombangM + 'm! Syahbandar menunda keberangkatan demi keselamatan.' };
      st.siapBerlayar = false;
      return {
        ok: true,
        ditunda: true,
        teks: '⚠️ SYAHBANDAR MENUNDA KEBERANGKATAN! Gelombang BMKG ' + cw.gelombangM + 'm (' + cw.statusBmkg + '). Tunggu cuaca membaik besok atau cek ulang.'
      };
    }
    var maksSeri = sp.seri === 3 ? 65 : 85;
    var amanSeri = sp.seri === 3 ? 45 : 55;
    var batasAman = cw.gelombangM >= 1.8 ? amanSeri : maksSeri;
    st.sib = {
      nomor: noSib,
      terbit: true,
      ditunda: false,
      batasAmanKmh: batasAman,
      catatan: cw.gelombangM >= 1.5
        ? 'Gelombang sedang (' + cw.gelombangM + 'm) — wajib jaga kecepatan aman maks ' + batasAman + ' km/j & waspada mabuk laut.'
        : (sp.seri === 3
          ? 'Perairan kondusif (' + cw.gelombangM + 'm) — Seri 3 rekom. jelajah aman 2–3 mesin (45–55 km/j anti-overheat), maks 4 mesin 65 km/j.'
          : 'Perairan kondusif (' + cw.gelombangM + 'm) — semua mesin V2 (hingga 85 km/j di laut lepas) diizinkan.')
    };
    st.siapBerlayar = true;
    return {
      ok: true,
      teks: '✅ Surat Izin Berlayar (' + noSib + ') TERBIT! BMKG: ' + cw.statusBmkg + ' (gelombang ' + cw.gelombangM + 'm, angin ' + cw.anginKmh + ' km/j dari ' + cw.anginDari + '). Kapal siap lepas tali!'
    };
  }

  function gantiHari(S, nLama, nBaru) {
    var kabar = [];
    if (!S || !S.kapalExpress || !S.kapalExpress.aktif) return kabar;
    var K = siapkan(S);
    if (K.standby && K.standby.hari !== nBaru) K.standby = null;
    var tB = _tgl(nBaru);
    /* P296: tiap pagi kapal & nahkoda mulai dari Ketapang (pulang ke rumah) agar jadwal 08.00 Ketapang→Pontianak */
    if (!K.trip) { if (K.ruteId === 'sukabangun_senghi') K.pelabuhanDi = 'sukabangun'; K.standby = null; } /* P309: rute Priok tetap PP, kapal tidak 'spawn' balik ke Pontianak */

    /* P297: kenaikan gaji 5–8% tiap pergantian tahun */
    if (K.gajiTahun == null) K.gajiTahun = K.cutiTahun || tB.y;
    while (K.gajiTahun < tB.y) {
      K.gajiTahun++;
      var pctNaik = ((K.gajiTahun * 7 + 3) % 4) + 5;
      K.gajiNaik = Math.round((K.gajiNaik || 1) * (1 + pctNaik / 100) * 10000) / 10000;
      kabar.push('📈 Gaji Nahkoda naik ' + pctNaik + '% di tahun ' + K.gajiTahun + '! Gaji per PP kini Rp' + (Math.round(TUNJANGAN.gajiTripDasar * pangkatDariTrip(K.totalTrip).multGaji * K.gajiNaik / 1000) * 1000).toLocaleString('id-ID') + '.');
    }

    /* P302: THR = 1× gaji sebulan (22 hari kerja × gaji per PP), cair H-7 Idulfitri (maksimal seminggu sebelum Lebaran) */
    var nId = _hariIdulfitri(tB.y);
    if (nId !== null && nBaru >= nId - 7 && nBaru <= nId && K.thrTahun !== tB.y && (K.hariMulai || 0) <= nBaru) {
      K.thrTahun = tB.y;
      var thr = Math.round(TUNJANGAN.gajiTripDasar * pangkatDariTrip(K.totalTrip).multGaji * (K.gajiNaik || 1) / 1000) * 1000 * 22;
      _masukBank(S, thr, 'THR Idulfitri Nahkoda');
      K.totalGaji = (K.totalGaji || 0) + thr;
      kabar.push('🌙 THR Idulfitri Nahkoda Rp' + thr.toLocaleString('id-ID') + ' (1× gaji sebulan = 22 hari kerja) masuk rekening bank!');
    }

    /* Pergantian Tahun (1 Januari): hanguskan sisa cuti tahun lalu, reset plafon kesehatan & cairkan uang tempat tinggal Rp15jt! */
    if (tB.y !== K.cutiTahun || (tB.m === 1 && tB.d === 1)) {
      var hangus = K.cutiSaldo || 0;
      K.cutiTahun = tB.y;
      K.cutiSaldo = TUNJANGAN.cutiPerBulan; /* jatah Januari (+2 hari) */
      if (hangus > 0) {
        kabar.push('📆 Pergantian Tahun! Sisa cuti tahun lalu (' + hangus + ' hari) hangus tidak terpakai. Jatah cuti Januari (+2 hari) aktif.');
      } else {
        kabar.push('📆 Pergantian Tahun! Jatah cuti Januari (+2 hari) aktif.');
      }
      K.klaimSehatSisa = TUNJANGAN.klaimSehatThn;
      K.klaimSehatTahun = tB.y;
      if (K.uangTinggalTahun !== tB.y) {
        K.uangTinggalTahun = tB.y;
        _masukBank(S, TUNJANGAN.uangTinggalThn, 'Uang Tempat Tinggal Nahkoda (Tahunan)');
        kabar.push('🏠 Uang Tempat Tinggal tahunan Nahkoda sebesar Rp15.000.000 masuk rekening! Plafon Klaim Kesehatan reset Rp12.000.000.');
      }
    } else if (tB.d === 1) {
      /* Awal bulan baru (selain 1 Jan): tambah +2 hari cuti */
      K.cutiSaldo = (K.cutiSaldo || 0) + TUNJANGAN.cutiPerBulan;
      kabar.push('📅 Jatah cuti bulanan +2 hari ditambahkan (saldo cuti sekarang: ' + K.cutiSaldo + ' hari).');
    }

    /* Setiap Tanggal 1: Cair Uang Makan Rp4.500.000/bulan + Iuran JHT Rp650.000/bulan + Biaya Hidup Simpanan (jika ada) */
    if (tB.d === 1) {
      _masukBank(S, TUNJANGAN.uangMakanBln, 'Uang Makan Bulanan Nahkoda Express');
      K.jhtSaldo = (K.jhtSaldo || 0) + TUNJANGAN.jhtBln;
      kabar.push('🍽️ Uang Makan Nahkoda Rp4.500.000 masuk rekening bank! Saldo JHT +Rp650.000 (total Rp' + K.jhtSaldo.toLocaleString('id-ID') + ').');
      var blnIniT = tB.y * 12 + tB.m;
      daftarSimpanan(S).forEach(function (sp) {
        if (sp && (sp.biayaHidupBln || 0) > 0 && (sp.biayaTerbayarBln || 0) < blnIniT) {
          var bSmp = sp.biayaHidupBln || 2500000;
          var sB = (S.bank && S.bank.saldo) || 0, sD = (S.uang && S.uang.dompet) || 0;
          if (sB >= bSmp) {
            S.bank.saldo -= bSmp;
            sp.biayaTerbayarBln = blnIniT;
            sp.tunggakanBln = 0;
            kabar.push('💋 Biaya hidup bulanan simpanan (' + sp.nama + ') terbayar: −Rp' + bSmp.toLocaleString('id-ID') + '.');
          } else if (sD >= bSmp) {
            S.uang.dompet -= bSmp;
            sp.biayaTerbayarBln = blnIniT;
            sp.tunggakanBln = 0;
            kabar.push('💋 Biaya hidup bulanan simpanan (' + sp.nama + ') dibayar tunai: −Rp' + bSmp.toLocaleString('id-ID') + '.');
          } else {
            sp.tunggakanBln = (sp.tunggakanBln || 0) + 1;
            kabar.push('⚠️ Saldo kurang untuk biaya hidup simpanan (' + sp.nama + ', Rp' + bSmp.toLocaleString('id-ID') + '). Bayar di menu Teman → Tab Simpanan.');
          }
        }
      });
    }
    /* Kenaikan bar HB alami kru kapal */
    _siapkanKru(K).forEach(function (kr) {
      kr.hb = Math.min(100, (kr.hb || 35) + 4);
    });

    var jd = infoJadwalHariIni(S);
    if (jd) {
      if (masaMaintenance(S)) {
        kabar.push('🛠️ Kapal Nahkoda Express masih maintenance besar. Belum ada keberangkatan — mulai berlayar Senin, 27 Januari 2020 pukul 08:00 dari Ketapang.');
      } else if (jd.isMinggu) {
        kabar.push('🛠️ Hari LIBUR (' + ketLibur(S) + ') Nahkoda Express! Pelayaran libur, kapal dirawat tim teknisi perusahaan.');
      } else {
        kabar.push('⚓ Jadwal Nahkoda Express hari ini (' + jd.jamBerangkatTeks + ' WIB): ' + jd.asal.nama + ' → ' + jd.tujuan.nama + ' (Est. ' + (jd.estimasi2Mesin ? jd.estimasi2Mesin.jamTeks : '5j 30m') + ', BMKG: ' + (jd.estimasi2Mesin ? jd.estimasi2Mesin.cuaca.statusBmkg : 'Aman') + ').');
      }
    }
    return kabar;
  }

  /* ==========================================================================
     TAHAP 3 & 4 (P285-P286): ENGINE BERLAYAR REAL-TIME (Mesin Sungai 0-15 Slider,
     4 Mesin Utama, Suhu/Solar HSD, Kemudi Tap 1-5, Radar, VHF Ch.16, Event & Auto-Sandar)
     ========================================================================== */
  var PESAN_VHF = [
    'VTS Pontianak Ch.16: Alur Muara Jungkat terpantau ramai tongkang sawit, harap jaga jarak aman.',
    'Syahbandar Sukabangun Ch.16: Pemantauan cuaca Selat Karimata stabil, laporkan posisi tiap 1 jam.',
    'KM. Sabuk Nusantara Ch.16: Kami melintas haluan barat 6 mil laut, salam pelayaran aman Capt!',
    'BMKG Maritim Ch.16: Update arus pasang surut Kalimantan Barat normal, waspadai awan konvektif sore hari.',
    'VTS Karimata Ch.16: Jalur pesisir 6–9 km dari pantai bebas ranjau gosong utama, selamat berlayar!'
  ];

  function mulaiBerlayar(S) {
    var K = siapkan(S), M = g.KK_MARITIM;
    if (!K.aktif) return 'Lamar jadi Nahkoda dulu.';
    if (K.trip) return 'Kapal sudah sedang berlayar.';
    if (masaMaintenance(S)) return 'Kapal masih maintenance — mulai berlayar 27 Januari 2020.';
    if (isHariMinggu(S)) return 'Hari LIBUR (' + ketLibur(S) + ')! Kapal sedang maintenance oleh tim perusahaan.';
    if (K.hariCuti === (S.hari || 0)) return 'Kamu sedang mengambil cuti hari ini.';
    if (!K.standby || !K.standby.siapBerlayar) return 'Selesaikan Boarding & urus Surat Izin Berlayar (SIB) di Syahbandar dulu.';
    var st = K.standby;
    var sp = spekAktif(S);
    var det = M.detailJarakRute(st.ruteId, st.balik, st.etapeIdx);
    if (!det || !det.segmen.length) return 'Data rute laut tidak tersedia.';
    var cw = st.cuaca || M.kondisiLautHari(S.hari || 18500, st.ruteId);
    var jd = infoJadwalHariIni(S);
    var wp0 = det.waypoints[0];
    var titipanJml = st.titipanDiambil ? (st.titipanTersedia || 0) : 0;
    var tangkiPenuh = sp.solarMaks || 2400;
    K.trip = {
      hariBerangkat: S.hari || 18500,
      status: 'berlayar', /* berlayar | sandar */
      fase: 'lepas_tali', /* P288: lepas_tali (4s) -> kabin_ekonomi (5s) -> kabin_vip (5s) -> kabin_vvip (5s) -> berlayar */
      faseDetik: 4.0,
      faseDurasi: 4.0,
      ruteId: st.ruteId,
      kapalSeri: sp.seri || 2,
      kapalNama: sp.nama,
      balik: st.balik,
      etapeIdx: st.etapeIdx,
      totalEtape: st.totalEtape || 1,
      arahTransit: K.arahTransit || 'pergi',
      asalId: det.asal.id,
      tujuanId: det.tujuan.id,
      asalNama: det.asal.nama,
      tujuanNama: det.tujuan.nama,
      asalKota: det.asal.kota,
      tujuanKota: det.tujuan.kota,
      tujuanKabId: det.tujuan.kabId,
      gajiTrip: jd ? jd.gajiTrip : TUNJANGAN.gajiTripDasar,
      durasiTargetMenit: Math.round(((det.etapeInfo && det.etapeInfo.etape.durasiJam) || det.rute.durasiTargetJam || 6.5) * 60),
      penumpang: st.jml.total,
      jmlKelas: { ekonomi: st.jml.ekonomi, vip: st.jml.vip, vvip: st.jml.vvip },
      bagasiKg: st.bagasiKg,
      titipanJml: titipanJml,
      titipanRp: titipanJml * TUNJANGAN.tarifTitipan,
      misiKhusus: st.misiKhusus || null,
      vhfPesan: '📻 VHF Ch.16: ' + det.asal.nama + ' — Tali tambat ' + sp.nama + ' dilepas, izin keluar alur ' + det.asal.sungai + ' diberikan.',
      vhfCd: 28,
      eventKapal: null,
      eventCd: 90,
      cuaca: cw,
      batasAmanKmh: (st.sib && st.sib.batasAmanKmh) || (sp.seri === 3 ? 65 : 85),
      waypoints: det.waypoints,
      segmen: det.segmen,
      gosong: [],
      totalKm: det.totalKm,
      kmSelesai: 0,
      idxSeg: 0,
      kmDiSeg: 0,
      zona: det.segmen[0].zona || 'sungai',
      jarakKeSungaiKm: 0,
      lat: wp0.lat,
      lon: wp0.lon,
      heading: det.segmen[0].bearing || 0,
      offsetPantaiKm: 7.0,
      /* Kontrol Mesin 100% Manual & Halus (waktu jalan 1x normal!) */
      mesinSungaiKmh: 12.0,
      mesinUtama: 0,
      kemudi: 0,
      sorot: false,
      mult: 1,
      /* Telemetri Real-Time */
      sog: 4.0,
      suhuC: 68,
      overheat: false,
      solarL: tangkiPenuh,
      solarMaks: tangkiPenuh,
      menitJalan: 0,
      dendaTotal: 0,
      insiden: 0,
      polairudCd: 0,
      klaksonCd: 0,
      kapalLain: null,
      radarPeringatan: '',
      laporan: null
    };
    K.standby = null;
    return {
      ok: true,
      teks: '⚓ Tali tambat dilepas dari ' + det.asal.nama + '! Pengecekan kabin Ekonomi → VIP → VVIP sebelum pelayaran utama dimulai.'
    };
  }

  /* P288: Jalankan urutan animasi intro kapal (lepas tali 4s -> kabin Ekonomi 5s -> VIP 5s -> VVIP 5s -> berlayar) */
  function langkahIntro(S, dtDetik) {
    var tr = S && S.kapalExpress && S.kapalExpress.trip;
    if (!tr || !tr.fase || tr.fase === 'berlayar' || tr.fase === 'sandar') return false;
    tr.faseDetik = Math.max(0, (tr.faseDetik || 0) - Math.max(0.001, dtDetik || 0.016));
    if (tr.faseDetik > 0) return false;
    if (tr.fase === 'lepas_tali') { tr.fase = 'kabin_ekonomi'; tr.faseDetik = 5.0; tr.faseDurasi = 5.0; return 'kabin_ekonomi'; }
    if (tr.fase === 'kabin_ekonomi') { tr.fase = 'kabin_vip'; tr.faseDetik = 5.0; tr.faseDurasi = 5.0; return 'kabin_vip'; }
    if (tr.fase === 'kabin_vip') { tr.fase = 'kabin_vvip'; tr.faseDetik = 5.0; tr.faseDurasi = 5.0; return 'kabin_vvip'; }
    tr.fase = 'berlayar'; tr.faseDetik = 0; tr.faseDurasi = 0;
    return 'berlayar';
  }

  function lewatiIntro(S) {
    var tr = S && S.kapalExpress && S.kapalExpress.trip;
    if (!tr) return false;
    tr.fase = 'berlayar'; tr.faseDetik = 0; tr.faseDurasi = 0;
    return true;
  }

  /* P288 & P319: Info tombol notif pengingat kerja / lanjutkan pelayaran di atas bar bawah */
  function statusDinasHariIni(S) {
    if (!S || !S.kapalExpress || !S.kapalExpress.aktif) return null;
    var K = S.kapalExpress;
    if (K.trip || K.pulangSementara) return null;
    var jd = infoJadwalHariIni(S);
    if (!jd || jd.isMinggu || jd.sedangCuti || jd.sudahTripHariIni) return null;
    var stT = statusTinggal(S);
    var diKabinKapal = !!(stT && stT.mode === 'kabin_kapal');
    var diRumahDinas = !!(stT && stT.mode === 'rumah_dinas');
    var diKotaRumah = (jd.asal && jd.asal.kabId === S.kota);
    var pakaiGojek = !diKotaRumah && !diKabinKapal;
    var mNow = typeof S.menit === 'number' ? (((Math.floor(S.menit) % 1440) + 1440) % 1440) : 480;
    var jdwBrg = jd.jamBerangkatMenit || 480;
    var waktunyaBoarding = mNow >= (jdwBrg - 90);
    var etTag = jd.isTransit ? (' (Etape ' + (jd.etapeIdx + 1) + '/' + jd.totalEtape + ' · ' + jd.jamBerangkatTeks + ')') : (' (' + jd.jamBerangkatTeks + ')');
    var teksBtn = K.standby
      ? ('⚓ Lanjut Boarding di ' + jd.asal.nama)
      : diKabinKapal
        ? (waktunyaBoarding
          ? ('⚓ Lanjutkan Pelayaran → ' + jd.tujuan.kota + etTag)
          : ('⛴️ Pelayaran Berikutnya → ' + jd.tujuan.kota + etTag))
        : diRumahDinas
          ? ('⛴️ Dinas Nahkoda → ' + jd.asal.nama + ' (Dari ' + (stT.temaKota === 'bali' ? 'Villa Dinas Bali' : 'Rumah Dinas') + ')')
          : ('⛴️ Dinas Nahkoda → ' + jd.asal.nama + (pakaiGojek ? ' (Naik Gojek)' : ' (Naik Motor Utama)'));
    return {
      tampil: true,
      pelabuhanId: jd.asal.id,
      pelabuhanNama: jd.asal.nama,
      kotaAsal: jd.asal.kota,
      kotaTujuan: jd.tujuan.kota,
      diKabinKapal: diKabinKapal,
      diRumahDinas: diRumahDinas,
      rumahDinasNama: stT ? stT.nama : '',
      pakaiGojek: pakaiGojek,
      waktunyaBoarding: waktunyaBoarding,
      jamBerangkatMenit: jdwBrg,
      jamBerangkatTeks: jd.jamBerangkatTeks,
      etapeIdx: jd.etapeIdx,
      balik: jd.balik,
      sudahStandby: !!K.standby,
      teks: teksBtn
    };
  }

  /* P303: sedang bertugas di kapal (boarding / berlayar) — tidak bertemu muka dengan pasangan */
  function sedangBertugas(S) {
    var K = S && S.kapalExpress;
    return !!(K && K.aktif && (K.trip || K.standby));
  }

  /* P316: Status tempat tinggal Nahkoda saat di luar domisili:
     - Pontianak (senghi) & Bali (benoa): Rumah/Villa Dinas Perusahaan (GRATIS, akses penuh seperti rumah sendiri, suasana khas kota!)
     - Pelabuhan transit lain (Jakarta/Surabaya/Makassar): Kabin Nahkoda di dalam Kapal (desain kabin kapal + kasur, bebas akses keluar!)
     - Di kota domisili sendiri: null (pakai rumah sendiri) */
  function statusTinggal(S) {
    if (!S || !S.kapalExpress || !S.kapalExpress.aktif) return null;
    var K = S.kapalExpress, M = g.KK_MARITIM;
    if (K.trip || K.pulangSementara) return null;
    var pelId = K.pelabuhanDi || 'sukabangun';
    var pObj = M && M.PELABUHAN && M.PELABUHAN[pelId];
    if (!pObj) return null;
    if (pObj.kabId && pObj.kabId === S.kota) return null;
    var isRumahDinas = (pelId === 'senghi' || pelId === 'benoa');
    var sp = spekAktif(S);
    return {
      mode: isRumahDinas ? 'rumah_dinas' : 'kabin_kapal',
      temaKota: pelId === 'benoa' ? 'bali' : pelId === 'senghi' ? 'pontianak' : 'kapal',
      nama: pelId === 'benoa' ? 'Villa Dinas Bali (Perusahaan)' : pelId === 'senghi' ? 'Rumah Dinas Pontianak (Perusahaan)' : ('Kabin Nahkoda · ' + sp.nama),
      kota: pObj.kota,
      kabId: pObj.kabId,
      provId: pObj.provId,
      pelabuhanId: pelId,
      pelabuhan: pObj.nama,
      kapalNama: sp.nama,
      gratis: true
    };
  }

  function sedangDiMess(S) {
    return statusTinggal(S);
  }

  function tanganiEventKapal(S, jenis) {
    var K = siapkan(S);
    var tr = K && K.trip;
    if (!tr || !tr.eventKapal) return 'Tidak ada insiden kabin/dek yang perlu ditangani saat ini.';
    var ev = tr.eventKapal;
    if (jenis && ev.jenis !== jenis) return 'Aksi tidak sesuai insiden aktif.';
    tr.eventKapal = null;
    if (ev.jenis === 'mabuk') {
      K.rating = Math.min(5.0, Math.round(((K.rating || 4.8) + 0.04) * 100) / 100);
      return { ok: true, teks: '💊 ABK langsung membagikan Antimo, teh hangat & kantong plastik! Penumpang kembali nyaman (Rating +0.04).' };
    }
    K.rating = Math.min(5.0, Math.round(((K.rating || 4.8) + 0.03) * 100) / 100);
    return { ok: true, teks: '🛡️ ABK cepat menutup dek bagasi terbuka dengan terpal anti-air! Semua koper penumpang aman kering.' };
  }

  function aturGasSungai(S, kmh) {
    var tr = S && S.kapalExpress && S.kapalExpress.trip;
    if (!tr) return false;
    tr.mesinSungaiKmh = Math.max(0, Math.min(15, Math.round((+kmh || 0) * 2) / 2));
    return true;
  }

  function aturMesinUtama(S, jml) {
    var tr = S && S.kapalExpress && S.kapalExpress.trip;
    if (!tr) return false;
    var n = Math.max(0, Math.min(4, parseInt(jml, 10) || 0));
    if (n > 0 && tr.zona === 'sungai') {
      tr.mesinUtama = 0;
      return '🏞️ Masih di alur sungai (batas aman 15 km/j). Gunakan slider Mesin Sungai dulu — Mesin Utama bisa dinyalakan begitu keluar muara ke laut lepas!';
    }
    if (tr.overheat && n > (tr.kapalSeri === 3 ? 3 : 2)) return '🔥 Mesin sedang hangat (' + Math.round(tr.suhuC) + '°C)! Tunggu turun di bawah 85°C sebelum nyalakan ' + (tr.kapalSeri === 3 ? '4' : '3–4') + ' mesin.';
    tr.mesinUtama = n;
    var vTarget = (g.KK_MARITIM && g.KK_MARITIM.kecepatanUtama) ? g.KK_MARITIM.kecepatanUtama(tr.ruteId, n) : (g.KK_MARITIM.KECEPATAN_MESIN.utama[n] || 55);
    return { ok: true, teks: n === 0 ? '⚙️ Semua mesin utama dimatikan (mode Mesin Sungai).' : '🔥 ' + n + ' Mesin Utama ' + (tr.kapalSeri === 3 ? 'Seri 3' : 'V2') + ' AKTIF (target ' + vTarget + ' km/j di laut lepas).' };
  }

  function aturKemudi(S, lvl) {
    var tr = S && S.kapalExpress && S.kapalExpress.trip;
    if (!tr) return false;
    tr.kemudi = 0;
    return true;
  }

  function toggleSorot(S) {
    var tr = S && S.kapalExpress && S.kapalExpress.trip;
    if (!tr) return false;
    tr.sorot = !tr.sorot;
    return { ok: true, teks: tr.sorot ? '🔦 Lampu sorot haluan DINYALAKAN (jarak pandang malam/kabut meningkat).' : '🔦 Lampu sorot haluan dimatikan.' };
  }

  function aturCepat(S, mult) {
    var tr = S && S.kapalExpress && S.kapalExpress.trip;
    if (!tr) return false;
    tr.mult = mult === 4 ? 4 : mult === 2 ? 2 : 1;
    return true;
  }

  function bunyikanKlakson(S) {
    var tr = S && S.kapalExpress && S.kapalExpress.trip;
    if (!tr) return false;
    tr.klaksonCd = 6;
    return { ok: true, teks: '📣 HOOONK! Klakson kapal berbunyi nyaring menyapa warga pesisir & perahu sekitar.' };
  }

  /* P287: Lokasi aktual pemain saat aktif sebagai Nahkoda (agar kartu HUD di atas ikut pindah ke Pontianak / Ketapang / perairan!) */
  var INFO_PEL_HUD = {
    sukabangun:        { desa: 'Pelabuhan Sukabangun',     kecNama: 'Delta Pawan, Ketapang',           kabId: 'ketapang' },
    senghi:            { desa: 'Pelabuhan Senghi',         kecNama: 'Pontianak Kota, Pontianak',       kabId: 'pontianak' },
    tgpriok:           { desa: 'Pelabuhan Tanjung Priok',  kecNama: 'Tanjung Priok, Jakarta Utara',    kabId: 'jakut' },
    tgperak:           { desa: 'Pelabuhan Tanjung Perak',  kecNama: 'Pabean Cantian, Surabaya',        kabId: 'surabaya' },
    soekarnohatta_mks: { desa: 'Pelabuhan Soekarno-Hatta', kecNama: 'Wajo, Makassar',                  kabId: 'makassar' },
    benoa:             { desa: 'Pelabuhan Benoa',          kecNama: 'Denpasar Selatan, Bali',          kabId: 'denpasar' }
  };

  function lokasiSekarang(S) {
    if (!S || !S.kapalExpress || !S.kapalExpress.aktif) return null;
    var K = S.kapalExpress, M = g.KK_MARITIM;
    if (!K.trip && K.pulangSementara) return null;
    if (K.trip) {
      var tr = K.trip;
      var sg = tr.segmen && tr.segmen[tr.idxSeg];
      var lblSeg = (sg && sg.dari && sg.dari.label) ? sg.dari.label.replace(/\s*\([^)]*\)/g, '') : (tr.zona === 'sungai' ? 'Alur Sungai' : 'Laut Lepas');
      var pctT = tr.totalKm > 0 ? (tr.kmSelesai / tr.totalKm) : 0;
      var kabNow = pctT < 0.5 ? (M && M.PELABUHAN[tr.asalId] ? M.PELABUHAN[tr.asalId].kabId : 'ketapang') : (tr.tujuanKabId || 'pontianak');
      return {
        desa: lblSeg,
        kecNama: (tr.zona === 'sungai' ? '🏞️ Sungai' : '🌊 Laut') + ' · ' + tr.asalKota + ' → ' + tr.tujuanKota,
        kabId: kabNow,
        lat: tr.lat,
        lon: tr.lon,
        pelayaran: true
      };
    }
    var pelId = K.pelabuhanDi || 'sukabangun';
    var pObj = M && M.PELABUHAN && M.PELABUHAN[pelId];
    if (INFO_PEL_HUD[pelId]) {
      return Object.assign({}, INFO_PEL_HUD[pelId], pObj ? { lat: pObj.lat, lon: pObj.lon, provId: pObj.provId } : {});
    }
    if (pObj) return { desa: pObj.nama, kecNama: pObj.kota + ', ' + pObj.provNama, kabId: pObj.kabId, provId: pObj.provId, lat: pObj.lat, lon: pObj.lon };
    return null;
  }

  function langkahBerlayar(S, dMenitRaw) {
    var kabar = [];
    if (!S || !S.kapalExpress || !S.kapalExpress.trip) return kabar;
    var K = S.kapalExpress, tr = K.trip, M = g.KK_MARITIM;
    if (tr.laporan) return kabar;
    /* Selama masih fase intro (lepas tali / view kabin Ekonomi-VIP-VVIP), kapal belum melaju jauh */
    if (tr.fase && tr.fase !== 'berlayar') return kabar;

    /* P293: Sinkron kecepatan waktu 1x normal dari main.js */
    var dMenit = Math.max(0.001, dMenitRaw || 0);
    var dJam = dMenit / 60;
    tr.menitJalan += dMenit;
    if (tr.klaksonCd > 0) tr.klaksonCd = Math.max(0, tr.klaksonCd - dMenit);

    /* 1. Tentukan segmen & zona aktif (sungai / laut) — TANPA auto-nyalakan mesin 2! Kontrol mesin 100% di pemain */
    var sg = tr.segmen[tr.idxSeg] || tr.segmen[tr.segmen.length - 1];
    var zonaBaru = sg ? sg.zona : 'laut';
    if (zonaBaru !== tr.zona) {
      tr.zona = zonaBaru;
      if (zonaBaru === 'laut') {
        kabar.push('🌊 Keluar muara menuju LAUT LEPAS! Kontrol mesin penuh di tanganmu — silakan nyalakan 1–4 Mesin Utama saat siap.');
      } else {
        if (tr.mesinUtama > 0) tr.mesinUtama = 0;
        kabar.push('🏞️ Memasuki ALUR SUNGAI! Mesin Utama dimatikan — kendalikan laju kapal dengan Mesin Sungai (0–15 km/j).');
      }
    }

    /* 2. Hitung target SOG & akselerasi HALUS (tidak pernah melompat saat ganti zona / mesin!) */
    var vUtamaNow = M.kecepatanUtama ? M.kecepatanUtama(tr.ruteId, tr.mesinUtama) : (M.KECEPATAN_MESIN.utama[tr.mesinUtama] || 55);
    var vMesin = (tr.zona === 'laut' && tr.mesinUtama > 0) ? vUtamaNow : (tr.mesinSungaiKmh || 0);
    if (tr.solarL <= 0) { vMesin = Math.min(vMesin, 12); tr.mesinUtama = 0; }
    var targetSog = M.hitungKecepatanEfektif(vMesin, sg ? sg.bearing : tr.heading, tr.zona, tr.cuaca);
    var lerpSog = Math.min(1, dMenit * 0.45);
    tr.sog = Math.round(((tr.sog || 0) + (targetSog - (tr.sog || 0)) * lerpSog) * 10) / 10;
    var sog = tr.sog;

    /* Suhu mesin & konsumsi solar HSD (Seri 3: 2–3 mesin jelajah aman anti-overheat, 4 mesin cepat panas, tangki 10.000 L!) */
    var isSeri3 = (tr.kapalSeri === 3);
    var targetSuhu = isSeri3
      ? (tr.mesinUtama === 4 ? 106 : tr.mesinUtama === 3 ? 88 : tr.mesinUtama === 2 ? 76 : tr.mesinUtama === 1 ? 70 : 65)
      : (tr.mesinUtama === 4 ? 108 : tr.mesinUtama === 3 ? 94 : tr.mesinUtama === 2 ? 79 : tr.mesinUtama === 1 ? 72 : 66);
    tr.suhuC += (targetSuhu - tr.suhuC) * Math.min(1, dJam * (tr.mesinUtama >= (isSeri3 ? 4 : 3) ? 1.1 : 2.4));
    if (tr.suhuC >= 103 && tr.mesinUtama >= (isSeri3 ? 4 : 3)) {
      tr.overheat = true;
      tr.mesinUtama = isSeri3 ? 3 : 2;
      kabar.push('🔥 Suhu mesin tinggi (103°C) — proteksi otomatis menurunkan ke ' + tr.mesinUtama + ' Mesin Utama agar mesin mendingin.');
    } else if (tr.overheat && tr.suhuC < 84) {
      tr.overheat = false;
      kabar.push('❄️ Suhu mesin sudah normal (<84°C). Semua 4 mesin siap digunakan lagi.');
    }
    var konsLJam = isSeri3
      ? (tr.mesinUtama === 4 ? 460 : tr.mesinUtama === 3 ? 320 : tr.mesinUtama === 2 ? 220 : tr.mesinUtama === 1 ? 115 : (tr.mesinSungaiKmh > 0 ? 24 : 3))
      : (tr.mesinUtama === 4 ? 390 : tr.mesinUtama === 3 ? 265 : tr.mesinUtama === 2 ? 165 : tr.mesinUtama === 1 ? 85 : (tr.mesinSungaiKmh > 0 ? 18 : 2));
    tr.solarL = Math.max(0, Math.round((tr.solarL - konsLJam * dJam) * 10) / 10);

    tr.radarPeringatan = '';
    tr.kapalLain = null;

    /* 3. Radio VHF Ch.16 (P317: tanpa event Antimo/tutup terpal — urusan penumpang & bagasi ditangani otomatis oleh ABK/Pramugari, bukan tugas Nahkoda!) */
    if (typeof tr.vhfCd === 'number') {
      tr.vhfCd -= dMenit;
      if (tr.vhfCd <= 0) {
        tr.vhfCd = 45 + Math.random() * 30;
        tr.vhfPesan = '📻 ' + PESAN_VHF[Math.floor(Math.random() * PESAN_VHF.length)];
      }
    }
    tr.eventKapal = null;

    /* 4. Gerakkan posisi kapal presisi sepanjang segmen GPS & hitung jarak ke muara/sungai terdekat */
    var dKm = sog * dJam;
    tr.kmSelesai = Math.min(tr.totalKm, tr.kmSelesai + dKm);
    tr.kmDiSeg += dKm;
    while (tr.idxSeg < tr.segmen.length - 1 && tr.kmDiSeg >= tr.segmen[tr.idxSeg].km) {
      tr.kmDiSeg -= tr.segmen[tr.idxSeg].km;
      tr.idxSeg++;
    }
    var sgNow = tr.segmen[tr.idxSeg];
    if (sgNow) {
      var fr = Math.max(0, Math.min(1, tr.kmDiSeg / Math.max(0.1, sgNow.km)));
      tr.lat = sgNow.dari.lat + (sgNow.ke.lat - sgNow.dari.lat) * fr;
      tr.lon = sgNow.dari.lon + (sgNow.ke.lon - sgNow.dari.lon) * fr;
      tr.heading = sgNow.bearing;
    }
    /* Hitung jarak ke segmen sungai terdekat (untuk tampilan laut lepas murni tanpa daratan!) */
    if (tr.zona === 'sungai') {
      tr.jarakKeSungaiKm = 0;
    } else {
      var kmDariSgBelakang = tr.kmDiSeg;
      for (var bi = tr.idxSeg - 1; bi >= 0; bi--) {
        if (tr.segmen[bi].zona === 'sungai') break;
        kmDariSgBelakang += tr.segmen[bi].km;
      }
      var kmKeSgDepan = Math.max(0, (sgNow ? sgNow.km : 0) - tr.kmDiSeg);
      for (var fi = tr.idxSeg + 1; fi < tr.segmen.length; fi++) {
        if (tr.segmen[fi].zona === 'sungai') break;
        kmKeSgDepan += tr.segmen[fi].km;
      }
      tr.jarakKeSungaiKm = Math.round(Math.min(kmDariSgBelakang, kmKeSgDepan) * 10) / 10;
    }

    /* 5. Auto-Sandar Pelabuhan Tujuan! (Realistis: Gaji murni per trip + titipan dokumen, TANPA bonus lomba/komisi kantin!) */
    if (tr.kmSelesai >= tr.totalKm - 0.35) {
      tr.status = 'sandar';
      tr.fase = 'sandar';
      tr.kmSelesai = tr.totalKm;
      tr.mesinUtama = 0;
      tr.mesinSungaiKmh = 0;
      tr.sog = 0;
      tr.eventKapal = null;
      var misiBonus = tr.misiKhusus ? (tr.misiKhusus.bonus || TUNJANGAN.bonusMisi) : 0;
      /* P297: rute Ketapang↔Pontianak digaji per PP — cair saat kembali ke Ketapang (pelabuhan asal rute) */
      var rtG = (g.KK_MARITIM && g.KK_MARITIM.RUTE_LAUT && g.KK_MARITIM.RUTE_LAUT[K.ruteId]) || null;
      var gajiCair = tr.gajiTrip;
      if (K.ruteId === 'sukabangun_senghi' && rtG && tr.tujuanId !== rtG.asal) gajiCair = 0;
      tr.gajiCair = gajiCair;
      var bersihBank = gajiCair + misiBonus;
      var titipanRp = tr.titipanRp || 0;
      if (bersihBank > 0) _masukBank(S, bersihBank, gajiCair > 0 ? 'Gaji PP Nahkoda ' + tr.tujuanKota + ' (kembali)' : 'Bonus Misi Nahkoda');
      if (titipanRp > 0) _masukDompet(S, titipanRp);
      K.totalTrip = (K.totalTrip || 0) + 1;
      K.totalGaji = (K.totalGaji || 0) + bersihBank + titipanRp;
      if (tr.titipanJml) K.totalTitipan = (K.totalTitipan || 0) + tr.titipanJml;
      var hBrgTrip = tr.hariBerangkat || S.hari || 18500; /* P309: trip dihitung pada hari BERANGKAT (trip lewat tengah malam) */
      K.hariTripTerakhir = hBrgTrip;
      K.tripHariIni = (K.hariTripHitung === hBrgTrip ? (K.tripHariIni || 0) : 0) + 1;
      K.hariTripHitung = hBrgTrip;
      K.pelabuhanDi = tr.tujuanId;
      /* P328: Penumpang Living Together / Simpanan yang ikut kapal: turun otomatis di kota tempat tinggalnya (bukan domisili), atau minta sewa rumah jika di domisili & ada istri */
      var pelLabuh = g.KK_MARITIM && g.KK_MARITIM.PELABUHAN && g.KK_MARITIM.PELABUHAN[tr.tujuanId];
      var kotaLabuh = pelLabuh && pelLabuh.kabId;
      if (kotaLabuh && Array.isArray(S.keluarga)) {
        var domisiliKp = S.kota || 'pontianak';
        var adaIstriKp = S.keluarga.some(function (k) {
          return k && (k.peran === 'istri' || k.peran === 'suami' || k.peran === 'pasangan') && (!k.ldr || !k.ldr.aktif || k.ldr.kotaId === domisiliKp);
        });
        S.keluarga.forEach(function (kl) {
          if (!kl || !kl.ikutKapal) return;
          var tmLink = (kl.temanId && g.KK_TEMAN && g.KK_TEMAN.cari) ? g.KK_TEMAN.cari(S, kl.temanId) : null;
          if (kl.kabId && kl.kabId === kotaLabuh && kotaLabuh !== domisiliKp) {
            kl.ikutKapal = false;
            kl.lokasi = 'rumah';
            if (tmLink) tmLink.ikutKapal = false;
            kabar.push('🏠 ' + kl.nama + ' turun dari kapal dan kembali tinggal di rumah di ' + (pelLabuh.kota || kotaLabuh) + '.');
          } else if (kotaLabuh === domisiliKp && adaIstriKp && (kl.peran === 'serumah' || kl.simpanan)) {
            var punyaSewaKp = !!(kl.rumahSewa && kl.rumahSewa.kabId === domisiliKp && (kl.rumahSewa.sampaiHari == null || (S.hari || 0) <= kl.rumahSewa.sampaiHari));
            if (punyaSewaKp) {
              kl.ikutKapal = false;
              kl.lokasi = 'rumah';
              if (tmLink) tmLink.ikutKapal = false;
              kabar.push('🏠 ' + kl.nama + ' turun dari kapal dan tinggal di rumah sewanya di ' + (pelLabuh.kota || domisiliKp) + '.');
            } else {
              kl.butuhSewaRumah = true;
              kabar.push('💬 ' + kl.nama + ' tetap di kapal dulu — karena di domisili ada istrimu, sewakan rumah terpisah untuknya di menu Keluarga.');
            }
          }
        });
      }
      var isTransitTrip = (tr.etapeIdx != null && (tr.totalEtape || 1) > 1);
      var ruteSelesaiPenuh = false;
      if (isTransitTrip) {
        if (tr.etapeIdx < tr.totalEtape - 1) {
          K.etapeIdx = tr.etapeIdx + 1;
          K.etapeSelesaiHari = 0; /* Masih ada etape transit berikutnya: jangan blokir boarding etape selanjutnya! */
        } else {
          ruteSelesaiPenuh = true;
          K.arahTransit = (K.arahTransit === 'balik') ? 'pergi' : 'balik';
          K.etapeIdx = 0;
          K.etapeSelesaiHari = S.hari || 18500;
        }
      }
      K.rating = Math.min(5.0, Math.round(((K.rating || 4.8) + 0.02) * 100) / 100);
      tr.laporan = {
        asalNama: tr.asalNama,
        tujuanNama: tr.tujuanNama,
        tujuanKota: tr.tujuanKota,
        kapalNama: tr.kapalNama || SPEK_KAPAL.nama,
        isTransit: isTransitTrip,
        etapeSelesai: isTransitTrip ? (tr.etapeIdx + 1) : 1,
        totalEtape: tr.totalEtape || 1,
        ruteSelesaiPenuh: ruteSelesaiPenuh,
        arahBerikut: K.arahTransit || 'pergi',
        refuelL: tr.solarMaks || 2400,
        penumpang: tr.penumpang,
        totalKm: tr.totalKm,
        durasiMenit: Math.round(tr.menitJalan),
        gajiTrip: tr.gajiTrip,
        gajiCair: gajiCair,
        misiNama: tr.misiKhusus ? tr.misiKhusus.nama : '',
        misiBonus: misiBonus,
        titipanJml: tr.titipanJml || 0,
        titipanRp: titipanRp,
        bersih: bersihBank,
        totalTunai: titipanRp,
        solarTerpakai: Math.round(tr.solarMaks - tr.solarL)
      };
      kabar.push('⚓ AUTO-SANDAR di ' + tr.tujuanNama + (isTransitTrip ? (' (Etape ' + (tr.etapeIdx + 1) + '/' + tr.totalEtape + ' · Refuel ' + tr.solarMaks.toLocaleString('id-ID') + 'L)') : '') + '! ' + (bersihBank > 0 ? ('Gaji Rp' + bersihBank.toLocaleString('id-ID') + ' masuk rekening') : 'Gaji PP cair saat kembali ke Ketapang') + (titipanRp > 0 ? (' + Rp' + titipanRp.toLocaleString('id-ID') + ' tunai titipan dokumen ke dompet.') : '.'));
    }
    return kabar;
  }

  function tutupLaporanTrip(S) {
    if (!S || !S.kapalExpress || !S.kapalExpress.trip) return false;
    S.kapalExpress.trip = null;
    return true;
  }

  /* ==========================================================================
     CANVAS DENAH KAPAL EXPRESS REAL-TIME (224 KURSI: EKONOMI 120, VIP 64, VVIP 40)
     ========================================================================== */
  function _rr(ctx, x, y, w, h, r, fill, stroke) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.2; ctx.stroke(); }
  }

  function _gambarBlokKursi(ctx, x0, y0, lebarDek, panjangBlok, baris, arrKursi, warnaIsi, labelKelas) {
    /* Orientasi horizontal: kiri = buritan, kanan = haluan (agar panjang kapal proporsional di layar HP!) */
    var stepX = panjangBlok / baris;
    var padY = 5;
    var lorongH = 14;
    var sisiH = (lebarDek - padY * 2 - lorongH) / 2;
    var kursiH = (sisiH - 3) / 4;
    var padK = baris > 18 ? 1.1 : 2.6;
    var kursiW = Math.max(1.8, stepX - padK);

    /* Jendela rounded gelap sepanjang lambung atas & bawah tepat sejajar tiap baris! */
    for (var b = 0; b < baris; b++) {
      var bx = x0 + b * stepX;
      var jW = Math.max(1.6, stepX - (baris > 18 ? 1.0 : 2.4));
      _rr(ctx, bx + 0.6, y0 - 3.5, jW, 3.2, 1.0, '#0f172a');
      _rr(ctx, bx + 0.6, y0 + lebarDek + 0.3, jW, 3.2, 1.0, '#0f172a');

      /* 4 kursi sisi kiri (atas di denah) + 4 kursi sisi kanan (bawah di denah) */
      for (var k = 0; k < 4; k++) {
        var idxL = b * 8 + k;
        var idxR = b * 8 + 4 + k;
        var isiL = arrKursi ? !!arrKursi[idxL] : false;
        var isiR = arrKursi ? !!arrKursi[idxR] : false;
        var yL = y0 + padY + k * (kursiH + 0.9);
        var yR = y0 + padY + sisiH + lorongH + k * (kursiH + 0.9);
        _rr(ctx, bx + 0.6, yL, kursiW, kursiH, 1.0, isiL ? warnaIsi : '#cbd5e1');
        _rr(ctx, bx + 0.6, yR, kursiW, kursiH, 1.0, isiR ? warnaIsi : '#cbd5e1');
      }
    }
    /* Lorong tengah + label kelas */
    ctx.fillStyle = 'rgba(241,245,249,0.85)';
    ctx.fillRect(x0, y0 + padY + sisiH + 1, panjangBlok, lorongH - 2);
    ctx.font = '800 8.5px system-ui, sans-serif';
    ctx.fillStyle = '#334155';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(labelKelas, x0 + panjangBlok / 2, y0 + lebarDek / 2);
  }

  function gambarDenahKapal(canvas, S) {
    if (!canvas || !canvas.getContext) return false;
    var K = siapkan(S), st = K && K.standby;
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var W = Math.max(320, canvas.clientWidth || 360);
    var H = Math.max(255, canvas.clientHeight || 265);
    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    }
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    /* Latar air pelabuhan lembut */
    var grA = ctx.createLinearGradient(0, 0, 0, H);
    grA.addColorStop(0, '#dbeafe'); grA.addColorStop(1, '#bfdbfe');
    ctx.fillStyle = grA; ctx.fillRect(0, 0, W, H);

    var padX = 14, hullW = W - padX * 2, dekH = 88;
    var yBawah = 28;
    var yAtas = 146;

    /* Helper menggambar bentuk lambung kapal aluminium (buritan rata kiri, haluan runcing kanan) */
    function gambarLambung(x, y, w, h, judul) {
      ctx.font = '800 10px system-ui, sans-serif'; ctx.fillStyle = '#0f172a'; ctx.textAlign = 'left';
      ctx.fillText(judul, x, y - 9);
      ctx.beginPath();
      ctx.moveTo(x + 6, y);
      ctx.lineTo(x + w - 42, y);
      ctx.quadraticCurveTo(x + w - 8, y + h * 0.12, x + w, y + h / 2);
      ctx.quadraticCurveTo(x + w - 8, y + h * 0.88, x + w - 42, y + h);
      ctx.lineTo(x + 6, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - 6);
      ctx.lineTo(x, y + 6);
      ctx.quadraticCurveTo(x, y, x + 6, y);
      ctx.closePath();
      ctx.fillStyle = '#f8fafc'; ctx.fill();
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 2; ctx.stroke();
    }

    /* ==================== DEK BAWAH: Ruang Mesin | Toilet L/R | Ekonomi | VIP ==================== */
    var spD = spekAktif(S);
    var tEko = spD.kelas.ekonomi.total, tVip = spD.kelas.vip.total, tVvip = spD.kelas.vvip.total;
    var bEko = spD.kelas.ekonomi.baris, bVip = spD.kelas.vip.baris, bVvip = spD.kelas.vvip.baris;
    var jEko = st ? st.jml.ekonomi : 0, jVip = st ? st.jml.vip : 0, jVvip = st ? st.jml.vvip : 0;
    gambarLambung(padX, yBawah, hullW, dekH, 'DEK BAWAH · Mesin + Toilet + Ekonomi (' + jEko + '/' + tEko + ') + VIP (' + jVip + '/' + tVip + ')');

    var xEng = padX + 4, wEng = hullW * 0.13;
    var xWc = xEng + wEng + 2, wWc = hullW * 0.08;
    var xEko = xWc + wWc + 3, wEko = hullW * 0.43;
    var xVip = xEko + wEko + 4, wVip = hullW * 0.23;

    /* Ruang Mesin (4 mesin utama + 1 mesin tunggal sungai) */
    _rr(ctx, xEng, yBawah + 5, wEng, dekH - 10, 4, '#334155', '#1e293b');
    ctx.fillStyle = '#94a3b8';
    for (var em = 0; em < 4; em++) ctx.fillRect(xEng + 5, yBawah + 12 + em * 13, wEng - 10, 8);
    ctx.fillStyle = '#38bdf8'; ctx.fillRect(xEng + 7, yBawah + dekH - 18, wEng - 14, 7); /* 1 mesin sungai */
    ctx.font = '700 7px system-ui, sans-serif'; ctx.fillStyle = '#f8fafc'; ctx.textAlign = 'center';
    ctx.fillText('MESIN', xEng + wEng / 2, yBawah + dekH / 2);

    /* Toilet Kiri & Toilet Kanan tepat di belakang kursi terakhir Ekonomi */
    _rr(ctx, xWc, yBawah + 6, wWc, 26, 3, '#e0f2fe', '#0284c7');
    _rr(ctx, xWc, yBawah + dekH - 32, wWc, 26, 3, '#fce7f3', '#db2777');
    ctx.font = '800 7px system-ui, sans-serif'; ctx.fillStyle = '#0369a1';
    ctx.fillText('WC', xWc + wWc / 2, yBawah + 19);
    ctx.fillStyle = '#be185d';
    ctx.fillText('WC', xWc + wWc / 2, yBawah + dekH - 19);

    /* Ekonomi & VIP dinamis sesuai seri kapal */
    _gambarBlokKursi(ctx, xEko, yBawah + 2, dekH - 4, wEko, bEko, st && st.kursi.ekonomi, spD.kelas.ekonomi.warnaIsi, 'EKONOMI ' + bEko + '×8');
    ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(xVip - 2, yBawah + 4); ctx.lineTo(xVip - 2, yBawah + dekH - 4); ctx.stroke();
    _gambarBlokKursi(ctx, xVip, yBawah + 2, dekH - 4, wVip, bVip, st && st.kursi.vip, spD.kelas.vip.warnaIsi, 'VIP ' + bVip + '×8');

    /* ==================== DEK ATAS: Knalpot | Bagasi Terbuka Berpagar | VVIP | Pintu 2 Lapis | Kemudi ==================== */
    gambarLambung(padX, yAtas, hullW, dekH, 'DEK ATAS · Knalpot + Bagasi Terbuka + VVIP (' + jVvip + '/' + tVvip + ') + Kemudi');

    /* Cerobong Knalpot tepat di atas Ruang Mesin */
    _rr(ctx, xEng + 4, yAtas + 14, wEng - 8, 22, 4, '#475569', '#0f172a');
    _rr(ctx, xEng + 4, yAtas + dekH - 36, wEng - 8, 22, 4, '#475569', '#0f172a');
    ctx.font = '700 6.5px system-ui, sans-serif'; ctx.fillStyle = '#f8fafc'; ctx.textAlign = 'center';
    ctx.fillText('KNLP', xEng + wEng / 2, yAtas + 25);
    ctx.fillText('KNLP', xEng + wEng / 2, yAtas + dekH - 25);

    /* Dek Bagasi Terbuka Berpagar (tepat di atas dek Ekonomi + toilet) */
    var xBag = xWc, wBag = wWc + wEko + 3;
    _rr(ctx, xBag, yAtas + 5, wBag, dekH - 10, 4, '#e2e8f0', '#64748b');
    ctx.save(); ctx.setLineDash([4, 3]); ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.6;
    ctx.strokeRect(xBag + 2, yAtas + 7, wBag - 4, dekH - 14);
    ctx.restore();
    /* Tumpukan bagasi penumpang di dek terbuka (muncul saat boarding) */
    if (st && st.bagasiKg > 0) {
      var nBox = Math.min(18, Math.max(4, Math.floor(st.bagasiKg / 180)));
      for (var bx = 0; bx < nBox; bx++) {
        var cxB = xBag + 10 + (bx % 6) * ((wBag - 24) / 6);
        var cyB = yAtas + 14 + Math.floor(bx / 6) * 20;
        _rr(ctx, cxB, cyB, 13, 12, 2, ['#b45309', '#0369a1', '#475569', '#0f766e'][bx % 4], '#1e293b');
      }
    }
    ctx.font = '800 8px system-ui, sans-serif'; ctx.fillStyle = '#334155'; ctx.textAlign = 'center';
    ctx.fillText('DEK BAGASI TERBUKA (BERPAGAR)' + (st ? ' · ' + st.bagasiKg + ' kg' : ''), xBag + wBag / 2, yAtas + dekH - 12);

    /* Kabin VVIP (tepat di atas dek VIP) */
    var xVvip = xVip, wVvip = wVip * 0.68;
    _gambarBlokKursi(ctx, xVvip, yAtas + 2, dekH - 4, wVvip, bVvip, st && st.kursi.vvip, spD.kelas.vvip.warnaIsi, 'VVIP ' + bVvip + '×8');

    /* Pintu 2 Lapis (Pintu Besi + Pintu Kayu) menuju Ruang Kemudi! */
    var xPintu = xVvip + wVvip + 2;
    ctx.fillStyle = '#475569'; ctx.fillRect(xPintu, yAtas + 8, 3, dekH - 16);      /* Lapis 1: Pintu Besi */
    ctx.fillStyle = '#92400e'; ctx.fillRect(xPintu + 3.5, yAtas + 8, 3, dekH - 16); /* Lapis 2: Pintu Kayu */

    /* Ruang Kemudi (Wheelhouse) paling depan */
    var xKem = xPintu + 8, wKem = Math.max(24, (padX + hullW - 10) - xKem);
    _rr(ctx, xKem, yAtas + 14, wKem - 4, dekH - 28, 6, '#1e293b', '#0f172a');
    ctx.font = '800 7.5px system-ui, sans-serif'; ctx.fillStyle = '#38bdf8'; ctx.textAlign = 'center';
    ctx.fillText('KEMUDI', xKem + (wKem - 4) / 2, yAtas + dekH / 2 - 4);
    ctx.fillStyle = '#fde047'; ctx.font = '700 6.5px system-ui, sans-serif';
    ctx.fillText('2-LAPIS', xKem + (wKem - 4) / 2, yAtas + dekH / 2 + 8);

    /* Legenda bawah */
    ctx.font = '700 8.5px system-ui, sans-serif'; ctx.textAlign = 'left';
    ctx.fillStyle = '#0284c7'; ctx.fillRect(padX, H - 17, 10, 9); ctx.fillStyle = '#0f172a'; ctx.fillText('Eko (' + jEko + '/' + tEko + ')', padX + 13, H - 12);
    ctx.fillStyle = '#0f766e'; ctx.fillRect(padX + 90, H - 17, 10, 9); ctx.fillStyle = '#0f172a'; ctx.fillText('VIP (' + jVip + '/' + tVip + ')', padX + 103, H - 12);
    ctx.fillStyle = '#d97706'; ctx.fillRect(padX + 170, H - 17, 10, 9); ctx.fillStyle = '#0f172a'; ctx.fillText('VVIP (' + jVvip + '/' + tVvip + ')', padX + 183, H - 12);
    ctx.fillStyle = '#cbd5e1'; ctx.fillRect(padX + 252, H - 17, 10, 9); ctx.fillStyle = '#475569'; ctx.fillText('Kosong', padX + 265, H - 12);
    return true;
  }

  /* P318: Countdown live keberangkatan kapal untuk HUD + daftar jadwal lengkap Senin–Jumat */
  function _fmtDurasiPendek(menitTotal) {
    var m = Math.max(0, Math.round(menitTotal || 0));
    var j = Math.floor(m / 60), s = m % 60;
    if (j >= 24) {
      var hr = Math.floor(j / 24), sj = j % 24;
      return hr + 'h ' + sj + 'j';
    }
    return j > 0 ? (j + 'j ' + s + 'm') : (s + 'm');
  }
  function _fmtJamHHMM(mn) {
    var m2 = ((Math.round(mn) % 1440) + 1440) % 1440;
    return ('0' + Math.floor(m2 / 60)).slice(-2) + ':' + ('0' + (m2 % 60)).slice(-2);
  }
  function infoHudKapal(S) {
    var K = S && S.kapalExpress;
    if (!K || !K.aktif) return null;
    var M = g.KK_MARITIM;
    var jd = infoJadwalHariIni(S);
    if (!jd) return null;
    var nmAs = jd.asal ? (jd.asal.kota || jd.asal.nama) : 'Dermaga';
    var nmTj = jd.tujuan ? (jd.tujuan.kota || jd.tujuan.nama) : 'Tujuan';
    if (!K.trip && K.pulangSementara) return null;
    if (K.trip) {
      var tr = K.trip;
      var sisaKm = Math.max(0, (tr.totalKm || tr.jarakKm || 0) - (tr.kmSelesai || tr.tempuhKm || 0));
      var spd = Math.max(12, tr.sog || tr.kecepatanKmh || tr.kecepatan || 45);
      var sisaMnt = Math.round((sisaKm / spd) * 60);
      var tjTr = (M && M.PELABUHAN && M.PELABUHAN[tr.tujuanId || tr.tujuan]) ? M.PELABUHAN[tr.tujuanId || tr.tujuan].kota : nmTj;
      return {
        status: 'berlayar',
        segera: false,
        teks: '🚢 Berlayar → ' + tjTr + ' · sisa ' + _fmtDurasiPendek(sisaMnt)
      };
    }
    if (K.standby) {
      var selSt = Math.max(0, (jd.jamBerangkatMenit || 480) - (S.menit || 0));
      return {
        status: 'boarding',
        segera: true,
        teks: selSt > 0
          ? ('⚓ Boarding ' + nmAs + '→' + nmTj + ' · ' + _fmtDurasiPendek(selSt) + ' lagi')
          : ('⚓ Siap Berangkat! ' + nmAs + '→' + nmTj)
      };
    }
    if (masaMaintenance(S)) {
      return { status: 'libur', segera: false, teks: '🛠️ Kapal Maintenance · Berlayar 27 Jan' };
    }
    var NM_HARI = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
    var dowNow = (g.KK_KAL && g.KK_KAL.tgl) ? g.KK_KAL.tgl(S.hari || 18500).dow : 1;
    var Jd = jadwalRute(K, jd.rute);
    var hariAktif = (Jd && Jd.hari && Jd.hari.length) ? Jd.hari : [1, 2, 3, 4, 5];
    var mNow = typeof S.menit === 'number' ? S.menit : 480;
    if (!jd.isMinggu && !jd.sedangCuti && !jd.sudahTripHariIni) {
      var sel = jd.jamBerangkatMenit - mNow;
      if (sel > 90) {
        return {
          status: 'tunggu',
          segera: false,
          teks: '🚢 Kapal ' + _fmtDurasiPendek(sel) + ' lagi (' + jd.jamBerangkatTeks + ' · ' + nmAs + '→' + nmTj + ')'
        };
      }
      if (sel > 0) {
        return {
          status: 'boarding_buka',
          segera: true,
          teks: '⚓ Boarding! Kapal ' + _fmtDurasiPendek(sel) + ' lagi (' + jd.jamBerangkatTeks + ' · ' + nmAs + '→' + nmTj + ')'
        };
      }
      return {
        status: 'siap',
        segera: true,
        teks: '🚢 Jadwal ' + jd.jamBerangkatTeks + ' (' + nmAs + '→' + nmTj + ') · Tap Boarding!'
      };
    }
    /* Cari hari kerja berikutnya (1..7 hari ke depan) */
    var offsetH = 1;
    for (var dOff = 1; dOff <= 7; dOff++) {
      var dNext = (dowNow + dOff) % 7;
      if (hariAktif.indexOf(dNext) >= 0) { offsetH = dOff; break; }
    }
    var dowNext = (dowNow + offsetH) % 7;
    var totalMntNext = (offsetH * 1440) - mNow + (jd.jamBerangkatMenit || 480);
    return {
      status: 'berikutnya',
      segera: false,
      teks: '🚢 Berikutnya: ' + NM_HARI[dowNext] + ' ' + jd.jamBerangkatTeks + ' (' + nmAs + '→' + nmTj + ') · ' + _fmtDurasiPendek(totalMntNext) + ' lagi'
    };
  }

  function daftarJadwalMingguan(S) {
    var K = siapkan(S), M = g.KK_MARITIM;
    var jd = infoJadwalHariIni(S);
    if (!jd || !jd.rute) return [];
    var rt = jd.rute;
    var PL = (M && M.PELABUHAN) || {};
    if (jd.isTransit && rt.etape && rt.etape.length) {
      var balik = !!jd.balik;
      var listEt = balik ? rt.etape.slice().reverse() : rt.etape.slice();
      var hariLabel = balik
        ? ['Senin', 'Selasa', 'Rabu', 'Kamis → Jumat']
        : ['Senin', 'Selasa', 'Rabu', 'Kamis → Jumat'];
      return listEt.map(function (et, idx) {
        var asId = balik ? et.ke : et.dari;
        var tjId = balik ? et.dari : et.ke;
        var jamM = balik ? (et.jamBalik || 420) : (et.jamPergi || 420);
        return {
          hari: hariLabel[idx] || ('Etape ' + (idx + 1)),
          jam: _fmtJamHHMM(jamM),
          rute: (PL[asId] ? PL[asId].kota : asId) + ' → ' + (PL[tjId] ? PL[tjId].kota : tjId),
          ket: balik ? (et.ketBalik || '') : (et.ketPergi || ''),
          aktif: idx === (jd.etapeIdx || 0),
          selesai: idx < (jd.etapeIdx || 0)
        };
      });
    }
    var Jd = jadwalRute(K, rt);
    var NM_PANJANG = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    var dowNow = (g.KK_KAL && g.KK_KAL.tgl) ? g.KK_KAL.tgl(S.hari || 18500).dow : 1;
    var nAs = PL[rt.asal] ? PL[rt.asal].kota : rt.asal;
    var nTj = PL[rt.tujuan] ? PL[rt.tujuan].kota : rt.tujuan;
    var urutH = [1, 2, 3, 4, 5, 6, 0].filter(function (d) { return (Jd.hari || [1, 2, 3, 4, 5]).indexOf(d) >= 0; });
    return urutH.map(function (d) {
      return {
        hari: NM_PANJANG[d],
        jam: _fmtJamHHMM(Jd.out) + ' & ' + _fmtJamHHMM(Jd.balik),
        rute: nAs + ' ↔ ' + nTj + ' (PP)',
        ket: 'Berangkat ' + _fmtJamHHMM(Jd.out) + ' · Balik ' + _fmtJamHHMM(Jd.balik),
        aktif: d === dowNow,
        selesai: false
      };
    });
  }

  g.KK_KAPAL = {
    SPEK_KAPAL: SPEK_KAPAL,
    SPEK_KAPAL_SERI3: SPEK_KAPAL_SERI3,
    spekAktif: spekAktif,
    PANGKAT: PANGKAT,
    TUNJANGAN: TUNJANGAN,
    pangkatDariTrip: pangkatDariTrip,
    isHariMinggu: isHariMinggu,
    alasanLiburPelayaran: alasanLiburPelayaran,
    ketLibur: ketLibur,
    aturJadwal: aturJadwal,
    jadwalRute: jadwalRute,
    masaMaintenance: masaMaintenance,
    siapkan: siapkan,
    aktif: aktif,
    lamarNahkoda: lamarNahkoda,
    berhentiNahkoda: berhentiNahkoda,
    ambilCuti: ambilCuti,
    klaimKesehatan: klaimKesehatan,
    terimaTitipan: terimaTitipan,
    istirahatMess: istirahatMess,
    pilihRuteTugas: pilihRuteTugas,
    infoJadwalHariIni: infoJadwalHariIni,
    mulaiStandbyBoarding: mulaiStandbyBoarding,
    urusSyahbandar: urusSyahbandar,
    mulaiBerlayar: mulaiBerlayar,
    aturGasSungai: aturGasSungai,
    aturMesinUtama: aturMesinUtama,
    aturKemudi: aturKemudi,
    toggleSorot: toggleSorot,
    aturCepat: aturCepat,
    bunyikanKlakson: bunyikanKlakson,
    tanganiEventKapal: tanganiEventKapal,
    lokasiSekarang: lokasiSekarang,
    langkahIntro: langkahIntro,
    lewatiIntro: lewatiIntro,
    statusDinasHariIni: statusDinasHariIni,
    statusTinggal: statusTinggal,
    sedangDiMess: sedangDiMess,
    sedangBertugas: sedangBertugas,
    daftarKru: daftarKru,
    kruPartner: kruPartner,
    ngobrolKru: ngobrolKru,
    daftarSimpanan: daftarSimpanan,
    jadikanSimpanan: jadikanSimpanan,
    lepasSimpanan: lepasSimpanan,
    bayarBiayaSimpanan: bayarBiayaSimpanan,
    aturBiayaSimpanan: aturBiayaSimpanan,
    simpananAktifDiRuangan: simpananAktifDiRuangan,
    simpananAktifDiRuanganList: simpananAktifDiRuanganList,
    pasanganSahIkutDiKapal: pasanganSahIkutDiKapal,
    infoHudKapal: infoHudKapal,
    daftarJadwalMingguan: daftarJadwalMingguan,
    langkahBerlayar: langkahBerlayar,
    tutupLaporanTrip: tutupLaporanTrip,
    gantiHari: gantiHari,
    gambarDenahKapal: gambarDenahKapal
  };
})(typeof window !== 'undefined' ? window : this);
