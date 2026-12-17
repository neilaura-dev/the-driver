/* npc_pool.js — P83 (Fase B):
   1) Pool 2.000 karakter unik (1.000 cowok + 1.000 cewek), nama 100% unik & wajah 100% unik (tanpa duplikat), sinkron avatar & foto profil.
   2) Interaksi NPC di tempat umum + Event NPC acak mendekati pemain (beragam sifat termasuk penipu & penawar jasa).
   3) Sistem 4 Sosial Media (IG, Threads, X, Facebook): instal/uninstall mandiri, 4 foto IG selalu unik, post tulisan, reaksi & kenalan.
   4) MiChat sakelar Online jasa companion + notifikasi order & reward tarif. */
(function (g) {
  'use strict';

  /* P255: 50 nama depan cowok × 35 nama belakang = 1.750 kombinasi unik (dipakai 1.500 indeks tanpa duplikat) */
  var DEPAN_L = [
    'Aditya', 'Agung', 'Ahmad', 'Aldi', 'Alif', 'Andi', 'Andre', 'Angga', 'Ardi', 'Arief',
    'Bagas', 'Bayu', 'Bima', 'Budi', 'Candra', 'Daffa', 'Dani', 'Dedi', 'Dimas', 'Doni',
    'Eko', 'Fajar', 'Farhan', 'Fikri', 'Galih', 'Gilang', 'Hadi', 'Hendra', 'Ilham', 'Irfan',
    'Kevin', 'Lukman', 'Naufal', 'Raka', 'Rendi', 'Reza', 'Rian', 'Rizky', 'Satria', 'Yoga',
    'Alvin', 'Bintang', 'Darma', 'Faisal', 'Guntur', 'Haris', 'Indra', 'Jefri', 'Miko', 'Taufik'
  ];
  var BELAKANG_L = [
    'Pratama', 'Saputra', 'Wijaya', 'Nugroho', 'Setiawan', 'Kurniawan', 'Santoso', 'Gunawan', 'Mahendra', 'Kusuma',
    'Ramadhan', 'Hidayat', 'Wibowo', 'Permana', 'Fauzan', 'Hakim', 'Putra', 'Syahputra', 'Prasetyo', 'Mulyadi',
    'Hermawan', 'Firmansyah', 'Utomo', 'Sanjaya', 'Baskoro', 'Lesmana', 'Suryadi', 'Pangestu', 'Alfarizi', 'Nugraha',
    'Wicaksono', 'Purnama', 'Subagyo', 'Darmawan', 'Chandra'
  ];

  /* P255: 50 nama depan cewek × 35 nama belakang = 1.750 kombinasi unik (dipakai 1.500 indeks tanpa duplikat) */
  var DEPAN_P = [
    'Aisyah', 'Alya', 'Amanda', 'Anisa', 'Aulia', 'Ayu', 'Bella', 'Bunga', 'Cinta', 'Citra',
    'Dewi', 'Dina', 'Dinda', 'Elsa', 'Fanny', 'Fitri', 'Gita', 'Hana', 'Indah', 'Intan',
    'Jessica', 'Karina', 'Kirana', 'Laras', 'Lestari', 'Maya', 'Melati', 'Nabila', 'Nadia', 'Putri',
    'Rani', 'Ratna', 'Rina', 'Salsa', 'Sari', 'Sinta', 'Syifa', 'Tiara', 'Vina', 'Wulan',
    'Alisa', 'Celine', 'Dahlia', 'Erina', 'Farah', 'Kayla', 'Mila', 'Nayla', 'Selvi', 'Zahra'
  ];
  var BELAKANG_P = [
    'Putri', 'Wulandari', 'Anggraini', 'Puspitasari', 'Maharani', 'Permata', 'Handayani', 'Azzahra', 'Safitri', 'Larasati',
    'Rahmawati', 'Amelia', 'Kusuma', 'Ningsih', 'Kartika', 'Sartika', 'Melani', 'Cahyani', 'Oktaviani', 'Pratiwi',
    'Novita', 'Kamilah', 'Salsabila', 'Fadilah', 'Utami', 'Widya', 'Pramesti', 'Maulida', 'Kirani', 'Nurlita',
    'Febrianti', 'Kusnadi', 'Rosita', 'Yulianti', 'Damayanti'
  ];

  /* P245: pekerjaan realistis berdasarkan rentang usia (tidak mungkin usia 19 sudah jadi Dokter / Pilot / Manajer / Notaris) */
  var KERJA_L_MUDA = ['Mahasiswa S1', 'Mahasiswa Teknik', 'Barista Kafe', 'Kurir Ekspedisi', 'Mekanik Bengkel', 'Editor Video', 'Content Creator', 'Musisi Akustik', 'Admin Olshop', 'Fotografer Freelance', 'Kasir Kafe', 'Driver Ojol'];
  var KERJA_L_SEDANG = ['Karyawan Swasta', 'Programmer', 'Sales Otomotif', 'Teknisi Jaringan', 'Staf Logistik', 'Desainer UI/UX', 'Guru Olahraga', 'Analis Data', 'Fotografer', 'Editor Video', 'Akuntan Junior', 'Content Creator'];
  var KERJA_L_DEWASA = ['Dokter Muda', 'Arsitek Muda', 'Pegawai BUMN', 'Manajer Proyek', 'Pengusaha Kuliner', 'Konsultan Bisnis', 'Pilot Junior', 'Akuntan', 'Analis Data', 'Programmer', 'Desainer UI/UX', 'Karyawan Swasta'];
  var KERJA_P_MUDA = ['Mahasiswi S1', 'Mahasiswi Kedokteran', 'Barista Kafe', 'Content Creator', 'Admin Olshop', 'Make Up Artist', 'Model Katalog', 'Kasir Kafe', 'Customer Service', 'Desainer Grafis', 'Fotografer Freelance', 'Owner Olshop'];
  var KERJA_P_SEDANG = ['Perawat RS', 'Pegawai Bank', 'Desainer Grafis', 'Guru SD', 'Admin Kantor', 'Teller Bank', 'Make Up Artist', 'Owner Olshop', 'Customer Service', 'Staf HRD', 'Bidan Klinik', 'Pramugari', 'Chef Pastry'];
  var KERJA_P_DEWASA = ['Dokter Muda', 'Apoteker', 'Akuntan', 'Arsitek Interior', 'Psikolog Muda', 'Notaris Junior', 'Staf HRD', 'Pegawai Bank', 'Perawat RS', 'Bidan Klinik', 'Guru SD', 'Chef Pastry', 'Owner Olshop'];
  function pilihKerjaSesuaiUsia(isBoy, usia, idx) {
    var u = +(usia || 22), i = Math.abs(+(idx || 0));
    var pool = isBoy
      ? (u <= 21 ? KERJA_L_MUDA : u <= 24 ? KERJA_L_SEDANG : KERJA_L_DEWASA)
      : (u <= 21 ? KERJA_P_MUDA : u <= 24 ? KERJA_P_SEDANG : KERJA_P_DEWASA);
    return pool[i % pool.length];
  }
  /* P246 (Poin 2): NPC punya penghasilan & saldo nyata sesuai pekerjaan dan usianya */
  var GAJI_KERJA_MAP = {
    'Mahasiswa S1': 1600000, 'Mahasiswa Teknik': 1700000, 'Mahasiswi S1': 1600000, 'Mahasiswi Kedokteran': 2200000,
    'Kasir Kafe': 2900000, 'Barista Kafe': 3200000, 'Admin Olshop': 3100000, 'Customer Service': 3400000,
    'Kurir Ekspedisi': 3500000, 'Driver Ojol': 3600000, 'Mekanik Bengkel': 3800000, 'Model Katalog': 4500000,
    'Make Up Artist': 4800000, 'Fotografer Freelance': 4200000, 'Editor Video': 4600000, 'Content Creator': 5500000,
    'Musisi Akustik': 3900000, 'Owner Olshop': 6200000, 'Admin Kantor': 4200000, 'Teller Bank': 4800000,
    'Guru SD': 4200000, 'Guru Olahraga': 4300000, 'Perawat RS': 5200000, 'Bidan Klinik': 5100000,
    'Karyawan Swasta': 5600000, 'Staf Logistik': 5200000, 'Teknisi Jaringan': 5500000, 'Sales Otomotif': 6400000,
    'Staf HRD': 6200000, 'Desainer Grafis': 5800000, 'Desainer UI/UX': 8500000, 'Fotografer': 5600000,
    'Chef Pastry': 6200000, 'Pramugari': 11500000, 'Pegawai Bank': 7800000, 'Akuntan Junior': 6500000,
    'Akuntan': 9500000, 'Analis Data': 10500000, 'Programmer': 11000000, 'Apoteker': 9800000,
    'Psikolog Muda': 9500000, 'Arsitek Muda': 11500000, 'Arsitek Interior': 10800000, 'Pegawai BUMN': 12500000,
    'Dokter Muda': 14500000, 'Notaris Junior': 15500000, 'Konsultan Bisnis': 16500000, 'Manajer Proyek': 18500000,
    'Pengusaha Kuliner': 22000000, 'Pilot Junior': 28000000
  };
  function gajiDanSaldoDariKerja(kerja, usia, idx) {
    var base = GAJI_KERJA_MAP[kerja] || 4200000;
    var u = Math.max(18, +(usia || 22));
    var varP = 0.85 + ((Math.abs(+(idx || 0)) * 7) % 7) * 0.05;
    var gajiBln = Math.round((base * varP) / 50000) * 50000;
    var thnKerja = Math.max(0.4, Math.min(12, (u - 18) * 0.65));
    var uang = Math.round((gajiBln * thnKerja * (0.65 + ((Math.abs(+(idx || 0)) * 3) % 5) * 0.18)) / 50000) * 50000;
    return { gajiBln: gajiBln, uang: Math.max(350000, uang) };
  }

  var BIO_POOL = [
    'Suka kopi susu sore habis pulang kerja, salam kenal ya!',
    'Baru pindah ke daerah sini, cari teman ngobrol & kulineran malam.',
    'Hobi jalan sore keliling kota & berburu jajanan kaki lima.',
    'Santai, ramah, gak suka drama. Yuk ngobrol kalau nyambung!',
    'Suka nonton film, dengerin musik akustik, & nongkrong santai.',
    'Pekerja keras tapi tetap nyempetin olahraga tiap akhir pekan.',
    'Suka traveling antarkota & foto pemandangan jalanan.',
    'Lagi cari teman diskusi bisnis, karier, atau sekadar ngopi bareng.',
    'Senang kenalan sama orang baru yang jujur dan enak diajak cerita.',
    'Lagi fokus kembangin diri, tapi tetap terbuka buat kenalan spesial.',
    'Anak rantau, senang punya lingkaran pertemanan yang positif.',
    'Hobi kuliner pedas, karaoke, dan jalan-jalan sore di taman kota.'
  ];

  var KULIT_PAL = [
    { id: 'putih', hex: '#fff6ef', bayang: '#e8cbb8' },
    { id: 'putih_asia', hex: '#fdf0e4', bayang: '#e2c2aa' },
    { id: 'putih_merona', hex: '#fff2ee', bayang: '#e5bfb6' },
    { id: 'kuning_langsat', hex: '#f9e3cb', bayang: '#d8b392' },
    { id: 'cerah_hangat', hex: '#f4d8bc', bayang: '#cda682' }
  ];
  var RAMBUT_WARNA = [
    { id: 'hitam', hex: '#1b1824', kilau: '#463f56' },
    { id: 'cokelat_tua', hex: '#2e1f1a', kilau: '#5c4036' },
    { id: 'chestnut', hex: '#5a3426', kilau: '#8c5a44' },
    { id: 'karamel', hex: '#8c5838', kilau: '#b8825a' },
    { id: 'pirang', hex: '#c89b4e', kilau: '#ead092' },
    { id: 'merah_marun', hex: '#6e2230', kilau: '#a64758' },
    { id: 'abu_perak', hex: '#7f8998', kilau: '#b8c3d4' },
    { id: 'biru_malam', hex: '#1e2c4a', kilau: '#476396' }
  ];
  var MATA_WARNA = [
    { id: 'espresso', hex: '#3e2723' },
    { id: 'hazel', hex: '#6b4732' },
    { id: 'amber', hex: '#945a1e' },
    { id: 'biru', hex: '#28528a' },
    { id: 'hijau', hex: '#266852' },
    { id: 'ungu', hex: '#563486' },
    { id: 'abu', hex: '#505c6e' }
  ];
  var RAMBUT_L = ['rapi', 'koma', 'undercut', 'crew', 'pompadour', 'peci', 'sidepart', 'spiky', 'buzz', 'rapi', 'undercut', 'crew'];
  var RAMBUT_P = ['panjang', 'gelombang', 'bob', 'kuncir', 'poni', 'hijab', 'sebahu', 'twintail', 'kepang', 'hime', 'bun', 'wolfcut'];
  var MATA_GAYA = ['cerah', 'lembut', 'tajam', 'sipit', 'bulat', 'sayu', 'kacamata'];
  var MULUT_GAYA = ['senyum', 'lebar', 'kalem', 'smirk', 'mungil'];
  var ALIS_GAYA = ['lengkung', 'lurus', 'tebal', 'tipis', 'tegas'];
  var AKSESORI_L = ['none', 'kacamata_bulat', 'kumis_tipis', 'jenggot_rapi', 'anting_kiri', 'kacamata_tipis', 'none', 'none'];
  var AKSESORI_P = ['none', 'kacamata_bulat', 'anting_bulat', 'anting_mutiara', 'bando', 'jepit_rambut', 'kalung_tipis', 'none'];
  var BAJU_L = ['#1b6b63', '#235789', '#2b3a55', '#3c5a4b', '#4d3b68', '#7c2d12', '#1e3a8a', '#374151', '#0f766e', '#991b1b', '#4338ca', '#14532d'];
  var BAJU_P = ['#ec4899', '#c94872', '#8b5cf6', '#14b8a6', '#d46b53', '#e11d48', '#2563eb', '#9333ea', '#0d9488', '#db2777', '#f59e0b', '#be185d'];
  var ATASAN_OPSI = ['kaos', 'kemeja', 'formal', 'none'];
  var TUBUH_OPSI = ['normal', 'atletis', 'sexy', 'gendut'];

  var SIFAT_POOL = [
    { id: 'serius_teman', label: 'Tulus Berteman', ikon: '🤝' },
    { id: 'cari_pasangan', label: 'Cari Pasangan Serius', ikon: '💍' },
    { id: 'santai_hb', label: 'Santai & Terbuka', ikon: '🔥' },
    { id: 'tawar_jasa', label: 'Sultan / Menawar Jasa', ikon: '💸' },
    { id: 'penipu', label: 'Mencurigakan (Penipu)', ikon: '🎭' },
    { id: 'ramah', label: 'Ramah & Supel', ikon: '😊' }
  ];

  var JUMLAH_PER_GENDER = 1500;
  var cacheL = {}, cacheP = {};

  /* P255: Permutasi bijektif deterministik pada range 0..1499 (3.000 karakter unik: 1.500 cowok + 1.500 cewek — 0 duplikat nama & 0 duplikat wajah!) */
  function buatKarakter(gender, idx) {
    var isBoy = gender === 'cowok';
    idx = ((idx % JUMLAH_PER_GENDER) + JUMLAH_PER_GENDER) % JUMLAH_PER_GENDER;
    var cache = isBoy ? cacheL : cacheP;
    if (cache[idx]) return cache[idx];

    /* 1. Nama 100% unik dari matriks 50×35 = 1.750 (gcd(43, 1750) = 1 -> permutasi bijektif 100% tanpa kolisi!) */
    var slotNama = (idx * 43 + (isBoy ? 17 : 311)) % 1750;
    var iDepan = slotNama % 50;
    var iBelakang = Math.floor(slotNama / 50) % 35;
    var nama = (isBoy ? DEPAN_L[iDepan] : DEPAN_P[iDepan]) + ' ' + (isBoy ? BELAKANG_L[iBelakang] : BELAKANG_P[iBelakang]);

    /* 2. Wajah 100% kompleks & berbeda nyata (mixed-radix bijektif atas 7 kulit × 6 bentukWajah × 30 mata × 14 detailWajah × 60/64 rambut × 8 warnaRambut) */
    var HIJAB_PAL = ['emerald', 'hitam', 'mocca', 'dusty', 'navy', 'maroon', 'cream', 'sage', 'lavender', 'mustard', 'silver', 'coksu'];
    var BENTUK_PAL = ['oval', 'bulat', 'tirus', 'tegas', 'hati', 'panjang'];
    var DET_L = ['polos', 'polos', 'tahi_lalat_pipi', 'tahi_lalat_dagu', 'tahi_lalat_mata', 'freckles', 'lesung_pipi', 'kacamata_bulat', 'kacamata_kotak', 'kacamata_cat', 'jenggot_tipis', 'kumis_rapi', 'brewok_maskulin', 'goatee'];
    var DET_P = ['polos', 'polos', 'tahi_lalat_pipi', 'tahi_lalat_dagu', 'tahi_lalat_mata', 'freckles', 'lesung_pipi', 'kacamata_bulat', 'kacamata_kotak', 'kacamata_cat', 'anting_mutiara'];
    var detArr = isBoy ? DET_L : DET_P;
    var rMax = isBoy ? 60 : 64;

    /* Permutasi coprime atas (7 × 6 × 30 × detArr.length) agar setiap 1.500 karakter punya struktur wajah unik (bukan sekadar beda rambut!) */
    var faceMod = KULIT_PAL.length * BENTUK_PAL.length * 30 * detArr.length;
    var fCode = (idx * 97 + (isBoy ? 13 : 521)) % faceMod;
    var iKulit = fCode % KULIT_PAL.length; fCode = Math.floor(fCode / KULIT_PAL.length);
    var iBentuk = fCode % BENTUK_PAL.length; fCode = Math.floor(fCode / BENTUK_PAL.length);
    var mNum = fCode % 30; fCode = Math.floor(fCode / 30);
    var iDet = fCode % detArr.length;

    var iWrRam = (idx * 3 + (isBoy ? 1 : 4)) % RAMBUT_WARNA.length;
    var iWrMata = (idx * 5 + (isBoy ? 2 : 0)) % MATA_WARNA.length;
    var aNum = (idx * 11 + (isBoy ? 3 : 7)) % 30;
    var hNum = (idx * 13 + (isBoy ? 5 : 11)) % 30;
    var bNum = (idx * 17 + (isBoy ? 2 : 9)) % 30;
    var rNum = (idx * 19 + (isBoy ? 7 : 13)) % rMax;
    var iBaju = (idx * 11 + (isBoy ? 2 : 5)) % 12;
    var iAtasan = idx % ATASAN_OPSI.length;
    var iTubuh = (idx * 3 + (isBoy ? 0 : 1)) % TUBUH_OPSI.length;

    var kl = KULIT_PAL[iKulit], wr = RAMBUT_WARNA[iWrRam], wm = MATA_WARNA[iWrMata];
    var aks = isBoy ? AKSESORI_L[idx % AKSESORI_L.length] : AKSESORI_P[idx % AKSESORI_P.length];
    var bajuHex = isBoy ? BAJU_L[iBaju] : BAJU_P[iBaju];
    var detId = detArr[iDet];

    /* Distribusi sifat alami: ramah 28%, serius_teman 24%, cari_pasangan 20%, santai_hb 12%, tawar_jasa 8%, penipu 8% */
    var rSif = (idx * 19 + 7) % 100;
    var sifatId = rSif < 28 ? 'ramah' : rSif < 52 ? 'serius_teman' : rSif < 72 ? 'cari_pasangan' : rSif < 84 ? 'santai_hb' : rSif < 92 ? 'tawar_jasa' : 'penipu';

    var usia = 19 + ((idx * 7 + (isBoy ? 3 : 1)) % 18); /* 19–36 tahun */
    var bln = 1 + (idx % 12), tgl = 1 + ((idx * 5) % 28);
    var kerja = pilihKerjaSesuaiUsia(isBoy, usia, idx);
    var keu = gajiDanSaldoDariKerja(kerja, usia, idx);
    var bio = BIO_POOL[(idx * 5 + (isBoy ? 1 : 4)) % BIO_POOL.length];
    var pad = idx + 1;
    var id = (isBoy ? 'npc_m_' : 'npc_f_') + (pad < 10 ? '000' : pad < 100 ? '00' : pad < 1000 ? '0' : '') + pad;

    var tampil = {
      _v: 255,
      kulit: kl.id,
      kulitHex: kl.hex,
      kulitBayang: kl.bayang,
      warnaRambut: wr.id,
      rambutHex: wr.hex,
      rambutKilau: wr.kilau,
      rambut: rNum,
      warnaHijab: HIJAB_PAL[(idx * 3 + iBaju) % HIJAB_PAL.length],
      warnaMata: wm.id,
      mataHex: wm.hex,
      bentukWajah: BENTUK_PAL[iBentuk],
      detailWajah: detId,
      mata: mNum,
      alis: aNum,
      hidung: hNum,
      mulut: bNum,
      aksesori: aks,
      atasan: ATASAN_OPSI[iAtasan],
      baju: bajuHex,
      warnaBaju: bajuHex,
      tubuh: TUBUH_OPSI[iTubuh],
      usia: usia,
      faceKey: [kl.id, BENTUK_PAL[iBentuk], mNum, aNum, hNum, bNum, detId, wr.id, rNum].join('|')
    };

    var obj = {
      id: id,
      index: idx,
      nama: nama,
      gender: isBoy ? 'cowok' : 'cewek',
      usia: usia,
      blnLahir: bln,
      tglLahirHari: tgl,
      kerja: kerja,
      gajiBln: keu.gajiBln,
      uang: keu.uang,
      bio: bio,
      sifat: sifatId,
      tampilan: tampil
    };
    cache[idx] = obj;
    return obj;
  }

  function byId(id) {
    var m = /^npc_(m|f)_(\d+)$/.exec(String(id || ''));
    if (!m) return null;
    return buatKarakter(m[1] === 'm' ? 'cowok' : 'cewek', parseInt(m[2], 10) - 1);
  }

  function ttlDariNpc(S, npc) {
    var thn = (g.KK_KAL && S) ? g.KK_KAL.tgl(S.hari || 0).y : 2020;
    var b = npc.blnLahir || 5, d = npc.tglLahirHari || 15;
    return (thn - (npc.usia || 23)) + '-' + (b < 10 ? '0' : '') + b + '-' + (d < 10 ? '0' : '') + d;
  }

  function ambilSampel(gender, jumlah, seed, hindariMap, S) {
    var out = [], used = {};
    var s = Math.abs(Math.floor(seed || 1)) % JUMLAH_PER_GENDER;
    var stride = 73; /* coprime with 1000 */
    var negAkt = (S && g.KK_LN && g.KK_LN.negaraAktif) ? g.KK_LN.negaraAktif(S) : 'id';
    var lokNowS = (S && g.KK_OJEK && g.KK_OJEK.lokasiSekarang) ? g.KK_OJEK.lokasiSekarang(S) : null;
    var kotaAktS = (S && S.travel && S.travel.aktif && S.travel.trip && S.travel.trip.simpul && S.travel.trip.simpul[S.travel.trip.idx]) || (S && S.travel && S.travel.aktif && S.travel.di) || (lokNowS && lokNowS.kabId) || (S && S.kota) || null;
    var namaPakai = [];
    for (var k = 0; k < JUMLAH_PER_GENDER && out.length < jumlah; k++) {
      var idx = (s + k * stride) % JUMLAH_PER_GENDER;
      var c = buatKarakter(gender, idx);
      var nmLow = c.nama.toLowerCase();
      if (used[c.id] || (hindariMap && (hindariMap[c.id] || hindariMap[nmLow]))) continue;
      used[c.id] = true;
      if (S && negAkt && negAkt !== 'id' && g.KK_NAMA && g.KK_NAMA.acak) {
        var nmLokal = g.KK_NAMA.acak(S, { gender: c.gender, negara: negAkt, kotaId: kotaAktS, hindari: namaPakai });
        namaPakai.push(nmLokal);
        var salin = {};
        for (var kk in c) salin[kk] = c[kk];
        salin.nama = nmLokal;
        salin.negara = negAkt;
        out.push(salin);
      } else {
        out.push(c);
      }
    }
    return out;
  }

  /* ==========================================================================
     BAGIAN 2: INTERAKSI NPC DI TEMPAT UMUM & EVENT NPC MENDEKATI PEMAIN
     ========================================================================== */
  function wargaSekitar(S, paksa) {
    if (!S) return [];
    var jamSlot = (S.hari || 0) * 24 + Math.floor(((S.menit || 480) % 1440) / 60);
    var lokNowN = (g.KK_OJEK && g.KK_OJEK.lokasiSekarang) ? g.KK_OJEK.lokasiSekarang(S) : null;
    var lokKey = (lokNowN && lokNowN.desa) || (S.ojek && S.ojek.lokasi && S.ojek.lokasi.desa) || S.kota || 'kota';
    var negAkt = (g.KK_LN && g.KK_LN.negaraAktif) ? g.KK_LN.negaraAktif(S) : 'id';
    var kunci = jamSlot + '|' + lokKey + '|' + negAkt;
    if (!paksa && S._wargaSekitar && S._wargaSekitar.kunci === kunci && S._wargaSekitar.list && S._wargaSekitar.list.length) {
      return S._wargaSekitar.list;
    }
    var gPem = (S.profil && S.profil.gender) || 'cowok';
    var lawan = gPem === 'cowok' ? 'cewek' : 'cowok';
    var seed = (S.hari || 0) * 29 + Math.floor(((S.menit || 480) % 1440) / 60) * 13 + lokKey.length * 7;
    var hindari = {};
    (S.teman || []).forEach(function (t) { if (t.npcId) hindari[t.npcId] = true; });
    var namaPakai = [];
    /* 3 lawan jenis + 1 sesama jenis di tempat umum agar terasa hidup & realistis */
    var list = ambilSampel(lawan, 3, seed, hindari).concat(ambilSampel(gPem, 1, seed + 41, hindari)).map(function (c, i) {
      var nmW = c.nama;
      if (negAkt && negAkt !== 'id' && g.KK_NAMA && g.KK_NAMA.acak) {
        nmW = g.KK_NAMA.acak(S, { gender: c.gender, negara: negAkt, kotaId: lokNowN && lokNowN.kabId, hindari: namaPakai });
        namaPakai.push(nmW);
      }
      return {
        id: c.id,
        nama: nmW,
        gender: c.gender,
        usia: c.usia,
        kerja: c.kerja,
        bio: c.bio,
        sifat: c.sifat,
        tampilan: c.tampilan,
        sudahNgobrol: false,
        sudahTeman: (S.teman || []).some(function (t) { return t.npcId === c.id || t.nama === nmW; }),
        xSlot: i
      };
    });
    S._wargaSekitar = { kunci: kunci, list: list };
    return list;
  }

  function ajakNgobrolNpc(S, npcId) {
    var list = wargaSekitar(S, false);
    var npc = list.filter(function (x) { return x.id === npcId; })[0] || byId(npcId);
    if (!npc) return 'Orang tersebut sudah berlalu.';
    if ((S.teman || []).some(function (t) { return t.npcId === npc.id || t.nama === npc.nama; })) {
      return { ok: true, jadiTeman: false, teks: '💬 Kamu mengobrol akrab dengan ' + npc.nama + '. Kalian memang sudah berteman di kontak!' };
    }
    npc.sudahNgobrol = true;
    var kar = (g.KK_REAL && g.KK_REAL.karismaTotal) ? g.KK_REAL.karismaTotal(S) : 30;
    var peluang = Math.min(0.92, 0.55 + kar * 0.004 + (npc.sifat === 'ramah' || npc.sifat === 'serius_teman' ? 0.18 : 0));
    if (Math.random() < peluang) {
      var tambahRes = tambahkanNpcJadiTeman(S, npc, 'kenalan_umum');
      npc.sudahTeman = true;
      return { ok: true, jadiTeman: true, npc: npc, teks: '🤝 Obrolanmu dengan ' + npc.nama + ' (' + npc.kerja + ') langsung nyambung! Kalian bertukar kontak & ' + npc.nama + ' masuk ke Daftar Teman!' };
    }
    return { ok: true, jadiTeman: false, npc: npc, teks: '😊 ' + npc.nama + ' tersenyum ramah membalas sapaanmu, tapi lagi buru-buru. Coba sapa lagi nanti!' };
  }

  function tambahkanNpcJadiTeman(S, npc, sumber) {
    if (!npc) return 'Profil tidak valid.';
    if (!g.KK_TEMAN) return 'Modul teman belum siap.';
    var daf = g.KK_TEMAN.siap(S);
    if (daf.some(function (t) { return t.npcId === npc.id || t.nama.toLowerCase() === npc.nama.toLowerCase(); })) {
      return { ok: true, sudahAda: true, teks: npc.nama + ' sudah ada di Daftar Temanmu.' };
    }
    var x = {
      id: 'tm_' + npc.id,
      npcId: npc.id,
      dariMeet: true,
      sumber: sumber || 'umum',
      nama: npc.nama,
      gender: npc.gender,
      peran: 'teman',
      tglLahir: ttlDariNpc(S, npc),
      kerja: npc.kerja || '',
      bio: npc.bio || '',
      sifat: npc.sifat || 'ramah',
      hubungan: npc.sifat === 'cari_pasangan' ? 54 : 46,
      perasaan: npc.sifat === 'cari_pasangan' ? 56 : 38,
      hb: npc.sifat === 'santai_hb' ? 62 : (28 + Math.floor(Math.random() * 25)),
      pacarId: null,
      pacarNama: '',
      interaksiHari: -1,
      tampilan: npc.tampilan
    };
    daf.push(x);
    return { ok: true, teman: x, teks: '🤝 ' + npc.nama + ' resmi masuk ke Daftar Temanmu!' };
  }

  /* Event acak NPC mendekati pemain saat di luar rumah / tempat umum */
  var MODUS_PENIPU = [
    { judul: 'Modus Dompet Ketinggalan', dialog: '"Kak, maaf banget, dompetku ketinggalan dan saldo m-banking lagi gangguan. Boleh pinjam Rp150.000 tunai dulu? Nanti sampai rumah langsung kutransfer balik!"', rugi: 150000 },
    { judul: 'Modus Investasi Cepat', dialog: '"Halo kak! Kebetulan banget ketemu, aku lagi buka slot titip modal bisnis ekspor. Cukup setor Rp500.000 hari ini, 3 hari lagi cair Rp1.200.000!"', rugi: 500000 },
    { judul: 'Modus Jual HP Murah', dialog: '"Bang/Kak, aku lagi butuh uang mendadak. Mau beli HP flagship ini Rp400.000 aja? Tapi transfer dulu ya, barangnya ada di teman depan."', rugi: 400000 }
  ];

  function cekNpcMendekat(S) {
    if (!S || !S.diri || S.diri.posisi === 'kos') return null;
    if ((S.ojek && (S.ojek.trip || S.ojek.tawaran)) || (S.travel && S.travel.aktif) || S.transit || S.hbRun || S.kerjaRun || S.aktAnim) return null;
    if (S.npcDekatAktif) return S.npcDekatAktif;
    var jamSlot = (S.hari || 0) * 24 + Math.floor(((S.menit || 480) % 1440) / 60);
    /* P239: sangat jarang orang asing minta kenalan di jalan — ~0,3% per bulan (0,01% per hari: 1 - (1 - 0.0001)^30 ≈ 0,3%) */
    if (S._npcDekatCekHari === S.hari) return null;
    S._npcDekatCekHari = S.hari;
    var gPem = (S.profil && S.profil.gender) || 'cowok';
    if (Math.random() > 0.0001) return null;

    var list = wargaSekitar(S, false);
    var lawanList = list.filter(function (x) { return x.gender !== gPem && !x.sudahTeman; });
    var sesamaList = list.filter(function (x) { return x.gender === gPem && !x.sudahTeman; });
    /* P160: NPC sesama jenis ikut mendekat (pertemanan saja, tidak ada ajakan asmara) */
    var pilihSesama = sesamaList.length && (gPem === 'cowok' ? Math.random() < 0.5 : !lawanList.length);
    var npc = pilihSesama ? sesamaList[Math.floor(Math.random() * sesamaList.length)]
      : (lawanList.length ? lawanList[Math.floor(Math.random() * lawanList.length)] : list[0]);
    if (!npc) return null;
    if (pilihSesama && npc.gender === gPem) npc = Object.assign({}, npc, { sifat: 'ramah' });
    if (npc.sifat === 'tawar_jasa' && !bolehJasa(S)) npc = Object.assign({}, npc, { sifat: 'ramah' });
    /* P113: setelah punya pacar, orang asing yang mendekat untuk PDKT/ajakan jauh berkurang */
    if ((npc.sifat === 'cari_pasangan' || npc.sifat === 'santai_hb') && g.KK_TEMAN && g.KK_TEMAN.punyaPacar && g.KK_TEMAN.punyaPacar(S) && Math.random() < 0.75) return null;

    var ev = {
      id: 'ev_' + jamSlot + '_' + npc.id,
      npcId: npc.id,
      nama: npc.nama,
      gender: npc.gender,
      usia: npc.usia,
      kerja: npc.kerja,
      sifat: npc.sifat,
      tampilan: npc.tampilan,
      tarif: 0,
      rugiPenipu: 0,
      judul: '',
      dialog: ''
    };
    if (npc.sifat === 'penipu') {
      var mod = MODUS_PENIPU[Math.floor(Math.random() * MODUS_PENIPU.length)];
      ev.judul = '⚠️ Orang Asing Mendekatimu';
      ev.dialog = mod.dialog;
      ev.rugiPenipu = mod.rugi;
    } else if (npc.sifat === 'tawar_jasa') {
      ev.tarif = [350000, 500000, 750000, 1000000][Math.floor(Math.random() * 4)];
      ev.judul = '💸 Tawaran Kencan / Jasa';
      ev.dialog = '"Hai, kamu menarik banget. Kalau lagi senggang, mau temani aku santai & jalan ke hotel hari ini? Aku kasih reward Rp' + ev.tarif.toLocaleString('id-ID') + ' langsung cair!"';
    } else if (npc.sifat === 'santai_hb') {
      ev.judul = '🔥 Ajakan Santai dari Orang Baru';
      ev.dialog = '"Hai! Dari tadi lihat kamu kayaknya asik. Aku lagi pengen santai berdua tanpa ribet, mau mampir ke tempatku atau hotel?"';
    } else if (npc.sifat === 'cari_pasangan') {
      ev.judul = '💘 Kenalan Serius Mendekatimu';
      ev.dialog = '"Permisi, kenalin aku ' + npc.nama + ' (' + npc.kerja + '). Aku serius lagi cari pasangan yang baik & nyambung. Boleh kita kenalan?"';
    } else {
      ev.judul = '🤝 Sapaan Ramah di Sekitar';
      ev.dialog = '"Halo! Kenalin aku ' + npc.nama + ', kerja sebagai ' + npc.kerja + '. Sering lewat sini juga ya? Boleh tambah kontak buat nambah teman?"';
    }

    S.npcDekatAktif = ev;
    if (S._npcDekatHari !== S.hari) { S._npcDekatHari = S.hari; S._npcDekatHariCount = 0; }
    S._npcDekatHariCount = (S._npcDekatHariCount || 0) + 1;
    return ev;
  }

  function responNpcMendekat(S, terima) {
    var ev = S && S.npcDekatAktif;
    if (!ev) return 'Tidak ada orang yang sedang mendekatimu.';
    S.npcDekatAktif = null;
    if (!terima) {
      if (ev.sifat === 'penipu') {
        return { ok: true, aman: true, teks: '🛡️ Bagus! Kamu waspada dan menolak ' + ev.nama + '. Ternyata dia memang penipu bermodus manis!' };
      }
      return { ok: true, teks: 'Kamu menolak ajakan ' + ev.nama + ' dengan sopan lalu melanjutkan aktivitas.' };
    }
    var npc = Object.assign({}, byId(ev.npcId) || ev, { nama: ev.nama || (byId(ev.npcId) && byId(ev.npcId).nama) });
    if (ev.sifat === 'penipu') {
      var rugi = ev.rugiPenipu || 150000;
      var domp = (S.uang && S.uang.dompet) || 0;
      var potDomp = Math.min(domp, rugi);
      if (S.uang) S.uang.dompet = Math.max(0, domp - potDomp);
      var sisaRugi = rugi - potDomp;
      if (sisaRugi > 0 && S.bank) {
        var potBank = Math.min(S.bank.saldo || 0, sisaRugi);
        S.bank.saldo = Math.max(0, (S.bank.saldo || 0) - potBank);
        if (potBank > 0 && S.bank.mutasi) S.bank.mutasi.unshift({ n: S.hari || 0, ket: 'Tertipu orang asing (' + ev.nama + ')', jml: -potBank });
      }
      if (S.hariIni) S.hariIni.pribadi = (S.hariIni.pribadi || 0) + rugi;
      return { ok: true, tertipu: true, rugi: rugi, teks: '😱 TERTIPU! Setelah uang Rp' + rugi.toLocaleString('id-ID') + ' diberikan, ' + ev.nama + ' langsung kabur dan memblokirmu! Hati-hati lain kali.' };
    }
    if (ev.sifat === 'tawar_jasa' && bolehJasa(S)) {
      return { ok: true, mulaiHb: true, rewardUang: ev.tarif, npc: npc, teks: '💸 Kamu menyetujui tawaran ' + ev.nama + ' (Reward Rp' + ev.tarif.toLocaleString('id-ID') + ' setelah selesai)!' };
    }
    if (ev.sifat === 'santai_hb') {
      return { ok: true, mulaiHb: true, rewardUang: 0, npc: npc, teks: '🔥 Kamu menerima ajakan santai bersama ' + ev.nama + '!' };
    }
    tambahkanNpcJadiTeman(S, npc, 'mendekat');
    return { ok: true, jadiTeman: true, npc: npc, teks: '🤝 ' + ev.nama + ' (' + ev.kerja + ') kini resmi masuk ke Daftar Temanmu!' };
  }

  /* ==========================================================================
     BAGIAN 3: 4 SOSIAL MEDIA NYATA (INSTAL/UNINSTALL, 4 FOTO IG UNIK, TULISAN, REAKSI)
     ========================================================================== */
  var SOSMED_LIST = [
    { id: 'ig', nama: 'Instagram', ikon: '📸', tipe: 'foto', ket: 'Posting foto unik (4 pilihan selalu baru), Reels, & kenalan lewat DM/komentar' },
    { id: 'tiktok', nama: 'TikTok', ikon: '🎵', tipe: 'video', ket: 'Posting video joget (thumbnail karakter beda pakaian) & Live Streaming Gift realistis' },
    { id: 'threads', nama: 'Threads', ikon: '🧵', tipe: 'teks', ket: 'Tulis utas harian, cerita kerja, & balas komentar warga' },
    { id: 'x', nama: 'X (Twitter)', ikon: '𝕏', tipe: 'teks', ket: 'Tulis tweet bebas, bahas tren kota, & tambah teman baru' },
    { id: 'fb', nama: 'Facebook', ikon: '📘', tipe: 'teks', ket: 'Update status, grup warga kota, & kabar teman' }
  ];

  /* P271 (Tahap 3): 12 gaya joget & pakaian unik untuk setiap thumbnail video TikTok */
  var GAYA_JOGET_TT = [
    { id: 'tt_jedag', judul: 'Jedag-Jedug Viral FYP', outfit: 'Hoodie Streetwear', warnaBaju: '#ef4444', bg: ['#1e1b4b', '#be123c'], pose: '✌️', tag: '#fyp #jedagjedug' },
    { id: 'tt_kpop', judul: 'Dance Challenge K-Pop', outfit: 'Crop Top Neon', warnaBaju: '#ec4899', bg: ['#312e81', '#db2777'], pose: '💃', tag: '#dancechallenge #kpop' },
    { id: 'tt_koplo', judul: 'Joget Dangdut Koplo Santai', outfit: 'Kemeja Oversize', warnaBaju: '#0ea5e9', bg: ['#0f172a', '#0369a1'], pose: '🕺', tag: '#koplo #joget' },
    { id: 'tt_hiphop', judul: 'Freestyle Hip-Hop Urban', outfit: 'Jaket Bomber Hitam', warnaBaju: '#334155', bg: ['#18181b', '#f59e0b'], pose: '🔥', tag: '#freestyle #urban' },
    { id: 'tt_transisi', judul: 'Transisi Outfit OOTD', outfit: 'Blazer Chic Cream', warnaBaju: '#d97706', bg: ['#451a03', '#b45309'], pose: '✨', tag: '#ootd #transisi' },
    { id: 'tt_retro', judul: 'Joget Lagu 90an Nostalgia', outfit: 'Jersey Retro 90s', warnaBaju: '#10b981', bg: ['#064e3b', '#059669'], pose: '📼', tag: '#nostalgia #retro' },
    { id: 'tt_kebaya', judul: 'Tari Tradisional Modern', outfit: 'Kebaya / Batik Modern', warnaBaju: '#7c3aed', bg: ['#2e1065', '#9333ea'], pose: '🌺', tag: '#budaya #batik' },
    { id: 'tt_sporty', judul: 'Cardio Dance Workout', outfit: 'Sporty Gym Set', warnaBaju: '#06b6d4', bg: ['#083344', '#0891b2'], pose: '⚡', tag: '#workout #sehat' },
    { id: 'tt_denim', judul: 'Slowmo Senja Estetik', outfit: 'Jaket Denim Vintage', warnaBaju: '#2563eb', bg: ['#1e3a8a', '#f97316'], pose: '🌅', tag: '#estetik #senja' },
    { id: 'tt_cafe', judul: 'Joget Santai di Kafe', outfit: 'Kaos Polos Earth Tone', warnaBaju: '#78716c', bg: ['#292524', '#a8a29e'], pose: '☕', tag: '#ngopi #santai' },
    { id: 'tt_neon', judul: 'Shuffle Dance Malam', outfit: 'Varsity Neon Purple', warnaBaju: '#a855f7', bg: ['#09090b', '#7e22ce'], pose: '🎆', tag: '#shuffle #malam' },
    { id: 'tt_piyama', judul: 'Joget Gabut Sebelum Tidur', outfit: 'Piyama Pastel', warnaBaju: '#f472b6', bg: ['#4a044e', '#ec4899'], pose: '🌙', tag: '#gabut #fyp' }
  ];

  function siapkanTikTok(S) {
    S.dunia = S.dunia || {};
    S.dunia.sosmed = S.dunia.sosmed || { ig: 0, threads: 0, x: 0, fb: 0, tiktok: 0 };
    var sm = S.dunia.sosmed;
    if (typeof sm.tiktok !== 'number') sm.tiktok = 0;
    if (!Array.isArray(sm.tiktokVideos)) sm.tiktokVideos = [];
    if (typeof sm.tiktokSaldoRp !== 'number') sm.tiktokSaldoRp = 0;
    if (typeof sm.tiktokTotalCairRp !== 'number') sm.tiktokTotalCairRp = 0;
    if (typeof sm.tiktokSeq !== 'number') sm.tiktokSeq = 0;
    return sm;
  }

  function postTikTokJoget(S, captionKustom) {
    if (S.diri && S.diri.sakit) return 'Kamu sedang sakit! Istirahat & berobat dulu sebelum bikin video joget.';
    if (S.diri && (S.diri.stamina || 0) < 12) return 'Stamina kurang untuk joget (butuh minimal 12%).';
    var sm = siapkanTikTok(S);
    var idx = sm.tiktokSeq % GAYA_JOGET_TT.length;
    sm.tiktokSeq++;
    var gaya = GAYA_JOGET_TT[idx];
    var fol = sm.tiktok || 0;
    var efHp = (g.KK_DIRI && g.KK_DIRI.efekHp) ? g.KK_DIRI.efekHp(S) : { kontenBonus: 0 };
    var bonusHp = 1 + (efHp.kontenBonus || 0);
    var fyp = Math.random() < Math.min(0.32, 0.12 + (fol / 50000) * 0.12);
    var baseViews = Math.max(80, Math.round((120 + fol * (0.28 + Math.random() * 0.45)) * bonusHp));
    if (fyp) baseViews = Math.round(baseViews * (3.5 + Math.random() * 6.5) + 1200 + Math.floor(Math.random() * 4800));
    var likes = Math.max(8, Math.round(baseViews * (0.08 + Math.random() * 0.09)));
    var comments = Math.max(1, Math.round(likes * (0.04 + Math.random() * 0.05)));
    var folBaru = Math.max(1, Math.round(likes * (fyp ? 0.09 : 0.035)));
    sm.tiktok = fol + folBaru;
    if (S.diri) S.diri.stamina = Math.max(0, (S.diri.stamina || 50) - 10);
    var cap = String(captionKustom || '').trim() || (gaya.judul + ' · ' + gaya.outfit + ' ' + gaya.tag);
    var vid = {
      id: 'ttv_' + Date.now() + '_' + sm.tiktokSeq,
      hari: S.hari || 0,
      judul: gaya.judul,
      caption: cap,
      outfit: gaya.outfit,
      warnaBaju: gaya.warnaBaju,
      bg: gaya.bg,
      pose: gaya.pose,
      views: baseViews,
      likes: likes,
      comments: comments,
      folBaru: folBaru,
      fyp: fyp
    };
    sm.tiktokVideos.unshift(vid);
    if (sm.tiktokVideos.length > 36) sm.tiktokVideos.length = 36;
    if (fyp) sm.viralSampai = Math.max(sm.viralSampai || 0, (S.hari || 0) + 2);
    return {
      ok: true,
      video: vid,
      teks: '🎵 Video joget "' + gaya.judul + '" (Outfit: ' + gaya.outfit + ') diposting! 👁️ ' + baseViews.toLocaleString('id-ID') + ' views · ❤️ ' + likes.toLocaleString('id-ID') + ' · +' + folBaru.toLocaleString('id-ID') + ' followers' + (fyp ? ' 🔥 MASUK FYP!' : '!')
    };
  }

  var GIFT_TIKTOK = [
    { nama: '🌹 Mawar', koin: 1, minFol: 0 },
    { nama: '👍 Jempol', koin: 5, minFol: 0 },
    { nama: '🍦 Es Krim', koin: 10, minFol: 200 },
    { nama: '🧢 Topi Keren', koin: 99, minFol: 1000 },
    { nama: '🐕 Corgi', koin: 299, minFol: 5000 },
    { nama: '🏎️ Mobil Sport', koin: 1500, minFol: 25000 },
    { nama: '🦁 Singa', koin: 29999, minFol: 150000 }
  ];
  var CHAT_TT = [
    'Kakak keren banget bajunya hari ini! 😍',
    'Joget lagi dong kak, semangat live-nya! 🔥',
    'Halo dari Jakarta kak, izin tap-tap layar ❤️',
    'Baru mampir dari FYP langsung follow!',
    'Lagunya enak banget, lanjut terus kak 🙌',
    'Spill outfit-nya dong kak ✨'
  ];

  function mulaiLiveTikTok(S) {
    if (S.diri && S.diri.sakit) return 'Kamu sedang sakit! Istirahat dulu sebelum Live TikTok.';
    if (S.ojek && S.ojek.online) return 'Berhenti narik ojol dulu sebelum Live TikTok.';
    if (S.travel && S.travel.aktif) return 'Selesaikan Travel dulu sebelum Live TikTok.';
    var sm = siapkanTikTok(S);
    if (sm.tiktokLive && sm.tiktokLive.aktif) return 'Kamu sedang Live TikTok sekarang!';
    var fol = sm.tiktok || 0;
    var awalView = fol < 1000 ? (4 + Math.floor(Math.random() * 14))
      : fol < 10000 ? (22 + Math.floor(Math.random() * 65))
      : fol < 100000 ? (110 + Math.floor(Math.random() * 280))
      : (450 + Math.floor(Math.random() * 1200));
    sm.tiktokLive = {
      aktif: true,
      viewers: awalView,
      peak: awalView,
      likes: awalView * 4,
      koinTotal: 0,
      bersihRp: 0,
      folBaru: 0,
      ronde: 0,
      chat: [{ user: 'TikTok LIVE', msg: '🔴 Live dimulai! ' + awalView + ' penonton bergabung.' + (fol < 1000 ? ' (Di bawah 1.000 followers: hanya gift kecil/tap layar).' : ' (Potongan platform ~50%, 1 koin ≈ Rp125 bersih).') }]
    };
    return { ok: true, teks: '🔴 TikTok LIVE dimulai! ' + awalView + ' penonton langsung masuk.' };
  }

  function aksiLiveTikTok(S, aksi) {
    var sm = siapkanTikTok(S), lv = sm.tiktokLive;
    if (!lv || !lv.aktif) return 'Kamu sedang tidak Live TikTok.';
    if (S.diri && (S.diri.stamina || 0) < 6) return 'Stamina terlalu rendah untuk lanjut Live. Akhiri live & istirahat dulu.';
    var fol = sm.tiktok || 0;
    lv.ronde++;
    var mult = aksi === 'joget' ? 1.45 : aksi === 'battle' ? 1.65 : 1.05;
    var deltaV = fol < 1000 ? Math.floor((1 + Math.random() * 6) * mult)
      : fol < 10000 ? Math.floor((8 + Math.random() * 28) * mult)
      : Math.floor((30 + Math.random() * 120) * mult);
    lv.viewers = Math.max(3, lv.viewers + deltaV);
    lv.peak = Math.max(lv.peak, lv.viewers);
    lv.likes += Math.round(lv.viewers * (1.8 + Math.random() * 2.2));
    var fAdd = Math.max(1, Math.round((lv.viewers * 0.04) * (0.6 + Math.random() * 0.8)));
    lv.folBaru += fAdd;
    sm.tiktok = fol + fAdd;

    var koinRonde = 0, giftLogs = [];
    var elig = GIFT_TIKTOK.filter(function (gf) { return fol >= gf.minFol; });
    var nGift = fol < 1000 ? (Math.random() < 0.55 ? 1 : 0) : (1 + Math.floor(Math.random() * (fol >= 25000 ? 4 : 2)));
    for (var i = 0; i < nGift; i++) {
      var pick = elig[Math.min(elig.length - 1, Math.floor(Math.pow(Math.random(), 2.2) * elig.length))];
      if (pick) {
        var qty = pick.koin <= 10 ? (1 + Math.floor(Math.random() * 4)) : 1;
        koinRonde += pick.koin * qty;
        giftLogs.push(qty + '× ' + pick.nama + ' (' + (pick.koin * qty) + ' koin)');
      }
    }
    var dapatRp = Math.round(koinRonde * 125);
    lv.koinTotal += koinRonde;
    lv.bersihRp += dapatRp;
    sm.tiktokSaldoRp = (sm.tiktokSaldoRp || 0) + dapatRp;
    if (S.diri) S.diri.stamina = Math.max(0, (S.diri.stamina || 50) - (aksi === 'joget' ? 6 : 4));

    var hostAct = aksi === 'joget' ? '💃 Joget ikut request penonton!' : aksi === 'battle' ? '⚔️ PK Battle seru bareng kreator lain!' : '👋 Sapa & ngobrol santai bareng penonton!';
    lv.chat.push({ user: '@' + String(S.namaPemain || 'kamu').toLowerCase().replace(/\s+/g, ''), msg: hostAct, isHost: true });
    if (giftLogs.length) {
      lv.chat.push({ user: 'viewer_' + (100 + Math.floor(Math.random() * 899)), msg: 'Mengirim ' + giftLogs.join(', ') + ' (+Rp' + dapatRp.toLocaleString('id-ID') + ' bersih)!', isGift: true });
    } else {
      lv.chat.push({ user: 'warga_' + (10 + Math.floor(Math.random() * 89)), msg: CHAT_TT[Math.floor(Math.random() * CHAT_TT.length)] });
    }
    if (lv.chat.length > 20) lv.chat = lv.chat.slice(lv.chat.length - 20);
    return {
      ok: true,
      teks: '🔴 Live (' + lv.viewers.toLocaleString('id-ID') + ' penonton) · +' + fAdd + ' fol' + (dapatRp > 0 ? (' · 🎁 Gift +' + koinRonde + ' koin (Rp' + dapatRp.toLocaleString('id-ID') + ' bersih)') : ' · Penonton tap-tap layar ❤️')
    };
  }

  function akhiriLiveTikTok(S) {
    var sm = siapkanTikTok(S), lv = sm.tiktokLive;
    if (!lv || !lv.aktif) return 'Tidak sedang Live TikTok.';
    var ringkas = { peak: lv.peak, koin: lv.koinTotal, rp: lv.bersihRp, fol: lv.folBaru };
    sm.tiktokLive = null;
    return { ok: true, teks: '🏁 TikTok LIVE selesai! Puncak ' + ringkas.peak.toLocaleString('id-ID') + ' penonton · +' + ringkas.fol + ' followers · Total Gift ' + ringkas.koin.toLocaleString('id-ID') + ' koin (Rp' + ringkas.rp.toLocaleString('id-ID') + ' masuk Saldo TikTok).' };
  }

  function tarikKoinTikTok(S) {
    var sm = siapkanTikTok(S);
    if ((sm.tiktokSaldoRp || 0) < 50000) return 'Saldo Diamond TikTok minimal Rp50.000 untuk ditarik ke Rekening Bank (saat ini Rp' + Math.round(sm.tiktokSaldoRp || 0).toLocaleString('id-ID') + ').';
    var nom = Math.round(sm.tiktokSaldoRp);
    sm.tiktokSaldoRp = 0;
    sm.tiktokTotalCairRp = (sm.tiktokTotalCairRp || 0) + nom;
    if (g.KK_UANG && g.KK_UANG.tambahBank) g.KK_UANG.tambahBank(S, nom, 'Pencairan Saldo Diamond TikTok LIVE');
    else if (S.bank) S.bank.saldo = (S.bank.saldo || 0) + nom;
    return { ok: true, teks: '💸 Saldo TikTok LIVE Rp' + nom.toLocaleString('id-ID') + ' berhasil dicairkan ke Rekening Bank!' };
  }

  function siapkanSosmed(S) {
    if (!S) return null;
    if (!S.sosmedApp) {
      /* Pemain bebas memilih sosmed mana yang mau diinstal di HP-nya; default awal hanya Instagram terinstal */
      S.sosmedApp = {
        terinstal: { ig: true, tiktok: true, threads: false, x: false, fb: false },
        fotoSeq: 1,
        pilihanFotoIg: null,
        dipilihFotoIdx: 0,
        dipilihFotoList: [0]
      };
    }
    S.sosmedApp.terinstal = S.sosmedApp.terinstal || { ig: true, tiktok: true, threads: false, x: false, fb: false };
    if (S.sosmedApp.terinstal.tiktok == null) S.sosmedApp.terinstal.tiktok = true;
    if (!S.sosmedApp.fotoSeq) S.sosmedApp.fotoSeq = 1;
    if (!Array.isArray(S.sosmedApp.dipilihFotoList) || !S.sosmedApp.dipilihFotoList.length) S.sosmedApp.dipilihFotoList = [0];
    S.sosmedFeed = S.sosmedFeed || [];
    return S.sosmedApp;
  }

  function toggleInstalSosmed(S, platId) {
    var sa = siapkanSosmed(S);
    var p = SOSMED_LIST.filter(function (x) { return x.id === platId; })[0];
    if (!p) return 'Aplikasi sosial media tidak dikenal.';
    var aktif = !!sa.terinstal[platId];
    sa.terinstal[platId] = !aktif;
    return {
      ok: true,
      terinstal: !aktif,
      teks: !aktif ? ('📲 ' + p.nama + ' berhasil diinstal ke HP-mu!') : ('🗑️ ' + p.nama + ' berhasil di-uninstall dari HP-mu.')
    };
  }

  function togglePilihFotoIg(S, idx) {
    var sa = siapkanSosmed(S);
    var i = Math.max(0, Math.min(3, parseInt(idx, 10) || 0));
    var list = Array.isArray(sa.dipilihFotoList) ? sa.dipilihFotoList.slice() : [0];
    var pos = list.indexOf(i);
    if (pos >= 0) {
      if (list.length > 1) list.splice(pos, 1); /* minimal 1 foto terpilih */
    } else {
      list.push(i);
      list.sort(function (a, b) { return a - b; });
    }
    sa.dipilihFotoList = list;
    sa.dipilihFotoIdx = list[0];
    return list;
  }

  /* P85 (Fix #9): Generator 4 foto kontekstual otomatis sesuai lokasi karakter (Selfie Wajah Sendiri, Pose OOTD di Lokasi, Suasana Lokasi Saat Ini, & Candid Aktivitas) */
  function buatSelfieSvg(seq, S, modePose, bg1, bg2, bgElems) {
    var pr = (S && S.profil) || { gender: 'cewek', tampilan: {} };
    var isBoy = pr.gender === 'cowok';
    var tp = pr.tampilan || {};
    var kulitHex = tp.kulitHex || (isBoy ? '#f0c4a0' : '#f8dec8');
    var ramHex = tp.rambutHex || '#1e1922';
    var bajuHex = tp.baju || (g.KK_HIDUP && g.KK_HIDUP.warnaBajuAktif ? g.KK_HIDUP.warnaBajuAktif(S) : (isBoy ? '#1e40af' : '#ec4899'));
    if (!tp.kulitHex && g.KK_NYATA && g.KK_NYATA.karakterOpsi && g.KK_NYATA.karakterOpsi.kulit) {
      var klM = g.KK_NYATA.karakterOpsi.kulit.filter(function (x) { return x.id === tp.kulit; })[0];
      if (klM) kulitHex = klM.hex;
    }
    if (!tp.rambutHex && g.KK_NYATA && g.KK_NYATA.karakterOpsi && g.KK_NYATA.karakterOpsi.warnaRambut) {
      var rmM = g.KK_NYATA.karakterOpsi.warnaRambut.filter(function (x) { return x.id === tp.warnaRambut; })[0];
      if (rmM) ramHex = rmM.hex;
    }
    var gayaR = String(tp.rambut || (isBoy ? 'rapi' : 'panjang'));
    var gid = 'igself_' + seq;
    var dx = modePose === 'pose' ? 4 : 0;
    var dy = modePose === 'pose' ? 3 : 0;
    var hairBack = isBoy ? '' : (gayaR === 'hijab'
      ? '<path d="M26 52 Q26 24 50 24 Q74 24 74 52 Q74 74 68 96 L32 96 Q26 74 26 52 Z" fill="' + bajuHex + '" stroke="#2b1e22" stroke-width="1.3"/>'
      : '<path d="M28 48 Q25 72 31 94 L69 94 Q75 72 72 48 Q69 24 50 24 Q31 24 28 48 Z" fill="' + ramHex + '"/>');
    var hairFront = isBoy
      ? '<path d="M33 44 Q33 24 50 23 Q67 24 67 44 L63 38 Q56 32 50 36 Q44 32 37 38 Z" fill="' + ramHex + '" stroke="#2b1e22" stroke-width="1.1"/>'
      : (gayaR === 'hijab'
        ? '<path d="M34 48 Q35 28 50 28 Q65 28 66 48 Q60 35 50 35 Q40 35 34 48 Z" fill="' + bajuHex + '"/>'
        : '<path d="M32 48 Q32 24 50 24 Q68 24 68 48 L64 56 L62 42 Q55 43 50 40 Q45 43 38 42 L36 56 Z" fill="' + ramHex + '" stroke="#2b1e22" stroke-width="1.1"/>');
    var senyum = modePose === 'pose'
      ? '<path d="M44 58 Q50 64 56 58 Z" fill="#fff" stroke="#b95c68" stroke-width="1.2"/>'
      : '<path d="M45 59 Q50 63 55 59" fill="none" stroke="#b95c68" stroke-width="1.6" stroke-linecap="round"/>';
    var peace = modePose === 'pose'
      ? '<g transform="translate(68,66) rotate(-14)"><rect x="-4" y="0" width="8" height="10" rx="3" fill="' + kulitHex + '" stroke="#3b2826" stroke-width="1"/><line x1="-2" y1="0" x2="-4" y2="-9" stroke="' + kulitHex + '" stroke-width="2.6" stroke-linecap="round"/><line x1="2" y1="0" x2="4" y2="-9" stroke="' + kulitHex + '" stroke-width="2.6" stroke-linecap="round"/></g>'
      : '';
    return '<svg viewBox="0 0 100 100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + bg1 + '"/><stop offset="100%" stop-color="' + bg2 + '"/></linearGradient></defs>' +
      '<rect width="100" height="100" fill="url(#' + gid + ')"/>' + bgElems +
      '<g transform="translate(' + dx + ',' + dy + ')">' +
      hairBack +
      '<path d="M20 100 Q26 76 50 76 Q74 76 80 100 Z" fill="' + bajuHex + '" stroke="#2b1e22" stroke-width="1.2"/>' +
      '<rect x="44" y="64" width="12" height="15" rx="4" fill="' + kulitHex + '"/>' +
      '<path d="M35 46 Q35 66 50 70 Q65 66 65 46 Q65 27 50 27 Q35 27 35 46 Z" fill="' + kulitHex + '" stroke="#3b2826" stroke-width="1.3"/>' +
      '<circle cx="43.5" cy="49" r="2.6" fill="#23181a"/><circle cx="42.8" cy="48.2" r="0.9" fill="#fff"/>' +
      '<circle cx="56.5" cy="49" r="2.6" fill="#23181a"/><circle cx="55.8" cy="48.2" r="0.9" fill="#fff"/>' +
      '<ellipse cx="40" cy="54" rx="3" ry="1.5" fill="rgba(244,114,142,.28)"/><ellipse cx="60" cy="54" rx="3" ry="1.5" fill="rgba(244,114,142,.28)"/>' +
      senyum + hairFront + peace + '</g></svg>';
  }

  function buatSvgLokasi(seq, S, jenis) {
    var jam = Math.floor(((S && S.menit) || 600) % 1440 / 60);
    var malam = jam >= 18 || jam < 5, senja = jam >= 16 && jam < 18;
    var diRumah = S && S.diri && S.diri.posisi === 'kos';
    var gid = 'igloc_' + seq;
    var sky1 = malam ? '#0f172a' : senja ? '#f97316' : '#38bdf8';
    var sky2 = malam ? '#1e293b' : senja ? '#fde047' : '#bae6fd';
    var isi = '';
    if (diRumah && jenis === 'lokasi') {
      sky1 = '#f5e6d3'; sky2 = '#e2cbb0';
      isi = '<rect y="64" width="100" height="36" fill="#8b5a2b"/><rect x="14" y="16" width="32" height="28" rx="3" fill="' + (malam ? '#1e293b' : '#7dd3fc') + '" stroke="#78350f" stroke-width="2"/>' +
        '<rect x="52" y="48" width="40" height="22" rx="4" fill="#ef4444"/><rect x="56" y="44" width="14" height="7" rx="2" fill="#fff"/><circle cx="76" cy="20" r="6" fill="#fef08a"/>';
    } else if (jenis === 'lokasi') {
      isi = '<circle cx="76" cy="22" r="' + (malam ? 7 : 9) + '" fill="' + (malam ? '#fef9c3' : '#fde047') + '"/>' +
        '<rect x="6" y="34" width="18" height="40" fill="#334155"/><rect x="28" y="24" width="22" height="50" fill="#475569"/><rect x="54" y="38" width="16" height="36" fill="#334155"/><rect x="74" y="28" width="20" height="46" fill="#1e293b"/>' +
        '<rect y="72" width="100" height="28" fill="#1f2937"/><line x1="8" y1="86" x2="92" y2="86" stroke="#facc15" stroke-width="2.2" stroke-dasharray="9 6"/>';
    } else if (S && (S.motor || S.mobil) && !diRumah) {
      isi = '<circle cx="24" cy="22" r="8" fill="#fef08a"/><rect y="66" width="100" height="34" fill="#334155"/>' +
        '<rect x="26" y="48" width="48" height="20" rx="6" fill="' + (S.mobil ? '#2563eb' : '#dc2626') + '"/><circle cx="36" cy="70" r="7" fill="#111827" stroke="#cbd5e1" stroke-width="2"/><circle cx="64" cy="70" r="7" fill="#111827" stroke="#cbd5e1" stroke-width="2"/>';
    } else {
      sky1 = '#7c2d12'; sky2 = '#c2410c';
      isi = '<rect y="58" width="100" height="42" fill="#451a03"/><ellipse cx="50" cy="66" rx="26" ry="8" fill="#78350f"/>' +
        '<rect x="38" y="34" width="24" height="30" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><rect x="40" y="42" width="20" height="20" rx="2" fill="#92400e"/>' +
        '<path d="M46 28 Q44 22 48 18 M54 28 Q52 22 56 18" stroke="#fff" stroke-width="1.8" fill="none" opacity=".75"/>';
    }
    return '<svg viewBox="0 0 100 100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + sky1 + '"/><stop offset="100%" stop-color="' + sky2 + '"/></linearGradient></defs>' +
      '<rect width="100" height="100" fill="url(#' + gid + ')"/>' + isi + '</svg>';
  }

  function buat4FotoIg(S, paksaBaru) {
    var sa = siapkanSosmed(S);
    var diRumah = S && S.diri && S.diri.posisi === 'kos';
    var lokNama = diRumah
      ? ((g.KK_DIRI && g.KK_DIRI.tempat) ? g.KK_DIRI.tempat(S) : 'Kamar')
      : ((S && S.ojek && S.ojek.lokasi && S.ojek.lokasi.kecNama) || (S && S.kota) || 'Kota');
    var jam = Math.floor(((S && S.menit) || 600) % 1440 / 60);
    var malam = jam >= 18 || jam < 5;
    var lokKey = (diRumah ? 'R:' : 'L:') + lokNama + ':' + (malam ? 'M' : 'S');
    if (!paksaBaru && sa.pilihanFotoIg && sa.pilihanFotoIg.length === 4 && sa.fotoLokKey === lokKey) return sa.pilihanFotoIg;
    var bg1 = diRumah ? '#f5e6d3' : (malam ? '#0f172a' : '#38bdf8');
    var bg2 = diRumah ? '#d6b895' : (malam ? '#334155' : '#e0f2fe');
    var bgEl = diRumah
      ? '<rect x="10" y="12" width="26" height="22" rx="3" fill="' + (malam ? '#1e293b' : '#93c5fd') + '" opacity=".6"/>'
      : '<circle cx="82" cy="18" r="8" fill="#fef08a" opacity=".75"/><rect x="6" y="64" width="18" height="36" fill="#1e293b" opacity=".25"/><rect x="78" y="56" width="18" height="44" fill="#1e293b" opacity=".25"/>';
    var s1 = sa.fotoSeq++, s2 = sa.fotoSeq++, s3 = sa.fotoSeq++, s4 = sa.fotoSeq++;
    var out = [
      { id: 'igfoto_' + s1, seq: s1, kode: 'selfie', judul: '🤳 Selfie di ' + lokNama, captionDefault: 'Selfie santai dulu di ' + lokNama + ' 📸✨', svg: buatSelfieSvg(s1, S, 'selfie', bg1, bg2, bgEl) },
      { id: 'igfoto_' + s2, seq: s2, kode: 'pose', judul: '✨ OOTD & Pose', captionDefault: 'OOTD hari ini dari ' + lokNama + ', tetap semangat! 😊', svg: buatSelfieSvg(s2, S, 'pose', bg2, bg1, bgEl) },
      { id: 'igfoto_' + s3, seq: s3, kode: 'lokasi', judul: '📍 Suasana ' + lokNama, captionDefault: (diRumah ? 'Suasana santai di ' + lokNama + ' 🏠' : 'Pemandangan jalanan ' + lokNama + (malam ? ' malam ini 🌃' : ' hari ini ☀️')), svg: buatSvgLokasi(s3, S, 'lokasi') },
      { id: 'igfoto_' + s4, seq: s4, kode: 'momen', judul: diRumah ? '☕ Ngopi & Santai' : '🏍️ Momen di Jalan', captionDefault: diRumah ? 'Rehat sejenak ditemani kopi hangat ☕' : 'Keliling ' + lokNama + ' cari rezeki & cerita baru ✨', svg: buatSvgLokasi(s4, S, 'momen') }
    ];
    sa.pilihanFotoIg = out;
    sa.fotoLokKey = lokKey;
    sa.dipilihFotoIdx = 0;
    sa.dipilihFotoList = [0];
    return out;
  }

  var KOMEN_POS = [
    'Keren banget kak! 🔥', 'Wah estetik banget nih 😍', 'Semangat terus ya!',
    'Boleh kenalan gak kak? 😊', 'Suka banget sama postingannya!', 'Kapan-kapan ngopi bareng yuk ☕',
    'Relate banget ini sih 😂', 'Mantap banget vibes-nya!', 'Follback dong kak 🙌', 'Keren, sukses terus ya!'
  ];

  function postSosmedNyata(S, platId, teksInput, fotoIdxOrList) {
    var sa = siapkanSosmed(S);
    if (!sa.terinstal[platId]) return 'Instal aplikasi ini dulu sebelum memposting.';
    var fotoObjs = [];
    var teks = String(teksInput || '').replace(/^\s+|\s+$/g, '').slice(0, 180);
    if (platId === 'ig') {
      var listF = buat4FotoIg(S, false);
      var idxs = Array.isArray(fotoIdxOrList) ? fotoIdxOrList
        : (typeof fotoIdxOrList === 'number' ? [fotoIdxOrList] : (Array.isArray(sa.dipilihFotoList) && sa.dipilihFotoList.length ? sa.dipilihFotoList : [sa.dipilihFotoIdx || 0]));
      idxs.forEach(function (ix) {
        var f = listF[Math.max(0, Math.min(3, parseInt(ix, 10) || 0))];
        if (f && fotoObjs.indexOf(f) < 0) fotoObjs.push(f);
      });
      if (!fotoObjs.length) fotoObjs.push(listF[0]);
      if (!teks) teks = fotoObjs[0].captionDefault;
      /* Langsung generate 4 foto baru agar postingan berikutnya selalu segar & tidak pernah sama */
      buat4FotoIg(S, true);
    } else {
      if (!teks) {
        var contoh = [
          'Hari ini jalanan lumayan lancar, semoga rezeki lancar juga! ✨',
          'Baru selesai istirahat, lanjut semangat lagi buat target bulan ini 💪',
          'Ada rekomendasi kuliner enak di sekitar sini gak ya? 🍜',
          'Kadang capek di jalan, tapi tetap bersyukur bisa terus maju.'
        ];
        teks = contoh[Math.floor(Math.random() * contoh.length)];
      }
    }

    var so = (S.dunia && S.dunia.sosmed) ? S.dunia.sosmed : (S.dunia = S.dunia || {}, S.dunia.sosmed = { ig: 0, threads: 0, x: 0, fb: 0, tiktok: 0 });
    var efHp = (g.KK_DIRI && g.KK_DIRI.efekHp) ? g.KK_DIRI.efekHp(S) : { kontenBonus: 0 };
    var efWf = (g.KK_DIRI && g.KK_DIRI.efekWifi) ? g.KK_DIRI.efekWifi(S) : { aktif: false, bonusStream: 0 };
    var bnsKec = (S.profil && S.profil.gender === 'cewek' && g.KK_DIRI && g.KK_DIRI.skorKecantikan) ? Math.max(0, (g.KK_DIRI.skorKecantikan(S) - 55) * 0.006) : 0;
    var bonus = (1 + (efHp.kontenBonus || 0) + (efWf.aktif ? efWf.bonusStream * 0.5 : 0) + bnsKec) * (fotoObjs.length > 1 ? (1 + (fotoObjs.length - 1) * 0.12) : 1);
    /* P86 (Fix #1): Pertumbuhan sosmed realistis + unsur takdir (viral tidak selalu menguntungkan) */
    var rollTakdir = Math.random();
    var teksViral = '';
    var multTakdir = 0.6 + Math.random() * 0.7;
    if (rollTakdir < 0.05) {
      /* Viral Positif! */
      multTakdir = 3.2 + Math.random() * 2.5;
      so.viralSampai = (S.hari || 0) + 2;
      teksViral = ' 🔥 Postinganmu masuk FYP/Explore secara tak terduga!';
    } else if (rollTakdir > 0.96) {
      /* Viral Kontroversi / Nyinyir: ramai tapi bikin stres & reputasi tertekan */
      multTakdir = 1.9;
      if (S.eko) S.eko.reputasi = Math.max(15, (S.eko.reputasi || 68) - 4);
      if (g.KK_HIDUP && g.KK_HIDUP.ubahStres) g.KK_HIDUP.ubahStres(S, 8);
      teksViral = ' ⚠️ Ramai diperdebatkan netizen — views naik, tapi komentar pedas bikin sedikit stres.';
    }
    var suka = Math.max(3, Math.round((5 + Math.floor(Math.random() * 26) + (so[platId] || 0) * 0.04) * bonus * multTakdir));
    var baruFol = Math.max(1, Math.round((1 + Math.floor(Math.random() * 6)) * bonus * multTakdir));
    so[platId] = (so[platId] || 0) + baruFol;

    /* Reaksi nyata dari kenalan baru di sekitar (termasuk lawan jenis) */
    var gPem = (S.profil && S.profil.gender) || 'cowok';
    var lawan = gPem === 'cowok' ? 'cewek' : 'cowok';
    var seedR = (S.hari || 0) * 43 + sa.fotoSeq * 11 + (S.sosmedFeed || []).length * 7;
    var komentator = ambilSampel(lawan, 3, seedR, null, S).concat(ambilSampel(gPem, 1, seedR + 17, null, S));
    var reaksi = komentator.map(function (c, ix) {
      return {
        npcId: c.id,
        nama: c.nama,
        gender: c.gender,
        usia: c.usia,
        kerja: c.kerja,
        tampilan: c.tampilan,
        teks: KOMEN_POS[(seedR + ix * 3) % KOMEN_POS.length]
      };
    });

    S.sosmedFeed = S.sosmedFeed || [];
    var postItem = {
      id: 'post_' + Date.now().toString(36) + '_' + (sa.fotoSeq || 1),
      hari: S.hari || 0,
      plat: platId,
      penulis: S.namaPemain || 'Kamu',
      milikPemain: true,
      teks: teks,
      fotoSvg: fotoObjs.length ? fotoObjs[0].svg : null,
      fotoList: fotoObjs.map(function (f) { return { id: f.id, judul: f.judul, svg: f.svg }; }),
      fotoJudul: fotoObjs.length ? fotoObjs[0].judul : '',
      suka: suka,
      reaksi: reaksi
    };
    S.sosmedFeed.unshift(postItem);
    if (S.sosmedFeed.length > 30) S.sosmedFeed.length = 30;
    return {
      ok: true,
      post: postItem,
      baru: baruFol,
      suka: suka,
      teks: '✅ Berhasil posting' + (fotoObjs.length > 1 ? (' ' + fotoObjs.length + ' foto') : '') + ' di ' + (platId.toUpperCase()) + '! ❤️ ' + suka + ' suka, +' + baruFol + ' pengikut & ' + reaksi.length + ' komentar!' + (teksViral || '')
    };
  }

  /* ==========================================================================
     BAGIAN 4: MICHAT — SAKELAR ONLINE JASA + TARIF REWARD (NON-EKSPLISIT)
     ========================================================================== */
  var PILIHAN_TARIF_MC = [300000, 500000, 750000, 1000000, 1500000, 2500000, 5000000];

  /* P113: jasa berbayar (MiChat/tawaran) hanya untuk karakter cewek; cowok tidak bisa jadi sumber uang instan */
  function bolehJasa(S) { return !!(S && S.profil && S.profil.gender === 'cewek'); }
  var TOLAK_JASA = 'Jasa berbayar ini hanya tersedia untuk karakter cewek.';

  function siapkanMichat(S) {
    if (!S) return null;
    if (!S.michatJasa) {
      S.michatJasa = {
        terdaftar: false,
        online: false,
        tarif: 500000,
        orderMasuk: null,
        totalOrder: 0,
        totalHasil: 0,
        cekJam: -1
      };
    }
    return S.michatJasa;
  }

  function daftarJasaMichat(S, tarif) {
    if (!bolehJasa(S)) return TOLAK_JASA;
    var mc = siapkanMichat(S);
    mc.terdaftar = true;
    if (tarif && tarif >= 100000) mc.tarif = Math.min(10000000, Math.round(tarif / 50000) * 50000);
    return { ok: true, teks: '💚 Profil Jasa MiChat aktif dengan tarif Rp' + mc.tarif.toLocaleString('id-ID') + '/sesi! Nyalakan tuas Online untuk mulai menerima notifikasi order.' };
  }

  function aturTarifMichat(S, tarif) {
    if (!bolehJasa(S)) return TOLAK_JASA;
    var mc = siapkanMichat(S);
    mc.tarif = Math.max(150000, Math.min(10000000, Math.round((+tarif || 500000) / 50000) * 50000));
    return { ok: true, tarif: mc.tarif, teks: '💰 Tarif MiChat diatur ke Rp' + mc.tarif.toLocaleString('id-ID') + '/sesi.' };
  }

  function toggleOnlineMichat(S) {
    if (!bolehJasa(S)) return TOLAK_JASA;
    var mc = siapkanMichat(S);
    if (!mc.terdaftar) mc.terdaftar = true;
    mc.online = !mc.online;
    if (!mc.online) mc.orderMasuk = null;
    return {
      ok: true,
      online: mc.online,
      teks: mc.online
        ? '🟢 Status MiChat ONLINE! Kamu akan menerima notifikasi saat ada klien memakai jasamu (Tarif Rp' + mc.tarif.toLocaleString('id-ID') + ').'
        : '⚪ Status MiChat OFFLINE. Notifikasi order dihentikan.'
    };
  }

  /* P85 (Fix #4): Jeda realistis tersembunyi antar order MiChat berdasarkan tarif (300rb: ~3-7x/bln, 5jt: sangat langka) */
  function hitungJedaHariMichat(tarif, karisma) {
    var bonusKar = Math.min(0.28, (karisma || 0) * 0.0025);
    var minH, maxH;
    if (tarif <= 350000) { minH = 3; maxH = 8; }        /* ~3-7 kali/bulan di hari acak */
    else if (tarif <= 750000) { minH = 5; maxH = 12; }  /* ~2-5 kali/bulan */
    else if (tarif <= 1500000) { minH = 9; maxH = 18; } /* ~1-3 kali/bulan */
    else if (tarif <= 2500000) { minH = 14; maxH = 26; }/* ~1-2 kali/bulan */
    else { minH = 20; maxH = 38; }                      /* 3.5jt-5jt: sangat langka VIP */
    var jeda = minH + Math.floor(Math.random() * (maxH - minH + 1));
    return Math.max(2, Math.round(jeda * (1 - bonusKar)));
  }

  function cekOrderMichat(S, paksa) {
    var mc = siapkanMichat(S);
    if (mc && !bolehJasa(S)) { mc.online = false; mc.orderMasuk = null; return null; }
    if (!mc || !mc.terdaftar || !mc.online) return null;
    if (mc.orderMasuk) return mc.orderMasuk;
    if ((S.ojek && S.ojek.trip) || S.transit || S.hbRun || S.kerjaRun || S.aktAnim) return null;

    var kar = (g.KK_REAL && g.KK_REAL.karismaTotal) ? g.KK_REAL.karismaTotal(S) : 30;
    if (!paksa) {
      if (mc.hariOrderBerikut == null || mc.hariOrderBerikut < 0) {
        mc.hariOrderBerikut = (S.hari || 0) + hitungJedaHariMichat(mc.tarif || 500000, kar);
        mc.jamOrderBerikut = 10 + Math.floor(Math.random() * 12);
        return null;
      }
      var jamNow = Math.floor(((S.menit || 0) % 1440) / 60);
      if ((S.hari || 0) < mc.hariOrderBerikut) return null;
      if ((S.hari || 0) === mc.hariOrderBerikut && jamNow < (mc.jamOrderBerikut || 11)) return null;
      var slotMenit = (S.hari || 0) * 1440 + Math.floor((S.menit || 0) / 30);
      if (mc.cekJam === slotMenit) return null;
      mc.cekJam = slotMenit;
      /* Jadwalkan klien berikutnya setelah order ini muncul */
      mc.hariOrderBerikut = (S.hari || 0) + hitungJedaHariMichat(mc.tarif || 500000, kar);
      mc.jamOrderBerikut = 10 + Math.floor(Math.random() * 12);
    }

    var gPem = (S.profil && S.profil.gender) || 'cowok';
    var lawan = gPem === 'cowok' ? 'cewek' : 'cowok';
    var seedMc = (S.hari || 0) * 31 + (mc.totalOrder || 0) * 17 + 9;
    var klien = ambilSampel(lawan, 1, seedMc, null, S)[0];
    var lokasi = ['Hotel Bintang 3', 'Apartemen Pusat Kota', 'Hotel Bintang 5', 'Penginapan Privat'][Math.floor(Math.random() * 4)];
    mc.orderMasuk = {
      id: 'mco_' + seedMc + '_' + klien.id,
      npcId: klien.id,
      nama: klien.nama,
      gender: klien.gender,
      usia: klien.usia,
      kerja: klien.kerja,
      tampilan: klien.tampilan,
      tarif: mc.tarif,
      lokasi: lokasi,
      pesan: '"Halo, aku lihat kamu lagi online di MiChat. Bisa ketemuan di ' + lokasi + '? Tarif Rp' + mc.tarif.toLocaleString('id-ID') + ' langsung kubayar setelah selesai."'
    };
    return mc.orderMasuk;
  }

  function tolakOrderMichat(S) {
    var mc = siapkanMichat(S);
    if (!mc.orderMasuk) return 'Tidak ada order masuk.';
    var nm = mc.orderMasuk.nama;
    mc.orderMasuk = null;
    return { ok: true, teks: 'Order dari ' + nm + ' dilewati.' };
  }

  function daftarProfilMichatLawanJenis(S) {
    var gPem = (S.profil && S.profil.gender) || 'cowok';
    var lawan = gPem === 'cowok' ? 'cewek' : 'cowok';
    var seed = (S.hari || 0) * 17 + 9;
    var list = ambilSampel(lawan, 8, seed, null, S);
    var tarifSet = [250000, 350000, 400000, 500000, 650000, 850000, 1200000, 1500000];
    return list.map(function (c, i) {
      return {
        id: 'mc_' + c.id,
        npcId: c.id,
        nama: c.nama,
        gender: c.gender,
        usia: c.usia,
        jarak: Math.round((0.5 + ((i * 7 + (S.hari || 0)) % 28) * 0.1) * 10) / 10,
        tarif: tarifSet[i % tarifSet.length],
        rating: Math.round((4.6 + (i % 5) * 0.1) * 10) / 10,
        bio: c.kerja + ' · ' + c.bio,
        tampilan: c.tampilan
      };
    });
  }

  /* P273: Sistem Cowok Menggoda & Mendekati Karakter Cewek dengan berbagai cara untuk mendapatkan HB */
  var SKENARIO_GODA_COWOK = [
    { gaya: 'Eksekutif di Kafe', kerja: 'Manajer Bank', tawarUang: 350000, dialog: '"Hai cantik, sendirian aja? Boleh aku traktir kopi & makan malam? Kalau cocok, nanti malam kita santai bareng di hotel yuk 😉"' },
    { gaya: 'Pengusaha Sultan', kerja: 'Pengusaha Properti', tawarUang: 1500000, dialog: '"Kamu manis banget sih. Ini ada uang jajan Rp1,5jt buat belanja, mau temani aku malam ini di penthouse? 🔥"' },
    { gaya: 'Pria Tampan di Mall', kerja: 'Arsitek', tawarUang: 250000, dialog: '"Permisi, dari tadi aku perhatiin kamu paling mempesona di sini. Boleh kenalan & jalan bareng? Aku jemput pakai mobilku ya."' },
    { gaya: 'Kenalan Gym / Tetangga', kerja: 'Personal Trainer', tawarUang: 0, dialog: '"Body kamu makin bagus aja nih! Habis ini mampir ke apartemenku yuk, aku pijitin sekalian kita ngobrol berdua 😏"' },
    { gaya: 'DM Genit Sosmed', kerja: 'Content Creator', tawarUang: 200000, dialog: '"Halo kak, foto kamu di IG/TikTok bikin aku nggak bisa tidur. Ketemuan yuk hari ini, aku traktir apa aja asal bisa berduaan ❤️"' },
    { gaya: 'Klien / Rekan Kerja', kerja: 'Pengacara', tawarUang: 500000, dialog: '"Kerjaan kamu keren banget, orangnya juga cantik. Malam ini free nggak? Aku booking kamar VIP biar kita bisa lebih dekat."' }
  ];
  var NAMA_COWOK_GODA = ['Rendi Pratama', 'Alvaro Wijaya', 'Dimas Saputra', 'Kevin Gunawan', 'Fajar Nugroho', 'Reza Mahendra', 'Bagas Kusuma', 'Riko Santoso', 'Andre Setiawan', 'Hendra Wijaya', 'Bima Aditya', 'Davin Prakoso'];

  function cekGodaanCowokCewek(S, paksa) {
    if (!S || !S.profil || S.profil.gender !== 'cewek') return null;
    if (S.penjara && S.penjara.aktif) return null;
    var usiaP = (g.KK_KAL && g.KK_KAL.usia) ? g.KK_KAL.usia(S.hari || 0, S.profil.tglLahir) : 22;
    if (usiaP < 18) return null;
    if (!paksa && S.godaanCowok && S.godaanCowok.hari === (S.hari || 0)) return S.godaanCowok;
    if (!paksa && S._godaanCekHari === (S.hari || 0)) return S.godaanCowok || null;
    S._godaanCekHari = S.hari || 0;
    if (!paksa && Math.random() > 0.48) return null;
    var sk = SKENARIO_GODA_COWOK[Math.floor(Math.random() * SKENARIO_GODA_COWOK.length)];
    var nm = (g.KK_NAMA && g.KK_NAMA.acak) ? g.KK_NAMA.acak(S, { gender: 'cowok' }) : NAMA_COWOK_GODA[Math.floor(Math.random() * NAMA_COWOK_GODA.length)];
    var usiaC = 23 + Math.floor(Math.random() * 14);
    var tpC = (g.KK_ADEGAN && g.KK_ADEGAN.tampilanDariNama) ? g.KK_ADEGAN.tampilanDariNama(nm, 'cowok') : null;
    S.godaanCowok = {
      id: 'goda_' + Date.now() + '_' + Math.floor(Math.random() * 999),
      nama: nm,
      usia: usiaC,
      kerja: sk.kerja,
      gaya: sk.gaya,
      dialog: sk.dialog,
      tawarUang: sk.tawarUang,
      tampilan: tpC,
      hari: S.hari || 0
    };
    return S.godaanCowok;
  }

  function responGodaanCowok(S, pilihan) {
    var gd = S && S.godaanCowok;
    if (!gd) return 'Tidak ada cowok yang sedang mendekatimu saat ini.';
    S.godaanCowok = null;
    if (pilihan === 'tolak') {
      if (S.eko) S.eko.reputasi = Math.min(100, (S.eko.reputasi || 68) + 1);
      return { ok: true, teks: '🚫 Kamu menolak godaan ' + gd.nama + ' dengan tegas.' };
    }
    var thnL = (g.KK_KAL ? g.KK_KAL.tgl(S.hari || 0).y : 2020) - gd.usia;
    var kotaSkrg = (g.KK_DIRI && g.KK_DIRI.kabDi && g.KK_DIRI.kabDi(S)) || (S.rumah && S.rumah.wilayah && S.rumah.wilayah.kabId) || S.kota || 'jakarta';
    S.teman = S.teman || [];
    var tm = S.teman.filter(function (t) { return t.nama === gd.nama && t.gender === 'cowok'; })[0];
    if (!tm) {
      tm = {
        id: 'tm_' + Date.now().toString(36) + Math.floor(Math.random() * 999),
        nama: gd.nama,
        gender: 'cowok',
        peran: 'teman',
        kerja: gd.kerja,
        gajiBln: gd.tawarUang >= 1000000 ? 25000000 : 9500000,
        uang: gd.tawarUang >= 1000000 ? 45000000 : 12000000,
        tglLahir: thnL + '-06-15',
        hubungan: pilihan === 'terima_hb' ? 76 : 55,
        perasaan: pilihan === 'terima_hb' ? 82 : 68,
        hb: 85,
        hbSkill: 55 + Math.floor(Math.random() * 30),
        kabId: kotaSkrg,
        tampilan: gd.tampilan || null,
        interaksiHari: -1
      };
      S.teman.unshift(tm);
    } else {
      tm.kabId = kotaSkrg;
      tm.hubungan = Math.min(100, (tm.hubungan || 50) + (pilihan === 'terima_hb' ? 18 : 10));
      tm.perasaan = Math.min(100, (tm.perasaan || 50) + 15);
    }
    if (pilihan === 'kenalan') {
      return { ok: true, teks: '🤝 Kamu menerima ajakan kenalan ' + gd.nama + ' (' + gd.kerja + '). Dia masuk ke daftar Temanmu!' };
    }
    if (pilihan === 'terima_hb') {
      return {
        ok: true,
        mulaiHbTemanId: tm.id,
        rewardUang: gd.tawarUang || 0,
        teks: '🔥 Kamu menerima godaan & ajakan ' + gd.nama + ' (' + gd.gaya + ')' + (gd.tawarUang ? (' + hadiah/traktiran Rp' + gd.tawarUang.toLocaleString('id-ID')) : '') + '!'
      };
    }
    return 'Pilihan tidak dikenal.';
  }

  /* ---------- P275 (#2): Sistem Gosip, Reputasi & Risiko Ketahuan Pasangan ---------- */
  function pasanganResmiAktif(S) {
    if (!S) return null;
    var kel = S.keluarga || [];
    for (var i = 0; i < kel.length; i++) {
      var k = kel[i];
      if ((k.peran === 'istri' || k.peran === 'suami') && !k.cerai && !k.meninggal) {
        return { tipe: 'nikah', id: k.id, nama: k.nama || (k.peran === 'istri' ? 'Istri' : 'Suami'), obj: k };
      }
    }
    var tm = S.teman || [];
    for (var j = 0; j < tm.length; j++) {
      if (tm[j].peran === 'pacar') {
        return { tipe: 'pacar', id: tm[j].id, nama: tm[j].nama || 'Pacar', obj: tm[j] };
      }
    }
    return null;
  }

  function isLokasiPublikHb(lokasiObj, konteks) {
    if (lokasiObj && typeof lokasiObj === 'object') {
      var lid = String(lokasiObj.id || '').toLowerCase();
      var lv = String(lokasiObj.varian || '').toLowerCase();
      /* Lokasi privat tertutup (rumah/kamar/kamar mandi/balkon/hotel/penginapan/villa/rooftop penthouse) -> 0% gosip tetangga! */
      if (lokasiObj.diRumah) return false;
      if (lid === 'kamar' || lid === 'mandi' || lid === 'balkon' || lid === 'melati' || lid === 'hotel3' || lid === 'hotel5' || lid === 'villa' || lid === 'rooftop' || lid === 'kamarinap') return false;
      if (lv === 'kamar' || lv === 'mandi' || lv === 'balkon' || lv === 'hotel' || lv === 'villa' || lv === 'rooftop') return false;
      /* Hanya tempat terbuka/umum (pantai, bioskop, parkiran mobil) yang berisiko kecil terlihat orang */
      return (lid === 'pantai' || lid === 'bioskop' || lid === 'mobil' || lv === 'pantai' || lv === 'bioskop' || lv === 'mobil');
    }
    var kt = String(konteks || '').toLowerCase();
    return /pantai|bioskop|parkiran|mobil/.test(kt) && !/hotel|penginapan|kamar|villa|rumah|mandi|penthouse/.test(kt);
  }

  function catatHbDiamDiam(S, namaPartner, konteks, lokasiObj) {
    if (!S) return null;
    var pas = pasanganResmiAktif(S);
    if (!pas) return null;
    /* Aman untuk semua istri/suami sah (mendukung poligami) */
    var nmLow = String(namaPartner || '').toLowerCase();
    var kelAll = S.keluarga || [];
    for (var ii = 0; ii < kelAll.length; ii++) {
      var klI = kelAll[ii];
      if ((klI.peran === 'istri' || klI.peran === 'suami') && !klI.cerai && !klI.meninggal) {
        if (nmLow && nmLow === String(klI.nama || '').toLowerCase()) return null;
      }
    }
    if (nmLow && nmLow === String(pas.nama || '').toLowerCase()) return null;
    /* P287 FIX: Di tempat privat (rumah, kamar, hotel, penginapan, villa, rooftop penthouse) -> 0% gosip tetangga & 0% melapor! */
    if (!isLokasiPublikHb(lokasiObj, konteks)) return null;
    /* Di tempat umum/terbuka pun hanya peluang kecil (18%) ada kenalan yg kebetulan melihat, bukan tiap kali langsung gosip! */
    if (Math.random() >= 0.18) return null;
    S.gosip = S.gosip || { skor: 0, riwayat: [], drama: null };
    S.gosip.skor = Math.min(100, (S.gosip.skor || 0) + 12);
    S.gosip.riwayat = S.gosip.riwayat || [];
    S.gosip.riwayat.unshift({ hari: S.hari || 0, dengan: namaPartner || 'Seseorang', konteks: konteks || 'Terlihat di tempat umum' });
    if (S.gosip.riwayat.length > 15) S.gosip.riwayat.pop();
    var pesan = null;
    if (S.gosip.skor >= 40 && S.eko) {
      var turunRep = S.gosip.skor >= 75 ? 3 : 1;
      S.eko.reputasi = Math.max(0, (S.eko.reputasi || 65) - turunRep);
      pesan = '🗣️ Ada kenalan melihatmu di tempat umum (Kecurigaan ' + S.gosip.skor + '%, Reputasi -' + turunRep + ').';
    }
    var peluangKetahuan = S.gosip.skor >= 45 ? Math.min(0.35, 0.08 + S.gosip.skor * 0.0025) : 0;
    if (!S.gosip.drama && peluangKetahuan > 0 && Math.random() < peluangKetahuan) {
      S.gosip.drama = {
        pasanganId: pas.id,
        pasanganNama: pas.nama,
        pasanganTipe: pas.tipe,
        dengan: namaPartner || 'Seseorang',
        konteks: konteks || 'Terlihat di tempat umum',
        hari: S.hari || 0
      };
      pesan = '🚨 KEPERGOK DI TEMPAT UMUM! ' + pas.nama + ' mendengar kabar kamu terlihat berduaan dengan ' + (namaPartner || 'orang lain') + '! Selesaikan di aplikasi Teman.';
    }
    return { skor: S.gosip.skor, drama: S.gosip.drama, pesan: pesan };
  }

  function responDramaGosip(S, pilihan) {
    if (!S || !S.gosip || !S.gosip.drama) return 'Tidak ada drama rumah tangga/gosip yang perlu diselesaikan.';
    var dr = S.gosip.drama;
    var pas = pasanganResmiAktif(S);
    S.gosip.drama = null;
    if (pilihan === 'minta_maaf') {
      var biayaBujuk = 250000;
      var terbayar = false;
      if (S.uang && (S.uang.dompet || 0) >= biayaBujuk) { S.uang.dompet -= biayaBujuk; terbayar = true; }
      else if (S.bank && (S.bank.saldo || 0) >= biayaBujuk) { S.bank.saldo -= biayaBujuk; terbayar = true; }
      S.gosip.skor = Math.max(0, (S.gosip.skor || 0) - 25);
      if (pas && pas.obj) {
        if (pas.tipe === 'nikah') pas.obj.bahagia = Math.max(15, (pas.obj.bahagia || 65) - (terbayar ? 16 : 26));
        else pas.obj.hubungan = Math.max(15, (pas.obj.hubungan || 65) - (terbayar ? 18 : 28));
      }
      return { ok: true, teks: '🙏 Kamu meminta maaf dengan tulus kepada ' + dr.pasanganNama + (terbayar ? ' sambil membelikan hadiah penenang Rp250rb.' : '.') + ' Hubungan sempat renggang tapi drama mereda.' };
    }
    if (pilihan === 'bantah') {
      if (Math.random() < 0.45) {
        S.gosip.skor = Math.max(0, (S.gosip.skor || 0) - 10);
        return { ok: true, teks: '🎭 Kamu membantah keras & ' + dr.pasanganNama + ' akhirnya percaya itu cuma gosip miring.' };
      }
      if (pas && pas.obj) {
        if (pas.tipe === 'nikah') pas.obj.bahagia = Math.max(5, (pas.obj.bahagia || 60) - 38);
        else pas.obj.hubungan = Math.max(5, (pas.obj.hubungan || 60) - 42);
      }
      if (S.eko) S.eko.reputasi = Math.max(0, (S.eko.reputasi || 60) - 6);
      return { ok: true, teks: '💥 Ketahuan bohong! ' + dr.pasanganNama + ' makin murka, hubungan anjlok & reputasi -6!' };
    }
    if (pilihan === 'putus_cerai') {
      S.gosip.skor = 0;
      if (S.eko) S.eko.reputasi = Math.max(0, (S.eko.reputasi || 60) - 5);
      if (pas && pas.obj) {
        if (pas.tipe === 'pacar') {
          pas.obj.peran = 'teman';
          pas.obj.hubungan = Math.max(10, (pas.obj.hubungan || 50) - 45);
          return { ok: true, teks: '💔 Kamu mengaku jujur dan sepakat putus dengan ' + dr.pasanganNama + '.' };
        }
        pas.obj.cerai = true;
        pas.obj.tglCerai = S.hari || 0;
        return { ok: true, teks: '⚖️ Kamu mengaku jujur dan rumah tangga dengan ' + dr.pasanganNama + ' resmi berakhir cerai.' };
      }
      return { ok: true, teks: '💔 Drama gosip ditutup dengan perpisahan.' };
    }
    return 'Pilihan tidak dikenal.';
  }

  /* ---------- P275 (#3): Pengawal / Bodyguard & Blokir Penguntit (Stalker) ---------- */
  var SKENARIO_PENGUNTIT = [
    { gaya: 'Fans Fanatik TikTok', bahaya: 'Tinggi', pesan: '"Aku tahu alamat rumahmu dari background video jogetmu! Keluar dong, aku udah nunggu di depan gang!"' },
    { gaya: 'Penguntit OnlyFans', bahaya: 'Tinggi', pesan: '"Aku pelanggan setiamu! Jangan blokir aku, malam ini aku mau ketemu langsung di depan rumahmu!"' },
    { gaya: 'Cowok Obsesif di Parkiran', bahaya: 'Sedang', pesan: '"Kenapa pesan aku nggak dibalas? Aku ikutin kamu dari mall tadi lho, ayo naik mobilku sebentar."' },
    { gaya: 'Hater & Doxxer Sosmed', bahaya: 'Sedang', pesan: '"Awas ya, kalau nggak mau ketemuan aku sebar nomor HP & foto kamu ke grup warga!"' },
    { gaya: 'Paparazzi / Penguntit Kafe', bahaya: 'Sedang', pesan: '"Halo seleb, dari pagi aku fotoin aktivitasmu. Kasih perhatian dong biar fotonya nggak aku sebar!"' }
  ];
  var NAMA_BODYGUARD = ['Bang Tigor (Eks Marinir)', 'Raka Pratama (VIP Security)', 'Darmawan (Bodyguard Pro)', 'Hendrik (Pengawal Elit)'];
  var PAKET_BODYGUARD = {
    reguler: { id: 'reguler', nama: 'Bodyguard Harian', tarif: 300000, ket: 'Halau penguntit & jaga keamanan harian' },
    vip: { id: 'vip', nama: 'Pengawal VIP 24 Jam', tarif: 750000, ket: 'Perlindungan total anti-stalker + karisma & reputasi +2/hari' }
  };

  function aturBodyguard(S, aksi, paketId) {
    if (!S) return 'Gagal.';
    if (aksi === 'berhenti') {
      if (!S.bodyguard || !S.bodyguard.aktif) return 'Kamu belum menyewa bodyguard.';
      var nmB = S.bodyguard.nama || 'Bodyguard';
      S.bodyguard = { aktif: false };
      return { ok: true, teks: '🕶️ Kontrak ' + nmB + ' dihentikan.' };
    }
    var pk = PAKET_BODYGUARD[paketId] || PAKET_BODYGUARD.reguler;
    var saldoD = (S.uang && S.uang.dompet) || 0, saldoB = (S.uang && S.uang.bank) || 0;
    if (saldoD + saldoB < pk.tarif) return 'Uang tidak cukup (butuh Rp' + pk.tarif.toLocaleString('id-ID') + '/hari).';
    if (saldoD >= pk.tarif) S.uang.dompet -= pk.tarif;
    else { var sisa = pk.tarif - saldoD; S.uang.dompet = 0; S.uang.bank -= sisa; }
    var nmBg = (g.KK_NAMA && g.KK_NAMA.acak) ? (g.KK_NAMA.acak(S, { gender: 'cowok' }) + ' (' + (pk.id === 'vip' ? 'VIP Security' : 'Bodyguard Pro') + ')') : NAMA_BODYGUARD[Math.floor(Math.random() * NAMA_BODYGUARD.length)];
    var nm = nmBg;
    S.bodyguard = { aktif: true, paket: pk.id, namaPaket: pk.nama, tarif: pk.tarif, nama: nm, mulaiHari: S.hari || 0 };
    if (S.penguntit) {
      var stNama = S.penguntit.nama;
      S.penguntit = null;
      return { ok: true, teks: '🕶️ ' + nm + ' (' + pk.nama + ') resmi bertugas & langsung mengusir penguntit ' + stNama + '!' };
    }
    return { ok: true, teks: '🕶️ ' + nm + ' (' + pk.nama + ', Rp' + pk.tarif.toLocaleString('id-ID') + '/hari) sekarang mengawalmu!' };
  }

  function cekPenguntit(S, paksa) {
    if (!S || (S.penjara && S.penjara.aktif)) return null;
    var fTikTok = (S.tiktok && S.tiktok.followers) || 0;
    var fOf = (S.onlyfans && S.onlyfans.subs) || 0;
    var fIg = (S.sosmed && S.sosmed.ig && S.sosmed.ig.followers) || 0;
    var isCewek = S.profil && S.profil.gender === 'cewek';
    var populer = fTikTok >= 150 || fOf >= 5 || fIg >= 200 || (isCewek && ((S.eko && S.eko.reputasi) || 50) >= 60);
    if (!paksa && !populer) return null;
    if (!paksa && S.penguntit && S.penguntit.hari === (S.hari || 0)) return { penguntit: S.penguntit };
    if (!paksa && S._stalkerCekHari === (S.hari || 0)) return null;
    S._stalkerCekHari = S.hari || 0;
    if (!paksa && Math.random() > 0.30) return null;

    /* P454: jenis penguntit sesuai sumber popularitas (tanpa TikTok/OnlyFans/IG tidak ada fans fanatik dari aplikasi itu) */
    var calonSk = SKENARIO_PENGUNTIT.filter(function (x) {
      if (/TikTok/.test(x.gaya)) return fTikTok >= 150;
      if (/OnlyFans/.test(x.gaya)) return fOf >= 5;
      if (/Sosmed/.test(x.gaya)) return fIg >= 200 || fTikTok >= 150;
      return true;
    });
    if (!calonSk.length) calonSk = SKENARIO_PENGUNTIT.filter(function (x) { return /Parkiran|Kafe/.test(x.gaya); });
    var sk = calonSk[Math.floor(Math.random() * calonSk.length)];
    var nm = (g.KK_NAMA && g.KK_NAMA.acak) ? g.KK_NAMA.acak(S, { gender: 'cowok' }) : NAMA_COWOK_GODA[Math.floor(Math.random() * NAMA_COWOK_GODA.length)];
    if (S.bodyguard && S.bodyguard.aktif) {
      if (S.eko) S.eko.reputasi = Math.min(100, (S.eko.reputasi || 65) + 1);
      return {
        dicegah: true,
        teks: '🕶️ Pengawalmu (' + S.bodyguard.nama + ') sigap menghalau penguntit "' + nm + '" (' + sk.gaya + ') sebelum sempat mendekat!'
      };
    }
    S.penguntit = {
      id: 'stk_' + Date.now() + '_' + Math.floor(Math.random() * 999),
      nama: nm,
      gaya: sk.gaya,
      bahaya: sk.bahaya,
      pesan: sk.pesan,
      hari: S.hari || 0
    };
    return { penguntit: S.penguntit, teks: '🚨 PENGUNTIT! ' + nm + ' (' + sk.gaya + ') menerormu! Segera blokir atau sewa bodyguard di aplikasi Teman.' };
  }

  function responPenguntit(S, pilihan) {
    if (!S || !S.penguntit) return 'Tidak ada penguntit aktif saat ini.';
    var st = S.penguntit;
    S.blokirStalker = S.blokirStalker || [];
    if (pilihan === 'sewa_bodyguard') {
      return aturBodyguard(S, 'sewa', 'reguler');
    }
    if (pilihan === 'lapor_polisi') {
      var biayaPol = 150000;
      var sD = (S.uang && S.uang.dompet) || 0, sB = (S.uang && S.uang.bank) || 0;
      if (sD + sB < biayaPol) return 'Butuh Rp150rb untuk biaya transport & administrasi laporan polisi.';
      if (sD >= biayaPol) S.uang.dompet -= biayaPol; else { S.uang.dompet = 0; S.uang.bank -= (biayaPol - sD); }
      S.penguntit = null;
      S.blokirStalker.push(st.nama);
      if (S.eko) S.eko.reputasi = Math.min(100, (S.eko.reputasi || 65) + 2);
      return { ok: true, teks: '🚓 Polisi mengamankan laporanmu! ' + st.nama + ' diperingatkan keras & masuk daftar blokir permanen (+2 reputasi).' };
    }
    if (pilihan === 'blokir') {
      S.penguntit = null;
      S.blokirStalker.push(st.nama);
      if (Math.random() < 0.72) {
        return { ok: true, teks: '🚫 Akun & nomor ' + st.nama + ' berhasil diblokir! Penguntit akhirnya mundur.' };
      }
      if (S.diri) S.diri.energi = Math.max(10, (S.diri.energi || 70) - 8);
      return { ok: true, teks: '😰 Kamu memblokir ' + st.nama + ', tapi sempat bikin kamu stres (Energi -8). Pertimbangkan sewa Bodyguard!' };
    }
    return 'Pilihan tidak dikenal.';
  }

  function gantiHariGosipStalker(S) {
    var kabar = [];
    if (!S) return kabar;
    if (S.gosip && S.gosip.skor > 0) {
      S.gosip.skor = Math.max(0, S.gosip.skor - 3);
    }
    if (S.bodyguard && S.bodyguard.aktif) {
      var tarif = S.bodyguard.tarif || 300000;
      var sD = (S.uang && S.uang.dompet) || 0, sB = (S.uang && S.uang.bank) || 0;
      if (sB >= tarif) {
        S.uang.bank -= tarif;
        if (S.bodyguard.paket === 'vip' && S.eko) S.eko.reputasi = Math.min(100, (S.eko.reputasi || 65) + 2);
      } else if (sD >= tarif) {
        S.uang.dompet -= tarif;
        if (S.bodyguard.paket === 'vip' && S.eko) S.eko.reputasi = Math.min(100, (S.eko.reputasi || 65) + 2);
      } else {
        kabar.push('🕶️ Saldo tidak cukup untuk gaji harian ' + (S.bodyguard.nama || 'Bodyguard') + '. Kontrak pengawal otomatis berhenti.');
        S.bodyguard = { aktif: false };
      }
    }
    var rSt = cekPenguntit(S, false);
    if (rSt && rSt.teks) kabar.push(rSt.teks);
    return kabar;
  }

  g.KK_NPC_POOL = {
    pilihKerjaSesuaiUsia: pilihKerjaSesuaiUsia,
    gajiDanSaldoDariKerja: gajiDanSaldoDariKerja,
    JUMLAH_PER_GENDER: JUMLAH_PER_GENDER,
    SOSMED_LIST: SOSMED_LIST,
    GAYA_JOGET_TT: GAYA_JOGET_TT,
    siapkanTikTok: siapkanTikTok,
    postTikTokJoget: postTikTokJoget,
    mulaiLiveTikTok: mulaiLiveTikTok,
    aksiLiveTikTok: aksiLiveTikTok,
    akhiriLiveTikTok: akhiriLiveTikTok,
    tarikKoinTikTok: tarikKoinTikTok,
    cekGodaanCowokCewek: cekGodaanCowokCewek,
    responGodaanCowok: responGodaanCowok,
    PAKET_BODYGUARD: PAKET_BODYGUARD,
    catatHbDiamDiam: catatHbDiamDiam,
    responDramaGosip: responDramaGosip,
    aturBodyguard: aturBodyguard,
    cekPenguntit: cekPenguntit,
    responPenguntit: responPenguntit,
    gantiHariGosipStalker: gantiHariGosipStalker,
    PILIHAN_TARIF_MC: PILIHAN_TARIF_MC,
    SIFAT_POOL: SIFAT_POOL,
    get: buatKarakter,
    byId: byId,
    ttlDariNpc: ttlDariNpc,
    ambilSampel: ambilSampel,
    wargaSekitar: wargaSekitar,
    ajakNgobrolNpc: ajakNgobrolNpc,
    tambahkanNpcJadiTeman: tambahkanNpcJadiTeman,
    cekNpcMendekat: cekNpcMendekat,
    responNpcMendekat: responNpcMendekat,
    siapkanSosmed: siapkanSosmed,
    toggleInstalSosmed: toggleInstalSosmed,
    togglePilihFotoIg: togglePilihFotoIg,
    buat4FotoIg: buat4FotoIg,
    postSosmedNyata: postSosmedNyata,
    hitungJedaHariMichat: hitungJedaHariMichat,
    siapkanMichat: siapkanMichat,
    daftarJasaMichat: daftarJasaMichat,
    aturTarifMichat: aturTarifMichat,
    toggleOnlineMichat: toggleOnlineMichat,
    bolehJasa: bolehJasa,
    cekOrderMichat: cekOrderMichat,
    tolakOrderMichat: tolakOrderMichat,
    daftarProfilMichatLawanJenis: daftarProfilMichatLawanJenis
  };
})(window);
