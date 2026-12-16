/* ponsel.js — P223: dua HP (iPhone/iOS dan Android), App Store & Play Store, instal/hapus dengan RAM dan storage per HP.
   Slot 'kerja'  = S.hp   (HP yang dipakai Maps, ojol, aplikasi kerja; dipakai semua mekanik lama)
   Slot 'pribadi' = S.hp2 (HP pribadi: chat, sosmed, game)
   Data tiap HP yang pernah dipakai disimpan di S.perangkat[idHp] saat HP dilepas dari slot. */
(function (g) {
  'use strict';
  var N = g.KK_NYATA || {}, KAL = g.KK_KAL;
  var SLOT = ['kerja', 'pribadi'];
  var NAMA_SLOT = { kerja: 'HP Kerja', pribadi: 'HP Pribadi' };
  /* ---- aplikasi bawaan sistem (tidak ada di toko) ---- */
  var SISTEM = {
    ios: [
      { id: 'sys_telp', nama: 'Telepon', e: '📞', c: '#34c759', buka: 'teman' }, { id: 'sys_pesan', nama: 'Pesan', e: '💬', c: '#30d158', buka: 'teman' },
      { id: 'sys_safari', nama: 'Safari', e: '🧭', c: '#0a84ff', info: 'Safari dibuka. Penjelajahan web belum ada fiturnya di game.' },
      { id: 'sys_foto', nama: 'Foto', e: '🌸', c: '#ff9f0a', info: 'Galeri foto penuh kenangan.' },
      { id: 'sys_peta', nama: 'Peta', e: '🗺️', c: '#32d74b', buka: 'peta' }, { id: 'sys_kamera', nama: 'Kamera', e: '📷', c: '#8e8e93', info: 'Kamera siap. Foto diambil lewat menu Sosmed.' },
      { id: 'sys_jam', nama: 'Jam', e: '🕒', c: '#1c1c1e', buka: 'kalender' }, { id: 'sys_kal', nama: 'Kalender', e: '📅', c: '#ff453a', buka: 'kalender' },
      { id: 'sys_dompet', nama: 'Dompet', e: '💳', c: '#1c1c1e', buka: 'bank' }, { id: 'sys_set', nama: 'Pengaturan', e: '⚙️', c: '#636366', buka: 'gadget' }
    ],
    android: [
      { id: 'sys_telp', nama: 'Telepon', e: '📞', c: '#1a73e8', buka: 'teman' }, { id: 'sys_pesan', nama: 'Pesan', e: '💬', c: '#1a73e8', buka: 'teman' },
      { id: 'sys_kamera', nama: 'Kamera', e: '📷', c: '#5f6368', info: 'Kamera siap. Foto diambil lewat menu Sosmed.' },
      { id: 'sys_jam', nama: 'Jam', e: '⏰', c: '#3c4043', buka: 'kalender' }, { id: 'sys_kal', nama: 'Kalender', e: '📅', c: '#1a73e8', buka: 'kalender' },
      { id: 'sys_set', nama: 'Setelan', e: '⚙️', c: '#5f6368', buka: 'gadget' }
    ]
  };
  /* Android baru dipenuhi aplikasi Google bawaan */
  var PREINSTAL_ANDROID = ['googlemaps', 'gmail', 'drive', 'photos', 'chrome', 'youtube', 'gboard', 'translate'];
  /* aplikasi nyata yang membuka menu game yang sudah ada */
  var BUKA = {
    instagram: 'sosmed:ig', threads: 'sosmed:threads', twitter: 'sosmed:x', facebook: 'sosmed:fb',
    googlemaps: 'peta', waze: 'peta', gojek: 'driver', grab: 'driver', maxim: 'driver',
    bcamobile: 'bank', brimo: 'bank', livin: 'bank', bnimobile: 'bank', jago: 'bank', dana: 'bank', ovo: 'bank', linkaja: 'bank',
    tokopedia: 'toko', shopee: 'toko', lazada: 'toko', bukalapak: 'toko', blibli: 'toko',
    traveloka: 'travel', tiketcom: 'travel', kai: 'travel', halodoc: 'kesehatan', alodokter: 'kesehatan',
    pedulilindungi: 'layanan', jmo: 'layanan', mypertamina: 'layanan', plnmobile: 'layanan', kasirpro: 'ekosistem',
    mytelkomsel: 'gadget', myxl: 'gadget', byu: 'gadget',
    whatsapp: 'teman', wabusiness: 'teman', telegram: 'teman', line: 'teman'
  };
  var SOSMED_FLAG = { instagram: 'ig', threads: 'threads', twitter: 'x', facebook: 'fb' };
  var EMOJI_KAT = { 'MOBA': '⚔️', 'Battle Royale': '🔫', 'Aksi': '💥', 'RPG': '🗡️', 'Strategi': '🏰', 'Sosial': '💬', 'Kasual': '🎈', 'Sandbox': '🧱', 'Bertahan Hidup': '🏕️', 'Lari': '🏃', 'Balap': '🏎️', 'Olahraga': '⚽', 'Puzzle': '🧩', 'Simulasi': '🏡', 'AR': '📍', 'Arkade': '🕹️', 'Papan': '🎲', 'Kartu': '🃏', 'Petualangan': '🌌', 'Hiburan': '🎬', 'Belanja': '🛍️', 'Transportasi': '🛵', 'Perjalanan': '✈️', 'Keuangan': '💰', 'Peta': '🧭', 'Produktivitas': '📝', 'Foto & Video': '🎞️', 'Utilitas': '🧰', 'Pemerintah': '🏛️', 'Kesehatan': '🩺', 'Pendidikan': '🎓', 'Bisnis': '🧾' };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function katalog() { return N.katalogAplikasi || []; }
  function cari(id) { var k = katalog(); for (var i = 0; i < k.length; i++) if (k[i].id === id) return k[i]; return null; }
  function tglKini(S) { var t = KAL.tgl(S.hari); return { y: t.y, m: t.m }; }
  function warnaDari(id) { var h = 0; for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0; return 'hsl(' + (h % 360) + ',58%,46%)'; }
  function gm(id) { return id && g.KK_DIRI ? g.KK_DIRI.gadgetModel(id) : null; }
  function osHp(m) { return m && String(m.merek || '').toLowerCase() === 'apple' ? 'ios' : 'android'; }

  /* ---------------- slot & state per HP ---------------- */
  function stSlot(S, slot) { if (slot === 'kerja') return S.hp || null; return S.hp2 || null; }
  function idSlot(S, slot) { var st = stSlot(S, slot); return (st && st.id) || null; }
  function modelSlot(S, slot) { return gm(idSlot(S, slot)); }
  function punyaHp(S, id) { var m = gm(id); return !!(m && m.jenis === 'hp' && S.gadget && S.gadget[id]); }
  function preinstal(S, id) {
    var m = gm(id), os = osHp(m), hasil = {};
    if (os === 'android') PREINSTAL_ANDROID.forEach(function (a) { var ap = cari(a); if (ap && tersedia(S, ap, 'android')) hasil[a] = true; });
    return hasil;
  }
  function simpanSlot(S, slot) {
    var st = stSlot(S, slot); if (!st || !st.id) return;
    S.perangkat = S.perangkat || {};
    S.perangkat[st.id] = { baterai: st.baterai, apk: st.apk || {}, panas: st.panas || 0 };
  }
  function muatSlot(S, slot, id, opsi) {
    var snap = S.perangkat && S.perangkat[id];
    var bat = snap ? snap.baterai : (opsi && opsi.baterai != null ? opsi.baterai : 70);
    var apk = snap ? snap.apk : preinstal(S, id);
    if (slot === 'kerja') { S.hp.id = id; S.hp.baterai = bat; S.hp.apk = apk; S.hp.cas = false; S.hp.panas = snap ? snap.panas : 0; }
    else S.hp2 = { id: id, baterai: bat, apk: apk, cas: false, panas: snap ? snap.panas : 0 };
    if (S.perangkat && S.perangkat[id]) delete S.perangkat[id];
  }
  /* pasang HP milik pemain ke sebuah slot (tukar bila HP itu sedang di slot lain) */
  function pasang(S, slot, id, opsi) {
    if (SLOT.indexOf(slot) < 0) return 'Slot tidak dikenal.';
    if (!punyaHp(S, id)) return 'Kamu belum punya HP ini.';
    var lain = slot === 'kerja' ? 'pribadi' : 'kerja';
    if (idSlot(S, slot) === id) return true;
    if (idSlot(S, lain) === id) {
      var idLama = idSlot(S, slot);
      if (!idLama) return 'HP ini sedang dipakai sebagai ' + NAMA_SLOT[lain] + '. Pilih HP lain, atau beli HP kedua.';
      simpanSlot(S, 'kerja'); simpanSlot(S, 'pribadi');
      muatSlot(S, slot, id); muatSlot(S, lain, idLama);
    } else {
      simpanSlot(S, slot); muatSlot(S, slot, id, opsi);
    }
    sinkronSosmed(S);
    return true;
  }
  /* dipanggil saat HP baru dibeli: masuk ke slot pribadi bila kosong & beda OS, selain itu menggantikan HP kerja */
  function hpBaru(S, id, opsi) {
    var m = gm(id); if (!m || m.jenis !== 'hp') return;
    if (!S.hp2 && idSlot(S, 'kerja') && idSlot(S, 'kerja') !== id && osHp(gm(idSlot(S, 'kerja'))) !== osHp(m)) { simpanSlot(S, 'pribadi'); muatSlot(S, 'pribadi', id, opsi); }
    else {
      var lamaApk = (S.hp && S.hp.apk) || {};
      simpanSlot(S, 'kerja'); muatSlot(S, 'kerja', id, opsi);
      var os = osHp(m); /* aplikasi HP lama ikut dipulihkan bila tersedia di OS HP baru (seperti restore cadangan) */
      Object.keys(lamaApk).forEach(function (k) { if (!lamaApk[k] || S.hp.apk[k]) return; var a = cari(k); if (!a) { S.hp.apk[k] = true; return; } if (tersedia(S, a, os)) S.hp.apk[k] = true; });
    }
    sinkronSosmed(S);
  }
  /* HP dijual: kosongkan slotnya; bila itu HP kerja, ganti dengan HP lain (HP pribadi naik jadi kerja bila tak ada pilihan lain) */
  function lepas(S, id, hpLain) {
    if (S.hp2 && S.hp2.id === id) S.hp2 = null;
    else if (S.hp && S.hp.id === id) {
      var sisa = (hpLain || []).filter(function (k) { return k !== id; });
      var cad = sisa.filter(function (k) { return !(S.hp2 && S.hp2.id === k); })[0];
      if (cad) pasang(S, 'kerja', cad);
      else if (S.hp2) { S.hp.id = S.hp2.id; S.hp.baterai = S.hp2.baterai; S.hp.apk = S.hp2.apk || {}; S.hp.panas = S.hp2.panas || 0; S.hp.cas = false; S.hp2 = null; }
      else if (sisa.length) S.hp.id = sisa[0];
    }
    if (S.perangkat) delete S.perangkat[id];
    sinkronSosmed(S);
  }

  /* ---------------- ketersediaan & storage ---------------- */
  function tersedia(S, a, os) {
    if (a.os === 'a' && os !== 'android') return false;
    if (a.os === 'i' && os !== 'ios') return false;
    var r = (os === 'ios' ? a.i : a.a) || a.rilis, t = tglKini(S);
    return t.y > r[0] || (t.y === r[0] && t.m >= r[1]);
  }
  function namaApp(S, a) { if (a.ganti) { var t = tglKini(S); if (t.y > a.ganti[0] || (t.y === a.ganti[0] && t.m >= a.ganti[1])) return a.ganti[2]; } return a.nama; }
  function terpasang(S, slot, id) { var st = stSlot(S, slot); return !!(st && st.apk && st.apk[id]); }
  function adaDiMana(S, id) { return SLOT.filter(function (s) { return terpasang(S, s, id); }); }
  function infoStorage(S, slot) {
    var m = modelSlot(S, slot), st = stSlot(S, slot); if (!m || !st) return null;
    var sistem = osHp(m) === 'ios' ? Math.min(20, Math.max(8, Math.round(m.storage * 0.14))) : Math.min(18, Math.round(m.storage * 0.18));
    var pakai = 0;
    Object.keys(st.apk || {}).forEach(function (id) { if (!st.apk[id]) return; var a = cari(id); if (a) pakai += a.rom; else { var ak = g.KK_DIRI && g.KK_DIRI.apkModel && g.KK_DIRI.apkModel(id); if (ak) pakai += ak.rom; } });
    pakai = Math.round(pakai * 10) / 10;
    return { total: m.storage, sistem: sistem, apk: pakai, sisa: Math.max(0, Math.round((m.storage - sistem - pakai) * 10) / 10), ram: m.ram };
  }
  function ramPakai(S, slot) { var st = stSlot(S, slot), mx = 0; Object.keys((st && st.apk) || {}).forEach(function (id) { var a = cari(id); if (a && st.apk[id] && a.ram > mx) mx = a.ram; }); return mx; }

  /* ---------------- sinkron dengan fitur Sosmed lama ---------------- */
  function sinkronSosmed(S) {
    var sa = g.KK_NPC_POOL && g.KK_NPC_POOL.siapkanSosmed ? g.KK_NPC_POOL.siapkanSosmed(S) : null;
    if (!sa || !sa.terinstal) return;
    Object.keys(SOSMED_FLAG).forEach(function (id) {
      var flag = SOSMED_FLAG[id], ada = adaDiMana(S, id).length > 0;
      if (!ada && sa.terinstal[flag] && !S.ponselSosmedBaru) { /* migrasi save lama: pasang di HP pribadi bila ada, kalau tidak di HP kerja */
        var tujuan = S.hp2 ? 'pribadi' : 'kerja', st = stSlot(S, tujuan); if (st) { st.apk = st.apk || {}; st.apk[id] = true; ada = true; }
      }
      sa.terinstal[flag] = ada;
    });
    S.ponselSosmedBaru = true;
  }
  /* tombol Instal/Uninstall di menu Sosmed lama: dialihkan ke toko HP (cek RAM, storage, kuota, tahun rilis) */
  function sosmedToggle(S, platId) {
    var id = { ig: 'instagram', threads: 'threads', x: 'twitter', fb: 'facebook' }[platId]; if (!id) return 'Aplikasi sosial media tidak dikenal.';
    mulai(S);
    var di = adaDiMana(S, id);
    if (di.length) { var r = hapus(S, di[0], id); return r && r.ok ? r : r; }
    var slot = idSlot(S, 'pribadi') ? 'pribadi' : 'kerja';
    var r2 = instal(S, slot, id);
    if (r2 && r2.ok) r2.teks += ' (' + NAMA_SLOT[slot] + ')';
    return r2;
  }
  function mulai(S) {
    if (!S || !S.hp || !g.KK_DIRI) return;
    S.perangkat = S.perangkat || {};
    if (!S.hp.apk) S.hp.apk = {};
    if (!S.ponselAwal) {
      S.ponselAwal = 1;
      var pasangAndroid = osHp(gm(S.hp.id)) === 'android';
      if (pasangAndroid) PREINSTAL_ANDROID.forEach(function (a) { var ap = cari(a); if (ap && tersedia(S, ap, 'android') && S.hp.apk[a] == null) S.hp.apk[a] = true; });
      /* pemain yang sudah punya HP kedua beda OS: iPhone jadi HP pribadi, Android jadi HP kerja */
      if (!S.hp2) {
        var lain = Object.keys(S.gadget || {}).filter(function (id) { var m = gm(id); return m && m.jenis === 'hp' && id !== S.hp.id && osHp(m) !== osHp(gm(S.hp.id)); })[0];
        if (lain) {
          if (osHp(gm(S.hp.id)) === 'ios') { simpanSlot(S, 'kerja'); muatSlot(S, 'pribadi', S.hp.id, {}); S.hp2.baterai = S.hp.baterai; S.hp2.apk = S.hp.apk; muatSlot(S, 'kerja', lain, { baterai: 80 }); }
          else muatSlot(S, 'pribadi', lain, { baterai: 80 });
        }
      }
    }
    sinkronSosmed(S);
  }

  /* ---------------- aksi ---------------- */
  function jamTeks(S) { var m = Math.floor(S.menit) % 1440; return ('0' + Math.floor(m / 60)).slice(-2) + '.' + ('0' + (m % 60)).slice(-2); }
  function bat(S, slot) { var st = stSlot(S, slot); return st ? Math.max(0, Math.min(100, Math.round(st.baterai || 0))) : 0; }
  function kurasBatere(S, slot, mA, jam) {
    var st = stSlot(S, slot), m = modelSlot(S, slot); if (!st || !m) return 0;
    var mah = m.mah || 5000, bh = g.KK_DIRI.bhHpAktif(S, m.id), pct = (mA * jam) / Math.max(1200, mah * bh / 100) * 100;
    st.baterai = Math.max(0, (st.baterai || 0) - pct); return pct;
  }
  function instal(S, slot, id) {
    var a = cari(id), m = modelSlot(S, slot), st = stSlot(S, slot);
    if (!a) return 'Aplikasi tidak dikenal.'; if (!m || !st) return NAMA_SLOT[slot] + ' belum dipasang.';
    var os = osHp(m), toko = os === 'ios' ? 'App Store' : 'Play Store';
    if (!tersedia(S, a, os)) return namaApp(S, a) + ' belum tersedia di ' + toko + '.';
    if (terpasang(S, slot, id)) return namaApp(S, a) + ' sudah terpasang.';
    if ((st.baterai || 0) < 5) return 'Baterai ' + m.nama + ' hampir habis. Cas dulu.';
    if (m.ram < a.ram) return 'RAM ' + m.nama + ' (' + m.ram + ' GB) tidak kuat menjalankan ' + namaApp(S, a) + ' (minimal ' + a.ram + ' GB).';
    var inf = infoStorage(S, slot);
    if (inf.sisa < a.rom) return 'Penyimpanan ' + m.nama + ' penuh (sisa ' + inf.sisa + ' GB, butuh ' + a.rom + ' GB). Hapus aplikasi lain dulu.';
    var ck = g.KK_DIRI.pakaiKuota ? g.KK_DIRI.pakaiKuota(S, Math.max(0.05, Math.round(a.rom * 0.6 * 100) / 100)) : true;
    if (ck !== true) return ck;
    st.apk = st.apk || {}; st.apk[id] = true;
    kurasBatere(S, slot, 600, Math.max(0.05, a.rom * 0.01));
    sinkronSosmed(S);
    return { ok: true, teks: '✅ ' + namaApp(S, a) + ' terpasang di ' + m.nama + ' (' + a.rom + ' GB).' };
  }
  function hapus(S, slot, id) {
    var st = stSlot(S, slot), a = cari(id);
    if (!st || !st.apk || !st.apk[id]) return 'Aplikasi belum terpasang.';
    delete st.apk[id]; sinkronSosmed(S);
    return { ok: true, teks: '🗑️ ' + (a ? namaApp(S, a) : id) + ' dihapus. Ruang penyimpanan lega.' };
  }
  function main(S, slot, id) {
    var a = cari(id), m = modelSlot(S, slot), st = stSlot(S, slot);
    if (!a || a.jenis !== 'game') return 'Game tidak dikenal.';
    if (!st || !m) return NAMA_SLOT[slot] + ' belum dipasang.';
    if (!terpasang(S, slot, id)) return 'Instal ' + namaApp(S, a) + ' dulu.';
    if ((st.baterai || 0) < 12) return 'Baterai ' + m.nama + ' terlalu lemah (' + Math.round(st.baterai || 0) + '%). Cas dulu.';
    if (m.ram < a.ram) return 'RAM ' + m.nama + ' tidak cukup untuk ' + namaApp(S, a) + '.';
    var ck = g.KK_DIRI.pakaiKuota ? g.KK_DIRI.pakaiKuota(S, 0.15) : true; if (ck !== true) return ck;
    var mA = g.KK_DIRI.maAktifHp(m) * (1.15 + a.ram * 0.07);
    var kuras = Math.round(kurasBatere(S, slot, mA, 0.5) * 10) / 10;
    st.panas = (st.panas || 0) + 30 * (0.6 + a.ram / 8);
    var tmb = a.stamina || 6, mx = g.KK_STAMINA_MAKS ? g.KK_STAMINA_MAKS(S) : 100;
    S.diri.stamina = Math.max(0, Math.min(mx, S.diri.stamina + tmb));
    if (S.gadget && S.gadget[m.id]) S.gadget[m.id].pakai = (S.gadget[m.id].pakai || 0) + 1;
    return { ok: true, menit: 30, teks: '🎮 Main ' + namaApp(S, a) + ' 30 menit di ' + m.nama + ' (+' + tmb + ' stamina, baterai −' + kuras + '%).' };
  }
  function bukaAplikasi(S, slot, id, uiApp) {
    var a = cari(id), sis = null;
    ['ios', 'android'].forEach(function (o) { SISTEM[o].forEach(function (x) { if (x.id === id) sis = x; }); });
    if (sis) { if (sis.buka) return { buka: sis.buka }; return { ok: true, teks: sis.info || (sis.nama + ' dibuka.') }; }
    if (!a) return 'Aplikasi tidak dikenal.';
    var st = stSlot(S, slot); if (st && (st.baterai || 0) < 1) return 'HP mati. Cas dulu.';
    if (a.jenis === 'game') return main(S, slot, id);
    var tujuan = BUKA[id];
    if (tujuan) { var p = tujuan.split(':'); if (p[0] === 'sosmed') uiApp.sosmedTab = p[1]; return { buka: p[0] }; }
    return { ok: true, teks: namaApp(S, a) + ' dibuka. Fiturnya di dalam game masih ditambah bertahap.' };
  }

  /* nilai: 'slot:kerja' | 'layar:home|toko' | 'tab:game|app|terpasang' | 'kat:<kat>' | 'instal:<id>' | 'hapus:<id>' | 'buka:<id>' | 'pasang:<slot>:<id>' */
  function aksi(S, nilai, uiApp) {
    var u = uiApp.ponsel = uiApp.ponsel || { slot: 'pribadi', layar: 'home', tab: 'game', kat: '' };
    var p = String(nilai).split(':'), c = p[0], arg = p.slice(1).join(':');
    if (c === 'slot') { u.slot = arg; u.layar = 'home'; return { ui: true }; }
    if (c === 'layar') { u.layar = arg; u.kat = ''; return { ui: true }; }
    if (c === 'tab') { u.tab = arg; u.kat = ''; return { ui: true }; }
    if (c === 'kat') { u.kat = arg === u.kat ? '' : arg; return { ui: true }; }
    if (c === 'pasang') { var q = arg.split(':'); var r = pasang(S, q[0], q.slice(1).join(':')); return r === true ? { ok: true, teks: '📱 HP dipasang sebagai ' + NAMA_SLOT[q[0]] + '.' } : r; }
    if (c === 'instal') return instal(S, u.slot, arg);
    if (c === 'hapus') return hapus(S, u.slot, arg);
    if (c === 'buka') return bukaAplikasi(S, u.slot, arg, uiApp);
    if (c === 'main') return main(S, u.slot, arg);
    if (c === 'chtugas') { var z = arg.lastIndexOf(':'); return g.KK_DIRI.setTugasCharger(S, arg.slice(0, z), arg.slice(z + 1)); }
    if (c === 'pbgeser') { var z2 = arg.lastIndexOf(':'); return g.KK_DIRI.geserPb(S, arg.slice(0, z2), arg.slice(z2 + 1)); }
    if (c === 'pbauto') return g.KK_DIRI.toggleAutoPasangPb(S);
    if (c === 'pbambang') { var q2 = arg.split(':'); return g.KK_DIRI.setAmbangPb(S, q2[0], q2[1]); }
    if (c === 'pbpasang') return g.KK_DIRI.togglePasangPbUnit(S, arg);
    return 'Perintah HP tidak dikenal.';
  }

  /* ---------------- tik waktu: baterai HP pribadi ---------------- */
  /* P226: battery health (BH) turun karena usia (kalender), siklus pengisian, pemakaian aktif, dan panas */
  function suhuSlot(S, slot) {
    var st = stSlot(S, slot); if (!st) return 33;
    if (slot === 'kerja') return st.suhu || 34;
    return 33 + Math.min(14, (st.panas || 0) / 6) + (st.cas ? 5 : 0);
  }
  function aus(S, slot, j, kabar) {
    var st = stSlot(S, slot), m = modelSlot(S, slot); if (!st || !m || !(j > 0)) return;
    var info = S.gadget && S.gadget[m.id]; if (!info) return;
    if (typeof info.bh !== 'number' || !(info.bh > 0)) info.bh = g.KK_DIRI.bhHpAktif(S, m.id);
    var bat = st.baterai || 0;
    if (st._idp !== m.id || typeof st._bp !== 'number') { st._idp = m.id; st._bp = bat; }
    var gerak = Math.abs(bat - st._bp) / 100; st._bp = bat; /* throughput baterai (isi + pakai) */
    var siklus = gerak / 2; info.siklus = (info.siklus || 0) + siklus;
    var suhu = suhuSlot(S, slot), panas = suhu >= 40 ? 1 + (suhu - 40) * 0.35 : 1;
    var dipakaiAktif = slot === 'kerja' ? !!((S.ojek && S.ojek.online) || (S.travel && S.travel.aktif) || S.transit) : !!S.hiburan;
    var turun = (0.0075 * (j / 24)) /* usia: ±2,7 poin per tahun */
      + 0.035 * siklus /* ±500 siklus ≈ 17 poin */
      + (dipakaiAktif ? 0.0005 * j : 0); /* layar & GPS menyala lama */
    turun *= panas;
    if (st.cas && bat >= 95) turun += 0.0006 * j; /* dibiarkan penuh sambil dicas */
    var lama = info.bh;
    info.bh = Math.max(55, lama - turun);
    [85, 80, 70, 60].forEach(function (n) {
      if (lama > n && info.bh <= n && kabar) kabar.push('🔋 Battery health ' + m.nama.replace(/\s*\(Charger.*$/, '') + ' turun ke ' + n + '%. ' + (n <= 80 ? 'Ganti baterai di Ekosistem → Service HP.' : 'Wajar karena usia & pemakaian.'));
    });
  }
  function tik(S, j, dMenit, kabar) {
    if (!S.ponselAwal) mulai(S);
    if (S.hp) {
      /* HP kerja yang dipakai Maps di dashboard mobil terkena panas matahari */
      if ((S.transit || (S.travel && S.travel.aktif)) && !S.hp.cas) {
        var siang = (S.menit % 1440) >= 600 && (S.menit % 1440) <= 960, tgt = siang ? 39 : 35;
        S.hp.suhu = Math.max(S.hp.suhu || 34, Math.min(tgt, (S.hp.suhu || 34) + 1.2 * j));
      }
      aus(S, 'kerja', j, kabar);
    }
    if (S.hp2) aus(S, 'pribadi', j, kabar);
    if (!S.p224) S.p224 = 1; /* P250: hapus grant 500jt pengembang lama agar game baru tetap modal awal Rp10jt */
    var st = S.hp2; if (!st || !st.id || !(j > 0)) return;
    var m = gm(st.id); if (!m) return;
    if (typeof st.baterai !== 'number') st.baterai = 70;
    var d = S.diri || {}, fak = S.hiburan ? 0.9 : (d.posisi === 'kos' ? 0 : 0.03);
    var mah = m.mah || 5000, bh = g.KK_DIRI.bhHpAktif(S, m.id), mahEf = Math.max(1200, mah * bh / 100);
    var sblm = st.baterai;
    if (!st.cas && fak > 0) st.baterai = Math.max(0, st.baterai - (g.KK_DIRI.maAktifHp(m) * fak * j) / mahEf * 100);
    if (st.cas) {
      var adaColokan = !!(S.hotelAktif || (d.diTempat && d.diTempat.colokan) || (d.posisi === 'kedai' && !(S.usaha && S.usaha.berhentiSewa)));
      var listrik = ((d.posisi === 'kos' && !(S.rumah && S.rumah.padam)) || adaColokan) && !S.transit;
      var ch = terbaik(S, m);
      if (listrik && ch) {
        var wh = Math.max(5, mahEf * 3.85 / 1000), kurva = st.baterai >= 80 ? 0.58 : 0.86;
        st.baterai = Math.min(100, st.baterai + ((ch.watt * kurva) / wh) * j * 100);
        if (st.baterai >= 100) { st.cas = false; kabar.push('⚡ Baterai ' + m.nama + ' penuh 100%.'); }
      } else if (!listrik) st.cas = false;
    }
    st.panas = Math.max(0, (st.panas || 0) - 10 * j);
    if (sblm > 15 && st.baterai <= 15 && kabar) kabar.push('🔋 Baterai ' + m.nama + ' (HP pribadi) tinggal ' + Math.round(st.baterai) + '%.');
  }
  function terbaik(S, m) {
    var c = g.KK_DIRI.chargerUntukPonsel(S, m); if (!c) return null;
    return { watt: Math.min(m.watt || 10, c.watt || 5), ch: c };
  }
  function toggleCas(S, slot) {
    var st = stSlot(S, slot), m = modelSlot(S, slot); if (!st || !m) return 'HP belum dipasang.';
    if (slot === 'kerja') { st.cas = !st.cas; return true; }
    var adaColokanCas = !!(S.hotelAktif || (S.diri && S.diri.diTempat && S.diri.diTempat.colokan) || (S.diri && S.diri.posisi === 'kedai' && !(S.usaha && S.usaha.berhentiSewa)));
    var listrik = ((S.diri.posisi === 'kos' && !(S.rumah && S.rumah.padam)) || adaColokanCas) && !S.transit;
    if (!st.cas && !listrik) return 'Tidak ada stopkontak di sini. Cas di rumah, hotel, atau kafe yang punya colokan.';
    if (!st.cas && !terbaik(S, m)) return 'Charger yang cocok untuk port ' + g.KK_DIRI.portHp(m) + ' belum ada. Beli di Toko Charger.';
    st.cas = !st.cas; return true;
  }

  /* ---------------- tampilan ---------------- */
  function ikonApp(S, a) {
    var e = EMOJI_KAT[a.kat] || '📱', c = warnaDari(a.id);
    return '<i class="po-ikon" style="background:' + c + '"><b>' + esc(namaApp(S, a).charAt(0)) + '</b><s>' + e + '</s></i>';
  }
  function ikonSis(x) { return '<i class="po-ikon sis" style="background:' + x.c + '"><s style="opacity:1;position:static;font-size:22px">' + x.e + '</s></i>'; }
  function barStatus(S, slot, os) {
    var b = bat(S, slot), st = stSlot(S, slot);
    var baterai = '<span class="po-bat ' + (b <= 15 ? 'rendah' : '') + (st && st.cas ? ' cas' : '') + '"><i style="width:' + b + '%"></i></span><b>' + b + '%</b>';
    return '<div class="po-status"><span>' + jamTeks(S) + '</span>' + (os === 'ios' ? '<span class="po-pulau"></span>' : '<span class="po-kamdep"></span>') +
      '<span class="po-ikon-status">▂▄▆ ' + (g.KK_DIRI.adaWifi(S) ? '📶' : '') + ' ' + baterai + '</span></div>';
  }
  function layarHome(S, slot, os, m) {
    var st = stSlot(S, slot), semua = [];
    SISTEM[os].forEach(function (x) { if (x.id !== 'sys_telp' && x.id !== 'sys_pesan' && x.id !== 'sys_safari') semua.push('<button type="button" class="po-app" data-aksi="ponsel:buka:' + x.id + '">' + ikonSis(x) + '<span>' + esc(x.nama) + '</span></button>'); });
    Object.keys(st.apk || {}).forEach(function (id) { if (!st.apk[id]) return; var a = cari(id); if (!a) return; semua.push('<button type="button" class="po-app" data-aksi="ponsel:buka:' + id + '">' + ikonApp(S, a) + '<span>' + esc(namaApp(S, a)) + '</span></button>'); });
    var tokoNama = os === 'ios' ? 'App Store' : 'Play Store';
    var dock = [
      '<button type="button" class="po-app" data-aksi="ponsel:buka:sys_telp">' + ikonSis(SISTEM[os][0]) + '</button>',
      '<button type="button" class="po-app" data-aksi="ponsel:buka:sys_pesan">' + ikonSis(SISTEM[os][1]) + '</button>',
      '<button type="button" class="po-app" data-aksi="ponsel:layar:toko"><i class="po-ikon sis" style="background:' + (os === 'ios' ? '#0a84ff' : '#188038') + '"><s style="opacity:1;position:static;font-size:22px">' + (os === 'ios' ? 'Ⓐ' : '▶') + '</s></i></button>',
      '<button type="button" class="po-app" data-aksi="ponsel:buka:' + (os === 'ios' ? 'sys_foto' : 'sys_kamera') + '">' + ikonSis(os === 'ios' ? SISTEM.ios[3] : SISTEM.android[2]) + '</button>'
    ].join('');
    return '<div class="po-isi"><div class="po-grid">' + semua.join('') + '<button type="button" class="po-app" data-aksi="ponsel:layar:toko"><i class="po-ikon sis" style="background:' + (os === 'ios' ? '#0a84ff' : '#188038') + '"><s style="opacity:1;position:static;font-size:22px">' + (os === 'ios' ? 'Ⓐ' : '▶') + '</s></i><span>' + tokoNama + '</span></button></div></div>' +
      (os === 'android' ? '<div class="po-cari-g"><b>G</b><span>Telusuri</span><em>🎙️</em></div>' : '<div class="po-titik"><i class="on"></i><i></i></div>') +
      '<div class="po-dock">' + dock + '</div>';
  }
  function layarToko(S, slot, os, m, u) {
    var inf = infoStorage(S, slot), ios = os === 'ios', tab = u.tab || 'game';
    var judul = ios ? (tab === 'game' ? 'Game' : tab === 'app' ? 'Aplikasi' : 'Pembaruan') : 'Play Store';
    var daftar = katalog().filter(function (a) {
      if (tab === 'terpasang') return terpasang(S, slot, a.id);
      return a.jenis === (tab === 'game' ? 'game' : 'app') && tersedia(S, a, os);
    });
    var kats = []; daftar.forEach(function (a) { if (kats.indexOf(a.kat) < 0) kats.push(a.kat); }); kats.sort();
    if (u.kat) daftar = daftar.filter(function (a) { return a.kat === u.kat; });
    daftar.sort(function (a, b) { return namaApp(S, a).localeCompare(namaApp(S, b)); });
    var tabs = [['game', ios ? 'Game' : 'Game'], ['app', ios ? 'Aplikasi' : 'Aplikasi'], ['terpasang', ios ? 'Pembaruan' : 'Terpasang']];
    var baris = daftar.map(function (a) {
      var ada = terpasang(S, slot, a.id), cukupRam = m.ram >= a.ram, cukupRom = inf.sisa >= a.rom;
      var ket = a.kat + ' · ' + (a.rom >= 1 ? a.rom + ' GB' : Math.round(a.rom * 1024) + ' MB') + ' · RAM ' + a.ram + ' GB' + (a.jenis === 'game' ? ' · +' + a.stamina + ' stamina' : '');
      var tombol = ada
        ? '<button type="button" class="po-btn buka" data-aksi="ponsel:buka:' + a.id + '">' + (a.jenis === 'game' ? (ios ? 'MAIN' : 'Main') : (ios ? 'BUKA' : 'Buka')) + '</button><button type="button" class="po-btn hapus" data-aksi="ponsel:hapus:' + a.id + '">' + (ios ? 'Hapus' : 'Copot') + '</button>'
        : '<button type="button" class="po-btn dapat" ' + ((!cukupRam || !cukupRom) ? 'disabled' : '') + ' data-aksi="ponsel:instal:' + a.id + '">' + (ios ? 'DAPATKAN' : 'Instal') + '</button>';
      var peringatan = ada ? '' : (!cukupRam ? '<em class="po-warn">RAM kurang</em>' : !cukupRom ? '<em class="po-warn">Penyimpanan penuh</em>' : '');
      return '<div class="po-baris">' + ikonApp(S, a) + '<div class="po-info"><b>' + esc(namaApp(S, a)) + '</b><small>' + esc(ket) + '</small>' + peringatan + '</div><div class="po-aksi">' + tombol + '</div></div>';
    }).join('') || '<p class="po-kosong">Belum ada aplikasi di daftar ini.</p>';
    var chip = '<div class="po-chip-baris">' + kats.map(function (k) { return '<button type="button" class="po-chip' + (u.kat === k ? ' on' : '') + '" data-aksi="ponsel:kat:' + esc(k) + '">' + esc(k) + '</button>'; }).join('') + '</div>';
    var kepalaToko = ios
      ? '<div class="po-ios-kepala"><h3>' + judul + '</h3><span class="po-avatar">👤</span></div>'
      : '<div class="po-and-cari">🔍 <span>Telusuri aplikasi & game</span><i>👤</i></div>';
    return '<div class="po-toko ' + os + '">' + kepalaToko +
      '<div class="po-tab">' + tabs.map(function (t) { return '<button type="button" class="' + (tab === t[0] ? 'on' : '') + '" data-aksi="ponsel:tab:' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>' +
      '<div class="po-ruang"><span>Penyimpanan ' + inf.apk + ' dari ' + (inf.total - inf.sistem) + ' GB terpakai</span><div class="meteran"><i style="width:' + Math.min(100, Math.round(inf.apk / Math.max(1, inf.total - inf.sistem) * 100)) + '%"></i></div><small>Sisa ' + inf.sisa + ' GB · RAM HP ' + m.ram + ' GB</small></div>' +
      chip + '<div class="po-daftar">' + baris + '</div></div>' +
      '<div class="po-dock bawah"><button type="button" class="po-btn buka" data-aksi="ponsel:layar:home">⌂ Layar utama</button></div>';
  }
  function pilihHp(S, slot) {
    var kosong = !idSlot(S, slot);
    var lain = slot === 'kerja' ? 'pribadi' : 'kerja';
    var milik = Object.keys(S.gadget || {}).filter(function (id) { var m = gm(id); return m && m.jenis === 'hp' && id !== idSlot(S, slot); });
    var html = '<div class="kartu-item" style="display:block"><b>' + NAMA_SLOT[slot] + ' ' + (kosong ? 'masih kosong' : '— ganti HP') + '</b><small>' + (slot === 'kerja' ? 'Dipakai untuk Maps, ojol, dan aplikasi kerja.' : 'Dipakai untuk chat, sosmed, dan game.') + '</small>';
    if (!milik.length) html += '<p class="catatan">Belum ada HP lain. Beli di menu Perangkat & SIM.</p>';
    html += '<div class="ki-aksi" style="flex-wrap:wrap;margin-top:6px">' + milik.map(function (id) {
      var m = gm(id), dipakaiLain = idSlot(S, lain) === id;
      return '<button type="button" class="chip-tombol" data-aksi="ponsel:pasang:' + slot + ':' + esc(id) + '">' + esc(m.nama.replace(/\s*\(Charger.*$/, '')) + ' (' + (osHp(m) === 'ios' ? 'iOS' : 'Android') + ')' + (dipakaiLain ? ' ⇄' : '') + '</button>';
    }).join('') + '</div></div>';
    return html;
  }
  function kartuDaya(S) {
    var D = g.KK_DIRI; if (!S.hp) return '';
    D.siapkanCharger && D.siapkanCharger(S);
    var chs = Object.keys(S.hp.chargerMilik || {}), tg = D.TARGET_CHARGER;
    var htmlCh = chs.map(function (id) {
      var c = D.chargerModel(id); if (!c) return '';
      var t = D.tugasCharger(S, id);
      var tombol = [['kerja', 'HP Kerja'], ['pribadi', 'HP Pribadi'], ['pb', 'Power Bank'], ['bebas', 'Bebas']].map(function (x) {
        return '<button type="button" class="chip-tombol' + ((t || 'bebas') === x[0] ? ' pilih' : '') + '" data-aksi="ponsel:chtugas:' + esc(id) + ':' + x[0] + '">' + x[1] + '</button>';
      }).join('');
      return '<div class="kartu-item" style="display:block"><b>🔌 ' + esc(c.nama) + '</b><small>' + c.watt + 'W · port ' + esc(D.labelPort ? D.labelPort(c.port) : c.port) + ' · ' + (t ? 'khusus ' + tg[t] : 'bebas, dipakai siapa pun yang butuh') + '</small><div class="ki-aksi" style="flex-wrap:wrap;margin-top:6px">' + tombol + '</div></div>';
    }).join('') || '<p class="catatan">Belum ada charger.</p>';
    var urut = D.pbUrutanList(S), pasang = D.pbDipakaiList(S);
    var htmlPb = urut.map(function (id, i) {
      var m = D.pbModel(id), st = S.hp.pbMilik[id]; if (!m || !st) return '';
      var on = pasang.indexOf(id) >= 0, pr = Math.round((st.sisaMah || 0) / m.mah * 100);
      return '<div class="kartu-item" style="display:block"><b>' + (i + 1) + '. 🔋 ' + esc(m.nama) + '</b><small>' + pr + '% · ' + Math.round(st.sisaMah || 0) + '/' + m.mah + ' mAh · ' + (on ? 'terpasang ke HP Kerja' : 'dilepas') + '</small><div class="ki-aksi" style="margin-top:6px"><button type="button" class="chip-tombol" ' + (i === 0 ? 'disabled' : '') + ' data-aksi="ponsel:pbgeser:' + esc(id) + ':up">▲ Duluan</button><button type="button" class="chip-tombol" ' + (i === urut.length - 1 ? 'disabled' : '') + ' data-aksi="ponsel:pbgeser:' + esc(id) + ':down">▼ Belakangan</button><button type="button" class="chip-tombol' + (on ? '' : ' pilih') + '" data-aksi="ponsel:pbpasang:' + esc(id) + '">' + (on ? 'Cabut' : 'Pasang') + '</button></div></div>';
    }).join('') || '<p class="catatan">Belum punya power bank.</p>';
    var bw = S.hp.pbAmbangPasang || 30, at = S.hp.pbAmbangCabut || 80;
    var auto = '<div class="kartu-item" style="display:block"><b>⚙️ Auto pasang & cabut</b><small>Power bank dipasang otomatis saat baterai HP Kerja rendah di luar rumah, dan dicabut saat cukup agar baterai tidak terus diisi sampai 100% (lebih awet).</small><div class="ki-aksi" style="flex-wrap:wrap;margin-top:6px"><button type="button" class="chip-tombol' + (S.hp.pbAutoPasang ? ' pilih' : '') + '" data-aksi="ponsel:pbauto:1">' + (S.hp.pbAutoPasang ? 'Aktif ✓' : 'Nonaktif') + '</button></div>' +
      '<small style="display:block;margin-top:6px">Pasang saat ≤</small><div class="ki-aksi" style="flex-wrap:wrap">' + [15, 20, 30, 40].map(function (n) { return '<button type="button" class="chip-tombol' + (bw === n ? ' pilih' : '') + '" data-aksi="ponsel:pbambang:pasang:' + n + '">' + n + '%</button>'; }).join('') + '</div>' +
      '<small style="display:block;margin-top:6px">Cabut saat ≥</small><div class="ki-aksi" style="flex-wrap:wrap">' + [60, 70, 80, 90, 100].map(function (n) { return '<button type="button" class="chip-tombol' + (at === n ? ' pilih' : '') + '" data-aksi="ponsel:pbambang:cabut:' + n + '">' + n + '%</button>'; }).join('') + '</div></div>';
    return '<details class="po-ganti"><summary>🔌 Charger per perangkat & Power Bank</summary>' + htmlCh + auto + htmlPb + '</details>';
  }
  function layar(S, uiApp, util) {
    mulai(S);
    var u = uiApp.ponsel = uiApp.ponsel || { slot: 'pribadi', layar: 'home', tab: 'game', kat: '' };
    var slot = u.slot, m = modelSlot(S, slot);
    var seg = '<div class="seg-tab">' + SLOT.map(function (s) {
      var mm = modelSlot(S, s), os = mm ? (osHp(mm) === 'ios' ? ' · iOS' : ' · Android') : '';
      return '<button type="button" class="' + (s === slot ? 'pilih' : '') + '" data-aksi="ponsel:slot:' + s + '">' + NAMA_SLOT[s] + os + '</button>';
    }).join('') + '</div>';
    var tubuh;
    if (!m) tubuh = pilihHp(S, slot);
    else {
      var os = osHp(m), st = stSlot(S, slot), inf = infoStorage(S, slot);
      var bh = g.KK_DIRI.bhHpAktif(S, m.id);
      var layarIsi = u.layar === 'toko' ? layarToko(S, slot, os, m, u) : layarHome(S, slot, os, m);
      tubuh = '<div class="po-bingkai ' + os + (st.baterai < 1 ? ' mati' : '') + '"><div class="po-layar ' + os + '">' + barStatus(S, slot, os) + layarIsi + '</div><div class="po-nav ' + os + '"></div></div>' +
        '<p class="po-ringkas"><b>' + esc(m.nama.replace(/\s*\(Charger.*$/, '')) + '</b><br><small>' + (os === 'ios' ? 'iOS' : 'Android') + ' · RAM ' + m.ram + ' GB · Penyimpanan ' + inf.apk + '/' + (inf.total - inf.sistem) + ' GB · Baterai ' + bat(S, slot) + '% · BH ' + (Math.round(bh * 10) / 10) + '% · ' + Math.round((S.gadget[m.id] && S.gadget[m.id].siklus) || 0) + ' siklus · ' + Math.round(suhuSlot(S, slot)) + '°C</small></p>' +
        '<div class="ki-aksi" style="margin:4px 0"><button type="button" class="chip-tombol' + (st.cas ? ' pilih' : '') + '" data-aksi="ponselCas:' + slot + '">' + (st.cas ? '🔌 Sedang dicas' : '🔌 Cas HP ini') + '</button><button type="button" class="chip-tombol" data-aksi="ponsel:slot:' + slot + '" data-ganti="1">↻ Layar utama</button></div>' +
        '<details class="po-ganti"><summary>Ganti HP untuk ' + NAMA_SLOT[slot] + '</summary>' + pilihHp(S, slot) + '</details>';
    }
    tubuh += kartuDaya(S);
    return util.kepala('Ponsel', 'HP kerja dan HP pribadi') + util.pesan + seg + tubuh;
  }
  function badge(S) {
    var a = S.hp && S.hp.baterai < 20, b = S.hp2 && S.hp2.baterai < 20; return (a || b) ? '!' : '';
  }

  g.KK_PONSEL = {
    mulai: mulai, layar: layar, aksi: aksi, tik: tik, pasang: pasang, hpBaru: hpBaru, sosmedToggle: sosmedToggle, instal: instal, hapus: hapus, main: main, toggleCas: toggleCas,
    infoStorage: infoStorage, osHp: osHp, tersedia: tersedia, katalog: katalog, cari: cari, adaDiMana: adaDiMana, terpasang: terpasang,
    lepas: lepas, sinkronSosmed: sinkronSosmed, badge: badge, idSlot: idSlot, stSlot: stSlot, modelSlot: modelSlot, ramPakai: ramPakai
  };
})(window);
