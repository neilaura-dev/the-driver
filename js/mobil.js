/* mobil.js — beli mobil (tunai, kredit), bensin, servis, pajak, jual, dan perjalanan.
   Pikap untuk pesanan besar dan pindahan; mobil lain untuk pulang-pergi saat hujan dan gengsi. Angka dari nyata.js. */
(function (g) {
  'use strict';
  var N = g.KK_NYATA, KAL = g.KK_KAL, R = N.rawatMobil, KR = N.kreditMobil;
  var KECEPATAN = { biasa: 28, pulangKantor: 15, hujan: 20, banjir: 8 };

  function rp(n) { return 'Rp' + Math.round(n).toLocaleString('id-ID'); }
  function blnNo(n) { var t = KAL.tgl(n); return t.y * 12 + t.m; }
  function blnTagih(S, tempo) { var t = KAL.tgl(S.hari); return t.y * 12 + t.m + (t.d > tempo ? 1 : 0); }
  function M() { return g.KK_MOTOR; }
  function model(id) { return N.mobil.filter(function (x) { return x.id === id; })[0]; }
  function sinkronAktif(S) {
    S.armadaMobil = S.armadaMobil || [];
    if (!S.armadaMobil.length) { S.mobilAktif = 0; S.mobil = null; return; }
    if (S.mobilAktif == null || S.mobilAktif < 0 || S.mobilAktif >= S.armadaMobil.length) S.mobilAktif = 0;
    S.mobil = S.armadaMobil[S.mobilAktif];
  }
  var UPGRADE_MAKS = 5;
  var UPGRADE_URUTAN = ['mesin', 'tangki', 'efisiensi', 'suspensi', 'rem', 'ac', 'interior', 'pelindung', 'bagasi', 'mesin_awet'];
  var UPGRADE_INFO = {
    mesin:      { ikon: '⚡', nama: 'Mesin & Remap ECU',         ket: '+12 km/j top speed & akselerasi lebih responsif tiap level',                  persenHarga: 0.025, naikHarga: 0.018, minHarga: 3500000 },
    tangki:     { ikon: '⛽', nama: 'Tangki BBM / Baterai EV',    ket: '+15% kapasitas tangki/baterai tiap level',                                    persenHarga: 0.018, naikHarga: 0.013, minHarga: 2500000 },
    efisiensi:  { ikon: '🌿', nama: 'Efisiensi / Tune-Up Eco',   ket: '+12% lebih irit km/liter (atau km/kWh) tiap level',                           persenHarga: 0.020, naikHarga: 0.015, minHarga: 2800000 },
    suspensi:   { ikon: '🛞', nama: 'Suspensi & Kaki-Kaki Pro',  ket: '+8% kecepatan aman di jalan rusak/tanah & −14% aus suspensi tiap level',      persenHarga: 0.019, naikHarga: 0.014, minHarga: 2600000 },
    rem:        { ikon: '🛑', nama: 'Rem Big Brake Kit',         ket: '−14% aus kampas rem, +4% stabil hujan/tikungan & −14% risiko insiden/level',  persenHarga: 0.017, naikHarga: 0.012, minHarga: 2200000 },
    ac:         { ikon: '❄️', nama: 'AC & Insulasi Kabin',       ket: '−12% beban BBM AC/Heater & +0.05 kenyamanan suhu kabin tiap level',           persenHarga: 0.015, naikHarga: 0.011, minHarga: 2000000 },
    interior:   { ikon: '🛋️', nama: 'Interior & Peredam Kabin',  ket: '+0.07 rating kenyamanan penumpang & kabin makin senyap tiap level',           persenHarga: 0.022, naikHarga: 0.016, minHarga: 3000000 },
    pelindung:  { ikon: '✨', nama: 'Nano Ceramic Coating',      ket: '−14% laju kotor debu/hujan/lumpur & kilap cat tahan lama tiap level',         persenHarga: 0.014, naikHarga: 0.010, minHarga: 1800000 },
    bagasi:     { ikon: '🧳', nama: 'Roof Box & Bagasi Ekstra',  ket: '+2 slot ken BBM bagasi (+40 L) tiap level (maks 22 ken / 440 L)',             persenHarga: 0.016, naikHarga: 0.012, minHarga: 2100000 },
    mesin_awet: { ikon: '🔩', nama: 'Pendingin & Ketahanan',     ket: '+20% interval servis berkala & −12% aus aki/lampu tiap level',                persenHarga: 0.018, naikHarga: 0.013, minHarga: 2400000 }
  };
  function normMobil(c) {
    if (!c || !c.id) return;
    var ref = model(c.id);
    if (!c.upg || typeof c.upg !== 'object') c.upg = {};
    UPGRADE_URUTAN.forEach(function (uk) {
      if (typeof c.upg[uk] !== 'number' || isNaN(c.upg[uk])) c.upg[uk] = 0;
      c.upg[uk] = Math.max(0, Math.min(UPGRADE_MAKS, Math.round(c.upg[uk])));
    });
    if (ref && ref.bbm === 'listrik' && c.bbm !== 'listrik') {
      c.bbm = 'listrik'; c.ngelitik = false;
    }
    var baseKml = (ref && ref.kml) || c.baseKml || c.kml || 12;
    var baseTangki = (ref && ref.tangki) || c.baseTangki || c.tangki || 45;
    c.baseKml = baseKml;
    c.baseTangki = baseTangki;
    var bbmF = (g.KK_TANKI && g.KK_TANKI.faktorKonsumsi && c.bbmJenisAktif) ? g.KK_TANKI.faktorKonsumsi(c.bbm || 'pertalite', c.bbmJenisAktif) : 1;
    var modEff = 1 + ((c.modif && c.modif.velg_forged) ? 0.03 : 0) + ((c.modif && c.modif.filter_kn) ? 0.04 : 0);
    c.kml = Math.round(baseKml * (1 + (c.upg.efisiensi || 0) * 0.12) * modEff * bbmF * 100) / 100;
    c.tangki = Math.round(baseTangki * (1 + (c.upg.tangki || 0) * 0.15) * 10) / 10;
    if (ref && ref.kursi) c.kursi = ref.kursi;
    if (typeof c.isi !== 'number' || isNaN(c.isi)) c.isi = 0.5;
    if (c.isi > 1) c.isi = Math.min(1, c.isi / (c.tangki || 45));
    if (c.kmBan == null) c.kmBan = c.km || 0;
    if (c.totalHasil == null) c.totalHasil = 0;
    if (c.totalUpgrade == null) c.totalUpgrade = 0;
  }
  function biayaUpgrade(c, jenis) {
    var info = UPGRADE_INFO[jenis];
    if (!c || !info) return 0;
    var lvl = (c.upg && c.upg[jenis]) || 0;
    var hDasar = c.harga || (model(c.id) && model(c.id).harga) || 200000000;
    return Math.max(info.minHarga, Math.round(hDasar * (info.persenHarga + lvl * info.naikHarga) / 100000) * 100000);
  }
  function upgrade(S, jenis) {
    var c = S.mobil;
    if (!c) return 'Belum punya mobil.';
    var info = UPGRADE_INFO[jenis];
    if (!info) return 'Jenis upgrade tidak dikenal.';
    normMobil(c);
    var lvl = c.upg[jenis] || 0;
    if (lvl >= UPGRADE_MAKS) return info.nama + ' sudah level maksimal (Lv ' + UPGRADE_MAKS + ').';
    var biaya = biayaUpgrade(c, jenis);
    if (g.KK_UANG && g.KK_UANG.bayarPilihan) {
      var byUp = g.KK_UANG.bayarPilihan(S, biaya, 'Upgrade ' + info.nama + ' ' + c.nama + ' (Lv ' + (lvl + 1) + ')', S._metodeBayar || 'bank');
      if (byUp !== true) return byUp;
    } else if (S.bank.saldo >= biaya) { S.bank.saldo -= biaya; M().catatBank(S, 'Upgrade ' + info.nama + ' ' + c.nama + ' (Lv ' + (lvl + 1) + ')', -biaya); }
    else if ((S.uang && S.uang.dompet || 0) >= biaya) { S.uang.dompet -= biaya; }
    else return 'Dana tidak cukup untuk upgrade ' + info.nama + ' (' + rp(biaya) + ').';
    var literSebelum = c.isi * c.tangki;
    c.upg[jenis] = lvl + 1;
    c.totalUpgrade = (c.totalUpgrade || 0) + biaya;
    normMobil(c);
    if (jenis === 'tangki' && c.tangki > 0) c.isi = Math.max(0, Math.min(1, literSebelum / c.tangki));
    return { ok: true, biaya: biaya, level: c.upg[jenis], teks: 'Upgrade ' + info.nama + ' ' + c.nama + ' naik ke Lv ' + c.upg[jenis] + '/' + UPGRADE_MAKS + ' (' + rp(biaya) + ')!' };
  }
  function siapkan(S) {
    if (S.mobil === undefined) S.mobil = null;
    if (!S.armadaMobil) {
      S.armadaMobil = S.mobil ? [S.mobil] : [];
      S.mobilAktif = 0;
    }
    S.armadaMobil.forEach(normMobil);
    sinkronAktif(S);
    if (!S.bisnisMobil) S.bisnisMobil = { carAktif: false, hariIni: { trip: 0, bersih: 0 }, total: { trip: 0, bersih: 0 } };
    if (!S.pasarMobilBekas || !S.pasarMobilBekas.unit || !S.pasarMobilBekas.unit.length) bekasBaru(S);
    return S;
  }
  function bekasBaru(S) {
    var tK = KAL.tgl(S.hari || 0), thnKini = tK.y, blnKini = tK.m;
    var pool = (N.mobilBekas || []).filter(function (x) {
      var th0 = x.tahun ? x.tahun[0] : 2019;
      var bl0 = x.bulanRilis || 1;
      return th0 < thnKini || (th0 === thnKini && bl0 <= blnKini);
    }), unit = [], dipakai = {};
    if (!pool.length) { S.pasarMobilBekas = { minggu: Math.floor((S.hari || 0) / 7), unit: [] }; return; }
    for (var i = 0; i < Math.min(24, pool.length); i++) {
      var b = pool[Math.floor(Math.random() * pool.length)], coba = 0;
      while (dipakai[b.id] && coba++ < 20) b = pool[Math.floor(Math.random() * pool.length)];
      dipakai[b.id] = true;
      var thnMaks = Math.min(b.tahun[1], thnKini), thnMin = Math.min(b.tahun[0], thnMaks);
      var tahun = thnMin + Math.floor(Math.random() * (thnMaks - thnMin + 1));
      var kondisi = ['baik', 'sedang', 'kurang'][Math.floor(Math.random() * 3)];
      var mutu = { baik: 0.82, sedang: 0.5, kurang: 0.18 }[kondisi] + (Math.random() - 0.5) * 0.14;
      var harga = Math.round((b.min + (b.maks - b.min) * Math.max(0, Math.min(1, mutu))) / 500000) * 500000;
      unit.push({ id: b.id, tahun: tahun, kondisi: kondisi, km: 28000 + Math.floor(Math.random() * 110000), harga: harga });
    }
    unit.sort(function (a, b) { return a.harga - b.harga; });
    S.pasarMobilBekas = { minggu: Math.floor((S.hari || 0) / 7), unit: unit };
  }
  function beliBekas(S, i, cara) {
    var e = cekGarasi(S); if (e) return e;
    if (!S.pasarMobilBekas || !S.pasarMobilBekas.unit || !S.pasarMobilBekas.unit[i]) return 'Unit mobil bekas sudah terjual.';
    var u = S.pasarMobilBekas.unit[i];
    var b = (N.mobilBekas || []).filter(function (x) { return x.id === u.id; })[0];
    if (!b) return 'Model mobil bekas tidak dikenal.';
    var by = bayarDealer(S, u.harga, 'Beli bekas ' + b.nama.replace(' (bekas)', '') + ' ' + u.tahun, cara);
    if (by !== true) return by;
    var unit = mobilBaru({ id: b.id, nama: b.nama.replace(' (bekas)', '') + ' ' + u.tahun, harga: u.harga, kml: b.kml, bbm: b.bbm, tangki: b.tangki, kursi: b.kursi, muat: b.muat, bentuk: b.bentuk, kelas: b.kelas }, S);
    unit.bekas = { kondisi: u.kondisi, tahun: u.tahun };
    unit.km = u.km; unit.kmServis = u.km - Math.floor(Math.random() * 8000); unit.kmBan = u.km - Math.floor(Math.random() * 25000);
    unit.pajakTempo = S.hari + 30 + Math.floor(Math.random() * 300);
    unit.kotaLokasi = (g.KK_DIRI && g.KK_DIRI.kabDi) ? (g.KK_DIRI.kabDi(S) || S.kota) : S.kota;
    tambahArmada(S, unit);
    S.pasarMobilBekas.unit.splice(i, 1);
    return true;
  }
  function pilihAktif(S, idx) {
    if (!S.armadaMobil || !S.armadaMobil[idx]) return 'Mobil tidak ditemukan.';
    if (S.ojek && S.ojek.online && (S.ojek.mode === 'mobil' || S.ojek.mode === 'pikap')) return 'Berhenti narik GoCar/GrabCar/Pick Up dulu sebelum ganti mobil utama.';
    if (S.travel && S.travel.aktif) return 'Selesaikan Travel dulu sebelum ganti mobil utama.';
    var spE = g.KK_EKSPEDISI && g.KK_EKSPEDISI.supirUntukMobil(S, +idx);
    if (spE) return 'Pikap ini dipegang supir ekspedisi ' + spE.nama + (spE.lokasi !== S.kota ? ' dan sedang ada di ' + g.KK_EKSPEDISI.nama(spE.lokasi) : '') + '. Lepas supirnya dulu.';
    if (g.KK_EKSPEDISI && g.KK_EKSPEDISI.sedangDiLuar(S) && +idx !== (S.mobilAktif || 0)) return 'Pikapmu masih di luar kota (ekspedisi). Bawa pulang dulu sebelum ganti mobil utama.';
    S.mobilAktif = idx;
    S.armadaMobil.forEach(normMobil);
    sinkronAktif(S);
    if (g.KK_TRAVEL && g.KK_TRAVEL.sinkronMobilSupir) g.KK_TRAVEL.sinkronMobilSupir(S);
    return true;
  }
  function jumlah(S) { return S.armadaMobil ? S.armadaMobil.length : (S.mobil ? 1 : 0); }
  function punya(S) { return !!S.mobil; }
  function disewakan(S, idx) {
    var i = idx != null ? +idx : ((S && S.mobilAktif) || 0);
    return !!(S && S.sewaBarang && S.sewaBarang['mobil:' + i]);
  }
  function siapPakai(S) { return !!S.mobil && !disewakan(S); }
  function pikap(S) { return !!S.mobil && S.mobil.bentuk === 'pikap'; }
  function kapasitasPenumpang(S, unit) {
    var m = unit || (S && S.mobil);
    if (!m) return 0;
    if (m.bentuk === 'pikap') return 0;
    var ref = model(m.id);
    if (ref && ref.kursi > 0) return Math.max(m.kursi || 0, ref.kursi);
    if (m.kursi > 0) return m.kursi;
    return (N.bisnisMobil && N.bisnisMobil.kapasitas[m.bentuk]) || 0;
  }
  function daftarCar(S) {
    if (!S.mobil) return 'Belum punya mobil.';
    if (pikap(S)) return 'Mobil pikap tidak bisa untuk GoCar/GrabCar. Gunakan untuk Jasa Angkutan.';
    S.bisnisMobil.carAktif = true;
    return true;
  }
  /* narik GoCar / GrabCar satu trip dalam kota */
  function ambilOrderCar(S) {
    var m = S.mobil;
    if (!m) return 'Belum punya mobil.';
    if (pikap(S)) return 'Mobil pikap hanya untuk Jasa Angkutan barang.';
    if (!S.bisnisMobil.carAktif) return 'Aktifkan akun GoCar / GrabCar dulu.';
    var km = Math.round((4 + Math.random() * 14) * 10) / 10;
    if (!cukup(S, km)) return 'Bensin mobil tidak cukup untuk order ' + km + ' km. Isi bensin dulu.';
    var r = jalan(S, km, 1); if (!r.ok) return r.alasan;
    var BM = N.bisnisMobil, tarifDasar = g.KK_OJEK ? g.KK_OJEK.tarif(S, km) : km * 3000;
    var pengaliKls = (g.KK_RUTE && g.KK_RUTE.pengaliKelasMobil) ? g.KK_RUTE.pengaliKelasMobil(m) : 1;
    var promo = (g.KK_DUNIA && g.KK_DUNIA.faktorKeramaian) ? g.KK_DUNIA.faktorKeramaian(S) : 1;
    var kotor = Math.round(tarifDasar * BM.kaliTarifCar * pengaliKls * promo / 1000) * 1000;
    var bersih = Math.round(kotor * (1 - BM.potonganCar) / 500) * 500;
    S.ojek.dompet += bersih;
    S.bisnisMobil.hariIni.trip++; S.bisnisMobil.hariIni.bersih += bersih;
    S.bisnisMobil.total.trip++; S.bisnisMobil.total.bersih += bersih;
    m.totalHasil = (m.totalHasil || 0) + bersih;
    S.penghasilanBulanIni = (S.penghasilanBulanIni || 0) + bersih;
    S.hariIni.mobil = (S.hariIni.mobil || 0) + bersih;
    return { ok: true, menit: Math.max(25, r.menit), bersih: bersih, teks: 'Order GoCar/GrabCar selesai (' + km + ' km). Masuk saldo +' + rp(bersih) + '.' };
  }
  /* bisnis Travel antarkota: angkut penumpang ke kota sebelah/lain, ongkos per orang x jumlah penumpang, potong bensin */
  function ruteTravel(S) { return (N.bisnisMobil && N.bisnisMobil.ruteTravel[S.kota]) || []; }
  function jalanTravel(S, ruteId) {
    var m = S.mobil;
    if (g.KK_EKSPEDISI && g.KK_EKSPEDISI.sedangDiLuar(S)) return 'Pikapmu masih di luar kota (ekspedisi). Pulang dulu.';
    if (!m) return 'Belum punya mobil.';
    var kap = kapasitasPenumpang(S);
    if (kap < 2) return 'Mobil ini tidak cocok untuk travel penumpang. Pakai MPV, SUV, hatchback, atau sedan.';
    var rt = ruteTravel(S).filter(function (x) { return x.id === ruteId; })[0];
    if (!rt) return 'Rute travel tidak ditemukan.';
    /* P99: BBM perjalanan tidak lagi dipotong otomatis; bensin nanti diambil dari stok tanki rumah */
    var biayaBbm = 0;
    var minP = Math.max(2, kap - 2), rameM = !!(g.KK_DUNIA && g.KK_DUNIA.statusKeramaian && g.KK_DUNIA.statusKeramaian(S).kode === 'rame'), pnp = rameM ? kap : (minP + Math.floor(Math.random() * (kap - minP + 1)));
    var kotor = pnp * rt.ongkos, bersih = kotor - biayaBbm;
    S.bank.saldo += kotor; M().catatBank(S, 'Travel ' + rt.tujuan + ' (' + pnp + ' penumpang)', kotor);
    m.km += rt.km;
    S.bisnisMobil.hariIni.trip++; S.bisnisMobil.hariIni.bersih += bersih;
    S.bisnisMobil.total.trip++; S.bisnisMobil.total.bersih += bersih;
    m.totalHasil = (m.totalHasil || 0) + bersih;
    S.penghasilanBulanIni = (S.penghasilanBulanIni || 0) + bersih;
    S.hariIni.mobil = (S.hariIni.mobil || 0) + bersih;
    S.hariIni.bensin = (S.hariIni.bensin || 0) + biayaBbm;
    return { ok: true, menit: Math.round(rt.jam * 60), bersih: bersih, teks: 'Travel ke ' + rt.tujuan + ' selesai! ' + pnp + ' penumpang × ' + rp(rt.ongkos) + ' = ' + rp(kotor) + ', bensin ' + rp(biayaBbm) + ', bersih +' + rp(bersih) + '.' };
  }
  /* jasa angkutan barang khusus mobil pikap (L300 / Gran Max / Carry / Hilux) */
  function jalanAngkutan(S, angId) {
    var m = S.mobil, kSup = g.KK_KERJA_SUPIR && g.KK_KERJA_SUPIR.terkunci(S); if (kSup) return kSup;
    if (g.KK_EKSPEDISI && g.KK_EKSPEDISI.sedangDiLuar(S)) return 'Pikapmu masih di luar kota (ekspedisi). Pulang dulu.';
    if (!m || !pikap(S)) return 'Jasa angkutan butuh mobil pikap (Gran Max, Carry, Hilux, atau L300).';
    var ang = (N.bisnisMobil && N.bisnisMobil.angkutan || []).filter(function (x) { return x.id === angId; })[0];
    if (!ang) return 'Order angkutan tidak ditemukan.';
    if (!cukup(S, ang.km)) return 'Bensin pikap tidak cukup untuk ' + ang.km + ' km. Isi dulu.';
    var r = jalan(S, ang.km, 1); if (!r.ok) return r.alasan;
    var promo = (g.KK_DUNIA && g.KK_DUNIA.faktorKeramaian) ? g.KK_DUNIA.faktorKeramaian(S) : 1;
    var bayar = Math.round(ang.bayar * promo / 5000) * 5000;
    S.bank.saldo += bayar; M().catatBank(S, 'Jasa angkutan: ' + ang.nama, bayar);
    S.bisnisMobil.hariIni.trip++; S.bisnisMobil.hariIni.bersih += bayar;
    S.bisnisMobil.total.trip++; S.bisnisMobil.total.bersih += bayar;
    m.totalHasil = (m.totalHasil || 0) + bayar;
    S.penghasilanBulanIni = (S.penghasilanBulanIni || 0) + bayar;
    S.hariIni.mobil = (S.hariIni.mobil || 0) + bayar;
    return { ok: true, menit: Math.round(ang.jam * 60), bersih: bayar, teks: 'Jasa angkutan "' + ang.nama + '" selesai (' + ang.km + ' km). Pendapatan +' + rp(bayar) + ' masuk rekening.' };
  }

  function mobilBaru(m, S) {
    return { id: m.id, nama: m.nama, harga: m.harga, kml: m.kml, baseKml: m.kml, bbm: m.bbm, tangki: m.tangki, baseTangki: m.tangki, kursi: m.kursi || 0, isi: 0.25, muat: m.muat, bentuk: m.bentuk, kelas: m.kelas,
      upg: { mesin: 0, tangki: 0, efisiensi: 0 }, totalUpgrade: 0,
      km: 0, kmServis: 0, kmBan: 0, totalHasil: 0, kredit: null, pajakTempo: S.hari + 365, dibeli: S.hari };
  }
  function cekGarasi(S) {
    S.armadaMobil = S.armadaMobil || (S.mobil ? [S.mobil] : []);
    return null; /* bisa punya lebih dari 1 mobil tanpa batas */
  }
  function tambahArmada(S, unit) {
    S.armadaMobil = S.armadaMobil || (S.mobil ? [S.mobil] : []);
    S.armadaMobil.push(unit);
    S.mobilAktif = S.armadaMobil.length - 1;
    sinkronAktif(S);
  }
  function bayarDealer(S, jml, ket, cara) {
    return g.KK_UANG.bayarPilihan(S, jml, 'Dealer Mobil: ' + ket, S._metodeBayar || cara || 'bank', { tanpaIndeks: true });
  }
  function kotaBeliAktif(S) {
    return (g.KK_DIRI && g.KK_DIRI.kabDi) ? (g.KK_DIRI.kabDi(S) || S.kota) : S.kota;
  }
  function beliTunai(S, id, cara) {
    var e = cekGarasi(S); if (e) return e;
    var m = model(id); if (!m) return 'Mobil tidak dikenal.';
    var tK = KAL.tgl(S.hari), thC = m.tahun || 2020, blC = m.bulanRilis || 1;
    if (m.akhir && (tK.y > m.akhir[0] || (tK.y === m.akhir[0] && tK.m >= m.akhir[1]))) return m.nama + ' sudah tidak dijual lagi di dealer resmi. Cari di mobil bekas.';
    if (thC > tK.y || (thC === tK.y && blC > tK.m)) return m.nama + ' baru rilis ' + ((N.namaBulan && N.namaBulan[blC - 1]) || ('Bulan ' + blC)) + ' ' + thC + '.';
    var inf = (g.KK_PASAR_KEND && g.KK_PASAR_KEND.infoPasar) ? g.KK_PASAR_KEND.infoPasar(S, m, 'mobil') : null;
    var totalHrg = inf ? inf.totalHarga : m.harga;
    var by = bayarDealer(S, totalHrg, (inf && inf.impor ? 'Impor ' : 'Beli ') + m.nama + ' tunai', cara);
    if (by !== true) return by;
    var unit = mobilBaru(m, S);
    unit.harga = totalHrg;
    unit.kotaLokasi = kotaBeliAktif(S);
    if (inf && inf.impor && inf.hariInden > 0 && g.KK_PASAR_KEND && g.KK_PASAR_KEND.catatInden) {
      var rec = g.KK_PASAR_KEND.catatInden(S, 'mobil', unit, inf, unit.kotaLokasi);
      return { ok: true, inden: true, hariInden: inf.hariInden, hariTiba: rec.hariTiba, asalNama: inf.asalNama, bendera: inf.bendera, nama: m.nama, totalHarga: totalHrg, biayaPajak: inf.biayaPajak, biayaOngkir: inf.biayaOngkir };
    }
    tambahArmada(S, unit); return true;
  }
  function hitungKredit(harga, dp, tenor) {
    var uangMuka = Math.round(harga * dp / 1e6) * 1e6, pokok = harga - uangMuka;
    var angsuran = Math.round((pokok * (1 + KR.bungaFlat * tenor) / tenor + harga * KR.asuransi) / 1000) * 1000;
    return { dp: uangMuka, angsuran: angsuran, total: uangMuka + angsuran * tenor };
  }
  function beliKredit(S, id, dp, tenor, cara) {
    var e = cekGarasi(S); if (e) return e;
    if (S.kreditBuruk) return KR.leasing + ' menolak: ada riwayat telat bayar cicilan.';
    var m = model(id); if (!m) return 'Mobil tidak dikenal.';
    var tK = KAL.tgl(S.hari), thC = m.tahun || 2020, blC = m.bulanRilis || 1;
    if (m.akhir && (tK.y > m.akhir[0] || (tK.y === m.akhir[0] && tK.m >= m.akhir[1]))) return m.nama + ' sudah tidak dijual lagi di dealer resmi. Cari di mobil bekas.';
    if (thC > tK.y || (thC === tK.y && blC > tK.m)) return m.nama + ' baru rilis ' + ((N.namaBulan && N.namaBulan[blC - 1]) || ('Bulan ' + blC)) + ' ' + thC + '.';
    var inf = (g.KK_PASAR_KEND && g.KK_PASAR_KEND.infoPasar) ? g.KK_PASAR_KEND.infoPasar(S, m, 'mobil') : null;
    var totalHrg = inf ? inf.totalHarga : m.harga;
    var k = hitungKredit(totalHrg, dp, tenor);
    var by = bayarDealer(S, k.dp, 'Uang muka kredit ' + (inf && inf.impor ? 'Impor ' : '') + m.nama, cara || 'bank');
    if (by !== true) return by;
    var unit = mobilBaru(m, S);
    unit.harga = totalHrg;
    unit.kotaLokasi = kotaBeliAktif(S);
    unit.kredit = { angsuran: k.angsuran, sisa: tenor, tenor: tenor, tempo: Math.min(28, KAL.tgl(S.hari).d), terbayarSampai: blnNo(S.hari), tunggakan: 0, bulanTelat: 0, denda: 0 };
    if (inf && inf.impor && inf.hariInden > 0 && g.KK_PASAR_KEND && g.KK_PASAR_KEND.catatInden) {
      var rec = g.KK_PASAR_KEND.catatInden(S, 'mobil', unit, inf, unit.kotaLokasi);
      return { ok: true, inden: true, hariInden: inf.hariInden, hariTiba: rec.hariTiba, asalNama: inf.asalNama, bendera: inf.bendera, nama: m.nama, totalHarga: totalHrg, biayaPajak: inf.biayaPajak, biayaOngkir: inf.biayaOngkir };
    }
    tambahArmada(S, unit);
    return true;
  }
  function jual(S, idx) {
    var i = idx != null ? +idx : (S.mobilAktif || 0);
    var m = (S.armadaMobil && S.armadaMobil[i]) || S.mobil;
    if (!m) return 'Belum punya mobil.';
    if (m.kredit) return 'Mobil masih kredit. Lunasi dulu sebelum dijual.';
    if (i === (S.mobilAktif || 0) && ((S.ojek && S.ojek.online && (S.ojek.mode === 'mobil' || S.ojek.mode === 'pikap')) || (S.travel && S.travel.aktif))) return 'Selesaikan GoCar/Pick Up/Travel dulu sebelum menjual mobil aktif.';
    var h = M().nilaiJual(S, m); S.bank.saldo += h; M().catatBank(S, 'Jual ' + m.nama, h);
    if (S.armadaMobil && S.armadaMobil.length) {
      S.armadaMobil.splice(i, 1); S.mobilAktif = 0; sinkronAktif(S);
      if (S.sewaBarang) {
        var baruSwM = {};
        Object.keys(S.sewaBarang).forEach(function (k) {
          if (k.indexOf('mobil:') === 0) {
            var ki = +k.slice(6);
            if (ki < i) baruSwM[k] = S.sewaBarang[k];
            else if (ki > i) baruSwM['mobil:' + (ki - 1)] = S.sewaBarang[k];
          } else baruSwM[k] = S.sewaBarang[k];
        });
        S.sewaBarang = baruSwM;
      }
      if (S.travel && S.travel.supir && S.travel.supir.length) {
        S.travel.supir.forEach(function (sp) {
          if (sp.mobilIdx === i) sp.mobilIdx = null;
          else if (sp.mobilIdx > i) sp.mobilIdx--;
        });
        if (g.KK_TRAVEL && g.KK_TRAVEL.sinkronMobilSupir) g.KK_TRAVEL.sinkronMobilSupir(S);
      }
    }
    else { S.mobil = null; if (S.sewaBarang) delete S.sewaBarang['mobil:0']; }
    return { ok: true, harga: h };
  }
  function bayarCicilan(S) {
    var m = S.mobil; if (!m || !m.kredit) return 'Tidak ada cicilan mobil.';
    var k = m.kredit;
    if (k.tunggakan > 0) {
      var bT = Math.round(k.tunggakan + (k.denda || 0));
      if (S.bank.saldo < bT) return 'Saldo rekening tidak cukup untuk bayar tunggakan + denda ' + rp(bT) + '.';
      S.bank.saldo -= bT; M().catatBank(S, 'Bayar tunggakan cicilan ' + m.nama, -bT);
      k.tunggakan = 0; k.denda = 0; k.bulanTelat = 0;
      if (k.sisa <= 0) m.kredit = null;
      return { ok: true, jml: bT, teks: 'Tunggakan cicilan mobil ' + rp(bT) + ' berhasil dilunasi!' + (!m.kredit ? ' Kredit mobil LUNAS!' : '') };
    }
    if (k.sisa <= 0) { m.kredit = null; return { ok: true, jml: 0, teks: 'Kredit mobil sudah lunas.' }; }
    var bA = k.angsuran;
    if (S.bank.saldo < bA) return 'Saldo rekening tidak cukup untuk bayar angsuran ' + rp(bA) + '.';
    S.bank.saldo -= bA; M().catatBank(S, 'Bayar angsuran ' + KR.leasing + ' ' + m.nama, -bA);
    k.sisa--;
    var nb = blnTagih(S, k.tempo);
    k.terbayarSampai = Math.max(k.terbayarSampai || (nb - 1), nb - 1) + 1;
    if (k.sisa <= 0 && !k.tunggakan) { m.kredit = null; return { ok: true, jml: bA, teks: 'Angsuran terakhir ' + rp(bA) + ' dibayar! Kredit mobil LUNAS, BPKB di tangan.' }; }
    return { ok: true, jml: bA, teks: 'Angsuran mobil ' + rp(bA) + ' dibayar (bulan ini lunas, tidak ditagih lagi). Sisa ' + k.sisa + ' bulan.' };
  }
  function lunasi(S) {
    var m = S.mobil; if (!m || !m.kredit) return 'Tidak ada kredit mobil.';
    var k = m.kredit, sisa = Math.round((k.sisa * k.angsuran * 0.9 + k.tunggakan + k.denda) / 1000) * 1000;
    if (S.bank.saldo < sisa) return 'Pelunasan ' + rp(sisa) + '. Saldo rekening tidak cukup.';
    S.bank.saldo -= sisa; M().catatBank(S, 'Pelunasan kredit ' + m.nama, -sisa); m.kredit = null;
    return { ok: true, jml: sisa };
  }

  /* bensin / cas listrik SPKLU, servis, ban, dan pajak dibayar melalui Kas Travel (auto top-up dari bank < 50 jt) */
  function danaRawat(S) {
    var LN = g.KK_LN;
    if (LN && LN.infoMataUang) {
      var im = LN.infoMataUang(S);
      if (im && im.asing) {
        var bLnR = (S.eko && S.eko.bankLn && S.eko.bankLn[im.neg]) ? (S.eko.bankLn[im.neg].saldo || 0) : 0;
        var idxH = (LN.indeksHargaNegara) ? (LN.indeksHargaNegara(S, im.neg) || 1) : 1;
        return Math.floor(((im.saldo || 0) + bLnR) * (im.kurs || 1) / Math.max(0.1, idxH));
      }
    }
    if (S._metodeBayar === 'dompet') return (S.uang && S.uang.dompet) || 0;
    if (S._metodeBayar === 'ewallet' || S._metodeBayar === 'qris') return g.KK_UANG.tersedia ? g.KK_UANG.tersedia(S) : 0;
    if (S._metodeBayar === 'kk') return g.KK_UANG.sisaLimitKk ? g.KK_UANG.sisaLimitKk(S) : 0;
    if (String(S._metodeBayar || '').indexOf('paylater') === 0) return g.KK_UANG.sisaLimitPaylater ? g.KK_UANG.sisaLimitPaylater(S) : 0;
    if (S._metodeBayar === 'bank') return Math.max(0, (S.bank && S.bank.saldo) || 0);
    if (g.KK_TRAVEL && g.KK_TRAVEL.danaKas) return g.KK_TRAVEL.danaKas(S);
    return Math.max(0, (S.bank && S.bank.saldo) || 0);
  }
  function bayarRawat(S, jml, ket, opsi) {
    jml = Math.round(jml || 0);
    if (jml <= 0) return 0;
    var LN = g.KK_LN;
    if (LN && LN.negaraAktif && LN.negaraAktif(S) !== 'id') {
      return g.KK_UANG.bayarPilihan(S, jml, ket, S._metodeBayar || 'dompet', opsi) === true ? jml : 0;
    }
    if (S._metodeBayar) {
      return g.KK_UANG.bayarPilihan(S, jml, ket, S._metodeBayar, opsi) === true ? jml : 0;
    }
    /* P672: Atomic full-payment check (Kas Travel -> Bank -> Dompet) agar tidak pernah memotong parsial jika dana kurang */
    var kasAda = (g.KK_TRAVEL && g.KK_TRAVEL.danaKas) ? g.KK_TRAVEL.danaKas(S) : 0;
    var bankAda = Math.max(0, (S.bank && S.bank.saldo) || 0);
    var dompetAda = Math.max(0, (S.uang && S.uang.dompet) || 0);
    var pakaiDompet = !!(opsi && opsi.fallbackDompet);
    if (kasAda + bankAda + (pakaiDompet ? dompetAda : 0) < jml) return 0;
    var sisa = jml;
    if (kasAda > 0 && g.KK_TRAVEL && g.KK_TRAVEL.bayarKasTravel) {
      sisa -= g.KK_TRAVEL.bayarKasTravel(S, sisa, ket, S.hari, false);
    }
    if (sisa > 0 && bankAda > 0) {
      var dariBank = Math.min(bankAda, sisa);
      S.bank.saldo -= dariBank;
      M().catatBank(S, ket, -dariBank);
      sisa -= dariBank;
    }
    if (sisa > 0 && pakaiDompet && dompetAda > 0) {
      var dariDomp = Math.min(dompetAda, sisa);
      S.uang.dompet -= dariDomp;
      sisa -= dariDomp;
    }
    return sisa <= 0 ? jml : 0;
  }
  function isiBensin(S, jenis, liter, pratinjau) {
    var m = S.mobil; if (!m) return 'Belum punya mobil.';
    var RON = M().RON, listrik = m.bbm === 'listrik';
    if (listrik) jenis = 'listrik';
    else if (m.bbm === 'solar') jenis = ['solar', 'dexlite', 'dex'].indexOf(jenis) >= 0 ? jenis : 'solar';
    else jenis = RON[jenis] ? jenis : m.bbm;
    var kosong = Math.round((m.tangki - m.isi * m.tangki) * 10) / 10;
    if (kosong < 1) return listrik ? 'Baterai mobil sudah penuh.' : 'Tangki sudah penuh.';
    liter = liter === 'penuh' || !liter ? kosong : Math.min(+liter, kosong);
    var inf = M().hargaBbmAsing ? M().hargaBbmAsing(S, jenis) : { asing: false, mata: 'IDR', hargaLokal: M().hargaBbm(S, jenis), hargaRp: M().hargaBbm(S, jenis), labelJenis: N.bbm.nama[jenis] || jenis, spbu: 'SPBU Pertamina', ev: 'SPKLU PLN' };
    var biaya = inf.asing ? Math.round(liter * inf.hargaRp) : Math.round(liter * inf.hargaRp / 100) * 100;
    var nomLokal = inf.asing ? (inf.des >= 2 ? Math.round(liter * inf.hargaLokal * 100) / 100 : Math.max(1, Math.round(liter * inf.hargaLokal))) : biaya;
    if (pratinjau) return { ok: true, pratinjau: true, biaya: biaya, liter: liter, jenis: jenis, mataLokal: inf.mata, nominalLokal: nomLokal, asing: !!inf.asing, labelJenis: inf.labelJenis };
    var opsiB = inf.asing ? { mataLokal: inf.mata, nominalLokal: nomLokal } : null;
    if (inf.asing) {
      var dib = bayarRawat(S, biaya, (listrik ? ('Cas EV ' + liter.toLocaleString('id-ID') + ' kWh') : ('Isi ' + (inf.labelJenis || N.bbm.nama[jenis]) + ' ' + liter.toLocaleString('id-ID') + ' L')) + ' · ' + m.nama, opsiB);
      if (!dib) return 'Saldo dompet ' + inf.mata + ' tidak cukup untuk ' + (listrik ? 'cas ' : 'isi BBM ') + 'di ' + (listrik ? inf.ev : inf.spbu) + ' (' + g.KK_LN.formatNominalLokal(nomLokal, inf.infoMata) + '). Tukar Rupiah di Layanan Warga → Valas.';
    } else if (S._metodeBayar) {
      var dibMet = bayarRawat(S, biaya, (listrik ? ('Cas SPKLU ' + liter.toLocaleString('id-ID') + ' kWh') : ('Isi ' + N.bbm.nama[jenis] + ' ' + liter.toLocaleString('id-ID') + ' L')) + ' · ' + m.nama);
      if (!dibMet) return 'Saldo metode pembayaran tidak cukup untuk ' + (listrik ? 'cas listrik ' : 'bensin ') + rp(biaya) + '.';
    } else {
      if (danaRawat(S) < biaya) return 'Saldo Kas Travel & rekening tidak cukup untuk ' + (listrik ? 'cas listrik ' : 'bensin ') + rp(biaya) + '.';
      bayarRawat(S, biaya, (listrik ? ('Cas SPKLU ' + liter.toLocaleString('id-ID') + ' kWh') : ('Isi ' + N.bbm.nama[jenis] + ' ' + liter.toLocaleString('id-ID') + ' L')) + ' · ' + m.nama);
    }
    m.isi = Math.min(1, m.isi + liter / Math.max(1, m.tangki || 40));
    S.hariIni.bensin = (S.hariIni.bensin || 0) + biaya;
    if (g.KK_TANKI && g.KK_TANKI.catatKml) g.KK_TANKI.catatKml(m, jenis);
    else m.ngelitik = !listrik && ['solar', 'dexlite', 'dex'].indexOf(jenis) < 0 && RON[jenis] < RON[m.bbm];
    return { ok: true, liter: liter, biaya: biaya, jenis: jenis, mataLokal: inf.mata, nominalLokal: nomLokal, asing: !!inf.asing, labelJenis: inf.labelJenis, spbu: inf.spbu };
  }
  function servis(S) {
    var m = S.mobil; if (!m) return 'Belum punya mobil.';
    if (danaRawat(S) < R.servis) return 'Saldo Kas Travel & rekening tidak cukup.';
    if (!bayarRawat(S, R.servis, 'Servis berkala ' + m.nama)) return 'Saldo tidak cukup untuk servis berkala ' + m.nama + '.';
    m.kmServis = m.km;
    S.hariIni.bengkel = (S.hariIni.bengkel || 0) + R.servis; return true;
  }
  function tagihanPajak(S) {
    var m = S.mobil; if (!m || S.hari < m.pajakTempo - 30) return 0;
    return Math.round(m.harga * R.pkb / 1000) * 1000 + R.swdkllj + (m.dendaPajak || 0);
  }
  function bayarPajak(S) {
    var m = S.mobil, t = tagihanPajak(S); if (!m) return 'Belum punya mobil.'; if (!t) return 'Pajak belum jatuh tempo.';
    if (danaRawat(S) < t) return 'Saldo Kas Travel & rekening tidak cukup.';
    if (!bayarRawat(S, t, 'Pajak tahunan ' + m.nama + ' (PKB + SWDKLLJ)', { tanpaIndeks: true })) return 'Saldo tidak cukup untuk bayar pajak ' + m.nama + '.';
    m.pajakTempo += 365; m.dendaPajak = 0; return true;
  }
  function intervalServis(m) {
    var lvAw = (m && m.upg && m.upg.mesin_awet) || 0;
    return Math.round((R.servisKm || 25000) * (1 + lvAw * 0.20));
  }
  function telatServis(S) { var m = S.mobil; return m ? Math.max(0, m.km - m.kmServis - intervalServis(m)) : 0; }
  function telatBan(S) { var m = S.mobil; return m ? Math.max(0, m.km - (m.kmBan || 0) - (R.banKm || 90000)) : 0; }
  function hargaBan(m) {
    if (!m) return 4200000;
    return (R.banHarga && R.banHarga[m.kelas || 'keluarga']) || 4200000;
  }
  function gantiBan(S) {
    var m = S.mobil; if (!m) return 'Belum punya mobil.';
    return gantiBanTerpilih(S, ['fl', 'fr', 'rl', 'rr'], 'bridgestone', false);
  }

  /* ---------- P669 + P674: Stok Ken / Jerigen BBM Bagasi (1 ken = 20 L, dasar 12 ken +2 ken/lv Roof Box & Bagasi Ekstra) ---------- */
  var KEN_LITER = 20, KEN_MAKS = 12;
  function kenMaksMobil(m) {
    var lvBg = (m && m.upg && m.upg.bagasi) || 0;
    var bonusRoof = (m && m.modif && m.modif.roof_rack_box) ? 3 : 0;
    return KEN_MAKS + lvBg * 2 + bonusRoof;
  }
  function siapkanKen(m) {
    if (!m) return null;
    if (!m.kenBbm || typeof m.kenBbm !== 'object') m.kenBbm = { liter: 0, jenis: m.bbm || 'pertalite' };
    if (typeof m.kenBbm.liter !== 'number' || isNaN(m.kenBbm.liter)) m.kenBbm.liter = 0;
    var maksK = kenMaksMobil(m);
    m.kenBbm.liter = Math.max(0, Math.min(KEN_LITER * maksK, Math.round(m.kenBbm.liter * 10) / 10));
    if (!m.kenBbm.jenis) m.kenBbm.jenis = m.bbm || 'pertalite';
    return m.kenBbm;
  }
  function infoKen(S) {
    var m = S && S.mobil;
    if (!m) return null;
    var ev = m.bbm === 'listrik';
    var k = siapkanKen(m);
    var jenis = m.bbm || k.jenis || 'pertalite';
    var inf = M().hargaBbmAsing ? M().hargaBbmAsing(S, jenis) : { asing: false, mata: 'IDR', hargaLokal: M().hargaBbm(S, jenis), hargaRp: M().hargaBbm(S, jenis), labelJenis: N.bbm.nama[jenis] || jenis };
    var maksK = kenMaksMobil(m);
    var maksL = KEN_LITER * maksK;
    var sisaRuangL = Math.max(0, Math.round((maksL - k.liter) * 10) / 10);
    var ruangKen = Math.floor(sisaRuangL / KEN_LITER);
    var harga1Ken = inf.asing ? Math.round(KEN_LITER * inf.hargaRp) : Math.round(KEN_LITER * inf.hargaRp / 100) * 100;
    return {
      ev: ev, liter: k.liter, maksLiter: maksL, kenTerisi: Math.round((k.liter / KEN_LITER) * 10) / 10,
      kenPenuh: Math.floor(k.liter / KEN_LITER), kenMaks: maksK, ruangKen: ruangKen, sisaRuangL: sisaRuangL,
      jenis: k.jenis || jenis, namaJenis: inf.labelJenis || N.bbm.nama[jenis] || jenis,
      harga1Ken: harga1Ken, asing: !!inf.asing, mata: inf.mata || 'IDR', hargaLokal1Ken: inf.asing ? Math.round(KEN_LITER * inf.hargaLokal * 100) / 100 : harga1Ken
    };
  }
  function beliKen(S, jmlKen, jenisOpt, pratinjau) {
    var m = S && S.mobil; if (!m) return 'Belum punya mobil.';
    if (m.bbm === 'listrik') return 'Mobil listrik tidak memakai jerigen BBM.';
    var k = siapkanKen(m);
    var jenis = jenisOpt || m.bbm || 'pertalite';
    var maksK = kenMaksMobil(m);
    var maksL = KEN_LITER * maksK;
    var ruangL = Math.max(0, Math.round((maksL - k.liter) * 10) / 10);
    if (ruangL < 1) return 'Bagasi ken BBM sudah penuh (' + maksK + '/' + maksK + ' ken · ' + maksL + ' L).';
    var literBeli = jmlKen === 'penuh' ? ruangL : Math.min(ruangL, Math.max(1, +jmlKen || 1) * KEN_LITER);
    var inf = M().hargaBbmAsing ? M().hargaBbmAsing(S, jenis) : { asing: false, mata: 'IDR', hargaLokal: M().hargaBbm(S, jenis), hargaRp: M().hargaBbm(S, jenis), labelJenis: N.bbm.nama[jenis] || jenis };
    var biaya = inf.asing ? Math.round(literBeli * inf.hargaRp) : Math.round(literBeli * inf.hargaRp / 100) * 100;
    var nomLokal = inf.asing ? (inf.des >= 2 ? Math.round(literBeli * inf.hargaLokal * 100) / 100 : Math.max(1, Math.round(literBeli * inf.hargaLokal))) : biaya;
    if (pratinjau) return { ok: true, pratinjau: true, biaya: biaya, liter: literBeli, ken: Math.round((literBeli / KEN_LITER) * 10) / 10, jenis: jenis, labelJenis: inf.labelJenis || N.bbm.nama[jenis] || jenis, asing: !!inf.asing, mataLokal: inf.mata, nominalLokal: nomLokal };
    var opsiB = inf.asing ? { mataLokal: inf.mata, nominalLokal: nomLokal } : null;
    if (!bayarRawat(S, biaya, 'Beli stok ken bagasi ' + literBeli + ' L (' + (inf.labelJenis || jenis) + ') · ' + m.nama, opsiB)) {
      return 'Saldo tidak cukup untuk beli stok ken BBM (' + rp(biaya) + ').';
    }
    k.liter = Math.min(maksL, Math.round((k.liter + literBeli) * 10) / 10);
    k.jenis = jenis;
    S.hariIni.bensin = (S.hariIni.bensin || 0) + biaya;
    return { ok: true, liter: literBeli, biaya: biaya, sisaKenL: k.liter, teks: '🛢️ Isi stok bagasi +' + literBeli + ' L (' + (Math.round(literBeli / KEN_LITER * 10) / 10) + ' ken) · Total stok ' + k.liter + '/' + maksL + ' L.' };
  }
  function tuangKen(S, literOpt) {
    var m = S && S.mobil; if (!m) return 'Belum punya mobil.';
    if (m.bbm === 'listrik') return 'Mobil listrik tidak memakai jerigen BBM.';
    var k = siapkanKen(m);
    if (k.liter < 0.5) return 'Stok ken BBM di bagasi kosong. Beli dulu di SPBU atau Rest Area.';
    var tangki = Math.max(1, m.tangki || 40);
    var kosong = Math.max(0, Math.round((tangki - (m.isi || 0) * tangki) * 10) / 10);
    if (kosong < 0.5) return 'Tangki mobil sudah penuh.';
    var tuang = literOpt === 'penuh' || !literOpt ? Math.min(kosong, k.liter) : Math.min(kosong, k.liter, Math.max(1, +literOpt));
    tuang = Math.round(tuang * 10) / 10;
    k.liter = Math.max(0, Math.round((k.liter - tuang) * 10) / 10);
    m.isi = Math.min(1, (m.isi || 0) + tuang / tangki);
    if (S.travel && S.travel.trip && S.travel.trip.mogokBbm && m.isi * tangki >= 1) {
      S.travel.trip.mogokBbm = false;
    }
    return { ok: true, liter: tuang, sisaKenL: k.liter, menit: 4, teks: '⛽ Menuang ' + tuang.toLocaleString('id-ID') + ' L dari ken bagasi ke tangki (sisa stok bagasi ' + k.liter.toLocaleString('id-ID') + ' L).' };
  }

  /* ---------- P669: Sistem Ban Per Posisi (FL/FR/RL/RR) & 7 Brand Ban Asli Dunia Nyata ---------- */
  var POSISI_BAN = [
    { id: 'fl', nama: 'Depan Kiri (FL)' },
    { id: 'fr', nama: 'Depan Kanan (FR)' },
    { id: 'rl', nama: 'Belakang Kiri (RL)' },
    { id: 'rr', nama: 'Belakang Kanan (RR)' }
  ];
  var BRAND_BAN = [
    { id: 'gt_radial', nama: 'GT Radial Champiro Eco', harga: 650000, umurKm: 42000, risikoBocor: 1.0, hematBbm: 1.0, gripHujan: 1.0, nyaman: 0, bonusTikungan: 1.0, ket: 'Ekonomis, standar harian (42rb km)' },
    { id: 'dunlop', nama: 'Dunlop Enasave EC300+', harga: 880000, umurKm: 50000, risikoBocor: 0.85, hematBbm: 0.97, gripHujan: 1.05, nyaman: 0.03, bonusTikungan: 1.0, ket: 'Irit BBM +3% & tahan 50rb km' },
    { id: 'bridgestone', nama: 'Bridgestone Turanza T005A', harga: 1280000, umurKm: 60000, risikoBocor: 0.65, hematBbm: 0.96, gripHujan: 1.12, nyaman: 0.08, bonusTikungan: 1.02, ket: 'Senyap, empuk & awet 60rb km' },
    { id: 'yokohama', nama: 'Yokohama BluEarth-GT AE51', harga: 1680000, umurKm: 65000, risikoBocor: 0.55, hematBbm: 0.95, gripHujan: 1.25, nyaman: 0.10, bonusTikungan: 1.04, ket: 'Cengkeraman hujan superior (−40% slip)' },
    { id: 'continental', nama: 'Continental UltraContact UC7', harga: 2150000, umurKm: 72000, risikoBocor: 0.42, hematBbm: 0.95, gripHujan: 1.28, nyaman: 0.14, bonusTikungan: 1.05, ket: 'Ultra-senyap, rem pakem, +rating nyaman' },
    { id: 'michelin', nama: 'Michelin Primacy 4+ / PS5', harga: 2850000, umurKm: 85000, risikoBocor: 0.30, hematBbm: 0.95, gripHujan: 1.32, nyaman: 0.18, bonusTikungan: 1.06, ket: 'Awet 85rb km, bocor −70%, hemat BBM +5%' },
    { id: 'pirelli', nama: 'Pirelli P Zero / Scorpion', harga: 3450000, umurKm: 78000, risikoBocor: 0.32, hematBbm: 0.96, gripHujan: 1.35, nyaman: 0.20, bonusTikungan: 1.10, ket: 'Flagship performa puncak, tikungan +10%' }
  ];
  function cariBrandBan(id) {
    for (var i = 0; i < BRAND_BAN.length; i++) if (BRAND_BAN[i].id === id) return BRAND_BAN[i];
    return BRAND_BAN[0];
  }
  function skalaHargaBanMobil(m) {
    if (!m) return 1;
    if (m.kelas === 'supercar' || m.kelas === 'sport') return 1.65;
    if (m.kelas === 'mewah') return 1.45;
    if (m.bentuk === 'suv' || m.bentuk === 'minibus') return 1.2;
    return 1;
  }
  function hargaSatuBan(m, brandId) {
    var b = cariBrandBan(brandId);
    return Math.round((b.harga * skalaHargaBanMobil(m)) / 10000) * 10000;
  }
  function siapkanBan(m) {
    if (!m) return null;
    if (!m.ban || typeof m.ban !== 'object') {
      var defBrand = (m.kelas === 'mewah' || m.kelas === 'sport' || m.kelas === 'supercar') ? 'michelin' : (m.bentuk === 'suv' ? 'bridgestone' : 'gt_radial');
      var km0 = m.kmBan || 0;
      m.ban = {
        fl: { brand: defBrand, km: km0, tambal: 0, bocor: false },
        fr: { brand: defBrand, km: km0, tambal: 0, bocor: false },
        rl: { brand: defBrand, km: km0, tambal: 0, bocor: false },
        rr: { brand: defBrand, km: km0, tambal: 0, bocor: false }
      };
    }
    ['fl', 'fr', 'rl', 'rr'].forEach(function (p) {
      if (!m.ban[p]) m.ban[p] = { brand: 'gt_radial', km: m.kmBan || 0, tambal: 0, bocor: false };
    });
    return m.ban;
  }
  function infoBan(S) {
    var m = S && S.mobil; if (!m) return null;
    var ban = siapkanBan(m), kmNow = m.km || 0;
    var detail = {}, sumRisiko = 0, sumBbm = 0, sumNyaman = 0, sumTik = 0, adaBocor = null, minSisa = 100;
    POSISI_BAN.forEach(function (pb) {
      var x = ban[pb.id], br = cariBrandBan(x.brand);
      var pakai = Math.max(0, kmNow - (x.km || 0));
      var sisaPct = Math.max(0, Math.min(100, Math.round((1 - pakai / Math.max(10000, br.umurKm)) * 100)));
      var risikoP = br.risikoBocor * (1 + (x.tambal || 0) * 0.25) * (sisaPct < 20 ? 2.2 : sisaPct < 40 ? 1.35 : 1);
      detail[pb.id] = { id: pb.id, nama: pb.nama, brandId: br.id, brandNama: br.nama, sisaPct: sisaPct, pakaiKm: Math.round(pakai), umurKm: br.umurKm, tambal: x.tambal || 0, bocor: !!x.bocor };
      if (x.bocor && !adaBocor) adaBocor = detail[pb.id];
      if (sisaPct < minSisa) minSisa = sisaPct;
      sumRisiko += risikoP; sumBbm += br.hematBbm; sumNyaman += br.nyaman; sumTik += (br.bonusTikungan || 1);
    });
    return {
      detail: detail, adaBocor: adaBocor, minSisa: minSisa,
      risikoBocor: sumRisiko / 4, hematBbm: sumBbm / 4, nyaman: sumNyaman / 4, bonusTikungan: sumTik / 4
    };
  }
  function tambalBan(S, pos) {
    var m = S && S.mobil; if (!m) return 'Belum punya mobil.';
    var ban = siapkanBan(m);
    var p = (pos && ban[pos]) ? pos : (['fl', 'fr', 'rl', 'rr'].filter(function (k) { return ban[k].bocor; })[0] || 'fl');
    var biaya = 55000;
    if (!bayarRawat(S, biaya, 'Tambal ban tubeless (' + p.toUpperCase() + ') ' + m.nama, { fallbackDompet: true })) {
      return 'Saldo tidak cukup untuk tambal ban (' + rp(biaya) + ').';
    }
    ban[p].bocor = false;
    ban[p].tambal = (ban[p].tambal || 0) + 1;
    S.hariIni.bengkel = (S.hariIni.bengkel || 0) + biaya;
    return { ok: true, pos: p, biaya: biaya, menit: 15, teks: '🔧 Ban ' + p.toUpperCase() + ' berhasil ditambal tubeless (' + rp(biaya) + ', tambalan ke-' + ban[p].tambal + ').' };
  }
  function gantiBanTerpilih(S, posisiList, brandId, pratinjau) {
    var m = S && S.mobil; if (!m) return 'Belum punya mobil.';
    var ban = siapkanBan(m);
    var list = Array.isArray(posisiList) ? posisiList.filter(function (p) { return !!ban[p]; }) : [];
    if (!list.length) return 'Pilih minimal 1 ban yang ingin diganti.';
    var br = cariBrandBan(brandId);
    var perBan = hargaSatuBan(m, br.id);
    var totalBiaya = perBan * list.length;
    if (pratinjau) return { ok: true, pratinjau: true, jumlah: list.length, posisi: list, brand: br, perBan: perBan, biaya: totalBiaya };
    if (!bayarRawat(S, totalBiaya, 'Ganti ' + list.length + ' ban ' + br.nama + ' (' + list.join(',').toUpperCase() + ') · ' + m.nama)) {
      return 'Saldo tidak cukup untuk ganti ' + list.length + ' ban ' + br.nama + ' (' + rp(totalBiaya) + ').';
    }
    list.forEach(function (p) {
      ban[p] = { brand: br.id, km: m.km || 0, tambal: 0, bocor: false };
    });
    if (list.length === 4) m.kmBan = m.km || 0;
    S.hariIni.bengkel = (S.hariIni.bengkel || 0) + totalBiaya;
    return { ok: true, jumlah: list.length, biaya: totalBiaya, menit: 10 + list.length * 8, teks: '🛞 ' + list.length + ' ban (' + list.map(function (x) { return x.toUpperCase(); }).join(', ') + ') diganti ' + br.nama + ' (' + rp(totalBiaya) + ')!' };
  }

  /* perjalanan */
  function kecepatan(S) {
    var menit = S.menit % 1440;
    if (g.KK_DUNIA && g.KK_DUNIA.hujanSekarang(S)) return S.dunia.cuaca.banjir ? (S.mobil && (S.mobil.bentuk === 'suv' || S.mobil.bentuk === 'pikap') ? 15 : KECEPATAN.banjir) : KECEPATAN.hujan;
    if (menit >= 990 && menit <= 1110) return KECEPATAN.pulangKantor;
    return KECEPATAN.biasa;
  }
  function gigi(S) { return g.KK_RUTE ? g.KK_RUTE.gigiInfo(S, 'mobil', 3) : { id: 3, mid: 55, boros: 1, nama: '3', lo: 45, hi: 70 }; }
  function kmhGigi(S, km) {
    var gi = gigi(S);
    var v = gi.mid * kecepatan(S) / KECEPATAN.biasa * 0.85;
    var vmax = (g.KK_RUTE && g.KK_RUTE.vmaxKendaraan) ? g.KK_RUTE.vmaxKendaraan(S, 'mobil') : 170;
    var batas = (km || 0) >= 50 ? Math.min(vmax, 100) : (km || 0) >= 35 ? 82 : 58;
    return Math.max(8, Math.min(batas, v));
  }
  function cukup(S, km) {
    var m = S.mobil;
    if (!m || !(m.kml > 0) || !(m.tangki > 0)) return false;
    var isi = Math.max(0, Math.min(1, Number(m.isi) || 0));
    return isi * m.tangki >= (km / m.kml) * (gigi(S).boros || 1);
  }
  function jalan(S, km, stop) {
    var m = S.mobil;
    if (disewakan(S)) return { ok: false, alasan: 'Mobil ini sedang disewakan di Sewa Aset. Hentikan sewa atau ganti mobil utama dulu.' };
    if (!cukup(S, km)) return { ok: false, alasan: m && m.bbm === 'listrik' ? 'Daya baterai mobil listrik tidak cukup. Cas dulu di SPKLU.' : 'Bensin mobil tidak cukup. Isi dulu di aplikasi Kendaraan.' };
    var menit = Math.round(km / kmhGigi(S, km) * 60) + 5 * (stop || 1), kabar = [];
    m.isi = Math.max(0, m.isi - km / Math.max(1, m.kml || 12) * gigi(S).boros / Math.max(1, m.tangki || 40)); m.km += km;
    if (g.KK_TANKI && g.KK_TANKI.ausServisBbm) g.KK_TANKI.ausServisBbm(m, km);
    if (Math.random() < 0.0008 + (m.ngelitik ? 0.008 : 0) + (telatServis(S) + telatBan(S) * 0.4) / 2500 * 0.01) {
      var bengkel = 300000 + Math.floor(Math.random() * 4) * 100000; menit += 90;
      var dibayarB = (g.KK_TRAVEL && g.KK_TRAVEL.bayarKasTravel) ? g.KK_TRAVEL.bayarKasTravel(S, bengkel, 'Derek dan bengkel ' + m.nama, S.hari, true) : bayarRawat(S, bengkel, 'Derek dan bengkel ' + m.nama);
      S.hariIni.bengkel = (S.hariIni.bengkel || 0) + dibayarB; kabar.push('Mobil mogok di jalan. Derek dan bengkel ' + rp(dibayarB) + ', telat sekitar 1,5 jam.');
    }
    return { ok: true, menit: menit, kabar: kabar };
  }

  function gantiHari(S, nLama, nBaru) {
    var kabar = [], tB = KAL.tgl(nBaru);
    if (S.bisnisMobil && S.bisnisMobil.hariIni && S.bisnisMobil.hariIni.trip) {
      kabar.push('Kemarin bisnis mobil/travel ' + S.bisnisMobil.hariIni.trip + ' trip, bersih ' + rp(S.bisnisMobil.hariIni.bersih) + '.');
      S.bisnisMobil.hariIni = { trip: 0, bersih: 0 };
    }
    if (S.pasarMobilBekas && Math.floor(nBaru / 7) !== S.pasarMobilBekas.minggu) bekasBaru(S);
    if (g.KK_PASAR_KEND && g.KK_PASAR_KEND.prosesIndenHarian) {
      kabar = kabar.concat(g.KK_PASAR_KEND.prosesIndenHarian(S, nBaru));
    }
    S.armadaMobil = S.armadaMobil || (S.mobil ? [S.mobil] : []);
    var armada = S.armadaMobil;
    if (!armada.length) return kabar;
    var blnBaru = blnNo(nBaru);
    for (var i = armada.length - 1; i >= 0; i--) {
      var m = armada[i], k = m.kredit;
      if (k && (k.sisa > 0 || k.tunggakan > 0)) {
        if (k.sisa > 0 && tB.d === k.tempo && (k.terbayarSampai || 0) < blnBaru) {
          k.terbayarSampai = blnBaru;
          if (S.bank.saldo >= k.angsuran) { S.bank.saldo -= k.angsuran; k.sisa--; M().catatBank(S, 'Autodebit angsuran ' + KR.leasing + ' ' + m.nama, -k.angsuran, nBaru); kabar.push('🚗 Autodebit angsuran ' + m.nama + ' ' + rp(k.angsuran) + ' berhasil. Sisa ' + k.sisa + ' bulan.'); }
          else { k.tunggakan += k.angsuran; k.sisa--; k.bulanTelat++; if (M().tandaiKreditBuruk) M().tandaiKreditBuruk(S, nBaru); else { S.kreditBuruk = true; S.kreditBurukSampai = nBaru + 365; } kabar.push('⚠️ Saldo kurang untuk autodebit angsuran ' + m.nama + ' (' + rp(k.angsuran) + '). Denda harian berjalan.'); }
        }
        if (k.tunggakan > 0) {
          k.denda += Math.round(k.tunggakan * KR.dendaHarian);
          if (S.bank.saldo >= k.tunggakan + k.denda) { var b = k.tunggakan + k.denda; S.bank.saldo -= b; M().catatBank(S, 'Autodebit tunggakan + denda ' + m.nama, -b, nBaru); k.tunggakan = 0; k.denda = 0; k.bulanTelat = 0; kabar.push('🚗 Tunggakan ' + m.nama + ' & denda ' + rp(b) + ' dibayar otomatis.'); }
          else if (k.bulanTelat >= KR.tarikSetelahBulan) {
            kabar.push(KR.leasing + ' menarik ' + m.nama + ' karena menunggak ' + k.bulanTelat + ' bulan.');
            if (S.sewaBarang) {
              var swBaruC = {};
              Object.keys(S.sewaBarang).forEach(function (ky) {
                if (ky.indexOf('mobil:') === 0) {
                  var ixC = +ky.slice(6);
                  if (ixC < i) swBaruC[ky] = S.sewaBarang[ky];
                  else if (ixC > i) swBaruC['mobil:' + (ixC - 1)] = S.sewaBarang[ky];
                } else swBaruC[ky] = S.sewaBarang[ky];
              });
              S.sewaBarang = swBaruC;
            }
            if (S.travel && Array.isArray(S.travel.supir)) {
              S.travel.supir.forEach(function (sp) {
                if (!sp || sp.mobilIdx == null) return;
                if (sp.mobilIdx === i) { sp.mobilIdx = null; sp.aktif = false; }
                else if (sp.mobilIdx > i) sp.mobilIdx--;
              });
            }
            if (i === (S.mobilAktif || 0)) {
              if (S.ojek && S.ojek.online && (S.ojek.mode === 'mobil' || S.ojek.mode === 'pikap')) {
                S.ojek.online = false; S.ojek.tawaran = null; S.ojek.trip = null;
              }
              if (S.travel && S.travel.aktif) {
                S.travel.aktif = false; S.travel.trip = null; S.travel.antri = [];
              }
            }
            armada.splice(i, 1);
            if ((S.mobilAktif || 0) >= armada.length) S.mobilAktif = Math.max(0, armada.length - 1);
            sinkronAktif(S);
            continue;
          }
        }
        if (k.sisa <= 0 && k.tunggakan === 0) { m.kredit = null; kabar.push('🎉 Kredit ' + m.nama + ' lunas! BPKB diambil di ' + KR.leasing + '.'); }
      }
      if (nBaru === m.pajakTempo - 14) kabar.push('Pajak tahunan ' + m.nama + ' jatuh tempo 2 minggu lagi.');
      if (nBaru > m.pajakTempo && (nBaru - m.pajakTempo) % 30 === 1) { m.dendaPajak = (m.dendaPajak || 0) + Math.round(m.harga * R.pkb * R.dendaPajak); kabar.push('Pajak ' + m.nama + ' telat, denda bertambah.'); }
    }
    sinkronAktif(S);
    return kabar;
  }

  g.KK_MOBIL = { siapkan: siapkan, pilihAktif: pilihAktif, jumlah: jumlah, punya: punya, disewakan: disewakan, siapPakai: siapPakai, pikap: pikap, kapasitasPenumpang: kapasitasPenumpang, daftarCar: daftarCar, ambilOrderCar: ambilOrderCar, ruteTravel: ruteTravel, jalanTravel: jalanTravel, jalanAngkutan: jalanAngkutan, model: model, beliTunai: beliTunai, beliKredit: beliKredit, beliBekas: beliBekas, bekasBaru: bekasBaru, hitungKredit: hitungKredit, jual: jual, bayarCicilan: bayarCicilan, lunasi: lunasi,
    UPGRADE_MAKS: UPGRADE_MAKS, UPGRADE_URUTAN: UPGRADE_URUTAN, UPGRADE_INFO: UPGRADE_INFO, biayaUpgrade: biayaUpgrade, upgrade: upgrade, intervalServis: intervalServis, kenMaksMobil: kenMaksMobil,
    isiBensin: isiBensin, servis: servis, tagihanPajak: tagihanPajak, bayarPajak: bayarPajak, telatServis: telatServis, telatBan: telatBan, hargaBan: hargaBan, gantiBan: gantiBan,
    KEN_LITER: KEN_LITER, KEN_MAKS: KEN_MAKS, siapkanKen: siapkanKen, infoKen: infoKen, beliKen: beliKen, tuangKen: tuangKen,
    POSISI_BAN: POSISI_BAN, BRAND_BAN: BRAND_BAN, hargaSatuBan: hargaSatuBan, siapkanBan: siapkanBan, infoBan: infoBan, tambalBan: tambalBan, gantiBanTerpilih: gantiBanTerpilih,
    kecepatan: kecepatan, gigi: gigi, kmhGigi: kmhGigi, cukup: cukup, jalan: jalan, gantiHari: gantiHari };
})(window);
