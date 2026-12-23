/* dunia_nyata.js — P61: 25 Sistem Dunia Nyata Indonesia + Peta Navigasi Mini-Map Canvas 2D + Pergi Bebas.
   Dirancang super ringan (O(1) per ganti hari, nol lag, 100% vektor/Canvas 2D). */
(function (g) {
  'use strict';
  var N = g.KK_NYATA, KAL = g.KK_KAL;
  function rp(n) { return 'Rp' + Math.round(n || 0).toLocaleString('id-ID'); }
  function batasS(S, v) { var mx = g.KK_STAMINA_MAKS ? g.KK_STAMINA_MAKS(S) : 100; return Math.max(0, Math.min(Math.max(100, mx), v)); }
  function batas(v, lo, hi) { return Math.max(lo == null ? 0 : lo, Math.min(hi == null ? 100 : hi, v)); }

  /* ---------- Data Konstanta 25 Sistem ---------- */
  var KRIPTO_LIST = [
    { id: 'btc', nama: 'Bitcoin (BTC)', hargaAwal: 1480000000, vol: 0.085, warna: '#f7931a', ket: 'Aset kripto utama dunia, volatilitas tinggi 24 jam' },
    { id: 'eth', nama: 'Ethereum (ETH)', hargaAwal: 54000000, vol: 0.10, warna: '#627eea', ket: 'Smart contract terbesar, cocok swing jangka menengah' },
    { id: 'sol', nama: 'Solana (SOL)', hargaAwal: 2950000, vol: 0.14, warna: '#14f195', ket: 'Altcoin agresif, potensi cuan/boncos cepat ±14%/hari' },
    { id: 'usdt', nama: 'Tether (USDT)', hargaAwal: 16200, vol: 0.012, warna: '#26a17b', ket: 'Stablecoin patokan Dolar AS, aman dari inflasi rupiah' }
  ];

  var FRANCHISE_LIST = [
    { id: 'esteh', nama: 'Franchise Gerai Es Krim & Teh Kekinian', modal: 280000000, labaBln: 14500000, ket: 'Ramai dekat sekolah/kampus, balik modal ~19 bulan' },
    { id: 'pertashop', nama: 'SPBU Mini Pertashop Resmi', modal: 450000000, labaBln: 23000000, ket: 'Jual Pertamax resmi di jalur kabupaten/desa, stabil tiap hari' },
    { id: 'minimarket', nama: 'Franchise Minimarket Modern (24 Jam)', modal: 850000000, labaBln: 46000000, ket: 'Arus kas ritel kencang & profesional, aset pasif kelas atas' }
  ];
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) window.KK_SEJARAH.daftar(FRANCHISE_LIST, ['modal', 'labaBln'], 'harga'); /* P196: harga ikut tahun game */

  var LUAR_NEGERI_LIST = [
    { id: 'kuching', nama: '🇲🇾 Road Trip Kuching (PLBN Entikong/Aruk)', biaya: 2800000, hari: 2, stamina: 38, sehat: 12, sosmed: 420, perluPaspor: true, perluMobil: false, ket: 'Lintas batas darat Kalbar–Sarawak, kuliner laksa & Waterfront Kuching' },
    { id: 'sg', nama: '🇸🇬 Liburan Singapura (Merlion & Marina Bay)', biaya: 9500000, hari: 3, stamina: 45, sehat: 15, sosmed: 950, perluPaspor: true, ket: 'Tiket PP + hotel + jalan-jalan Orchard & Universal Studios' },
    { id: 'jepang', nama: '🇯🇵 Wisata Tokyo & Osaka (Jepang)', biaya: 26000000, hari: 5, stamina: 55, sehat: 20, sosmed: 2400, perluPaspor: true, ket: 'Shibuya, kuliner ramen otentik, & naik Shinkansen' },
    { id: 'umrah', nama: '🕋 Ibadah Umrah 9 Hari (Makkah & Madinah)', biaya: 32000000, hari: 9, stamina: 65, sehat: 30, sosmed: 1500, perluPaspor: true, rohani: true, ket: 'Paket resmi Kemenag bintang 4 — hati damai, dosa & rasa bersalah 0%' },
    { id: 'haji', nama: '🕌 Daftar Porsi Haji Reguler (Kemenag)', biaya: 25000000, hari: 0, stamina: 15, sehat: 10, sosmed: 300, perluPaspor: false, daftarHaji: true, ket: 'Setoran awal BPIH resmi mendapat nomor porsi antrean Haji' }
  ];
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) window.KK_SEJARAH.daftar(LUAR_NEGERI_LIST, ['biaya'], 'harga'); /* P196: harga ikut tahun game */

  var DAYA_PLN = [
    { va: 900, nama: '900 VA (R1 Subsidi)', biayaNaik: 0, maksAlat: 2, ket: 'Rawan MCB jeglek kalau AC + kulkas + rice cooker nyala bareng' },
    { va: 1300, nama: '1.300 VA (R1 Standar)', biayaNaik: 450000, maksAlat: 4, ket: 'Cukup untuk AC 1/2 PK, kulkas, TV, dan cas HP' },
    { va: 2200, nama: '2.200 VA (R1 Menengah)', biayaNaik: 980000, maksAlat: 7, ket: 'Bebas jeglek untuk kulkas 2 pintu, AC, PS5, & Auto Cas PB' },
    { va: 3500, nama: '3.500 VA (R2 Sultan)', biayaNaik: 1850000, maksAlat: 14, ket: 'Kuat untuk semua elektronik rumah + home charging kendaraan listrik' }
  ];

  var MEWAH_LIST = [
    { id: 'parfum_lokal', jenis: 'parfum', nama: 'Parfum HMNS Orgasm 100ml', harga: 385000, karisma: 6, naikThn: 0, ket: 'Wangi elegan lokal favorit anak muda, tahan 8 jam' },
    { id: 'parfum_saff', jenis: 'parfum', nama: 'SAFF & Co. Ostara EDP 30ml', harga: 249000, karisma: 5, naikThn: 0, ket: 'Parfum lokal manis segar cocok harian & kencan' },
    { id: 'parfum_dior', jenis: 'parfum', nama: 'Dior Sauvage EDP 100ml', harga: 2650000, karisma: 16, naikThn: 0, ket: 'Parfum desainer ikonik — tambah daya tarik saat kencan & negosiasi' },
    { id: 'parfum_chanel', jenis: 'parfum', nama: 'Bleu de Chanel EDP 100ml', harga: 2950000, karisma: 18, naikThn: 0, ket: 'Aroma woody elegan khas eksekutif muda' },
    { id: 'parfum_ysl', jenis: 'parfum', nama: 'YSL Y Eau de Parfum 100ml', harga: 2550000, karisma: 15, naikThn: 0, ket: 'Segar maskulin modern tahan hingga 12 jam' },
    { id: 'parfum_jomalone', jenis: 'parfum', nama: 'Jo Malone English Pear & Freesia', harga: 2750000, karisma: 17, naikThn: 0, ket: 'Cologne klasik Inggris lembut & berkelas' },
    { id: 'parfum_tomford', jenis: 'parfum', nama: 'Tom Ford Oud Wood EDP 100ml', harga: 6450000, karisma: 24, naikThn: 0, ket: 'Aroma kayu oud mewah kelas butik premium' },
    { id: 'parfum_creed', jenis: 'parfum', nama: 'Creed Aventus EDP 100ml', harga: 6850000, karisma: 26, naikThn: 0, ket: 'Parfum niche legendaris favorit pebisnis dunia' },
    { id: 'parfum_mfk', jenis: 'parfum', nama: 'MFK Baccarat Rouge 540 Extrait', harga: 8950000, karisma: 30, naikThn: 0.02, ket: 'Wangi mewah ikonik Paris yang langsung dikenali' },
    { id: 'jam_gshock', jenis: 'jam', nama: 'Casio G-Shock GA-2100 Casioak', harga: 1850000, karisma: 8, naikThn: 0.01, ket: 'Tangguh di jalanan hujan/panas, cocok untuk driver & lapangan' },
    { id: 'jam_seiko', jenis: 'jam', nama: 'Seiko Presage Cocktail Time', harga: 6800000, karisma: 15, naikThn: 0.04, ket: 'Automatic Jepang berkelas untuk acara formal & kencan' },
    { id: 'jam_tissot', jenis: 'jam', nama: 'Tissot PRX Powermatic 80', harga: 11500000, karisma: 18, naikThn: 0.04, ket: 'Swiss automatic 80 jam power reserve · Desain retro-modern' },
    { id: 'jam_longines', jenis: 'jam', nama: 'Longines HydroConquest Automatic', harga: 28500000, karisma: 22, naikThn: 0.05, ket: 'Diver watch Swiss elegan tahan 300 meter' },
    { id: 'jam_tagheuer', jenis: 'jam', nama: 'TAG Heuer Carrera Chronograph', harga: 88000000, karisma: 26, naikThn: 0.06, ket: 'Kronograf balap ikonik Swiss' },
    { id: 'jam_omega', jenis: 'jam', nama: 'Omega Speedmaster Moonwatch', harga: 112000000, karisma: 28, naikThn: 0.08, ket: 'Jam tangan mewah Swiss, nilai koleksi naik ~8%/tahun' },
    { id: 'jam_rolex', jenis: 'jam', nama: 'Rolex Submariner Date Steel', harga: 215000000, karisma: 40, naikThn: 0.11, ket: 'Simbol puncak kesuksesan — nilai pasar sekunder naik ~11%/tahun' },
    { id: 'jam_rolex_daytona', jenis: 'jam', nama: 'Rolex Cosmograph Daytona Panda', harga: 485000000, karisma: 52, naikThn: 0.13, ket: 'Rolex paling diburu kolektor · Nilai naik ~13%/tahun' },
    { id: 'jam_ap', jenis: 'jam', nama: 'Audemars Piguet Royal Oak 41mm', harga: 780000000, karisma: 60, naikThn: 0.14, ket: 'Haute Horlogerie Swiss — nilai naik ~14%/tahun' },
    { id: 'jam_patek', jenis: 'jam', nama: 'Patek Philippe Nautilus 5711', harga: 1650000000, karisma: 72, naikThn: 0.15, ket: 'Mahakarya jam tangan konglomerat dunia' },
    { id: 'perhiasan_cincin', jenis: 'jam', nama: 'Frank & Co. Cincin Berlian Solitaire', harga: 24500000, karisma: 20, naikThn: 0.07, ket: 'Berlian bersertifikat GIA · Cocok hadiah atau investasi mewah' },
    { id: 'perhiasan_kalung', jenis: 'jam', nama: 'The Palace Kalung Emas 24K (25 gr)', harga: 38500000, karisma: 22, naikThn: 0.09, ket: 'Emas murni 24K · Lindung nilai inflasi & tampil elegan' },
    { id: 'perhiasan_cartier', jenis: 'jam', nama: 'Cartier Love Bracelet 18K Gold', harga: 128000000, karisma: 34, naikThn: 0.08, ket: 'Gelang emas 18K ikonik Paris · Prestise kelas atas' },
    { id: 'perhiasan_tiffany', jenis: 'jam', nama: 'Tiffany & Co. Victoria Diamond Pendant', harga: 96000000, karisma: 31, naikThn: 0.08, ket: 'Liontin berlian platinum butik mewah New York' }
  ];
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) window.KK_SEJARAH.daftar(MEWAH_LIST, ['harga'], 'harga'); /* P196: harga ikut tahun game */

  var KULINER_MAP = {
    kalbar: [
      { id: 'kul_chaikue', nama: '🥟 Chai Kue Pontianak (10 pcs)', harga: 18000, kenyang: 48, minum: 8, kalori: 420, sehat: true, ket: 'Khas Pontianak & Singkawang, isi bengkoang/kucai + sambal pedas' },
      { id: 'kul_buburpedas', nama: '🍲 Bubur Pedas Sambas', harga: 20000, kenyang: 62, minum: 22, kalori: 390, sehat: true, ket: 'Bubur rempah daun kesum khas Melayu Kalbar, kaya sayur & teri' },
      { id: 'kul_pengkang', nama: '🍙 Pengkang & Sambal Kepah', harga: 22000, kenyang: 56, minum: 10, kalori: 480, sehat: false, ket: 'Ketan bakar isi ebi khas Mempawah/Pontianak, wangi daun pisang' },
      { id: 'kul_lidahbuaya', nama: '🧊 Es Lidah Buaya Pontianak', harga: 12000, kenyang: 14, minum: 55, kalori: 180, sehat: true, ket: 'Segar dingin pelepas dahaga khatulistiwa' },
      { id: 'kul_sotong', nama: '🦑 Sotong Pangkong Malam', harga: 35000, kenyang: 45, minum: 5, kalori: 340, sehat: true, ket: 'Cumi kering panggang geprek dengan kuah kacang & ebi pedas' }
    ],
    kaltara: [
      { id: 'kul_kepitingsoka_tkn', nama: '🦀 Kepiting Soka Tarakan', harga: 45000, kenyang: 58, minum: 8, kalori: 520, sehat: false, ket: 'Kepiting cangkang lunak goreng renyah, ikon kuliner Tarakan' },
      { id: 'kul_nasiadan', nama: '🍚 Nasi Adan Krayan + Ikan Sungai', harga: 30000, kenyang: 72, minum: 12, kalori: 480, sehat: true, ket: 'Beras adan harum dari dataran tinggi Krayan, disantap dengan lauk ikan sungai' },
      { id: 'kul_amplangtkn', nama: '🐟 Amplang Tarakan + Teh Es', harga: 20000, kenyang: 30, minum: 38, kalori: 260, sehat: false, ket: 'Kerupuk ikan renyah oleh-oleh khas Tarakan' },
      { id: 'kul_buburpaddas', nama: '🍲 Bubur Paddas Tarakan', harga: 22000, kenyang: 62, minum: 20, kalori: 400, sehat: true, ket: 'Bubur gurih berempah dengan sayur dan lauk pedas' },
      { id: 'kul_udangwindu', nama: '🦐 Udang Windu Bakar Bulungan', harga: 48000, kenyang: 60, minum: 8, kalori: 380, sehat: true, ket: 'Udang windu tambak Bulungan dibakar dengan sambal segar' }
    ],
    kalsel: [
      { id: 'kul_sotobanjar', nama: '🥣 Soto Banjar Ayam Kampung', harga: 24000, kenyang: 68, minum: 24, kalori: 430, sehat: true, ket: 'Soto bening harum rempah dengan perkedel & telur, sarapan khas Banua' },
      { id: 'kul_ketupatkandangan', nama: '🐟 Ketupat Kandangan (Ikan Haruan Bakar)', harga: 30000, kenyang: 72, minum: 14, kalori: 520, sehat: false, ket: 'Ketupat santan dengan ikan gabus bakar dari Hulu Sungai Selatan' },
      { id: 'kul_itikgambut', nama: '🍗 Nasi Itik Gambut', harga: 32000, kenyang: 74, minum: 10, kalori: 600, sehat: false, ket: 'Itik bumbu kuning khas Gambut, gurih dan lembut dengan sambal' },
      { id: 'kul_gangan', nama: '🍲 Gangan Asam Patin Banjar', harga: 28000, kenyang: 62, minum: 26, kalori: 360, sehat: true, ket: 'Sup ikan patin asam segar dengan belimbing wuluh & cabai' },
      { id: 'kul_apam', nama: '🥞 Apam Barabai + Teh Hangat', harga: 15000, kenyang: 36, minum: 30, kalori: 300, sehat: false, ket: 'Kue apam lembut dengan kuah santan gula merah khas Barabai' }
    ],
    kaltim: [
      { id: 'kul_gencerua', nama: '🍲 Gence Ruan (Ikan Gabus Kuah Pedas)', harga: 28000, kenyang: 66, minum: 22, kalori: 410, sehat: true, ket: 'Sup ikan gabus pedas segar khas Samarinda, disantap bersama nasi hangat' },
      { id: 'kul_bekepor', nama: '🍚 Nasi Bekepor (Nasi Kuning Rempah)', harga: 25000, kenyang: 70, minum: 12, kalori: 560, sehat: false, ket: 'Nasi gurih beraroma rempah khas Balikpapan dengan lauk ikan & telur' },
      { id: 'kul_kepitingsoka', nama: '🦀 Kepiting Soka Goreng Tepung', harga: 42000, kenyang: 58, minum: 8, kalori: 520, sehat: false, ket: 'Kepiting lunak khas pesisir Balikpapan, renyah dari kepala sampai kaki' },
      { id: 'kul_amplang', nama: '🐟 Amplang Ikan Tenggiri + Teh Es', harga: 20000, kenyang: 30, minum: 38, kalori: 260, sehat: false, ket: 'Kerupuk ikan renyah oleh-oleh khas Samarinda & Kutai' },
      { id: 'kul_sotobanjar', nama: '🥣 Soto Banjar Ayam Kampung', harga: 24000, kenyang: 68, minum: 24, kalori: 430, sehat: true, ket: 'Soto bening harum rempah dengan perkedel, populer di seluruh Kaltim' }
    ],
    kalteng: [
      { id: 'kul_juhusingkah', nama: '🍲 Juhu Singkah (Umbut Rotan & Patin)', harga: 28000, kenyang: 68, minum: 24, kalori: 420, sehat: true, ket: 'Sayur umbut rotan muda dimasak bersama ikan patin & terung asam khas Dayak Ngaju Kalteng' },
      { id: 'kul_wadipatin', nama: '🐟 Wadi Ikan Patin Goreng + Sambal Serai', harga: 26000, kenyang: 66, minum: 12, kalori: 490, sehat: false, ket: 'Ikan patin fermentasi tradisional khas Palangka Raya & Kapuas, gurih wangi' },
      { id: 'kul_kalumpe', nama: '🥗 Kalumpe (Karuang Daun Singkong)', harga: 18000, kenyang: 56, minum: 18, kalori: 340, sehat: true, ket: 'Daun singkong tumbuk + terong pipit & sambal terasi khas Kalimantan Tengah' },
      { id: 'kul_sotomanggala', nama: '🥣 Soto Manggala Pangkalan Bun', harga: 24000, kenyang: 70, minum: 22, kalori: 510, sehat: true, ket: 'Soto singkong kuah kaldu ceker bening legendaris khas Kotawaringin Barat' },
      { id: 'kul_jelawat', nama: '🔥 Ikan Jelawat Bakar + Kerupuk Basah Sampit', harga: 36000, kenyang: 74, minum: 10, kalori: 540, sehat: true, ket: 'Ikan sungai premium Sungai Mentaya & Barito dipadu kerupuk ikan pipih gurih' }
    ],
    sumut: [
      { id: 'kul_sotomedan', nama: '🥣 Soto Medan Santan Rempah', harga: 28000, kenyang: 68, minum: 20, kalori: 580, sehat: false, ket: 'Kuah santan gurih + perkedel + daging empuk khas Medan' },
      { id: 'kul_miebalap', nama: '🍜 Mie Balap Seafood Medan', harga: 18000, kenyang: 60, minum: 8, kalori: 540, sehat: false, ket: 'Sarapan wajan api besar favorit warga Medan' },
      { id: 'kul_bika', nama: '🍰 Bika Ambon Zulaikha (Potong)', harga: 16000, kenyang: 34, minum: 5, kalori: 380, sehat: false, ket: 'Kenyal bersarang wangi pandan serai' },
      { id: 'kul_markisa', nama: '🍹 Es Sirup Markisa Brastagi', harga: 12000, kenyang: 10, minum: 58, kalori: 190, sehat: true, ket: 'Asam manis segar khas tanah Karo' }
    ],
    jakarta: [
      { id: 'kul_sotobetawi', nama: '🥣 Soto Betawi Daging Susu', harga: 38000, kenyang: 70, minum: 20, kalori: 640, sehat: false, ket: 'Kuah santan-susu gurih + emping melinjo & acar' },
      { id: 'kul_keraktelor', nama: '🍳 Kerak Telor Bebek Betawi', harga: 25000, kenyang: 52, minum: 5, kalori: 490, sehat: false, ket: 'Ketan sangrai telur bebek + serundeng gurih' },
      { id: 'kul_gadogado', nama: '🥗 Gado-Gado Siram Betawi', harga: 22000, kenyang: 58, minum: 14, kalori: 360, sehat: true, ket: 'Sayur rebus segar + bumbu kacang medok, ramah BMI' },
      { id: 'kul_birpletok', nama: '🥤 Es Bir Pletok Rempah', harga: 14000, kenyang: 10, minum: 52, kalori: 140, sehat: true, ket: 'Jahe, secang, & kapulaga non-alkohol penghangat badan' }
    ],
    jabar: [
      { id: 'kul_batagor', nama: '🥟 Batagor Kingsley Bandung', harga: 24000, kenyang: 55, minum: 6, kalori: 520, sehat: false, ket: 'Baso tahu goreng ikan tenggiri + bumbu kacang kental' },
      { id: 'kul_seblak', nama: '🌶️ Seblak Ceker Komplit Level 3', harga: 18000, kenyang: 58, minum: 18, kalori: 510, sehat: false, ket: 'Kerupuk basah kuah kencur pedas nagih' },
      { id: 'kul_karedok', nama: '🥗 Karedok Sunda Segar', harga: 17000, kenyang: 50, minum: 16, kalori: 310, sehat: true, ket: 'Lalapan mentah segar saus kacang kencur' },
      { id: 'kul_esgoyobod', nama: '🍧 Es Goyobod Bandung', harga: 13000, kenyang: 16, minum: 54, kalori: 220, sehat: true, ket: 'Alpukat, pacar cina, & kelapa muda dingin' }
    ],
    jatim: [
      { id: 'kul_rawon', nama: '🍲 Rawon Setan Surabaya', harga: 35000, kenyang: 72, minum: 22, kalori: 590, sehat: false, ket: 'Kuah hitam kluwek daging empal + telur asin & tauge' },
      { id: 'kul_rujak', nama: '🥗 Rujak Cingur Petis Suroboyo', harga: 26000, kenyang: 62, minum: 12, kalori: 470, sehat: true, ket: 'Sayur, lontong, cingur, & petis udang asli' },
      { id: 'kul_sotolamongan', nama: '🥣 Soto Ayam Lamongan Koya', harga: 22000, kenyang: 64, minum: 20, kalori: 430, sehat: true, ket: 'Kuah kuning gurih taburan bubuk koya melimpah' }
    ],
    sulsel: [
      { id: 'kul_coto', nama: '🥣 Coto Makassar + Buras', harga: 32000, kenyang: 74, minum: 20, kalori: 610, sehat: false, ket: 'Kuah kacang tanah rempah daging sapi khas Losari' },
      { id: 'kul_konro', nama: '🍖 Sop Konro Iga Bakar', harga: 55000, kenyang: 82, minum: 16, kalori: 720, sehat: false, ket: 'Iga sapi empuk bumbu kluwek & kacang gurih' },
      { id: 'kul_pisangijo', nama: '🍧 Es Pisang Ijo Makassar', harga: 16000, kenyang: 28, minum: 52, kalori: 310, sehat: true, ket: 'Pisang balut adonan pandan + bubur sumsum & sirup DHT' }
    ],
    aceh: [
      { id: 'kul_mieaceh', nama: '🍜 Mie Aceh Kepiting Tumis', harga: 35000, kenyang: 74, minum: 12, kalori: 620, sehat: false, ket: 'Mie kuning tebal rempah kari khas Banda Aceh & Sabang dengan kepiting segar' },
      { id: 'kul_ayamtangkap', nama: '🍗 Ayam Tangkap Aceh Besar', harga: 28000, kenyang: 68, minum: 10, kalori: 540, sehat: false, ket: 'Ayam kampung goreng kering dengan daun temurui & pandan renyah' },
      { id: 'kul_kuahbeulangong', nama: '🍲 Kuah Beulangong Daging', harga: 32000, kenyang: 72, minum: 18, kalori: 580, sehat: true, ket: 'Gulai rempah Aceh Besar dimasak dalam belanga besi bersama nangka muda' },
      { id: 'kul_satematang', nama: '🍢 Sate Matang Bireuen + Kuah Soto', harga: 26000, kenyang: 64, minum: 16, kalori: 490, sehat: false, ket: 'Sate daging empuk bumbu kacang halus & semangkuk kuah kaldu hangat' },
      { id: 'kul_sanger', nama: '☕ Kopi Sanger Ulee Kareng', harga: 14000, kenyang: 16, minum: 48, stamina: 18, kalori: 210, sehat: true, ket: 'Kopi tarik saring khas Banda Aceh berpadu susu kental manis hangat' }
    ],
    kepri: [
      { id: 'kul_gonggong', nama: '🐚 Gonggong Rebus Batam + Sambal Kecap', harga: 35000, kenyang: 56, minum: 10, kalori: 360, sehat: true, ket: 'Siput laut ikonik Kepulauan Riau dengan sambal kacang-cabai pedas segar' },
      { id: 'kul_mietarempa', nama: '🍜 Mie Tarempa Pedas Manis Anambas', harga: 26000, kenyang: 68, minum: 10, kalori: 520, sehat: false, ket: 'Mie pipih kenyal tumis ikan tongkol khas Kepulauan Anambas & Batam' },
      { id: 'kul_otakotak', nama: '🐟 Otak-Otak Ikan Tenggiri Tanjungpinang', harga: 20000, kenyang: 42, minum: 6, kalori: 340, sehat: true, ket: 'Otak-otak ikan bakar berbalut daun kelapa khas Bintan & Penyengat' },
      { id: 'kul_laksakepri', nama: '🥣 Laksa Kuah Kari Ikan Bintan', harga: 25000, kenyang: 64, minum: 22, kalori: 460, sehat: true, ket: 'Mie sagu tebal dengan kuah santan ikan tongkol gurih khas Melayu Kepri' }
    ],
    riau: [
      { id: 'kul_patinriau', nama: '🍲 Gulai Ikan Patin Asam Pedas', harga: 32000, kenyang: 74, minum: 18, kalori: 520, sehat: true, ket: 'Ikan patin segar Sungai Kampar dalam kuah kuning asam pedas khas Melayu Riau' },
      { id: 'kul_miesagu', nama: '🍜 Mie Sagu Goreng Selatpanjang', harga: 22000, kenyang: 64, minum: 8, kalori: 490, sehat: false, ket: 'Mie kenyal berbahan sagu Meranti dengan teri, tauge & daun kucai' },
      { id: 'kul_bolukemojo', nama: '🍰 Bolu Kemojo Pandan Pekanbaru', harga: 15000, kenyang: 34, minum: 5, kalori: 350, sehat: false, ket: 'Kue tradisional Melayu harum daun pandan suji berwarna hijau cerah' },
      { id: 'kul_laksamana', nama: '🥭 Es Laksamana Mengamuk Riau', harga: 14000, kenyang: 16, minum: 56, kalori: 220, sehat: true, ket: 'Mangga kuini segar dengan kuah santan gula aren dingin' }
    ],
    jambi: [
      { id: 'kul_tempoyakpatin', nama: '🍲 Tempoyak Ikan Patin Batanghari', harga: 30000, kenyang: 72, minum: 16, kalori: 520, sehat: true, ket: 'Gulai ikan patin Sungai Batanghari dimasak dengan durian fermentasi khas Jambi' },
      { id: 'kul_nasigemuk', nama: '🍚 Nasi Gemuk Jambi + Telur Balado', harga: 18000, kenyang: 66, minum: 8, kalori: 540, sehat: false, ket: 'Sarapan gurih santan rempah lengkap dengan ikan teri, kacang & telur balado' },
      { id: 'kul_gulaitepek', nama: '🐟 Gulai Tepek Ikan Tenggiri', harga: 28000, kenyang: 68, minum: 14, kalori: 490, sehat: true, ket: 'Pempek ikan tepek berkuah santan kemiri & nanas khas kenduri Jambi' },
      { id: 'kul_sotosemurup', nama: '🥣 Soto Semurup Kerinci + Kopi Kayu Aro', harga: 24000, kenyang: 62, minum: 34, stamina: 12, kalori: 430, sehat: true, ket: 'Soto hangat dendeng ragi khas Semurup Kerinci dengan seduhan kopi Kayu Aro' }
    ],
    sumsel: [
      { id: 'kul_pempek', nama: '🥟 Pempek Kapal Selam + Cuko Palembang', harga: 25000, kenyang: 64, minum: 10, kalori: 510, sehat: false, ket: 'Pempek ikan tenggiri/gabus isi telur bebek dengan cuko gula batok pedas asam' },
      { id: 'kul_tekwan', nama: '🥣 Tekwan Ikan Tenggiri Kuah Udang', harga: 22000, kenyang: 58, minum: 26, kalori: 390, sehat: true, ket: 'Sup hangat bakso ikan dengan bengkoang, jamur kuping & soun khas Palembang' },
      { id: 'kul_pindangpatin', nama: '🍲 Pindang Patin Pegagan Sungai Musi', harga: 34000, kenyang: 74, minum: 20, kalori: 460, sehat: true, ket: 'Ikan patin segar dimasak kuah asam pedas segar nanas, kemangi & serai' },
      { id: 'kul_miecelor', nama: '🍜 Mie Celor 26 Ilir Kuah Santan Ebi', harga: 24000, kenyang: 68, minum: 16, kalori: 540, sehat: false, ket: 'Mie kuning tebal disiram kuah santan kaldu udang gurih & telur rebus' }
    ],
    babel: [
      { id: 'kul_miekoba', nama: '🍜 Mie Koba Kuah Ikan Tenggiri', harga: 26000, kenyang: 66, minum: 18, kalori: 450, sehat: true, ket: 'Mie kuah kaldu ikan tenggiri manis gurih khas Koba Bangka Tengah + jeruk kunci' },
      { id: 'kul_lempahkuning', nama: '🍲 Lempah Kuning Ikan Tenggiri Bangka', harga: 34000, kenyang: 72, minum: 18, kalori: 440, sehat: true, ket: 'Sup ikan bumbu kunyit, terasi Bangka & potongan nanas segar' },
      { id: 'kul_berego', nama: '🐟 Berego & Lakso Kuah Kari Belitung', harga: 22000, kenyang: 60, minum: 18, kalori: 430, sehat: true, ket: 'Kue beras berkuah kari ikan bersantan harum khas Bangka Belitung' },
      { id: 'kul_kongdjie', nama: '☕ Kopi O & Kopi Susu Kong Djie Manggar', harga: 15000, kenyang: 14, minum: 46, stamina: 18, kalori: 190, sehat: true, ket: 'Seduhan kopi legendaris Kota 1001 Warung Kopi Manggar Belitung Timur' }
    ],
    sumbar: [
      { id: 'kul_rendang', nama: '🍛 Nasi Rendang Daging Asli Minang', harga: 30000, kenyang: 76, minum: 10, kalori: 650, sehat: false, ket: 'Masakan terlezat dunia + daun singkong & sambal ijo' },
      { id: 'kul_satepadang', nama: '🍢 Sate Padang Kuah Kental', harga: 25000, kenyang: 62, minum: 8, kalori: 510, sehat: false, ket: 'Lidah/daging sapi bakar siram kuah rempah kuning pedas' },
      { id: 'kul_tehtalua', nama: '☕ Teh Talua Kocok Pinang', harga: 15000, kenyang: 20, minum: 45, stamina: 16, kalori: 260, sehat: true, ket: 'Penambah tenaga legendaris Sumatra Barat' }
    ],
    umum: [
      { id: 'kul_pecel', nama: '🥗 Nasi Pecel Sayur & Tempe', harga: 16000, kenyang: 58, minum: 12, kalori: 360, sehat: true, ket: 'Menu sehat kaya serat & protein nabati, bagus untuk BMI ideal' },
      { id: 'kul_sotoayam', nama: '🥣 Soto Ayam Kampung Kuah Bening', harga: 18000, kenyang: 60, minum: 22, kalori: 380, sehat: true, ket: 'Hangat bergizi & ramah kantong di seluruh Nusantara' },
      { id: 'kul_nasgor', nama: '🍛 Nasi Goreng Kampung Telur Mata Sapi', harga: 20000, kenyang: 68, minum: 6, kalori: 590, sehat: false, ket: 'Favorit malam hari di pinggir jalan seluruh kota Indonesia' },
      { id: 'kul_jus', nama: '🥤 Jus Alpukat / Jeruk Segar', harga: 14000, kenyang: 18, minum: 56, kalori: 210, sehat: true, ket: 'Vitamin alami penyegar tubuh & imunitas' }
    ]
  };
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) Object.keys(KULINER_MAP).forEach(function (kk) { window.KK_SEJARAH.daftar(KULINER_MAP[kk], ['harga'], 'harga'); }); /* P196 */

  /* ---------- Inisialisasi State ---------- */
  function siapkan(S) {
    if (!S) return S;
    if (!S.real) S.real = {};
    if (g.KK_SG) g.KK_SG.siapkan(S);
    if (g.KK_LN) g.KK_LN.siapkan(S);
    var R = S.real;
    if (!R.kripto) {
      R.kripto = {};
      KRIPTO_LIST.forEach(function (c) { var hA = g.KK_SEJARAH && g.KK_SEJARAH.pasar ? g.KK_SEJARAH.pasar(c.id, S.hari) : null; R.kripto[c.id] = { harga: hA != null ? (hA >= 1e6 ? Math.round(hA / 1000) * 1000 : Math.round(hA)) : c.hargaAwal, punya: 0, modal: 0, ubah: 0 }; });
    }
    if (R.kriptoVersi !== 196) { R.kriptoVersi = 196; KRIPTO_LIST.forEach(function (c) { var hV = g.KK_SEJARAH && g.KK_SEJARAH.pasar ? g.KK_SEJARAH.pasar(c.id, S.hari) : null; if (hV != null && R.kripto[c.id]) R.kripto[c.id].harga = hV >= 1e6 ? Math.round(hV / 1000) * 1000 : Math.round(hV); }); }
    if (!R.bbmLangka) R.bbmLangka = { aktif: false, sampai: -1, barcodeMyPertamina: false, stokJerigen: 0, hargaBeli: 10000 };
    if (!R.bencana) R.bencana = { kabutAsap: false, gempaHari: -1, padamBergilir: false, maskerN95: 0 };
    if (!R.utangTeman) R.utangTeman = [];
    if (!R.jht) R.jht = { saldo: 0, phkRiwayat: 0, kontrakBln: 0 };
    if (!R.skripsi) R.skripsi = { progres: 0, revisi: 0, selesai: false };
    if (!R.live) R.live = { hariTerakhir: -1, totalOmzet: 0, sesi: 0 };
    if (!R.franchise) R.franchise = {};
    if (R.prenup == null) R.prenup = false;
    if (!R.asuransi) R.asuransi = { aktif: false, premi: 450000, jatuhTempoBln: -1 };
    if (!R.paspor) R.paspor = { punya: false, hajiPorsi: null, umrahCount: 0, tripList: [] };
    /* P477: lingkungan RT (kerja bakti, iuran) & perawatan elektronik */
    if (!R.lingkungan) R.lingkungan = { akrab: 60, absen: 0, kb: null, iuranTunggak: 0, iuranBln: -1, hadir: 0 };
    if (!R.elek) R.elek = { umur: {}, rusak: {}, acCuci: -1 };
    if (!R.mudik) R.mudik = { thn: 0, habisKa: 0, habisBus: 0, tiket: null, gratis: null, kampung: null, kali: 0 };
    if (!R.eventKota) R.eventKota = { list: [], next: 0, seq: 0 };
    if (!R.konflik) R.konflik = { next: 0 };
    if (!R.acara) R.acara = { und: [], next: 0, seq: 0, hadir: 0 };
    /* P475: pandemi, hama & DBD */
    if (!R.pandemi) R.pandemi = { masker: 0, vaksin: [], isolSampai: -1, fase: '', bansos: {}, kebal: -1, pernahKena: 0 };
    if (!R.hama) R.hama = { nyamuk: 25, tikus: 15, obatSampai: -1, pestSampai: -1, rayapSampai: -1, jebakan: -1 };
    if (!R.pln) R.pln = { daya: 1300, jeglekHari: -1 };
    if (!R.pdam) R.pdam = { mati: false, punyaToren: false, sampai: -1 };
    /* P471: toren berukuran + sumur bor + stok air. Pemilik toren 1000L lama dimigrasi. */
    if (R.pdam.torenL == null) { R.pdam.torenL = R.pdam.punyaToren ? 1000 : 0; R.pdam.sumur = !!R.pdam.punyaToren; R.pdam.isi = R.pdam.torenL || 150; }
    if (R.pdam.isi == null) R.pdam.isi = R.pdam.torenL || 150;
    if (!R.dating) R.dating = { hariAcak: -1, kandidat: [], matchList: [] };
    if (!R.mewah) R.mewah = { milik: {}, pakaiJam: null, pakaiParfum: null };
    if (!R.bmi) R.bmi = { beratKg: (S.profil && S.profil.gender === 'cewek') ? 54 : 65, tinggiCm: (S.profil && S.profil.gender === 'cewek') ? 160 : 170, kaloriHari: 0 };
    if (!R.rt) R.rt = { jabatan: null, koperasiUtang: 0, jatuhTempo: -1 };
    if (!R.kavling) R.kavling = { pasarMinggu: -1, tawaran: [], milik: [] };
    if (!R.sejarah) R.sejarah = [{ hari: S.hari || 0, ikon: '🛵', teks: 'Memulai perjalanan hidup baru di dunia The Driver (2026).' }];
    if (!R.lomba17Tahun) R.lomba17Tahun = -1;
    /* detail kondisi kendaraan (suspensi, aki, kampas rem, lampu) */
    [S.motor, S.mobil].forEach(function (k) {
      if (!k) return;
      KOMPONEN_DETAIL.forEach(function (c) {
        if (typeof k[c.id] !== 'number' || isNaN(k[c.id])) k[c.id] = 100;
      });
    });
    return R;
  }

  /* ---------- 25. Museum / Biografi Hidup ---------- */
  function catatSejarah(S, ikon, teks) {
    var R = siapkan(S);
    if (!teks) return;
    R.sejarah.unshift({ hari: S.hari || 0, ikon: ikon || '📌', teks: teks });
    if (R.sejarah.length > 80) R.sejarah.length = 80;
  }

  /* ---------- 1. Peta Navigasi Mini-Map Canvas 2D + Pergi Bebas ---------- */
  var POI_LOKAL = [
    { id: 'poi_rumah', nama: '🏠 Rumah / Kos', kat: 'rumah', km: 0, dx: 0, dy: 0, warna: '#1f8a80', aksi: 'pulang' },
    { id: 'poi_warung', nama: '🍛 Sentra Kuliner & Warung', kat: 'makan', km: 1.2, dx: 0.42, dy: -0.25, warna: '#f2a516', aksi: 'makan' },
    { id: 'poi_spbu', nama: '⛽ SPBU Pertamina Terdekat', kat: 'spbu', km: 2.1, dx: -0.45, dy: -0.32, warna: '#d9443a', aksi: 'spbu' },
    { id: 'poi_masjid', nama: '🕌 Masjid / Tempat Ibadah', kat: 'ibadah', km: 0.9, dx: 0.25, dy: 0.34, warna: '#10b981', aksi: 'ibadah' },
    { id: 'poi_mall', nama: '🛍️ Mall & Pusat Belanja', kat: 'mall', km: 4.5, dx: 0.65, dy: -0.58, warna: '#8b5cf6', aksi: 'mall' },
    { id: 'poi_bengkel', nama: '🔧 Bengkel & Tambal Ban', kat: 'bengkel', km: 1.8, dx: -0.52, dy: 0.28, warna: '#64748b', aksi: 'bengkel' },
    { id: 'poi_rs', nama: '🏥 Rumah Sakit & Apotek', kat: 'rs', km: 3.4, dx: -0.22, dy: 0.62, warna: '#ef4444', aksi: 'rs' },
    { id: 'poi_taman', nama: '🌳 Taman Kota / Car Free Day', kat: 'taman', km: 2.6, dx: 0.55, dy: 0.42, warna: '#22c55e', aksi: 'taman' }
  ];

  function daftarTujuanPeta(S) {
    var list = POI_LOKAL.slice();
    var W = g.KK_WILAYAH;
    var sk = (g.KK_OJEK && g.KK_OJEK.lokasiSekarang) ? g.KK_OJEK.lokasiSekarang(S) : null;
    var kbSk = (W && sk && sk.kabId) ? (W.kab ? W.kab(sk.kabId) : (W.kalbar && W.kalbar[sk.kabId])) : null;
    if (kbSk) {
      var kabId = sk.kabId, kb = kbSk;
      var kecList = [];
      kb.kec.forEach(function (kc) {
        if (kc.id === sk.kecId || kc.nama === sk.kecNama) return;
        if (!sk.pulau && kc.pulau) return; /* proteksi darat: tidak rute motor/mobil melintasi lautan ke pulau */
        var titik = W.titikDesa ? W.titikDesa(kabId, kc, kc.desa[0]) : { kabId: kabId, kabNama: kb.nama, kecId: kc.id, kecNama: kc.nama, medan: kc.medan || 'mulus', pulau: !!kc.pulau, desa: kc.desa[0], lat: kc.lat, lon: kc.lon };
        var km = W.jarakKm(sk, titik);
        var md = W.medanJalan ? W.medanJalan(sk, titik) : { ikon: '🛣️', nama: 'Aspal' };
        kecList.push({
          id: 'kec:' + kabId + ':' + kc.id,
          nama: '📍 Kec. ' + kc.nama + ' (' + kc.desa[0] + ') · ' + md.ikon,
          kat: 'wilayah',
          km: Math.max(1.5, km),
          titik: titik,
          medan: md,
          warna: '#0ea5e9',
          aksi: 'wilayah'
        });
      });
      kecList.sort(function (a, b) { return a.km - b.km; });
      list = list.concat(kecList);
    }
    return list;
  }

  /* Pergi Bebas tanpa ngojol: Jalan Kaki, Motor/Mobil Sendiri, atau Dijemput Teman — mendukung POI lokal + seluruh provinsi terpetakan (Kalbar 2.145 & Kalteng 1.571 Desa/Kel) */
  function pergiBebas(S, targetId, cara, temanId, tundaPindah, jalurOpsi) {
    siapkan(S);
    if (S.ojek && S.ojek.trip) return 'Selesaikan order penumpang dulu sebelum pergi bebas!';
    var daf = daftarTujuanPeta(S);
    var tj = daf.filter(function (x) { return x.id === targetId; })[0];
    if (!tj && String(targetId || '').indexOf('desa:') === 0 && g.KK_WILAYAH && g.KK_WILAYAH.cariTitik) {
      var pd = String(targetId).split(':');
      var tDesa = g.KK_WILAYAH.cariTitik(pd[1], pd[2], pd.slice(3).join(':'));
      var sk0 = (g.KK_OJEK && g.KK_OJEK.lokasiSekarang) ? g.KK_OJEK.lokasiSekarang(S) : g.KK_WILAYAH.titikAwal(S.kota);
      if (tDesa) {
        var md0 = g.KK_WILAYAH.medanJalan ? g.KK_WILAYAH.medanJalan(sk0, tDesa) : { ikon: '🛣️', nama: 'Aspal', kec: 1, aus: 1 };
        var km0 = (jalurOpsi && jalurOpsi.km) ? jalurOpsi.km : Math.max(1.2, g.KK_WILAYAH.jarakKm(sk0, tDesa));
        tj = { id: targetId, nama: '📍 ' + tDesa.desa + ', Kec. ' + tDesa.kecNama + ' (' + tDesa.kabNama.replace(/^Kab\. |^Kota /, '') + ')', kat: 'wilayah', km: km0, titik: tDesa, medan: md0, aksi: 'wilayah' };
      }
    }
    if (!tj) return 'Tujuan tidak ditemukan di peta.';
    var skNow = (g.KK_OJEK && g.KK_OJEK.lokasiSekarang) ? g.KK_OJEK.lokasiSekarang(S) : null;
    var km = (jalurOpsi && jalurOpsi.km) ? jalurOpsi.km : (tj.aksi === 'pulang' ? Math.max(0.5, (g.KK_OJEK && g.KK_OJEK.jarakRumah) ? g.KK_OJEK.jarakRumah(S) : 2) : (tj.km || 2));
    var menyeberangPulau = !!(tj.titik && tj.titik.pulau && (!skNow || skNow.kecId !== tj.titik.kecId));
    var biayaFeri = (jalurOpsi && jalurOpsi.biayaFeri) ? Math.round(jalurOpsi.biayaFeri) : (menyeberangPulau ? (cara === 'mobil' ? 180000 : 45000) : 0);
    var menit = 10, ket = '', bbmTarget = null, bbmDipakai = 0;

    if (cara === 'motor' && km > 150) return 'Jarak ' + Math.round(km) + ' km terlalu jauh untuk motor. Pakai mobil (isi BBM dulu) atau Travel antarkota.';
    /* Validasi SEMUA syarat moda perjalanan SEBELUM memotong uang tiket feri, stamina, atau BBM! */
    var diSg = g.KK_SG && g.KK_SG.diSingapura(S);
    if (diSg && tj.aksi === 'pulang') { var rjS = g.KK_SG.rumahJauh(S); if (rjS) return rjS; }
    var tujSg = !!(tj.titik && String(tj.titik.kabId || '').indexOf('sg_') === 0);
    if (cara === 'mrt') {
      if (!diSg) return 'MRT/Bus hanya untuk perjalanan di dalam Singapura.';
      if (!tujSg) return 'MRT/Bus tidak keluar dari Singapura. Ke Johor/Batam butuh bus lintas batas atau feri (belum ada).';
    } else if (diSg && (cara === 'motor' || cara === 'mobil' || cara === 'teman')) {
      return 'Kendaraan dan temanmu ada di Indonesia. Di Singapura pakai Jalan Kaki atau MRT/Bus.';
    } else if (!diSg && tujSg && g.KK_SG && g.KK_SG.siapkan(S).diSG) {
      return 'Kamu masih di luar Singapura. Pakai menu Imigrasi → Masuk Singapura (lewat Changi).';
    }
    var LN = g.KK_LN, diLn = !!(LN && LN.diLN(S));
    var kotaSkrgPb = (g.KK_DIRI && g.KK_DIRI.kabDi) ? (g.KK_DIRI.kabDi(S) || S.kota) : S.kota;
    if (LN) {
      var tujNeg = LN.negaraKab(tj.titik && tj.titik.kabId), curNeg = diLn ? S.ln.neg : 'id';
      if (diLn && tj.aksi === 'pulang') { var rjL = LN.rumahJauh(S); if (rjL) return rjL; }
      if (cara === 'bus') {
        if (!diLn) return 'Bus lokal hanya untuk perjalanan di dalam luar negeri.';
        if (tujNeg !== curNeg) return 'Bus tidak melewati batas negara. Pakai kendaraan atau Pindah/Pergi langsung ke negara tujuan.';
      } else if (diLn && cara === 'teman') {
        return 'Temanmu di Indonesia tidak bisa menjemputmu ke ' + ((LN.NEGARA[curNeg] && LN.NEGARA[curNeg].nama) || curNeg.toUpperCase()) + '. Pakai Jalan Kaki atau Bus/Kendaraan lokal.';
      } else if (diLn && (cara === 'motor' || cara === 'mobil')) {
        var kCekLn = cara === 'mobil' ? S.mobil : S.motor;
        var kNegLn = kCekLn ? LN.negaraKab(kCekLn.kotaLokasi || S.kota) : 'id';
        if (kNegLn !== curNeg) {
          return 'Kendaraanmu ada di negara lain (' + kNegLn.toUpperCase() + '), tidak berada di ' + ((LN.NEGARA[curNeg] && LN.NEGARA[curNeg].nama) || curNeg.toUpperCase()) + '. Pakai Jalan Kaki, Bus, atau beli kendaraan lokal.';
        }
      } else if (tujNeg !== 'id' && tujNeg !== 'sg' && tujNeg !== curNeg) {
        return 'Tujuan ada di ' + ((LN.NEGARA[tujNeg] && LN.NEGARA[tujNeg].nama) || tujNeg.toUpperCase()) + '. Lewati pos lintas batas / bandara dulu.';
      } else if (diLn && tujNeg !== curNeg) {
        return 'Tujuan ada di negara lain. Lewati pos lintas batas / bandara dulu.';
      }
    }
    /* P666: Validasi kendaraan & lokasi parkir SEBELUM memotong uang bus/MRT/feri/tol */
    if (cara === 'jalan') {
      if (menyeberangPulau || (jalurOpsi && jalurOpsi.laut)) return 'Tujuan melewati perairan / pulau (⛵). Tidak bisa jalan kaki menyeberangi laut — pakai Motor/Mobil (naik feri/klotok)!';
      if (km > 12) return 'Jarak ' + km.toFixed(1) + ' km terlalu jauh untuk jalan kaki! Pakai kendaraan sendiri atau minta dijemput teman.';
      var kurStam0 = Math.min(25, Math.round(km * 2.8));
      if (S.diri.stamina < kurStam0 + 5) return 'Stamina terlalu rendah untuk jalan kaki ' + km.toFixed(1) + ' km.';
    } else if (cara === 'teman') {
      var tmCek = (S.teman || []).filter(function (x) { return x.id === temanId; })[0];
      if (!tmCek) return 'Pilih teman/pacar dulu untuk menjemputmu!';
      if ((tmCek.hubungan || 0) < 45) return tmCek.nama + ' menolak jemput karena hubungan baru ' + Math.round(tmCek.hubungan || 0) + '% (butuh ≥45%).';
    } else if (cara === 'motor' || cara === 'mobil') {
      var pakaiMblCek = (cara === 'mobil');
      var kndCek = pakaiMblCek ? g.KK_MOBIL : g.KK_MOTOR;
      var kObjCek = pakaiMblCek ? S.mobil : S.motor;
      if (pakaiMblCek && !S.mobil) return 'Belum punya mobil. Pilih Motor, Jalan Kaki, atau Dijemput Teman.';
      if (!pakaiMblCek && !S.motor) return 'Belum punya motor! Pilih Jalan Kaki atau Minta Dijemput Teman.';
      if (kObjCek && kObjCek.kotaLokasi && kotaSkrgPb && kObjCek.kotaLokasi !== kotaSkrgPb) {
        var nmLokK = (g.KK_RUTE && g.KK_RUTE.nama) ? g.KK_RUTE.nama(kObjCek.kotaLokasi) : kObjCek.kotaLokasi;
        var nmSkrgK = (g.KK_RUTE && g.KK_RUTE.nama) ? g.KK_RUTE.nama(kotaSkrgPb) : kotaSkrgPb;
        return '🚫 ' + (pakaiMblCek ? 'Mobil' : 'Motor') + 'mu terparkir di ' + nmLokK + ', bukan di ' + nmSkrgK + '!';
      }
      if (kObjCek && kObjCek.mogokAir) return (pakaiMblCek ? 'Mobil' : 'Motor') + ' sedang mogok kena banjir! Kuras mesin dulu di Garasi.';
      if (kndCek && kndCek.disewakan && kndCek.disewakan(S)) return (pakaiMblCek ? 'Mobil' : 'Motor') + ' sedang disewakan di Sewa Aset! Hentikan sewa dulu.';
      if (!kndCek || !kndCek.cukup(S, km)) return (pakaiMblCek ? (kObjCek && kObjCek.bbm === 'listrik' ? 'Baterai mobil listrik' : 'Bensin mobil') : (kObjCek && kObjCek.bbm === 'listrik' ? 'Baterai motor listrik' : 'Bensin motor')) + ' tidak cukup untuk ' + km.toFixed(1) + ' km!';
    }

    var ketTol = '';
    var tolHitung = (jalurOpsi && jalurOpsi.tol > 0) ? jalurOpsi.tol : 0;
    if (cara === 'mobil' && !(jalurOpsi && jalurOpsi.tol != null) && tj.titik && g.KK_RUTE && g.KK_RUTE.semuaJalur) {
      try {
        var skT = (g.KK_OJEK && g.KK_OJEK.lokasiSekarang) ? g.KK_OJEK.lokasiSekarang(S) : null;
        var kAsT = (skT && skT.kabId) || S.kota, kTjT = tj.titik.kabId;
        if (kAsT && kTjT && kAsT !== kTjT) { var jT = g.KK_RUTE.semuaJalur(kAsT, kTjT, 1); if (jT && jT[0]) tolHitung = jT[0].tol || 0; }
      } catch (eT) {}
    }
    /* P666 + P703: Cek kecukupan saldo gabungan feri + tol (termasuk seluruh bank/valas global) sebelum memotong */
    var butuhFeriTol = Math.round(biayaFeri || 0) + (cara === 'mobil' && tolHitung > 0 ? Math.max(0, Math.round(tolHitung) - ((S.etoll && S.etoll.saldo) || 0)) : 0);
    if (butuhFeriTol > 0 && !diLn) {
      var totalDanaL = (g.KK_LN && g.KK_LN.totalDanaGlobalRp) ? g.KK_LN.totalDanaGlobalRp(S, false) : (((S.bank && S.bank.saldo) || 0) + ((S.uang && S.uang.dompet) || 0) + (g.KK_UANG && g.KK_UANG.tersedia ? g.KK_UANG.tersedia(S) : 0));
      if (totalDanaL < butuhFeriTol) return 'Saldo seluruh bank & dompet tidak cukup untuk biaya penyeberangan & tol (' + rp(butuhFeriTol) + ').';
    }

    var tarifBusBayar = 0;
    if (cara === 'bus') {
      var byB = LN.bayarBus(S, km);
      if (typeof byB === 'string') return byB;
      tarifBusBayar = byB;
    }
    var tarifMrtBayar = 0;
    if (cara === 'mrt') {
      var byM = g.KK_SG.bayarMrt(S, km);
      if (typeof byM === 'string') return byM;
      tarifMrtBayar = byM;
    }
    if (cara === 'bus') {
      menit = Math.max(10, Math.round(km * 1.6 + 12));
      S.diri.stamina = batasS(S, S.diri.stamina - 1);
      ket = '🚌 Naik bus ke ' + tj.nama + ' (' + km.toFixed(1) + ' km · ' + menit + ' mnt · tarif ' + LN.NEGARA[S.ln.neg].simbol + tarifBusBayar.toFixed(2).replace('.', ',') + ' dari Dompet ' + LN.NEGARA[S.ln.neg].mata + ').';
    } else if (cara === 'mrt') {
      menit = Math.max(8, Math.round(km * 3.2 + 8));
      S.diri.stamina = batasS(S, S.diri.stamina - 1);
      ket = '🚇 Naik MRT/Bus ke ' + tj.nama + ' (' + km.toFixed(1) + ' km · ' + menit + ' mnt · tarif S$' + tarifMrtBayar.toFixed(2).replace('.', ',') + ' dari Dompet SGD).';
    }

    if (biayaFeri > 0) {
      var byF = g.KK_UANG.bayarPilihan(S, biayaFeri, 'Tiket Feri / Penyeberangan (' + tj.nama + ')', S._metodeBayar || 'bank');
      if (byF !== true) return byF;
    }
    if (cara === 'mobil' && tolHitung > 0) {
      var tolRp = Math.round(tolHitung), rE = g.KK_DIRI && g.KK_DIRI.pakaiEtoll ? g.KK_DIRI.pakaiEtoll(S, tolRp, 'Tol ' + ((jalurOpsi && jalurOpsi.label) || tj.nama)) : { ok: false };
      if (rE && rE.ok) ketTol = ' ' + rE.teks;
      else {
        var byT = g.KK_UANG.bayarPilihan(S, tolRp, 'Tarif Tol (saldo E-Toll kurang) ' + ((jalurOpsi && jalurOpsi.label) || tj.nama), S._metodeBayar || 'bank');
        if (byT !== true) {
          if (biayaFeri > 0 && g.KK_UANG && g.KK_UANG.tambahBank) g.KK_UANG.tambahBank(S, biayaFeri, 'Refund Tiket Feri (perjalanan batal)');
          return 'Saldo E-Toll ' + rp((rE && rE.sisa) || 0) + ' kurang untuk tol ' + rp(tolRp) + '. Top-up dulu di Keuangan Cepat. (' + byT + ')';
        }
        ketTol = ' 💳 Tol ' + rp(tolRp) + ' dibayar tunai/bank (E-Toll kurang).';
      }
    }
    if (cara === 'mrt' || cara === 'bus') {
      /* sudah diproses di atas */
    } else if (cara === 'jalan') {
      menit = Math.max(6, Math.round(km * 12));
      var kurStam = Math.min(25, Math.round(km * 2.8));
      S.diri.stamina = batasS(S, S.diri.stamina - kurStam);
      S.diri.kesehatan = batas((S.diri.kesehatan || 100) + Math.min(4, km * 0.8));
      olahragaJalanKaki(S, km);
      ket = '🚶 Jalan kaki santai ' + km.toFixed(1) + ' km ke ' + tj.nama + ' (' + menit + ' mnt · sehat & bakar kalori!).';
    } else if (cara === 'teman') {
      var tm = (S.teman || []).filter(function (x) { return x.id === temanId; })[0];
      menit = Math.max(8, Math.round(km * 2.4 + 6));
      tm.hubungan = Math.min(100, (tm.hubungan || 50) + 3);
      S.diri.stamina = batasS(S, S.diri.stamina - 2);
      ket = '🤝 Dijemput ' + tm.nama + ' menuju ' + tj.nama + ' (' + km.toFixed(1) + ' km · ' + menit + ' mnt' + (biayaFeri > 0 ? ' · tiket feri ' + rp(biayaFeri) : ' · gratis bensin') + ' & makin akrab!).';
    } else {
      /* kendaraan sendiri (motor atau mobil) */
      var pakaiMbl = (cara === 'mobil');
      var knd = pakaiMbl ? g.KK_MOBIL : g.KK_MOTOR;
      var evM = !pakaiMbl && S.motor && S.motor.bbm === 'listrik';
      var isi0 = pakaiMbl ? S.mobil.isi : (evM ? S.motor.baterai : S.motor.isi);
      var rJ = knd.jalan(S, km, 1);
      if (!rJ || !rJ.ok) return (rJ && rJ.alasan) || 'Kendaraan tidak siap jalan.';
      var isi1 = pakaiMbl ? S.mobil.isi : (evM ? S.motor.baterai : S.motor.isi);
      bbmDipakai = Math.max(0, isi0 - isi1);
      bbmTarget = pakaiMbl ? 'mobil' : (evM ? 'motorEv' : 'motor');
      if (bbmDipakai > 0) { /* P104: BBM dikembalikan dulu, lalu berkurang bertahap selama perjalanan (tidak dipotong dua kali) */
        if (pakaiMbl) S.mobil.isi = isi0;
        else if (evM) S.motor.baterai = isi0;
        else S.motor.isi = isi0;
      }
      var fakKecMd = (tj.medan && tj.medan.kec) || 1;
      menit = Math.max(4, Math.round((rJ.menit || km * 2) / Math.max(0.45, fakKecMd)));
      catatAusPerjalanan(S, pakaiMbl ? 'mobil' : 'motor', km, tj.medan);
      ket = (pakaiMbl ? '🚗 Menyetir mobil' : '🏍️ Berkendara motor') + ' ke ' + tj.nama + ' (' + km.toFixed(1) + ' km · ' + menit + ' mnt' + (biayaFeri > 0 ? ' · ⛴️ Feri ' + rp(biayaFeri) : '') + ').' + ketTol;
    }

    if (S.ojek && S.ojek.online) g.KK_OJEK.offline(S, true);
    if (!tundaPindah) {
      if (tj.aksi === 'pulang') {
        S.diri.posisi = 'kos';
        if (g.KK_OJEK) g.KK_OJEK.resetPos(S, 0, 0);
      } else {
        S.diri.posisi = 'kedai';
        if (tj.titik && S.ojek) S.ojek.lokasi = tj.titik;
      }
      if (tj.aksi === 'taman') {
        S.diri.stamina = batasS(S, S.diri.stamina + 12);
        S.diri.kesehatan = batas((S.diri.kesehatan || 100) + 5);
        S.diri.rasaBersalah = Math.max(0, (S.diri.rasaBersalah || 0) - 6);
      } else if (tj.aksi === 'ibadah' && g.KK_DIRI && g.KK_DIRI.ibadah) {
        g.KK_DIRI.ibadah(S, 'Ibadah', 'Masjid / Tempat Ibadah Terdekat');
        ket += ' 🙏 Selesai beribadah, hati tenang & stamina pulih.';
      }
    }
    return { ok: true, menit: menit, km: km, aksi: tj.aksi, titik: tj.titik || null, bbmTarget: bbmTarget, bbmSisa: bbmDipakai, teks: ket };
  }


  /* P145: peta rute asli (koordinat lat/lon) saat perjalanan Travel: rute, posisi sekarang, dan tujuan bergerak sesuai kemajuan */
  function gambarPetaRute(canvas, S, tinggi) {
    var T = g.KK_TRAVEL, W = g.KK_WILAYAH;
    if (!canvas || !canvas.getContext || !S || !T || !W || !S.travel || !S.travel.aktif || !S.travel.trip) return false;
    var tr = S.travel.trip, f = T.fase ? T.fase(S) : null;
    if (!f || !tr.simpul || tr.simpul.length < 2) return false;
    var pts = [];
    function koor(id) { var t = W.titikAwal(id); return (t && t.lat != null && t.lon != null) ? { lat: t.lat, lon: t.lon, nama: R_NAMA(id) } : null; }
    function R_NAMA(id) { return (g.KK_RUTE && g.KK_RUTE.nama) ? g.KK_RUTE.nama(id).replace(/^Kab\. |^Kota /, '') : id; }
    if (tr.lokAwal && tr.lokAwal.lat != null) pts.push({ lat: tr.lokAwal.lat, lon: tr.lokAwal.lon, nama: 'Kec. ' + (tr.lokAwal.nama || '') });
    tr.simpul.forEach(function (id, si) { if (si === 0 && pts.length) return; var k = koor(id); if (!k) return; pts.push(k); });
    var now = f.lokSekarang && f.lokSekarang.lat != null ? { lat: f.lokSekarang.lat, lon: f.lokSekarang.lon } : null;
    if (pts.length < 2 || !now) return false;
    pts[0].mulai = true;
    var w = canvas.width = Math.max(300, canvas.clientWidth || 340), h = canvas.height = tinggi || 260;
    var ctx = canvas.getContext('2d');
    var all = pts.concat([now]);
    var minLat = Math.min.apply(null, all.map(function (q) { return q.lat; })), maxLat = Math.max.apply(null, all.map(function (q) { return q.lat; }));
    var minLon = Math.min.apply(null, all.map(function (q) { return q.lon; })), maxLon = Math.max.apply(null, all.map(function (q) { return q.lon; }));
    var kos = Math.cos((minLat + maxLat) / 2 * Math.PI / 180);
    var spanX = Math.max(0.05, (maxLon - minLon) * kos), spanY = Math.max(0.05, (maxLat - minLat));
    var pad = 36, sk = Math.min((w - pad * 2) / spanX, (h - pad * 2) / spanY);
    var cxT = (minLon + maxLon) / 2, cyT = (minLat + maxLat) / 2;
    function xy(q) { return { x: w / 2 + (q.lon - cxT) * kos * sk, y: h / 2 - (q.lat - cyT) * sk }; }
    ctx.fillStyle = '#e9f2ee'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#cfe0d8'; ctx.lineWidth = 1;
    for (var gx = 0; gx < w; gx += 40) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke(); }
    for (var gy = 0; gy < h; gy += 40) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke(); }
    /* rute keseluruhan (abu-abu putus-putus) */
    var P = pts.map(xy);
    ctx.setLineDash([6, 5]); ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); P.forEach(function (q, i) { if (i) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y); }); ctx.stroke();
    ctx.setLineDash([]);
    /* bagian yang sudah dilalui (biru tebal) sampai posisi sekarang */
    var N = xy(now), done = Math.max(0, Math.min(1, f.kemajuan || 0));
    var totalSeg = 0, segs = [];
    for (var i = 1; i < P.length; i++) { var d = Math.hypot(P[i].x - P[i - 1].x, P[i].y - P[i - 1].y); segs.push(d); totalSeg += d; }
    var target = done * totalSeg, acc = 0, lewat = [P[0]];
    for (var j = 0; j < segs.length; j++) {
      if (acc + segs[j] <= target) { lewat.push(P[j + 1]); acc += segs[j]; }
      else break;
    }
    lewat.push(N);
    ctx.strokeStyle = '#0ea5e9'; ctx.lineWidth = 5;
    ctx.beginPath(); lewat.forEach(function (q, i) { if (i) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y); }); ctx.stroke();
    /* titik kota/kabupaten di sepanjang rute */
    P.forEach(function (q, i) {
      ctx.fillStyle = (i === 0) ? '#16a34a' : (i === P.length - 1) ? '#dc2626' : '#ffffff';
      ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(q.x, q.y, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#1e293b'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'left';
      var nm = pts[i].nama; ctx.fillText(nm.length > 18 ? nm.slice(0, 17) + '…' : nm, q.x + 9, q.y + 4);
    });
    /* posisi kita (berkedip lewat lingkaran) */
    ctx.fillStyle = 'rgba(14,165,233,0.25)'; ctx.beginPath(); ctx.arc(N.x, N.y, 14, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0369a1'; ctx.beginPath(); ctx.arc(N.x, N.y, 7, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('Kamu di sini', N.x, N.y - 18);
    /* keterangan kiri bawah */
    var sisa = Math.max(0, Math.round(tr.km - tr.kmSelesai));
    ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.fillRect(8, h - 30, w - 16, 22);
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Sudah ' + Math.round(tr.kmSelesai) + ' km dari ' + Math.round(tr.km) + ' km · sisa ' + sisa + ' km', 14, h - 15);
    return true;
  }

  function gambarPetaMini(canvas, S) {
    if (!canvas || !canvas.getContext || !S) return;
    var ctx = canvas.getContext('2d');
    var w = canvas.width = Math.max(300, canvas.clientWidth || 340);
    var h = canvas.height = 190;
    var R = siapkan(S);
    var sk = (g.KK_OJEK && g.KK_OJEK.lokasiSekarang) ? g.KK_OJEK.lokasiSekarang(S) : { desa: 'Pusat Kota', kecNama: 'Kota', lat: 0, lon: 109.3 };
    var rm = (g.KK_OJEK && g.KK_OJEK.lokasiRumah) ? g.KK_OJEK.lokasiRumah(S) : sk;

    /* latar peta gaya Google Maps / Waze modern */
    var bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#e8f1ee'); bg.addColorStop(1, '#dce9e4');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

    /* area sungai / taman kota vektor */
    ctx.fillStyle = '#bae0f5';
    ctx.beginPath(); ctx.moveTo(0, h * 0.72); ctx.quadraticCurveTo(w * 0.38, h * 0.58, w * 0.68, h * 0.78);
    ctx.quadraticCurveTo(w * 0.85, h * 0.88, w, h * 0.75); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c8e6c9';
    ctx.beginPath(); ctx.ellipse(w * 0.78, h * 0.25, 42, 22, -0.2, 0, Math.PI * 2); ctx.fill();

    /* jaringan jalan arteri & jalan lokal */
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.48); ctx.quadraticCurveTo(w * 0.45, h * 0.42, w, h * 0.52);
    ctx.moveTo(w * 0.48, 0); ctx.quadraticCurveTo(w * 0.52, h * 0.45, w * 0.44, h);
    ctx.moveTo(w * 0.14, h * 0.18); ctx.lineTo(w * 0.86, h * 0.82);
    ctx.stroke();
    ctx.strokeStyle = '#f8d57e'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(0, h * 0.48); ctx.quadraticCurveTo(w * 0.45, h * 0.42, w, h * 0.52); ctx.stroke();

    /* titik POI */
    var cx0 = w * 0.48, cy0 = h * 0.48;
    POI_LOKAL.forEach(function (p) {
      var px = cx0 + (p.dx || 0) * (w * 0.42);
      var py = cy0 + (p.dy || 0) * (h * 0.42);
      ctx.fillStyle = p.warna;
      ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = '#1e293b'; ctx.font = 'bold 9.5px sans-serif';
      ctx.fillText(p.nama.split(' ')[0] + ' ' + (p.nama.split(' ')[1] || ''), px + 7, py + 3);
    });

    /* garis rute aktif jika sedang trip ojol atau di luar rumah */
    var diRumah = S.diri && S.diri.posisi === 'kos';
    var pxPemain = diRumah ? cx0 : (cx0 + 36);
    var pyPemain = diRumah ? cy0 : (cy0 - 18);
    if (S.ojek && S.ojek.trip && S.ojek.trip.x) {
      ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 3.2; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(pxPemain, pyPemain); ctx.quadraticCurveTo(w * 0.65, h * 0.25, w * 0.82, h * 0.34); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(w * 0.82, h * 0.34, 6, 0, Math.PI * 2); ctx.fill();
    }

    /* marker posisi pemain (pin biru berkilau) */
    ctx.fillStyle = 'rgba(37,99,235,.22)'; ctx.beginPath(); ctx.arc(pxPemain, pyPemain, 14, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2563eb'; ctx.beginPath(); ctx.arc(pxPemain, pyPemain, 6.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();

    /* badge status cuaca/banjir/BBM langka di sudut peta */
    ctx.fillStyle = 'rgba(15,23,42,.82)';
    ctx.fillRect(8, 8, Math.min(w - 16, 215), 24);
    ctx.fillStyle = '#fff'; ctx.font = 'bold 10.5px sans-serif';
    var lblP = '📍 ' + (sk.desa || 'Pusat') + (sk.kecNama && sk.kecNama !== sk.desa ? ', ' + sk.kecNama : '');
    ctx.fillText(lblP.slice(0, 32), 14, 24);
    if (R.bbmLangka.aktif || R.bencana.kabutAsap || (S.dunia && S.dunia.banjirCm >= 30)) {
      var warnT = R.bbmLangka.aktif ? '⛽ SPBU ANTRE' : R.bencana.kabutAsap ? '🌫️ KABUT ASAP' : '🌊 BANJIR ' + S.dunia.banjirCm + 'cm';
      ctx.fillStyle = '#dc2626'; ctx.fillRect(w - 108, 8, 100, 22);
      ctx.fillStyle = '#fff'; ctx.font = 'bold 10px sans-serif'; ctx.fillText(warnT, w - 101, 22);
    }
  }

  /* ---------- 2. BBM Langka, Barcode MyPertamina & Jual Eceran Cuan ---------- */
  function daftarBarcodeMyPertamina(S) {
    var R = siapkan(S);
    if (R.bbmLangka.barcodeMyPertamina) return 'Barcode Subsidi MyPertamina sudah terdaftar aktif!';
    if (!S.motor && !S.mobil) return 'Punya motor atau mobil dulu untuk mendaftar QR Barcode MyPertamina.';
    R.bbmLangka.barcodeMyPertamina = true;
    catatSejarah(S, '📱', 'Mendaftar QR Barcode Subsidi Tepat MyPertamina.');
    return { ok: true, teks: '✅ QR Barcode MyPertamina aktif! Sekarang kamu bisa beli Pertalite/Solar subsidi di SPBU tanpa ditolak.' };
  }
  function beliBbmEceran(S, liter) {
    var R = siapkan(S);
    liter = Math.max(5, Math.min(40, +liter || 10));
    if (!R.bbmLangka.aktif) return 'Saat ini BBM di SPBU sedang normal (tidak langka). Tunggu momen kelangkaan BBM untuk antre jerigen!';
    if (R.bbmLangka.stokJerigen + liter > 60) return 'Maksimal stok jerigen di rumah 60 liter (demi keamanan).';
    var hargaL = 10500;
    var total = liter * hargaL;
    var by = g.KK_UANG.bayarPilihan(S, total, 'Antre SPBU BBM Jerigen ' + liter + 'L', S._metodeBayar || 'dompet');
    if (by !== true) return by;
    R.bbmLangka.stokJerigen += liter;
    R.bbmLangka.hargaBeli = hargaL;
    S.diri.stamina = batasS(S, S.diri.stamina - 8);
    return { ok: true, menit: 40, teks: '⛽ Berhasil antre SPBU dapat ' + liter + 'L BBM (' + rp(total) + ')! Stok jerigen: ' + R.bbmLangka.stokJerigen + 'L.' };
  }
  function jualBbmEceran(S) {
    var R = siapkan(S);
    if ((R.bbmLangka.stokJerigen || 0) <= 0) return 'Stok jerigen BBM kosong! Antre di SPBU saat BBM langka dulu.';
    var l = R.bbmLangka.stokJerigen;
    var hargaJual = R.bbmLangka.aktif ? 15500 : 12000; /* saat langka laku Rp15.500/L! */
    var hasil = l * hargaJual;
    var untung = l * (hargaJual - (R.bbmLangka.hargaBeli || 10500));
    R.bbmLangka.stokJerigen = 0;
    S.uang.dompet = (S.uang.dompet || 0) + hasil;
    S.penghasilanBulanIni = (S.penghasilanBulanIni || 0) + Math.max(0, untung);
    return { ok: true, menit: 25, teks: '💰 ' + l + 'L BBM eceran laku ' + rp(hasil) + ' (' + rp(hargaJual) + '/L · Cuan bersih ' + rp(untung) + ')!' };
  }

  /* ---------- 3 & 24. Jalan Berlubang, Suspensi Aus, Aki, Kampas Rem, Lampu ---------- */
  /* P156/P859: level kekotoran mobil 0 (bersih) sampai 10 (full lumpur — hanya di jalan berlumpur).
     Level 1–9: debu/kotoran bertahap hingga kotor bagian bawah tebal (9/10); 10/10 hanya tercapai di jalan tanah/lumpur. */
  var LABEL_KOTOR = ['Bersih', 'Debu tipis', 'Berdebu', 'Kotor ringan', 'Kotor bawah tipis', 'Kotor bawah', 'Kotor bawah sedang', 'Kotor bawah pekat', 'Kotor bawah berat', 'Kotor bawah tebal', 'Full lumpur'];
  function levelKotor(v) { return v == null || v <= 0 ? 0 : Math.min(10, Math.ceil(v)); }
  function labelKotor(v, lunturHujan) {
    var lv = levelKotor(v);
    var dasar = LABEL_KOTOR[lv] + ' (' + lv + '/10)';
    if (lv >= 3 && (lunturHujan || 0) >= 0.45 && lv < 10) return dasar + ' · bodi atas luntur hujan';
    return dasar;
  }
  function bilasHujanKendaraan(k, jumlah, lantaiBawah) {
    /* P676/P859: Hujan melunturkan lumpur di bodi atas & pintu, TAPI bagian bawah bodi, bumper bawah & spakbor tetap menyisakan kotoran (tidak pernah luntur jadi 0!) */
    if (!k || !(k.kotor > 0)) return false;
    var lantai = Math.max(4.5, lantaiBawah != null ? lantaiBawah : 8.2);
    var upg = (k && k.upg) || {}, mod = (k && k.modif) || {};
    var fHidrofob = 1 + (upg.pelindung || 0) * 0.14 + (mod.ppf_body ? 0.35 : 0);
    var ubah = false;
    if (k.kotor > lantai) {
      var turun = Math.max(0.001, (jumlah || 0.25) * fHidrofob);
      k.kotor = Math.max(lantai, Math.round((k.kotor - turun) * 100) / 100);
      ubah = true;
    }
    if (k.kotor >= 2.2) {
      var lhBaru = Math.min(1, Math.round(((k.lunturHujan || 0) + (jumlah || 0.25) * 0.9 * fHidrofob) * 100) / 100);
      if (lhBaru !== (k.lunturHujan || 0)) { k.lunturHujan = lhBaru; ubah = true; }
    }
    return ubah;
  }
  /* ---------- P675: 12 Komponen Kondisi Detail Kendaraan + Keausan Realistis (Jarak km & Usia Kalender!) ---------- */
  var KOMPONEN_DETAIL = [
    { id: 'suspensi',    ikon: '🛞', nama: 'Shock & Kaki-kaki',        aksi: 'Servis', hargaMobil: 950000,  hargaMotor: 240000, ket: 'Aus dari lubang & jalan rusak (~55rb km mulus / ~15rb km rusak)' },
    { id: 'oli',         ikon: '🛢️', nama: 'Oli Mesin',                aksi: 'Ganti',  hargaMobil: 450000,  hargaMotor: 85000,  nonEv: true, ket: 'Aus setiap ~8.000 km atau ~1 tahun pemakaian' },
    { id: 'rem',         ikon: '🛑', nama: 'Kampas Rem',               aksi: 'Ganti',  hargaMobil: 620000,  hargaMotor: 115000, ket: 'Aus per ~35rb km; rem tipis berbahaya & turunkan rating' },
    { id: 'aki',         ikon: '🔋', nama: 'Aki Kering',               aksi: 'Ganti',  hargaMobil: 850000,  hargaMotor: 225000, ket: 'Menua sesuai usia (~2–2,5 tahun) & aktivitas starter' },
    { id: 'lampu',       ikon: '💡', nama: 'Lampu Utama',              aksi: 'Ganti',  hargaMobil: 380000,  hargaMotor: 95000,  ket: 'Awet 3–7 tahun (hanya aus saat jalan malam/hujan; BILED 2,5× awet)' },
    { id: 'radiator',    ikon: '🌡️', nama: 'Air Radiator / Coolant',   aksi: 'Kuras',  hargaMobil: 320000,  hargaMotor: 75000,  nonEv: true, ket: 'Menyusut per ~35rb km / ~2,5 tahun; jaga mesin anti overheat' },
    { id: 'freonAc',     ikon: '❄️', nama: 'Freon & Filter Kabin AC',  aksi: 'Isi',    hargaMobil: 480000,  hargaMotor: 0,      mobilSaja: true, ket: 'Menyusut ~2 tahun / pemakaian AC; <35% AC kurang dingin' },
    { id: 'transmisi',   ikon: '⚙️', nama: 'Oli Transmisi / Kopling',  aksi: 'Ganti',  hargaMobil: 750000,  hargaMotor: 160000, ket: 'Aus per ~50rb km; jaga perpindahan gigi tetap halus' },
    { id: 'filterUdara', ikon: '💨', nama: 'Filter Udara & Busi',      aksi: 'Ganti',  hargaMobil: 340000,  hargaMotor: 70000,  nonEv: true, ket: 'Aus ~22rb km (lebih cepat di jalan berdebu/lumpur)' },
    { id: 'wiper',       ikon: '🌧️', nama: 'Karet Wiper & Washer',     aksi: 'Ganti',  hargaMobil: 210000,  hargaMotor: 0,      mobilSaja: true, ket: 'Aus saat dipakai hujan & panas matahari (~1,5–2 tahun)' },
    { id: 'alternator',  ikon: '⚡', nama: 'Alternator & Kelistrikan', aksi: 'Servis', hargaMobil: 1250000, hargaMotor: 280000, ket: 'Sangat awet (~120rb km / 4–5 tahun); <30% bikin aki cepat tekor' },
    { id: 'spooring',    ikon: '🧭', nama: 'Spooring & Balancing',     aksi: 'Setel',  hargaMobil: 350000,  hargaMotor: 0,      mobilSaja: true, ket: 'Geser setiap ~18rb km (2× lebih cepat di jalan berlubang)' }
  ];
  function daftarKomponenKendaraan(k, jenis) {
    var isEv = !!(k && k.bbm === 'listrik');
    return KOMPONEN_DETAIL.filter(function (c) {
      if (jenis !== 'mobil' && c.mobilSaja) return false;
      if (isEv && c.nonEv) return false;
      return true;
    }).map(function (c) {
      var val = (k && typeof k[c.id] === 'number' && !isNaN(k[c.id])) ? Math.max(0, Math.min(100, Math.round(k[c.id] * 10) / 10)) : 100;
      return { id: c.id, ikon: c.ikon, nama: c.nama, aksi: c.aksi, ket: c.ket, harga: jenis === 'mobil' ? c.hargaMobil : c.hargaMotor, nilai: val };
    });
  }
  function _kurangiKomp(k, fld, delta) {
    var cur = (typeof k[fld] === 'number' && !isNaN(k[fld])) ? k[fld] : 100;
    k[fld] = Math.max(0, Math.round((cur - Math.max(0, delta)) * 100) / 100);
  }
  function penuaanKomponenHarian(S, hariLewat) {
    /* P675: Penuaan kalender realistis (aki ~2,2 thn, oli ~1,5 thn, wiper ~1,7 thn, freon AC ~2,5 thn, lampu 3–7 thn!) */
    var dH = Math.max(1, Math.min(365, Math.round(hariLewat || 1)));
    function tuaSatu(k, isMobil) {
      if (!k) return;
      var mod = k.modif || {}, upg = k.upg || {}, isEv = k.bbm === 'listrik';
      var fAwet = Math.max(0.35, 1 - (upg.mesin_awet || 0) * 0.12);
      var fAltBuruk = ((k.alternator == null ? 100 : k.alternator) < 30) ? 1.8 : 1;
      _kurangiKomp(k, 'aki', dH * 0.125 * fAwet * fAltBuruk); /* ~800 hari = 2,2 tahun */
      _kurangiKomp(k, 'lampu', dH * (mod.lampu_biled ? 0.012 : 0.028) * fAwet); /* ~3-7 tahun! */
      _kurangiKomp(k, 'transmisi', dH * 0.045 * (mod.radiator_alu ? 0.55 : 1));
      _kurangiKomp(k, 'alternator', dH * 0.035 * fAwet);
      _kurangiKomp(k, 'suspensi', dH * 0.012);
      _kurangiKomp(k, 'rem', dH * 0.012);
      if (!isEv) {
        _kurangiKomp(k, 'oli', dH * 0.18 * (mod.radiator_alu ? 0.72 : 1)); /* ~1,5 tahun shelf-life */
        _kurangiKomp(k, 'radiator', dH * 0.07 * (mod.radiator_alu ? 0.55 : 1));
        _kurangiKomp(k, 'filterUdara', dH * 0.035 * (mod.filter_kn ? 0.55 : 1));
      }
      if (isMobil) {
        _kurangiKomp(k, 'freonAc', dH * 0.11 * (mod.kaca_film_vkool ? 0.80 : 1)); /* ~2,5 tahun */
        _kurangiKomp(k, 'wiper', dH * 0.16 * (mod.wiper_bosch ? 0.50 : 1)); /* karet getas kena matahari ~1,7 tahun */
        _kurangiKomp(k, 'spooring', dH * 0.01);
      }
    }
    var mList = [];
    if (S.mobil) mList.push(S.mobil);
    if (S.armadaMobil && S.armadaMobil.length) S.armadaMobil.forEach(function (c) { if (c && mList.indexOf(c) < 0) mList.push(c); });
    mList.forEach(function (c) { tuaSatu(c, true); });
    var mtList = [];
    if (S.motor) mtList.push(S.motor);
    if (S.armadaMotor && S.armadaMotor.length) S.armadaMotor.forEach(function (mt) { if (mt && mtList.indexOf(mt) < 0) mtList.push(mt); });
    mtList.forEach(function (mt) { tuaSatu(mt, false); });
  }
  function catatAusPerjalanan(S, mode, km, medan) {
    siapkan(S);
    var k = mode === 'truk' ? (S.distrib && S.distrib.truk) : (mode === 'mobil' ? S.mobil : S.motor);
    if (!k || !km) return null;
    var mdObj = (medan && typeof medan === 'object') ? medan : null;
    if (!mdObj && !medan && g.KK_WILAYAH && g.KK_WILAYAH.medanJalan && S.ojek && S.ojek.lokasi) {
      mdObj = g.KK_WILAYAH.medanJalan(S.ojek.lokasi, S.ojek.lokasi);
    }
    var kodeMd = (mdObj && mdObj.kode) || (typeof medan === 'string' ? medan : 'kota');
    if (kodeMd === 'lumpur') kodeMd = 'tanah';
    var faktorLubang = (mdObj && mdObj.aus) ? mdObj.aus : ({ tanah: 2.3, rusak: 1.8, bergelombang: 1.35 }[kodeMd] || 1.0);
    var modK = k.modif || {};
    var adaShockModif = !!(modK.shock || modK.shock_ohlins);
    var upgK = (k && k.upg) || {};
    var fPelindung = Math.max(0.20, (1 - (upgK.pelindung || 0) * 0.14) * (modK.ppf_body ? 0.65 : 1)); /* Nano Ceramic + PPF anti kotor */
    var fSuspUpg = Math.max(0.22, (1 - (upgK.suspensi || 0) * 0.14) * (modK.velg_forged ? 0.82 : 1));
    var fRemUpg = Math.max(0.22, (1 - (upgK.rem || 0) * 0.14) * (modK.bbk_brembo ? 0.55 : 1));
    var fAwetUpg = Math.max(0.32, 1 - (upgK.mesin_awet || 0) * 0.12);
    /* P674 + P676 + P859: Logika kotor realistis sesuai medan:
       - Aspal kering / tol / kota / rusak / bergelombang: debu & cipratan menumpuk hingga 9/10 (kotor bagian bawah mobil — TIDAK mentok di 5/10 lagi!).
       - Aspal hujan: jika sebelumnya 10/10 full lumpur (> 9.0), hujan melunturkan lumpur bodi atas turun ke ~8.6/10 (bagian bawah tetap kotor tebal!); jika ≤ 9.0, cipratan hujan mengotori bagian bawah hingga 9.0/10.
       - Jalan tanah / berlumpur: SATU-SATUNYA medan yang bisa mencapai 10/10 (Full lumpur di seluruh bodi, reset lunturHujan = 0)! */
    var hujanSkrg = !!(g.KK_DUNIA && g.KK_DUNIA.hujanSekarang && g.KK_DUNIA.hujanSekarang(S)) || S.cuaca === 'hujan';
    var kotorPerKm = { tanah: 0.11, rusak: 0.055, bergelombang: 0.032, perbukitan: 0.020, pesisir: 0.022, mulus: 0.016, kota: 0.018, tol: 0.014 }[kodeMd] || 0.016;
    var batasMedan = 9.0; /* seluruh jalan non-lumpur mentok 9/10 (kotor bawah tebal) */
    var bonusInstan = 0;
    var aspalHujanBersih = false;
    if (kodeMd === 'tanah') {
      kotorPerKm *= hujanSkrg ? 1.85 : 1.15;
      bonusInstan = hujanSkrg ? 0.35 : 0.15;
      batasMedan = 10.0; /* hanya jalan berlumpur yang bisa mencapai 10/10 */
    } else if (kodeMd === 'rusak') {
      kotorPerKm *= hujanSkrg ? 1.65 : 1.05;
      bonusInstan = hujanSkrg ? 0.15 : 0.06;
      batasMedan = 9.0;
    } else if (kodeMd === 'bergelombang') {
      kotorPerKm *= hujanSkrg ? 1.50 : 1.0;
      batasMedan = 9.0;
    } else if (hujanSkrg) {
      aspalHujanBersih = true;
      kotorPerKm = mode === 'motor' ? 0.042 : 0.032;
      bonusInstan = mode === 'motor' ? 0.08 : 0.04;
      batasMedan = 9.0;
    }
    var tambahKtr = (km * kotorPerKm + bonusInstan) * fPelindung;
    var curKtr = k.kotor || 0;
    var lantaiLuntur = 8.6;
    if (aspalHujanBersih && curKtr > 9.0) {
      /* Dari 10/10 full lumpur masuk aspal hujan: bodi atas luntur bersih tersiram hujan, bagian bawah tetap kotor tebal (~8.6/10)! */
      bilasHujanKendaraan(k, km * 0.055, lantaiLuntur);
      if (mode !== 'truk' && S.distrib && S.distrib.truk && S.transit && S.transit.ke === 'distrib') {
        bilasHujanKendaraan(S.distrib.truk, km * 0.05, lantaiLuntur);
      }
    } else if (tambahKtr > 0 && curKtr < batasMedan) {
      var baruKtr = Math.min(batasMedan, Math.min(10, Math.round((curKtr + tambahKtr) * 100) / 100));
      k.kotor = baruKtr;
      if (kodeMd === 'tanah') {
        k.jenisKotor = 'lumpur';
        k.lunturHujan = 0; /* lumpur segar terciprat naik kembali ke bodi */
      } else if (hujanSkrg) {
        k.jenisKotor = k.jenisKotor === 'lumpur' ? 'lumpur' : 'hujan';
        if (aspalHujanBersih && baruKtr >= 2.2) k.lunturHujan = Math.min(1, Math.max(k.lunturHujan || 0, 0.55));
      } else {
        if (!k.jenisKotor) k.jenisKotor = 'debu';
        if (kodeMd === 'rusak' || kodeMd === 'bergelombang') k.lunturHujan = Math.max(0, Math.round(((k.lunturHujan || 0) - km * 0.015) * 100) / 100);
      }
      /* Ikut kotori truk distributor bila sedang dinas truk di jalan kotor/hujan */
      if (mode !== 'truk' && S.distrib && S.distrib.truk && S.transit && S.transit.ke === 'distrib') {
        var tk = S.distrib.truk;
        if ((tk.kotor || 0) < batasMedan) {
          tk.kotor = Math.min(batasMedan, Math.min(10, Math.round(((tk.kotor || 0) + tambahKtr * 1.1) * 100) / 100));
          tk.jenisKotor = kodeMd === 'tanah' ? 'lumpur' : (hujanSkrg ? (tk.jenisKotor === 'lumpur' ? 'lumpur' : 'hujan') : (tk.jenisKotor || 'debu'));
          if (kodeMd === 'tanah') tk.lunturHujan = 0;
        }
      }
    }
    /* P675: Keausan realistis seluruh 12 komponen (hanya lampu aus di malam/hujan, wiper saat hujan, oli ~8.5rb km, kampas rem ~35rb km, shock sesuai medan!) */
    var jamK = ((S.menit || 600) % 1440) / 60;
    var malamK = jamK >= 18 || jamK < 6;
    var isEvK = k.bbm === 'listrik';
    var fDebuMd = (kodeMd === 'tanah' || kodeMd === 'rusak') ? 1.85 : kodeMd === 'bergelombang' ? 1.3 : 1.0;
    var fAltAki = ((k.alternator == null ? 100 : k.alternator) < 30) ? 2.2 : 1.0;
    _kurangiKomp(k, 'suspensi', km * 0.0022 * faktorLubang * (adaShockModif ? 0.45 : 1) * fSuspUpg);
    _kurangiKomp(k, 'aki', km * 0.00055 * fAwetUpg * fAltAki);
    _kurangiKomp(k, 'rem', km * 0.0032 * Math.min(1.6, faktorLubang) * fRemUpg);
    if (malamK || hujanSkrg) {
      /* Lampu hanya aus jika benar-benar dinyalakan saat malam/hujan — sangat awet (berbulan-bulan hingga bertahun-tahun!) */
      _kurangiKomp(k, 'lampu', km * 0.00065 * (modK.lampu_biled ? 0.40 : 1) * fAwetUpg);
    }
    if (!isEvK) {
      var awetKmOli = k.awetOliKm || (mode === 'motor' ? 3500 : mode === 'truk' ? 15000 : 10000);
      _kurangiKomp(k, 'oli', (km / awetKmOli) * 100 * (modK.radiator_alu ? 0.80 : 1));
      _kurangiKomp(k, 'radiator', km * 0.0026 * (modK.radiator_alu ? 0.55 : 1));
      _kurangiKomp(k, 'filterUdara', km * 0.0044 * fDebuMd * (modK.filter_kn ? 0.50 : 1));
    }
    _kurangiKomp(k, 'transmisi', km * 0.0020 * (modK.radiator_alu ? 0.55 : 1));
    _kurangiKomp(k, 'alternator', km * 0.0008 * fAwetUpg);
    if (mode === 'mobil' || mode === 'truk') {
      var acNyalaK = !(k.setelanKabin && k.setelanKabin.modeAc === 'off');
      if (acNyalaK) _kurangiKomp(k, 'freonAc', km * 0.0016 * (modK.kaca_film_vkool ? 0.75 : 1));
      if (hujanSkrg) _kurangiKomp(k, 'wiper', km * 0.0068 * (modK.wiper_bosch ? 0.50 : 1));
      _kurangiKomp(k, 'spooring', km * 0.0052 * faktorLubang * (modK.velg_forged ? 0.80 : 1));
    }
    /* P152 + P675: Dampak nyata komponen rendah terhadap stamina, rating & peringatan bengkel */
    if (k.suspensi < 40) S.diri.stamina = batasS(S, S.diri.stamina - Math.round((40 - k.suspensi) * 0.1 * 10) / 10);
    if (S.ojek && k.lampu < 30 && malamK) S.ojek.rating = Math.max(1, Math.round(((S.ojek.rating || 4.85) - 0.02) * 100) / 100);
    if (S.ojek && k.rem < 30 && Math.random() < 0.12) {
      S.ojek.rating = Math.max(1, Math.round(((S.ojek.rating || 4.85) - 0.05) * 100) / 100);
      return '🛑 Rem kurang pakem (' + Math.round(k.rem) + '%)! Hampir celaka di jalan, rating turun. Ganti kampas rem di Garasi.';
    }
    if (!isEvK && (k.radiator != null && k.radiator < 20) && Math.random() < 0.28) {
      return '🌡️ Suhu mesin naik — Air Radiator menipis (' + Math.round(k.radiator) + '%)! Kuras & isi coolant di Garasi.';
    }
    if (!isEvK && (k.oli != null && k.oli < 18) && Math.random() < 0.25) {
      return '🛢️ Oli mesin mulai hitam & encer (' + Math.round(k.oli) + '%)! Segera ganti oli di Garasi agar mesin awet.';
    }
    if (k.suspensi < 25 && Math.random() < 0.35) {
      S.diri.stamina = batasS(S, S.diri.stamina - 4);
      return '🕳️ ' + ((mdObj && mdObj.nama) || 'Jalan berlubang') + '! Suspensi ' + (mode === 'mobil' ? 'mobil' : 'motor') + ' mulai aus (' + Math.round(k.suspensi) + '%), badan pegal — servis di Garasi!';
    }
    if (k.rem < 20 && Math.random() < 0.35) return '⚠️ Kampas rem menipis (' + Math.round(k.rem) + '%)! Segera ganti di Garasi agar aman.';
    if (k.aki < 18 && Math.random() < 0.35) return '🔋 Aki mulai tekor (' + Math.round(k.aki) + '%)! Starter berat, ganti/cas aki di Garasi.';
    return null;
  }
  function rawatDetailKnd(S, jenis, part) {
    siapkan(S);
    var k = jenis === 'mobil' ? S.mobil : S.motor;
    if (!k) return 'Kendaraan tidak ditemukan.';
    var p = KOMPONEN_DETAIL.filter(function (x) { return x.id === part; })[0];
    if (!p) return 'Komponen tidak dikenal.';
    var harga = jenis === 'mobil' ? p.hargaMobil : p.hargaMotor;
    if (!harga) return 'Komponen ini khusus untuk mobil.';
    var by = g.KK_UANG.bayarPilihan(S, harga, p.aksi + ' ' + p.nama + ' (' + k.nama + ')', S._metodeBayar || 'dompet');
    if (by !== true) return by;
    k[p.id] = 100;
    if (p.id === 'oli') { k.kmOli = k.km || 0; k.oliPalsu = false; }
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + harga;
    return { ok: true, menit: 30, teks: '🔧 ' + p.aksi + ' ' + p.nama + ' selesai (' + rp(harga) + ')! Kondisi kembali 100%.' };
  }

  /* ---------- 20. Katalog Merk Oli Dunia Nyata (Mobil & Motor) + Bengkel Resmi vs Pinggir Jalan ---------- */
  var MERK_OLI_MOBIL = [
    { id: 'shell_helix_ultra', merek: 'Shell', nama: 'Shell Helix Ultra 5W-40', sae: '5W-40', jenis: 'Full Synthetic (GTL)', asal: '🇬🇧 Belanda/UK', hargaResmi: 680000, hargaJalan: 440000, awetKm: 12000, ket: 'Teknologi PurePlus dari gas alam · mesin bersih & senyap' },
    { id: 'shell_helix_hx8', merek: 'Shell', nama: 'Shell Helix HX8 5W-30', sae: '5W-30', jenis: 'Full Synthetic', asal: '🇬🇧 Belanda/UK', hargaResmi: 540000, hargaJalan: 350000, awetKm: 10000, ket: 'Favorit mobil keluarga & harian tropis (10rb km)' },
    { id: 'mobil1_ep', merek: 'Mobil 1', nama: 'Mobil 1 Extended Performance 0W-20', sae: '0W-20', jenis: 'Full Synthetic PAO', asal: '🇺🇸 AS', hargaResmi: 890000, hargaJalan: 580000, awetKm: 15000, ket: 'Perlindungan ekstrem hingga 15.000 km · hemat BBM' },
    { id: 'castrol_edge', merek: 'Castrol', nama: 'Castrol EDGE 5W-30 Titanium', sae: '5W-30', jenis: 'Full Synthetic', asal: '🇬🇧 Inggris', hargaResmi: 640000, hargaJalan: 420000, awetKm: 12000, ket: 'Fluid Titanium tahan tekanan mesin turbo & tol' },
    { id: 'castrol_magnatec', merek: 'Castrol', nama: 'Castrol Magnatec 10W-40', sae: '10W-40', jenis: 'Semi Synthetic', asal: '🇬🇧 Inggris', hargaResmi: 460000, hargaJalan: 300000, awetKm: 8000, ket: 'Molekul Dualock lindungi mesin stop-and-go kota' },
    { id: 'motul_8100', merek: 'Motul', nama: 'Motul 8100 X-cess 5W-40', sae: '5W-40', jenis: '100% Synthetic', asal: '🇫🇷 Prancis', hargaResmi: 760000, hargaJalan: 495000, awetKm: 12000, ket: 'Standar pabrikan Eropa (BMW/Mercy/VW/Porsche)' },
    { id: 'motul_300v', merek: 'Motul', nama: 'Motul 300V Competition 5W-30', sae: '5W-30', jenis: 'Ester Core Racing', asal: '🇫🇷 Prancis', hargaResmi: 1250000, hargaJalan: 820000, awetKm: 8000, ket: 'Oli balap flagship supercar · fokus performa (8rb km)' },
    { id: 'fastron_gold', merek: 'Pertamina', nama: 'Pertamina Fastron Gold 5W-30', sae: '5W-30', jenis: 'Full Synthetic', asal: '🇮🇩 Indonesia', hargaResmi: 520000, hargaJalan: 340000, awetKm: 10000, ket: 'Resmi dipakai Lamborghini Squadra Corse · cocok iklim RI' },
    { id: 'fastron_techno', merek: 'Pertamina', nama: 'Pertamina Fastron Techno 10W-40', sae: '10W-40', jenis: 'Semi Synthetic', asal: '🇮🇩 Indonesia', hargaResmi: 390000, hargaJalan: 260000, awetKm: 7500, ket: 'Ekonomis & handal untuk MPV/LCGC harian' },
    { id: 'total_quartz', merek: 'TotalEnergies', nama: 'Total Quartz 9000 5W-40', sae: '5W-40', jenis: 'Full Synthetic', asal: '🇫🇷 Prancis', hargaResmi: 590000, hargaJalan: 390000, awetKm: 10000, ket: 'Age-Resistance Technology tahan panas macet' },
    { id: 'liqui_moly', merek: 'Liqui Moly', nama: 'Liqui Moly Leichtlauf HT 5W-40', sae: '5W-40', jenis: 'Full Synthetic', asal: '🇩🇪 Jerman', hargaResmi: 920000, hargaJalan: 600000, awetKm: 15000, ket: 'Made in Germany Long-Life · favorit mobil Eropa (15rb km)' },
    { id: 'idemitsu_ifg5', merek: 'Idemitsu', nama: 'Idemitsu IFG5 0W-20', sae: '0W-20', jenis: 'Full Synthetic', asal: '🇯🇵 Jepang', hargaResmi: 560000, hargaJalan: 365000, awetKm: 10000, ket: 'OEM pabrikan Jepang (Toyota, Honda, Mazda, Subaru)' },
    { id: 'eneos_sustina', merek: 'ENEOS', nama: 'ENEOS Sustina 0W-20', sae: '0W-20', jenis: 'W-Base Synthetic', asal: '🇯🇵 Jepang', hargaResmi: 610000, hargaJalan: 400000, awetKm: 10000, ket: 'Oli nomor 1 Jepang · tarik enteng & super irit' },
    { id: 'tmo_toyota', merek: 'Toyota', nama: 'Toyota TMO 0W-20 Full Synthetic', sae: '0W-20', jenis: 'OEM Full Synthetic', asal: '🇯🇵 Jepang', hargaResmi: 580000, hargaJalan: 380000, awetKm: 10000, ket: 'Oli resmi bengkel Toyota/Auto2000 (10rb km)' },
    { id: 'valvoline', merek: 'Valvoline', nama: 'Valvoline SynPower 5W-30', sae: '5W-30', jenis: 'Full Synthetic', asal: '🇺🇸 AS', hargaResmi: 620000, hargaJalan: 410000, awetKm: 10000, ket: 'Merek oli tertua di dunia (1866) · anti-sludge' },
    { id: 'amsoil_sig', merek: 'AMSOIL', nama: 'AMSOIL Signature Series 5W-30', sae: '5W-30', jenis: 'Ultra Synthetic', asal: '🇺🇸 AS', hargaResmi: 1080000, hargaJalan: 720000, awetKm: 20000, ket: 'Daya tahan ultra panjang hingga 20.000 km' },
    { id: 'petronas_syntium', merek: 'PETRONAS', nama: 'PETRONAS Syntium 3000 5W-30', sae: '5W-30', jenis: 'Full Synthetic', asal: '🇲🇾 Malaysia', hargaResmi: 575000, hargaJalan: 375000, awetKm: 10000, ket: 'CoolTech F1 Mercedes-AMG · jaga suhu mesin' },
    { id: 'repsol_elite', merek: 'Repsol', nama: 'Repsol Elite Multivalvulas 5W-40', sae: '5W-40', jenis: 'Full Synthetic', asal: '🇪🇸 Spanyol', hargaResmi: 615000, hargaJalan: 405000, awetKm: 10000, ket: 'Teknologi sirkuit MotoGP/Eropa untuk mesin modern' }
  ];
  var MERK_OLI_MOTOR = [
    { id: 'motul_7100', merek: 'Motul', nama: 'Motul 7100 4T 10W-40', sae: '10W-40', jenis: '100% Synthetic Ester', asal: '🇫🇷 Prancis', hargaResmi: 195000, hargaJalan: 135000, awetKm: 5000, ket: 'Flagship ester terbaik untuk motor sport & harian' },
    { id: 'motul_scooter', merek: 'Motul', nama: 'Motul Scooter Power LE 5W-40', sae: '5W-40', jenis: 'Full Synthetic', asal: '🇫🇷 Prancis', hargaResmi: 135000, hargaJalan: 92000, awetKm: 4500, ket: 'Khusus matic JASO MB · tarik ringan & adem' },
    { id: 'shell_adv_ultra', merek: 'Shell', nama: 'Shell Advance Ultra 10W-40', sae: '10W-40', jenis: 'Full Synthetic (GTL)', asal: '🇬🇧 Belanda/UK', hargaResmi: 125000, hargaJalan: 85000, awetKm: 4500, ket: 'PurePlus Technology · mesin bebas kerak' },
    { id: 'shell_adv_ax7', merek: 'Shell', nama: 'Shell Advance AX7 10W-40', sae: '10W-40', jenis: 'Semi Synthetic', asal: '🇬🇧 Belanda/UK', hargaResmi: 78000, hargaJalan: 52000, awetKm: 3200, ket: 'Pilihan sejuta driver ojol · seimbang & awet' },
    { id: 'castrol_power1', merek: 'Castrol', nama: 'Castrol Power1 Ultimate 10W-40', sae: '10W-40', jenis: 'Full Synthetic', asal: '🇬🇧 Inggris', hargaResmi: 115000, hargaJalan: 78000, awetKm: 4200, ket: '5-in-1 formula akselerasi cepat & halus' },
    { id: 'enduro_racing', merek: 'Pertamina', nama: 'Pertamina Enduro 4T Racing 10W-40', sae: '10W-40', jenis: 'Semi Synthetic', asal: '🇮🇩 Indonesia', hargaResmi: 72000, hargaJalan: 48000, awetKm: 3200, ket: 'Wangi khas & anti slip kopling' },
    { id: 'enduro_matic', merek: 'Pertamina', nama: 'Pertamina Enduro Matic 10W-30', sae: '10W-30', jenis: 'Semi Synthetic', asal: '🇮🇩 Indonesia', hargaResmi: 58000, hargaJalan: 40000, awetKm: 3000, ket: 'Ramah kantong driver matic harian' },
    { id: 'ahm_spx2', merek: 'AHM Oil', nama: 'AHM Oil SPX2 10W-30', sae: '10W-30', jenis: 'OEM Full Synthetic', asal: '🇮🇩/🇯🇵 Honda', hargaResmi: 78000, hargaJalan: 54000, awetKm: 3800, ket: 'Resmi AHASS untuk BeAT/Vario/PCX/ADV' },
    { id: 'ahm_mpx2', merek: 'AHM Oil', nama: 'AHM Oil MPX2 10W-30', sae: '10W-30', jenis: 'OEM Mineral', asal: '🇮🇩/🇯🇵 Honda', hargaResmi: 62000, hargaJalan: 42000, awetKm: 2600, ket: 'Oli standar pabrik Honda matic' },
    { id: 'yamalube_matic', merek: 'Yamalube', nama: 'Yamalube Super Matic 10W-40', sae: '10W-40', jenis: 'Full Synthetic', asal: '🇯🇵 Yamaha', hargaResmi: 92000, hargaJalan: 62000, awetKm: 4000, ket: 'Resmi Yamaha untuk NMAX/Aerox/Lexi/XMAX' },
    { id: 'idemitsu_4t', merek: 'Idemitsu', nama: 'Idemitsu 4T Synthetic 10W-40', sae: '10W-40', jenis: 'Full Synthetic', asal: '🇯🇵 Jepang', hargaResmi: 98000, hargaJalan: 66000, awetKm: 4000, ket: 'Kualitas Jepang · tahan panas macet panjang' },
    { id: 'liqui_moly_moto', merek: 'Liqui Moly', nama: 'Liqui Moly Motorbike 4T 10W-40', sae: '10W-40', jenis: 'Full Synthetic', asal: '🇩🇪 Jerman', hargaResmi: 225000, hargaJalan: 155000, awetKm: 5500, ket: 'Teknologi Jerman untuk moge & touring jauh' },
    { id: 'eneos_nx', merek: 'ENEOS', nama: 'ENEOS NX 4T 10W-30', sae: '10W-30', jenis: 'Full Synthetic', asal: '🇯🇵 Jepang', hargaResmi: 88000, hargaJalan: 60000, awetKm: 3800, ket: 'Low friction Jepang · tarik halus & irit bensin' },
    { id: 'ipone_r4000', merek: 'IPONE', nama: 'IPONE R4000 RS 10W-40', sae: '10W-40', jenis: 'Semi-Synthetic Ester', asal: '🇫🇷 Prancis', hargaResmi: 145000, hargaJalan: 98000, awetKm: 4500, ket: 'Favorit komunitas motor sport & touring' },
    { id: 'repsol_moto', merek: 'Repsol', nama: 'Repsol Moto Sintetico 10W-40', sae: '10W-40', jenis: 'Full Synthetic', asal: '🇪🇸 Spanyol', hargaResmi: 118000, hargaJalan: 80000, awetKm: 4200, ket: 'DNA balap MotoGP untuk mesin tetap responsif' },
    { id: 'federal_matic', merek: 'Federal Oil', nama: 'Federal Matic 30 10W-30', sae: '10W-30', jenis: 'Synthetic Tech', asal: '🇮🇩 Indonesia', hargaResmi: 56000, hargaJalan: 38000, awetKm: 2800, ket: 'Double Act Cleaner · populer di Indonesia' }
  ];
  function daftarMerkOli(jenis) { return jenis === 'mobil' ? MERK_OLI_MOBIL : MERK_OLI_MOTOR; }
  function cariMerkOli(jenis, merkId) {
    var list = daftarMerkOli(jenis);
    return list.filter(function (x) { return x.id === merkId; })[0] || list[0];
  }
  function gantiOliMerk(S, jenis, merkId, resmi) {
    siapkan(S);
    var k = jenis === 'mobil' ? S.mobil : S.motor;
    if (!k) return 'Kendaraan belum dimiliki.';
    if (k.bbm === 'listrik') return '⚡ Kendaraan listrik (EV) tidak menggunakan oli mesin!';
    var om = cariMerkOli(jenis, merkId);
    if (!om) return 'Merk oli tidak ditemukan.';
    var harga = resmi ? om.hargaResmi : om.hargaJalan;
    var by = g.KK_UANG.bayarPilihan(S, harga, (resmi ? 'Bengkel Resmi: ' : 'Bengkel Pinggir Jalan: ') + om.nama + ' (' + k.nama + ')', S._metodeBayar || 'dompet');
    if (by !== true) return by;
    k.kmOli = k.km || 0;
    k.oliKm = 0;
    k.oli = 100;
    k.oliPalsu = false;
    k.merekOli = om.nama;
    k.saeOli = om.sae;
    k.awetOliKm = om.awetKm;
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + harga;
    if (!resmi && Math.random() < 0.22) {
      k.kmServis = Math.max(0, (k.kmServis || 0) - (jenis === 'mobil' ? 4500 : 1800));
      k.kmOli = Math.max(0, (k.km || 0) - (jenis === 'mobil' ? 2500 : 900));
      k.servisKm = (k.servisKm || 0) + (jenis === 'mobil' ? 4500 : 1800);
      k.oliKm = jenis === 'mobil' ? 2500 : 900;
      k.oli = 55;
      k.oliPalsu = true;
      return { ok: true, menit: 25, palsu: true, teks: '⚠️ APES! Beli ' + om.nama + ' di bengkel pinggir jalan (' + rp(harga) + ') ternyata dapat OLI PALSU! Mesin kasar & cepat panas.' };
    }
    return { ok: true, menit: 25, palsu: false, teks: (resmi ? '✅ Ganti ' : '🔧 Ganti ') + om.nama + ' (' + om.sae + ' · ' + om.jenis + ', ' + (resmi ? '100% Asli Resmi' : 'Pinggir Jalan') + ' · ' + rp(harga) + ')! Mesin kembali halus & adem.' };
  }
  function gantiOliPilihan(S, jenis, resmi) {
    return gantiOliMerk(S, jenis, jenis === 'mobil' ? 'tmo_toyota' : 'shell_adv_ax7', resmi);
  }

  /* ---------- 4. Kuliner Khas Daerah Dinamis Sesuai Lokasi ---------- */
  function wilayahKuliner(S) {
    var lokSk = (g.KK_OJEK && g.KK_OJEK.lokasiSekarang) ? g.KK_OJEK.lokasiSekarang(S) : null;
    var kid = String((lokSk && lokSk.kabId) || (S && S.kota) || 'pontianak').toLowerCase();
    var prov = (g.KK_DIRI && g.KK_DIRI.kota) ? String(g.KK_DIRI.kota(S).provinsi || '').toLowerCase() : '';
    var pId = (g.KK_WILAYAH && g.KK_WILAYAH.provDariKab) ? g.KK_WILAYAH.provDariKab(kid) : '';
    if (pId === 'kaltara' || prov.indexOf('kalimantan utara') >= 0) return { kode: 'kaltara', label: 'Kalimantan Utara' };
    if (pId === 'kalsel' || prov.indexOf('kalimantan selatan') >= 0) return { kode: 'kalsel', label: 'Kalimantan Selatan' };
    if (pId === 'kaltim' || prov.indexOf('kalimantan timur') >= 0) return { kode: 'kaltim', label: 'Kalimantan Timur' };
    if (pId === 'kalteng' || prov.indexOf('kalimantan tengah') >= 0) return { kode: 'kalteng', label: 'Kalimantan Tengah' };
    if (pId === 'kalbar' || prov.indexOf('kalimantan barat') >= 0 || (g.KK_WILAYAH && g.KK_WILAYAH.kalbar && g.KK_WILAYAH.kalbar[kid])) return { kode: 'kalbar', label: 'Kalimantan Barat' };
    if (pId === 'kepri' || prov.indexOf('kepulauan riau') >= 0) return { kode: 'kepri', label: 'Kepulauan Riau' };
    if (pId === 'jambi' || prov.indexOf('jambi') >= 0) return { kode: 'jambi', label: 'Jambi' };
    if (pId === 'sumsel' || prov.indexOf('sumatera selatan') >= 0) return { kode: 'sumsel', label: 'Sumatera Selatan' };
    if (pId === 'babel' || prov.indexOf('bangka belitung') >= 0) return { kode: 'babel', label: 'Bangka Belitung' };
    if (pId === 'riau' || prov === 'riau') return { kode: 'riau', label: 'Melayu / Riau' };
    if (pId === 'aceh' || prov.indexOf('aceh') >= 0) return { kode: 'aceh', label: 'Aceh' };
    if (kid === 'medan' || prov.indexOf('sumatera utara') >= 0) return { kode: 'sumut', label: 'Medan & Sumut' };
    if (kid === 'jakarta' || prov.indexOf('jakarta') >= 0 || prov.indexOf('banten') >= 0) return { kode: 'jakarta', label: 'Betawi / Jakarta' };
    if (kid === 'bandung' || prov.indexOf('jawa barat') >= 0) return { kode: 'jabar', label: 'Sunda / Bandung' };
    if (kid === 'surabaya' || prov.indexOf('jawa timur') >= 0) return { kode: 'jatim', label: 'Surabaya & Jatim' };
    if (kid === 'makassar' || prov.indexOf('sulawesi selatan') >= 0) return { kode: 'sulsel', label: 'Makassar & Sulsel' };
    if (kid === 'padang' || prov.indexOf('sumatera barat') >= 0) return { kode: 'sumbar', label: 'Minang / Padang' };
    return { kode: 'umum', label: (g.KK_DIRI && g.KK_DIRI.kota ? g.KK_DIRI.kota(S).nama : 'Nusantara') };
  }
  function kulinerDaerah(S) {
    var w = wilayahKuliner(S);
    return { label: w.label, daftar: (KULINER_MAP[w.kode] || []).concat(KULINER_MAP.umum) };
  }
  function beliKulinerDaerah(S, id) {
    var kd = kulinerDaerah(S);
    var item = kd.daftar.filter(function (x) { return x.id === id; })[0];
    if (!item) return 'Menu kuliner tidak ditemukan.';
    var pasKd = (g.KK_DIRI && g.KK_DIRI.pasanganIkutTravel) ? g.KK_DIRI.pasanganIkutTravel(S) : null;
    var biayaKd = item.harga * (pasKd ? 2 : 1);
    var by = g.KK_UANG.bayarPilihan(S, biayaKd, 'Kuliner ' + kd.label + ': ' + item.nama + (pasKd ? ' (2× berdua ' + pasKd.nama + ')' : ''), S._metodeBayar || 'dompet');
    if (by !== true) return by;
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + biayaKd;
    S.diri.kenyang = batas((S.diri.kenyang || 0) + (item.kenyang || 0));
    var mnKd = (!(!item.kenyang && item.minum) && (item.kenyang || 0) > 0) ? Math.max(item.minum || 0, item.kenyang >= 45 ? 75 : 45) : (item.minum || 0);
    S.diri.minum = batas((S.diri.minum || 0) + mnKd);
    if (pasKd) pasKd.bahagia = Math.min(100, (pasKd.bahagia || 75) + 3);
    if (item.stamina) S.diri.stamina = batasS(S, (S.diri.stamina || 0) + item.stamina);
    if (item.sehat) S.diri.kesehatan = batas((S.diri.kesehatan || 100) + 2);
    catatKalori(S, item.kalori || 420, !!item.sehat);
    var hrgTks = (g.KK_LN && g.KK_LN.formatDariRp) ? g.KK_LN.formatDariRp(S, biayaKd) : rp(biayaKd);
    return { ok: true, menit: 15, teks: item.nama + (pasKd ? ' (2× berdua ' + pasKd.nama + ')' : '') + ' (' + hrgTks + ') mantap! Kenyang +' + item.kenyang + '% · Minum +' + mnKd + '%.' };
  }

  /* ---------- 5. Bencana Alam Nusantara + Masker N95 ---------- */
  function beliMaskerN95(S) {
    var R = siapkan(S);
    var h = 25000;
    var by = g.KK_UANG.bayarPilihan(S, h, 'Beli Masker N95 Anti Kabut Asap (5 pcs)', S._metodeBayar || 'dompet');
    if (by !== true) return by;
    R.bencana.maskerN95 = (R.bencana.maskerN95 || 0) + 5;
    return { ok: true, teks: '😷 Beli 5 pcs Masker N95 (' + rp(h) + '). Total stok: ' + R.bencana.maskerN95 + ' pcs (melindungi dari Kabut Asap Karhutla).' };
  }

  /* ---------- 6. Utang Teman (P471: dirombak) ---------- */
  /* Nominal dasar = harga 2020, ikut naik per tahun (KK_HARGA). Watak peminjam tersembunyi: amanah / ngeles / kabur. */
  var ALASAN_UTANG = [
    { t: 'motornya mogok dan butuh servis', n: 300000 }, { t: 'kontrakannya nunggak bulan ini', n: 800000 },
    { t: 'anaknya sakit dan perlu ke dokter', n: 500000 }, { t: 'mau nambah modal dagang', n: 1500000 },
    { t: 'cicilan motornya hampir jatuh tempo', n: 700000 }, { t: 'harus datang ke hajatan keluarga di kampung', n: 400000 },
    { t: 'listrik dan air rumahnya mau diputus', n: 350000 }, { t: 'gajinya telat cair', n: 600000 }
  ];
  function temanById(S, id) { return (S.teman || []).filter(function (x) { return x.id === id; })[0]; }
  function nilaiUtang(S, n) { return g.KK_HARGA ? g.KK_HARGA(S, n) : n; }
  function buatPermintaanUtang(S, R, nBaru, kabar) {
    if (!S.teman || !S.teman.length) return;
    var aktif = R.utangTeman.filter(function (u) { return u.arah !== 'keluar'; });
    if (aktif.length >= 2 || nBaru - (R.utangCd == null ? -99 : R.utangCd) < 12 || Math.random() >= 0.12) return;
    var pool = S.teman.filter(function (x) { return (x.hubungan || 0) >= 35 && !x.utangMacet && !R.utangTeman.some(function (u) { return u.temanId === x.id; }); });
    if (!pool.length) return;
    var tm = pool[Math.floor(Math.random() * pool.length)], al = ALASAN_UTANG[Math.floor(Math.random() * ALASAN_UTANG.length)];
    var nom = Math.round(nilaiUtang(S, al.n) / 50000) * 50000;
    var rr = Math.random(), hub = tm.hubungan || 50;
    var watak = rr < (hub >= 70 ? 0.72 : 0.55) ? 'amanah' : rr < 0.9 ? 'ngeles' : 'kabur';
    R.utangCd = nBaru;
    R.utangTeman.push({ temanId: tm.id, nama: tm.nama, nominal: nom, alasan: al.t, status: 'minta', hari: nBaru, tempo: -1, tempoHari: 7 + Math.floor(Math.random() * 15), watak: watak, arah: 'masuk', tagihHari: -99 });
    kabar.push('💬 WA dari ' + tm.nama + ': "Bro, ' + al.t + '. Boleh pinjam dulu ' + rp(nom) + '?" (Cek WhatsApp).');
  }
  function lunasUtang(S, R, idx, teks) {
    var u = R.utangTeman[idx];
    S.bank.saldo += u.nominal;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Pelunasan utang dari ' + u.nama, jml: u.nominal });
    var tm = temanById(S, u.temanId);
    if (tm) tm.hubungan = Math.min(100, (tm.hubungan || 50) + (u.molor ? 3 : 8));
    R.utangTeman.splice(idx, 1);
    return teks;
  }
  function pinjamkanTeman(S, idx) {
    var R = siapkan(S), u = R.utangTeman[+idx];
    if (!u || u.status !== 'minta') return 'Permintaan pinjaman tidak ditemukan.';
    var by = g.KK_UANG.bayarPilihan(S, u.nominal, 'Pinjamkan teman: ' + u.nama, S._metodeBayar || 'bank');
    if (by !== true) return by;
    u.status = 'dipinjam';
    u.tempo = (S.hari || 0) + (u.tempoHari || 10);
    var tm = temanById(S, u.temanId);
    if (tm) tm.hubungan = Math.min(100, (tm.hubungan || 50) + 3);
    return { ok: true, teks: '💸 Kamu meminjamkan ' + rp(u.nominal) + ' ke ' + u.nama + '. Janji bayar ' + (u.tempoHari || 10) + ' hari lagi.' };
  }
  function tolakPinjamanTeman(S, idx) {
    var R = siapkan(S), u = R.utangTeman[+idx];
    if (!u || u.status !== 'minta') return 'Permintaan tidak ditemukan.';
    R.utangTeman.splice(+idx, 1);
    var tm = temanById(S, u.temanId);
    if (tm && (tm.hubungan || 0) >= 70) tm.hubungan = Math.max(0, tm.hubungan - 2);
    return { ok: true, teks: 'Permintaan pinjaman ' + u.nama + ' ditolak dengan sopan.' };
  }
  function tagihUtangTeman(S, idx) {
    var R = siapkan(S), u = R.utangTeman[+idx];
    if (!u || (u.status !== 'dipinjam' && u.status !== 'molor')) return 'Catatan utang tidak ditemukan.';
    var hari = S.hari || 0, tm = temanById(S, u.temanId);
    if (hari - (u.tagihHari == null ? -99 : u.tagihHari) < 3) return 'Baru kamu tagih. Tunggu 3 hari agar tidak terkesan menekan.';
    u.tagihHari = hari;
    if (hari < u.tempo) {
      if (tm) tm.hubungan = Math.max(0, (tm.hubungan || 50) - 3);
      return { ok: true, teks: '😬 ' + u.nama + ' kesal: "Kan belum jatuh tempo, bro." Hubungan sedikit renggang.' };
    }
    var peluang = u.watak === 'amanah' ? 1 : u.watak === 'ngeles' ? 0.45 : 0.1;
    if (Math.random() < peluang) return { ok: true, teks: lunasUtang(S, R, +idx, '✅ ' + u.nama + ' langsung transfer ' + rp(u.nominal) + ' ke rekeningmu.') };
    return { ok: true, teks: u.watak === 'kabur' ? '📵 Pesanmu hanya dibaca (centang biru), tidak dibalas.' : '😅 ' + u.nama + ': "Sabar ya bro, minggu depan pasti ku transfer."' };
  }
  function ikhlaskanUtang(S, idx) {
    var R = siapkan(S), u = R.utangTeman[+idx];
    if (!u) return 'Data tidak ditemukan.';
    if (u.arah === 'keluar') return 'Utangmu sendiri tidak bisa diikhlaskan. Bayar ke ' + u.nama + '.';
    R.utangTeman.splice(+idx, 1);
    if (u.arah !== 'keluar' && S.diri) S.diri.rasaBersalah = Math.max(0, (S.diri.rasaBersalah || 0) - 10);
    return { ok: true, teks: '🙏 Kamu mengikhlaskan utang ' + u.nama + ' (' + rp(u.nominal) + '). Hati terasa lega.' };
  }
  /* Kita yang pinjam ke teman akrab (hubungan >= 70), maksimal 1 pinjaman berjalan */
  function pinjamKeTeman(S, temanId, nominal) {
    var R = siapkan(S), tm = temanById(S, temanId);
    if (!tm) return 'Teman tidak ditemukan.';
    if ((tm.hubungan || 0) < 70) return 'Kamu belum cukup akrab dengan ' + tm.nama + ' untuk pinjam uang.';
    if (R.utangTeman.some(function (u) { return u.arah === 'keluar'; })) return 'Utangmu ke teman masih berjalan. Lunasi dulu.';
    var nom = Math.round(nilaiUtang(S, +nominal) / 50000) * 50000;
    if (Math.random() > Math.min(0.95, 0.35 + (tm.hubungan || 0) / 150)) { tm.hubungan = Math.max(0, tm.hubungan - 2); return { ok: true, teks: tm.nama + ' lagi pas-pasan: "Maaf bro, belum bisa bantu sekarang."' }; }
    S.bank.saldo += nom;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Pinjaman dari ' + tm.nama, jml: nom });
    R.utangTeman.push({ temanId: tm.id, nama: tm.nama, nominal: nom, alasan: '', status: 'dipinjam', hari: S.hari || 0, tempo: (S.hari || 0) + 14, arah: 'keluar', tagihHari: -99 });
    return { ok: true, teks: '🤝 ' + tm.nama + ' meminjamkan ' + rp(nom) + '. Kembalikan dalam 14 hari.' };
  }
  function bayarUtangKeTeman(S, idx) {
    var R = siapkan(S), u = R.utangTeman[+idx];
    if (!u || u.arah !== 'keluar') return 'Catatan utang tidak ditemukan.';
    var by = g.KK_UANG.bayarPilihan(S, u.nominal, 'Bayar utang ke ' + u.nama, S._metodeBayar || 'bank');
    if (by !== true) return by;
    var tm = temanById(S, u.temanId);
    if (tm) tm.hubungan = Math.min(100, (tm.hubungan || 50) + 4);
    R.utangTeman.splice(+idx, 1);
    return { ok: true, teks: '✅ Utang ke ' + u.nama + ' (' + rp(u.nominal) + ') lunas.' };
  }
  /* Tick harian: jatuh tempo, ngeles, kabur, dan penagihan teman ke kita */
  function tickUtangTeman(S, R, nBaru, kabar) {
    for (var i = R.utangTeman.length - 1; i >= 0; i--) {
      var u = R.utangTeman[i], tm = temanById(S, u.temanId);
      if (u.arah === 'keluar') {
        if (nBaru === u.tempo - 2) kabar.push('⏰ Utangmu ke ' + u.nama + ' (' + rp(u.nominal) + ') jatuh tempo 2 hari lagi.');
        if (nBaru >= u.tempo) {
          if (S.bank.saldo >= u.nominal) {
            S.bank.saldo -= u.nominal; S.bank.mutasi.unshift({ n: nBaru, ket: 'Bayar utang ke ' + u.nama, jml: -u.nominal });
            if (tm) tm.hubungan = Math.max(0, (tm.hubungan || 50) - 2);
            kabar.push('💸 Utang ke ' + u.nama + ' ' + rp(u.nominal) + ' otomatis dilunasi dari rekening (telat, jadi sedikit sungkan).');
            R.utangTeman.splice(i, 1);
          } else if (nBaru === u.tempo || (nBaru - u.tempo) % 7 === 0) {
            if (tm) tm.hubungan = Math.max(0, (tm.hubungan || 50) - 4);
            kabar.push('📲 ' + u.nama + ' menagih utang ' + rp(u.nominal) + ', saldo rekeningmu belum cukup.');
          }
        }
        continue;
      }
      if (u.status === 'minta') { if (nBaru - u.hari > 5) R.utangTeman.splice(i, 1); continue; }
      if (nBaru < u.tempo) continue;
      if (u.watak === 'amanah') {
        kabar.push(lunasUtang(S, R, i, '✅ ' + u.nama + ' mentransfer pelunasan ' + rp(u.nominal) + ' tepat waktu.'));
      } else if (u.watak === 'ngeles') {
        if (!u.molor) { u.molor = true; u.status = 'molor'; u.tempo = nBaru + 5 + Math.floor(Math.random() * 6); kabar.push('💬 ' + u.nama + ': "Bro, maaf, minta mundur dikit ya. Tanggal ' + namaTanggalRingkas(u.tempo) + ' pasti ku bayar."'); }
        else kabar.push(lunasUtang(S, R, i, '✅ ' + u.nama + ' akhirnya melunasi ' + rp(u.nominal) + ' (telat).'));
      } else if (nBaru >= u.tempo + 10) {
        if (tm) { tm.hubungan = Math.max(0, (tm.hubungan || 50) - 25); tm.utangMacet = true; }
        kabar.push('📵 ' + u.nama + ' tidak bisa dihubungi lagi. Utang ' + rp(u.nominal) + ' dianggap hilang.');
        R.utangTeman.splice(i, 1);
      }
    }
  }
  function namaTanggalRingkas(n) { var t = KAL.tgl(n); return t.d + '/' + t.m; }

  /* ---------- 7. JHT BPJS Ketenagakerjaan ---------- */
  function klaimJht(S) {
    var R = siapkan(S);
    if ((R.jht.saldo || 0) < 100000) return 'Saldo JHT BPJS Ketenagakerjaan masih kosong (kerja kantoran dulu untuk iuran otomatis 5,7%/bulan).';
    if (S.karier && S.karier.id) return 'Klaim penuh JHT hanya bisa dilakukan saat sudah resign/habis kontrak/PHK.';
    if (g.KK_DISTRIBUTOR && g.KK_DISTRIBUTOR.aktif(S)) return 'Klaim penuh JHT hanya bisa dilakukan saat sudah resign/habis kontrak/PHK.'; /* P215: masih supir distrik */
    var jml = Math.round(R.jht.saldo);
    R.jht.saldo = 0;
    S.bank.saldo += jml;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Klaim Saldo JHT BPJS Ketenagakerjaan', jml: jml });
    catatSejarah(S, '🏛️', 'Mencairkan saldo JHT BPJS Ketenagakerjaan sebesar ' + rp(jml) + '.');
    return { ok: true, teks: '🏛️ Klaim JHT BPJS Ketenagakerjaan cair ' + rp(jml) + ' langsung ke rekening!' };
  }

  /* ---------- 8. Skripsi & Revisi Dosen Killer ---------- */
  function kerjakanSkripsi(S) {
    var R = siapkan(S);
    if (!S.kuliahAktif) return 'Kamu tidak sedang menempuh kuliah S1/S2.';
    if (R.skripsi.kuliahMulai !== S.kuliahAktif.mulaiHari) {
      R.skripsi = { progres: 0, revisi: 0, selesai: false, kuliahMulai: S.kuliahAktif.mulaiHari };
    }
    if (R.skripsi.selesai) return 'Skripsi sudah ACC & Lulus Sidang! Tunggu hari wisuda tiba.';
    if (S.diri.stamina < 18) return 'Stamina kurang untuk ngetik skripsi & bimbingan dosen.';
    S.diri.stamina = batasS(S, S.diri.stamina - 16);
    if (R.skripsi.progres < 100) {
      var bnsSkr = (g.KK_DIRI && g.KK_DIRI.efekKomputer ? g.KK_DIRI.efekKomputer(S).bonusSkripsi : 0) + (g.KK_DIRI && g.KK_DIRI.efekRumah ? g.KK_DIRI.efekRumah(S).bonusSkripsi : 0);
      var naik = Math.min(50, Math.round(25 * (1 + bnsSkr)));
      R.skripsi.progres = Math.min(100, R.skripsi.progres + naik);
      if (Math.random() < Math.max(0.18, 0.45 - bnsSkr * 0.35) && R.skripsi.revisi < 4) {
        R.skripsi.revisi++;
        return { ok: true, menit: 90, teks: '📄 Bimbingan ke Dosen Killer: "BAB ' + R.skripsi.revisi + ' REVISI TOTAL! Referensi kurang!" (Progres ' + R.skripsi.progres + '% · Revisi ke-' + R.skripsi.revisi + ').' };
      }
      return { ok: true, menit: 90, teks: '🎓 Ngerjain Skripsi lancar (+' + naik + '% → ' + R.skripsi.progres + '%' + (bnsSkr > 0 ? ' · dibantu Laptop/Meja Kerja' : '') + ').' };
    }
    R.skripsi.selesai = true;
    S.kuliahAktif.lulusPada = Math.min(S.kuliahAktif.lulusPada || (S.hari + 3), S.hari + 3);
    catatSejarah(S, '🎓', 'Lulus Sidang Skripsi dengan predikat Cumlaude!');
    return { ok: true, menit: 120, teks: '🎉 SELAMAT! Kamu LULUS SIDANG SKRIPSI! Ijazah & wisuda dipercepat (3 hari lagi).' };
  }

  /* ---------- 9. Live Streaming Jualan (TikTok Live / Shopee Live) ---------- */
  function liveStreaming(S, plat) {
    var R = siapkan(S);
    if (S.diri.stamina < 15) return 'Stamina terlalu rendah untuk siaran Live Streaming.';
    if (R.live.hariTerakhir === S.hari) return 'Hari ini sudah Live Streaming (maksimal 1 sesi/hari agar suara & stamina terjaga).';
    var wfLive = (g.KK_DIRI && g.KK_DIRI.efekWifi) ? g.KK_DIRI.efekWifi(S) : { aktif: false, bonusStream: 0, mbps: 0 };
    var diRumahWifi = !!(wfLive.aktif && S.diri && S.diri.posisi === 'kos');
    if (!diRumahWifi) {
      var ck = g.KK_DIRI && g.KK_DIRI.pakaiKuota ? g.KK_DIRI.pakaiKuota(S, 1.2) : true;
      if (ck !== true) return ck;
    }
    var ef = g.KK_DIRI && g.KK_DIRI.efekHp ? g.KK_DIRI.efekHp(S) : { kontenBonus: 0 };
    var ring = g.KK_DIRI && g.KK_DIRI.punya && g.KK_DIRI.punya(S, 'ringlight') ? 1.35 : 1.0;
    var multWifi = diRumahWifi ? (1 + (wfLive.bonusStream || 0.2)) : 1.0;
    var fol = ((S.dunia && S.dunia.sosmed && S.dunia.sosmed.tiktok) || 0) + ((S.dunia && S.dunia.sosmed && S.dunia.sosmed.ig) || 0);
    var penonton = Math.round((22 + Math.sqrt(fol + 5) * 6) * (1 + ef.kontenBonus) * ring * multWifi);
    var komisi = Math.round((18000 + penonton * 240) * (0.65 + Math.random() * 0.7) / 1000) * 1000;
    R.live.hariTerakhir = S.hari;
    R.live.sesi++;
    R.live.totalOmzet += komisi;
    S.bank.saldo += komisi;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Komisi ' + (plat === 'shopee' ? 'Shopee Live' : 'TikTok Live') + ' Affiliate', jml: komisi });
    S.penghasilanBulanIni = (S.penghasilanBulanIni || 0) + komisi;
    S.diri.stamina = batasS(S, S.diri.stamina - 14);
    if (S.dunia && S.dunia.sosmed) S.dunia.sosmed.tiktok = (S.dunia.sosmed.tiktok || 0) + Math.max(1, Math.round(penonton * 0.08));
    return { ok: true, menit: 75, teks: '📹 Live di ' + (plat === 'shopee' ? 'Shopee Live' : 'TikTok Live') + (diRumahWifi ? (' (WiFi ' + wfLive.mbps + ' Mbps HD!)') : '') + ' (' + penonton + ' penonton)! Komisi cair ' + rp(komisi) + '.' };
  }

  /* ---------- 10. Franchise / Waralaba Nyata ---------- */
  function beliFranchise(S, id) {
    var R = siapkan(S);
    var f = FRANCHISE_LIST.filter(function (x) { return x.id === id; })[0];
    if (!f) return 'Franchise tidak dikenal.';
    var jml = (R.franchise[id] || 0);
    if (jml >= 3) return 'Maksimal 3 cabang per merek franchise.';
    var by = g.KK_UANG.bayarPilihan(S, f.modal, 'Investasi ' + f.nama, S._metodeBayar || 'bank');
    if (by !== true) return by;
    R.franchise[id] = jml + 1;
    catatSejarah(S, '🏪', 'Membuka cabang ' + f.nama + ' (modal ' + rp(f.modal) + ').');
    return { ok: true, teks: '🏪 Selamat! Cabang ' + f.nama + ' resmi buka! Bagi hasil otomatis ~' + rp(f.labaBln) + '/bulan.' };
  }

  function tarikKasFranchise(S, id, tujuan) {
    var R = siapkan(S);
    R.franchiseKas = R.franchiseKas || {};
    var f = FRANCHISE_LIST.filter(function (x) { return x.id === id; })[0];
    if (!f) return 'Franchise tidak dikenal.';
    var j = Math.round(R.franchiseKas[id] || 0);
    if (j <= 0) return 'Kas ' + f.nama + ' masih Rp0.';
    R.franchiseKas[id] = 0;
    if (tujuan === 'dompet') {
      S.uang = S.uang || { kecil: 0, besar: 0, dompet: 0 };
      S.uang.dompet = (S.uang.dompet || 0) + j;
      return { ok: true, teks: '💵 Kas ' + f.nama + ' ' + rp(j) + ' diambil ke dompet.' };
    }
    S.bank.saldo += j;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Tarik Kas Franchise: ' + f.nama, jml: j });
    return { ok: true, teks: '🏦 Kas ' + f.nama + ' ' + rp(j) + ' disetor ke rekening bank.' };
  }
  /* ---------- 11. Perjanjian Pra-Nikah (Prenup) ---------- */
  function buatPrenup(S) {
    var R = siapkan(S);
    if (R.prenup) return 'Akta Perjanjian Pra-Nikah (Pisah Harta) sudah sah terdaftar di Notaris!';
    var biaya = 4500000;
    var by = g.KK_UANG.bayarPilihan(S, biaya, 'Notaris & Pengacara: Akta Prenup Pisah Harta', S._metodeBayar || 'bank');
    if (by !== true) return by;
    R.prenup = true;
    catatSejarah(S, '⚖️', 'Menandatangani Akta Perjanjian Pisah Harta (Prenup) di Notaris.');
    return { ok: true, teks: '⚖️ Akta Prenup sah! Seluruh aset & rekeningmu terlindungi penuh (0% pembagian gono-gini jika cerai).' };
  }

  /* ---------- 12. Asuransi Kesehatan Swasta VIP & Jiwa ---------- */
  function toggleAsuransiSwasta(S) {
    var R = siapkan(S);
    if (R.asuransi.aktif) {
      R.asuransi.aktif = false;
      return { ok: true, teks: 'Polis Asuransi Swasta VIP dinonaktifkan.' };
    }
    var by = g.KK_UANG.bayarPilihan(S, R.asuransi.premi, 'Premi Asuransi Kesehatan VIP & Jiwa', S._metodeBayar || 'bank');
    if (by !== true) return by;
    R.asuransi.aktif = true;
    R.asuransi.jatuhTempoBln = KAL.tgl(S.hari).y * 12 + KAL.tgl(S.hari).m;
    return { ok: true, teks: '🛡️ Polis Asuransi Swasta VIP aktif (' + rp(R.asuransi.premi) + '/bln)! Rawat inap RS VIP Gratis 100% + Santunan Jiwa Rp250jt.' };
  }

  /* ---------- 13. Pasar Kripto 24 Jam ---------- */
  function hargaKriptoSejarah(R, m, n) {
    var SJ = g.KK_SEJARAH; if (!SJ || !SJ.pasar) return null;
    var v = SJ.pasar(m.id, n); if (v == null) return null;
    R.kriptoDev = R.kriptoDev || {};
    R.kriptoDev[m.id] = Math.max(-0.25, Math.min(0.25, (R.kriptoDev[m.id] || 0) * 0.75 + (Math.random() - 0.5) * 2 * m.vol * 0.7));
    var h = v * (1 + R.kriptoDev[m.id]);
    return h >= 1e6 ? Math.round(h / 1000) * 1000 : Math.round(h);
  }
  function beliKripto(S, id, rpBayar) {
    var R = siapkan(S), c = R.kripto[id];
    var m = KRIPTO_LIST.filter(function (x) { return x.id === id; })[0];
    if (!c || !m) return 'Aset kripto tidak dikenal.';
    var mlK = g.KK_SEJARAH && g.KK_SEJARAH.mulaiPasar ? g.KK_SEJARAH.mulaiPasar(id) : null;
    if (mlK != null && S.hari < mlK) return m.nama + ' belum diluncurkan (mainnet baru April 2020).';
    rpBayar = Math.max(100000, Math.round(+rpBayar || 500000));
    var by = g.KK_UANG.bayarPilihan(S, rpBayar, 'Beli Kripto ' + m.nama, S._metodeBayar || 'bank');
    if (by !== true) return by;
    var koin = rpBayar / c.harga;
    c.punya = (c.punya || 0) + koin;
    c.modal = (c.modal || 0) + rpBayar;
    return { ok: true, teks: '🪙 Beli ' + koin.toFixed(id === 'btc' ? 5 : 3) + ' ' + id.toUpperCase() + ' senilai ' + rp(rpBayar) + '!' };
  }
  function jualKripto(S, id) {
    var R = siapkan(S), c = R.kripto[id];
    if (!c || (c.punya || 0) <= 0) return 'Belum memiliki koin ' + id.toUpperCase() + '.';
    var nilai = Math.round(c.punya * c.harga);
    var untung = nilai - Math.round(c.modal || 0);
    c.punya = 0; c.modal = 0;
    S.bank.saldo += nilai;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Jual Kripto ' + id.toUpperCase(), jml: nilai });
    return { ok: true, teks: '💵 Jual seluruh ' + id.toUpperCase() + ' cair ' + rp(nilai) + ' (' + (untung >= 0 ? 'Cuan +' : 'Rugi ') + rp(untung) + ')!' };
  }

  /* ---------- 14. Paspor, Road Trip Kuching, Wisata LN, Umrah & Haji ---------- */
  function buatPaspor(S) {
    var R = siapkan(S);
    if (g.KK_VISA && g.KK_VISA.isWargaAsing && g.KK_VISA.isWargaAsing(S)) return 'Statusmu bukan WNI lagi — tidak bisa membuat E-Paspor RI. Urus paspor negara barumu.';
    if (R.paspor.punya) return 'Kamu sudah memiliki E-Paspor RI aktif!';
    var by = g.KK_UANG.bayarPilihan(S, 650000, 'Imigrasi: Pembuatan E-Paspor RI (10 Tahun)', S._metodeBayar || 'bank');
    if (by !== true) return by;
    R.paspor.punya = true;
    catatSejarah(S, '🛂', 'Resmi memiliki E-Paspor Republik Indonesia (berlaku 10 tahun).');
    return { ok: true, menit: 90, teks: '🛂 E-Paspor RI selesai dibuat (Rp650.000)! Sekarang bisa Road Trip ke Kuching Malaysia, wisata luar negeri, & Umrah.' };
  }
  function tripLuarNegeri(S, id) {
    var R = siapkan(S);
    var t = LUAR_NEGERI_LIST.filter(function (x) { return x.id === id; })[0];
    if (!t) return 'Paket perjalanan tidak ditemukan.';
    if (t.perluPaspor && !R.paspor.punya) return 'Wajib buat E-Paspor RI (Rp650.000) dulu sebelum keluar negeri!';
    if (t.daftarHaji && R.paspor.hajiPorsi) return 'Kamu sudah terdaftar antrean Haji Reguler (No. Porsi: ' + R.paspor.hajiPorsi + ').';
    var by = g.KK_UANG.bayarPilihan(S, t.biaya, t.nama, S._metodeBayar || 'bank');
    if (by !== true) return by;
    if (t.daftarHaji) {
      R.paspor.hajiPorsi = '1400' + (100000 + Math.floor(Math.random() * 899999));
      catatSejarah(S, '🕌', 'Mendaftar Porsi Haji Reguler Kemenag (No. Porsi ' + R.paspor.hajiPorsi + ').');
      return { ok: true, menit: 60, teks: '🕌 Alhamdulillah! Resmi mendapat Nomor Porsi Haji Reguler: ' + R.paspor.hajiPorsi + '.' };
    }
    S.diri.stamina = batasS(S, (S.diri.stamina || 50) + t.stamina);
    S.diri.kesehatan = batas((S.diri.kesehatan || 100) + t.sehat);
    if (t.rohani) { S.diri.rasaBersalah = 0; R.paspor.umrahCount = (R.paspor.umrahCount || 0) + 1; }
    if (S.dunia && S.dunia.sosmed) S.dunia.sosmed.ig = (S.dunia.sosmed.ig || 0) + t.sosmed;
    R.paspor.tripList.unshift({ hari: S.hari, nama: t.nama });
    catatSejarah(S, t.rohani ? '🕋' : '✈️', 'Berangkat ' + t.nama + '.');
    return { ok: true, menit: Math.min(240, (t.hari || 1) * 45), teks: t.nama + ' selesai dengan kenangan luar biasa! (+' + t.sosmed + ' followers IG).' };
  }

  /* ---------- 15. Event Budaya Nusantara ---------- */
  function infoEventBudaya(S) {
    var t = KAL.tgl(S.hari || 0);
    if (t.m === 8 && t.d === 17) return { id: '17agustus', nama: '🇮🇩 HUT RI 17 Agustus (Lomba Kampung)', bonusOjol: 1.35 };
    if (t.m === 2 && t.d >= 10 && t.d <= 22) {
      var diSkw = (S.kota === 'singkawang') || (S.ojek && S.ojek.lokasi && S.ojek.lokasi.kabId === 'singkawang');
      return { id: 'capgomeh', nama: diSkw ? '🏮 Festival Tatung Cap Go Meh Singkawang (+250% Order!)' : '🏮 Perayaan Cap Go Meh Nusantara', bonusOjol: diSkw ? 2.5 : 1.3 };
    }
    var rmd = KAL.apakahRamadan ? KAL.apakahRamadan(S.hari) : 0;
    if (rmd === 29 || rmd === 30) return { id: 'takbiran', nama: '🥁 Malam Takbiran Nusantara', bonusOjol: 1.8 };
    return null;
  }
  function faktorEventBudaya(S) {
    var ev = infoEventBudaya(S);
    return (ev ? ev.bonusOjol : 1.0) * faktorEventKota(S);
  }
  function lomba17Agustus(S) {
    var R = siapkan(S), t = KAL.tgl(S.hari || 0);
    if (R.lomba17Tahun === t.y) return 'Kamu sudah ikut Lomba 17-an tahun ini!';
    R.lomba17Tahun = t.y;
    var menang = Math.random() < 0.6;
    var hadiah = menang ? (250000 + Math.floor(Math.random() * 5) * 150000) : 50000;
    S.uang.dompet = (S.uang.dompet || 0) + hadiah;
    S.diri.stamina = batasS(S, S.diri.stamina - 15);
    catatSejarah(S, '🇮🇩', menang ? 'Juara Panjat Pinang 17 Agustus (hadiah ' + rp(hadiah) + ')!' : 'Ikut meramaikan Lomba 17 Agustus RT.');
    return { ok: true, menit: 90, teks: menang ? '🏆 JUARA 1 Panjat Pinang & Balap Karung 17 Agustus! Dapat hadiah ' + rp(hadiah) + '!' : '🇮🇩 Seru ikut lomba 17-an kampung! Dapat doorprize ' + rp(hadiah) + '.' };
  }

  /* ---------- 16. Listrik 3-Daya PLN & MCB Jeglek ---------- */
  function infoDayaPln(S) {
    var R = siapkan(S);
    var cur = DAYA_PLN.filter(function (x) { return x.va === R.pln.daya; })[0] || DAYA_PLN[1];
    var alatAktif = 1 + (g.KK_DIRI && g.KK_DIRI.adaAc && g.KK_DIRI.adaAc(S) ? 2 : 0) +
      (S.rumah && S.rumah.barang && S.rumah.barang.kulkas2 ? 2 : (S.rumah && S.rumah.barang && S.rumah.barang.kulkas ? 1 : 0)) +
      (S.rumah && S.rumah.barang && (S.rumah.barang.tv55 || S.rumah.barang.ps5) ? 1 : 0);
    var rawan = alatAktif > cur.maksAlat;
    return { cur: cur, alatAktif: alatAktif, rawan: rawan };
  }
  function tambahDayaPln(S, va) {
    var R = siapkan(S);
    va = +va;
    var target = DAYA_PLN.filter(function (x) { return x.va === va; })[0];
    if (!target) return 'Daya PLN tidak valid.';
    if (va <= R.pln.daya) return 'Daya listrik rumahmu sudah ' + R.pln.daya + ' VA.';
    var by = g.KK_UANG.bayarPilihan(S, target.biayaNaik, 'PLN Mobile: Tambah Daya ke ' + target.nama, S._metodeBayar || 'bank');
    if (by !== true) return by;
    R.pln.daya = va;
    return { ok: true, teks: '⚡ Tambah daya PLN ke ' + target.nama + ' selesai (' + rp(target.biayaNaik) + ')! Bebas MCB jeglek.' };
  }

  /* ---------- 17. PDAM Mati, Toren Air, Sumur Bor & Pemakaian Air (P471) ---------- */
  /* Harga dasar = perkiraan harga pasar 2020 (toren plastik/PE + dudukan + pipa + pompa dorong); ikut naik per tahun lewat KK_HARGA */
  var TOREN_LIST = [
    { l: 300, nama: 'Toren 300 L', harga: 520000, ket: 'Tong kecil di atap. Cukup ±1 hari untuk 3 orang.' },
    { l: 550, nama: 'Toren 550 L', harga: 1050000, ket: 'Ukuran rumah tipe 36. Cukup ±2 hari untuk 3 orang.' },
    { l: 1100, nama: 'Toren 1.100 L', harga: 2100000, ket: 'Standar rumah keluarga. Cukup ±3–4 hari.' },
    { l: 2100, nama: 'Toren 2.100 L', harga: 4200000, ket: 'Rumah besar atau kos. Cukup ±1 minggu.' },
    { l: 5000, nama: 'Toren 5.000 L', harga: 11500000, ket: 'Tangki besar, butuh menara beton. Cukup ±2 minggu.' },
    { l: 10000, nama: 'Toren 10.000 L', harga: 25000000, ket: 'Tangki terbesar, untuk usaha atau rumah mewah. Cukup ±1 bulan.' }
  ];
  var SUMUR_BOR = { nama: 'Sumur Bor + Pompa Jet', harga: 7500000, ket: 'Bor ±40 m + pompa listrik. Air tidak pernah habis walau PDAM mati.' };
  var AIR_TANGKI = [
    { l: 1000, nama: 'Air tangki 1.000 L', harga: 60000 },
    { l: 5000, nama: 'Air tangki 5.000 L', harga: 200000 }
  ];
  function hargaAir(S, h) { return g.KK_HARGA ? g.KK_HARGA(S, h) : h; }
  function jmlPenghuni(S) { return Math.max(1, Math.min(8, 1 + ((S && S.keluarga) ? S.keluarga.length : 0))); }
  function pakaiAirHari(S) { return jmlPenghuni(S) * 100; }
  function infoAir(S) {
    var R = siapkan(S), P = R.pdam, kap = P.torenL || 150, pakai = pakaiAirHari(S);
    return { kap: kap, isi: Math.min(kap, P.isi), sumur: !!P.sumur, mati: !!P.mati, torenL: P.torenL || 0, pakaiHari: pakai, hariSisa: Math.floor(Math.min(kap, P.isi) / pakai * 10) / 10 };
  }
  function kosAir(S) { return !!(S && S.rumah && (S.rumah.jenis || 'kos') === 'kos'); }
  /* Dipakai mandi/WC: kembalikan true bila air ada. Kos: air disediakan pemilik kos. */
  function pakaiAir(S, liter) {
    var R = siapkan(S), P = R.pdam;
    if (kosAir(S) || !P.mati || P.sumur) return true;
    /* P485: pemakaian harian sudah dipotong di pergantian hari; di sini cukup cek stok agar tidak terpotong dua kali */
    return P.isi >= Math.min(liter, 20);
  }
  function pasangTorenSumur(S, liter) {
    var R = siapkan(S), t = TOREN_LIST.filter(function (x) { return x.l === +liter; })[0];
    if (!t) return 'Ukuran toren tidak dikenal.';
    if (kosAir(S)) return 'Rumah kos: air disediakan pemilik kos. Pasang toren di kontrakan atau rumah sendiri.';
    if ((R.pdam.torenL || 0) >= t.l) return 'Torenmu sudah ' + R.pdam.torenL + ' L (sama atau lebih besar).';
    var h = hargaAir(S, t.harga), lama = R.pdam.torenL || 0;
    /* upgrade: toren lama dijual ±30% dari harga barunya */
    var ret = 0;
    if (lama) { var tl = TOREN_LIST.filter(function (x) { return x.l === lama; })[0]; ret = tl ? Math.round(hargaAir(S, tl.harga) * 0.3 / 1000) * 1000 : 0; }
    var by = g.KK_UANG.bayarPilihan(S, h - ret, 'Pasang ' + t.nama + (ret ? ' (tukar tambah)' : ''), S._metodeBayar || 'bank');
    if (by !== true) return by;
    R.pdam.torenL = t.l; R.pdam.punyaToren = true; R.pdam.isi = t.l; R.pdam.mati = false;
    return { ok: true, teks: '💧 ' + t.nama + ' terpasang (' + rp(h - ret) + (ret ? ', tukar tambah toren lama ' + rp(ret) : '') + '). Terisi penuh.' };
  }
  function pasangSumurBor(S) {
    var R = siapkan(S);
    if (kosAir(S)) return 'Rumah kos: tidak bisa bor sumur. Pindah ke kontrakan atau rumah sendiri.';
    if (R.pdam.sumur) return 'Sumur bor sudah terpasang.';
    var h = hargaAir(S, SUMUR_BOR.harga);
    var by = g.KK_UANG.bayarPilihan(S, h, 'Bor sumur + pompa jet', S._metodeBayar || 'bank');
    if (by !== true) return by;
    R.pdam.sumur = true; R.pdam.mati = false;
    return { ok: true, teks: '⛏️ Sumur bor selesai (' + rp(h) + '). Air tetap ada walau PDAM mati.' };
  }
  function beliAirTangki(S, liter) {
    var R = siapkan(S), t = AIR_TANGKI.filter(function (x) { return x.l === +liter; })[0] || AIR_TANGKI[0];
    var kap = R.pdam.torenL || 150;
    if (R.pdam.isi >= kap) return 'Toren/bak sudah penuh.';
    var h = hargaAir(S, t.harga);
    var by = g.KK_UANG.bayarPilihan(S, h, 'Beli ' + t.nama, S._metodeBayar || 'dompet');
    if (by !== true) return by;
    R.pdam.isi = Math.min(kap, R.pdam.isi + t.l);
    return { ok: true, teks: '🚛 ' + t.nama + ' (' + rp(h) + ') mengisi ' + (R.pdam.torenL ? 'toren' : 'bak') + ' rumah. Isi sekarang ' + Math.round(R.pdam.isi) + ' / ' + kap + ' L.' };
  }

  /* ---------- Lingkungan RT: iuran bulanan & kerja bakti (P477) ---------- */
  function bukanKos(S) { return !!(S && S.rumah && (S.rumah.jenis || 'kos') !== 'kos'); }
  function iuranRt(S) { return g.KK_HARGA ? g.KK_HARGA(S, 50000) : 50000; }
  function infoLingkungan(S) { var R = siapkan(S), L = R.lingkungan; return { akrab: Math.round(L.akrab), absen: L.absen, kb: L.kb && !L.kb.selesai ? L.kb : null, iuran: iuranRt(S), tunggak: L.iuranTunggak || 0, hadir: L.hadir || 0, aktif: bukanKos(S) }; }
  function ubahAkrab(L, n) { L.akrab = Math.max(0, Math.min(100, L.akrab + n)); }
  function ikutKerjaBakti(S) {
    var R = siapkan(S), L = R.lingkungan;
    if (!bukanKos(S)) return 'Kerja bakti hanya untuk warga kontrakan atau rumah sendiri.';
    if (!L.kb || L.kb.selesai || L.kb.hari !== (S.hari || 0)) return 'Tidak ada kerja bakti hari ini.';
    if ((S.menit || 0) % 1440 >= 11 * 60) return 'Kerja bakti sudah selesai (dimulai pukul 07.00).';
    if (isolasiCovid(S)) return 'Kamu sedang isolasi mandiri, tidak boleh ikut kerja bakti.';
    if (sedangDiKampung(S)) return 'Kamu sedang di kampung halaman.';
    L.kb.selesai = true; L.absen = 0; L.hadir = (L.hadir || 0) + 1; ubahAkrab(L, 6);
    if (S.diri) { S.diri.stamina = Math.max(0, (S.diri.stamina || 0) - 15); S.diri.kenyang = Math.min(100, (S.diri.kenyang || 0) + 8); }
    return { ok: true, menit: 120, teks: '🧹 Kerja bakti membersihkan selokan dan jalan gang bersama warga. Dapat teh dan gorengan. Hubungan tetangga naik.' };
  }
  function bayarPenggantiKb(S) {
    var R = siapkan(S), L = R.lingkungan;
    if (!bukanKos(S)) return 'Kerja bakti hanya untuk warga kontrakan atau rumah sendiri.';
    if (!L.kb || L.kb.selesai) return 'Tidak ada kerja bakti yang perlu diganti.';
    var h = g.KK_HARGA ? g.KK_HARGA(S, 30000) : 30000;
    var by = g.KK_UANG.bayarPilihan(S, h, 'Uang pengganti kerja bakti RT', S._metodeBayar || 'dompet');
    if (by !== true) return by;
    L.kb.selesai = true; L.absen = Math.max(0, L.absen - 1);
    return { ok: true, teks: '🙏 Uang pengganti kerja bakti ' + rp(h) + ' dititipkan ke Pak RT. Tidak dianggap absen.' };
  }
  function tickLingkungan(S, nBaru, kabar, tB) {
    var R = siapkan(S), L = R.lingkungan;
    if (!bukanKos(S)) return;
    /* kerja bakti kemarin yang diabaikan */
    if (L.kb && !L.kb.selesai && nBaru > L.kb.hari && (L.kb.izin || isolasiCovid(S) || sedangDiKampung(S))) L.kb = null; /* P485: berhalangan sah, tidak dihitung absen */
    if (L.kb && !L.kb.selesai && nBaru > L.kb.hari) {
      L.absen++; ubahAkrab(L, -4);
      kabar.push('🧹 Kamu tidak ikut kerja bakti kemarin. Warga mulai membicarakan.' + (L.absen >= 3 ? ' Pak RT menegur karena sudah ' + L.absen + ' kali absen.' : ''));
      if (L.absen >= 3) ubahAkrab(L, -4);
      L.kb = null;
    }
    /* kerja bakti: Minggu minggu kedua tiap bulan; saat pandemi ketat ditiadakan */
    var ketat = fasePandemi(S, nBaru).tutup;
    if (tB.dow === 0 && tB.d >= 8 && tB.d <= 14 && !ketat && !sedangDiKampung(S)) {
      L.kb = { hari: nBaru, selesai: false };
      kabar.push('📣 Kerja bakti RT hari ini pukul 07.00 (bersih-bersih selokan). Ikut, atau titip uang pengganti di menu Layanan Warga > Renov & Daya.');
    }
    /* iuran RT bulanan (keamanan, sampah, kas) tiap tanggal 5 */
    if (tB.d === 5 && L.iuranBln !== tB.y * 12 + tB.m) {
      L.iuranBln = tB.y * 12 + tB.m;
      var iu = iuranRt(S) + (L.iuranTunggak || 0);
      if (S.bank.saldo >= iu) { S.bank.saldo -= iu; S.bank.mutasi.unshift({ n: nBaru, ket: 'Iuran RT (keamanan & sampah)', jml: -iu }); L.iuranTunggak = 0; kabar.push('🏘️ Iuran RT bulan ini ' + rp(iu) + ' dibayar dari rekening.'); }
      else if ((S.uang.dompet || 0) >= iu) { S.uang.dompet -= iu; L.iuranTunggak = 0; kabar.push('🏘️ Iuran RT bulan ini ' + rp(iu) + ' dibayar dari dompet.'); }
      else { L.iuranTunggak = iu; ubahAkrab(L, -3); kabar.push('⚠️ Iuran RT ' + rp(iu) + ' belum terbayar (saldo kurang). Petugas RT menagih.'); }
    }
  }

  /* ---------- Perawatan elektronik: AC cuci berkala, kerusakan acak, servis (P477) ---------- */
  var ELEKTRONIK = [
    { id: 'ac', nama: 'AC', rusakHari: 0.00028, biaya: [350000, 1500000] },
    { id: 'kulkas', nama: 'Kulkas', rusakHari: 0.00015, biaya: [400000, 1200000] },
    { id: 'kulkas2', nama: 'Kulkas 2 Pintu', rusakHari: 0.00015, biaya: [500000, 1500000] },
    { id: 'mesincuci', nama: 'Mesin Cuci', rusakHari: 0.0003, biaya: [250000, 700000] },
    { id: 'tv', nama: 'TV', rusakHari: 0.0002, biaya: [500000, 1500000] },
    { id: 'tv55', nama: 'TV 55 inci', rusakHari: 0.0002, biaya: [800000, 2000000] },
    { id: 'dispenser', nama: 'Dispenser', rusakHari: 0.0004, biaya: [120000, 400000] }
  ];
  function infoElek(S) {
    var R = siapkan(S), E = R.elek, n = S.hari || 0, brg = (S.rumah && S.rumah.barang) || {};
    var hariCuci = E.acCuci < 0 ? 0 : n - E.acCuci;
    return {
      ac: !!brg.ac, hariCuci: hariCuci, acKotor: !!brg.ac && E.acCuci >= 0 && hariCuci > 180,
      daftar: ELEKTRONIK.filter(function (e) { return !!brg[e.id]; }).map(function (e) { return { id: e.id, nama: e.nama, rusak: E.rusak[e.id] || null }; })
    };
  }
  function servisAc(S) {
    var R = siapkan(S), brg = (S.rumah && S.rumah.barang) || {};
    if (!brg.ac) return 'Kamu belum punya AC.';
    var h = g.KK_HARGA ? g.KK_HARGA(S, 80000) : 80000;
    var by = g.KK_UANG.bayarPilihan(S, h, 'Cuci AC (servis berkala)', S._metodeBayar || 'dompet');
    if (by !== true) return by;
    R.elek.acCuci = S.hari || 0;
    return { ok: true, menit: 60, teks: '❄️ AC dicuci teknisi (' + rp(h) + '). Dingin lagi dan lebih hemat listrik. Ulangi tiap 6 bulan.' };
  }
  function perbaikiElek(S, id) {
    var R = siapkan(S), r = R.elek.rusak[id];
    if (!r) return 'Perabot ini tidak rusak.';
    var by = g.KK_UANG.bayarPilihan(S, r.biaya, 'Servis ' + r.nama, S._metodeBayar || 'bank');
    if (by !== true) return by;
    delete R.elek.rusak[id];
    if (id === 'ac') R.elek.acCuci = S.hari || 0;
    return { ok: true, menit: 90, teks: '🔧 ' + r.nama + ' diperbaiki teknisi (' + rp(r.biaya) + '). Berfungsi normal lagi.' };
  }
  function tickElek(S, nBaru, kabar) {
    if (!S.rumah || !S.rumah.barang) return;
    var R = siapkan(S), E = R.elek, brg = S.rumah.barang;
    ELEKTRONIK.forEach(function (e) {
      if (!brg[e.id]) { delete E.umur[e.id]; delete E.rusak[e.id]; return; }
      if (E.umur[e.id] == null) E.umur[e.id] = nBaru;
      if (e.id === 'ac' && E.acCuci < 0) E.acCuci = nBaru;
      if (E.rusak[e.id]) return;
      var umurHr = nBaru - E.umur[e.id], f = 1 + Math.min(2, umurHr / 1500);
      if (e.id === 'ac' && nBaru - E.acCuci > 180) f *= 2.5;
      if (Math.random() < e.rusakHari * f) {
        var b = e.biaya[0] + Math.random() * (e.biaya[1] - e.biaya[0]), biaya = Math.round((g.KK_HARGA ? g.KK_HARGA(S, b) : b) / 5000) * 5000;
        E.rusak[e.id] = { nama: e.nama, biaya: biaya, sejak: nBaru };
        kabar.push('🔧 ' + e.nama + ' di rumahmu rusak. Servis sekitar ' + rp(biaya) + ' di menu Layanan Warga > Renov & Daya.');
      }
    });
    if (E.acCuci >= 0 && brg.ac && nBaru - E.acCuci === 181) kabar.push('❄️ AC sudah 6 bulan belum dicuci. Dingin berkurang dan lebih sering rusak. Cuci AC di menu Renov & Daya.');
  }

  /* ---------- Pandemi COVID-19 (P475): garis waktu nyata Indonesia 2020–2022 ---------- */
  /* ojek/usaha = pengali permintaan; risiko = peluang tertular relatif; masker = wajib di luar; tutup = PSBB/PPKM ketat */
  var FASE_PANDEMI = [
    { d: [2020, 1, 1], id: 'normal', nama: 'Belum ada kasus di Indonesia', risiko: 0, ojek: 1, usaha: 1, masker: false },
    { d: [2020, 3, 2], id: 'awal', nama: 'Kasus pertama diumumkan, masker langka', risiko: 0.15, ojek: 0.85, usaha: 0.8, masker: false },
    { d: [2020, 4, 10], id: 'psbb1', nama: 'PSBB ketat', risiko: 0.3, ojek: 0.45, usaha: 0.35, masker: true, tutup: true },
    { d: [2020, 6, 5], id: 'transisi', nama: 'PSBB transisi, normal baru', risiko: 0.3, ojek: 0.8, usaha: 0.7, masker: true },
    { d: [2020, 9, 14], id: 'psbb2', nama: 'PSBB ketat jilid 2', risiko: 0.5, ojek: 0.6, usaha: 0.5, masker: true, tutup: true },
    { d: [2020, 10, 12], id: 'transisi2', nama: 'PSBB transisi', risiko: 0.4, ojek: 0.85, usaha: 0.8, masker: true },
    { d: [2021, 1, 11], id: 'ppkm1', nama: 'PPKM Jawa-Bali, vaksinasi dimulai', risiko: 0.65, ojek: 0.7, usaha: 0.6, masker: true },
    { d: [2021, 2, 9], id: 'mikro', nama: 'PPKM Mikro', risiko: 0.4, ojek: 0.88, usaha: 0.85, masker: true },
    { d: [2021, 6, 15], id: 'delta', nama: 'Gelombang Delta melonjak', risiko: 0.9, ojek: 0.6, usaha: 0.5, masker: true },
    { d: [2021, 7, 3], id: 'darurat', nama: 'PPKM Darurat / Level 4', risiko: 1, ojek: 0.4, usaha: 0.3, masker: true, tutup: true },
    { d: [2021, 8, 24], id: 'level3', nama: 'PPKM Level 3', risiko: 0.5, ojek: 0.7, usaha: 0.65, masker: true },
    { d: [2021, 10, 1], id: 'level2', nama: 'PPKM Level 2', risiko: 0.3, ojek: 0.9, usaha: 0.85, masker: true },
    { d: [2021, 12, 25], id: 'omi0', nama: 'Omicron terdeteksi, Nataru dijaga ketat', risiko: 0.4, ojek: 0.9, usaha: 0.9, masker: true },
    { d: [2022, 1, 20], id: 'omicron', nama: 'Gelombang Omicron', risiko: 0.8, ojek: 0.75, usaha: 0.7, masker: true },
    { d: [2022, 3, 10], id: 'melandai', nama: 'Kasus melandai, aturan melonggar', risiko: 0.3, ojek: 0.95, usaha: 0.95, masker: true },
    { d: [2022, 5, 17], id: 'longgar', nama: 'Masker di luar ruangan boleh dilepas', risiko: 0.15, ojek: 1, usaha: 1, masker: false },
    { d: [2022, 12, 30], id: 'selesai', nama: 'PPKM dicabut', risiko: 0.05, ojek: 1, usaha: 1, masker: false }
  ];
  function fasePandemi(S, hari) {
    var n = hari == null ? (S.hari || 0) : hari, f = FASE_PANDEMI[0];
    for (var i = 0; i < FASE_PANDEMI.length; i++) { var d = FASE_PANDEMI[i].d; if (KAL.dn(d[0], d[1], d[2]) <= n) f = FASE_PANDEMI[i]; }
    return f;
  }
  function faktorPandemi(S, jenis) { var f = fasePandemi(S); return jenis === 'ojek' ? f.ojek : jenis === 'usaha' ? f.usaha : 1; }
  function isolasiCovid(S) { var R = siapkan(S); return R.pandemi.isolSampai >= (S.hari || 0); }
  /* Harga masker medis 1 box (50 pcs): sebelum Maret 2020 Rp55rb; langka Mar–Jun 2020 sampai ×6 */
  function hargaMasker(S) {
    var n = S.hari || 0, f = 1;
    if (n >= KAL.dn(2020, 3, 2) && n < KAL.dn(2020, 7, 1)) f = 6; else if (n >= KAL.dn(2020, 7, 1) && n < KAL.dn(2020, 9, 1)) f = 1.5;
    return Math.round((g.KK_HARGA ? g.KK_HARGA(S, 55000) : 55000) * f / 1000) * 1000;
  }
  function beliMasker(S) {
    var R = siapkan(S), h = hargaMasker(S);
    var by = g.KK_UANG.bayarPilihan(S, h, 'Masker medis 1 box (50 pcs)', S._metodeBayar || 'dompet');
    if (by !== true) return by;
    R.pandemi.masker += 50;
    return { ok: true, teks: '😷 Masker medis 1 box (' + rp(h) + '). Stok sekarang ' + R.pandemi.masker + ' pcs.' };
  }
  /* Vaksin: nakes Jan 2021, publik 18+ mulai 14 Juli 2021, dosis 2 setelah 28 hari, booster mulai 12 Jan 2022 (≥3 bulan setelah dosis 2) */
  function infoVaksin(S) {
    var R = siapkan(S), n = S.hari || 0, v = R.pandemi.vaksin, usia = S.usiaPemain != null ? S.usiaPemain : 25;
    var mulai = KAL.dn(2021, 7, 14), r = { dosis: v.length, bisa: false, alasan: '', nama: '' };
    if (v.length >= 3) { r.alasan = 'Vaksin lengkap termasuk booster'; return r; }
    if (n < mulai) { r.alasan = 'Vaksin untuk masyarakat umum belum tersedia (mulai Juli 2021)'; return r; }
    if (usia < 18) { r.alasan = 'Vaksin dewasa mulai usia 18 tahun'; return r; }
    if (v.length === 0) { r.bisa = true; r.nama = 'Vaksin dosis 1'; return r; }
    if (v.length === 1) { if (n - v[0] >= 28) { r.bisa = true; r.nama = 'Vaksin dosis 2'; } else r.alasan = 'Dosis 2 setelah ' + (28 - (n - v[0])) + ' hari lagi'; return r; }
    if (n < KAL.dn(2022, 1, 12)) { r.alasan = 'Booster tersedia mulai 12 Januari 2022'; return r; }
    if (n - v[1] >= 90) { r.bisa = true; r.nama = 'Vaksin booster'; } else r.alasan = 'Booster setelah ' + (90 - (n - v[1])) + ' hari lagi';
    return r;
  }
  function vaksinCovid(S) {
    var R = siapkan(S), iv = infoVaksin(S);
    if (!iv.bisa) return iv.alasan || 'Belum bisa vaksin.';
    if (isolasiCovid(S)) return 'Sedang isolasi. Vaksin ditunda sampai sembuh.';
    R.pandemi.vaksin.push(S.hari || 0);
    var demam = Math.random() < 0.3;
    if (demam && S.diri) { S.diri.kesehatan = Math.max(0, (S.diri.kesehatan == null ? 100 : S.diri.kesehatan) - 5); S.diri.stamina = Math.max(0, (S.diri.stamina || 0) - 10); }
    return { ok: true, menit: 90, teks: '💉 ' + iv.nama + ' di sentra vaksin (gratis, antre ±90 menit). Sertifikat tersimpan.' + (demam ? ' Badan agak demam dan pegal hari ini.' : '') };
  }
  function proteksiCovid(S) { var n = siapkan(S).pandemi.vaksin.length; return n >= 3 ? 0.2 : n === 2 ? 0.35 : n === 1 ? 0.6 : 1; }
  function tickPandemi(S, nBaru, kabar) {
    var R = siapkan(S), P = R.pandemi, f = fasePandemi(S, nBaru);
    if (P.fase !== f.id) {
      P.fase = f.id;
      if (f.id !== 'normal') kabar.push('🦠 ' + f.nama + (f.tutup ? '. Mal, kafe makan di tempat dan banyak usaha dibatasi.' : '') + (f.masker && f.id !== 'psbb1' ? '' : ''));
    }
    if (f.risiko <= 0) return;
    if (P.isolSampai === nBaru - 1) kabar.push('✅ Isolasi mandiri selesai, kamu dinyatakan sembuh dan boleh beraktivitas lagi.');
    if (P.isolSampai >= nBaru) return;
    var pakaiMasker = false;
    if (f.masker) {
      if (P.masker > 0) { P.masker--; pakaiMasker = true; }
      else if (Math.random() < 0.1) {
        var den = g.KK_HARGA ? g.KK_HARGA(S, 100000) : 100000;
        var bd = g.KK_UANG.bayarPilihan(S, den, 'Denda tidak memakai masker', 'dompet');
        if (bd !== true) bd = g.KK_UANG.bayarPilihan(S, den, 'Denda tidak memakai masker', 'bank');
        kabar.push(bd === true ? '👮 Razia protokol kesehatan: kamu tanpa masker, denda ' + rp(den) + '.' : '👮 Petugas menegur karena tanpa masker. Beli masker di menu Kesehatan.');
      }
    }
    var peluang = 0.012 * f.risiko * proteksiCovid(S) * (pakaiMasker ? 0.55 : 1) * (f.tutup ? 0.7 : 1);
    if (Math.random() < peluang) {
      var berat = Math.random() < (R.pandemi.vaksin.length ? 0.01 : 0.08);
      P.isolSampai = nBaru + (berat ? 14 : 10); P.pernahKena++;
      if (S.diri) {
        S.diri.sakit = { id: 'covid', nama: berat ? 'COVID-19 (gejala berat)' : 'COVID-19 (isolasi mandiri)', berat: berat, sampai: P.isolSampai };
        S.diri.kesehatan = Math.max(5, (S.diri.kesehatan == null ? 100 : S.diri.kesehatan) - (berat ? 40 : 15));
        S.diri.stamina = Math.max(0, (S.diri.stamina || 0) - 30);
      }
      kabar.push('🦠 Kamu positif COVID-19' + (berat ? ' dengan gejala berat' : '') + '. Isolasi mandiri sampai ' + (function () { var t = KAL.tgl(P.isolSampai); return t.d + '/' + t.m; })() + ': tidak bisa narik ojol.');
    }
    /* bantuan sosial sungguhan: sekali per periode bila saldo total kecil */
    var tot = ((S.uang && S.uang.dompet) || 0) + ((S.bank && S.bank.saldo) || 0);
    [['b20', [2020, 4, 20], 600000, 'Bansos tunai Kemensos'], ['b20b', [2020, 9, 7], 600000, 'Bantuan Subsidi Upah'], ['b21', [2021, 7, 12], 300000, 'Bantuan sosial PPKM Darurat']].forEach(function (bn) {
      var dB = KAL.dn(bn[1][0], bn[1][1], bn[1][2]);
      if (!P.bansos[bn[0]] && nBaru >= dB && nBaru <= dB + 20) {
        P.bansos[bn[0]] = 1;
        if (tot < 5000000) { S.bank.saldo += bn[2]; S.bank.mutasi.unshift({ n: nBaru, ket: bn[3], jml: bn[2] }); kabar.push('🎁 ' + bn[3] + ' ' + rp(bn[2]) + ' masuk ke rekeningmu.'); }
      }
    });
  }

  /* ---------- Hama rumah, nyamuk & DBD (P475) ---------- */
  var OBAT_HAMA = [
    { id: 'nyamuk', nama: 'Obat nyamuk elektrik (isi ulang)', harga: 18000, ket: 'Menekan nyamuk ±20 hari', hari: 20 },
    { id: 'fogging', nama: 'Jasa fogging & abate', harga: 350000, ket: 'Nyamuk turun drastis, aman ±30 hari', hari: 30 },
    { id: 'tikus', nama: 'Perangkap & racun tikus', harga: 30000, ket: 'Mengurangi tikus, berlaku ±30 hari', hari: 30 },
    { id: 'rayap', nama: 'Jasa anti rayap (injeksi tanah)', harga: 2500000, ket: 'Perlindungan kusen dan lemari ±2 tahun', hari: 730 }
  ];
  function infoHama(S) { var R = siapkan(S), H = R.hama, n = S.hari || 0, k = (S.rumah && (S.rumah.jenis || 'kos') === 'kos'); return { nyamuk: Math.round(H.nyamuk), tikus: Math.round(H.tikus), obat: H.obatSampai >= n, pest: H.pestSampai >= n, jebakan: H.jebakan >= n, rayap: H.rayapSampai >= n, kos: k }; }
  function pakaiObatHama(S, id) {
    var R = siapkan(S), H = R.hama, o = OBAT_HAMA.filter(function (x) { return x.id === id; })[0], n = S.hari || 0;
    if (!o) return 'Produk tidak dikenal.';
    var k = infoHama(S);
    if ((id === 'tikus' || id === 'rayap') && k.kos) return 'Kamar kos: hama bangunan jadi urusan pemilik kos.';
    var h = g.KK_HARGA ? g.KK_HARGA(S, o.harga) : o.harga;
    var by = g.KK_UANG.bayarPilihan(S, h, o.nama, S._metodeBayar || 'dompet');
    if (by !== true) return by;
    if (id === 'nyamuk') H.obatSampai = Math.max(H.obatSampai, n) + o.hari;
    else if (id === 'fogging') { H.pestSampai = n + o.hari; H.nyamuk = Math.min(H.nyamuk, 12); }
    else if (id === 'tikus') { H.jebakan = n + o.hari; H.tikus = Math.max(0, H.tikus - 40); }
    else H.rayapSampai = n + o.hari;
    return { ok: true, menit: id === 'fogging' || id === 'rayap' ? 60 : 5, teks: '🧴 ' + o.nama + ' (' + rp(h) + '). ' + o.ket + '.' };
  }
  function tickHama(S, nBaru, kabar, musimHujan) {
    var R = siapkan(S), H = R.hama, kos = S.rumah && (S.rumah.jenis || 'kos') === 'kos';
    var banjir = S.dunia && S.dunia.banjirCm > 0;
    H.nyamuk += (musimHujan ? 1.3 : -1.0) + (banjir ? 3 : 0) - (H.obatSampai >= nBaru ? 1.6 : 0) - (H.pestSampai >= nBaru ? 3 : 0);
    H.nyamuk = Math.max(8, Math.min(100, H.nyamuk));
    H.tikus = Math.max(0, Math.min(100, H.tikus + (H.jebakan >= nBaru ? -0.6 : 0.35)));
    var orang = [{ n: S.namaPemain || 'Kamu', p: true }].concat((S.keluarga || []).filter(function (k) { return !k.sakit; }).map(function (k) { return { n: k.nama, k: k }; }));
    if (H.nyamuk > 60) {
      orang.forEach(function (o) {
        if (o.p ? S.diri.sakit : false) return;
        if (Math.random() < (H.nyamuk - 60) / 40 * 0.003) {
          var sk = { id: 'dbd', nama: 'Demam Berdarah (DBD)', berat: true, sampai: nBaru + 7 };
          if (o.p) S.diri.sakit = sk; else o.k.sakit = sk;
          var bp = S.kesehatan && S.kesehatan.bpjs, ditanggung = bp && bp.kelas > 0 && (bp.tunggakan || 0) <= 0;
          var biaya = ditanggung ? 0 : (g.KK_HARGA ? g.KK_HARGA(S, 3500000) : 3500000);
          if (biaya) { S.bank.saldo -= Math.min(S.bank.saldo, biaya); S.bank.mutasi.unshift({ n: nBaru, ket: 'Rawat inap DBD (' + o.n + ')', jml: -biaya }); }
          kabar.push('🦟 ' + o.n + ' terkena DBD dan dirawat. ' + (biaya ? 'Biaya rawat ' + rp(biaya) + '.' : 'Biaya ditanggung BPJS.') + ' Rutin pakai obat nyamuk dan fogging bila musim hujan.');
        }
      });
    }
    if (!kos && H.tikus > 75 && Math.random() < 0.03) {
      var bt = g.KK_HARGA ? g.KK_HARGA(S, 350000) : 350000; H.tikus = 45;
      S.bank.saldo -= Math.min(S.bank.saldo, bt); S.bank.mutasi.unshift({ n: nBaru, ket: 'Perbaikan kabel digigit tikus', jml: -bt });
      kabar.push('🐀 Tikus menggigit kabel listrik rumah. Perbaikan ' + rp(bt) + '. Pasang perangkap tikus.');
    }
    if (!kos && H.rayapSampai < nBaru && nBaru > 400 && Math.random() < 0.0015) {
      var br = g.KK_HARGA ? g.KK_HARGA(S, 1500000) : 1500000;
      S.bank.saldo -= Math.min(S.bank.saldo, br); S.bank.mutasi.unshift({ n: nBaru, ket: 'Perbaikan kusen dimakan rayap', jml: -br });
      kabar.push('🐜 Rayap menyerang kusen dan lemari. Perbaikan ' + rp(br) + '. Jasa anti rayap melindungi ±2 tahun.');
    }
  }

  /* ---------- Imunisasi Anak (P473) ---------- */
  /* Jadwal ringkas program imunisasi dasar Indonesia. Posyandu/puskesmas gratis (antre, ±90 menit); dokter anak berbayar (harga 2020, naik per tahun, ±40 menit). */
  var JADWAL_IMUN = [
    { id: 'hb0', bln: 0, nama: 'HB-0 (Hepatitis B)', harga: 150000 },
    { id: 'bcg', bln: 1, nama: 'BCG + Polio 1', harga: 200000 },
    { id: 'dpt1', bln: 2, nama: 'DPT-HB-Hib 1 + Polio 2', harga: 350000 },
    { id: 'dpt2', bln: 3, nama: 'DPT-HB-Hib 2 + Polio 3', harga: 350000 },
    { id: 'dpt3', bln: 4, nama: 'DPT-HB-Hib 3 + Polio 4 + IPV', harga: 450000 },
    { id: 'mr1', bln: 9, nama: 'Campak / MR', harga: 250000 },
    { id: 'dptb', bln: 18, nama: 'Booster DPT-HB-Hib + MR', harga: 450000 }
  ];
  function usiaBlnAnak(S, kl) {
    if (!kl || !kl.tglLahir) return null;
    var p = String(kl.tglLahir).split('-');
    if (p.length !== 3) return null;
    return Math.max(0, Math.floor(((S.hari || 0) - KAL.dn(+p[0], +p[1], +p[2])) / 30.4));
  }
  function infoImun(S, kl) {
    var bln = usiaBlnAnak(S, kl); if (bln == null) return null;
    var dapat = kl.imun || [];
    var jatuh = JADWAL_IMUN.filter(function (j) { return bln >= j.bln && dapat.indexOf(j.id) < 0; });
    var next = JADWAL_IMUN.filter(function (j) { return dapat.indexOf(j.id) < 0; })[0] || null;
    return { bln: bln, sudah: dapat.length, total: JADWAL_IMUN.length, jatuh: jatuh, next: next, lengkap: dapat.length >= JADWAL_IMUN.length };
  }
  function imunTelat(S, kl) { var i = infoImun(S, kl); return !!(i && i.bln <= 60 && i.jatuh.length >= 2); }
  function imunisasiAnak(S, klId, tempat) {
    var R = siapkan(S), kl = (S.keluarga || []).filter(function (x) { return x.id === klId; })[0];
    if (!kl) return 'Anak tidak ditemukan.';
    var i = infoImun(S, kl);
    if (!i || !i.jatuh.length) return 'Belum ada imunisasi yang jatuh tempo untuk ' + kl.nama + '.';
    if (kl.sakit) return kl.nama + ' sedang sakit. Imunisasi ditunda sampai sembuh.';
    var j = i.jatuh[0], bayar = 0, menit = 90;
    if (tempat === 'dokter') {
      bayar = g.KK_HARGA ? g.KK_HARGA(S, j.harga) : j.harga; menit = 40;
      var by = g.KK_UANG.bayarPilihan(S, bayar, 'Imunisasi ' + kl.nama + ': ' + j.nama, S._metodeBayar || 'bank');
      if (by !== true) return by;
    }
    kl.imun = (kl.imun || []).concat([j.id]);
    kl.bahagia = Math.max(0, Math.min(100, (kl.bahagia || 80) - 3));
    /* demam ringan pasca imunisasi (KIPI) kadang terjadi */
    var demam = Math.random() < 0.3;
    if (demam) kl.sakit = { id: 'demam_imun', nama: 'Demam ringan pasca imunisasi', berat: false, sampai: (S.hari || 0) + 2 };
    return { ok: true, menit: menit, teks: '💉 ' + kl.nama + ' mendapat ' + j.nama + (tempat === 'dokter' ? ' di dokter anak (' + rp(bayar) + ').' : ' di posyandu (gratis, antre ±90 menit), sekalian ditimbang dan dapat vitamin.') + (demam ? ' Demam ringan 2 hari, beri kompres.' : '') + ' Lengkap ' + kl.imun.length + '/' + JADWAL_IMUN.length + '.' };
  }
  function tickImun(S, nBaru, kabar) {
    (S.keluarga || []).forEach(function (kl) {
      if (!kl || kl.peran !== 'anak') return;
      var i = infoImun(S, kl); if (!i || !i.jatuh.length) return;
      var j = i.jatuh[0], sejak = (kl.imunIngat == null ? -99 : kl.imunIngat);
      if (nBaru - sejak >= (i.jatuh.length >= 2 ? 10 : 20)) {
        kl.imunIngat = nBaru;
        kabar.push('💉 Jadwal imunisasi ' + kl.nama + ': ' + j.nama + (i.jatuh.length >= 2 ? ' (sudah ' + i.jatuh.length + ' dosis tertunda, rawan sakit)' : '') + '. Bawa ke posyandu (gratis) atau dokter anak di menu Keluarga.');
      }
    });
  }


  /* ---------- P479: Undangan acara warga (sunatan, aqiqah, baptis, syukuran, reuni, layat) + acara anak sendiri ---------- */
  var JENIS_ACARA = {
    sunatan:  { ikon: '✂️', nama: 'Sunatan', amplop: 100000, agama: ['Islam'], makan: true },
    aqiqah:   { ikon: '🐐', nama: 'Aqiqah bayi', amplop: 100000, agama: ['Islam'], makan: true },
    tahlilan: { ikon: '📿', nama: 'Tahlilan', amplop: 50000, agama: ['Islam'], makan: true },
    baptis:   { ikon: '⛪', nama: 'Baptis anak', amplop: 100000, agama: ['Kristen', 'Katolik', 'Kristen Protestan'], makan: true },
    syukuran: { ikon: '🎉', nama: 'Syukuran', amplop: 75000, agama: null, makan: true },
    reuni:    { ikon: '🎓', nama: 'Reuni teman lama', amplop: 150000, agama: null, makan: true },
    layat:    { ikon: '🕯️', nama: 'Melayat', amplop: 50000, agama: null, makan: false }
  };
  function agamaPemain(S) { return (S.profil && S.profil.agama) || 'Islam'; }
  function acaraBoleh(S) { return !fasePandemi(S).tutup && !isolasiCovid(S); }
  function infoAcara(S) {
    var R = siapkan(S), h = S.hari || 0;
    var und = R.acara.und.filter(function (u) { return !u.selesai && u.hari + 0 >= h; });
    return { und: und.map(function (u) { var j = JENIS_ACARA[u.jenis]; return { id: u.id, jenis: u.jenis, ikon: j.ikon, nama: j.nama, tuan: u.tuan, hari: u.hari, hariIni: u.hari === h, lagi: u.hari - h, amplop: g.KK_HARGA ? g.KK_HARGA(S, j.amplop) : j.amplop }; }), boleh: acaraBoleh(S) };
  }
  function tickAcara(S, nBaru, kabar) {
    var R = siapkan(S), A = R.acara;
    /* undangan yang terlewat */
    A.und = A.und.filter(function (u) {
      if (u.selesai) return false;
      if (u.hari < nBaru && (u.batal || isolasiCovid(S) || sedangDiKampung(S) || fasePandemi(S, u.hari).tutup)) return false; /* P485: berhalangan sah */
      if (u.hari < nBaru) {
        var t = (S.teman || []).filter(function (x) { return x.nama === u.tuan; })[0];
        if (t) t.hubungan = Math.max(0, (t.hubungan || 40) - 3);
        kabar.push('😕 Kamu tidak hadir di ' + JENIS_ACARA[u.jenis].nama.toLowerCase() + ' ' + u.tuan + '. Tidak enak hati.');
        return false;
      }
      return true;
    });
    if (nBaru < A.next || A.und.length >= 3 || fasePandemi(S, nBaru).tutup) return;
    A.next = nBaru + 9 + Math.floor(Math.random() * 12);
    var ag = agamaPemain(S), pool = Object.keys(JENIS_ACARA).filter(function (k) { var a = JENIS_ACARA[k].agama; return !a || a.indexOf(ag) >= 0; });
    var jenis = pool[Math.floor(Math.random() * pool.length)];
    var tm = (S.teman || []).filter(function (x) { return x && x.nama; }), tuan = tm.length ? tm[Math.floor(Math.random() * tm.length)].nama : 'Tetangga';
    var hari = nBaru + 2 + Math.floor(Math.random() * 5);
    if (jenis === 'layat') hari = nBaru + 1;
    A.seq++;
    A.und.push({ id: 'ac' + A.seq, jenis: jenis, tuan: tuan, hari: hari, selesai: false });
    var j = JENIS_ACARA[jenis];
    kabar.push(j.ikon + ' Undangan ' + j.nama.toLowerCase() + ' dari ' + tuan + (jenis === 'layat' ? ' (berita duka, besok)' : ', ' + (hari - nBaru) + ' hari lagi') + '. Lihat di Hobi & Acara > Driver & Acara Warga.');
  }
  function hadiriAcara(S, id) {
    var R = siapkan(S), A = R.acara, u = A.und.filter(function (x) { return x.id === id && !x.selesai; })[0];
    if (!u) return 'Undangan tidak ditemukan.';
    var j = JENIS_ACARA[u.jenis];
    if (u.hari !== (S.hari || 0)) return 'Acara ini belum waktunya (hari ' + (u.hari - (S.hari || 0)) + ' lagi).';
    if (isolasiCovid(S)) return 'Kamu sedang isolasi mandiri, tidak boleh bepergian.';
    if (sedangDiKampung(S)) return 'Kamu sedang di kampung halaman.';
    if (fasePandemi(S).tutup) return 'Pembatasan pandemi: acara kumpul warga ditiadakan.';
    var mn = (S.menit || 0) % 1440;
    if (mn < 8 * 60 || mn >= 21 * 60) return 'Acara berlangsung pukul 08.00 sampai 21.00.';
    var amp = g.KK_HARGA ? g.KK_HARGA(S, j.amplop) : j.amplop;
    var by = g.KK_UANG.bayarPilihan(S, amp, j.nama + ' ' + u.tuan + ' (amplop)', S._metodeBayar || 'dompet');
    if (by !== true) return by;
    u.selesai = true; A.hadir++;
    var d = S.diri || {}, tm = S.teman || [];
    if (j.makan) { d.kenyang = 100; d.minum = 100; }
    var t = tm.filter(function (x) { return x.nama === u.tuan; })[0];
    if (t) t.hubungan = Math.min(100, (t.hubungan || 40) + (u.jenis === 'layat' ? 8 : 6));
    var st = u.jenis === 'layat' ? 4 : u.jenis === 'reuni' ? -22 : -14;
    if (g.KK_HIDUP && g.KK_HIDUP.ubahStres) g.KK_HIDUP.ubahStres(S, st); else d.stres = Math.max(0, Math.min(100, (d.stres || 0) + st));
    if (u.jenis === 'reuni') tm.forEach(function (x) { x.hubungan = Math.min(100, (x.hubungan || 40) + 3); });
    if (bukanKos(S)) ubahAkrab(R.lingkungan, 2);
    return { ok: true, menit: u.jenis === 'layat' ? 90 : 150, teks: j.ikon + ' Hadir di ' + j.nama.toLowerCase() + ' ' + u.tuan + ' (amplop ' + rp(amp) + ').' + (j.makan ? ' Makan sampai kenyang.' : '') + (u.jenis === 'layat' ? ' Suasana duka, stres naik sedikit.' : ' Stres turun, hubungan membaik.') };
  }
  /* acara untuk anak sendiri */
  function infoAcaraAnak(S) {
    var ag = agamaPemain(S), out = [];
    (S.keluarga || []).forEach(function (kl) {
      if (!kl || kl.peran !== 'anak') return;
      var bln = usiaBlnAnak(S, kl); if (bln == null) return;
      var cowok = kl.gender === 'cowok', H = function (b) { return g.KK_HARGA ? g.KK_HARGA(S, b) : b; };
      if (ag === 'Islam' && !kl.aqiqah && bln <= 36) out.push({ klId: kl.id, nama: kl.nama, jenis: 'aqiqah', ikon: '🐐', judul: 'Aqiqah ' + kl.nama, ket: (cowok ? '2 ekor kambing' : '1 ekor kambing') + ' + konsumsi tetangga', biaya: H(cowok ? 6300000 : 3900000) });
      if (ag === 'Islam' && cowok && !kl.sunat && bln >= 48) out.push({ klId: kl.id, nama: kl.nama, jenis: 'sunatan', ikon: '✂️', judul: 'Sunatan ' + kl.nama, ket: 'Sunat modern + syukuran, istirahat 3 hari', biaya: H(2800000) });
      if ((ag === 'Kristen' || ag === 'Katolik' || ag === 'Kristen Protestan') && !kl.baptis && bln <= 120) out.push({ klId: kl.id, nama: kl.nama, jenis: 'baptis', ikon: '⛪', judul: 'Baptis ' + kl.nama, ket: 'Ibadah baptis + syukuran kecil', biaya: H(1500000) });
    });
    return out;
  }
  function adakanAcaraAnak(S, klId, jenis) {
    var R = siapkan(S), it = infoAcaraAnak(S).filter(function (x) { return x.klId === klId && x.jenis === jenis; })[0];
    if (!it) return 'Acara ini tidak tersedia untuk anak tersebut.';
    var kl = (S.keluarga || []).filter(function (x) { return x.id === klId; })[0];
    if (fasePandemi(S).tutup) return 'Pembatasan pandemi: acara kumpul warga ditiadakan.';
    if (isolasiCovid(S)) return 'Kamu sedang isolasi mandiri.';
    var by = g.KK_UANG.bayarPilihan(S, it.biaya, it.judul, S._metodeBayar || 'bank');
    if (by !== true) return by;
    if (jenis === 'aqiqah') kl.aqiqah = true; else if (jenis === 'sunatan') kl.sunat = true; else kl.baptis = true;
    kl.bahagia = Math.min(100, (kl.bahagia || 80) + 6);
    if (jenis === 'sunatan') kl.sakit = { id: 'pasca_sunat', nama: 'Pemulihan pasca sunat', berat: false, sampai: (S.hari || 0) + 3 };
    if (S.diri) { S.diri.kenyang = 100; S.diri.minum = 100; S.diri.stres = Math.max(0, (S.diri.stres || 0) - 10); }
    (S.teman || []).slice(0, 5).forEach(function (t) { t.hubungan = Math.min(100, (t.hubungan || 40) + 5); });
    if (bukanKos(S)) ubahAkrab(R.lingkungan, 8);
    return { ok: true, menit: 180, teks: it.ikon + ' ' + it.judul + ' selesai (' + rp(it.biaya) + '). Tetangga dan teman berdatangan, hubungan membaik.' };
  }


  /* ---------- P481: Mudik Lebaran, tiket cepat habis, mudik gratis, pulang kampung, ziarah ---------- */
  var MODA = {
    kereta:  { nama: 'Kereta api', ikon: '🚆', dasar: 450000, menit: 480, stamina: 20, habis: true },
    bus:     { nama: 'Bus antarkota', ikon: '🚌', dasar: 380000, menit: 720, stamina: 30, habis: true },
    pesawat: { nama: 'Pesawat', ikon: '✈️', dasar: 1800000, menit: 240, stamina: 10, habis: false }
  };
  function lebHari(y) { return g.KK_KAL && g.KK_KAL.lebaranTahun ? g.KK_KAL.lebaranTahun(y) : null; }
  function laranganMudik(S, n) {
    n = n == null ? (S.hari || 0) : n;
    if (n >= KAL.dn(2020, 4, 24) && n <= KAL.dn(2020, 6, 7)) return 'Larangan mudik pemerintah (Apr–Jun 2020): moda transportasi antarkota dibatasi, ada penyekatan di jalan.';
    if (n >= KAL.dn(2021, 4, 22) && n <= KAL.dn(2021, 5, 24)) return n >= KAL.dn(2021, 5, 6) && n <= KAL.dn(2021, 5, 17) ? 'Larangan mudik pemerintah (6–17 Mei 2021): penyekatan di perbatasan, tiket tidak dijual.' : '';
    return '';
  }
  function orangMudik(S) {
    var c = 1;
    (S.keluarga || []).forEach(function (k) { if (!k) return; if (k.peran === 'istri' || k.peran === 'suami' || k.peran === 'pasangan') c++; else if (k.peran === 'anak' && (usiaBlnAnak(S, k) == null || usiaBlnAnak(S, k) >= 24)) c++; });
    return Math.min(6, c);
  }
  function hargaModa(S, id, mudik) {
    var m = MODA[id], f = mudik ? (id === 'pesawat' ? 1.9 : id === 'bus' ? 1.3 : 1.15) : 1;
    return Math.round((g.KK_HARGA ? g.KK_HARGA(S, m.dasar) : m.dasar) * f / 1000) * 1000;
  }
  function biayaSendiri(S, orang) {
    var mobil = !!(S.mobil && S.mobil.nama), b = mobil ? 900000 : 350000;
    return { mobil: mobil, ok: mobil || orang <= 2, biaya: Math.round((g.KK_HARGA ? g.KK_HARGA(S, b) : b) / 1000) * 1000 };
  }
  function infoMudik(S) {
    var R = siapkan(S), M = R.mudik, n = S.hari || 0, y = KAL.tgl(n).y, L = lebHari(y);
    if (L != null && n > L + 8) { var L2 = lebHari(y + 1); if (L2 != null) { L = L2; y = y + 1; } }
    var orang = orangMudik(S), larang = laranganMudik(S);
    var jendelaJual = L != null && n >= L - 30 && n <= L - 1;
    var bisaBerangkat = L != null && n >= L - 7 && n <= L - 1;
    var thnOk = M.thn === y;
    var moda = Object.keys(MODA).map(function (id) {
      var habis = id === 'kereta' ? (thnOk && n >= M.habisKa) : id === 'bus' ? (thnOk && n >= M.habisBus) : false;
      return { id: id, nama: MODA[id].nama, ikon: MODA[id].ikon, harga: hargaModa(S, id, true), total: hargaModa(S, id, true) * orang, habis: habis };
    });
    var kp = M.kampung;
    return { L: L, lagi: L == null ? null : L - n, orang: orang, larang: larang, jual: jendelaJual, bisaBerangkat: bisaBerangkat, moda: moda, tiket: M.tiket, gratis: M.gratis, daftarGratis: L != null && n >= L - 30 && n <= L - 12 && M.gratis == null, sendiri: biayaSendiri(S, orang), kampung: kp && kp.sampai >= n ? kp : null, kali: M.kali };
  }
  function pesanTiketMudik(S, id) {
    var R = siapkan(S), M = R.mudik, I = infoMudik(S), m = I.moda.filter(function (x) { return x.id === id; })[0];
    if (!m) return 'Moda tidak dikenal.';
    if (I.larang) return I.larang;
    if (!I.jual) return 'Tiket mudik Lebaran dijual sekitar 30 hari sebelum Idulfitri.';
    if (M.tiket) return 'Kamu sudah punya tiket mudik. Berangkat pada H-7 sampai H-1.';
    if (M.gratis === 'lolos') return 'Kamu sudah lolos mudik gratis, tidak perlu beli tiket.';
    if (m.habis) return m.nama + ' sudah HABIS untuk mudik tahun ini. Coba moda lain atau kendaraan sendiri.';
    var by = g.KK_UANG.bayarPilihan(S, m.total, 'Tiket mudik ' + m.nama + ' (' + I.orang + ' orang)', S._metodeBayar || 'bank');
    if (by !== true) return by;
    M.tiket = { moda: id, bayar: m.total, orang: I.orang, thn: KAL.tgl(S.hari || 0).y, L: I.L };
    return { ok: true, menit: 15, teks: m.ikon + ' Tiket ' + m.nama + ' untuk ' + I.orang + ' orang berhasil dipesan (' + rp(m.total) + '). Berangkat H-7 sampai H-1 Lebaran.' };
  }
  function daftarMudikGratis(S) {
    var R = siapkan(S), M = R.mudik, I = infoMudik(S);
    if (I.larang) return I.larang;
    if (!I.daftarGratis) return M.gratis != null ? 'Kamu sudah mendaftar mudik gratis tahun ini.' : 'Pendaftaran mudik gratis dibuka H-30 sampai H-12 Lebaran.';
    M.gratis = 'daftar';
    return { ok: true, menit: 20, teks: '📝 Terdaftar program mudik gratis. Hasil undian kuota diumumkan sekitar H-10.' };
  }
  function mulaiKampung(S, jenis, moda, sampai) {
    var R = siapkan(S);
    R.mudik.kampung = { sejak: S.hari || 0, sampai: sampai, jenis: jenis, moda: moda, ziarah: -1, silat: -1 };
    R.mudik.kali++;
  }
  function berangkatMudik(S, modaId) {
    var R = siapkan(S), M = R.mudik, I = infoMudik(S), n = S.hari || 0, orang = I.orang, mn, st, ket;
    if (I.larang) return I.larang;
    if (I.kampung) return 'Kamu sedang di kampung.';
    if (isolasiCovid(S)) return 'Kamu sedang isolasi mandiri, tidak boleh bepergian.';
    if (!I.bisaBerangkat) return I.L == null ? 'Belum ada jadwal Lebaran.' : 'Keberangkatan mudik hanya H-7 sampai H-1 Lebaran.';
    if (modaId === 'gratis') {
      if (M.gratis !== 'lolos') return 'Kamu belum lolos program mudik gratis.';
      mn = 780; st = 30; ket = 'bus mudik gratis';
      M.gratis = 'dipakai';
    } else if (modaId === 'sendiri') {
      var b = biayaSendiri(S, orang);
      if (!b.ok) return 'Motor hanya muat 2 orang. Pakai mobil atau moda lain.';
      var by = g.KK_UANG.bayarPilihan(S, b.biaya, 'BBM dan tol mudik (pergi pulang)', S._metodeBayar || 'dompet');
      if (by !== true) return by;
      mn = b.mobil ? 840 : 600; st = b.mobil ? 40 : 50; ket = b.mobil ? 'mobil sendiri (macet arus mudik)' : 'motor sendiri';
    } else {
      if (!M.tiket || M.tiket.moda !== modaId) return 'Kamu belum punya tiket ' + (MODA[modaId] ? MODA[modaId].nama : '') + '. Pesan dulu.';
      mn = MODA[modaId].menit; st = MODA[modaId].stamina; ket = MODA[modaId].nama.toLowerCase();
      M.tiket = null;
    }
    S.diri.stamina = Math.max(0, (S.diri.stamina || 0) - st);
    mulaiKampung(S, 'mudik', modaId, I.L + 4);
    return { ok: true, menit: mn, teks: '🏡 Mudik naik ' + ket + ' bersama ' + orang + ' orang. Tiba di kampung halaman setelah perjalanan melelahkan. Di kampung sampai H+4 Lebaran.' };
  }
  function pulangKampung(S) {
    var R = siapkan(S), M = R.mudik, orang = orangMudik(S);
    if (M.kampung && M.kampung.sampai >= (S.hari || 0)) return 'Kamu sedang di kampung.';
    if (laranganMudik(S)) return laranganMudik(S);
    if (isolasiCovid(S)) return 'Kamu sedang isolasi mandiri, tidak boleh bepergian.';
    var I = infoMudik(S); if (I.bisaBerangkat) return 'Sedang musim mudik. Pakai menu Mudik Lebaran.';
    var tot = hargaModa(S, 'bus', false) * orang;
    var by = g.KK_UANG.bayarPilihan(S, tot, 'Bus pulang kampung (' + orang + ' orang, pergi pulang)', S._metodeBayar || 'dompet');
    if (by !== true) return by;
    S.diri.stamina = Math.max(0, (S.diri.stamina || 0) - 25);
    mulaiKampung(S, 'pulang', 'bus', (S.hari || 0) + 2);
    return { ok: true, menit: 720, teks: '🚌 Pulang kampung dua hari naik bus bersama ' + orang + ' orang (' + rp(tot) + ' pergi pulang).' };
  }
  function kegiatanKampung(S, jenis) {
    var R = siapkan(S), kp = R.mudik.kampung, n = S.hari || 0, d = S.diri || {};
    if (!kp || kp.sampai < n) return 'Kamu tidak sedang di kampung.';
    if (jenis === 'silaturahmi') {
      if (kp.silat === n) return 'Hari ini sudah silaturahmi.';
      kp.silat = n; d.stres = Math.max(0, (d.stres || 0) - 25); d.kenyang = 100; d.minum = 100;
      (S.teman || []).slice(0, 4).forEach(function (t) { t.hubungan = Math.min(100, (t.hubungan || 40) + 3); });
      return { ok: true, menit: 180, teks: '👨‍👩‍👧 Silaturahmi keliling rumah keluarga. Banyak makanan kampung, stres turun.' };
    }
    if (jenis === 'ziarah') {
      if (kp.ziarah === n) return 'Hari ini sudah ziarah.';
      kp.ziarah = n; d.stres = Math.max(0, (d.stres || 0) - 12); d.rasaBersalah = 0;
      return { ok: true, menit: 90, teks: '🪦 Ziarah ke makam keluarga. Hati terasa tenang dan lega.' };
    }
    if (jenis === 'angpao') {
      var jml = g.KK_HARGA ? g.KK_HARGA(S, 500000) : 500000;
      var by = g.KK_UANG.bayarPilihan(S, jml, 'Angpao dan THR keponakan di kampung', S._metodeBayar || 'dompet');
      if (by !== true) return by;
      d.stres = Math.max(0, (d.stres || 0) - 10);
      (S.teman || []).slice(0, 3).forEach(function (t) { t.hubungan = Math.min(100, (t.hubungan || 40) + 4); });
      return { ok: true, menit: 30, teks: '🧧 Membagi angpao ke keponakan dan sanak keluarga (' + rp(jml) + '). Semua senang.' };
    }
    if (jenis === 'pulang') {
      R.mudik.kampung = null;
      return { ok: true, menit: 480, teks: '🚆 Kembali ke kota lebih awal. Perjalanan pulang sudah termasuk tiket.' };
    }
    return 'Kegiatan tidak dikenal.';
  }
  function sedangDiKampung(S) { var k = siapkan(S).mudik.kampung; return !!(k && k.sampai >= (S.hari || 0)); }
  function tickMudik(S, nBaru, kabar, tB) {
    var R = siapkan(S), M = R.mudik, y = tB.y, L = lebHari(y);
    if (M.kampung && M.kampung.sampai < nBaru) { M.kampung = null; kabar.push('🏙️ Liburan di kampung selesai. Kembali ke kota dan aktivitas biasa.'); }
    if (L == null) return;
    if (nBaru === L - 30 || (M.thn !== y && nBaru > L - 30 && nBaru < L)) {
      if (M.thn !== y) {
        M.thn = y; M.tiket = null; M.gratis = null;
        M.habisKa = L - 8 - Math.floor(Math.random() * 18); M.habisBus = L - 2 - Math.floor(Math.random() * 7);
        var lar = laranganMudik(S, L - 3);
        kabar.push(lar ? '🚫 ' + lar : '🎫 Tiket mudik Lebaran mulai dijual. Tiket kereta dan bus biasanya cepat habis, pesan lebih awal. Menu: Hobi & Acara > Mudik.');
      }
    }
    if (M.thn === y) {
      if (nBaru === M.habisKa && nBaru >= L - 30 && !laranganMudik(S, nBaru) && !laranganMudik(S, L - 3)) kabar.push('🚆 Tiket kereta mudik sudah habis terjual.');
      if (M.tiket && laranganMudik(S, nBaru) && nBaru >= L - 7) {
        var rf = M.tiket.bayar || hargaModa(S, M.tiket.moda, true) * (M.tiket.orang || 1);
        S.bank.saldo += rf; S.bank.mutasi.unshift({ n: nBaru, ket: 'Pengembalian dana tiket mudik (larangan mudik)', jml: rf });
        kabar.push('💸 Larangan mudik berlaku: tiket mudikmu dibatalkan dan dana ' + rp(rf) + ' dikembalikan ke rekening.'); M.tiket = null;
      }
      if (nBaru === L - 10 && M.gratis === 'daftar') {
        M.gratis = Math.random() < 0.35 ? 'lolos' : 'gagal';
        kabar.push(M.gratis === 'lolos' ? '🎉 Lolos undian mudik gratis. Naik bus gratis pada H-7 sampai H-1.' : '😞 Belum lolos undian mudik gratis (kuota terbatas).');
      }
      if (nBaru >= L && M.tiket && !M.kampung) { kabar.push('⚠️ Tiket mudik hangus karena tidak dipakai.'); M.tiket = null; }
    }
  }


  /* ---------- P483: Event kota (konser, bola, festival), kesehatan hewan, konflik hubungan ---------- */
  var JENIS_EVENT = {
    konser:  { ikon: '🎤', nama: 'Konser musik', tiket: 350000, surge: 1.7, jam: [17, 24] },
    bola:    { ikon: '⚽', nama: 'Laga sepak bola Liga 1', tiket: 100000, surge: 1.5, jam: [16, 23] },
    festival:{ ikon: '🎪', nama: 'Festival kuliner dan bazar', tiket: 30000, surge: 1.3, jam: [10, 22] }
  };
  function eventKotaBoleh(S, n) { return n >= KAL.dn(2022, 3, 1); }
  function jamSekarang(S) { return ((S.menit || 0) % 1440) / 60; }
  function infoEventKota(S) {
    var R = siapkan(S), n = S.hari || 0;
    return R.eventKota.list.filter(function (e) { return e.kota === S.kota && e.hari >= n; }).map(function (e) {
      var j = JENIS_EVENT[e.jenis]; var jam = jamSekarang(S);
      return { id: e.id, jenis: e.jenis, ikon: j.ikon, nama: e.nama, hari: e.hari, lagi: e.hari - n, hariIni: e.hari === n, tiket: g.KK_HARGA ? g.KK_HARGA(S, j.tiket) : j.tiket, dibeli: !!e.hadir, bisa: e.hari === n && jam >= j.jam[0] - 1 && jam < j.jam[1] - 1 && !e.hadir };
    });
  }
  function faktorEventKota(S) {
    var R = siapkan(S), n = S.hari || 0, jam = jamSekarang(S), f = 1;
    R.eventKota.list.forEach(function (e) { var j = JENIS_EVENT[e.jenis]; if (e.kota === S.kota && e.hari === n && jam >= j.jam[0] && jam < j.jam[1]) f = Math.max(f, j.surge); });
    return f;
  }
  function nontonEvent(S, id) {
    var R = siapkan(S), e = R.eventKota.list.filter(function (x) { return x.id === id; })[0];
    if (!e) return 'Acara tidak ditemukan.';
    var I = infoEventKota(S).filter(function (x) { return x.id === id; })[0];
    if (!I) return 'Acara ini bukan di kotamu.';
    if (e.hadir) return 'Kamu sudah menonton acara ini.';
    if (sedangDiKampung(S)) return 'Kamu sedang di kampung halaman.';
    if (isolasiCovid(S)) return 'Kamu sedang isolasi mandiri.';
    if (!I.hariIni) return 'Acara belum dimulai (' + I.lagi + ' hari lagi).';
    if (!I.bisa) return 'Acara belum mulai atau sudah selesai.';
    var by = g.KK_UANG.bayarPilihan(S, I.tiket, 'Tiket ' + e.nama, S._metodeBayar || 'dompet');
    if (by !== true) return by;
    e.hadir = true;
    var d = S.diri || {};
    d.stres = Math.max(0, (d.stres || 0) - 25); d.stamina = Math.max(0, (d.stamina || 0) - 12);
    (S.keluarga || []).forEach(function (k) { if (k && (k.peran === 'istri' || k.peran === 'suami' || k.peran === 'pasangan') && k.bahagia != null) k.bahagia = Math.min(100, k.bahagia + 6); });
    if (S.dunia && S.dunia.sosmed) S.dunia.sosmed.ig = (S.dunia.sosmed.ig || 0) + 25;
    return { ok: true, menit: 180, teks: I.ikon + ' Menikmati ' + e.nama + ' (tiket ' + rp(I.tiket) + '). Stres turun jauh.' };
  }
  function tickEventKota(S, nBaru, kabar) {
    var R = siapkan(S), E = R.eventKota;
    E.list = E.list.filter(function (e) { return e.hari >= nBaru - 1; });
    var hariIni = E.list.filter(function (e) { return e.kota === S.kota && e.hari === nBaru; })[0];
    if (hariIni) kabar.push(JENIS_EVENT[hariIni.jenis].ikon + ' HARI INI: ' + hariIni.nama + ' di kotamu. Jalanan ramai, order ojek melonjak pada jam acara.');
    if (!eventKotaBoleh(S, nBaru) || nBaru < E.next) return;
    E.next = nBaru + 10 + Math.floor(Math.random() * 15);
    var ks = Object.keys(JENIS_EVENT), jenis = ks[Math.floor(Math.random() * ks.length)], j = JENIS_EVENT[jenis];
    var nm = jenis === 'konser' ? 'Konser musik nasional' : jenis === 'bola' ? 'Laga Liga 1 di stadion kota' : 'Festival kuliner dan bazar kota';
    E.seq++;
    var hari = nBaru + 4 + Math.floor(Math.random() * 8);
    E.list.push({ id: 'ev' + E.seq, jenis: jenis, nama: nm, hari: hari, kota: S.kota, hadir: false });
    kabar.push(j.ikon + ' Akan ada ' + nm + ' di kotamu ' + (hari - nBaru) + ' hari lagi. Siap-siap lonjakan order atau beli tiket.');
  }
  /* kesehatan hewan peliharaan (data hewan di S.eko.hewan) */
  function infoHewanVet(S) {
    var e = S.eko, n = S.hari || 0; if (!e || !Array.isArray(e.hewan)) return [];
    var H = function (b) { return g.KK_HARGA ? g.KK_HARGA(S, b) : b; };
    return e.hewan.map(function (h, i) { return { idx: i, nama: h.nama, ikon: h.ikon, sakit: !!h.sakit, vaksinTelat: h.vaksin != null && h.vaksin < n, biayaVaksin: H(150000), biayaObat: H(300000) }; }).filter(function (x) { return x.sakit || x.vaksinTelat; });
  }
  function rawatHewan(S, idx, jenis) {
    var e = S.eko, h = e && e.hewan && e.hewan[idx]; if (!h) return 'Hewan tidak ditemukan.';
    var H = function (b) { return g.KK_HARGA ? g.KK_HARGA(S, b) : b; };
    var biaya = jenis === 'obat' ? H(300000) : H(150000);
    if (jenis === 'obat' && !h.sakit) return h.nama + ' sedang sehat.';
    if (jenis === 'vaksin' && !(h.vaksin < (S.hari || 0))) return 'Vaksin ' + h.nama + ' masih berlaku.';
    var by = g.KK_UANG.bayarPilihan(S, biaya, (jenis === 'obat' ? 'Berobat ke dokter hewan: ' : 'Vaksin hewan: ') + h.nama, S._metodeBayar || 'dompet');
    if (by !== true) return by;
    if (jenis === 'obat') h.sakit = null; else h.vaksin = (S.hari || 0) + 180;
    return { ok: true, menit: 60, teks: h.ikon + ' ' + h.nama + (jenis === 'obat' ? ' diperiksa dokter hewan dan mulai pulih (' : ' divaksin (') + rp(biaya) + ').' };
  }
  function tickHewan(S, nBaru, kabar) {
    var e = S.eko; if (!e || !Array.isArray(e.hewan)) return;
    e.hewan = e.hewan.filter(function (h) { return !h.mati; });
    e.hewan.forEach(function (h) {
      if (h.sakit) {
        if (nBaru - h.sakit >= 4 && S.diri) { S.diri.stres = Math.min(100, (S.diri.stres || 0) + 3); }
        if (nBaru - h.sakit === 7) kabar.push('🐾 ' + h.nama + ' makin lemah. Segera bawa ke dokter hewan.');
        if (nBaru - h.sakit >= 14) { h.mati = true; kabar.push('🕊️ ' + h.nama + ' mati karena sakit yang tidak diobati.'); if (S.diri) S.diri.stres = Math.min(100, (S.diri.stres || 0) + 15); }
        return;
      }
      var telat = h.vaksin != null && h.vaksin < nBaru;
      if (telat && !h.ingatVaksin) { h.ingatVaksin = true; kabar.push('💉 Jadwal vaksin ' + h.nama + ' sudah lewat. Bawa ke dokter hewan agar tidak gampang sakit.'); }
      if (!telat) h.ingatVaksin = false;
      if (Math.random() < (telat ? 0.012 : 0.0015)) { h.sakit = nBaru; kabar.push('🐾 ' + h.nama + ' tampak lemas dan tidak mau makan. Bawa ke dokter hewan.'); }
    });
  }
  /* konflik dengan pasangan */
  var ALASAN_KONFLIK = {
    cemburu: ['melihat kamu terlalu akrab dengan orang lain', 'curiga dengan chat di ponselmu'],
    bertengkar: ['soal uang belanja bulanan', 'soal waktu bersama yang kurang', 'soal urusan rumah yang tidak dibagi'],
    ngambek: ['kamu lupa janji kemarin', 'kamu terlalu sibuk narik terus']
  };
  function pasanganKl(S) { return (S.keluarga || []).filter(function (k) { return k && (k.peran === 'istri' || k.peran === 'suami' || k.peran === 'pasangan'); }); }
  function infoKonflik(S) {
    var H = function (b) { return g.KK_HARGA ? g.KK_HARGA(S, b) : b; };
    return pasanganKl(S).filter(function (k) { return k.konflik; }).map(function (k) { return { id: k.id, nama: k.nama, jenis: k.konflik.jenis, alasan: k.konflik.alasan, sejak: k.konflik.sejak, bahagia: Math.round(k.bahagia == null ? 80 : k.bahagia), hadiah: H(200000), makan: H(350000) }; });
  }
  function baikan(S, id, cara) {
    var k = pasanganKl(S).filter(function (x) { return x.id === id; })[0];
    if (!k || !k.konflik) return 'Tidak ada masalah yang perlu didamaikan.';
    var H = function (b) { return g.KK_HARGA ? g.KK_HARGA(S, b) : b; }, biaya = 0, peluang, menit, label;
    if (cara === 'hadiah') { biaya = H(200000); peluang = 0.85; menit = 45; label = 'memberi hadiah kecil'; }
    else if (cara === 'makan') { biaya = H(350000); peluang = 0.92; menit = 120; label = 'mengajak makan malam berdua'; }
    else { peluang = 0.6; menit = 60; label = 'bicara dari hati ke hati'; }
    if (k.konflik.jenis === 'cemburu' && cara === 'ngobrol') peluang = 0.7;
    if (biaya) { var by = g.KK_UANG.bayarPilihan(S, biaya, 'Baikan dengan ' + k.nama + ' (' + label + ')', S._metodeBayar || 'dompet'); if (by !== true) return by; }
    if (Math.random() < peluang) {
      k.konflik = null; k.bahagia = Math.min(100, (k.bahagia == null ? 80 : k.bahagia) + 12);
      if (S.diri) S.diri.stres = Math.max(0, (S.diri.stres || 0) - 10);
      return { ok: true, menit: menit, teks: '💞 Berhasil ' + label + '. ' + k.nama + ' luluh dan kalian baikan.' };
    }
    k.bahagia = Math.max(0, (k.bahagia == null ? 80 : k.bahagia) - 4);
    return { ok: true, menit: menit, teks: '😔 Sudah ' + label + ', tapi ' + k.nama + ' masih kesal. Beri waktu atau coba cara lain.' };
  }
  function tickKonflik(S, nBaru, kabar) {
    var P = pasanganKl(S), banyak = P.length >= 2, stres = (S.diri && S.diri.stres) || 0;
    P.forEach(function (k) {
      if (k.bahagia == null) k.bahagia = 80;
      if (k.konflik) {
        k.bahagia = Math.max(0, k.bahagia - 1);
        if (nBaru - k.konflik.sejak >= 6) { k.konflik = null; k.bahagia = Math.max(0, k.bahagia - 8); kabar.push('🥶 Hubungan dengan ' + k.nama + ' mendingin karena masalah tidak diselesaikan.'); }
        return;
      }
      var p = 0.01 * (stres > 70 ? 2 : 1) * (banyak ? 2 : 1) * (k.bahagia < 50 ? 1.8 : 1);
      if (Math.random() >= p) return;
      var jenis = banyak && Math.random() < 0.6 ? 'cemburu' : (Math.random() < 0.55 ? 'bertengkar' : 'ngambek');
      var al = ALASAN_KONFLIK[jenis], alasan = al[Math.floor(Math.random() * al.length)];
      k.konflik = { jenis: jenis, alasan: alasan, sejak: nBaru }; k.bahagia = Math.max(0, k.bahagia - 8);
      kabar.push((jenis === 'cemburu' ? '😤 ' : jenis === 'bertengkar' ? '💢 ' : '😒 ') + k.nama + ' ' + (jenis === 'cemburu' ? 'cemburu' : jenis === 'bertengkar' ? 'bertengkar denganmu' : 'ngambek') + ' karena ' + alasan + '. Baikan di Hobi & Acara > Driver & Acara Warga.');
    });
  }

  /* ---------- 18. Aplikasi Dating Modern (Swipe Kanan/Kiri + First Date) ---------- */
  var BIO_DATING = [
    'Suka kopi susu & jalan sore naik motor 🛵',
    'Anak kantoran yang cari teman ngobrol serius ☕',
    'Hobi kulineran malam & nonton film horor 🎬',
    'Pengusaha muda, suka orang pekerja keras 💪',
    'Suka traveling & foto estetik 📸'
  ];
  var KERJA_DATING = ['Perawat RS', 'Admin Bank', 'Barista', 'Desainer Grafis', 'Guru SD', 'Mahasiswi', 'Apoteker', 'Marketing'];
  var HARGA_DATING_PLUS = 149000;
  function infoDating(S) {
    var R = siapkan(S);
    if (!R.dating) R.dating = { hariAcak: -1, kandidat: [], matchList: [], swipeHariIni: 0, hariSwipe: -1, plusSampai: -1 };
    if (R.dating.hariSwipe !== S.hari) { R.dating.hariSwipe = S.hari; R.dating.swipeHariIni = 0; }
    var plusAktif = (R.dating.plusSampai || -1) >= S.hari;
    var limit = plusAktif ? 60 : 10;
    var terpakai = R.dating.swipeHariIni || 0;
    return {
      plusAktif: plusAktif,
      sisaHariPlus: plusAktif ? (R.dating.plusSampai - S.hari + 1) : 0,
      limit: limit,
      batas: limit,
      terpakai: terpakai,
      sisa: Math.max(0, limit - terpakai),
      hargaPlus: HARGA_DATING_PLUS
    };
  }
  function langgananDatingPlus(S) {
    var R = siapkan(S);
    var inf = infoDating(S);
    if (inf.plusAktif) return 'Langganan Dating Plus masih aktif (' + inf.sisaHariPlus + ' hari lagi).';
    var by = g.KK_UANG.bayarPilihan(S, HARGA_DATING_PLUS, 'Langganan Dating Plus (30 hari)', S._metodeBayar || 'bank');
    if (by !== true) return by;
    R.dating.plusSampai = S.hari + 29;
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + HARGA_DATING_PLUS;
    /* Segera tambahkan stok kandidat agar batas 60 swipe/hari langsung bisa dipakai */
    daftarDating(S, true);
    return { ok: true, teks: '👑 Dating Plus aktif selama 30 hari! Kuota geser harian naik menjadi 60× per hari.' };
  }
  function daftarDating(S, tambahStok) {
    var R = siapkan(S);
    var inf = infoDating(S);
    var lawan = ((S.profil && S.profil.gender) === 'cewek') ? 'cowok' : 'cewek';
    var sisaList = (R.dating.kandidat || []).filter(function (x) { return !x.swiped; });
    var butuhBaru = R.dating.hariAcak !== S.hari || R.dating.targetGender !== lawan || (!sisaList.length && inf.sisa > 0) || (tambahStok && sisaList.length < inf.sisa);
    var negAktDt = (g.KK_LN && g.KK_LN.negaraAktif) ? g.KK_LN.negaraAktif(S) : 'id';
    var pindahNegDt = R.dating.negaraAcak !== negAktDt;
    if (butuhBaru || pindahNegDt) {
      var resetHari = R.dating.hariAcak !== S.hari || R.dating.targetGender !== lawan || pindahNegDt;
      R.dating.hariAcak = S.hari;
      R.dating.targetGender = lawan;
      R.dating.negaraAcak = negAktDt;
      if (resetHari) { R.dating.kandidat = []; sisaList = []; }
      var targetJml = Math.min(inf.sisa, inf.plusAktif ? 60 : 10);
      var perlu = Math.max(0, targetJml - sisaList.length);
      if (perlu > 0) {
        var list = [];
        if (g.KK_NPC_POOL && g.KK_NPC_POOL.ambilSampel) {
          var hindari = {};
          (S.teman || []).forEach(function (t) { if (t.npcId) hindari[t.npcId] = true; if (t.nama) hindari[t.nama.toLowerCase()] = true; });
          (R.dating.kandidat || []).forEach(function (k) { if (k.npcId) hindari[k.npcId] = true; if (k.nama) hindari[k.nama.toLowerCase()] = true; });
          var samp = g.KK_NPC_POOL.ambilSampel(lawan, perlu, (S.hari || 0) * 23 + 17 + (R.dating.kandidat.length * 7), hindari, S);
          list = samp.map(function (c, i) {
            return {
              id: 'dt_' + c.id + '_' + (S.hari || 0),
              npcId: c.id,
              nama: c.nama,
              gender: c.gender,
              usia: c.usia,
              kerja: c.kerja,
              bio: c.bio,
              sifat: c.sifat,
              tampilan: c.tampilan,
              jarakKm: 1 + ((S.hari + i * 4) % 9),
              swiped: false
            };
          });
        } else {
          var sudahNm = [];
          for (var i = 0; i < perlu; i++) {
            var nm = (g.KK_NAMA && g.KK_NAMA.acak) ? g.KK_NAMA.acak(S, { gender: lawan, hindari: sudahNm }) : ((lawan === 'cewek' ? 'Nadia' : 'Raka') + ' ' + (i + 1));
            sudahNm.push(nm);
            list.push({
              id: 'dt_' + S.hari + '_' + (R.dating.kandidat.length + i),
              nama: nm,
              gender: lawan,
              usia: 20 + ((S.hari + i * 3) % 10),
              kerja: KERJA_DATING[(S.hari + i) % KERJA_DATING.length],
              bio: BIO_DATING[(S.hari + i) % BIO_DATING.length],
              jarakKm: 1 + ((S.hari + i * 4) % 9),
              swiped: false
            });
          }
        }
        R.dating.kandidat = R.dating.kandidat.concat(list);
      }
    }
    return R.dating.kandidat.filter(function (x) { return !x.swiped; });
  }
  function karismaTotal(S) {
    var R = siapkan(S), k = 0;
    var jm = MEWAH_LIST.filter(function (x) { return x.id === R.mewah.pakaiJam; })[0];
    var pf = MEWAH_LIST.filter(function (x) { return x.id === R.mewah.pakaiParfum; })[0];
    if (jm) k += jm.karisma;
    if (pf) k += pf.karisma;
    if (g.KK_HIDUP && g.KK_HIDUP.karismaFashion) k += g.KK_HIDUP.karismaFashion(S);
    var ef = g.KK_DIRI && g.KK_DIRI.efekHp ? g.KK_DIRI.efekHp(S) : null;
    if (ef) k += Math.round((ef.prestiseBonus || 0) * 60);
    if (g.KK_DIRI && g.KK_DIRI.efekKomputer) k += (g.KK_DIRI.efekKomputer(S).karisma || 0);
    if (g.KK_DIRI && g.KK_DIRI.efekRumah) k += (g.KK_DIRI.efekRumah(S).bonusKarisma || 0);
    var karKnd = 0;
    if (g.KK_RUTE && g.KK_RUTE.infoDampakMobil && S.mobil) karKnd = Math.max(karKnd, g.KK_RUTE.infoDampakMobil(S.mobil).karisma || 0);
    if (g.KK_RUTE && g.KK_RUTE.infoDampakMotor && S.motor) karKnd = Math.max(karKnd, g.KK_RUTE.infoDampakMotor(S.motor).karisma || 0);
    k += karKnd;
    if (S.profil && S.profil.gender === 'cewek' && g.KK_DIRI && g.KK_DIRI.skorKecantikan) {
      k += Math.round(g.KK_DIRI.skorKecantikan(S) * 0.25);
    }
    if (infoBmi(S).status === 'Ideal' || infoBmi(S).status === 'Atletis') k += 10;
    return k;
  }
  function swipeDating(S, id, suka) {
    var R = siapkan(S);
    var inf = infoDating(S);
    if (inf.sisa <= 0) {
      return inf.plusAktif
        ? 'Kuota 60 geser harian Dating Plus hari ini sudah habis. Kembali besok pagi!'
        : 'Kuota 10 geser harian gratis sudah habis! Aktifkan Langganan Dating Plus (Rp149.000/bln) untuk 60 geser setiap hari.';
    }
    var k = (R.dating.kandidat || []).filter(function (x) { return x.id === id; })[0];
    if (!k) return 'Profil sudah lewat.';
    k.swiped = true;
    R.dating.swipeHariIni = (R.dating.swipeHariIni || 0) + 1;
    if (!suka) return { ok: true, match: false, teks: '❌ Swipe kiri ' + k.nama + '. (Sisa ' + Math.max(0, inf.limit - R.dating.swipeHariIni) + ' geser hari ini)' };
    var peluang = Math.min(0.88, 0.32 + karismaTotal(S) * 0.008);
    if (Math.random() < peluang) {
      /* Match! Masuk daftar teman dgn flag dariMeet karena lewat fitur kenalan di APK Chat */
      var sudah = (S.teman || []).some(function (t) { return t.nama === k.nama; });
      if (!sudah && g.KK_TEMAN && g.KK_TEMAN.tambah) {
        var tLahir = (KAL.tgl(S.hari).y - k.usia) + '-05-14';
        g.KK_TEMAN.tambah(S, k.nama, k.gender, 'teman', tLahir, k.tampilan || null, { dariMeet: true, kerja: k.kerja });
        var baru = S.teman[S.teman.length - 1];
        if (baru) { baru.hubungan = 45; baru.perasaan = 48; baru.hb = 55; baru.dariMeet = true; if (k.npcId) baru.npcId = k.npcId; if (k.tampilan) baru.tampilan = k.tampilan; }
      }
      R.dating.matchList.unshift({ nama: k.nama, kerja: k.kerja, hari: S.hari });
      return { ok: true, match: true, teks: '💘 IT\'S A MATCH! ' + k.nama + ' (' + k.kerja + ') langsung masuk daftar Teman/Kontak! Ajak First Date sekarang!' };
    }
    return { ok: true, match: false, teks: '👍 Like terkirim ke ' + k.nama + ', tunggu balasan...' };
  }

  /* ---------- 19. Jam Tangan Mewah & Parfum ---------- */
  function beliMewah(S, id) {
    var R = siapkan(S);
    var it = MEWAH_LIST.filter(function (x) { return x.id === id; })[0];
    if (!it) return 'Produk tidak dikenal.';
    if (R.mewah.milik[id]) return 'Sudah punya ' + it.nama + '.';
    var by = g.KK_UANG.bayarPilihan(S, it.harga, 'Beli ' + it.nama, S._metodeBayar || 'bank');
    if (by !== true) return by;
    R.mewah.milik[id] = { dibeli: S.hari, hargaBeli: it.harga, nilaiSkrg: it.harga };
    if (it.jenis === 'jam') R.mewah.pakaiJam = id; else R.mewah.pakaiParfum = id;
    if (it.harga >= 50000000) catatSejarah(S, '⌚', 'Membeli jam tangan mewah ' + it.nama + ' (' + rp(it.harga) + ').');
    return { ok: true, teks: (it.jenis === 'jam' ? '⌚ ' : '✨ ') + it.nama + ' dibeli & langsung dipakai (+' + it.karisma + ' Karisma)!' };
  }
  function pakaiMewah(S, id) {
    var R = siapkan(S), it = MEWAH_LIST.filter(function (x) { return x.id === id; })[0];
    if (!it || !R.mewah.milik[id]) return 'Belum memiliki item ini.';
    if (it.jenis === 'jam') R.mewah.pakaiJam = id; else R.mewah.pakaiParfum = id;
    return { ok: true, teks: '✨ Sekarang memakai ' + it.nama + ' (+' + it.karisma + ' Karisma).' };
  }
  function jualMewah(S, id) {
    var R = siapkan(S), it = MEWAH_LIST.filter(function (x) { return x.id === id; })[0], st = R.mewah.milik[id];
    if (!it || !st) return 'Tidak dimiliki.';
    var h = Math.round(st.nilaiSkrg || it.harga * 0.7);
    delete R.mewah.milik[id];
    if (R.mewah.pakaiJam === id) R.mewah.pakaiJam = null;
    if (R.mewah.pakaiParfum === id) R.mewah.pakaiParfum = null;
    S.bank.saldo += h;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Jual koleksi: ' + it.nama, jml: h });
    return { ok: true, teks: '💰 ' + it.nama + ' terjual ' + rp(h) + ' ke rekening!' };
  }

  /* ---------- 21. Gizi & Berat Badan Realistis (BMI) ---------- */
  function infoBmi(S) {
    var R = siapkan(S), b = R.bmi;
    var tM = (b.tinggiCm || 168) / 100;
    var bmi = Math.round((b.beratKg / (tM * tM)) * 10) / 10;
    var status = bmi < 18.5 ? 'Kurus' : bmi <= 24.9 ? (S.eko && S.eko.sehat && S.eko.sehat.gymCount >= 4 ? 'Atletis' : 'Ideal') : bmi <= 29.9 ? 'Gemuk' : 'Obesitas';
    return { berat: Math.round(b.beratKg * 10) / 10, tinggi: b.tinggiCm, bmi: bmi, status: status };
  }
  function catatKalori(S, kal, sehat) {
    var R = siapkan(S);
    R.bmi.kaloriHari = (R.bmi.kaloriHari || 0) + (kal || 350);
    if (!sehat && R.bmi.kaloriHari > 2400) R.bmi.beratKg = Math.min(125, R.bmi.beratKg + 0.12);
    else if (sehat && R.bmi.beratKg > 68) R.bmi.beratKg = Math.max(44, R.bmi.beratKg - 0.06);
  }
  function catatMakan(S, id) {
    var berlemak = /goreng|mie|martabak|sate|ayam|rendang|soto|bakso/i.test(String(id || ''));
    catatKalori(S, berlemak ? 580 : 340, !berlemak);
  }
  function olahragaJalanKaki(S, km) {
    var R = siapkan(S);
    R.bmi.beratKg = Math.max(45, Math.round((R.bmi.beratKg - (km || 1) * 0.04) * 100) / 100);
  }

  /* ---------- 22. Jabatan Sosial (Ketua RT / Pengurus Masjid) & Koperasi RT ---------- */
  function daftarKetuaRt(S, jabatan) {
    var R = siapkan(S);
    if (g.KK_VISA && g.KK_VISA.isWargaAsing && g.KK_VISA.isWargaAsing(S)) return 'Jabatan Ketua RT / DKM hanya untuk Warga Negara Indonesia (WNI).';
    if (R.rt.jabatan) return 'Kamu sudah menjabat sebagai ' + R.rt.jabatan + '!';
    if ((S.eko && S.eko.reputasi || 50) < 60) return 'Butuh Reputasi Sosial minimal 60 agar dipercaya warga!';
    R.rt.jabatan = jabatan === 'masjid' ? 'Pengurus DKM Masjid' : 'Ketua RT 04';
    catatSejarah(S, '🏛️', 'Terpilih warga menjabat sebagai ' + R.rt.jabatan + ' (insentif Rp750rb/bln).');
    return { ok: true, teks: '🏅 Selamat! Warga memilihmu jadi ' + R.rt.jabatan + '! Insentif Rp750.000/bulan + Reputasi naik!' };
  }
  function pinjamKoperasiRt(S, nom) {
    var R = siapkan(S);
    if (g.KK_VISA && g.KK_VISA.isWargaAsing && g.KK_VISA.isWargaAsing(S)) return 'Koperasi Simpan Pinjam RT ditutup untuk warga negara asing.';
    nom = Math.max(500000, Math.min(5000000, +nom || 2000000));
    if (R.rt.koperasiUtang > 0) return 'Lunasi dulu pinjaman Koperasi RT sebelumnya (' + rp(R.rt.koperasiUtang) + ').';
    R.rt.koperasiUtang = Math.round(nom * 1.05); /* bunga ringan koperasi 5% flat */
    R.rt.jatuhTempo = (S.hari || 0) + 30;
    S.bank.saldo += nom;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Pinjaman Koperasi Simpan Pinjam RT (Bunga 5%)', jml: nom });
    return { ok: true, teks: '🤝 Pinjaman Koperasi RT cair ' + rp(nom) + ' (bunga ringan 5%, total bayar ' + rp(R.rt.koperasiUtang) + ' dlm 30 hari).' };
  }
  function bayarKoperasiRt(S) {
    var R = siapkan(S);
    if (R.rt.koperasiUtang <= 0) return 'Tidak ada pinjaman aktif di Koperasi RT.';
    var by = g.KK_UANG.bayarPilihan(S, R.rt.koperasiUtang, 'Pelunasan Koperasi Simpan Pinjam RT', S._metodeBayar || 'bank');
    if (by !== true) return by;
    var jml = R.rt.koperasiUtang;
    R.rt.koperasiUtang = 0; R.rt.jatuhTempo = -1;
    return { ok: true, teks: '✅ Pinjaman Koperasi RT (' + rp(jml) + ') LUNAS!' };
  }

  /* ---------- 23. Tanah Kavling Spekulasi Proyek ---------- */
  function daftarKavlingProyek(S) {
    var R = siapkan(S), mgg = Math.floor((S.hari || 0) / 14);
    if (R.kavling.pasarMinggu !== mgg || !R.kavling.tawaran.length) {
      R.kavling.pasarMinggu = mgg;
      R.kavling.tawaran = [
        { id: 'kav_tol_' + mgg, nama: 'Tanah Kavling Pinggir Rencana Exit Tol (200 m²)', harga: 75000000, lamaHari: 90, potensiMin: 2.1, potensiMax: 3.6, ket: 'Isu proyek tol provinsi masuk tahap pembebasan lahan' },
        { id: 'kav_kampus_' + mgg, nama: 'Kavling Dekat Lahan Kampus Negeri Baru (150 m²)', harga: 52000000, lamaHari: 75, potensiMin: 1.8, potensiMax: 3.1, ket: 'Cocok dijual ke pengembang kos mahasiswa nanti' },
        { id: 'kav_bandara_' + mgg, nama: 'Lahan Akses Jalan Lingkar Bandara (300 m²)', harga: 135000000, lamaHari: 120, potensiMin: 2.3, potensiMax: 4.0, ket: 'Spekulasi jangka menengah, potensi cuan hingga 400%!' }
      ];
    }
    return R.kavling.tawaran;
  }
  function beliKavlingProyek(S, idx) {
    var R = siapkan(S), list = daftarKavlingProyek(S), kv = list[+idx];
    if (!kv) return 'Kavling sudah terjual.';
    var by = g.KK_UANG.bayarPilihan(S, kv.harga, 'Beli ' + kv.nama, S._metodeBayar || 'bank');
    if (by !== true) return by;
    R.kavling.milik.push({
      nama: kv.nama, hargaBeli: kv.harga, nilaiSkrg: kv.harga,
      beliHari: S.hari, matangHari: S.hari + kv.lamaHari,
      mult: kv.potensiMin + Math.random() * (kv.potensiMax - kv.potensiMin),
      matang: false
    });
    list.splice(+idx, 1);
    catatSejarah(S, '🗺️', 'Membeli ' + kv.nama + ' (' + rp(kv.harga) + ') untuk spekulasi proyek.');
    return { ok: true, teks: '🗺️ Sertifikat SHM ' + kv.nama + ' sah milikmu! Tunggu proyek jadi (~' + kv.lamaHari + ' hari) untuk cuan 200–400%!' };
  }
  function jualKavlingProyek(S, idx) {
    var R = siapkan(S), kv = R.kavling.milik[+idx];
    if (!kv) return 'Kavling tidak ditemukan.';
    var h = Math.round(kv.nilaiSkrg);
    var cuan = h - kv.hargaBeli;
    R.kavling.milik.splice(+idx, 1);
    S.bank.saldo += h;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Jual ' + kv.nama, jml: h });
    catatSejarah(S, '💎', 'Menjual ' + kv.nama + ' seharga ' + rp(h) + ' (cuan ' + rp(cuan) + ').');
    return { ok: true, teks: '💎 ' + kv.nama + ' terjual ' + rp(h) + ' (' + (cuan >= 0 ? 'CUAN +' : 'Rugi ') + rp(cuan) + ')!' };
  }

  /* ---------- O(1) Tick Harian untuk semua 25 sistem ---------- */
  function gantiHari(S, nLama, nBaru) {
    var R = siapkan(S), kabar = [];
    var tL = KAL.tgl(nLama), tB = KAL.tgl(nBaru);
    var gantiBulan = tL.m !== tB.m;

    /* 1. Kripto 24 jam bergerak harian */
    KRIPTO_LIST.forEach(function (m) {
      var c = R.kripto[m.id];
      if (!c) return;
      /* P196: 2020–19 Nov 2026 harga mengikuti jangkar pasar nyata (rupiah) + gejolak harian */
      var hS = hargaKriptoSejarah(R, m, nBaru);
      if (hS != null) { var lamaK = c.harga || hS; c.harga = hS; c.ubah = Math.round((hS / lamaK - 1) * 1000) / 10; return; }
      if (g.KK_SEJARAH && g.KK_SEJARAH.mulaiPasar && nBaru < (g.KK_SEJARAH.mulaiPasar(m.id) || -1)) return;
      var delta = (Math.random() * 2 - 0.96) * m.vol;
      c.ubah = Math.round(delta * 1000) / 10;
      c.harga = Math.max(Math.round(m.hargaAwal * 0.25), Math.round(c.harga * (1 + delta)));
    });

    var diIndoR = !(g.KK_LN && g.KK_LN.negaraAktif && g.KK_LN.negaraAktif(S) !== 'id');

    /* 2. BBM Langka (hanya di Indonesia — Pertamina) */
    if (diIndoR) {
      if (R.bbmLangka.aktif && nBaru > R.bbmLangka.sampai) {
        R.bbmLangka.aktif = false;
        kabar.push('⛽ Pasokan BBM Pertamina kembali normal di seluruh SPBU.');
      } else if (!R.bbmLangka.aktif && Math.random() < 0.07) {
        R.bbmLangka.aktif = true;
        R.bbmLangka.sampai = nBaru + 1;
        kabar.push('⛽ BERITA: Terjadi antrean panjang & BBM Langka di SPBU! Kesempatan antre jerigen & jual eceran cuan!');
      }
    } else if (R.bbmLangka.aktif) {
      R.bbmLangka.aktif = false;
    }

    /* 3. Bencana Alam Nusantara (Kabut Asap kemarau / Gempa ringan — khusus di Indonesia) */
    var kemarau = (tB.m >= 7 && tB.m <= 10);
    if (diIndoR) {
      if (R.bencana.kabutAsap) {
        if (Math.random() < 0.45) { R.bencana.kabutAsap = false; kabar.push('🌤️ Kabut asap karhutla mulai reda, udara kembali bersih.'); }
        else if ((R.bencana.maskerN95 || 0) > 0) { R.bencana.maskerN95--; }
        else if (S.diri) { S.diri.kesehatan = Math.max(15, (S.diri.kesehatan || 100) - 6); kabar.push('🌫️ Kabut asap tebal & kamu tidak pakai Masker N95! Kesehatan -6%.'); }
      } else if (kemarau && Math.random() < 0.08) {
        R.bencana.kabutAsap = true;
        kabar.push('🌫️ PERINGATAN: Kabut Asap Karhutla menyelimuti wilayah! Siapkan Masker N95.');
      }
      if (Math.random() < 0.012) {
        R.bencana.gempaHari = nBaru;
        kabar.push('🌋 BMKG: Gempa bumi ringan M4,8 terasa sebentar, tidak berpotensi tsunami.');
      }
    } else if (R.bencana.kabutAsap) {
      R.bencana.kabutAsap = false;
    }

    /* 4. PDAM mati (khusus di Indonesia) */
    var P = R.pdam, kapAir = P.torenL || 150, pakaiAir1 = pakaiAirHari(S);
    if (diIndoR) {
      if (P.mati && nBaru > P.sampai) {
        P.mati = false;
        kabar.push('🚰 Air PDAM mengalir lagi.' + (kosAir(S) ? '' : ' Toren terisi kembali.'));
      } else if (!P.mati && Math.random() < (kemarau ? 0.08 : 0.015)) {
        P.mati = true; P.sampai = nBaru + (kemarau ? 1 + Math.floor(Math.random() * 3) : Math.floor(Math.random() * 2));
        if (!kosAir(S)) {
          var sisaHr = P.sumur ? null : Math.floor(Math.min(kapAir, P.isi) / pakaiAir1 * 10) / 10;
          kabar.push('🚰 Air PDAM mati!' + (P.sumur ? ' Sumur bormu masih mengalir.' : ' Stok air cukup ±' + sisaHr + ' hari. Beli air tangki di menu Listrik & Air.'));
        } else kabar.push('🚰 Air PDAM mati. Pemilik kos menyalakan pompa cadangan.');
      }
      if (P.sumur || !P.mati) P.isi = kapAir;
      else if (!kosAir(S)) {
        P.isi = Math.max(0, P.isi - pakaiAir1);
        if (P.isi <= 0) kabar.push('🚰 Air di rumah HABIS dan PDAM masih mati. Beli air tangki agar bisa mandi.');
      }
    } else {
      P.mati = false;
      P.isi = kapAir;
    }

    /* 4d. Lingkungan RT & perawatan elektronik (P477: RT/Mudik/Event lokal hanya di Indonesia) */
    if (diIndoR) tickLingkungan(S, nBaru, kabar, tB);
    tickElek(S, nBaru, kabar);
    if (diIndoR) tickAcara(S, nBaru, kabar);
    if (diIndoR) tickMudik(S, nBaru, kabar, tB);
    if (diIndoR) tickEventKota(S, nBaru, kabar);
    tickHewan(S, nBaru, kabar);
    if (diIndoR) tickKonflik(S, nBaru, kabar);

    /* 4c. Pandemi, hama & DBD (P475: DBD tropis hanya di Indonesia) */
    tickPandemi(S, nBaru, kabar);
    if (diIndoR) tickHama(S, nBaru, kabar, tB.m >= 11 || tB.m <= 3);

    /* 4b. Pengingat imunisasi anak (P473) */
    tickImun(S, nBaru, kabar);

    /* 5. Utang teman: permintaan baru + jatuh tempo (P471) */
    tickUtangTeman(S, R, nBaru, kabar);
    buatPermintaanUtang(S, R, nBaru, kabar);

    /* 6. Kavling proyek matang → nilai melonjak 200-400% */
    R.kavling.milik.forEach(function (kv) {
      if (!kv.matang && nBaru >= kv.matangHari) {
        kv.matang = true;
        kv.nilaiSkrg = Math.round(kv.hargaBeli * kv.mult / 100000) * 100000;
        kabar.push('🏗️ PROYEK JADI! Nilai ' + kv.nama + ' melonjak jadi ' + rp(kv.nilaiSkrg) + '!');
      } else if (!kv.matang) {
        kv.nilaiSkrg = Math.round(kv.nilaiSkrg * 1.004);
      }
    });

    /* 7. Reset kalori harian + evaluasi berat badan */
    if ((R.bmi.kaloriHari || 0) < 900) R.bmi.beratKg = Math.max(44, R.bmi.beratKg - 0.08);
    R.bmi.kaloriHari = 0;

    /* 8. Ganti Bulan: JHT BPJS, Franchise Profit, Insentif RT, Asuransi Swasta, Apresiasi Rolex */
    if (gantiBulan) {
      if (S.karier && S.karier.id && g.KK_HIDUP && g.KK_HIDUP.KARIER_TETAP) {
        var kjJht = g.KK_HIDUP.KARIER_TETAP.filter(function (x) { return x.id === S.karier.id; })[0];
        var gajiJht = kjJht ? ((g.KK_KARIER && g.KK_KARIER.gajiPokokLevel) ? g.KK_KARIER.gajiPokokLevel(S, kjJht) : kjJht.gaji) : 0;
        if (gajiJht > 0) {
          var iuranJht = Math.round(gajiJht * 0.057);
          R.jht.saldo = (R.jht.saldo || 0) + iuranJht;
          R.jht.kontrakBln = (R.jht.kontrakBln || 0) + 1;
          /* Risiko kecil PHK efisiensi (2.5%/bln setelah 6 bln) lengkap pesangon */
          if (R.jht.kontrakBln >= 6 && Math.random() < 0.025) {
            var pesangon = Math.round(gajiJht * 2.5);
            S.bank.saldo += pesangon;
            S.bank.mutasi.unshift({ n: nBaru, ket: 'Pesangon PHK Efisiensi Perusahaan', jml: pesangon });
            S.karier.id = null; R.jht.phkRiwayat++;
            kabar.push('📉 PHK Efisiensi perusahaan! Kamu menerima pesangon ' + rp(pesangon) + ' & bisa mencairkan JHT (' + rp(R.jht.saldo) + ').');
          }
        }
      }
      /* P246 (Poin 6): Profit Franchise dinamis naik-turun & tertahan di kas franchise masing-masing */
      R.franchiseKas = R.franchiseKas || {};
      var totFran = 0;
      FRANCHISE_LIST.forEach(function (f) {
        var qty = R.franchise[f.id] || 0;
        if (qty > 0) {
          var fluk = 0.55 + Math.random() * 0.90;
          var profitF = Math.round(qty * f.labaBln * fluk / 10000) * 10000;
          R.franchiseKas[f.id] = (R.franchiseKas[f.id] || 0) + profitF;
          totFran += profitF;
        }
      });
      if (totFran > 0) {
        kabar.push('🏢 Bagi hasil Franchise bulan ini +' + rp(totFran) + ' tertahan di Kas Franchise (ambil sendiri di menu Bisnis → Franchise).');
      }
      if (R.rt.jabatan) {
        S.bank.saldo += 750000;
        S.bank.mutasi.unshift({ n: nBaru, ket: 'Insentif Bulanan ' + R.rt.jabatan, jml: 750000 });
        kabar.push('🏅 Insentif ' + R.rt.jabatan + ' Rp750.000 masuk rekening.');
      }
      if (R.asuransi.aktif) {
        if (S.bank.saldo >= R.asuransi.premi) {
          S.bank.saldo -= R.asuransi.premi;
          S.bank.mutasi.unshift({ n: nBaru, ket: 'Autodebet Premi Asuransi Swasta VIP', jml: -R.asuransi.premi });
        } else {
          R.asuransi.aktif = false;
          kabar.push('🛡️ Polis Asuransi Swasta VIP nonaktif karena saldo rekening kurang untuk autodebet.');
        }
      }
      /* Apresiasi bulanan jam tangan mewah */
      MEWAH_LIST.forEach(function (m) {
        if (m.naikThn > 0 && R.mewah.milik[m.id]) {
          R.mewah.milik[m.id].nilaiSkrg = Math.round((R.mewah.milik[m.id].nilaiSkrg || m.harga) * (1 + m.naikThn / 12));
        }
      });
    }

    /* P675: Penuaan kalender harian komponen kendaraan (aki ~2,2 thn, oli ~1,5 thn, wiper ~1,7 thn, lampu 3-7 thn!) */
    penuaanKomponenHarian(S, Math.max(1, (nBaru || 0) - (nLama || 0)));

    /* Event Budaya hari ini */
    var ev = infoEventBudaya(S);
    if (ev) kabar.push('🎉 HARI INI: ' + ev.nama + '!');
    if (g.KK_SG) kabar = kabar.concat(g.KK_SG.gantiHari(S, nLama, nBaru));
    if (g.KK_LN) kabar = kabar.concat(g.KK_LN.gantiHari(S, nLama, nBaru));
    return kabar;
  }

  g.KK_REAL = {
    siapkan: siapkan, catatSejarah: catatSejarah, gantiHari: gantiHari,
    POI_LOKAL: POI_LOKAL, daftarTujuanPeta: daftarTujuanPeta, pergiBebas: pergiBebas, gambarPetaMini: gambarPetaMini, gambarPetaRute: gambarPetaRute,
    daftarBarcodeMyPertamina: daftarBarcodeMyPertamina, beliBbmEceran: beliBbmEceran, jualBbmEceran: jualBbmEceran,
    KOMPONEN_DETAIL: KOMPONEN_DETAIL, daftarKomponenKendaraan: daftarKomponenKendaraan, penuaanKomponenHarian: penuaanKomponenHarian,
    catatAusPerjalanan: catatAusPerjalanan, bilasHujanKendaraan: bilasHujanKendaraan, levelKotor: levelKotor, labelKotor: labelKotor, rawatDetailKnd: rawatDetailKnd, gantiOliPilihan: gantiOliPilihan,
    MERK_OLI_MOBIL: MERK_OLI_MOBIL, MERK_OLI_MOTOR: MERK_OLI_MOTOR, daftarMerkOli: daftarMerkOli, cariMerkOli: cariMerkOli, gantiOliMerk: gantiOliMerk,
    kulinerDaerah: kulinerDaerah, beliKulinerDaerah: beliKulinerDaerah,
    beliMaskerN95: beliMaskerN95,
    pinjamkanTeman: pinjamkanTeman, tolakPinjamanTeman: tolakPinjamanTeman, tagihUtangTeman: tagihUtangTeman, ikhlaskanUtang: ikhlaskanUtang, pinjamKeTeman: pinjamKeTeman, bayarUtangKeTeman: bayarUtangKeTeman,
    klaimJht: klaimJht, kerjakanSkripsi: kerjakanSkripsi, liveStreaming: liveStreaming,
    FRANCHISE_LIST: FRANCHISE_LIST, beliFranchise: beliFranchise, tarikKasFranchise: tarikKasFranchise,
    buatPrenup: buatPrenup, toggleAsuransiSwasta: toggleAsuransiSwasta,
    KRIPTO_LIST: KRIPTO_LIST, beliKripto: beliKripto, jualKripto: jualKripto,
    LUAR_NEGERI_LIST: LUAR_NEGERI_LIST, buatPaspor: buatPaspor, tripLuarNegeri: tripLuarNegeri,
    infoEventBudaya: infoEventBudaya, faktorEventBudaya: faktorEventBudaya, lomba17Agustus: lomba17Agustus,
    DAYA_PLN: DAYA_PLN, infoDayaPln: infoDayaPln, tambahDayaPln: tambahDayaPln,
    pasangTorenSumur: pasangTorenSumur, beliAirTangki: beliAirTangki, pasangSumurBor: pasangSumurBor, infoLingkungan: infoLingkungan, ikutKerjaBakti: ikutKerjaBakti, infoAcara: infoAcara, infoMudik: infoMudik, infoEventKota: infoEventKota, nontonEvent: nontonEvent, infoHewanVet: infoHewanVet, rawatHewan: rawatHewan, infoKonflik: infoKonflik, baikan: baikan, pesanTiketMudik: pesanTiketMudik, daftarMudikGratis: daftarMudikGratis, berangkatMudik: berangkatMudik, pulangKampung: pulangKampung, kegiatanKampung: kegiatanKampung, sedangDiKampung: sedangDiKampung, laranganMudik: laranganMudik, hadiriAcara: hadiriAcara, infoAcaraAnak: infoAcaraAnak, adakanAcaraAnak: adakanAcaraAnak, bayarPenggantiKb: bayarPenggantiKb, infoElek: infoElek, servisAc: servisAc, perbaikiElek: perbaikiElek, fasePandemi: fasePandemi, faktorPandemi: faktorPandemi, isolasiCovid: isolasiCovid, hargaMasker: hargaMasker, beliMasker: beliMasker, infoVaksin: infoVaksin, vaksinCovid: vaksinCovid, OBAT_HAMA: OBAT_HAMA, infoHama: infoHama, pakaiObatHama: pakaiObatHama, JADWAL_IMUN: JADWAL_IMUN, infoImun: infoImun, imunTelat: imunTelat, imunisasiAnak: imunisasiAnak, TOREN_LIST: TOREN_LIST, SUMUR_BOR: SUMUR_BOR, AIR_TANGKI: AIR_TANGKI, hargaAir: hargaAir, infoAir: infoAir, pakaiAir: pakaiAir, kosAir: kosAir,
    daftarDating: daftarDating, infoDating: infoDating, langgananDatingPlus: langgananDatingPlus, swipeDating: swipeDating, karismaTotal: karismaTotal,
    MEWAH_LIST: MEWAH_LIST, beliMewah: beliMewah, pakaiMewah: pakaiMewah, jualMewah: jualMewah,
    infoBmi: infoBmi, catatMakan: catatMakan, olahragaJalanKaki: olahragaJalanKaki,
    daftarKetuaRt: daftarKetuaRt, pinjamKoperasiRt: pinjamKoperasiRt, bayarKoperasiRt: bayarKoperasiRt,
    daftarKavlingProyek: daftarKavlingProyek, beliKavlingProyek: beliKavlingProyek, jualKavlingProyek: jualKavlingProyek
  };
})(window);
