/* mobil_pulang.js — Ambil / kirim pulang mobil (atau pikap) yang tertinggal di kota lain (P568).
   Dua pilihan:
   1. Sopir sendiri: kamu menyetir ke kota mobil berada, lalu menyetir pulang. Biaya BBM (+ tol / tiket kapal untuk rute laut), waktu dua kali jalan.
   2. Kirim pulang (derek / ekspedisi / kapal): bayar di muka, mobil sampai di kota rumah setelah beberapa hari.
   Dipanggil dari Garasi (tab Mobil) lewat aksi pulangMobilSopir / pulangMobilKirim. */
(function (g) {
  'use strict';

  var R = function () { return g.KK_RUTE; };
  var MOB = function () { return g.KK_MOBIL; };
  var UANG = function () { return g.KK_UANG; };

  function listMobil(S) { return S.armadaMobil || (S.mobil ? [S.mobil] : []); }
  function kotaMobil(S, mb) { return (mb && mb.kotaLokasi) || S.kota; }

  function namaKota(id) { return (R() && R().nama) ? R().nama(id) : id; }

  /* Mobil yang tertinggal di kota lain (belum di kota rumah) */
  function daftarTertinggal(S) {
    return listMobil(S).map(function (mb, idx) { return { mb: mb, idx: idx }; }).filter(function (x) {
      return x.mb && kotaMobil(S, x.mb) !== S.kota;
    });
  }

  /* Hitung biaya & waktu untuk satu mobil. Mengembalikan null jika rute tidak ada. */
  function hitung(S, idx) {
    var list = listMobil(S), mb = list[idx];
    if (!mb || !R()) return null;
    var dari = kotaMobil(S, mb);
    var j = R().jalur(dari, S.kota);
    if (!j) return null;
    var listrik = mb.bbm === 'listrik';
    var km = Math.round(j.km || 0);
    var tol = j.tol || 0;
    /* Sopir sendiri: pergi-pulang */
    var bbmBiaya = listrik ? km * 2 * 700 : Math.round((km * 2) / Math.max(1, mb.kml || 10)) * 10000;
    var tiket = j.laut ? 2 * R().tarifStandar(j, mb, S) : 0;
    var biayaSopir = Math.round(bbmBiaya + tol * 2 + tiket);
    var jamSopir = Math.round((km / 60 + (j.laut ? 8 : 0)) * 2 * 10) / 10;
    /* Kirim pulang: bayar di muka, mobil tiba beberapa hari kemudian */
    var biayaKirim = Math.max(1500000, Math.round((km * 3000 + (j.laut ? 3500000 : 0)) / 5000) * 5000);
    var hariKirim = Math.max(2, Math.ceil(km / 500) + (j.laut ? 2 : 0));
    return {
      dari: dari, km: km, laut: !!j.laut, listrik: listrik,
      biayaSopir: biayaSopir, menitSopir: Math.round(jamSopir * 60),
      biayaKirim: biayaKirim, hariKirim: hariKirim,
      kirim: mb.kirim || null
    };
  }

  function sewa(S, idx) {
    var mb = listMobil(S)[idx];
    if (!mb) return false;
    return !!(MOB() && MOB().disewakan && MOB().disewakan(S, idx));
  }

  /* Pesan penolakan bersama */
  function cekBisa(S, idx) {
    var mb = listMobil(S)[idx];
    if (!mb) return 'Mobil tidak ditemukan.';
    if (kotaMobil(S, mb) === S.kota) return 'Mobil ini sudah ada di rumahmu.';
    if (sewa(S, idx)) return 'Mobil ini sedang disewakan. Hentikan sewa dulu.';
    return null;
  }

  /* Maju waktu sebanyak menit (dibulatkan lewat besok() yang sudah ada di main.js) */
  function majuWaktu(S, menit) {
    if (!g.KK_PULANG_BESOK) { S.menit = (S.menit + menit) % 1440; return; }
    var tot = S.menit + menit;
    var hr = Math.floor(tot / 1440), sisa = tot % 1440;
    if (hr <= 0) { S.menit = sisa; return; }
    for (var i = 0; i < hr - 1; i++) g.KK_PULANG_BESOK(0);
    g.KK_PULANG_BESOK(sisa);
  }

  /* Pilihan 1: sopir sendiri (bayar, mobil pulang, kamu juga pulang) */
  function sopirPulang(S, idx, metode) {
    var tolak = cekBisa(S, idx); if (tolak) return { ok: false, teks: tolak };
    var h = hitung(S, idx); if (!h) return { ok: false, teks: 'Tidak ada jalur darat/laut ke kota mobil ini.' };
    var mb = listMobil(S)[idx];
    if (mb.kirim) return { ok: false, teks: 'Mobil ini sedang dikirim pulang, tunggu sampai tiba.' };
    if (!UANG().bayarPilihan(S, h.biayaSopir, 'BBM & tiket: sopir pulang ' + mb.nama, metode || 'bank')) {
      return { ok: false, teks: 'Uangmu tidak cukup untuk ongkos pulang ' + rp(h.biayaSopir) + '.' };
    }
    var asal = h.dari;
    mb.kotaLokasi = S.kota;
    mb.km = (mb.km || 0) + h.km * 2;
    majuWaktu(S, h.menitSopir);
    return { ok: true, teks: '🚗 Kamu menyetir ke ' + namaKota(asal) + ' dan pulang membawa ' + mb.nama + ' (' + h.km * 2 + ' km, ' + Math.round(h.menitSopir / 60) + ' jam di jalan). Ongkos ' + rp(h.biayaSopir) + '.' };
  }

  /* Pilihan 2: kirim pulang (derek / ekspedisi / kapal) */
  function kirimPulang(S, idx, metode) {
    var tolak = cekBisa(S, idx); if (tolak) return { ok: false, teks: tolak };
    var h = hitung(S, idx); if (!h) return { ok: false, teks: 'Tidak ada jalur ke kota mobil ini.' };
    var mb = listMobil(S)[idx];
    if (mb.kirim) return { ok: false, teks: 'Mobil ini sudah dalam pengiriman.' };
    if (!UANG().bayarPilihan(S, h.biayaKirim, 'Kirim pulang ' + mb.nama, metode || 'bank')) {
      return { ok: false, teks: 'Uangmu tidak cukup untuk ongkos kirim ' + rp(h.biayaKirim) + '.' };
    }
    mb.kirim = { ke: S.kota, tiba: (S.hari || 0) + h.hariKirim, biaya: h.biayaKirim };
    return { ok: true, teks: '🚚 ' + mb.nama + ' dikirim pulang dari ' + namaKota(h.dari) + ' (' + (h.laut ? 'lewat kapal' : 'derek / ekspedisi darat') + '). Tiba dalam ' + h.hariKirim + ' hari.' };
  }

  /* Dipanggil tiap hari (diri.js): cek mobil yang sudah sampai */
  function tick(S, nBaru, kabar) {
    listMobil(S).forEach(function (mb) {
      if (mb && mb.kirim && (nBaru || S.hari) >= mb.kirim.tiba) {
        mb.kotaLokasi = mb.kirim.ke;
        delete mb.kirim;
        if (kabar) kabar.push('🚚 ' + mb.nama + ' sudah tiba di rumahmu.');
      }
    });
  }

  function rp(n) { return (g.rupiah ? g.rupiah(n) : 'Rp' + Math.round(n).toLocaleString('id-ID')); }

  g.KK_PULANG = {
    daftarTertinggal: daftarTertinggal,
    hitung: hitung,
    cekBisa: cekBisa,
    sopirPulang: sopirPulang,
    kirimPulang: kirimPulang,
    tick: tick,
    namaKota: namaKota
  };
})(window);
