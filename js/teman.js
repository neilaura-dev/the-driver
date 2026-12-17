/* teman.js — daftar Teman (teman, sahabat, pacar, mantan) murni dari APK Meet di APK Chat (tanpa profil bawaan),
   Bar HB semua karakter, pacaran antar teman (khusus lawan jenis / non-LGBT), pasangan keluar rumah, dan perselingkuhan. */
(function (g) {
  'use strict';
  var PERAN = { teman: 'Teman', sahabat: 'Sahabat', pacar: 'Pacar', mantan: 'Mantan', bo: 'Kontak BO' };
  var NAMA_L = ['Dimas', 'Rizky', 'Fajar', 'Bayu', 'Andre', 'Hendra', 'Yoga', 'Reza', 'Arif', 'Bagas', 'Galih', 'Ilham', 'Kevin', 'Naufal', 'Raka', 'Taufik', 'Bima', 'Daffa', 'Farhan', 'Aldi', 'Gilang', 'Rian', 'Wahyu', 'Satria'];
  var NAMA_P = ['Sinta', 'Dewi', 'Maya', 'Rina', 'Putri', 'Nadia', 'Lestari', 'Wulan', 'Ayu', 'Citra', 'Intan', 'Dina', 'Fitri', 'Tiara', 'Nabila', 'Vina', 'Rani', 'Gita', 'Salsa', 'Bella', 'Yulia', 'Dinda', 'Aulia', 'Kirana', 'Syifa', 'Zahra'];
  var MARGA_POOL = ['Kusuma', 'Pratama', 'Wulandari', 'Ramadhan', 'Anggraini', 'Nugroho', 'Puspitasari', 'Setiawan', 'Maharani', 'Wijaya', 'Saputra', 'Permata', 'Mahendra', 'Handayani', 'Kurniawan', 'Azzahra', 'Santoso', 'Safitri', 'Gunawan', 'Larasati', 'Hakim', ' Amelia', 'Rahmawati', 'Alfarizi'];
  function rapiNama(nm, gender) { return (g.KK_NAMA && g.KK_NAMA.rapikan) ? g.KK_NAMA.rapikan(nm, gender) : nm; } /* P447: nama sesuai jenis kelamin */
  var KERJA_CEWEK = ['Perawat RS', 'Pegawai Bank', 'Barista Kafe', 'Mahasiswi S1', 'Desainer Grafis', 'Guru SD', 'Apoteker', 'Content Creator', 'Admin Kantor', 'Teller Bank', 'Make Up Artist', 'Owner Olshop', 'Customer Service', 'Staf HRD', 'Fotografer', 'Bidan Klinik', 'Akuntan', 'Dokter Muda'];
  var KERJA_COWOK = ['Mekanik Bengkel', 'Karyawan Swasta', 'Programmer', 'Barista Kafe', 'Fotografer', 'Mahasiswa Teknik', 'Sales Otomotif', 'Kurir Ekspedisi', 'Editor Video', 'Pengusaha Kuliner', 'Teknisi Jaringan', 'Arsitek Muda', 'Staf Logistik', 'Pegawai BUMN', 'Guru Olahraga', 'Desainer UI/UX'];
  var BIO_MEET = [
    'Baru pindah ke daerah sini, cari teman ngobrol & kulineran malam.',
    'Suka kopi susu sore habis pulang kerja, salam kenal ya!',
    'Anak rantau, senang nambah kenalan baru yang asik & positif.',
    'Hobi jalan sore keliling kota & berburu jajanan kaki lima.',
    'Kerja kadang padat, senang kalau ada teman cerita yang nyambung.',
    'Suka nonton film, dengerin musik akustik, & nongkrong santai.',
    'Pekerja keras tapi tetap nyempetin olahraga tiap akhir pekan.',
    'Santai, ramah, gak suka drama. Yuk kenalan di Meet!',
    'Suka traveling antarkota & foto pemandangan jalanan.',
    'Lagi cari teman diskusi bisnis, karir, atau sekadar ngopi bareng.'
  ];
  var KULIT_OPSI = ['putih', 'putih_asia', 'putih_merona', 'kuning_langsat', 'cerah_hangat'];
  var RAMBUT_CWK = ['panjang', 'gelombang', 'bob', 'kuncir', 'poni', 'hijab'];
  var RAMBUT_LKI = ['rapi', 'undercut', 'crew', 'buzz', 'pompadour', 'spiky', 'sidepart'];
  var WARNA_RAMBUT_OPSI = ['hitam', 'cokelat_tua', 'cokelat'];
  var MATA_OPSI = ['cerah', 'lembut', 'tajam', 'sipit'];
  var MULUT_OPSI = ['senyum', 'kalem', 'mungil', 'lebar'];
  var HOTEL = 350000, MIN_HB = 70;

  /* P78 (Poin 11): Semua 50 karakter bawaan dihapus total — kontak mulai dari 0 dan hanya bertambah lewat APK Meet di APK Chat */
  var KARAKTER_BAWAAN = [];

  function rp(n) { return 'Rp' + Math.round(n).toLocaleString('id-ID'); }
  function acak(a) { return a[Math.floor(Math.random() * a.length)]; }
  function batas(v) { return Math.max(0, Math.min(100, v)); }
  function usiaTeman(S, x) {
    try { return g.KK_KAL.usia(S.hari || 0, x.tglLahir || '1998-01-01'); } catch (e) { return 24; }
  }
  function catatRiwayatHbNpc(npc, partnerId, partnerNama, hari, ket) {
    if (!npc) return;
    if (!npc.riwayatHb) npc.riwayatHb = { total: 0, daftar: [] };
    npc.riwayatHb.total = (npc.riwayatHb.total || 0) + 1;
    var daf = npc.riwayatHb.daftar || (npc.riwayatHb.daftar = []);
    var pid = partnerId || ('npc_' + String(partnerNama || 'x').toLowerCase().replace(/\s+/g, '_'));
    var item = daf.filter(function (d) { return d.id === pid || (partnerNama && d.nama === partnerNama); })[0];
    if (item) {
      item.jml = (item.jml || 0) + 1;
      item.terakhir = hari || 0;
      if (partnerNama) item.nama = partnerNama;
      if (ket && !item.ket) item.ket = ket;
    } else {
      var entri = { id: pid, nama: partnerNama || 'Seseorang', jml: 1, terakhir: hari || 0 };
      if (ket) entri.ket = ket;
      daf.push(entri);
    }
  }
  /* P295: perselingkuhan pasangan sah tercatat di riwayat HB kedua pihak (nama masing-masing) */
  function catatSelingkuhPasangan(S, pas, namaLawan, genderLawan, hari) {
    if (!S || !pas || !namaLawan) return null;
    hari = hari || S.hari || 0;
    var idL = 'sling_' + hashStr(String(namaLawan).toLowerCase()).toString(36);
    if (!S.selingkuhan) S.selingkuhan = {};
    var lv = S.selingkuhan[idL];
    if (!lv) lv = S.selingkuhan[idL] = { id: idL, nama: namaLawan, gender: genderLawan || (pas.gender === 'cewek' ? 'cowok' : 'cewek'), riwayatHb: { total: 0, daftar: [] } };
    var idP = pas.temanId || pas.id;
    catatRiwayatHbNpc(pas, idL, namaLawan, hari);
    catatRiwayatHbNpc(lv, idP, pas.nama, hari);
    pas.pernahHb = (pas.pernahHb || 0) + 1;
    pas.terakhirHbHari = hari;
    var item = (pas.riwayatHb.daftar || []).filter(function (d) { return d.id === idL; })[0];
    var kb = lv.riwayatHb.daftar.filter(function (d) { return d.id === idP; })[0];
    if (item) { item.selingkuh = true; item.ket = '🕵️ selingkuhan · Riwayat HB ' + namaLawan + ': ' + pas.nama + ' ' + (kb ? kb.jml : 1) + '×'; }
    return lv;
  }
  function hashStr(s) {
    var h = 2166136261, str = String(s || '');
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return Math.abs(h);
  }
  function normTeman(x, S) {
    if (!x) return;
    if (typeof x.hb !== 'number' || isNaN(x.hb)) x.hb = 30;
    if (typeof x.perasaan !== 'number' || isNaN(x.perasaan)) x.perasaan = x.hubungan || 40;
    /* P85 + P257: Sinkronisasi gender & avatar — hormati _wajahEditUser agar hasil edit wajah NPC tidak pernah tertimpa ulang! */
    if (x.npcId && g.KK_NPC_POOL && g.KK_NPC_POOL.byId) {
      var refNpc = g.KK_NPC_POOL.byId(x.npcId);
      if (refNpc) {
        x.gender = refNpc.gender;
        if (!x._wajahEditUser && (!x.tampilan || !x.tampilan._editUser)) {
          x.tampilan = JSON.parse(JSON.stringify(refNpc.tampilan));
        }
        if (!x.nama) x.nama = refNpc.nama;
      }
    } else if (x.npcId && /^npc_m_/.test(x.npcId)) {
      x.gender = 'cowok';
    } else if (x.npcId && /^npc_f_/.test(x.npcId)) {
      x.gender = 'cewek';
    }
    if (x.gender !== 'cowok' && x.gender !== 'cewek') {
      var nmDepan = String(x.nama || '').split(' ')[0];
      if (NAMA_L.indexOf(nmDepan) >= 0) x.gender = 'cowok';
      else x.gender = 'cewek';
    }
    if (x.tampilan && g.KK_KARAKTER_ED && g.KK_KARAKTER_ED.normalisasi) {
      var edN = g.KK_KARAKTER_ED.normalisasi(x.tampilan, x.gender);
      if (x.tampilan.warnaBaju) edN.warnaBaju = x.tampilan.warnaBaju;
      if (x.tampilan.warnaCelana) edN.warnaCelana = x.tampilan.warnaCelana;
      if (x.tampilan._editUser) edN._editUser = true;
      if (x.tampilan._v) edN._v = x.tampilan._v;
      x.tampilan = edN;
    }
    if (x.tampilan && x.gender === 'cowok' && /panjang|gelombang|bob|kuncir|poni|hijab|twintail|kepang|bun|sebahu|hime|wolfcut|gondrong|shaggy|ikal|belah_tengah/.test(String(x.tampilan.rambut || ''))) {
      x.tampilan.rambut = 'undercut';
    }
    if (x.tampilan && x.gender === 'cewek' && /peci|buzz|pompadour|spiky|undercut|sidepart|koma|crew/.test(String(x.tampilan.rambut || ''))) {
      x.tampilan.rambut = 'panjang';
    }
    /* P247 (Poin 3): Riwayat HB NPC tercatat lengkap seperti profil pemain */
    if (!x.riwayatHb) {
      x.riwayatHb = { total: x.pernahHb || 0, daftar: [] };
      if (x.pernahHb > 0) x.riwayatHb.daftar.push({ id: 'pemain', nama: (S && S.namaPemain) || 'Pemain', jml: x.pernahHb, terakhir: x.terakhirHbHari || 0 });
    }
    /* P253 (Poin 1): Status pernikahan nyata — tidak pernah kembali Lajang setelah menikah & berpisah (Duda / Janda) */
    if (!x.statusNikah) {
      if (x.menikah || x.menikahDenganId) { x.statusNikah = 'menikah'; x.pernahMenikah = true; }
      else if (x.pernahMenikah) { x.statusNikah = 'cerai'; }
      else {
        var uInit = usiaTeman(S || { hari: 0 }, x);
        if (uInit >= 27 && (hashStr((x.id || x.nama) + '_dj') % 100) < 22) {
          x.statusNikah = 'cerai'; x.pernahMenikah = true;
          x.pernahHb = Math.max(x.pernahHb || 0, 4 + (hashStr(x.nama) % 8));
          if (x.riwayatHb && x.riwayatHb.total < x.pernahHb) x.riwayatHb.total = x.pernahHb;
        } else {
          x.statusNikah = 'lajang';
        }
      }
    }
    if (x.menikah || x.menikahDenganId) { x.pernahMenikah = true; x.statusNikah = 'menikah'; }
    else if (x.pernahMenikah && x.statusNikah !== 'cerai') { x.statusNikah = 'cerai'; }
    /* P253 (Poin 3): HB Skills (1–100) untuk setiap karakter NPC (Janda/Duda & berpengalaman lebih pro!) */
    if (typeof x.hbSkill !== 'number' || isNaN(x.hbSkill) || x.hbSkill < 1) {
      var hSk = hashStr((x.id || x.nama) + '_hbsk');
      var totHbX = Math.max(x.pernahHb || 0, (x.riwayatHb && x.riwayatHb.total) || 0);
      if (x.statusNikah === 'cerai' || x.pernahMenikah) {
        x.hbSkill = 62 + (hSk % 35); /* 62–96: Duda / Janda berpengalaman & pro! */
      } else if (totHbX > 0) {
        x.hbSkill = Math.min(92, 24 + totHbX * 6 + (hSk % 22));
      } else {
        x.hbSkill = 4 + (hSk % 19); /* 4–22: pemula */
      }
    }
    x.hbSkill = Math.max(1, Math.min(100, Math.round(x.hbSkill)));
    /* P247 (Poin 2): Sifat dinamis cewek — sebagian suka minta uang jajan, sebagian tidak pernah minta sama sekali */
    if (x.gender === 'cewek' && typeof x.sukaMintaJajan !== 'boolean') {
      x.sukaMintaJajan = (hashStr(x.id || x.nama) % 100) < 55;
    }
    /* P254: Pastikan setiap teman selalu punya tampilan permanen agar foto profil, Meet, Rumah, & HB 100% identik! */
    if (!x.tampilan && g.KK_ADEGAN && g.KK_ADEGAN.tampilanDariNama) {
      x.tampilan = g.KK_ADEGAN.tampilanDariNama(x.nama || x.id || 'teman', x.gender || 'cewek', false);
    }
    /* P247 (Poin 3): Anti-LGBTQ+ ketat — tidak ada perasaan cinta/PDKT/pacaran ke sesama jenis */
    var gPem = S && S.profil && S.profil.gender;
    if (gPem && x.gender === gPem) {
      x.perasaan = 0;
      x.pdkt = 0;
      x.pdktMulai = null;
      if (x.peran === 'pacar') x.peran = 'sahabat';
    }
  }
  /* P256 (Poin 5, 6 & 7): Satu fungsi kanonik pencatat sesi HB partner (menghindari duplikasi fungsi & menjamin SEMUA peserta + living together dari Menu Keluarga 100% terhitung!) */
  function sinkronPartnerKeluarga(S, tm, kl) {
    if (!S) return { tm: tm || null, kl: kl || null };
    if (!kl && tm && Array.isArray(S.keluarga)) {
      kl = S.keluarga.filter(function (k) { return k && (k.temanId === tm.id || (k.nama && tm.nama && k.nama.toLowerCase() === tm.nama.toLowerCase() && k.gender === tm.gender)); })[0] || null;
    }
    if (!tm && kl && Array.isArray(S.teman)) {
      tm = S.teman.filter(function (t) { return t && ((kl.temanId && t.id === kl.temanId) || (t.nama && kl.nama && t.nama.toLowerCase() === kl.nama.toLowerCase() && t.gender === kl.gender)); })[0] || null;
    }
    if (tm && kl) {
      kl.temanId = tm.id;
      var totMax = Math.max(tm.pernahHb || 0, kl.pernahHb || 0);
      tm.pernahHb = totMax; kl.pernahHb = totMax;
      if (tm.riwayatHb && (!kl.riwayatHb || (tm.riwayatHb.total || 0) >= (kl.riwayatHb.total || 0))) {
        kl.riwayatHb = JSON.parse(JSON.stringify(tm.riwayatHb));
      } else if (kl.riwayatHb) {
        tm.riwayatHb = JSON.parse(JSON.stringify(kl.riwayatHb));
      }
      var skMax = Math.max(tm.hbSkill || 15, kl.hbSkill || 15);
      tm.hbSkill = skMax; kl.hbSkill = skMax;
      var pemMax = Math.max(tm.terakhirHbPemainHari || 0, kl.terakhirHbPemainHari || 0);
      if (pemMax > 0) { tm.terakhirHbPemainHari = pemMax; kl.terakhirHbPemainHari = pemMax; }
      if (typeof tm.hb === 'number') kl.hb = tm.hb;
      kl.bahagia = Math.max(kl.bahagia || 70, Math.round(tm.hubungan || 70));
      kl.perasaan = Math.max(kl.perasaan || 50, Math.round(tm.perasaan || 50));
      if (tm.hamil && !kl.hamil) kl.hamil = Object.assign({ terdeteksi: false, lahir: tm.hamil.lahirPada || ((tm.hamil.mulai || S.hari) + 270) }, tm.hamil);
      else if (kl.hamil && !tm.hamil) tm.hamil = Object.assign({ lahirPada: kl.hamil.lahir || ((kl.hamil.mulai || S.hari) + 270), ayahId: 'pemain', ayahNama: (S.namaPemain || 'Pemain') }, kl.hamil);
    }
    return { tm: tm || null, kl: kl || null };
  }

  function catatSesiHbPartner(S, target, opsi) {
    if (!S || !target) return { hamilBaru: false, sikapPasca: 'perhatian' };
    opsi = opsi || {};
    var hari = S.hari || 0;
    var isKelObj = !!(target.peran && (target.peran === 'istri' || target.peran === 'suami' || target.peran === 'pasangan' || target.peran === 'serumah' || target.peran === 'teman_rumah' || target.peran === 'adik_ipar' || target.peran === 'kakak_ipar'));
    var pair = sinkronPartnerKeluarga(S, isKelObj ? null : target, isKelObj ? target : null);
    var tm = pair.tm, kl = pair.kl, utama = tm || kl || target;
    var nmPemain = opsi.partnerNama || S.namaPemain || 'Pemain';
    var idPemain = opsi.partnerId || 'pemain';

    /* Catat riwayat & jumlah HB tepat 1x untuk partner ini + sinkron ke Keluarga/Teman */
    catatRiwayatHbNpc(utama, idPemain, nmPemain, hari);
    utama.pernahHb = (utama.pernahHb || 0) + 1;
    utama.terakhirHbHari = hari;
    if (idPemain === 'pemain') {
      utama.terakhirHbPemainHari = hari;
      if (tm) tm.terakhirHbPemainHari = hari;
      if (kl) kl.terakhirHbPemainHari = hari;
    }
    utama.hb = 0;
    utama.hbPenuhSejak = null;
    utama.hbTahanHari = null;
    utama.foreplayHari = -1;
    if (opsi.naikHub !== false) {
      var bonusH = opsi.adaForeplay ? 14 : 8;
      var bonusP = opsi.adaForeplay ? 28 : 18;
      if (tm) {
        tm.hubungan = Math.min(100, (tm.hubungan || 50) + bonusH);
        tm.perasaan = Math.min(100, (tm.perasaan == null ? 50 : tm.perasaan) + bonusP);
      }
      if (kl) {
        kl.bahagia = Math.min(100, (kl.bahagia == null ? 80 : kl.bahagia) + Math.max(12, bonusH));
        kl.perasaan = Math.min(100, (kl.perasaan == null ? 70 : kl.perasaan) + bonusP);
      }
    }
    var sikapPasca = 'perhatian';
    if (tm) {
      var cenderungGratis = (tm.sifat === 'santai_hb' || tm.sifat === 'tawar_jasa' || (tm.peran !== 'pacar' && (tm.perasaan || 0) < 55 && Math.random() < 0.42));
      tm.sikapPascaHb = cenderungGratis ? 'mau_gratis' : 'perhatian';
      sikapPasca = tm.sikapPascaHb;
    }

    /* Cek peluang hamil jika cewek & pemain cowok (P679: KB aktif = 100% aman / 0% hamil; kondom = 0.5%; tanpa pengaman = 87%) */
    var hamilBaru = false;
    var gPem = (S.profil && S.profil.gender) || 'cowok';
    if (!opsi.lewatiHamil && gPem === 'cowok' && utama.gender === 'cewek' && !utama.hamil) {
      var kbAkt = !!(opsi.kbAktif || (S.kesehatan && (S.kesehatan.kbSampai || -1) >= hari && kl && (kl.peran === 'istri' || kl.peran === 'pasangan')));
      var pH = kbAkt ? 0 : (opsi.pakaiKondom ? 0.005 : 0.87);
      if (pH > 0 && Math.random() < pH) {
        hamilBaru = true;
        var objH = { mulai: hari, hari: hari, lahir: hari + 270, lahirPada: hari + 270, terdeteksi: false, ayahId: 'pemain', ayahNama: S.namaPemain || 'Pemain', pilihGender: null };
        utama.hamil = objH;
        if (tm && !tm.menikah && !(kl && (kl.peran === 'istri' || kl.peran === 'pasangan'))) {
          aktifkanTuntutanHamil(S, tm);
        }
      }
    }
    sinkronPartnerKeluarga(S, tm, kl);
    return { hamilBaru: hamilBaru, sikapPasca: sikapPasca, tm: tm, kl: kl };
  }

  /* P256 (Poin 8 & 11): Partner HB belum menikah yang hamil anak pemain -> menuntut menikah; jika dibiarkan akan melapor ke pacar/istri! */
  function aktifkanTuntutanHamil(S, tm) {
    if (!tm || !tm.hamil || tm.hamil.ayahId !== 'pemain') return null;
    if (tm.menikah) return null;
    if (tm.tuntutanHamil && tm.tuntutanHamil.aktif) return tm.tuntutanHamil;
    var h = (S && S.hari) || 0;
    tm.tuntutanHamil = {
      aktif: true,
      hariMulai: h,
      batasHari: h + 5,
      status: 'menuntut', /* menuntut | rahasia | hidup_terpisah | nikah_sementara | selesai */
      dilaporkan: false,
      rahasiaDisetujui: false,
      hidupTerpisah: false,
      nafkahBulan: 1500000
    };
    return tm.tuntutanHamil;
  }

  function gugurkanKandunganNpc(S, id) {
    var x = cari(S, id);
    if (!x) return 'Kontak tidak ditemukan.';
    if (!x.hamil) return x.nama + ' sedang tidak hamil.';
    if (x.hamil.ayahId && x.hamil.ayahId !== 'pemain') return 'Kandungan ' + x.nama + ' bukan anakmu, kamu tidak berhak menentukan.';
    var biaya = 1500000;
    var by = g.KK_UANG && g.KK_UANG.bayarPilihan ? g.KK_UANG.bayarPilihan(S, biaya, 'Biaya tindakan medis aborsi (' + x.nama + ')', S._metodeBayar || 'bank') : true;
    if (by !== true && g.KK_UANG && g.KK_UANG.bayarPilihan) by = g.KK_UANG.bayarPilihan(S, biaya, 'Biaya tindakan medis aborsi (' + x.nama + ')', 'dompet');
    if (by !== true) return 'Dana tidak cukup untuk biaya tindakan klinik (' + rp(biaya) + ').';
    x.hamil = null;
    x.tuntutanHamil = null;
    x.riwayatGugur = (x.riwayatGugur || 0) + 1;
    x.hubungan = Math.max(0, (x.hubungan || 50) - 24);
    x.perasaan = Math.max(0, (x.perasaan || 50) - 28);
    if (S.keluarga) {
      S.keluarga.forEach(function (kl) {
        if (kl.temanId === x.id || kl.nama === x.nama) kl.hamil = null;
      });
    }
    if (S.diri) S.diri.rasaBersalah = Math.min(100, (S.diri.rasaBersalah || 0) + 28);
    return { ok: true, teks: '🩺 ' + x.nama + ' menyetujui permintaanmu untuk menggugurkan kandungan (' + rp(biaya) + '). Hubungan & perasaan ' + x.nama + ' turun drastis.' };
  }

  function bujukRahasiaHamilNpc(S, id, jaminanRp) {
    var x = cari(S, id);
    if (!x) return 'Kontak tidak ditemukan.';
    if (!x.hamil) return x.nama + ' sedang tidak hamil.';
    if (x.hamil.ayahId && x.hamil.ayahId !== 'pemain') return 'Kandungan ' + x.nama + ' bukan anakmu.';
    aktifkanTuntutanHamil(S, x);
    var jam = Math.max(0, Math.round(+jaminanRp || 0));
    if (jam > 0) {
      var by = g.KK_UANG && g.KK_UANG.bayarPilihan ? g.KK_UANG.bayarPilihan(S, jam, 'Uang jaminan rahasia kehamilan (' + x.nama + ')', S._metodeBayar || 'bank') : true;
      if (by !== true && g.KK_UANG && g.KK_UANG.bayarPilihan) by = g.KK_UANG.bayarPilihan(S, jam, 'Uang jaminan rahasia kehamilan (' + x.nama + ')', 'dompet');
      if (by !== true) return 'Saldo tidak cukup untuk uang jaminan ' + rp(jam) + '.';
      x.uang = (x.uang || 0) + jam;
    }
    var hub = x.hubungan || 50, prs = x.perasaan || 50;
    var peluang = Math.min(0.95, 0.28 + (hub / 210) + (prs / 250) + (jam >= 5000000 ? 0.36 : jam >= 2000000 ? 0.22 : jam >= 1000000 ? 0.12 : 0));
    if (Math.random() <= peluang) {
      x.tuntutanHamil.status = 'rahasia';
      x.tuntutanHamil.rahasiaDisetujui = true;
      x.tuntutanHamil.hidupTerpisah = true;
      x.tuntutanHamil.aktif = false;
      x.hubungan = Math.max(15, hub - 5);
      return { ok: true, teks: '🤫 Bujukan berhasil! ' + x.nama + ' setuju TIDAK menuntut menikah dan bersedia membesarkan anak secara diam-diam di luar pernikahan (dengan syarat kamu rutin membiayai anak setelah lahir' + (jam ? ' + menerima jaminan ' + rp(jam) : '') + '). Ia tidak akan melapor ke pasanganmu!' };
    }
    x.hubungan = Math.max(0, hub - 7);
    x.tuntutanHamil.batasHari = Math.min(x.tuntutanHamil.batasHari, (S.hari || 0) + 2);
    return '😤 ' + x.nama + ' menolak bujukanmu: "Aku gak mau disembunyiin terus! Kasih jaminan lebih besar atau nikahi aku, kalau gak aku bakal bilang ke pasanganmu!"';
  }

  function hidupTerpisahHamilNpc(S, id, nafkahRp) {
    var x = cari(S, id);
    if (!x) return 'Kontak tidak ditemukan.';
    if (!x.hamil) return x.nama + ' sedang tidak hamil.';
    if (x.hamil.ayahId && x.hamil.ayahId !== 'pemain') return 'Kandungan ' + x.nama + ' bukan anakmu.';
    aktifkanTuntutanHamil(S, x);
    var nf = Math.max(800000, Math.round(+nafkahRp || 1500000));
    if (!x.tuntutanHamil.rahasiaDisetujui && (x.hubungan || 0) < 60 && nf < 2500000) {
      return '⚠️ ' + x.nama + ' masih menuntut dinikahi! Gunakan tombol Bujukan dulu atau tawarkan komitmen nafkah minimal Rp2.500.000/bulan agar ia bersedia melahirkan & hidup terpisah.';
    }
    x.tuntutanHamil.status = 'hidup_terpisah';
    x.tuntutanHamil.hidupTerpisah = true;
    x.tuntutanHamil.rahasiaDisetujui = true;
    x.tuntutanHamil.nafkahBulan = nf;
    x.tuntutanHamil.aktif = false;
    return { ok: true, teks: '🤝 Kesepakatan tercapai: ' + x.nama + ' akan melahirkan & membesarkan anak secara terpisah (tanpa menikah), sementara kamu wajib menafkahi ' + rp(nf) + '/bulan setelah bayi lahir.' };
  }

  function statusNikahLabel(S, x) {
    if (!x) return 'Lajang';
    var pasNikah = x.menikahDenganId ? cari(S, x.menikahDenganId) : null;
    var dj = x.gender === 'cowok' ? 'Duda' : 'Janda';
    var isDj = !!(x.pernahMenikah || x.statusNikah === 'cerai');
    if (x.peran === 'pacar') return isDj ? ('❤️ Pacarmu (' + dj + ')') : '❤️ Pacarmu';
    if (pasNikah) return '💍 Menikah dgn ' + pasNikah.nama;
    if (x.menikah && (x.menikahDenganNama || x.pacarNama)) return '💍 Menikah dgn ' + (x.menikahDenganNama || x.pacarNama);
    if (x.pacarId && x.pacarNama) return (x.livingTogetherNpc ? '🏠 Living Together dgn ' : '💑 Pacaran dgn ') + x.pacarNama + (isDj ? (' (' + dj + ')') : '');
    if (isDj) return dj;
    return 'Lajang';
  }
  function labelHbSkill(sk) {
    var s = Math.max(1, Math.min(100, Math.round(sk || 1)));
    if (s >= 85) return 'Pro Master 🔥';
    if (s >= 65) return 'Berpengalaman ⭐';
    if (s >= 40) return 'Terampil';
    if (s >= 20) return 'Menengah';
    return 'Pemula';
  }
  function labelKepuasan(k) {
    var v = Math.max(0, Math.min(100, Math.round(k || 0)));
    if (v >= 90) return 'Luar Biasa Memuaskan! 💥';
    if (v >= 75) return 'Sangat Memuaskan 🔥';
    if (v >= 55) return 'Memuaskan 😊';
    if (v >= 35) return 'Cukup Puas';
    return 'Kurang Memuaskan';
  }
  function hitungKepuasanHb(S, partner, opsi) {
    opsi = opsi || {};
    var pSkill = Math.max(1, Math.min(100, Math.round((partner && partner.hbSkill) || 25)));
    if (S && S.diri && (typeof S.diri.hbSkill !== 'number' || S.diri.hbSkill < 1)) S.diri.hbSkill = 15;
    var mySkill = (S && S.diri && S.diri.hbSkill) || 15;
    var isDjPro = !!(partner && (partner.pernahMenikah || partner.statusNikah === 'cerai') && pSkill >= 65);
    var bonusFp = opsi.foreplay ? 14 : 0;
    var bonusLong = opsi.isLong ? 10 : 0;
    var bonusDj = isDjPro ? 8 : 0;
    var bonusStam = (S && S.diri && S.diri.stamina >= 60) ? 6 : 0;
    var skor = Math.max(18, Math.min(100, Math.round(pSkill * 0.62 + mySkill * 0.22 + bonusFp + bonusLong + bonusDj + bonusStam + (Math.random() * 8 - 3))));
    /* Naikkan HB Skills partner & pemain secara alami */
    if (partner) {
      partner.hbSkill = Math.min(100, pSkill + (opsi.isLong ? 4 : 2));
      partner.kepuasanTerakhir = skor;
    }
    if (S && S.diri) {
      S.diri.hbSkill = Math.min(100, mySkill + (opsi.isLong ? 3 : 2));
      S.diri.kepuasan = skor;
    }
    var ket = '✨ Kepuasan: ' + skor + '% (' + labelKepuasan(skor) + ') · HB Skill ' + ((partner && partner.nama) || 'Partner') + ' ' + ((partner && partner.hbSkill) || pSkill) + '/100' + (isDjPro ? ' (Pengalaman ' + (partner.gender === 'cowok' ? 'Duda' : 'Janda') + ' Pro!)' : '');
    return { skor: skor, label: labelKepuasan(skor), skillPartner: (partner && partner.hbSkill) || pSkill, skillPemain: (S && S.diri && S.diri.hbSkill) || mySkill, ket: ket };
  }
  function siap(S) {
    if (!S.teman) S.teman = [];
    /* Migrasi P78: bersihkan semua karakter bawaan lama agar kontak murni berasal dari APK Meet (atau mantan pasangan sah) */
    if (!S._hapusTemanBawaanP78) {
      S.teman = S.teman.filter(function (x) {
        return x && (x.dariMeet === true || x.peran === 'mantan');
      });
      S._hapusTemanBawaanP78 = true;
    }
    S.seedTeman50 = true;
    if (!S._namaRapiP447 && g.KK_NAMA && g.KK_NAMA.rapikan) { /* P447: rapikan nama kontak lama yang tidak sesuai jenis kelaminnya (mis. cowok bernama "... Zulaikha") */
      var petaGanti = {};
      S.teman.forEach(function (t) { if (t && t.nama && (t.gender === 'cowok' || t.gender === 'cewek')) { var baru = g.KK_NAMA.rapikan(t.nama, t.gender); if (baru !== t.nama) petaGanti[t.nama] = baru; } });
      if (Object.keys(petaGanti).length) {
        var jalanGanti = function (o, d) { if (!o || typeof o !== 'object' || d > 8) return; Object.keys(o).forEach(function (k) { var v = o[k]; if (typeof v === 'string' && petaGanti[v]) o[k] = petaGanti[v]; else if (v && typeof v === 'object') jalanGanti(v, d + 1); }); };
        jalanGanti(S, 0);
      }
      S._namaRapiP447 = true;
    }
    var namaPakai = {}, wajahPakai = {};
    var pool = g.KK_NPC_POOL || null;
    S.teman.forEach(function (t, ti) {
      if (!t) return;
      normTeman(t, S);
      var gndT = t.gender === 'cowok' ? 'cowok' : 'cewek';
      /* P255: Pastikan TIDAK ADA duplikasi nama di daftar kontak teman (termasuk save lama) */
      var kNama = String(t.nama || '').trim().toLowerCase();
      if (!kNama || namaPakai[kNama]) {
        var gantiN = '';
        if (pool && pool.get) {
          for (var tryN = 0; tryN < 1500; tryN++) {
            var candN = pool.get(gndT, (hashStr((t.id || '') + ':' + ti) + tryN * 13) % (pool.JUMLAH_PER_GENDER || 1500));
            if (candN && !namaPakai[String(candN.nama).toLowerCase()]) { gantiN = candN.nama; break; }
          }
        }
        if (gantiN) { t.nama = gantiN; kNama = gantiN.toLowerCase(); }
      }
      if (kNama) namaPakai[kNama] = 1;
      /* P255: Upgrade wajah semua kontak lama (kecuali yang diedit manual oleh pemain) agar kompleks & 100% berbeda satu sama lain! */
      if (!t._wajahEditUser && (!t.tampilan || t.tampilan._v !== 255)) {
        var npcSrc = (pool && t.npcId && pool.byId) ? pool.byId(t.npcId) : null;
        if (!npcSrc && pool && pool.get) {
          var hIdx = hashStr((t.id || t.nama || 't') + '|' + gndT + '|' + ti) % (pool.JUMLAH_PER_GENDER || 1500);
          for (var tryW = 0; tryW < 200; tryW++) {
            var candW = pool.get(gndT, (hIdx + tryW * 7) % (pool.JUMLAH_PER_GENDER || 1500));
            if (candW && candW.tampilan && !wajahPakai[candW.tampilan.faceKey]) { npcSrc = candW; break; }
          }
        }
        if (npcSrc && npcSrc.tampilan) {
          t.tampilan = JSON.parse(JSON.stringify(npcSrc.tampilan));
          t.tampilan._v = 255;
        }
      }
      var fk = (t.tampilan && t.tampilan.faceKey) || (t.tampilan ? [t.tampilan.kulit, t.tampilan.bentukWajah, t.tampilan.mata, t.tampilan.detailWajah, t.tampilan.rambut].join('|') : '');
      if (fk && wajahPakai[fk] && !t._wajahEditUser && pool && pool.get) {
        for (var tryU = 1; tryU < 300; tryU++) {
          var cU = pool.get(gndT, (hashStr((t.id || '') + 'u' + ti) + tryU * 11) % (pool.JUMLAH_PER_GENDER || 1500));
          if (cU && cU.tampilan && !wajahPakai[cU.tampilan.faceKey]) {
            t.tampilan = JSON.parse(JSON.stringify(cU.tampilan));
            t.tampilan._v = 255;
            fk = t.tampilan.faceKey;
            break;
          }
        }
      }
      if (fk) wajahPakai[fk] = 1;
      /* Sinkronkan wajah & status kontak teman ke penghuni rumah (pasangan / living together) */
      if (Array.isArray(S.keluarga) && t.tampilan) {
        S.keluarga.forEach(function (kl) {
          if (kl && (kl.temanId === t.id || (kl.nama === t.nama && kl.gender === t.gender))) {
            kl.temanId = t.id;
            if (!kl._wajahEditUser) kl.tampilan = JSON.parse(JSON.stringify(t.tampilan));
            sinkronPartnerKeluarga(S, t, kl);
          }
        });
      }
    });
    /* P256 (Poin 3): Cegah duplikasi karakter Living Together di S.keluarga & hapus tamuRumah duplikat jika sudah tinggal serumah! */
    if (Array.isArray(S.keluarga) && S.keluarga.length > 1) {
      var seenKel = {};
      S.keluarga = S.keluarga.filter(function (kl) {
        if (!kl) return false;
        var kUn = kl.temanId ? ('tid:' + kl.temanId) : ('nm:' + String(kl.nama || '').toLowerCase() + '|' + (kl.gender || '') + '|' + (kl.peran || ''));
        if (seenKel[kUn]) return false;
        seenKel[kUn] = 1;
        return true;
      });
    }
    if (S.tamuRumah && Array.isArray(S.keluarga)) {
      var adaSerumahTamu = S.keluarga.some(function (kl) {
        return kl && (kl.temanId === S.tamuRumah.id || (kl.nama && S.tamuRumah.nama && kl.nama.toLowerCase() === S.tamuRumah.nama.toLowerCase()));
      });
      if (adaSerumahTamu) S.tamuRumah = null;
    }
    validasiPasanganNpc(S);
    return S.teman;
  }
  function cari(S, id) { return (S.teman || []).filter(function (x) { return x.id === id; })[0]; }
  function pasanganList(S) { return (S.keluarga || []).filter(function (k) { return k.peran === 'istri' || k.peran === 'suami' || k.peran === 'pasangan'; }); }
  function anakList(S) { return (S.keluarga || []).filter(function (k) { return k.peran === 'anak'; }); }
  function nomorJam(S) { return S.hari * 24 + Math.floor(S.menit / 60); }

  /* lepas hubungan pacaran antar NPC pada karakter x */
  function lepasPacarNpc(S, x) {
    if (!x || !x.pacarId) return;
    var p = cari(S, x.pacarId);
    if (p && p.pacarId === x.id) { p.pacarId = null; p.pacarNama = ''; }
    x.pacarId = null; x.pacarNama = '';
  }
  /* validasi ketat: pacaran antar teman HANYA boleh lawan jenis (cowok × cewek, NO LGBT) */
  function validasiPasanganNpc(S) {
    var daf = S.teman || [];
    daf.forEach(function (a) {
      if (!a.pacarId) return;
      var b = cari(S, a.pacarId);
      if (!b || b.id === a.id || a.gender === b.gender || a.peran === 'pacar' || b.peran === 'pacar') {
        a.pacarId = null; a.pacarNama = '';
        if (b && b.pacarId === a.id) { b.pacarId = null; b.pacarNama = ''; }
      } else {
        a.pacarNama = b.nama;
        b.pacarId = a.id; b.pacarNama = a.nama;
      }
    });
  }
  /* tidak lagi mengisi karakter bawaan otomatis; kontak hanya bertambah dari APK Meet */
  function isiKarakterBawaan(S) {
    S.teman = S.teman || [];
    S.seedTeman50 = true;
  }

  /* ---------- P78 (Poin 11): APK Meet di dalam APK Chat ---------- */
  function buatNamaUnikMeet(S, gender, dipakaiMap) {
    var depan = gender === 'cowok' ? NAMA_L : NAMA_P;
    for (var coba = 0; coba < 40; coba++) {
      var nm = acak(depan) + ' ' + String(acak(MARGA_POOL)).replace(/^\s+/, '');
      if (g.KK_NAMA && g.KK_NAMA.acak && coba < 12) {
        var nmGen = g.KK_NAMA.acak(S, { gender: gender });
        if (nmGen) nm = nmGen;
      }
      nm = rapiNama(nm, gender);
      var kLow = nm.toLowerCase();
      if (!dipakaiMap[kLow]) {
        dipakaiMap[kLow] = true;
        return nm.slice(0, 24);
      }
    }
    var cad = acak(depan) + ' ' + (10 + Math.floor(Math.random() * 89));
    dipakaiMap[cad.toLowerCase()] = true;
    return cad;
  }

  function daftarMeet(S, paksaAcak) {
    siap(S);
    S.meet = S.meet || { hari: -1, kandidat: [] };
    var gPem = (S.profil && S.profil.gender) || 'cowok';
    var targetGender = gPem === 'cowok' ? 'cewek' : 'cowok';
    var negAktM = (g.KK_LN && g.KK_LN.negaraAktif) ? g.KK_LN.negaraAktif(S) : 'id';
    var cocokGender = !!(S.meet.kandidat && S.meet.kandidat.length && S.meet.targetGender === targetGender);
    var cocokNeg = (S.meet.negara || 'id') === negAktM;
    if (!paksaAcak && S.meet.hari === S.hari && cocokGender && cocokNeg && S.meet.vKerjaUsia === 2) {
      /* sinkronkan status sudah berteman jika ada perubahan */
      var adaUid = {}, adaNama = {};
      (S.teman || []).forEach(function (t) {
        if (t.meetUid) adaUid[t.meetUid] = true;
        if (t.npcId) adaUid[t.npcId] = true;
        if (t.nama) adaNama[t.nama.toLowerCase()] = true;
      });
      S.meet.kandidat.forEach(function (k) {
        if (adaUid[k.uid] || (k.npcId && adaUid[k.npcId]) || adaNama[String(k.nama || '').toLowerCase()]) k.ditambahkan = true;
      });
      return S.meet.kandidat;
    }
    var dipakai = {};
    (S.teman || []).forEach(function (t) { if (t && t.nama) dipakai[t.nama.toLowerCase()] = true; if (t && t.npcId) dipakai[t.npcId] = true; });
    (S.keluarga || []).forEach(function (kl) { if (kl && kl.nama) dipakai[kl.nama.toLowerCase()] = true; });
    var thnSkrg = g.KK_KAL ? g.KK_KAL.tgl(S.hari || 0).y : 2020;
    var list = [], seri = (S.meet.seri || 0) + 1;
    if (g.KK_NPC_POOL && g.KK_NPC_POOL.ambilSampel) {
      /* P83 (Fase B): 100% lawan jenis dari pool 1.000 cowok / 1.000 cewek unik dengan foto = avatar identik */
      var seedM = (S.hari || 0) * 19 + seri * 31 + (targetGender === 'cewek' ? 7 : 53);
      var samp = g.KK_NPC_POOL.ambilSampel(targetGender, 18, seedM, dipakai, S);
      list = samp.map(function (c, i) {
        return {
          uid: 'meet_' + c.id,
          npcId: c.id,
          nama: c.nama,
          gender: c.gender,
          usia: c.usia,
          tglLahir: g.KK_NPC_POOL.ttlDariNpc(S, c),
          kerja: c.kerja,
          gajiBln: c.gajiBln || 0,
          uang: c.uang || 0,
          bio: c.bio,
          sifat: c.sifat,
          jarakKm: Math.round((0.4 + ((i * 11 + seri * 3) % 115) * 0.1) * 10) / 10,
          online: ((i + seri) % 5) !== 0,
          sapaan: false,
          ditambahkan: false,
          tampilan: c.tampilan
        };
      });
    } else {
      for (var i = 0; i < 18; i++) {
        var gd = targetGender;
        var usia = 18 + Math.floor(Math.random() * 16);
        var bln = 1 + Math.floor(Math.random() * 12);
        var tgl = 1 + Math.floor(Math.random() * 28);
        var ttl = (thnSkrg - usia) + '-' + (bln < 10 ? '0' : '') + bln + '-' + (tgl < 10 ? '0' : '') + tgl;
        var nm = buatNamaUnikMeet(S, gd, dipakai);
        list.push({
          uid: 'meet_' + (S.hari || 0) + '_' + seri + '_' + i,
          nama: nm,
          gender: gd,
          usia: usia,
          tglLahir: ttl,
          kerja: (g.KK_NPC_POOL && g.KK_NPC_POOL.pilihKerjaSesuaiUsia) ? g.KK_NPC_POOL.pilihKerjaSesuaiUsia(gd === 'cowok', usia, i) : (usia <= 21 ? (gd === 'cowok' ? 'Mahasiswa Teknik' : 'Mahasiswi S1') : (gd === 'cowok' ? acak(KERJA_COWOK) : acak(KERJA_CEWEK))),
          bio: acak(BIO_MEET),
          jarakKm: Math.round((0.4 + Math.random() * 11.6) * 10) / 10,
          online: Math.random() < 0.78,
          sapaan: false,
          ditambahkan: false,
          tampilan: {
            kulit: acak(KULIT_OPSI),
            rambut: gd === 'cowok' ? acak(RAMBUT_LKI) : acak(RAMBUT_CWK),
            warnaRambut: acak(WARNA_RAMBUT_OPSI),
            mata: acak(MATA_OPSI),
            mulut: acak(MULUT_OPSI)
          }
        });
      }
    }
    S.meet = { hari: S.hari, seri: seri, targetGender: targetGender, negara: negAktM, vKerjaUsia: 2, kandidat: list };
    return list;
  }

  function segarkanMeet(S) {
    daftarMeet(S, true);
    return { ok: true, teks: '🔄 Radar APK Meet diperbarui! Menampilkan 18 profil orang baru di sekitarmu.' };
  }

  function sapaMeet(S, uid) {
    var list = daftarMeet(S, false);
    var k = list.filter(function (x) { return x.uid === uid; })[0];
    if (!k) return 'Profil tidak ditemukan di Meet.';
    if (k.ditambahkan) return k.nama + ' sudah masuk ke Daftar Temanmu.';
    if (k.sapaan) return 'Kamu sudah menyapa ' + k.nama + '. Klik ➕ Tambah Teman untuk menyimpan ke Daftar Kontak!';
    k.sapaan = true;
    return { ok: true, teks: '👋 ' + k.nama + ' membalas sapaanmu di Meet: "Hai ' + (S.namaPemain || 'kak') + '! Salam kenal juga ya 😊" — Klik ➕ Tambah Teman bila cocok!' };
  }

  function tambahDariMeet(S, uid) {
    var list = daftarMeet(S, false);
    var k = list.filter(function (x) { return x.uid === uid; })[0];
    if (!k) return 'Profil tidak ditemukan atau sudah berganti.';
    var daf = siap(S);
    if (k.ditambahkan || daf.some(function (t) { return t.meetUid === k.uid || t.nama.toLowerCase() === k.nama.toLowerCase(); })) {
      k.ditambahkan = true;
      return k.nama + ' sudah ada di Daftar Temanmu.';
    }
    var citraM = (g.KK_DIRI && g.KK_DIRI.suamiPornstarCitra) ? g.KK_DIRI.suamiPornstarCitra(S) : 0;
    var gPemM = (S.profil && S.profil.gender) || 'cowok';
    var bonusCitra = (citraM > 0 && k.gender !== gPemM) ? Math.round(citraM * 0.28) : 0;
    var hubAwal = Math.min(92, (k.sapaan ? 52 : 42) + bonusCitra);
    var prAwal = Math.min(90, (k.sapaan ? 46 : 34) + bonusCitra);
    var x = {
      id: 'tm' + Date.now().toString(36) + Math.floor(Math.random() * 9999),
      meetUid: k.uid,
      npcId: k.npcId || null,
      dariMeet: true,
      nama: k.nama,
      gender: k.gender,
      peran: 'teman',
      tglLahir: k.tglLahir || '2000-05-15',
      kerja: k.kerja || '',
      gajiBln: k.gajiBln || ((g.KK_NPC_POOL && g.KK_NPC_POOL.gajiDanSaldoDariKerja) ? g.KK_NPC_POOL.gajiDanSaldoDariKerja(k.kerja, k.usia || 22, daf.length).gajiBln : 4200000),
      uang: k.uang || ((g.KK_NPC_POOL && g.KK_NPC_POOL.gajiDanSaldoDariKerja) ? g.KK_NPC_POOL.gajiDanSaldoDariKerja(k.kerja, k.usia || 22, daf.length).uang : 3500000),
      bio: k.bio || '',
      sifat: k.sifat || 'ramah',
      hubungan: hubAwal,
      perasaan: prAwal,
      hb: 25 + Math.floor(Math.random() * 25),
      pacarId: null,
      pacarNama: '',
      interaksiHari: -1,
      tampilan: k.tampilan || null
    };
    var LK = g.KK_OJEK && g.KK_OJEK.lokasiSekarang ? g.KK_OJEK.lokasiSekarang(S) : null; if (LK && LK.kecId) { x.kabId = LK.kabId; x.kecId = LK.kecId; } /* P217: asal kecamatan = tempat pemain saat berkenalan */
    daf.push(x);
    k.ditambahkan = true;
    return { ok: true, teman: x, teks: '🤝 ' + k.nama + ' (' + k.usia + ' thn · ' + k.kerja + ') resmi ditambahkan ke Daftar Teman!' };
  }

  function tambah(S, nama, gender, peran, tglLahir, tampilan, opsi) {
    nama = String(nama || '').trim().slice(0, 24);
    if (!nama) return 'Isi nama dulu.';
    var gChar = gender === 'cowok' ? 'cowok' : 'cewek';
    var gPem = (S.profil && S.profil.gender) || 'cowok';
    if (!PERAN[peran] || peran === 'mantan' || peran === 'pacar') peran = 'teman'; /* P113: pacar tidak bisa dipilih langsung, harus lewat PDKT */
    if (peran === 'pacar' && gChar === gPem) return 'Pacaran hanya bisa dengan lawan jenis.';
    var x = { id: 'tm' + Date.now().toString(36) + Math.floor(Math.random() * 999), nama: nama, gender: gChar, peran: peran,
      dariMeet: !!(opsi && opsi.dariMeet), kerja: (opsi && opsi.kerja) || '',
      tglLahir: tglLahir || '1998-01-01', hubungan: peran === 'pacar' ? 60 : peran === 'sahabat' ? 65 : 45,
      perasaan: peran === 'pacar' ? 65 : peran === 'sahabat' ? 45 : 25, hb: 30, pacarId: null, pacarNama: '', interaksiHari: -1,
      tampilan: tampilan || null };
    var LK2 = g.KK_OJEK && g.KK_OJEK.lokasiSekarang ? g.KK_OJEK.lokasiSekarang(S) : null; if (LK2 && LK2.kecId) { x.kabId = LK2.kabId; x.kecId = LK2.kecId; }
    siap(S).push(x);
    return { ok: true, teks: nama + ' ditambahkan sebagai ' + PERAN[peran].toLowerCase() + '.' };
  }
  /* P113: PDKT bertahap. Pacar baru bisa ditembak setelah progres PDKT penuh, hubungan cukup tinggi, dan sudah cukup lama berjalan */
  var PDKT_MIN_HARI = 21, PDKT_MIN_HUBUNGAN = 70;
  function tambahPdkt(S, x, n) {
    if (!x || x.peran === 'pacar') return;
    var gPem = (S.profil && S.profil.gender) || 'cowok';
    if (x.gender === gPem) return;
    if (x.pdktMulai == null) x.pdktMulai = S.hari || 0;
    x.pdkt = Math.min(100, (x.pdkt || 0) + n);
  }
  function infoPdkt(S, x) {
    var hari = (S.hari || 0) - (x.pdktMulai == null ? (S.hari || 0) : x.pdktMulai);
    var p = Math.round(x.pdkt || 0);
    var siap = p >= 100 && (x.hubungan || 0) >= PDKT_MIN_HUBUNGAN && hari >= PDKT_MIN_HARI;
    var ket = siap ? 'Siap ditembak' : p < 100 ? 'Progres PDKT ' + p + '% (ngobrol, traktir, kado, jenguk)' : (x.hubungan || 0) < PDKT_MIN_HUBUNGAN ? 'Hubungan harus minimal ' + PDKT_MIN_HUBUNGAN + '%' : 'PDKT baru ' + hari + ' hari, minimal ' + PDKT_MIN_HARI + ' hari';
    return { persen: p, siap: siap, hari: hari, ket: ket };
  }
  function tembak(S, id) {
    var x = cari(S, id); if (!x) return 'Tidak ditemukan.';
    var gPem = (S.profil && S.profil.gender) || 'cowok';
    if (x.gender === gPem) return 'Pacaran hanya bisa dengan lawan jenis.';
    if (x.peran === 'pacar') return x.nama + ' sudah jadi pacarmu.';
    if (x.peran === 'mantan') return 'Dia mantanmu. Dekati lagi lewat PDKT dulu dari awal.';
    if (x.khianat) return x.nama + ' masih kecewa atas pengkhianatanmu.';
    var inf = infoPdkt(S, x);
    if (!inf.siap) return 'Belum waktunya menembak ' + x.nama + '. ' + inf.ket + '.';
    if (x.tembakHari === S.hari) return 'Kamu sudah menembak ' + x.nama + ' hari ini. Coba lagi besok.';
    x.tembakHari = S.hari;
    var peluang = Math.min(0.92, 0.25 + (x.perasaan || 0) / 100 * 0.7);
    if (Math.random() < peluang) {
      if (x.pacarId) lepasPacarNpc(S, x);
      x.peran = 'pacar'; x.hubungan = Math.max(x.hubungan || 0, 75); x.perasaan = Math.max(x.perasaan || 0, 75);
      return { ok: true, teks: '💘 ' + x.nama + ' menerima cintamu! Kalian resmi pacaran.' };
    }
    x.pdkt = Math.max(0, (x.pdkt || 0) - 35);
    x.perasaan = Math.max(0, (x.perasaan || 0) - 8);
    return '💔 ' + x.nama + ' menolak dengan halus: "Aku belum siap." Progres PDKT turun, dekati lagi pelan-pelan.';
  }
  function punyaPacar(S) {
    return (S.teman || []).some(function (t) { return t.peran === 'pacar'; });
  }
  function ubahPeran(S, id, peran) {
    var x = cari(S, id); if (!x) return 'Tidak ditemukan.';
    if (!PERAN[peran]) return 'Peran tidak dikenal.';
    var gPem = (S.profil && S.profil.gender) || 'cowok';
    if (peran === 'pacar' && x.gender === gPem) return 'Pacaran hanya bisa dengan lawan jenis. Sesama jenis dapat menjadi Sahabat.';
    if (peran === 'pacar' && x.peran !== 'pacar') return 'Pacar tidak bisa dipilih langsung. Dekati lewat PDKT sampai progresnya penuh, lalu tembak.';
    if (peran === 'sahabat' && (x.hubungan || 0) < 70) return 'Butuh kedekatan minimal 70% untuk menjadi Sahabat.';
    if (peran === 'pacar' && x.pacarId) lepasPacarNpc(S, x);
    x.peran = peran;
    return { ok: true, teks: x.nama + ' sekarang ' + PERAN[peran].toLowerCase() + '.' };
  }
  function ubahNama(S, id, nama) {
    var x = cari(S, id); nama = String(nama || '').trim().slice(0, 24);
    if (!x) return 'Tidak ditemukan.'; if (!nama) return 'Nama tidak boleh kosong.';
    x.nama = nama;
    if (x.pacarId) { var p = cari(S, x.pacarId); if (p) p.pacarNama = nama; }
    return { ok: true, teks: 'Nama diubah menjadi ' + nama + '.' };
  }
  function ubahTtl(S, id, ttl) { var x = cari(S, id); if (!x) return 'Tidak ditemukan.'; if (!/^\d{4}-\d{2}-\d{2}$/.test(ttl || '')) return 'Tanggal lahir tidak valid.'; x.tglLahir = ttl; return { ok: true, teks: 'Tanggal lahir ' + x.nama + ' disimpan.' }; }
  function hapus(S, id) {
    var x = cari(S, id);
    if (x) lepasPacarNpc(S, x);
    S.teman = siap(S).filter(function (t) { return t.id !== id; });
    return true;
  }

  /* P86 (Fix #3, #4 & #7): Kenaikan hubungan realistis 1–3%, sesama jenis naik Teman -> Sahabat (100% tawarkan bantuan uang),
     & jika ketahuan berkhianat dengan pasangan teman, hubungan rusak ke 0% (bisa terkunci permanen sesuai karakter NPC) */
  function interaksi(S, id, jenis, bayar) {
    var x = cari(S, id); if (!x) return 'Tidak ditemukan.';
    var gPem = (S.profil && S.profil.gender) || 'cowok';
    var sejenis = x.gender === gPem;
    function naikkanHub(minN, maksN, perasaanN) {
      if (x.khianat && x.khianat.terkunciNol) {
        x.hubungan = 0; x.perasaan = 0;
        return { terkunci: true, naik: 0 };
      }
      var n = minN + Math.floor(Math.random() * (maksN - minN + 1));
      var citraI = (!sejenis && g.KK_DIRI && g.KK_DIRI.suamiPornstarCitra) ? g.KK_DIRI.suamiPornstarCitra(S) : 0;
      if (citraI > 0) {
        n += Math.max(1, Math.round(citraI / 25));
        x.hb = Math.min(100, (x.hb || 25) + Math.round(citraI / 12));
      }
      x.hubungan = Math.min(100, (x.hubungan || 0) + n);
      if (sejenis) {
        /* P247 (Poin 3): Tidak ada perasaan cinta ke sesama jenis */
        x.perasaan = 0;
        x.pdkt = 0;
      } else {
        x.perasaan = Math.min(100, (x.perasaan == null ? 30 : x.perasaan) + (perasaanN || n));
        tambahPdkt(S, x, n * 0.9);
      }
      var promosiSahabat = false;
      if (sejenis && x.peran === 'teman' && x.hubungan >= 70) {
        x.peran = 'sahabat';
        promosiSahabat = true;
      }
      return { terkunci: false, naik: n, promosiSahabat: promosiSahabat };
    }
    if (jenis === 'traktir') {
      var bkfTr = bisaKetemuFisik(S, x);
      if (!bkfTr.ok) return bkfTr.alasan;
    }
    if (jenis === 'hubungi' || jenis === 'kumpul') {
      if (jenis === 'hubungi' && x.interaksiHari === S.hari) return 'Kamu sudah menghubungi ' + x.nama + ' hari ini.';
      if (jenis === 'hubungi') x.interaksiHari = S.hari;
      var h1 = naikkanHub(1, 2, 1);
      if (h1.terkunci) return { ok: true, teks: '💔 ' + x.nama + ' masih sangat kecewa atas pengkhianatanmu. Hubungan tetap 0%.' };
      if (!sejenis) {
        x.hb = batas((x.hb == null ? 30 : x.hb) + 2);
        if (S.diri && x.perasaan >= 50) S.diri.hb = batas((S.diri.hb || 0) + 2);
      }
      return { ok: true, teks: 'Ngobrol dengan ' + x.nama + ' (+' + h1.naik + '%). Hubungan ' + Math.round(x.hubungan) + '%' + (h1.promosiSahabat ? ' 🎉 Kini kalian resmi menjadi Sahabat!' : '.') };
    }
    if (jenis === 'traktir') {
      if (!bayar(50000, 'Traktir ' + x.nama)) return 'Uang tidak cukup untuk traktir (Rp50.000).';
      var h2 = naikkanHub(2, 3, 2);
      if (h2.terkunci) return { ok: true, teks: '💔 ' + x.nama + ' menolak mentah-mentah traktiranmu. Luka pengkhianatan tidak bisa disembuhkan (0%).' };
      if (!sejenis) {
        x.hb = batas((x.hb == null ? 30 : x.hb) + 3);
        if (S.diri && x.perasaan >= 50) S.diri.hb = batas((S.diri.hb || 0) + 3);
      }
      return { ok: true, teks: 'Traktir ' + x.nama + ' Rp50.000 (+' + h2.naik + '%). Hubungan ' + Math.round(x.hubungan) + '%' + (h2.promosiSahabat ? ' 🎉 Kini kalian resmi menjadi Sahabat!' : '.') };
    }
    if (jenis === 'minta_maaf') {
      if (!x.khianat) return x.nama + ' tidak sedang marah besar padamu.';
      if (x.khianat.terkunciNol) {
        return '💔 ' + x.nama + ': "Maaf, aku tidak bisa melupakan apa yang kamu lakukan bersama ' + (x.khianat.targetNama || 'pasangan ku') + '. Kita cukup sampai di sini." (Hubungan permanen 0%)';
      }
      x.khianat.cobaMaaf = (x.khianat.cobaMaaf || 0) + 1;
      if (x.khianat.cobaMaaf >= 2 || Math.random() < 0.55) {
        x.khianat.dimaafkan = true;
        x.khianat = null;
        x.hubungan = Math.max(5, x.hubungan || 5);
        return { ok: true, teks: '🙏 ' + x.nama + ' akhirnya luluh dan mau memaafkanmu pelan-pelan. Hubungan mulai bisa dibangun kembali (' + Math.round(x.hubungan) + '%).' };
      }
      return '😔 ' + x.nama + ' masih butuh waktu untuk meredakan kecewa. Coba minta maaf lagi lain waktu.';
    }
    if (jenis === 'ribut') { x.hubungan = Math.max(0, x.hubungan - 20); x.perasaan = Math.max(0, (x.perasaan == null ? 30 : x.perasaan) - 18); return { ok: true, teks: 'Kamu ribut dengan ' + x.nama + '. Hubungan ' + Math.round(x.hubungan) + '%.' }; }
    return 'Aksi tidak dikenal.';
  }
  function tambahMantan(S, kl, alasan) {
    var daf = siap(S);
    var ada = daf.filter(function (t) { return (kl.temanId && t.id === kl.temanId) || (t.nama === kl.nama && t.gender === (kl.gender || 'cewek')); })[0];
    var hbSk = Math.max(60, Math.min(100, kl.hbSkill || (ada && ada.hbSkill) || (68 + Math.floor(Math.random() * 26))));
    var hubBaru = Math.max(5, Math.min(70, Math.round((kl.bahagia || 60) - (/selingkuh/i.test(alasan || '') ? 45 : 25))));
    if (ada) {
      ada.peran = 'mantan';
      ada.statusNikah = 'cerai';
      ada.pernahMenikah = true;
      ada.menikah = false;
      ada.menikahDenganId = null;
      ada.livingTogether = false;
      ada.hbSkill = hbSk;
      ada.pernahHb = Math.max(3, ada.pernahHb || kl.pernahHb || 5);
      ada.hubungan = hubBaru;
      ada.perasaan = 25;
      ada.pacarId = null;
      ada.pacarNama = '';
      if (kl.tampilan) ada.tampilan = JSON.parse(JSON.stringify(kl.tampilan));
      return ada;
    }
    var x = { id: 'tm' + Date.now().toString(36) + Math.floor(Math.random() * 999), nama: kl.nama, gender: kl.gender || 'cewek', peran: 'mantan', tglLahir: kl.tglLahir || '1998-01-01',
      statusNikah: 'cerai', pernahMenikah: true,
      hbSkill: hbSk,
      pernahHb: Math.max(3, kl.pernahHb || 5),
      tampilan: kl.tampilan ? JSON.parse(JSON.stringify(kl.tampilan)) : null,
      hubungan: hubBaru, perasaan: 25, hb: 45, pacarId: null, pacarNama: '', interaksiHari: -1 };
    daf.push(x); return x;
  }

  /* P253 (Poin 7): Ajak NPC Living Together (Tinggal Serumah — Cowok atau Cewek) */
  function ajakLivingTogether(S, id) {
    var x = cari(S, id);
    if (!x) return 'Kontak tidak ditemukan.';
    if (x.livingTogether) return x.nama + ' sudah tinggal serumah denganmu!';
    if (x.menikah || x.menikahDenganId) return x.nama + ' sudah menikah dengan orang lain, tidak bisa diajak tinggal serumah.';
    if ((S.keluarga || []).length >= 12) return 'Kapasitas rumah sudah penuh (maksimal 12 penghuni).';
    var gPem = (S.profil && S.profil.gender) || 'cowok';
    var sejenis = x.gender === gPem;
    var minHub = x.peran === 'pacar' ? 50 : 60;
    if ((x.hubungan || 0) < minHub) return 'Hubungan dengan ' + x.nama + ' minimal ' + minHub + '% dulu untuk mengajak tinggal serumah (sekarang ' + Math.round(x.hubungan || 0) + '%).';
    var peluang = Math.min(0.95, 0.45 + ((x.hubungan || 50) - 45) * 0.012 + (x.peran === 'pacar' ? 0.25 : 0));
    if (Math.random() > peluang) {
      return '😅 ' + x.nama + ': "Wah, aku masih butuh waktu dulu sebelum pindah serumah ya. Nanti kita obrolin lagi!"';
    }
    var jrkLt = infoJarakTeman(S, x);
    if (!jrkLt.samaKota && jrkLt.opsi && jrkLt.opsi.length) {
      var ongPindah = jrkLt.opsi[0].biaya || 350000;
      if ((x.uang || 0) >= ongPindah) {
        x.uang -= ongPindah;
      } else {
        var byLt = g.KK_UANG && g.KK_UANG.bayarPilihan ? g.KK_UANG.bayarPilihan(S, ongPindah, 'Ongkos Pindahan ' + x.nama + ' (' + jrkLt.namaNpc + ' → ' + jrkLt.namaPem + ')', S._metodeBayar || 'bank') : false;
        if (byLt !== true && !S._metodeBayar && g.KK_UANG && g.KK_UANG.bayarPilihan) byLt = g.KK_UANG.bayarPilihan(S, ongPindah, 'Ongkos Pindahan ' + x.nama, 'dompet');
        if (byLt !== true) return '🧳 ' + x.nama + ' tinggal di ' + jrkLt.namaNpc + ' & butuh ongkos pindahan ' + rp(ongPindah) + ' (uangnya belum cukup, saldo kamu juga belum cukup).';
      }
    }
    var kotaAktifLt = kotaPemainAktif(S) || S.kota || 'pontianak';
    var domisiliLt = S.kota || 'pontianak';
    var adaPasDomLt = (S.keluarga || []).some(function (k) {
      return k && (k.peran === 'istri' || k.peran === 'suami' || k.peran === 'pasangan') && (!k.ldr || !k.ldr.aktif || k.ldr.kotaId === domisiliLt);
    });
    x.kabId = kotaAktifLt;
    x.perjalananTemu = null;
    x.biayaiKos = null;
    x.livingTogether = true;
    /* P256 (Poin 3): Jika sebelumnya sedang jadi tamu, bersihkan S.tamuRumah agar tidak pernah muncul 2 karakter ganda! */
    if (S.tamuRumah && (S.tamuRumah.id === x.id || (S.tamuRumah.nama && S.tamuRumah.nama.toLowerCase() === x.nama.toLowerCase()))) {
      S.tamuRumah = null;
    }
    S.keluarga = S.keluarga || [];
    var peranLt = sejenis ? 'teman_rumah' : 'serumah';
    var perluSewaTerpisah = (kotaAktifLt === domisiliLt && adaPasDomLt && !sejenis);
    var klSudah = S.keluarga.filter(function (kl) {
      return kl && (kl.temanId === x.id || (kl.nama && kl.nama.toLowerCase() === x.nama.toLowerCase() && kl.gender === x.gender));
    })[0];
    if (klSudah) {
      klSudah.temanId = x.id;
      klSudah.livingTogether = true;
      klSudah.kabId = kotaAktifLt;
      klSudah.butuhSewaRumah = perluSewaTerpisah && !(klSudah.rumahSewa && klSudah.rumahSewa.kabId === domisiliLt);
      if (klSudah.peran !== 'istri' && klSudah.peran !== 'suami') klSudah.peran = peranLt;
      sinkronPartnerKeluarga(S, x, klSudah);
    } else {
      S.keluarga.push({
        id: 'kl_lt_' + x.id,
        temanId: x.id,
        livingTogether: true,
        simpanan: !!x.simpanan,
        kabId: kotaAktifLt,
        butuhSewaRumah: perluSewaTerpisah,
        nama: x.nama,
        gender: x.gender,
        tglLahir: x.tglLahir || '1998-01-01',
        peran: peranLt,
        lokasi: 'rumah',
        bahagia: Math.max(78, Math.round(x.hubungan || 80)),
        perasaan: sejenis ? 0 : Math.round(x.perasaan || 70),
        hb: Math.round(x.hb || 35),
        hbSkill: x.hbSkill || 30,
        pernahHb: x.pernahHb || 0,
        riwayatHb: x.riwayatHb ? JSON.parse(JSON.stringify(x.riwayatHb)) : { total: x.pernahHb || 0, daftar: [] },
        statusNikah: x.statusNikah || 'lajang',
        pernahMenikah: !!x.pernahMenikah,
        tampilan: x.tampilan ? JSON.parse(JSON.stringify(x.tampilan)) : null,
        sakit: null, hamil: x.hamil ? Object.assign({ terdeteksi: false, lahir: x.hamil.lahirPada || ((x.hamil.mulai || S.hari) + 270) }, x.hamil) : null, kuliah: null, lulus: [], gelar: '', kerja: null, sekolah: null, jajanHari: -1
      });
    }
    var nmKotaLt = (g.KK_RUTE && g.KK_RUTE.nama) ? g.KK_RUTE.nama(kotaAktifLt) : kotaAktifLt;
    return {
      ok: true,
      teks: sejenis
        ? '🏠 ' + x.nama + ' setuju tinggal serumah sebagai Teman Serumah (Roommate) di ' + nmKotaLt + '!'
        : perluSewaTerpisah
          ? '🏠❤️ ' + x.nama + ' setuju Living Together di ' + nmKotaLt + '! Karena ada pasangan sah di rumah domisili, kamu bisa menyewakan rumah terpisah untuknya di menu Keluarga / Teman.'
          : '🏠❤️ ' + x.nama + ' setuju Living Together bersamamu di ' + nmKotaLt + ' (bukan rumah domisili lain)!'
    };
  }
  function sewaRumahKeluarga(S, targetId) {
    if (!S) return 'Data tidak valid.';
    var kl = (S && Array.isArray(S.keluarga)) ? S.keluarga.filter(function (k) { return k && (k.id === targetId || k.temanId === targetId); })[0] : null;
    if (S.kapalExpress && S.kapalExpress.trip) {
      return '🌊 Kapal sedang berlayar di tengah laut! Tunggu kapal sandar di pelabuhan sebelum menyewa rumah di kota pelabuhan.';
    }
    if (!kl) return 'Penghuni tidak ditemukan.';
    var kotaSkrg = kotaPemainAktif(S) || S.kota || 'pontianak';
    var biaya = 1500000;
    var by = g.KK_UANG && g.KK_UANG.bayarPilihan ? g.KK_UANG.bayarPilihan(S, biaya, 'Sewa Rumah Terpisah untuk ' + kl.nama, S._metodeBayar || 'bank') : false;
    if (by !== true && !S._metodeBayar && g.KK_UANG && g.KK_UANG.bayarPilihan) by = g.KK_UANG.bayarPilihan(S, biaya, 'Sewa Rumah ' + kl.nama, 'dompet');
    if (by !== true) return '⚠️ Saldo bank/dompet belum cukup untuk sewa rumah Rp1.500.000/bulan.';
    kl.rumahSewa = { kabId: kotaSkrg, biayaBln: biaya, sampaiHari: (S.hari || 0) + 30 };
    kl.kabId = kotaSkrg;
    kl.ikutKapal = false;
    kl.butuhSewaRumah = false;
    kl.lokasi = 'rumah';
    var x = kl.temanId ? cari(S, kl.temanId) : null;
    if (x) { x.kabId = kotaSkrg; x.ikutKapal = false; }
    var nmKota = (g.KK_RUTE && g.KK_RUTE.nama) ? g.KK_RUTE.nama(kotaSkrg) : kotaSkrg;
    return { ok: true, teks: '🏠 Rumah terpisah di ' + nmKota + ' resmi disewa untuk ' + kl.nama + ' (Rp1.500.000/bln). Sekarang dia tinggal nyaman di sana!' };
  }
  function toggleIkutKapal(S, targetId) {
    if (!S || !S.kapalExpress || !S.kapalExpress.aktif) return 'Kamu harus bekerja sebagai Nahkoda Kapal Express dulu untuk mengajak ikut kapal.';
    var klIk = (S && Array.isArray(S.keluarga)) ? S.keluarga.filter(function (k) { return k && (k.id === targetId || k.temanId === targetId); })[0] : null;
    if (S.kapalExpress.trip) {
      return '🌊 Kapal sedang berlayar di tengah laut! Tunggu kapal sandar di pelabuhan sebelum menaikkan atau menurunkan penumpang.';
    }
    var kl = klIk;
    if (!kl) return 'Penghuni tidak ditemukan.';
    var x = kl.temanId ? cari(S, kl.temanId) : null;
    var kotaSkrg = kotaPemainAktif(S) || S.kota || 'pontianak';
    var nmKota = (g.KK_RUTE && g.KK_RUTE.nama) ? g.KK_RUTE.nama(kotaSkrg) : kotaSkrg;
    if (kl.ikutKapal) {
      var domisili = S.kota || 'pontianak';
      var adaIstriDom = (S.keluarga || []).some(function (k) {
        return k && k.id !== kl.id && (k.peran === 'istri' || k.peran === 'suami' || k.peran === 'pasangan') && (!k.ldr || !k.ldr.aktif || k.ldr.kotaId === domisili);
      });
      var punyaSewa = !!(kl.rumahSewa && kl.rumahSewa.kabId === kotaSkrg && (kl.rumahSewa.sampaiHari == null || (S.hari || 0) <= kl.rumahSewa.sampaiHari));
      if (kotaSkrg === domisili && adaIstriDom && kl.peran === 'serumah' && !punyaSewa) {
        kl.butuhSewaRumah = true;
        return '🏠 Di kota domisili ada pasangan sahmu! Sewakan rumah terpisah dulu untuk ' + kl.nama + ' sebelum dia turun di ' + nmKota + '.';
      }
      kl.ikutKapal = false;
      kl.kabId = kotaSkrg;
      kl.lokasi = 'rumah';
      if (x) { x.ikutKapal = false; x.kabId = kotaSkrg; }
      return { ok: true, teks: '🏠 ' + kl.nama + ' turun dari kapal dan tinggal di ' + (punyaSewa ? 'rumah sewanya' : 'rumah') + ' di ' + nmKota + '.' };
    }
    var sudahNikahIk = (kl.statusNikah === 'menikah') || !!(x && (x.menikah || x.menikahDenganId));
    if (!kl.ikutKapal && sudahNikahIk) {
      return '💍 ' + kl.nama + ' sudah menikah dengan orang lain — tetap bisa jadi simpanan, tapi tidak bisa dibawa berlayar ikut kapal!';
    }
    var kotaKlIk = (g.KK_DIRI && g.KK_DIRI.kotaKeluarga) ? g.KK_DIRI.kotaKeluarga(S, kl) : (kl.kabId || S.kota);
    if (!kl.ikutKapal && kotaKlIk && kotaSkrg && kotaKlIk !== kotaSkrg) {
      var nmKlIk = (g.KK_RUTE && g.KK_RUTE.nama) ? g.KK_RUTE.nama(kotaKlIk) : kotaKlIk;
      return '📍 ' + kl.nama + ' sedang berada di ' + nmKlIk + ', sedangkan kapal sandar di ' + nmKota + '. Dia hanya bisa naik kapal saat kapal berada di kotanya!';
    }
    kl.ikutKapal = true;
    if (x) x.ikutKapal = true;
    return { ok: true, teks: '⚓ ' + kl.nama + ' ikut naik kapal bersamamu! Jika kapal tiba di kota tempat tinggalnya (selain domisili), dia akan otomatis kembali ke rumah.' };
  }
  function hentiLivingTogether(S, id) {
    var x = cari(S, id);
    if (x) x.livingTogether = false;
    S.keluarga = (S.keluarga || []).filter(function (kl) { return kl.temanId !== id && kl.id !== ('kl_lt_' + id); });
    return { ok: true, teks: '📦 ' + (x ? x.nama : 'Penghuni') + ' sudah pindah keluar dari rumahmu.' };
  }

  /* harian: dinamika kehidupan NPC (HB pasangan rutin turun, nikah, hamil, melahirkan bayi baru, sakit, & mortalitas realistis < angka kelahiran) */
  function postFeedNpc(S, teks, plat) {
    S.sosmedFeed = S.sosmedFeed || [];
    S.sosmedFeed.unshift({ hari: S.hari || 0, plat: plat || 'ig', penulis: 'Warga & Teman', teks: teks, suka: 15 + Math.floor(Math.random() * 140) });
    if (S.sosmedFeed.length > 35) S.sosmedFeed.length = 35;
  }
  function pilihPartnerHbNpc(S, daf, x, nBaru) {
    var targetG = x.gender === 'cowok' ? 'cewek' : 'cowok';
    /* 1. Cari NPC lawan jenis di daftar teman yang bukan pacar pemain & sudah dewasa */
    var kand = (daf || []).filter(function (o) {
      return o && o.id !== x.id && o.gender === targetG && o.peran !== 'pacar' && !o.sakitSampai && usiaTeman(S, o) >= 18;
    });
    var prioritas = kand.filter(function (o) { return !o.menikah && (o.hb || 0) >= 60; });
    var pil = prioritas.length ? acak(prioritas) : (kand.length && Math.random() < 0.6 ? acak(kand) : null);
    if (pil) return { ref: pil, id: pil.id, nama: pil.nama, gender: pil.gender };
    /* 2. Fallback: NPC lawan jenis dari KK_NPC_POOL atau nama acak (strictly lawan jenis) */
    if (g.KK_NPC_POOL && g.KK_NPC_POOL.ambilSampel) {
      var smp = g.KK_NPC_POOL.ambilSampel(targetG, 4, (nBaru || 1) * 17 + hashStr(x.id || x.nama), {}, S);
      if (smp && smp.length) {
        var c = smp[Math.floor(Math.random() * smp.length)];
        return { ref: null, id: c.id, nama: c.nama, gender: c.gender };
      }
    }
    var nmFull = (g.KK_NAMA && g.KK_NAMA.acak) ? g.KK_NAMA.acak(S, { gender: targetG }) : rapiNama((targetG === 'cowok' ? acak(NAMA_L) : acak(NAMA_P)) + ' ' + String(acak(MARGA_POOL)).replace(/^\s+/, ''), targetG);
    return { ref: null, id: 'ext_' + hashStr(nmFull), nama: nmFull, gender: targetG };
  }

  function prosesKehamilanNpc(S, ibu, ayahId, ayahNama, ayahRef, nBaru, kabar, pakaiKondom, dariPacarPemain) {
    if (!ibu || ibu.gender !== 'cewek' || ibu.hamil) return;
    /* P679: Jika ibu adalah istri/pasangan pemain yang sedang KB aktif, 0% hamil! */
    if (S && S.kesehatan && (S.kesehatan.kbSampai || -1) >= nBaru && Array.isArray(S.keluarga)) {
      var adalahIstriKb = S.keluarga.some(function (k) {
        return k && (k.peran === 'istri' || k.peran === 'pasangan') && (k.temanId === ibu.id || (k.nama && ibu.nama && k.nama.toLowerCase() === ibu.nama.toLowerCase()));
      });
      if (adalahIstriKb) return;
    }
    var uIbu = usiaTeman(S, ibu);
    if (uIbu < 18 || uIbu > 42) return;
    /* P247 (Poin 1): Tanpa kondom 87% hamil, pakai kondom 0.5% hamil */
    var peluang = pakaiKondom ? 0.005 : 0.87;
    if (Math.random() >= peluang) return;
    var sudahNikah = !!(ibu.menikah || ibu.menikahDenganId);
    if (sudahNikah) {
      ibu.hamil = { mulai: nBaru, hari: nBaru, lahirPada: nBaru + 270, ayahId: ayahId, ayahNama: ayahNama };
      var tkN = '🤰 Kabar gembira: ' + ibu.nama + (ayahNama ? ' & ' + ayahNama : '') + ' sedang menantikan buah hati!';
      kabar.push(tkN);
      postFeedNpc(S, tkN, 'ig');
      return;
    }
    /* P247 (Poin 4): Hamil di luar nikah — NPC memilih menggugurkan (~35%) atau membesarkan & menikah (~65%) */
    var pilihGugur = Math.random() < (dariPacarPemain ? 0.45 : 0.35);
    if (pilihGugur) {
      ibu.riwayatGugur = (ibu.riwayatGugur || 0) + 1;
      if (dariPacarPemain) {
        kabar.push('💔 Rumor mengejutkan: Pacarmu ' + ibu.nama + ' sempat hamil dari ' + ayahNama + ' dan memilih menggugurkan kandungannya secara diam-diam.');
      } else if ((ibu.hubungan || 0) >= 50) {
        kabar.push('🩺 Kabar teman: ' + ibu.nama + ' sempat hamil di luar nikah dengan ' + ayahNama + ' dan memilih menggugurkan kandungannya.');
      }
      return;
    }
    ibu.hamil = { mulai: nBaru, hari: nBaru, lahirPada: nBaru + 270, ayahId: ayahId, ayahNama: ayahNama, dariNpcLain: !!dariPacarPemain };
    if (dariPacarPemain) {
      kabar.push('💔 Kabar mengejutkan: Pacarmu ' + ibu.nama + ' melampiaskan HB dengan ' + ayahNama + ' hingga hamil dan memilih mempertahankan kandungannya!');
      return;
    }
    ibu.menikah = true;
    ibu.nikahHari = nBaru;
    ibu.pacarNama = ayahNama;
    if (ayahRef) {
      ibu.pacarId = ayahRef.id; ibu.menikahDenganId = ayahRef.id;
      ayahRef.pacarId = ibu.id; ayahRef.pacarNama = ibu.nama;
      ayahRef.menikahDenganId = ibu.id; ayahRef.menikah = true; ayahRef.nikahHari = nBaru;
    } else {
      ibu.menikahDenganNama = ayahNama;
    }
    var tkHm = '💍🤰 ' + ibu.nama + ' hamil dari ' + ayahNama + ' — keduanya memilih membesarkan kandungannya dan resmi menikah!';
    kabar.push(tkHm);
    postFeedNpc(S, tkHm, 'fb');
  }

  function gantiHari(S, nLama, nBaru) {
    var daf = siap(S), kabar = [];
    if (!daf.length) return kabar;
    var sudahCek = {}, meninggalIds = [], lahirBaru = [];
    var tB = g.KK_KAL ? g.KK_KAL.tgl(nBaru) : { y: 2026, m: 1, d: 1 };
    var tL0 = g.KK_KAL ? g.KK_KAL.tgl(nLama) : { y: 2026, m: 1, d: 1 };
    var gantiBulan = tB.m !== tL0.m;
    var tglHariIni = tB.y + '-' + (tB.m < 10 ? '0' : '') + tB.m + '-' + (tB.d < 10 ? '0' : '') + tB.d;
    daf.forEach(function (x, idxT) {
      var u = usiaTeman(S, x);
      /* P246 (Poin 2): pastikan tiap NPC teman punya gaji & saldo nyata, dan menabung gaji bersih tiap bulan */
      if (x.kerja !== 'Balita / Anak Teman' && u >= 18) {
        if (!x.gajiBln || typeof x.uang !== 'number') {
          var kf = (g.KK_NPC_POOL && g.KK_NPC_POOL.gajiDanSaldoDariKerja) ? g.KK_NPC_POOL.gajiDanSaldoDariKerja(x.kerja || 'Karyawan Swasta', u, idxT + 1) : { gajiBln: 4200000, uang: 3000000 };
          if (!x.gajiBln) x.gajiBln = kf.gajiBln;
          if (typeof x.uang !== 'number') x.uang = kf.uang;
        }
        if (gantiBulan) {
          /* tabung 20–38% dari gaji bulanan (sisanya biaya hidup NPC sendiri) */
          var sisih = Math.round(x.gajiBln * (0.20 + Math.random() * 0.18) / 25000) * 25000;
          x.uang = Math.max(0, (x.uang || 0) + sisih);
          /* P266: Tagihan bulanan membiayai kos teman/pasangan */
          if (x.biayaiKos && x.biayaiKos.aktif && !x.livingTogether) {
            var bKos = x.biayaiKos.biayaBln || 650000;
            var byKos = g.KK_UANG && g.KK_UANG.bayarPilihan ? g.KK_UANG.bayarPilihan(S, bKos, 'Biayai Kos ' + x.nama, 'bank') : false;
            if (byKos !== true && g.KK_UANG && g.KK_UANG.bayarPilihan) byKos = g.KK_UANG.bayarPilihan(S, bKos, 'Biayai Kos ' + x.nama, 'dompet');
            if (byKos === true) {
              x.hubungan = Math.min(100, (x.hubungan || 50) + 4);
              x.perasaan = Math.min(100, (x.perasaan || 40) + 4);
              x.uang = (x.uang || 0) + Math.round(bKos * 0.35);
              kabar.push('🏢 Biaya kos bulanan ' + x.nama + ' (' + rp(bKos) + ') telah dibayarkan. Hubungan & perasaan makin hangat!');
            } else {
              x.biayaiKos.aktif = false;
              kabar.push('⚠️ Saldo tidak cukup untuk membayar kos bulanan ' + x.nama + ' (' + rp(bKos) + '). Pembayaran kos dijeda.');
            }
          }
        }
      }
      /* P266 + P666: Kedatangan teman/pasangan dari luar kota/provinsi/pulau (hanya bila pemain tidak di luar negeri & di kota tujuan) */
      if (x.perjalananTemu && nBaru >= x.perjalananTemu.tibaHari) {
        var pj = x.perjalananTemu;
        x.perjalananTemu = null;
        var kotaPemTiba = kotaPemainAktif(S);
        var diLnTiba = !!sedangDiLuarNegeri(S);
        if (!diLnTiba && (!pj.keKota || kotaPemTiba === pj.keKota)) {
          S.tamuRumah = {
            id: x.id, npcId: x.npcId || null, nama: x.nama, gender: x.gender, peran: x.peran,
            usia: u, hari: nBaru, sampaiJam: (S.menit % 1440) + 240,
            sampaiTotal: nBaru * 1440 + (S.menit % 1440) + 240,
            tampilan: x.tampilan || null,
            lintasKota: true, dariKota: pj.dariNama || pj.dariKota
          };
          kabar.unshift('🧳 ' + x.nama + ' akhirnya tiba di kotamu dari ' + (pj.dariNama || pj.dariKota) + ' naik ' + (pj.modaLabel || pj.moda) + '! Tap karakternya di rumah untuk ketemu.');
        } else {
          kabar.push('🧳 ' + x.nama + ' sempat tiba dari ' + (pj.dariNama || pj.dariKota) + ', namun kamu sedang berada di luar kota/negeri sehingga ia menginap dulu di penginapan.');
        }
        x.hubungan = Math.min(100, (x.hubungan || 0) + 6);
        if (x.gender !== ((S.profil && S.profil.gender) || 'cowok')) x.perasaan = Math.min(100, (x.perasaan || 0) + 5);
      }
      /* P87 (Ide #7): Cek ulang tahun teman */
      var tlT = String(x.tglLahir || '').split('-');
      if (tlT.length === 3 && tB.m === (+tlT[1]) && tB.d === (+tlT[2])) {
        x.ultahHariIni = nBaru;
        kabar.push('🎂 Hari ini ulang tahun ' + x.nama + ' ke-' + u + '! Ucapkan selamat atau kirim kado di aplikasi Teman.');
      }
      /* sakit & pemulihan NPC */
      if (x.sakitSampai && nBaru >= x.sakitSampai) x.sakitSampai = 0;
      else if (!x.sakitSampai && Math.random() < 0.004) {
        x.sakitSampai = nBaru + 2 + Math.floor(Math.random() * 4);
        if ((x.hubungan || 0) >= 60) kabar.push('🤒 Teman dekatmu ' + x.nama + ' sedang sakit. Kamu bisa menjenguknya di aplikasi Teman!');
      }
      if (u >= 17) {
        /* P253 (Poin 2): NPC cewek/cowok yang SUDAH pernah HB -> Bar HB terisi 300% lebih cepat (4× kecepatan!) dibanding yang belum pernah HB */
        var sudahPernahHb = (x.pernahHb || 0) > 0 || (x.riwayatHb && (x.riwayatHb.total || 0) > 0) || !!x.pernahMenikah || x.statusNikah === 'cerai' || !!x.menikah;
        var dasarHb = x.pacarId ? (10 + Math.floor(Math.random() * 6)) : (9 + Math.floor(Math.random() * 7));
        var tambahHb = sudahPernahHb ? Math.round(dasarHb * 2.5) : dasarHb;
        if (x.sakitSampai) tambahHb = Math.floor(tambahHb * 0.3);
        x.hb = batas((x.hb == null ? 30 : x.hb) + tambahHb);
        /* P288: Pacar yg 3-7 hari tidak HB (bar HB tinggi) akan HB dengan orang lain! */
        if (x.peran === 'pacar' && u >= 18) {
          if (typeof x.hariHbTerakhir !== 'number') x.hariHbTerakhir = nLama || nBaru;
          if (!x.ambangHbPacar) x.ambangHbPacar = 3 + Math.floor(Math.random() * 5); /* 3 - 7 hari */
          var hariTanpaHbPcr = nBaru - x.hariHbTerakhir;
          if (hariTanpaHbPcr >= x.ambangHbPacar && (x.hb || 0) >= 75) {
            var nmLainPcr = (g.KK_NAMA && g.KK_NAMA.acak) ? g.KK_NAMA.acak(S, { gender: x.gender === 'cewek' ? 'cowok' : 'cewek' }) : (x.gender === 'cewek' ? acak(NAMA_L) : acak(NAMA_P));
            x.hb = 10;
            x.hariHbTerakhir = nBaru;
            x.ambangHbPacar = 3 + Math.floor(Math.random() * 5);
            x.selingkuhPacar = { hari: nBaru, dengan: nmLainPcr, hariTanpaHb: hariTanpaHbPcr };
            x.hubungan = Math.max(20, (x.hubungan || 70) - 8);
            kabar.push('💔 Pacarmu ' + x.nama + ' sudah ' + hariTanpaHbPcr + ' hari tidak HB denganmu — dia tidak tahan dan HB dengan ' + nmLainPcr + '!');
          }
        }
        /* P253 (Poin 4): Pacar NPC bisa memutuskan hubungan jika hubungan sudah tidak sehat */
        if (x.peran === 'pacar' && ((x.hubungan || 0) < 28 || (x.perasaan || 0) < 25 || (x.khianat && (x.hubungan || 0) < 42)) && Math.random() < 0.38) {
          x.peran = 'mantan';
          if (x.livingTogether) {
            x.livingTogether = false;
            S.keluarga = (S.keluarga || []).filter(function (kl) { return kl.temanId !== x.id && kl.id !== ('kl_lt_' + x.id); });
          }
          kabar.unshift('💔 ' + x.nama + ' memutuskan hubungan pacaran denganmu karena hubungan kalian dinilai sudah tidak sehat.');
        }
        /* P247 (Poin 4): Bar HB penuh (100%) bertahan 7–14 hari; setelah itu NPC HB dengan NPC lawan jenis lain,
           atau pacar pemain memilih me-time vs melampiaskan ke NPC lawan jenis lain */
        if (x.hb >= 100 && u >= 18 && !x.sakitSampai) {
          if (x.hbPenuhSejak == null) {
            x.hbPenuhSejak = nBaru;
            x.hbTahanHari = 7 + Math.floor(Math.random() * 8); /* 7 s/d 14 hari */
          } else if ((nBaru - x.hbPenuhSejak) >= (x.hbTahanHari || 10)) {
            if (x.peran === 'pacar') {
              /* Pacar pemain: peluang me-time lebih besar bila hubungan erat, namun bisa melampiaskan ke NPC lain */
              var peluangMeTime = Math.min(0.72, Math.max(0.32, 0.36 + ((x.hubungan || 55) - 50) * 0.006));
              x.hb = 10 + Math.floor(Math.random() * 14);
              x.hbPenuhSejak = null; x.hbTahanHari = null;
              if (Math.random() < peluangMeTime) {
                kabar.push('🛁 Pacarmu ' + x.nama + ' memilih me-time sendiri karena Bar HB penuh terlalu lama tanpa HB bareng.');
              } else {
                var ptnP = pilihPartnerHbNpc(S, daf, x, nBaru);
                catatRiwayatHbNpc(x, ptnP.id, ptnP.nama, nBaru);
                if (ptnP.ref) {
                  catatRiwayatHbNpc(ptnP.ref, x.id, x.nama, nBaru);
                  ptnP.ref.hb = Math.max(8, (ptnP.ref.hb || 50) - 55);
                  ptnP.ref.hbPenuhSejak = null; ptnP.ref.hbTahanHari = null;
                }
                if (x.gender === 'cewek') {
                  prosesKehamilanNpc(S, x, ptnP.id, ptnP.nama, ptnP.ref, nBaru, kabar, Math.random() < 0.60, true);
                } else if (ptnP.ref && ptnP.ref.gender === 'cewek') {
                  prosesKehamilanNpc(S, ptnP.ref, x.id, x.nama, x, nBaru, kabar, Math.random() < 0.60, false);
                }
              }
            } else if (!x.pacarId) {
              /* NPC biasa jomblo yang Bar HB-nya penuh 7-14 hari -> HB dengan NPC lawan jenis lain */
              var ptnN = pilihPartnerHbNpc(S, daf, x, nBaru);
              catatRiwayatHbNpc(x, ptnN.id, ptnN.nama, nBaru);
              x.hb = 10 + Math.floor(Math.random() * 15);
              x.hbPenuhSejak = null; x.hbTahanHari = null;
              if (ptnN.ref) {
                catatRiwayatHbNpc(ptnN.ref, x.id, x.nama, nBaru);
                ptnN.ref.hb = Math.max(8, (ptnN.ref.hb || 50) - 55);
                ptnN.ref.hbPenuhSejak = null; ptnN.ref.hbTahanHari = null;
              }
              var kdmNpc = Math.random() < 0.62;
              if (x.gender === 'cewek') {
                prosesKehamilanNpc(S, x, ptnN.id, ptnN.nama, ptnN.ref, nBaru, kabar, kdmNpc, false);
              } else if (ptnN.ref && ptnN.ref.gender === 'cewek') {
                prosesKehamilanNpc(S, ptnN.ref, x.id, x.nama, x, nBaru, kabar, kdmNpc, false);
              }
            }
          }
        } else if (x.hb < 100) {
          x.hbPenuhSejak = null;
          x.hbTahanHari = null;
        }
      }
      /* P256 (Poin 8): Partner HB yang hamil anak pemain menuntut menikah — bila tidak diputuskan dalam batas waktu, melapor ke pacar/istri! */
      if (x.hamil && x.hamil.ayahId === 'pemain' && !x.menikah) {
        aktifkanTuntutanHamil(S, x);
        var th = x.tuntutanHamil;
        if (th && th.aktif && th.status === 'menuntut' && nBaru >= (th.batasHari || 0) && !th.dilaporkan) {
          th.dilaporkan = true;
          var daftarIstri = (S.keluarga || []).filter(function (kl) { return kl && (kl.peran === 'istri' || kl.peran === 'pasangan') && kl.gender === 'cewek'; });
          var daftarPacar = (S.teman || []).filter(function (tm) { return tm && tm.id !== x.id && tm.peran === 'pacar'; });
          if (daftarIstri.length || daftarPacar.length) {
            kabar.unshift('📢 GAWAT! Karena tidak ada keputusan atas kehamilannya, ' + x.nama + ' memberitahukan kehamilannya langsung kepada pasanganmu!');
            daftarIstri.forEach(function (ist) {
              if (Math.random() < 0.58) {
                if (g.KK_DIRI && g.KK_DIRI.ajukanCerai) {
                  var rgH = g.KK_DIRI.ajukanCerai(S, ist.id, x.nama + ' mengaku hamil anakmu tanpa penyelesaian', true, { kekuatanIstri: 86, sebabSalahSuami: true });
                  if (rgH && rgH.ok) kabar.unshift('💔 ' + ist.nama + ' syok mendengar kabar kehamilan ' + x.nama + ' dan menggugat CERAI! (Kamu masih bisa memperbaiki hubungan / negosiasi sebelum Akte Cerai terbit).');
                }
              } else {
                ist.bahagia = Math.max(25, (ist.bahagia || 80) - 18);
                ist.perasaan = Math.max(25, (ist.perasaan || 75) - 15);
                kabar.unshift('😢 ' + ist.nama + ' sangat kecewa mengetahui ' + x.nama + ' hamil anakmu, namun memilih MENERIMA & meminta kamu bertanggung jawab secara dewasa (poligami sah atau penyelesaian baik-baik).');
              }
            });
            daftarPacar.forEach(function (pc) {
              if (Math.random() < 0.55) {
                pc.peran = 'mantan';
                if (pc.livingTogether) {
                  pc.livingTogether = false;
                  S.keluarga = (S.keluarga || []).filter(function (kl) { return kl.temanId !== pc.id && kl.id !== ('kl_lt_' + pc.id); });
                }
                kabar.unshift('💔 Pacarmu ' + pc.nama + ' memutuskanmu setelah diberitahu ' + x.nama + ' bahwa dia sedang hamil anakmu!');
              } else {
                pc.hubungan = Math.max(20, (pc.hubungan || 70) - 16);
                kabar.unshift('🥺 Pacarmu ' + pc.nama + ' mengetahui kehamilan ' + x.nama + ' tapi masih memberi kesempatan untuk menyelesaikan masalah ini.');
              }
            });
          } else {
            kabar.unshift('🤰 ' + x.nama + ' kembali mendesak keputusanmu soal kehamilannya! Buka profil ' + x.nama + ' di aplikasi Teman untuk memilih: Nikahi, Bujuk diam-diam, Hidup terpisah, atau Gugurkan.');
          }
        }
      }
      /* proses persalinan NPC yang sedang hamil (270 hari) */
      if (x.hamil && nBaru >= (x.hamil.lahirPada || ((x.hamil.hari || nBaru) + 270))) {
        var genderBayi = (x.hamil.pilihGender === 'cewek' || x.hamil.pilihGender === 'cowok') ? x.hamil.pilihGender : (Math.random() < 0.5 ? 'cowok' : 'cewek');
        var namaBayi = (genderBayi === 'cowok' ? acak(['Kenzo', 'Arka', 'Alvaro', 'Rayyan', 'Zidan', 'Rafka']) : acak(['Alesha', 'Aisyah', 'Kayla', 'Mikayla', 'Naira', 'Zara'])) + ' ' + (x.nama.split(' ')[1] || 'Pratama');
        var ayahNamaLhr = x.hamil.ayahNama || x.pacarNama || x.menikahDenganNama || '';
        var anakDariPemain = x.hamil.ayahId === 'pemain';
        var nafkahBlnBayi = (x.tuntutanHamil && x.tuntutanHamil.nafkahBulan) || 1500000;
        var tpAyahNpc = anakDariPemain ? (S.profil && S.profil.tampilan) : ((x.menikahDenganId && cari(S, x.menikahDenganId) && cari(S, x.menikahDenganId).tampilan) || null);
        var tpBayiNpc = (g.KK_KARAKTER_ED && g.KK_KARAKTER_ED.warisiGenetikAnak)
          ? g.KK_KARAKTER_ED.warisiGenetikAnak(tpAyahNpc, x.tampilan, genderBayi, nBaru + (x.id ? x.id.length * 13 : 0))
          : null;
        var anakBaru = { nama: namaBayi, gender: genderBayi, lahirHari: nBaru, tglLahir: tglHariIni, keluarga: 'Keluarga ' + (x.nama.split(' ').pop() || 'Pratama'), ayahPemain: anakDariPemain, tampilan: tpBayiNpc };
        x.anak = (x.anak || []).concat([anakBaru]);
        if (anakDariPemain) {
          /* P256 (Poin 10 & 11): Anak kandung yang lahir di luar nikah / hidup terpisah tercatat sebagai kewajiban nafkah anak! */
          S.anakTerpisah = S.anakTerpisah || [];
          S.anakTerpisah.push({
            id: 'ank_tp_' + nBaru + '_' + Math.floor(Math.random() * 999),
            nama: namaBayi,
            gender: genderBayi,
            tglLahir: tglHariIni,
            ibuId: x.id,
            ibuNama: x.nama,
            tampilan: tpBayiNpc,
            nafkahBulan: nafkahBlnBayi,
            terbayarBulan: Math.floor(nBaru / 30),
            tunggakanBulan: 0,
            terakhirDikunjungi: nBaru,
            hubunganAnak: 65,
            status: (x.tuntutanHamil && x.tuntutanHamil.rahasiaDisetujui) ? 'rahasia_terpisah' : 'hidup_terpisah'
          });
        }
        if (x.menikahDenganId) {
          var ayahObj = cari(S, x.menikahDenganId);
          if (ayahObj) ayahObj.anak = (ayahObj.anak || []).concat([anakBaru]);
        }
        lahirBaru.push({
          id: 'npc_b' + nBaru + '_' + Math.floor(Math.random() * 999),
          nama: namaBayi, gender: genderBayi, peran: 'teman',
          tglLahir: tglHariIni, kerja: 'Balita / Anak Teman',
          tampilan: tpBayiNpc,
          hubungan: 35, perasaan: 30, hb: 0, pacarId: null, pacarNama: '', interaksiHari: -1,
          orangTua: x.nama + (ayahNamaLhr ? ' & ' + ayahNamaLhr : '')
        });
        x.hamil = null;
        x.tuntutanHamil = null;
        S.popDelta = (S.popDelta || 0) + 1;
        var teksLahir = '👶 Kabar bahagia! ' + x.nama + (ayahNamaLhr ? ' & ' + ayahNamaLhr : '') + ' baru saja melahirkan bayi ' + (genderBayi === 'cowok' ? 'laki-laki' : 'perempuan') + ' bernama ' + namaBayi + '!' + (anakDariPemain ? ' (Kewajiban nafkah anak ' + rp(nafkahBlnBayi) + '/bln aktif di menu Keluarga).' : '');
        kabar.push(teksLahir);
        postFeedNpc(S, teksLahir, 'fb');
      }
      /* P256 (Poin 1 & 2): Pasangan NPC lebih realistis & aktif HB!
         - Pacaran biasa: saat bar HB >= 30 -> HB 1-2x/hari
         - Living Together antar NPC: HB 3-4x/hari
         - Menikah: HB 2-5x/hari */
      if (x.pacarId && !sudahCek[x.id]) {
        var p = cari(S, x.pacarId);
        if (p && p.gender !== x.gender) {
          sudahCek[x.id] = true; sudahCek[p.id] = true;
          var uP = usiaTeman(S, p);
          /* Sebagian pasangan pacaran dewasa (~35%) tinggal serumah (Living Together antar NPC) */
          if (!x.menikah && !x.livingTogetherNpc && u >= 20 && uP >= 20 && (hashStr(x.id + p.id) % 100) < 35) {
            x.livingTogetherNpc = true; p.livingTogetherNpc = true;
          }
          var isMenikahPas = !!(x.menikah || x.menikahDenganId || p.menikah || p.menikahDenganId);
          var isLtPas = !isMenikahPas && !!(x.livingTogetherNpc || p.livingTogetherNpc);
          var ambangHb = (isMenikahPas || isLtPas) ? 20 : 30;
          if ((Math.max(x.hb || 0, p.hb || 0) >= ambangHb || isMenikahPas || isLtPas) && !x.sakitSampai && !p.sakitSampai) {
            var jmlHbHari = isMenikahPas
              ? (2 + Math.floor(Math.random() * 4)) /* 2–5x sehari */
              : isLtPas
                ? (3 + Math.floor(Math.random() * 2)) /* 3–4x sehari */
                : (1 + Math.floor(Math.random() * 2)); /* 1–2x sehari */
            for (var sh = 0; sh < jmlHbHari; sh++) {
              catatRiwayatHbNpc(x, p.id, p.nama, nBaru);
              catatRiwayatHbNpc(p, x.id, x.nama, nBaru);
              x.pernahHb = (x.pernahHb || 0) + 1;
              p.pernahHb = (p.pernahHb || 0) + 1;
            }
            x.hbSkill = Math.min(100, (x.hbSkill || 20) + 1);
            p.hbSkill = Math.min(100, (p.hbSkill || 20) + 1);
            x.hb = 6 + Math.floor(Math.random() * 14);
            p.hb = 6 + Math.floor(Math.random() * 14);
            x.hbPenuhSejak = null; x.hbTahanHari = null;
            p.hbPenuhSejak = null; p.hbTahanHari = null;
            /* peluang hamil harian terkalibrasi (kondom/KB 99% aman vs program hamil) */
            var ibu = x.gender === 'cewek' ? x : p;
            var ayahP = x.gender === 'cowok' ? x : p;
            var pakaiKdmPas = isMenikahPas ? (Math.random() < 0.96) : (Math.random() < 0.94);
            prosesKehamilanNpc(S, ibu, ayahP.id, ayahP.nama, ayahP, nBaru, kabar, pakaiKdmPas, false);
          }
          /* peluang menikah bagi pasangan pacaran dewasa (usia >= 22) + kirim Undangan Pernikahan ke pemain! */
          if (!x.menikah && u >= 22 && uP >= 22 && Math.random() < 0.025) {
            x.menikah = true; p.menikah = true;
            x.menikahDenganId = p.id; p.menikahDenganId = x.id;
            x.nikahHari = nBaru; p.nikahHari = nBaru;
            S.undanganNikahTeman = {
              id: x.id,
              nama: x.nama,
              pasanganId: p.id,
              pasanganNama: p.nama,
              tampilan: x.tampilan || null,
              pasanganTampilan: p.tampilan || null,
              hari: nBaru,
              sampaiHari: nBaru + 1
            };
            var teksNikah = '💌 UNDANGAN PERNIKAHAN: Temanmu ' + x.nama + ' & ' + p.nama + ' menikah hari ini dan mengundangmu ke acara resepsi mereka!';
            kabar.unshift(teksNikah);
            postFeedNpc(S, teksNikah, 'ig');
          } else if (x.menikah && Math.random() < 0.0025) {
            /* P253 (Poin 1): Jika pasangan NPC menikah & berpisah -> status menjadi Duda (cowok) & Janda (cewek), bukan lagi Lajang! */
            x.menikah = false; p.menikah = false;
            x.menikahDenganId = null; p.menikahDenganId = null;
            x.pernahMenikah = true; p.pernahMenikah = true;
            x.statusNikah = 'cerai'; p.statusNikah = 'cerai';
            lepasPacarNpc(S, x);
            kabar.push('⚖️ Kabar teman: ' + x.nama + ' & ' + p.nama + ' resmi bercerai (kini berstatus ' + (x.gender === 'cowok' ? 'Duda & Janda' : 'Janda & Duda') + ').');
          } else if (!x.menikah && Math.random() < 0.022) {
            lepasPacarNpc(S, x);
            kabar.push('💔 Kabar teman: ' + x.nama + ' & ' + p.nama + ' baru saja putus.');
          }
        }
      }
      /* peluang kematian realistis sangat kecil (< angka kelahiran), hanya untuk NPC biasa (bukan pacar pemain) & usia/sakit */
      var peluangWafat = (x.peran === 'pacar' || daf.length <= 35) ? 0 : (u >= 58 ? 0.0007 : (x.sakitSampai ? 0.00045 : 0.00008));
      if (peluangWafat > 0 && Math.random() < peluangWafat) {
        meninggalIds.push(x.id);
        S.popDelta = (S.popDelta || 0) - 1;
        var teksDuka = '🕊️ Berita duka: Temanmu ' + x.nama + ' (' + u + ' thn) telah berpulang karena ' + (x.sakitSampai ? 'sakit' : 'faktor usia/kesehatan') + '.';
        kabar.push(teksDuka);
        postFeedNpc(S, teksDuka, 'fb');
      }
    });
    if (meninggalIds.length) {
      meninggalIds.forEach(function (mid) {
        var xm = cari(S, mid);
        if (xm) lepasPacarNpc(S, xm);
      });
      S.teman = S.teman.filter(function (t) { return meninggalIds.indexOf(t.id) < 0; });
      daf = S.teman;
    }
    /* Bayi pasangan NPC hanya masuk kabar/sosmed, TIDAK otomatis memenuhi daftar kontak pemain (kontak hanya dari Meet) */
    /* peluang terbentuk pasangan baru antar teman jomblo (strictly cowok × cewek, usia >= 17) */
    var jombloL = daf.filter(function (x) { return x.gender === 'cowok' && !x.pacarId && x.peran !== 'pacar' && usiaTeman(S, x) >= 17; });
    var jombloP = daf.filter(function (x) { return x.gender === 'cewek' && !x.pacarId && x.peran !== 'pacar' && usiaTeman(S, x) >= 17; });
    var jumlahPacaran = daf.filter(function (x) { return !!x.pacarId; }).length;
    if (jombloL.length && jombloP.length && jumlahPacaran < Math.floor(daf.length * 0.62) && Math.random() < 0.24) {
      var l = acak(jombloL), uL = usiaTeman(S, l);
      var cocokP = jombloP.filter(function (p) { return Math.abs(usiaTeman(S, p) - uL) <= 8; });
      var p = cocokP.length ? acak(cocokP) : acak(jombloP);
      if (l && p && l.gender === 'cowok' && p.gender === 'cewek') {
        l.pacarId = p.id; l.pacarNama = p.nama;
        p.pacarId = l.id; p.pacarNama = l.nama;
        kabar.push('💑 Kabar teman: ' + l.nama + ' & ' + p.nama + ' sekarang resmi pacaran!');
        l.pacarSejakHari = S.hari; p.pacarSejakHari = S.hari;
      }
    }
    urusPernikahanNpc(S, daf, kabar);
    return kabar;
  }

  /* P157: pacaran NPC minimal 1 tahun sebelum menikah; undangan tampil di chip; istri NPC bisa hamil lalu melahirkan anak (anak hanya tampil di kartu profil orang tua) */
  var NAMA_ANAK = ['Raka', 'Dinda', 'Fikri', 'Salsa', 'Gilang', 'Aisyah', 'Rizky', 'Nayla', 'Farhan', 'Kirana', 'Bagas', 'Zahra', 'Yudha', 'Putri', 'Rafi', 'Citra'];
  function urusPernikahanNpc(S, daf, kabar) {
    S.undanganNpc = S.undanganNpc || [];
    daf.forEach(function (x) {
      if (x.pacarId && x.pacarSejakHari == null) x.pacarSejakHari = S.hari;
      if (!x.pacarId) x.pacarSejakHari = null;
    });
    daf.forEach(function (a) {
      if (!a.pacarId || a.menikahDenganId || a.gender !== 'cowok' || a.peran === 'pacar') return;
      var b = cari(S, a.pacarId);
      if (!b || b.menikahDenganId || b.peran === 'pacar') return;
      if (S.hari - (a.pacarSejakHari || S.hari) < 365) return;
      if (usiaTeman(S, a) < 20 || usiaTeman(S, b) < 20) return;
      if (Math.random() >= 0.006) return;
      a.menikahDenganId = b.id; b.menikahDenganId = a.id;
      S.undanganNpc.unshift({ hari: S.hari, teks: '💍 ' + a.nama + ' & ' + b.nama + ' mengundangmu ke pernikahan mereka!', dibuka: false });
      if (S.undanganNpc.length > 12) S.undanganNpc.length = 12;
    });
    daf.forEach(function (ibu) {
      if (ibu.gender !== 'cewek' || !ibu.menikahDenganId) return;
      var ayah = cari(S, ibu.menikahDenganId);
      if (ibu.hamil) {
        if (S.hari - ibu.hamil.hari < 270) return;
        var marga = (ibu.nama || '').trim().split(' ').pop();
        var anak = { nama: NAMA_ANAK[Math.floor(Math.random() * NAMA_ANAK.length)], gender: Math.random() < 0.5 ? 'cowok' : 'cewek', lahirHari: S.hari, keluarga: 'Keluarga ' + marga };
        ibu.anak = (ibu.anak || []).concat([anak]);
        if (ayah) ayah.anak = (ayah.anak || []).concat([anak]);
        ibu.hamil = null;
        kabar.push('👶 ' + ibu.nama + (ayah ? ' & ' + ayah.nama : '') + ' menyambut anak baru!');
      } else if (usiaTeman(S, ibu) >= 20 && usiaTeman(S, ibu) <= 38 && Math.random() < 0.003) {
        ibu.hamil = { hari: S.hari };
      }
    });
  }

  /* ---------- pasangan keluar rumah dan selingkuh ---------- */
  function hubunganKl(kl) { return kl.bahagia == null ? 80 : kl.bahagia; }
  function sedangKeluar(kl, S) {
    if (!kl) return false;
    var nowMen = (S && S.hari != null) ? (S.hari * 1440 + Math.floor(S.menit || 0)) : 0;
    if (kl.sedangSyutingSampai && nowMen < kl.sedangSyutingSampai) return true;
    var sedangDikunjungi = !!(S && S.kunjunganIstriLn && S.kunjunganIstriLn.pasId === kl.id);
    if (kl.phLuar && !sedangDikunjungi) return true;
    return !!(kl.keluar && nomorJam(S) < kl.keluar.sampai);
  }
  function tolakHb(S, id) {
    var kl = (S.keluarga || []).filter(function (x) { return x.id === id; })[0]; if (!kl) return;
    kl.tolak = (kl.tolak || 0) + 1; kl.bahagia = Math.max(0, hubunganKl(kl) - 6);
    kl.perasaan = Math.max(0, (kl.perasaan == null ? 70 : kl.perasaan) - 8);
  }
  function resetTolak(S, id) { var kl = (S.keluarga || []).filter(function (x) { return x.id === id; })[0]; if (kl) kl.tolak = 0; }
  function izinKerja(S, id, nilai) { var kl = (S.keluarga || []).filter(function (x) { return x.id === id; })[0]; if (!kl) return 'Tidak ditemukan.'; kl.izinKerja = !!nilai; return { ok: true, teks: kl.nama + (nilai ? ' boleh bekerja di siang hari (hari kerja).' : ' tidak lagi bekerja.') }; }

  function kirimPulang(S, id) {
    var kl = (S.keluarga || []).filter(function (x) { return x.id === id; })[0];
    if (!kl) return 'Tidak ditemukan.';
    if (!sedangKeluar(kl, S)) return kl.nama + ' sudah di rumah.';
    var mKini = (S.hari || 1) * 1440 + Math.floor(S.menit || 0);
    if (kl.sedangSyutingSampai && mKini < kl.sedangSyutingSampai) return kl.nama + ' sedang syuting di studio.';
    if (kl.phLuar && (kl.phLuar.sampaiHari || 0) >= (S.hari || 1)) return kl.nama + ' sedang dikontrak syuting di luar negeri (' + (kl.phLuar.negara || 'Luar Negeri') + ').';
    if (!kl.keluar) return kl.nama + ' sedang berada di luar rumah.';
    var bahagia = hubunganKl(kl);
    var mau = kl.keluar.alasan === 'kerja' ? false : (bahagia >= 55 ? true : Math.random() < bahagia / 100);
    if (kl.keluar.alasan === 'kerja') return kl.nama + ' sedang bekerja, pulang nanti sore.';
    if (!mau) { kl.bahagia = Math.max(0, bahagia - 5); return kl.nama + ' membangkang: "Nanti aja, aku belum mau pulang!"'; }
    var bareng = kl.keluar.anak || [];
    kl.keluar = null; anakList(S).forEach(function (a) { if (a.keluar && bareng.indexOf(a.id) >= 0) a.keluar = null; });
    return { ok: true, teks: kl.nama + ' pulang ke rumah.' };
  }
  function konfrontasi(S, id, pilihan, ceraiFn) {
    var kl = (S.keluarga || []).filter(function (x) { return x.id === id; })[0];
    if (!kl || !kl.ketahuan) return 'Tidak ada yang perlu dibahas.';
    if (pilihan === 'cerai') { var r = ceraiFn(S, id, 'Pasangan selingkuh'); return r && r.ok ? { ok: true, teks: r.teks } : r; }
    kl.ketahuan = null; kl.tolak = 0; kl.bahagia = Math.min(70, Math.max(40, hubunganKl(kl)));
    return { ok: true, teks: 'Kamu memaafkan ' + kl.nama + '. Hubungan membaik pelan-pelan.' };
  }

  function hitungHariTanpaHbSah(S, p) {
    if (!S || !p) return 0;
    var refs = [];
    if (p.terakhirHbPemainHari != null) refs.push(p.terakhirHbPemainHari);
    if (Array.isArray(S.keluarga)) {
      var klM = S.keluarga.filter(function (k) { return k && (k.temanId === p.id || k.id === p.id); })[0];
      if (klM && klM.terakhirHbPemainHari != null) refs.push(klM.terakhirHbPemainHari);
    }
    if (p.riwayatHb && Array.isArray(p.riwayatHb.daftar)) {
      var dPem = p.riwayatHb.daftar.filter(function (d) { return d && d.id === 'pemain'; })[0];
      if (dPem && typeof dPem.terakhir === 'number') refs.push(dPem.terakhir);
    }
    var ref = refs.length ? Math.max.apply(null, refs) : (p.menikahHari != null ? p.menikahHari : (p.terakhirHbHari != null ? p.terakhirHbHari : (S.hari || 0)));
    return Math.max(0, (S.hari || 0) - ref);
  }
  function daftarOrangBaruPasangan(p) {
    if (!p || !p.riwayatHb || !Array.isArray(p.riwayatHb.daftar)) return [];
    return p.riwayatHb.daftar.filter(function (d) { return d && (d.selingkuh || /^sling_/.test(d.id || '')); });
  }
  function buatNamaOrangBaru(S, genderPasangan) {
    var gLawan = genderPasangan === 'cewek' ? 'cowok' : 'cewek';
    if (g.KK_NAMA && g.KK_NAMA.acak) {
      return g.KK_NAMA.acak(S, { gender: gLawan });
    }
    var depan = (genderPasangan === 'cewek') ? acak(NAMA_L) : acak(NAMA_P);
    var marga = acak(MARGA_POOL).trim();
    return rapiNama(depan + ' ' + marga, gLawan);
  }

  /* dipanggil tiap menit permainan; bertindak sekali per jam. Mengembalikan daftar kabar dan dapat mengisi S.popupSelingkuh */
  function jalan(S) {
    var jamNo = nomorJam(S); if (S.temanJam === jamNo) return [];
    S.temanJam = jamNo; var kabar = [];
    var h = Math.floor(S.menit / 60) % 24, dow = (KAL_dow(S) || 0), dirumah = S.diri && S.diri.posisi === 'kos';
    anakList(S).forEach(function (a) { if (a.keluar && jamNo >= a.keluar.sampai) a.keluar = null; });
    pasanganList(S).forEach(function (p) {
      if (p.keluar && jamNo >= p.keluar.sampai) { var ber = p.keluar.anak || []; anakList(S).forEach(function (a) { if (ber.indexOf(a.id) >= 0) a.keluar = null; }); p.keluar = null; }
      if (p.tamu && jamNo >= p.tamu.sampai) p.tamu = null;
      /* P665: Jika istri sedang ikut di mobil/travel/transit/hotel atau bersama pemain, DILARANG pergi kerja/nongkrong/selingkuh sendiri! */
      var ikutJalan = !!(g.KK_DIRI && g.KK_DIRI.apakahPasanganSedangIkut && g.KK_DIRI.apakahPasanganSedangIkut(S, p));
      var bersamaSkrg = !!(g.KK_DIRI && g.KK_DIRI.apakahPasanganBersamaPemain && g.KK_DIRI.apakahPasanganBersamaPemain(S, p));
      if (ikutJalan) { p.keluar = null; p.tamu = null; return; }
      if (p.phLuar || bersamaSkrg || p.keluar || p.tamu || p.sakit || p.lokasi === 'kedai') return;
      var bahagia = hubunganKl(p), tolak = p.tolak || 0;
      /* bekerja kalau diizinkan */
      if (p.kerja && dow >= 1 && dow <= 5 && h === 8) { p.keluar = { alasan: 'kerja', sampai: jamNo + 8, anak: [] }; return; }
      /* HB dengan orang baru: lebih sering jika lama tak HB dengan pasangan sah, dan makin rutin jika sudah menemukan 1–2 orang baru (dinamis, non-template) */
      var lamaTanpaHb = hitungHariTanpaHbSah(S, p);
      var hbBar = p.hb == null ? 55 : p.hb;
      var orangBaru = daftarOrangBaruPasangan(p);
      var jmlBaru = orangBaru.length;
      var ldrAktif = !!(p.ldr && p.ldr.aktif);
      var jedaMin = (jmlBaru >= 2 ? 14 : jmlBaru === 1 ? 20 : 30) + (hashStr((p.id || p.nama) + '_' + (S.hari || 0)) % (jmlBaru >= 2 ? 14 : jmlBaru === 1 ? 18 : 24));
      var jamSejak = jamNo - (p.terakhirSelingkuhJam == null ? -999 : p.terakhirSelingkuhJam);
      var bolehCoba = (lamaTanpaHb > 100);
      if (bolehCoba && jamSejak >= jedaMin && h >= 9 && h <= 23) {
        var peluang = 0.035 * Math.max(0, tolak - 2) + (bahagia < 40 ? (40 - bahagia) * 0.0025 : 0);
        if (lamaTanpaHb >= 7) peluang += Math.min(0.14, (lamaTanpaHb - 5) * 0.005);
        if (hbBar >= 70) peluang += (hbBar - 65) * 0.002;
        if (jmlBaru === 1) peluang += 0.07;
        else if (jmlBaru >= 2) peluang += 0.13;
        peluang = Math.min(0.42, peluang);
        if (Math.random() < peluang) {
          var lawan = null;
          if (jmlBaru >= 2) {
            if (jmlBaru < 3 && Math.random() < 0.12) lawan = buatNamaOrangBaru(S, p.gender);
            else lawan = acak(orangBaru).nama;
          } else if (jmlBaru === 1) {
            lawan = (Math.random() < 0.72) ? orangBaru[0].nama : buatNamaOrangBaru(S, p.gender);
          } else {
            lawan = buatNamaOrangBaru(S, p.gender);
          }
          var rumah = !dirumah && !ldrAktif && Math.random() < 0.42;
          var tempatLuar = acak(['hotel', 'apartemen', 'vila']);
          var durasi = 2 + Math.floor(Math.random() * 2);
          var info = { dengan: lawan, tempat: rumah ? 'rumah' : tempatLuar, hari: S.hari, jam: S.menit % 1440 };
          if (rumah) p.tamu = { sampai: jamNo + durasi, dengan: lawan };
          else p.keluar = { alasan: 'selingkuh', tempat: tempatLuar, sampai: jamNo + durasi, dengan: lawan, anak: [] };
          p.bahagia = Math.min(100, bahagia + (jmlBaru >= 1 ? 5 : 8));
          p.hb = 0;
          p.terakhirSelingkuhJam = jamNo;
          catatSelingkuhPasangan(S, p, lawan, p.gender === 'cewek' ? 'cowok' : 'cewek', S.hari);
          p.selingkuhDiam = p.selingkuhDiam || [];
          p.selingkuhDiam.push({ dengan: lawan, tempat: info.tempat, hari: S.hari });
          if (p.selingkuhDiam.length > 20) p.selingkuhDiam.shift();
          return;
        }
      }
      /* keluar biasa */
      if (bahagia < 40 && h >= 10 && h <= 21 && Math.random() < 0.12) { p.keluar = { alasan: 'jalan', sampai: jamNo + 2 + Math.floor(Math.random() * 2), anak: [] }; return; }
      if (bahagia >= 60 && ((h >= 13 && h <= 16) || (h >= 19 && h <= 21)) && Math.random() < 0.05) {
        var kotaP = (g.KK_DIRI && g.KK_DIRI.kotaKeluarga) ? g.KK_DIRI.kotaKeluarga(S, p) : (p.kabId || S.kota);
        var bawa = (!ldrAktif && Math.random() < 0.5) ? anakList(S).filter(function (a) {
          var kA = (g.KK_DIRI && g.KK_DIRI.kotaKeluarga) ? g.KK_DIRI.kotaKeluarga(S, a) : (a.kabId || S.kota);
          return !a.sakit && a.lokasi !== 'kedai' && !a.keluar && kA === kotaP;
        }).map(function (a) { return a.id; }) : [];
        p.keluar = { alasan: 'nongkrong', sampai: jamNo + 2 + Math.floor(Math.random() * 2), anak: bawa };
        anakList(S).forEach(function (a) { if (bawa.indexOf(a.id) >= 0) a.keluar = { alasan: 'ikut', sampai: p.keluar.sampai }; });
      }
    });
    return kabar;
  }
  function KAL_dow(S) { try { return g.KK_KAL.tgl(S.hari).dow; } catch (e) { return 0; } }
  function alasanTeks(kl) {
    if (!kl) return '';
    if (kl.sedangSyutingSampai) return 'sedang syuting studio (2 jam)';
    if (kl.phLuar) return 'sedang kontrak di ' + kl.phLuar.phNama + ' (' + kl.phLuar.negaraNama + ')';
    if (!kl.keluar) return '';
    var a = kl.keluar.alasan;
    return a === 'kerja' ? 'sedang bekerja' : a === 'nongkrong' ? 'sedang nongkrong dengan temannya' : a === 'jalan' ? 'sedang jalan-jalan' : 'belum pulang';
  }
  /* saat pemain tiba di rumah: pasangan yang ada tamu akan memergoki */
  function cekPulang(S) {
    var kabar = [];
    pasanganList(S).forEach(function (p) {
      if (p.tamu && nomorJam(S) < p.tamu.sampai) {
        p.ketahuan = { dengan: p.tamu.dengan, tempat: 'rumah', hari: S.hari, jam: S.menit % 1440 }; p.tamu = null;
        S.diri.rasaBersalah = S.diri.rasaBersalah || 0;
        kabar.push('😳 Kamu pulang dan memergoki ' + p.nama + ' bersama ' + p.ketahuan.dengan + ' di rumah.');
      } else if (sedangKeluar(p, S)) kabar.push(p.nama + ' ' + alasanTeks(p) + '.');
    });
    return kabar;
  }

  /* P266: Hitung jarak, moda transportasi (darat/pesawat/kapal), durasi persiapan & jadwal kapal mingguan */
  function infoKotaWilayah(kotaId) {
    var rK = g.KK_RUTE && g.KK_RUTE.kota && g.KK_RUTE.kota[kotaId];
    var wK = g.KK_WILAYAH && g.KK_WILAYAH.kabInfo ? g.KK_WILAYAH.kabInfo(kotaId) : null;
    var nK = (g.KK_NYATA && g.KK_NYATA.kota ? g.KK_NYATA.kota.filter(function (c) { return c.id === kotaId; })[0] : null);
    return {
      id: kotaId,
      nama: (wK && wK.nama) || (rK && rK.nama) || (nK && nK.nama) || kotaId,
      prov: (wK && wK.prov) || (rK && rK.prov) || (nK && nK.provinsi) || '',
      pulau: (rK && rK.pulau) || (nK && nK.pulau) || 'Indonesia',
      lat: wK && wK.kec && wK.kec[0] ? wK.kec[0].lat : null,
      lon: wK && wK.kec && wK.kec[0] ? wK.kec[0].lon : null,
      kosBln: (nK && nK.kos) || 650000
    };
  }
  function jarakKm(a, b) {
    if (g.KK_RUTE && g.KK_RUTE.jalur) {
      var j = g.KK_RUTE.jalur(a.id, b.id);
      if (j && j.km > 0) return j.km;
    }
    if (a.lat != null && b.lat != null) {
      var R = 6371, dLat = (b.lat - a.lat) * Math.PI / 180, dLon = (b.lon - a.lon) * Math.PI / 180;
      var s = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a.lat * Math.PI / 180) * Math.cos(b.lat * Math.PI / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
      return Math.round(R * 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s)) * 1.25);
    }
    return a.pulau === b.pulau ? 320 : 950;
  }
  function kotaPemainAktif(S) {
    if (g.KK_DIRI && g.KK_DIRI.kabDi) {
      var kAct = g.KK_DIRI.kabDi(S);
      if (kAct) return kAct;
    }
    return (S && S.rumah && S.rumah.wilayah && S.rumah.wilayah.kabId) ||
      (S && S.kota) ||
      (S && S.ojek && S.ojek.lokasi && S.ojek.lokasi.kabId) ||
      (S && S.diri && S.diri.kota) ||
      'pontianak';
  }
  /* Rumah tetap pemain (domisili). Dipakai sebagai kota asal teman bila datanya tidak punya kabId. */
  function domisiliPemain(S) {
    return (S && S.rumah && S.rumah.wilayah && S.rumah.wilayah.kabId) || (S && S.kota) || 'pontianak';
  }
  /* Kota tempat teman/pasangan BERADA. Dulu: kabId kosong dianggap "sama dengan kota pemain" (jadi datang
     dari pulau mana pun) dan teman serumah selalu dianggap di sini. Sekarang selalu memakai kota nyata. */
  function kotaAsalTeman(S, x) {
    if (!x) return domisiliPemain(S);
    var kl = (S && Array.isArray(S.keluarga)) ? S.keluarga.filter(function (k) { return k && (k.temanId === x.id || (k.nama && x.nama && k.nama.toLowerCase() === x.nama.toLowerCase() && k.gender === x.gender)); })[0] : null;
    if (kl && g.KK_DIRI && g.KK_DIRI.kotaKeluarga) return g.KK_DIRI.kotaKeluarga(S, kl);
    return x.kabId || domisiliPemain(S);
  }
  function sedangDiLuarNegeri(S) {
    return (S && S.kunjunganIstriLn && S.kunjunganIstriLn.negaraNama) ? S.kunjunganIstriLn : null;
  }
  function temanDiNegaraLuar(S, x) {
    var kj = sedangDiLuarNegeri(S);
    if (!kj || !x) return false;
    var neg = String(kj.negaraNama || '').toLowerCase();
    var negAlt = neg === 'singapura' ? 'singapore' : neg === 'amerika serikat' ? 'america' : neg === 'inggris' ? 'uk' : neg === 'jepang' ? 'japan' : neg;
    var krj = String(x.kerja || '').toLowerCase();
    return !!(x.adalahPornstar && (krj.indexOf(neg) >= 0 || (negAlt && krj.indexOf(negAlt) >= 0) || (x.kabId && x.kabId === kj.negaraId)));
  }
  function adalahKontakKotaKhusus(x) {
    return !!(x && (x.isBO || x.peran === 'bo' || x.boKota));
  }
  function daftarBoKota(S, kotaIdOpt, hotelTier) {
    var kId = kotaIdOpt || kotaPemainAktif(S) || 'pontianak';
    var kInf = infoKotaWilayah(kId);
    var kNama = (kInf && kInf.nama) || kId;
    var gPem = (S && S.profil && S.profil.gender) || 'cowok';
    var gLaw = gPem === 'cowok' ? 'cewek' : 'cowok';
    var tier = Math.max(1, Math.min(5, Number(hotelTier) || 3));
    var out = [], seenNama = {};
    function buatTampilanKota(seedStr, gdr) {
      var h = hashStr(seedStr);
      var klt = KULIT_OPSI[h % KULIT_OPSI.length];
      var rmb = gdr === 'cewek' ? RAMBUT_CWK[(h >> 3) % (RAMBUT_CWK.length - 1)] : RAMBUT_LKI[(h >> 3) % RAMBUT_LKI.length];
      var wrm = WARNA_RAMBUT_OPSI[(h >> 5) % WARNA_RAMBUT_OPSI.length];
      var mt = MATA_OPSI[(h >> 7) % MATA_OPSI.length];
      var ml = MULUT_OPSI[(h >> 9) % MULUT_OPSI.length];
      return { kulit: klt, rambut: rmb, warnaRambut: wrm, mata: mt, mulut: ml };
    }
    siap(S).forEach(function (t) {
      if (!t || !adalahKontakKotaKhusus(t)) return;
      var kT = t.boKota || t.kabId || domisiliPemain(S);
      if (kT !== kId) return;
      var kNm = String(t.nama || '').toLowerCase();
      if (kNm) seenNama[kNm] = 1;
      out.push({
        id: t.id, npcId: t.npcId || t.id, nama: t.nama, gender: t.gender || gLaw,
        usia: usiaTeman(S, t), kabId: kId, boKota: kId, boKotaNama: kNama,
        tarifShort: t.tarifShort || (300000 + tier * 100000),
        pesona: Math.min(98, 72 + tier * 4),
        hbSkill: Math.max(60, t.hbSkill || 70),
        pernahHb: t.pernahHb || 1,
        sudahDiKontak: true,
        ket: 'Kontak BO · ' + kNama + ' · Pernah HB (' + (t.pernahHb || 1) + '×)',
        tampilan: t.tampilan || buatTampilanKota(kId + '_' + t.nama, t.gender || gLaw)
      });
    });
    var seedBase = hashStr(kId) + Math.floor(((S && S.hari) || 0) / 2) * 13;
    var nmPool = gLaw === 'cewek' ? NAMA_P : NAMA_L;
    var negKota = (g.KK_LN && g.KK_LN.negaraKab) ? g.KK_LN.negaraKab(kId) : 'id';
    var tries = 0;
    while (out.length < 6 && tries < 36) {
      var nmCal = '';
      if (negKota && negKota !== 'id' && g.KK_NAMA && g.KK_NAMA.acak) {
        nmCal = g.KK_NAMA.acak(S, { kotaId: kId, negara: negKota, gender: gLaw, hindari: Object.keys(seenNama) });
      } else {
        var idx = (seedBase + tries * 7) % nmPool.length;
        var mIdx = (seedBase + tries * 11) % MARGA_POOL.length;
        nmCal = rapiNama(nmPool[idx] + ' ' + MARGA_POOL[mIdx].trim(), gLaw);
      }
      tries++;
      if (!nmCal || seenNama[nmCal.toLowerCase()]) continue;
      seenNama[nmCal.toLowerCase()] = 1;
      var hs = hashStr(kId + '_' + nmCal);
      var usiaCal = 19 + (hs % 9);
      var baseT = 300000 + ((hs % 5) * 50000) + ((tier - 1) * 75000);
      baseT = Math.round(baseT / 50000) * 50000;
      out.push({
        id: 'bo_' + kId + '_' + hs,
        npcId: null,
        nama: nmCal,
        gender: gLaw,
        usia: usiaCal,
        kabId: kId,
        boKota: kId,
        boKotaNama: kNama,
        tarifShort: baseT,
        pesona: 70 + (hs % 24),
        hbSkill: 58 + (hs % 32),
        pernahHb: 0,
        sudahDiKontak: false,
        ket: 'BO Lokal ' + kNama + ' · ' + usiaCal + ' thn · Pesona ' + (70 + (hs % 24)) + '/100',
        tampilan: buatTampilanKota(kId + '_' + nmCal, gLaw)
      });
    }
    return out;
  }
  function simpanKontakBo(S, profil, kotaId, kotaNama, tarifShort) {
    if (!S || !profil || !profil.nama) return null;
    S.teman = S.teman || [];
    var kId = kotaId || kotaPemainAktif(S) || 'pontianak';
    var kInf = infoKotaWilayah(kId);
    var kNm = kotaNama || (kInf && kInf.nama) || kId;
    var pNmL = String(profil.nama || '').toLowerCase();
    var ex = S.teman.filter(function (t) {
      if (!t) return false;
      if (profil.id && t.id === profil.id) return true;
      if (profil.npcId && (t.npcId === profil.npcId || t.id === profil.npcId)) return true;
      return String(t.nama || '').toLowerCase() === pNmL && ((t.boKota || t.kabId || kId) === kId || t.isBO);
    })[0];
    var thnSkrg = (g.KK_KAL && g.KK_KAL.tgl) ? g.KK_KAL.tgl(S.hari || 0).y : 2020;
    var usia = profil.usia || 23;
    var gLaw = profil.gender || (((S.profil && S.profil.gender) === 'cowok') ? 'cewek' : 'cowok');
    if (!ex) {
      ex = {
        id: (profil.id && String(profil.id).indexOf('mc_') !== 0) ? profil.id : ('bo_' + kId + '_' + hashStr(profil.nama + kId)),
        npcId: profil.npcId || null,
        nama: profil.nama,
        gender: gLaw,
        tglLahir: (thnSkrg - usia) + '-06-15',
        peran: 'bo',
        isBO: true,
        kerja: 'Kenalan BO · ' + kNm,
        kabId: kId,
        boKota: kId,
        boKotaNama: kNm,
        tarifShort: tarifShort || profil.tarifShort || 400000,
        hubungan: Math.max(52, profil.hubungan || 58),
        perasaan: Math.max(45, profil.perasaan || 50),
        hb: 0,
        hbSkill: Math.max(60, profil.hbSkill || 68),
        pernahHb: 1,
        terakhirHbHari: S.hari || 0,
        tampilan: profil.tampilan ? JSON.parse(JSON.stringify(profil.tampilan)) : null,
        dariMeet: false,
        _wajahEditUser: true
      };
      S.teman.unshift(ex);
    } else {
      ex.isBO = true;
      if (ex.peran !== 'pacar') ex.peran = 'bo';
      ex.kabId = kId;
      ex.boKota = kId;
      ex.boKotaNama = kNm;
      ex.kerja = 'Kenalan BO · ' + kNm;
      ex.tarifShort = tarifShort || ex.tarifShort || profil.tarifShort || 400000;
      ex.hubungan = Math.min(100, Math.max(52, (ex.hubungan || 50) + 6));
      ex.perasaan = Math.min(100, Math.max(45, (ex.perasaan || 45) + 5));
      ex.hb = 0;
      ex.hbSkill = Math.min(100, Math.max(60, (ex.hbSkill || 65) + 2));
      ex.pernahHb = (ex.pernahHb || 0) + 1;
      ex.terakhirHbHari = S.hari || 0;
      if (!ex.tampilan && profil.tampilan) ex.tampilan = JSON.parse(JSON.stringify(profil.tampilan));
    }
    return ex;
  }
  function infoJarakTeman(S, x) {
    var kj = sedangDiLuarNegeri(S);
    if (kj && x) {
      var lokLn = (kj.kota ? kj.kota + ', ' : '') + kj.negaraNama;
      if (temanDiNegaraLuar(S, x)) {
        return { samaKota: true, luarNegeri: true, kotaPem: kj.negaraId || 'ln', namaPem: lokLn, kotaNpc: kj.negaraId || 'ln', namaNpc: lokLn, opsi: [] };
      }
      var kotaNpcLn = kotaAsalTeman(S, x);
      return {
        samaKota: false, luarNegeriBlok: true, bedaPulau: true, bedaProv: true, km: 2800,
        kotaPem: kj.negaraId || 'ln', namaPem: lokLn,
        kotaNpc: kotaNpcLn, namaNpc: infoKotaWilayah(kotaNpcLn).nama, opsi: []
      };
    }
    var kotaPem = kotaPemainAktif(S);
    var kotaNpc = kotaAsalTeman(S, x);
    if (!x || kotaPem === kotaNpc) {
      return { samaKota: true, kotaPem: kotaPem, kotaNpc: kotaNpc, opsi: [] };
    }
    var iPem = infoKotaWilayah(kotaPem), iNpc = infoKotaWilayah(kotaNpc);
    if (adalahKontakKotaKhusus(x)) {
      return {
        samaKota: false, khususKotaBo: true, bedaPulau: iPem.pulau !== iNpc.pulau, bedaProv: true, km: jarakKm(iNpc, iPem),
        kotaPem: kotaPem, namaPem: iPem.nama, kotaNpc: kotaNpc, namaNpc: x.boKotaNama || iNpc.nama, opsi: []
      };
    }
    var bedaPulau = iPem.pulau !== iNpc.pulau;
    var bedaProv = !!(iPem.prov && iNpc.prov && iPem.prov !== iNpc.prov);
    var km = jarakKm(iNpc, iPem);
    var opsi = [];
    if (!bedaPulau) {
      var biayaDarat = Math.round(Math.max(75000, km * 850) / 25000) * 25000;
      opsi.push({
        moda: 'darat', label: '🚌 Travel / Darat', durasiHari: km > 320 ? 2 : 1,
        biaya: biayaDarat, tersedia: true,
        ket: 'Persiapan & perjalanan darat ' + (km > 320 ? '2' : '1') + ' hari (~' + km + ' km)'
      });
      if (km >= 240 || bedaProv) {
        var biayaPsw = Math.round(Math.max(650000, 480000 + km * 1100) / 50000) * 50000;
        opsi.push({
          moda: 'pesawat', label: '✈️ Pesawat', durasiHari: 1,
          biaya: biayaPsw, tersedia: true,
          ket: 'Persiapan & penerbangan 1 hari'
        });
      }
    } else {
      var biayaPswL = Math.round(Math.max(950000, 650000 + km * 1200) / 50000) * 50000;
      opsi.push({
        moda: 'pesawat', label: '✈️ Pesawat', durasiHari: 1,
        biaya: biayaPswL, tersedia: true,
        ket: 'Beda pulau (' + iNpc.pulau + ' → ' + iPem.pulau + '), 1 hari persiapan & terbang'
      });
      var mingguKe = Math.floor((S.hari || 0) / 7);
      var kapalAda = ((mingguKe + hashStr(kotaNpc + kotaPem)) % 4) !== 0;
      var biayaKapal = Math.round(Math.max(250000, 180000 + km * 350) / 25000) * 25000;
      opsi.push({
        moda: 'kapal', label: '🚢 Kapal Laut', durasiHari: 3,
        biaya: biayaKapal, tersedia: kapalAda,
        ket: kapalAda ? 'Jadwal kapal minggu ini TERSEDIA (persiapan & berlayar 3 hari)' : 'Minggu ini TIDAK ADA jadwal kapal berangkat (tunggu minggu depan atau pilih Pesawat)'
      });
    }
    return {
      samaKota: false, bedaPulau: bedaPulau, bedaProv: bedaProv, km: km,
      kotaPem: kotaPem, namaPem: iPem.nama, kotaNpc: kotaNpc, namaNpc: iNpc.nama,
      kosBln: iNpc.kosBln, opsi: opsi
    };
  }

  /* undang teman/sahabat/pacar/mantan ke rumah:
     - jika satu kota: langsung datang
     - jika beda kota/provinsi/pulau: ada biaya & waktu tunggu 1-3 hari persiapan + perjalanan */
  function undangKeRumah(S, id, opsi) {
    var x = cari(S, id); if (!x) return 'Kontak tidak ditemukan.';
    /* P294: Di kamar mess pribadi tetap bisa mengundang teman atau siapapun! */
    if (S.diri && S.diri.posisi !== 'kos') return 'Pulang dulu ke rumah/kos/mess sebelum mengundang tamu.';
    var kjUnd = sedangDiLuarNegeri(S);
    if (kjUnd && !temanDiNegaraLuar(S, x)) {
      return '✈️ Kamu sedang di ' + (kjUnd.kota ? kjUnd.kota + ', ' : '') + kjUnd.negaraNama + ' mengunjungi ' + (kjUnd.pasNama || 'istri') + '. Teman dari Indonesia tidak bisa diundang berkunjung ke luar negeri!';
    }
    /* P256 (Poin 3): Jika sudah tinggal serumah (Living Together / pasangan), JANGAN buat tamu duplikat! */
    var sudahSerumah = !!x.livingTogether || (S.keluarga || []).some(function (kl) {
      return kl && (kl.temanId === x.id || (kl.nama && x.nama && kl.nama.toLowerCase() === x.nama.toLowerCase() && kl.gender === x.gender));
    });
    if (sudahSerumah && infoJarakTeman(S, x).samaKota) {
      if (S.tamuRumah && S.tamuRumah.id === x.id) S.tamuRumah = null;
      return { ok: true, sudahSerumah: true, teks: '🏠 ' + x.nama + ' sudah tinggal serumah denganmu! Langsung tap karakternya di kamar untuk ngobrol, ciuman, atau HB.' };
    }
    if (S.tamuRumah && S.tamuRumah.id === x.id && S.tamuRumah.hari === S.hari) return x.nama + ' sudah sedang bertamu di rumahmu.';
    if (x.perjalananTemu && S.hari < x.perjalananTemu.tibaHari) {
      var sisaH = x.perjalananTemu.tibaHari - S.hari;
      return '⏳ ' + x.nama + ' sedang bersiap & dalam perjalanan dari ' + x.perjalananTemu.dariNama + ' (' + x.perjalananTemu.modaLabel + '). Tiba dalam ' + sisaH + ' hari lagi.';
    }
    var gPem = (S.profil && S.profil.gender) || 'cowok';
    var hbPenuh = (x.hb || 0) >= 100 && usiaTeman(S, x) >= 18 && x.gender !== gPem;
    if (!hbPenuh && (x.hubungan || 0) < 30) {
      return x.nama + ' menolak undanganmu ("Maaf, kita belum terlalu dekat..."). Butuh hubungan minimal 30% (atau Bar HB 100%).';
    }
    var jrk = infoJarakTeman(S, x);
    if (!jrk.samaKota && jrk.khususKotaBo) {
      return '📍 ' + x.nama + ' (Kontak BO) khusus berdomisili di ' + jrk.namaNpc + ' dan tidak bisa diundang ke luar kota. Temui dia saat kamu berada di ' + jrk.namaNpc + '!';
    }
    if (!jrk.samaKota) {
      var pilModa = (opsi && opsi.moda) || (jrk.opsi[0] && jrk.opsi[0].moda);
      var modObj = jrk.opsi.filter(function (o) { return o.moda === pilModa; })[0] || jrk.opsi[0];
      if (!modObj || !modObj.tersedia) {
        return '🚢 Jadwal kapal dari ' + jrk.namaNpc + ' ke ' + jrk.namaPem + ' minggu ini tidak ada yang berangkat. Tunggu minggu depan atau pilih Pesawat!';
      }
      var penanggung = (opsi && opsi.penanggung) || 'npc';
      if (penanggung === 'pemain') {
        var byr = g.KK_UANG && g.KK_UANG.bayarPilihan ? g.KK_UANG.bayarPilihan(S, modObj.biaya, 'Ongkos ' + x.nama + ' (' + modObj.label + ')', S._metodeBayar || 'bank') : false;
        if (byr !== true && !S._metodeBayar && g.KK_UANG && g.KK_UANG.bayarPilihan) byr = g.KK_UANG.bayarPilihan(S, modObj.biaya, 'Ongkos ' + x.nama + ' (' + modObj.label + ')', 'dompet');
        if (byr !== true) return byr || ('Saldo tidak cukup untuk menanggung ongkos ' + rp(modObj.biaya) + '.');
        x.hubungan = Math.min(100, (x.hubungan || 0) + 5);
        if (x.gender !== gPem) x.perasaan = Math.min(100, (x.perasaan || 0) + 4);
      } else {
        if ((x.uang || 0) < modObj.biaya) {
          return '😅 ' + x.nama + ': "Uangku lagi kurang buat tiket ' + modObj.label + ' (' + rp(modObj.biaya) + ', saldoku cuma ' + rp(x.uang || 0) + '). Kamu mau bayarin dulu?"';
        }
        x.uang -= modObj.biaya;
      }
      x.perjalananTemu = {
        moda: modObj.moda, modaLabel: modObj.label, penanggung: penanggung, biaya: modObj.biaya,
        dariKota: jrk.kotaNpc, dariNama: jrk.namaNpc, keKota: jrk.kotaPem, keNama: jrk.namaPem,
        mulaiHari: S.hari, tibaHari: S.hari + modObj.durasiHari
      };
      return {
        ok: true,
        teks: '🧳 ' + x.nama + ' setuju datang dari ' + jrk.namaNpc + ' ke ' + jrk.namaPem + ' naik ' + modObj.label + ' (' + (penanggung === 'pemain' ? 'kamu yang bayari ' : 'pakai uang sendiri ') + rp(modObj.biaya) + '). Persiapan & perjalanan ' + modObj.durasiHari + ' hari!'
      };
    }
    S.tamuRumah = {
      id: x.id, npcId: x.npcId || null, nama: x.nama, gender: x.gender, peran: x.peran,
      usia: usiaTeman(S, x),
      hari: S.hari, sampaiJam: (S.menit % 1440) + 180, sampaiTotal: (S.hari || 1) * 1440 + (S.menit % 1440) + 180, tampilan: x.tampilan || null
    };
    x.hubungan = Math.min(100, (x.hubungan || 0) + 4);
    return { ok: true, teks: hbPenuh && (x.hubungan || 0) < 30
      ? '🔥 Bar HB ' + x.nama + ' sedang 100% — langsung menerima undangan dan datang ke rumahmu! Tap dia di kamar untuk berinteraksi.'
      : '🏠 ' + x.nama + ' datang bertamu ke rumahmu! Tap karakternya di dalam kamar untuk ngobrol atau berinteraksi.' };
  }
  /* P266: Toggle membiayai kos bulanan teman/pasangan yang tinggal terpisah */
  function toggleBiayaiKos(S, id) {
    var x = cari(S, id);
    if (!x) return 'Kontak tidak ditemukan.';
    if (x.livingTogether) return x.nama + ' sudah tinggal serumah denganmu!';
    if (x.menikah || x.menikahDenganId) return x.nama + ' sudah menikah dengan orang lain.';
    if (x.biayaiKos && x.biayaiKos.aktif) {
      x.biayaiKos.aktif = false;
      return { ok: true, teks: '🏢 Kamu berhenti membiayai kos bulanan ' + x.nama + '.' };
    }
    if ((x.hubungan || 0) < 40 && x.peran !== 'pacar') return 'Hubungan minimal 40% atau berstatus Pacar untuk membiayai kosnya.';
    var infoK = infoKotaWilayah(kotaAsalTeman(S, x));
    var biayaBln = Math.round((infoK.kosBln || 650000) / 25000) * 25000;
    var byr = g.KK_UANG && g.KK_UANG.bayarPilihan ? g.KK_UANG.bayarPilihan(S, biayaBln, 'Bayar Kos ' + x.nama, S._metodeBayar || 'bank') : false;
    if (byr !== true && !S._metodeBayar && g.KK_UANG && g.KK_UANG.bayarPilihan) byr = g.KK_UANG.bayarPilihan(S, biayaBln, 'Bayar Kos ' + x.nama, 'dompet');
    if (byr !== true) return byr || ('Saldo tidak cukup untuk membayar kos ' + rp(biayaBln) + '.');
    x.biayaiKos = { aktif: true, biayaBln: biayaBln, kota: infoK.nama, mulaiHari: S.hari };
    x.hubungan = Math.min(100, (x.hubungan || 0) + 6);
    if (x.gender !== ((S.profil && S.profil.gender) || 'cowok')) x.perasaan = Math.min(100, (x.perasaan || 0) + 6);
    x.uang = (x.uang || 0) + Math.round(biayaBln * 0.35);
    return { ok: true, teks: '🏢 Kamu mulai membiayai kos ' + x.nama + ' di ' + infoK.nama + ' (' + rp(biayaBln) + '/bln). Dia sangat berterima kasih!' };
  }
  function pulangkanTamu(S) {
    if (!S.tamuRumah) return 'Tidak ada tamu di rumah.';
    var nm = S.tamuRumah.nama;
    S.tamuRumah = null;
    return { ok: true, teks: nm + ' pamit pulang ke rumahnya.' };
  }

  /* P256 (Poin 7): Tanpa duplikasi hitungan pernahHb — terapkanPascaHbTeman hanya mengevaluasi sikap pasca-HB (hitungan sudah ditangani 1× di catatSesiHbPartner) */
  function terapkanPascaHbTeman(S, x) {
    if (!x) return null;
    if (!x.sikapPascaHb) {
      var cenderungGratis = (x.sifat === 'santai_hb' || x.sifat === 'tawar_jasa' || (x.peran !== 'pacar' && (x.perasaan || 0) < 55 && Math.random() < 0.42));
      x.sikapPascaHb = cenderungGratis ? 'mau_gratis' : 'perhatian';
    }
    return x.sikapPascaHb;
  }

  function adalahUltahPemain(S) {
    if (!S) return false;
    if (S.ultahPemainHariIni === S.hari) return true;
    if (S.profil && S.profil.tglLahir && g.KK_KAL && g.KK_KAL.tgl) {
      var tl = String(S.profil.tglLahir).split('-'), tb = g.KK_KAL.tgl(S.hari);
      if (tl.length === 3 && +tl[1] === tb.m && +tl[2] === tb.d) return true;
    }
    return false;
  }

  /* P247 (Poin 2): Cewek yang pernah HB dgn pemain & hubungan >= 80% punya peluang ~13%/bulan
     meminta uang jajan (maks Rp300rb), dinamis: hanya yang sifat sukaMintaJajan=true yang pernah meminta */
  function pernahHbDenganPemain(x) {
    if (!x) return false;
    if ((x.pernahHb || 0) > 0) return true;
    var d = x.riwayatHb && x.riwayatHb.daftar;
    return !!(d && d.some(function (r) { return r.id === 'pemain' && (r.jml || 0) > 0; }));
  }
  function cekMintaJajan(S, paksa) {
    if (!S || S.hadiahMasuk) return null;
    if (!paksa && S._cekMintaJajanHari === S.hari) return null;
    S._cekMintaJajanHari = S.hari;
    var tb = g.KK_KAL && g.KK_KAL.tgl ? g.KK_KAL.tgl(S.hari || 0) : { y: 2020, m: 1, d: 1 };
    var blnKey = tb.y + '-' + tb.m;
    var kand = [];
    (S.teman || []).forEach(function (t) {
      if (t.gender !== 'cewek') return;
      if (typeof t.sukaMintaJajan !== 'boolean') t.sukaMintaJajan = (hashStr(t.id || t.nama) % 100) < 55;
      if (!t.sukaMintaJajan) return;
      if (!pernahHbDenganPemain(t)) return;
      if ((t.hubungan || 0) < 80) return;
      if (!paksa && t.mintaJajanBln === blnKey) return;
      kand.push({ src: 'teman', ref: t, id: t.id, nama: t.nama, gender: 'cewek', usia: usiaTeman(S, t), tampilan: t.tampilan, peran: t.peran === 'pacar' ? 'Pacar' : 'Pasangan Dekat' });
    });
    (S.keluarga || []).forEach(function (kl) {
      if ((kl.peran !== 'istri' && kl.peran !== 'pasangan') || kl.gender === 'cowok') return;
      if (typeof kl.sukaMintaJajan !== 'boolean') kl.sukaMintaJajan = (hashStr(kl.id || kl.nama) % 100) < 55;
      if (!kl.sukaMintaJajan) return;
      if ((kl.bahagia || 0) < 80) return;
      if (!paksa && kl.mintaJajanBln === blnKey) return;
      kand.push({ src: 'keluarga', ref: kl, id: kl.id, nama: kl.nama, gender: 'cewek', usia: usiaTeman(S, kl), tampilan: kl.tampilan, peran: 'Istri' });
    });
    if (!kand.length) return null;
    /* 13% per bulan (30 hari) -> peluang harian = 1 - (1 - 0.13)^(1/30) ≈ 0.004631 */
    var pHarian = 1 - Math.pow(1 - 0.13, 1 / 30);
    var terpilih = null;
    for (var i = 0; i < kand.length; i++) {
      if (paksa || Math.random() < pHarian) { terpilih = kand[i]; break; }
    }
    if (!terpilih) return null;
    terpilih.ref.mintaJajanBln = blnKey;
    var opsiNom = [50000, 75000, 100000, 125000, 150000, 175000, 200000, 250000, 300000];
    var nom = opsiNom[Math.floor(Math.random() * opsiNom.length)];
    var ucapan = [
      '"Sayang, boleh minta uang jajan ' + rp(nom) + ' buat beli skincare & jajan sore? 🥰"',
      '"Kak, lagi pengen jajan kopi & cemilan nih, boleh minta ' + rp(nom) + ' gak? 😊"',
      '"Hai, lagi butuh tambahan jajan ' + rp(nom) + ' nih, boleh bantu sedikit ya? 💕"'
    ];
    S.hadiahMasuk = {
      id: 'mjn_' + (S.hari || 0) + '_' + terpilih.id,
      dariId: terpilih.id, dariSrc: terpilih.src, dariNama: terpilih.nama,
      gender: 'cewek', usia: terpilih.usia, tampilan: terpilih.tampilan, peran: terpilih.peran,
      jenis: 'minta_jajan', nilai: nom,
      judul: '💸 ' + terpilih.nama + ' Minta Uang Jajan',
      pesan: ucapan[Math.floor(Math.random() * ucapan.length)]
    };
    return S.hadiahMasuk;
  }

  function cekHadiahDariDekat(S, paksa) {
    if (!S) return null;
    if (S.hadiahMasuk) return S.hadiahMasuk;
    /* P247 (Poin 2): cek permintaan uang jajan bulanan (~13%/bulan) dari pasangan cewek yang pernah HB & hubungan >= 80% */
    if (!paksa) {
      var mjn = cekMintaJajan(S, false);
      if (mjn) return mjn;
    }
    /* P239: tidak ada orang yang tiba-tiba memberi uang/hadiah kecuali pada hari ulang tahun pemain */
    if (!paksa && !adalahUltahPemain(S)) return null;
    var jamSlot = (S.hari || 0) * 24 + Math.floor(((S.menit || 480) % 1440) / 60);
    if (!paksa && S._hadiahHariTerakhir === S.hari) return null;

    var kandidat = [];
    (S.keluarga || []).forEach(function (kl) {
      if ((kl.peran === 'istri' || kl.peran === 'suami' || kl.peran === 'pasangan') && (kl.bahagia || 70) >= 65) {
        kandidat.push({ id: kl.id, nama: kl.nama, gender: kl.gender, usia: usiaTeman(S, kl), tampilan: kl.tampilan, peran: 'Pasangan', sikap: 'perhatian' });
      }
    });
    (S.teman || []).forEach(function (t) {
      var dekat = t.peran === 'pacar' || (t.hubungan || 0) >= 65;
      if (dekat) {
        kandidat.push({ id: t.id, nama: t.nama, gender: t.gender, usia: usiaTeman(S, t), tampilan: t.tampilan, peran: t.peran === 'pacar' ? 'Pacar' : 'Sahabat', sikap: t.sikapPascaHb || 'perhatian' });
      }
    });
    if (!kandidat.length) return null;
    var pengirim = kandidat[Math.floor(Math.random() * kandidat.length)];

    var pilihan = [
      { jenis: 'uang', nilai: [100000, 150000, 250000][Math.floor(Math.random() * 3)], judul: '🎂 Kado Ulang Tahun', pesan: '"Selamat ulang tahun! Semoga panjang umur, sehat selalu, dan rezekinya makin lancar ya! 🎉"' },
      { jenis: 'traktir', nilai: 45000, judul: '🎂 Traktir Makan Ulang Tahun', pesan: '"Selamat ulang tahun! Aku kirimin makanan spesial buat merayakan hari lahirmu hari ini! 🥳"' },
      { jenis: 'kopi', nilai: 25000, judul: '🎂 Kue & Kopi Ulang Tahun', pesan: '"Happy Birthday! Ini ada sedikit kue & kopi biar harimu makin manis! 🎂"' }
    ];
    var h = pilihan[Math.floor(Math.random() * pilihan.length)];
    S.hadiahMasuk = {
      id: 'hdm_' + jamSlot,
      dariId: pengirim.id, dariNama: pengirim.nama, gender: pengirim.gender, usia: pengirim.usia,
      tampilan: pengirim.tampilan, peran: pengirim.peran,
      jenis: h.jenis, nilai: h.nilai, judul: h.judul, pesan: h.pesan
    };
    S._hadiahHariTerakhir = S.hari;
    return S.hadiahMasuk;
  }

  function terimaHadiahMasuk(S, terima) {
    var h = S && S.hadiahMasuk;
    if (!h) return 'Tidak ada kiriman hadiah.';
    if (h.jenis === 'minta_jajan') {
      var refJ = h.dariSrc === 'keluarga'
        ? (S.keluarga || []).filter(function (k) { return k.id === h.dariId; })[0]
        : cari(S, h.dariId);
      if (!terima) {
        S.hadiahMasuk = null;
        if (refJ) {
          if (h.dariSrc === 'keluarga') refJ.bahagia = Math.max(0, (refJ.bahagia || 80) - 3);
          else { refJ.hubungan = Math.max(0, (refJ.hubungan || 80) - 3); refJ.perasaan = Math.max(0, (refJ.perasaan || 70) - 2); }
        }
        return { ok: true, teks: 'Kamu menolak permintaan uang jajan ' + rp(h.nilai) + ' dari ' + h.dariNama + '.' };
      }
      var bayarJ = g.KK_UANG && g.KK_UANG.bayarPilihan
        ? g.KK_UANG.bayarPilihan(S, h.nilai, 'Uang jajan ' + h.dariNama, S._metodeBayar || 'bank')
        : true;
      if (bayarJ !== true && g.KK_UANG && g.KK_UANG.bayarPilihan) {
        bayarJ = g.KK_UANG.bayarPilihan(S, h.nilai, 'Uang jajan ' + h.dariNama, 'dompet');
      }
      if (bayarJ !== true) return 'Saldo bank & dompet tidak cukup untuk kasih uang jajan ' + rp(h.nilai) + '.';
      S.hadiahMasuk = null;
      if (S.hariIni) S.hariIni.pribadi = (S.hariIni.pribadi || 0) + h.nilai;
      if (refJ) {
        refJ.uang = (refJ.uang || 0) + h.nilai;
        if (h.dariSrc === 'keluarga') refJ.bahagia = Math.min(100, (refJ.bahagia || 80) + 4);
        else { refJ.hubungan = Math.min(100, (refJ.hubungan || 80) + 4); refJ.perasaan = Math.min(100, (refJ.perasaan || 70) + 5); }
      }
      return { ok: true, teks: '💸 Kamu memberi uang jajan ' + rp(h.nilai) + ' ke ' + h.dariNama + '. Dia senang banget (+4% hubungan)!' };
    }
    S.hadiahMasuk = null;
    if (!terima) return { ok: true, teks: 'Kamu menolak sopan kiriman dari ' + h.dariNama + '.' };
    if (h.jenis === 'ajak_hb_gratis') {
      return { ok: true, mulaiHbTemanId: h.dariId, teks: '🔥 Kamu menyetujui ajakan ketemuan bersama ' + h.dariNama + '!' };
    }
    if (h.jenis === 'uang' || h.jenis === 'bensin') {
      if (S.bank) { S.bank.saldo += h.nilai; if (S.bank.mutasi) S.bank.mutasi.unshift({ n: S.hari || 0, ket: 'Transfer hadiah dari ' + h.dariNama, jml: h.nilai }); }
      else if (S.uang) S.uang.dompet = (S.uang.dompet || 0) + h.nilai;
      return { ok: true, teks: '🎁 ' + h.judul + ' ' + rp(h.nilai) + ' dari ' + h.dariNama + ' masuk rekening!' };
    }
    if (h.jenis === 'traktir') {
      if (S.diri) { S.diri.kenyang = Math.min(100, (S.diri.kenyang || 50) + 45); S.diri.minum = Math.min(100, (S.diri.minum || 50) + 30); S.diri.stamina = Math.min(KK_STAMINA_MAKS(S), (S.diri.stamina || 50) + 12); }
      return { ok: true, teks: '🍱 Nikmat! Traktiran makan dari ' + h.dariNama + ' bikin kenyang & stamina naik!' };
    }
    if (S.diri) { S.diri.minum = Math.min(100, (S.diri.minum || 50) + 35); S.diri.stamina = Math.min(KK_STAMINA_MAKS(S), (S.diri.stamina || 50) + 20); }
    return { ok: true, teks: '☕ Kopi susu & camilan kiriman ' + h.dariNama + ' bikin segar lagi!' };
  }

  /* P239: bantuan uang otomatis dari sahabat dinonaktifkan — hadiah/uang hanya diberikan saat ulang tahun pemain */
  function cekBantuanSahabat(S, paksa) {
    if (!paksa) return null;
    if (!S || S.hadiahMasuk) return null;
    var gPem = (S.profil && S.profil.gender) || 'cowok';
    var totalDana = ((S.uang && S.uang.dompet) || 0) + ((S.bank && S.bank.saldo) || 0);
    if (!paksa && totalDana >= 300000) return null;
    if (!paksa && S._bantuSahabatHari === S.hari) return null;
    var sahabat100 = (S.teman || []).filter(function (t) {
      return t.gender === gPem && (t.hubungan || 0) >= 100 && !(t.khianat && t.khianat.terkunciNol);
    });
    if (!sahabat100.length) return null;
    var sb = sahabat100[Math.floor(Math.random() * sahabat100.length)];
    var nominal = [250000, 500000, 750000, 1000000][Math.floor(Math.random() * 4)];
    S._bantuSahabatHari = S.hari;
    S.hadiahMasuk = {
      id: 'sbh_' + (S.hari || 0) + '_' + sb.id,
      dariId: sb.id, dariNama: sb.nama, gender: sb.gender, usia: usiaTeman(S, sb),
      tampilan: sb.tampilan, peran: 'Sahabat Sejati (100%)',
      jenis: 'uang', nilai: nominal,
      judul: '🤝 Bantuan Dana dari Sahabat ' + sb.nama,
      pesan: '"Bro/Sis, aku tau lagi seret nih. Pakai dulu ' + rp(nominal) + ' ini buat pegangan, gak usah buru-buru balikin — namanya juga sahabat!"'
    };
    return S.hadiahMasuk;
  }

  /* P87 (Ide #7): Ucapkan Ulang Tahun Teman, Jenguk Teman Sakit, & Hadiri Undangan Pernikahan Teman (Scene Naik Kendaraan -> Kondangan) */
  function beriUcapanUltah(S, id, pakaiKado) {
    var x = cari(S, id); if (!x) return 'Teman tidak ditemukan.';
    var biaya = pakaiKado ? 150000 : 0;
    if (biaya > 0) {
      var by = g.KK_UANG.bayarPilihan(S, biaya, 'Kado Ulang Tahun ' + x.nama, S._metodeBayar || 'dompet');
      if (by !== true && !S._metodeBayar) by = g.KK_UANG.bayarPilihan(S, biaya, 'Kado Ulang Tahun ' + x.nama, 'bank');
      if (by !== true) return by;
      S.hariIni.pribadi = (S.hariIni.pribadi || 0) + biaya;
    }
    var naik = pakaiKado ? 12 : 4;
    var gPemU = (S.profil && S.profil.gender) || 'cowok';
    x.hubungan = Math.min(100, (x.hubungan || 50) + naik);
    if (x.gender !== gPemU) {
      x.perasaan = Math.min(100, (x.perasaan || 45) + naik);
      tambahPdkt(S, x, naik * 0.5);
    } else {
      x.perasaan = 0;
    }
    x.ultahHariIni = -1;
    return {
      ok: true, jenisAnim: 'ultah', tier: pakaiKado ? 2 : 1, menit: pakaiKado ? 45 : 10,
      teks: '🎂 Kamu mengucapkan selamat ulang tahun' + (pakaiKado ? ' & memberi kue/kado spesial (Rp150.000)' : '') + ' kepada ' + x.nama + '! Hubungan +' + naik + '% (kini ' + Math.round(x.hubungan) + '%).'
    };
  }
  function jengukTemanSakit(S, id) {
    var x = cari(S, id); if (!x) return 'Teman tidak ditemukan.';
    var bkfJg = bisaKetemuFisik(S, x);
    if (!bkfJg.ok) return bkfJg.alasan;
    if (!x.sakitSampai || S.hari >= x.sakitSampai) return x.nama + ' sudah sehat!';
    var biayaBuah = 55000;
    var by = g.KK_UANG.bayarPilihan(S, biayaBuah, 'Buah tangan jenguk ' + x.nama, S._metodeBayar || 'dompet');
    if (by !== true && !S._metodeBayar) by = g.KK_UANG.bayarPilihan(S, biayaBuah, 'Buah tangan jenguk ' + x.nama, 'bank');
    if (by !== true) return by;
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + biayaBuah;
    x.sakitSampai = 0;
    var gPemJ = (S.profil && S.profil.gender) || 'cowok';
    x.hubungan = Math.min(100, (x.hubungan || 50) + 10);
    if (x.gender !== gPemJ) {
      x.perasaan = Math.min(100, (x.perasaan || 45) + 10);
      tambahPdkt(S, x, 5);
    } else {
      x.perasaan = 0;
    }
    if (S.butterfly) S.butterfly.empati = Math.min(100, (S.butterfly.empati || 55) + 4);
    return {
      ok: true, menit: 40,
      teks: '🍎 Kamu menjenguk ' + x.nama + ' sambil membawa buah & obat (Rp55.000). ' + x.nama + ' sangat tersentuh dan lekas pulih (+10% hubungan)!'
    };
  }
  function hadiriNikahTeman(S, amplopRp) {
    var u = S && S.undanganNikahTeman;
    if (!u) return 'Tidak ada undangan pernikahan teman saat ini.';
    if (sedangDiLuarNegeri(S)) return '✈️ Kamu sedang di luar negeri, tidak bisa langsung menyetir ke resepsi pernikahan di Indonesia.';
    if ((S.travel && S.travel.trip) || (S.kapalExpress && S.kapalExpress.trip) || S.transit) return '⏳ Selesaikan perjalanan yang sedang berlangsung dulu sebelum menghadiri resepsi.';
    var xCek = cari(S, u.id);
    if (xCek) {
      var jrkN = infoJarakTeman(S, xCek);
      if (jrkN && !jrkN.samaKota) return '📍 Resepsi ' + u.nama + ' berada di ' + jrkN.namaNpc + ', sedangkan kamu di ' + jrkN.namaPem + '. Pergi ke ' + jrkN.namaNpc + ' dulu.';
    }
    var amp = Math.max(50000, Math.round(+amplopRp || 150000));
    var by = g.KK_UANG.bayarPilihan(S, amp, 'Amplop Kondangan ' + u.nama + ' & ' + u.pasanganNama, S._metodeBayar || 'dompet');
    if (by !== true && !S._metodeBayar) by = g.KK_UANG.bayarPilihan(S, amp, 'Amplop Kondangan ' + u.nama + ' & ' + u.pasanganNama, 'bank');
    if (by !== true) return by;
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + amp;
    var x = cari(S, u.id), p = u.pasanganId ? cari(S, u.pasanganId) : null;
    if (x) x.hubungan = Math.min(100, (x.hubungan || 60) + 14);
    if (p) p.hubungan = Math.min(100, (p.hubungan || 60) + 14);
    if (S.diri) {
      S.diri.kenyang = 100;
      S.diri.minum = 100;
      S.diri.stamina = Math.min(KK_STAMINA_MAKS(S), (S.diri.stamina || 60) + 15);
    }
    var infoUndangan = u;
    S.undanganNikahTeman = null;
    return {
      ok: true,
      jenisAnim: 'kondangan_pergi',
      temanNama: infoUndangan.nama,
      pasanganNama: infoUndangan.pasanganNama,
      temanTampilan: infoUndangan.tampilan || (x && x.tampilan) || null,
      pasanganTampilan: infoUndangan.pasanganTampilan || (p && p.tampilan) || null,
      menit: 90,
      teks: '🚗 Kamu berangkat naik kendaraan menghadiri resepsi pernikahan ' + infoUndangan.nama + ' & ' + infoUndangan.pasanganNama + ' (Amplop ' + rp(amp) + '). Makan prasmanan kenyang 100% & hubungan makin erat!'
    };
  }

  /* P288: Ajak ketemu langsung di depan muka (hanya jika satu kota!) agar bisa ciuman/foreplay/HB secara logis */
  function ajakKetemu(S, id) {
    var x = cari(S, id);
    if (!x) return 'Kontak tidak ditemukan.';
    var kjAk = sedangDiLuarNegeri(S);
    if (kjAk && !temanDiNegaraLuar(S, x)) {
      return '✈️ Kamu sedang berada di ' + (kjAk.kota ? kjAk.kota + ', ' : '') + kjAk.negaraNama + '. Teman di Indonesia tidak bisa ikut ketemu langsung di luar negeri!';
    }
    var jrk = infoJarakTeman(S, x);
    if (!jrk.samaKota && jrk.khususKotaBo) {
      return '📍 ' + x.nama + ' (Kontak BO) hanya bisa dijumpai saat kamu berada di ' + jrk.namaNpc + '!';
    }
    if (!jrk.samaKota) {
      return '📍 ' + x.nama + ' berada di ' + jrk.namaNpc + ', sedangkan kamu di ' + jrk.namaPem + '. Undang dulu via Travel/Pesawat/Kapal!';
    }
    var kotaPem = (g.KK_DIRI && g.KK_DIRI.kabDi) ? g.KK_DIRI.kabDi(S) : (S.kota || 'pontianak');
    x.ketemuLangsung = { hari: S.hari || 0, kota: kotaPem, jam: (S.menit || 480) % 1440 };
    return { ok: true, menit: 20, teks: '🤝 Kamu bertemu langsung tatap muka dengan ' + x.nama + ' di ' + jrk.namaPem + '! Sekarang kalian sedang bersama di lokasi yang sama.' };
  }

  /* P268 + P288: Cek apakah teman/pacar BENAR-BENAR sedang di depan muka (serumah / bertamu / sudah ketemu langsung hari ini di kota yg sama) — NO TELEPORT! */
  function bisaKetemuFisik(S, x) {
    if (!x) return { ok: false, alasan: 'Kontak tidak ditemukan.' };
    var kjBk = sedangDiLuarNegeri(S);
    if (kjBk && !temanDiNegaraLuar(S, x)) {
      var iJrkBk = infoKotaWilayah(kotaAsalTeman(S, x));
      return { ok: false, luarNegeriBlok: true, alasan: '✈️ Kamu sedang berada di ' + (kjBk.kota ? kjBk.kota + ', ' : '') + kjBk.negaraNama + ' mengunjungi ' + (kjBk.pasNama || 'istri') + '. ' + x.nama + ' berada di ' + iJrkBk.nama + ' (Indonesia), jadi tidak bisa ikut berkunjung ke luar negeri!' };
    }
    var kotaPem = (g.KK_DIRI && g.KK_DIRI.kabDi) ? g.KK_DIRI.kabDi(S) : (S.kota || 'pontianak');
    /* P331: Jika dia adalah simpanan yang sedang berada di ruangan/kabin bersama pemain, dia benar-benar ada di depan muka! */
    if (g.KK_KAPAL && g.KK_KAPAL.simpananAktifDiRuangan) {
      var smpRuang = g.KK_KAPAL.simpananAktifDiRuangan(S);
      if (smpRuang && smpRuang.id === x.id) return { ok: true };
    }
    var klMatch = (S && Array.isArray(S.keluarga)) ? S.keluarga.filter(function (k) { return k && (k.temanId === x.id || (k.nama && x.nama && k.nama.toLowerCase() === x.nama.toLowerCase() && k.gender === x.gender)); })[0] : null;
    if (x.livingTogether && g.KK_KAPAL && g.KK_KAPAL.sedangBertugas && g.KK_KAPAL.sedangBertugas(S)) return { ok: false, alasan: '⚓ Kamu sedang bertugas di kapal — ' + x.nama + ' tidak ada di depan matamu. Tunggu sandar & pulang dulu.' };
    if (x.livingTogether) {
      var kotaLt = (klMatch && g.KK_DIRI && g.KK_DIRI.kotaKeluarga) ? g.KK_DIRI.kotaKeluarga(S, klMatch) : (x.kabId || S.kota || kotaPem);
      if (kotaPem === kotaLt && ((S.diri && S.diri.posisi === 'kos') || (klMatch && (klMatch.ikutKapal || klMatch.rumahSewa)))) return { ok: true };
    }
    if (S && S.tamuRumah && S.tamuRumah.id === x.id && S.tamuRumah.hari === S.hari && S.diri && S.diri.posisi === 'kos') return { ok: true };
    if (x.ketemuLangsung && x.ketemuLangsung.hari === S.hari && x.ketemuLangsung.kota === kotaPem) return { ok: true };
    var jrk = infoJarakTeman(S, x);
    if (!jrk.samaKota && jrk.khususKotaBo) {
      return { ok: false, khususKotaBo: true, alasan: '📍 ' + x.nama + ' (Kontak BO ' + jrk.namaNpc + ') hanya bisa dijumpai saat kamu berkunjung ke ' + jrk.namaNpc + '!' };
    }
    if (jrk.samaKota) {
      return { ok: false, samaKota: true, alasan: '📍 Kamu dan ' + x.nama + ' belum bertemu langsung di depan muka. Klik 🤝 Ketemu Langsung atau 🏠 Undang ke Rumah dulu (tidak bisa teleport ciuman/foreplay/HB jarak jauh)!' };
    }
    if (x.perjalananTemu && S.hari < x.perjalananTemu.tibaHari) {
      var sisaH = x.perjalananTemu.tibaHari - S.hari;
      return { ok: false, alasan: '⏳ ' + x.nama + ' sedang dalam perjalanan dari ' + x.perjalananTemu.dariNama + ' ke ' + jrk.namaPem + ' (tiba ' + sisaH + ' hari lagi). Belum bisa ketemu langsung!' };
    }
    return { ok: false, alasan: '📍 ' + x.nama + ' berada di ' + jrk.namaNpc + ', sedangkan kamu di ' + jrk.namaPem + '. Undang dulu via Travel/Pesawat/Kapal sebelum bisa ketemu langsung!' };
  }

  /* P289 (Poin 5 & 6): Teman berkunjung sendiri ke rumah, Berkunjung ke Rumah Teman Bareng Istri & Ajukan Tukar Pasangan! */
  function cekKunjunganTeman(S) {
    if (!S || S.tamuRumah || !S.diri || S.diri.posisi !== 'kos') return null;
    if (sedangDiLuarNegeri(S)) return null;
    if (g.KK_KAPAL && g.KK_KAPAL.sedangDiMess && g.KK_KAPAL.sedangDiMess(S)) return null;
    if (S._kunjungHari === S.hari) return null;
    var jamS = Math.floor(((S.menit || 480) % 1440) / 60);
    if (jamS < 9 || jamS > 20) return null;
    var daf = siap(S).filter(function (x) {
      if (!x || x.livingTogether || x.sakitSampai) return false;
      if ((x.hubungan || 0) < 55) return false;
      var jrk = infoJarakTeman(S, x);
      return jrk && jrk.samaKota;
    });
    if (!daf.length || Math.random() >= 0.08) return null;
    S._kunjungHari = S.hari;
    var x = daf[Math.floor(Math.random() * daf.length)];
    var bawaPas = !!(x.menikah || x.menikahDenganId || x.pasanganNama);
    S.tamuRumah = {
      id: x.id, npcId: x.npcId || null, nama: x.nama, gender: x.gender, peran: x.peran,
      usia: usiaTeman(S, x), hari: S.hari, sampaiJam: ((S.menit || 540) % 1440) + 180,
      tampilan: x.tampilan || null, berkunjungSendiri: true,
      bawaPasangan: bawaPas, pasanganNama: x.pasanganNama || (x.gender === 'cowok' ? 'Istrinya' : 'Suaminya')
    };
    return '🚪 Tok tok! ' + x.nama + (bawaPas ? (' bersama pasangannya (' + S.tamuRumah.pasanganNama + ')') : '') + ' datang berkunjung main ke rumahmu tanpa perlu diundang!';
  }

  function kunjungiRumahTeman(S, id, ajakIstri, opsi) {
    var x = cari(S, id);
    if (!x) return 'Kontak tidak ditemukan.';
    var kjKm = sedangDiLuarNegeri(S);
    if (kjKm && !temanDiNegaraLuar(S, x)) {
      return '✈️ Kamu sedang berada di ' + (kjKm.kota ? kjKm.kota + ', ' : '') + kjKm.negaraNama + ' menemani ' + (kjKm.pasNama || 'istri') + '. Pulang ke Indonesia dulu sebelum mengunjungi rumah teman di Indonesia!';
    }
    var jrk = infoJarakTeman(S, x);
    if (!jrk.samaKota && jrk.khususKotaBo) {
      return '📍 ' + x.nama + ' (Kontak BO ' + jrk.namaNpc + ') hanya dapat ditemui langsung saat kamu sedang di ' + jrk.namaNpc + '.';
    }
    var semuaPasSahK = (g.KK_DIRI && g.KK_DIRI.daftarPasangan) ? g.KK_DIRI.daftarPasangan(S) : [];
    var ps = null;
    if (ajakIstri) {
      if (!semuaPasSahK.length) return 'Kamu belum punya pasangan sah untuk diajak berkunjung.';
      ps = semuaPasSahK.filter(function (p) { return !p.phLuar && !(p.ldr && p.ldr.aktif) && !p.sakit && !sedangKeluar(p, S); })[0] || null;
      if (!ps) {
        var psK0 = semuaPasSahK[0];
        if (psK0.phLuar) return '✈️ Pasanganmu (' + psK0.nama + ') sedang kontrak di ' + (psK0.phLuar.negaraNama || 'luar negeri') + ', tidak bisa ikut berkunjung sekarang.';
        if (psK0.ldr && psK0.ldr.aktif) return '📍 Pasanganmu (' + psK0.nama + ') sedang LDR di ' + (psK0.ldr.kotaNama || 'kota lain') + ', tidak bisa ikut berkunjung sekarang.';
        if (psK0.sakit) return '🤒 Pasanganmu (' + psK0.nama + ') sedang sakit, tidak bisa ikut berkunjung sekarang.';
        if (sedangKeluar(psK0, S)) return '⏳ Pasanganmu (' + psK0.nama + ') sedang keluar (' + alasanTeks(psK0) + '), tunggu pulang dulu.';
      }
      if (g.KK_DIRI && g.KK_DIRI.kabDi && g.KK_DIRI.kotaKeluarga) {
        var kotaPemK = g.KK_DIRI.kabDi(S), kotaPsK = g.KK_DIRI.kotaKeluarga(S, ps);
        if (kotaPemK !== kotaPsK) {
          return '📍 Pasanganmu (' + ps.nama + ') sedang berada di ' + (g.KK_RUTE && g.KK_RUTE.nama ? g.KK_RUTE.nama(kotaPsK) : kotaPsK) + ', sedangkan kamu di ' + (g.KK_RUTE && g.KK_RUTE.nama ? g.KK_RUTE.nama(kotaPemK) : kotaPemK) + '.';
        }
      }
    }
    if (ajakIstri && !ps) return 'Tidak ada istri/pasangan di rumah yang bisa diajak berkunjung saat ini.';
    var biayaJalan = 0, ketModa = '';
    if (!jrk.samaKota) {
      var modList = (jrk.opsi || []).filter(function (o) { return o && o.tersedia; });
      if (!modList.length) return '📍 Tidak ada jadwal transportasi tersedia dari ' + jrk.namaPem + ' ke ' + jrk.namaNpc + ' minggu ini.';
      var pilM = (opsi && opsi.moda) ? modList.filter(function (o) { return o.moda === opsi.moda; })[0] : null;
      var modPakai = pilM || modList[0];
      biayaJalan = (modPakai.biaya || 0) * (ps ? 2 : 1);
      ketModa = modPakai.label;
      var byrK = g.KK_UANG && g.KK_UANG.bayarPilihan ? g.KK_UANG.bayarPilihan(S, biayaJalan, 'Kunjungi ' + x.nama + ' ke ' + jrk.namaNpc + ' (' + ketModa + ')', (S && S._metodeBayar) || 'dompet') : false;
      if (byrK !== true && g.KK_UANG && g.KK_UANG.bayarPilihan) byrK = g.KK_UANG.bayarPilihan(S, biayaJalan, 'Kunjungi ' + x.nama + ' ke ' + jrk.namaNpc + ' (' + ketModa + ')', 'bank');
      if (byrK !== true) return byrK || ('Saldo tidak cukup untuk biaya perjalanan ' + rp(biayaJalan) + ' ke ' + jrk.namaNpc + '.');
    }
    var kotaPem = kotaPemainAktif(S);
    x.ketemuLangsung = { hari: S.hari || 0, kota: jrk.samaKota ? kotaPem : jrk.kotaNpc, jam: (S.menit || 480) % 1440, diRumahTeman: true };
    x.hubungan = Math.min(100, (x.hubungan || 50) + (jrk.samaKota ? 7 : 11));
    if (ps) { ps.bahagia = Math.min(100, (ps.bahagia || 75) + 8); ps.perasaan = Math.min(100, (ps.perasaan || 70) + 6); }
    var menikahT = !!(x.menikah || x.menikahDenganId || x.pasanganNama);
    return {
      ok: true,
      menit: jrk.samaKota ? 75 : 180,
      biayaPerjalanan: biayaJalan,
      bedaKota: !jrk.samaKota,
      pasangan: ps,
      teman: x,
      teks: '🏡 Kamu' + (ps ? (' bersama ' + ps.nama) : '') + ' berkunjung silaturahmi ke rumah ' + x.nama + (!jrk.samaKota ? (' di ' + jrk.namaNpc + ' (' + ketModa + ' · biaya ' + rp(biayaJalan) + ')') : '') + (menikahT ? (' & pasangannya (' + (x.pasanganNama || 'Pasangan') + ')') : '') + '! Hubungan +' + (jrk.samaKota ? 7 : 11) + '%' + (ps ? ', Bahagia ' + ps.nama + ' +8%.' : '.')
    };
  }

  function ajukanTukarPasangan(S, temanId, pakaiKondom) {
    var x = cari(S, temanId);
    if (!x) return 'Teman tidak ditemukan.';
    var menikahT = !!(x.menikah || x.menikahDenganId || x.pasanganNama || (x.pacarId && x.pacarNama && x.peran !== 'pacar'));
    if (!menikahT) return x.nama + ' belum punya pasangan (menikah / pacaran) — tukar pasangan hanya bisa diajukan ke teman yang sudah punya pasangan.';
    var bkf = bisaKetemuFisik(S, x);
    if (!bkf.ok) return bkf.alasan;
    var semuaPasSah = (g.KK_DIRI && g.KK_DIRI.daftarPasangan) ? g.KK_DIRI.daftarPasangan(S) : [];
    var kotaPemTp = (g.KK_DIRI && g.KK_DIRI.kabDi) ? g.KK_DIRI.kabDi(S) : (S.kota || 'pontianak');
    var ps = semuaPasSah.filter(function (p) {
      if (p.phLuar || (p.ldr && p.ldr.aktif) || p.sakit || sedangKeluar(p, S)) return false;
      if (g.KK_DIRI && g.KK_DIRI.kotaKeluarga) return g.KK_DIRI.kotaKeluarga(S, p) === kotaPemTp;
      return true;
    })[0] || null;
    var psPacar = false;
    if (!ps && !semuaPasSah.length) { /* P307: pasangan pacaran juga boleh tukar pasangan jika belum menikah */
      ps = (Array.isArray(S.teman) ? S.teman : []).filter(function (t) { return t && t.peran === 'pacar' && t.id !== x.id && !t.sakitSampai; })[0] || null;
      psPacar = !!ps;
    }
    if (!ps) {
      if (semuaPasSah.length) {
        var pasTp0 = semuaPasSah[0];
        if (pasTp0.sakit) return '🤒 Pasanganmu (' + pasTp0.nama + ') sedang sakit, tidak bisa ikut tukar pasangan sekarang.';
        var kPsTp = (g.KK_DIRI && g.KK_DIRI.kotaKeluarga) ? g.KK_DIRI.kotaKeluarga(S, pasTp0) : ((pasTp0.ldr && pasTp0.ldr.kotaId) || S.kota || 'pontianak');
        var nmPsTp = (g.KK_RUTE && g.KK_RUTE.nama) ? g.KK_RUTE.nama(kPsTp) : kPsTp;
        var nmPemTp = (g.KK_RUTE && g.KK_RUTE.nama) ? g.KK_RUTE.nama(kotaPemTp) : kotaPemTp;
        if (pasTp0.ldr && pasTp0.ldr.aktif) return '📍 Pasanganmu (' + pasTp0.nama + ') sedang LDR di ' + (pasTp0.ldr.kotaNama || nmPsTp) + ', sedangkan kamu di ' + nmPemTp + '. Ajak pasanganmu menyusul atau pulang dulu sebelum tukar pasangan.';
        if (kPsTp !== kotaPemTp) return '📍 Pasanganmu (' + pasTp0.nama + ') sedang berada di ' + nmPsTp + ', sedangkan kamu di ' + nmPemTp + '. Pulang atau ajak pasanganmu ke kota ini dulu.';
      }
      return 'Kamu harus punya pasangan (istri/suami sah atau pacar) dulu untuk mengajukan tukar pasangan.';
    }
    if (psPacar) {
      if ((ps.hubungan || 0) < 70) return '😅 ' + ps.nama + ' (pacarmu) belum cukup nyaman untuk tukar pasangan (butuh Hubungan ≥70%, sekarang ' + Math.round(ps.hubungan || 0) + '%).';
    } else {
      var izTp = g.KK_DIRI && g.KK_DIRI.pakaiIzinSesi ? g.KK_DIRI.pakaiIzinSesi(S, ps, 'tukarPasangan') : null;
      if (!izTp) {
        ps.bahagia = Math.max(0, (ps.bahagia || 80) - 18);
        return '😡 ' + ps.nama + ' MARAH! Kamu belum dapat izin dia untuk Tukar Pasangan sesi ini (Bahagia −18%). Minta izin & sampaikan alasanmu dulu di menu Keluarga → Pasangan!';
      }
    }
    if ((x.hubungan || 0) < 65 && (x.hb || 0) < 90) {
      return '😅 ' + x.nama + ' & pasangannya masih canggung menolak tawaran tukar pasangan (butuh Hubungan ≥65% atau Bar HB tinggi).';
    }
    var namaPasT = x.pasanganNama || x.menikahDenganNama || x.pacarNama || (x.gender === 'cowok' ? 'Istri ' + x.nama : 'Suami ' + x.nama);
    var gPem = (S.profil && S.profil.gender) || 'cowok';
    var gPasT = x.gender === 'cowok' ? 'cewek' : 'cowok';
    if (S.diri) { S.diri.hb = 0; S.diri.stamina = Math.max(100, (g.KK_STAMINA_MAKS ? g.KK_STAMINA_MAKS(S) : 100)); }
    ps.bahagia = 100; ps.perasaan = Math.min(100, (ps.perasaan || 75) + 15); ps.hariHbTerakhir = S.hari || 0;
    x.hubungan = Math.min(100, (x.hubungan || 70) + 12);
    if (psPacar) ps.hubungan = Math.min(100, (ps.hubungan || 70) + 8);
    /* P307: catat riwayat HB di SEMUA pihak (kamu, pasanganmu, temanmu, pasangan temanmu) */
    var hariTp = S.hari || 0, kdmTp = !!pakaiKondom;
    var idSpouse = 'sling_' + hashStr(String(namaPasT).toLowerCase()).toString(36);
    var pPemain = gPasT !== gPem ? { id: 'spouse_' + idSpouse, nama: namaPasT, gender: gPasT, tanpaId: true } : { id: x.id, nama: x.nama, gender: x.gender, npcId: x.npcId, tampilan: x.tampilan };
    var xDenganPs = x.gender !== ps.gender; /* teman sejenis lawan jenis istri/pacarmu → teman berpasangan dgn pasanganmu, pasangan teman dgn kamu */
    var pPasangan = xDenganPs ? { id: x.temanId || x.id, nama: x.nama } : { id: 'spouse_' + idSpouse, nama: namaPasT };
    /* 1) Kamu ↔ partner (nama partner tercatat) */
    if (g.KK_DIRI && g.KK_DIRI.catatRiwayatHb) {
      var pPemainRef = pPemain.tanpaId ? { nama: pPemain.nama, gender: pPemain.gender, id: pPemain.id } : pPemain;
      g.KK_DIRI.catatRiwayatHb(S, pPemainRef, { sumber: 'tukar_pasangan' });
    }
    /* 2) Pasanganmu ↔ kamu (+1) dan ↔ partnernya (+1) */
    catatSesiHbPartner(S, ps, { adaForeplay: true, pakaiKondom: kdmTp });
    catatRiwayatHbNpc(ps, pPasangan.id, pPasangan.nama, hariTp);
    sinkronPartnerKeluarga(S, psPacar ? ps : null, psPacar ? null : ps);
    /* 3) Temanmu ↔ lawan mainnya */
    var lawanX = xDenganPs ? { id: ps.temanId || ps.id, nama: ps.nama } : { id: 'pemain', nama: S.namaPemain || 'Pemain' };
    catatSesiHbPartner(S, x, { adaForeplay: true, pakaiKondom: kdmTp, partnerId: lawanX.id, partnerNama: lawanX.nama, lewatiHamil: xDenganPs });
    sinkronPartnerKeluarga(S, x, null);
    /* 4) Pasangan temanmu ↔ lawan mainnya (dicatat di registri pihak luar) */
    if (!S.selingkuhan) S.selingkuhan = {};
    var lvSp = S.selingkuhan[idSpouse] || (S.selingkuhan[idSpouse] = { id: idSpouse, nama: namaPasT, gender: gPasT, riwayatHb: { total: 0, daftar: [] } });
    var lawanSp = xDenganPs ? { id: 'pemain', nama: S.namaPemain || 'Pemain' } : { id: ps.temanId || ps.id, nama: ps.nama };
    catatRiwayatHbNpc(lvSp, lawanSp.id, lawanSp.nama, hariTp);
    var itSp = lvSp.riwayatHb.daftar.filter(function (d) { return d.id === lawanSp.id; })[0];
    if (itSp) itSp.ket = '🔁 tukar pasangan dengan ' + x.nama;
    return {
      ok: true,
      menit: 110,
      partnerUtamaNama: gPasT !== gPem ? namaPasT : x.nama,
      partnerGender: gPem === 'cowok' ? 'cewek' : 'cowok',
      pasanganNama: ps.nama,
      pasanganGender: ps.gender || 'cewek',
      temanNama: x.nama,
      temanGender: x.gender || 'cowok',
      pasanganTemanNama: namaPasT,
      teks: '🔥💞 Tukar Pasangan (Swinging) disepakati! Kamu bersama ' + (gPasT !== gPem ? namaPasT : x.nama) + ', sementara ' + ps.nama + ' bersama ' + (x.gender !== ps.gender ? x.nama : namaPasT) + '. Semua pihak puas & hubungan makin akrab!'
    };
  }

  /* HB dengan teman/pacar/mantan: lawan jenis & usia >= 18; atau sesama jenis jika diundang khusus untuk istri (untukIstri=true)!
     Citra suami dari istri pornstar menurunkan batas hubungan secara alami & menarik banyak lawan jenis ingin HB! */
  function syaratHb(S, id, untukIstri) {
    var x = cari(S, id); if (!x) return 'Tidak ditemukan.';
    var bkf = bisaKetemuFisik(S, x);
    if (!bkf.ok) return bkf.alasan;
    var gPem = (S.profil && S.profil.gender) || 'cowok';
    if (!untukIstri && x.gender === gPem) return 'HB hanya bisa dilakukan dengan lawan jenis.';
    if (usiaTeman(S, x) < 18) return x.nama + ' masih di bawah 18 tahun.';
    var citra = (g.KK_DIRI && g.KK_DIRI.suamiPornstarCitra) ? g.KK_DIRI.suamiPornstarCitra(S) : 0;
    var batasHub = citra > 0 ? Math.max(20, MIN_HB - Math.round(citra * 0.45)) : MIN_HB;
    if (!x.isBO && (x.hb || 0) < 100 && x.hubungan <= batasHub) return 'Hubungan dengan ' + x.nama + ' baru ' + Math.round(x.hubungan) + '%. Butuh di atas ' + batasHub + '% (atau Bar HB 100%).';
    return x;
  }

  g.KK_TEMAN = { catatSelingkuhPasangan: catatSelingkuhPasangan, PERAN: PERAN, HOTEL: HOTEL, MIN_HB: MIN_HB, KARAKTER_BAWAAN: KARAKTER_BAWAAN,
    daftarMeet: daftarMeet, segarkanMeet: segarkanMeet, sapaMeet: sapaMeet, tambahDariMeet: tambahDariMeet,
    tambah: tambah, tembak: tembak, infoPdkt: infoPdkt, tambahPdkt: tambahPdkt, punyaPacar: punyaPacar, ubahPeran: ubahPeran, ubahNama: ubahNama, ubahTtl: ubahTtl, hapus: hapus, interaksi: interaksi, tambahMantan: tambahMantan,
    isiKarakterBawaan: isiKarakterBawaan, lepasPacarNpc: lepasPacarNpc, validasiPasanganNpc: validasiPasanganNpc, gantiHari: gantiHari,
    undangKeRumah: undangKeRumah, pulangkanTamu: pulangkanTamu, ajakKetemu: ajakKetemu, cekKunjunganTeman: cekKunjunganTeman, kunjungiRumahTeman: kunjungiRumahTeman, ajukanTukarPasangan: ajukanTukarPasangan, infoJarakTeman: infoJarakTeman, kotaAsalTeman: kotaAsalTeman, bisaKetemuFisik: bisaKetemuFisik, sedangDiLuarNegeri: sedangDiLuarNegeri, temanDiNegaraLuar: temanDiNegaraLuar, adalahKontakKotaKhusus: adalahKontakKotaKhusus, daftarBoKota: daftarBoKota, simpanKontakBo: simpanKontakBo, toggleBiayaiKos: toggleBiayaiKos,
    beriUcapanUltah: beriUcapanUltah, jengukTemanSakit: jengukTemanSakit, hadiriNikahTeman: hadiriNikahTeman,
    terapkanPascaHbTeman: terapkanPascaHbTeman, cekHadiahDariDekat: cekHadiahDariDekat, cekMintaJajan: cekMintaJajan, terimaHadiahMasuk: terimaHadiahMasuk, cekBantuanSahabat: cekBantuanSahabat,
    catatRiwayatHbNpc: catatRiwayatHbNpc, catatSesiHbPartner: catatSesiHbPartner, sinkronPartnerKeluarga: sinkronPartnerKeluarga,
    aktifkanTuntutanHamil: aktifkanTuntutanHamil, gugurkanKandunganNpc: gugurkanKandunganNpc, bujukRahasiaHamilNpc: bujukRahasiaHamilNpc, hidupTerpisahHamilNpc: hidupTerpisahHamilNpc,
    statusNikahLabel: statusNikahLabel, labelHbSkill: labelHbSkill, labelKepuasan: labelKepuasan, hitungKepuasanHb: hitungKepuasanHb,
    ajakLivingTogether: ajakLivingTogether, hentiLivingTogether: hentiLivingTogether,
    cari: cari, siap: siap, tolakHb: tolakHb, resetTolak: resetTolak, izinKerja: izinKerja, kirimPulang: kirimPulang, konfrontasi: konfrontasi, jalan: jalan, cekPulang: cekPulang,
    sedangKeluar: sedangKeluar, alasanTeks: alasanTeks, syaratHb: syaratHb, hubunganKl: hubunganKl, rp: rp,
    sewaRumahKeluarga: sewaRumahKeluarga, toggleIkutKapal: toggleIkutKapal };
})(window);
