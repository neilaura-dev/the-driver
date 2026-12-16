/* simpan.js — simpan otomatis & 5 slot simpanan manual di perangkat (localStorage). */
(function (g) {
  'use strict';
  var KUNCI = 'kopiKontainer.simpan.v1';
  var KUNCI_CADANGAN = 'kopiKontainer.cadanganSebelumLoad';
  var PREFIX_SLOT = 'kopiKontainer.slot.';
  var MAKS_SLOT = 5;

  function kunciSlot(i) { return PREFIX_SLOT + i; }
  function buatMeta(s) {
    if (!s) return null;
    return {
      nama: s.namaPemain || 'Driver',
      kota: s.kota || 'pontianak',
      hari: s.hari || 0,
      hariKe: s.hariKe || 1,
      saldo: (s.bank && typeof s.bank.saldo === 'number') ? s.bank.saldo : 0,
      dompet: (s.uang && typeof s.uang.dompet === 'number') ? s.uang.dompet : 0,
      waktu: Date.now()
    };
  }
  function bacaSlot(i) {
    if (i < 1 || i > MAKS_SLOT) return null;
    try {
      var t = localStorage.getItem(kunciSlot(i));
      if (!t) return null;
      var o = JSON.parse(t);
      return (o && o.data) ? o : null;
    } catch (e) { return null; }
  }
  function tulisSlot(i, s) {
    if (i < 1 || i > MAKS_SLOT || !s) return false;
    try {
      var paket = { meta: buatMeta(s), data: s };
      localStorage.setItem(kunciSlot(i), JSON.stringify(paket));
      return true;
    } catch (e) { return false; }
  }
  function hapusSlot(i) {
    if (i < 1 || i > MAKS_SLOT) return;
    try { localStorage.removeItem(kunciSlot(i)); } catch (e) {}
  }
  function daftarSlot() {
    var out = [];
    for (var i = 1; i <= MAKS_SLOT; i++) {
      var sl = bacaSlot(i);
      out.push({ slot: i, meta: sl ? sl.meta : null });
    }
    return out;
  }


  /* Migrasi sekali jalan: id 'banjar' dulu dipakai ganda (Kota Banjar Jabar & Kab. Banjar Kalsel).
     Kab. Banjar (Kalsel) kini 'kabbanjar'. Penanda: kecId bnj_* / kabNama 'Kab. Banjar' = Kalsel, banj_* / 'Kota Banjar' = Jabar.
     Tanpa penanda, ikut provinsi rumah (Jawa = Kota Banjar) dan default Kalsel. */
  function migrasiBanjar(d) {
    if (!d || typeof d !== 'object' || d.migBanjar) return d;
    d.migBanjar = 1;
    function pilih(o) {
      var t = String(o.kecId || '') + ' ' + String(o.kabNama || '') + ' ' + String(o.provNama || o.prov || '');
      if (/(^|\s)bnj_|Kab\. Banjar|Martapura|Kalimantan Selatan/i.test(t)) return 1;
      if (/(^|\s)banj_|Kota Banjar|Jawa Barat/i.test(t)) return -1;
      return 0;
    }
    var suara = 0;
    (function cari(o, dalam) {
      if (!o || typeof o !== 'object' || dalam > 10) return;
      if (!Array.isArray(o) && o.kabId === 'banjar') suara += pilih(o);
      Object.keys(o).forEach(function (k) { cari(o[k], dalam + 1); });
    })(d, 0);
    var kalsel;
    if (suara !== 0) kalsel = suara > 0;
    else {
      var pv = String((d.rumah && d.rumah.wilayah && (d.rumah.wilayah.provNama || d.rumah.wilayah.prov)) || '');
      kalsel = !/Jawa/i.test(pv);
    }
    var GANTI = /(^|[:|>])banjar(?=$|[:|>])/;
    (function ubah(o, dalam) {
      if (!o || typeof o !== 'object' || dalam > 10) return;
      var lokal = (!Array.isArray(o) && o.kabId === 'banjar') ? pilih(o) : 0;
      var pakai = lokal ? lokal > 0 : kalsel;
      Object.keys(o).forEach(function (k) {
        var v = o[k];
        if (typeof v === 'string' && v.length < 90 && pakai && GANTI.test(v)) o[k] = v.replace(GANTI, '$1kabbanjar');
        else if (v && typeof v === 'object') ubah(v, dalam + 1);
        if (k === 'banjar' && pakai && !Array.isArray(o) && !('kabbanjar' in o)) { o.kabbanjar = o[k]; delete o[k]; }
      });
    })(d, 0);
    return d;
  }

  /* Migrasi sekali jalan: teman lama tanpa kabId dulu dianggap 'satu kota dengan pemain' di mana pun pemain berada
     (datang segera / berkunjung tiap hari walau beda pulau). Kini diberi domisili rumah pemain. */
  function migrasiKabTeman(d) {
    if (!d || typeof d !== 'object' || d.migKabTeman) return d;
    d.migKabTeman = 1;
    var dom = (d.rumah && d.rumah.wilayah && d.rumah.wilayah.kabId) || d.kota;
    if (!dom || !Array.isArray(d.teman)) return d;
    d.teman.forEach(function (x) { if (x && typeof x === 'object' && !x.kabId) x.kabId = dom; });
    return d;
  }

  /* Migrasi sekali jalan: buang pilihan jalur Travel yang tersimpan di save lama (bisa memuat rute darat
     Kalimantan-Jawa dari bug id 'banjar'); jalur dihitung ulang dari graf rute yang sudah benar. */
  function migrasiJalur(d) {
    if (!d || typeof d !== 'object' || d.migJalur) return d;
    d.migJalur = 1;
    if (d.travel && typeof d.travel === 'object' && !d.travel.trip) d.travel.jalurPilihan = null;
    return d;
  }

  function jalankanMigrasi(d) {
    migrasiBanjar(d);
    migrasiKabTeman(d);
    migrasiJalur(d);
    return d;
  }
  function eksporPaket(overrideAktif) {
    try {
      var aktif = overrideAktif || null;
      if (!aktif) { var t = localStorage.getItem(KUNCI); if (t) aktif = JSON.parse(t); }
      var slot = {}, adaSlot = 0;
      for (var i = 1; i <= MAKS_SLOT; i++) {
        var sl = bacaSlot(i);
        if (sl && sl.data) { slot[i] = sl; adaSlot++; }
      }
      if (!aktif && !adaSlot) return null;
      return JSON.stringify({ jenis: 'the-driver-save', v: 1, waktu: Date.now(), aktif: aktif, slot: slot });
    } catch (e) { return null; }
  }
  function eksporKode(overrideAktif) {
    var js = eksporPaket(overrideAktif);
    if (!js) return null;
    try { return 'KK1:' + btoa(unescape(encodeURIComponent(js))); } catch (e) { return null; }
  }
  function imporPaket(teks) {
    if (!teks || typeof teks !== 'string') return { ok: false, pesan: 'Data save kosong.' };
    var raw = teks.trim();
    if (!raw) return { ok: false, pesan: 'Data save kosong.' };
    try {
      if (raw.indexOf('KK1:') === 0) raw = decodeURIComponent(escape(atob(raw.slice(4).trim())));
      var o = JSON.parse(raw);
      if (!o || typeof o !== 'object') return { ok: false, pesan: 'Format save tidak valid.' };
      var aktifData = null, jmlSlot = 0;
      if (o.jenis === 'the-driver-save') {
        var slotPayload = [];
        if (o.slot && typeof o.slot === 'object') {
          var terbaruWaktu = -1, terbaruData = null;
          for (var i = 1; i <= MAKS_SLOT; i++) {
            var sl = o.slot[i];
            if (sl && sl.data && typeof sl.data === 'object') {
              jalankanMigrasi(sl.data);
              var paketSlot = { meta: sl.meta || buatMeta(sl.data), data: sl.data };
              slotPayload.push({ i: i, str: JSON.stringify(paketSlot) });
              var w = (paketSlot.meta && paketSlot.meta.waktu) || 0;
              if (w >= terbaruWaktu) { terbaruWaktu = w; terbaruData = sl.data; }
            }
          }
          if (!o.aktif && terbaruData) o.aktif = terbaruData;
        }
        var aktifStr = null;
        if (o.aktif && typeof o.aktif === 'object') {
          aktifData = jalankanMigrasi(o.aktif);
          aktifStr = JSON.stringify(aktifData);
        }
        if (!aktifData && slotPayload.length === 0) return { ok: false, pesan: 'File backup tidak berisi data game.' };
        if (aktifStr) localStorage.setItem(KUNCI, aktifStr);
        for (var si = 0; si < slotPayload.length; si++) {
          localStorage.setItem(kunciSlot(slotPayload[si].i), slotPayload[si].str);
          jmlSlot++;
        }
        return { ok: true, data: aktifData, jmlSlot: jmlSlot };
      }
      if (typeof o.hari === 'number' && (o.namaPemain || o.uang || o.bank)) {
        aktifData = jalankanMigrasi(o);
        localStorage.setItem(KUNCI, JSON.stringify(aktifData));
        return { ok: true, data: aktifData, jmlSlot: 0 };
      }
      return { ok: false, pesan: 'Bukan file atau kode save The Driver.' };
    } catch (e) {
      if (e && (e.name === 'QuotaExceededError' || e.code === 22)) {
        return { ok: false, pesan: 'Penyimpanan browser penuh (QuotaExceededError). Hapus beberapa slot lama dulu.' };
      }
      return { ok: false, pesan: 'Kode atau file save rusak / tidak valid.' };
    }
  }

  function simpanCadanganLoad(s) {
    var sumber = s;
    if (!sumber) { try { var t = localStorage.getItem(KUNCI); if (t) sumber = JSON.parse(t); } catch (e) {} }
    if (!sumber || typeof sumber !== 'object') return false;
    try {
      localStorage.setItem(KUNCI_CADANGAN, JSON.stringify({ meta: buatMeta(sumber), data: sumber }));
      return true;
    } catch (e) { return false; }
  }
  function bacaCadanganLoad() {
    try {
      var t = localStorage.getItem(KUNCI_CADANGAN);
      if (!t) return null;
      var o = JSON.parse(t);
      return (o && o.data) ? o : null;
    } catch (e) { return null; }
  }
  g.KK_SIMPAN = {
    MAKS_SLOT: MAKS_SLOT,
    baca: function () { try { var t = localStorage.getItem(KUNCI); return t ? JSON.parse(t) : null; } catch (e) { return null; } },
    tulis: function (s) { try { localStorage.setItem(KUNCI, JSON.stringify(s)); return true; } catch (e) { return false; } },
    hapus: function () { try { localStorage.removeItem(KUNCI); } catch (e) {} },
    bacaSlot: bacaSlot,
    tulisSlot: tulisSlot,
    hapusSlot: hapusSlot,
    daftarSlot: daftarSlot,
    migrasiBanjar: migrasiBanjar,
    migrasiKabTeman: migrasiKabTeman,
    migrasiJalur: migrasiJalur,
    eksporPaket: eksporPaket,
    eksporKode: eksporKode,
    imporPaket: imporPaket,
    simpanCadanganLoad: simpanCadanganLoad,
    bacaCadanganLoad: bacaCadanganLoad
  };
})(window);
