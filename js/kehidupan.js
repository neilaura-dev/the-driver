/* kehidupan.js — sistem realisme kehidupan Indonesia:
   SIM/STNK/ETLE, Ban Brand Nyata & Tambal Ban, Mall/Pakaian/Aksesoris Driver,
   Investasi Emas Antam/Saham IHSG/Deposito, Pendidikan/Karier Kantoran/Sampingan,
   Bisnis Tambahan (Warung Madura/Laundry/Barbershop/Cuci Steam),
   Komunitas Driver (Spot Gacor), Acara Sosial (Kondangan/Arisan/Kurban),
   Stres/Mood, & Pindah Domisili Bebas (Kota/Kabupaten/Kecamatan/Desa). */
(function (g) {
  'use strict';
  var N = g.KK_NYATA, KAL = g.KK_KAL, UANG = g.KK_UANG;
  function rp(n) { return 'Rp' + Math.round(n).toLocaleString('id-ID'); }
  function batas(x) { return Math.max(0, Math.min(100, x)); }

  /* ---------- 1. Ban Brand Asli Indonesia ---------- */
  var BAN_MOTOR = [
    { id: 'irc_nr73', nama: 'IRC NR73 Tube/Tubeless', merek: 'IRC', harga: 215000, awet: 28000, grip: 1.0, ket: 'Ban harian standar pabrikan, ekonomis' },
    { id: 'fdr_genzi', nama: 'FDR Genzi Pro Tubeless', merek: 'FDR', harga: 245000, awet: 32000, grip: 1.08, ket: 'Nyaman di aspal basah, populer di kalangan ojol' },
    { id: 'maxxis_victra', nama: 'Maxxis Victra S98 ST', merek: 'Maxxis', harga: 340000, awet: 40000, grip: 1.18, ket: 'Dual compound lengket di tikungan & hujan' },
    { id: 'michelin_ps2', nama: 'Michelin Pilot Street 2', merek: 'Michelin', harga: 520000, awet: 48000, grip: 1.25, ket: 'Premium anti-selip hujan deras, sangat awet' },
    { id: 'pirelli_diablo', nama: 'Pirelli Diablo Rosso Sport', merek: 'Pirelli', harga: 590000, awet: 45000, grip: 1.3, ket: 'Performa tinggi & stabil di kecepatan tinggi' }
  ];
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) window.KK_SEJARAH.daftar(BAN_MOTOR, ['harga'], 'harga'); /* P196: harga ikut tahun game */
  var BAN_MOBIL = [
    { id: 'gtradial_eco', nama: 'GT Radial Champiro Eco (4 Ban)', merek: 'GT Radial', harga: 2400000, awet: 65000, grip: 1.0, ket: 'Ban asli Indonesia irit BBM & terjangkau' },
    { id: 'achilles_plat', nama: 'Achilles Platinum (4 Ban)', merek: 'Achilles', harga: 2800000, awet: 70000, grip: 1.06, ket: 'Senyap & stabil untuk GoCar harian' },
    { id: 'dunlop_ena', nama: 'Dunlop Enasave EC300+ (4 Ban)', merek: 'Dunlop', harga: 3400000, awet: 80000, grip: 1.12, ket: 'Standar OEM MPV Indonesia, empuk & hemat BBM' },
    { id: 'bridgestone_t005', nama: 'Bridgestone Turanza T005A (4 Ban)', merek: 'Bridgestone', harga: 4600000, awet: 90000, grip: 1.22, ket: 'Kenyamanan kelas atas untuk Travel antarkota' },
    { id: 'michelin_p4', nama: 'Michelin Primacy 4 ST (4 Ban)', merek: 'Michelin', harga: 6200000, awet: 100000, grip: 1.3, ket: 'Paling senyap, pengereman basah terbaik, awet 100rb km' }
  ];
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) window.KK_SEJARAH.daftar(BAN_MOBIL, ['harga'], 'harga'); /* P196: harga ikut tahun game */

  /* ---------- 2. Katalog Lengkap Fashion: Brand Lokal Indonesia, Brand Global, Brand Luxury Dunia & Toko Sepatu ---------- */
  var PAKAIAN = [
    /* Brand Lokal & Distro Indonesia */
    { id: 'kaos_harian', kat: 'lokal', jenis: 'atasan', kode: 'kaos', merek: 'Basic Lokal', nama: 'Kaos Katun Combed 30s', harga: 65000, warna: '#2b6cb0', karisma: 1, ket: 'Santai & adem dipakai harian di rumah atau jalan' },
    { id: 'kaos_erigo', kat: 'lokal', jenis: 'atasan', kode: 'kaos', merek: 'Erigo', nama: 'Erigo Oversize Tee', harga: 149000, warna: '#1e3a8a', karisma: 4, ket: 'Distro lokal populer · Potongan oversize kekinian' },
    { id: 'jaket_driver', kat: 'lokal', jenis: 'atasan', kode: 'driver', merek: 'Atribut Ojol', nama: 'Jaket Driver Ojol Anti-Angin', harga: 175000, warna: '#00aa13', karisma: 5, ket: 'Atribut resmi rapi saat narik penumpang (+rating)' },
    { id: 'kemeja_flanel', kat: 'lokal', jenis: 'atasan', kode: 'kemeja', merek: '3Second', nama: '3Second Kemeja Flanel Kasual', harga: 249000, warna: '#b83227', karisma: 8, ket: 'Distro Bandung · Keren buat nongkrong kafe & kencan' },
    { id: 'hoodie_street', kat: 'lokal', jenis: 'atasan', kode: 'kaos', merek: 'Greenlight', nama: 'Greenlight Heavyweight Hoodie', harga: 329000, warna: '#37474f', karisma: 10, ket: 'Fleece tebal hangat untuk malam hari & Sunmori' },
    { id: 'baju_lebaran', kat: 'lokal', jenis: 'atasan', kode: 'kemeja', merek: 'Samase / Rabbani', nama: 'Baju Koko / Gamis Premium', harga: 349000, warna: '#0d7a5f', karisma: 13, ket: 'Sopan & elegan untuk ibadah dan silaturahmi Hari Raya' },
    { id: 'batik_kantor', kat: 'lokal', jenis: 'atasan', kode: 'kemeja', merek: 'Batik Keris', nama: 'Batik Keris Lengan Panjang', harga: 549000, warna: '#7b4b2a', karisma: 15, ket: 'Batik resmi berkualitas untuk kondangan & kantor' },
    { id: 'jaket_eiger', kat: 'lokal', jenis: 'atasan', kode: 'driver', merek: 'EIGER', nama: 'Eiger Equator Windproof Jacket', harga: 579000, warna: '#0f766e', karisma: 14, ket: 'Tahan angin & gerimis saat turing antarkota' },
    { id: 'jas_eksekutif', kat: 'lokal', jenis: 'atasan', kode: 'formal', merek: 'The Executive', nama: 'The Executive Tailored Blazer', harga: 699000, warna: '#1e293b', karisma: 18, ket: 'Tampilan rapi profesional untuk interview & kerja kantoran' },
    { id: 'pendek_scr', kat: 'lokal', jenis: 'bawahan', kode: 'pendek', merek: 'Screamous', nama: 'Screamous Chino Shorts', harga: 169000, warna: '#92400e', karisma: 4, ket: 'Celana pendek chino santai buat di rumah & warkop' },
    { id: 'panjang_rgh', kat: 'lokal', jenis: 'bawahan', kode: 'panjang', merek: 'Roughneck 1991', nama: 'Roughneck 1991 Cargo Pants', harga: 259000, warna: '#374151', karisma: 7, ket: 'Celana panjang tangguh banyak kantong untuk harian' },
    { id: 'jeans_lois', kat: 'lokal', jenis: 'bawahan', kode: 'jeans', merek: 'Lois Jeans', nama: 'Lois Original Denim Jeans', harga: 399000, warna: '#1d4ed8', karisma: 10, ket: 'Denim klasik awet & gagah dipakai berkendara' },

    /* Brand Global & Mall Internasional */
    { id: 'uniqlo_airism', kat: 'global', jenis: 'atasan', kode: 'kaos', merek: 'UNIQLO', nama: 'Uniqlo U AIRism Oversized Tee', harga: 199000, warna: '#0f172a', karisma: 7, ket: 'Adem anti-gerah teknologi Jepang, favorit anak mall' },
    { id: 'uniqlo_flanel', kat: 'global', jenis: 'atasan', kode: 'kemeja', merek: 'UNIQLO', nama: 'Uniqlo Flannel Checked Shirt', harga: 399000, warna: '#991b1b', karisma: 11, ket: 'Lembut & rapi dipakai kuliah maupun kerja santai' },
    { id: 'hm_hoodie', kat: 'global', jenis: 'atasan', kode: 'kaos', merek: 'H&M', nama: 'H&M Relaxed Fit Hoodie', harga: 499000, warna: '#475569', karisma: 11, ket: 'Gaya kasual Eropa nyaman sepanjang hari' },
    { id: 'uniqlo_ankle', kat: 'global', jenis: 'bawahan', kode: 'panjang', merek: 'UNIQLO', nama: 'Uniqlo Smart Ankle Pants', harga: 599000, warna: '#1f2937', karisma: 12, ket: 'Celana bahan rapi elastis tanpa ribet setrika' },
    { id: 'levis_501', kat: 'global', jenis: 'bawahan', kode: 'jeans', merek: "Levi's", nama: "Levi's 501 Original Fit Jeans", harga: 1499000, warna: '#1e40af', karisma: 17, ket: 'Denim ikonik dunia sejak 1873, makin lama makin keren' },
    { id: 'zara_suit', kat: 'global', jenis: 'atasan', kode: 'formal', merek: 'ZARA', nama: 'Zara Modern Tailored Suit', harga: 1799000, warna: '#111827', karisma: 22, ket: 'Potongan slim modern Eropa, menaikkan wibawa instan' },
    { id: 'lacoste_polo', kat: 'global', jenis: 'atasan', kode: 'kaos', merek: 'Lacoste', nama: 'Lacoste Classic Piqué Polo', harga: 1899000, warna: '#15803d', karisma: 23, ket: 'Kaos kerah buaya ikonik kalangan menengah atas' },
    { id: 'ralph_oxford', kat: 'global', jenis: 'atasan', kode: 'kemeja', merek: 'Ralph Lauren', nama: 'Polo Ralph Lauren Oxford Shirt', harga: 2499000, warna: '#2563eb', karisma: 26, ket: 'Old-money style klasik yang berkelas di setiap acara' },

    /* Brand Luxury & High-End Dunia */
    { id: 'gucci_polo', kat: 'luxury', jenis: 'atasan', kode: 'kaos', merek: 'Gucci', nama: 'Gucci Web Collar Cotton Polo', harga: 14500000, warna: '#14532d', karisma: 36, ket: 'Butik Plaza Indonesia · Simbol kesuksesan kelas atas' },
    { id: 'balenciaga_hd', kat: 'luxury', jenis: 'atasan', kode: 'kaos', merek: 'Balenciaga', nama: 'Balenciaga Tape Type Hoodie', harga: 18500000, warna: '#18181b', karisma: 40, ket: 'Luxury streetwear Paris · Prestise sosial melonjak tinggi' },
    { id: 'prada_pants', kat: 'luxury', jenis: 'bawahan', kode: 'panjang', merek: 'Prada', nama: 'Prada Re-Nylon Gabardine Pants', harga: 21000000, warna: '#09090b', karisma: 38, ket: 'Celana desainer Milan dengan logo segitiga enamel asli' },
    { id: 'lv_shirt', kat: 'luxury', jenis: 'atasan', kode: 'kemeja', merek: 'Louis Vuitton', nama: 'Louis Vuitton Monogram Silk Shirt', harga: 26500000, warna: '#451a03', karisma: 45, ket: 'Sutra asli LV · Langsung dipandang sultan di mana pun' },
    { id: 'dior_oblique', kat: 'luxury', jenis: 'atasan', kode: 'kemeja', merek: 'Dior', nama: 'Dior Oblique Jacquard Overshirt', harga: 29500000, warna: '#1e3a8a', karisma: 48, ket: 'Koleksi butik resmi Dior · Aura elegan tak terbantahkan' },
    { id: 'gucci_jacket', kat: 'luxury', jenis: 'atasan', kode: 'formal', merek: 'Gucci', nama: 'Gucci GG Canvas Bomber Jacket', harga: 34000000, warna: '#713f12', karisma: 52, ket: 'Jaket ikonik GG Supreme Italia berkelas dunia' },
    { id: 'hermes_knit', kat: 'luxury', jenis: 'atasan', kode: 'formal', merek: 'Hermès', nama: 'Hermès Cashmere & Silk Sweater', harga: 44000000, warna: '#9a3412', karisma: 58, ket: 'Quiet luxury kasta tertinggi dari Paris' },
    { id: 'loropiana_jas', kat: 'luxury', jenis: 'atasan', kode: 'formal', merek: 'Loro Piana', nama: 'Loro Piana Bespoke Wool Suit', harga: 68000000, warna: '#1e293b', karisma: 68, ket: 'Setelan wol merino terbaik dunia · Karisma puncak konglomerat!' },

    /* Toko Sepatu (Lokal Indonesia, Sneakers Dunia & Luxury) */
    { id: 'sep_aero', kat: 'sepatu', jenis: 'sepatu', kode: 'lokal', merek: 'Aerostreet', nama: 'Aerostreet Hoops Low', harga: 159000, warna: '#dc2626', karisma: 3, ket: 'Sepatu lokal Klaten tahan jebol tanpa lem (teknologi Shoes Injection)' },
    { id: 'sep_ventela', kat: 'sepatu', jenis: 'sepatu', kode: 'lokal', merek: 'Ventela', nama: 'Ventela Public Low Black Natural', harga: 289000, warna: '#1f2937', karisma: 6, ket: 'Kanvas vulcanized empuk kebanggaan buatan Bandung' },
    { id: 'sep_kanky', kat: 'sepatu', jenis: 'sepatu', kode: 'lokal', merek: 'Kanky', nama: 'Kanky Story Honjo Sneakers', harga: 318000, warna: '#475569', karisma: 7, ket: 'Insole memory foam nyaman dipakai jalan kaki jauh & ngojol' },
    { id: 'sep_compass', kat: 'sepatu', jenis: 'sepatu', kode: 'lokal', merek: 'Compass', nama: 'Compass Gazelle Low Vintage', harga: 438000, warna: '#1e3a8a', karisma: 10, ket: 'Sneakers lokal legendaris Bandung dengan siluet Gazelle ikonik' },
    { id: 'sep_ortus', kat: 'sepatu', jenis: 'sepatu', kode: 'sport', merek: 'Ortuseight', nama: 'Ortuseight Hyperblast Running', harga: 599000, warna: '#f97316', karisma: 11, ket: 'Sepatu lari lokal bantalan CumulusFoam super empuk' },
    { id: 'sep_converse', kat: 'sepatu', jenis: 'sepatu', kode: 'sneakers', merek: 'Converse', nama: 'Converse Chuck Taylor 70s High', harga: 1099000, warna: '#111827', karisma: 14, ket: 'Kanvas tebal vintage yang cocok dengan semua celana' },
    { id: 'sep_nb530', kat: 'sepatu', jenis: 'sepatu', kode: 'sneakers', merek: 'New Balance', nama: 'New Balance 530 White Silver', harga: 1599000, warna: '#64748b', karisma: 18, ket: 'Dad-shoes ABZORB paling nyaman & hits di mal kota besar' },
    { id: 'sep_af1', kat: 'sepatu', jenis: 'sepatu', kode: 'sneakers', merek: 'Nike', nama: "Nike Air Force 1 '07 Triple White", harga: 1729000, warna: '#cbd5e1', karisma: 19, ket: 'Sneakers kulit putih bersih sepanjang masa' },
    { id: 'sep_samba', kat: 'sepatu', jenis: 'sepatu', kode: 'sneakers', merek: 'Adidas', nama: 'Adidas Samba OG White Black', harga: 2200000, warna: '#0f172a', karisma: 22, ket: 'Siluet klasik gum-sole favorit anak skena & eksekutif muda' },
    { id: 'sep_jordan1', kat: 'sepatu', jenis: 'sepatu', kode: 'sneakers', merek: 'Air Jordan', nama: 'Air Jordan 1 Retro High OG Chicago', harga: 3299000, warna: '#b91c1c', karisma: 28, ket: 'Sneakers kolektor ikonik · Langsung mencuri perhatian' },
    { id: 'sep_bally', kat: 'sepatu', jenis: 'sepatu', kode: 'luxury', merek: 'Bally', nama: 'Bally Scribe Leather Loafers', harga: 9850000, warna: '#451a03', karisma: 38, ket: 'Pantofel kulit Swiss mewah untuk pebisnis & pejabat' },
    { id: 'sep_berluti', kat: 'sepatu', jenis: 'sepatu', kode: 'luxury', merek: 'Berluti', nama: 'Berluti Alessandro Venezia Oxford', harga: 34500000, warna: '#7c2d12', karisma: 54, ket: 'Sepatu kulit patina buatan tangan Prancis · Kasta tertinggi!' }
  ];
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) window.KK_SEJARAH.daftar(PAKAIAN, ['harga'], 'harga'); /* P196: harga ikut tahun game */
  var AKS_DRIVER = [
    { id: 'jashujan', nama: 'Jas Hujan Anti-Bocor', harga: 135000, ket: 'Cegah masuk angin & flu saat narik di tengah hujan!' },
    { id: 'holder_hp', nama: 'Holder HP Waterproof', harga: 75000, ket: 'Navigasi Maps lebih aman & cepat saat hujan/panas' },
    { id: 'helm_kyt', nama: 'Helm KYT / INK SNI', harga: 390000, ket: 'Aman dari razia helm & penumpang lebih percaya (+rating)' },
    { id: 'helm_shoei', nama: 'Helm Shoei X-14 Touring', harga: 8900000, ket: 'Aerodinamika sunyi & ringan khas touring kelas atas' },
    { id: 'helm_arai', nama: 'Helm Arai Full-Face Original', harga: 6500000, ket: 'Perlindungan sultan & gaya maksimal saat Sunmori' },
    { id: 'sarung_tangan', nama: 'Sarung Tangan Touring Kulit', harga: 245000, ket: 'Tangan tidak pegal & terlindung dari panas matahari' },
    { id: 'intercom_cardo', nama: 'Intercom Helm Cardo Packtalk', harga: 3250000, ket: 'Komunikasi & GPS suara jernih di dalam helm' },
    { id: 'box_deliv', nama: 'Box Delivery / Rak Bagasi', harga: 480000, ket: 'Bawa paket/makanan aman dari hujan (+tip order)' },
    { id: 'dashcam_4k', nama: 'Dashcam Mobil 4K Depan-Belakang', harga: 1650000, ket: 'Rekam perjalanan 24 jam — bukti aman di jalan raya' },
    { id: 'parfum_mobil', nama: 'Diffuser Parfum Mobil Premium', harga: 185000, ket: 'Kabin mobil selalu wangi segar (+rating GoCar & Travel)' },
    { id: 'vacuum_mobil', nama: 'Vacuum Cleaner Mini Cordless', harga: 345000, ket: 'Bersihkan jok & karpet mobil kapan saja' },
    { id: 'pompa_ban', nama: 'Pompa Ban Portable Elektrik', harga: 425000, ket: 'Siaga darurat isi angin motor & mobil di tengah perjalanan' }
  ];
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) window.KK_SEJARAH.daftar(AKS_DRIVER, ['harga'], 'harga'); /* P196: harga ikut tahun game */

  /* ---------- 3. Investasi Nyata Indonesia (2026) ---------- */
  var INVEST_KATALOG = [
    { id: 'emas_antam', nama: 'Emas Antam LM (per 0,5 gr)', jenis: 'emas', satuan: '0,5g', hargaDasar: 860000, vol: 0.012, dividenThn: 0, ket: 'Logam Mulia Antam 99,99% · lindung nilai inflasi' },
    { id: 'bbca', nama: 'Saham BBCA (1 Lot = 100 lbr)', jenis: 'saham', satuan: 'lot', hargaDasar: 980000, vol: 0.018, dividenThn: 0.032, ket: 'PT Bank Central Asia Tbk · Blue-chip stabil' },
    { id: 'bbri', nama: 'Saham BBRI (1 Lot = 100 lbr)', jenis: 'saham', satuan: 'lot', hargaDasar: 450000, vol: 0.022, dividenThn: 0.068, ket: 'PT Bank Rakyat Indonesia Tbk · dividen jumbo' },
    { id: 'bmri', nama: 'Saham BMRI (1 Lot = 100 lbr)', jenis: 'saham', satuan: 'lot', hargaDasar: 610000, vol: 0.02, dividenThn: 0.055, ket: 'PT Bank Mandiri Tbk · kinerja kuat' },
    { id: 'tlkm', nama: 'Saham TLKM (1 Lot = 100 lbr)', jenis: 'saham', satuan: 'lot', hargaDasar: 285000, vol: 0.021, dividenThn: 0.058, ket: 'PT Telkom Indonesia Tbk · sektor telekomunikasi' },
    { id: 'asii', nama: 'Saham ASII (1 Lot = 100 lbr)', jenis: 'saham', satuan: 'lot', hargaDasar: 510000, vol: 0.023, dividenThn: 0.072, ket: 'PT Astra International Tbk · otomotif & alat berat' },
    { id: 'antm', nama: 'Saham ANTM (1 Lot = 100 lbr)', jenis: 'saham', satuan: 'lot', hargaDasar: 165000, vol: 0.032, dividenThn: 0.045, ket: 'PT Aneka Tambang Tbk · emas & nikel' },
    { id: 'rdpu', nama: 'Reksa Dana Pasar Uang', jenis: 'rd', satuan: 'unit', hargaDasar: 100000, vol: 0.002, dividenThn: 0.052, ket: 'Stabil naik pelan ~5,2%/tahun, bebas pajak & cair cepat' },
    { id: 'deposito', nama: 'Deposito Bank Berjangka', jenis: 'dep', satuan: 'slot', hargaDasar: 1000000, vol: 0, dividenThn: 0.045, ket: 'Bunga pasti 4,5%/tahun cair otomatis ke bank tiap bulan' }
  ];

  /* ---------- 4. Pendidikan Terakhir, Sekolah Kedinasan, Jalur Dokter Asli, 24 Jurusan, Karier & Sampingan ---------- */
  var PENDIDIKAN = [
    { id: 'sma', nama: 'SMA / SMK', level: 1, biayaKuliah: 0, tahun: 0, ukt: 0 },
    { id: 'd3', nama: 'D3 Diploma', level: 2, biayaKuliah: 3200000, tahun: 3, ukt: 3200000, semester: 6 },
    { id: 's1', nama: 'S1 Sarjana', level: 3, biayaKuliah: 4500000, tahun: 4, ukt: 4500000, semester: 8 },
    { id: 's2', nama: 'S2 Magister', level: 4, biayaKuliah: 9000000, tahun: 2, ukt: 9000000, semester: 4 }
  ];
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) window.KK_SEJARAH.daftar(PENDIDIKAN, ['biayaKuliah', 'ukt'], 'harga'); /* P196: harga ikut tahun game */
  var SEKOLAH_KEDINASAN = [
    { id: 'bintara_polri', nama: 'Pendidikan Bintara Polri (SPN)', ikon: '🚓', tahun: 1, semester: 2, daftar: 500000, ukt: 0, gelar: 'Bripda', ket: '1 tahun (2 sem) · Ikatan dinas gratis · Lulus langsung bisa jadi Anggota Polri' },
    { id: 'akpol', nama: 'Akademi Kepolisian (AKPOL)', ikon: '⭐', tahun: 4, semester: 8, daftar: 1500000, ukt: 0, gelar: 'Ipda S.Tr.K', ket: '4 tahun (8 sem) · Pendidikan Perwira Polisi gratis · Buka karier Perwira Polri' },
    { id: 'akmil', nama: 'Akademi Militer (AKMIL TNI)', ikon: '🎖️', tahun: 4, semester: 8, daftar: 1500000, ukt: 0, gelar: 'Letda S.Tr.Han', ket: '4 tahun (8 sem) · Ikatan dinas TNI gratis · Buka karier Perwira TNI' },
    { id: 'stan_ipdn', nama: 'PKN STAN / IPDN Kedinasan', ikon: '🏛️', tahun: 4, semester: 8, daftar: 500000, ukt: 0, gelar: 'S.Tr.IP / ASN', ket: '4 tahun (8 sem) · Biaya negara · Buka karier ASN Kementerian / Pemda' },
    { id: 'stip_pelayaran', nama: 'STIP Sekolah Tinggi Pelayaran', ikon: '⚓', tahun: 4, semester: 8, daftar: 4500000, ukt: 6500000, gelar: 'S.Tr.Pel (ANT-III)', ket: '4 tahun (8 sem) · UKT Rp6,5jt/sem · Buka karier Perwira Kapal / Nahkoda' },
    { id: 'pilot_cpl', nama: 'Sekolah Penerbang (Pilot CPL-IR)', ikon: '✈️', tahun: 2, semester: 4, daftar: 45000000, ukt: 40000000, gelar: 'CPL-IR Pilot', ket: '2 tahun (4 sem) · Sekolah terbang profesional · Buka karier Pilot Maskapai (Rp36jt/bln!)' }
  ];
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) window.KK_SEJARAH.daftar(SEKOLAH_KEDINASAN, ['daftar', 'ukt'], 'harga'); /* P196: harga ikut tahun game */
  var SPESIALIS_LIST = [
    { id: 'Sp.PD', nama: 'Penyakit Dalam (Sp.PD)', tahun: 5 },
    { id: 'Sp.B', nama: 'Bedah Umum (Sp.B)', tahun: 5 },
    { id: 'Sp.A', nama: 'Kesehatan Anak (Sp.A)', tahun: 5 },
    { id: 'Sp.JP', nama: 'Jantung & Pembuluh Darah (Sp.JP)', tahun: 6 }
  ];
  var KAT_JURUSAN = [
    ['semua', 'Semua (24)'],
    ['teknik', '💻 Teknik & IT'],
    ['ekonomi', '📊 Ekonomi & Bisnis'],
    ['kesehatan', '🩺 Kesehatan'],
    ['hukum', '⚖️ Hukum & Sosial'],
    ['pendidikan', '📚 Pendidikan & Seni'],
    ['alam', '🌾 Pertanian & MIPA']
  ];
  var JURUSAN_KULIAH = [
    { id: 'ti', nama: 'Teknik Informatika / Ilmu Komputer', kat: 'teknik', gelar: 'S.Kom', bidang: 'it', ket: 'Pemrograman, AI & sistem informasi modern' },
    { id: 'si', nama: 'Sistem Informasi', kat: 'teknik', gelar: 'S.Kom', bidang: 'it', ket: 'Analisis data bisnis & manajemen IT' },
    { id: 'tsipil', nama: 'Teknik Sipil', kat: 'teknik', gelar: 'S.T', bidang: 'teknik', ket: 'Konstruksi jalan, jembatan & gedung' },
    { id: 'tmesin', nama: 'Teknik Mesin', kat: 'teknik', gelar: 'S.T', bidang: 'teknik', ket: 'Otomotif, manufaktur & energi industri' },
    { id: 'telektro', nama: 'Teknik Elektro', kat: 'teknik', gelar: 'S.T', bidang: 'teknik', ket: 'Kelistrikan, telekomunikasi & robotika' },
    { id: 'tindustri', nama: 'Teknik Industri', kat: 'teknik', gelar: 'S.T', bidang: 'bisnis', ket: 'Optimasi logistik, gudang & rantai pasok' },
    { id: 'arsitektur', nama: 'Arsitektur', kat: 'teknik', gelar: 'S.Ars', bidang: 'teknik', ket: 'Perancangan bangunan, rumah & tata kota' },
    { id: 'manajemen', nama: 'Manajemen Bisnis', kat: 'ekonomi', gelar: 'S.M', bidang: 'bisnis', ket: 'Pemasaran, SDM, keuangan & operasional' },
    { id: 'akuntansi', nama: 'Akuntansi', kat: 'ekonomi', gelar: 'S.Ak', bidang: 'keuangan', ket: 'Audit, pajak & pembukuan perusahaan' },
    { id: 'ekonomi', nama: 'Ilmu Ekonomi & Pembangunan', kat: 'ekonomi', gelar: 'S.E', bidang: 'keuangan', ket: 'Perbankan, makroekonomi & kebijakan fiskal' },
    { id: 'perhotelan', nama: 'Pariwisata & Perhotelan', kat: 'ekonomi', gelar: 'S.Par', bidang: 'bisnis', ket: 'Manajemen hotel, wisata & travel modern' },
    { id: 'kedokteran', nama: 'Pendidikan Dokter', kat: 'kesehatan', gelar: 'dr.', bidang: 'medis', ket: 'Klinis, rumah sakit & pelayanan kesehatan' },
    { id: 'keperawatan', nama: 'Ilmu Keperawatan', kat: 'kesehatan', gelar: 'S.Kep', bidang: 'medis', ket: 'Perawatan pasien & manajemen klinik/RS' },
    { id: 'farmasi', nama: 'Farmasi', kat: 'kesehatan', gelar: 'S.Farm', bidang: 'medis', ket: 'Apoteker, formulasi obat & industri farmasi' },
    { id: 'kesmas', nama: 'Kesehatan Masyarakat / Gizi', kat: 'kesehatan', gelar: 'S.KM', bidang: 'medis', ket: 'K3 perusahaan, nutrisi & epidemiologi' },
    { id: 'hukum', nama: 'Ilmu Hukum', kat: 'hukum', gelar: 'S.H', bidang: 'hukum', ket: 'Advokat, notaris, legal perusahaan & hakim' },
    { id: 'komunikasi', nama: 'Ilmu Komunikasi & PR', kat: 'hukum', gelar: 'S.I.Kom', bidang: 'sosial', ket: 'Jurnalistik, media digital & public relations' },
    { id: 'psikologi', nama: 'Psikologi', kat: 'hukum', gelar: 'S.Psi', bidang: 'sosial', ket: 'HRD, konseling & pengembangan SDM' },
    { id: 'admpublik', nama: 'Administrasi Publik / Negara', kat: 'hukum', gelar: 'S.AP', bidang: 'hukum', ket: 'Tata kelola pemerintahan, ASN & kebijakan' },
    { id: 'hi', nama: 'Hubungan Internasional', kat: 'hukum', gelar: 'S.Hub.Int', bidang: 'sosial', ket: 'Diplomasi, ekspor-impor & korporasi global' },
    { id: 'pgsd', nama: 'Pendidikan Guru (PGSD / FKIP)', kat: 'pendidikan', gelar: 'S.Pd', bidang: 'didik', ket: 'Tenaga pendidik sekolah & lembaga belajar' },
    { id: 'dkv', nama: 'Desain Komunikasi Visual (DKV)', kat: 'pendidikan', gelar: 'S.Ds', bidang: 'kreatif', ket: 'Branding, UI/UX, ilustrasi & konten kreatif' },
    { id: 'agrotek', nama: 'Agroteknologi / Agribisnis', kat: 'alam', gelar: 'S.P', bidang: 'alam', ket: 'Perkebunan, pertanian modern & pangan' },
    { id: 'kelautan', nama: 'Perikanan, Kelautan & Kehutanan', kat: 'alam', gelar: 'S.Pi', bidang: 'alam', ket: 'Sumber daya alam, maritim & konservasi' }
  ];
  var KARIER_TETAP = [
    /* 1. Ritel, Gudang, Pabrik & Layanan (SMA/SMK) */
    { id: 'kasir_minimarket', sektor: 'ritel', hariKerja: 6, nama: 'Kasir & Pramuniaga Minimarket', kantorNama: 'Indomaret / Alfamart Regional', minLvl: 1, gaji: 3400000, jamMasuk: 7, jamPulang: 15, jam: 8, jarakKm: 3.2, cocok: ['manajemen', 'akuntansi'], ket: 'Syarat SMA/SMK · 6 hr shift · Zero selisih kasir, stok opname & lembur tutup toko' },
    { id: 'barista_kafe', sektor: 'ritel', hariKerja: 6, nama: 'Barista & Crew Kafe / Restoran', kantorNama: 'Kopi Kenangan / Janji Jiwa', minLvl: 1, gaji: 3600000, jamMasuk: 8, jamPulang: 16, jam: 8, jarakKm: 4.1, cocok: ['perhotelan', 'manajemen'], ket: 'Syarat SMA/SMK · 6 hr shift · Tip harian, upselling minuman & rating layanan' },
    { id: 'satpam_gedung', sektor: 'ritel', hariKerja: 6, nama: 'Satpam / Security Gedung (Gada Pratama)', kantorNama: 'PT Garda Nusantara Security', minLvl: 1, gaji: 3900000, jamMasuk: 7, jamPulang: 19, jam: 12, jarakKm: 5.5, cocok: [], ket: 'Syarat SMA/SMK · Shift 12 jam · Patroli QR, buku tamu & tunjangan shift malam' },
    { id: 'kurir_hub', sektor: 'ritel', hariKerja: 6, nama: 'Admin & Logistik Gudang Ekspedisi', kantorNama: 'Hub Logistik JNE / J&T / SPX', minLvl: 1, gaji: 3950000, jamMasuk: 8, jamPulang: 17, jam: 9, jarakKm: 6.5, cocok: ['tindustri', 'manajemen'], ket: 'Syarat SMA/SMK · 6 hr · Sortir paket, SLA pengiriman & insentif bongkar muat' },
    { id: 'mekanik_ahass', sektor: 'ritel', hariKerja: 6, nama: 'Mekanik Bengkel Resmi (AHASS / Auto2000)', kantorNama: 'Bengkel Resmi Astra Motor', minLvl: 1, gaji: 4400000, jamMasuk: 8, jamPulang: 17, jam: 9, jarakKm: 6.0, cocok: ['tmesin', 'telektro'], ket: 'Syarat SMK/SMA · 6 hr · Target unit servis & komisi sparepart asli' },
    { id: 'operator_pabrik', sektor: 'ritel', hariKerja: 6, nama: 'Operator Produksi Pabrik Manufaktur', kantorNama: 'Kawasan Industri / Pabrik Astra', minLvl: 1, gaji: 4900000, jamMasuk: 7, jamPulang: 16, jam: 9, jarakKm: 12.0, cocok: ['tmesin', 'tindustri', 'telektro'], ket: 'Syarat SMA/SMK · 3 Shift · APD K3 wajib, target output & tarif lembur Depnaker' },
    { id: 'spg_sales', sektor: 'ritel', hariKerja: 6, nama: 'Sales Executive / Marketing Dealer & Properti', kantorNama: 'Dealer Otomotif & Properti Kota', minLvl: 1, gaji: 3800000, jamMasuk: 8, jamPulang: 17, jam: 9, jarakKm: 7.8, cocok: ['manajemen', 'komunikasi', 'ekonomi'], ket: 'Syarat SMA/SMK · Gaji pokok + komisi closing SPK besar tiap target tercapai!' },

    /* 2. Perkantoran, Keuangan & Perbankan */
    { id: 'staf_admin', sektor: 'kantor', hariKerja: 5, nama: 'Staf Administrasi & Kasir Kantor', kantorNama: 'PT Sinar Niaga Mandiri', minLvl: 1, gaji: 4300000, jamMasuk: 8, jamPulang: 17, jam: 9, jarakKm: 7.2, cocok: ['akuntansi', 'manajemen', 'admpublik'], ket: 'Syarat SMA/SMK · Sen–Jum 08–17 · Ruang ber-AC, uang makan & transport' },
    { id: 'teller_cs_bank', sektor: 'kantor', hariKerja: 5, nama: 'Teller & Customer Service Bank', kantorNama: 'Bank BRI / BCA / Mandiri Cabang', minLvl: 2, gaji: 6400000, jamMasuk: 8, jamPulang: 17, jam: 9, jarakKm: 8.0, cocok: ['akuntansi', 'ekonomi', 'manajemen', 'komunikasi'], ket: 'Syarat D3 · Grooming ketat, zero selisih kas, komisi produk & bonus tantiem' },
    { id: 'account_officer', sektor: 'kantor', hariKerja: 5, nama: 'Account Officer / Mantri Kredit Bank (KUR)', kantorNama: 'Bank BUMN / Regional Unit', minLvl: 3, gaji: 7800000, jamMasuk: 8, jamPulang: 17, jam: 9, jarakKm: 9.5, cocok: ['ekonomi', 'manajemen', 'akuntansi', 'agrotek'], ket: 'Syarat S1 · Survei debitur UMKM, jaga NPL rendah & insentif pencairan kredit' },
    { id: 'akuntan_pajak', sektor: 'kantor', hariKerja: 5, nama: 'Akuntan & Konsultan Pajak (KAP)', kantorNama: 'Kantor Akuntan Publik & Pajak', minLvl: 3, gaji: 8600000, jamMasuk: 8, jamPulang: 17, jam: 9, jarakKm: 10.2, cocok: ['akuntansi', 'ekonomi'], ket: 'Syarat S1 Akuntansi · Tutup buku bulanan, lapor SPT & bonus audit' },
    { id: 'analis_spv', sektor: 'kantor', hariKerja: 5, nama: 'Analis Bisnis / Supervisor Operasional', kantorNama: 'Bank & Korporasi Regional', minLvl: 3, gaji: 9800000, jamMasuk: 8, jamPulang: 17, jam: 9, jarakKm: 11.5, cocok: ['manajemen', 'ekonomi', 'akuntansi', 'hukum', 'ti', 'si', 'psikologi', 'komunikasi', 'tsipil', 'tmesin'], ket: 'Syarat S1 · Sen–Jum · Kelola tim, KPI mingguan & bonus kuartal' },
    { id: 'manager_pro', sektor: 'kantor', hariKerja: 5, nama: 'Senior Manager / Konsultan Eksekutif', kantorNama: 'Menara Korporat Utama', minLvl: 4, gaji: 18500000, jamMasuk: 8, jamPulang: 17, jam: 9, jarakKm: 13.8, cocok: ['manajemen', 'ekonomi', 'hukum', 'ti', 'tindustri', 'hi', 'arsitektur'], ket: 'Syarat S2 · Keputusan strategis direksi, tunjangan jabatan besar & tantiem' },

    /* 3. BUMN, Energi, Tambang & Perkebunan Sawit Kalimantan */
    { id: 'mandor_sawit', sektor: 'bumn', hariKerja: 6, nama: 'Mandor / Asisten Kebun Sawit Kalimantan', kantorNama: 'PT Perkebunan Sawit Kalimantan', minLvl: 1, gaji: 6200000, jamMasuk: 6, jamPulang: 15, jam: 9, jarakKm: 16.5, cocok: ['agrotek', 'kelautan', 'manajemen'], ket: 'Syarat SMA/SMK · Apel pagi kebun, tonase TBS, premi panen & tunjangan site' },
    { id: 'operator_tambang', sektor: 'bumn', hariKerja: 6, nama: 'Operator Alat Berat & Site Tambang Kalimantan', kantorNama: 'Site Tambang Batubara / Bauksit', minLvl: 1, gaji: 9200000, jamMasuk: 7, jamPulang: 17, jam: 10, jarakKm: 22.0, cocok: ['tmesin', 'tsipil', 'tindustri'], ket: 'Syarat SMA/SMK · Wajib P5M K3 ketat! Tunjangan bahaya, site & lembur jumbo' },
    { id: 'pegawai_telkom', sektor: 'bumn', hariKerja: 5, nama: 'Engineer & Staff BUMN Telekomunikasi', kantorNama: 'PT Telkom Indonesia / IndiHome', minLvl: 2, gaji: 8800000, jamMasuk: 8, jamPulang: 17, jam: 9, jarakKm: 9.0, cocok: ['telektro', 'ti', 'si'], ket: 'Syarat D3 · Maintenance jaringan FO, SLA 24 jam & bonus Jasprod BUMN' },
    { id: 'teknisi_pln', sektor: 'bumn', hariKerja: 5, nama: 'Teknisi & Pegawai BUMN Energi (PLN / Pertamina)', kantorNama: 'PLN Wilayah / Depot Pertamina', minLvl: 3, gaji: 12400000, jamMasuk: 8, jamPulang: 17, jam: 9, jarakKm: 11.8, cocok: ['telektro', 'tmesin', 'tindustri', 'kesmas'], ket: 'Syarat S1 · Tangani gangguan energi, tunjangan risiko tinggi & Jasprod BUMN' },

    /* 4. Kesehatan & Medis */
    { id: 'perawat_rs', sektor: 'medis', hariKerja: 6, nama: 'Perawat / Bidan Rumah Sakit & Klinik', kantorNama: 'RSUD / Rumah Sakit Swasta', minLvl: 2, gaji: 5800000, jamMasuk: 7, jamPulang: 15, jam: 8, jarakKm: 7.5, cocok: ['keperawatan', 'kesmas'], ket: 'Syarat D3 Keperawatan · Shift jaga bangsal/IGD, Jaspel pasien & uang shift' },
    { id: 'apoteker_klinis', sektor: 'medis', hariKerja: 6, nama: 'Apoteker Penanggung Jawab (SIPA)', kantorNama: 'Apotek Kimia Farma / Instalasi RS', minLvl: 3, gaji: 8500000, jamMasuk: 8, jamPulang: 17, jam: 9, jarakKm: 6.8, cocok: ['farmasi', 'kesmas'], ket: 'Syarat S1 Farmasi · Verifikasi resep zero error, stok obat & tunjangan SIPA' },
    { id: 'dokter_umum', sektor: 'medis', hariKerja: 6, nama: 'Dokter Umum (Klinik & RSUD)', kantorNama: 'RSUD / Klinik Pratama', minLvl: 3, syaratDokter: 'sip', gaji: 18500000, jamMasuk: 8, jamPulang: 16, jam: 8, jarakKm: 8.8, cocok: ['kedokteran'], ket: 'Syarat dr. + STR & SIP aktif · Poli harian, visite, Jaspel & jaga IGD malam' },
    { id: 'dokter_spesialis', sektor: 'medis', hariKerja: 5, nama: 'Dokter Spesialis Rumah Sakit', kantorNama: 'RS Tipe A / Spesialis Utama', minLvl: 3, syaratDokter: 'spesialis', gaji: 42000000, jamMasuk: 8, jamPulang: 16, jam: 8, jarakKm: 10.5, cocok: ['kedokteran'], ket: 'Syarat lulus PPDS Spesialis · Fee tindakan & operasi besar (Rp42jt/bln!)' },

    /* 5. Pendidikan & Akademisi */
    { id: 'guru_honorer', sektor: 'didik', hariKerja: 5, nama: 'Guru Sekolah (SD / SMP / SMA)', kantorNama: 'Sekolah Negeri & Swasta Kota', minLvl: 3, gaji: 5200000, jamMasuk: 7, jamPulang: 14, jam: 7, jarakKm: 5.4, cocok: ['pgsd', 'psikologi', 'komunikasi'], ket: 'Syarat S1 · Mengajar tatap muka, bimbingan lomba, THR & tunjangan profesi' },
    { id: 'dosen_kampus', sektor: 'didik', hariKerja: 5, nama: 'Dosen Perguruan Tinggi', kantorNama: 'Universitas Negeri / Swasta', minLvl: 4, gaji: 11200000, jamMasuk: 8, jamPulang: 16, jam: 8, jarakKm: 9.8, cocok: ['pgsd', 'ti', 'ekonomi', 'hukum', 'kedokteran', 'manajemen'], ket: 'Syarat S2 · Tri Dharma (mengajar, riset SINTA, pengabdian) + Gaji ke-13' },

    /* 6. Aparatur Negara, Polri & TNI */
    { id: 'polri_bintara', sektor: 'aparat', hariKerja: 6, nama: 'Anggota Polri (Bintara)', kantorNama: 'Polres / Polda Daerah', minLvl: 1, syaratKedinasan: ['bintara_polri', 'akpol'], gaji: 6400000, jamMasuk: 7, jamPulang: 16, jam: 9, jarakKm: 8.5, cocok: [], ket: 'Syarat SPN Bintara / AKPOL · Patroli kamtibmas, Tukin, Gaji ke-13 & pangkat' },
    { id: 'asn_kedinasan', sektor: 'aparat', hariKerja: 5, nama: 'ASN / PNS Kementerian & Pemda', kantorNama: 'Kantor Gubernur / Kementerian', minLvl: 1, syaratKedinasan: ['stan_ipdn'], gaji: 10800000, jamMasuk: 8, jamPulang: 16, jam: 8, jarakKm: 9.0, cocok: ['admpublik', 'akuntansi', 'hukum'], ket: 'Syarat PKN STAN / IPDN · Absen finger ketat, Tukin, SKP, THR & Gaji ke-13' },
    { id: 'polri_perwira', sektor: 'aparat', hariKerja: 5, nama: 'Perwira Polisi (AKPOL)', kantorNama: 'Mapolda / Mabes Polri', minLvl: 1, syaratKedinasan: ['akpol'], gaji: 11800000, jamMasuk: 7, jamPulang: 16, jam: 9, jarakKm: 10.2, cocok: ['hukum'], ket: 'Syarat AKPOL · Komando operasi & penyidikan, Tukin perwira & Gaji ke-13' },
    { id: 'tni_perwira', sektor: 'aparat', hariKerja: 5, nama: 'Perwira TNI (AKMIL)', kantorNama: 'Kodam / Batalyon TNI', minLvl: 1, syaratKedinasan: ['akmil'], gaji: 12000000, jamMasuk: 7, jamPulang: 16, jam: 9, jarakKm: 11.0, cocok: [], ket: 'Syarat AKMIL · Disiplin militer tinggi, tugas perbatasan & tunjangan operasi' },

    /* 7. IT, Digital & Media Kreatif */
    { id: 'staf_it', sektor: 'tech', hariKerja: 5, nama: 'IT Support & SysAdmin Kantor', kantorNama: 'PT Cakra Digital Indonesia', minLvl: 2, gaji: 6200000, jamMasuk: 8, jamPulang: 17, jam: 9, jarakKm: 9.4, cocok: ['ti', 'si', 'telektro'], ket: 'Syarat D3 · Troubleshooting, maintenance server & bonus kuartal' },
    { id: 'desainer_kreator', sektor: 'tech', hariKerja: 5, nama: 'Desainer UI/UX & Social Media Specialist', kantorNama: 'Agensi Kreatif Digital Nusantara', minLvl: 2, gaji: 7200000, jamMasuk: 9, jamPulang: 17, jam: 8, jarakKm: 7.0, cocok: ['dkv', 'komunikasi', 'si'], ket: 'Syarat D3 · Kampanye konten, desain produk & bonus proyek viral' },
    { id: 'jurnalis_media', sektor: 'tech', hariKerja: 6, nama: 'Jurnalis / Reporter Media & TV', kantorNama: 'Redaksi Media & TV Nasional', minLvl: 3, gaji: 7600000, jamMasuk: 8, jamPulang: 17, jam: 9, jarakKm: 8.6, cocok: ['komunikasi', 'hi', 'hukum'], ket: 'Syarat S1 · Liputan lapangan, deadline berita & bonus berita eksklusif' },
    { id: 'software_engineer', sektor: 'tech', hariKerja: 5, nama: 'Software Engineer / Programmer', kantorNama: 'Startup & Tech Unicorn Indonesia', minLvl: 3, gaji: 13500000, jamMasuk: 9, jamPulang: 18, jam: 9, jarakKm: 10.0, cocok: ['ti', 'si', 'telektro'], ket: 'Syarat S1 IT · Sprint coding, deploy produksi, hotfix & bonus kuartal besar' },
    { id: 'remote_usd', sektor: 'tech', hariKerja: 5, nama: 'Remote Engineer / Designer (Klien US)', kantorNama: 'Remote Global (WFH · USD)', minLvl: 3, gajiUsd: 1800, gaji: 29160000, jamMasuk: 9, jamPulang: 17, jam: 8, jarakKm: 0.5, cocok: ['ti', 'si', 'dkv', 'komunikasi'], ket: 'Syarat S1 IT/DKV · WFH gaji $1.800 USD/bln mengikuti kurs dolar harian!' },

    /* 8. Transportasi, Penerbangan & Maritim */
    { id: 'masinis_kai', sektor: 'trans', hariKerja: 6, nama: 'Petugas Operasional Bandara / Avsec & Ground', kantorNama: 'Angkasa Pura / Operasional Trans', minLvl: 1, gaji: 6800000, jamMasuk: 7, jamPulang: 16, jam: 9, jarakKm: 15.0, cocok: ['tindustri', 'telektro', 'perhotelan'], ket: 'Syarat SMA/SMK · Tes kesehatan pre-dinas, zero incident & tunjangan dinas' },
    { id: 'pelayaran', sektor: 'trans', hariKerja: 6, nama: 'Perwira Pelayaran / Nahkoda Niaga', kantorNama: 'Pelabuhan & Armada Niaga', minLvl: 1, syaratKedinasan: ['stip_pelayaran'], gaji: 19500000, jamMasuk: 8, jamPulang: 17, jam: 9, jarakKm: 14.5, cocok: ['kelautan'], ket: 'Syarat STIP Pelayaran · Navigasi muatan, uang layar & sertifikasi ANT' },
    { id: 'pilot_maskapai', sektor: 'trans', hariKerja: 6, nama: 'Pilot Maskapai Komersial', kantorNama: 'Bandara Internasional', minLvl: 1, syaratKedinasan: ['pilot_cpl'], gaji: 36000000, jamMasuk: 7, jamPulang: 16, jam: 9, jarakKm: 18.0, cocok: [], ket: 'Syarat Lisensi Pilot CPL-IR · Flight allowance ekstra & gaji Rp36jt/bln!' },
    { id: 'kapal_pesiar', sektor: 'trans', hariKerja: 6, nama: 'Kru / Perwira Kapal Pesiar Internasional', kantorNama: 'Cruise Line Internasional (USD)', minLvl: 1, syaratKedinasan: ['stip_pelayaran'], gajiUsd: 2400, gaji: 38880000, jamMasuk: 8, jamPulang: 17, jam: 9, jarakKm: 15.0, cocok: ['perhotelan', 'kelautan'], ket: 'Syarat STIP Pelayaran · Gaji $2.400 USD/bln + tips dolar & akomodasi!' },

    /* 9. Perhotelan, Konstruksi & Hukum */
    { id: 'chef_hotel', sektor: 'pro', hariKerja: 6, nama: 'Chef / Koki Hotel & Restoran Bintang', kantorNama: 'Grand Hotel & Resort Kota', minLvl: 2, gaji: 7400000, jamMasuk: 9, jamPulang: 18, jam: 9, jarakKm: 7.4, cocok: ['perhotelan', 'manajemen'], ket: 'Syarat D3 · Rush hour kitchen, VIP banquet & service charge bulanan' },
    { id: 'arsitek_sipil', sektor: 'pro', hariKerja: 6, nama: 'Site Engineer / Arsitek Proyek Konstruksi', kantorNama: 'PT Wijaya Karya / Konsultan Proyek', minLvl: 3, gaji: 11500000, jamMasuk: 8, jamPulang: 17, jam: 9, jarakKm: 12.6, cocok: ['tsipil', 'arsitektur', 'tmesin'], ket: 'Syarat S1 Sipil/Arsitektur · Pengawasan proyek, RAB & bonus serah terima' },
    { id: 'advokat_notaris', sektor: 'pro', hariKerja: 5, nama: 'Pengacara / Legal Officer & Notaris', kantorNama: 'Firma Hukum & Kantor Notaris', minLvl: 3, gaji: 12800000, jamMasuk: 8, jamPulang: 17, jam: 9, jarakKm: 9.2, cocok: ['hukum', 'admpublik'], ket: 'Syarat S1 Hukum · Drafting kontrak/akta, sidang klien & success fee perkara' }
  ];
  var KERJA_SAMPINGAN = [
    { id: 'spx_borong', nama: 'Kurir Paket Borongan (SPX/J&T)', menit: 180, upah: 115000, stamina: -24, stres: 10, butuhMotor: true, ket: 'Antar 35 paket area sekitar (3 jam) · cair tunai langsung' },
    { id: 'jasa_konten', nama: 'Jasa Foto & Video Konten UMKM', menit: 120, upah: 165000, stamina: -12, stres: 6, butuhMotor: false, ket: 'Pakai kamera HP-mu untuk foto produk lokal (bonus HP flagship!)' },
    { id: 'dropship_hp', nama: 'Jualan Online / Dropship dari HP', menit: 60, upah: 85000, stamina: -6, stres: 4, butuhMotor: false, ket: 'Kelola pesanan online 1 jam dari mana saja (butuh kuota/WiFi)' }
  ];
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) window.KK_SEJARAH.daftar(KERJA_SAMPINGAN, ['upah'], 'upah'); /* P196: harga ikut tahun game */

  /* ---------- 5. Bisnis Tambahan Nyata ---------- */
  var BISNIS_LIST = [
    { id: 'warung_madura', nama: 'Warung Madura 24 Jam', ikon: '🏪', modal: 12000000, labaHari: 380000, ket: 'Buka 24 jam jual sembako, bensin eceran, rokok & token PLN' },
    { id: 'laundry_kilo', nama: 'Laundry Kiloan Express', ikon: '🧺', modal: 18000000, labaHari: 520000, ket: 'Ramai anak kos & keluarga, mesin cuci & setrika uap' },
    { id: 'barbershop', nama: 'Barbershop Modern AC', ikon: '💈', modal: 28000000, labaHari: 780000, ket: 'Potong rambut pria modern, margin tinggi & pelanggan rutin' },
    { id: 'cuci_steam', nama: 'Usaha Cuci Steam Motor & Mobil', ikon: '🚿', modal: 35000000, labaHari: 950000, ket: 'Ramai tiap habis hujan & akhir pekan · hidrolik profesional' }
  ];
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) window.KK_SEJARAH.daftar(BISNIS_LIST, ['modal', 'labaHari'], 'harga'); /* P196: harga ikut tahun game */

  function levelDidik(id) {
    var f = PENDIDIKAN.filter(function (x) { return x.id === id; })[0];
    return f ? f.level : 1;
  }
  function namaDidik(id) {
    var f = PENDIDIKAN.filter(function (x) { return x.id === id; })[0];
    return f ? f.nama : 'SMA / SMK';
  }
  function namaJurusan(id) {
    var f = JURUSAN_KULIAH.filter(function (x) { return x.id === id; })[0];
    return f ? f.nama : '';
  }
  function gajiEfektif(S, kj) {
    if (!kj) return 0;
    var fu = (g.KK_SEJARAH && g.KK_SEJARAH.fu && S && S.hari != null) ? g.KK_SEJARAH.fu(S) : ((S && S.eko && S.eko.umkMult) || 1);
    var fNeg = (g.KK_LN && g.KK_LN.faktorGajiNegara && S) ? g.KK_LN.faktorGajiNegara(S) : 1;
    var dasar = kj.gajiUsd
      ? Math.round(kj.gajiUsd * ((S && S.eko && S.eko.kursUsd) || 16200))
      : Math.round(kj.gaji * fu * fNeg);
    var jur = S && S.profil && S.profil.jurusan;
    var cocok = jur && kj.cocok && kj.cocok.indexOf(jur) >= 0;
    var ordal = (S && S.eko && S.eko.ordalBonus) || 0;
    var mult = (cocok ? 1.15 : 1) * (1 + ordal);
    return Math.round(dasar * mult / 50000) * 50000;
  }

  function siapkan(S) {
    if (!S) return S;
    S.profil = S.profil || { gender: 'cewek', tglLahir: '2000-05-15', agama: 'Islam', etnis: 'Jawa' };
    if (!S.profil.pendidikan) S.profil.pendidikan = 'sma';
    if (!S.profil.kedinasan) S.profil.kedinasan = {};
    if (S.profil.jurusan === 'kedokteran' && !S.profil.dokterTahap && levelDidik(S.profil.pendidikan) >= 3) S.profil.dokterTahap = 'sked';
    if (S.diri && typeof S.diri.stres !== 'number') S.diri.stres = 12;
    S.surat = S.surat || { simC: (S.hari || 0) + 1825, simA: (S.hari || 0) + 1825, tilang: [] };
    S.surat.tilang = S.surat.tilang || [];
    S.pakaian = S.pakaian || { milik: { kaos_harian: true, jaket_driver: true }, pakai: 'jaket_driver', aks: {} };
    S.pakaian.milik = S.pakaian.milik || { kaos_harian: true };
    S.pakaian.aks = S.pakaian.aks || {};
    S.invest = S.invest || { harga: {}, milik: {}, updateHari: -1 };
    INVEST_KATALOG.forEach(function (a) {
      if (!S.invest.harga[a.id] || S.invest.versi !== 196) S.invest.harga[a.id] = hargaSejarahInvest(S, a, S.hari) || S.invest.harga[a.id] || a.hargaDasar;
    });
    S.invest.versi = 196;
    S.karier = S.karier || { id: null, kerjaHariIni: -1, hadirBulan: 0, thrTahun: 0 };
    S.bisnisLain = S.bisnisLain || {};
    S.sosial = S.sosial || { arisanHari: -1, kondanganHari: -1, kurbanTahun: 0 };
    return S;
  }

  function ubahStres(S, delta) {
    siapkan(S);
    if (!S.diri) return 0;
    S.diri.stres = batas((S.diri.stres || 0) + delta);
    return S.diri.stres;
  }

  /* ---------- Surat, SIM, & Tilang ETLE ---------- */
  function perpanjangSim(S, jenis) {
    siapkan(S);
    if (g.KK_VISA && g.KK_VISA.isWargaAsing && g.KK_VISA.isWargaAsing(S)) return 'Layanan SIM / KTP Indonesia ditutup untuk warga negara asing.';
    var biaya = jenis === 'simA' ? 250000 : 185000;
    var by = UANG.bayarPilihan(S, biaya, 'Perpanjang ' + (jenis === 'simA' ? 'SIM A' : 'SIM C') + ' (5 tahun)', S._metodeBayar || 'bank');
    if (by !== true) return by;
    S.surat[jenis] = Math.max(S.hari, S.surat[jenis] || S.hari) + 1825;
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + biaya;
    return { ok: true, teks: '🪪 ' + (jenis === 'simA' ? 'SIM A' : 'SIM C') + ' resmi diperpanjang 5 tahun (' + rp(biaya) + ')!' };
  }
  function bayarTilang(S, idx) {
    siapkan(S);
    var t = S.surat.tilang[idx];
    if (!t) return 'Data tilang tidak ditemukan.';
    var by = UANG.bayarPilihan(S, t.denda, 'Bayar Tilang BRIVA: ' + t.alasan, S._metodeBayar || 'bank');
    if (by !== true) return by;
    S.surat.tilang.splice(idx, 1);
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + t.denda;
    ubahStres(S, -8);
    return { ok: true, teks: '✅ Tilang BRIVA (' + t.alasan + ') lunas ' + rp(t.denda) + '.' };
  }
  function cekRaziaJalan(S, mode) {
    siapkan(S);
    var isCar = mode === 'mobil';
    var simExp = isCar ? (S.hari > (S.surat.simA || 0)) : (S.hari > (S.surat.simC || 0));
    var pjkTelat = isCar ? (S.mobil && S.hari > (S.mobil.pajakTempo || S.hari + 1)) : (S.motor && S.hari > (S.motor.pajakTempo || S.hari + 1));
    var tanpaHelm = !isCar && !(S.pakaian.aks && (S.pakaian.aks.helm_kyt || S.pakaian.aks.helm_arai)) && Math.random() < 0.12;
    if ((simExp || pjkTelat || tanpaHelm) && Math.random() < 0.08) {
      var alasan = simExp ? (isCar ? 'SIM A mati' : 'SIM C mati') : pjkTelat ? 'Pajak STNK telat' : 'Helm tidak standar SNI (ETLE)';
      var denda = simExp ? 500000 : pjkTelat ? 350000 : 250000;
      S.surat.tilang.push({ hari: S.hari, alasan: alasan, denda: denda });
      ubahStres(S, 14);
      return '🚨 Kena Razia / Kamera ETLE (' + alasan + ')! Denda ' + rp(denda) + ' masuk ke menu 🪪 Surat & Polisi.';
    }
    return null;
  }

  /* ---------- Ban Brand Nyata, Tambal Ban & Cuci Steam ---------- */
  function gantiBanMerek(S, jenis, banId) {
    siapkan(S);
    var isCar = jenis === 'mobil', knd = isCar ? S.mobil : S.motor;
    if (!knd) return isCar ? 'Belum punya mobil.' : 'Belum punya motor.';
    var list = isCar ? BAN_MOBIL : BAN_MOTOR;
    var b = list.filter(function (x) { return x.id === banId; })[0];
    if (!b) return 'Merek ban tidak ditemukan.';
    var by = UANG.bayarPilihan(S, b.harga, 'Ganti ban ' + b.nama + ' (' + knd.nama + ')', S._metodeBayar || 'bank');
    if (by !== true) return by;
    knd.kmBan = knd.km;
    knd.merekBan = b.nama;
    knd.awetBan = b.awet;
    knd.banBocor = false;
    S.hariIni.bengkel = (S.hariIni.bengkel || 0) + b.harga;
    return { ok: true, teks: '🛞 ' + knd.nama + ' dipasangi ban baru ' + b.nama + ' (' + rp(b.harga) + ', awet ' + b.awet.toLocaleString('id-ID') + ' km)!' };
  }
  function tambalBan(S, jenis) {
    siapkan(S);
    var isCar = jenis === 'mobil', knd = isCar ? S.mobil : S.motor;
    if (!knd) return 'Kendaraan tidak ditemukan.';
    var biaya = isCar ? 45000 : 20000;
    var by = UANG.bayarPilihan(S, biaya, 'Tambal ban tubeless ' + knd.nama, S._metodeBayar || 'dompet');
    if (by !== true) return by;
    knd.banBocor = false;
    S.hariIni.bengkel = (S.hariIni.bengkel || 0) + biaya;
    return { ok: true, menit: 20, teks: '🔧 Ban ' + knd.nama + ' selesai ditambal (' + rp(biaya) + ', 20 mnt). Siap jalan lagi!' };
  }
  /* P313: cuci motor/mobil sendiri (gratis, capek & lebih lama dari cuci steam; tanpa bonus rating besar) */
  function cuciSendiri(S, jenis) {
    siapkan(S);
    var isCar = jenis === 'mobil';
    var knd = isCar ? S.mobil : S.motor;
    if (!knd) return isCar ? 'Belum punya mobil.' : 'Belum punya motor.';
    if (S.ojek && S.ojek.trip) return 'Selesaikan order dulu sebelum mencuci kendaraan.';
    if (S.diri && (S.diri.stamina || 0) < 15) return 'Stamina terlalu rendah untuk mencuci kendaraan. Istirahat dulu.';
    var kotorSebelum = knd.kotor || 0;
    if (kotorSebelum <= 0) return (knd.nama || (isCar ? 'Mobil' : 'Motor')) + ' masih bersih, belum perlu dicuci.';
    /* P452: cuci sendiri tetap berbayar (sabun, shampo kendaraan, semir ban) */
    var biayaSabun = isCar ? 10000 : 5000;
    var bySb = UANG.bayarPilihan(S, biayaSabun, 'Sabun & shampo cuci ' + (isCar ? 'mobil' : 'motor'), S._metodeBayar || 'dompet');
    if (bySb !== true) return bySb;
    S.hariIni.bengkel = (S.hariIni.bengkel || 0) + biayaSabun;
    if (S.diri) S.diri.stamina = Math.max(0, (S.diri.stamina || 0) - (isCar ? 10 : 6));
    if (S.ojek) S.ojek.cuciSampai = Math.max(S.ojek.cuciSampai || 0, S.hari + 1);
    knd.kotor = 0;
    knd.jenisKotor = '';
    knd.lunturHujan = 0;
    return { ok: true, menit: isCar ? 50 : 30, teks: '🧽 ' + (knd.nama || (isCar ? 'Mobil' : 'Motor')) + ' selesai dicuci sendiri (sabun & shampo ' + rp(biayaSabun) + '). Kotoran ' + Math.ceil(kotorSebelum) + '/10 bersih. Stamina berkurang ' + (isCar ? 10 : 6) + '%.' };
  }

  function cuciSteam(S, jenis) {
    siapkan(S);
    var isTruk = jenis === 'truk';
    var isCar = jenis === 'mobil';
    var knd = isTruk ? (S.distrib && S.distrib.truk) : (isCar ? S.mobil : S.motor);
    if (!knd) return isTruk ? 'Tidak ada truk dinas aktif.' : (isCar ? 'Belum punya mobil.' : 'Belum punya motor.');
    var biaya = isTruk ? 85000 : isCar ? 45000 : 15000;
    var kotorSebelum = knd.kotor || 0;
    var by = UANG.bayarPilihan(S, biaya, 'Cuci steam ' + (knd.nama || (isTruk ? 'Truk Box' : 'Kendaraan')), S._metodeBayar || 'dompet');
    if (by !== true) return by;
    if (S.ojek) {
      S.ojek.cuciSampai = S.hari + 3;
      S.ojek.rating = Math.min(5, Math.round(((S.ojek.rating || 4.85) + 0.04) * 100) / 100);
    }
    S.hariIni.bengkel = (S.hariIni.bengkel || 0) + biaya;
    knd.kotor = 0;
    knd.jenisKotor = '';
    knd.lunturHujan = 0;
    return { ok: true, menit: 25, teks: '🚿 ' + (knd.nama || 'Kendaraan') + ' dicuci steam kinclong (' + rp(biaya) + ')! ' + (kotorSebelum > 0 ? 'Kotoran ' + Math.ceil(kotorSebelum) + '/10 bersih total kembali. ' : '') + 'Rating penumpang lebih mantap selama 3 hari.' };
  }

  /* ---------- Mall & Toko Fashion: Pakaian, Bawahan, Sepatu & Aksesoris Driver (Sinkron 100% dengan Lemari & Karakter!) ---------- */
  function sinkronItemKeLemari(S, p) {
    if (!S || !p) return;
    S.lemari = S.lemari || { atasan: ['none'], bawahan: ['none'] };
    S.profil = S.profil || {};
    S.profil.tampilan = S.profil.tampilan || S.tampilan || {};
    if (p.jenis === 'bawahan') {
      var arrB = S.lemari.bawahan || ['none'];
      if (arrB.indexOf(p.id) < 0 && arrB.indexOf(p.kode || 'panjang') < 0) arrB.push(p.id);
      S.lemari.bawahan = arrB;
      S.profil.tampilan.bawahan = p.kode || 'panjang';
      S.profil.tampilan.bawahanId = p.id;
      if (p.warna) S.profil.tampilan.warnaCelana = p.warna;
      S.pakaian.pakaiBawahan = p.id;
    } else if (p.jenis === 'sepatu') {
      S.pakaian.pakaiSepatu = p.id;
    } else {
      var kdA = p.kode || 'kaos';
      var arrA = S.lemari.atasan || ['none'];
      if (arrA.indexOf(p.id) < 0 && arrA.indexOf(kdA) < 0) arrA.push(p.id);
      S.lemari.atasan = arrA;
      S.profil.tampilan.atasan = kdA;
      S.profil.tampilan.atasanId = p.id;
      if (p.warna) S.profil.tampilan.warnaBaju = p.warna;
      S.pakaian.pakai = p.id;
    }
    S.tampilan = S.profil.tampilan;
  }
  function beliPakaian(S, id) {
    siapkan(S);
    var p = PAKAIAN.filter(function (x) { return x.id === id; })[0];
    if (!p) return 'Produk fashion tidak ditemukan.';
    if (S.pakaian.milik[id]) {
      sinkronItemKeLemari(S, p);
      return { ok: true, teks: (p.jenis === 'sepatu' ? '👟 ' : p.jenis === 'bawahan' ? '👖 ' : '👕 ') + 'Sekarang memakai ' + p.nama + '.' };
    }
    var by = UANG.bayarPilihan(S, p.harga, 'Toko Fashion: Beli ' + p.nama, S._metodeBayar || 'bank');
    if (by !== true) return by;
    S.pakaian.milik[id] = true;
    sinkronItemKeLemari(S, p);
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + p.harga;
    ubahStres(S, -10);
    return { ok: true, teks: '🛍️ ' + p.nama + ' (' + (p.merek || 'Resmi') + ' · ' + rp(p.harga) + ') berhasil dibeli, masuk Lemari & langsung dipakai! (+' + (p.karisma || 0) + ' Karisma)' };
  }
  function pakaiBaju(S, id) {
    siapkan(S);
    if (!S.pakaian.milik[id]) return 'Belum memiliki produk ini. Beli dulu di Toko Baju / Sepatu.';
    var p = PAKAIAN.filter(function (x) { return x.id === id; })[0];
    if (p) sinkronItemKeLemari(S, p);
    else S.pakaian.pakai = id;
    return { ok: true, teks: (p && p.jenis === 'sepatu' ? '👟 ' : p && p.jenis === 'bawahan' ? '👖 ' : '👕 ') + 'Berganti memakai ' + (p ? p.nama : id) + '.' };
  }
  function karismaFashion(S) {
    siapkan(S);
    var tot = 0;
    var ids = [S.pakaian && S.pakaian.pakai, S.pakaian && S.pakaian.pakaiBawahan, S.pakaian && S.pakaian.pakaiSepatu];
    ids.forEach(function (id) {
      if (!id) return;
      var p = PAKAIAN.filter(function (x) { return x.id === id; })[0];
      if (p && p.karisma) tot += p.karisma;
    });
    return tot;
  }
  function warnaBajuAktif(S) {
    siapkan(S);
    if (S && S.profil && S.profil.tampilan && S.profil.tampilan.warnaBaju) return S.profil.tampilan.warnaBaju;
    var p = PAKAIAN.filter(function (x) { return x.id === (S.pakaian && S.pakaian.pakai); })[0];
    return p && p.warna ? p.warna : '#00aa13';
  }
  function beliAksDriver(S, id) {
    siapkan(S);
    var a = AKS_DRIVER.filter(function (x) { return x.id === id; })[0];
    if (!a) return 'Aksesoris tidak ditemukan.';
    if (S.pakaian.aks[id]) return 'Sudah memiliki ' + a.nama + '.';
    var by = UANG.bayarPilihan(S, a.harga, 'Mall: Beli ' + a.nama, S._metodeBayar || 'bank');
    if (by !== true) return by;
    S.pakaian.aks[id] = true;
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + a.harga;
    return { ok: true, teks: '🛍️ ' + a.nama + ' dibeli (' + rp(a.harga) + ') & aktif dipakai!' };
  }

  /* ---------- Investasi Nyata 2026 ---------- */
  function hargaInvest(S, id) {
    siapkan(S);
    return S.invest.harga[id] || (INVEST_KATALOG.filter(function (x) { return x.id === id; })[0] || { hargaDasar: 100000 }).hargaDasar;
  }
  function beliInvest(S, id, qty) {
    siapkan(S);
    var a = INVEST_KATALOG.filter(function (x) { return x.id === id; })[0];
    qty = Math.max(1, Math.round(+qty || 1));
    if (!a) return 'Instrumen investasi tidak ditemukan.';
    var total = hargaInvest(S, id) * qty;
    var by = UANG.bayarPilihan(S, total, 'Investasi: Beli ' + qty + ' ' + a.satuan + ' ' + a.nama, S._metodeBayar || 'bank');
    if (by !== true) return by;
    var cur = S.invest.milik[id] || { qty: 0, modal: 0 };
    cur.qty += qty; cur.modal += total;
    S.invest.milik[id] = cur;
    return { ok: true, teks: '📈 Beli ' + qty + ' ' + a.satuan + ' ' + a.nama + ' (' + rp(total) + ') berhasil!' };
  }
  function jualInvest(S, id, qty) {
    siapkan(S);
    var a = INVEST_KATALOG.filter(function (x) { return x.id === id; })[0];
    var cur = S.invest.milik[id];
    if (!a || !cur || cur.qty <= 0) return 'Belum memiliki aset ini.';
    qty = qty === 'semua' ? cur.qty : Math.min(cur.qty, Math.max(1, Math.round(+qty || 1)));
    var hasil = hargaInvest(S, id) * qty;
    var modalProp = Math.round(cur.modal * (qty / cur.qty));
    cur.qty -= qty; cur.modal = Math.max(0, cur.modal - modalProp);
    if (cur.qty <= 0) delete S.invest.milik[id];
    S.bank.saldo += hasil;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Jual investasi: ' + qty + ' ' + a.satuan + ' ' + a.nama, jml: hasil });
    var untung = hasil - modalProp;
    return { ok: true, teks: '💰 Jual ' + qty + ' ' + a.satuan + ' ' + a.nama + ' cair ' + rp(hasil) + ' (' + (untung >= 0 ? 'laba +' : 'rugi −') + rp(Math.abs(untung)) + ') ke bank.' };
  }
  function nilaiPortofolio(S) {
    siapkan(S);
    var tot = 0, mod = 0;
    Object.keys(S.invest.milik || {}).forEach(function (id) {
      var cur = S.invest.milik[id];
      if (!cur || cur.qty <= 0) return;
      tot += hargaInvest(S, id) * cur.qty;
      mod += cur.modal || 0;
    });
    return { nilai: tot, modal: mod, laba: tot - mod };
  }

  /* ---------- Karier Kantoran, Kuliah Real-Time, Sekolah Kedinasan & Jalur Dokter Asli ---------- */
  function kuliahJurusan(S, jenjangId, jurusanId) {
    siapkan(S);
    if (S.kuliahAktif) return 'Kamu sedang menempuh pendidikan ' + S.kuliahAktif.nama + ' (sisa ' + Math.max(1, S.kuliahAktif.lulusPada - S.hari) + ' hari). Selesaikan dulu atau berhenti studi.';
    var target = PENDIDIKAN.filter(function (x) { return x.id === jenjangId; })[0];
    var jur = JURUSAN_KULIAH.filter(function (x) { return x.id === jurusanId; })[0];
    if (!target || target.level < 2) return 'Pilih jenjang D3, S1, atau S2.';
    if (!jur) return 'Pilih jurusan kuliah terlebih dahulu.';
    var curLvl = levelDidik(S.profil.pendidikan);
    if (curLvl >= target.level && S.profil.jurusan === jur.id) return 'Kamu sudah lulus ' + target.nama + ' ' + jur.nama + '.';
    if (target.id === 's2' && curLvl < 3) return 'Untuk mendaftar S2 Magister, selesaikan S1 Sarjana terlebih dahulu.';
    var ukt = (jur.id === 'kedokteran' && target.id === 's1') ? 12500000 : target.ukt;
    var by = UANG.bayarPilihan(S, ukt, 'Daftar & UKT Sem 1 ' + target.nama + ' — ' + jur.nama, S._metodeBayar || 'bank');
    if (by !== true) return by;
    var totalHari = target.tahun * 365;
    S.kuliahAktif = {
      tipe: 'kuliah', jenjang: target.id, jurusan: jur.id,
      nama: target.nama + ' ' + jur.nama, gelar: jur.id === 'kedokteran' ? 'S.Ked' : jur.gelar,
      mulaiHari: S.hari, lulusPada: S.hari + totalHari, totalHari: totalHari,
      ukt: ukt, semesterTotal: target.semester, semesterBayar: 1, tagihBerikut: S.hari + 180
    };
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + ukt;
    return { ok: true, menit: 60, teks: '🎓 Resmi terdaftar kuliah ' + S.kuliahAktif.nama + ' (' + target.tahun + ' tahun / ' + target.semester + ' semester, UKT ' + rp(ukt) + '/sem)! Studi berjalan otomatis sesuai kalender game.' };
  }
  function daftarKedinasan(S, id) {
    siapkan(S);
    if (S.kuliahAktif) return 'Kamu sedang menempuh pendidikan ' + S.kuliahAktif.nama + '. Selesaikan dulu studi saat ini.';
    var sk = SEKOLAH_KEDINASAN.filter(function (x) { return x.id === id; })[0];
    if (!sk) return 'Sekolah kedinasan tidak ditemukan.';
    if (S.profil.kedinasan && S.profil.kedinasan[id]) return 'Kamu sudah lulus dari ' + sk.nama + '.';
    var biayaAwal = (sk.daftar || 0) + (sk.ukt || 0);
    var by = UANG.bayarPilihan(S, biayaAwal, 'Daftar ' + sk.nama, S._metodeBayar || 'bank');
    if (by !== true) return by;
    var totalHari = sk.tahun * 365;
    S.kuliahAktif = {
      tipe: 'kedinasan', kedinasanId: sk.id,
      nama: sk.nama, gelar: sk.gelar,
      mulaiHari: S.hari, lulusPada: S.hari + totalHari, totalHari: totalHari,
      ukt: sk.ukt || 0, semesterTotal: sk.semester, semesterBayar: 1, tagihBerikut: S.hari + 180
    };
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + biayaAwal;
    return { ok: true, menit: 60, teks: sk.ikon + ' Lolos seleksi & resmi masuk ' + sk.nama + ' (' + sk.tahun + ' tahun)! Pendidikan berjalan otomatis sesuai kalender.' };
  }
  function lanjutTahapDokter(S, tahap, spesId) {
    siapkan(S);
    if (S.kuliahAktif) return 'Selesaikan dulu pendidikan yang sedang berjalan (' + S.kuliahAktif.nama + ').';
    var tDok = S.profil.dokterTahap || '';
    if (tahap === 'koas') {
      if (S.profil.jurusan !== 'kedokteran' || levelDidik(S.profil.pendidikan) < 3) return 'Harus lulus S1 Pendidikan Dokter (S.Ked) dulu sebelum masuk Koas!';
      if (tDok === 'koas_lulus' || tDok === 'sip' || tDok === 'spesialis') return 'Kamu sudah lulus program Koas (dr.).';
      var uktK = 11000000;
      var byK = UANG.bayarPilihan(S, uktK, 'Program Profesi Dokter (Koas) Sem 1', S._metodeBayar || 'bank');
      if (byK !== true) return byK;
      S.kuliahAktif = {
        tipe: 'dokter_koas', nama: 'Program Profesi Dokter (Koas 2 Thn)', gelar: 'dr.',
        mulaiHari: S.hari, lulusPada: S.hari + 730, totalHari: 730,
        ukt: uktK, semesterTotal: 4, semesterBayar: 1, tagihBerikut: S.hari + 180
      };
      S.hariIni.pribadi = (S.hariIni.pribadi || 0) + uktK;
      return { ok: true, menit: 60, teks: '🩺 Resmi masuk Program Koas RS (2 tahun / 4 semester)! Setelah lulus dapat gelar dr.' };
    }
    if (tahap === 'sip') {
      if (tDok !== 'koas_lulus') return 'Selesaikan Program Koas (dr.) dulu untuk mengurus STR & SIP Dokter Umum.';
      var biayaSip = 2500000;
      var byS = UANG.bayarPilihan(S, biayaSip, 'Pengurusan STR & SIP Dokter Umum (IDI & Dinkes)', S._metodeBayar || 'bank');
      if (byS !== true) return byS;
      S.kuliahAktif = {
        tipe: 'dokter_sip', nama: 'Pengurusan STR & SIP Praktik Dokter', gelar: 'dr. (SIP)',
        mulaiHari: S.hari, lulusPada: S.hari + 14, totalHari: 14,
        ukt: 0, semesterTotal: 1, semesterBayar: 1, tagihBerikut: S.hari + 999
      };
      S.hariIni.pribadi = (S.hariIni.pribadi || 0) + biayaSip;
      return { ok: true, menit: 60, teks: '📋 Permohonan STR & SIP Dokter Umum diproses (14 hari kalender). Setelah terbit bisa praktik Dokter Umum!' };
    }
    if (tahap === 'spesialis') {
      if (tDok !== 'sip') return 'Harus memiliki STR & SIP Dokter Umum aktif sebelum mendaftar PPDS Dokter Spesialis!';
      var sp = SPESIALIS_LIST.filter(function (x) { return x.id === spesId; })[0] || SPESIALIS_LIST[0];
      var uktSp = 18000000;
      var bySp = UANG.bayarPilihan(S, uktSp, 'Daftar PPDS Spesialis ' + sp.nama + ' Sem 1', S._metodeBayar || 'bank');
      if (bySp !== true) return bySp;
      var totH = sp.tahun * 365;
      S.kuliahAktif = {
        tipe: 'dokter_spesialis', spesialisId: sp.id, nama: 'PPDS ' + sp.nama + ' (' + sp.tahun + ' Thn)', gelar: sp.id,
        mulaiHari: S.hari, lulusPada: S.hari + totH, totalHari: totH,
        ukt: uktSp, semesterTotal: sp.tahun * 2, semesterBayar: 1, tagihBerikut: S.hari + 180
      };
      S.hariIni.pribadi = (S.hariIni.pribadi || 0) + uktSp;
      return { ok: true, menit: 60, teks: '🏥 Resmi diterima PPDS ' + sp.nama + ' (' + sp.tahun + ' tahun)! Setelah lulus membuka karier Dokter Spesialis (Rp42jt/bln).' };
    }
    return 'Tahap kedokteran tidak dikenal.';
  }
  function berhentiStudi(S) {
    siapkan(S);
    if (!S.kuliahAktif) return 'Tidak ada pendidikan yang sedang berjalan.';
    var nm = S.kuliahAktif.nama;
    S.kuliahAktif = null;
    return { ok: true, teks: 'Berhenti dari studi ' + nm + '.' };
  }
  function kuliahUpgrade(S) {
    siapkan(S);
    var curLvl = levelDidik(S.profil.pendidikan);
    var next = PENDIDIKAN.filter(function (x) { return x.level === curLvl + 1; })[0];
    if (!next) return 'Pendidikanmu sudah tingkat tertinggi (S2 Magister)!';
    return kuliahJurusan(S, next.id, S.profil.jurusan || 'manajemen');
  }
  function lamarKerja(S, id) {
    siapkan(S);
    var kj = KARIER_TETAP.filter(function (x) { return x.id === id; })[0];
    if (!kj) return 'Lowongan tidak ditemukan.';
    if (S.distrib && S.distrib.aktif) return 'Kamu masih bekerja sebagai supir distrik distributor. Resign dulu sebelum melamar kerja kantor.';
    if (S.kerjaBus && S.kerjaBus.aktif) return 'Kamu masih bekerja sebagai Supir Bus. Resign dulu sebelum melamar kerja kantor.';
    if (S.kerjaSupir && S.kerjaSupir.aktif) return 'Kamu masih bekerja sebagai Supir Ekspedisi. Resign dulu sebelum melamar kerja kantor.';
    if (S.kapalExpress && S.kapalExpress.aktif) return 'Kamu masih bekerja sebagai Nahkoda Kapal Express. Resign dulu sebelum melamar kerja kantor.';
    if (kj.syaratKedinasan && kj.syaratKedinasan.length && g.KK_VISA && g.KK_VISA.isWargaAsing && g.KK_VISA.isWargaAsing(S)) {
      return 'Jabatan ASN / TNI / Polri khusus untuk Warga Negara Indonesia (WNI).';
    }
    if (kj.syaratKedinasan && kj.syaratKedinasan.length) {
      var punyaKed = kj.syaratKedinasan.some(function (kid) { return S.profil.kedinasan && S.profil.kedinasan[kid]; });
      if (!punyaKed) return 'Butuh lulusan Sekolah Kedinasan (' + kj.syaratKedinasan.join(' / ') + ') untuk melamar ' + kj.nama + '. Daftar di tab 🎓 Kuliah & Kedinasan!';
    }
    if (kj.syaratDokter) {
      var td = S.profil.dokterTahap || '';
      if (kj.syaratDokter === 'sip' && td !== 'sip' && td !== 'spesialis') return 'Butuh lulus S1 Kedokteran → Koas (2 thn) → STR & SIP aktif untuk menjadi Dokter Umum!';
      if (kj.syaratDokter === 'spesialis' && td !== 'spesialis') return 'Butuh lulus PPDS Dokter Spesialis (5–6 tahun) untuk menjadi Dokter Spesialis!';
    }
    if (levelDidik(S.profil.pendidikan) < kj.minLvl) {
      var sy = PENDIDIKAN.filter(function (x) { return x.level === kj.minLvl; })[0];
      return 'Butuh pendidikan minimal ' + (sy ? sy.nama : 'lebih tinggi') + ' untuk posisi ' + kj.nama + '. Ambil Kuliah di tab 🎓 Kuliah dulu!';
    }
    S.karier.id = kj.id;
    S.karier.negara = (g.KK_LN && g.KK_LN.negaraAktif) ? g.KK_LN.negaraAktif(S) : 'id';
    S.karier.kota = (g.KK_DIRI && g.KK_DIRI.kabDi) ? (g.KK_DIRI.kabDi(S) || S.kota) : S.kota;
    S.karier.hadirBulan = 0;
    S.karier.level = 1;
    S.karier.kpi = 68;
    S.karier.cuti = 3;
    S.karier.sp = [];
    S.karier.insentifBulan = 0;
    S.karier.lemburBulan = 0;
    S.karier.jamLemburBulan = 0;
    S.karier.potonganBulan = 0;
    S.karier.telatBulan = 0;
    S.karier.mangkirBulan = 0;
    S.karier.totalHadir = 0;
    S.karier.mulaiKerja = S.hari || 0;
    S.karier.harian = { hari: S.hari || 0, absen: false, telat: false, inti: false, khusus: false, lembur: false, cuti: false };
    var gj = gajiEfektif(S, kj);
    var pangkat0 = (g.KK_KARIER && g.KK_KARIER.pangkatSekarang) ? g.KK_KARIER.pangkatSekarang(S) : 'Staff';
    var hKerja = (kj.hariKerja || 5) >= 6 ? 'Sen–Sab' : 'Sen–Jum';
    return { ok: true, teks: '💼 Diterima sebagai ' + kj.nama + ' (' + pangkat0 + ') di ' + kj.kantorNama + ' (gaji pokok ' + rp(gj) + '/bln + tunjangan · ' + (kj.jamMasuk || 8) + '.00–' + (kj.jamPulang || 17) + '.00 ' + hKerja + ')! Buka panel meja kerjamu di menu Karir.' };
  }
  function berhentiKerja(S) {
    siapkan(S);
    if (!S.karier.id) return 'Kamu sedang tidak terikat pekerjaan kantoran.';
    S.karier.id = null;
    S.karier.level = 1;
    S.karier.sp = [];
    return { ok: true, teks: 'Resign dari pekerjaan tetap selesai. Kini bebas penuh waktu.' };
  }
  function selesaiKerjaKantor(S) {
    siapkan(S);
    var kj = KARIER_TETAP.filter(function (x) { return x.id === S.karier.id; })[0];
    if (!kj) return { ok: false, teks: 'Pekerjaan tidak ditemukan.' };
    S.karier.kerjaHariIni = S.hari;
    S.karier.hadirBulan = (S.karier.hadirBulan || 0) + 1;
    S.karier.totalHadir = (S.karier.totalHadir || 0) + 1;
    if (g.KK_KARIER && g.KK_KARIER.siapkan) {
      var kk = g.KK_KARIER.siapkan(S);
      var pfK = g.KK_KARIER.profilJob(kj, S);
      kk.harian.absen = true;
      kk.harian.inti = true;
      kk.kpi = batas((kk.kpi || 65) + 8);
      kk.insentifBulan = (kk.insentifBulan || 0) + Math.round((pfK.tugasInti.insentif || 50000) * 0.7 / 5000) * 5000;
    }
    S.diri.stamina = batas((S.diri.stamina || 60) - 24);
    S.diri.kenyang = batas((S.diri.kenyang || 60) - 16);
    S.diri.minum = batas((S.diri.minum || 60) - 18);
    ubahStres(S, 10);
    var uangMakan = (g.KK_KARIER && g.KK_KARIER.profilJob) ? g.KK_KARIER.profilJob(kj, S).makanHarian : Math.round(45000 * ((g.KK_LN && g.KK_LN.faktorGajiNegara) ? g.KK_LN.faktorGajiNegara(S) : 1));
    if (UANG && UANG.tambahDompet) UANG.tambahDompet(S, uangMakan, 'Uang makan kerja ' + kj.kantorNama);
    else S.uang.dompet = (S.uang.dompet || 0) + uangMakan;
    var fmtUmK = (g.KK_LN && g.KK_LN.formatDariRp) ? g.KK_LN.formatDariRp(S, uangMakan) : rp(uangMakan);
    return { ok: true, teks: '🏢 Shift kerja di ' + kj.kantorNama + ' selesai (hadir bulan ini: ' + S.karier.hadirBulan + ' hr) + uang makan ' + fmtUmK + '! Kamu juga bisa ambil tugas khusus/lembur di Meja Kerja.' };
  }
  function masukKerjaHariIni(S) {
    siapkan(S);
    var kj = KARIER_TETAP.filter(function (x) { return x.id === S.karier.id; })[0];
    if (!kj) return 'Belum memiliki pekerjaan tetap. Lamar dulu di menu Karier.';
    var dow = KAL.tgl(S.hari).dow;
    var hKerja = kj.hariKerja || 5;
    if (dow === 0 || (hKerja <= 5 && dow === 6)) return 'Hari ini hari libur jadwal kerjamu! Nikmati waktu luang atau narik ojol.';
    if (S.kerjaSupir && S.kerjaSupir.aktif && S.kerjaSupir.hariIni && S.kerjaSupir.hariIni.masuk === S.hari) return 'Hari ini kamu sudah masuk shift supir ekspedisi. Kantor bisa dijalani di hari yang berbeda.';
    if (S.kerjaSupir && S.kerjaSupir.aktif && S.kerjaSupir.posisi) return 'Pikap bos masih di luar kota. Bawa pulang ke gudang dulu.';
    if (S.karier.kerjaHariIni === S.hari) return 'Kamu sudah masuk shift kerja hari ini! Cek Meja Kerja untuk tugas tambahan atau lembur.';
    if (S.diri.stamina < 20) return 'Stamina terlalu rendah untuk kerja. Tidur atau minum kopi dulu.';
    var mSkrg = Math.floor(S.menit) % 1440;
    if (mSkrg >= (kj.jamPulang || 17) * 60 - 30) return 'Jam kerja (' + (kj.jamMasuk || 8) + '.00–' + (kj.jamPulang || 17) + '.00) sudah hampir habis hari ini. Berangkat besok pagi!';
    return { ok: true, job: kj };
  }
  function kerjaSampingan(S, id) {
    siapkan(S);
    var ks = KERJA_SAMPINGAN.filter(function (x) { return x.id === id; })[0];
    if (!ks) return 'Pekerjaan sampingan tidak ditemukan.';
    if (ks.butuhMotor && !(g.KK_MOTOR && g.KK_MOTOR.siapPakai(S))) return 'Butuh motor yang tidak sedang disewakan untuk kerja sampingan ini.';
    if (S.diri.stamina < 18) return 'Stamina terlalu rendah. Istirahat dulu.';
    var efHp = (g.KK_DIRI && g.KK_DIRI.efekHp) ? g.KK_DIRI.efekHp(S) : { kontenBonus: 0 };
    var efKmp = (g.KK_DIRI && g.KK_DIRI.efekKomputer) ? g.KK_DIRI.efekKomputer(S) : { bonusFreelance: 0 };
    var efRmh = (g.KK_DIRI && g.KK_DIRI.efekRumah) ? g.KK_DIRI.efekRumah(S) : { bonusKerja: 0 };
    var efWf = (g.KK_DIRI && g.KK_DIRI.efekWifi) ? g.KK_DIRI.efekWifi(S) : { aktif: false, bonusFreelance: 0 };
    var multTotal = (id === 'jasa_konten' ? (efHp.kontenBonus || 0) : 0) + (efKmp.bonusFreelance || 0) + (efRmh.bonusKerja || 0) + (efWf.aktif ? (efWf.bonusFreelance || 0) : 0);
    /* P86/P607: Penghasilan sampingan fluktuatif + ikut tingkat upah negara & tahun berjalan */
    var fluktuasi = 0.78 + Math.random() * 0.34;
    var fNegS = (g.KK_LN && g.KK_LN.faktorGajiNegara) ? g.KK_LN.faktorGajiNegara(S) : 1;
    var upahDasar = Math.round(ks.upah * fNegS * fluktuasi / 5000) * 5000;
    var bonusAset = multTotal > 0 ? Math.round(upahDasar * multTotal / 5000) * 5000 : 0;
    var upah = Math.max(15000, upahDasar + bonusAset);
    if (UANG && UANG.tambahDompet) UANG.tambahDompet(S, upah, 'Kerja sampingan: ' + ks.nama);
    else {
      S.uang.dompet = (S.uang.dompet || 0) + upah;
      S.penghasilanBulanIni = (S.penghasilanBulanIni || 0) + upah;
    }
    S.diri.stamina = batas(S.diri.stamina + ks.stamina);
    ubahStres(S, ks.stres);
    var fmtUpahS = (g.KK_LN && g.KK_LN.formatDariRp) ? g.KK_LN.formatDariRp(S, upah) : rp(upah);
    var fmtBnsS = (g.KK_LN && g.KK_LN.formatDariRp) ? g.KK_LN.formatDariRp(S, bonusAset) : rp(bonusAset);
    return { ok: true, menit: ks.menit, teks: '⚡ Selesai ' + ks.nama + ' (' + ks.menit + ' mnt) · cair ' + fmtUpahS + (efWf.aktif ? ' (WiFi ' + efWf.mbps + ' Mbps lancar!)' : '') + (bonusAset > 0 ? ' (bonus perangkat +' + fmtBnsS + ')' : '') + ' ke Dompet!' };
  }

  /* ---------- Bisnis Tambahan Nyata ---------- */
  function pastikanDataBisnis(obj) {
    if (!obj) return null;
    if (typeof obj.kas !== 'number' || isNaN(obj.kas)) obj.kas = 0;
    if (obj.aktif == null) obj.aktif = true;
    if (!obj.level) obj.level = 1;
    if (obj.karyawan == null) obj.karyawan = 1;
    if (!obj.gajiKaryawan) obj.gajiKaryawan = 1400000;
    if (!obj.hargaMult) obj.hargaMult = 1;
    if (typeof obj.stok !== 'number' || isNaN(obj.stok)) obj.stok = 80;
    if (obj.promoHari == null) obj.promoHari = 0;
    if (obj.labaKemarin == null) obj.labaKemarin = 0;
    if (!obj.statusKemarin) obj.statusKemarin = 'Baru dibuka · atur strategi & stok';
    if (!obj.riwayat) obj.riwayat = [];
    return obj;
  }
  function bukaBisnis(S, id) {
    siapkan(S);
    var b = BISNIS_LIST.filter(function (x) { return x.id === id; })[0];
    if (!b) return 'Jenis bisnis tidak dikenal.';
    if (S.bisnisLain[id]) return 'Kamu sudah memiliki usaha ' + b.nama + '.';
    var by = UANG.bayarPilihan(S, b.modal, 'Modal buka usaha: ' + b.nama, S._metodeBayar || 'bank');
    if (by !== true) return by;
    S.bisnisLain[id] = pastikanDataBisnis({ dibuka: S.hari, level: 1, totalLaba: 0, kas: 0, aktif: true, karyawan: 1, gajiKaryawan: 1400000, hargaMult: 1, stok: 85, promoHari: 0 });
    return { ok: true, teks: b.ikon + ' Usaha ' + b.nama + ' resmi dibuka! Masuk ke menu kelola untuk atur harga, stok, karyawan & tarik kas usaha.' };
  }
  function kelolaBisnis(S, id, aksi, val) {
    siapkan(S);
    var b = BISNIS_LIST.filter(function (x) { return x.id === id; })[0];
    var obj = S.bisnisLain && S.bisnisLain[id];
    if (!b || !obj) return 'Usaha belum dimiliki.';
    pastikanDataBisnis(obj);
    if (aksi === 'tarikBank' || aksi === 'tarikDompet') {
      var j = Math.round(obj.kas || 0);
      if (j <= 0) return 'Kas ' + b.nama + ' masih Rp0.';
      obj.kas = 0;
      if (aksi === 'tarikDompet') {
        S.uang = S.uang || { kecil: 0, besar: 0, dompet: 0 };
        S.uang.dompet = (S.uang.dompet || 0) + j;
        return { ok: true, teks: '💵 Kas ' + b.nama + ' ' + rp(j) + ' diambil ke dompet pribadi.' };
      }
      S.bank.saldo += j;
      S.bank.mutasi.unshift({ n: S.hari, ket: 'Tarik Kas Usaha: ' + b.nama, jml: j });
      return { ok: true, teks: '🏦 Kas ' + b.nama + ' ' + rp(j) + ' disetor ke rekening bank.' };
    }
    if (aksi === 'toggleBuka') {
      obj.aktif = !obj.aktif;
      return { ok: true, teks: b.nama + (obj.aktif ? ' dibuka kembali.' : ' ditutup sementara (tanpa omzet, hemat operasional).') };
    }
    if (aksi === 'restok') {
      var biayaStok = Math.round(b.modal * 0.04 / 10000) * 10000;
      var byS = UANG.bayarPilihan(S, biayaStok, 'Restok bahan ' + b.nama, S._metodeBayar || 'bank');
      if (byS !== true) return byS;
      obj.stok = 100;
      return { ok: true, teks: '📦 Stok bahan & operasional ' + b.nama + ' diisi penuh 100% (' + rp(biayaStok) + ').' };
    }
    if (aksi === 'upgrade') {
      if (obj.level >= 4) return b.nama + ' sudah di level maksimal (Lv.4).';
      var biayaUp = Math.round(b.modal * (0.55 + obj.level * 0.35) / 50000) * 50000;
      var byU = UANG.bayarPilihan(S, biayaUp, 'Upgrade ' + b.nama + ' → Lv.' + (obj.level + 1), S._metodeBayar || 'bank');
      if (byU !== true) return byU;
      obj.level++;
      return { ok: true, teks: '⬆️ ' + b.nama + ' naik ke Level ' + obj.level + '! Kapasitas & potensi omzet naik signifikan.' };
    }
    if (aksi === 'karyawan') {
      obj.karyawan = Math.max(0, Math.min(5, (obj.karyawan || 0) + (+val || 0)));
      return { ok: true, teks: '👷 Karyawan ' + b.nama + ': ' + obj.karyawan + ' orang.' };
    }
    if (aksi === 'gaji') {
      obj.gajiKaryawan = Math.max(1000000, Math.min(4500000, (obj.gajiKaryawan || 1400000) + (+val || 0) * 100000));
      return { ok: true, teks: '💰 Gaji karyawan ' + b.nama + ' diatur ke ' + rp(obj.gajiKaryawan) + '/bln.' };
    }
    if (aksi === 'harga') {
      var hm = +val;
      if (hm === 0.85 || hm === 1 || hm === 1.2) obj.hargaMult = hm;
      return { ok: true, teks: '🏷️ Strategi harga ' + b.nama + ' diubah.' };
    }
    if (aksi === 'promo') {
      var bPromo = Math.round(b.modal * 0.03 / 10000) * 10000;
      var byP = UANG.bayarPilihan(S, bPromo, 'Promo & Spanduk ' + b.nama, S._metodeBayar || 'bank');
      if (byP !== true) return byP;
      obj.promoHari = (obj.promoHari || 0) + 5;
      return { ok: true, teks: '📣 Promo ' + b.nama + ' aktif ' + obj.promoHari + ' hari! Trafik pelanggan meningkat.' };
    }
    if (aksi === 'tutupPermanen') {
      var sisaK = Math.round(obj.kas || 0);
      var jualAset = Math.round(b.modal * 0.45 / 50000) * 50000;
      S.bank.saldo += sisaK + jualAset;
      S.bank.mutasi.unshift({ n: S.hari, ket: 'Tutup & jual aset ' + b.nama, jml: sisaK + jualAset });
      delete S.bisnisLain[id];
      return { ok: true, teks: '🔒 Usaha ' + b.nama + ' resmi ditutup. Nilai jual aset + sisa kas ' + rp(sisaK + jualAset) + ' masuk rekening.' };
    }
    return 'Aksi bisnis tidak dikenal.';
  }

  /* ---------- Komunitas Driver & Acara Sosial ---------- */
  function infoSpotGacor(menit) {
    var jam = Math.floor((menit || 480) % 1440 / 60);
    if (jam >= 6 && jam < 10) return '🔥 Jam Berangkat Kerja (06–09): Perumahan, Terminal & Pelabuhan ramai GoRide/GoCar!';
    if (jam >= 11 && jam < 14) return '🍽️ Jam Makan Siang (11–14): Perkantoran & Kuliner ramai order GoFood!';
    if (jam >= 16 && jam < 20) return '🌆 Jam Pulang Kerja (16–20): Mall, Pusat Kota & Stasiun paling gacor!';
    if (jam >= 20) return '🌙 Malam Hari: Kuliner malam, kafe & bandara/pool travel paling ramai.';
    return '☕ Pagi/Siang Santai: Area pasar & pertokoan stabil order paket & penumpang.';
  }
  function acaraSosial(S, jenis) {
    siapkan(S);
    if (jenis === 'kondangan') {
      if (S.sosial.kondanganHari === S.hari) return 'Hari ini sudah menghadiri kondangan.';
      var amplop = 100000;
      var by = UANG.bayarPilihan(S, amplop, 'Amplop Kondangan teman/tetangga', S._metodeBayar || 'dompet');
      if (by !== true) return by;
      S.sosial.kondanganHari = S.hari;
      S.diri.kenyang = 100; S.diri.minum = 100;
      ubahStres(S, -18);
      (S.teman || []).slice(0, 3).forEach(function (t) { t.hubungan = Math.min(100, (t.hubungan || 40) + 6); });
      return { ok: true, menit: 90, teks: '💐 Hadir Kondangan (amplop ' + rp(amplop) + ')! Makan prasmanan kenyang 100%, stres turun & relasi teman naik!' };
    }
    if (jenis === 'arisan') {
      if (S.sosial.arisanHari === S.hari) return 'Sudah ikut kumpul Arisan Driver hari ini.';
      var iuran = 100000;
      var byA = UANG.bayarPilihan(S, iuran, 'Iuran Arisan Komunitas Driver', S._metodeBayar || 'dompet');
      if (byA !== true) return byA;
      S.sosial.arisanHari = S.hari;
      ubahStres(S, -14);
      var menang = Math.random() < 0.16;
      if (menang) {
        S.uang.dompet = (S.uang.dompet || 0) + 800000;
        return { ok: true, menit: 60, teks: '🎉 NARIK ARISAN! Kamu menang kocokan Arisan Driver +Rp800.000 tunai!' };
      }
      return { ok: true, menit: 60, teks: '🤝 Kumpul Arisan Komunitas Driver (' + rp(iuran) + '). Dapat banyak info spot gacor & stres berkurang!' };
    }
    if (jenis === 'kurban') {
      var thn = KAL.tgl(S.hari).y;
      if (S.sosial.kurbanTahun === thn) return 'Kamu sudah berkurban tahun ' + thn + ' ini. InsyaAllah berkah!';
      var biayaK = 2800000;
      var byK = UANG.bayarPilihan(S, biayaK, 'Patungan Kurban Iduladha ' + thn, S._metodeBayar || 'bank');
      if (byK !== true) return byK;
      S.sosial.kurbanTahun = thn;
      S.diri.rasaBersalah = 0; ubahStres(S, -35); S.diri.kesehatan = batas((S.diri.kesehatan || 80) + 10);
      return { ok: true, menit: 60, teks: '🐐 Alhamdulillah! Ibadah Kurban tahun ' + thn + ' (' + rp(biayaK) + ') tercatat. Hati tenang & penuh berkah!' };
    }
    return 'Acara tidak dikenal.';
  }

  /* ---------- Domisili Nomaden & Tier Wilayah (Kota / Kabupaten / Desa) ---------- */
  function tierWilayah(S) {
    var fTrv = (S && S.travel && S.travel.aktif && g.KK_TRAVEL && g.KK_TRAVEL.fase) ? g.KK_TRAVEL.fase(S) : null;
    var lok = (fTrv && fTrv.lokSekarang) ? fTrv.lokSekarang : ((g.KK_OJEK && g.KK_OJEK.lokasiSekarang) ? g.KK_OJEK.lokasiSekarang(S) : null);
    if (!lok) return 'kota';
    if (lok.kabId === 'pontianak' || lok.kabId === 'singkawang') {
      if (lok.kecId === 'ptk_utr' || lok.kecId === 'skw_utr' || lok.kecId === 'skw_tim') return 'kabupaten';
      return 'kota';
    }
    if (lok.kabId === 'palangkaraya') {
      if (lok.kecId === 'plk_rakumpit') return 'desa';
      if (lok.kecId === 'plk_bbatu' || lok.kecId === 'plk_sabangau') return 'kabupaten';
      return 'kota';
    }
    /* ibu kota kabupaten (kecamatan pertama di daftar kab) = kabupaten, kecamatan pedalaman lainnya = desa */
    var kb = g.KK_WILAYAH && (g.KK_WILAYAH.kab ? g.KK_WILAYAH.kab(lok.kabId) : (g.KK_WILAYAH.kalbar && g.KK_WILAYAH.kalbar[lok.kabId]));
    if (kb && kb.kec && kb.kec.length) {
      if (kb.kec[0].id === lok.kecId) return 'kabupaten';
      return 'desa';
    }
    if (lok.kabNama && /^Kab\./i.test(lok.kabNama)) return 'kabupaten';
    return 'kota';
  }
  function pindahDomisili(S, kabId, kecId, opsi) {
    siapkan(S);
    if (S.surat.tilang && S.surat.tilang.length > 0) return 'Lunasi dulu tilang ETLE di menu 🪪 Surat & Polisi sebelum pindah domisili.';
    var W = g.KK_WILAYAH;
    var kb = W && (W.kab ? W.kab(kabId) : (W.kalbar && W.kalbar[kabId]));
    if (!kb) return 'Wilayah tujuan belum tersedia.';
    var kc = kb.kec.filter(function (x) { return x.id === kecId; })[0] || kb.kec[0];
    var titik = W.titikDesa(kabId, kc, kc.desa[0]);
    var op = opsi || {};
    var asalKabSebelum = op.asalKabId || S.kota;
    var asalKecSebelum = op.asalKecId || (S.rumah && S.rumah.wilayah && S.rumah.wilayah.kecId) || '';
    var asalNamaSebelum = op.asalKabNama || (S.rumah && S.rumah.wilayah && S.rumah.wilayah.kabNama) || asalKabSebelum;
    /* P563: pindah lewat pesawat/kapal (tanpa kendaraan): kos/kontrakan/apartemen lama DITINGGAL, barang ikut tertinggal,
       sewanya tetap dibayar tiap bulan. Pindah balik ke kota tersebut = hunian lama dipulihkan. */
    var sewaTinggal = !!op.tinggalSewaLama && S.rumah && S.rumah.jenis && S.rumah.jenis !== 'rumah' && (S.rumah.sewa || 0) > 0;
    if (S.rumahLama && S.rumahLama.kabId === kabId && !sewaTinggal) {
      var rlBalik = S.rumahLama;
      S.rumahLama = null;
      S.rumah = { jenis: rlBalik.jenis || 'kos', hunianId: rlBalik.hunianId, katHunian: rlBalik.katHunian, sewa: rlBalik.sewa, kwh: rlBalik.kwh || 10,
        barang: rlBalik.barang || {}, infoBarang: rlBalik.infoBarang || {}, wifi: false, tempo: rlBalik.tempo, padam: false, jarak: rlBalik.jarak };
    } else if (sewaTinggal) {
      S.rumahLama = { kabId: asalKabSebelum, kecId: asalKecSebelum, kabNama: asalNamaSebelum, jenis: S.rumah.jenis, hunianId: S.rumah.hunianId,
        katHunian: S.rumah.katHunian, sewa: S.rumah.sewa, kwh: S.rumah.kwh, barang: S.rumah.barang || {}, infoBarang: S.rumah.infoBarang || {},
        tempo: S.rumah.tempo, jarak: S.rumah.jarak, tunggakan: 0 };
      var sewaBaruTinggal = g.KK_DIRI && g.KK_DIRI.hargaSewaHunian ? g.KK_DIRI.hargaSewaHunian(S, 'kos_ac', kabId) : S.rumah.sewa;
      S.rumah = { jenis: 'kos', hunianId: 'kos_ac', katHunian: 'kos', sewa: sewaBaruTinggal, kwh: 10, barang: {}, infoBarang: {}, wifi: false,
        tempo: S.rumahLama.tempo, padam: false, jarak: S.rumahLama.jarak };
    }
    /* Kunci kotaLokasi lama kendaraan & lokasi lama keluarga SEBELUM S.kota diubah ke kabId */
    var kunciKendLama = function (v) { if (v && !v.kotaLokasi) v.kotaLokasi = asalKabSebelum; };
    kunciKendLama(S.mobil);
    (S.armadaMobil || []).forEach(kunciKendLama);
    kunciKendLama(S.motor);
    (S.armadaMotor || []).forEach(kunciKendLama);
    var petaKotaKelLama = {};
    (S.keluarga || []).forEach(function (kl) {
      if (!kl || kl.phLuar) return;
      petaKotaKelLama[kl.id] = (g.KK_DIRI && g.KK_DIRI.kotaKeluarga) ? g.KK_DIRI.kotaKeluarga(S, kl) : (kl.kabId || asalKabSebelum);
    });
    S.kota = kabId;
    S.rumah = S.rumah || {};
    S.rumah.wilayah = titik;
    if (S.ojek) { S.ojek.lokasi = titik; S.ojek.pos = { x: 0, y: 0 }; }
    /* P372 & P622 & P666: Relokasi kendaraan utama HANYA jika benar-benar sedang terparkir di kota asal (anti-teleport kendaraan di kota ketiga!) */
    if (op.bawaMobil !== false) {
      if (S.mobil && (!S.mobil.kotaLokasi || S.mobil.kotaLokasi === asalKabSebelum)) S.mobil.kotaLokasi = kabId;
      if (S.armadaMobil && S.armadaMobil[S.mobilAktif || 0] && (!S.armadaMobil[S.mobilAktif || 0].kotaLokasi || S.armadaMobil[S.mobilAktif || 0].kotaLokasi === asalKabSebelum)) {
        S.armadaMobil[S.mobilAktif || 0].kotaLokasi = kabId;
      }
    }
    if (op.bawaMotor !== false) {
      if (S.motor && (!S.motor.kotaLokasi || S.motor.kotaLokasi === asalKabSebelum)) S.motor.kotaLokasi = kabId;
      if (S.armadaMotor && S.armadaMotor[S.motorAktif || 0] && (!S.armadaMotor[S.motorAktif || 0].kotaLokasi || S.armadaMotor[S.motorAktif || 0].kotaLokasi === asalKabSebelum)) {
        S.armadaMotor[S.motorAktif || 0].kotaLokasi = kabId;
      }
    }
    if (S.travel && !S.travel.trip) {
      S.travel.di = kabId;
      delete S.travel._kelilingKota;
      S.travel.tujuan = null;
      S.travel.tujuanDetail = null;
      S.travel.jalurPilihan = null;
      S.travel.antri = [];
    }
    /* P270, P581 & P622: Sinkronkan domisili keluarga/serumah sesuai pilihan (ikut pindah atau tetap di kota asal) */
    S.tamuRumah = null;
    var adaFilterKel = Array.isArray(op.bawaKeluargaIds);
    (S.keluarga || []).forEach(function (kl) {
      if (!kl || kl.phLuar) return;
      var klKota = petaKotaKelLama[kl.id] || kl.kabId || asalKabSebelum;
      if (adaFilterKel) {
        if (op.bawaKeluargaIds.indexOf(kl.id) >= 0) {
          kl.kabId = kabId; kl.kecId = kc.id;
          if (kl.ldr && kl.ldr.aktif) delete kl.ldr;
        } else if (klKota === asalKabSebelum || !kl.kabId || !(kl.ldr && kl.ldr.aktif)) {
          var kTinggal = (kl.ldr && kl.ldr.aktif && kl.ldr.kotaId) ? kl.ldr.kotaId : (klKota && klKota !== kabId ? klKota : asalKabSebelum);
          var nmTinggal = (kTinggal === asalKabSebelum) ? asalNamaSebelum : ((g.KK_RUTE && g.KK_RUTE.nama) ? g.KK_RUTE.nama(kTinggal) : kTinggal);
          kl.kabId = kTinggal;
          if (kTinggal === asalKabSebelum && asalKecSebelum) kl.kecId = asalKecSebelum;
          kl.ldr = {
            aktif: true,
            kotaId: kTinggal,
            kotaNama: nmTinggal,
            hunianNama: 'Hunian di ' + nmTinggal,
            alasan: 'Tetap tinggal di ' + nmTinggal,
            sejakHari: (kl.ldr && kl.ldr.sejakHari) || (S.hari || 0),
            hariHbTerakhir: (kl.ldr && kl.ldr.hariHbTerakhir) || kl.hariHbTerakhir || (S.hari || 0)
          };
        }
      } else if (!kl.ldr || !kl.ldr.aktif) {
        kl.kabId = kabId; kl.kecId = kc.id;
      }
    });
    (S.teman || []).forEach(function (t) {
      if (t && t.livingTogether) {
        if (!adaFilterKel || op.bawaKeluargaIds.indexOf(t.id) >= 0) { t.kabId = kabId; t.kecId = kc.id; }
        else if (!t.kabId) { t.kabId = asalKabSebelum; if (asalKecSebelum) t.kecId = asalKecSebelum; }
      }
    });
    if (g.KK_LN && g.KK_LN.sinkronNegaraLokasi) g.KK_LN.sinkronNegaraLokasi(S, kabId);
    var teksSewaLama = (sewaTinggal && S.rumahLama) ? ' Hunian lama di ' + S.rumahLama.kabNama + ' ditinggal & tetap disewa ' + rp(S.rumahLama.sewa) + '/bln.' : '';
    return { ok: true, teks: '🚚 Berhasil pindah domisili ke ' + titik.desa + ', Kec. ' + titik.kecNama + ' (' + titik.kabNama + ') · Suasana lingkungan: ' + tierWilayah(S).toUpperCase() + '!' + teksSewaLama };
  }

  /* ---------- Sosmed Endorse Monetisasi (P86: Realistis, tidak instan, mengikuti rezeki & syarat 5.000 followers) ---------- */
  function klaimEndorse(S) {
    siapkan(S);
    var sm = S.dunia && S.dunia.sosmed ? S.dunia.sosmed : {};
    var totFol = (sm.ig || 0) + (sm.threads || 0) + (sm.x || 0) + (sm.fb || 0) + (sm.tiktok || 0);
    if (totFol < 5000) return 'Belum ada brand masuk. Bangun akun hingga minimal 5.000 total pengikut aktif dulu (saat ini: ' + totFol.toLocaleString('id-ID') + ').';
    if (sm.endorseKlaimHari != null && (S.hari - sm.endorseKlaimHari) < 7) {
      return 'Belum ada tawaran brand baru. Cek lagi dalam ' + (7 - (S.hari - sm.endorseKlaimHari)) + ' hari.';
    }
    var rep = (S.eko && S.eko.reputasi != null) ? S.eko.reputasi : 68;
    if (rep < 40) return 'Reputasi publik akunmu sedang rendah (' + rep + '/100). Brand menunda kerja sama sampai reputasi pulih.';
    sm.endorseKlaimHari = S.hari;
    /* Peluang deal brand bergantung pada engagement, reputasi & garis takdir (tidak selalu langsung deal) */
    var peluangDeal = Math.min(0.82, 0.35 + (totFol / 40000) + (rep - 50) * 0.005);
    if (Math.random() > peluangDeal) {
      return '📩 Kamu mengajukan rate card ke beberapa brand, tapi kali ini belum jodoh (belum sesuai campaign mereka). Terus konsisten bikin konten!';
    }
    var efHp = (g.KK_DIRI && g.KK_DIRI.efekHp) ? g.KK_DIRI.efekHp(S) : { kontenBonus: 0 };
    var efKmpE = (g.KK_DIRI && g.KK_DIRI.efekKomputer) ? g.KK_DIRI.efekKomputer(S) : { bonusKonten: 0 };
    var efRmhE = (g.KK_DIRI && g.KK_DIRI.efekRumah) ? g.KK_DIRI.efekRumah(S) : { bonusKonten: 0 };
    var efWfE = (g.KK_DIRI && g.KK_DIRI.efekWifi) ? g.KK_DIRI.efekWifi(S) : { aktif: false, bonusStream: 0 };
    var kntKnd = 0;
    if (g.KK_RUTE && g.KK_RUTE.infoDampakMobil && S.mobil) kntKnd = Math.max(kntKnd, g.KK_RUTE.infoDampakMobil(S.mobil).kontenBonus || 0);
    if (g.KK_RUTE && g.KK_RUTE.infoDampakMotor && S.motor) kntKnd = Math.max(kntKnd, g.KK_RUTE.infoDampakMotor(S.motor).kontenBonus || 0);
    var bonusKontenTotal = (efHp.kontenBonus || 0) + (efKmpE.bonusKonten || 0) + (efRmhE.bonusKonten || 0) + (efWfE.aktif ? efWfE.bonusStream * 0.5 : 0) + kntKnd;
    var fakPop = (g.KK_WILAYAH && g.KK_WILAYAH.faktorPenduduk) ? g.KK_WILAYAH.faktorPenduduk(S) : 1;
    var rezeki = 0.65 + Math.random() * 0.75;
    var bayaran = Math.round(Math.min(18000000, Math.max(120000, totFol * 85 * (1 + bonusKontenTotal) * fakPop * rezeki)) / 5000) * 5000;
    S.bank.saldo += bayaran;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Endorse Brand Sosmed (' + totFol.toLocaleString('id-ID') + ' pengikut)', jml: bayaran });
    S.penghasilanBulanIni = (S.penghasilanBulanIni || 0) + bayaran;
    return { ok: true, bayaran: bayaran, teks: '💸 Deal Endorse Brand! Cair ' + rp(bayaran) + ' ke Rekening Bank (' + totFol.toLocaleString('id-ID') + ' pengikut).' };
  }

  var PROFIL_MICHAT = [
    { id: 'mc_bella', nama: 'Bella', usia: 22, jarak: 0.6, tarif: 350000, rating: 4.8, bio: 'Open BO hotel / apartemen sekitar · ramah & wangi · full service', tampilan: { kulit: '#f1c29b', rambut: '#2b1b17', gayaRambut: 'panjang', baju: '#e11d48', hijab: false, gender: 'cewek' } },
    { id: 'mc_clara', nama: 'Clara Cantik', usia: 24, jarak: 1.1, tarif: 500000, rating: 4.9, bio: 'Real pict 100% · short time / long time · bersih & nyaman', tampilan: { kulit: '#f7d5ba', rambut: '#4a2c2a', gayaRambut: 'gelombang', baju: '#9333ea', hijab: false, gender: 'cewek' } },
    { id: 'mc_siska', nama: 'Siska Manja', usia: 21, jarak: 0.9, tarif: 300000, rating: 4.7, bio: 'Mahasiswi butuh biaya kos · lokasi dekat pusat kota · fast respon', tampilan: { kulit: '#e8b38a', rambut: '#1c1917', gayaRambut: 'sebahu', baju: '#ec4899', hijab: false, gender: 'cewek' } },
    { id: 'mc_nadine', nama: 'Nadine VIP', usia: 25, jarak: 1.8, tarif: 850000, rating: 5.0, bio: 'Eks pramugari / model · khusus hotel bintang · privasi terjamin', tampilan: { kulit: '#fae0c8', rambut: '#5c3a21', gayaRambut: 'panjang', baju: '#b91c1c', hijab: false, gender: 'cewek' } },
    { id: 'mc_amel', nama: 'Amel Chubby', usia: 26, jarak: 0.5, tarif: 250000, rating: 4.6, bio: 'Kost bebas di gang dekat pangkalan · ramah & no drama', tampilan: { kulit: '#dfaa80', rambut: '#1f1612', gayaRambut: 'ikat', baju: '#f97316', hijab: false, gender: 'cewek' } },
    { id: 'mc_vanessa', nama: 'Vanessa Highclass', usia: 23, jarak: 2.4, tarif: 1200000, rating: 5.0, bio: 'Selebgram lokal · exclude room · kualitas premium & puas', tampilan: { kulit: '#fce5d2', rambut: '#3d2314', gayaRambut: 'gelombang', baju: '#7c3aed', hijab: false, gender: 'cewek' } },
    { id: 'mc_tari', nama: 'Tari Eksotis', usia: 27, jarak: 1.4, tarif: 400000, rating: 4.8, bio: 'Pijat relaksasi + plus-plus · bisa dipanggil ke rumah/hotel', tampilan: { kulit: '#c98d63', rambut: '#111111', gayaRambut: 'panjang', baju: '#0f766e', hijab: false, gender: 'cewek' } },
    { id: 'mc_angel', nama: 'Angel Model', usia: 24, jarak: 2.9, tarif: 1500000, rating: 5.0, bio: 'VIP Exclusive · wajah oriental · pengalaman bintang 5', tampilan: { kulit: '#fff0e2', rambut: '#3b2416', gayaRambut: 'panjang', baju: '#be123c', hijab: false, gender: 'cewek' } }
  ];
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) window.KK_SEJARAH.daftar(PROFIL_MICHAT, ['tarif'], 'harga'); /* P196: harga ikut tahun game */
  function daftarMichat(S) {
    if (g.KK_NPC_POOL && g.KK_NPC_POOL.daftarProfilMichatLawanJenis) {
      return g.KK_NPC_POOL.daftarProfilMichatLawanJenis(S);
    }
    return PROFIL_MICHAT;
  }
  function bookingMichat(S, id, pakaiKondom) {
    siapkan(S);
    var listMc = daftarMichat(S);
    var p = listMc.filter(function (x) { return x.id === id; })[0] || PROFIL_MICHAT.filter(function (x) { return x.id === id; })[0];
    if (!p) return 'Profil MiChat tidak ditemukan.';
    if (pakaiKondom) {
      var stokK = (S.diri && S.diri.stokKb && S.diri.stokKb.kondom) || 0;
      if (stokK <= 0) return 'Stok kondom habis! Beli dulu di Apotek atau pilih tanpa kondom (risiko kesehatan lebih tinggi).';
    }
    var by = UANG.bayarPilihan(S, p.tarif, 'Booking MiChat: ' + p.nama, S._metodeBayar || 'dompet');
    if (by !== true) return by;
    if (pakaiKondom && S.diri && S.diri.stokKb) S.diri.stokKb.kondom = Math.max(0, (S.diri.stokKb.kondom || 0) - 1);
    if (S.diri) {
      S.diri.hb = 0;
      S.diri.stamina = batas((S.diri.stamina || 60) - 14);
      if (!pakaiKondom && Math.random() < 0.08) S.diri.hiv = true;
    }
    ubahStres(S, -28);
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + p.tarif;
    return {
      ok: true, profil: p, pakaiKondom: !!pakaiKondom, menit: 60,
      teks: '💋 Booking MiChat bersama ' + p.nama + ' (' + rp(p.tarif) + ', ' + (pakaiKondom ? 'pakai kondom aman' : 'tanpa kondom') + ') selesai! HB 0% & stres turun drastis.'
    };
  }

  /* ---------- Pergantian Hari: Studi Real-Time, Rilis Produk Baru, Investasi, Gaji & THR ---------- */
  /* P196: harga emas dan saham mengikuti jangkar pasar nyata 2020–Nov 2026 (KK_SEJARAH.pasar) plus gejolak harian */
  var KODE_PASAR = { emas_antam: ['emas', 0.52], bbca: ['bbca', 100], bbri: ['bbri', 100], bmri: ['bmri', 100], tlkm: ['tlkm', 100], asii: ['asii', 100], antm: ['antm', 100] };
  function hargaSejarahInvest(S, a, n) {
    var kp = KODE_PASAR[a.id], SJ = g.KK_SEJARAH; if (!kp || !SJ || !SJ.pasar) return null;
    var v = SJ.pasar(kp[0], n); if (v == null) return null;
    S.invest = S.invest || { harga: {}, milik: {}, updateHari: -1 }; S.invest.dev = S.invest.dev || {};
    return Math.round(v * kp[1] * (1 + (S.invest.dev[a.id] || 0)) / 500) * 500 || 500;
  }
  function gantiHari(S, nLama, nBaru) {
    siapkan(S);
    var kabar = [], tL = KAL.tgl(nLama), tB = KAL.tgl(nBaru);
    /* 0. Progres Kuliah / Sekolah Kedinasan / Koas / SIP / PPDS secara real-time */
    if (S.kuliahAktif) {
      var ka = S.kuliahAktif;
      /* Tagihan UKT semester berikutnya setiap 180 hari jika ada UKT */
      if (ka.ukt > 0 && nBaru >= (ka.tagihBerikut || 999999) && ka.semesterBayar < ka.semesterTotal) {
        ka.tagihBerikut = nBaru + 180;
        if ((S.bank && S.bank.saldo >= ka.ukt)) {
          S.bank.saldo -= ka.ukt;
          S.bank.mutasi.unshift({ n: nBaru, ket: 'UKT Sem ' + (ka.semesterBayar + 1) + ' ' + ka.nama, jml: -ka.ukt });
          ka.semesterBayar++;
          kabar.push('🎓 UKT Semester ' + ka.semesterBayar + ' ' + ka.nama + ' (' + rp(ka.ukt) + ') terpotong otomatis dari bank.');
        } else {
          ka.lulusPada += 30; /* penundaan cuti 1 bulan bila telat UKT */
          kabar.push('⚠️ Saldo bank kurang untuk UKT ' + ka.nama + ' (' + rp(ka.ukt) + '). Masa studi mundur 30 hari.');
        }
      }
      if (nBaru >= ka.lulusPada) {
        if (ka.tipe === 'kuliah') {
          if (levelDidik(ka.jenjang) >= levelDidik(S.profil.pendidikan)) S.profil.pendidikan = ka.jenjang;
          S.profil.jurusan = ka.jurusan;
          if (ka.jurusan === 'kedokteran' && ka.jenjang === 's1') S.profil.dokterTahap = 'sked';
          kabar.push('🎓 WISUDA! Kamu resmi lulus ' + ka.nama + ' (' + ka.gelar + ')!' + (ka.jurusan === 'kedokteran' ? ' Lanjut Program Koas (2 thn) untuk menjadi Dokter!' : ''));
        } else if (ka.tipe === 'kedinasan') {
          S.profil.kedinasan = S.profil.kedinasan || {};
          S.profil.kedinasan[ka.kedinasanId] = true;
          if (levelDidik(S.profil.pendidikan) < 3 && ka.kedinasanId !== 'bintara_polri') S.profil.pendidikan = 's1';
          kabar.push('🎖️ PELANTIKAN! Kamu resmi lulus ' + ka.nama + ' (' + ka.gelar + ')! Karier kedinasan kini terbuka di menu Karier.');
        } else if (ka.tipe === 'dokter_koas') {
          S.profil.dokterTahap = 'koas_lulus';
          kabar.push('🩺 SUMPAH DOKTER! Kamu lulus Koas & bergelar dr.! Sekarang urus STR & SIP (14 hari) untuk izin praktik Dokter Umum.');
        } else if (ka.tipe === 'dokter_sip') {
          S.profil.dokterTahap = 'sip';
          kabar.push('📋 STR & SIP DOKTER TERBIT! Kamu resmi bisa melamar Dokter Umum (Rp18,5jt/bln) atau lanjut PPDS Spesialis!');
        } else if (ka.tipe === 'dokter_spesialis') {
          S.profil.dokterTahap = 'spesialis';
          S.profil.spesialisGelar = ka.spesialisId || 'Sp.PD';
          kabar.push('🏥 SELAMAT DOKTER SPESIALIS! Kamu resmi menyandang gelar ' + S.profil.spesialisGelar + '! Karier Dokter Spesialis (Rp42jt/bln) kini terbuka!');
        }
        S.kuliahAktif = null;
      }
    }
    /* 0b. Notifikasi rilis HP, Motor & Mobil generasi terbaru saat memasuki bulan rilis baru */
    if (tB.m !== tL.m) {
      var hpBaru = (N.daftarGadget || []).filter(function (x) { return x.jenis === 'hp' && x.tahun === tB.y && x.bulanRilis === tB.m; }).map(function (x) { return x.nama; });
      if (hpBaru.length) kabar.push('📱 Rilis HP Terbaru ' + tB.y + ': ' + hpBaru.slice(0, 3).join(', ') + (hpBaru.length > 3 ? ' dll.' : '') + ' kini tersedia di Toko Gadget!');
      var mtBaru = (N.motor || []).filter(function (x) { return x.tahun === tB.y && x.bulanRilis === tB.m; }).map(function (x) { return x.nama; });
      if (mtBaru.length) kabar.push('🏍️ Rilis Motor Terbaru ' + tB.y + ': ' + mtBaru.join(', ') + ' resmi masuk Dealer Motor!');
      var mbBaru = (N.mobil || []).filter(function (x) { return x.tahun === tB.y && x.bulanRilis === tB.m; }).map(function (x) { return x.nama; });
      if (mbBaru.length) kabar.push('🚗 Rilis Mobil Terbaru ' + tB.y + ': ' + mbBaru.join(', ') + ' resmi hadir di Dealer Mobil!');
    }
    /* 1. Fluktuasi harga harian Emas Antam & Saham IHSG */
    INVEST_KATALOG.forEach(function (a) {
      if (a.vol > 0 && KODE_PASAR[a.id] && g.KK_SEJARAH && g.KK_SEJARAH.pasar(KODE_PASAR[a.id][0], nBaru) != null) {
        S.invest.dev = S.invest.dev || {}; S.invest.ubah = S.invest.ubah || {};
        var lamaH = S.invest.harga[a.id] || 0;
        S.invest.dev[a.id] = Math.max(-0.12, Math.min(0.12, (S.invest.dev[a.id] || 0) * 0.8 + (Math.random() - 0.5) * 2 * a.vol * 0.9));
        S.invest.harga[a.id] = hargaSejarahInvest(S, a, nBaru);
        S.invest.ubah[a.id] = lamaH ? Math.round((S.invest.harga[a.id] / lamaH - 1) * 1000) / 10 : 0;
        return;
      }
      if (a.vol > 0) {
        var cur = S.invest.harga[a.id] || a.hargaDasar;
        var drift = a.jenis === 'rd' ? 0.00014 : a.jenis === 'emas' ? 0.00025 : 0.00015;
        var chg = drift + (Math.random() - 0.5) * 2 * a.vol;
        var baru = Math.round(Math.max(a.hargaDasar * 0.65, Math.min(a.hargaDasar * 2.2, cur * (1 + chg))) / 500) * 500;
        S.invest.harga[a.id] = baru;
      }
    });
    /* 2. P246 (Poin 6): Laba harian bisnis tambahan dinamis naik-turun realistis & TERTAHAN di kas usaha masing-masing */
    var bnsBisK = (g.KK_DIRI && g.KK_DIRI.efekKomputer ? g.KK_DIRI.efekKomputer(S).bonusBisnis : 0) + (g.KK_DIRI && g.KK_DIRI.efekRumah ? g.KK_DIRI.efekRumah(S).bonusBisnis : 0);
    var dowB = KAL.tgl(nBaru).dow;
    var akhirPekanB = dowB === 0 || dowB === 6;
    var ringkasKasBisnis = [];
    Object.keys(S.bisnisLain || {}).forEach(function (bid) {
      var bm = BISNIS_LIST.filter(function (x) { return x.id === bid; })[0];
      var obj = pastikanDataBisnis(S.bisnisLain[bid]);
      if (!bm || !obj) return;
      if (!obj.aktif) {
        obj.labaKemarin = 0;
        obj.statusKemarin = 'Tutup sementara';
        return;
      }
      /* logika bisnis nyata: akhir pekan, cuaca/permintaan pasar acak, stok bahan, karyawan & gaji, strategi harga, promo, dan biaya operasional harian */
      var fHari = akhirPekanB ? (bid === 'cuci_steam' || bid === 'barbershop' ? 1.32 : 1.15) : 0.92;
      var fPasar = 0.48 + Math.random() * 1.05; /* naik turun dinamis: bisa sangat sepi (0.48x) atau sangat ramai (1.53x) */
      var fLevel = 1 + ((obj.level || 1) - 1) * 0.32;
      var fHarga = obj.hargaMult === 0.85 ? 1.18 : obj.hargaMult === 1.2 ? 0.74 : 1.0;
      var fPromo = (obj.promoHari || 0) > 0 ? 1.25 : 1.0;
      var fStok = obj.stok <= 5 ? 0.22 : obj.stok < 25 ? 0.65 : 1.0;
      if (g.KK_STAF && g.KK_STAF.bisnis) g.KK_STAF.bisnis.pastikanDaftar(S, obj, 'karyawan', 'gajiKaryawan', null, bm.nama);
      var fStaf = (g.KK_STAF && g.KK_STAF.bisnis)
        ? g.KK_STAF.bisnis.faktorStaf(obj)
        : (obj.karyawan <= 0 ? 0.35 : Math.min(1.45, (0.78 + obj.karyawan * 0.16) * (obj.gajiKaryawan >= 2000000 ? 1.12 : obj.gajiKaryawan < 1200000 ? 0.8 : 1.0)));
      var totGajiBln = (g.KK_STAF && g.KK_STAF.bisnis) ? g.KK_STAF.bisnis.totalGajiBulan(obj, 'karyawan', 'gajiKaryawan') : ((obj.karyawan || 0) * (obj.gajiKaryawan || 1400000));
      var omzetKotor = Math.round(bm.labaHari * 1.38 * fHari * fPasar * fLevel * fHarga * (obj.hargaMult || 1) * fPromo * fStok * fStaf * (1 + bnsBisK) / 5000) * 5000;
      var biayaOps = Math.round((bm.labaHari * 0.28 * fLevel + (totGajiBln / 30)) / 5000) * 5000;
      var labaBersih = omzetKotor - biayaOps;
      obj.stok = Math.max(0, Math.round(obj.stok - (8 + Math.random() * 10)));
      if (obj.promoHari > 0) obj.promoHari--;
      obj.labaKemarin = labaBersih;
      obj.kas = Math.max(0, (obj.kas || 0) + labaBersih);
      obj.totalLaba = (obj.totalLaba || 0) + labaBersih;
      obj.statusKemarin = labaBersih < 0 ? ('Rugi ops ' + rp(labaBersih) + (obj.stok < 15 ? ' (stok menipis!)' : ' (hari sepi)')) : (fPasar > 1.2 ? 'Ramai banget!' : fPasar < 0.72 ? 'Agak sepi' : 'Normal stabil');
      obj.riwayat.unshift({ n: nBaru, omzet: omzetKotor, biaya: biayaOps, laba: labaBersih, ket: obj.statusKemarin });
      if (obj.riwayat.length > 10) obj.riwayat.length = 10;
      if (labaBersih > 0) S.penghasilanBulanIni = (S.penghasilanBulanIni || 0) + labaBersih;
      ringkasKasBisnis.push(bm.nama + ' ' + (labaBersih >= 0 ? '+' : '') + rp(labaBersih));
    });
    if (ringkasKasBisnis.length) {
      kabar.push('🏪 Laporan Usaha (tertahan di Kas Bisnis — ambil sendiri): ' + ringkasKasBisnis.join(' · '));
    }
    /* 3. P248: Sistem karier detail harian & gajian rinci (tunjangan, insentif, lembur, bonus kuartal, gaji ke-13, SP) */
    if (g.KK_KARIER && g.KK_KARIER.gantiHari) {
      var kbKar = g.KK_KARIER.gantiHari(S, nLama, nBaru);
      if (kbKar && kbKar.length) kabar = kabar.concat(kbKar);
    }
    /* Bunga Deposito/Dividen tiap tgl 1 (serta fallback gaji jika KK_KARIER belum termuat) */
    if (tB.m !== tL.m) {
      if (!(g.KK_KARIER && g.KK_KARIER.gantiHari) && S.karier && S.karier.id) {
        var kj = KARIER_TETAP.filter(function (x) { return x.id === S.karier.id; })[0];
        if (kj) {
          var rasio = Math.min(1, Math.max(0.25, (S.karier.hadirBulan || 1) / 20));
          var gaji = Math.round(gajiEfektif(S, kj) * rasio / 10000) * 10000;
          if (UANG && UANG.tambahBank) UANG.tambahBank(S, gaji, 'Gaji bulanan: ' + kj.nama);
          else {
            S.bank.saldo += gaji;
            S.bank.mutasi.unshift({ n: nBaru, ket: 'Gaji bulanan: ' + kj.nama, jml: gaji });
            S.penghasilanBulanIni = (S.penghasilanBulanIni || 0) + gaji;
          }
          S.karier.hadirBulan = 0;
          var fmtGj = (g.KK_LN && g.KK_LN.formatDariRp) ? g.KK_LN.formatDariRp(S, gaji) : rp(gaji);
          kabar.push('💼 Gaji ' + kj.nama + ' ' + fmtGj + ' masuk rekening!');
        }
      }
      /* Bunga deposito & dividen saham/RD bulanan */
      var totDiv = 0;
      Object.keys(S.invest.milik || {}).forEach(function (id) {
        var a = INVEST_KATALOG.filter(function (x) { return x.id === id; })[0];
        var cur = S.invest.milik[id];
        if (!a || !cur || cur.qty <= 0 || !a.dividenThn) return;
        totDiv += Math.round((hargaInvest(S, id) * cur.qty * a.dividenThn) / 12);
      });
      if (totDiv > 0) {
        S.bank.saldo += totDiv;
        S.bank.mutasi.unshift({ n: nBaru, ket: 'Bunga Deposito & Dividen Investasi', jml: totDiv });
        kabar.push('📈 Dividen & bunga investasi +' + rp(totDiv) + ' cair ke rekening!');
      }
    }
    /* 4. THR 1x gaji menjelang Lebaran (H-7) */
    if (S.karier && S.karier.id && g.KK_OJEK && g.KK_OJEK.statusMudik && g.KK_OJEK.statusMudik(nBaru) === 'mudik' && S.karier.thrTahun !== tB.y) {
      var kjThr = KARIER_TETAP.filter(function (x) { return x.id === S.karier.id; })[0];
      if (kjThr) {
        S.karier.thrTahun = tB.y;
        var nomThr = (g.KK_KARIER && g.KK_KARIER.gajiPokokLevel) ? g.KK_KARIER.gajiPokokLevel(S, kjThr) : gajiEfektif(S, kjThr);
        if (UANG && UANG.tambahBank) UANG.tambahBank(S, nomThr, 'THR Lebaran ' + tB.y + ' (' + kjThr.nama + ')');
        else {
          S.bank.saldo += nomThr;
          S.bank.mutasi.unshift({ n: nBaru, ket: 'THR Lebaran ' + tB.y + ' (' + kjThr.nama + ')', jml: nomThr });
        }
        var fmtThr = (g.KK_LN && g.KK_LN.formatDariRp) ? g.KK_LN.formatDariRp(S, nomThr) : rp(nomThr);
        kabar.push('🎁 THR Lebaran 1× gaji (' + fmtThr + ') dari kantor cair ke rekening!');
      }
    }
    if (g.KK_EKO && g.KK_EKO.gantiHari) {
      var kbEko = g.KK_EKO.gantiHari(S, nLama, nBaru);
      if (kbEko && kbEko.length) kabar = kabar.concat(kbEko);
    }
    return kabar;
  }

  /* P563: hentikan sewa hunian lama yang ditinggal saat pindah (tunggakan harus dilunasi dulu) */
  function hentiSewaLama(S) {
    siapkan(S);
    var rl = S.rumahLama;
    if (!rl) return 'Tidak ada hunian lama yang sedang disewa.';
    var tgk = rl.tunggakan || 0;
    if (tgk > 0) {
      if (S.bank.saldo < tgk) return 'Lunasi dulu tunggakan sewa ' + rp(tgk) + ' sebelum menghentikan sewa.';
      S.bank.saldo -= tgk;
      S.bank.mutasi.unshift({ n: S.hari, ket: 'Pelunasan tunggakan sewa hunian lama', jml: -tgk });
      S.hariIni.pribadi = (S.hariIni.pribadi || 0) + tgk;
    }
    S.rumahLama = null;
    return { ok: true, teks: '🔑 Sewa hunian lama di ' + rl.kabNama + ' dihentikan' + (tgk ? ' setelah melunasi tunggakan ' + rp(tgk) : '') + '. Kunci dikembalikan ke pemilik; barang yang tertinggal ikut hilang.' };
  }

  g.KK_HIDUP = {
    BAN_MOTOR: BAN_MOTOR, BAN_MOBIL: BAN_MOBIL, PAKAIAN: PAKAIAN, AKS_DRIVER: AKS_DRIVER,
    INVEST_KATALOG: INVEST_KATALOG, PENDIDIKAN: PENDIDIKAN, SEKOLAH_KEDINASAN: SEKOLAH_KEDINASAN, SPESIALIS_LIST: SPESIALIS_LIST,
    KAT_JURUSAN: KAT_JURUSAN, JURUSAN_KULIAH: JURUSAN_KULIAH, KARIER_TETAP: KARIER_TETAP,
    KERJA_SAMPINGAN: KERJA_SAMPINGAN, BISNIS_LIST: BISNIS_LIST,
    siapkan: siapkan, ubahStres: ubahStres, levelDidik: levelDidik, namaDidik: namaDidik, namaJurusan: namaJurusan, gajiEfektif: gajiEfektif,
    perpanjangSim: perpanjangSim, bayarTilang: bayarTilang, cekRaziaJalan: cekRaziaJalan,
    gantiBanMerek: gantiBanMerek, tambalBan: tambalBan, cuciSteam: cuciSteam, cuciSendiri: cuciSendiri,
    beliPakaian: beliPakaian, pakaiBaju: pakaiBaju, karismaFashion: karismaFashion, warnaBajuAktif: warnaBajuAktif, beliAksDriver: beliAksDriver,
    hargaInvest: hargaInvest, beliInvest: beliInvest, jualInvest: jualInvest, nilaiPortofolio: nilaiPortofolio,
    kuliahUpgrade: kuliahUpgrade, kuliahJurusan: kuliahJurusan, daftarKedinasan: daftarKedinasan, lanjutTahapDokter: lanjutTahapDokter, berhentiStudi: berhentiStudi,
    lamarKerja: lamarKerja, berhentiKerja: berhentiKerja, masukKerjaHariIni: masukKerjaHariIni, selesaiKerjaKantor: selesaiKerjaKantor, kerjaSampingan: kerjaSampingan,
    klaimEndorse: klaimEndorse, daftarMichat: daftarMichat, bookingMichat: bookingMichat,
    bukaBisnis: bukaBisnis, kelolaBisnis: kelolaBisnis, pastikanDataBisnis: pastikanDataBisnis, infoSpotGacor: infoSpotGacor, acaraSosial: acaraSosial,
    tierWilayah: tierWilayah, pindahDomisili: pindahDomisili, gantiHari: gantiHari, hentiSewaLama: hentiSewaLama
  };
})(window);
