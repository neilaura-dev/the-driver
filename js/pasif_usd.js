/* js/pasif_usd.js — Penghasilan Pasif USD Realistis ($1–$300/bulan, Variatif, Modal Tinggi)
   1. Sewa Server Cloud / Micro-SaaS Internasional (modal Rp55jt–Rp160jt + biaya listrik/maintenance bulanan)
   2. Royalti Musik Lo-Fi & E-Book Global (Spotify / Amazon KDP) (wajib Setup Studio Rp35jt–Rp75jt + biaya rilis & iklan) */
(function (g) {
  'use strict';

  var KURS_USD = 15500;
  var FEE_SWIFT = 0.05; /* potongan transfer antarbank internasional 5% */

  var SERVER_TIERS = [
    {
      id: 'srv_mini',
      nama: 'Mini Home Server & Fiber Dedicated',
      ikon: '🖥️',
      modal: 55000000,
      listrikBln: 450000,
      minUsd: 12,
      maxUsd: 75,
      ket: 'Node server rumahan 24 jam + IP publik. Hasil pasif variatif $12–$75/bln.'
    },
    {
      id: 'srv_rack',
      nama: 'Rak Server Workstation & UPS Backup',
      ikon: '🗄️',
      modal: 95000000,
      listrikBln: 850000,
      minUsd: 45,
      maxUsd: 180,
      ket: 'Server rack dual-CPU untuk klien SaaS luar negeri. Hasil pasif $45–$180/bln.'
    },
    {
      id: 'srv_cluster',
      nama: 'Micro-SaaS Cluster Multi-Region',
      ikon: '🌐',
      modal: 160000000,
      listrikBln: 1450000,
      minUsd: 95,
      maxUsd: 300,
      ket: 'Infrastruktur cluster berkapasitas tinggi untuk pasar global. Hasil pasif $95–$300/bln.'
    }
  ];

  var STUDIO_TIERS = [
    {
      id: 'std_home',
      nama: 'Setup Studio Audio & Laptop Produksi',
      ikon: '🎧',
      modal: 35000000,
      maksKarya: 3,
      multRoyalti: 1.0,
      ket: 'Audio interface, mic kondensor, & laptop editing untuk rilis musik Lo-Fi / E-Book (maks 3 karya).'
    },
    {
      id: 'std_pro',
      nama: 'Studio Mastering & Publishing Pro',
      ikon: '🎹',
      modal: 75000000,
      maksKarya: 6,
      multRoyalti: 1.35,
      ket: 'Ruang akustik kedap suara & lisensi mastering pro (maks 6 karya aktif, royalti +35%).'
    }
  ];

  var KATALOG_KARYA = [
    { id: 'k_lofi_rain', jenis: 'Musik Spotify', ikon: '🌧️', nama: 'Midnight Borneo Lo-Fi Beats', biaya: 8500000, minUsd: 2, maxUsd: 38, ket: 'Album musik Lo-Fi instrumental untuk pendengar belajar/kerja global.' },
    { id: 'k_lofi_cafe', jenis: 'Musik Spotify', ikon: '☕', nama: 'Coffee Shop Jazz & Chill Vol.1', biaya: 11500000, minUsd: 4, maxUsd: 46, ket: 'Playlist kafe santai berpeluang masuk kurasi Spotify luar negeri.' },
    { id: 'k_ebook_travel', jenis: 'E-Book Amazon KDP', ikon: '📘', nama: 'Southeast Asia Hidden Trails Guide', biaya: 9500000, minUsd: 1, maxUsd: 35, ket: 'Panduan wisata Asia Tenggara berbahasa Inggris di Amazon Kindle.' },
    { id: 'k_ebook_tech', jenis: 'E-Book Amazon KDP', ikon: '📗', nama: 'Practical Side-Hustle Blueprint', biaya: 14500000, minUsd: 5, maxUsd: 52, ket: 'E-Book bisnis & produktivitas digital untuk pembaca AS/Eropa.' },
    { id: 'k_sfx_pack', jenis: 'Musik & Audio Pack', ikon: '🎼', nama: 'Tropical Nature Ambience & SFX', biaya: 12000000, minUsd: 3, maxUsd: 42, ket: 'Paket audio hujan & alam tropis untuk kreator video internasional.' },
    { id: 'k_ebook_novel', jenis: 'E-Book Amazon KDP', ikon: '📙', nama: 'Cyberpunk Archipelago Novel', biaya: 18500000, minUsd: 6, maxUsd: 62, ket: 'Novel fiksi berbahasa Inggris dengan hak royalti Amazon global.' }
  ];

  function rp(n) { return 'Rp' + Math.round(n || 0).toLocaleString('id-ID'); }
  function usd(n) { return '$' + (Math.round((n || 0) * 100) / 100).toFixed(2); }
  function randFloat(min, max) { return min + Math.random() * (max - min); }
  function blnKey(hari) {
    if (g.KK_KAL && g.KK_KAL.tgl) {
      var t = g.KK_KAL.tgl(hari || 0);
      return t.y * 12 + t.m;
    }
    return Math.floor((hari || 0) / 30);
  }

  function cariServer(id) {
    for (var i = 0; i < SERVER_TIERS.length; i++) if (SERVER_TIERS[i].id === id) return SERVER_TIERS[i];
    return null;
  }
  function cariStudio(id) {
    for (var i = 0; i < STUDIO_TIERS.length; i++) if (STUDIO_TIERS[i].id === id) return STUDIO_TIERS[i];
    return null;
  }
  function cariKarya(id) {
    for (var i = 0; i < KATALOG_KARYA.length; i++) if (KATALOG_KARYA[i].id === id) return KATALOG_KARYA[i];
    return null;
  }

  function siapkan(S) {
    if (!S.pasifUsd) {
      S.pasifUsd = {
        saldoUsd: 0,
        totalCairRp: 0,
        bulanTerakhir: blnKey(S.hari || 0),
        server: null,  /* { id, nama, sehat: 100, ups: false, aktif: true, totalUsd: 0 } */
        studio: null,  /* { id, nama, maksKarya, multRoyalti } */
        karya: [],     /* [{ id, nama, jenis, ikon, minUsd, maxUsd, boostBln: 0, totalUsd: 0 }] */
        riwayat: []    /* [{ hari, srvUsd, royUsd, totalUsd, listrikRp, ket }] */
      };
    }
    var p = S.pasifUsd;
    if (!Array.isArray(p.karya)) p.karya = [];
    if (!Array.isArray(p.riwayat)) p.riwayat = [];
    if (p.bulanTerakhir == null) p.bulanTerakhir = blnKey(S.hari || 0);
    return p;
  }

  function bayarPasif(S, nom, ket) {
    if (!g.KK_UANG || !g.KK_UANG.bayarPilihan) return 'Sistem pembayaran tidak tersedia.';
    var b = g.KK_UANG.bayarPilihan(S, nom, ket, S._metodeBayar || 'bank', { rp: true, tanpaIndeks: true });
    if (b !== true && !S._metodeBayar) b = g.KK_UANG.bayarPilihan(S, nom, ket, 'dompet', { rp: true, tanpaIndeks: true });
    return b;
  }

  function beliServer(S, tierId) {
    var p = siapkan(S);
    var tier = cariServer(tierId);
    if (!tier) return 'Paket server tidak ditemukan.';
    if (p.server && p.server.id === tier.id) return 'Kamu sudah memiliki ' + tier.nama + '.';
    if (p.server) {
      var curTier = cariServer(p.server.id);
      if (curTier && curTier.modal >= tier.modal) return 'Kamu sudah memiliki paket server setara atau lebih tinggi.';
    }
    var by = bayarPasif(S, tier.modal, 'Investasi ' + tier.nama);
    if (by !== true) return by;
    var oldUsd = p.server ? (p.server.totalUsd || 0) : 0;
    var oldUps = p.server ? !!p.server.ups : false;
    p.server = {
      id: tier.id,
      nama: tier.nama,
      sehat: 100,
      ups: oldUps,
      aktif: true,
      totalUsd: oldUsd
    };
    return { ok: true, teks: tier.ikon + ' ' + tier.nama + ' resmi beroperasi! Pendapatan sewa USD ($' + tier.minUsd + '–$' + tier.maxUsd + '/bln) akan cair setiap pergantian bulan.' };
  }

  function beliUpsServer(S) {
    var p = siapkan(S);
    if (!p.server) return 'Beli paket Server Cloud terlebih dahulu.';
    if (p.server.ups) return 'UPS & Pendingin Server sudah terpasang.';
    var harga = 18000000;
    var by = bayarPasif(S, harga, 'Pasang UPS & Cooling Server Cloud');
    if (by !== true) return by;
    p.server.ups = true;
    return { ok: true, teks: '🔋 UPS Backup & Pendingin Server terpasang! Uptime server terjaga stabil saat listrik padam.' };
  }

  function rawatServer(S) {
    var p = siapkan(S);
    if (!p.server) return 'Belum memiliki server.';
    if (p.server.aktif && (p.server.sehat || 100) >= 95) return 'Kondisi server masih prima (' + Math.round(p.server.sehat) + '%) dan aktif.';
    var biaya = p.server.aktif ? 650000 : ((cariServer(p.server.id) && cariServer(p.server.id).listrikBln) || 650000);
    var by = bayarPasif(S, biaya, p.server.aktif ? 'Maintenance & Ganti Thermal Server' : 'Aktivasi Ulang & Listrik Server Cloud');
    if (by !== true) return by;
    p.server.sehat = 100;
    p.server.aktif = true;
    return { ok: true, teks: '🔧 Maintenance & aktivasi server selesai! Perangkat aktif dengan kesehatan 100%.' };
  }

  function beliStudio(S, studioId) {
    var p = siapkan(S);
    var st = cariStudio(studioId);
    if (!st) return 'Paket studio tidak ditemukan.';
    if (p.studio && p.studio.id === st.id) return 'Kamu sudah memiliki ' + st.nama + '.';
    if (p.studio && p.studio.id === 'std_pro') return 'Kamu sudah memiliki Studio Mastering & Publishing Pro.';
    var by = bayarPasif(S, st.modal, 'Investasi ' + st.nama);
    if (by !== true) return by;
    p.studio = { id: st.id, nama: st.nama, maksKarya: st.maksKarya, multRoyalti: st.multRoyalti };
    return { ok: true, teks: st.ikon + ' ' + st.nama + ' siap! Sekarang kamu bisa merilis Album Lo-Fi / E-Book Global untuk royalti USD bulanan.' };
  }

  function rilisKarya(S, karyaId) {
    var p = siapkan(S);
    if (!p.studio) return 'Wajib beli Setup Studio Audio & Laptop Produksi terlebih dahulu.';
    if (p.karya.length >= p.studio.maksKarya) {
      return 'Kapasitas studio penuh (' + p.studio.maksKarya + ' karya). Upgrade ke Studio Pro untuk merilis hingga 6 karya.';
    }
    var kat = cariKarya(karyaId);
    if (!kat) return 'Karya tidak ditemukan.';
    if (p.karya.some(function (k) { return k.id === kat.id; })) return 'Karya "' + kat.nama + '" sudah dirilis.';
    var by = bayarPasif(S, kat.biaya, 'Produksi & Rilis: ' + kat.nama);
    if (by !== true) return by;
    p.karya.push({
      id: kat.id,
      nama: kat.nama,
      jenis: kat.jenis,
      ikon: kat.ikon,
      minUsd: kat.minUsd,
      maxUsd: kat.maxUsd,
      boostBln: 0,
      totalUsd: 0
    });
    return { ok: true, teks: kat.ikon + ' "' + kat.nama + '" resmi terbit di ' + kat.jenis + '! Royalti USD ($' + kat.minUsd + '–$' + kat.maxUsd + '/bln) mengalir tiap pergantian bulan.' };
  }

  function promosiKarya(S, karyaId) {
    var p = siapkan(S);
    var kr = p.karya.filter(function (k) { return k.id === karyaId; })[0];
    if (!kr) return 'Karya tidak ditemukan.';
    if (kr.boostBln > 0) return 'Iklan untuk "' + kr.nama + '" bulan ini sudah aktif.';
    var biayaRp = Math.round(25 * KURS_USD);
    var by = bayarPasif(S, biayaRp, 'Iklan Global ($25): ' + kr.nama);
    if (by !== true) return by;
    kr.boostBln = 1;
    return { ok: true, teks: '📢 Iklan Spotify/Amazon ($25) aktif untuk "' + kr.nama + '"! Peluang royalti bulan depan meningkat.' };
  }

  function tarikUsd(S) {
    var p = siapkan(S);
    if ((p.saldoUsd || 0) < 1) return 'Saldo USD pasif minimal $1.00 untuk dicairkan ke Rekening Bank.';
    var kotorUsd = Math.round(p.saldoUsd * 100) / 100;
    var bersihUsd = Math.round(kotorUsd * (1 - FEE_SWIFT) * 100) / 100;
    var idr = Math.round(bersihUsd * KURS_USD);
    p.saldoUsd = 0;
    p.totalCairRp = (p.totalCairRp || 0) + idr;
    if (g.KK_UANG && g.KK_UANG.tambahBank) {
      g.KK_UANG.tambahBank(S, idr, 'Pencairan Pasif USD ' + usd(bersihUsd) + ' (Kurs ' + rp(KURS_USD) + ' − 5% SWIFT)', { rp: true });
    } else if (S.bank) {
      S.bank.saldo = (S.bank.saldo || 0) + idr;
    }
    return { ok: true, kotorUsd: kotorUsd, bersihUsd: bersihUsd, idr: idr, teks: '💸 ' + usd(kotorUsd) + ' dicairkan (−5% biaya SWIFT → ' + usd(bersihUsd) + ' = ' + rp(idr) + ') ke Rekening Bank!' };
  }

  /* Dipanggil tiap ganti hari; menghitung & membayar hasil pasif USD sebulan sekali saat ganti bulan */
  function gantiHari(S, nLama, nBaru) {
    var p = siapkan(S);
    var blnNow = blnKey(nBaru);
    if (blnNow === p.bulanTerakhir) return [];
    p.bulanTerakhir = blnNow;
    if (!p.server && !p.karya.length) return [];

    var srvUsd = 0, royUsd = 0, listrikRp = 0, ketParts = [];
    if (p.server && p.server.aktif) {
      var stSrv = cariServer(p.server.id);
      if (stSrv) {
        listrikRp = stSrv.listrikBln;
        var bayarListrik = false;
        if (S.bank && S.bank.saldo >= listrikRp) {
          S.bank.saldo -= listrikRp;
          if (g.KK_UANG && g.KK_UANG.catat) g.KK_UANG.catat(S, 'Listrik & Internet Server Cloud', -listrikRp, nBaru);
          else if (S.bank.mutasi) S.bank.mutasi.unshift({ n: nBaru, ket: 'Listrik & Internet Server Cloud', jml: -listrikRp });
          bayarListrik = true;
        } else if (S.uang && S.uang.dompet >= listrikRp) {
          S.uang.dompet -= listrikRp;
          bayarListrik = true;
        }
        if (!bayarListrik) {
          p.server.aktif = false;
          ketParts.push('Server mati (gagal bayar listrik ' + rp(listrikRp) + ')');
        } else {
          var sehat = Math.max(30, p.server.sehat || 100);
          var penaltiPadam = (!p.server.ups && S.rumah && S.rumah.padam) ? 0.65 : 1.0;
          var rawSrv = randFloat(stSrv.minUsd, stSrv.maxUsd) * (sehat / 100) * penaltiPadam;
          srvUsd = Math.min(300, Math.round(rawSrv * 100) / 100);
          p.server.sehat = Math.max(40, sehat - (p.server.ups ? 6 : 14));
          p.server.totalUsd = Math.round(((p.server.totalUsd || 0) + srvUsd) * 100) / 100;
          ketParts.push('Server ' + usd(srvUsd));
        }
      }
    }

    if (p.karya.length && p.studio) {
      var multSt = p.studio.multRoyalti || 1.0;
      p.karya.forEach(function (kr) {
        var boost = kr.boostBln > 0 ? 1.45 : 1.0;
        var earnK = randFloat(kr.minUsd, kr.maxUsd) * multSt * boost;
        /* Variasi algoritma pasar: kadang sepi (0.6x), kadang masuk playlist (1.35x) */
        var faktorPasar = Math.random() < 0.25 ? 0.62 : Math.random() < 0.20 ? 1.35 : 1.0;
        var hasilK = Math.max(0.5, Math.round(earnK * faktorPasar * 100) / 100);
        kr.totalUsd = Math.round(((kr.totalUsd || 0) + hasilK) * 100) / 100;
        kr.boostBln = 0;
        royUsd += hasilK;
      });
      royUsd = Math.min(250, Math.round(royUsd * 100) / 100);
      ketParts.push('Royalti ' + usd(royUsd));
    }

    var totalUsd = Math.min(550, Math.round((srvUsd + royUsd) * 100) / 100);
    p.saldoUsd = Math.round(((p.saldoUsd || 0) + totalUsd) * 100) / 100;
    p.riwayat.unshift({
      hari: nBaru,
      srvUsd: srvUsd,
      royUsd: royUsd,
      totalUsd: totalUsd,
      listrikRp: listrikRp,
      ket: ketParts.join(' · ') || 'Tidak aktif'
    });
    if (p.riwayat.length > 24) p.riwayat.length = 24;

    if (totalUsd > 0) {
      return ['💵 Pasif Income USD bulanan cair: +' + usd(totalUsd) + ' (' + ketParts.join(', ') + ')' + (listrikRp ? (' · Listrik server ' + rp(listrikRp)) : '') + '.'];
    }
    return ketParts.length ? ['⚠️ Pasif Income USD: ' + ketParts.join(', ')] : [];
  }

  g.KK_PASIF_USD = {
    KURS_USD: KURS_USD,
    FEE_SWIFT: FEE_SWIFT,
    SERVER_TIERS: SERVER_TIERS,
    STUDIO_TIERS: STUDIO_TIERS,
    KATALOG_KARYA: KATALOG_KARYA,
    siapkan: siapkan,
    beliServer: beliServer,
    beliUpsServer: beliUpsServer,
    rawatServer: rawatServer,
    beliStudio: beliStudio,
    rilisKarya: rilisKarya,
    promosiKarya: promosiKarya,
    tarikUsd: tarikUsd,
    gantiHari: gantiHari
  };
})(window);
