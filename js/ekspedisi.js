/* ekspedisi.js — Ekspedisi antarkota dengan mobil pikap (P183).
   Rute, jarak, tol, dan kapal memakai peta KK_RUTE. Upah dihitung agar untung minimal 30% walau pulang kosong
   (biaya pulang-pergi x1,3), atau tarif per kilometer menurut bobot muatan, mana yang lebih besar.
   Muatan balik: 35% ada, 65% pulang kosong. Munculnya muatan balik acak 0–7 hari dan tidak ditampilkan sebagai hitungan. */
(function (g) {
  'use strict';
  var N = g.KK_NYATA, R = g.KK_RUTE, MOBIL = function () { return g.KK_MOBIL; };
  function rp(n) { return 'Rp' + Math.round(n).toLocaleString('id-ID'); }
  function acak(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function fh(S) { return g.KK_SEJARAH ? g.KK_SEJARAH.fh(S) : 1; }
  var P_BALIK = 0.35, UNTUNG_MIN = 1.3;
  var KECEPATAN = { tol: 80, mulus: 55, bergelombang: 42, rusak: 28, tanah: 20 };
  var RISIKO_RUSAK = { tol: 0.004, mulus: 0.01, bergelombang: 0.03, rusak: 0.08, tanah: 0.14 };
  var BARANG = [
    { id: 'sembako', nama: 'Sembako & karung beras', kg: [300, 800], rapuh: 0.5, tarif: 1 },
    { id: 'material', nama: 'Bahan bangunan', kg: [500, 900], rapuh: 0.2, tarif: 0.95 },
    { id: 'elektronik', nama: 'Elektronik & pecah belah', kg: [80, 250], rapuh: 1.6, tarif: 1.5 },
    { id: 'sayur', nama: 'Sayur & buah segar', kg: [300, 700], rapuh: 1, tarif: 1, busuk: true },
    { id: 'furnitur', nama: 'Furnitur & lemari', kg: [150, 500], rapuh: 1.2, tarif: 1.2 },
    { id: 'paket', nama: 'Paket ekspedisi campur', kg: [200, 600], rapuh: 0.8, tarif: 1.1 },
    { id: 'hasilbumi', nama: 'Hasil kebun (karet, kopi, lada)', kg: [400, 800], rapuh: 0.3, tarif: 0.9 }
  ];
  function E(S) { if (!S.ekspedisi) S.ekspedisi = { posisi: null, asal: null, balik: null, tawaran: null, total: { trip: 0, bersih: 0 } }; return S.ekspedisi; }
  function sedangDiLuar(S) { return !!(S && S.ekspedisi && S.ekspedisi.posisi); }
  function namaKota(id) { return (R.kota[id] && R.kota[id].nama) || id; }
  function kapasitasKg(S, unit) { var m = unit || S.mobil; return m ? Math.round((m.muat || 400) * 2) : 0; }
  function dana(S) { return Math.max(0, (S.bank && S.bank.saldo) || 0) + Math.max(0, (S.uang && S.uang.dompet) || 0); }
  function bayar(S, jml, ket) {
    jml = Math.round(jml); if (jml <= 0) return 0; var sisa = jml;
    if (S.bank && S.bank.saldo > 0) { var d = Math.min(S.bank.saldo, sisa); S.bank.saldo -= d; g.KK_MOTOR.catatBank(S, ket, -d); sisa -= d; }
    if (sisa > 0 && S.uang && S.uang.dompet > 0) { var d2 = Math.min(S.uang.dompet, sisa); S.uang.dompet -= d2; sisa -= d2; }
    return jml - sisa;
  }
  function lokasiSekarang(S) { return E(S).posisi || S.kota; }

  /* biaya, waktu, dan risiko satu perjalanan searah */
  function hitung(S, asal, tujuan, kg, unit) {
    var j = R.jalur(asal, tujuan); if (!j) return null;
    var m = unit || S.mobil, jam = 0, rapuhKm = 0;
    j.ruas.forEach(function (r) {
      if (r.laut) { jam += (r.jam || 2) + 2; return; }
      var k = r.kondisi || (r.tol > 0 ? 'tol' : 'mulus');
      jam += r.km / (KECEPATAN[k] || 55);
    });
    var istirahat = Math.floor(jam / 3) * 0.33, total = jam + istirahat;
    var malam = total > 11 ? Math.ceil(total / 10) - 1 : 0, menit = Math.round((total + malam * 8) * 60), hari = Math.max(1, Math.ceil(menit / 1440));
    var f = fh(S), beban = 1 + 0.1 * Math.min(1, kg / Math.max(1, kapasitasKg(S, m)));
    var liter = j.km / Math.max(1, m.kml || 11) * beban;
    var bbm = Math.round(liter * g.KK_MOTOR.hargaBbm(S, m.bbm || 'pertalite'));
    var kotaIni = (N.kota || []).filter(function (x) { return x.id === S.kota; })[0];
    var makan = Math.round(3 * hari * ((kotaIni && kotaIni.makan) || 14000) * 1.1);
    var inap = Math.round(malam * 120000 * f), aus = Math.round(j.km * 350 * f);
    var biaya = bbm + (j.tol || 0) + (j.kapalMobil || 0) + makan + inap + aus;
    return { j: j, km: j.km, tol: j.tol || 0, kapal: j.kapalMobil || 0, jam: Math.round(total * 10) / 10, menit: menit, malam: malam, liter: liter, bbm: bbm, makan: makan, inap: inap, aus: aus, biaya: biaya };
  }
  /* P185: kota ramai banyak armada pesaing (tarif per km lebih rendah); kota sepi dan terpencil lebih jarang ada angkutan (tarif lebih tinggi) */
  function faktorPasar(asal) {
    var rm = Math.max(0.5, Math.min(1.6, (R.kota[asal] && R.kota[asal].ramai) || 1));
    var tp = g.KK_DIRI && g.KK_DIRI.faktorTerpencil ? g.KK_DIRI.faktorTerpencil(asal) : 0;
    return { tarif: (1.12 - 0.12 * rm) * (1 + tp * 0.5), order: Math.max(2, Math.min(6, Math.round(1 + rm * 3))) };
  }
  function upah(S, h, kg, brg, asal, unit) {
    var frac = Math.min(1, kg / Math.max(1, kapasitasKg(S, unit)));
    var tarifKm = Math.round((3000 + 4500 * frac) * brg.tarif * fh(S) * faktorPasar(asal || S.kota).tarif);
    var cost = Math.round(h.biaya * 2 * UNTUNG_MIN);
    return Math.round(Math.max(cost, h.km * tarifKm) / 5000) * 5000;
  }
  function buatOrder(S, asal, tujuan, kg, brg) {
    var h = hitung(S, asal, tujuan, kg); if (!h) return null;
    return { asal: asal, tujuan: tujuan, nama: namaKota(tujuan), brg: brg.id, barang: brg.nama, kg: kg, km: h.km, jam: h.jam, malam: h.malam, biaya: h.biaya, upah: upah(S, h, kg, brg, asal), tol: h.tol, kapal: h.kapal };
  }
  function pilihBarang() { return BARANG[Math.floor(Math.random() * BARANG.length)]; }
  function tawaran(S) {
    var e = E(S), asal = lokasiSekarang(S);
    if (e.posisi) return { posisi: e.posisi, daftar: [] };
    if (e.tawaran && e.tawaran.hari === S.hari && e.tawaran.kota === asal) return e.tawaran;
    var ids = Object.keys(R.kota).filter(function (k) { return k !== asal; }), daftar = [], pakai = {}, coba = 0, kap = kapasitasKg(S);
    var nOrder = faktorPasar(asal).order;
    while (daftar.length < nOrder && coba++ < 80) {
      var t = ids[Math.floor(Math.random() * ids.length)]; if (pakai[t]) continue;
      var brg = pilihBarang(), kg = Math.min(kap, acak(brg.kg[0], brg.kg[1]));
      var o = buatOrder(S, asal, t, kg, brg);
      if (!o || o.km < 60 || o.km > 650) continue;
      pakai[t] = true; daftar.push(o);
    }
    daftar.sort(function (a, b) { return a.km - b.km; });
    e.tawaran = { hari: S.hari, kota: asal, daftar: daftar };
    return e.tawaran;
  }

  /* ---------- perjalanan langsung (tanpa teleport): rencana + peristiwa sepanjang rute ---------- */
  var SINGGAH = {
    umum: ['Pasar desa', 'Warung kopi pinggir jalan', 'Masjid', 'Bengkel tambal ban', 'Rumah makan Padang', 'Pos ronda', 'Sekolah dasar'],
    sawit: ['Kebun sawit', 'Pabrik kelapa sawit', 'Truk TBS antre di timbangan'],
    sungai: ['Jembatan sungai', 'Dermaga perahu motor', 'Pasar terapung kecil'],
    gunung: ['Tanjakan berkelok', 'Kebun karet di lereng', 'Warung jagung bakar'],
    pantai: ['Tambak udang', 'Pasar ikan', 'Pantai di kejauhan'],
    danau: ['Tepi danau', 'Keramba ikan'],
    kota: ['Lampu merah pusat kota', 'Ruko berjajar', 'Minimarket'],
    sawah: ['Hamparan sawah', 'Penggilingan padi', 'Petani menjemur gabah di pinggir jalan']
  };
  function W() { return g.KK_WILAYAH; }
  function titikKab(id) { var w = W(); return w && w.titikAwal ? w.titikAwal(id) : null; }
  function namaLok(asalT, tujT, u) {
    var w = W(); if (!w || !w.titikAntara || !asalT || !tujT) return '';
    var t = w.titikAntara(asalT, tujT, u); if (!t) return '';
    return t.desa ? (t.desa + (t.kecNama ? ', Kec. ' + t.kecNama : '')) : (t.kecNama || t.kabNama || '');
  }
  function pilih(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function rencana(S, order, bawa, asalT, opsi) {
    var bos = !!(opsi && opsi.bos), m = (opsi && opsi.unit) || S.mobil, h = hitung(S, order.asal, order.tujuan, order.kg, m); if (!h) return 'Rute tidak ditemukan.';
    if (!bos && dana(S) < h.biaya) return 'Uang jalan kurang. Perjalanan ini butuh sekitar ' + rp(h.biaya) + ' (BBM, tol, kapal, makan, penginapan).';
    var tujT = titikKab(order.tujuan) || { kabId: order.tujuan, kabNama: namaKota(order.tujuan) };
    asalT = asalT || titikKab(order.asal);
    if (!bos) { bayar(S, h.tol + h.kapal, 'Tol dan kapal ekspedisi'); bayar(S, h.makan + h.inap, 'Bekal makan dan penginapan ekspedisi'); }
    var hBbm = g.KK_MOTOR.hargaBbm(S, m.bbm || 'pertalite'), tangkiL = Math.max(1, m.tangki || 43);
    var punyaL = Math.max(0, Math.min(1, Number(m.isi) || 0)) * tangkiL;
    var ev = [], tambah = 0, kmTot = Math.max(1, h.km), kmJalan = 0;
    function uKm(km) { return Math.max(0.02, Math.min(0.97, km / kmTot)); }
    /* BBM: berkurang bertahap; bila kurang, mampir SPBU saat tangki hampir kering */
    var bbmAwal = Math.min(punyaL, h.liter) / tangkiL, kurangL = h.liter - punyaL;
    if (kurangL > 0 && !bos) {
      var uSp = Math.max(0.05, Math.min(0.9, punyaL / h.liter * 0.92));
      ev.push({ u: uSp, jenis: 'spbu', liter: tangkiL, sisaPakai: kurangL / tangkiL, harga: hBbm, menit: 15 });
      tambah += 15;
    }
    /* singgahan menurut ruas */
    h.j.ruas.forEach(function (r, i) {
      var ke = h.j.simpul[i + 1], kotaK = R.kota[ke] || {}, tema = kotaK.tema || 'umum';
      if (r.laut) { ev.push({ u: uKm(kmJalan + r.km * 0.1), jenis: 'info', teks: '⛴️ Naik kapal feri menyeberang ke ' + namaKota(ke) + ' (sekitar ' + (r.jam || 2) + ' jam).' }); kmJalan += r.km; return; }
      if (i > 0) ev.push({ u: uKm(kmJalan + 1), jenis: 'info', teks: '🪧 Masuk ' + namaKota(h.j.simpul[i]) + (r.jalan ? ', lanjut lewat ' + r.jalan : '') + '.' });
      var n = Math.max(0, Math.floor(r.km / 70));
      for (var k = 0; k < n; k++) {
        var kmP = kmJalan + r.km * (k + 0.5) / n, uP = uKm(kmP);
        var daftar = SINGGAH.umum.concat(SINGGAH[tema] || [], Math.random() < 0.5 ? SINGGAH.sawah : []);
        var lok = namaLok(asalT, tujT, uP);
        ev.push({ u: uP, jenis: 'info', teks: '📍 ' + pilih(daftar) + (lok ? ' di ' + lok : '') + '.' });
      }
      var kond = r.kondisi || (r.tol > 0 ? 'tol' : 'mulus');
      if (kond === 'rusak' || kond === 'tanah') ev.push({ u: uKm(kmJalan + r.km * 0.3), jenis: 'info', teks: '🕳️ Jalan ' + (kond === 'tanah' ? 'tanah berlumpur' : 'rusak berlubang') + ' sepanjang ' + Math.round(r.km) + ' km. Pelan-pelan, muatan bisa rusak.' });
      kmJalan += r.km;
    });
    /* istirahat tiap sekitar 3 jam menyetir, menginap bila perjalanan panjang */
    var jamSetir = h.jam;
    for (var jj = 3; jj < jamSetir; jj += 3) ev.push({ u: Math.min(0.95, jj / jamSetir), jenis: 'istirahat', menit: 20, teks: '☕ Istirahat 20 menit di warung pinggir jalan' });
    for (var mm = 1; mm <= h.malam; mm++) ev.push({ u: Math.min(0.95, mm / (h.malam + 1)), jenis: 'inap', teks: '🛏️ Menginap di losmen pinggir jalan, lanjut besok pagi.' });
    /* risiko di jalan */
    var telat = (!bos && MOBIL().telatServis) ? MOBIL().telatServis(S) : 0, pBan = 0;
    h.j.ruas.forEach(function (r) { var k = r.kondisi || (r.tol > 0 ? 'tol' : 'mulus'); pBan += r.km * 0.0010 * ((R.kondisiJalan[k] || {}).risikoBan || 1); });
    if (Math.random() < pBan) { ev.push({ u: 0.15 + Math.random() * 0.7, jenis: 'biaya', bos: bos, biaya: acak(6, 12) * 10000, menit: 45, teks: '🛞 Ban bocor kena paku. Tambal di bengkel terdekat' }); tambah += 45; }
    if (Math.random() < h.km * 0.00004 + telat / 2500 * 0.01) { ev.push({ u: 0.2 + Math.random() * 0.6, jenis: 'biaya', bos: bos, biaya: acak(3, 6) * 100000, menit: 90, teks: '🔧 Mesin mogok. Derek dan bengkel' }); tambah += 90; }
    var brg = BARANG.filter(function (b) { return b.id === order.brg; })[0], rusak = 0;
    if (bawa && brg) {
      var kmR = 0;
      h.j.ruas.forEach(function (r) {
        if (!r.laut) { var k = r.kondisi || (r.tol > 0 ? 'tol' : 'mulus');
          if (Math.random() < r.km / 100 * (RISIKO_RUSAK[k] || 0.01) * brg.rapuh * (m.bekas ? 1.3 : 1)) { var rr = 0.1 + Math.random() * 0.2; rusak += rr; ev.push({ u: uKm(kmR + r.km * Math.random()), jenis: 'info', teks: '📦 Guncangan keras! Sebagian muatan ' + brg.nama.toLowerCase() + ' rusak.' }); } }
        kmR += r.km;
      });
      if (brg.busuk && h.jam > 12) rusak += 0.15 + (h.jam - 12) * 0.02;
      rusak = Math.min(0.7, rusak);
    }
    ev.sort(function (a, b) { return a.u - b.u; });
    var ruasU = [], kmA = 0;
    h.j.ruas.forEach(function (r, i) { var k = r.laut ? 'laut' : (r.kondisi || (r.tol > 0 ? 'tol' : 'mulus')), kt = R.kota[h.j.simpul[i + 1]] || {}; ruasU.push({ u0: kmA / kmTot, u1: (kmA + r.km) / kmTot, k: k, tema: kt.tema || '', km: r.km }); kmA += r.km; });
    m.km += h.km;
    return { ruasU: ruasU, menit: h.menit + tambah, km: h.km, biaya: h.biaya, bbmAwal: bos ? 0 : bbmAwal, asalT: asalT, tujT: tujT, peristiwa: ev, rusak: rusak, order: order, bawa: !!bawa, bos: bos, kerja: !!(opsi && opsi.kerja), malam: h.malam };
  }
  function cekSiap(S) {
    var m = S.mobil, kSup = g.KK_KERJA_SUPIR && g.KK_KERJA_SUPIR.terkunci(S); if (kSup) return kSup;
    if (!m || !MOBIL().pikap(S)) return 'Ekspedisi antarkota butuh mobil pikap (Gran Max, Carry, Hilux, atau L300).';
    var spP = supirUntukMobil(S, S.mobilAktif || 0); if (spP) return 'Pikap ini sedang dipegang supir ' + spP.nama + '. Pilih pikap lain di Garasi atau lepas supirnya.';
    if (MOBIL().disewakan && MOBIL().disewakan(S)) return 'Mobil utama sedang disewakan di Sewa Aset.';
    if (S.ojek && S.ojek.online) return 'Matikan aplikasi driver dulu.';
    if (S.travel && S.travel.aktif) return 'Selesaikan Travel dulu.';
    if (m.kredit && m.kredit.tunggakan > 0) return 'Pikap masih menunggak cicilan. Lunasi tunggakan dulu.';
    if (m.mogokAir) return 'Mobil sedang mogok kena banjir. Kuras mesin dulu di Garasi.';
    return null;
  }
  function lokasiPemain(S) { return g.KK_OJEK && g.KK_OJEK.lokasiSekarang ? g.KK_OJEK.lokasiSekarang(S) : null; }
  function pemainDekatPikap(S) {
    var e = E(S), lp = lokasiPemain(S), kab = lp && lp.kabId, letak = e.posisi || S.kota;
    if (!kab || kab === letak) return null;
    return 'Kamu tidak sedang bersama pikapmu (pikap ada di ' + namaKota(letak) + '). Datangi dulu.';
  }
  /* berangkat: kembalikan rencana untuk dijalankan sebagai perjalanan langsung */
  function berangkat(S, mode, idx) {
    var e = E(S), er = cekSiap(S) || pemainDekatPikap(S); if (er) return er;
    var order = null, bawa = true;
    if (mode === 'ambil') {
      if (e.posisi) return 'Pikapmu masih di ' + namaKota(e.posisi) + '. Pulang dulu.';
      order = tawaran(S).daftar[+idx]; if (!order) return 'Order sudah tidak tersedia.';
    } else {
      if (!e.posisi) return 'Pikapmu sudah di rumah.';
      if (mode === 'balik') { order = balikTampak(S); if (!order) return 'Muatan balik sudah tidak ada.'; }
      else { bawa = false; order = { asal: e.posisi, tujuan: e.asal, nama: namaKota(e.asal), barang: 'kosong', brg: '', kg: 0, upah: 0 }; }
    }
    var lp = lokasiPemain(S);
    var rc = rencana(S, order, bawa, lp && lp.lat != null ? lp : null); if (typeof rc === 'string') return rc;
    rc.mode = mode; e.tawaran = null;
    return { ok: true, rencana: rc, teks: (mode === 'ambil' ? '🚚 Berangkat membawa ' + order.barang + ' (' + order.kg + ' kg) ke ' + order.nama : mode === 'balik' ? '🚚 Pulang membawa muatan balik ke ' + order.nama : '🚚 Pulang kosong ke ' + order.nama) + ' (' + Math.round(rc.km) + ' km). Uang jalan sudah dibayar.' };
  }
  /* dipanggil tiap langkah perjalanan: munculkan peristiwa yang sudah terlewati */
  function langkah(S, T, u) {
    var rc = T.ekspedisi, out = []; if (!rc || !rc.peristiwa) return out;
    rc.peristiwa.forEach(function (p) {
      if (p.sudah || u < p.u) return; p.sudah = true;
      if (p.jenis === 'spbu') {
        var biaya = Math.round(p.liter * p.harga / 100) * 100; bayar(S, biaya, 'BBM SPBU di jalan (ekspedisi)');
        S.hariIni.bensin = (S.hariIni.bensin || 0) + biaya;
        if (S.mobil) S.mobil.isi = 1; T.bbmSisa = p.sisaPakai; T.bbmTarget = 'mobil';
        out.push('⛽ Tangki hampir kering. Isi penuh ' + Math.round(p.liter) + ' L di SPBU' + (namaLok(rc.asalT, rc.tujT, u) ? ' dekat ' + namaLok(rc.asalT, rc.tujT, u) : '') + ', ' + rp(biaya) + '.');
      } else if (p.jenis === 'biaya') {
        if (p.bos) { out.push(p.teks + ', ditanggung bos.'); return; }
        var dib = bayar(S, p.biaya, p.teks); S.hariIni.bengkel = (S.hariIni.bengkel || 0) + dib;
        out.push(p.teks + ' ' + rp(dib) + '.');
      } else if (p.jenis === 'istirahat') {
        if (S.diri) S.diri.stamina = Math.min(g.KK_STAMINA_MAKS ? g.KK_STAMINA_MAKS(S) : 100, (S.diri.stamina || 0) + 8);
        out.push(p.teks + (namaLok(rc.asalT, rc.tujT, u) ? ' di ' + namaLok(rc.asalT, rc.tujT, u) : '') + '. Stamina pulih sedikit.');
      } else if (p.jenis === 'inap') {
        if (S.diri) S.diri.stamina = Math.min(g.KK_STAMINA_MAKS ? g.KK_STAMINA_MAKS(S) : 100, (S.diri.stamina || 0) + 45);
        out.push(p.teks);
      } else out.push(p.teks);
    });
    return out;
  }
  /* tiba di tujuan */
  function tiba(S, T) {
    if (T.ekspedisi && T.ekspedisi.kerja && g.KK_KERJA_SUPIR) return g.KK_KERJA_SUPIR.tiba(S, T);
    var e = E(S), rc = T.ekspedisi, o = rc.order, terima = 0, teks;
    if (rc.bawa) {
      terima = Math.round(o.upah * (1 - rc.rusak) / 5000) * 5000;
      S.bank.saldo += terima; g.KK_MOTOR.catatBank(S, 'Ekspedisi ' + o.barang + ' ke ' + namaKota(o.tujuan), terima);
      var m = S.mobil; if (m) m.totalHasil = (m.totalHasil || 0) + terima;
      S.penghasilanBulanIni = (S.penghasilanBulanIni || 0) + terima; S.hariIni.mobil = (S.hariIni.mobil || 0) + terima;
      if (S.bisnisMobil) { S.bisnisMobil.hariIni.trip++; S.bisnisMobil.hariIni.bersih += terima; S.bisnisMobil.total.trip++; S.bisnisMobil.total.bersih += terima; }
    }
    e.total.bersih += terima - rc.biaya;
    var potong = rc.bawa && rc.rusak > 0.02 ? ' Muatan ' + Math.round(rc.rusak * 100) + '% rusak, upah dipotong.' : '';
    if (rc.mode === 'ambil') {
      e.posisi = o.tujuan; e.asal = S.kota; e.total.trip++;
      e.balik = { ada: Math.random() < P_BALIK, muncul: S.hari + acak(0, 7), order: null };
      teks = '📦 Muatan ' + o.barang + ' diterima di ' + o.nama + '. Upah +' + rp(terima) + '.' + potong;
    } else {
      e.posisi = null; e.asal = null; e.balik = null;
      teks = rc.bawa ? '🏠 Tiba di ' + o.nama + ' membawa muatan balik. Upah +' + rp(terima) + '.' + potong : '🏠 Tiba di ' + o.nama + ' (pulang kosong).';
    }
    return { teks: teks, diRumah: rc.mode !== 'ambil', titik: rc.tujT };
  }
  /* pikap dibawa pulang lewat Peta & Pergi: anggap pulang kosong */
  function cekTibaRumah(S, T) {
    var e = E(S); if (!e.posisi || !T || T.kend !== 'mobil' || !T.tujuanTitik) return;
    if (T.tujuanTitik.kabId === e.asal) { e.posisi = null; e.asal = null; e.balik = null; }
    else if (T.tujuanTitik.kabId && R.kota[T.tujuanTitik.kabId]) e.posisi = T.tujuanTitik.kabId;
  }

  /* muatan balik hanya tampak setelah waktunya; pemain tidak melihat hitungan apa pun */
  function balikTampak(S) {
    var e = E(S); if (!e.posisi || !e.balik || !e.balik.ada || S.hari < e.balik.muncul) return null;
    if (!e.balik.order) {
      var brg = pilihBarang(), kg = Math.min(kapasitasKg(S), acak(brg.kg[0], brg.kg[1]));
      var h = hitung(S, e.posisi, e.asal, kg); if (!h) return null;
      var o = { asal: e.posisi, tujuan: e.asal, nama: namaKota(e.asal), brg: brg.id, barang: brg.nama, kg: kg, km: h.km, jam: h.jam, malam: h.malam, biaya: h.biaya, tol: h.tol, kapal: h.kapal };
      var frac = Math.min(1, kg / Math.max(1, kapasitasKg(S)));
      o.upah = Math.round(Math.max(h.biaya * 1.3, h.km * (3000 + 4500 * frac) * brg.tarif * fh(S) * 0.85) / 5000) * 5000;
      e.balik.order = o;
    }
    return e.balik.order;
  }
  function tunggu(S) {
    var e = E(S); if (!e.posisi) return 'Pikapmu sudah di rumah.';
    var biaya = Math.round((120000 + 3 * 15000) * fh(S));
    if (dana(S) < biaya) return 'Uang tidak cukup untuk menginap (' + rp(biaya) + ').';
    bayar(S, biaya, 'Menginap dan makan di ' + namaKota(e.posisi));
    return { ok: true, menit: 1440, teks: 'Menginap di ' + namaKota(e.posisi) + ', biaya ' + rp(biaya) + '. Cari muatan di terminal dan warung.' };
  }
  function perkiraanPulang(S) { var e = E(S); if (!e.posisi) return null; var h = hitung(S, e.posisi, e.asal, 0); return h ? { biaya: h.biaya, jam: h.jam, km: h.km } : null; }


  /* ---------- P186: supir ekspedisi dan pangkalan di kota lain (jaringan antarkota) ----------
     Upah supir per rit: premi persen dari upah muatan + uang makan per hari (lazim di angkutan barang).
     Pindah pangkalan = supir menyetir pikap ke kota itu (biaya jalan dan waktu nyata, tidak teleport). */
  var MAKS_SUPIR_EKS = 5;
  function T(S) {
    var e = E(S);
    if (!e.supir) e.supir = [];
    var negE = (g.KK_LN && g.KK_LN.negaraAktif) ? g.KK_LN.negaraAktif(S) : 'id';
    if (!e.pelamar || !e.pelamar.length || (e.pelamarNegara || 'id') !== negE) { e.pelamar = buatPelamar(S, negE); e.pelamarNegara = negE; }
    return e;
  }
  function buatPelamar(S, negOpt) {
    var out = [], sudah = (E(S).supir || []).map(function (x) { return x.nama; });
    var negE = negOpt || ((g.KK_LN && g.KK_LN.negaraAktif) ? g.KK_LN.negaraAktif(S) : 'id');
    for (var i = 0; i < 3; i++) {
      var nm = (g.KK_NAMA && g.KK_NAMA.acak) ? g.KK_NAMA.acak(S, { gender: 'cowok', negara: negE, hindari: sudah }) : ('Supir ' + (i + 1)); sudah.push(nm);
      out.push({ id: 'se-' + S.hari + '-' + i + '-' + Math.floor(Math.random() * 999), nama: nm, pengalaman: acak(1, 15), jujur: Math.round((0.35 + Math.random() * 0.65) * 100) / 100 });
    }
    return out;
  }
  function pikapList(S) { return (S.armadaMobil || []).map(function (m, i) { return { m: m, i: i }; }).filter(function (x) { return x.m.bentuk === 'pikap'; }); }
  function supirUntukMobil(S, idx) { return ((S.ekspedisi && S.ekspedisi.supir) || []).filter(function (x) { return x.mobilIdx === idx; })[0] || null; }
  function rekrut(S, pid) {
    var e = T(S); if (e.supir.length >= MAKS_SUPIR_EKS) return 'Maksimal ' + MAKS_SUPIR_EKS + ' supir ekspedisi.';
    var p = e.pelamar.filter(function (x) { return x.id === pid; })[0]; if (!p) return 'Pelamar tidak ditemukan.';
    var bebas = pikapList(S).filter(function (x) { return x.i !== (S.mobilAktif || 0) && !supirUntukMobil(S, x.i); })[0];
    if (!bebas) return 'Tidak ada pikap nganggur. Supir butuh pikap selain pikap yang kamu pakai (beli pikap lagi di Dealer/Bursa Mobil).';
    e.supir.push({ id: p.id, nama: p.nama, pengalaman: p.pengalaman, jujur: p.jujur, mobilIdx: bebas.i, pangkalan: S.kota, lokasi: S.kota, sibukSampai: S.hari, status: 'Siaga di ' + namaKota(S.kota), premi: 0.12, uangMakan: Math.round(60000 * fh(S) / 5000) * 5000, totalRit: 0, totalBersih: 0, hariMasuk: S.hari });
    e.pelamar = e.pelamar.filter(function (x) { return x.id !== pid; });
    return { ok: true, teks: p.nama + ' mulai bekerja memegang ' + bebas.m.nama + '. Pangkalan: ' + namaKota(S.kota) + '.' };
  }
  function lepas(S, id) {
    var e = T(S), sp = e.supir.filter(function (x) { return x.id === id; })[0]; if (!sp) return 'Supir tidak ditemukan.';
    if (sp.sibukSampai > S.hari) return sp.nama + ' sedang di jalan. Tunggu sampai ia kembali ke pangkalan.';
    if (sp.lokasi !== S.kota) return 'Pikap yang dipegang ' + sp.nama + ' ada di ' + namaKota(sp.lokasi) + '. Pindahkan pangkalan ke ' + namaKota(S.kota) + ' dulu agar pikap pulang, baru lepas supir.';
    e.supir = e.supir.filter(function (x) { return x.id !== id; });
    return { ok: true, teks: sp.nama + ' berhenti bekerja. Pikap kembali ke garasimu.' };
  }
  function aturPangkalan(S, id, kotaId) {
    var e = T(S), sp = e.supir.filter(function (x) { return x.id === id; })[0]; if (!sp) return 'Supir tidak ditemukan.';
    if (!R.kota[kotaId] || !R.jalur(sp.lokasi, kotaId)) return 'Kota itu tidak terjangkau lewat darat/feri.';
    sp.pangkalan = kotaId;
    return { ok: true, teks: sp.nama + ' akan membawa pikap ke pangkalan baru di ' + namaKota(kotaId) + (sp.sibukSampai > S.hari ? ' setelah rit sekarang selesai.' : ' mulai besok.') };
  }
  function aturPremi(S, id, naik) {
    var sp = T(S).supir.filter(function (x) { return x.id === id; })[0]; if (!sp) return 'Supir tidak ditemukan.';
    sp.premi = Math.max(0.06, Math.min(0.25, Math.round((sp.premi + (naik ? 0.02 : -0.02)) * 100) / 100));
    return { ok: true, teks: 'Premi ' + sp.nama + ' sekarang ' + Math.round(sp.premi * 100) + '% dari upah muatan.' };
  }
  function bayarBank(S, jml, ket) { jml = Math.round(jml); S.bank.saldo -= jml; g.KK_MOTOR.catatBank(S, ket, -jml); }
  function terimaBank(S, jml, ket) { jml = Math.round(jml); S.bank.saldo += jml; g.KK_MOTOR.catatBank(S, ket, jml); }
  /* satu rit supir: berangkat dari pangkalan, upah, biaya jalan, kemungkinan muatan balik 35% (supir menunggu paling lama 2 hari) */
  function ritSupir(S, sp, m) {
    var asal = sp.lokasi, ids = Object.keys(R.kota).filter(function (k) { return k !== asal; }), o = null, coba = 0;
    while (!o && coba++ < 30) {
      var t = ids[Math.floor(Math.random() * ids.length)], brg = pilihBarang(), kg = Math.min(kapasitasKg(S, m), acak(brg.kg[0], brg.kg[1]));
      var h = hitung(S, asal, t, kg, m); if (!h || h.km < 60 || h.km > 650) continue;
      o = { t: t, brg: brg, kg: kg, h: h, upah: upah(S, h, kg, brg, asal, m) };
    }
    if (!o) return null;
    var rusak = Math.random() < 0.08 * o.brg.rapuh ? 0.1 + Math.random() * 0.2 : 0;
    var u1 = Math.round(o.upah * (1 - rusak) / 5000) * 5000, biaya = o.h.biaya, upahTot = u1, jam = o.h.menit / 60, tunggu = 0, balik = false;
    var ada = Math.random() < P_BALIK, muncul = acak(0, 7), hb = hitung(S, o.t, asal, 0, m);
    if (ada && muncul <= 2) {
      var brg2 = pilihBarang(), kg2 = Math.min(kapasitasKg(S, m), acak(brg2.kg[0], brg2.kg[1])), h2 = hitung(S, o.t, asal, kg2, m);
      upahTot += Math.round(Math.max(h2.biaya * 1.3, h2.km * (3000 + 4500 * Math.min(1, kg2 / kapasitasKg(S, m))) * brg2.tarif * fh(S) * 0.85) / 5000) * 5000;
      biaya += h2.biaya; jam += h2.menit / 60; tunggu = muncul; balik = true;
    } else { biaya += hb.biaya; jam += hb.menit / 60; tunggu = ada ? 0 : 0; }
    var hari = Math.max(1, Math.ceil(jam / 10)) + 1 + tunggu; /* maks 10 jam menyetir sehari + 1 hari bongkar muat */
    var inapTunggu = Math.round(tunggu * 150000 * fh(S));
    var premi = Math.round(upahTot * sp.premi), makan = sp.uangMakan * hari;
    var markup = (sp.jujur < 0.55 && Math.random() < 0.35) ? Math.round(biaya * (0.1 + Math.random() * 0.12)) : 0;
    var kecelakaan = Math.random() < Math.max(0.002, 0.01 - sp.pengalaman * 0.0006) ? acak(20, 80) * 100000 : 0;
    var keluar = biaya + inapTunggu + premi + makan + markup + kecelakaan, bersih = upahTot - keluar;
    terimaBank(S, upahTot, 'Ekspedisi supir ' + sp.nama + ' ' + namaKota(asal) + '–' + namaKota(o.t));
    bayarBank(S, biaya + inapTunggu + markup, 'Uang jalan supir ' + sp.nama + ' (BBM, tol, makan, inap)');
    bayarBank(S, premi + makan, 'Premi dan uang makan supir ' + sp.nama);
    if (kecelakaan) bayarBank(S, kecelakaan, 'Perbaikan pikap kecelakaan (' + sp.nama + ')');
    m.km = (m.km || 0) + o.h.km + (balik ? hitung(S, o.t, asal, 0, m).km : hb.km);
    m.kmServis = m.km; m.kmBan = m.km; /* biaya aus per km di uang jalan dipakai untuk servis dan ban di jalan */
    sp.totalRit++; sp.totalBersih += bersih; sp.sibukSampai = S.hari + hari + (kecelakaan ? 3 : 0);
    sp.status = 'Rit ' + namaKota(asal) + '–' + namaKota(o.t) + (balik ? ' (ada muatan balik)' : ' (pulang kosong)') + ', kembali sekitar ' + hari + ' hari';
    var teks = '🚚 Supir ' + sp.nama + ': rit ke ' + namaKota(o.t) + ', upah ' + rp(upahTot) + ', biaya ' + rp(keluar) + ', bersih ' + (bersih >= 0 ? '+' : '') + rp(bersih) + '.';
    if (markup) teks += ' Nota BBM ' + sp.nama + ' terlihat janggal (lebih ' + rp(markup) + ').';
    if (kecelakaan) teks += ' Pikap kecelakaan ringan, perbaikan ' + rp(kecelakaan) + '.';
    return teks;
  }
  function gantiHari(S, nLama, nBaru) {
    var e = S.ekspedisi; if (!e || !e.supir || !e.supir.length) return [];
    var kabar = [];
    if (nBaru % 7 === 0) e.pelamar = buatPelamar(S);
    e.supir.slice().forEach(function (sp) {
      if (sp.premi < 0.09 && Math.random() < 0.08) { kabar.push('⚠️ Supir ' + sp.nama + ' keluar karena premi terlalu kecil. Pikap ditinggal di ' + namaKota(sp.lokasi) + '.'); e.supir = e.supir.filter(function (x) { return x !== sp; }); return; }
      if (sp.sibukSampai > nBaru) return;
      var m = (S.armadaMobil || [])[sp.mobilIdx];
      if (!m || m.bentuk !== 'pikap') { sp.status = 'Tidak ada pikap'; return; }
      if (sp.mobilIdx === (S.mobilAktif || 0)) { sp.status = 'Menganggur: pikapnya sedang kamu pakai'; return; }
      if (m.kredit && m.kredit.tunggakan > 0) { sp.status = 'Berhenti: cicilan pikap menunggak'; return; }
      if (S.bank.saldo < 1500000) { sp.status = 'Menunggu uang jalan (saldo bank kurang)'; return; }
      if (sp.lokasi !== sp.pangkalan) {
        var hp = hitung(S, sp.lokasi, sp.pangkalan, 0, m);
        if (!hp) { sp.pangkalan = sp.lokasi; return; }
        var hrP = Math.max(1, Math.ceil(hp.menit / 60 / 10));
        bayarBank(S, hp.biaya + sp.uangMakan * hrP, 'Supir ' + sp.nama + ' pindah pangkalan ke ' + namaKota(sp.pangkalan));
        m.km = (m.km || 0) + hp.km; sp.lokasi = sp.pangkalan; sp.sibukSampai = nBaru + hrP;
        sp.status = 'Menyetir ke pangkalan ' + namaKota(sp.pangkalan) + ' (' + Math.round(hp.km) + ' km)';
        kabar.push('🚚 Supir ' + sp.nama + ' berangkat ke pangkalan baru ' + namaKota(sp.pangkalan) + ', ' + Math.round(hp.km) + ' km, biaya ' + rp(hp.biaya) + '.');
        return;
      }
      var pOrder = Math.min(0.9, faktorPasar(sp.lokasi).order / 6);
      if (Math.random() > pOrder) { sp.status = 'Siaga di ' + namaKota(sp.lokasi) + ', belum dapat muatan'; S.bank.saldo -= sp.uangMakan; g.KK_MOTOR.catatBank(S, 'Uang makan supir siaga ' + sp.nama, -sp.uangMakan); return; }
      var tk = ritSupir(S, sp, m); if (tk) kabar.push(tk);
    });
    return kabar;
  }

  g.KK_EKSPEDISI = { daftarSupir: function (S) { return T(S); }, rekrut: rekrut, lepas: lepas, aturPangkalan: aturPangkalan, aturPremi: aturPremi, gantiHari: gantiHari, supirUntukMobil: supirUntukMobil, pikapList: pikapList, tawaran: tawaran, rencana: rencana, BARANG: BARANG, upahUnit: upah, acak: acak, titikKab: titikKab, berangkat: berangkat, langkah: langkah, tiba: tiba, cekTibaRumah: cekTibaRumah, tunggu: tunggu, balikTampak: balikTampak, sedangDiLuar: sedangDiLuar, perkiraanPulang: perkiraanPulang, kapasitasKg: kapasitasKg, posisi: function (S) { return E(S).posisi; }, nama: namaKota, hitung: hitung, faktorPasar: faktorPasar, UNTUNG_MIN: UNTUNG_MIN, P_BALIK: P_BALIK };
})(window);
