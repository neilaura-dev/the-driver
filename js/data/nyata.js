/* nyata.js — semua nama, merek, dan angka dunia nyata dikumpulkan di sini.
   Saat game dijual, nama-nama asli cukup diganti di berkas ini saja.
   Sumber angka: dokumen "Rancangan Game Kopi Kontainer", bagian Sumber. */
/* Fitur yang disembunyikan sementara dari game (data tetap ada, tinggal ubah true/false). */
(function (g) {
  g.FITUR_SEMBUNYI = { kapal: true, ekspedisi: true };
  g.FITUR_TAMPIL = function (k) { return !(g.FITUR_SEMBUNYI && g.FITUR_SEMBUNYI[k]); };
})(typeof window !== 'undefined' ? window : globalThis);
(function (g) {
  'use strict';
  g.KK_NYATA = {
    namaHari: ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'],
    hariSingkat: ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'],
    namaBulan: ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'],

    /* 38 Ibu Kota Provinsi Indonesia (UMK/UMP 2026 berlaku 1 Januari 2026, harga kos, makan & BBM nyata per wilayah) */
    kota: [
      /* Sumatera (10 provinsi) */
      { id: 'bandaaceh', nama: 'Banda Aceh', provinsi: 'Aceh', pulau: 'Sumatera', umk: 4070000, bbm: 'sumatera', kos: 550000, makan: 16000, ppj: 0.03, hargaKopi: 1, zona: 1 },
      { id: 'medan', nama: 'Medan', provinsi: 'Sumatera Utara', pulau: 'Sumatera', umk: 4335198, bbm: 'sumatera', kos: 550000, makan: 15000, ppj: 0.03, hargaKopi: 1, zona: 1 },
      { id: 'padang', nama: 'Padang', provinsi: 'Sumatera Barat', pulau: 'Sumatera', umk: 3180000, bbm: 'sumatera', kos: 520000, makan: 15000, ppj: 0.03, hargaKopi: 0.95, zona: 1 },
      { id: 'pekanbaru', nama: 'Pekanbaru', provinsi: 'Riau', pulau: 'Sumatera', umk: 3998179, bbm: 'sumatera', kos: 600000, makan: 16000, ppj: 0.03, hargaKopi: 1, zona: 1 },
      { id: 'tanjungpinang', nama: 'Tanjung Pinang', provinsi: 'Kepulauan Riau', pulau: 'Sumatera', umk: 3890000, bbm: 'sumatera', kos: 650000, makan: 18000, ppj: 0.03, hargaKopi: 1.05, zona: 1 },
      { id: 'jambi', nama: 'Kota Jambi', provinsi: 'Jambi', pulau: 'Sumatera', umk: 3868963, bbm: 'sumatera', kos: 650000, makan: 15000, ppj: 0.03, hargaKopi: 0.95, zona: 1 },
      { id: 'bengkulu', nama: 'Bengkulu', provinsi: 'Bengkulu', pulau: 'Sumatera', umk: 2920000, bbm: 'sumatera', kos: 500000, makan: 14000, ppj: 0.03, hargaKopi: 0.95, zona: 1 },
      { id: 'palembang', nama: 'Palembang', provinsi: 'Sumatera Selatan', pulau: 'Sumatera', umk: 4160000, bbm: 'sumatera', kos: 600000, makan: 16000, ppj: 0.03, hargaKopi: 1, zona: 1 },
      { id: 'pangkalpinang', nama: 'Pangkalpinang', provinsi: 'Kep. Bangka Belitung', pulau: 'Sumatera', umk: 4100000, bbm: 'sumatera', kos: 620000, makan: 17000, ppj: 0.03, hargaKopi: 1, zona: 1 },
      { id: 'lampung', nama: 'Bandar Lampung', provinsi: 'Lampung', pulau: 'Sumatera', umk: 3520000, bbm: 'sumatera', kos: 550000, makan: 15000, ppj: 0.03, hargaKopi: 0.95, zona: 1 },
      /* Jawa (6 provinsi) */
      { id: 'serang', nama: 'Serang', provinsi: 'Banten', pulau: 'Jawa', umk: 4680000, bbm: 'jawa', kos: 650000, makan: 16000, ppj: 0.03, hargaKopi: 1, zona: 1 },
      { id: 'jakarta', nama: 'Jakarta', provinsi: 'DKI Jakarta', pulau: 'Jawa', umk: 5729876, bbm: 'jawa', kos: 910000, makan: 20000, ppj: 0.024, hargaKopi: 1.15, zona: 2 },
      { id: 'bandung', nama: 'Bandung', provinsi: 'Jawa Barat', pulau: 'Jawa', umk: 4760000, bbm: 'jawa', kos: 750000, makan: 16000, ppj: 0.03, hargaKopi: 1.05, zona: 1 },
      { id: 'semarang', nama: 'Semarang', provinsi: 'Jawa Tengah', pulau: 'Jawa', umk: 3680000, bbm: 'jawa', kos: 600000, makan: 14000, ppj: 0.03, hargaKopi: 1, zona: 1 },
      { id: 'yogyakarta', nama: 'Yogyakarta', provinsi: 'DI Yogyakarta', pulau: 'Jawa', umk: 2820000, bbm: 'jawa', kos: 550000, makan: 13000, ppj: 0.03, hargaKopi: 0.95, zona: 1 },
      { id: 'surabaya', nama: 'Surabaya', provinsi: 'Jawa Timur', pulau: 'Jawa', umk: 5280000, bbm: 'jawa', kos: 750000, makan: 17000, ppj: 0.03, hargaKopi: 1.1, zona: 2 },
      /* Bali & Nusa Tenggara (3 provinsi) */
      { id: 'denpasar', nama: 'Denpasar', provinsi: 'Bali', pulau: 'Bali & Nusa Tenggara', umk: 3510000, bbm: 'jawa', kos: 750000, makan: 18000, ppj: 0.03, hargaKopi: 1.15, zona: 2 },
      { id: 'mataram', nama: 'Mataram', provinsi: 'Nusa Tenggara Barat', pulau: 'Bali & Nusa Tenggara', umk: 3040000, bbm: 'sumatera', kos: 550000, makan: 15000, ppj: 0.03, hargaKopi: 1, zona: 1 },
      { id: 'kupang', nama: 'Kupang', provinsi: 'Nusa Tenggara Timur', pulau: 'Bali & Nusa Tenggara', umk: 2560000, bbm: 'sumatera', kos: 550000, makan: 16000, ppj: 0.03, hargaKopi: 1, zona: 1 },
      /* Kalimantan (5 provinsi) */
      { id: 'pontianak', nama: 'Pontianak', provinsi: 'Kalimantan Barat', pulau: 'Kalimantan', umk: 3250000, bbm: 'sumatera', kos: 600000, makan: 16000, ppj: 0.03, hargaKopi: 1, zona: 1 },
      { id: 'palangkaraya', nama: 'Palangka Raya', provinsi: 'Kalimantan Tengah', pulau: 'Kalimantan', umk: 3650000, bbm: 'sumatera', kos: 650000, makan: 18000, ppj: 0.03, hargaKopi: 1, zona: 1 },
      { id: 'banjarbaru', nama: 'Banjarbaru', provinsi: 'Kalimantan Selatan', pulau: 'Kalimantan', umk: 3820000, bbm: 'sumatera', kos: 650000, makan: 17000, ppj: 0.03, hargaKopi: 1, zona: 1 },
      { id: 'samarinda', nama: 'Samarinda', provinsi: 'Kalimantan Timur', pulau: 'Kalimantan', umk: 3960000, bbm: 'sumatera', kos: 750000, makan: 19000, ppj: 0.03, hargaKopi: 1.08, zona: 2 },
      { id: 'tanjungselor', nama: 'Tanjung Selor', provinsi: 'Kalimantan Utara', pulau: 'Kalimantan', umk: 3680000, bbm: 'sumatera', kos: 700000, makan: 19000, ppj: 0.03, hargaKopi: 1.05, zona: 1 },
      /* Sulawesi (6 provinsi) */
      { id: 'manado', nama: 'Manado', provinsi: 'Sulawesi Utara', pulau: 'Sulawesi', umk: 4050000, bbm: 'sumatera', kos: 650000, makan: 18000, ppj: 0.03, hargaKopi: 1.05, zona: 1 },
      { id: 'gorontalo', nama: 'Gorontalo', provinsi: 'Gorontalo', pulau: 'Sulawesi', umk: 3420000, bbm: 'sumatera', kos: 550000, makan: 16000, ppj: 0.03, hargaKopi: 0.95, zona: 1 },
      { id: 'palu', nama: 'Palu', provinsi: 'Sulawesi Tengah', pulau: 'Sulawesi', umk: 3580000, bbm: 'sumatera', kos: 600000, makan: 17000, ppj: 0.03, hargaKopi: 1, zona: 1 },
      { id: 'mamuju', nama: 'Mamuju', provinsi: 'Sulawesi Barat', pulau: 'Sulawesi', umk: 3320000, bbm: 'sumatera', kos: 550000, makan: 16000, ppj: 0.03, hargaKopi: 0.95, zona: 1 },
      { id: 'makassar', nama: 'Makassar', provinsi: 'Sulawesi Selatan', pulau: 'Sulawesi', umk: 4130000, bbm: 'sumatera', kos: 650000, makan: 17000, ppj: 0.03, hargaKopi: 1.05, zona: 1 },
      { id: 'kendari', nama: 'Kendari', provinsi: 'Sulawesi Tenggara', pulau: 'Sulawesi', umk: 3530000, bbm: 'sumatera', kos: 600000, makan: 17000, ppj: 0.03, hargaKopi: 1, zona: 1 },
      /* Maluku (2 provinsi) */
      { id: 'ambon', nama: 'Ambon', provinsi: 'Maluku', pulau: 'Maluku & Papua', umk: 3350000, bbm: 'timur', kos: 650000, makan: 19000, ppj: 0.03, hargaKopi: 1.05, zona: 1 },
      { id: 'sofifi', nama: 'Sofifi', provinsi: 'Maluku Utara', pulau: 'Maluku & Papua', umk: 3620000, bbm: 'timur', kos: 650000, makan: 20000, ppj: 0.03, hargaKopi: 1.05, zona: 1 },
      /* Papua (6 provinsi) */
      { id: 'sorong', nama: 'Sorong', provinsi: 'Papua Barat Daya', pulau: 'Maluku & Papua', umk: 3850000, bbm: 'timur', kos: 750000, makan: 22000, ppj: 0.03, hargaKopi: 1.15, zona: 2 },
      { id: 'manokwari', nama: 'Manokwari', provinsi: 'Papua Barat', pulau: 'Maluku & Papua', umk: 3840000, bbm: 'timur', kos: 750000, makan: 22000, ppj: 0.03, hargaKopi: 1.15, zona: 2 },
      { id: 'nabire', nama: 'Nabire', provinsi: 'Papua Tengah', pulau: 'Maluku & Papua', umk: 4550000, bbm: 'timur', kos: 800000, makan: 24000, ppj: 0.03, hargaKopi: 1.2, zona: 2 },
      { id: 'wamena', nama: 'Wamena', provinsi: 'Papua Pegunungan', pulau: 'Maluku & Papua', umk: 4550000, bbm: 'timur', kos: 850000, makan: 28000, ppj: 0.03, hargaKopi: 1.25, zona: 2 },
      { id: 'merauke', nama: 'Merauke', provinsi: 'Papua Selatan', pulau: 'Maluku & Papua', umk: 4550000, bbm: 'timur', kos: 800000, makan: 24000, ppj: 0.03, hargaKopi: 1.2, zona: 2 },
      { id: 'jayapura', nama: 'Jayapura', provinsi: 'Papua', pulau: 'Maluku & Papua', umk: 4560000, bbm: 'timur', kos: 850000, makan: 25000, ppj: 0.03, hargaKopi: 1.2, zona: 2 }
    ],

    /* penyedia dompet digital / QRIS merchant asli Indonesia beserta kebijakan transfer ke bank 2026 */
    qris: [
      { id: 'gopay', nama: 'GoPay', app: 'GoBiz', warna: '#00aed6', gratis: 100, biayaLebih: 0, transfer: 'Gratis transfer ke bank s/d 100×/bln (kebijakan resmi GoPay)' },
      { id: 'dana', nama: 'DANA', app: 'DANA Bisnis', warna: '#118eea', gratis: 10, biayaLebih: 2500, transfer: 'Gratis transfer ke bank 10×/bln, setelahnya Rp2.500 (BI-FAST)' },
      { id: 'shopeepay', nama: 'ShopeePay', app: 'ShopeePay Merchant', warna: '#ee4d2d', gratis: Infinity, biayaLebih: 0, transfer: 'Gratis transfer ke bank tanpa batas bulanan' },
      { id: 'ovo', nama: 'OVO', app: 'OVO Merchant', warna: '#4c3494', gratis: 0, biayaLebih: 2500, transfer: 'Transfer ke bank Rp2.500/transaksi (aturan resmi OVO)' },
      { id: 'linkaja', nama: 'LinkAja', app: 'LinkAja Merchant', warna: '#e82529', gratis: 0, biayaLebih: 2500, transfer: 'Dompet digital BUMN · Transfer antarbank Rp2.500/transaksi' },
      { id: 'astrapay', nama: 'AstraPay', app: 'AstraPay Merchant', warna: '#005aab', gratis: 0, biayaLebih: 2500, transfer: 'Dompet digital Astra · Transfer ke bank Rp2.500/transaksi' }
    ],

    /* 10 bank populer Indonesia dengan kebijakan admin bulanan, batas transfer & kuota transfer gratis asli 2026 */
    bank: [
      { id: 'bca', nama: 'BCA', app: 'BCA mobile', warna: '#0060af', admin: 17000, batasTransfer: 100e6, ket: 'Tahapan BCA Blue · Admin Rp17.000/bln · BI-FAST Rp2.500 · Limit Rp100jt/hari' },
      { id: 'bri', nama: 'BRI', app: 'BRImo', warna: '#00529c', admin: 15500, batasTransfer: 50e6, ket: 'BritAma Classic · Admin Rp15.500/bln · BI-FAST Rp2.500 · Limit Rp50jt/hari' },
      { id: 'bni', nama: 'BNI', app: 'wondr by BNI', warna: '#f15a23', admin: 16000, batasTransfer: 50e6, ket: 'Taplus Silver · Admin Rp16.000/bln · BI-FAST Rp2.500 · Limit Rp50jt/hari' },
      { id: 'mandiri', nama: 'Mandiri', app: "Livin' by Mandiri", warna: '#003d79', admin: 17000, batasTransfer: 25e6, ket: 'Mandiri Tabungan Silver · Admin Rp17.000/bln · Limit Rp25jt/hari' },
      { id: 'seabank', nama: 'SeaBank', app: 'SeaBank', warna: '#f37021', admin: 0, batasTransfer: 0, gratisTransfer: 100,
        ket: 'Bank digital bebas admin · Transfer gratis 100×/bln · Tunai di Indomaret Rp5.000',
        tunai: { tempat: 'Indomaret', biaya: 5000, min: 50000, maks: 1000000, tarikHarian: 5000000 } },
      { id: 'bsi', nama: 'BSI', app: 'BYOND by BSI', warna: '#00a39d', admin: 10000, batasTransfer: 50e6, ket: 'Easy Mudharabah Syariah · Admin Rp10.000/bln · BI-FAST Rp2.500 · Limit Rp50jt/hari' },
      { id: 'cimb', nama: 'CIMB Niaga', app: 'OCTO Mobile', warna: '#7b001e', admin: 17500, batasTransfer: 100e6, gratisTransfer: 20, ket: 'Xtra Savers · Admin Rp17.500/bln · Gratis BI-FAST 20×/bln · Limit Rp100jt/hari' },
      { id: 'jago', nama: 'Bank Jago', app: 'Jago', warna: '#f7a600', admin: 0, batasTransfer: 100e6, gratisTransfer: 25, ket: 'Bank digital bebas admin · Gratis transfer 25×/bln · ATM Visa/GPN · Limit Rp100jt/hari' },
      { id: 'permata', nama: 'PermataBank', app: 'Permata ME', warna: '#63a70a', admin: 17500, batasTransfer: 100e6, gratisTransfer: 10, ket: 'PermataME · Admin Rp17.500/bln · Gratis BI-FAST 10×/bln · Limit Rp100jt/hari' },
      { id: 'danamon', nama: 'Danamon', app: 'D-Bank PRO', warna: '#f28c00', admin: 16500, batasTransfer: 100e6, gratisTransfer: 10, ket: 'Danamon Lebih PRO · Admin Rp16.500/bln · Gratis BI-FAST 10×/bln · Limit Rp100jt/hari' }
    ],

    /* Opsi kustomisasi karakter lengkap Indonesia (wajah, warna kulit, rambut, mata, mulut, agama & suku/etnis) */
    karakterOpsi: {
      kulit: [
        { id: 'putih', nama: 'Putih Cerah', hex: '#fff7f2', bayang: '#ead2c4' },
        { id: 'putih_asia', nama: 'Putih Asia', hex: '#fff7f2', bayang: '#ead2c4' },
        { id: 'kuning', nama: 'Putih Langsat', hex: '#fdf3eb', bayang: '#e8cbb9' },
        { id: 'cerah', nama: 'Putih Gading', hex: '#fcefe6', bayang: '#e3c3b0' },
        { id: 'sawo', nama: 'Putih Pualam', hex: '#fbe7dc', bayang: '#dcb9a6' }
      ],
      warnaRambut: [
        { id: 'hitam', nama: 'Hitam Pekat', hex: '#1c1817', kilau: '#3e3533' },
        { id: 'coklatTua', nama: 'Cokelat Tua', hex: '#3d251b', kilau: '#684434' },
        { id: 'coklat', nama: 'Kastanye', hex: '#6c3e26', kilau: '#9c6344' },
        { id: 'pirang', nama: 'Pirang Madu', hex: '#b88848', kilau: '#dcb071' },
        { id: 'merah', nama: 'Burgundy', hex: '#782625', kilau: '#a84442' },
        { id: 'abu', nama: 'Ash Silver', hex: '#6f7782', kilau: '#9da5b0' }
      ],
      rambutCowok: [
        { id: 'rapi', nama: 'Belah Samping Rapi' },
        { id: 'undercut', nama: 'Undercut Modern' },
        { id: 'crew', nama: 'Crew Cut Maskulin' },
        { id: 'buzz', nama: 'Cepak Tentara (Buzz)' },
        { id: 'pompadour', nama: 'Pompadour Tegas' },
        { id: 'spiky', nama: 'Spiky Pendek' },
        { id: 'sidepart', nama: 'Side Part Eksekutif' },
        { id: 'koma', nama: 'Comma Hair Pendek' },
        { id: 'peci', nama: 'Peci Hitam' },
        { id: 'quiff', nama: 'Quiff Klasik' },
        { id: 'fauxhawk', nama: 'Faux Hawk Rapi' },
        { id: 'frenchcrop', nama: 'French Crop' },
        { id: 'taperfade', nama: 'Taper Fade' },
        { id: 'midfade', nama: 'Mid Fade Rapi' },
        { id: 'highfade', nama: 'High Fade Tegas' },
        { id: 'burstfade', nama: 'Burst Fade' },
        { id: 'slickback', nama: 'Slick Back Klimis' },
        { id: 'combover', nama: 'Comb Over Rapi' },
        { id: 'ivyleague', nama: 'Ivy League' },
        { id: 'caesar', nama: 'Caesar Cut' },
        { id: 'texturedcrop', nama: 'Textured Crop' },
        { id: 'flattop', nama: 'Flat Top Maskulin' },
        { id: 'mohawk_rapi', nama: 'Mohawk Pendek Rapi' },
        { id: 'curtain_rapi', nama: 'Curtain Pendek' },
        { id: 'twoblock', nama: 'Two-Block Rapi' },
        { id: 'twoblock_tex', nama: 'Two-Block Bertekstur' },
        { id: 'broflow', nama: 'Bro Flow Pendek' },
        { id: 'waves360', nama: 'Waves 360' },
        { id: 'afro_pendek', nama: 'Afro Pendek Rapi' },
        { id: 'edgar', nama: 'Edgar Cut' },
        { id: 'dropfade', nama: 'Drop Fade' },
        { id: 'razorpart', nama: 'Razor Part' },
        { id: 'messy_fringe', nama: 'Messy Fringe Pendek' },
        { id: 'spiky_fade', nama: 'Spiky Fade' },
        { id: 'pomp_fade', nama: 'Pompadour Fade' },
        { id: 'quiff_fade', nama: 'Quiff Fade' },
        { id: 'side_sweep', nama: 'Side Sweep Maskulin' },
        { id: 'brush_up', nama: 'Brush Up Tegas' },
        { id: 'military_high', nama: 'Military High & Tight' },
        { id: 'skin_fade', nama: 'Skin Fade' },
        { id: 'temple_fade', nama: 'Temple Fade' },
        { id: 'low_fade', nama: 'Low Fade Klasik' },
        { id: 'shadow_fade', nama: 'Shadow Fade' },
        { id: 'classic_taper', nama: 'Classic Taper' },
        { id: 'executive_slick', nama: 'Executive Slick' },
        { id: 'preppy_part', nama: 'Preppy Part' },
        { id: 'sporty_crop', nama: 'Sporty Crop' },
        { id: 'kopiah_putih', nama: 'Kopiah Putih' },
        { id: 'blangkon_rapi', nama: 'Blangkon Jawa' },
        { id: 'kupluk_santai', nama: 'Topi Kupluk Santai' }
      ],
      rambutCewek: [
        { id: 'panjang', nama: 'Panjang Lurus' },
        { id: 'gelombang', nama: 'Bergelombang' },
        { id: 'bob', nama: 'Bob Pendek' },
        { id: 'sebahu', nama: 'Sebahu Rapi' },
        { id: 'kuncir', nama: 'Kuncir Kuda' },
        { id: 'poni', nama: 'Poni Manis' },
        { id: 'hijab', nama: 'Hijab Modern' },
        { id: 'wolfcut', nama: 'Sebahu Wolfcut' },
        { id: 'hime', nama: 'Hime Cut Elegan' },
        { id: 'twintail', nama: 'Twin-Tails Tinggi' },
        { id: 'kepang', nama: 'Kepang Samping' },
        { id: 'bun', nama: 'Messy Bun Atas' },
        { id: 'sebahu_kuncir_ka', nama: 'Sebahu Kuncir Kanan' },
        { id: 'sebahu_kuncir_ki', nama: 'Sebahu Kuncir Kiri' },
        { id: 'sebahu_belah', nama: 'Sebahu Belah Tengah' },
        { id: 'sebahu_side', nama: 'Sebahu Side-Swept' },
        { id: 'sebahu_layer', nama: 'Sebahu Layer Tipis' },
        { id: 'sebahu_half', nama: 'Sebahu Half-Up' },
        { id: 'sebahu_tipis', nama: 'Sebahu Poni Tipis' },
        { id: 'sebahu_curtain', nama: 'Sebahu Curtain Bangs' },
        { id: 'sebahu_blow', nama: 'Sebahu Blow Masuk' },
        { id: 'sebahu_flip', nama: 'Sebahu Flip Ujung' },
        { id: 'sebahu_shaggy', nama: 'Sebahu Shaggy Halus' },
        { id: 'sebahu_pita', nama: 'Sebahu Pita Samping' },
        { id: 'bob_asimetris', nama: 'Bob Asimetris' },
        { id: 'pixie_manis', nama: 'Pixie Manis' },
        { id: 'bob_lengkung', nama: 'Bob Poni Melengkung' },
        { id: 'bob_keriting', nama: 'Bob Keriting Halus' },
        { id: 'tomboy_layer', nama: 'Tomboy Berlayer' },
        { id: 'bob_mini', nama: 'Bob Kuncir Mini' },
        { id: 'french_bob', nama: 'French Bob' },
        { id: 'bob_samping', nama: 'Bob Belah Samping' },
        { id: 'short_fluffy', nama: 'Short Fluffy' },
        { id: 'blunt_bob', nama: 'Blunt Bob Rata' },
        { id: 'aline_bob', nama: 'A-Line Bob' },
        { id: 'bixie_cut', nama: 'Bixie Cut Modis' },
        { id: 'bob_wispy', nama: 'Bob Poni Wispy' },
        { id: 'bob_klasik', nama: 'Bob Klasik Elegan' },
        { id: 'twintail_rendah', nama: 'Twin-Tails Rendah' },
        { id: 'kepang_dua', nama: 'Kepang Dua' },
        { id: 'panjang_tirai', nama: 'Panjang Poni Tirai' },
        { id: 'panjang_korea', nama: 'Panjang Layer Korea' },
        { id: 'panjang_ikal', nama: 'Panjang Ikal Besar' },
        { id: 'low_ponytail', nama: 'Low Ponytail Rapi' },
        { id: 'halfup_pita', nama: 'Half-Up Pita Panjang' },
        { id: 'kepang_mahkota', nama: 'Kepang Mahkota' },
        { id: 'chignon', nama: 'Chignon Sanggul Rapi' },
        { id: 'sleek_tengah', nama: 'Panjang Sleek Belah Tengah' },
        { id: 'space_buns', nama: 'Space Buns Imut' },
        { id: 'hijab_segiempat', nama: 'Hijab Segiempat Rapi' }
      ],
      mata: [
        { id: 'cerah', nama: 'Besar Berbinar' },
        { id: 'tajam', nama: 'Tajam Karismatik' },
        { id: 'sipit', nama: 'Sipit Manis' },
        { id: 'lembut', nama: 'Lembut Teduh' },
        { id: 'kacamata', nama: 'Berkacamata' }
      ],
      mulut: [
        { id: 'senyum', nama: 'Senyum Manis' },
        { id: 'lebar', nama: 'Senyum Cerah' },
        { id: 'kalem', nama: 'Kalem Elegan' },
        { id: 'smirk', nama: 'Percaya Diri' },
        { id: 'mungil', nama: 'Mungil Natural' }
      ],
      agama: [
        'Islam', 'Kristen Protestan', 'Katolik', 'Hindu', 'Buddha', 'Konghucu',
        'Yahudi', 'Shinto', 'Sikh', 'Kristen Ortodoks', 'Agnostik / Lainnya'
      ],
      etnis: [
        'Jawa', 'Sunda', 'Batak', 'Minangkabau', 'Betawi', 'Melayu',
        'Bugis', 'Makassar', 'Banjar', 'Dayak', 'Bali', 'Sasak',
        'Madura', 'Aceh', 'Palembang', 'Lampung', 'Banten', 'Cirebon',
        'Minahasa', 'Toraja', 'Gorontalo', 'Ambon / Maluku', 'Flores / NTT',
        'Papua', 'Nias', 'Tionghoa-Indonesia', 'Arab-Indonesia', 'India-Indonesia', 'Indo-Eropa',
        'Jepang', 'Korea', 'Tionghoa', 'Vietnam', 'Thailand', 'Filipina', 'Melayu-Malaysia',
        'India', 'Pakistan', 'Arab', 'Persia / Iran', 'Turki', 'Asia Tengah',
        'Jerman', 'Belanda', 'Inggris', 'Prancis', 'Italia', 'Spanyol', 'Portugis',
        'Rusia', 'Ukraina', 'Polandia', 'Skandinavia', 'Yunani', 'Swiss / Austria',
        'Afrikaner / Afrika Selatan', 'Arab Afrika Utara', 'Amerika / Latin', 'Australia', 'Lainnya'
      ]
    },
    biFast: 2500,
    /* kos AC termurah per kota (Mamikos, November 2026); makan = nasi bungkus warung (perkiraan); ppj = pajak penerangan jalan (Jakarta 2,4%, kota lain perkiraan 3%) */
    /* token PLN prabayar: tarif 1.300 VA ke atas Rp1.444,70/kWh; biaya admin aplikasi perkiraan Rp2.400 (contoh: token 20 rb dibayar Rp22.400, dapat ±13 kWh) */
    pln: { tarif: 1444.70, admin: 2400, nominal: [20000, 50000, 100000, 200000, 500000, 1000000] },
    makanOjol: { tambahHarga: 1.12, ongkir: 8000, tunggu: 35 }, /* perkiraan */
    /* makan dan minum (perkiraan harga warung). kali = dikali harga nasi bungkus kota; harga = harga tetap */
    makanan: [
      { id: 'nasi', nama: 'Nasi bungkus', kali: 1, kenyang: 65, minum: 10 },
      { id: 'padang', nama: 'Nasi Padang (rendang & gulai)', kali: 1.6, kenyang: 85, minum: 10 },
      { id: 'bakso', nama: 'Bakso urat + mie', kali: 1.15, kenyang: 70, minum: 20 },
      { id: 'mietiau', nama: 'Mie tiau / kwetiau goreng', kali: 1.25, kenyang: 75, minum: 5 },
      { id: 'soto', nama: 'Soto ayam + nasi', kali: 1.15, kenyang: 72, minum: 22 },
      { id: 'nasgor', nama: 'Nasi goreng spesial', kali: 1.2, kenyang: 78, minum: 5 },
      { id: 'sate', nama: 'Sate ayam 10 tusuk + lontong', kali: 1.45, kenyang: 76, minum: 5 },
      { id: 'geprek', nama: 'Nasi ayam geprek', kali: 1.2, kenyang: 75, minum: 5 },
      { id: 'mie', nama: 'Mie ayam', kali: 0.9, kenyang: 55, minum: 10 },
      { id: 'roti', nama: 'Roti dan susu kotak', harga: 12000, kenyang: 30, minum: 20 },
      { id: 'gorengan', nama: 'Gorengan 5 biji', harga: 7000, kenyang: 20, minum: 0 }
    ],
    /* beli aset usaha sendiri: kontainer milik sendiri (sewa lahan tetap 45%), beli lahan (mahal, bebas sewa selamanya) */
    asetUsaha: { beliKontainer: 25000000, porsiSewaLahan: 0.45, beliLahanDasar: 250000000, sewaRukoBulan: 5000000, pindahRuko: 15000000 },
    minuman: [
      { id: 'air', nama: 'Air mineral 600 ml', harga: 4000, kenyang: 0, minum: 35, melek: 4 },
      { id: 'esteh', nama: 'Es teh manis', harga: 5000, kenyang: 5, minum: 40, melek: 8 },
      { id: 'kopibotol', nama: 'Kopi susu dingin (minimarket)', harga: 10000, kenyang: 5, minum: 30, melek: 28 },
      { id: 'energi', nama: 'Minuman berenergi dingin', harga: 8000, kenyang: 0, minum: 25, melek: 35 },
      { id: 'jus', nama: 'Jus buah', harga: 12000, kenyang: 10, minum: 45, melek: 12 }
    ],
    ojekKos: 12000, jarakKos: 3, /* perkiraan: kos ke kedai */
    /* Pilihan tempat tinggal awal & sewa bulanan (Kos, Kontrakan, Apartemen) dengan suasana interior berbeda.
       faktorSewa dikalikan harga kos acuan kota (dibulatkan Rp25.000). */
    hunianSewa: [
      { id: 'kos_hemat', kat: 'kos', nama: 'Kos Kipas Kamar Mandi Luar', faktorSewa: 0.65, jarak: 3.5, acBawaan: false, springbedBawaan: false, muatRumah: false, bonusTidur: 0.92, kwhAwal: 10, suasana: 'Dinding krem sederhana, kasur busa lantai, kipas angin, jendela teralis menghadap gang.' },
      { id: 'kos_ac', kat: 'kos', nama: 'Kos AC Kamar Mandi Dalam', faktorSewa: 1.0, jarak: 3, acBawaan: true, springbedBawaan: false, muatRumah: false, bonusTidur: 1.0, kwhAwal: 12, suasana: 'Dinding biru sejuk, ranjang kayu single, AC split 1/2 PK, jendela menghadap atap kota.' },
      { id: 'kos_eksklusif', kat: 'kos', nama: 'Kos Eksklusif Full Furnished', faktorSewa: 1.75, jarak: 2.2, acBawaan: true, springbedBawaan: true, muatRumah: false, bonusTidur: 1.12, kwhAwal: 18, suasana: 'Panel kayu WPC hangat, lantai granit, springbed empuk, AC dingin & jendela kaca lebar.' },
      { id: 'kontrakan_petak', kat: 'kontrakan', nama: 'Kontrakan 3 Petak Teras', faktorSewa: 1.35, jarak: 4.5, acBawaan: false, springbedBawaan: false, muatRumah: true, bonusTidur: 0.96, kwhAwal: 15, suasana: 'Dinding hijau muda khas kontrakan, jendela nako teras tanaman, ruang lega muat kompor.' },
      { id: 'kontrakan_1kt', kat: 'kontrakan', nama: 'Kontrakan Rumah 1 Kamar', faktorSewa: 2.1, jarak: 4, acBawaan: false, springbedBawaan: true, muatRumah: true, bonusTidur: 1.05, kwhAwal: 20, suasana: 'Rumah asri dinding gading, ranjang kayu nyaman, jendela menghadap pohon komplek.' },
      { id: 'kontrakan_2kt', kat: 'kontrakan', nama: 'Kontrakan Keluarga 2KT + Carport', faktorSewa: 3.1, jarak: 3.5, acBawaan: true, springbedBawaan: true, muatRumah: true, bonusTidur: 1.15, kwhAwal: 25, suasana: 'Rumah kontrakan luas berpagar, AC ruang utama, lantai granit & muat semua perabot.' },
      { id: 'apt_rusunami', kat: 'apartemen', nama: 'Apartemen Rusunami Studio', faktorSewa: 2.4, jarak: 2.5, acBawaan: true, springbedBawaan: false, muatRumah: false, bonusTidur: 1.06, kwhAwal: 20, suasana: 'Unit vertikal minimalis abu-putih, lantai vinyl, AC & jendela kaca lantai menengah.' },
      { id: 'apt_studio', kat: 'apartemen', nama: 'Apartemen Studio City View', faktorSewa: 3.8, jarak: 1.5, acBawaan: true, springbedBawaan: true, muatRumah: true, bonusTidur: 1.18, kwhAwal: 25, suasana: 'Lantai parket kayu hangat, pantry modern, lampu gantung & kaca penuh menghadap gedung kota.' },
      { id: 'apt_2br', kat: 'apartemen', nama: 'Apartemen 2BR Corner Suite', faktorSewa: 6.2, jarak: 1.2, acBawaan: true, springbedBawaan: true, muatRumah: true, bonusTidur: 1.26, kwhAwal: 35, suasana: 'Suite sudut mewah marmer & walnut, springbed king, panorama langit & lampu malam metropolis.' }
    ],
    /* barang untuk kos/rumah dengan kategori rapi untuk Tokopedia & Shopee */
    kategoriToko: [
      { id: 'semua', nama: 'Semua' },
      { id: 'elektronik', nama: 'Elektronik' },
      { id: 'dapur', nama: 'Dapur' },
      { id: 'perabot', nama: 'Perabot' },
      { id: 'gadget', nama: 'Gadget' },
      { id: 'hiburan', nama: 'Hiburan' }
    ],
    barangRumah: [
      /* Katalog Tokopedia (Elektronik rumah tangga, Perabot besar, Hiburan TV & PS, Peralatan rumah) */
      { id: 'kipas', toko: 'tokopedia', kat: 'elektronik', nama: 'Kipas angin berdiri 16 inci', merek: 'Miyako', harga: 250000, watt: 0.04, ket: 'Tidur sedikit lebih nyenyak kalau AC mati' },
      { id: 'kulkas', toko: 'tokopedia', kat: 'dapur', nama: 'Kulkas 1 pintu Shine Series', merek: 'Sharp', harga: 1800000, watt: 0.05, ket: 'Simpan minuman dingin, minum lebih murah' },
      { id: 'dispenser', toko: 'tokopedia', kat: 'dapur', nama: 'Dispenser galon bawah + galon', merek: 'Miyako', harga: 300000, watt: 0, ket: 'Minum di kos hampir gratis' },
      { id: 'tv', toko: 'tokopedia', kat: 'hiburan', nama: 'Google TV LED 32 inci HD', merek: 'Xiaomi', harga: 2000000, watt: 0.06, ket: 'Istirahat sambil nonton, stamina pulih lebih cepat' },
      { id: 'ps5', toko: 'tokopedia', kat: 'hiburan', nama: 'PlayStation 5 Digital Edition', merek: 'Sony', harga: 9999000, watt: 0.2, butuh: 'tv', ket: 'Main game di kos (rilis ID 2021, Slim 2023+). Butuh TV' },
      { id: 'ps5disc', toko: 'tokopedia', kat: 'hiburan', nama: 'PlayStation 5 Disc Edition', merek: 'Sony', harga: 11399000, watt: 0.2, butuh: 'tv', ket: 'Bisa pakai kaset Blu-ray (rilis ID 2021, Slim 2023+). Butuh TV' },
      { id: 'kaset', toko: 'tokopedia', kat: 'hiburan', nama: 'Kaset game PS5 Original', merek: 'Sony', harga: 1029000, watt: 0, butuh: 'ps5disc', banyak: true, ket: 'Game baru, main lebih seru' },
      { id: 'airpurifier', toko: 'tokopedia', kat: 'elektronik', nama: 'Air Purifier Plasmacluster', merek: 'Sharp', harga: 1650000, watt: 0.03, ket: 'Udara kamar bersih & segar, tidur makin sehat' },
      { id: 'microwave', toko: 'tokopedia', kat: 'dapur', nama: 'Microwave Oven Low Watt 20L', merek: 'Panasonic', harga: 1450000, watt: 0.02, ket: 'Hangatkan makanan cepat di kamar' },
      { id: 'polygon', toko: 'tokopedia', kat: 'hiburan', nama: 'Sepeda Lipat Urbano 3', merek: 'Polygon', harga: 4800000, watt: 0, sewaHarian: 55000, ket: 'Olahraga pagi & bisa disewakan harian' },
      /* khusus rumah di Tokopedia */
      { id: 'ac', toko: 'tokopedia', kat: 'elektronik', nama: 'AC 1/2 PK Low Watt + pasang', merek: 'Panasonic', harga: 3700000, watt: 0, rumah: true, ket: 'Rumah tidak ada AC bawaan. Tidur lebih nyenyak' },
      { id: 'springbed', toko: 'tokopedia', kat: 'perabot', nama: 'Spring bed Pocket 160×200', merek: 'King Koil / Lokal', harga: 3500000, watt: 0, rumah: true, ket: 'Tidur memulihkan stamina lebih banyak' },
      { id: 'sofa', toko: 'tokopedia', kat: 'perabot', nama: 'Sofa L-Shape 3 dudukan', merek: 'Informa', harga: 3000000, watt: 0, rumah: true, ket: 'Istirahat di rumah lebih cepat pulih' },
      { id: 'mejamakan', toko: 'tokopedia', kat: 'perabot', nama: 'Set meja makan kayu 4 kursi', merek: 'Informa', harga: 2200000, watt: 0, rumah: true, ket: 'Makan di rumah lebih kenyang' },
      { id: 'mesincuci', toko: 'tokopedia', kat: 'elektronik', nama: 'Mesin cuci 2 tabung 8 kg', merek: 'Sharp', harga: 1900000, watt: 0, rumah: true, ket: 'Cuci baju sendiri di rumah' },
      { id: 'kulkas2', toko: 'tokopedia', kat: 'dapur', nama: 'Kulkas 2 pintu Twin Cooling', merek: 'Samsung', harga: 4500000, watt: 0, rumah: true, ket: 'Stok minuman dingin lebih banyak' },
      { id: 'tv55', toko: 'tokopedia', kat: 'hiburan', nama: 'Smart TV 55 inci Crystal 4K', merek: 'Samsung', harga: 7000000, watt: 0, rumah: true, ket: 'Main PS dan nonton lebih puas' },
      { id: 'waterheater', toko: 'tokopedia', kat: 'elektronik', nama: 'Water Heater Listrik 15L', merek: 'Ariston', harga: 2100000, watt: 0.04, rumah: true, ket: 'Mandi air hangat di rumah, badan segar' },
      { id: 'hometheater', toko: 'tokopedia', kat: 'hiburan', nama: 'Home Theater Soundbar 5.1ch', merek: 'Sony', harga: 4200000, watt: 0.05, rumah: true, butuh: 'tv', ket: 'Suara bioskop di ruang keluarga' },
      { id: 'kursipijat', toko: 'tokopedia', kat: 'perabot', nama: 'Kursi Pijat Elektrik Smart', merek: 'Ogawa', harga: 14500000, watt: 0.06, rumah: true, ket: 'Pijat seluruh badan di rumah, stamina cepat pulih' },
      { id: 'lemari3pintu', toko: 'tokopedia', kat: 'perabot', nama: 'Lemari Pakaian 3 Pintu Cermin', merek: 'Olympic', harga: 1850000, watt: 0, ket: 'Lemari baju rapi & luas untuk kos/rumah' },
      { id: 'mejakerja', toko: 'tokopedia', kat: 'perabot', nama: 'Meja Kerja & Belajar Kayu Solid', merek: 'Informa', harga: 1150000, watt: 0, ket: 'Meja kerja ergonomis untuk laptop & pembukuan' },
      { id: 'rakbuku', toko: 'tokopedia', kat: 'perabot', nama: 'Rak Buku & Pajangan 5 Susun', merek: 'IKEA / Informa', harga: 799000, watt: 0, ket: 'Susun koleksi kaset PS & buku bisnis rapi' },
      { id: 'sofabed', toko: 'tokopedia', kat: 'perabot', nama: 'Sofa Bed Lipat Multifungsi', merek: 'Informa', harga: 2350000, watt: 0, ket: 'Bisa jadi sofa santai sekaligus kasur tamu' },
      { id: 'cctvwifi', toko: 'tokopedia', kat: 'elektronik', nama: 'Smart Camera CCTV WiFi 360° 2K', merek: 'Xiaomi', harga: 549000, watt: 0.01, ket: 'Pantau keamanan kamar/rumah dari layar HP' },
      { id: 'smartlock', toko: 'tokopedia', kat: 'elektronik', nama: 'Smart Door Lock Fingerprint & PIN', merek: 'Bardi / Dekkson', harga: 2250000, watt: 0, rumah: true, ket: 'Kunci pintu rumah pintar sidik jari & kartu' },
      { id: 'dehumidifier', toko: 'tokopedia', kat: 'elektronik', nama: 'Dehumidifier Penyerap Lembap 12L', merek: 'Krisbow', harga: 1950000, watt: 0.04, ket: 'Cegah kamar lembap & jamur saat musim hujan' },
      { id: 'ovenlistrik', toko: 'tokopedia', kat: 'dapur', nama: 'Oven Listrik Low Watt 25 Liter', merek: 'Kirin / Mito', harga: 980000, watt: 0.03, ket: 'Panggang roti & kue hangat di rumah' },
      { id: 'treadmill', toko: 'tokopedia', kat: 'hiburan', nama: 'Treadmill Elektrik Lipat Smart', merek: 'Kingsmith', harga: 5400000, watt: 0.05, rumah: true, ket: 'Olahraga lari di dalam rumah, kebugaran terjaga' },
      { id: 'gensetmini', toko: 'tokopedia', kat: 'elektronik', nama: 'Power Station Portable 1000W', merek: 'EcoFlow', harga: 7800000, watt: 0, sewaHarian: 120000, ket: 'Cadangan daya darurat & bisa disewakan harian' },

      /* Katalog Shopee (Dapur modern, Perabot kos estetik, Kreator Konten, Audio & Gaya hidup) */
      { id: 'ricecooker', toko: 'shopee', kat: 'dapur', nama: 'Rice cooker digital HD4515', merek: 'Philips', harga: 350000, watt: 0, ket: 'Masak sendiri di kos/rumah, makan lebih murah' },
      { id: 'karpet', toko: 'shopee', kat: 'perabot', nama: 'Karpet bulu lembut & beanbag', merek: 'Informa / Lokal', harga: 150000, watt: 0, ket: 'Kamar lebih nyaman buat rebahan' },
      { id: 'kompor', toko: 'shopee', kat: 'dapur', nama: 'Kompor gas 2 tungku + tabung 3 kg', merek: 'Rinnai', harga: 650000, watt: 0, rumah: true, ket: 'Masak lengkap sendiri di rumah' },
      { id: 'airfryer', toko: 'shopee', kat: 'dapur', nama: 'Digital Air Fryer Low Watt 4.1L', merek: 'Philips', harga: 1150000, watt: 0.02, ket: 'Goreng tanpa minyak, praktis di kamar' },
      { id: 'blender', toko: 'shopee', kat: 'dapur', nama: 'Blender & Juicer 3-in-1', merek: 'Miyako', harga: 320000, watt: 0, ket: 'Bikin jus segar di kos/rumah' },
      { id: 'mesinkopirumah', toko: 'shopee', kat: 'dapur', nama: 'Mesin Kopi Kapsul Dolce Gusto', merek: 'Nescafé / Krups', harga: 1350000, watt: 0.02, ket: 'Seduh kopi kapsul pagi hari di kamar' },
      { id: 'robotvacuum', toko: 'shopee', kat: 'elektronik', nama: 'Robot Vacuum Mop 2 Lite', merek: 'Xiaomi', harga: 2850000, watt: 0.03, ket: 'Sapu & pel lantai kamar otomatis' },
      { id: 'ringlight', toko: 'shopee', kat: 'gadget', nama: 'Ring Light LED 18" + Tripod Pro', merek: 'Brica / Takara', harga: 350000, watt: 0.01, bonusKamera: 0.15, ket: 'Konten TikTok & IG kedai tampak terang (+15% jangkauan)' },
      { id: 'speakerjbl', toko: 'shopee', kat: 'hiburan', nama: 'Speaker Bluetooth Flip 6 Waterproof', merek: 'JBL', harga: 1850000, watt: 0, ket: 'Dengar musik bass mantap saat istirahat' },
      { id: 'kursigaming', toko: 'shopee', kat: 'perabot', nama: 'Kursi Gaming Ergonomis Reclining', merek: 'Fantech / Rexus', harga: 2400000, watt: 0, ket: 'Main game & santai makin nyaman tanpa pegal' },
      { id: 'smartwatch', toko: 'shopee', kat: 'gadget', nama: 'Watch Fit 2 AMOLED', merek: 'Huawei', harga: 1599000, watt: 0, ket: 'Pantau kebugaran & notifikasi order lebih sigap' },
      { id: 'osmoaction', toko: 'shopee', kat: 'gadget', nama: 'Kamera Vlog Osmo Action 4 4K', merek: 'DJI', harga: 5399000, watt: 0, bonusKamera: 0.35, sewaHarian: 95000, ket: 'Kamera vlog 4K stabil (+35% sosmed) & bisa disewakan' },
      { id: 'proyektor', toko: 'shopee', kat: 'hiburan', nama: 'Smart Proyektor Mini Full HD Android', merek: 'Wanbo / Xiaomi', harga: 1650000, watt: 0.04, sewaHarian: 65000, ket: 'Nonton layar lebar di dinding kamar & bisa disewakan' },
      { id: 'slowjuicer', toko: 'shopee', kat: 'dapur', nama: 'Slow Juicer Cold Press 150W', merek: 'Hurom / Ecohome', harga: 1550000, watt: 0.02, ket: 'Peras jus buah murni bernutrisi tinggi' },
      { id: 'ketelkopi', toko: 'shopee', kat: 'dapur', nama: 'Teko Listrik Leher Angsa Gooseneck', merek: 'Brewista / Oxone', harga: 480000, watt: 0.02, ket: 'Seduh manual brew V60 presisi di rumah' },
      { id: 'panciset', toko: 'shopee', kat: 'dapur', nama: 'Set Panci & Wajan Granit Anti Lengket', merek: 'Stein Cookware', harga: 1290000, watt: 0, ket: 'Masak di dapur makin cepat & sehat' },
      { id: 'mejarias', toko: 'shopee', kat: 'perabot', nama: 'Meja Rias Minimalis Lampu LED', merek: 'Informa / Pira', harga: 1450000, watt: 0.01, ket: 'Meja rias estetik, pasangan makin bahagia' },
      { id: 'cerminled', toko: 'shopee', kat: 'perabot', nama: 'Cermin Standing Full Body LED Touch', merek: 'Dekoruma', harga: 690000, watt: 0.01, ket: 'Cermin kamar estetik untuk foto OOTD' },
      { id: 'vakumkasur', toko: 'shopee', kat: 'elektronik', nama: 'Vacuum Cleaner UV Anti Tungau Kasur', merek: 'Kurumi / Deerma', harga: 780000, watt: 0.02, ket: 'Kasur bersih bebas debu & tungau' },
      { id: 'micwireless', toko: 'shopee', kat: 'gadget', nama: 'Microphone Wireless Clip-On Dual', merek: 'Saramonic / Boya', harga: 1250000, watt: 0, bonusKamera: 0.12, ket: 'Suara video promosi kedai jernih (+12% sosmed)' },
      { id: 'lampugantung', toko: 'shopee', kat: 'perabot', nama: 'Lampu Gantung Hias Minimalis Warm', merek: 'Krisbow / Philips', harga: 520000, watt: 0.01, rumah: true, ket: 'Ruang tamu rumah tampak hangat & mewah' },
      /* P85 (Fase D): Tambahan Furniture (bisa diinstal & diuninstal saat pindah hunian) */
      { id: 'mejatamu_nordic', toko: 'tokopedia', kat: 'perabot', nama: 'Meja Tamu Minimalis Nordic Kayu', merek: 'Informa / Dekoruma', harga: 950000, watt: 0, ket: 'Meja tamu elegan, bisa dibongkar-pasang saat pindah', dampak: 'Karisma ruang +3 · Bisa diuninstal & dibawa pindah hunian' },
      { id: 'rak_sepatu', toko: 'shopee', kat: 'perabot', nama: 'Rak Sepatu Kayu 4 Susun Tertutup', merek: 'Olympic', harga: 420000, watt: 0, ket: 'Sepatu & sandal tertata rapi di pintu masuk', dampak: 'Kebersihan kamar terjaga · Stres -2/hari · Bisa dicopot saat pindah' },
      { id: 'gorden_blackout', toko: 'shopee', kat: 'perabot', nama: 'Gorden Blackout Anti Panas 2 Panel', merek: 'Informa', harga: 380000, watt: 0, ket: 'Kamar lebih teduh di siang hari & privasi terjaga', dampak: 'Tidur siang lebih nyenyak (+4% istirahat) · Bisa dibawa pindah' },
      { id: 'lampu_standing', toko: 'shopee', kat: 'perabot', nama: 'Lampu Standing Warm Estetik', merek: 'IKEA', harga: 490000, watt: 0.01, ket: 'Suasana kamar makin hangat & nyaman untuk istirahat', dampak: 'Suasana kamar estetik · Stres -3/hari · Mudah diuninstal' },
      { id: 'nakas_kayu', toko: 'tokopedia', kat: 'perabot', nama: 'Meja Nakas Laci Samping Kasur', merek: 'Dekoruma', harga: 540000, watt: 0, ket: 'Tempat taruh HP, charger & minum di samping ranjang', dampak: 'Kamar rapi · Istirahat +3% · Bisa dicopot & dipasang ulang' },
      { id: 'kursi_santai', toko: 'tokopedia', kat: 'perabot', nama: 'Kursi Santai Lounge Kayu + Bantal', merek: 'Informa', harga: 1350000, watt: 0, ket: 'Duduk santai baca buku atau main HP makin rileks', dampak: 'Istirahat di kamar +6% & stres -4/hari · Bisa diuninstal' },
      { id: 'kitchen_mini', toko: 'tokopedia', kat: 'dapur', nama: 'Kitchen Set Mini Portable 2 Rak', merek: 'Modena / Lokal', harga: 2650000, watt: 0, rumah: true, ket: 'Area dapur rapi di kontrakan, apartemen, & rumah', dampak: 'Masak sendiri lebih nyaman (+5% bahagia keluarga) · Masuk gudang saat pindah' },
      { id: 'lemari_dapur', toko: 'shopee', kat: 'dapur', nama: 'Kabinet Penyimpanan Dapur Minimalis', merek: 'Olympic', harga: 1180000, watt: 0, ket: 'Simpan stok bahan makanan & peralatan masak rapi', dampak: 'Dapur tertata rapi · Hemat belanja harian · Bisa dicopot saat pindah' },
      { id: 'kulkas_side', toko: 'tokopedia', kat: 'dapur', nama: 'Kulkas Side-by-Side 500L Digital Inverter', merek: 'LG / Samsung', harga: 9800000, watt: 0.08, rumah: true, ket: 'Kapasitas bahan segar besar (+12% kenyang masak, +3 bahagia pasangan, +2 sehat)' },
      { id: 'filter_ro', toko: 'tokopedia', kat: 'dapur', nama: 'Filter Air Minum RO 5-Tahap Undersink', merek: 'Pureit / Coway', harga: 2450000, watt: 0.01, rumah: true, ket: 'Air minum murni di keran dapur (+3 sehat/hari, +2 sehat makan)' },
      { id: 'tv65', toko: 'tokopedia', kat: 'hiburan', nama: 'Smart TV OLED 65 inci 4K Cinema', merek: 'LG / Sony', harga: 16500000, watt: 0.10, rumah: true, ket: 'Layar bioskop di ruang keluarga (+9 istirahat, +7 karisma, dukung PS5)' },
      { id: 'bathtub_spa', toko: 'tokopedia', kat: 'elektronik', nama: 'Bathtub Jacuzzi Mini & Rain Shower Spa', merek: 'TOTO / American Standard', harga: 8900000, watt: 0.05, rumah: true, ket: 'Mandi berendam mewah di rumah (+5 istirahat, -7 stres/hari, +4 bahagia pasangan)' },
      { id: 'wardrobe_kaca', toko: 'shopee', kat: 'perabot', nama: 'Walk-in Wardrobe Lemari Kaca Warm LED', merek: 'Informa / Dekoruma', harga: 4600000, watt: 0.02, rumah: true, ket: 'Tampilan & koleksi outfit makin berkelas (+7 karisma, +4 bahagia pasangan)' },
      { id: 'aquarium_arwana', toko: 'shopee', kat: 'perabot', nama: 'Akuarium Besar Ikan Hias + Kabinet Kayu', merek: 'Nisso / Lokal', harga: 3850000, watt: 0.03, rumah: true, ket: 'Suasana ruang tamu super tenang (-6 stres/hari, +4 karisma)' },
      { id: 'homegym_bench', toko: 'tokopedia', kat: 'hiburan', nama: 'Home Gym Power Rack & Bench Multi-Fungsi', merek: 'Kettler / Kettfit', harga: 6200000, watt: 0, rumah: true, ket: 'Latihan beban di rumah (+5 sehat/hari, +4 karisma & stamina prima)' },
      { id: 'dryer_baju', toko: 'tokopedia', kat: 'elektronik', nama: 'Mesin Pengering Pakaian Heat-Pump 8 kg', merek: 'Electrolux / LG', harga: 6400000, watt: 0.06, rumah: true, ket: 'Pakaian langsung kering bebas bau (+3 karisma, +3 bahagia pasangan)' },
      { id: 'panel_surya', toko: 'tokopedia', kat: 'elektronik', nama: 'Solar Panel Atap 3300VA + Hybrid Inverter', merek: 'SUN Energy', harga: 24500000, watt: 0, rumah: true, ket: 'Listrik tenaga surya: hemat token PLN 45% + anti mati lampu total!' },
      { id: 'mejamakan_6', toko: 'tokopedia', kat: 'perabot', nama: 'Set Meja Makan Marmer 6 Kursi Keluarga', merek: 'Informa Luxe', harga: 5800000, watt: 0, rumah: true, ket: 'Makan bersama keluarga terasa mewah (+14% kenyang, +4 bahagia pasangan, +3 karisma)' }
    ],

    /* pulsa seluler, paket kuota internet (GB), dan langganan WiFi kos/rumah */
    paketData: {
      pulsa: [5000, 10000, 20000, 25000, 50000, 100000],
      kuota: [
        { id: 'k5', gb: 5, harga: 25000, nama: 'Kuota 5 GB (Harian/Mingguan)' },
        { id: 'k15', gb: 15, harga: 55000, nama: 'Kuota 15 GB (Combo Sakti)' },
        { id: 'k35', gb: 35, harga: 100000, nama: 'Kuota 35 GB (Freedom Internet)' },
        { id: 'k75', gb: 75, harga: 165000, nama: 'Kuota 75 GB (Unlimited FUP)' }
      ],
      wifiRumah: { nama: 'WiFi IndiHome / Biznet Fiber 50 Mbps', pasang: 150000, hargaBulan: 285000 }
    },

    /* katalog gadget asli: HP (Apple, Samsung, Xiaomi, OPPO, Realme, Infinix, Vivo, OnePlus), Tablet, & Laptop sesuai tahun rilis asli, baterai mAh, charger Watt (5W, 10W, 15W, 25W, 33W, 45W, 66W, 80W, 90W, 100W, 120W, 240W), RAM/Storage, dan harga pasar */
    daftarGadget: [
      /* HP 2023–2024 mencakup semua daya charger asli: 5W, 10W, 15W, 25W, 33W, 45W, 66W, 80W, 90W, 100W, 120W, 240W */
      { id: 'iphone11', jenis: 'hp', tahun: 2023, merek: 'Apple', nama: 'Apple iPhone 11 64GB (Charger 5W)', ram: 4, storage: 64, mah: 3110, watt: 5, kamera: 1.35, harga: 6249000, ket: 'A13 Bionic · Liquid Retina 6,1" · Adaptor bawaan 5W original' },
      { id: 'redmi12c', jenis: 'hp', tahun: 2023, merek: 'Xiaomi', nama: 'Xiaomi Redmi 12C (Charger 10W)', ram: 4, storage: 64, mah: 5000, watt: 10, kamera: 1.0, harga: 1399000, ket: 'Helio G85 · Layar 6,71" · Kamera 50 MP · Charger 10W bawaan' },
      { id: 'galaxya05', jenis: 'hp', tahun: 2023, merek: 'Samsung', nama: 'Samsung Galaxy A05 (Charger 15W)', ram: 4, storage: 128, mah: 5000, watt: 15, kamera: 1.08, harga: 1599000, ket: 'Helio G85 · Kamera 50 MP · Adaptive Fast Charging 15W' },
      { id: 'infinix30', jenis: 'hp', tahun: 2023, merek: 'Infinix', nama: 'Infinix Note 30 (Charger 45W)', ram: 8, storage: 256, mah: 5000, watt: 45, kamera: 1.15, harga: 2199000, ket: 'Helio G99 · 120Hz · All-Round FastCharge 45W · Speaker JBL' },
      { id: 'realmec55', jenis: 'hp', tahun: 2023, merek: 'Realme', nama: 'Realme C55 NFC (Charger 33W)', ram: 6, storage: 128, mah: 5000, watt: 33, kamera: 1.15, harga: 2299000, ket: 'Mini Capsule · Kamera 64 MP · SuperVOOC 33W' },
      { id: 'redminote12p', jenis: 'hp', tahun: 2023, merek: 'Xiaomi', nama: 'Redmi Note 12 Pro 5G (Charger 67W)', ram: 8, storage: 256, mah: 5000, watt: 67, kamera: 1.3, harga: 4399000, ket: 'Sony IMX766 OIS · P-OLED 120Hz · Turbo Charge 67W' },
      { id: 'vivov27', jenis: 'hp', tahun: 2023, merek: 'Vivo', nama: 'Vivo V27 5G Aura Light (Charger 66W)', ram: 8, storage: 256, mah: 4600, watt: 66, kamera: 1.38, harga: 5499000, ket: 'Dimensity 7200 · Aura Light Portrait · FlashCharge 66W' },
      { id: 'opporeno10', jenis: 'hp', tahun: 2023, merek: 'OPPO', nama: 'OPPO Reno10 5G (Charger 67W)', ram: 8, storage: 256, mah: 5000, watt: 67, kamera: 1.35, harga: 5999000, ket: 'Telephoto Portrait 32 MP · 3D Curved AMOLED · SuperVOOC 67W' },
      { id: 'galaxya54', jenis: 'hp', tahun: 2023, merek: 'Samsung', nama: 'Samsung Galaxy A54 5G (Charger 25W)', ram: 8, storage: 256, mah: 5000, watt: 25, kamera: 1.4, harga: 5999000, ket: 'Super AMOLED 120Hz · IP67 · Super Fast Charging 25W' },
      { id: 'realmegt3', jenis: 'hp', tahun: 2023, merek: 'Realme', nama: 'Realme GT3 1TB (Charger 240W)', ram: 16, storage: 1024, mah: 4600, watt: 240, kamera: 1.55, harga: 9499000, ket: 'Snapdragon 8+ Gen 1 · Pulse Interface · SuperVOOC 240W (penuh 9,5 menit!)' },
      { id: 'iphone15', jenis: 'hp', tahun: 2023, merek: 'Apple', nama: 'Apple iPhone 15 (Charger 20W)', ram: 6, storage: 128, mah: 3349, watt: 20, kamera: 1.65, harga: 13999000, ket: 'A16 Bionic · Dynamic Island · Kamera Utama 48 MP · USB-C 20W' },
      { id: 's23ultra', jenis: 'hp', tahun: 2023, merek: 'Samsung', nama: 'Samsung Galaxy S23 Ultra 5G (Charger 45W)', ram: 12, storage: 256, mah: 5000, watt: 45, kamera: 1.8, harga: 19999000, ket: 'Snapdragon 8 Gen 2 · Kamera 200 MP Space Zoom · Fast Charging 45W' },
      { id: 'iphone15pm', jenis: 'hp', tahun: 2023, merek: 'Apple', nama: 'iPhone 15 Pro Max (Charger 27W)', ram: 8, storage: 256, mah: 4422, watt: 27, kamera: 1.9, harga: 24999000, ket: 'Titanium · A17 Pro · 5× Tetraprism Zoom · USB-C PD 27W' },
      { id: 'iphone12', jenis: 'hp', tahun: 2023, merek: 'Apple', nama: 'Apple iPhone 12 64GB (Charger 20W)', ram: 4, storage: 64, mah: 2815, watt: 20, kamera: 1.45, harga: 8999000, ket: 'A14 Bionic · Super Retina XDR 6,1" · Kamera ganda 12 MP' },
      { id: 'iphone13', jenis: 'hp', tahun: 2023, merek: 'Apple', nama: 'Apple iPhone 13 128GB (Charger 20W)', ram: 4, storage: 128, mah: 3240, watt: 20, kamera: 1.55, harga: 11999000, ket: 'A15 Bionic · Mode Sinema · Baterai lebih awet' },
      { id: 'iphone14', jenis: 'hp', tahun: 2023, merek: 'Apple', nama: 'Apple iPhone 14 128GB (Charger 20W)', ram: 6, storage: 128, mah: 3279, watt: 20, kamera: 1.6, harga: 12999000, ket: 'A15 Bionic GPU 5-core · Deteksi Tabrakan · Kamera 12 MP' },
      { id: 'galaxya14', jenis: 'hp', tahun: 2023, merek: 'Samsung', nama: 'Samsung Galaxy A14 4G (Charger 15W)', ram: 4, storage: 64, mah: 5000, watt: 15, kamera: 1.0, harga: 2199000, ket: 'Helio G80 · Layar 90Hz 6,6" · Baterai 5000 mAh' },
      { id: 'galaxya34', jenis: 'hp', tahun: 2023, merek: 'Samsung', nama: 'Samsung Galaxy A34 5G (Charger 25W)', ram: 8, storage: 128, mah: 5000, watt: 25, kamera: 1.3, harga: 4999000, ket: 'Dimensity 1080 · Super AMOLED 120Hz · IP67' },
      { id: 'galaxys23', jenis: 'hp', tahun: 2023, merek: 'Samsung', nama: 'Samsung Galaxy S23 5G (Charger 25W)', ram: 8, storage: 256, mah: 3900, watt: 25, kamera: 1.7, harga: 12999000, ket: 'Snapdragon 8 Gen 2 · Kamera 50 MP · Layar 120Hz' },
      { id: 'galaxyzflip5', jenis: 'hp', tahun: 2023, merek: 'Samsung', nama: 'Samsung Galaxy Z Flip5 5G (Charger 25W)', ram: 8, storage: 256, mah: 3700, watt: 25, kamera: 1.6, harga: 17999000, ket: 'Layar lipat · Flex Window 3,4" · Snapdragon 8 Gen 2' },
      { id: 'redmi12', jenis: 'hp', tahun: 2023, merek: 'Xiaomi', nama: 'Xiaomi Redmi 12 (Charger 18W)', ram: 4, storage: 128, mah: 5000, watt: 18, kamera: 1.05, harga: 1949000, ket: 'Helio G88 · Kamera 50 MP · Layar 90Hz' },
      { id: 'pocox5pro', jenis: 'hp', tahun: 2023, merek: 'Xiaomi', nama: 'Xiaomi POCO X5 Pro 5G (Charger 67W)', ram: 6, storage: 128, mah: 5000, watt: 67, kamera: 1.3, harga: 3999000, ket: 'Snapdragon 778G · AMOLED 120Hz · Kamera 108 MP' },
      { id: 'oppoa58', jenis: 'hp', tahun: 2023, merek: 'OPPO', nama: 'OPPO A58 (Charger 33W)', ram: 6, storage: 128, mah: 5000, watt: 33, kamera: 1.1, harga: 2499000, ket: 'Helio G85 · Layar 90Hz · SUPERVOOC 33W' },
      { id: 'oppoa78', jenis: 'hp', tahun: 2023, merek: 'OPPO', nama: 'OPPO A78 (Charger 33W)', ram: 8, storage: 128, mah: 5000, watt: 33, kamera: 1.15, harga: 3499000, ket: 'Snapdragon 680 · AMOLED 90Hz · Kamera 50 MP' },
      { id: 'realmec53', jenis: 'hp', tahun: 2023, merek: 'Realme', nama: 'Realme C53 (Charger 33W)', ram: 6, storage: 128, mah: 5000, watt: 33, kamera: 1.1, harga: 1899000, ket: 'Unisoc T612 · Kamera 108 MP · Desain tipis' },
      { id: 'realme11pro', jenis: 'hp', tahun: 2023, merek: 'Realme', nama: 'Realme 11 Pro+ 5G (Charger 100W)', ram: 12, storage: 512, mah: 5000, watt: 100, kamera: 1.6, harga: 6499000, ket: 'Dimensity 7050 · Kamera 200 MP · SUPERVOOC 100W' },
      { id: 'infinixhot30', jenis: 'hp', tahun: 2023, merek: 'Infinix', nama: 'Infinix Hot 30 (Charger 18W)', ram: 8, storage: 128, mah: 5000, watt: 18, kamera: 1.0, harga: 1749000, ket: 'Helio G88 · Layar 90Hz 6,78" · Baterai 5000 mAh' },
      { id: 'infinixsmart8', jenis: 'hp', tahun: 2023, merek: 'Infinix', nama: 'Infinix Smart 8 (Charger 10W)', ram: 4, storage: 64, mah: 5000, watt: 10, kamera: 0.95, harga: 1299000, ket: 'Helio G36 · Kamera 13 MP · Dynamic Bar' },
      { id: 'infinixzero30', jenis: 'hp', tahun: 2023, merek: 'Infinix', nama: 'Infinix Zero 30 5G (Charger 68W)', ram: 12, storage: 256, mah: 5000, watt: 68, kamera: 1.45, harga: 4299000, ket: 'Dimensity 8020 · Kamera depan 50 MP 4K · Layar 144Hz' },
      { id: 'vivoy17s', jenis: 'hp', tahun: 2023, merek: 'Vivo', nama: 'Vivo Y17s (Charger 15W)', ram: 4, storage: 64, mah: 5000, watt: 15, kamera: 1.0, harga: 1799000, ket: 'Helio G85 · Kamera 50 MP · Baterai 5000 mAh' },
      { id: 'vivoy27', jenis: 'hp', tahun: 2023, merek: 'Vivo', nama: 'Vivo Y27 (Charger 44W)', ram: 8, storage: 128, mah: 5000, watt: 44, kamera: 1.15, harga: 2999000, ket: 'Helio G85 · Kamera 50 MP · FlashCharge 44W' },
      { id: 'vivov29', jenis: 'hp', tahun: 2023, merek: 'Vivo', nama: 'Vivo V29 5G (Charger 80W)', ram: 12, storage: 256, mah: 4600, watt: 80, kamera: 1.55, harga: 5999000, ket: 'Snapdragon 778G · Aura Light · Kamera Sony 50 MP OIS' },
      /* HP Baterai Jumbo Rilis 2023 (6.000 mAh hingga 23.800 mAh!) */
      { id: 'tecnopova5', jenis: 'hp', tahun: 2023, merek: 'TECNO', nama: 'TECNO POVA 5 (6.000 mAh · 45W)', ram: 8, storage: 256, mah: 6000, watt: 45, kamera: 1.15, harga: 2299000, ket: 'Helio G99 · Baterai Jumbo 6.000 mAh · 120Hz · Fast Charge 45W' },
      { id: 'galaxym54', jenis: 'hp', tahun: 2023, merek: 'Samsung', nama: 'Samsung Galaxy M54 5G (6.000 mAh · 25W)', ram: 8, storage: 256, mah: 6000, watt: 25, kamera: 1.45, harga: 6499000, ket: 'Super AMOLED+ 120Hz · Kamera 108 MP OIS · Baterai Besar 6.000 mAh' },
      { id: 'rogphone7', jenis: 'hp', tahun: 2023, merek: 'ASUS', nama: 'ASUS ROG Phone 7 (6.000 mAh · 65W)', ram: 12, storage: 256, mah: 6000, watt: 65, kamera: 1.55, harga: 10999000, ket: 'Snapdragon 8 Gen 2 · 165Hz AMOLED · HP flagship mainstream baterai terbesar 2023' },
      { id: 'oukitel_wp19pro', jenis: 'hp', tahun: 2023, merek: 'Oukitel', nama: 'Oukitel WP19 Pro (22.000 mAh · 33W)', ram: 8, storage: 256, mah: 22000, watt: 33, kamera: 1.3, harga: 5999000, ket: 'Rugged IP68/IP69K · Baterai Monster 22.000 mAh tahan berhari-hari · Kamera Night Vision' },
      { id: 'doogee_vmax', jenis: 'hp', tahun: 2023, merek: 'Doogee', nama: 'Doogee V Max 5G (22.000 mAh · 33W)', ram: 12, storage: 256, mah: 22000, watt: 33, kamera: 1.45, harga: 7499000, ket: 'Dimensity 1080 5G · Baterai 22.000 mAh · Kamera 108 MP + Night Vision · Tahan banting' },
      { id: 'unihertz_tank3', jenis: 'hp', tahun: 2023, merek: 'Unihertz', nama: 'Unihertz 8849 Tank 3 (23.800 mAh · 120W)', ram: 16, storage: 512, mah: 23800, watt: 120, kamera: 1.75, harga: 10999000, ket: 'HP baterai terbesar 2023 (23.800 mAh!) · Dimensity 8200 · Fast Charge 120W · Kamera 200 MP + Senter 1200 lm' },
      /* HP 2024+ */
      { id: 'infinixgt20', jenis: 'hp', tahun: 2024, merek: 'Infinix', nama: 'Infinix GT 20 Pro 5G (Charger 45W)', ram: 12, storage: 256, mah: 5000, watt: 45, kamera: 1.35, harga: 4399000, ket: 'Dimensity 8200 Ultimate · Layar 144Hz AMOLED · FastCharge 45W' },
      { id: 'realme13p', jenis: 'hp', tahun: 2024, merek: 'Realme', nama: 'Realme 13 Pro+ 5G (Charger 80W)', ram: 12, storage: 512, mah: 5200, watt: 80, kamera: 1.55, harga: 6499000, ket: 'Dual Sony Periscope OIS · SuperVOOC 80W · Desain Monet' },
      { id: 'realmegt6', jenis: 'hp', tahun: 2024, merek: 'Realme', nama: 'Realme GT 6 5G (Charger 100W)', ram: 12, storage: 256, mah: 5500, watt: 100, kamera: 1.65, harga: 7999000, ket: 'Snapdragon 8s Gen 3 · Layar 6000 nits · SuperVOOC 100W' },
      { id: 'xiaomi14tp', jenis: 'hp', tahun: 2024, merek: 'Xiaomi', nama: 'Xiaomi 14T Pro Leica (Charger 120W)', ram: 12, storage: 512, mah: 5000, watt: 120, kamera: 1.75, harga: 8499000, ket: 'Lensa Leica Summilux · Dimensity 9300+ · HyperCharge 120W' },
      { id: 'xiaomi14', jenis: 'hp', tahun: 2024, merek: 'Xiaomi', nama: 'Xiaomi 14 Compact Leica (Charger 90W)', ram: 12, storage: 256, mah: 4610, watt: 90, kamera: 1.82, harga: 11999000, ket: 'Snapdragon 8 Gen 3 · Leica Optics · HyperCharge 90W' },
      { id: 'oppofindx8', jenis: 'hp', tahun: 2024, merek: 'OPPO', nama: 'OPPO Find X8 Hasselblad (Charger 80W)', ram: 12, storage: 256, mah: 5630, watt: 80, kamera: 1.85, harga: 13999000, ket: 'Kamera Hasselblad · Baterai Silicon-Carbon 5630 mAh · SuperVOOC 80W' },
      { id: 's24ultra', jenis: 'hp', tahun: 2024, merek: 'Samsung', nama: 'Samsung Galaxy S24 Ultra 5G (Charger 45W)', ram: 12, storage: 512, mah: 5000, watt: 45, kamera: 1.95, harga: 21999000, ket: 'Rangka Titanium · Galaxy AI · Snapdragon 8 Gen 3 · 45W' },
      { id: 'iphone16pm', jenis: 'hp', tahun: 2024, merek: 'Apple', nama: 'iPhone 16 Pro Max (Charger 30W)', ram: 8, storage: 256, mah: 4685, watt: 30, kamera: 2.05, harga: 25999000, ket: 'A18 Pro · Camera Control · Layar 6,9" Super Retina XDR · 30W' },
      { id: 'redminote13pp', jenis: 'hp', tahun: 2024, merek: 'Xiaomi', nama: 'Redmi Note 13 Pro+ 5G (Charger 120W)', ram: 8, storage: 256, mah: 5000, watt: 120, kamera: 1.5, harga: 5999000, ket: 'Dimensity 7200 Ultra · Kamera 200 MP · HyperCharge 120W' },
      { id: 'iphone16', jenis: 'hp', tahun: 2024, merek: 'Apple', nama: 'Apple iPhone 16 128GB (Charger 25W)', ram: 8, storage: 128, mah: 3561, watt: 25, kamera: 1.7, harga: 15999000, ket: 'A18 · Camera Control · Apple Intelligence' },
      { id: 'galaxys24', jenis: 'hp', tahun: 2024, merek: 'Samsung', nama: 'Samsung Galaxy S24 5G (Charger 25W)', ram: 8, storage: 256, mah: 4000, watt: 25, kamera: 1.75, harga: 12999000, ket: 'Exynos 2400 · Galaxy AI · Layar 120Hz' },
      { id: 'oppoa3', jenis: 'hp', tahun: 2024, merek: 'OPPO', nama: 'OPPO A3 (Charger 45W)', ram: 8, storage: 256, mah: 5100, watt: 45, kamera: 1.15, harga: 2999000, ket: 'Snapdragon 6s Gen 1 · Layar 90Hz · SUPERVOOC 45W' },
      { id: 'vivov40', jenis: 'hp', tahun: 2024, merek: 'Vivo', nama: 'Vivo V40 5G (Charger 80W)', ram: 12, storage: 256, mah: 5500, watt: 80, kamera: 1.7, harga: 7499000, ket: 'Snapdragon 7 Gen 3 · Kamera ZEISS 50 MP · FlashCharge 80W' },
      /* === HP 2025 (RESMI INDONESIA) & HP 2026 (RILIS BERTAHAP SESUAI BULAN ASLI PER BRAND) === */
      /* Apple 2025 & 2026 (iPhone 18 series rilis resmi Oktober 2026) */
      { id: 'iphone16e', jenis: 'hp', tahun: 2025, bulanRilis: 3, merek: 'Apple', nama: 'iPhone 16e 128GB', ram: 8, storage: 128, mah: 4005, watt: 20, kamera: 1.72, harga: 12499000, ket: 'Chip A18 · Apple Intelligence · Kamera 48 MP Fusion · USB-C 20W' },
      { id: 'iphone17', jenis: 'hp', tahun: 2025, bulanRilis: 10, merek: 'Apple', nama: 'iPhone 17 256GB', ram: 8, storage: 256, mah: 3692, watt: 30, kamera: 1.9, harga: 16999000, ket: 'Chip A19 · ProMotion 120Hz 6,3" · Dual 48 MP · Fast Charge 30W' },
      { id: 'iphoneair', jenis: 'hp', tahun: 2025, bulanRilis: 10, merek: 'Apple', nama: 'iPhone Air 256GB', ram: 12, storage: 256, mah: 3149, watt: 30, kamera: 1.95, harga: 20499000, ket: 'Ultra tipis 5,6 mm Titanium · Chip A19 Pro · 120Hz 6,5" · 48 MP Fusion' },
      { id: 'iphone17pro', jenis: 'hp', tahun: 2025, bulanRilis: 10, merek: 'Apple', nama: 'iPhone 17 Pro 256GB', ram: 12, storage: 256, mah: 4252, watt: 40, kamera: 2.12, harga: 23499000, ket: 'Chip A19 Pro · Triple 48 MP Pro Fusion · Vapor Chamber · 40W' },
      { id: 'iphone17pm', jenis: 'hp', tahun: 2025, bulanRilis: 10, merek: 'Apple', nama: 'iPhone 17 Pro Max 256GB', ram: 12, storage: 256, mah: 5088, watt: 40, kamera: 2.2, harga: 25999000, ket: 'Chip A19 Pro · 6,9" ProMotion · Baterai 5.088 mAh · 8× Optical Zoom' },
      { id: 'iphone17e', jenis: 'hp', tahun: 2026, bulanRilis: 3, merek: 'Apple', nama: 'iPhone 17e 128GB', ram: 8, storage: 128, mah: 4100, watt: 25, kamera: 1.78, harga: 12799000, ket: 'Chip A19 · Dynamic Island · 48 MP Fusion · Rilis Maret 2026' },
      { id: 'iphone18', jenis: 'hp', tahun: 2026, bulanRilis: 10, merek: 'Apple', nama: 'iPhone 18 256GB', ram: 12, storage: 256, mah: 3950, watt: 35, kamera: 2.02, harga: 17499000, ket: 'Chip A20 (2nm) · 120Hz OLED · Dual 48 MP · Rilis Oktober 2026' },
      { id: 'iphone18air', jenis: 'hp', tahun: 2026, bulanRilis: 10, merek: 'Apple', nama: 'iPhone 18 Air 256GB', ram: 12, storage: 256, mah: 3500, watt: 35, kamera: 2.08, harga: 21499000, ket: 'Ultra tipis 5,5 mm · Chip A20 Pro · Silicon-Carbon · Rilis Okt 2026' },
      { id: 'iphone18pro', jenis: 'hp', tahun: 2026, bulanRilis: 10, merek: 'Apple', nama: 'iPhone 18 Pro 256GB', ram: 12, storage: 256, mah: 4550, watt: 45, kamera: 2.25, harga: 24499000, ket: 'Chip A20 Pro (2nm) · Variable Aperture 48 MP · Rilis Oktober 2026' },
      { id: 'iphone18pm', jenis: 'hp', tahun: 2026, bulanRilis: 10, merek: 'Apple', nama: 'iPhone 18 Pro Max 512GB', ram: 16, storage: 512, mah: 5300, watt: 45, kamera: 2.35, harga: 28999000, ket: 'Chip A20 Pro · Triple 48 MP Variable Aperture · 6,9" · Rilis Okt 2026' },
      /* Samsung 2025 & 2026 (S26 rilis Feb 2026, A37/A57 Mar 2026, Z Fold8/Flip8 Agu 2026) */
      { id: 'galaxya06_5g', jenis: 'hp', tahun: 2025, bulanRilis: 3, merek: 'Samsung', nama: 'Samsung Galaxy A06 5G', ram: 6, storage: 128, mah: 5000, watt: 25, kamera: 1.15, harga: 2399000, ket: 'Dimensity 6300 · 90Hz · IP54 · 4× OS Update · 25W' },
      { id: 'galaxya16_5g', jenis: 'hp', tahun: 2025, bulanRilis: 1, merek: 'Samsung', nama: 'Samsung Galaxy A16 5G', ram: 8, storage: 256, mah: 5000, watt: 25, kamera: 1.25, harga: 3799000, ket: 'Dimensity 6300 · Super AMOLED 90Hz · 6 tahun update · 25W' },
      { id: 'galaxya26_5g', jenis: 'hp', tahun: 2025, bulanRilis: 3, merek: 'Samsung', nama: 'Samsung Galaxy A26 5G', ram: 8, storage: 256, mah: 5000, watt: 25, kamera: 1.35, harga: 3999000, ket: 'Exynos 1380 · Super AMOLED 120Hz · IP67 · OIS 50 MP' },
      { id: 'galaxya36_5g', jenis: 'hp', tahun: 2025, bulanRilis: 3, merek: 'Samsung', nama: 'Samsung Galaxy A36 5G', ram: 8, storage: 256, mah: 5000, watt: 45, kamera: 1.48, harga: 5699000, ket: 'Snapdragon 6 Gen 3 · Super AMOLED 120Hz · Super Fast Charge 45W' },
      { id: 'galaxya56_5g', jenis: 'hp', tahun: 2025, bulanRilis: 3, merek: 'Samsung', nama: 'Samsung Galaxy A56 5G', ram: 12, storage: 256, mah: 5000, watt: 45, kamera: 1.62, harga: 7199000, ket: 'Exynos 1580 · Awesome Intelligence · IP67 · 45W Fast Charge' },
      { id: 'galaxys25', jenis: 'hp', tahun: 2025, bulanRilis: 2, merek: 'Samsung', nama: 'Samsung Galaxy S25 5G', ram: 12, storage: 256, mah: 4000, watt: 25, kamera: 1.85, harga: 14999000, ket: 'Snapdragon 8 Elite for Galaxy · Compact 6,2" · Galaxy AI' },
      { id: 'galaxys25p', jenis: 'hp', tahun: 2025, bulanRilis: 2, merek: 'Samsung', nama: 'Samsung Galaxy S25+ 5G', ram: 12, storage: 256, mah: 4900, watt: 45, kamera: 1.9, harga: 17999000, ket: 'Snapdragon 8 Elite · QHD+ 6,7" 120Hz · Fast Charging 45W' },
      { id: 'galaxys25edge', jenis: 'hp', tahun: 2025, bulanRilis: 5, merek: 'Samsung', nama: 'Samsung Galaxy S25 Edge', ram: 12, storage: 256, mah: 3900, watt: 25, kamera: 1.95, harga: 19499000, ket: 'Super tipis 5,8 mm Titanium · Kamera 200 MP · Snapdragon 8 Elite' },
      { id: 's25ultra', jenis: 'hp', tahun: 2025, bulanRilis: 2, merek: 'Samsung', nama: 'Samsung Galaxy S25 Ultra 5G', ram: 12, storage: 512, mah: 5000, watt: 45, kamera: 2.1, harga: 22999000, ket: 'Snapdragon 8 Elite for Galaxy · Titanium · S-Pen · Kamera 200 MP' },
      { id: 'zflip7', jenis: 'hp', tahun: 2025, bulanRilis: 8, merek: 'Samsung', nama: 'Samsung Galaxy Z Flip7 5G', ram: 12, storage: 256, mah: 4300, watt: 25, kamera: 1.82, harga: 17999000, ket: 'FlexWindow penuh 4,1" · Lipat tipis · Baterai 4.300 mAh' },
      { id: 'zfold7', jenis: 'hp', tahun: 2025, bulanRilis: 8, merek: 'Samsung', nama: 'Samsung Galaxy Z Fold7 5G', ram: 12, storage: 512, mah: 4400, watt: 25, kamera: 2.02, harga: 28499000, ket: 'Layar lipat 8,0" super tipis 8,9 mm · Kamera 200 MP · Snapdragon 8 Elite' },
      { id: 'galaxys26', jenis: 'hp', tahun: 2026, bulanRilis: 2, merek: 'Samsung', nama: 'Samsung Galaxy S26 5G', ram: 12, storage: 256, mah: 4300, watt: 35, kamera: 1.95, harga: 15499000, ket: 'Snapdragon 8 Elite Gen 5 · 6,3" 120Hz · Rilis Februari 2026' },
      { id: 'galaxys26p', jenis: 'hp', tahun: 2026, bulanRilis: 2, merek: 'Samsung', nama: 'Samsung Galaxy S26+ 5G', ram: 12, storage: 512, mah: 5000, watt: 45, kamera: 2.0, harga: 18999000, ket: 'Snapdragon 8 Elite Gen 5 · QHD+ · 5.000 mAh · Rilis Feb 2026' },
      { id: 's26ultra', jenis: 'hp', tahun: 2026, bulanRilis: 2, merek: 'Samsung', nama: 'Samsung Galaxy S26 Ultra 5G', ram: 16, storage: 512, mah: 5200, watt: 60, kamera: 2.25, harga: 24499000, ket: 'Snapdragon 8 Elite Gen 5 · 200 MP Generasi Baru · 60W · Rilis Feb 2026' },
      { id: 'galaxya37_5g', jenis: 'hp', tahun: 2026, bulanRilis: 3, merek: 'Samsung', nama: 'Samsung Galaxy A37 5G', ram: 8, storage: 256, mah: 5200, watt: 45, kamera: 1.55, harga: 5799000, ket: 'Super AMOLED 120Hz · IP67 · 5.200 mAh · Rilis Maret 2026' },
      { id: 'galaxya57_5g', jenis: 'hp', tahun: 2026, bulanRilis: 3, merek: 'Samsung', nama: 'Samsung Galaxy A57 5G', ram: 12, storage: 256, mah: 5200, watt: 45, kamera: 1.7, harga: 7399000, ket: 'Exynos 1680 · Bingkai Metal · IP67 · 45W · Rilis Maret 2026' },
      { id: 'zfold8', jenis: 'hp', tahun: 2026, bulanRilis: 8, merek: 'Samsung', nama: 'Samsung Galaxy Z Fold8 5G', ram: 16, storage: 512, mah: 5000, watt: 45, kamera: 2.18, harga: 29999000, ket: 'Lipat ultra-tipis · Baterai 5.000 mAh Silicon-Carbon · Rilis Agu 2026' },
      /* Xiaomi / Redmi / POCO 2025 & 2026 (lengkap resmi Indonesia!) */
      { id: 'redmia5', jenis: 'hp', tahun: 2025, bulanRilis: 3, merek: 'Xiaomi', nama: 'Xiaomi Redmi A5', ram: 4, storage: 128, mah: 5200, watt: 15, kamera: 1.05, harga: 1199000, ket: 'Layar 120Hz 6,88" · Baterai 5.200 mAh · Kamera 32 MP' },
      { id: 'redmi14c', jenis: 'hp', tahun: 2025, bulanRilis: 1, merek: 'Xiaomi', nama: 'Xiaomi Redmi 14C', ram: 8, storage: 256, mah: 5160, watt: 18, kamera: 1.12, harga: 1799000, ket: 'Helio G81-Ultra · 120Hz · Kamera 50 MP · Fast Charge 18W' },
      { id: 'redminote14', jenis: 'hp', tahun: 2025, bulanRilis: 1, merek: 'Xiaomi', nama: 'Redmi Note 14 4G', ram: 8, storage: 256, mah: 5500, watt: 33, kamera: 1.32, harga: 2599000, ket: 'Helio G99-Ultra · AMOLED 120Hz · Kamera 108 MP · 5.500 mAh' },
      { id: 'redminote14_5g', jenis: 'hp', tahun: 2025, bulanRilis: 1, merek: 'Xiaomi', nama: 'Redmi Note 14 5G', ram: 8, storage: 256, mah: 5110, watt: 45, kamera: 1.42, harga: 3199000, ket: 'Dimensity 7025-Ultra · OIS 108 MP · AMOLED 120Hz · 45W' },
      { id: 'redminote14pro', jenis: 'hp', tahun: 2025, bulanRilis: 1, merek: 'Xiaomi', nama: 'Redmi Note 14 Pro 5G', ram: 12, storage: 512, mah: 5110, watt: 45, kamera: 1.62, harga: 4999000, ket: 'Dimensity 7300-Ultra · Kamera 200 MP OIS · IP68 · Curved AMOLED' },
      { id: 'redminote14pp', jenis: 'hp', tahun: 2025, bulanRilis: 1, merek: 'Xiaomi', nama: 'Redmi Note 14 Pro+ 5G', ram: 12, storage: 512, mah: 5110, watt: 120, kamera: 1.72, harga: 5999000, ket: 'Snapdragon 7s Gen 3 · 200 MP OIS · IP68 · HyperCharge 120W' },
      { id: 'pocom7pro', jenis: 'hp', tahun: 2025, bulanRilis: 4, merek: 'Xiaomi', nama: 'POCO M7 Pro 5G', ram: 8, storage: 256, mah: 5110, watt: 45, kamera: 1.35, harga: 2999000, ket: 'Dimensity 7025-Ultra · Sony IMX882 OIS · AMOLED 120Hz 2100 nits' },
      { id: 'pocox7', jenis: 'hp', tahun: 2025, bulanRilis: 2, merek: 'Xiaomi', nama: 'POCO X7 5G', ram: 12, storage: 512, mah: 5110, watt: 45, kamera: 1.48, harga: 4399000, ket: 'Dimensity 7300-Ultra · 1.5K Curved AMOLED · IP68 · 50 MP OIS' },
      { id: 'pocox7pro', jenis: 'hp', tahun: 2025, bulanRilis: 2, merek: 'Xiaomi', nama: 'POCO X7 Pro 5G (6.000 mAh)', ram: 12, storage: 512, mah: 6000, watt: 90, kamera: 1.58, harga: 4999000, ket: 'Dimensity 8400-Ultra · Baterai Silicon-Carbon 6.000 mAh · HyperCharge 90W' },
      { id: 'pocof7pro', jenis: 'hp', tahun: 2025, bulanRilis: 4, merek: 'Xiaomi', nama: 'POCO F7 Pro 5G (6.000 mAh)', ram: 12, storage: 512, mah: 6000, watt: 90, kamera: 1.72, harga: 7499000, ket: 'Snapdragon 8 Gen 3 · 2K AMOLED 120Hz · IP68 · 6.000 mAh 90W' },
      { id: 'pocof7ultra', jenis: 'hp', tahun: 2025, bulanRilis: 4, merek: 'Xiaomi', nama: 'POCO F7 Ultra 5G', ram: 16, storage: 512, mah: 5300, watt: 120, kamera: 1.85, harga: 9999000, ket: 'Snapdragon 8 Elite · VisionBoost D7 · Floating Telephoto · 120W' },
      { id: 'xiaomi15', jenis: 'hp', tahun: 2025, bulanRilis: 3, merek: 'Xiaomi', nama: 'Xiaomi 15 Leica 5G', ram: 12, storage: 512, mah: 5240, watt: 90, kamera: 1.98, harga: 12999000, ket: 'Snapdragon 8 Elite · Compact 6,36" · Triple Leica 50 MP · 90W' },
      { id: 'xiaomi15u', jenis: 'hp', tahun: 2025, bulanRilis: 3, merek: 'Xiaomi', nama: 'Xiaomi 15 Ultra Leica (6.000 mAh)', ram: 16, storage: 512, mah: 6000, watt: 90, kamera: 2.15, harga: 18999000, ket: 'Sensor 1 inci Leica Summilux + Periscope 200 MP · Snapdragon 8 Elite' },
      { id: 'xiaomi15tp', jenis: 'hp', tahun: 2025, bulanRilis: 10, merek: 'Xiaomi', nama: 'Xiaomi 15T Pro Leica', ram: 12, storage: 512, mah: 5500, watt: 120, kamera: 1.88, harga: 9499000, ket: 'Dimensity 9400+ · Lensa Leica 5× Telephoto · 5.500 mAh 120W' },
      { id: 'redminote15_5g', jenis: 'hp', tahun: 2026, bulanRilis: 2, merek: 'Xiaomi', nama: 'Redmi Note 15 5G', ram: 8, storage: 256, mah: 5800, watt: 45, kamera: 1.48, harga: 3399000, ket: 'Snapdragon 6 Gen 4 · AMOLED 120Hz · 5.800 mAh · Rilis Feb 2026' },
      { id: 'redminote15pp', jenis: 'hp', tahun: 2026, bulanRilis: 2, merek: 'Xiaomi', nama: 'Redmi Note 15 Pro+ 5G (6.500 mAh)', ram: 12, storage: 512, mah: 6500, watt: 90, kamera: 1.78, harga: 6199000, ket: 'Snapdragon 7s Gen 4 · 200 MP OIS · 6.500 mAh Si/C · Rilis Feb 2026' },
      { id: 'pocox8pro', jenis: 'hp', tahun: 2026, bulanRilis: 3, merek: 'Xiaomi', nama: 'POCO X8 Pro 5G (6.500 mAh)', ram: 12, storage: 512, mah: 6500, watt: 90, kamera: 1.65, harga: 5299000, ket: 'Dimensity 8500-Ultra · 6.500 mAh Si/C · 90W · Rilis Maret 2026' },
      { id: 'xiaomi16', jenis: 'hp', tahun: 2026, bulanRilis: 3, merek: 'Xiaomi', nama: 'Xiaomi 16 Leica 5G (6.300 mAh)', ram: 12, storage: 512, mah: 6300, watt: 100, kamera: 2.08, harga: 13499000, ket: 'Snapdragon 8 Elite Gen 5 · Compact 6,36" 6.300 mAh · Rilis Mar 2026' },
      { id: 'xiaomi16u', jenis: 'hp', tahun: 2026, bulanRilis: 4, merek: 'Xiaomi', nama: 'Xiaomi 16 Ultra Leica (6.500 mAh)', ram: 16, storage: 1024, mah: 6500, watt: 100, kamera: 2.28, harga: 19999000, ket: 'Snapdragon 8 Elite Gen 5 · Leica 200 MP Periscope · Rilis Apr 2026' },
      { id: 'pocof8ultra', jenis: 'hp', tahun: 2026, bulanRilis: 5, merek: 'Xiaomi', nama: 'POCO F8 Ultra 5G (6.500 mAh)', ram: 16, storage: 512, mah: 6500, watt: 120, kamera: 1.92, harga: 10499000, ket: 'Snapdragon 8 Elite Gen 5 · 6.500 mAh · 120W · Rilis Mei 2026' },
      /* OPPO 2025 & 2026 */
      { id: 'oppoa5pro', jenis: 'hp', tahun: 2025, bulanRilis: 3, merek: 'OPPO', nama: 'OPPO A5 Pro 5G (5.800 mAh)', ram: 8, storage: 256, mah: 5800, watt: 45, kamera: 1.28, harga: 4299000, ket: 'Tahan air & benturan IP69 Military Grade · 5.800 mAh · 45W' },
      { id: 'opporeno13_5g', jenis: 'hp', tahun: 2025, bulanRilis: 1, merek: 'OPPO', nama: 'OPPO Reno13 5G', ram: 12, storage: 256, mah: 5600, watt: 80, kamera: 1.65, harga: 8999000, ket: 'Dimensity 8350 · IP69 Underwater Photo · AI Livephoto · 80W' },
      { id: 'opporeno14_5g', jenis: 'hp', tahun: 2025, bulanRilis: 7, merek: 'OPPO', nama: 'OPPO Reno14 5G (6.000 mAh)', ram: 12, storage: 256, mah: 6000, watt: 80, kamera: 1.75, harga: 7999000, ket: 'Dimensity 8350 · 3,5× Telephoto 50 MP · 6.000 mAh · 80W' },
      { id: 'oppofindn5', jenis: 'hp', tahun: 2025, bulanRilis: 4, merek: 'OPPO', nama: 'OPPO Find N5 Foldable', ram: 16, storage: 512, mah: 5600, watt: 80, kamera: 2.0, harga: 27999000, ket: 'HP lipat tertipis 8,93 mm · Snapdragon 8 Elite · Hasselblad · 5.600 mAh' },
      { id: 'oppofindx9p', jenis: 'hp', tahun: 2025, bulanRilis: 11, merek: 'OPPO', nama: 'OPPO Find X9 Pro Hasselblad', ram: 16, storage: 512, mah: 7500, watt: 80, kamera: 2.15, harga: 18999000, ket: 'Dimensity 9500 · Hasselblad 200 MP Telephoto · 7.500 mAh Si/C' },
      { id: 'opporeno15_5g', jenis: 'hp', tahun: 2026, bulanRilis: 2, merek: 'OPPO', nama: 'OPPO Reno15 5G (6.200 mAh)', ram: 12, storage: 256, mah: 6200, watt: 80, kamera: 1.82, harga: 8299000, ket: 'Kamera 200 MP AI Portrait · 6.200 mAh · IP69 · Rilis Feb 2026' },
      { id: 'oppofindx9u', jenis: 'hp', tahun: 2026, bulanRilis: 5, merek: 'OPPO', nama: 'OPPO Find X9 Ultra Hasselblad', ram: 16, storage: 1024, mah: 7000, watt: 100, kamera: 2.3, harga: 22999000, ket: 'Dual Periscope Hasselblad · Snapdragon 8 Elite Gen 5 · Rilis Mei 2026' },
      /* Vivo & iQOO 2025 & 2026 */
      { id: 'vivoy29', jenis: 'hp', tahun: 2025, bulanRilis: 2, merek: 'Vivo', nama: 'Vivo Y29 (6.500 mAh · 44W)', ram: 8, storage: 256, mah: 6500, watt: 44, kamera: 1.22, harga: 2899000, ket: 'Baterai BlueVolt 6.500 mAh tahan 3 hari · Snapdragon 685 · 44W' },
      { id: 'vivov50', jenis: 'hp', tahun: 2025, bulanRilis: 3, merek: 'Vivo', nama: 'Vivo V50 5G ZEISS (6.000 mAh)', ram: 12, storage: 512, mah: 6000, watt: 90, kamera: 1.78, harga: 7999000, ket: 'All-50 MP ZEISS Optics · IP68/IP69 · 6.000 mAh BlueVolt · 90W' },
      { id: 'iqooz10', jenis: 'hp', tahun: 2025, bulanRilis: 6, merek: 'Vivo', nama: 'iQOO Z10 5G (7.300 mAh · 90W)', ram: 12, storage: 256, mah: 7300, watt: 90, kamera: 1.5, harga: 4299000, ket: 'Baterai rekor tipis 7.300 mAh! · Snapdragon 7s Gen 3 · FlashCharge 90W' },
      { id: 'iqoo13', jenis: 'hp', tahun: 2025, bulanRilis: 1, merek: 'Vivo', nama: 'iQOO 13 5G (6.150 mAh · 120W)', ram: 16, storage: 512, mah: 6150, watt: 120, kamera: 1.78, harga: 9999000, ket: 'Snapdragon 8 Elite · Layar 144Hz LTPO · Baterai 6.150 mAh + 120W' },
      { id: 'vivox200p', jenis: 'hp', tahun: 2025, bulanRilis: 1, merek: 'Vivo', nama: 'Vivo X200 Pro ZEISS 200MP', ram: 16, storage: 512, mah: 6000, watt: 90, kamera: 2.08, harga: 17999000, ket: 'Telephoto ZEISS APO 200 MP · Dimensity 9400 · Baterai 6.000 mAh' },
      { id: 'iqoo15', jenis: 'hp', tahun: 2026, bulanRilis: 2, merek: 'Vivo', nama: 'iQOO 15 5G (7.000 mAh · 120W)', ram: 16, storage: 512, mah: 7000, watt: 120, kamera: 1.9, harga: 10999000, ket: 'Snapdragon 8 Elite Gen 5 · 7.000 mAh · 144Hz · Rilis Feb 2026' },
      { id: 'vivov60', jenis: 'hp', tahun: 2026, bulanRilis: 3, merek: 'Vivo', nama: 'Vivo V60 5G ZEISS (6.500 mAh)', ram: 12, storage: 512, mah: 6500, watt: 90, kamera: 1.88, harga: 8299000, ket: 'ZEISS Telephoto 50 MP · 6.500 mAh BlueVolt · Rilis Maret 2026' },
      { id: 'vivox300p', jenis: 'hp', tahun: 2026, bulanRilis: 4, merek: 'Vivo', nama: 'Vivo X300 Pro ZEISS (6.500 mAh)', ram: 16, storage: 512, mah: 6500, watt: 90, kamera: 2.26, harga: 18999000, ket: 'Dimensity 9500 · ZEISS APO 200 MP Gen-2 · Rilis April 2026' },
      /* Realme, Infinix, TECNO, ASUS, Unihertz 2025 & 2026 */
      { id: 'realmec75', jenis: 'hp', tahun: 2025, bulanRilis: 1, merek: 'Realme', nama: 'Realme C75 (6.000 mAh · IP69)', ram: 8, storage: 256, mah: 6000, watt: 45, kamera: 1.2, harga: 2799000, ket: 'Tahan air semprot IP69 + tahan banting · 6.000 mAh · 45W' },
      { id: 'realme14_5g', jenis: 'hp', tahun: 2025, bulanRilis: 5, merek: 'Realme', nama: 'Realme 14 5G (6.000 mAh)', ram: 8, storage: 256, mah: 6000, watt: 45, kamera: 1.45, harga: 4399000, ket: 'Snapdragon 6 Gen 4 · AMOLED 120Hz · 6.000 mAh Titan Battery' },
      { id: 'realmegt7', jenis: 'hp', tahun: 2025, bulanRilis: 6, merek: 'Realme', nama: 'Realme GT 7 5G (7.000 mAh · 120W)', ram: 12, storage: 512, mah: 7000, watt: 120, kamera: 1.78, harga: 8499000, ket: 'Dimensity 9400e · Baterai 7.000 mAh + SuperVOOC 120W!' },
      { id: 'realme15pp', jenis: 'hp', tahun: 2026, bulanRilis: 3, merek: 'Realme', nama: 'Realme 15 Pro+ 5G (6.500 mAh)', ram: 12, storage: 512, mah: 6500, watt: 80, kamera: 1.75, harga: 6999000, ket: 'Periscope OIS · 6.500 mAh · 80W · Rilis Maret 2026' },
      { id: 'realmegt8p', jenis: 'hp', tahun: 2026, bulanRilis: 5, merek: 'Realme', nama: 'Realme GT 8 Pro (7.000 mAh)', ram: 16, storage: 512, mah: 7000, watt: 120, kamera: 2.02, harga: 11499000, ket: 'Snapdragon 8 Elite Gen 5 · 200 MP Periscope · Rilis Mei 2026' },
      { id: 'infinixnote50', jenis: 'hp', tahun: 2025, bulanRilis: 3, merek: 'Infinix', nama: 'Infinix Note 50 Pro (5.200 mAh)', ram: 8, storage: 256, mah: 5200, watt: 90, kamera: 1.4, harga: 3199000, ket: 'Rangka Metal · AMOLED 144Hz · FastCharge 90W + Wireless 30W' },
      { id: 'infinixgt30p', jenis: 'hp', tahun: 2025, bulanRilis: 5, merek: 'Infinix', nama: 'Infinix GT 30 Pro 5G', ram: 12, storage: 512, mah: 5500, watt: 45, kamera: 1.52, harga: 4699000, ket: 'Dimensity 8350 Ultimate · Shoulder Trigger Gaming · 144Hz AMOLED' },
      { id: 'infinixnote60p', jenis: 'hp', tahun: 2026, bulanRilis: 4, merek: 'Infinix', nama: 'Infinix Note 60 Pro 5G', ram: 12, storage: 256, mah: 6000, watt: 90, kamera: 1.55, harga: 3699000, ket: 'AMOLED 144Hz · 6.000 mAh · 90W · Rilis April 2026' },
      { id: 'tecnopova6p', jenis: 'hp', tahun: 2025, bulanRilis: 1, merek: 'TECNO', nama: 'TECNO POVA 6 Pro 5G (6.000 mAh)', ram: 12, storage: 256, mah: 6000, watt: 70, kamera: 1.35, harga: 3299000, ket: 'Dimensity 6080 · AMOLED 120Hz · Baterai 6.000 mAh + 70W' },
      { id: 'tecnocamon40p', jenis: 'hp', tahun: 2025, bulanRilis: 4, merek: 'TECNO', nama: 'TECNO Camon 40 Pro 5G', ram: 8, storage: 256, mah: 5200, watt: 45, kamera: 1.62, harga: 3899000, ket: 'Sony LYT-700C OIS · IP68/IP69 · FlashSnap AI · 144Hz AMOLED' },
      { id: 'tecnopova7u', jenis: 'hp', tahun: 2025, bulanRilis: 7, merek: 'TECNO', nama: 'TECNO POVA 7 Ultra 5G (6.000 mAh)', ram: 12, storage: 256, mah: 6000, watt: 70, kamera: 1.48, harga: 4999000, ket: 'Dimensity 8350 Ultimate · 6.000 mAh + Wireless 30W · 144Hz' },
      { id: 'tecnocamon50p', jenis: 'hp', tahun: 2026, bulanRilis: 4, merek: 'TECNO', nama: 'TECNO Camon 50 Pro 5G', ram: 12, storage: 256, mah: 6000, watt: 70, kamera: 1.72, harga: 4299000, ket: 'Kamera Periscope AI · 6.000 mAh · IP69 · Rilis April 2026' },
      { id: 'rogphone9p', jenis: 'hp', tahun: 2025, bulanRilis: 3, merek: 'ASUS', nama: 'ASUS ROG Phone 9 Pro (5.800 mAh)', ram: 16, storage: 512, mah: 5800, watt: 65, kamera: 1.75, harga: 19999000, ket: 'Snapdragon 8 Elite · AniMe Vision LED · 185Hz AMOLED · AirTrigger' },
      { id: 'rogphone10p', jenis: 'hp', tahun: 2026, bulanRilis: 3, merek: 'ASUS', nama: 'ASUS ROG Phone 10 Pro (6.500 mAh)', ram: 16, storage: 512, mah: 6500, watt: 80, kamera: 1.88, harga: 21499000, ket: 'Snapdragon 8 Elite Gen 5 · 185Hz · 6.500 mAh · Rilis Maret 2026' },
      { id: 'unihertz_tank3p', jenis: 'hp', tahun: 2025, bulanRilis: 2, merek: 'Unihertz', nama: 'Unihertz Tank 3 Pro (23.800 mAh)', ram: 16, storage: 512, mah: 23800, watt: 120, kamera: 1.8, harga: 12999000, ket: 'Baterai monster 23.800 mAh + Proyektor DLP + Fast Charge 120W' },
      { id: 'unihertz_tank4u', jenis: 'hp', tahun: 2026, bulanRilis: 5, merek: 'Unihertz', nama: 'Unihertz Tank 4 Ultra (25.000 mAh)', ram: 16, storage: 1024, mah: 25000, watt: 120, kamera: 1.9, harga: 14999000, ket: 'Baterai 25.000 mAh · Proyektor 720p · 120W · Rilis Mei 2026' },
      /* === HP GENERASI MASA DEPAN 2027–2028 (TERBUKA OTOMATIS SESUAI TAHUN & BULAN KALENDER GAME) === */
      { id: 'galaxys27u', jenis: 'hp', tahun: 2027, bulanRilis: 2, merek: 'Samsung', nama: 'Samsung Galaxy S27 Ultra 5G', ram: 16, storage: 512, mah: 5500, watt: 65, kamera: 2.38, harga: 24999000, ket: 'Snapdragon 8 Elite Gen 6 · Si/C 5.500 mAh · Kamera 200 MP AI Pro · Rilis Feb 2027' },
      { id: 'xiaomi17u', jenis: 'hp', tahun: 2027, bulanRilis: 3, merek: 'Xiaomi', nama: 'Xiaomi 17 Ultra Leica (7.000 mAh)', ram: 16, storage: 1024, mah: 7000, watt: 120, kamera: 2.4, harga: 20499000, ket: 'Leica APO Optical Zoom · Baterai Si/C 7.000 mAh · 120W · Rilis Mar 2027' },
      { id: 'vivox400p', jenis: 'hp', tahun: 2027, bulanRilis: 4, merek: 'Vivo', nama: 'Vivo X400 Pro ZEISS (7.000 mAh)', ram: 16, storage: 512, mah: 7000, watt: 100, kamera: 2.36, harga: 19499000, ket: 'Dimensity 9600 · ZEISS Dual Telephoto · 7.000 mAh · Rilis Apr 2027' },
      { id: 'oppofindx10u', jenis: 'hp', tahun: 2027, bulanRilis: 5, merek: 'OPPO', nama: 'OPPO Find X10 Ultra Hasselblad', ram: 16, storage: 1024, mah: 7200, watt: 100, kamera: 2.42, harga: 23499000, ket: 'Hasselblad Master Optics · 7.200 mAh Si/C · IP69 · Rilis Mei 2027' },
      { id: 'iphone19', jenis: 'hp', tahun: 2027, bulanRilis: 10, merek: 'Apple', nama: 'iPhone 19 256GB (20th Edition)', ram: 12, storage: 256, mah: 4200, watt: 40, kamera: 2.15, harga: 17999000, ket: 'Chip A21 · Layar Full-Display Tanpa Notch · Dual 48 MP · Rilis Okt 2027' },
      { id: 'iphone19pm', jenis: 'hp', tahun: 2027, bulanRilis: 10, merek: 'Apple', nama: 'iPhone 19 Pro Max 512GB', ram: 16, storage: 512, mah: 5600, watt: 50, kamera: 2.48, harga: 29999000, ket: 'Chip A21 Pro · Under-Display Face ID · Triple 48 MP Pro · Rilis Okt 2027' },
      { id: 'galaxys28u', jenis: 'hp', tahun: 2028, bulanRilis: 2, merek: 'Samsung', nama: 'Samsung Galaxy S28 Ultra 5G', ram: 16, storage: 1024, mah: 6000, watt: 65, kamera: 2.52, harga: 25999000, ket: 'Generasi 2028 · Baterai 6.000 mAh Si/C · Kamera 250 MP · Rilis Feb 2028' },
      { id: 'xiaomi18u', jenis: 'hp', tahun: 2028, bulanRilis: 3, merek: 'Xiaomi', nama: 'Xiaomi 18 Ultra Leica (7.500 mAh)', ram: 24, storage: 1024, mah: 7500, watt: 120, kamera: 2.55, harga: 21499000, ket: 'RAM 24 GB · Leica Continuous Optical Zoom · 7.500 mAh · Rilis Mar 2028' },
      { id: 'iphone20pm', jenis: 'hp', tahun: 2028, bulanRilis: 10, merek: 'Apple', nama: 'iPhone 20 Pro Max 1TB', ram: 16, storage: 1024, mah: 5900, watt: 55, port: 'typec', chip: 'Apple A22 Pro (1.4nm)', maAktif: 270, kamera: 2.6, harga: 31999000, ket: 'Chip A22 Pro (1.4nm) · Full Glass Display · 10× Optical · Rilis Okt 2028' },

      /* === EKSPANSI 100+ HP REALISTIS LENGKAP (SPEK BATERAI, CHIPSET, PORT, & EFISIENSI DUNIA NYATA) === */
      /* Apple (iPhone 11–18 lengkap: Lightning untuk seri <=14, Type-C untuk seri 15+) */
      { id: 'iphone11pro', jenis: 'hp', tahun: 2023, merek: 'Apple', nama: 'iPhone 11 Pro 256GB', ram: 4, storage: 256, mah: 3046, watt: 18, port: 'lightning', chip: 'Apple A13 Bionic', maAktif: 340, kamera: 1.48, harga: 7499000, ket: 'OLED 5,8" · Triple 12 MP · Port Lightning' },
      { id: 'iphone12mini', jenis: 'hp', tahun: 2023, merek: 'Apple', nama: 'iPhone 12 mini 128GB', ram: 4, storage: 128, mah: 2227, watt: 20, port: 'lightning', chip: 'Apple A14 Bionic', maAktif: 330, kamera: 1.46, harga: 7999000, ket: 'Compact 5,4" · Baterai mungil 2.227 mAh · Port Lightning' },
      { id: 'iphone12pm', jenis: 'hp', tahun: 2023, merek: 'Apple', nama: 'iPhone 12 Pro Max 256GB', ram: 6, storage: 256, mah: 3687, watt: 20, port: 'lightning', chip: 'Apple A14 Bionic', maAktif: 325, kamera: 1.62, harga: 10999000, ket: '6,7" Super Retina XDR · LiDAR · Port Lightning' },
      { id: 'iphone13mini', jenis: 'hp', tahun: 2023, merek: 'Apple', nama: 'iPhone 13 mini 128GB', ram: 4, storage: 128, mah: 2438, watt: 20, port: 'lightning', chip: 'Apple A15 Bionic', maAktif: 300, kamera: 1.56, harga: 9499000, ket: 'Compact 5,4" efisien A15 · Port Lightning' },
      { id: 'iphone13pro', jenis: 'hp', tahun: 2023, merek: 'Apple', nama: 'iPhone 13 Pro 256GB', ram: 6, storage: 256, mah: 3095, watt: 23, port: 'lightning', chip: 'Apple A15 Bionic', maAktif: 305, kamera: 1.68, harga: 12999000, ket: 'ProMotion 120Hz · Telephoto 3× · Port Lightning' },
      { id: 'iphone13pm', jenis: 'hp', tahun: 2023, merek: 'Apple', nama: 'iPhone 13 Pro Max 256GB', ram: 6, storage: 256, mah: 4352, watt: 27, port: 'lightning', chip: 'Apple A15 Bionic', maAktif: 295, kamera: 1.72, harga: 14999000, ket: 'Raja awet baterai iPhone era Lightning · 4.352 mAh' },
      { id: 'iphone14plus', jenis: 'hp', tahun: 2023, merek: 'Apple', nama: 'iPhone 14 Plus 128GB', ram: 6, storage: 128, mah: 4325, watt: 20, port: 'lightning', chip: 'Apple A15 Bionic', maAktif: 295, kamera: 1.62, harga: 13499000, ket: 'Layar besar 6,7" baterai sangat awet · Port Lightning' },
      { id: 'iphone14pm', jenis: 'hp', tahun: 2023, merek: 'Apple', nama: 'iPhone 14 Pro Max 256GB', ram: 6, storage: 256, mah: 4323, watt: 27, port: 'lightning', chip: 'Apple A16 Bionic', maAktif: 305, kamera: 1.82, harga: 17999000, ket: 'Dynamic Island · 48 MP · Port Lightning terakhir seri Pro' },
      { id: 'iphone15plus', jenis: 'hp', tahun: 2023, merek: 'Apple', nama: 'iPhone 15 Plus 128GB', ram: 6, storage: 128, mah: 4383, watt: 25, port: 'typec', chip: 'Apple A16 Bionic', maAktif: 288, kamera: 1.68, harga: 15499000, ket: '6,7" 4.383 mAh super irit iOS · Port Type-C' },
      { id: 'iphone15pro', jenis: 'hp', tahun: 2023, merek: 'Apple', nama: 'iPhone 15 Pro 256GB', ram: 8, storage: 256, mah: 3274, watt: 25, port: 'typec', chip: 'Apple A17 Pro (3nm)', maAktif: 315, kamera: 1.85, harga: 19999000, ket: 'Titanium 6,1" · A17 Pro · Port Type-C' },
      { id: 'iphone16plus', jenis: 'hp', tahun: 2024, merek: 'Apple', nama: 'iPhone 16 Plus 128GB', ram: 8, storage: 128, mah: 4674, watt: 25, port: 'typec', chip: 'Apple A18 (3nm)', maAktif: 278, kamera: 1.76, harga: 17999000, ket: 'Baterai 4.674 mAh + A18 super hemat daya · Type-C' },
      { id: 'iphone16pro', jenis: 'hp', tahun: 2024, merek: 'Apple', nama: 'iPhone 16 Pro 256GB', ram: 8, storage: 256, mah: 3582, watt: 30, port: 'typec', chip: 'Apple A18 Pro (3nm)', maAktif: 295, kamera: 1.98, harga: 21499000, ket: '6,3" 120Hz · 5× Tetraprism · A18 Pro · Type-C' },
      /* Samsung (A / M / S / FE / Z lengkap) */
      { id: 'galaxya05s', jenis: 'hp', tahun: 2023, merek: 'Samsung', nama: 'Samsung Galaxy A05s', ram: 6, storage: 128, mah: 5000, watt: 25, port: 'typec', chip: 'Snapdragon 680 (6nm)', maAktif: 410, kamera: 1.12, harga: 2099000, ket: 'FHD+ 90Hz · Snapdragon 680 irit · 25W Type-C' },
      { id: 'galaxya15_5g', jenis: 'hp', tahun: 2024, merek: 'Samsung', nama: 'Samsung Galaxy A15 5G', ram: 8, storage: 256, mah: 5000, watt: 25, port: 'typec', chip: 'Dimensity 6100+ (6nm)', maAktif: 405, kamera: 1.24, harga: 3399000, ket: 'Super AMOLED 90Hz · 5.000 mAh · Type-C' },
      { id: 'galaxya25_5g', jenis: 'hp', tahun: 2024, merek: 'Samsung', nama: 'Samsung Galaxy A25 5G', ram: 8, storage: 256, mah: 5000, watt: 25, port: 'typec', chip: 'Exynos 1280 (5nm)', maAktif: 445, kamera: 1.34, harga: 4199000, ket: 'AMOLED 120Hz · 50 MP OIS · Type-C' },
      { id: 'galaxya35_5g', jenis: 'hp', tahun: 2024, merek: 'Samsung', nama: 'Samsung Galaxy A35 5G', ram: 8, storage: 256, mah: 5000, watt: 25, port: 'typec', chip: 'Exynos 1380 (5nm)', maAktif: 440, kamera: 1.44, harga: 4999000, ket: 'IP67 · Gorilla Glass Victus+ · 5.000 mAh' },
      { id: 'galaxya55_5g', jenis: 'hp', tahun: 2024, merek: 'Samsung', nama: 'Samsung Galaxy A55 5G', ram: 12, storage: 256, mah: 5000, watt: 25, port: 'typec', chip: 'Exynos 1480 (4nm)', maAktif: 425, kamera: 1.58, harga: 6499000, ket: 'Frame Aluminium · IP67 · Super AMOLED 120Hz' },
      { id: 'galaxym15_5g', jenis: 'hp', tahun: 2024, merek: 'Samsung', nama: 'Samsung Galaxy M15 5G (6.000 mAh)', ram: 6, storage: 128, mah: 6000, watt: 25, port: 'typec', chip: 'Dimensity 6100+ (6nm)', maAktif: 395, kamera: 1.18, harga: 2499000, ket: 'Baterai 6.000 mAh + chipset hemat · awet seharian narik!' },
      { id: 'galaxym34_5g', jenis: 'hp', tahun: 2023, merek: 'Samsung', nama: 'Samsung Galaxy M34 5G (6.000 mAh)', ram: 8, storage: 128, mah: 6000, watt: 25, port: 'typec', chip: 'Exynos 1280 (5nm)', maAktif: 445, kamera: 1.35, harga: 3699000, ket: '6.000 mAh · AMOLED 120Hz · 50 MP OIS' },
      { id: 'galaxym55_5g', jenis: 'hp', tahun: 2024, merek: 'Samsung', nama: 'Samsung Galaxy M55 5G', ram: 8, storage: 256, mah: 5000, watt: 45, port: 'typec', chip: 'Snapdragon 7 Gen 1 (4nm)', maAktif: 455, kamera: 1.5, harga: 5499000, ket: 'Super Fast Charge 45W · Selfie 50 MP · Tipis 7,8 mm' },
      { id: 'galaxys23fe', jenis: 'hp', tahun: 2023, merek: 'Samsung', nama: 'Samsung Galaxy S23 FE', ram: 8, storage: 256, mah: 4500, watt: 25, port: 'typec', chip: 'Exynos 2200 (4nm)', maAktif: 525, kamera: 1.65, harga: 8999000, ket: 'Flagship terjangkau · Exynos 2200 agak boros baterai' },
      { id: 'galaxys24fe', jenis: 'hp', tahun: 2024, merek: 'Samsung', nama: 'Samsung Galaxy S24 FE', ram: 8, storage: 256, mah: 4700, watt: 25, port: 'typec', chip: 'Exynos 2400e (4nm)', maAktif: 465, kamera: 1.78, harga: 9999000, ket: 'Galaxy AI · Layar 6,7" 120Hz · IP68' },
      { id: 'galaxys24p', jenis: 'hp', tahun: 2024, merek: 'Samsung', nama: 'Samsung Galaxy S24+ 5G', ram: 12, storage: 512, mah: 4900, watt: 45, port: 'typec', chip: 'Exynos 2400 (4nm)', maAktif: 475, kamera: 1.82, harga: 16999000, ket: 'QHD+ 6,7" · 4.900 mAh · 45W' },
      { id: 'galaxys25fe', jenis: 'hp', tahun: 2025, bulanRilis: 9, merek: 'Samsung', nama: 'Samsung Galaxy S25 FE', ram: 8, storage: 256, mah: 4900, watt: 45, port: 'typec', chip: 'Exynos 2400 (4nm)', maAktif: 455, kamera: 1.82, harga: 10499000, ket: '4.900 mAh · 45W · Galaxy AI · IP68' },
      { id: 'zflip6', jenis: 'hp', tahun: 2024, merek: 'Samsung', nama: 'Samsung Galaxy Z Flip6 5G', ram: 12, storage: 256, mah: 4000, watt: 25, port: 'typec', chip: 'Snapdragon 8 Gen 3', maAktif: 465, kamera: 1.78, harga: 17499000, ket: 'Lipat 50 MP · Vapor Chamber · 4.000 mAh' },
      { id: 'zfold6', jenis: 'hp', tahun: 2024, merek: 'Samsung', nama: 'Samsung Galaxy Z Fold6 5G', ram: 12, storage: 512, mah: 4400, watt: 25, port: 'typec', chip: 'Snapdragon 8 Gen 3', maAktif: 520, kamera: 1.92, harga: 26499000, ket: 'Layar ganda 7,6" konsumsi daya besar · Snapdragon 8 Gen 3' },
      { id: 'galaxym56_5g', jenis: 'hp', tahun: 2025, bulanRilis: 5, merek: 'Samsung', nama: 'Samsung Galaxy M56 5G', ram: 8, storage: 256, mah: 5000, watt: 45, port: 'typec', chip: 'Exynos 1480 (4nm)', maAktif: 415, kamera: 1.54, harga: 5799000, ket: 'Super AMOLED+ · Super tipis 7,2 mm · 45W' },
      { id: 'galaxya17_5g', jenis: 'hp', tahun: 2026, bulanRilis: 1, merek: 'Samsung', nama: 'Samsung Galaxy A17 5G', ram: 8, storage: 256, mah: 5000, watt: 25, port: 'typec', chip: 'Exynos 1330 (5nm)', maAktif: 395, kamera: 1.28, harga: 3599000, ket: 'AMOLED 90Hz · 50 MP OIS · Rilis Jan 2026' },
      /* Xiaomi, Redmi & POCO (TERMASUK POCO X8 Pro Max 8.500 mAh!) */
      { id: 'pocox8pm', jenis: 'hp', tahun: 2026, bulanRilis: 3, merek: 'Xiaomi', nama: 'POCO X8 Pro Max 5G (8.500 mAh)', ram: 16, storage: 512, mah: 8500, watt: 100, port: 'typec', chip: 'Dimensity 9500s (3nm · Kencang)', maAktif: 635, kamera: 1.76, harga: 6499000, ket: 'Baterai Si/C 8.500 mAh + Dimensity 9500s performa buas · 100W HyperCharge · IP68' },
      { id: 'redmi13c', jenis: 'hp', tahun: 2023, merek: 'Xiaomi', nama: 'Xiaomi Redmi 13C', ram: 6, storage: 128, mah: 5000, watt: 18, port: 'typec', chip: 'Helio G85 (12nm)', maAktif: 495, kamera: 1.06, harga: 1599000, ket: 'Layar 90Hz · 50 MP · Sudah Type-C 18W' },
      { id: 'redmi13', jenis: 'hp', tahun: 2024, merek: 'Xiaomi', nama: 'Xiaomi Redmi 13 4G', ram: 8, storage: 256, mah: 5030, watt: 33, port: 'typec', chip: 'Helio G91-Ultra (12nm)', maAktif: 485, kamera: 1.22, harga: 2199000, ket: 'Kamera 108 MP · Kaca belakang · 33W' },
      { id: 'redminote13', jenis: 'hp', tahun: 2024, merek: 'Xiaomi', nama: 'Redmi Note 13 4G', ram: 8, storage: 256, mah: 5000, watt: 33, port: 'typec', chip: 'Snapdragon 685 (6nm)', maAktif: 395, kamera: 1.3, harga: 2499000, ket: 'AMOLED 120Hz · 108 MP · Snapdragon 685 hemat' },
      { id: 'redminote13_5g', jenis: 'hp', tahun: 2024, merek: 'Xiaomi', nama: 'Redmi Note 13 5G', ram: 8, storage: 256, mah: 5000, watt: 33, port: 'typec', chip: 'Dimensity 6080 (6nm)', maAktif: 410, kamera: 1.36, harga: 2999000, ket: 'Bezel tipis AMOLED 120Hz · 108 MP · 5G' },
      { id: 'redminote13pro', jenis: 'hp', tahun: 2024, merek: 'Xiaomi', nama: 'Redmi Note 13 Pro 5G', ram: 12, storage: 512, mah: 5100, watt: 67, port: 'typec', chip: 'Snapdragon 7s Gen 2 (4nm)', maAktif: 445, kamera: 1.56, harga: 4699000, ket: 'Kamera 200 MP OIS · 1.5K AMOLED · 67W' },
      { id: 'pococ65', jenis: 'hp', tahun: 2024, merek: 'Xiaomi', nama: 'POCO C65', ram: 8, storage: 256, mah: 5000, watt: 18, port: 'typec', chip: 'Helio G85 (12nm)', maAktif: 495, kamera: 1.05, harga: 1699000, ket: 'Entry budget 90Hz · 5.000 mAh · Type-C' },
      { id: 'pococ75', jenis: 'hp', tahun: 2024, merek: 'Xiaomi', nama: 'POCO C75', ram: 8, storage: 256, mah: 5160, watt: 18, port: 'typec', chip: 'Helio G81-Ultra (12nm)', maAktif: 490, kamera: 1.1, harga: 1699000, ket: 'Layar besar 6,88" 120Hz · 5.160 mAh' },
      { id: 'pocom6pro', jenis: 'hp', tahun: 2024, merek: 'Xiaomi', nama: 'POCO M6 Pro', ram: 8, storage: 256, mah: 5000, watt: 67, port: 'typec', chip: 'Helio G99-Ultra (6nm)', maAktif: 430, kamera: 1.34, harga: 2999000, ket: 'Flow AMOLED 120Hz · 64 MP OIS · 67W' },
      { id: 'pocox6_5g', jenis: 'hp', tahun: 2024, merek: 'Xiaomi', nama: 'POCO X6 5G', ram: 12, storage: 256, mah: 5100, watt: 67, port: 'typec', chip: 'Snapdragon 7s Gen 2 (4nm)', maAktif: 455, kamera: 1.4, harga: 3999000, ket: '1.5K AMOLED 120Hz · 5.100 mAh · 67W' },
      { id: 'pocox6pro', jenis: 'hp', tahun: 2024, merek: 'Xiaomi', nama: 'POCO X6 Pro 5G', ram: 12, storage: 512, mah: 5000, watt: 67, port: 'typec', chip: 'Dimensity 8300-Ultra (4nm)', maAktif: 525, kamera: 1.48, harga: 4999000, ket: 'Performa gaming kencang AnTuTu 1,4jt · konsumsi daya tinggi' },
      { id: 'pocof5', jenis: 'hp', tahun: 2023, merek: 'Xiaomi', nama: 'POCO F5 5G', ram: 12, storage: 256, mah: 5000, watt: 67, port: 'typec', chip: 'Snapdragon 7+ Gen 2 (4nm)', maAktif: 455, kamera: 1.45, harga: 5499000, ket: 'Flagship killer ringan · 67W' },
      { id: 'pocof6', jenis: 'hp', tahun: 2024, merek: 'Xiaomi', nama: 'POCO F6 5G', ram: 12, storage: 512, mah: 5000, watt: 90, port: 'typec', chip: 'Snapdragon 8s Gen 3 (4nm)', maAktif: 520, kamera: 1.6, harga: 5699000, ket: 'Snapdragon 8s Gen 3 · HyperCharge 90W' },
      { id: 'xiaomi13t', jenis: 'hp', tahun: 2023, merek: 'Xiaomi', nama: 'Xiaomi 13T Leica 5G', ram: 12, storage: 256, mah: 5000, watt: 67, port: 'typec', chip: 'Dimensity 8200-Ultra (4nm)', maAktif: 485, kamera: 1.72, harga: 6499000, ket: 'Lensa Leica · IP68 · 144Hz AMOLED' },
      { id: 'xiaomi14t', jenis: 'hp', tahun: 2024, merek: 'Xiaomi', nama: 'Xiaomi 14T Leica 5G', ram: 12, storage: 512, mah: 5000, watt: 67, port: 'typec', chip: 'Dimensity 8300-Ultra (4nm)', maAktif: 500, kamera: 1.78, harga: 6999000, ket: 'Leica Summilux · 144Hz · IP68' },
      { id: 'redmi15c', jenis: 'hp', tahun: 2025, bulanRilis: 7, merek: 'Xiaomi', nama: 'Xiaomi Redmi 15C (6.000 mAh)', ram: 8, storage: 256, mah: 6000, watt: 33, port: 'typec', chip: 'Helio G81-Ultra (12nm)', maAktif: 480, kamera: 1.15, harga: 1899000, ket: 'Baterai 6.000 mAh · Fast Charge 33W' },
      { id: 'redminote15pro', jenis: 'hp', tahun: 2026, bulanRilis: 2, merek: 'Xiaomi', nama: 'Redmi Note 15 Pro 5G (6.580 mAh)', ram: 12, storage: 512, mah: 6580, watt: 45, port: 'typec', chip: 'Dimensity 7400-Ultra (4nm)', maAktif: 445, kamera: 1.68, harga: 5199000, ket: '6.580 mAh Si/C · IP69 · 200 MP OIS' },
      { id: 'pocof7', jenis: 'hp', tahun: 2025, bulanRilis: 6, merek: 'Xiaomi', nama: 'POCO F7 5G (6.500 mAh)', ram: 12, storage: 512, mah: 6500, watt: 90, port: 'typec', chip: 'Snapdragon 8s Gen 4 (4nm)', maAktif: 550, kamera: 1.64, harga: 5999000, ket: '6.500 mAh Si/C + Snapdragon 8s Gen 4 · 90W' },
      { id: 'xiaomi15t', jenis: 'hp', tahun: 2025, bulanRilis: 10, merek: 'Xiaomi', nama: 'Xiaomi 15T Leica 5G', ram: 12, storage: 512, mah: 5500, watt: 67, port: 'typec', chip: 'Dimensity 8400-Ultra (4nm)', maAktif: 495, kamera: 1.82, harga: 7299000, ket: 'Leica 50 MP Telephoto · 5.500 mAh · IP68' },
      /* OPPO (A / Reno / Find lengkap) */
      { id: 'oppoa18', jenis: 'hp', tahun: 2023, merek: 'OPPO', nama: 'OPPO A18', ram: 4, storage: 128, mah: 5000, watt: 10, port: 'typec', chip: 'Helio G85 (12nm)', maAktif: 485, kamera: 1.0, harga: 1599000, ket: 'Layar 90Hz Sunlight · 5.000 mAh · Maks 10W' },
      { id: 'oppoa38', jenis: 'hp', tahun: 2023, merek: 'OPPO', nama: 'OPPO A38', ram: 6, storage: 128, mah: 5000, watt: 33, port: 'typec', chip: 'Helio G85 (12nm)', maAktif: 485, kamera: 1.08, harga: 2099000, ket: 'Kamera 50 MP AI · 33W SUPERVOOC' },
      { id: 'oppoa60', jenis: 'hp', tahun: 2024, merek: 'OPPO', nama: 'OPPO A60 (Military Grade)', ram: 8, storage: 256, mah: 5000, watt: 45, port: 'typec', chip: 'Snapdragon 680 (6nm)', maAktif: 395, kamera: 1.18, harga: 2999000, ket: 'Tahan banting standar militer · Snapdragon 680 irit · 45W' },
      { id: 'oppoa3x', jenis: 'hp', tahun: 2024, merek: 'OPPO', nama: 'OPPO A3x', ram: 6, storage: 128, mah: 5100, watt: 45, port: 'typec', chip: 'Snapdragon 6s 4G Gen 1', maAktif: 400, kamera: 1.08, harga: 1999000, ket: 'Bodi tangguh tahan percikan · 5.100 mAh · 45W' },
      { id: 'opporeno11', jenis: 'hp', tahun: 2024, merek: 'OPPO', nama: 'OPPO Reno11 5G', ram: 8, storage: 256, mah: 5000, watt: 67, port: 'typec', chip: 'Dimensity 7050 (6nm)', maAktif: 430, kamera: 1.48, harga: 5999000, ket: 'Telephoto Portrait 32 MP · Curved OLED · 67W' },
      { id: 'opporeno11f', jenis: 'hp', tahun: 2024, merek: 'OPPO', nama: 'OPPO Reno11 F 5G', ram: 8, storage: 256, mah: 5000, watt: 67, port: 'typec', chip: 'Dimensity 7050 (6nm)', maAktif: 425, kamera: 1.4, harga: 4599000, ket: 'IP65 · 64 MP · Flat AMOLED 120Hz · 67W' },
      { id: 'opporeno12', jenis: 'hp', tahun: 2024, merek: 'OPPO', nama: 'OPPO Reno12 5G', ram: 12, storage: 512, mah: 5000, watt: 80, port: 'typec', chip: 'Dimensity 7300-Energy (4nm)', maAktif: 395, kamera: 1.56, harga: 6999000, ket: 'Chip 7300-Energy hemat daya · AI Eraser · 80W' },
      { id: 'opporeno12pro', jenis: 'hp', tahun: 2024, merek: 'OPPO', nama: 'OPPO Reno12 Pro 5G', ram: 12, storage: 512, mah: 5000, watt: 80, port: 'typec', chip: 'Dimensity 7300-Energy (4nm)', maAktif: 400, kamera: 1.66, harga: 8999000, ket: '50 MP Telephoto + Selfie 50 MP · 80W' },
      { id: 'opporeno13f', jenis: 'hp', tahun: 2025, bulanRilis: 1, merek: 'OPPO', nama: 'OPPO Reno13 F 5G (5.800 mAh)', ram: 12, storage: 256, mah: 5800, watt: 45, port: 'typec', chip: 'Snapdragon 6 Gen 1 (4nm)', maAktif: 405, kamera: 1.48, harga: 5599000, ket: '5.800 mAh · IP69 Tahan Air · 45W' },
      { id: 'opporeno14pro', jenis: 'hp', tahun: 2025, bulanRilis: 7, merek: 'OPPO', nama: 'OPPO Reno14 Pro 5G (6.200 mAh)', ram: 12, storage: 512, mah: 6200, watt: 80, port: 'typec', chip: 'Dimensity 8450 (4nm)', maAktif: 495, kamera: 1.84, harga: 10999000, ket: 'Triple 50 MP Periscope · 6.200 mAh · 80W' },
      { id: 'oppofindx8p', jenis: 'hp', tahun: 2024, merek: 'OPPO', nama: 'OPPO Find X8 Pro Hasselblad', ram: 16, storage: 512, mah: 5910, watt: 80, port: 'typec', chip: 'Dimensity 9400 (3nm)', maAktif: 510, kamera: 2.06, harga: 19999000, ket: 'Dual Periscope Hasselblad · 5.910 mAh Si/C · 80W' },
      { id: 'oppofindn3', jenis: 'hp', tahun: 2023, merek: 'OPPO', nama: 'OPPO Find N3 Foldable', ram: 16, storage: 512, mah: 4805, watt: 67, port: 'typec', chip: 'Snapdragon 8 Gen 2', maAktif: 510, kamera: 1.88, harga: 26999000, ket: 'Lipat flagship kamera Hasselblad · 67W' },
      /* Vivo & iQOO lengkap */
      { id: 'vivoy28', jenis: 'hp', tahun: 2024, merek: 'Vivo', nama: 'Vivo Y28 (6.000 mAh)', ram: 8, storage: 256, mah: 6000, watt: 44, port: 'typec', chip: 'Helio G85 (12nm)', maAktif: 470, kamera: 1.16, harga: 2599000, ket: '6.000 mAh 4 tahun sehat · Star Halo · 44W' },
      { id: 'vivoy100_5g', jenis: 'hp', tahun: 2024, merek: 'Vivo', nama: 'Vivo Y100 5G', ram: 8, storage: 256, mah: 5000, watt: 80, port: 'typec', chip: 'Snapdragon 4 Gen 2 (4nm)', maAktif: 380, kamera: 1.32, harga: 3899000, ket: 'Kulit fiber ungu · Snapdragon 4 Gen 2 super irit · 80W' },
      { id: 'vivov30', jenis: 'hp', tahun: 2024, merek: 'Vivo', nama: 'Vivo V30 5G', ram: 12, storage: 512, mah: 5000, watt: 80, port: 'typec', chip: 'Snapdragon 7 Gen 3 (4nm)', maAktif: 430, kamera: 1.56, harga: 5999000, ket: 'Aura Light Portrait · 50 MP AF · 80W' },
      { id: 'vivov30pro', jenis: 'hp', tahun: 2024, merek: 'Vivo', nama: 'Vivo V30 Pro ZEISS', ram: 12, storage: 512, mah: 5000, watt: 80, port: 'typec', chip: 'Dimensity 8200 (4nm)', maAktif: 480, kamera: 1.76, harga: 8999000, ket: 'Triple 50 MP ZEISS Portrait · 80W' },
      { id: 'vivov40lite', jenis: 'hp', tahun: 2024, merek: 'Vivo', nama: 'Vivo V40 Lite 5G', ram: 8, storage: 256, mah: 5000, watt: 80, port: 'typec', chip: 'Snapdragon 4 Gen 2 (4nm)', maAktif: 385, kamera: 1.38, harga: 4299000, ket: 'AI Aura Light · 80W FlashCharge · Hemat daya' },
      { id: 'vivov50lite', jenis: 'hp', tahun: 2025, bulanRilis: 4, merek: 'Vivo', nama: 'Vivo V50 Lite 5G (6.500 mAh)', ram: 12, storage: 512, mah: 6500, watt: 90, port: 'typec', chip: 'Dimensity 6300 (6nm)', maAktif: 395, kamera: 1.44, harga: 4599000, ket: 'BlueVolt 6.500 mAh tipis 7,79 mm · 90W · super awet!' },
      { id: 'vivox100pro', jenis: 'hp', tahun: 2024, merek: 'Vivo', nama: 'Vivo X100 Pro ZEISS', ram: 16, storage: 512, mah: 5400, watt: 100, port: 'typec', chip: 'Dimensity 9300 (4nm)', maAktif: 545, kamera: 2.02, harga: 16999000, ket: 'ZEISS APO Floating Telephoto · 100W' },
      { id: 'vivox200', jenis: 'hp', tahun: 2025, bulanRilis: 1, merek: 'Vivo', nama: 'Vivo X200 ZEISS 5G', ram: 12, storage: 256, mah: 5800, watt: 90, port: 'typec', chip: 'Dimensity 9400 (3nm)', maAktif: 495, kamera: 1.96, harga: 12999000, ket: '5.800 mAh Si/C · ZEISS Telephoto · 90W' },
      { id: 'iqooz7', jenis: 'hp', tahun: 2023, merek: 'Vivo', nama: 'iQOO Z7 5G', ram: 12, storage: 256, mah: 5000, watt: 120, port: 'typec', chip: 'Snapdragon 782G (6nm)', maAktif: 445, kamera: 1.36, harga: 4499000, ket: 'FlashCharge 120W · 64 MP OIS' },
      { id: 'iqooz9', jenis: 'hp', tahun: 2024, merek: 'Vivo', nama: 'iQOO Z9 5G (6.000 mAh)', ram: 12, storage: 256, mah: 6000, watt: 80, port: 'typec', chip: 'Snapdragon 7 Gen 3 (4nm)', maAktif: 430, kamera: 1.42, harga: 4299000, ket: '6.000 mAh ultra-tipis + 144Hz AMOLED · 80W' },
      { id: 'iqooz9x', jenis: 'hp', tahun: 2024, merek: 'Vivo', nama: 'iQOO Z9x 5G (6.000 mAh)', ram: 8, storage: 256, mah: 6000, watt: 44, port: 'typec', chip: 'Snapdragon 6 Gen 1 (4nm)', maAktif: 390, kamera: 1.24, harga: 3299000, ket: '6.000 mAh + Snapdragon 6 Gen 1 sangat hemat · 44W' },
      { id: 'iqoo12', jenis: 'hp', tahun: 2023, merek: 'Vivo', nama: 'iQOO 12 5G BMW M', ram: 16, storage: 512, mah: 5000, watt: 120, port: 'typec', chip: 'Snapdragon 8 Gen 3', maAktif: 525, kamera: 1.8, harga: 10999000, ket: 'Periscope 64 MP · Q1 Gaming Chip · 120W' },
      { id: 'iqooneo10', jenis: 'hp', tahun: 2025, bulanRilis: 6, merek: 'Vivo', nama: 'iQOO Neo 10 (7.000 mAh)', ram: 16, storage: 512, mah: 7000, watt: 120, port: 'typec', chip: 'Snapdragon 8s Gen 4 (4nm)', maAktif: 555, kamera: 1.58, harga: 6999000, ket: '7.000 mAh + 120W · Dual-Chip Gaming 144fps' },
      /* Realme lengkap */
      { id: 'realmec65', jenis: 'hp', tahun: 2024, merek: 'Realme', nama: 'Realme C65', ram: 8, storage: 256, mah: 5000, watt: 45, port: 'typec', chip: 'Helio G85 (12nm)', maAktif: 485, kamera: 1.14, harga: 2399000, ket: 'Tipis 7,64 mm · 45W SUPERVOOC · Air Gestures' },
      { id: 'realmec67', jenis: 'hp', tahun: 2023, merek: 'Realme', nama: 'Realme C67', ram: 8, storage: 256, mah: 5000, watt: 33, port: 'typec', chip: 'Snapdragon 685 (6nm)', maAktif: 395, kamera: 1.28, harga: 2599000, ket: '108 MP 3× In-sensor Zoom · Snapdragon 685 hemat' },
      { id: 'realme12_5g', jenis: 'hp', tahun: 2024, merek: 'Realme', nama: 'Realme 12 5G', ram: 8, storage: 256, mah: 5000, watt: 45, port: 'typec', chip: 'Dimensity 6100+ (6nm)', maAktif: 400, kamera: 1.32, harga: 3499000, ket: 'Dynamic Button · 108 MP · 45W' },
      { id: 'realme12pp', jenis: 'hp', tahun: 2024, merek: 'Realme', nama: 'Realme 12 Pro+ 5G', ram: 12, storage: 512, mah: 5000, watt: 67, port: 'typec', chip: 'Snapdragon 7s Gen 2 (4nm)', maAktif: 445, kamera: 1.64, harga: 6499000, ket: 'Periscope OV64B 3× · Luxury Watch Design · 67W' },
      { id: 'realme13_5g', jenis: 'hp', tahun: 2024, merek: 'Realme', nama: 'Realme 13 5G', ram: 12, storage: 256, mah: 5000, watt: 45, port: 'typec', chip: 'Dimensity 6300 (6nm)', maAktif: 400, kamera: 1.34, harga: 3799000, ket: 'GT Mode Gaming · VC Cooling · 45W' },
      { id: 'realme13p5g', jenis: 'hp', tahun: 2024, merek: 'Realme', nama: 'Realme 13+ 5G', ram: 12, storage: 256, mah: 5000, watt: 80, port: 'typec', chip: 'Dimensity 7300 Energy (4nm)', maAktif: 400, kamera: 1.44, harga: 4599000, ket: '90fps Gaming · Sony LYT-600 OIS · 80W' },
      { id: 'realmegt7pro', jenis: 'hp', tahun: 2025, bulanRilis: 2, merek: 'Realme', nama: 'Realme GT 7 Pro (6.500 mAh)', ram: 16, storage: 512, mah: 6500, watt: 120, port: 'typec', chip: 'Snapdragon 8 Elite (3nm)', maAktif: 540, kamera: 1.92, harga: 11999000, ket: 'Snapdragon 8 Elite · Underwater Mode IP69 · 120W' },
      { id: 'realmenote60', jenis: 'hp', tahun: 2024, merek: 'Realme', nama: 'Realme Note 60', ram: 6, storage: 128, mah: 5000, watt: 10, port: 'typec', chip: 'Unisoc T612 (12nm)', maAktif: 470, kamera: 1.02, harga: 1599000, ket: 'ArmorShell Tahan Banting · Maks 10W' },
      { id: 'realmenarzo70', jenis: 'hp', tahun: 2024, merek: 'Realme', nama: 'Realme Narzo 70 Turbo', ram: 12, storage: 256, mah: 5000, watt: 45, port: 'typec', chip: 'Dimensity 7300 Energy (4nm)', maAktif: 405, kamera: 1.35, harga: 3499000, ket: 'Desain motorsport · AMOLED 120Hz · 45W' },
      /* Infinix & TECNO lengkap */
      { id: 'infinixhot40p', jenis: 'hp', tahun: 2024, merek: 'Infinix', nama: 'Infinix Hot 40 Pro', ram: 8, storage: 256, mah: 5000, watt: 33, port: 'typec', chip: 'Helio G99 (6nm)', maAktif: 430, kamera: 1.24, harga: 2199000, ket: '120Hz · 108 MP · Free Fire Edition · 33W' },
      { id: 'infinixhot50p', jenis: 'hp', tahun: 2024, merek: 'Infinix', nama: 'Infinix Hot 50 Pro+', ram: 8, storage: 256, mah: 5000, watt: 33, port: 'typec', chip: 'Helio G100 (6nm)', maAktif: 425, kamera: 1.3, harga: 2599000, ket: 'Curved AMOLED tertipis 6,8 mm · JBL · 33W' },
      { id: 'infinixnote40', jenis: 'hp', tahun: 2024, merek: 'Infinix', nama: 'Infinix Note 40', ram: 8, storage: 256, mah: 5000, watt: 45, port: 'typec', chip: 'Helio G99 Ultimate (6nm)', maAktif: 435, kamera: 1.32, harga: 2799000, ket: 'MagCharge 20W + 45W FastCharge · 108 MP' },
      { id: 'infinixnote40p', jenis: 'hp', tahun: 2024, merek: 'Infinix', nama: 'Infinix Note 40 Pro 5G', ram: 8, storage: 256, mah: 5000, watt: 45, port: 'typec', chip: 'Dimensity 7020 (6nm)', maAktif: 430, kamera: 1.4, harga: 3799000, ket: 'Curved AMOLED 120Hz · 108 MP OIS · 45W' },
      { id: 'infinixnote40pp', jenis: 'hp', tahun: 2024, merek: 'Infinix', nama: 'Infinix Note 40 Pro+ 5G', ram: 12, storage: 256, mah: 4600, watt: 100, port: 'typec', chip: 'Dimensity 7020 (6nm)', maAktif: 435, kamera: 1.42, harga: 4499000, ket: 'All-Round FastCharge 100W · 4.600 mAh' },
      { id: 'infinixzero40', jenis: 'hp', tahun: 2024, merek: 'Infinix', nama: 'Infinix Zero 40 5G', ram: 12, storage: 512, mah: 5000, watt: 45, port: 'typec', chip: 'Dimensity 8200 Ultimate (4nm)', maAktif: 490, kamera: 1.58, harga: 5499000, ket: 'Vlog 4K 60fps GoPro Mode · 144Hz AMOLED' },
      { id: 'infinixsmart9', jenis: 'hp', tahun: 2024, merek: 'Infinix', nama: 'Infinix Smart 9', ram: 4, storage: 128, mah: 5000, watt: 10, port: 'typec', chip: 'Helio G81 (12nm)', maAktif: 475, kamera: 0.98, harga: 1249000, ket: '120Hz murah meriah · IP54 · 10W Type-C' },
      { id: 'tecnospark20p', jenis: 'hp', tahun: 2024, merek: 'TECNO', nama: 'TECNO Spark 20 Pro+', ram: 8, storage: 256, mah: 5000, watt: 33, port: 'typec', chip: 'Helio G99 Ultimate (6nm)', maAktif: 430, kamera: 1.28, harga: 2699000, ket: 'Curved AMOLED 120Hz · 108 MP · 33W' },
      { id: 'tecnospark30p', jenis: 'hp', tahun: 2024, merek: 'TECNO', nama: 'TECNO Spark 30 Pro Transformers', ram: 8, storage: 256, mah: 5000, watt: 33, port: 'typec', chip: 'Helio G100 (6nm)', maAktif: 425, kamera: 1.3, harga: 2399000, ket: 'Edisi Optimus Prime · AMOLED 120Hz · 108 MP' },
      { id: 'tecnocamon30', jenis: 'hp', tahun: 2024, merek: 'TECNO', nama: 'TECNO Camon 30 5G', ram: 8, storage: 256, mah: 5000, watt: 70, port: 'typec', chip: 'Dimensity 7020 (6nm)', maAktif: 430, kamera: 1.46, harga: 3599000, ket: '50 MP OIS + Selfie 50 MP AF · 70W' },
      { id: 'tecnocamon30p', jenis: 'hp', tahun: 2024, merek: 'TECNO', nama: 'TECNO Camon 30 Pro 5G', ram: 12, storage: 512, mah: 5000, watt: 70, port: 'typec', chip: 'Dimensity 8200 Ultimate (4nm)', maAktif: 495, kamera: 1.66, harga: 4899000, ket: 'Sony IMX890 OIS · 144Hz AMOLED · 70W' },
      { id: 'tecnopova6', jenis: 'hp', tahun: 2024, merek: 'TECNO', nama: 'TECNO POVA 6 (6.000 mAh)', ram: 12, storage: 256, mah: 6000, watt: 70, port: 'typec', chip: 'Helio G99 Ultimate (6nm)', maAktif: 435, kamera: 1.26, harga: 2799000, ket: 'Baterai 6.000 mAh · 70W + Bypass Charging' },
      { id: 'tecnophantomv2', jenis: 'hp', tahun: 2024, merek: 'TECNO', nama: 'TECNO Phantom V Fold2 5G', ram: 12, storage: 512, mah: 5750, watt: 70, port: 'typec', chip: 'Dimensity 9000+ (4nm)', maAktif: 540, kamera: 1.78, harga: 16999000, ket: 'Foldable layar besar 7,85" · 5.750 mAh · 70W' },
      /* ASUS, OnePlus, Google Pixel, Nothing, Motorola, Honor, Huawei, Nubia RedMagic, Itel, Sony */
      { id: 'zenfone10', jenis: 'hp', tahun: 2023, merek: 'ASUS', nama: 'ASUS Zenfone 10 Compact', ram: 8, storage: 256, mah: 4300, watt: 30, port: 'typec', chip: 'Snapdragon 8 Gen 2', maAktif: 435, kamera: 1.65, harga: 8999000, ket: 'Compact 5,9" 144Hz · 6-Axis Gimbal OIS' },
      { id: 'zenfone11u', jenis: 'hp', tahun: 2024, merek: 'ASUS', nama: 'ASUS Zenfone 11 Ultra', ram: 12, storage: 256, mah: 5500, watt: 65, port: 'typec', chip: 'Snapdragon 8 Gen 3', maAktif: 495, kamera: 1.78, harga: 10999000, ket: '5.500 mAh · 65W · Gimbal Stabilizer 3.0' },
      { id: 'rogphone8p', jenis: 'hp', tahun: 2024, merek: 'ASUS', nama: 'ASUS ROG Phone 8 Pro', ram: 16, storage: 512, mah: 5500, watt: 65, port: 'typec', chip: 'Snapdragon 8 Gen 3', maAktif: 575, kamera: 1.72, harga: 14999000, ket: 'IP68 · 165Hz · AniMe Vision · Gaming performa penuh' },
      { id: 'oneplus12', jenis: 'hp', tahun: 2024, merek: 'OnePlus', nama: 'OnePlus 12 Hasselblad', ram: 16, storage: 512, mah: 5400, watt: 100, port: 'typec', chip: 'Snapdragon 8 Gen 3', maAktif: 505, kamera: 1.94, harga: 14999000, ket: '2K 120Hz 4500 nits · Hasselblad · 100W' },
      { id: 'oneplus13', jenis: 'hp', tahun: 2025, bulanRilis: 1, merek: 'OnePlus', nama: 'OnePlus 13 (6.000 mAh)', ram: 16, storage: 512, mah: 6000, watt: 100, port: 'typec', chip: 'Snapdragon 8 Elite (3nm)', maAktif: 515, kamera: 2.04, harga: 15999000, ket: '6.000 mAh Si/C · IP69 · Hasselblad · 100W' },
      { id: 'oneplus13r', jenis: 'hp', tahun: 2025, bulanRilis: 2, merek: 'OnePlus', nama: 'OnePlus 13R (6.000 mAh)', ram: 12, storage: 256, mah: 6000, watt: 80, port: 'typec', chip: 'Snapdragon 8 Gen 3', maAktif: 490, kamera: 1.74, harga: 9499000, ket: '6.000 mAh · Telephoto 50 MP · 80W' },
      { id: 'oneplusnord4', jenis: 'hp', tahun: 2024, merek: 'OnePlus', nama: 'OnePlus Nord 4 Metal', ram: 12, storage: 256, mah: 5500, watt: 100, port: 'typec', chip: 'Snapdragon 7+ Gen 3 (4nm)', maAktif: 455, kamera: 1.56, harga: 6999000, ket: 'Unibody Metal · 5.500 mAh · 100W' },
      { id: 'pixel8', jenis: 'hp', tahun: 2023, merek: 'Google', nama: 'Google Pixel 8', ram: 8, storage: 128, mah: 4575, watt: 27, port: 'typec', chip: 'Google Tensor G3 (4nm)', maAktif: 515, kamera: 1.9, harga: 11499000, ket: 'Kamera AI Google top · Tensor G3 agak hangat & boros' },
      { id: 'pixel8pro', jenis: 'hp', tahun: 2023, merek: 'Google', nama: 'Google Pixel 8 Pro', ram: 12, storage: 256, mah: 5050, watt: 30, port: 'typec', chip: 'Google Tensor G3 (4nm)', maAktif: 530, kamera: 2.02, harga: 15999000, ket: '5× Telephoto 48 MP · 7 tahun update Android' },
      { id: 'pixel9', jenis: 'hp', tahun: 2024, merek: 'Google', nama: 'Google Pixel 9', ram: 12, storage: 256, mah: 4700, watt: 27, port: 'typec', chip: 'Google Tensor G4 (4nm)', maAktif: 465, kamera: 1.96, harga: 13999000, ket: 'Gemini Nano · Sensor 50 MP tajam · 27W' },
      { id: 'pixel9proxl', jenis: 'hp', tahun: 2024, merek: 'Google', nama: 'Google Pixel 9 Pro XL', ram: 16, storage: 512, mah: 5060, watt: 37, port: 'typec', chip: 'Google Tensor G4 (4nm)', maAktif: 485, kamera: 2.12, harga: 19999000, ket: 'Super Actua 6,8" · Kamera terbaik malam · 37W' },
      { id: 'pixel10pro', jenis: 'hp', tahun: 2025, bulanRilis: 9, merek: 'Google', nama: 'Google Pixel 10 Pro (TSMC 3nm)', ram: 16, storage: 512, mah: 5100, watt: 45, port: 'typec', chip: 'Google Tensor G5 (TSMC 3nm)', maAktif: 390, kamera: 2.22, harga: 20999000, ket: 'Tensor G5 buatan TSMC 3nm jauh lebih dingin & hemat daya!' },
      { id: 'nothing2a', jenis: 'hp', tahun: 2024, merek: 'Nothing', nama: 'Nothing Phone (2a)', ram: 12, storage: 256, mah: 5000, watt: 45, port: 'typec', chip: 'Dimensity 7200 Pro (4nm)', maAktif: 410, kamera: 1.48, harga: 5999000, ket: 'Bodi transparan + lampu Glyph ikonik · 45W' },
      { id: 'nothing3a', jenis: 'hp', tahun: 2025, bulanRilis: 3, merek: 'Nothing', nama: 'Nothing Phone (3a) Pro', ram: 12, storage: 256, mah: 5000, watt: 50, port: 'typec', chip: 'Snapdragon 7s Gen 3 (4nm)', maAktif: 420, kamera: 1.66, harga: 7499000, ket: 'Periscope 50 MP + Glyph LED · 50W' },
      { id: 'nothing3', jenis: 'hp', tahun: 2025, bulanRilis: 7, merek: 'Nothing', nama: 'Nothing Phone (3) Flagship', ram: 16, storage: 512, mah: 5150, watt: 65, port: 'typec', chip: 'Snapdragon 8s Gen 4 (4nm)', maAktif: 485, kamera: 1.88, harga: 12499000, ket: 'Nothing OS bersih · Glyph Matrix · 65W' },
      { id: 'motog45', jenis: 'hp', tahun: 2025, bulanRilis: 2, merek: 'Motorola', nama: 'Motorola Moto G45 5G', ram: 8, storage: 256, mah: 5000, watt: 20, port: 'typec', chip: 'Snapdragon 6s Gen 3 (6nm)', maAktif: 395, kamera: 1.24, harga: 2599000, ket: 'Resmi Indonesia! Vegan Leather · Android bersih · 20W' },
      { id: 'motoedge60f', jenis: 'hp', tahun: 2025, bulanRilis: 5, merek: 'Motorola', nama: 'Motorola Edge 60 Fusion (5.500 mAh)', ram: 12, storage: 256, mah: 5500, watt: 68, port: 'typec', chip: 'Dimensity 7400 (4nm)', maAktif: 415, kamera: 1.6, harga: 5699000, ket: 'Quad-Curved Pantone · IP69 · 68W TurboPower' },
      { id: 'motorazr50u', jenis: 'hp', tahun: 2024, merek: 'Motorola', nama: 'Motorola Razr 50 Ultra', ram: 12, storage: 512, mah: 4000, watt: 45, port: 'typec', chip: 'Snapdragon 8s Gen 3', maAktif: 475, kamera: 1.72, harga: 15999000, ket: 'Layar luar penuh 4,0" 165Hz · 45W' },
      { id: 'honor200pro', jenis: 'hp', tahun: 2024, merek: 'Honor', nama: 'HONOR 200 Pro Studio Harcourt', ram: 12, storage: 512, mah: 5200, watt: 100, port: 'typec', chip: 'Snapdragon 8s Gen 3', maAktif: 475, kamera: 1.86, harga: 8999000, ket: 'Potret Studio Harcourt · 5.200 mAh Si/C · 100W' },
      { id: 'honorx9c', jenis: 'hp', tahun: 2025, bulanRilis: 2, merek: 'Honor', nama: 'HONOR X9c 5G (6.600 mAh)', ram: 12, storage: 256, mah: 6600, watt: 66, port: 'typec', chip: 'Snapdragon 6 Gen 1 (4nm)', maAktif: 395, kamera: 1.46, harga: 4599000, ket: 'Tahan jatuh 2 meter · 6.600 mAh super awet · 66W' },
      { id: 'honormagic7p', jenis: 'hp', tahun: 2025, bulanRilis: 2, merek: 'Honor', nama: 'HONOR Magic7 Pro', ram: 16, storage: 512, mah: 5850, watt: 100, port: 'typec', chip: 'Snapdragon 8 Elite (3nm)', maAktif: 510, kamera: 2.12, harga: 17999000, ket: '200 MP Periscope · 3D Face ID · 100W' },
      { id: 'honormagicv3', jenis: 'hp', tahun: 2025, bulanRilis: 2, merek: 'Honor', nama: 'HONOR Magic V3 Foldable', ram: 16, storage: 512, mah: 5150, watt: 66, port: 'typec', chip: 'Snapdragon 8 Gen 3', maAktif: 510, kamera: 1.94, harga: 24999000, ket: 'Lipat ultra-tipis 9,2 mm · 5.150 mAh Si/C · 66W' },
      { id: 'huaweipura70u', jenis: 'hp', tahun: 2024, merek: 'Huawei', nama: 'HUAWEI Pura 70 Ultra', ram: 16, storage: 512, mah: 5200, watt: 100, port: 'typec', chip: 'Kirin 9010 (7nm)', maAktif: 545, kamera: 2.24, harga: 17999000, ket: 'Lensa 1 inci pop-out mekanis DXOMARK #1 · 100W' },
      { id: 'huaweimatext', jenis: 'hp', tahun: 2025, bulanRilis: 4, merek: 'Huawei', nama: 'HUAWEI Mate XT Tri-Fold', ram: 16, storage: 1024, mah: 5600, watt: 66, port: 'typec', chip: 'Kirin 9010 (7nm)', maAktif: 620, kamera: 2.08, harga: 52999000, ket: 'HP lipat tiga 10,2 inci pertama di dunia! Level Sultan!' },
      { id: 'huaweinova13p', jenis: 'hp', tahun: 2025, bulanRilis: 6, merek: 'Huawei', nama: 'HUAWEI nova 13 Pro', ram: 12, storage: 512, mah: 5000, watt: 100, port: 'typec', chip: 'Kirin 8000 (7nm)', maAktif: 495, kamera: 1.72, harga: 7999000, ket: 'Dual Selfie 60 MP · Variable Aperture · 100W' },
      { id: 'redmagic9pro', jenis: 'hp', tahun: 2024, merek: 'Nubia', nama: 'RedMagic 9 Pro (6.500 mAh)', ram: 16, storage: 512, mah: 6500, watt: 80, port: 'typec', chip: 'Snapdragon 8 Gen 3 (Kipas)', maAktif: 620, kamera: 1.48, harga: 12999000, ket: 'Kipas pendingin aktif RGB · 6.500 mAh · gaming berat' },
      { id: 'redmagic10pro', jenis: 'hp', tahun: 2025, bulanRilis: 1, merek: 'Nubia', nama: 'RedMagic 10 Pro (7.050 mAh)', ram: 16, storage: 512, mah: 7050, watt: 100, port: 'typec', chip: 'Snapdragon 8 Elite (Kipas)', maAktif: 645, kamera: 1.56, harga: 13999000, ket: '7.050 mAh Si/C · Full Display tanpa punch-hole · 100W' },
      { id: 'nubianeo2', jenis: 'hp', tahun: 2024, merek: 'Nubia', nama: 'Nubia Neo 2 5G (6.000 mAh)', ram: 8, storage: 256, mah: 6000, watt: 33, port: 'typec', chip: 'Unisoc T820 (6nm)', maAktif: 465, kamera: 1.18, harga: 2999000, ket: 'Gaming murah ada tombol bahu L/R · 6.000 mAh · 33W' },
      { id: 'itelrs4', jenis: 'hp', tahun: 2024, merek: 'Itel', nama: 'Itel RS4 NFC', ram: 12, storage: 256, mah: 5000, watt: 45, port: 'typec', chip: 'Helio G99 Ultimate (6nm)', maAktif: 430, kamera: 1.12, harga: 1899000, ket: 'Gaming termurah Helio G99 · 120Hz · 45W' },
      { id: 'itels25ultra', jenis: 'hp', tahun: 2024, merek: 'Itel', nama: 'Itel S25 Ultra', ram: 8, storage: 256, mah: 5000, watt: 18, port: 'typec', chip: 'Unisoc T620 (12nm)', maAktif: 460, kamera: 1.2, harga: 2199000, ket: 'Curved AMOLED 120Hz Gorilla Glass 7i termurah!' },
      { id: 'itela50', jenis: 'hp', tahun: 2024, merek: 'Itel', nama: 'Itel A50 (Micro-USB)', ram: 4, storage: 64, mah: 5000, watt: 10, port: 'microusb', chip: 'Unisoc T603 (22nm)', maAktif: 520, kamera: 0.9, harga: 999000, ket: 'HP driver pemula di bawah Rp1 juta · Port Micro-USB 10W' },
      { id: 'xperia1v', jenis: 'hp', tahun: 2023, merek: 'Sony', nama: 'Sony Xperia 1 V 4K OLED', ram: 12, storage: 256, mah: 5000, watt: 30, port: 'typec', chip: 'Snapdragon 8 Gen 2', maAktif: 530, kamera: 1.96, harga: 16999000, ket: 'Layar 4K 21:9 · Sensor Exmor T · Jack 3,5 mm' },
      { id: 'xperia1vi', jenis: 'hp', tahun: 2024, merek: 'Sony', nama: 'Sony Xperia 1 VI', ram: 12, storage: 512, mah: 5000, watt: 30, port: 'typec', chip: 'Snapdragon 8 Gen 3', maAktif: 410, kamera: 2.04, harga: 19999000, ket: 'LTPO FHD+ super irit baterai 2 hari · Optical Zoom 85-170mm' },
      { id: 'xperia1vii', jenis: 'hp', tahun: 2025, bulanRilis: 6, merek: 'Sony', nama: 'Sony Xperia 1 VII Alpha', ram: 16, storage: 512, mah: 5000, watt: 30, port: 'typec', chip: 'Snapdragon 8 Elite (3nm)', maAktif: 430, kamera: 2.16, harga: 21499000, ket: 'Teknologi kamera Sony Alpha + audio Walkman · 30W' },
      /* Tambahan variasi populer agar genap >100 unit baru di berbagai brand */
      { id: 'galaxya06', jenis: 'hp', tahun: 2024, merek: 'Samsung', nama: 'Samsung Galaxy A06 4G', ram: 4, storage: 128, mah: 5000, watt: 25, port: 'typec', chip: 'Helio G85 (12nm)', maAktif: 480, kamera: 1.08, harga: 1699000, ket: 'Knox Vault · Kamera 50 MP · 25W' },
      { id: 'galaxya16', jenis: 'hp', tahun: 2024, merek: 'Samsung', nama: 'Samsung Galaxy A16 4G', ram: 8, storage: 256, mah: 5000, watt: 25, port: 'typec', chip: 'Helio G99 (6nm)', maAktif: 425, kamera: 1.2, harga: 2999000, ket: 'Super AMOLED 90Hz · 6× Update OS · 25W' },
      { id: 'galaxym35_5g', jenis: 'hp', tahun: 2024, merek: 'Samsung', nama: 'Samsung Galaxy M35 5G (6.000 mAh)', ram: 8, storage: 256, mah: 6000, watt: 25, port: 'typec', chip: 'Exynos 1380 (5nm)', maAktif: 435, kamera: 1.4, harga: 4299000, ket: '6.000 mAh · Vapor Chamber · 120Hz AMOLED' },
      { id: 'redmia3', jenis: 'hp', tahun: 2024, merek: 'Xiaomi', nama: 'Xiaomi Redmi A3', ram: 4, storage: 128, mah: 5000, watt: 10, port: 'typec', chip: 'Helio G36 (12nm)', maAktif: 495, kamera: 0.94, harga: 1199000, ket: 'Desain kamera bulat mewah harga Rp1,1jt · 10W' },
      { id: 'redmi14r', jenis: 'hp', tahun: 2024, merek: 'Xiaomi', nama: 'Xiaomi Redmi 14R 5G', ram: 6, storage: 128, mah: 5160, watt: 18, port: 'typec', chip: 'Snapdragon 4 Gen 2 (4nm)', maAktif: 385, kamera: 1.12, harga: 2299000, ket: '5G hemat daya Snapdragon 4 Gen 2 · 5.160 mAh' },
      { id: 'pocom6', jenis: 'hp', tahun: 2024, merek: 'Xiaomi', nama: 'POCO M6 4G', ram: 8, storage: 256, mah: 5030, watt: 33, port: 'typec', chip: 'Helio G91-Ultra (12nm)', maAktif: 485, kamera: 1.22, harga: 2099000, ket: '108 MP · 5.030 mAh · 33W Fast Charge' },
      { id: 'pocox8_5g', jenis: 'hp', tahun: 2026, bulanRilis: 3, merek: 'Xiaomi', nama: 'POCO X8 5G (6.000 mAh)', ram: 12, storage: 256, mah: 6000, watt: 67, port: 'typec', chip: 'Dimensity 7400-Ultra (4nm)', maAktif: 435, kamera: 1.54, harga: 4499000, ket: '6.000 mAh Si/C · IP68 · 67W · Rilis Mar 2026' },
      { id: 'oppoa79_5g', jenis: 'hp', tahun: 2024, merek: 'OPPO', nama: 'OPPO A79 5G', ram: 8, storage: 256, mah: 5000, watt: 33, port: 'typec', chip: 'Dimensity 6020 (7nm)', maAktif: 425, kamera: 1.24, harga: 3799000, ket: 'Dual Stereo Speaker 300% · FHD+ · 33W' },
      { id: 'oppoa5_4g', jenis: 'hp', tahun: 2025, bulanRilis: 5, merek: 'OPPO', nama: 'OPPO A5 (6.000 mAh)', ram: 8, storage: 256, mah: 6000, watt: 45, port: 'typec', chip: 'Snapdragon 6s 4G Gen 1', maAktif: 395, kamera: 1.2, harga: 2699000, ket: '6.000 mAh tahan banting · IP65 · 45W' },
      { id: 'vivoy03', jenis: 'hp', tahun: 2024, merek: 'Vivo', nama: 'Vivo Y03', ram: 4, storage: 128, mah: 5000, watt: 15, port: 'typec', chip: 'Helio G85 (12nm)', maAktif: 480, kamera: 0.96, harga: 1399000, ket: 'IP54 · 90Hz · 5.000 mAh · 15W' },
      { id: 'vivoy19s', jenis: 'hp', tahun: 2024, merek: 'Vivo', nama: 'Vivo Y19s (5.500 mAh)', ram: 6, storage: 128, mah: 5500, watt: 15, port: 'typec', chip: 'Unisoc T612 (12nm)', maAktif: 460, kamera: 1.1, harga: 1799000, ket: '5.500 mAh · Speaker 300% · Tahan jatuh' },
      { id: 'iqooz10x', jenis: 'hp', tahun: 2025, bulanRilis: 5, merek: 'Vivo', nama: 'iQOO Z10x 5G (6.500 mAh)', ram: 8, storage: 256, mah: 6500, watt: 44, port: 'typec', chip: 'Dimensity 7300 (4nm)', maAktif: 410, kamera: 1.32, harga: 3399000, ket: '6.500 mAh + Dimensity 7300 irit · 44W' },
      { id: 'realmec61', jenis: 'hp', tahun: 2024, merek: 'Realme', nama: 'Realme C61', ram: 8, storage: 128, mah: 5000, watt: 15, port: 'typec', chip: 'Unisoc T612 (12nm)', maAktif: 465, kamera: 1.06, harga: 1799000, ket: 'Rangka logam tahan jatuh · 5.000 mAh · 15W' },
      { id: 'realme14pro', jenis: 'hp', tahun: 2025, bulanRilis: 4, merek: 'Realme', nama: 'Realme 14 Pro+ 5G (6.000 mAh)', ram: 12, storage: 512, mah: 6000, watt: 80, port: 'typec', chip: 'Snapdragon 7s Gen 3 (4nm)', maAktif: 425, kamera: 1.72, harga: 6499000, ket: 'Bodi berubah warna dingin · Periscope 3× · 6.000 mAh' },
      { id: 'infinixnote50x', jenis: 'hp', tahun: 2025, bulanRilis: 5, merek: 'Infinix', nama: 'Infinix Note 50x 5G (5.500 mAh)', ram: 8, storage: 256, mah: 5500, watt: 45, port: 'typec', chip: 'Dimensity 7300 Ultimate (4nm)', maAktif: 410, kamera: 1.36, harga: 2599000, ket: '5.500 mAh · Military Grade · 45W' },
      { id: 'tecnopova7', jenis: 'hp', tahun: 2025, bulanRilis: 6, merek: 'TECNO', nama: 'TECNO POVA 7 (7.000 mAh)', ram: 8, storage: 256, mah: 7000, watt: 45, port: 'typec', chip: 'Helio G100 Ultimate (6nm)', maAktif: 430, kamera: 1.28, harga: 2499000, ket: 'Baterai jumbo 7.000 mAh harga terjangkau · 45W' },
      { id: 'tecnospark40p', jenis: 'hp', tahun: 2025, bulanRilis: 8, merek: 'TECNO', nama: 'TECNO Spark 40 Pro+', ram: 8, storage: 256, mah: 5200, watt: 45, port: 'typec', chip: 'Helio G200 (6nm)', maAktif: 420, kamera: 1.36, harga: 2899000, ket: 'Curved AMOLED 144Hz super tipis · 45W + Wireless 30W' },
      { id: 'honor400p', jenis: 'hp', tahun: 2025, bulanRilis: 6, merek: 'Honor', nama: 'HONOR 400 Pro (6.000 mAh)', ram: 12, storage: 512, mah: 6000, watt: 100, port: 'typec', chip: 'Snapdragon 8 Gen 3', maAktif: 495, kamera: 1.98, harga: 10999000, ket: '200 MP AI Portrait · 6.000 mAh Si/C · 100W' },
      { id: 'oneplus13t', jenis: 'hp', tahun: 2025, bulanRilis: 5, merek: 'OnePlus', nama: 'OnePlus 13T Compact (6.260 mAh)', ram: 16, storage: 512, mah: 6260, watt: 80, port: 'typec', chip: 'Snapdragon 8 Elite (3nm)', maAktif: 495, kamera: 1.88, harga: 11499000, ket: 'Layar mungil 6,32" tapi baterai raksasa 6.260 mAh!' },
      { id: 'pixel9a', jenis: 'hp', tahun: 2025, bulanRilis: 4, merek: 'Google', nama: 'Google Pixel 9a (5.100 mAh)', ram: 8, storage: 256, mah: 5100, watt: 23, port: 'typec', chip: 'Google Tensor G4 (4nm)', maAktif: 450, kamera: 1.84, harga: 8999000, ket: 'Baterai Pixel terbesar 5.100 mAh · Bodi rata tanpa tonjolan kamera' },
      { id: 'cmfphone2p', jenis: 'hp', tahun: 2025, bulanRilis: 5, merek: 'Nothing', nama: 'CMF Phone 2 Pro by Nothing', ram: 8, storage: 256, mah: 5000, watt: 33, port: 'typec', chip: 'Dimensity 7300 Pro (4nm)', maAktif: 405, kamera: 1.5, harga: 4299000, ket: 'Desain modular baut · Telephoto 50 MP · 33W' },
      { id: 'motoedge60p', jenis: 'hp', tahun: 2025, bulanRilis: 6, merek: 'Motorola', nama: 'Motorola Edge 60 Pro (6.000 mAh)', ram: 12, storage: 512, mah: 6000, watt: 90, port: 'typec', chip: 'Dimensity 8350 Extreme (4nm)', maAktif: 480, kamera: 1.78, harga: 8499000, ket: '6.000 mAh · 90W · IP69 · Kamera Pantone' },
      { id: 'nubiafocus2', jenis: 'hp', tahun: 2025, bulanRilis: 4, merek: 'Nubia', nama: 'Nubia Focus 2 Ultra 5G', ram: 12, storage: 512, mah: 5000, watt: 33, port: 'typec', chip: 'Unisoc T760 (6nm)', maAktif: 445, kamera: 1.52, harga: 3999000, ket: 'Ring lensa kamera putar ala DSLR · 50 MP' },
      { id: 'itelp65', jenis: 'hp', tahun: 2024, merek: 'Itel', nama: 'Itel P65 (5.000 mAh + Case Charging)', ram: 8, storage: 128, mah: 5000, watt: 18, port: 'typec', chip: 'Unisoc T615 (12nm)', maAktif: 465, kamera: 1.08, harga: 1599000, ket: 'Cyber Mecha LED · 120Hz · 18W Type-C' },
      { id: 'xperia10vi', jenis: 'hp', tahun: 2024, merek: 'Sony', nama: 'Sony Xperia 10 VI', ram: 8, storage: 128, mah: 5000, watt: 21, port: 'typec', chip: 'Snapdragon 6 Gen 1 (4nm)', maAktif: 365, kamera: 1.42, harga: 6499000, ket: 'Super ringan 164g · IP68 · Baterai irit 2 hari!' },
      /* Sharp AQUOS & iQOO Resmi Indonesia */
      { id: 'aquossense8', jenis: 'hp', tahun: 2024, bulanRilis: 1, merek: 'Sharp', nama: 'Sharp AQUOS sense8', ram: 8, storage: 256, mah: 5000, watt: 18, port: 'typec', chip: 'Snapdragon 6 Gen 1 (4nm)', maAktif: 360, kamera: 1.48, harga: 5999000, ket: 'IGZO OLED super ringan 159g · Standar militer MIL-STD-810G · Resmi Sharp Indonesia' },
      { id: 'aquosr8spro', jenis: 'hp', tahun: 2023, bulanRilis: 12, merek: 'Sharp', nama: 'Sharp AQUOS R8s pro (Sensor 1 Inci)', ram: 12, storage: 256, mah: 5000, watt: 27, port: 'typec', chip: 'Snapdragon 8 Gen 2 (4nm)', maAktif: 505, kamera: 2.02, harga: 15999000, ket: 'Sensor kamera raksasa 1 inci · Pro IGZO OLED 240Hz · Resmi Sharp Indonesia' },
      { id: 'aquossense9', jenis: 'hp', tahun: 2025, bulanRilis: 2, merek: 'Sharp', nama: 'Sharp AQUOS sense9', ram: 8, storage: 256, mah: 5000, watt: 36, port: 'typec', chip: 'Snapdragon 7s Gen 2 (4nm)', maAktif: 390, kamera: 1.58, harga: 6199000, ket: 'Desain Miyake · Pro IGZO OLED 240Hz · IP68 tahan banting · 36W' },
      { id: 'aquosr9pro', jenis: 'hp', tahun: 2025, bulanRilis: 2, merek: 'Sharp', nama: 'Sharp AQUOS R9 pro Leica Vario-Summicron', ram: 12, storage: 512, mah: 5000, watt: 32, port: 'typec', chip: 'Snapdragon 8s Gen 3 (4nm)', maAktif: 485, kamera: 2.15, harga: 17999000, ket: 'Triple 50,3 MP Leica Camera + Tombol Shutter Fisik · Resmi Sharp Indonesia' },
      { id: 'aquosr10', jenis: 'hp', tahun: 2026, bulanRilis: 1, merek: 'Sharp', nama: 'Sharp AQUOS R10 IGZO Pro', ram: 12, storage: 512, mah: 5300, watt: 45, port: 'typec', chip: 'Snapdragon 8 Elite (3nm)', maAktif: 470, kamera: 2.18, harga: 16499000, ket: 'Layar Pro IGZO OLED 3.000 nits · Kamera Leica generasi baru' },
      { id: 'iqooz9_5g', jenis: 'hp', tahun: 2024, bulanRilis: 5, merek: 'iQOO', nama: 'iQOO Z9 5G (6.000 mAh)', ram: 8, storage: 256, mah: 6000, watt: 80, port: 'typec', chip: 'Snapdragon 7 Gen 3 (4nm)', maAktif: 420, kamera: 1.44, harga: 4299000, ket: 'Baterai tipis 6.000 mAh + 80W FlashCharge · AMOLED 144Hz' },
      { id: 'iqoo13_5g', jenis: 'hp', tahun: 2024, bulanRilis: 11, merek: 'iQOO', nama: 'iQOO 13 5G Monster (6.150 mAh)', ram: 16, storage: 512, mah: 6150, watt: 120, port: 'typec', chip: 'Snapdragon 8 Elite (3nm)', maAktif: 520, kamera: 1.92, harga: 11999000, ket: 'Flagship Snapdragon 8 Elite pertama di Indonesia · 120W · Halo Light' },
      { id: 'iqoo15_5g', jenis: 'hp', tahun: 2026, bulanRilis: 1, merek: 'iQOO', nama: 'iQOO 15 5G (7.000 mAh)', ram: 16, storage: 512, mah: 7000, watt: 120, port: 'typec', chip: 'Snapdragon 8 Elite Gen 5', maAktif: 530, kamera: 1.98, harga: 12999000, ket: 'Monster performa 2K 144Hz · 7.000 mAh Si/C · 120W FlashCharge' },
      { id: 'galaxys26edge', jenis: 'hp', tahun: 2026, bulanRilis: 5, merek: 'Samsung', nama: 'Samsung Galaxy S26 Edge', ram: 12, storage: 512, mah: 4200, watt: 35, port: 'typec', chip: 'Snapdragon 8 Elite Gen 5', maAktif: 485, kamera: 2.04, harga: 20499000, ket: 'Ultra tipis 5,6 mm · Kamera 200 MP · Rilis Mei 2026' },
      { id: 'zflip8', jenis: 'hp', tahun: 2026, bulanRilis: 8, merek: 'Samsung', nama: 'Samsung Galaxy Z Flip8 5G', ram: 12, storage: 512, mah: 4500, watt: 35, port: 'typec', chip: 'Snapdragon 8 Elite Gen 5', maAktif: 465, kamera: 1.9, harga: 18499000, ket: 'Lipat tipis 4.500 mAh Si/C · Rilis Agu 2026' },
      { id: 'xiaomi16pro', jenis: 'hp', tahun: 2026, bulanRilis: 3, merek: 'Xiaomi', nama: 'Xiaomi 16 Pro Leica (6.600 mAh)', ram: 16, storage: 512, mah: 6600, watt: 120, port: 'typec', chip: 'Snapdragon 8 Elite Gen 5', maAktif: 530, kamera: 2.18, harga: 16499000, ket: '6.600 mAh Si/C · 120W · Triple Leica 50 MP' },
      { id: 'oppofindx9', jenis: 'hp', tahun: 2025, bulanRilis: 11, merek: 'OPPO', nama: 'OPPO Find X9 Hasselblad (7.000 mAh)', ram: 12, storage: 512, mah: 7000, watt: 80, port: 'typec', chip: 'Dimensity 9500 (3nm)', maAktif: 525, kamera: 2.08, harga: 15499000, ket: '7.000 mAh Si/C · Hasselblad · IP69 · 80W' },
      { id: 'vivox300', jenis: 'hp', tahun: 2026, bulanRilis: 4, merek: 'Vivo', nama: 'Vivo X300 ZEISS (6.200 mAh)', ram: 12, storage: 512, mah: 6200, watt: 90, port: 'typec', chip: 'Dimensity 9500 (3nm)', maAktif: 510, kamera: 2.1, harga: 13999000, ket: 'Compact ZEISS 6,3" · 6.200 mAh · 90W' },
      { id: 'realmegt8', jenis: 'hp', tahun: 2026, bulanRilis: 5, merek: 'Realme', nama: 'Realme GT 8 (7.500 mAh)', ram: 12, storage: 512, mah: 7500, watt: 100, port: 'typec', chip: 'Snapdragon 8 Elite (3nm)', maAktif: 545, kamera: 1.84, harga: 8999000, ket: '7.500 mAh Titan Si/C + 100W · Performa flagship' },
      { id: 'oneplus14', jenis: 'hp', tahun: 2026, bulanRilis: 2, merek: 'OnePlus', nama: 'OnePlus 15 Hasselblad (7.000 mAh)', ram: 16, storage: 512, mah: 7000, watt: 120, port: 'typec', chip: 'Snapdragon 8 Elite Gen 5', maAktif: 535, kamera: 2.15, harga: 16999000, ket: '7.000 mAh Si/C · 120W · IP69 · Rilis Feb 2026' },
      { id: 'redmagic11pro', jenis: 'hp', tahun: 2026, bulanRilis: 2, merek: 'Nubia', nama: 'RedMagic 11 Pro (7.500 mAh)', ram: 16, storage: 1024, mah: 7500, watt: 120, port: 'typec', chip: 'Snapdragon 8 Elite Gen 5 (Kipas)', maAktif: 675, kamera: 1.62, harga: 15499000, ket: '7.500 mAh + Kipas Turbo · 120W · Konsumsi gaming tinggi' },
      { id: 'infinixgt40p', jenis: 'hp', tahun: 2026, bulanRilis: 5, merek: 'Infinix', nama: 'Infinix GT 40 Pro (6.000 mAh)', ram: 12, storage: 512, mah: 6000, watt: 90, port: 'typec', chip: 'Dimensity 8500 Ultimate (4nm)', maAktif: 515, kamera: 1.6, harga: 4999000, ket: 'Gaming RGB + Trigger · 6.000 mAh · 90W' },
      { id: 'honor500p', jenis: 'hp', tahun: 2026, bulanRilis: 6, merek: 'Honor', nama: 'HONOR Magic8 Pro (6.500 mAh)', ram: 16, storage: 512, mah: 6500, watt: 100, port: 'typec', chip: 'Snapdragon 8 Elite Gen 5', maAktif: 525, kamera: 2.24, harga: 18999000, ket: '6.500 mAh Si/C · 200 MP AI Zoom · 100W' },
      { id: 'huaweipura80u', jenis: 'hp', tahun: 2025, bulanRilis: 7, merek: 'Huawei', nama: 'HUAWEI Pura 80 Ultra', ram: 16, storage: 1024, mah: 5700, watt: 100, port: 'typec', chip: 'Kirin 9020 (6nm)', maAktif: 530, kamera: 2.34, harga: 21999000, ket: 'Switchable Dual Telephoto · Sensor 1 inci · 100W' },
      { id: 'galaxym16_5g', jenis: 'hp', tahun: 2025, bulanRilis: 4, merek: 'Samsung', nama: 'Samsung Galaxy M16 5G', ram: 6, storage: 128, mah: 5000, watt: 25, port: 'typec', chip: 'Dimensity 6300 (6nm)', maAktif: 390, kamera: 1.2, harga: 2399000, ket: 'Super AMOLED 90Hz · 6× Update OS · Irit' },
      { id: 'redmi12c_64', jenis: 'hp', tahun: 2023, merek: 'Xiaomi', nama: 'Redmi A2 (Micro-USB)', ram: 3, storage: 64, mah: 5000, watt: 10, port: 'microusb', chip: 'Helio G36 (12nm)', maAktif: 495, kamera: 0.9, harga: 999000, ket: 'Android Go ringan · Port Micro-USB 10W' },
      { id: 'samsunga04', jenis: 'hp', tahun: 2023, merek: 'Samsung', nama: 'Samsung Galaxy A04e (Micro-USB)', ram: 3, storage: 64, mah: 5000, watt: 7.5, port: 'microusb', chip: 'Helio P35 (12nm)', maAktif: 500, kamera: 0.92, harga: 1199000, ket: 'Entry Samsung ekonomis · Port Micro-USB' },
      { id: 'infinixsmart7', jenis: 'hp', tahun: 2023, merek: 'Infinix', nama: 'Infinix Smart 7 (Micro-USB)', ram: 4, storage: 64, mah: 5000, watt: 10, port: 'microusb', chip: 'Helio A22 (12nm)', maAktif: 495, kamera: 0.9, harga: 1099000, ket: 'Bodi antibakteri · Port Micro-USB 10W' },

      /* Tablet */
      { id: 'mipad6', jenis: 'tablet', tahun: 2023, merek: 'Xiaomi', nama: 'Xiaomi Pad 6 11" 144Hz', ram: 8, storage: 256, mah: 8840, watt: 33, kamera: 1.2, harga: 4999000, sewaHarian: 55000, ket: 'Snapdragon 870 · Layar 2.8K 144Hz · Quad Speaker Dolby Atmos' },
      { id: 'tabs9fe', jenis: 'tablet', tahun: 2023, merek: 'Samsung', nama: 'Samsung Galaxy Tab S9 FE', ram: 6, storage: 128, mah: 8000, watt: 45, kamera: 1.25, harga: 6499000, sewaHarian: 70000, ket: 'Termasuk S-Pen IP68 · Layar 10,9" 90Hz · Cocok desain & kasir' },
      { id: 'ipadairm2', jenis: 'tablet', tahun: 2024, merek: 'Apple', nama: 'Apple iPad Air M2 11"', ram: 8, storage: 128, mah: 7606, watt: 20, kamera: 1.45, harga: 11999000, sewaHarian: 115000, ket: 'Chip Apple M2 · Liquid Retina · Edit konten & bisnis super lancar' },
      { id: 'tabs10u', jenis: 'tablet', tahun: 2025, merek: 'Samsung', nama: 'Samsung Galaxy Tab S10 Ultra 14,6"', ram: 12, storage: 512, mah: 11200, watt: 45, kamera: 1.6, harga: 20999000, sewaHarian: 185000, ket: 'Layar raksasa 14,6" Dynamic AMOLED 2X · S-Pen + Galaxy AI' },
      { id: 'ipadprom4', jenis: 'tablet', tahun: 2025, merek: 'Apple', nama: 'Apple iPad Pro M4 13" Tandem OLED', ram: 16, storage: 512, mah: 10290, watt: 30, kamera: 1.75, harga: 21999000, sewaHarian: 195000, ket: 'Chip Apple M4 · Ultra Retina XDR Tandem OLED · Tipis 5,1 mm' },

      /* Laptop */
      { id: 'vivobook14', jenis: 'laptop', tahun: 2023, merek: 'ASUS', nama: 'ASUS Vivobook Go 14 Ryzen 3', ram: 8, storage: 256, mah: 11000, watt: 45, kamera: 1.0, harga: 6299000, sewaHarian: 65000, ket: 'AMD Ryzen 3 7320U · RAM 8 GB LPDDR5 · SSD 256 GB · Ringan 1,38 kg' },
      { id: 'ideapad3', jenis: 'laptop', tahun: 2023, merek: 'Lenovo', nama: 'Lenovo IdeaPad Slim 3 Core i5', ram: 8, storage: 512, mah: 12500, watt: 65, kamera: 1.0, harga: 8499000, sewaHarian: 85000, ket: 'Intel Core i5-12450H · SSD 512 GB · Rapid Charge 65W' },
      { id: 'macbookm2', jenis: 'laptop', tahun: 2023, merek: 'Apple', nama: 'MacBook Air M2 13,6"', ram: 8, storage: 256, mah: 14000, watt: 30, kamera: 1.3, harga: 16999000, sewaHarian: 150000, ket: 'Chip Apple M2 · Liquid Retina · Baterai tahan 18 jam · MagSafe 3' },
      { id: 'rogzephyrus', jenis: 'laptop', tahun: 2024, merek: 'ASUS ROG', nama: 'ROG Zephyrus G14 OLED RTX 4060', ram: 16, storage: 1024, mah: 19000, watt: 180, kamera: 1.2, harga: 28999000, sewaHarian: 240000, ket: 'Ryzen 9 8945HS · GeForce RTX 4060 · ROG Nebula OLED 120Hz · 1 TB SSD' },
      { id: 'macbookm4p', jenis: 'laptop', tahun: 2025, merek: 'Apple', nama: 'MacBook Pro 14" Apple M4 Pro', ram: 24, storage: 1024, mah: 16000, watt: 96, kamera: 1.5, harga: 32999000, sewaHarian: 280000, ket: 'Chip M4 Pro 12-Core · RAM 24 GB · Liquid Retina XDR · Baterai 22 jam' },
      { id: 'legionpro7', jenis: 'laptop', tahun: 2025, merek: 'Lenovo', nama: 'Lenovo Legion Pro 7i RTX 4080', ram: 32, storage: 2048, mah: 20000, watt: 240, kamera: 1.2, harga: 42999000, sewaHarian: 340000, ket: 'Core i9-14900HX · GeForce RTX 4080 12GB · RAM 32 GB · 2 TB SSD' },
      { id: 'iphone8', jenis: 'hp', tahun: 2017, bulanRilis: 9, hanyaSecond: true, merek: 'Apple', nama: 'Apple iPhone 8 64GB (Charger 5W)', ram: 2, storage: 64, mah: 1821, watt: 5, kamera: 1.0, harga: 11999000, port: 'lightning', ket: 'A11 Bionic · Retina 4,7" · Adaptor 5W bawaan · hanya dijual bekas' },
      { id: 'iphone8plus', jenis: 'hp', tahun: 2017, bulanRilis: 9, hanyaSecond: true, merek: 'Apple', nama: 'Apple iPhone 8 Plus 64GB (Charger 5W)', ram: 3, storage: 64, mah: 2691, watt: 5, kamera: 1.1, harga: 13499000, port: 'lightning', ket: 'A11 Bionic · Kamera ganda · Adaptor 5W · hanya dijual bekas' },
      { id: 'iphonex', jenis: 'hp', tahun: 2017, bulanRilis: 11, hanyaSecond: true, merek: 'Apple', nama: 'Apple iPhone X 64GB (Charger 5W)', ram: 3, storage: 64, mah: 2716, watt: 5, kamera: 1.15, harga: 17999000, port: 'lightning', ket: 'A11 Bionic · OLED 5,8" Face ID · hanya dijual bekas' },
      { id: 'galaxys8', jenis: 'hp', tahun: 2017, bulanRilis: 4, hanyaSecond: true, merek: 'Samsung', nama: 'Samsung Galaxy S8 64GB (Charger 15W)', ram: 4, storage: 64, mah: 3000, watt: 15, kamera: 1.05, harga: 10999000, port: 'typec', ket: 'Infinity Display 5,8" · Adaptive Fast Charging 15W · hanya dijual bekas' },
      { id: 'galaxyj7pro', jenis: 'hp', tahun: 2017, bulanRilis: 7, hanyaSecond: true, merek: 'Samsung', nama: 'Samsung Galaxy J7 Pro 64GB (Charger 10W)', ram: 3, storage: 64, mah: 3600, watt: 10, kamera: 0.85, harga: 3999000, port: 'microusb', ket: 'Layar Super AMOLED 5,5" · hanya dijual bekas' },
      { id: 'galaxya52017', jenis: 'hp', tahun: 2017, bulanRilis: 1, hanyaSecond: true, merek: 'Samsung', nama: 'Samsung Galaxy A5 (2017) (Charger 10W)', ram: 3, storage: 32, mah: 3000, watt: 10, kamera: 0.85, harga: 5199000, port: 'typec', ket: 'Tahan air IP68 · hanya dijual bekas' },
      { id: 'mia1', jenis: 'hp', tahun: 2017, bulanRilis: 10, hanyaSecond: true, merek: 'Xiaomi', nama: 'Xiaomi Mi A1 64GB (Charger 10W)', ram: 4, storage: 64, mah: 3080, watt: 10, kamera: 0.95, harga: 3199000, port: 'typec', ket: 'Android One · Kamera ganda · hanya dijual bekas' },
      { id: 'redmi5a', jenis: 'hp', tahun: 2017, bulanRilis: 12, hanyaSecond: true, merek: 'Xiaomi', nama: 'Xiaomi Redmi 5A 16GB (Charger 10W)', ram: 2, storage: 16, mah: 3000, watt: 10, kamera: 0.7, harga: 1299000, port: 'microusb', ket: 'HP murah baterai awet · hanya dijual bekas' },
      { id: 'redminote5a', jenis: 'hp', tahun: 2017, bulanRilis: 9, hanyaSecond: true, merek: 'Xiaomi', nama: 'Xiaomi Redmi Note 5A Prime (Charger 10W)', ram: 3, storage: 32, mah: 3080, watt: 10, kamera: 0.8, harga: 1999000, port: 'microusb', ket: 'Kamera depan 16 MP · hanya dijual bekas' },
      { id: 'oppof5', jenis: 'hp', tahun: 2017, bulanRilis: 11, hanyaSecond: true, merek: 'OPPO', nama: 'OPPO F5 32GB (Charger 10W)', ram: 4, storage: 32, mah: 3200, watt: 10, kamera: 0.9, harga: 4299000, port: 'microusb', ket: 'Selfie 20 MP AI · layar 6" tanpa bingkai · hanya dijual bekas' },
      { id: 'oppof3', jenis: 'hp', tahun: 2017, bulanRilis: 5, hanyaSecond: true, merek: 'OPPO', nama: 'OPPO F3 64GB (Charger 10W)', ram: 4, storage: 64, mah: 3200, watt: 10, kamera: 0.85, harga: 4499000, port: 'microusb', ket: 'Kamera selfie ganda · hanya dijual bekas' },
      { id: 'vivov7plus', jenis: 'hp', tahun: 2017, bulanRilis: 11, hanyaSecond: true, merek: 'vivo', nama: 'vivo V7+ 64GB (Charger 10W)', ram: 4, storage: 64, mah: 3225, watt: 10, kamera: 0.9, harga: 3999000, port: 'microusb', ket: 'Layar FullView 5,99" · selfie 24 MP · hanya dijual bekas' },
      { id: 'vivoy69', jenis: 'hp', tahun: 2017, bulanRilis: 6, hanyaSecond: true, merek: 'vivo', nama: 'vivo Y69 32GB (Charger 10W)', ram: 3, storage: 32, mah: 3000, watt: 10, kamera: 0.75, harga: 2699000, port: 'microusb', ket: 'Selfie 16 MP · hanya dijual bekas' },
      { id: 'huaweinova2i', jenis: 'hp', tahun: 2017, bulanRilis: 10, hanyaSecond: true, merek: 'Huawei', nama: 'Huawei Nova 2i 64GB (Charger 10W)', ram: 4, storage: 64, mah: 3340, watt: 10, kamera: 0.9, harga: 3799000, port: 'microusb', ket: 'Kamera ganda 4 lensa · hanya dijual bekas' },
      { id: 'huaweip10', jenis: 'hp', tahun: 2017, bulanRilis: 3, hanyaSecond: true, merek: 'Huawei', nama: 'Huawei P10 64GB (Charger 18W)', ram: 4, storage: 64, mah: 3200, watt: 18, kamera: 1.05, harga: 8499000, port: 'typec', ket: 'Leica ganda · hanya dijual bekas' },
      { id: 'pixel2', jenis: 'hp', tahun: 2017, bulanRilis: 10, hanyaSecond: true, merek: 'Google', nama: 'Google Pixel 2 64GB (Charger 18W)', ram: 4, storage: 64, mah: 2700, watt: 18, kamera: 1.15, harga: 10500000, port: 'typec', ket: 'Kamera terbaik di masanya · hanya dijual bekas (unit impor)' },
      { id: 'xperiaxz1', jenis: 'hp', tahun: 2017, bulanRilis: 9, hanyaSecond: true, merek: 'Sony', nama: 'Sony Xperia XZ1 64GB (Charger 18W)', ram: 4, storage: 64, mah: 2700, watt: 18, kamera: 1.0, harga: 9799000, port: 'typec', ket: 'Snapdragon 835 · Kamera 19 MP · hanya dijual bekas' },
      { id: 'xperiaxa1', jenis: 'hp', tahun: 2017, bulanRilis: 3, hanyaSecond: true, merek: 'Sony', nama: 'Sony Xperia XA1 32GB (Charger 10W)', ram: 3, storage: 32, mah: 2300, watt: 10, kamera: 0.8, harga: 3799000, port: 'typec', ket: 'Kamera 23 MP · hanya dijual bekas' },
      { id: 'sharps2', jenis: 'hp', tahun: 2017, bulanRilis: 12, hanyaSecond: true, merek: 'Sharp', nama: 'Sharp Aquos S2 64GB (Charger 10W)', ram: 4, storage: 64, mah: 3020, watt: 10, kamera: 0.9, harga: 3999000, port: 'typec', ket: 'Layar tanpa bingkai · hanya dijual bekas' },
      { id: 'zenfone4max', jenis: 'hp', tahun: 2017, bulanRilis: 8, hanyaSecond: true, merek: 'ASUS', nama: 'ASUS Zenfone 4 Max 32GB (Charger 10W)', ram: 3, storage: 32, mah: 5000, watt: 10, kamera: 0.8, harga: 2699000, port: 'microusb', ket: 'Baterai 5000 mAh bisa jadi power bank · hanya dijual bekas' },
      { id: 'zenfone4', jenis: 'hp', tahun: 2017, bulanRilis: 8, hanyaSecond: true, merek: 'ASUS', nama: 'ASUS Zenfone 4 64GB (Charger 18W)', ram: 4, storage: 64, mah: 3300, watt: 18, kamera: 1.0, harga: 6499000, port: 'typec', ket: 'Kamera ganda 12 MP · hanya dijual bekas' },
      { id: 'infinixhot5', jenis: 'hp', tahun: 2017, bulanRilis: 10, hanyaSecond: true, merek: 'Infinix', nama: 'Infinix Hot 5 16GB (Charger 10W)', ram: 2, storage: 16, mah: 4000, watt: 10, kamera: 0.65, harga: 1599000, port: 'microusb', ket: 'Baterai besar 4000 mAh · hanya dijual bekas' },
      { id: 'infinixnote4', jenis: 'hp', tahun: 2017, bulanRilis: 9, hanyaSecond: true, merek: 'Infinix', nama: 'Infinix Note 4 16GB (Charger 10W)', ram: 3, storage: 16, mah: 4300, watt: 10, kamera: 0.75, harga: 2099000, port: 'microusb', ket: 'Layar 6" · baterai besar · hanya dijual bekas' },
      { id: 'tecnocamoncx', jenis: 'hp', tahun: 2017, bulanRilis: 11, hanyaSecond: true, merek: 'TECNO', nama: 'TECNO Camon CX 32GB (Charger 10W)', ram: 3, storage: 32, mah: 3200, watt: 10, kamera: 0.85, harga: 2299000, port: 'microusb', ket: 'Fokus kamera dan selfie · hanya dijual bekas' },
      { id: 'realme1', jenis: 'hp', tahun: 2018, bulanRilis: 6, hanyaSecond: true, merek: 'Realme', nama: 'Realme 1 32GB (Charger 10W)', ram: 3, storage: 32, mah: 3410, watt: 10, kamera: 0.85, harga: 2199000, port: 'microusb', ket: 'Layar 6" Diamond Back · rilis perdana Realme 2018 · hanya dijual bekas' },
      { id: 'iqoo3', jenis: 'hp', tahun: 2020, bulanRilis: 3, hanyaSecond: true, merek: 'iQOO', nama: 'iQOO 3 5G 128GB (Charger 55W)', ram: 8, storage: 128, mah: 4440, watt: 55, kamera: 1.1, harga: 7999000, port: 'typec', ket: 'Snapdragon 865 · FlashCharge 55W · iQOO baru berdiri 2019, unit impor · hanya dijual bekas' }
    ],

    /* katalog charger terpisah (Original & 3rd Party) — port Micro-USB, Lightning (iPhone <=14), & Type-C */
    daftarCharger: [
      /* Micro-USB */
      { id: 'chg_micro_5w', merek: 'Robot', asli: false, port: 'microusb', watt: 5, harga: 35000, nama: 'Robot RT-K4 5W (Micro-USB)', ket: 'Charger ekonomis 5W + kabel Micro-USB (isi penuh ~4,5 jam)' },
      { id: 'chg_micro_10w', merek: 'Xiaomi', asli: true, port: 'microusb', watt: 10, harga: 79000, nama: 'Xiaomi Original 10W (Micro-USB)', ket: 'Adaptor ori Xiaomi 10W + kabel Micro-USB stabil' },
      { id: 'chg_micro_18w', merek: 'Anker', asli: false, port: 'microusb', watt: 18, harga: 159000, nama: 'Anker PowerPort 18W QC 3.0 (Micro-USB)', ket: '3rd-Party premium fast charge 18W kabel Micro-USB' },
      { id: 'chg_micro_20w_opp', merek: 'OPPO', asli: true, port: 'microusb', watt: 20, rilis: 2019, harga: 169000, nama: 'OPPO Original 20W VOOC 3.0 (Micro-USB)', ket: 'Adaptor ori 20W Micro-USB VOOC 3.0 untuk OPPO F11 / F11 Pro (2019)' },
      /* Lightning (khusus iPhone 11 / 12 / 13 / 14) */
      { id: 'chg_lt_5w', merek: 'Apple', asli: true, port: 'lightning', watt: 5, harga: 199000, nama: 'Apple Original 5W + Kabel Lightning', ket: 'Adaptor klasik Apple 5W ori (sangat pelan, ~3,5–5 jam)' },
      { id: 'chg_lt_20w_ori', merek: 'Apple', asli: true, port: 'lightning', watt: 20, harga: 399000, nama: 'Apple Original 20W USB-C to Lightning', ket: 'Adaptor resmi iBox 20W PD + kabel Lightning ori' },
      { id: 'chg_lt_20w_ank', merek: 'Anker', asli: false, port: 'lightning', watt: 20, harga: 239000, nama: 'Anker Nano 20W MFi (Lightning)', ket: '3rd-Party MFi bersertifikat Apple, dingin & ringkas' },
      { id: 'chg_lt_30w_bas', merek: 'Baseus', asli: false, port: 'lightning', watt: 30, harga: 219000, nama: 'Baseus GaN 30W PD (Lightning)', ket: '3rd-Party GaN 30W cocok iPhone 13/14 Pro Max (maks 27W)' },
      { id: 'chg_lt_30w_ugr', merek: 'UGREEN', asli: false, port: 'lightning', watt: 30, harga: 289000, nama: 'UGREEN Nexode 30W MFi (Lightning)', ket: 'GaN premium + kabel MFi braided awet' },
      /* Type-C (Android modern & iPhone 15+) — disinkronkan dengan tahun rilis asli */
      { id: 'chg_c_5w', merek: 'Vivan', asli: false, port: 'typec', watt: 5, rilis: 2017, harga: 39000, nama: 'Vivan Basic 5W (Type-C)', ket: 'Charger darurat 5W Type-C (sangat lambat untuk baterai besar)' },
      { id: 'chg_c_10w', merek: 'Robot', asli: false, port: 'typec', watt: 10, rilis: 2017, harga: 55000, nama: 'Robot RT-K7 10W (Type-C)', ket: 'Charger standar 10W Type-C (~2,5 jam isi 5.000 mAh)' },
      { id: 'chg_c_20w_ank', merek: 'Anker', asli: false, port: 'typec', watt: 20, rilis: 2018, harga: 179000, nama: 'Anker PowerPort III Nano 20W PD (Type-C)', ket: '3rd-Party PD 20W dingin & aman untuk semua HP Type-C' },
      { id: 'chg_c_25w_sam', merek: 'Samsung', asli: true, port: 'typec', watt: 25, rilis: 2019, harga: 249000, nama: 'Samsung Original 25W Super Fast (Type-C)', ket: 'Adaptor ori SEIN 25W PPS + kabel C-to-C' },
      { id: 'chg_c_33w_xia', merek: 'Xiaomi', asli: true, port: 'typec', watt: 33, rilis: 2019, harga: 189000, nama: 'Xiaomi Original 33W Turbo (Type-C)', ket: 'Adaptor ori Xiaomi 33W + kabel 6A' },
      { id: 'chg_c_35w_app', merek: 'Apple', asli: true, port: 'typec', watt: 35, rilis: 2022, harga: 899000, nama: 'Apple Original 35W Dual Port (Type-C)', ket: 'Adaptor ori iBox Dual USB-C untuk iPhone 15–20' },
      { id: 'chg_c_45w_sam', merek: 'Samsung', asli: true, port: 'typec', watt: 45, rilis: 2019, harga: 499000, nama: 'Samsung Original 45W Super Fast 2.0 (Type-C)', ket: 'Adaptor ori SEIN 45W + kabel 5A untuk S-Ultra & A56/A57' },
      { id: 'chg_c_65w_ank', merek: 'Anker', asli: false, port: 'typec', watt: 65, rilis: 2019, harga: 549000, nama: 'Anker PowerPort Atom III 65W GaN (Type-C)', ket: '3rd-Party GaN flagship 65W, kencang & kompatibel luas' },
      { id: 'chg_c_66w_hua', merek: 'Huawei', asli: true, port: 'typec', watt: 66, rilis: 2020, harga: 399000, nama: 'Huawei Original 66W SuperCharge (Type-C)', ket: 'Adaptor ori 66W untuk Mate 40 Pro, P50/P60 & Pura (rilis 2020)' },
      { id: 'chg_c_67w_xia', merek: 'Xiaomi', asli: true, port: 'typec', watt: 67, rilis: 2021, harga: 349000, nama: 'Xiaomi Original 67W HyperCharge (Type-C)', ket: 'Adaptor ori 67W Xiaomi/Redmi/POCO' },
      { id: 'chg_c_80w_opp', merek: 'OPPO', asli: true, port: 'typec', watt: 80, rilis: 2022, harga: 449000, nama: 'OPPO / Vivo Original 80W SuperVOOC (Type-C)', ket: 'Adaptor ori 80W untuk OPPO, Realme, Vivo & OnePlus' },
      { id: 'chg_c_90w_xia', merek: 'Xiaomi', asli: true, port: 'typec', watt: 90, rilis: 2023, harga: 459000, nama: 'Xiaomi Original 90W HyperCharge (Type-C)', ket: 'Adaptor ori 90W untuk Xiaomi 14/15 & POCO F/X Pro' },
      { id: 'chg_c_100w_ank_20', merek: 'Anker', asli: false, port: 'typec', watt: 100, rilis: 2020, harga: 799000, nama: 'Anker PowerPort Atom III 100W GaN (Type-C)', ket: '3rd-Party GaN 100W generasi awal (2020) untuk flagship & laptop' },
      { id: 'chg_c_100w_ugr', merek: 'UGREEN', asli: false, port: 'typec', watt: 100, rilis: 2020, harga: 699000, nama: 'UGREEN Nexode GaN 100W Pro (Type-C)', ket: '3rd-Party GaN 100W super kencang (otomatis ikut maks watt HP)' },
      { id: 'chg_c_120w_xia', merek: 'Xiaomi', asli: true, port: 'typec', watt: 120, rilis: 2020, harga: 599000, nama: 'Xiaomi Original 120W HyperCharge (Type-C)', ket: 'Adaptor ori 120W sejak Mi 10 Ultra (2020) & Xiaomi 11T Pro (2021) · isi 5.000 mAh ~17–20 mnt!' },
      { id: 'chg_c_140w_app', merek: 'Apple', asli: true, port: 'typec', watt: 140, rilis: 2021, harga: 1599000, nama: 'Apple Original 140W USB-C GaN PD 3.1 (Type-C)', ket: 'Adaptor ori Apple PD 3.1 rilis Okt 2021 untuk MacBook Pro & HP Type-C' },
      { id: 'chg_c_140w_bas', merek: 'Baseus', asli: false, port: 'typec', watt: 140, rilis: 2022, harga: 849000, nama: 'Baseus GaN5 Pro 140W Digital (Type-C)', ket: '3rd-Party 140W dengan layar watt · cocok semua HP Type-C' },
      { id: 'chg_c_150w_rlm', merek: 'Realme', asli: true, port: 'typec', watt: 150, rilis: 2022, harga: 699000, nama: 'Realme Original 150W UltraDart GaN (Type-C)', ket: 'Adaptor ori 150W rilis 2022 (GT Neo 3) · isi 50% hanya 5 menit!' },
      { id: 'chg_c_180w_inf', merek: 'Infinix', asli: true, port: 'typec', watt: 180, rilis: 2022, harga: 649000, nama: 'Infinix Original 180W Thunder Charge (Type-C)', ket: 'Adaptor ori 180W rilis 2022 untuk Infinix Zero Ultra · penuh ~12 menit!' },
      { id: 'chg_c_200w_iqo', merek: 'iQOO', asli: true, port: 'typec', watt: 200, rilis: 2022, harga: 899000, nama: 'iQOO Original 200W FlashCharge GaN (Type-C)', ket: 'Adaptor ori 200W rilis 2022 (iQOO 10 Pro) · penuh ~10 menit!' },
      { id: 'chg_c_240w_rlm', merek: 'Realme', asli: true, port: 'typec', watt: 240, rilis: 2023, harga: 999000, nama: 'Realme Original 240W SuperVOOC (Type-C)', ket: 'Adaptor terkencang 240W · isi Realme GT3 penuh <10 menit!' },
      { id: 'chg_c_240w_ank', merek: 'Anker', asli: false, port: 'typec', watt: 240, rilis: 2024, harga: 1799000, nama: 'Anker Prime 240W GaN 4-Port Desktop (Type-C)', ket: 'Charger desktop flagship PD 3.1 240W untuk laptop gaming & HP sekaligus' },
      { id: 'chg_c_30w_ank', merek: 'Anker', asli: false, port: 'typec', watt: 30, rilis: 2018, harga: 249000, nama: 'Anker PowerPort Atom PD 30W GaN (Type-C)', ket: 'Super mungil & dingin · cocok iPhone & Android PD' },
      { id: 'chg_c_45w_ank', merek: 'Anker', asli: false, port: 'typec', watt: 45, rilis: 2020, harga: 319000, nama: 'Anker 313 Ace 45W PPS (Type-C)', ket: 'Mendukung Super Fast Charging 2.0 45W Samsung & Android' },
      { id: 'chg_c_65w_ugr', merek: 'UGREEN', asli: false, port: 'typec', watt: 65, rilis: 2020, harga: 459000, nama: 'UGREEN Nexode 65W 3-Port GaN (Type-C)', ket: 'Bisa cas HP, Power Bank & Laptop sekaligus tanpa panas' },
      { id: 'chg_c_65w_bas', merek: 'Baseus', asli: false, port: 'typec', watt: 65, rilis: 2019, harga: 399000, nama: 'Baseus GaN2 Pro 65W Fast (Type-C)', ket: 'GaN hemat daya & stabil untuk narik harian' }
    ],

    /* katalog power bank HP dunia nyata sesuai tahun rilis */
    daftarPowerBank: [
      { id: 'pb5k', merek: 'Xiaomi', nama: 'Xiaomi Mi Power Bank 5.000 mAh', mah: 5000, wattOut: 18, wattIn: 18, rilis: 2020, harga: 149000, ket: 'Tipis masuk saku · Efektif ±4.000 mAh (~1 hari narik ojol)' },
      { id: 'pb_xiaomi_33w', merek: 'Xiaomi', nama: 'Xiaomi 33W Pocket Pro 10.000 mAh', mah: 10000, wattOut: 33, wattIn: 22.5, rilis: 2021, harga: 349000, ket: 'Fast Charge 33W + kabel Type-C terintegrasi' },
      { id: 'pb10k', merek: 'Anker', nama: 'Anker PowerCore 10.000 mAh PD', mah: 10000, wattOut: 18, wattIn: 18, rilis: 2020, harga: 299000, ket: 'Fast Charge 18W PD · Efektif ±8.000 mAh (~2 hari narik)' },
      { id: 'pb_anker_zolo20', merek: 'Anker', nama: 'Anker PowerCore Essential 20.000 mAh 20W', mah: 20000, wattOut: 20, wattIn: 18, rilis: 2020, harga: 449000, ket: 'Kapasitas besar 20.000 mAh awet & aman' },
      { id: 'pb_acmic_20k', merek: 'ACMIC', nama: 'ACMIC Digimax 20.000 mAh PD 22,5W', mah: 20000, wattOut: 22.5, wattIn: 18, rilis: 2020, harga: 329000, ket: 'Layar LED persentase akurat + proteksi suhu AI' },
      { id: 'pb20k', merek: 'Baseus', nama: 'Baseus Bipow 20.000 mAh 20W', mah: 20000, wattOut: 20, wattIn: 18, rilis: 2020, harga: 359000, ket: 'Layar LED persentase · Efektif ±16.000 mAh (~4 hari narik)' },
      { id: 'pb_ugreen_25k', merek: 'UGREEN', nama: 'UGREEN Nexode 25.000 mAh 145W', mah: 25000, wattOut: 145, wattIn: 65, rilis: 2023, harga: 1299000, ket: 'Super kencang 145W bisa cas HP flagship & laptop di jalan' },
      { id: 'pb_baseus_30k', merek: 'Baseus', nama: 'Baseus Bipow 30.000 mAh 20W PD', mah: 30000, wattOut: 20, wattIn: 18, rilis: 2020, harga: 499000, ket: 'Kapasitas besar 30.000 mAh ekonomis untuk driver' },
      { id: 'pb30k', merek: 'Romoss', nama: 'Romoss Sense 8P+ 30.000 mAh', mah: 30000, wattOut: 18, wattIn: 18, rilis: 2020, harga: 389000, ket: 'Favorit driver ojol · Efektif ±24.000 mAh (~6 hari narik)' },
      { id: 'pb50k', merek: 'Baseus', nama: 'Baseus Amblight 50.000 mAh PD 65W', mah: 50000, wattOut: 65, wattIn: 60, rilis: 2022, harga: 1199000, ket: 'Super kapasitas 50.000 mAh · Efektif ±40.000 mAh (~10 hari narik)' },
      { id: 'pb100k', merek: 'EcoFlow', nama: 'Power Station 100.000 mAh PD 100W', mah: 100000, wattOut: 100, wattIn: 100, rilis: 2024, harga: 2499000, ket: 'Kapasitas raksasa 100.000 mAh (efektif ±80.000 mAh) · Tahan ~20–25 hari narik!' },
      { id: 'pb5k_33w_anker', merek: 'Anker', nama: 'Anker 5.000 mAh 33W Mini', mah: 5000, wattOut: 33, wattIn: 33, rilis: 2022, harga: 349000, ket: 'Fast Charge 33W · Efektif ±4.000 mAh (konversi 80%)' },
      { id: 'pb10k_67w_baseus', merek: 'Baseus', nama: 'Baseus 10.000 mAh 67W PD', mah: 10000, wattOut: 67, wattIn: 67, rilis: 2022, harga: 599000, ket: 'Fast Charge 67W · Efektif ±8.000 mAh (konversi 80%)' }
    ],

    /* aplikasi & game HP yang bisa diinstal (memakai RAM & Storage internal HP) */
    apkHp: [
      { id: 'kasirpro', jenis: 'bisnis', nama: 'BukuWarung & Kasir Pintar Pro', rom: 2, ram: 3, kuotaGb: 0.2, ket: 'Catat arus kas otomatis & mengurangi risiko selisih kas laci' },
      { id: 'canva', jenis: 'kreator', nama: 'Canva Desain & Poster Menu', rom: 3, ram: 4, kuotaGb: 0.4, bonusKamera: 0.15, ket: 'Desain poster promo kedai (+15% jangkauan posting IG & Threads)' },
      { id: 'capcut', jenis: 'kreator', nama: 'CapCut Pro Video Editor 4K', rom: 5, ram: 6, kuotaGb: 0.6, bonusKamera: 0.25, ket: 'Edit video racik kopi sinematik (+25% jangkauan TikTok & IG)' },
      { id: 'mlbb', jenis: 'game', nama: 'Mobile Legends: Bang Bang', rom: 9, ram: 4, kuotaGb: 1.2, stamina: 10, ket: 'Push rank 30 menit di HP (+10 stamina saat istirahat)' },
      { id: 'pubgm', jenis: 'game', nama: 'PUBG Mobile HD Resource', rom: 15, ram: 6, kuotaGb: 1.8, stamina: 13, ket: 'Main battle royale 30 menit (+13 stamina saat istirahat)' },
      { id: 'genshin', jenis: 'game', nama: 'Genshin Impact Full Map', rom: 34, ram: 8, kuotaGb: 3.5, stamina: 17, ket: 'Jelajah open-world grafis rata kanan (+17 stamina saat istirahat)' }
    ],

    /* menjual barang kos/rumah bekas (perkiraan): buka kotak turun ke 75%, lalu turun 12% setahun dan 0,15% tiap pemakaian */
    jualBarang: { awal: 0.75, awalBekas: 0.85, perTahun: 0.12, perPakai: 0.0015, min: 0.2 },

    /* toko game: PS1–PS4 bekas original (harga pasar e-commerce/komunitas retro Indonesia menurut kondisi fisik), PS5 baru resmi Sony Indonesia Oktober 2026 */
    konsolGame: [
      { id: 'ps1', nama: 'PlayStation 1 (PS One) Original', merek: 'Sony', bekas: true, min: 350000, maks: 600000, tahun: [1996, 2003], watt: 0.01, pulih: 12, ket: 'Konsol retro original Sony + stik ori, baca CD game original' },
      { id: 'ps2', nama: 'PlayStation 2 Slim Original', merek: 'Sony', bekas: true, min: 450000, maks: 750000, tahun: [2004, 2012], watt: 0.03, pulih: 14, ket: 'PS2 Slim SCPH-90006 original optik sehat + stik DualShock 2 ori mesin' },
      { id: 'ps3', nama: 'PlayStation 3 Slim OFW Original', merek: 'Sony', bekas: true, min: 1350000, maks: 2100000, tahun: [2010, 2015], watt: 0.09, pulih: 16, ket: 'PS3 Slim Official Firmware (OFW) original untuk kaset Blu-ray asli' },
      { id: 'ps4', nama: 'PlayStation 4 Slim 1TB OFW Original', merek: 'Sony', bekas: true, min: 2600000, maks: 3700000, tahun: [2017, 2022], watt: 0.15, pulih: 18, ket: 'PS4 Slim 1TB OFW original + DualShock 4 ori mesin' },
      { id: 'ps5', nama: 'PlayStation 5 Digital Edition (Original / Slim)', merek: 'Sony', bekas: false, digital: true, tahun: [2021, 2026], harga: 9999000, watt: 0.2, pulih: 20, kelengkapan: 'Unit baru segel resmi + 1× DualSense Ori + kabel HDMI/USB', ket: 'Baru, garansi resmi Sony Indonesia (rilis ID Jan 2021, varian Slim Nov 2023)' },
      { id: 'ps5disc', nama: 'PlayStation 5 Disc Edition (Original / Slim)', merek: 'Sony', bekas: false, tahun: [2021, 2026], harga: 11399000, watt: 0.2, pulih: 20, kelengkapan: 'Unit baru segel resmi + 1× DualSense Ori + kabel HDMI/USB', ket: 'Baru, garansi resmi Sony Indonesia (rilis ID Jan 2021, bisa Blu-ray PS5 & PS4)' }
    ],
    /* kaset / game original tiap konsol (45 judul ikonik PS1–PS5: PS1–PS4 original bekas terawat, PS5 original baru) */
    gameKonsol: [
      /* PS1 */
      { id: 'g_ps1_we4', konsol: 'ps1', format: 'CD-ROM Original', bekas: true, nama: 'Winning Eleven 4', harga: 120000, stamina: 4, ket: 'Sepak bola klasik PS1, CD original NTSC-J' },
      { id: 'g_ps1_ctr', konsol: 'ps1', format: 'CD-ROM Original', bekas: true, nama: 'Crash Team Racing (CTR)', harga: 175000, stamina: 5, ket: 'Balap kart legendaris, CD original Black Label' },
      { id: 'g_ps1_pepsiman', konsol: 'ps1', format: 'CD-ROM Original', bekas: true, nama: 'PepsiMan', harga: 320000, stamina: 5, ket: 'Aksi lari ikonik rental PS1, CD original Jepang' },
      { id: 'g_ps1_hmbtn', konsol: 'ps1', format: 'CD-ROM Original', bekas: true, nama: 'Harvest Moon: Back to Nature', harga: 260000, stamina: 6, ket: 'Simulasi kebun legendaris, CD original lengkap manual' },
      { id: 'g_ps1_re2', konsol: 'ps1', format: '2× CD-ROM Original', bekas: true, nama: 'Resident Evil 2 DualShock', harga: 280000, stamina: 5, ket: '2 keping CD original Leon & Claire' },
      { id: 'g_ps1_ff7', konsol: 'ps1', format: '3× CD-ROM Original', bekas: true, nama: 'Final Fantasy VII', harga: 450000, stamina: 6, ket: '3 keping CD original Squaresoft' },
      { id: 'g_ps1_mgs', konsol: 'ps1', format: '2× CD-ROM Original', bekas: true, nama: 'Metal Gear Solid', harga: 350000, stamina: 5, ket: 'Stealth legendaris Konami, 2 CD original' },
      { id: 'g_ps1_tekken3', konsol: 'ps1', format: 'CD-ROM Original', bekas: true, nama: 'Tekken 3', harga: 190000, stamina: 5, ket: 'Fighting klasik Namco, CD original' },
      { id: 'g_ps1_suikoden2', konsol: 'ps1', format: 'CD-ROM Original', bekas: true, nama: 'Suikoden II (Kolektor)', harga: 850000, stamina: 7, langka: true, ket: 'JRPG kolektor original langka, harga jual stabil' },
      /* PS2 */
      { id: 'g_ps2_gtasa', konsol: 'ps2', format: 'DVD-ROM Original', bekas: true, nama: 'GTA: San Andreas', harga: 150000, stamina: 6, ket: 'DVD original lengkap peta Los Santos' },
      { id: 'g_ps2_we10', konsol: 'ps2', format: 'DVD-ROM Original', bekas: true, nama: 'Winning Eleven 10', harga: 95000, stamina: 4, ket: 'DVD original Konami' },
      { id: 'g_ps2_re4', konsol: 'ps2', format: 'DVD-ROM Original', bekas: true, nama: 'Resident Evil 4', harga: 160000, stamina: 5, ket: 'DVD original Capcom' },
      { id: 'g_ps2_gow2', konsol: 'ps2', format: 'DVD-ROM Original', bekas: true, nama: 'God of War II', harga: 185000, stamina: 6, ket: 'DVD original 2-layer Sony Computer Entertainment' },
      { id: 'g_ps2_bully', konsol: 'ps2', format: 'DVD-ROM Original', bekas: true, nama: 'Bully (Canis Canem Edit)', harga: 175000, stamina: 5, ket: 'Petualangan sekolah Rockstar, DVD original' },
      { id: 'g_ps2_nfsmw', konsol: 'ps2', format: 'DVD-ROM Original', bekas: true, nama: 'Need for Speed: Most Wanted', harga: 165000, stamina: 5, ket: 'Balap liar BMW M3 GTR, DVD original EA' },
      { id: 'g_ps2_downhill', konsol: 'ps2', format: 'DVD-ROM Original', bekas: true, nama: 'Downhill Domination', harga: 195000, stamina: 5, ket: 'Balap sepeda gunung favorit rental PS2' },
      { id: 'g_ps2_gh3', konsol: 'ps2', format: 'DVD-ROM Original', bekas: true, nama: 'Guitar Hero III: Legends of Rock', harga: 140000, stamina: 5, ket: 'Musik rock klasik PS2, DVD original' },
      { id: 'g_ps2_kh2', konsol: 'ps2', format: 'DVD-ROM Original', bekas: true, nama: 'Kingdom Hearts II', harga: 180000, stamina: 6, ket: 'Action RPG Square Enix, DVD original' },
      /* PS3 */
      { id: 'g_ps3_gtav', konsol: 'ps3', format: 'Blu-ray Original', bekas: true, nama: 'Grand Theft Auto V', harga: 140000, stamina: 6, ket: 'Blu-ray Disc original Rockstar Games' },
      { id: 'g_ps3_tlou', konsol: 'ps3', format: 'Blu-ray Original', bekas: true, nama: 'The Last of Us', harga: 165000, stamina: 6, ket: 'Blu-ray Disc original Naughty Dog' },
      { id: 'g_ps3_pes18', konsol: 'ps3', format: 'Blu-ray Original', bekas: true, nama: 'PES 2018', harga: 110000, stamina: 4, ket: 'Blu-ray Disc original Konami' },
      { id: 'g_ps3_rdr', konsol: 'ps3', format: 'Blu-ray Original', bekas: true, nama: 'Red Dead Redemption', harga: 155000, stamina: 5, ket: 'Blu-ray Disc original lengkap peta' },
      { id: 'g_ps3_uncharted2', konsol: 'ps3', format: 'Blu-ray Original', bekas: true, nama: 'Uncharted 2: Among Thieves', harga: 120000, stamina: 5, ket: 'Action adventure GOTY PS3' },
      { id: 'g_ps3_gow3', konsol: 'ps3', format: 'Blu-ray Original', bekas: true, nama: 'God of War III', harga: 145000, stamina: 6, ket: 'Blu-ray Disc original Santa Monica Studio' },
      { id: 'g_ps3_mgs4', konsol: 'ps3', format: 'Blu-ray Original', bekas: true, nama: 'Metal Gear Solid 4', harga: 160000, stamina: 5, ket: 'Eksklusif PS3 Kojima Productions' },
      { id: 'g_ps3_gt6', konsol: 'ps3', format: 'Blu-ray Original', bekas: true, nama: 'Gran Turismo 6', harga: 135000, stamina: 5, ket: 'Simulasi balap 1.200 mobil Polyphony' },
      { id: 'g_ps3_ds1', konsol: 'ps3', format: 'Blu-ray Original', bekas: true, nama: 'Dark Souls: Prepare to Die', harga: 210000, stamina: 6, ket: 'Action RPG menantang FromSoftware' },
      /* PS4 */
      { id: 'g_ps4_gowr', konsol: 'ps4', format: 'Blu-ray Original', bekas: true, nama: 'God of War Ragnarök', harga: 380000, stamina: 7, ket: 'Blu-ray Disc original Region 3 Asia' },
      { id: 'g_ps4_rdr2', konsol: 'ps4', format: '2× Blu-ray Original', bekas: true, nama: 'Red Dead Redemption 2', harga: 320000, stamina: 7, ket: '2 keping Blu-ray Disc original Data & Play' },
      { id: 'g_ps4_fc24', konsol: 'ps4', tahun: 2023, format: 'Blu-ray Original', bekas: true, nama: 'EA Sports FC 24', harga: 390000, stamina: 6, ket: 'Blu-ray Disc original EA Sports edisi 2023/24' },
      { id: 'g_ps4_fc25', konsol: 'ps4', tahun: 2024, format: 'Blu-ray Original', bekas: true, nama: 'EA Sports FC 25', harga: 420000, stamina: 6, ket: 'Blu-ray Disc original EA Sports' },
      { id: 'g_ps4_got', konsol: 'ps4', format: 'Blu-ray Original', bekas: true, nama: "Ghost of Tsushima Director's Cut", harga: 350000, stamina: 7, ket: 'Blu-ray Disc original Sucker Punch' },
      { id: 'g_ps4_witcher3', konsol: 'ps4', format: 'Blu-ray Original', bekas: true, nama: 'The Witcher 3: Complete Edition', harga: 260000, stamina: 7, ket: 'RPG open-world + semua DLC' },
      { id: 'g_ps4_p5r', konsol: 'ps4', format: 'Blu-ray Original', bekas: true, nama: 'Persona 5 Royal', harga: 340000, stamina: 6, ket: 'JRPG populer Atlus, BD original' },
      { id: 'g_ps4_bloodborne', konsol: 'ps4', format: 'Blu-ray Original', bekas: true, nama: 'Bloodborne', harga: 230000, stamina: 6, ket: 'Eksklusif PS4 FromSoftware' },
      { id: 'g_ps4_uncharted4', konsol: 'ps4', format: 'Blu-ray Original', bekas: true, nama: "Uncharted 4: A Thief's End", harga: 185000, stamina: 6, ket: 'Blu-ray Disc original Naughty Dog' },
      { id: 'g_ps4_hzd', konsol: 'ps4', format: 'Blu-ray Original', bekas: true, nama: 'Horizon Zero Dawn Complete', harga: 195000, stamina: 6, ket: 'Open-world robot dinosaurus Guerrilla' },
      /* PS5 */
      { id: 'g_ps5_fc24', konsol: 'ps5', tahun: 2023, format: 'PS5 BD Original', bekas: false, nama: 'EA Sports FC 24', harga: 949000, stamina: 7, ket: 'Game bola PS5 resmi bersegel musim 2023/24' },
      { id: 'g_ps5_fc26', konsol: 'ps5', tahun: 2025, format: 'PS5 BD Original', bekas: false, nama: 'EA Sports FC 26', harga: 1029000, stamina: 7, ket: 'Game baru PS5 resmi bersegel' },
      { id: 'g_ps5_spider2', konsol: 'ps5', tahun: 2023, format: 'PS5 BD Original', bekas: false, nama: "Marvel's Spider-Man 2", harga: 1029000, stamina: 8, ket: 'Game eksklusif PS5 resmi Sony' },
      { id: 'g_ps5_wukong', konsol: 'ps5', tahun: 2024, format: 'PS5 BD Original', bekas: false, nama: 'Black Myth: Wukong', harga: 899000, stamina: 8, ket: 'Action RPG populer PS5' },
      { id: 'g_ps5_gt7', konsol: 'ps5', tahun: 2023, format: 'PS5 BD Original', bekas: false, nama: 'Gran Turismo 7', harga: 1029000, stamina: 7, ket: 'Simulasi balap resmi PlayStation Studios' },
      { id: 'g_ps5_ff7r', konsol: 'ps5', tahun: 2024, format: '2× PS5 BD Original', bekas: false, nama: 'Final Fantasy VII Rebirth', harga: 1029000, stamina: 8, ket: 'JRPG epik PS5 Square Enix' },
      { id: 'g_ps5_elden', konsol: 'ps5', tahun: 2024, format: 'PS5 BD Original', bekas: false, nama: 'Elden Ring: Shadow of the Erdtree', harga: 949000, stamina: 8, ket: 'GOTY Open-World RPG FromSoftware' },
      { id: 'g_ps5_astro', konsol: 'ps5', tahun: 2024, format: 'PS5 BD Original', bekas: false, nama: 'Astro Bot', harga: 879000, stamina: 7, ket: 'Platformer pemenang GOTY PS5' },
      { id: 'g_ps5_demons', konsol: 'ps5', format: 'PS5 BD Original', bekas: false, nama: "Demon's Souls Remake", harga: 899000, stamina: 7, ket: 'Remake grafis generasi baru PS5' },
      { id: 'g_ps5_cyberpunk', konsol: 'ps5', format: 'PS5 BD Original', bekas: false, nama: 'Cyberpunk 2077 Ultimate Edition', harga: 849000, stamina: 8, ket: 'Termasuk ekspansi Phantom Liberty' }
    ],

    /* kartu kredit bank: aturan Bank Indonesia (bunga maksimal 1,75% sebulan, bayar minimal 5% atau Rp50.000,
       denda keterlambatan 1% dari tagihan maksimal Rp100.000, penghasilan minimum Rp3 juta sebulan) */
    kartuKredit: {
      bungaBulan: 0.0175,
      minPersen: 0.05,
      minRp: 50000,
      dendaPersen: 0.01,
      dendaMaks: 100000,
      syaratGaji: 3000000,
      syaratHari: 30,
      kaliLimit: 2.5,
      limitMin: 6000000,
      limitMaks: 10000000000,
      iuranTahunan: 300000,
      cetakTanggal: 1,
      jatuhTempo: 18
    },

    /* PPh final UMKM orang pribadi (PP 20/2026): 0,5% omzet, omzet sampai Rp500 juta setahun bebas, setor paling lambat tanggal 15 */
    pajak: { tarif: 0.005, bebas: 500e6, jatuhTempo: 15, dendaPerBulan: 0.01 /* perkiraan */ },

    /* KUR mikro: plafon sampai Rp100 juta, bunga sekitar 6% setahun untuk peminjam pertama (perkiraan) */
    kur: { bunga: 0.06, plafon: [10e6, 25e6, 50e6, 75e6, 100e6], tenor: [12, 24, 36], syaratHari: 180, hariProses: 3 },
    /* MDR QRIS Bank Indonesia mulai 1 Oktober 2026; usaha mikro = omzet setahun sampai Rp2 miliar */
    mdr: { batasMikro: 2e9, mikro: { gratisSampai: 500000, tarif: 0.003 }, kecil: { gratisSampai: 100000, tarif: 0.007 } },

    /* BBM Pertamina per 19 November 2026; Pertamax dan Turbo bisa berubah tiap tanggal 1 */
    bbm: {
      jawa: { pertalite: 10000, pertamax: 15950, turbo: 19600, dexlite: 23700, dex: 25200 },
      sumatera: { pertalite: 10000, pertamax: 16300, turbo: 20000, dexlite: 24050, dex: 25550 },
      timur: { pertalite: 10000, pertamax: 16650, turbo: 20400, dexlite: 24400, dex: 25900 },
      nama: { pertalite: 'Pertalite', pertamax: 'Pertamax', turbo: 'Pertamax Turbo', listrik: 'Listrik', solar: 'Biosolar', dexlite: 'Dexlite', dex: 'Pertamina Dex' }
    },

    /* motor baru: harga OTR November 2026. km/l dan tangki: perkiraan pemakaian kota. muat = cup di gantungan */
    motor: [
      { id: 'dazz', nama: 'TVS Dazz', harga: 15390000, kml: 50, bbm: 'pertalite', tangki: 5, muat: 4, kelebihan: 'Motor baru termurah' },
      { id: 'revo', nama: 'Honda Revo Fit', harga: 18085000, kml: 60, bbm: 'pertalite', tangki: 4, muat: 4, kelebihan: 'Bebek irit, mudah dipasang box' },
      { id: 'mio', nama: 'Yamaha Mio M3 125', harga: 18905000, kml: 50, bbm: 'pertalite', tangki: 4.2, muat: 4, kelebihan: 'Lincah di gang' },
      { id: 'beat', nama: 'Honda BeAT CBS', harga: 19380000, kml: 60, bbm: 'pertalite', tangki: 4.2, muat: 4, kelebihan: 'Paling irit, gampang dijual lagi' },
      { id: 'gear', nama: 'Yamaha Gear 125', harga: 19495000, kml: 50, bbm: 'pertalite', tangki: 4.2, muat: 6, kelebihan: 'Dek rata, muat banyak cup' },
      { id: 'supra', nama: 'Honda Supra X 125', harga: 21500000, kml: 55, bbm: 'pertalite', tangki: 4, muat: 4, kelebihan: 'Kuat untuk jalan rusak', kuat: true },
      { id: 'scoopy', nama: 'Honda Scoopy Prestige', harga: 23250000, kml: 59, bbm: 'pertalite', tangki: 4.2, muat: 6, kelebihan: 'Desain retro ikonik, irit dan nyaman' },
      { id: 'vario', nama: 'Honda Vario 125', harga: 24810000, kml: 50, bbm: 'pertalite', tangki: 5.5, muat: 6, kelebihan: 'Bagasi besar' },
      { id: 'mxking', nama: 'Yamaha MX King 150', harga: 27325000, kml: 48, bbm: 'pertamax', tangki: 4.2, muat: 4, kelebihan: 'Bebek sport 150 cc bertenaga' },
      { id: 'icon', tahun: 2024, nama: 'Honda ICON e:', harga: 28000000, kml: 0, bbm: 'listrik', jarakPenuh: 60, kwh: 1.5, muat: 4, kelebihan: 'Ongkos jalan paling murah, jarak tempuh terbatas' },
      { id: 'aerox', nama: 'Yamaha Aerox 155 Connected', harga: 28580000, kml: 43, bbm: 'pertamax', tangki: 5.5, muat: 4, kelebihan: 'Skutik sporty bertenaga, keren dipakai harian' },
      { id: 'vario160', nama: 'Honda Vario 160 ABS', harga: 30450000, kml: 46, bbm: 'pertamax', tangki: 5.5, muat: 6, kelebihan: 'Skutik 160 cc bertenaga, dek rata lega' },
      { id: 'nmax', nama: 'Yamaha NMAX 155', harga: 32175000, kml: 40, bbm: 'pertamax', tangki: 7.1, muat: 6, kelebihan: 'Nyaman jarak jauh, menaikkan gengsi' },
      { id: 'pcx160', nama: 'Honda PCX 160 CBS', harga: 33750000, kml: 45, bbm: 'pertamax', tangki: 8.1, muat: 6, kelebihan: 'Maxi skutik elegan, tangki besar & bagasi 30 L' },
      { id: 'nex2', nama: 'Suzuki Nex II Standard', harga: 19940000, kml: 54, bbm: 'pertalite', tangki: 3.6, muat: 4, kelebihan: 'Skutik ringkas Suzuki, mesin SEP tangguh' },
      { id: 'address', nama: 'Suzuki Address FI', harga: 20600000, kml: 53, bbm: 'pertalite', tangki: 5.2, muat: 6, kelebihan: 'Bagasi 20,6 liter ekstra lega buat belanja' },
      { id: 'genio', nama: 'Honda Genio CBS-ISS', harga: 20150000, kml: 59, bbm: 'pertalite', tangki: 4.2, muat: 4, kelebihan: 'Rangka eSAF ringan, sangat irit di kemacetan' },
      { id: 'fazzio', nama: 'Yamaha Fazzio Hybrid Neo', harga: 23250000, kml: 55, bbm: 'pertalite', tangki: 5.1, muat: 6, kelebihan: 'Blue Core Hybrid, gantungan ganda muat banyak' },
      { id: 'lexi155', tahun: 2024, nama: 'Yamaha Lexi LX 155', harga: 25900000, kml: 46, bbm: 'pertamax', tangki: 4.2, muat: 6, kelebihan: 'Maxi skutik dek rata 155 cc, muat galon & cup' },
      { id: 'filano', nama: 'Yamaha Grand Filano Hybrid', harga: 27450000, kml: 54, bbm: 'pertamax', tangki: 4.4, muat: 6, kelebihan: 'Skutik classy, isi bensin dari depan tanpa buka jok' },
      { id: 'stylo160', tahun: 2024, nama: 'Honda Stylo 160 CBS', harga: 28400000, kml: 45, bbm: 'pertamax', tangki: 5, muat: 6, kelebihan: 'Retro modern 160 cc bertenaga & bergaya' },
      { id: 'adv160', nama: 'Honda ADV 160 CBS', harga: 36700000, kml: 45, bbm: 'pertamax', tangki: 8.1, muat: 6, kelebihan: 'Skutik penjelajah tangguh di segala medan jalan', kuat: true },
      { id: 'vespa', nama: 'Vespa Primavera 150 i-get', harga: 54100000, kml: 40, bbm: 'pertamax', tangki: 7, muat: 4, kelebihan: 'Skutik retro premium Italia, gengsi tinggi' },
      { id: 'vespasprint', nama: 'Vespa Sprint 150 i-get ABS', harga: 57100000, kml: 40, bbm: 'pertamax', tangki: 7, muat: 4, kelebihan: 'Lampu heksagonal sporty, favorit anak muda kota' },
      { id: 'xmax250', nama: 'Yamaha XMAX 250 Connected', harga: 67900000, kml: 34, bbm: 'pertamax', tangki: 13, muat: 8, kelebihan: 'Big skutik 250 cc bagasi super luas, nyaman turing' },
      { id: 'forza250', nama: 'Honda Forza 250', harga: 90500000, kml: 33, bbm: 'pertamax', tangki: 11.7, muat: 8, kelebihan: 'Skutik flagship 250 cc elektrik windshield mewah' },
      { id: 'pcxroadsync', tahun: 2025, nama: 'Honda PCX 160 ABS RoadSync', harga: 40350000, kml: 45, bbm: 'pertamax', tangki: 8.1, muat: 6, kelebihan: 'Layar TFT navigasi & konektivitas HP, super nyaman' },
      { id: 'aeroxalpha', tahun: 2025, nama: 'Yamaha Aerox Alpha Turbo Ultimate', harga: 41730000, kml: 42, bbm: 'pertamax', tangki: 5.5, muat: 4, kelebihan: 'YECVT Turbo mode, cakram belakang & desain agresif' },
      { id: 'nmaxturbo', tahun: 2024, nama: 'Yamaha NMAX Turbo Tech MAX', harga: 43250000, kml: 40, bbm: 'pertamax', tangki: 7.1, muat: 6, kelebihan: 'Transmisi YECVT Turbo 3-level & jok premium' },
      { id: 'em1e', nama: 'Honda EM1 e: Plus (Listrik)', harga: 40500000, kml: 0, bbm: 'listrik', jarakPenuh: 45, kwh: 1.5, muat: 4, kelebihan: 'Motor listrik Honda baterai MPP e: lepas-pasang' },
      { id: 'alvacervo', tahun: 2024, nama: 'Alva Cervo Q (Listrik EV)', harga: 49500000, kml: 0, bbm: 'listrik', jarakPenuh: 125, kwh: 3.6, muat: 6, kelebihan: 'Motor listrik kencang 103 km/j, dual baterai jarak jauh' },
      { id: 'vespagts', nama: 'Vespa GTS Super Tech 300', harga: 163200000, kml: 30, bbm: 'pertamax', tangki: 8.5, muat: 4, kelebihan: 'Big body Vespa 300 cc HPE, layar TFT mewah' },
      /* motor sport & trail: harga OTR Jakarta varian termurah */
      { id: 'satriafu', kelas: 'sport', nama: 'Suzuki Satria F150 (FU)', harga: 29165000, kml: 40, bbm: 'pertamax', tangki: 4.9, muat: 2, kelebihan: 'Ayam jago DOHC 150 cc legendaris, lincah dan kencang' },
      { id: 'cb150r', kelas: 'sport', nama: 'Honda CB150R Streetfire', harga: 31780000, kml: 41, bbm: 'pertamax', tangki: 12, muat: 2, kelebihan: 'Naked sport 150 cc lincah dengan suspensi USD' },
      { id: 'klx150', kelas: 'sport', nama: 'Kawasaki KLX 150 S', harga: 33800000, kml: 38, bbm: 'pertalite', tangki: 6.9, muat: 2, kelebihan: 'Motor trail tangguh libas jalan berlubang & banjir', kuat: true },
      { id: 'w175', kelas: 'sport', nama: 'Kawasaki W175 SE Retro', harga: 35900000, kml: 37, bbm: 'pertalite', tangki: 13.5, muat: 2, kelebihan: 'Motor klasik retro British style ikonik' },
      { id: 'crf150l', kelas: 'sport', nama: 'Honda CRF150L', harga: 37200000, kml: 39, bbm: 'pertalite', tangki: 7.2, muat: 2, kelebihan: 'Motor on/off-road injeksi tangguh segala cuaca', kuat: true },
      { id: 'wr155r', kelas: 'sport', nama: 'Yamaha WR 155 R VVA', harga: 39350000, kml: 38, bbm: 'pertamax', tangki: 8.1, muat: 2, kelebihan: 'Trail 155 cc VVA paling bertenaga di kelasnya', kuat: true },
      { id: 'gsxr150', kelas: 'sport', nama: 'Suzuki GSX-R150', harga: 35800000, kml: 40, bbm: 'pertamax', tangki: 11, muat: 2, kelebihan: 'Sport 150 cc termurah' },
      { id: 'cbr150', kelas: 'sport', nama: 'Honda CBR150R', harga: 39730000, kml: 40, bbm: 'pertamax', tangki: 12, muat: 2, kelebihan: 'Sport fairing harian' },
      { id: 'r15', kelas: 'sport', nama: 'Yamaha R15', harga: 42200000, kml: 40, bbm: 'pertamax', tangki: 11, muat: 2, kelebihan: 'Sport 155 cc paling dicari' },
      { id: 'r15m', kelas: 'sport', nama: 'Yamaha YZF-R15M Connected/ABS', harga: 44825000, kml: 40, bbm: 'pertamax', tangki: 11, muat: 2, kelebihan: 'Quick Shifter, Traction Control & livery R1M' },
      { id: 'mt25', kelas: 'sport', nama: 'Yamaha MT-25', harga: 66450000, kml: 28, bbm: 'pertamax', tangki: 14, muat: 2, kelebihan: 'Naked 250 cc dua silinder' },
      { id: 'cbr250', kelas: 'sport', nama: 'Honda CBR250RR', harga: 66980000, kml: 28, bbm: 'pertamax', tangki: 14.5, muat: 2, kelebihan: 'Sport 250 cc, gengsi tinggi' },
      { id: 'cbr250sp', kelas: 'sport', nama: 'Honda CBR250RR SP Quick Shifter', harga: 81500000, kml: 27, bbm: 'pertamax', tangki: 14.5, muat: 2, kelebihan: '42 PS tenaga terbesar 250 cc 2-silinder + Quick Shifter' },
      { id: 'ninja250', kelas: 'sport', nama: 'Kawasaki Ninja 250', harga: 69800000, kml: 28, bbm: 'pertamax', tangki: 14, muat: 2, kelebihan: 'Sport 250 cc legendaris' },
      { id: 'r25', kelas: 'sport', nama: 'Yamaha R25', harga: 76250000, kml: 28, bbm: 'pertamax', tangki: 14, muat: 2, kelebihan: 'Sport 250 cc' },
      { id: 'zx25r', kelas: 'sport', nama: 'Kawasaki Ninja ZX-25R', harga: 111100000, kml: 22, bbm: 'pertamax', tangki: 15, muat: 2, kelebihan: '250 cc empat silinder, suaranya khas' },
      { id: 'zx25rr', kelas: 'sport', nama: 'Kawasaki Ninja ZX-25RR KRT', harga: 133500000, kml: 22, bbm: 'pertamax', tangki: 15, muat: 2, kelebihan: 'Suspensi Showa BFRC-lite & Quick Shifter 4-silinder' },
      { id: 'vespa946', tahun: 2024, kelas: 'sport', nama: 'Vespa 946 Dragon Edition', harga: 267000000, kml: 35, bbm: 'pertamax', tangki: 8.5, muat: 2, kelebihan: 'Skutik kolektor edisi terbatas Italia, prestise sultan' },
      /* moge: harga Maret 2026 (VIVA) */
      { id: 'zx4rr', kelas: 'moge', nama: 'Kawasaki Ninja ZX-4RR', harga: 248000000, kml: 20, bbm: 'turbo', tangki: 15, muat: 2, kelebihan: '400 cc empat silinder' },
      { id: 'zx6r', kelas: 'moge', nama: 'Kawasaki Ninja ZX-6R KRT', harga: 365500000, kml: 17, bbm: 'turbo', tangki: 17, muat: 2, kelebihan: 'Supersport 636 cc' },
      { id: 'zx10r', kelas: 'moge', nama: 'Kawasaki Ninja ZX-10R KRT', harga: 572200000, kml: 14, bbm: 'turbo', tangki: 17, muat: 2, kelebihan: 'Superbike 1.000 cc' },
      { id: 'harleysport', kelas: 'moge', nama: 'Harley-Davidson Sportster S 1250', harga: 690000000, kml: 16, bbm: 'turbo', tangki: 11.8, muat: 2, kelebihan: 'Cruiser Revolution Max 1250T bertenaga & ikonik' },
      { id: 'r1m', kelas: 'moge', nama: 'Yamaha YZF-R1M Carbon', harga: 812000000, kml: 13, bbm: 'turbo', tangki: 17, muat: 2, kelebihan: 'Superbike Crossplane 1.000 cc full serat karbon + Ohlins' },
      { id: 'cbr1000', kelas: 'moge', nama: 'Honda CBR1000RR-R Fireblade', harga: 828965000, kml: 14, bbm: 'turbo', tangki: 16.1, muat: 2, kelebihan: 'Superbike Honda' },
      { id: 'h2', kelas: 'moge', nama: 'Kawasaki Ninja H2', harga: 890500000, kml: 12, bbm: 'turbo', tangki: 17, muat: 2, kelebihan: 'Mesin supercharger, level sultan' },
      { id: 's1000rr', kelas: 'moge', nama: 'BMW S 1000 RR M Package', harga: 1150000000, kml: 14, bbm: 'turbo', tangki: 16.5, muat: 2, kelebihan: 'Superbike Jerman 210 HP dengan winglet karbon' },
      { id: 'panigalev4', kelas: 'moge', nama: 'Ducati Panigale V4 S', harga: 1390000000, kml: 12, bbm: 'turbo', tangki: 17, muat: 2, kelebihan: 'Superbike V4 Italia paling eksotis, top speed 308 km/j!' },
      /* Motor generasi terbaru 2026–2028 (rilis bertahap sesuai bulan & tahun kalender game) */
      { id: 'stylo160_26', tahun: 2026, bulanRilis: 2, nama: 'Honda Stylo 160 ABS (2026)', harga: 31400000, kml: 45, bbm: 'pertamax', tangki: 5, muat: 6, kelebihan: 'Skutik retro modern 160 cc eSP+ bertenaga & stylish' },
      { id: 'aeroxalpha_26', tahun: 2026, bulanRilis: 3, nama: 'Yamaha Aerox Alpha Turbo (2026)', harga: 39550000, kml: 42, bbm: 'pertamax', tangki: 5.5, muat: 4, kelebihan: 'YECVT Turbo + layar TFT navigasi & rem cakram belakang' },
      { id: 'cuve', tahun: 2026, bulanRilis: 4, nama: 'Honda CUV e: RoadSync Duo (EV)', harga: 54450000, kml: 0, bbm: 'listrik', jarakPenuh: 81, kwh: 2.6, muat: 6, kelebihan: 'Motor listrik Honda 2 baterai MPP e: setara 110 cc, layar TFT 7 inci' },
      { id: 'vario160_27', tahun: 2027, bulanRilis: 2, nama: 'All New Honda Vario 160 RoadSync (2027)', harga: 32650000, kml: 48, bbm: 'pertamax', tangki: 5.8, muat: 6, kelebihan: 'Generasi 2027 · Panel TFT navigasi, dek rata & mesin 160 cc lebih irit' },
      { id: 'nmax_27', tahun: 2027, bulanRilis: 6, nama: 'Yamaha NMAX Turbo Hybrid (2027)', harga: 45500000, kml: 47, bbm: 'pertamax', tangki: 7.1, muat: 6, kelebihan: 'Generasi 2027 · YECVT + Power Assist Hybrid, akselerasi & irit maksimal' },
      { id: 'pcx160_28', tahun: 2028, bulanRilis: 3, nama: 'Honda PCX 160 e:HEV Gen-2 (2028)', harga: 44800000, kml: 52, bbm: 'pertamax', tangki: 8.1, muat: 6, kelebihan: 'Generasi 2028 · Hybrid e:HEV 52 km/L, tangki 8,1 L & cruise control' },
      /* P85 (Fase D): Sepeda Listrik & Motor Listrik (rilis 2020+) + Motor Harian Baru */
      { id: 'sepedalistrik_df7', tahun: 2020, kelas: 'listrik', nama: 'Uwinfly DF7 (Sepeda Listrik)', harga: 4200000, kml: 0, bbm: 'listrik', jarakPenuh: 40, kwh: 0.6, muat: 3, kelebihan: 'Sepeda listrik super hemat tanpa bensin, cocok keliling jarak dekat' },
      { id: 'sepedalistrik_selis', tahun: 2020, kelas: 'listrik', nama: 'Selis Butterfly (Sepeda Listrik)', harga: 4800000, kml: 0, bbm: 'listrik', jarakPenuh: 42, kwh: 0.6, muat: 3, kelebihan: 'Sepeda listrik lokal awet dengan keranjang depan praktis' },
      { id: 'sepedalistrik_groza', tahun: 2021, kelas: 'listrik', nama: 'Exotic Groza X6 (Sepeda Listrik)', harga: 5250000, kml: 0, bbm: 'listrik', jarakPenuh: 48, kwh: 0.7, muat: 4, kelebihan: 'Sepeda listrik modern 500W, rem pakem & baterai awet' },
      { id: 'viar_q1', tahun: 2020, kelas: 'listrik', nama: 'Viar New Q1 (Motor Listrik)', harga: 18950000, kml: 0, bbm: 'listrik', jarakPenuh: 60, kwh: 1.4, muat: 4, kelebihan: 'Motor listrik pionir Indonesia, bebas bensin & servis ringan' },
      { id: 'gesits_g1', tahun: 2020, kelas: 'listrik', nama: 'Gesits G1 (Motor Listrik)', harga: 27500000, kml: 0, bbm: 'listrik', jarakPenuh: 65, kwh: 1.6, muat: 5, kelebihan: 'Motor listrik karya anak bangsa bertenaga 5 kW & mundur elektrik' },
      { id: 'volta_401', tahun: 2021, kelas: 'listrik', nama: 'Volta 401 (Motor Listrik)', harga: 16950000, kml: 0, bbm: 'listrik', jarakPenuh: 65, kwh: 1.5, muat: 5, kelebihan: 'Motor listrik favorit driver ojol, sistem tukar baterai SGB' },
      { id: 'alva_one', tahun: 2022, kelas: 'listrik', nama: 'Alva One (Motor Listrik EV)', harga: 34990000, kml: 0, bbm: 'listrik', jarakPenuh: 75, kwh: 2.7, muat: 6, kelebihan: 'Maxi skutik listrik 90 km/jam dengan 3 mode berkendara' },
      { id: 'polytron_foxr', tahun: 2023, kelas: 'listrik', nama: 'Polytron Fox-R (Motor Listrik)', harga: 20500000, kml: 0, bbm: 'listrik', jarakPenuh: 130, kwh: 3.7, muat: 6, kelebihan: 'Motor listrik jarak tempuh 130 km sekali cas, favorit driver!' },
      { id: 'adv150', tahun: 2020, nama: 'Honda ADV 150 CBS', harga: 34700000, kml: 46, bbm: 'pertamax', tangki: 8.0, muat: 6, kelebihan: 'Skutik adventure 150 cc tangguh jalan rusak & banjir', kuat: true },
      { id: 'burgman125', tahun: 2024, nama: 'Suzuki Burgman Street 125EX', harga: 26200000, kml: 52, bbm: 'pertalite', tangki: 5.5, muat: 6, kelebihan: 'Maxi skutik dek rata super lega & mesin SEP-α senyap' },
      { id: 'beatstreet', tahun: 2020, bulanRilis: 1, nama: 'Honda BeAT Street CBS', harga: 19600000, kml: 60, bbm: 'pertalite', tangki: 4.2, muat: 4, kelebihan: 'BeAT bergaya street, irit dan ringan' },
      { id: 'vario150', tahun: 2020, bulanRilis: 1, nama: 'Honda Vario 150 eSP', harga: 25500000, kml: 50, bbm: 'pertamax', tangki: 5.5, muat: 6, kelebihan: 'Skutik 150 cc bertenaga dan bagasi besar' },
      { id: 'cb150verza', tahun: 2020, bulanRilis: 1, nama: 'Honda CB150 Verza', harga: 21500000, kml: 45, bbm: 'pertamax', tangki: 12, muat: 4, kelebihan: 'Bebek sport tangguh 150 cc untuk harian' },
      { id: 'sonic150', tahun: 2020, bulanRilis: 1, kelas: 'sport', nama: 'Honda Sonic 150R', harga: 22900000, kml: 43, bbm: 'pertamax', tangki: 4, muat: 2, kelebihan: 'Ayam jago lincah dan responsif' },
      { id: 'supragtr', tahun: 2020, bulanRilis: 1, kelas: 'sport', nama: 'Honda Supra GTR 150', harga: 25900000, kml: 43, bbm: 'pertamax', tangki: 4, muat: 2, kelebihan: 'Sport 150 cc bergaya agresif' },
      { id: 'mt15', tahun: 2020, bulanRilis: 1, kelas: 'sport', nama: 'Yamaha MT-15', harga: 36500000, kml: 40, bbm: 'pertamax', tangki: 10, muat: 2, kelebihan: 'Naked sport 155 cc VVA agresif dan lincah' },
      { id: 'jupiter', tahun: 2020, bulanRilis: 1, nama: 'Yamaha Jupiter Z1', harga: 19800000, kml: 52, bbm: 'pertalite', tangki: 4.2, muat: 4, kelebihan: 'Bebek irit dan kuat untuk kerja harian' },
      { id: 'vega', tahun: 2020, bulanRilis: 1, nama: 'Yamaha Vega Force', harga: 17800000, kml: 55, bbm: 'pertalite', tangki: 4, muat: 4, kelebihan: 'Bebek ringan dan paling hemat Yamaha' },
      { id: 'xride', tahun: 2020, bulanRilis: 1, nama: 'Yamaha X-Ride 125', harga: 19900000, kml: 50, bbm: 'pertalite', tangki: 4.2, muat: 4, kelebihan: 'Skutik bergaya adventure, tahan jalan rusak' },
      { id: 'freego', tahun: 2020, bulanRilis: 1, nama: 'Yamaha FreeGo 125', harga: 20300000, kml: 52, bbm: 'pertalite', tangki: 4.2, muat: 6, kelebihan: 'Skutik lincah dengan bagasi lega' },
      { id: 'miosoul', tahun: 2020, bulanRilis: 1, nama: 'Yamaha Mio Soul GT', harga: 18600000, kml: 52, bbm: 'pertalite', tangki: 3.7, muat: 4, kelebihan: 'Skutik ringan favorit pemula' },
      { id: 'dtracker', tahun: 2020, bulanRilis: 1, kelas: 'sport', nama: 'Kawasaki D-Tracker 150', harga: 34900000, kml: 38, bbm: 'pertamax', tangki: 7.6, muat: 2, kelebihan: 'Supermoto 150 cc tangguh di segala jalan' },
      { id: 'gsxs150', tahun: 2020, bulanRilis: 1, kelas: 'sport', nama: 'Suzuki GSX-S150', harga: 29600000, kml: 40, bbm: 'pertamax', tangki: 11, muat: 2, kelebihan: 'Naked sport 150 cc tampilan buas' },
      { id: 'smash', tahun: 2020, bulanRilis: 1, nama: 'Suzuki Smash FI', harga: 15500000, kml: 60, bbm: 'pertalite', tangki: 4, muat: 4, kelebihan: 'Bebek termurah dan sangat irit' },
      { id: 'ntorq', tahun: 2020, bulanRilis: 1, nama: 'TVS Ntorq 125', harga: 26700000, kml: 45, bbm: 'pertamax', tangki: 5, muat: 4, kelebihan: 'Skutik sporty fitur lengkap' },
      /* P550: Motor Baru Maksimal Keluaran 2020 Indonesia */
      { id: 'suzuki_nexcross', tahun: 2020, bulanRilis: 11, nama: 'Suzuki Nex II Crossover (2020)', harga: 19600000, kml: 52, bbm: 'pertalite', tangki: 3.6, muat: 4, kuat: true, kelebihan: 'Skutik kompak ban dual-purpose & stang telanjang, tangguh jalan rusak' },
      { id: 'vespa_s125', tahun: 2020, bulanRilis: 8, nama: 'Vespa S 125 i-get (2020)', harga: 39000000, kml: 42, bbm: 'pertamax', tangki: 7.0, muat: 4, kelebihan: 'Vespa sporty berlampu kotak ikonik, lincah untuk anak kota' },
      { id: 'kawasaki_klx230', tahun: 2020, bulanRilis: 1, kelas: 'sport', nama: 'Kawasaki KLX 230 (2020)', harga: 42500000, kml: 35, bbm: 'pertalite', tangki: 7.5, muat: 2, kuat: true, kelebihan: 'Trail 233 cc torsi badak, sanggup terobos banjir & jalan tanah' },
      { id: 'benelli_pe250', tahun: 2020, bulanRilis: 1, kelas: 'sport', nama: 'Benelli Patagonian Eagle 250 (2020)', harga: 43000000, kml: 30, bbm: 'pertamax', tangki: 14.0, muat: 2, kelebihan: 'Cruiser 250 cc 2-silinder suara moge harga terjangkau' },
      { id: 'royal_classic350', tahun: 2020, bulanRilis: 1, kelas: 'sport', nama: 'Royal Enfield Classic 350 (2020)', harga: 105000000, kml: 32, bbm: 'pertamax', tangki: 13.5, muat: 2, kelebihan: 'Motor klasik Inggris 350 cc penuh karakter & karisma tinggi' },
      { id: 'apache', tahun: 2020, bulanRilis: 1, kelas: 'sport', nama: 'TVS Apache RTR 160 4V', harga: 28000000, kml: 42, bbm: 'pertamax', tangki: 12, muat: 2, kelebihan: 'Naked sport 160 cc ringan dan lincah' },
      { id: 'imperiale', tahun: 2020, bulanRilis: 1, kelas: 'sport', nama: 'Benelli Imperiale 400', harga: 70000000, kml: 28, bbm: 'pertamax', tangki: 12, muat: 2, kelebihan: 'Motor klasik 400 cc bergaya retro Italia' },
      { id: 'unitedt1800', tahun: 2020, bulanRilis: 1, kelas: 'listrik', nama: 'United E-Motor T1800 (Listrik)', harga: 14500000, kml: 0, bbm: 'listrik', jarakPenuh: 70, kwh: 1.3, muat: 4, kelebihan: 'Motor listrik murah untuk kerja harian' },
      { id: 'polytron_foxs', tahun: 2022, bulanRilis: 6, kelas: 'listrik', nama: 'Polytron Fox-S (Motor Listrik)', harga: 18900000, kml: 0, bbm: 'listrik', jarakPenuh: 90, kwh: 2.2, muat: 5, kelebihan: 'Motor listrik hemat dengan baterai tahan lama' },
      { id: 'smoot_tempur', tahun: 2022, bulanRilis: 1, kelas: 'listrik', nama: 'Smoot Tempur (Motor Listrik)', harga: 31000000, kml: 0, bbm: 'listrik', jarakPenuh: 78, kwh: 2.0, muat: 5, kelebihan: 'Motor listrik tangguh dengan desain klasik' },
      { id: 'yadea_g5', tahun: 2023, bulanRilis: 1, kelas: 'listrik', nama: 'Yadea G5 (Motor Listrik)', harga: 29900000, kml: 0, bbm: 'listrik', jarakPenuh: 80, kwh: 2.4, muat: 5, kelebihan: 'Skutik listrik modern, cocok untuk ojol' },
      /* P339: Tambahan Katalog Motor Rilis 2018–2020 (28 Model: Harian, Sport, Moge & Listrik) */
      { id: 'mio_s18', tahun: 2018, bulanRilis: 1, nama: 'Yamaha Mio S Smart Key (2018)', harga: 16900000, kml: 52, bbm: 'pertalite', tangki: 4.2, muat: 4, kelebihan: 'Skutik ramping lampu LED & answer back system (2018)' },
      { id: 'nex2cross', tahun: 2019, bulanRilis: 1, nama: 'Suzuki Nex II Cross (2019)', harga: 17600000, kml: 54, bbm: 'pertalite', tangki: 3.6, muat: 4, kelebihan: 'Skutik ban semi-dual purpose tahan jalan berlubang', kuat: true },
      { id: 'lexi125', tahun: 2018, bulanRilis: 1, nama: 'Yamaha Lexi 125 VVA S (2018)', harga: 21800000, kml: 47, bbm: 'pertalite', tangki: 4.2, muat: 6, kelebihan: 'Skutik VVA dek rata lega, favorit galon & ojol' },
      { id: 'pcx150', tahun: 2018, bulanRilis: 1, nama: 'Honda PCX 150 ABS (2018)', harga: 31200000, kml: 45, bbm: 'pertamax', tangki: 8.0, muat: 6, kelebihan: 'Maxi skutik lokal generasi 2018, tangki 8 L & jok nyaman' },
      { id: 'vespalx125', tahun: 2019, bulanRilis: 1, nama: 'Vespa LX 125 i-get Facelift (2019)', harga: 35800000, kml: 42, bbm: 'pertamax', tangki: 7.0, muat: 4, kelebihan: 'Vespa klasik entry-level lampu bulat LED khas Italia' },
      { id: 'lambrettav200', tahun: 2019, bulanRilis: 1, nama: 'Lambretta V200 Special (2019)', harga: 52500000, kml: 38, bbm: 'pertamax', tangki: 6.5, muat: 4, kelebihan: 'Skuter retro ikonik Italia dengan sasis baja & garis tajam' },
      { id: 'monkey125', tahun: 2019, bulanRilis: 1, nama: 'Honda Monkey 125 CBU (2019)', harga: 65000000, kml: 65, bbm: 'pertamax', tangki: 5.6, muat: 2, kelebihan: 'Motor hobi kolektor mini ikonik dengan suspensi USD emas' },
      { id: 'supercub125', tahun: 2019, bulanRilis: 1, nama: 'Honda Super Cub C125 (2019)', harga: 68000000, kml: 65, bbm: 'pertamax', tangki: 3.7, muat: 4, kelebihan: 'Bebek klasik legendaris CBU berkeyless & lampu full LED' },
      { id: 'niu_nqi', tahun: 2020, bulanRilis: 1, kelas: 'listrik', nama: 'NIU NQi Sport (Listrik 2020)', harga: 31500000, kml: 0, bbm: 'listrik', jarakPenuh: 65, kwh: 1.56, muat: 4, kelebihan: 'Skutik listrik pintar berbasis aplikasi & baterai Panasonic lepas-pasang' },
      { id: 'w175tr', tahun: 2019, bulanRilis: 1, kelas: 'sport', nama: 'Kawasaki W175 TR Scrambler (2019)', harga: 32300000, kml: 38, bbm: 'pertalite', tangki: 7.5, muat: 2, kelebihan: 'Motor scrambler knalpot tinggi tangguh jalan pedalaman', kuat: true },
      { id: 'w175cafe', tahun: 2019, bulanRilis: 1, kelas: 'sport', nama: 'Kawasaki W175 Cafe Racer (2019)', harga: 33800000, kml: 37, bbm: 'pertalite', tangki: 13.5, muat: 2, kelebihan: 'Motor retro cafe racer bawaan pabrik bervisor & jok tucks' },
      { id: 'xsr155', tahun: 2019, bulanRilis: 1, kelas: 'sport', nama: 'Yamaha XSR 155 Sport Heritage (2019)', harga: 36500000, kml: 42, bbm: 'pertamax', tangki: 10.4, muat: 2, kelebihan: 'Neo-retro mesin 155 cc VVA + Assist & Slipper Clutch' },
      { id: 'gsx250_katana', tahun: 2020, bulanRilis: 1, kelas: 'sport', nama: 'Suzuki Gixxer SF 250 (2020)', harga: 49800000, kml: 36, bbm: 'pertamax', tangki: 12.0, muat: 2, kelebihan: 'Sport fairing 250 cc pendingin oli SOCS ringan untuk turing' },
      { id: 'versysx250', tahun: 2018, bulanRilis: 1, kelas: 'sport', nama: 'Kawasaki Versys-X 250 Tourer (2018)', harga: 72700000, kml: 26, bbm: 'pertamax', tangki: 17.0, muat: 4, kelebihan: 'Motor adventure 250 cc 2-silinder lengkap dengan side pannier', kuat: true },
      { id: 'crf250rally', tahun: 2019, bulanRilis: 1, kelas: 'sport', nama: 'Honda CRF250 Rally (2019)', harga: 83600000, kml: 30, bbm: 'pertamax', tangki: 10.1, muat: 2, kelebihan: 'Motor reli Dakar legal jalan raya, libas lumpur & banjir', kuat: true },
      { id: 'bmw_g310r', tahun: 2019, bulanRilis: 1, kelas: 'sport', nama: 'BMW G 310 R Roadster (2019)', harga: 118000000, kml: 29, bbm: 'pertamax', tangki: 11.0, muat: 2, kelebihan: 'Naked bike BMW 313 cc suspensi USD emas bergengsi tinggi' },
      { id: 'rebel500', tahun: 2019, bulanRilis: 1, kelas: 'moge', nama: 'Honda CMX500 Rebel Cruiser (2019)', harga: 158000000, kml: 26, bbm: 'pertamax', tangki: 11.2, muat: 2, kelebihan: 'Bobber cruiser 500 cc 2-silinder rendah & nyaman dikendarai' },
      { id: 'cbr500r', tahun: 2019, bulanRilis: 1, kelas: 'moge', nama: 'Honda CBR500R (2019)', harga: 161000000, kml: 27, bbm: 'pertamax', tangki: 17.1, muat: 2, kelebihan: 'Sport 500 cc ramah harian dengan tampilan agresif' },
      { id: 'ninja650_20', tahun: 2020, bulanRilis: 1, kelas: 'moge', nama: 'Kawasaki Ninja 650 ABS (2020)', harga: 169000000, kml: 22, bbm: 'pertamax', tangki: 15.0, muat: 2, kelebihan: 'Sport turing 650 cc panel TFT & nyaman dipakai jarak jauh' },
      { id: 'cbr650r', tahun: 2019, bulanRilis: 1, kelas: 'moge', nama: 'Honda CBR650R 4-Silinder (2019)', harga: 285000000, kml: 19, bbm: 'turbo', tangki: 15.4, muat: 2, kelebihan: 'Moge 650 cc 4-silinder bersuara merdu & ramah dikendarai' },
      { id: 'mt09_19', tahun: 2019, bulanRilis: 1, kelas: 'moge', nama: 'Yamaha MT-09 CP3 (2019)', harga: 290000000, kml: 18, bbm: 'turbo', tangki: 14.0, muat: 2, kelebihan: 'Hyper-naked 847 cc 3-silinder bertorsi buas' },
      { id: 'z900rs', tahun: 2018, bulanRilis: 1, kelas: 'moge', nama: 'Kawasaki Z900RS Retro (2018)', harga: 299000000, kml: 17, bbm: 'turbo', tangki: 17.0, muat: 2, kelebihan: 'Moge retro 948 cc 4-silinder penghormatan Z1 legendaris' },
      { id: 'tmaxdx', tahun: 2019, bulanRilis: 1, kelas: 'moge', nama: 'Yamaha TMAX DX 530 (2019)', harga: 319000000, kml: 21, bbm: 'turbo', tangki: 15.0, muat: 8, kelebihan: 'Skutik moge 2-silinder dengan cruise control & windshield elektrik' },
      { id: 'scrambler800', tahun: 2019, bulanRilis: 1, kelas: 'moge', nama: 'Ducati Scrambler Icon 800 (2019)', harga: 379000000, kml: 18, bbm: 'turbo', tangki: 13.5, muat: 2, kelebihan: 'Ducati L-Twin 803 cc berkarakter retro modern Italia' },
      { id: 'monster821', tahun: 2019, bulanRilis: 1, kelas: 'moge', nama: 'Ducati Monster 821 (2019)', harga: 440000000, kml: 17, bbm: 'turbo', tangki: 16.5, muat: 2, kelebihan: 'Naked monster Italia ber-teralis merah & layar TFT warna' },
      { id: 'africatwin20', tahun: 2020, bulanRilis: 1, kelas: 'moge', nama: 'Honda CRF1100L Africa Twin DCT (2020)', harga: 599000000, kml: 18, bbm: 'turbo', tangki: 24.8, muat: 4, kelebihan: 'Moge adventure 1.084 cc matic DCT tangguh lintas pulau', kuat: true },
      { id: 'r1250gs', tahun: 2019, bulanRilis: 1, kelas: 'moge', nama: 'BMW R 1250 GS Adventure (2019)', harga: 780000000, kml: 16, bbm: 'turbo', tangki: 30.0, muat: 4, kelebihan: 'Raja motor adventure Boxer ShiftCam tangki 30 L, kebal banjir', kuat: true },
      { id: 'goldwing19', tahun: 2019, bulanRilis: 1, kelas: 'moge', nama: 'Honda Gold Wing 1800 Tour DCT (2019)', harga: 1070000000, kml: 15, bbm: 'turbo', tangki: 21.1, muat: 6, kelebihan: 'Moge turing sultan 6-silinder 1.833 cc lengkap dengan airbag & audio!' },
      /* P613 (Tahap 7): Motor Regional Dunia (Malaysia, Thailand, India, Eropa, Taiwan, Vietnam, Tiongkok) */
      { id: 'modenas_kriss', tahun: 2020, bulanRilis: 1, asal: 'my', pasar: ['my', 'bn'], nama: 'Modenas Kriss 110 Disc (Malaysia)', harga: 14500000, kml: 58, bbm: 'pertalite', tangki: 4.2, muat: 4, kelebihan: 'Kapcai nasional Malaysia paling irit & awet untuk harian' },
      { id: 'modenas_pulsar', tahun: 2020, bulanRilis: 1, kelas: 'sport', asal: 'my', pasar: ['my'], nama: 'Modenas Pulsar RS200 (Malaysia)', harga: 38500000, kml: 35, bbm: 'pertamax', tangki: 13, muat: 2, kelebihan: 'Sport fairing 200 cc rakitan Malaysia bertenaga & stabil di lebuhraya' },
      { id: 'aveta_vzr', tahun: 2022, bulanRilis: 4, kelas: 'sport', asal: 'my', pasar: ['my'], nama: 'Aveta VZR250 Sport (Malaysia)', harga: 46000000, kml: 30, bbm: 'pertamax', tangki: 14, muat: 2, kelebihan: 'Sport 250 cc merek Malaysia dengan desain tajam & suspensi USD' },
      { id: 'wmoto_xtreme', tahun: 2021, bulanRilis: 3, asal: 'my', pasar: ['my', 'th', 'ph'], nama: 'WMoto Xtreme 150i Adventure (Malaysia)', harga: 33500000, kml: 42, bbm: 'pertamax', tangki: 11, muat: 6, kelebihan: 'Skutik adventure Malaysia tangki jumbo 11 L, nyaman lintas negeri', kuat: true },
      { id: 'gpx_demon150', tahun: 2020, bulanRilis: 1, kelas: 'sport', asal: 'th', pasar: ['th', 'my', 'kh', 'la', 'vn'], nama: 'GPX Demon 150GR FI (Thailand)', harga: 29500000, kml: 40, bbm: 'pertamax', tangki: 8, muat: 2, kelebihan: 'Mini sport fairing ikonik pabrikan Thailand bergaya superbike Italia' },
      { id: 'gpx_drone150', tahun: 2021, bulanRilis: 2, asal: 'th', pasar: ['th', 'my', 'kh'], nama: 'GPX Drone 150 Maxi (Thailand)', harga: 31500000, kml: 43, bbm: 'pertamax', tangki: 7.5, muat: 6, kelebihan: 'Maxi skutik kolaborasi GPX Thailand × SYM, dek lega & lampu tajam' },
      { id: 'honda_wave125i', tahun: 2020, bulanRilis: 1, asal: 'th', pasar: ['th', 'la', 'kh', 'my', 'vn', 'mm'], nama: 'Honda Wave 125i Thailand Spec', harga: 23800000, kml: 64, bbm: 'pertalite', tangki: 5.4, muat: 6, kelebihan: 'Bebek legendaris Thailand paling irit 64 km/L dengan bagasi helm-in' },
      { id: 'honda_ct125', tahun: 2020, bulanRilis: 6, asal: 'th', pasar: ['th', 'jp', 'my', 'id', 'us'], nama: 'Honda CT125 Hunter Cub (Thailand)', harga: 78000000, kml: 60, bbm: 'pertamax', tangki: 5.3, muat: 6, kelebihan: 'Trail cub ikonik produksi Thailand dengan rak belakang besar & knalpot tinggi', kuat: true },
      { id: 'hero_splendor', tahun: 2020, bulanRilis: 1, asal: 'in', pasar: ['in', 'np', 'bd', 'lk'], nama: 'Hero Splendor Plus i3S (India)', harga: 14800000, kml: 68, bbm: 'pertalite', tangki: 9.8, muat: 4, kelebihan: 'Motor terlaris di dunia dari India, super irit 68 km/L & bandel' },
      { id: 'tvs_apache200', tahun: 2020, bulanRilis: 1, kelas: 'sport', asal: 'in', pasar: ['in', 'np', 'bd', 'lk', 'id', 'ph'], nama: 'TVS Apache RTR 200 4V (India)', harga: 27500000, kml: 38, bbm: 'pertamax', tangki: 12, muat: 2, kelebihan: 'Naked sport India 200 cc lengkap riding mode & slipper clutch' },
      { id: 'bajaj_pulsar200', tahun: 2020, bulanRilis: 1, kelas: 'sport', asal: 'in', pasar: ['in', 'np', 'bd', 'lk', 'tr', 'ph'], nama: 'Bajaj Pulsar NS200 (India)', harga: 28500000, kml: 36, bbm: 'pertamax', tangki: 12, muat: 2, kelebihan: 'Streetfighter 200 cc triple-spark India bertenaga & tahan banting' },
      { id: 're_classic350', tahun: 2021, bulanRilis: 9, kelas: 'moge', asal: 'in', pasar: ['in', 'eu', 'gb', 'us', 'th', 'id', 'my', 'jp', 'me'], nama: 'Royal Enfield Classic 350 (India)', harga: 98000000, kml: 34, bbm: 'pertamax', tangki: 13, muat: 4, kelebihan: 'Cruiser retro klasik mesin J-series berkarakter khas Inggris-India' },
      { id: 'piaggio_liberty', tahun: 2020, bulanRilis: 1, asal: 'it', pasar: ['eu', 'gb', 'vn'], nama: 'Piaggio Liberty 125 ABS (Italia)', harga: 48000000, kml: 44, bbm: 'pertamax', tangki: 6, muat: 4, kelebihan: 'Skutik roda besar favorit jalanan batu kota Eropa, stabil & elegan' },
      { id: 'bmw_g310r_de', tahun: 2020, bulanRilis: 1, kelas: 'sport', asal: 'de', pasar: ['eu', 'gb', 'in', 'us', 'jp', 'th', 'my'], nama: 'BMW G 310 R Roadster (Jerman)', harga: 118000000, kml: 30, bbm: 'pertamax', tangki: 11, muat: 2, kelebihan: 'Roadster 313 cc BMW Motorrad yang lincah untuk kota Eropa' },
      { id: 'ktm_duke390', tahun: 2020, bulanRilis: 1, kelas: 'sport', asal: 'at', pasar: ['eu', 'gb', 'in', 'us', 'asean', 'jp'], nama: 'KTM 390 Duke (Austria)', harga: 108000000, kml: 28, bbm: 'pertamax', tangki: 13.4, muat: 2, kelebihan: 'Corner Rocket Austria 373 cc bobot ringan dengan layar TFT & quickshifter' },
      { id: 'triumph_trident', tahun: 2021, bulanRilis: 3, kelas: 'moge', asal: 'gb', pasar: ['eu', 'gb', 'us', 'th', 'jp', 'my'], nama: 'Triumph Trident 660 (Inggris)', harga: 215000000, kml: 22, bbm: 'turbo', tangki: 14, muat: 2, kelebihan: 'Roadster 3-silinder Inggris 660 cc halus, bertorsi & prestisius' },
      { id: 'sym_jetx150', tahun: 2021, bulanRilis: 5, asal: 'tw', pasar: ['tw', 'my', 'th', 'eu', 'vn'], nama: 'SYM Jet X 150 (Taiwan)', harga: 34500000, kml: 42, bbm: 'pertamax', tangki: 7.5, muat: 6, kelebihan: 'Skutik sport Taiwan keyless dengan lampu LED agresif & rem cakram ganda' },
      { id: 'kymco_ak550', tahun: 2020, bulanRilis: 1, kelas: 'moge', asal: 'tw', pasar: ['tw', 'eu', 'jp', 'kr'], nama: 'Kymco AK 550 Premium (Taiwan)', harga: 185000000, kml: 22, bbm: 'turbo', tangki: 14.5, muat: 8, kelebihan: 'Super touring scooter 550 cc 2-silinder rem Brembo favorit Eropa & Taiwan' },
      { id: 'cfmoto_450sr', tahun: 2022, bulanRilis: 6, kelas: 'sport', asal: 'cn', pasar: ['cn', 'eu', 'th', 'my', 'ph', 'id'], nama: 'CFMoto 450SR Sport (Tiongkok)', harga: 105000000, kml: 25, bbm: 'pertamax', tangki: 14, muat: 2, kelebihan: 'Sport 450 cc 2-silinder 270° lengkap winglet & kaliper Brembo' },
      { id: 'vinfast_klara', tahun: 2020, bulanRilis: 1, kelas: 'listrik', asal: 'vn', pasar: ['vn'], nama: 'VinFast Klara S EV (Vietnam)', harga: 26000000, kml: 0, bbm: 'listrik', jarakPenuh: 120, kwh: 3.5, muat: 6, kelebihan: 'Skutik listrik lokal Vietnam tahan banjir IP67, jarak tempuh 120 km/cas', kuat: true }
    ],
    /* motor bekas (16 model populer Indonesia): harga pasar bekas nyata sesuai tahun & kondisi */
    motorBekas: [
      { id: 'beat-bekas', nama: 'Honda BeAT CBS (bekas)', min: 65e5, maks: 135e5, kml: 56, bbm: 'pertalite', tangki: 4.2, muat: 4, kelebihan: 'Paling irit & sparepart melimpah', tahun: [2016, 2024] },
      { id: 'supra-bekas', nama: 'Honda Supra X 125 (bekas)', min: 6e6, maks: 125e5, kml: 52, bbm: 'pertalite', tangki: 4, muat: 4, kelebihan: 'Bandul kuat untuk jalan rusak', kuat: true, tahun: [2013, 2023] },
      { id: 'revo-bekas', nama: 'Honda Revo Fit (bekas)', min: 55e5, maks: 11e6, kml: 58, bbm: 'pertalite', tangki: 4, muat: 4, kelebihan: 'Bebek paling hemat untuk pemula', tahun: [2015, 2023] },
      { id: 'mio-bekas', nama: 'Yamaha Mio M3 125 (bekas)', min: 6e6, maks: 115e5, kml: 48, bbm: 'pertalite', tangki: 4.2, muat: 4, kelebihan: 'Ringan & lincah di gang sempit', tahun: [2016, 2023] },
      { id: 'scoopy-bekas', nama: 'Honda Scoopy Prestige (bekas)', min: 11e6, maks: 185e5, kml: 56, bbm: 'pertalite', tangki: 4.2, muat: 6, kelebihan: 'Retro stylish & irit BBM', tahun: [2018, 2024] },
      { id: 'vario-bekas', nama: 'Honda Vario 125 (bekas)', min: 115e5, maks: 195e5, kml: 49, bbm: 'pertalite', tangki: 5.5, muat: 6, kelebihan: 'Bagasi luas, favorit driver ojol', tahun: [2017, 2024] },
      { id: 'vario160-bekas', nama: 'Honda Vario 160 ABS (bekas)', min: 18e6, maks: 245e5, kml: 45, bbm: 'pertamax', tangki: 5.5, muat: 6, kelebihan: 'Tenaga 160 cc responsif & dek rata', tahun: [2022, 2025] },
      { id: 'aerox-bekas', nama: 'Yamaha Aerox 155 (bekas)', min: 16e6, maks: 235e5, kml: 42, bbm: 'pertamax', tangki: 5.5, muat: 4, kelebihan: 'Skutik sporty bertenaga & keren', tahun: [2018, 2024] },
      { id: 'nmax-bekas', nama: 'Yamaha NMAX 155 (bekas)', min: 18e6, maks: 27e6, kml: 40, bbm: 'pertamax', tangki: 7.1, muat: 6, kelebihan: 'Nyaman jarak jauh, jok empuk', tahun: [2018, 2024] },
      { id: 'pcx160-bekas', nama: 'Honda PCX 160 (bekas)', min: 21e6, maks: 285e5, kml: 44, bbm: 'pertamax', tangki: 8.1, muat: 6, kelebihan: 'Maxi elegan tangki besar 8,1 L', tahun: [2021, 2025] },
      { id: 'satriafu-bekas', nama: 'Suzuki Satria F150 FI (bekas)', min: 11e6, maks: 19e6, kml: 39, bbm: 'pertamax', tangki: 4.9, muat: 2, kelebihan: 'Ayam jago DOHC kencang & lincah', tahun: [2016, 2023] },
      { id: 'klx150-bekas', nama: 'Kawasaki KLX 150 (bekas)', min: 17e6, maks: 26e6, kml: 36, bbm: 'pertalite', tangki: 6.9, muat: 2, kelebihan: 'Trail tangguh libas banjir & lubang', kuat: true, tahun: [2017, 2024] },
      { id: 'cbr150-bekas', nama: 'Honda CBR150R (bekas)', min: 17e6, maks: 28e6, kml: 39, bbm: 'pertamax', tangki: 12, muat: 2, kelebihan: 'Sport fairing 150 cc harian', tahun: [2018, 2024] },
      { id: 'vespa-bekas', nama: 'Vespa Primavera 150 (bekas)', min: 32e6, maks: 45e6, kml: 39, bbm: 'pertamax', tangki: 7, muat: 4, kelebihan: 'Retro premium Italia harga stabil', tahun: [2019, 2024] },
      { id: 'cbr250-bekas', nama: 'Honda CBR250RR (bekas)', min: 38e6, maks: 56e6, kml: 28, bbm: 'pertamax', tangki: 14.5, muat: 2, kelebihan: 'Sport 250 cc 2-silinder bergengsi', tahun: [2018, 2024] },
      { id: 'f1zr', nama: 'Yamaha F1ZR 110 2-tak (bekas)', min: 5e6, maks: 11e6, kml: 28, bbm: 'pertalite', tangki: 3.8, muat: 4, olisamping: true, kelebihan: 'Bebek 2-tak galak & ringan, boros dan berasap', tahun: [1998, 2008] },
      { id: 'satria120', nama: 'Suzuki Satria 120 R 2-tak (bekas)', min: 7e6, maks: 14e6, kml: 26, bbm: 'pertalite', tangki: 4.5, muat: 2, olisamping: true, kelebihan: 'Satria 2-tak nafas panjang, boros dan berasap', tahun: [2000, 2010] },
      { id: 'rxking135', nama: 'Yamaha RX-King 135 2-tak (bekas)', min: 12e6, maks: 25e6, kml: 25, bbm: 'pertalite', tangki: 10, muat: 4, olisamping: true, kelebihan: 'Legenda 2-tak, tarikan buas tapi minum bensin dan oli', tahun: [1995, 2008] },
      { id: 'rxking', nama: 'Yamaha RX-King Kolektor', min: 18e6, maks: 75e6, kml: 27, bbm: 'pertamax', tangki: 10, muat: 4, olisamping: true, kelebihan: 'Legenda 2-tak, harga kolektor naik', tahun: [1995, 2008] },
      { id: 'r6', nama: 'Yamaha YZF-R6 (bekas)', min: 180e6, maks: 300e6, kml: 16, bbm: 'turbo', tangki: 17, muat: 2, kelebihan: 'Supersport langka (stop produksi)', tahun: [2017, 2020], jarang: 0.28 },
      /* P550: Katalog Motor Bekas Indonesia Populer 2000–2019 */
      { id: 'kharisma', nama: 'Honda Karisma 125D (bekas)', min: 35e5, maks: 7e6, kml: 55, bbm: 'pertalite', tangki: 3.7, muat: 4, kelebihan: 'Bebek 125 cc generasi pertama, super awet & irit', tahun: [2002, 2006] },
      { id: 'shogun125', nama: 'Suzuki Shogun 125 R / SP (bekas)', min: 4e6, maks: 85e5, kml: 50, bbm: 'pertalite', tangki: 4.3, muat: 4, kelebihan: 'Bebek legendaris tarikan enteng & mesin bandel', tahun: [2004, 2010] },
      { id: 'mio_sporty', nama: 'Yamaha Mio Sporty / Smile (bekas)', min: 45e5, maks: 9e6, kml: 42, bbm: 'pertalite', tangki: 3.7, muat: 4, kelebihan: 'Skutik pionir terlaris 2000-an, lincah & part murah', tahun: [2004, 2012] },
      { id: 'vario110', nama: 'Honda Vario 110 Karbu / Techno (bekas)', min: 55e5, maks: 105e5, kml: 46, bbm: 'pertalite', tangki: 3.6, muat: 6, kelebihan: 'Skutik dek rata berpendingin cairan, nyaman harian', tahun: [2006, 2013] },
      { id: 'beat_karbu', nama: 'Honda BeAT Karbu (bekas)', min: 55e5, maks: 10e6, kml: 48, bbm: 'pertalite', tangki: 3.5, muat: 4, kelebihan: 'Ringan, gesit di gang sempit & mudah dirawat', tahun: [2008, 2012] },
      { id: 'spin125', nama: 'Suzuki Spin 125 SR (bekas)', min: 38e5, maks: 68e5, kml: 44, bbm: 'pertalite', tangki: 3.7, muat: 4, kelebihan: 'Skutik 125 cc murah meriah bertenaga', tahun: [2007, 2011] },
      { id: 'spacy110', nama: 'Honda Spacy Helm-In FI (bekas)', min: 55e5, maks: 95e5, kml: 50, bbm: 'pertalite', tangki: 5.0, muat: 6, kelebihan: 'Bagasi raksasa muat helm & tangki 5 L irit', tahun: [2011, 2018] },
      { id: 'xeon125', nama: 'Yamaha Xeon RC 125 (bekas)', min: 55e5, maks: 95e5, kml: 48, bbm: 'pertalite', tangki: 3.8, muat: 4, kelebihan: 'Skutik 125 cc kencang & lincah untuk ojol', tahun: [2013, 2016] },
      { id: 'thunder125', nama: 'Suzuki Thunder 125 (bekas)', min: 45e5, maks: 85e5, kml: 44, bbm: 'pertalite', tangki: 15.0, muat: 4, kelebihan: 'Tangki raksasa 15 L jarang mampir SPBU', tahun: [2004, 2011] },
      { id: 'megapro', nama: 'Honda MegaPro Primus / Mono (bekas)', min: 65e5, maks: 125e5, kml: 42, bbm: 'pertalite', tangki: 12.0, muat: 4, kelebihan: 'Motor batangan tangguh untuk kerja jarak jauh', tahun: [2006, 2014] },
      { id: 'tiger200', nama: 'Honda Tiger Revo 2000 (bekas)', min: 9e6, maks: 18e6, kml: 36, bbm: 'pertamax', tangki: 13.2, muat: 4, kelebihan: 'Cruiser turing legendaris Indonesia, tangki besar', tahun: [2006, 2013] },
      { id: 'vixion_old', nama: 'Yamaha V-Ixion Old / NVL (bekas)', min: 8e6, maks: 15e6, kml: 42, bbm: 'pertamax', tangki: 12.0, muat: 2, kelebihan: 'Sport injeksi Deltabox terlaris, responsif & irit', tahun: [2007, 2015] },
      { id: 'byson150', nama: 'Yamaha Byson 150 (bekas)', min: 7e6, maks: 12e6, kml: 40, bbm: 'pertalite', tangki: 12.0, muat: 2, kelebihan: 'Naked sport kekar ban lebar nyaman dikendarai', tahun: [2010, 2015] },
      { id: 'scorpio225', nama: 'Yamaha Scorpio Z 225 (bekas)', min: 11e6, maks: 21e6, kml: 33, bbm: 'pertamax', tangki: 13.5, muat: 2, kelebihan: 'Sport 225 cc torsi gahar favorit kolektor', tahun: [2005, 2014] },
      { id: 'ninja150rr', nama: 'Kawasaki Ninja 150 RR 2-Tak (bekas)', min: 22e6, maks: 48e6, kml: 24, bbm: 'pertamax', tangki: 10.8, muat: 2, olisamping: true, kelebihan: 'Legenda 2-tak Super KIPS kencang, harga kolektor tinggi', tahun: [2006, 2015] }
    ],
    /* mobil bekas (14 model populer Indonesia): harga pasar bekas nyata sesuai tahun & kondisi */
    mobilBekas: [
      { id: 'ayla', kelas: 'keluarga', bentuk: 'hatch', nama: 'Daihatsu Ayla 1.2 (bekas)', min: 82e6, maks: 128e6, kml: 16, bbm: 'pertalite', tangki: 36, kursi: 5, muat: 50, kelebihan: 'City car ekonomis untuk GoCar pemula', tahun: [2017, 2024] },
      { id: 'agya', kelas: 'keluarga', bentuk: 'hatch', nama: 'Toyota Agya G (bekas)', min: 88e6, maks: 138e6, kml: 16, bbm: 'pertalite', tangki: 33, kursi: 5, muat: 50, kelebihan: 'Irit, lincah, pajak & perawatan murah', tahun: [2017, 2024] },
      { id: 'sigra', kelas: 'keluarga', bentuk: 'mpv', nama: 'Daihatsu Sigra R (bekas)', min: 95e6, maks: 138e6, kml: 15, bbm: 'pertalite', tangki: 36, kursi: 7, muat: 80, kelebihan: 'MPV 7-seater bekas paling terjangkau', tahun: [2018, 2024] },
      { id: 'calya', kelas: 'keluarga', bentuk: 'mpv', nama: 'Toyota Calya G (bekas)', min: 102e6, maks: 148e6, kml: 14, bbm: 'pertalite', tangki: 36, kursi: 7, muat: 80, kelebihan: 'Favorit GoCar & Travel pemula (6 pnp)', tahun: [2018, 2024] },
      { id: 'granmax', kelas: 'pikap', bentuk: 'pikap', nama: 'Daihatsu Gran Max PU (bekas)', min: 85e6, maks: 135e6, kml: 11, bbm: 'pertalite', tangki: 43, kursi: 2, muat: 400, kelebihan: 'Pikap angkutan barang tahan banting', tahun: [2017, 2024] },
      { id: 'brio', kelas: 'keluarga', bentuk: 'hatch', nama: 'Honda Brio Satya E (bekas)', min: 118e6, maks: 168e6, kml: 16, bbm: 'pertalite', tangki: 35, kursi: 5, muat: 55, kelebihan: 'Harga jual kembali kuat & sangat irit', tahun: [2018, 2024] },
      { id: 'xenia', kelas: 'keluarga', bentuk: 'mpv', nama: 'Daihatsu Xenia R (bekas)', min: 115e6, maks: 185e6, kml: 13, bbm: 'pertalite', tangki: 43, kursi: 7, muat: 100, kelebihan: 'MPV keluarga luas & awet', tahun: [2017, 2024] },
      { id: 'avanza', kelas: 'keluarga', bentuk: 'mpv', nama: 'Toyota Avanza G (bekas)', min: 128e6, maks: 205e6, kml: 13, bbm: 'pertalite', tangki: 43, kursi: 7, muat: 100, kelebihan: 'MPV sejuta umat, andalan travel & GoCar', tahun: [2017, 2024] },
      { id: 'ertiga', kelas: 'keluarga', bentuk: 'mpv', nama: 'Suzuki Ertiga GX (bekas)', min: 135e6, maks: 215e6, kml: 15, bbm: 'pertamax', tangki: 45, kursi: 7, muat: 100, kelebihan: 'Suspensi empuk, penumpang betah', tahun: [2018, 2024] },
      { id: 'l300', kelas: 'pikap', bentuk: 'pikap', nama: 'Mitsubishi L300 Diesel (bekas)', min: 135e6, maks: 195e6, kml: 10, bbm: 'solar', tangki: 47, kursi: 2, muat: 600, kelebihan: 'Pikap diesel muatan terbesar', tahun: [2016, 2024] },
      { id: 'xpander', kelas: 'keluarga', bentuk: 'mpv', nama: 'Mitsubishi Xpander Ultimate (bekas)', min: 185e6, maks: 265e6, kml: 13, bbm: 'pertamax', tangki: 45, kursi: 7, muat: 105, kelebihan: 'Kabin senyap & kelas Comfort', tahun: [2018, 2024] },
      { id: 'innova', kelas: 'keluarga', bentuk: 'mpv', nama: 'Innova Reborn 2.4 Diesel (bekas)', min: 275e6, maks: 365e6, kml: 13, bbm: 'solar', tangki: 55, kursi: 8, muat: 125, kelebihan: 'Raja travel 7 pnp + diesel irit', tahun: [2017, 2024] },
      { id: 'fortuner', kelas: 'mewah', bentuk: 'suv', nama: 'Toyota Fortuner VRZ (bekas)', min: 365e6, maks: 495e6, kml: 11, bbm: 'solar', tangki: 80, kursi: 7, muat: 110, kelebihan: 'SUV gagah tarif Luxe & tangki 80 L', tahun: [2018, 2024] },
      { id: 'alphard', kelas: 'sultan', bentuk: 'van', nama: 'Toyota Alphard G (bekas)', min: 680e6, maks: 980e6, kml: 9, bbm: 'pertamax', tangki: 75, kursi: 7, muat: 120, kelebihan: 'MPV VIP Sultan harga lebih hemat', tahun: [2018, 2023] },
      { id: 'jazzrs', kelas: 'keluarga', bentuk: 'hatch', nama: 'Honda Jazz RS CVT (bekas)', min: 175e6, maks: 270e6, kml: 15, bbm: 'pertamax', tangki: 42, kursi: 5, muat: 55, kelebihan: 'Hatchback sporty favorit anak muda (6 pnp)', tahun: [2015, 2020] },
      { id: 'brirs', kelas: 'keluarga', bentuk: 'hatch', nama: 'Honda Brio RS CVT (bekas)', min: 135e6, maks: 195e6, kml: 16, bbm: 'pertalite', tangki: 35, kursi: 5, muat: 55, kelebihan: 'Brio sporty irit dan gesit', tahun: [2018, 2025] },
      { id: 'ignis', kelas: 'keluarga', bentuk: 'hatch', nama: 'Suzuki Ignis GX AGS (bekas)', min: 115e6, maks: 175e6, kml: 17, bbm: 'pertalite', tangki: 32, kursi: 5, muat: 55, kelebihan: 'City car tinggi irit', tahun: [2017, 2025] },
      { id: 'yaris', kelas: 'keluarga', bentuk: 'hatch', nama: 'Toyota Yaris TRD CVT (bekas)', min: 165e6, maks: 265e6, kml: 15, bbm: 'pertamax', tangki: 42, kursi: 5, muat: 60, kelebihan: 'Hatchback sporty bertenaga', tahun: [2018, 2025] },
      { id: 'vios', kelas: 'keluarga', bentuk: 'sedan', nama: 'Toyota Vios G CVT (bekas)', min: 145e6, maks: 260e6, kml: 15, bbm: 'pertamax', tangki: 42, kursi: 5, muat: 50, kelebihan: 'Sedan kompak awet', tahun: [2017, 2025] },
      { id: 'rocky', kelas: 'keluarga', bentuk: 'suv', nama: 'Daihatsu Rocky 1.2 X CVT (bekas)', min: 185e6, maks: 225e6, kml: 16, bbm: 'pertalite', tangki: 36, kursi: 5, muat: 70, kelebihan: 'Compact SUV irit untuk GoCar', tahun: [2021, 2025] },
      { id: 'raize', kelas: 'keluarga', bentuk: 'suv', nama: 'Toyota Raize 1.0T GR Sport (bekas)', min: 190e6, maks: 245e6, kml: 15, bbm: 'pertamax', tangki: 36, kursi: 5, muat: 70, kelebihan: 'Compact SUV turbo bergaya', tahun: [2021, 2025] },
      { id: 'pajerosport', kelas: 'mewah', bentuk: 'suv', nama: 'Mitsubishi Pajero Sport Dakar 4×2 (bekas)', min: 335e6, maks: 560e6, kml: 11, bbm: 'solar', tangki: 68, kursi: 7, muat: 110, kelebihan: 'SUV ladder-frame bertenaga diesel', tahun: [2016, 2025] },
      { id: 'xpandercross', kelas: 'keluarga', bentuk: 'mpv', nama: 'Mitsubishi Xpander Cross CVT (bekas)', min: 210e6, maks: 285e6, kml: 13, bbm: 'pertamax', tangki: 45, kursi: 7, muat: 100, kelebihan: 'MPV gagah ground clearance tinggi', tahun: [2020, 2025] },
      { id: 'livina', kelas: 'keluarga', bentuk: 'mpv', nama: 'Nissan Livina VL AT (bekas)', min: 150e6, maks: 235e6, kml: 13, bbm: 'pertamax', tangki: 45, kursi: 7, muat: 100, kelebihan: 'MPV 7 penumpang kabin lega', tahun: [2019, 2022] },
      { id: 'almaz', kelas: 'keluarga', bentuk: 'suv', nama: 'Wuling Almaz RS (bekas)', min: 235e6, maks: 335e6, kml: 12, bbm: 'pertamax', tangki: 55, kursi: 7, muat: 95, kelebihan: 'SUV 7 penumpang fitur lengkap', tahun: [2019, 2025] },
      { id: 'seltos', kelas: 'keluarga', bentuk: 'suv', nama: 'Kia Seltos 1.4 Turbo (bekas)', min: 255e6, maks: 355e6, kml: 13, bbm: 'pertamax', tangki: 50, kursi: 5, muat: 85, kelebihan: 'SUV kompak turbo', tahun: [2020, 2025] },
      /* P550: Katalog Mobil Bekas Indonesia Populer 2000–2019 */
      { id: 'futura05', kelas: 'pikap', bentuk: 'pikap', nama: 'Suzuki Carry Futura 1.5 PU (bekas)', min: 48e6, maks: 95e6, kml: 11, bbm: 'pertalite', tangki: 42, kursi: 2, muat: 420, kelebihan: 'Pikap klasik sejuta pedagang, sparepart murah meriah', tahun: [2002, 2018] },
      { id: 'pantherpu06', kelas: 'pikap', bentuk: 'pikap', nama: 'Isuzu Panther Pick Up Turbo Diesel (bekas)', min: 68e6, maks: 135e6, kml: 13, bbm: 'solar', tangki: 43, kursi: 2, muat: 560, kelebihan: 'Pikap diesel paling irit Biosolar, anti mogok banjir', tahun: [2004, 2019] },
      { id: 'kijangkapsul', kelas: 'keluarga', bentuk: 'mpv', nama: 'Toyota Kijang LGX 1.8 EFI Kapsul (bekas)', min: 58e6, maks: 95e6, kml: 10, bbm: 'pertalite', tangki: 55, kursi: 7, muat: 105, kelebihan: 'Kijang Kapsul legendaris, kabin lega & tahan banting', tahun: [2000, 2004] },
      { id: 'panther05', kelas: 'keluarga', bentuk: 'mpv', nama: 'Isuzu Panther Touring 2.5 Diesel (bekas)', min: 95e6, maks: 185e6, kml: 14, bbm: 'solar', tangki: 55, kursi: 7, muat: 110, kelebihan: 'Rajanya Diesel Indonesia! Super irit Biosolar & tangguh', tahun: [2001, 2018] },
      { id: 'jazzgd3', kelas: 'keluarga', bentuk: 'hatch', nama: 'Honda Jazz i-DSI / VTEC GD3 (bekas)', min: 68e6, maks: 105e6, kml: 15, bbm: 'pertalite', tangki: 42, kursi: 5, muat: 55, kelebihan: 'Jazz gen-1 irit & lincah untuk GoCar hemat', tahun: [2004, 2008] },
      { id: 'yarisbakpao', kelas: 'keluarga', bentuk: 'hatch', nama: 'Toyota Yaris E/S Bakpao (bekas)', min: 82e6, maks: 135e6, kml: 14, bbm: 'pertalite', tangki: 42, kursi: 5, muat: 55, kelebihan: 'Hatchback bandel & lincah, biaya rawat ringan', tahun: [2006, 2013] },
      { id: 'swift08', kelas: 'keluarga', bentuk: 'hatch', nama: 'Suzuki Swift GT / ST (bekas)', min: 78e6, maks: 128e6, kml: 14, bbm: 'pertamax', tangki: 42, kursi: 5, muat: 50, kelebihan: 'Hatchback lincah bergaya Mini Eropa', tahun: [2007, 2014] },
      { id: 'splash12', kelas: 'keluarga', bentuk: 'hatch', nama: 'Suzuki Splash 1.2 GL (bekas)', min: 68e6, maks: 105e6, kml: 17, bbm: 'pertalite', tangki: 43, kursi: 5, muat: 50, kelebihan: 'City car atap tinggi irit 17 km/L untuk pemula', tahun: [2010, 2016] },
      { id: 'march12', kelas: 'keluarga', bentuk: 'hatch', nama: 'Nissan March 1.2 XS (bekas)', min: 72e6, maks: 115e6, kml: 16, bbm: 'pertalite', tangki: 41, kursi: 5, muat: 50, kelebihan: 'City car mungil radius putar kecil, gampang parkir', tahun: [2011, 2017] },
      { id: 'etios14', kelas: 'keluarga', bentuk: 'hatch', nama: 'Toyota Etios Valco G (bekas)', min: 75e6, maks: 110e6, kml: 16, bbm: 'pertalite', tangki: 45, kursi: 5, muat: 55, kelebihan: 'Hatchback manual responsif & irit untuk ojol', tahun: [2013, 2017] },
      { id: 'grandlivina12', kelas: 'keluarga', bentuk: 'mpv', nama: 'Nissan Grand Livina XV 1.5 (bekas)', min: 78e6, maks: 135e6, kml: 14, bbm: 'pertalite', tangki: 52, kursi: 7, muat: 95, kelebihan: 'MPV senyap serasa sedan, nyaman untuk penumpang', tahun: [2007, 2017] },
      { id: 'apv10', kelas: 'keluarga', bentuk: 'van', nama: 'Suzuki APV Arena GX (bekas)', min: 72e6, maks: 135e6, kml: 11, bbm: 'pertalite', tangki: 46, kursi: 8, muat: 135, kelebihan: 'Kabin tinggi ekstra lega, andalan travel & usaha', tahun: [2008, 2018] },
      { id: 'freed12', kelas: 'keluarga', bentuk: 'mpv', nama: 'Honda Freed PSD Pintu Geser (bekas)', min: 125e6, maks: 185e6, kml: 13, bbm: 'pertamax', tangki: 42, kursi: 7, muat: 100, kelebihan: 'MPV captain seat berpintu geser elektrik nyaman', tahun: [2009, 2015] },
      { id: 'innova08', kelas: 'keluarga', bentuk: 'mpv', nama: 'Toyota Kijang Innova G 2.0 (bekas)', min: 115e6, maks: 210e6, kml: 10, bbm: 'pertalite', tangki: 55, kursi: 8, muat: 120, kelebihan: 'Innova gen-1 nyaman & tangguh untuk travel antarkota', tahun: [2005, 2015] },
      { id: 'terios08', kelas: 'keluarga', bentuk: 'suv', nama: 'Daihatsu Terios TX Adventure (bekas)', min: 92e6, maks: 155e6, kml: 12, bbm: 'pertalite', tangki: 45, kursi: 7, muat: 95, kelebihan: 'LSUV 7-seater ground clearance tinggi, aman banjir', tahun: [2007, 2016] },
      { id: 'crvgen3', kelas: 'mewah', bentuk: 'suv', nama: 'Honda CR-V 2.4 Gen-3 Kura-kura (bekas)', min: 115e6, maks: 175e6, kml: 10, bbm: 'pertamax', tangki: 58, kursi: 5, muat: 95, kelebihan: 'SUV elegan nyaman jarak jauh & tarikan halus', tahun: [2007, 2012] }
    ],
    /* menjual kendaraan ke pedagang (perkiraan): tahun pertama turun 20%, lalu 8% setahun, dan berkurang menurut kilometer */
    jualKendaraan: { awal: 0.8, perTahun: 0.08, perKm: 0.000002, min: 0.3 },

    /* mobil baru: harga OTR Jabodetabek. km/l, tangki, muatan cup: perkiraan. Mobil diesel memakai Biosolar subsidi */
    mobil: [
      { id: 'granmax', kelas: 'pikap', bentuk: 'pikap', nama: 'Daihatsu Gran Max Pick Up 1.3', harga: 167050000, kml: 11, bbm: 'pertalite', tangki: 43, kursi: 2, muat: 400, kelebihan: 'Pikap sejuta umat, angkut pesanan besar dan pindahan' },
      { id: 'carry', kelas: 'pikap', bentuk: 'pikap', nama: 'Suzuki Carry Flat-Deck', harga: 170700000, kml: 11, bbm: 'pertalite', tangki: 46, kursi: 2, muat: 400, kelebihan: 'Bak luas, perawatan murah' },
      { id: 'hilux', tahun: 2024, kelas: 'pikap', bentuk: 'pikap', nama: 'Toyota Hilux Rangga', harga: 194300000, kml: 11, bbm: 'pertalite', tangki: 55, kursi: 2, muat: 450, kelebihan: 'Pikap Toyota terbaru' },
      { id: 'l300', kelas: 'pikap', bentuk: 'pikap', nama: 'Mitsubishi L300 Flat Deck', harga: 241600000, kml: 10, bbm: 'solar', tangki: 47, kursi: 2, muat: 600, kelebihan: 'Diesel, muatan paling besar' },
      { id: 'traga', kelas: 'pikap', bentuk: 'pikap', nama: 'Isuzu Traga Pick Up Diesel', harga: 283000000, kml: 11, bbm: 'solar', tangki: 50, kursi: 2, muat: 700, kelebihan: 'Mesin Panther diesel 2.5L legendaris, bak ekstra panjang' },
      { id: 'triton', kelas: 'pikap', bentuk: 'pikap', nama: 'Mitsubishi Triton Pick Up HDX 4×4', harga: 310000000, kml: 10, bbm: 'solar', tangki: 75, kursi: 2, muat: 650, kelebihan: 'Pikap 4×4 tangguh medan kebun & lintas pulau' },
      { id: 'calya', kelas: 'keluarga', bentuk: 'mpv', nama: 'Toyota Calya', harga: 173600000, kml: 14, bbm: 'pertalite', tangki: 36, kursi: 7, muat: 80, kelebihan: 'Mobil keluarga termurah (6 pnp)' },
      { id: 'sigra', kelas: 'keluarga', bentuk: 'mpv', nama: 'Daihatsu Sigra 1.2 R', harga: 164000000, kml: 15, bbm: 'pertalite', tangki: 36, kursi: 7, muat: 80, kelebihan: 'LCGC 7-seater paling terjangkau & irit (6 pnp)' },
      { id: 'ayla', kelas: 'keluarga', bentuk: 'hatch', nama: 'Daihatsu All New Ayla 1.2', harga: 162000000, kml: 16, bbm: 'pertalite', tangki: 36, kursi: 5, muat: 50, kelebihan: 'City car lincah parkir mudah di jalan sempit (4 pnp)' },
      { id: 'agya', kelas: 'keluarga', bentuk: 'hatch', nama: 'Toyota Agya', harga: 174300000, kml: 16, bbm: 'pertalite', tangki: 33, kursi: 5, muat: 50, kelebihan: 'Kecil dan irit (4 pnp)' },
      { id: 'brio', kelas: 'keluarga', bentuk: 'hatch', nama: 'Honda Brio Satya E CVT', harga: 198300000, kml: 16, bbm: 'pertalite', tangki: 35, kursi: 5, muat: 55, kelebihan: 'Hatchback terlaris Indonesia, mesin i-VTEC responsif (4 pnp)' },
      { id: 'airev', kelas: 'keluarga', bentuk: 'hatch', nama: 'Wuling Air ev Standard Range', harga: 224000000, kml: 11.5, bbm: 'listrik', tangki: 17.3, kursi: 4, muat: 40, kelebihan: 'Mobil listrik mungil bebas ganjil-genap (~200 km/cas · 3 pnp)' },
      { id: 'xenia', kelas: 'keluarga', bentuk: 'mpv', nama: 'Daihatsu All New Xenia 1.3', harga: 228000000, kml: 13, bbm: 'pertalite', tangki: 43, kursi: 7, muat: 100, kelebihan: 'MPV keluarga tangguh, kabin fleksibel (6 pnp)' },
      { id: 'avanza', kelas: 'keluarga', bentuk: 'mpv', nama: 'Toyota Avanza', harga: 244200000, kml: 13, bbm: 'pertalite', tangki: 43, kursi: 7, muat: 100, kelebihan: 'MPV paling laku (6 pnp)' },
      { id: 'ertiga', kelas: 'keluarga', bentuk: 'mpv', nama: 'Suzuki All New Ertiga Hybrid', harga: 277000000, kml: 16, bbm: 'pertamax', tangki: 45, kursi: 7, muat: 100, kelebihan: 'Smart Hybrid Suzuki, suspensi empuk & irit (6 pnp)' },
      { id: 'terios', kelas: 'keluarga', bentuk: 'suv', nama: 'Daihatsu Terios R ADS', harga: 282500000, kml: 12, bbm: 'pertalite', tangki: 45, kursi: 7, muat: 90, kelebihan: 'SUV 7-seater ground clearance tinggi (6 pnp)' },
      { id: 'rush', kelas: 'keluarga', bentuk: 'suv', nama: 'Toyota Rush GR Sport', harga: 290100000, kml: 12, bbm: 'pertalite', tangki: 45, kursi: 7, muat: 90, kelebihan: 'SUV tinggi, tahan banjir (6 pnp)' },
      { id: 'xl7', kelas: 'keluarga', bentuk: 'suv', nama: 'Suzuki XL7 Hybrid Alpha', harga: 299000000, kml: 15, bbm: 'pertamax', tangki: 45, kursi: 7, muat: 95, kelebihan: 'SUV keluarga maskulin dengan teknologi Smart Hybrid (6 pnp)' },
      { id: 'veloz', kelas: 'keluarga', bentuk: 'mpv', nama: 'Toyota Veloz Hybrid', harga: 303000000, kml: 20, bbm: 'pertamax', tangki: 43, kursi: 7, muat: 100, kelebihan: 'Hybrid, paling irit (6 pnp)' },
      { id: 'xpander', kelas: 'keluarga', bentuk: 'mpv', nama: 'Mitsubishi Xpander Ultimate', harga: 324500000, kml: 13, bbm: 'pertamax', tangki: 45, kursi: 7, muat: 105, kelebihan: 'Kabin senyap & suspensi senyaman sedan (6 pnp)' },
      { id: 'stargazer', kelas: 'keluarga', bentuk: 'mpv', nama: 'Hyundai Stargazer Prime Captain Seat', harga: 320900000, kml: 13, bbm: 'pertamax', tangki: 40, kursi: 7, muat: 100, kelebihan: 'Desain futuristik dengan fitur keselamatan SmartSense (6 pnp)' },
      { id: 'binguoev', kelas: 'keluarga', bentuk: 'hatch', nama: 'Wuling BinguoEV Long Range', harga: 348000000, kml: 10.4, bbm: 'listrik', tangki: 31.9, kursi: 5, muat: 65, kelebihan: 'Hatchback listrik retro-modern (~333 km/cas · 4 pnp)' },
      { id: 'bydm6', tahun: 2024, kelas: 'keluarga', bentuk: 'mpv', nama: 'BYD M6 Superior 7-Seater', harga: 383000000, kml: 7.4, bbm: 'listrik', tangki: 71.8, kursi: 7, muat: 110, kelebihan: 'MPV listrik 7-seater senyap & hemat (~530 km/cas · 6 pnp)' },
      { id: 'creta', kelas: 'keluarga', bentuk: 'suv', nama: 'Hyundai Creta Prime IVT', harga: 416000000, kml: 13, bbm: 'pertamax', tangki: 40, kursi: 5, muat: 85, kelebihan: 'Panoramic sunroof & Bose sound system (4 pnp)' },
      { id: 'hrv', kelas: 'keluarga', bentuk: 'suv', nama: 'Honda HR-V SE CVT Sensing', harga: 424000000, kml: 13, bbm: 'pertamax', tangki: 40, kursi: 5, muat: 85, kelebihan: 'SUV kompak paling stylish dengan Honda Sensing (4 pnp)' },
      { id: 'innova', kelas: 'keluarga', bentuk: 'mpv', nama: 'Toyota Kijang Innova Reborn 2.4 G Diesel', harga: 416600000, kml: 13, bbm: 'solar', tangki: 55, kursi: 8, muat: 125, kelebihan: 'MPV lebar legendaris travel Indonesia, kabin lega muat 7 penumpang + 1 supir' },
      { id: 'zenix', kelas: 'keluarga', bentuk: 'mpv', nama: 'Toyota Kijang Innova Zenix', harga: 437700000, kml: 12, bbm: 'pertamax', tangki: 52, kursi: 8, muat: 120, kelebihan: 'MPV besar & lebar, kabin lega 8-seater (7 penumpang + 1 supir)' },
      { id: 'raize', kelas: 'keluarga', bentuk: 'suv', nama: 'Toyota Raize 1.0T GR Sport', harga: 288000000, kml: 15, bbm: 'pertamax', tangki: 36, kursi: 5, muat: 70, kelebihan: 'Compact SUV Turbo lincah & stylish (4 pnp)' },
      { id: 'brv', kelas: 'keluarga', bentuk: 'suv', nama: 'Honda BR-V N7X Prestige', harga: 348000000, kml: 14, bbm: 'pertamax', tangki: 42, kursi: 7, muat: 100, kelebihan: 'LSUV 7-seater gagah dengan Honda Sensing (6 pnp)' },
      { id: 'cloudev', tahun: 2024, kelas: 'keluarga', bentuk: 'hatch', nama: 'Wuling Cloud EV', harga: 398000000, kml: 9.1, bbm: 'listrik', tangki: 50.6, kursi: 5, muat: 75, kelebihan: 'EV kabin sofa luas (~460 km/cas · 4 pnp)' },
      { id: 'yariscross', kelas: 'keluarga', bentuk: 'suv', nama: 'Toyota Yaris Cross Hybrid', harga: 440600000, kml: 22, bbm: 'pertamax', tangki: 36, kursi: 5, muat: 85, kelebihan: 'SUV Hybrid super irit 22 km/L & panoramic glass roof (4 pnp)' },
      { id: 'atto3', tahun: 2024, kelas: 'keluarga', bentuk: 'suv', nama: 'BYD Atto 3 Superior', harga: 515000000, kml: 7.9, bbm: 'listrik', tangki: 60.5, kursi: 5, muat: 95, kelebihan: 'SUV listrik Blade Battery (~480 km/cas · 4 pnp)' },
      { id: 'hiace', kelas: 'keluarga', bentuk: 'van', nama: 'Toyota HiAce Premio 2.8 Diesel', harga: 668000000, kml: 10, bbm: 'solar', tangki: 70, kursi: 12, muat: 180, kelebihan: 'Raja travel antarkota Indonesia! Muat 11 penumpang + 1 supir' },
      { id: 'jimny', tahun: 2024, kelas: 'mewah', bentuk: 'suv', nama: 'Suzuki Jimny 5-Door 4×4', harga: 495000000, kml: 11, bbm: 'pertamax', tangki: 40, kursi: 5, muat: 70, kelebihan: 'SUV 4×4 ikonik kolektor, tahan segala medan (4 pnp)' },
      { id: 'hiluxdc', kelas: 'mewah', bentuk: 'suv', nama: 'Toyota Hilux Double Cabin 4×4', harga: 539000000, kml: 11, bbm: 'solar', tangki: 80, kursi: 5, muat: 160, kelebihan: 'Double cabin tangguh lintas Kalimantan/Sumatera (4 pnp)' },
      { id: 'fortuner', kelas: 'mewah', bentuk: 'suv', nama: 'Toyota Fortuner 4×2', harga: 584500000, kml: 11, bbm: 'solar', tangki: 80, kursi: 7, muat: 110, kelebihan: 'SUV gagah, tangki jumbo 80 L (6 pnp)' },
      { id: 'pajerosport', kelas: 'mewah', bentuk: 'suv', nama: 'Mitsubishi Pajero Sport Dakar 4×2', harga: 650000000, kml: 11, bbm: 'solar', tangki: 68, kursi: 7, muat: 110, kelebihan: 'SUV ladder-frame bertenaga MIVEC Turbo Diesel (6 pnp)' },
      { id: 'civicrs', kelas: 'mewah', bentuk: 'sedan', nama: 'Honda Civic RS Turbo', harga: 616800000, kml: 13, bbm: 'pertamax', tangki: 47, kursi: 5, muat: 60, kelebihan: 'Sedan sporty VTEC Turbo bergengsi tinggi (4 pnp)' },
      { id: 'bydseal', tahun: 2024, kelas: 'mewah', bentuk: 'sedan', nama: 'BYD Seal Performance AWD', harga: 719000000, kml: 7.0, bbm: 'listrik', tangki: 82.5, kursi: 5, muat: 60, kelebihan: 'Sedan sport listrik 0-100 km/jam 3,8 detik (~580 km/cas · 4 pnp)' },
      { id: 'crv', kelas: 'mewah', bentuk: 'suv', nama: 'Honda CR-V RS e:HEV Hybrid', harga: 814000000, kml: 18, bbm: 'pertamax', tangki: 57, kursi: 5, muat: 105, kelebihan: 'SUV flagship Honda Hybrid mewah & irit (4 pnp)' },
      { id: 'ioniq5', kelas: 'mewah', bentuk: 'suv', nama: 'Hyundai IONIQ 5 Signature Long Range', harga: 870000000, kml: 6.2, bbm: 'listrik', tangki: 72.6, kursi: 5, muat: 95, kelebihan: 'SUV listrik Parametric Pixel & V2L (~451 km/cas · 4 pnp)' },
      { id: 'camry', kelas: 'mewah', bentuk: 'sedan', nama: 'Toyota Camry', harga: 856200000, kml: 14, bbm: 'pertamax', tangki: 50, kursi: 5, muat: 60, kelebihan: 'Sedan eksekutif (4 pnp)' },
      { id: 'gr86', kelas: 'mewah', bentuk: 'sport', nama: 'Toyota GR 86', harga: 922900000, kml: 11, bbm: 'turbo', tangki: 50, kursi: 2, muat: 30, kelebihan: 'Mobil sport dua pintu (1 pnp)' },
      { id: 'staria', kelas: 'mewah', bentuk: 'van', nama: 'Hyundai Staria Signature 9', harga: 924000000, kml: 11, bbm: 'solar', tangki: 75, kursi: 9, muat: 150, kelebihan: 'MPV futuristik diesel 9-seater mewah (8 penumpang + 1 supir!)' },
      { id: 'palisade', kelas: 'mewah', bentuk: 'suv', nama: 'Hyundai Palisade Signature AWD', harga: 1110000000, kml: 11, bbm: 'solar', tangki: 71, kursi: 7, muat: 120, kelebihan: 'Flagship SUV diesel 2.2 CRDi mewah & lega (6 pnp)' },
      { id: 'model3', tahun: 2024, kelas: 'mewah', bentuk: 'sedan', nama: 'Tesla Model 3 Highland Performance', harga: 1150000000, kml: 7.2, bbm: 'listrik', tangki: 79, kursi: 5, muat: 65, kelebihan: 'Sedan listrik kencang 261 km/j (~568 km/cas · 4 pnp)' },
      { id: 'bmw330i', kelas: 'mewah', bentuk: 'sedan', nama: 'BMW 330i M Sport Pro', harga: 1167000000, kml: 13, bbm: 'turbo', tangki: 59, kursi: 5, muat: 60, kelebihan: 'Sedan sport eksekutif Jerman 258 HP, top speed 250 km/j (4 pnp)' },
      { id: 'alphard', kelas: 'sultan', bentuk: 'van', nama: 'Toyota Alphard', harga: 1288000000, kml: 9, bbm: 'pertamax', tangki: 75, kursi: 7, muat: 120, kelebihan: 'MPV mewah, level sultan (6 pnp)' },
      { id: 'vellfire', tahun: 2024, kelas: 'sultan', bentuk: 'van', nama: 'Toyota Vellfire Hybrid VIP', harga: 1844000000, kml: 16, bbm: 'pertamax', tangki: 60, kursi: 7, muat: 120, kelebihan: 'MPV Sultan Hybrid super senyap, captain seat pijat (6 pnp)' },
      { id: 'lexuslm', tahun: 2024, kelas: 'sultan', bentuk: 'van', nama: 'Lexus LM 350h Executive VIP', harga: 2695000000, kml: 15, bbm: 'pertamax', tangki: 60, kursi: 5, muat: 110, kelebihan: 'First-class MPV layar 48 inci, tarif VIP Sultan tertinggi (4 pnp)' },
      { id: 'landcruiser', kelas: 'sultan', bentuk: 'suv', nama: 'Toyota Land Cruiser Hybrid', harga: 2716000000, kml: 9, bbm: 'pertamax', tangki: 80, kursi: 7, muat: 120, kelebihan: 'SUV paling tangguh di dealer Toyota, tangki 80 L (6 pnp)' },
      { id: 'porsche911', kelas: 'sultan', bentuk: 'sport', nama: 'Porsche 911 Carrera S', harga: 4250000000, kml: 9, bbm: 'turbo', tangki: 64, kursi: 4, muat: 25, kelebihan: 'Supercar ikonik Jerman 308 km/j, konfigurasi 2+2 GT (3 pnp)' },
      { id: 'mercg63', kelas: 'sultan', bentuk: 'suv', nama: 'Mercedes-AMG G 63 V8 Biturbo', harga: 6850000000, kml: 7, bbm: 'turbo', tangki: 100, kursi: 5, muat: 120, kelebihan: 'SUV Sultan V8 585 HP, tangki raksasa 100 L (4 pnp)' },
      /* Mobil generasi terbaru 2026–2028 (rilis bertahap sesuai bulan & tahun kalender game) */
      { id: 'sealion7', tahun: 2026, bulanRilis: 2, kelas: 'mewah', bentuk: 'suv', nama: 'BYD Sealion 7 Performance AWD (2026)', harga: 719000000, kml: 7.2, bbm: 'listrik', tangki: 82.5, kursi: 5, muat: 100, kelebihan: 'SUV listrik fastback 523 HP (~542 km/cas · 4 pnp)' },
      { id: 'hrvhev26', tahun: 2026, bulanRilis: 5, kelas: 'keluarga', bentuk: 'suv', nama: 'Honda HR-V e:HEV RS Hybrid (2026)', harga: 488000000, kml: 23, bbm: 'pertamax', tangki: 40, kursi: 5, muat: 90, kelebihan: 'SUV Hybrid Honda 23 km/L & Honda Sensing terbaru (4 pnp)' },
      { id: 'avanzahev27', tahun: 2027, bulanRilis: 3, kelas: 'keluarga', bentuk: 'mpv', nama: 'Toyota Avanza Hybrid HEV (2027)', harga: 298000000, kml: 22, bbm: 'pertamax', tangki: 43, kursi: 7, muat: 105, kelebihan: 'Generasi 2027 · MPV sejuta umat kini Hybrid super irit 22 km/L (6 pnp)' },
      { id: 'zenix27', tahun: 2027, bulanRilis: 7, kelas: 'keluarga', bentuk: 'mpv', nama: 'Innova Zenix Hybrid Facelift (2027)', harga: 495000000, kml: 21, bbm: 'pertamax', tangki: 52, kursi: 8, muat: 125, kelebihan: 'Generasi 2027 · Kabin 8-seater senyap, TSS 3.0 & 21 km/L (7 pnp)' },
      { id: 'fortuner28', tahun: 2028, bulanRilis: 4, kelas: 'mewah', bentuk: 'suv', nama: 'All New Toyota Fortuner Hybrid 48V (2028)', harga: 665000000, kml: 15, bbm: 'solar', tangki: 80, kursi: 7, muat: 115, kelebihan: 'Generasi 2028 · Mild Hybrid Diesel 48V tangguh & tangki 80 L (6 pnp)' },
      /* P85 (Fase D): Tambahan Mobil Populer & EV (2020+) */
      { id: 'rocky', tahun: 2021, kelas: 'keluarga', bentuk: 'suv', nama: 'Daihatsu Rocky 1.2 X CVT', harga: 232000000, kml: 16, bbm: 'pertalite', tangki: 36, kursi: 5, muat: 70, kelebihan: 'Compact SUV irit & lincah untuk GoCar dalam kota (4 pnp)' },
      { id: 'cityhb', tahun: 2021, kelas: 'keluarga', bentuk: 'hatch', nama: 'Honda City Hatchback RS', harga: 352500000, kml: 15, bbm: 'pertamax', tangki: 40, kursi: 5, muat: 65, kelebihan: 'Hatchback sporty Ultra Seat fleksibel & mesin bertenaga (4 pnp)' },
      { id: 'wrv', tahun: 2023, kelas: 'keluarga', bentuk: 'suv', nama: 'Honda WR-V RS Honda Sensing', harga: 317000000, kml: 15, bbm: 'pertamax', tangki: 40, kursi: 5, muat: 75, kelebihan: 'Small SUV ground clearance 220 mm & fitur keselamatan lengkap (4 pnp)' },
      { id: 'omoda5', tahun: 2023, kelas: 'keluarga', bentuk: 'suv', nama: 'Chery Omoda 5 Z Turbo', harga: 334800000, kml: 13, bbm: 'pertamax', tangki: 51, kursi: 5, muat: 85, kelebihan: 'Crossover futuristik 1.5T dengan layar ganda & ADAS (4 pnp)' },
      { id: 'omoda_e5', tahun: 2024, kelas: 'keluarga', bentuk: 'suv', nama: 'Chery Omoda E5 (Listrik EV)', harga: 488800000, kml: 7.2, bbm: 'listrik', tangki: 61, kursi: 5, muat: 90, kelebihan: 'SUV listrik 430 km/cas, senyap & hemat operasional (4 pnp)' },
      { id: 'mazda3', tahun: 2020, kelas: 'mewah', bentuk: 'hatch', nama: 'Mazda 3 Hatchback Skyactiv-G', harga: 572200000, kml: 14, bbm: 'pertamax', tangki: 51, kursi: 5, muat: 60, kelebihan: 'Desain KODO premium & kabin mewah senyap (4 pnp)' },
      { id: 'konaev20', tahun: 2020, kelas: 'mewah', bentuk: 'suv', nama: 'Hyundai Kona Electric Signature', harga: 674800000, kml: 7.8, bbm: 'listrik', tangki: 39.2, kursi: 5, muat: 80, kelebihan: 'SUV listrik pionir 2020 di Indonesia (~305 km/cas · 4 pnp)' },
      { id: 'jazzrs', tahun: 2020, bulanRilis: 1, akhir: [2021, 3], kelas: 'keluarga', bentuk: 'hatch', nama: 'Honda Jazz RS CVT', harga: 292500000, kml: 15, bbm: 'pertamax', tangki: 42, kursi: 5, muat: 55, kelebihan: 'Hatchback sporty legendaris, dijual sampai Maret 2021 (6 pnp)' },
      { id: 'brirs', tahun: 2020, bulanRilis: 1, kelas: 'keluarga', bentuk: 'hatch', nama: 'Honda Brio RS CVT', harga: 205000000, kml: 16, bbm: 'pertalite', tangki: 35, kursi: 5, muat: 55, kelebihan: 'Brio varian sporty, lincah di dalam kota (4 pnp)' },
      { id: 'ignis', tahun: 2020, bulanRilis: 1, kelas: 'keluarga', bentuk: 'hatch', nama: 'Suzuki Ignis GX AGS', harga: 190000000, kml: 17, bbm: 'pertalite', tangki: 32, kursi: 5, muat: 55, kelebihan: 'City car tinggi, irit & lincah (4 pnp)' },
      { id: 'yaris', tahun: 2020, bulanRilis: 1, kelas: 'keluarga', bentuk: 'hatch', nama: 'Toyota Yaris TRD CVT', harga: 289000000, kml: 15, bbm: 'pertamax', tangki: 42, kursi: 5, muat: 60, kelebihan: 'Hatchback sporty Toyota bertenaga 1.5 (4 pnp)' },
      { id: 'vios', tahun: 2020, bulanRilis: 1, kelas: 'keluarga', bentuk: 'sedan', nama: 'Toyota Vios G CVT', harga: 315000000, kml: 15, bbm: 'pertamax', tangki: 42, kursi: 5, muat: 50, kelebihan: 'Sedan kompak nyaman untuk keluarga kecil (4 pnp)' },
      { id: 'rockyturbo', tahun: 2021, bulanRilis: 6, kelas: 'keluarga', bentuk: 'suv', nama: 'Daihatsu Rocky 1.0 R Turbo CVT ASA', harga: 248000000, kml: 17, bbm: 'pertalite', tangki: 36, kursi: 5, muat: 70, kelebihan: 'Compact SUV turbo dengan fitur keselamatan ASA (4 pnp)' },
      { id: 'rockyhev', tahun: 2022, bulanRilis: 11, kelas: 'keluarga', bentuk: 'suv', nama: 'Daihatsu Rocky e-SMART Hybrid', harga: 271000000, kml: 25, bbm: 'pertalite', tangki: 36, kursi: 5, muat: 70, kelebihan: 'Compact SUV hybrid, sangat irit untuk GoCar (4 pnp)' },
      { id: 'raize12', tahun: 2021, bulanRilis: 4, kelas: 'keluarga', bentuk: 'suv', nama: 'Toyota Raize 1.2 G CVT', harga: 233000000, kml: 16, bbm: 'pertalite', tangki: 36, kursi: 5, muat: 70, kelebihan: 'Kembaran Rocky dari Toyota, irit dan tinggi (4 pnp)' },
      { id: 'agyagr', tahun: 2023, bulanRilis: 1, kelas: 'keluarga', bentuk: 'hatch', nama: 'Toyota Agya GR Sport CVT', harga: 205000000, kml: 17, bbm: 'pertalite', tangki: 33, kursi: 5, muat: 50, kelebihan: 'Agya sporty tampilan GR, tetap irit (4 pnp)' },
      { id: 'aylam', tahun: 2020, bulanRilis: 3, kelas: 'keluarga', bentuk: 'hatch', nama: 'Daihatsu Ayla 1.0 M MT', harga: 140000000, kml: 18, bbm: 'pertalite', tangki: 33, kursi: 5, muat: 50, kelebihan: 'City car termurah, pajak & perawatan ringan (4 pnp)' },
      { id: 'xpandercross', tahun: 2020, bulanRilis: 1, kelas: 'keluarga', bentuk: 'mpv', nama: 'Mitsubishi Xpander Cross Premium CVT', harga: 292000000, kml: 13, bbm: 'pertamax', tangki: 45, kursi: 7, muat: 100, kelebihan: 'MPV gagah ground clearance tinggi, cocok jalan rusak (6 pnp)' },
      { id: 'livina', tahun: 2020, bulanRilis: 1, kelas: 'keluarga', bentuk: 'mpv', nama: 'Nissan Livina VL AT', harga: 255000000, kml: 13, bbm: 'pertamax', tangki: 45, kursi: 7, muat: 100, kelebihan: 'MPV 7 penumpang nyaman, kabin lega (6 pnp)' },
      { id: 'seltos', tahun: 2020, bulanRilis: 1, kelas: 'keluarga', bentuk: 'suv', nama: 'Kia Seltos 1.4 Turbo', harga: 395000000, kml: 13, bbm: 'pertamax', tangki: 50, kursi: 5, muat: 85, kelebihan: 'SUV kompak turbo penuh fitur (4 pnp)' },
      { id: 'almaz', tahun: 2020, bulanRilis: 1, kelas: 'keluarga', bentuk: 'suv', nama: 'Wuling Almaz RS Pro', harga: 380000000, kml: 12, bbm: 'pertamax', tangki: 55, kursi: 7, muat: 95, kelebihan: 'SUV 7 penumpang fitur lengkap harga bersahabat (6 pnp)' },
      { id: 'corollacross', tahun: 2021, bulanRilis: 11, kelas: 'keluarga', bentuk: 'suv', nama: 'Toyota Corolla Cross 1.8 Hybrid', harga: 495000000, kml: 22, bbm: 'pertamax', tangki: 47, kursi: 5, muat: 85, kelebihan: 'SUV hybrid nyaman & irit (4 pnp)' },
      { id: 'fortuner24', tahun: 2020, bulanRilis: 1, kelas: 'mewah', bentuk: 'suv', nama: 'Toyota Fortuner 2.4 G 4×2 MT', harga: 505000000, kml: 11, bbm: 'solar', tangki: 80, kursi: 7, muat: 110, kelebihan: 'Fortuner varian terjangkau tangki 80 L (6 pnp)' },
      { id: 'fortunergr', tahun: 2021, bulanRilis: 4, kelas: 'mewah', bentuk: 'suv', nama: 'Toyota Fortuner 2.8 GR Sport 4×4 AT', harga: 724000000, kml: 10, bbm: 'solar', tangki: 80, kursi: 7, muat: 110, kelebihan: 'Fortuner puncak, penggerak 4×4 tampilan GR (6 pnp)' },
      { id: 'pajeroexceed', tahun: 2021, bulanRilis: 2, kelas: 'mewah', bentuk: 'suv', nama: 'Mitsubishi Pajero Sport Exceed 4×2 AT', harga: 540000000, kml: 11, bbm: 'solar', tangki: 68, kursi: 7, muat: 110, kelebihan: 'Pajero Sport varian menengah, bertenaga & nyaman (6 pnp)' },
      { id: 'pajerodakar4x4', tahun: 2021, bulanRilis: 2, kelas: 'mewah', bentuk: 'suv', nama: 'Mitsubishi Pajero Sport Dakar 4×4 AT', harga: 735000000, kml: 10, bbm: 'solar', tangki: 68, kursi: 7, muat: 110, kelebihan: 'Pajero Sport Dakar 4×4, libas medan berat (6 pnp)' },
      { id: 'dolphin', tahun: 2024, bulanRilis: 1, kelas: 'keluarga', bentuk: 'hatch', nama: 'BYD Dolphin Dynamic (Listrik)', harga: 369000000, kml: 9.2, bbm: 'listrik', tangki: 44.9, kursi: 5, muat: 60, kelebihan: 'Hatchback listrik jarak jauh dengan harga terjangkau (4 pnp)' },
      { id: 'airevlr', tahun: 2023, bulanRilis: 1, kelas: 'keluarga', bentuk: 'hatch', nama: 'Wuling Air ev Long Range', harga: 238000000, kml: 11, bbm: 'listrik', tangki: 26.7, kursi: 4, muat: 50, kelebihan: 'Mobil listrik mungil jarak lebih jauh, ongkos jalan murah (3 pnp)' },
      { id: 'vf5', tahun: 2024, bulanRilis: 2, kelas: 'keluarga', bentuk: 'suv', nama: 'VinFast VF 5 Plus (Listrik)', harga: 299000000, kml: 9, bbm: 'listrik', tangki: 37.2, kursi: 5, muat: 70, kelebihan: 'SUV listrik kota yang lincah dan hemat (4 pnp)' },
      /* P339: Katalog Lengkap Rilis 2018–2020 (60 Mobil: Pick Up, Keluarga, Mewah & Sultan Eropa) */
      /* Pikap Niaga & 4x4 (2018–2020) */
      { id: 't120ss', tahun: 2018, bulanRilis: 1, kelas: 'pikap', bentuk: 'pikap', nama: 'Mitsubishi Colt T120SS 1.5 Flat Deck (2018)', harga: 128000000, kml: 12, bbm: 'pertalite', tangki: 42, kursi: 2, muat: 420, kelebihan: 'Pikap gesit gang sempit & pasar induk, biaya servis paling ringan' },
      { id: 'dfsksupercab', tahun: 2019, bulanRilis: 1, kelas: 'pikap', bentuk: 'pikap', nama: 'DFSK Super Cab 1.5 Bensin (2019)', harga: 135000000, kml: 12, bbm: 'pertalite', tangki: 55, kursi: 3, muat: 480, kelebihan: 'Kabin 3 penumpang lega & bak ekstra lebar 1.380 kg' },
      { id: 'tatasuperace', tahun: 2018, bulanRilis: 1, kelas: 'pikap', bentuk: 'pikap', nama: 'Tata Super Ace HT 1.4 Diesel (2018)', harga: 138000000, kml: 12, bbm: 'solar', tangki: 38, kursi: 2, muat: 500, kelebihan: 'Pikap diesel mungil irit Biosolar, cocok angkut kargo kota' },
      { id: 'formo_pu', tahun: 2019, bulanRilis: 1, kelas: 'pikap', bentuk: 'pikap', nama: 'Wuling Formo 1.2 Pick Up & Van (2019)', harga: 141000000, kml: 13, bbm: 'pertalite', tangki: 42, kursi: 2, muat: 420, kelebihan: 'Pikap ekonomis mesin halus, irit untuk angkut harian' },
      { id: 'dfskdiesel', tahun: 2019, bulanRilis: 1, kelas: 'pikap', bentuk: 'pikap', nama: 'DFSK Super Cab 1.3 Turbo Diesel (2019)', harga: 165000000, kml: 14, bbm: 'solar', tangki: 55, kursi: 3, muat: 550, kelebihan: 'Turbo diesel irit 14 km/L, kuat bawa muatan antarprovinsi' },
      { id: 'k2700', tahun: 2018, bulanRilis: 1, kelas: 'pikap', bentuk: 'pikap', nama: 'KIA Big Up K2700 Diesel (2018)', harga: 205000000, kml: 10, bbm: 'solar', tangki: 60, kursi: 3, muat: 680, kelebihan: 'Pikap 2.700 cc bak super panjang 2,8 meter untuk kargo berat' },
      { id: 'dmax_sc', tahun: 2019, bulanRilis: 1, kelas: 'pikap', bentuk: 'pikap', nama: 'Isuzu D-Max Single Cab 4×4 (2019)', harga: 348000000, kml: 11, bbm: 'solar', tangki: 76, kursi: 2, muat: 720, kelebihan: 'Pikap 4×4 diesel legendaris Isuzu, tangguh lintas provinsi & tanah' },
      { id: 'navara_sc', tahun: 2019, bulanRilis: 1, kelas: 'pikap', bentuk: 'pikap', nama: 'Nissan Navara 2.5 Single Cab 4×4 (2019)', harga: 365000000, kml: 11, bbm: 'solar', tangki: 80, kursi: 2, muat: 740, kelebihan: 'Sasis tangga kokoh & tangki 80 L, nyaman ekspedisi jauh' },
      { id: 'ranger_xl', tahun: 2019, bulanRilis: 1, kelas: 'pikap', bentuk: 'pikap', nama: 'Ford Ranger XL 2.2 Single Cab 4×4 (2019)', harga: 395000000, kml: 10, bbm: 'solar', tangki: 80, kursi: 2, muat: 780, kelebihan: 'Pikap Amerika bertenaga besar, kapasitas angkut raksasa' },
      { id: 'colorado_lt', tahun: 2019, bulanRilis: 1, kelas: 'pikap', bentuk: 'pikap', nama: 'Chevrolet Colorado 2.5 LT 4×4 (2019)', harga: 425000000, kml: 11, bbm: 'solar', tangki: 76, kursi: 2, muat: 750, kelebihan: 'Torsi diesel VGT buas 440 Nm untuk muatan berat pegunungan' },
      /* Mobil Keluarga & Kompak (2018–2020) */
      { id: 'datsungo', tahun: 2018, bulanRilis: 1, kelas: 'keluarga', bentuk: 'mpv', nama: 'Datsun GO+ Panca T-Style (2018)', harga: 142000000, kml: 16, bbm: 'pertalite', tangki: 35, kursi: 7, muat: 70, kelebihan: 'LCGC 5+2 termurah, lincah untuk pemula GoCar (6 pnp)' },
      { id: 'wagonr', tahun: 2019, bulanRilis: 1, kelas: 'keluarga', bentuk: 'hatch', nama: 'Suzuki Karimun Wagon R GS (2019)', harga: 148000000, kml: 18, bbm: 'pertalite', tangki: 35, kursi: 5, muat: 55, kelebihan: 'City car atap tinggi & super irit 18 km/L (4 pnp)' },
      { id: 'confero19', tahun: 2019, bulanRilis: 1, kelas: 'keluarga', bentuk: 'mpv', nama: 'Wuling Confero S ACT 1.5 (2019)', harga: 194000000, kml: 13, bbm: 'pertalite', tangki: 42, kursi: 8, muat: 105, kelebihan: 'MPV harga terjangkau muat 7 penumpang lega dengan AC double (7 pnp)' },
      { id: 'sirion18', tahun: 2018, bulanRilis: 1, kelas: 'keluarga', bentuk: 'hatch', nama: 'Daihatsu All New Sirion 1.3 AT (2018)', harga: 198000000, kml: 15, bbm: 'pertalite', tangki: 36, kursi: 5, muat: 55, kelebihan: 'Hatchback CBU Malaysia fitur lengkap & kabin lega (4 pnp)' },
      { id: 'luxio19', tahun: 2019, bulanRilis: 1, kelas: 'keluarga', bentuk: 'van', nama: 'Daihatsu Luxio 1.5 X AT (2019)', harga: 224000000, kml: 12, bbm: 'pertalite', tangki: 43, kursi: 8, muat: 140, kelebihan: 'Minivan pintu geser lega, andalan travel ekonomis (7 pnp)' },
      { id: 'baleno20', tahun: 2020, bulanRilis: 1, kelas: 'keluarga', bentuk: 'hatch', nama: 'Suzuki New Baleno Hatchback AT (2020)', harga: 233000000, kml: 16, bbm: 'pertamax', tangki: 37, kursi: 5, muat: 60, kelebihan: 'Hatchback dewasa bertenaga K14B & lampu proyektor LED (4 pnp)' },
      { id: 'glory560', tahun: 2019, bulanRilis: 1, kelas: 'keluarga', bentuk: 'suv', nama: 'DFSK Glory 560 1.5 Turbo CVT (2019)', harga: 239000000, kml: 13, bbm: 'pertamax', tangki: 50, kursi: 7, muat: 95, kelebihan: 'SUV turbo 7-seater harga miring (6 pnp)' },
      { id: 'mobilio19', tahun: 2019, bulanRilis: 1, kelas: 'keluarga', bentuk: 'mpv', nama: 'Honda Mobilio RS CVT (2019)', harga: 248000000, kml: 15, bbm: 'pertamax', tangki: 42, kursi: 7, muat: 95, kelebihan: 'LMPV sporty Honda, tarikan ringan & irit (6 pnp)' },
      { id: 'cortez19', tahun: 2019, bulanRilis: 1, kelas: 'keluarga', bentuk: 'mpv', nama: 'Wuling Cortez CT 1.5T Lux+ (2019)', harga: 282000000, kml: 12, bbm: 'pertamax', tangki: 52, kursi: 7, muat: 115, kelebihan: 'MPV medium ber-sunroof & captain seat nyaman (6 pnp)' },
      { id: 'sienta19', tahun: 2019, bulanRilis: 1, kelas: 'keluarga', bentuk: 'mpv', nama: 'Toyota Sienta Q CVT (2019)', harga: 302000000, kml: 15, bbm: 'pertamax', tangki: 42, kursi: 7, muat: 100, kelebihan: 'MPV pintu geser elektrik praktis di parkiran sempit (6 pnp)' },
      { id: 'mazda2_19', tahun: 2019, bulanRilis: 1, kelas: 'keluarga', bentuk: 'hatch', nama: 'Mazda 2 GT Skyactiv (2019)', harga: 305000000, kml: 16, bbm: 'pertamax', tangki: 44, kursi: 5, muat: 55, kelebihan: 'Hatchback premium rasa berkendara tajam & HUD (4 pnp)' },
      { id: 'trax19', tahun: 2019, bulanRilis: 1, kelas: 'keluarga', bentuk: 'suv', nama: 'Chevrolet Trax 1.4 Turbo Premier (2019)', harga: 318000000, kml: 14, bbm: 'pertamax', tangki: 53, kursi: 5, muat: 80, kelebihan: 'Compact SUV Amerika dengan sunroof & 6 airbag (4 pnp)' },
      { id: 'serena19', tahun: 2019, bulanRilis: 1, kelas: 'keluarga', bentuk: 'van', nama: 'Nissan All New Serena C27 HWS (2019)', harga: 465000000, kml: 12, bbm: 'pertamax', tangki: 60, kursi: 7, muat: 130, kelebihan: 'High-roof MPV pintu geser sensor kaki & kabin super lega (6 pnp)' },
      { id: 'grandsedona19', tahun: 2019, bulanRilis: 1, kelas: 'keluarga', bentuk: 'van', nama: 'Kia Grand Sedona 2.2 CRDi Diesel (2019)', harga: 625000000, kml: 12, bbm: 'solar', tangki: 80, kursi: 11, muat: 165, kelebihan: 'MPV diesel raksasa 11-seater untuk travel antarprovinsi (10 pnp)' },
      /* Mobil Mewah (2018–2020) */
      { id: 'eclipsecross', tahun: 2019, bulanRilis: 1, kelas: 'mewah', bentuk: 'suv', nama: 'Mitsubishi Eclipse Cross 1.5T (2019)', harga: 478000000, kml: 13, bbm: 'pertamax', tangki: 63, kursi: 5, muat: 85, kelebihan: 'Coupe-SUV Jepang bertenaga MIVEC Turbo & panoramic roof (4 pnp)' },
      { id: 'xtrail19', tahun: 2019, bulanRilis: 1, kelas: 'mewah', bentuk: 'suv', nama: 'Nissan X-Trail 2.5 VL Facelift (2019)', harga: 530000000, kml: 12, bbm: 'pertamax', tangki: 60, kursi: 7, muat: 105, kelebihan: 'SUV nyaman dengan kamera 360° & ProPILOT (6 pnp)' },
      { id: 'forester19', tahun: 2019, bulanRilis: 1, kelas: 'mewah', bentuk: 'suv', nama: 'Subaru Forester 2.0i-S EyeSight AWD (2019)', harga: 560000000, kml: 12, bbm: 'pertamax', tangki: 63, kursi: 5, muat: 100, kelebihan: 'Symmetrical AWD tangguh segala cuaca & mesin Boxer stabil (4 pnp)' },
      { id: 'cx5_19', tahun: 2019, bulanRilis: 1, kelas: 'mewah', bentuk: 'suv', nama: 'Mazda CX-5 Elite Skyactiv-G (2019)', harga: 588000000, kml: 13, bbm: 'pertamax', tangki: 56, kursi: 5, muat: 95, kelebihan: 'SUV kelas Luxe bermaterial kulit Nappa & audio Bose (4 pnp)' },
      { id: 'tiguan19', tahun: 2019, bulanRilis: 1, kelas: 'mewah', bentuk: 'suv', nama: 'Volkswagen Tiguan Allspace 1.4 TSI (2019)', harga: 645000000, kml: 13, bbm: 'pertamax', tangki: 58, kursi: 7, muat: 110, kelebihan: 'SUV Jerman 7-seater kokoh khas Eropa (6 pnp)' },
      { id: 'bmwx1_19', tahun: 2019, bulanRilis: 1, kelas: 'mewah', bentuk: 'suv', nama: 'BMW X1 sDrive18i xLine (2019)', harga: 739000000, kml: 14, bbm: 'pertamax', tangki: 51, kursi: 5, muat: 90, kelebihan: 'SAV kompak Eropa nyaman & irit untuk eksekutif (4 pnp)' },
      { id: 'minicooper19', tahun: 2019, bulanRilis: 1, kelas: 'mewah', bentuk: 'hatch', nama: 'MINI Cooper S 3-Door Turbo (2019)', harga: 765000000, kml: 14, bbm: 'turbo', tangki: 44, kursi: 4, muat: 45, kelebihan: 'Hot hatch ikonik Inggris dengan go-kart handling lincah (3 pnp)' },
      { id: 'golfgti19', tahun: 2019, bulanRilis: 1, kelas: 'mewah', bentuk: 'hatch', nama: 'Volkswagen Golf GTI Mk7.5 (2019)', harga: 780000000, kml: 13, bbm: 'turbo', tangki: 50, kursi: 5, muat: 60, kelebihan: 'Hot hatch Jerman 230 HP dengan transmisi DSG secepat kilat (4 pnp)' },
      { id: 'cx9_19', tahun: 2019, bulanRilis: 1, kelas: 'mewah', bentuk: 'suv', nama: 'Mazda CX-9 AWD 2.5 Turbo (2019)', harga: 898000000, kml: 10, bbm: 'pertamax', tangki: 74, kursi: 7, muat: 120, kelebihan: 'SUV flagship 3-baris mewah, senyap & bertenaga turbo (6 pnp)' },
      { id: 'lexusux19', tahun: 2019, bulanRilis: 1, kelas: 'mewah', bentuk: 'suv', nama: 'Lexus UX 250h Hybrid Luxury (2019)', harga: 960000000, kml: 20, bbm: 'pertamax', tangki: 43, kursi: 5, muat: 75, kelebihan: 'Crossover mewah Lexus super irit 20 km/L & ultra senyap (4 pnp)' },
      { id: 'mercc300', tahun: 2019, bulanRilis: 1, kelas: 'mewah', bentuk: 'sedan', nama: 'Mercedes-Benz C 300 AMG Line (2019)', harga: 985000000, kml: 13, bbm: 'turbo', tangki: 66, kursi: 5, muat: 60, kelebihan: 'Sedan sport Jerman elegan dengan panel instrumen digital (4 pnp)' },
      { id: 'audiq5_19', tahun: 2019, bulanRilis: 1, kelas: 'mewah', bentuk: 'suv', nama: 'Audi Q5 2.0 TFSI Quattro (2019)', harga: 1090000000, kml: 11, bbm: 'turbo', tangki: 70, kursi: 5, muat: 100, kelebihan: 'SUV mewah Audi Virtual Cockpit & penggerak Quattro (4 pnp)' },
      { id: 'bmw530i', tahun: 2019, bulanRilis: 1, kelas: 'mewah', bentuk: 'sedan', nama: 'BMW 530i M Sport (2019)', harga: 1280000000, kml: 13, bbm: 'turbo', tangki: 68, kursi: 5, muat: 65, kelebihan: 'Sedan bisnis seri-5 252 HP dengan fitur semi-otonom (4 pnp)' },
      { id: 'merce300', tahun: 2019, bulanRilis: 1, kelas: 'mewah', bentuk: 'sedan', nama: 'Mercedes-Benz E 300 AMG Line (2019)', harga: 1350000000, kml: 12, bbm: 'turbo', tangki: 66, kursi: 5, muat: 65, kelebihan: 'Sedan eksekutif E-Class berlayar ganda 12,3 inci & ambient light (4 pnp)' },
      /* Mobil Sultan & Supercar Eropa (2018–2020) */
      { id: 'bmwz4_19', tahun: 2019, bulanRilis: 1, kelas: 'sultan', bentuk: 'sport', nama: 'BMW Z4 sDrive30i M Sport (2019)', harga: 1550000000, kml: 12, bbm: 'turbo', tangki: 52, kursi: 2, muat: 25, kelebihan: 'Roadster atap terbuka Jerman bergaya sporty & lincah (1 pnp)' },
      { id: 'macans19', tahun: 2019, bulanRilis: 1, kelas: 'sultan', bentuk: 'suv', nama: 'Porsche Macan S 3.0 V6 Turbo (2019)', harga: 2150000000, kml: 10, bbm: 'turbo', tangki: 75, kursi: 5, muat: 95, kelebihan: 'SUV Porsche berjiwa sportcar dengan akselerasi 5,1 detik (4 pnp)' },
      { id: 'cayman718', tahun: 2019, bulanRilis: 1, kelas: 'sultan', bentuk: 'sport', nama: 'Porsche 718 Cayman GTS (2019)', harga: 2450000000, kml: 10, bbm: 'turbo', tangki: 64, kursi: 2, muat: 25, kelebihan: 'Sportcar mid-engine Jerman 365 HP berhandling sempurna (1 pnp)' },
      { id: 'bmwm4_19', tahun: 2019, bulanRilis: 1, kelas: 'sultan', bentuk: 'sport', nama: 'BMW M4 Competition Coupe (2019)', harga: 2480000000, kml: 9, bbm: 'turbo', tangki: 60, kursi: 4, muat: 40, kelebihan: 'Coupe buas 450 HP TwinPower Turbo khas divisi M (3 pnp)' },
      { id: 'mercs450', tahun: 2019, bulanRilis: 1, kelas: 'sultan', bentuk: 'sedan', nama: 'Mercedes-Benz S 450 L AMG Line (2019)', harga: 2680000000, kml: 10, bbm: 'turbo', tangki: 70, kursi: 5, muat: 70, kelebihan: 'Limousine flagship Mercy dengan jok pijat eksekutif & AIRMATIC (4 pnp)' },
      { id: 'panamera19', tahun: 2019, bulanRilis: 1, kelas: 'sultan', bentuk: 'sedan', nama: 'Porsche Panamera 4 E-Hybrid (2019)', harga: 3650000000, kml: 16, bbm: 'turbo', tangki: 80, kursi: 4, muat: 55, kelebihan: 'Sedan sport 4-pintu Porsche 462 HP dengan mode listrik senyap (3 pnp)' },
      { id: 'bmwi8_19', tahun: 2019, bulanRilis: 1, kelas: 'sultan', bentuk: 'sport', nama: 'BMW i8 Roadster Hybrid (2019)', harga: 4150000000, kml: 18, bbm: 'turbo', tangki: 42, kursi: 2, muat: 20, kelebihan: 'Sportcar futuristik pintu kupu-kupu plug-in hybrid ikonik (1 pnp)' },
      { id: 'taycan20', tahun: 2020, bulanRilis: 1, kelas: 'sultan', bentuk: 'sedan', nama: 'Porsche Taycan Turbo S (EV 2020)', harga: 4850000000, kml: 5.5, bbm: 'listrik', tangki: 93.4, kursi: 4, muat: 50, kelebihan: 'Supercar listrik 761 HP 0-100 km/j 2,8 detik! (~412 km/cas · 3 pnp)' },
      { id: 'rangerover19', tahun: 2019, bulanRilis: 1, kelas: 'sultan', bentuk: 'suv', nama: 'Range Rover Autobiography LWB 5.0 V8 (2019)', harga: 4900000000, kml: 7, bbm: 'turbo', tangki: 104, kursi: 5, muat: 120, kelebihan: 'SUV kerajaan Inggris super mewah, tangki 104 L & tangguh banjir (4 pnp)' },
      { id: 'astonvantage', tahun: 2019, bulanRilis: 1, kelas: 'sultan', bentuk: 'sport', nama: 'Aston Martin Vantage 4.0 V8 (2019)', harga: 5800000000, kml: 8, bbm: 'turbo', tangki: 73, kursi: 2, muat: 25, kelebihan: 'Grand Tourer Inggris 510 HP elegan bergaya James Bond (1 pnp)' },
      { id: 'amggtr', tahun: 2019, bulanRilis: 1, kelas: 'sultan', bentuk: 'sport', nama: 'Mercedes-AMG GT R Pro V8 (2019)', harga: 6200000000, kml: 8, bbm: 'turbo', tangki: 75, kursi: 2, muat: 25, kelebihan: 'Monster sirkuit Nurburgring bermesin V8 Biturbo 585 HP (1 pnp)' },
      { id: 'audir8_19', tahun: 2019, bulanRilis: 1, kelas: 'sultan', bentuk: 'sport', nama: 'Audi R8 V10 Performance Quattro (2019)', harga: 7500000000, kml: 7, bbm: 'turbo', tangki: 83, kursi: 2, muat: 20, kelebihan: 'Supercar mid-engine V10 5.2L N/A 620 HP raungan memukau (1 pnp)' },
      { id: 'urus19', tahun: 2019, bulanRilis: 1, kelas: 'sultan', bentuk: 'suv', nama: 'Lamborghini Urus 4.0 V8 Biturbo (2019)', harga: 8500000000, kml: 7, bbm: 'turbo', tangki: 85, kursi: 5, muat: 105, kelebihan: 'Super-SUV Italia 650 HP tercepat 305 km/j, kebal banjir & bergengsi (4 pnp)' },
      { id: 'bentleymul', tahun: 2019, bulanRilis: 1, kelas: 'sultan', bentuk: 'sport', nama: 'Bentley Continental GT W12 (2019)', harga: 8800000000, kml: 7, bbm: 'turbo', tangki: 90, kursi: 4, muat: 50, kelebihan: 'Grand Tourer Inggris bermesin W12 635 HP & kabin kayu walnut (3 pnp)' },
      { id: 'portofino19', tahun: 2019, bulanRilis: 1, kelas: 'sultan', bentuk: 'sport', nama: 'Ferrari Portofino V8 GT (2019)', harga: 9200000000, kml: 8, bbm: 'turbo', tangki: 80, kursi: 4, muat: 30, kelebihan: 'Ferrari hard-top convertible V8 Twin-Turbo 600 HP konfigurasi 2+2 GT (3 pnp)' },
      { id: 'huracanevo', tahun: 2019, bulanRilis: 1, kelas: 'sultan', bentuk: 'sport', nama: 'Lamborghini Huracan EVO V10 (2019)', harga: 9800000000, kml: 7, bbm: 'turbo', tangki: 80, kursi: 2, muat: 20, kelebihan: 'Supercar Italia V10 640 HP penggerak AWD, top speed 325 km/j! (1 pnp)' },
      { id: 'mclaren720s', tahun: 2019, bulanRilis: 1, kelas: 'sultan', bentuk: 'sport', nama: 'McLaren 720S Coupe (2019)', harga: 11500000000, kml: 7, bbm: 'turbo', tangki: 72, kursi: 2, muat: 20, kelebihan: 'Supercar Inggris sasis karbon & pintu dihedral 720 HP (1 pnp)' },
      { id: 'ferrarif8', tahun: 2020, bulanRilis: 1, kelas: 'sultan', bentuk: 'sport', nama: 'Ferrari F8 Tributo V8 (2020)', harga: 12800000000, kml: 7, bbm: 'turbo', tangki: 78, kursi: 2, muat: 20, kelebihan: 'Ferrari V8 mid-engine 720 HP penghargaan desain terbaik 2020 (1 pnp)' },
      { id: 'ferrari488pista', tahun: 2019, bulanRilis: 1, kelas: 'sultan', bentuk: 'sport', nama: 'Ferrari 488 Pista V8 Twin-Turbo (2019)', harga: 14200000000, kml: 7, bbm: 'turbo', tangki: 78, kursi: 2, muat: 20, kelebihan: 'Ferrari edisi trek ringan dengan livery balap Maranello (1 pnp)' },
      { id: 'cullinan19', tahun: 2019, bulanRilis: 1, kelas: 'sultan', bentuk: 'suv', nama: 'Rolls-Royce Cullinan Black Badge (2019)', harga: 16800000000, kml: 6, bbm: 'turbo', tangki: 100, kursi: 5, muat: 115, kelebihan: 'SUV ultra-mewah V12 Twin-Turbo paling prestisius di dunia (4 pnp)' },
      { id: 'aventadorsvj', tahun: 2019, bulanRilis: 1, kelas: 'sultan', bentuk: 'sport', nama: 'Lamborghini Aventador SVJ V12 (2019)', harga: 18500000000, kml: 5, bbm: 'turbo', tangki: 90, kursi: 2, muat: 18, kelebihan: 'Hypercar V12 770 HP pintu gunting + aerodinamika aktif ALA 2.0 (1 pnp)' },
      { id: 'phantom19', tahun: 2019, bulanRilis: 1, kelas: 'sultan', bentuk: 'sedan', nama: 'Rolls-Royce Phantom VIII Extended (2019)', harga: 22000000000, kml: 6, bbm: 'turbo', tangki: 100, kursi: 4, muat: 70, kelebihan: 'Puncak kemewahan otomotif dunia: plafon bintang & tarif VVIP tertinggi! (3 pnp)' },
      /* P550: Mobil Baru Maksimal Keluaran 2020 Indonesia */
      { id: 'karimun20', tahun: 2020, bulanRilis: 10, kelas: 'keluarga', bentuk: 'hatch', nama: 'Suzuki Karimun Wagon R 50th Anniversary (2020)', harga: 151000000, kml: 18, bbm: 'pertalite', tangki: 35, kursi: 5, muat: 55, kelebihan: 'LCGC edisi spesial 50 tahun Suzuki Indonesia, super irit 18 km/L (4 pnp)' },
      { id: 'kicks20', tahun: 2020, bulanRilis: 9, kelas: 'mewah', bentuk: 'suv', nama: 'Nissan Kicks e-POWER (2020)', harga: 451000000, kml: 21, bbm: 'pertamax', tangki: 41, kursi: 5, muat: 85, kelebihan: 'SUV Hybrid sensasi mobil listrik tanpa colok charger, super irit 21 km/L (4 pnp)' },
      { id: 'corollaaltis20', tahun: 2020, bulanRilis: 1, kelas: 'mewah', bentuk: 'sedan', nama: 'Toyota All New Corolla Altis V (2020)', harga: 495000000, kml: 15, bbm: 'pertamax', tangki: 50, kursi: 5, muat: 65, kelebihan: 'Sedan eksekutif TNGA nyaman, senyap & stabil di tol (4 pnp)' },
      { id: 'mux20', tahun: 2020, bulanRilis: 1, kelas: 'mewah', bentuk: 'suv', nama: 'Isuzu mu-X i-Series 2.5 Diesel (2020)', harga: 498000000, kml: 12, bbm: 'solar', tangki: 65, kursi: 7, muat: 115, kelebihan: 'SUV 7-seater bermesin diesel Isuzu bandel, kebal banjir & irit Biosolar (6 pnp)' },
      { id: 'civichb20', tahun: 2020, bulanRilis: 2, kelas: 'mewah', bentuk: 'hatch', nama: 'Honda Civic Hatchback RS Turbo (2020)', harga: 505000000, kml: 14, bbm: 'pertamax', tangki: 47, kursi: 5, muat: 60, kelebihan: 'Hatchback turbo sporty 173 PS berkarisma tinggi (4 pnp)' },
      /* P613 (Tahap 7): Mobil Regional Dunia (Eropa, Malaysia, India, Jepang, Korea, Tiongkok, Vietnam, Turki) */
      { id: 'vw_golf8', tahun: 2020, bulanRilis: 1, kelas: 'keluarga', bentuk: 'hatch', asal: 'de', pasar: ['eu', 'gb', 'me', 'jp'], nama: 'Volkswagen Golf 8 1.5 eTSI (Jerman)', harga: 520000000, kml: 18, bbm: 'pertamax', tangki: 50, kursi: 5, muat: 70, kelebihan: 'Hatchback sejuta umat Eropa, kokpit digital & stabil di Autobahn (4 pnp)' },
      { id: 'vw_passat', tahun: 2020, bulanRilis: 1, kelas: 'mewah', bentuk: 'sedan', asal: 'de', pasar: ['eu', 'gb', 'me'], nama: 'Volkswagen Passat Variant 2.0 TDI (Jerman)', harga: 680000000, kml: 19, bbm: 'solar', tangki: 66, kursi: 5, muat: 110, kelebihan: 'Station wagon diesel favorit travel & keluarga Eropa, bagasi super luas (4 pnp)' },
      { id: 'vw_id4', tahun: 2021, bulanRilis: 3, kelas: 'mewah', bentuk: 'suv', asal: 'de', pasar: ['eu', 'gb', 'cn', 'us'], nama: 'Volkswagen ID.4 Pro EV (Jerman)', harga: 790000000, kml: 6.8, bbm: 'listrik', tangki: 77, kursi: 5, muat: 95, kelebihan: 'SUV listrik murni Jerman (~520 km/cas · 4 pnp)' },
      { id: 'merc_c200', tahun: 2020, bulanRilis: 1, kelas: 'mewah', bentuk: 'sedan', asal: 'de', pasar: ['eu', 'gb', 'me', 'us', 'jp', 'kr', 'sg'], nama: 'Mercedes-Benz C 200 Avantgarde (Jerman)', harga: 995000000, kml: 14, bbm: 'turbo', tangki: 66, kursi: 5, muat: 65, kelebihan: 'Sedan eksekutif Stuttgart nyaman, senyap & bergengsi di seluruh Eropa (4 pnp)' },
      { id: 'audi_a4', tahun: 2020, bulanRilis: 1, kelas: 'mewah', bentuk: 'sedan', asal: 'de', pasar: ['eu', 'gb', 'me', 'us', 'jp', 'kr'], nama: 'Audi A4 40 TFSI S-Line (Jerman)', harga: 940000000, kml: 14, bbm: 'turbo', tangki: 54, kursi: 5, muat: 65, kelebihan: 'Sedan premium Ingolstadt Virtual Cockpit & pengendalian presisi (4 pnp)' },
      { id: 'sprinter_van', tahun: 2020, bulanRilis: 1, kelas: 'keluarga', bentuk: 'van', asal: 'de', pasar: ['eu', 'gb', 'me', 'us'], nama: 'Mercedes-Benz Sprinter Tourer 316 CDI (Jerman)', harga: 1120000000, kml: 11, bbm: 'solar', tangki: 71, kursi: 12, muat: 190, kelebihan: 'Raja travel & shuttle antarnegara Eropa! Muat 11 penumpang + 1 supir' },
      { id: 'skoda_octavia', tahun: 2020, bulanRilis: 2, kelas: 'keluarga', bentuk: 'sedan', asal: 'cz', pasar: ['eu', 'gb', 'in'], nama: 'Škoda Octavia 1.5 TSI Combi (Ceko)', harga: 465000000, kml: 18, bbm: 'pertamax', tangki: 45, kursi: 5, muat: 105, kelebihan: 'Mobil taksi & travel paling laris Eropa Tengah, irit & bagasi raksasa (4 pnp)' },
      { id: 'peugeot_208', tahun: 2020, bulanRilis: 1, kelas: 'keluarga', bentuk: 'hatch', asal: 'fr', pasar: ['eu', 'gb', 'me', 'my'], nama: 'Peugeot 208 Allure 1.2 PureTech (Prancis)', harga: 385000000, kml: 19, bbm: 'pertamax', tangki: 44, kursi: 5, muat: 55, kelebihan: 'Car of the Year Eropa 2020 dari Prancis, i-Cockpit 3D stylish & irit (4 pnp)' },
      { id: 'renault_clio', tahun: 2020, bulanRilis: 1, kelas: 'keluarga', bentuk: 'hatch', asal: 'fr', pasar: ['eu', 'gb', 'tr'], nama: 'Renault Clio V E-Tech Hybrid (Prancis)', harga: 375000000, kml: 22, bbm: 'pertamax', tangki: 39, kursi: 5, muat: 55, kelebihan: 'Hatchback hybrid terlaris Prancis, super hemat 22 km/L di kota Eropa (4 pnp)' },
      { id: 'fiat_500e', tahun: 2020, bulanRilis: 10, kelas: 'keluarga', bentuk: 'hatch', asal: 'it', pasar: ['eu', 'gb', 'jp'], nama: 'Fiat 500e La Prima EV (Italia)', harga: 490000000, kml: 7.6, bbm: 'listrik', tangki: 42, kursi: 4, muat: 40, kelebihan: 'City car listrik retro ikonik Italia bebas zona emisi kota Eropa (~320 km/cas · 3 pnp)' },
      { id: 'alfa_giulia', tahun: 2020, bulanRilis: 1, kelas: 'mewah', bentuk: 'sedan', asal: 'it', pasar: ['eu', 'gb', 'us', 'jp'], nama: 'Alfa Romeo Giulia Veloce 2.0T (Italia)', harga: 1050000000, kml: 12, bbm: 'turbo', tangki: 58, kursi: 5, muat: 55, kelebihan: 'Sedan sport Italia 280 HP berkarisma tinggi dengan handling tajam (4 pnp)' },
      { id: 'volvo_xc60', tahun: 2020, bulanRilis: 1, kelas: 'mewah', bentuk: 'suv', asal: 'se', pasar: ['eu', 'gb', 'us', 'me', 'jp', 'cn'], nama: 'Volvo XC60 T8 Recharge AWD (Swedia)', harga: 1180000000, kml: 18, bbm: 'pertamax', tangki: 71, kursi: 5, muat: 100, kelebihan: 'SUV teraman dari Swedia, tangguh di salju & musim dingin ekstrem (4 pnp)' },
      { id: 'seat_leon', tahun: 2020, bulanRilis: 4, kelas: 'keluarga', bentuk: 'hatch', asal: 'es', pasar: ['eu', 'gb'], nama: 'SEAT León 1.5 TSI FR (Spanyol)', harga: 445000000, kml: 17, bbm: 'pertamax', tangki: 45, kursi: 5, muat: 65, kelebihan: 'Hatchback sporty Barcelona berbasis MQB Evo, lincah & hemat BBM (4 pnp)' },
      { id: 'dacia_duster', tahun: 2020, bulanRilis: 1, kelas: 'keluarga', bentuk: 'suv', asal: 'ro', pasar: ['eu', 'gb', 'tr'], nama: 'Dacia Duster 1.5 Blue dCi (Rumania)', harga: 325000000, kml: 19, bbm: 'solar', tangki: 50, kursi: 5, muat: 90, kelebihan: 'SUV paling terjangkau & tangguh di Eropa, favorit jalan pegunungan (4 pnp)' },
      { id: 'landrover_def', tahun: 2020, bulanRilis: 5, kelas: 'sultan', bentuk: 'suv', asal: 'gb', pasar: ['eu', 'gb', 'me', 'us', 'jp'], nama: 'Land Rover Defender 110 D250 (Inggris)', harga: 1950000000, kml: 11, bbm: 'solar', tangki: 89, kursi: 7, muat: 130, kelebihan: 'SUV off-road mewah Inggris tangki 89 L, kebal banjir & salju (6 pnp)' },
      { id: 'perodua_myvi', tahun: 2020, bulanRilis: 1, kelas: 'keluarga', bentuk: 'hatch', asal: 'my', pasar: ['my', 'bn', 'sg'], nama: 'Perodua Myvi 1.5 AV (Malaysia)', harga: 195000000, kml: 18, bbm: 'pertalite', tangki: 36, kursi: 5, muat: 55, kelebihan: 'King of the Road Malaysia! Hatchback nasional gesit, irit & dilengkapi ASA (4 pnp)' },
      { id: 'perodua_alza', tahun: 2022, bulanRilis: 7, kelas: 'keluarga', bentuk: 'mpv', asal: 'my', pasar: ['my', 'bn'], nama: 'Perodua Alza 1.5 AV 7-Seater (Malaysia)', harga: 255000000, kml: 17, bbm: 'pertalite', tangki: 43, kursi: 7, muat: 100, kelebihan: 'MPV keluarga terlaris Malaysia berbasis DNGA, kabin luas & irit (6 pnp)' },
      { id: 'proton_saga', tahun: 2020, bulanRilis: 1, kelas: 'keluarga', bentuk: 'sedan', asal: 'my', pasar: ['my', 'bn', 'pk', 'bd'], nama: 'Proton Saga 1.3 Premium (Malaysia)', harga: 148000000, kml: 16, bbm: 'pertalite', tangki: 40, kursi: 5, muat: 65, kelebihan: 'Sedan nasional Malaysia paling terjangkau untuk e-hailing & harian (4 pnp)' },
      { id: 'proton_x50', tahun: 2020, bulanRilis: 10, kelas: 'keluarga', bentuk: 'suv', asal: 'my', pasar: ['my', 'bn', 'th'], nama: 'Proton X50 1.5 TGDi Flagship (Malaysia)', harga: 365000000, kml: 15, bbm: 'pertamax', tangki: 45, kursi: 5, muat: 85, kelebihan: 'SUV Turbo Malaysia dengan ADAS Level 2 & panoramic sunroof (4 pnp)' },
      { id: 'tata_punch', tahun: 2021, bulanRilis: 10, kelas: 'keluarga', bentuk: 'suv', asal: 'in', pasar: ['in', 'np', 'bt'], nama: 'Tata Punch Creative (India)', harga: 155000000, kml: 19, bbm: 'pertalite', tangki: 37, kursi: 5, muat: 65, kelebihan: 'Micro-SUV India bintang 5 keselamatan Global NCAP, tangguh di jalan rusak (4 pnp)' },
      { id: 'tata_nexon', tahun: 2020, bulanRilis: 1, kelas: 'keluarga', bentuk: 'suv', asal: 'in', pasar: ['in', 'np', 'lk', 'bd', 'bt'], nama: 'Tata Nexon XZ+ Turbo (India)', harga: 215000000, kml: 17, bbm: 'pertalite', tangki: 44, kursi: 5, muat: 80, kelebihan: 'Compact SUV terlaris India berdesain kokoh & sangat tahan banting (4 pnp)' },
      { id: 'mahindra_thar', tahun: 2020, bulanRilis: 10, kelas: 'mewah', bentuk: 'suv', asal: 'in', pasar: ['in', 'np', 'bt'], nama: 'Mahindra Thar 4×4 Diesel (India)', harga: 295000000, kml: 14, bbm: 'solar', tangki: 57, kursi: 4, muat: 70, kelebihan: 'Jip off-road 4×4 ikonik India siap libas pegunungan Himalaya & banjir (3 pnp)' },
      { id: 'mahindra_xuv700', tahun: 2021, bulanRilis: 9, kelas: 'mewah', bentuk: 'suv', asal: 'in', pasar: ['in', 'np', 'lk'], nama: 'Mahindra XUV700 AX7 7-Seater (India)', harga: 385000000, kml: 14, bbm: 'solar', tangki: 60, kursi: 7, muat: 110, kelebihan: 'SUV flagship 7-seater India mesin mHawk 185 HP & layar ganda (6 pnp)' },
      { id: 'maruti_swift', tahun: 2020, bulanRilis: 1, kelas: 'keluarga', bentuk: 'hatch', asal: 'in', pasar: ['in', 'np', 'lk', 'bd'], nama: 'Maruti Suzuki Swift ZXi (India)', harga: 158000000, kml: 22, bbm: 'pertalite', tangki: 37, kursi: 5, muat: 55, kelebihan: 'Hatchback terpopuler India super irit 22 km/L & perawatan murah (4 pnp)' },
      { id: 'honda_nbox', tahun: 2020, bulanRilis: 1, kelas: 'keluarga', bentuk: 'mpv', asal: 'jp', pasar: ['jp'], nama: 'Honda N-BOX Custom Kei Car (Jepang)', harga: 235000000, kml: 21, bbm: 'pertalite', tangki: 27, kursi: 4, muat: 65, kelebihan: 'Kei Car terlaris di Jepang, pintu geser elektrik & pajak sangat murah di Jepang (3 pnp)' },
      { id: 'toyota_crown', tahun: 2022, bulanRilis: 9, kelas: 'mewah', bentuk: 'sedan', asal: 'jp', pasar: ['jp', 'us', 'me', 'cn'], nama: 'Toyota Crown Crossover Hybrid (Jepang)', harga: 760000000, kml: 21, bbm: 'pertamax', tangki: 55, kursi: 5, muat: 70, kelebihan: 'Sedan-crossover flagship legendaris Jepang Hybrid e-Four mewah (4 pnp)' },
      { id: 'kia_carnival', tahun: 2021, bulanRilis: 5, kelas: 'mewah', bentuk: 'van', asal: 'kr', pasar: ['kr', 'us', 'me', 'asean'], nama: 'Kia Carnival Hi-Limousine 9-Seater (Korea)', harga: 895000000, kml: 12, bbm: 'solar', tangki: 72, kursi: 9, muat: 155, kelebihan: 'MPV premium 9-seater Korea paling laris untuk travel VIP (8 pnp)' },
      { id: 'geely_coolray', tahun: 2020, bulanRilis: 1, kelas: 'keluarga', bentuk: 'suv', asal: 'cn', pasar: ['cn', 'ph', 'me', 'kz', 'uz'], nama: 'Geely Coolray Sport Turbo (Tiongkok)', harga: 295000000, kml: 15, bbm: 'pertamax', tangki: 45, kursi: 5, muat: 80, kelebihan: 'Compact SUV Turbo 177 HP populer di Tiongkok, Filipina, Timur Tengah & Asia Tengah (4 pnp)' },
      { id: 'vinfast_vf8', tahun: 2022, bulanRilis: 9, kelas: 'mewah', bentuk: 'suv', asal: 'vn', pasar: ['vn', 'us', 'eu', 'id'], nama: 'VinFast VF 8 Eco EV (Vietnam)', harga: 620000000, kml: 5.5, bbm: 'listrik', tangki: 82, kursi: 5, muat: 95, kelebihan: 'SUV listrik global asal Vietnam tenaga 349 HP (~450 km/cas · 4 pnp)' },
      { id: 'togg_t10x', tahun: 2023, bulanRilis: 4, kelas: 'mewah', bentuk: 'suv', asal: 'tr', pasar: ['tr', 'eu'], nama: 'Togg T10X V2 Long Range EV (Turki)', harga: 780000000, kml: 5.9, bbm: 'listrik', tangki: 88.5, kursi: 5, muat: 95, kelebihan: 'SUV listrik nasional Turki desain Pininfarina (~523 km/cas · 4 pnp)' }
    ],
    /* kredit mobil (perkiraan): bunga flat sekitar 5% setahun + asuransi all risk sekitar 2% setahun */
    kreditMobil: { dp: [0.2, 0.25, 0.3], tenor: [12, 24, 36, 48, 60], bungaFlat: 0.0042, asuransi: 0.0017, dendaHarian: 0.005, tarikSetelahBulan: 2, leasing: 'Leasing mobil' },
    /* perawatan mobil (irit & awet); SWDKLLJ mobil pribadi Rp143.000 setahun; servis tiap 25.000 km, ban 4 roda ±90.000 km */
    rawatMobil: { servisKm: 25000, servis: 1200000, banKm: 90000, banHarga: { pikap: 2800000, keluarga: 4200000, mewah: 7800000, sultan: 12500000 }, pkb: 0.015, swdkllj: 143000, dendaPajak: 0.02 },
    solar: 6800, /* Biosolar subsidi */

    /* ojek online (sisi pengemudi). Potongan aplikasi 8% mulai 1 Juli 2026 (Perpres 27/2026).
       Zona I (Sumatera, Jawa selain Jabodetabek): tarif awal Rp8.000–10.000, lanjutan Rp2.500/km (Metro TV, Juli 2026).
       Zona II (Jabodetabek): Rp2.600–2.700/km, minimal Rp13.000–13.500 (KP 564/2022). Frekuensi order: setelan */
    /* bisnis mobil: GoCar/GrabCar dalam kota, Travel antarkota (tarif per penumpang), & Jasa Angkutan pikap */
    bisnisMobil: {
      potonganCar: 0.2,
      kaliTarifCar: 1.6,
      kapasitas: { hatch: 4, sedan: 4, sport: 2, mpv: 7, suv: 7, van: 7, pikap: 0 },
      ruteTravel: {
        medan: [
          { id: 'mdn-parapat', tujuan: 'Danau Toba / Parapat', km: 175, ongkos: 200000, jam: 4 },
          { id: 'mdn-pekanbaru', tujuan: 'Pekanbaru', km: 620, ongkos: 450000, jam: 10 },
          { id: 'mdn-jambi', tujuan: 'Kota Jambi', km: 920, ongkos: 600000, jam: 14 }
        ],
        pekanbaru: [
          { id: 'pku-bukittinggi', tujuan: 'Bukittinggi / Padang', km: 220, ongkos: 220000, jam: 5 },
          { id: 'pku-jambi', tujuan: 'Kota Jambi', km: 430, ongkos: 350000, jam: 8 },
          { id: 'pku-medan', tujuan: 'Medan', km: 620, ongkos: 450000, jam: 10 }
        ],
        jambi: [
          { id: 'jmb-palembang', tujuan: 'Palembang', km: 275, ongkos: 250000, jam: 6 },
          { id: 'jmb-pekanbaru', tujuan: 'Pekanbaru', km: 430, ongkos: 350000, jam: 8 },
          { id: 'jmb-medan', tujuan: 'Medan', km: 920, ongkos: 600000, jam: 14 }
        ],
        jakarta: [
          { id: 'jkt-bandung', tujuan: 'Bandung', km: 150, ongkos: 200000, jam: 3.5 },
          { id: 'jkt-semarang', tujuan: 'Semarang', km: 440, ongkos: 380000, jam: 7 },
          { id: 'jkt-lampung', tujuan: 'Bandar Lampung', km: 240, ongkos: 350000, jam: 6 }
        ]
      },
      angkutan: [
        { id: 'ang-kos', nama: 'Pindahan kamar kos / kontrakan', km: 14, bayar: 220000, jam: 1.5 },
        { id: 'ang-pasar', nama: 'Angkut sayur & buah ke pasar induk', km: 24, bayar: 300000, jam: 2 },
        { id: 'ang-material', nama: 'Antar bahan bangunan (semen & besi)', km: 18, bayar: 350000, jam: 2 },
        { id: 'ang-rumah', nama: 'Pindahan rumah satu keluarga', km: 32, bayar: 550000, jam: 3 },
        { id: 'ang-luarkota', nama: 'Ekspedisi barang ke kota tetangga', km: 120, bayar: 950000, jam: 4.5 }
      ]
    },
    ojol: {
      potongan: 0.2, /* P195: komisi aplikator 20% (Gojek/Grab; 15% + 5% menurut KP 1001/2022, 20% juga berlaku 2020) */
      zona: { 1: { minimal: 10000, kmMinimal: 4, perKm: 2500 }, 2: { minimal: 13250, kmMinimal: 4, perKm: 2650 } },
      platform: [
        { id: 'gojek', nama: 'Gojek', app: 'Gojek Driver', warna: '#00aa13',
          layanan: { penumpang: 'GoRide', barang: 'GoSend', makanan: 'GoFood', belanja: 'GoMart' },
          layananCar: { penumpang: 'GoCar', barang: 'GoSend Car', belanja: 'GoMart Car' } },
        { id: 'grab', nama: 'Grab', app: 'Grab Driver', warna: '#00b14f',
          layanan: { penumpang: 'GrabBike', barang: 'GrabExpress', makanan: 'GrabFood', belanja: 'GrabMart' },
          layananCar: { penumpang: 'GrabCar', barang: 'GrabExpress Car', belanja: 'GrabMart Car' } }
      ],
      verifikasiHari: 0, tunai: 0.3
    },

    /* properti. Rumah subsidi FLPP: harga maksimal Rp166 juta (Jawa dan Sumatera) dan Rp185 juta (Jabodetabek), DP mulai 1%, bunga 5% tetap,
       tenor sampai 20 tahun, penghasilan lajang maksimal Rp12 juta (haibunda, Juli 2026). KPR komersial BTN: DP 10%, bunga tetap 4,17–4,99%
       lalu floating sekitar 11–13% (industry.co.id, Juli 2026). Harga rumah komersial dan tanah: perkiraan dari iklan Rumah123 */
    properti: {
      subsidi: { dp: 0.01, bunga: 0.05, tenor: [10, 15, 20], batasGaji: 12e6, biayaAkad: 3000000 },
      komersial: { dp: [0.1, 0.2, 0.3], bungaFix: 0.0499, tahunFix: 3, bungaFloating: 0.115, tenor: [10, 15, 20], provisi: 0.01, notaris: 0.015 },
      bphtb: 0.05, npoptkp: 60e6, npoptkpJakarta: 80e6, pphJual: 0.025, kenaikanTanah: 0.06,
      dbr: 0.4, syaratHari: 365, akadHari: 14, sitaSetelahBulan: 2, jasaPindahan: 350000,
      kota: {
        medan: { subsidi: 166e6, komersial: 550e6, klaster: 980e6, mewah: 3000e6, tanahM2: 1200000, jarak: { subsidi: 14, komersial: 7, klaster: 6, mewah: 5 } },
        pekanbaru: { subsidi: 166e6, komersial: 450e6, klaster: 820e6, mewah: 2500e6, tanahM2: 900000, jarak: { subsidi: 13, komersial: 6, klaster: 5, mewah: 4 } },
        jambi: { subsidi: 166e6, komersial: 400e6, klaster: 750e6, mewah: 2200e6, tanahM2: 700000, jarak: { subsidi: 12, komersial: 6, klaster: 5, mewah: 4 } },
        jakarta: { subsidi: 185e6, komersial: 1200e6, klaster: 2450e6, mewah: 8000e6, tanahM2: 10000000, jarak: { subsidi: 35, komersial: 12, klaster: 10, mewah: 6 } }
      },
      tipe: {
        subsidi: { nama: 'Rumah subsidi tipe 36', luas: '36/72 m²', ket: 'Pinggir kota. Harga resmi FLPP pemerintah sesuai tahun berlaku' },
        komersial: { nama: 'Rumah komersial tipe 45', luas: '45/120 m²', ket: 'Perumahan keluarga 1 lantai di dalam kota' },
        klaster: { nama: 'Rumah klaster 2 lantai tipe 70', luas: '70/120 m²', ket: 'Klaster modern 2 lantai, carport & ruang keluarga lega' },
        mewah: { nama: 'Rumah mewah tipe 200', luas: '200/350 m²', ket: 'Kawasan elite 2 lantai + taman & garasi ganda, level sultan' }
      },
      kavling: [100, 150, 300]
    },
    /* kredit motor (perkiraan): bunga flat sekitar 1,8% sebulan + asuransi 0,2% dari harga sebulan */
    kreditMotor: { dp: [0.1, 0.15, 0.2], tenor: [11, 17, 23, 29, 35], bungaFlat: 0.018, asuransi: 0.002, dendaHarian: 0.005, tarikSetelahBulan: 2, leasing: 'Leasing motor' },
    /* perawatan motor (irit & awet); ganti oli 6.000 km, servis 15.000 km, ban 40.000 km */
    rawat: { oliKm: 6000, oli: 50000, servisKm: 15000, servis: 100000, banKm: 40000, banHarga: { harian: 420000, sport: 1400000, moge: 4500000 }, pkb: 0.012, swdkllj: 35000, dendaPajak: 0.02, tarifListrik: 1445 },
    aksesoris: [
      { id: 'tas', nama: 'Tas cup berinsulasi', harga: 85000, muat: 12, ket: 'Muat 12 cup, es tahan lebih lama' },
      { id: 'box', nama: 'Box belakang', harga: 275000, muat: 20, ket: 'Muat 20 cup, cup jarang tumpah' },
      { id: 'tatakan', nama: 'Tatakan cup', harga: 35000, ket: 'Mengurangi cup tumpah' },
      { id: 'jashujan', nama: 'Jas Hujan Ponco & Setelan Anti-Tembus', harga: 85000, ket: 'Otomatis dipakai saat hujan turun, melindungi dari basah kuyup & masuk angin' },
      { id: 'helm_fullface', nama: 'Helm Full-Face SNI KYT / NHK', harga: 380000, ket: 'Helm SNI nyaman & aman dari razia maupun cuaca buruk' }
    ],

    /* antar pakai kurir aplikasi (perkiraan tarif) dan platform pesan-antar (komisi sekitar 20%, perkiraan) */
    kurir: { nama: 'GoSend', dasar: 10000, dasarKm: 3, perKm: 2500 },
    ojek: { pasar: 20000 },
    platform: [
      { id: 'gofood', nama: 'GoFood', app: 'GoBiz', warna: '#00aa13', komisi: 0.2 },
      { id: 'grabfood', nama: 'GrabFood', app: 'GrabMerchant', warna: '#00b14f', komisi: 0.2 },
      { id: 'shopeefood', nama: 'ShopeeFood', app: 'ShopeeFood Merchant', warna: '#ee4d2d', komisi: 0.2 }
    ],
    /* apotek dunia nyata (Kimia Farma / K-24): obat-obatan, vitamin, dan kontrasepsi (harga pasar Indonesia) */
    apotek: [
      { id: 'paracetamol', kat: 'obat', nama: 'Sanmol / Paracetamol 500 mg', kemasan: '1 strip (10 tab)', butir: 10, satuan: 'tablet', harga: 10000, sembuh: ['demam', 'pusing'], ket: '1 strip isi 10 tablet. Sakit ringan cukup 1–2 tablet, sisanya tersimpan di P3K' },
      { id: 'tolakangin', kat: 'obat', nama: 'Tolak Angin Cair Sidomuncul', kemasan: '1 kotak (5 sachet)', butir: 5, satuan: 'sachet', harga: 22000, sembuh: ['masukangin', 'demam'], ket: '1 kotak isi 5 sachet. Minum per sachet sesuai keparahan masuk angin' },
      { id: 'bodrex', kat: 'obat', nama: 'Bodrex Flu & Batuk PE', kemasan: '1 strip (4 kaplet)', butir: 4, satuan: 'kaplet', harga: 12000, sembuh: ['flu', 'masukangin'], ket: '1 strip isi 4 kaplet. Meredakan flu, pilek, dan batuk bertahap' },
      { id: 'promag', kat: 'obat', nama: 'Promag / Mylanta Tablet', kemasan: '1 strip (10 tab)', butir: 10, satuan: 'tablet', harga: 10000, sembuh: ['maag'], ket: '1 strip isi 10 tablet kunyah untuk sakit maag / asam lambung' },
      { id: 'enervon', kat: 'vitamin', nama: 'Enervon-C / Imboost Force', kemasan: '1 strip (10 tab)', butir: 10, satuan: 'tablet', harga: 45000, kebalHari: 3, stamina: 25, ket: '1 strip isi 10 tablet vitamin daya tahan tubuh (+25 stamina & kebal sakit 3 hari/tablet)' },
      { id: 'dokter', kat: 'obat', nama: 'Berobat ke Klinik / Dokter Umum + Resep', kemasan: '1× konsultasi & obat', harga: 150000, sembuhSemua: true, ket: 'Menyembuhkan semua jenis sakit termasuk sakit berat / kecapekan parah' },
      { id: 'kondom_sutra', kat: 'kb', nama: 'Kondom Sutra Classic', kemasan: '1 kotak (isi 3)', harga: 14000, stokKb: 'kondom', isi: 3, ket: 'Pengaman sekali pakai (isi 3) untuk mencegah kehamilan saat HB' },
      { id: 'kondom_gerigi', kat: 'kb', nama: 'Kondom Fiesta Max Dotted Bergerigi', kemasan: '1 kotak (isi 3)', harga: 26000, stokKb: 'kondom', isi: 3, gerigi: true, ket: 'Kondom bergerigi (isi 3) dengan tekstur bintik & ulir untuk kepuasan ekstra pasangan' },
      { id: 'kondom_durex', kat: 'kb', nama: 'Kondom Durex Extra Safe', kemasan: '1 kotak (isi 3)', harga: 35000, stokKb: 'kondom', isi: 3, ket: 'Pengaman premium (isi 3) ekstra nyaman & aman saat HB' },
      { id: 'pil_kb', kat: 'kb', nama: 'Pil KB Andalan', kemasan: '1 strip (28 hari)', harga: 18000, kbHari: 28, ket: 'Kontrasepsi harian efektif 28 hari mencegah kehamilan' },
      { id: 'suntik_kb', kat: 'kb', nama: 'Suntik KB 3 Bulan (Bidan / Klinik)', kemasan: '1× suntik (90 hari)', harga: 45000, kbHari: 90, ket: 'Perlindungan kontrasepsi jangka panjang selama 90 hari' },
      { id: 'postinor2', kat: 'kb', nama: 'Postinor-2 (Kontrasepsi Darurat)', kemasan: '1 strip (2 tablet)', harga: 48000, postinor: true, ket: 'Pil kontrasepsi darurat diminum maksimal 72 jam (3 hari) setelah HB tanpa pengaman untuk mencegah kehamilan' },
      { id: 'testpack', kat: 'kb', nama: 'Test Pack Kehamilan Sensitif', kemasan: '1 strip', harga: 25000, cekHamil: true, ket: 'Cek kehamilan secara akurat di rumah' },
      { id: 'folamil', kat: 'vitamin', nama: 'Folamil Genio (Vitamin Ibu Hamil)', kemasan: '1 botol (30 kapsul)', butir: 30, satuan: 'kapsul', harga: 145000, vitaminHamil: true, ket: 'Nutrisi asam folat & DHA untuk kesehatan ibu hamil dan janin' },
      { id: 'arv_hiv', kat: 'obat', nama: 'Terapi ARV (Antiretroviral) Bulanan', kemasan: '1 botol (30 hari)', harga: 250000, arvHari: 30, ket: 'Obat terapi rutin 30 hari untuk menjaga kesehatan & daya tahan tubuh bila terinfeksi HIV' }
    ],
    /* Pasar tradisional / sembako kebutuhan pokok rumah tangga (bisa belanja sendiri atau suruh pasangan) */
    pasarPokok: [
      { id: 'beras10kg', nama: 'Beras Pandan Wangi / Ramos 10 kg', harga: 148000, hariDapur: 7, ket: 'Stok beras utama keluarga untuk seminggu penuh' },
      { id: 'telur1papan', nama: 'Telur Ayam Negeri 1 Papan (30 butir)', harga: 58000, hariDapur: 3, ket: 'Lauk protein praktis untuk sarapan & makan rumah' },
      { id: 'ayam2ekor', nama: 'Ayam Potong Segar 2 Ekor + Bumbu', harga: 78000, hariDapur: 4, ket: 'Stok ayam ungkep & gulai di kulkas rumah' },
      { id: 'dagingsapi', nama: 'Daging Sapi Lokal Segar 1 kg', harga: 138000, hariDapur: 6, ket: 'Masak rendang & sop daging spesial untuk keluarga' },
      { id: 'minyakgula', nama: 'Minyak Goreng 2L + Gula + Garam + Kecap', harga: 64000, hariDapur: 4, ket: 'Kebutuhan pokok dapur sehari-hari' },
      { id: 'sayurbumbu', nama: 'Paket Sayur Mayur, Cabai, Bawang & Tempe', harga: 45000, hariDapur: 2, ket: 'Sayuran segar pasar pagi untuk masakan rumah' },
      { id: 'susuanak', nama: 'Susu Formula / UHT Keluarga & Buah Segar', harga: 95000, hariDapur: 5, bonusBahagia: 10, ket: 'Gizi tambahan agar anak & pasangan makin sehat dan bahagia' },
      { id: 'paketlengkap', nama: 'Borong Sembako Lengkap 1 Bulan', harga: 1350000, hariDapur: 30, bonusBahagia: 18, ket: 'Belanja bulanan komplit beras, daging, ayam, telur, minyak & sayur 30 hari' }
    ],
    /* Usaha Rental PlayStation (bisa di Lantai 2 Ruko 2 Lantai bersama kedai, atau sewa ruko terpisah) */
    rentalPsConfig: {
      lokasi: [
        { id: 'lantai2', nama: 'Lantai 2 (Ruko 2 Lantai bersama Kedai Kopi)', sewaBulan: 2500000, biayaBuka: 18000000, ramai: 1.25, butuhRuko2Lantai: true, ket: 'Hemat sewa! Lantai 1 untuk Kedai Kopi & Cemilan, Lantai 2 untuk Rental PS' },
        { id: 'kampus_pisah', nama: 'Ruko Rental Terpisah Dekat Kampus', sewaBulan: 4200000, biayaBuka: 14000000, ramai: 1.4, butuhRuko2Lantai: false, ket: 'Lokasi beda dengan kedai, anak kuliahan ramai main PES/FC & GTA' },
        { id: 'perumahan_pisah', nama: 'Ruko Rental Terpisah di Perumahan', sewaBulan: 2900000, biayaBuka: 10000000, ramai: 1.1, butuhRuko2Lantai: false, ket: 'Lokasi beda dengan kedai, ramai anak sekolah & warga sekitar' }
      ],
      tarifDefault: { ps1: 3000, ps2: 5000, ps3: 8000, ps4: 12000, ps5: 20000, ps5disc: 20000 },
      hargaTvUnit: 1950000,
      gajiPenjaga: 1350000,
      modalStokMinum: 250000,
      isiStokMinum: 60,
      hargaJualMinum: 7000
    },
    penyakit: [
      { id: 'masukangin', nama: 'Masuk angin', berat: false, obat: 'Tolak Angin / Bodrex', sebab: 'kehujanan atau angin malam' },
      { id: 'flu', nama: 'Flu & batuk', berat: false, obat: 'Bodrex Flu & Batuk', sebab: 'perubahan cuaca hujan' },
      { id: 'demam', nama: 'Demam & meriang', berat: false, obat: 'Paracetamol / Sanmol', sebab: 'kelelahan dan kurang istirahat' },
      { id: 'maag', nama: 'Asam lambung / Maag', berat: false, obat: 'Promag / Mylanta', sebab: 'sering telat makan' },
      { id: 'tifus', nama: 'Kelelahan berat (Gejala Tifus)', berat: true, obat: 'Berobat ke Klinik / Dokter', sebab: 'beraktivitas berlebihan tanpa istirahat' }
    ],
    /* biaya rumah tangga nyata (sudah mencakup makan suami, istri, dan anak di rumah) */
    rumahTangga: [
      { id: 'harian', nama: 'Belanja Harian (1 hari)', hari: 1, dasar: 55000, perAnak: 15000, ket: 'Uang belanja dapur harian untuk makan sekeluarga di rumah' },
      { id: 'mingguan', nama: 'Belanja Mingguan (7 hari)', hari: 7, dasar: 360000, perAnak: 95000, ket: 'Lebih hemat untuk kebutuhan makan di rumah selama seminggu' },
      { id: 'bulanan', nama: 'Belanja Bulanan (30 hari)', hari: 30, dasar: 1450000, perAnak: 380000, ket: 'Stok beras, lauk, & dapur penuh 1 bulan untuk makan gratis di rumah' }
    ],
    /* pendidikan kuliah pasangan (harga UKT/semester asli di Indonesia) */
    pendidikanPasangan: [
      { id: 'd3_bidan', nama: 'D3 Kebidanan / Keperawatan', semester: 6, ukt: 3500000, gelar: 'A.Md.Keb / A.Md.Kep', ket: '6 semester (3 thn) · Membuka profesi Perawat / Bidan' },
      { id: 's1_ekonomi', nama: 'S1 Akuntansi / Manajemen', semester: 8, ukt: 4200000, gelar: 'S.E.', ket: '8 semester (4 thn) · Membuka profesi Akuntan / Staf Bank' },
      { id: 's1_ti', nama: 'S1 Teknik Informatika', semester: 8, ukt: 5000000, gelar: 'S.Kom.', ket: '8 semester (4 thn) · Membuka profesi Programmer / IT' },
      { id: 's1_dokter', nama: 'S1 Kedokteran + Profesi Dokter', semester: 10, ukt: 12500000, gelar: 'dr.', ket: '10 semester (5 thn) · Membuka profesi Dokter Umum (gaji tinggi)' }
    ],
    /* pekerjaan pasangan di luar rumah atas izin karakter utama (gaji bulanan nyata Indonesia) */
    kerjaPasangan: [
      { id: 'admin_toko', nama: 'Admin Online Shop / CS', gaji: 2800000, butuh: null, ket: 'Kerja ringan harian, tanpa syarat gelar kuliah' },
      { id: 'guru_les', nama: 'Guru Les / Bimbel', gaji: 2600000, butuh: null, ket: 'Mengajar bimbel sore, waktu fleksibel' },
      { id: 'kasir_mini', nama: 'Karyawan Minimarket / Retail', gaji: 3300000, butuh: null, ket: 'Gaji tetap bulanan setara retail modern' },
      { id: 'staf_kantor', nama: 'Staf Administrasi Kantor', gaji: 4200000, butuh: null, ket: 'Kerja kantoran Senin–Jumat' },
      { id: 'perawat', nama: 'Perawat / Bidan Klinik & RS', gaji: 5200000, butuh: 'd3_bidan', ket: 'Butuh lulus D3 Kebidanan / Keperawatan' },
      { id: 'akuntan', nama: 'Akuntan / Staf Perbankan', gaji: 7200000, butuh: 's1_ekonomi', ket: 'Butuh lulus S1 Akuntansi / Manajemen' },
      { id: 'programmer', nama: 'Software Engineer / IT', gaji: 11500000, butuh: 's1_ti', ket: 'Butuh lulus S1 Teknik Informatika' },
      { id: 'dokter', nama: 'Dokter Umum (Klinik & RS)', gaji: 18000000, butuh: 's1_dokter', ket: 'Butuh lulus S1 Kedokteran + Profesi Dokter' }
    ],
    /* pendidikan anak sesuai usia nyata di Indonesia (4 thn PAUD/TK, 6 thn SD, 12 thn SMP, 15 thn SMA, 18 thn Kuliah) */
    sekolahAnak: [
      { id: 'paud', nama: 'PAUD / TK', minUsia: 4, maksUsia: 5, pangkal: 1200000, spp: 250000, ket: 'Usia 4–5 tahun · Bermain sambil belajar membaca & berhitung' },
      { id: 'sd_negeri', nama: 'SD Negeri', minUsia: 6, maksUsia: 11, pangkal: 450000, spp: 0, ket: 'Usia 6–11 tahun · SPP gratis pemerintah (biaya seragam & buku Rp450rb)' },
      { id: 'sd_swasta', nama: 'SD Swasta / Terpadu', minUsia: 6, maksUsia: 11, pangkal: 4500000, spp: 650000, ket: 'Usia 6–11 tahun · Fasilitas lengkap & ekstrakurikuler' },
      { id: 'smp_negeri', nama: 'SMP Negeri', minUsia: 12, maksUsia: 14, pangkal: 600000, spp: 0, ket: 'Usia 12–14 tahun · SPP gratis pemerintah (seragam & perlengkapan)' },
      { id: 'smp_swasta', nama: 'SMP Swasta', minUsia: 12, maksUsia: 14, pangkal: 6500000, spp: 850000, ket: 'Usia 12–14 tahun · Program bilingual & pembinaan prestasi' },
      { id: 'sma_negeri', nama: 'SMA / SMK Negeri', minUsia: 15, maksUsia: 17, pangkal: 750000, spp: 0, ket: 'Usia 15–17 tahun · SPP gratis / terjangkau (seragam & buku)' },
      { id: 'sma_swasta', nama: 'SMA Swasta Unggulan', minUsia: 15, maksUsia: 17, pangkal: 8000000, spp: 1100000, ket: 'Usia 15–17 tahun · Persiapan perguruan tinggi' },
      { id: 'kuliah_anak', nama: 'Kuliah S1 Universitas', minUsia: 18, maksUsia: 24, pangkal: 4500000, spp: 750000, ket: 'Usia 18+ tahun · UKT kuliah perguruan tinggi' }
    ],

    /* PayLater Indonesia (SPayLater / GoPay Later / Kredivo) — bunga 2,95%/bln, jatuh tempo tgl 5, limit maks Rp1 Miliar */
    paylater: { limitAwal: 3000000, limitMaks: 1000000000, bungaBulan: 0.0295, jatuhTempo: 5, dendaPersen: 0.05, tenor: [1, 3, 6, 12] },

    /* Rokok legal bercukai resmi Indonesia (harga eceran 2025–2026) */
    rokokLegal: [
      { id: 'sampoerna_mild16', nama: 'Sampoerna A Mild 16', merek: 'HM Sampoerna', isi: 16, harga: 37000, eceran: 3000, tar: '14 mg', ket: 'SKM Mild ringan, tahan lapar & fokus di jalan' },
      { id: 'surya16', nama: 'Gudang Garam Surya 16', merek: 'Gudang Garam', isi: 16, harga: 36000, eceran: 2500, tar: '31 mg', ket: 'Kretek filter legendaris favorit driver' },
      { id: 'surya12', nama: 'Gudang Garam Surya 12', merek: 'Gudang Garam', isi: 12, harga: 26000, eceran: 2500, tar: '31 mg', ket: 'Surya 12 batang ringkas & hemat' },
      { id: 'djarum_super16', nama: 'Djarum Super 16', merek: 'Djarum', isi: 16, harga: 35000, eceran: 2500, tar: '32 mg', ket: 'Kretek klasik aroma cengkeh mantap' },
      { id: 'djarum_mld', nama: 'Djarum Super MLD 12', merek: 'Djarum', isi: 12, harga: 24000, eceran: 2500, tar: '14 mg', ket: 'Mild ekonomis halus di tenggorokan' },
      { id: 'marlboro_merah', nama: 'Marlboro Merah 20', merek: 'Philip Morris', isi: 20, harga: 56000, eceran: 3500, tar: '13 mg', ket: 'Rokok putih premium internasional (20 btg)' },
      { id: 'marlboro_ice', nama: 'Marlboro Ice Burst 20', merek: 'Philip Morris', isi: 20, harga: 57000, eceran: 3500, tar: '8 mg', ket: 'Kapsul menthol dingin menyegarkan saat macet' },
      { id: 'la_bold', nama: 'L.A. Bold 20', merek: 'Djarum', isi: 20, harga: 38000, eceran: 2500, tar: '18 mg', ket: 'SKM Bold 20 batang awet seharian' },
      { id: 'esse_change', nama: 'Esse Change Double 20', merek: 'KT&G', isi: 20, harga: 45000, eceran: 3000, tar: '4 mg', ket: 'Slim menthol kapsul ganda, rendah tar' },
      { id: 'camel_yellow', nama: 'Camel Yellow 20', merek: 'JTI', isi: 20, harga: 34000, eceran: 2500, tar: '15 mg', ket: 'Rokok putih lembut harga bersahabat' },
      { id: 'juara_kretek', nama: 'Juara Kretek Filter 12', merek: 'KT&G', isi: 12, harga: 19000, eceran: 2000, tar: '26 mg', ket: 'Kretek teh manis ekonomis bercukai resmi' }
    ],

    /* Rokok ilegal (tanpa pita cukai / polos) per wilayah Indonesia — jauh lebih murah, risiko tar & kesehatan lebih tinggi */
    rokokIlegal: {
      Kalimantan: [
        { id: 'il_era_biru', nama: 'Era Biru 20 (Tanpa Cukai)', merek: 'Jalur Kalbar', isi: 20, harga: 13000, eceran: 1000, ket: 'Populer di warung pinggiran Kalbar/Pontianak · tanpa pita cukai' },
        { id: 'il_luffman_m', nama: 'Luffman Merah 20 (Polos)', merek: 'Jalur Borneo', isi: 20, harga: 12000, eceran: 1000, ket: 'Rokok putih tanpa cukai legendaris di Kalimantan' },
        { id: 'il_manchester', nama: 'Manchester Royal 20 (Polos)', merek: 'Impor Gelap', isi: 20, harga: 16000, eceran: 1200, ket: 'Kemasan eksklusif tanpa pita cukai resmi' },
        { id: 'il_hd_klb', nama: 'H&D Classic 20 (Polos)', merek: 'Jalur Pelabuhan', isi: 20, harga: 11000, eceran: 1000, ket: 'Ekonomis khas warung pelabuhan & pinggiran' },
        { id: 'il_oris', nama: 'Oris Pulse 20 (Polos)', merek: 'Perbatasan', isi: 20, harga: 15000, eceran: 1200, ket: 'Menthol slim jalur perbatasan tanpa cukai' }
      ],
      Sumatera: [
        { id: 'il_luffman_s', nama: 'Luffman Silver 20 (Polos)', merek: 'Jalur Batam', isi: 20, harga: 11000, eceran: 1000, ket: 'Paling banyak beredar di Sumatera & Kepri' },
        { id: 'il_manch_sum', nama: 'Manchester Blue 20 (Polos)', merek: 'Jalur Batam', isi: 20, harga: 14000, eceran: 1000, ket: 'Rokok putih impor gelap asal kawasan bebas' },
        { id: 'il_hmind', nama: 'H-Mind Bold 20 (Polos)', merek: 'Jalur Lintas', isi: 20, harga: 12000, eceran: 1000, ket: 'Populer di sepanjang Jalinsum tanpa cukai' },
        { id: 'il_ofo', nama: 'OFO Bold 20 (Polos)', merek: 'Jalur Lintas', isi: 20, harga: 11500, eceran: 1000, ket: 'SKM polos ekonomis favorit sopir lintas' },
        { id: 'il_hd_sum', nama: 'HD Merah 20 (Polos)', merek: 'Jalur Batam', isi: 20, harga: 10500, eceran: 1000, ket: 'Harga termurah tanpa pita cukai di Sumatera' }
      ],
      Jawa: [
        { id: 'il_geboy', nama: 'Geboy Bold 20 (Polos)', merek: 'Jalur Jatim', isi: 20, harga: 10000, eceran: 1000, ket: 'Rokok polos populer di Jawa Timur & Madura' },
        { id: 'il_dalill', nama: 'Dalill Fine 20 (Polos)', merek: 'Jalur Madura', isi: 20, harga: 12000, eceran: 1000, ket: 'SKM tanpa pita cukai khas jalur pantura/Jawa' },
        { id: 'il_bossini', nama: 'Bossini Black 20 (Polos)', merek: 'Jalur Jawa', isi: 20, harga: 11000, eceran: 1000, ket: 'Bold murah tanpa cukai resmi' },
        { id: 'il_smith', nama: 'Smith Bold 20 (Polos)', merek: 'Jalur Jateng', isi: 20, harga: 11500, eceran: 1000, ket: 'Sering ditemukan di warung pinggiran Jawa' },
        { id: 'il_lois', nama: 'Lois Mild 20 (Polos)', merek: 'Jalur Jatim', isi: 20, harga: 12500, eceran: 1000, ket: 'Varian mild polos tanpa cukai' }
      ],
      Sulawesi: [
        { id: 'il_kinggaret', nama: 'King Garet 20 (Polos)', merek: 'Jalur Sulawesi', isi: 20, harga: 12000, eceran: 1000, ket: 'Populer di warung Sulawesi tanpa pita cukai' },
        { id: 'il_cappucino', nama: 'Cappucino Bold 20 (Polos)', merek: 'Jalur Makassar', isi: 20, harga: 13000, eceran: 1000, ket: 'Kretek manis polos beredar luas di Sulawesi' },
        { id: 'il_luff_sul', nama: 'Luffman Merah 20 (Polos)', merek: 'Jalur Laut', isi: 20, harga: 13000, eceran: 1000, ket: 'Rokok putih tanpa cukai jalur pelabuhan' },
        { id: 'il_boss_sul', nama: 'Bossini 20 (Polos)', merek: 'Jalur Sulawesi', isi: 20, harga: 12500, eceran: 1000, ket: 'SKM ekonomis tanpa cukai resmi' }
      ],
      'Bali & Nusa Tenggara': [
        { id: 'il_ray', nama: 'Ray Bold 20 (Polos)', merek: 'Jalur Nusra', isi: 20, harga: 11500, eceran: 1000, ket: 'Rokok polos tanpa cukai di Lombok & NTT' },
        { id: 'il_luxuries', nama: 'Luxuries 20 (Polos)', merek: 'Jalur Bali-NTB', isi: 20, harga: 12000, eceran: 1000, ket: 'SKM polos harga miring' },
        { id: 'il_okbold', nama: 'OK Bold 20 (Polos)', merek: 'Jalur Timur', isi: 20, harga: 11000, eceran: 1000, ket: 'Ekonomis tanpa pita cukai' }
      ],
      'Maluku & Papua': [
        { id: 'il_luff_pap', nama: 'Luffman Merah 20 (Polos)', merek: 'Jalur Timur', isi: 20, harga: 15000, eceran: 1200, ket: 'Beredar lewat kapal perintis tanpa cukai' },
        { id: 'il_rajo', nama: 'Rajo Bold 20 (Polos)', merek: 'Jalur Maluku', isi: 20, harga: 14000, eceran: 1200, ket: 'Kretek bold tanpa pita cukai' },
        { id: 'il_manch_pap', nama: 'Manchester 20 (Polos)', merek: 'Jalur Timur', isi: 20, harga: 18000, eceran: 1500, ket: 'Rokok putih polos jalur pelabuhan timur' }
      ]
    },

    /* Aktivitas Akhir Pekan & Hobi (biar tidak monoton ngojek/HB terus saat Sabtu-Minggu atau libur) */
    aktivitasAkhirPekan: [
      { id: 'warkop', nama: 'Nongkrong di Warkop / Cafe', ikon: '☕', biaya: 25000, menit: 90, stamina: 16, sehat: 2, hb: -10, bersalah: -10, hubTeman: 10, ket: 'Ngopi santai & ngobrol bareng teman/warga, tingkatkan relasi & mood' },
      { id: 'mancing', nama: 'Mancing di Sungai / Kolam', ikon: '🎣', biaya: 35000, menit: 120, stamina: 12, sehat: 5, hb: -18, bersalah: -15, hasilUang: [45000, 140000], ket: 'Santai 2 jam — dapat ikan segar bisa dijual langsung jadi uang tunai!' },
      { id: 'gowes', nama: 'Gowes Sepeda Santai (Car Free Day)', ikon: '🚴', biaya: 20000, menit: 120, stamina: 14, sehat: 9, hb: -14, bersalah: -10, hubTeman: 8, ket: 'Bersepeda santai keliling kota bareng komunitas, badan segar dan pikiran ringan' },
      { id: 'kebun', nama: 'Berkebun & Bersih-bersih Pekarangan', ikon: '🌱', biaya: 15000, menit: 100, stamina: 10, sehat: 6, hb: -10, bersalah: -12, ket: 'Menanam cabai dan sayur di pekarangan, tenang dan hemat dapur' },
      { id: 'futsal', nama: 'Futsal / Badminton Bareng', ikon: '⚽', biaya: 45000, menit: 90, stamina: -12, sehat: 14, hb: -32, bersalah: -18, hubTeman: 14, ket: 'Olahraga seru bareng teman, bakar stres, HB turun drastis & badan bugar' },
      { id: 'bioskop', nama: 'Nonton Bioskop XXI & Mall', ikon: '🎬', biaya: 95000, menit: 150, stamina: 20, sehat: 4, hb: -12, bersalah: -14, hubPasangan: 18, hubTeman: 12, ket: 'Refresh pikiran nonton film baru (bisa bikin pasangan & teman makin sayang)' },
      { id: 'wisata', nama: 'Wisata Akhir Pekan & Foto Konten', ikon: '🏖️', biaya: 120000, menit: 180, stamina: 18, sehat: 10, hb: -20, bersalah: -20, sosmed: 180, hubPasangan: 20, ket: 'Jalan-jalan ke ikon kota/pantai + upload konten sosmed (+followers!)' },
      { id: 'sunmori', nama: 'Sunmori & Cuci Kinclong Kendaraan', ikon: '🏍️', biaya: 40000, menit: 90, stamina: 10, sehat: 4, hb: -15, bersalah: -10, ratingBonus: 0.08, ket: 'Sunday Morning Ride + cuci wax motor/mobil — naikkan rating driver ★!' },
      { id: 'turnamen', nama: 'Mabar & Turnamen Game Lokal', ikon: '🎮', biaya: 30000, menit: 120, stamina: -5, sehat: 0, hb: -16, bersalah: -12, menangUang: [100000, 350000], ket: 'Ikut turnamen e-sport/PS warnet — ada peluang menang hadiah uang tunai!' }
    ],

    namaOrang: ['Budi', 'Siti', 'Rina', 'Andi', 'Dewi', 'Fajar', 'Putri', 'Rizky', 'Nadia', 'Yoga', 'Intan', 'Bayu', 'Lestari', 'Hendra', 'Maya', 'Tono', 'Sari', 'Dimas', 'Wulan', 'Agus', 'Ucok', 'Butet', 'Rudi', 'Fitri'],
    namaCewek: ['Siti', 'Rina', 'Dewi', 'Putri', 'Nadia', 'Intan', 'Lestari', 'Maya', 'Sari', 'Wulan', 'Butet', 'Fitri', 'Ayu', 'Citra', 'Nisa', 'Tiara', 'Amelia', 'Dinda'],
    namaCowok: ['Budi', 'Andi', 'Fajar', 'Rizky', 'Yoga', 'Bayu', 'Hendra', 'Tono', 'Dimas', 'Agus', 'Ucok', 'Rudi', 'Arif', 'Bagus', 'Reza', 'Wahyu', 'Ilham', 'Dedi'],
    kantor: ['Kantor notaris', 'Kantor kelurahan', 'Bengkel resmi', 'Kantor asuransi', 'Panitia arisan RT', 'Kantor cabang bank', 'Klinik pratama', 'Sekolah swasta']
  };

  /* ---------- Generator 10.000+ Nama NPC Indonesia Realistis Sesuai Wilayah (Anti-Berulang) ---------- */
  var BANK_NAMA = {
    kalbar_melayu: {
      cowok: ['Syarif', 'Abang', 'Wan', 'Gusti', 'Uti', 'Rizky', 'Fajar', 'Hendra', 'Zulkarnain', 'Syahrial', 'Khairul', 'Muzakir', 'Rasyid', 'Irfan', 'Fikri', 'Taufik', 'Hafiz', 'Arifin', 'Ridwan', 'Hamzah', 'Fahmi', 'Nazar', 'Zaki', 'Haris', 'Iqbal', 'Bambang', 'Rendra', 'Faisal', 'Ilham', 'Rahmat', 'Yusuf', 'Saiful', 'Ismail', 'Mahmud', 'Kamarudin', 'Junaidi', 'Rusli', 'Ramli', 'Hasbi', 'Farhan', 'Hidayat', 'Lukman', 'Darmawan', 'Rizal', 'Salman', 'Azhar', 'Bahrudin', 'Fauzi', 'Imran', 'Nasir'],
      cewek: ['Syarifah', 'Dayang', 'Utin', 'Nadia', 'Fitri', 'Nurlaila', 'Rahmawati', 'Siti', 'Aisyah', 'Khadijah', 'Salma', 'Zahra', 'Putri', 'Rina', 'Dewi', 'Wulan', 'Kartika', 'Amelia', 'Salsa', 'Intan', 'Yuliana', 'Maisarah', 'Halimah', 'Farida', 'Mariana', 'Ramlah', 'Murni', 'Rosidah', 'Nabila', 'Aulia', 'Safira', 'Tiara', 'Nisa', 'Citra', 'Mawar', 'Melati', 'Rini', 'Lestari', 'Ratna', 'Sari', 'Indah', 'Mutiara', 'Hafizah', 'Hasanah', 'Khairunnisa', 'Latifah', 'Mawaddah', 'Syifa', 'Uswatun', 'Wardah'],
      belakang: ['Alqadrie', 'Al-Muthahar', 'Alkaff', 'Al-Habsyi', 'Assagaf', 'Hidayat', 'Pratama', 'Saputra', 'Ramadhan', 'Nugroho', 'Maulana', 'Fauzan', 'Akbar', 'Hakim', 'Santoso', 'Kurniawan', 'Wibowo', 'Setiawan', 'Rahman', 'Mansyur', 'Ibrahim', 'Zaini', 'Basri', 'Sani', 'Syafiuddin', 'Mahmud', 'Yacob', 'Usman', 'Kasim', 'Daud', 'Ismail', 'Bakri', 'Jafar', 'Tahir', 'Arsyad', 'Latif', 'Hamid', 'Gani', 'Karim', 'Rasyid', 'Aziz', 'Syahputra', 'Firdaus', 'Ansori', 'Bachtiar', 'Darwis', 'Effendi', 'Ghazali', 'Harahap', 'Ilhami', 'Jamil', 'Kamal', 'Lubis', 'Marzuki', 'Noor', 'Purnama', 'Qodir', 'Rifai', 'Salim', 'Tarmizi', 'Umar', 'Wahyudi', 'Yasin', 'Zulkifli', 'Azzahra', 'Salsabila', 'Humaira', 'Ramadhani', 'Puspita', 'Anggraini', 'Permata', 'Cahyani', 'Maharani', 'Oktaviani', 'Fitriani', 'Wulandari', 'Safitri', 'Ningsih', 'Handayani', 'Kusuma']
    },
    kalbar_dayak: {
      cowok: ['Yohanes', 'Fransiskus', 'Petrus', 'Kornelius', 'Stepanus', 'Markus', 'Bernadus', 'Ignasius', 'Laurentius', 'Darius', 'Agustinus', 'Bonifasius', 'Marselus', 'Antonius', 'Paulus', 'Lukas', 'Matius', 'Tomas', 'Andreas', 'Filipus', 'Yakobus', 'Simon', 'Gregorius', 'Benediktus', 'Kristianus', 'Rafael', 'Gabriel', 'Mikhael', 'Emanuel', 'Dominikus', 'Vinsensius', 'Albertus', 'Aloysius', 'Ambrosius', 'Bastian', 'Candra', 'Damianus', 'Eduardus', 'Ferdinandus', 'Hendrikus', 'Jefri', 'Karolus', 'Leonardus', 'Martinus', 'Nikolaus', 'Oktavianus', 'Paskalis', 'Rikardus', 'Sebastianus', 'Yulius'],
      cewek: ['Natalia', 'Veronika', 'Kristina', 'Theresia', 'Yuliana', 'Maria', 'Margareta', 'Elisabet', 'Yosefa', 'Agnes', 'Katarina', 'Monika', 'Sisilia', 'Helena', 'Klauida', 'Lusia', 'Marta', 'Magdalena', 'Oktavia', 'Paskalia', 'Rosalia', 'Susana', 'Ursula', 'Valentina', 'Yohana', 'Adelina', 'Bernadeta', 'Dorotea', 'Ester', 'Felisia', 'Grasia', 'Imelda', 'Juliana', 'Klara', 'Lidya', 'Melania', 'Novita', 'Olivia', 'Priska', 'Regina', 'Selvia', 'Tania', 'Vina', 'Wina', 'Yanti', 'Yessi', 'Anastasia', 'Brigita', 'Fransiska', 'Kornelia'],
      belakang: ['Sanggau', 'Landak', 'Kapuas', 'Melawi', 'Kayan', 'Ketungau', 'Tayan', 'Sekayam', 'Bengkayang', 'Sintang', 'Ledo', 'Ngabang', 'Darit', 'Serimbu', 'Sandai', 'Tayap', 'Laur', 'Krio', 'Jelai', 'Putussibau', 'Embaloh', 'Mendalam', 'Bidayuh', 'Iban', 'Kanayatn', 'Kantu', 'Taman', 'Mualang', 'Desa', 'Ribun', 'Pangkalan', 'Riam', 'Nanga', 'Batu', 'Sungai', 'Bukit', 'Tanjung', 'Raya', 'Jaya', 'Putra', 'Putri', 'Sari', 'Wati', 'Lestari', 'Pratiwi', 'Ningsih', 'Kurnia', 'Budi', 'Santoso', 'Wijaya', 'Saputra', 'Haryanto', 'Gunawan', 'Surya', 'Cahyadi', 'Darma', 'Prasetyo', 'Nugraha', 'Setiadi', 'Wibisono', 'Ardiansyah', 'Firmansyah', 'Mahendra', 'Perdana', 'Triyono', 'Suharto', 'Mulyadi', 'Suyono', 'Hadi', 'Karsa', 'Muda', 'Tua', 'Baru', 'Lama', 'Mulia', 'Sejati', 'Abadi', 'Damai', 'Sentosa', 'Makmur']
    },
    kalbar_tionghoa: {
      cowok: ['Budianto', 'Susanto', 'Hendra', 'Kevin', 'Ferry', 'Suryadi', 'Steven', 'Haryanto', 'Andri', 'Dedi', 'Edi', 'Fendi', 'Gerry', 'Herry', 'Ivan', 'Jimmy', 'Kenny', 'Lukas', 'Michael', 'Nico', 'Oscar', 'Peter', 'Raymond', 'Ricky', 'Robby', 'Rudy', 'Sammy', 'Sandi', 'Sonny', 'Stanley', 'Teddy', 'Tommy', 'Tony', 'Victor', 'Vincent', 'Willy', 'Yanto', 'Yudi', 'Agus', 'Aheng', 'Aliong', 'Aseng', 'Atong', 'Benni', 'Bobby', 'Calvin', 'Daniel', 'David', 'Denny', 'Eric'],
      cewek: ['Celine', 'Vanesa', 'Evelyn', 'Jessica', 'Michelle', 'Tiffany', 'Jennifer', 'Catherine', 'Felicia', 'Grace', 'Irene', 'Jocelyn', 'Karen', 'Kelly', 'Lina', 'Linda', 'Lydia', 'Meilani', 'Melisa', 'Monica', 'Natasha', 'Olivia', 'Patricia', 'Priscilla', 'Rachel', 'Sherly', 'Siska', 'Steffi', 'Stefani', 'Susan', 'Sylvia', 'Veronica', 'Vivi', 'Winda', 'Yenni', 'Yuliana', 'Agnes', 'Ailin', 'Aling', 'Amoy', 'Angel', 'Bella', 'Cindy', 'Clara', 'Clarissa', 'Devi', 'Elaine', 'Erica', 'Fanny', 'Fiona'],
      belakang: ['Wijaya', 'Chandra', 'Kurniawan', 'Hartono', 'Gunawan', 'Halim', 'Salim', 'Santoso', 'Tanjaya', 'Tanoto', 'Tanuwidjaja', 'Limantara', 'Liem', 'Tan', 'Oei', 'Goh', 'Ong', 'Liauw', 'Bong', 'Tjong', 'Tjhin', 'Ng', 'Kwee', 'Ang', 'Lie', 'Lauw', 'Kho', 'Pouw', 'Yap', 'Loo', 'Hoo', 'Sie', 'Tjoa', 'Tjandra', 'Kusuma', 'Widjaja', 'Setiawan', 'Susilo', 'Purnomo', 'Sudirman', 'Cahyadi', 'Budiman', 'Darmawan', 'Hardianto', 'Irawan', 'Jaya', 'Lesmana', 'Mulyono', 'Nugroho', 'Pranata', 'Rahardjo', 'Setyawan', 'Suharto', 'Sujono', 'Sulistyo', 'Supardi', 'Surya', 'Sutanto', 'Tjahjadi', 'Utomo', 'Wibowo', 'Winata', 'Yuwono', 'Atmaja', 'Baskoro', 'Cipto', 'Dinata', 'Effendi', 'Ginting', 'Hadinata', 'Indra', 'Kartono', 'Lukito', 'Manggala', 'Nata', 'Prawira', 'Riyanto', 'Saputra', 'Sugiarto', 'Tirtayasa']
    },
    jawa: {
      cowok: ['Budi', 'Andi', 'Fajar', 'Yoga', 'Bayu', 'Dimas', 'Agus', 'Rudi', 'Arif', 'Bagus', 'Reza', 'Wahyu', 'Eko', 'Dwi', 'Tri', 'Joko', 'Slamet', 'Bambang', 'Teguh', 'Arief', 'Galih', 'Gilang', 'Aditya', 'Raka', 'Dito', 'Ferry', 'Gatot', 'Hadi', 'Indra', 'Kurnia', 'Lutfi', 'Nugroho', 'Panji', 'Prasetyo', 'Putra', 'Rama', 'Rangga', 'Satria', 'Sigit', 'Surya', 'Taufik', 'Ujang', 'Asep', 'Dadan', 'Cecep', 'Yudha', 'Zainal', 'Hendra', 'Tono', 'Danang'],
      cewek: ['Siti', 'Rina', 'Dewi', 'Putri', 'Intan', 'Lestari', 'Maya', 'Sari', 'Wulan', 'Ayu', 'Citra', 'Nisa', 'Tiara', 'Dinda', 'Ratna', 'Endah', 'Fitri', 'Gita', 'Hani', 'Indah', 'Kartika', 'Laras', 'Mega', 'Nadia', 'Oktavia', 'Puspita', 'Rahayu', 'Rini', 'Siska', 'Tari', 'Utami', 'Vina', 'Widya', 'Yuni', 'Zahra', 'Anisa', 'Bella', 'Dian', 'Eka', 'Febri', 'Neng', 'Teti', 'Ai', 'Cucu', 'Lilis', 'Yeti', 'Novi', 'Riska', 'Santi', 'Tika'],
      belakang: ['Santoso', 'Wibowo', 'Saputra', 'Pratama', 'Nugroho', 'Setiawan', 'Kurniawan', 'Hidayat', 'Wijaya', 'Kusuma', 'Prasetyo', 'Susanto', 'Raharjo', 'Utomo', 'Purnomo', 'Suryadi', 'Mulyono', 'Hartono', 'Gunawan', 'Budiman', 'Cahyono', 'Darmawan', 'Firmansyah', 'Hakim', 'Irawan', 'Jatmiko', 'Kurnia', 'Laksana', 'Mahendra', 'Nugraha', 'Pamungkas', 'Permana', 'Putranto', 'Ramadhan', 'Sadewa', 'Setyawan', 'Subagyo', 'Sudarsono', 'Sugiyanto', 'Suherman', 'Sujatmiko', 'Sukarno', 'Sulistyo', 'Sumarno', 'Supriyadi', 'Suryanto', 'Susilo', 'Sutrisno', 'Suwandi', 'Suyanto', 'Triyono', 'Wahyudi', 'Waskito', 'Widodo', 'Winarno', 'Yulianto', 'Anggraini', 'Puspitasari', 'Wulandari', 'Rahmawati', 'Handayani', 'Lestari', 'Permatasari', 'Safitri', 'Ningsih', 'Cahyaningrum', 'Kusumawati', 'Mulyani', 'Oktaviani', 'Pratiwi', 'Purwanti', 'Ratnasari', 'Setyowati', 'Sulistyowati', 'Susanti', 'Utami', 'Wahyuni', 'Widyaningsih', 'Yuliani', 'Zulaikha']
    },
    sumatra: {
      cowok: ['Ucok', 'Tigor', 'Poltak', 'Binsar', 'Hotman', 'Parlindungan', 'Saut', 'Maruli', 'Mangara', 'Raja', 'Bonggas', 'Tumpak', 'Jhon', 'Ronal', 'Rizal', 'Fadli', 'Ilham', 'Zaki', 'Refki', 'Nando', 'Tengku', 'Teuku', 'Rivaldi', 'Hafiz', 'Syahrul', 'Zulfikar', 'Mardiansyah', 'Randi', 'Yogi', 'Dedi', 'Edo', 'Feri', 'Guntur', 'Hendri', 'Iwan', 'Jefri', 'Kiki', 'Luki', 'Miko', 'Niko', 'Oki', 'Pandi', 'Riki', 'Sandi', 'Tomi', 'Viki', 'Wandi', 'Yudi', 'Zul'],
      cewek: ['Butet', 'Tiur', 'Sondang', 'Risma', 'Lamria', 'Rotua', 'Bintang', 'Mawar', 'Bunga', 'Melati', 'Rina', 'Lia', 'Nita', 'Sari', 'Yuni', 'Wati', 'Cut', 'Pocut', 'Tengku', 'Fitri', 'Rahmi', 'Nadia', 'Aulia', 'Dina', 'Eka', 'Fani', 'Gina', 'Hana', 'Ira', 'Jihan', 'Kiki', 'Laila', 'Mona', 'Nana', 'Olin', 'Putri', 'Qori', 'Rani', 'Sinta', 'Tia', 'Ulfa', 'Vivi', 'Winda', 'Yola', 'Zara', 'Desi', 'Elsa', 'Fera', 'Gita', 'Hesti'],
      belakang: ['Siregar', 'Nasution', 'Harahap', 'Lubis', 'Hasibuan', 'Hutabarat', 'Simanjuntak', 'Sitompul', 'Panjaitan', 'Siahaan', 'Manurung', 'Silitonga', 'Tampubolon', 'Nainggolan', 'Sinaga', 'Sitorus', 'Pardede', 'Hutapea', 'Marpaung', 'Napitupulu', 'Ginting', 'Sembiring', 'Tarigan', 'Karo-Karo', 'Perangin-angin', 'Saragih', 'Purba', 'Damanik', 'Chaniago', 'Piliang', 'Koto', 'Sikumbang', 'Tanjung', 'Jambak', 'Guci', 'Can', 'Pramana', 'Syahputra', 'Pratama', 'Saputra', 'Hidayat', 'Maulana', 'Ramadhan', 'Akbar', 'Fauzi', 'Hakim', 'Ibrahim', 'Kamil', 'Malik', 'Nazar', 'Pasha', 'Qadri', 'Rahman', 'Salim', 'Taufik', 'Usman', 'Wahid', 'Yusuf', 'Zaini', 'Aulia', 'Fadillah', 'Hasanah', 'Khairani', 'Lestari', 'Maharani', 'Nabila', 'Oktavia', 'Putri', 'Rahmadani', 'Salsabila', 'Tanjung', 'Utari', 'Wahyuni', 'Yuliani', 'Zahra', 'Batubara', 'Daulay', 'Matondang', 'Rangkuti', 'Pulungan']
    },
    kalimantan_lain: {
      cowok: ['Muhammad', 'Ahmad', 'Abdul', 'Gusti', 'Antung', 'Awang', 'Aji', 'Haji', 'Nor', 'Arif', 'Rizki', 'Faisal', 'Hendra', 'Irwan', 'Junaidi', 'Khairul', 'Lukman', 'Mahdi', 'Noor', 'Rahmad', 'Syahdan', 'Taufik', 'Wahyu', 'Yusuf', 'Zaini', 'Bambang', 'Dedi', 'Eko', 'Fajar', 'Hadi', 'Ilham', 'Joko', 'Kamil', 'Lutfi', 'Mulyadi', 'Nizar', 'Oki', 'Putra', 'Rama', 'Rendi', 'Rian', 'Rizal', 'Sandi', 'Surya', 'Tedy', 'Udin', 'Vino', 'Wawan', 'Yandi', 'Zaki'],
      cewek: ['Nor', 'Siti', 'Aisyah', 'Rahmah', 'Halimah', 'Jamilah', 'Maimunah', 'Nurlaila', 'Rusidah', 'Salmah', 'Dayang', 'Aji', 'Gusti', 'Putri', 'Dewi', 'Fitri', 'Indah', 'Kartika', 'Laila', 'Maya', 'Nadia', 'Oktavia', 'Ratna', 'Sari', 'Tiara', 'Ulfah', 'Vina', 'Wulan', 'Yanti', 'Zahra', 'Amalia', 'Bela', 'Citra', 'Dina', 'Eka', 'Fina', 'Gita', 'Hana', 'Intan', 'Jihan', 'Kiki', 'Lina', 'Mona', 'Nisa', 'Olin', 'Rina', 'Sinta', 'Tika', 'Winda', 'Yuni'],
      belakang: ['Anshari', 'Arsyad', 'Banjari', 'Basri', 'Darmawan', 'Effendi', 'Fadli', 'Ghani', 'Hakim', 'Ibrahim', 'Jafar', 'Kaderi', 'Latif', 'Mahmud', 'Noor', 'Qadri', 'Rahman', 'Sani', 'Tahir', 'Usman', 'Wahab', 'Yacob', 'Zaini', 'Al-Banjari', 'Hidayat', 'Pratama', 'Saputra', 'Ramadhan', 'Maulana', 'Akbar', 'Fauzan', 'Kurniawan', 'Nugroho', 'Santoso', 'Setiawan', 'Wibowo', 'Wijaya', 'Kusuma', 'Putra', 'Putri', 'Sari', 'Lestari', 'Wulandari', 'Rahmawati', 'Safitri', 'Ningsih', 'Handayani', 'Anggraini', 'Puspita', 'Permata', 'Maharani', 'Oktaviani', 'Fitriani', 'Cahyani', 'Azzahra', 'Salsabila', 'Humaira', 'Syifa', 'Hasanah', 'Khairunnisa']
    },
    kalteng_dayak: {
      cowok: ['Tjilik', 'Agustin', 'Sigit', 'Yansen', 'Bambang', 'Hendri', 'Yohanes', 'Christian', 'Daniel', 'Emanuel', 'Ferdinand', 'Gideon', 'Harun', 'Imanuel', 'Jonathan', 'Kristian', 'Lukas', 'Markus', 'Nikolas', 'Oktavianus', 'Paulus', 'Rafael', 'Samuel', 'Thomas', 'Victor', 'Willy', 'Yosua', 'Andrian', 'Beni', 'Dedi', 'Eko', 'Ferry', 'Guntur', 'Hery', 'Irwan', 'Jefry', 'Kurnia', 'Leno', 'Marthin', 'Nopri', 'Oki', 'Piter', 'Rico', 'Roni', 'Sandi', 'Tomi', 'Ujang', 'Viko', 'Wendi', 'Yudi'],
      cewek: ['Nadia', 'Yuliana', 'Kristina', 'Maria', 'Agnes', 'Bella', 'Clara', 'Debora', 'Ester', 'Febriana', 'Grace', 'Hana', 'Irene', 'Jessica', 'Klara', 'Lidya', 'Marta', 'Natalia', 'Olivia', 'Priska', 'Rachel', 'Sinta', 'Theresia', 'Veronika', 'Winda', 'Yohana', 'Ayu', 'Citra', 'Dewi', 'Eka', 'Fitri', 'Gita', 'Indah', 'Kartika', 'Lestari', 'Maya', 'Nita', 'Oktavia', 'Putri', 'Ratna', 'Sari', 'Tiara', 'Ulfa', 'Vina', 'Wulan', 'Yanti', 'Elisa', 'Friska', 'Hesti', 'Riska'],
      belakang: ['Riwut', 'Naras', 'Teras', 'Binti', 'Kiting', 'Nahan', 'Sangkai', 'Rangin', 'Usup', 'Tundjan', 'Djamin', 'Daman', 'Lampe', 'Garang', 'Singam', 'Tampung', 'Baring', 'Kahan', 'Mihar', 'Nyahu', 'Pahoe', 'Rambang', 'Samba', 'Tambun', 'Ugang', 'Wawan', 'Batuah', 'Danum', 'Kahayan', 'Mentaya', 'Barito', 'Kapuas', 'Katingan', 'Rungan', 'Manuhing', 'Tingang', 'Garing', 'Talawang', 'Mandau', 'Mahar', 'Pangkalan', 'Palangka', 'Buntok', 'Sampit', 'Kasongan', 'Kurun', 'Teweh', 'Cahu', 'Pratama', 'Saputra', 'Wijaya', 'Kusuma', 'Nugroho', 'Santoso', 'Setiawan', 'Sari', 'Lestari', 'Putri', 'Wulandari', 'Oktaviani']
    },
    sulawesi: {
      cowok: ['Andi', 'Daeng', 'La', 'Wa', 'Muhammad', 'Muh', 'Asrul', 'Basri', 'Chairul', 'Darma', 'Erwin', 'Fadli', 'Guntur', 'Hasrul', 'Ikhsan', 'Jufri', 'Kadir', 'Lukman', 'Mansur', 'Nasrul', 'Oktavianus', 'Piter', 'Qadri', 'Rusdi', 'Syamsul', 'Taufik', 'Usman', 'Vicky', 'Wahyudi', 'Yusuf', 'Zul', 'Steven', 'Kevin', 'Billy', 'Jefry', 'Rico', 'Rendy', 'Reza', 'Rian', 'Rizal', 'Ardi', 'Arman', 'Budi', 'Dedi', 'Fajar', 'Hendra', 'Ilham', 'Irwan', 'Rizky', 'Surya'],
      cewek: ['Andi', 'Bes', 'St', 'Sitti', 'Nurul', 'Fitriani', 'Hasnah', 'Indah', 'Jumriati', 'Kartini', 'Lestari', 'Mardiana', 'Nadia', 'Oktavia', 'Putri', 'Rahma', 'Sari', 'Tika', 'Ulfa', 'Vivi', 'Wahyuni', 'Yanti', 'Zahra', 'Grace', 'Priscilla', 'Jessica', 'angel', 'Bella', 'Cindy', 'Dian', 'Eka', 'Fani', 'Gita', 'Hana', 'Intan', 'Jihan', 'Kiki', 'Lia', 'Maya', 'Nisa', 'Olin', 'Rina', 'Sinta', 'Tari', 'Umi', 'Vina', 'Wulan', 'Yuni', 'Ayu', 'Citra'],
      belakang: ['Mattalatta', 'Pattiroi', 'Pangerang', 'Mappanyukki', 'Kalla', 'Tanjung', 'Syahrul', 'Yasin', 'Limpo', 'Latuconsina', 'Mangindaan', 'Sondakh', 'Runtuwene', 'Worang', 'Kandouw', 'Lumentut', 'Tangkere', 'Rorong', 'Mamuaya', 'Kawilarang', 'Lasut', 'Pangemanan', 'Polii', 'Rattu', 'Sangkoy', 'Tumbelaka', 'Wowor', 'Baso', 'Baco', 'Sikki', 'Tiro', 'Gowa', 'Bone', 'Wajo', 'Soppeng', 'Luwu', 'Toraja', 'Pratama', 'Saputra', 'Hidayat', 'Ramadhan', 'Maulana', 'Akbar', 'Hakim', 'Rahman', 'Salim', 'Nugroho', 'Santoso', 'Setiawan', 'Wijaya', 'Kusuma', 'Putra', 'Putri', 'Sari', 'Lestari', 'Wulandari', 'Rahmawati', 'Safitri', 'Ningsih', 'Handayani']
    },
    timur: {
      cowok: ['I Putu', 'I Made', 'I Nyoman', 'I Ketut', 'I Gede', 'I Wayan', 'Anak Agung', 'Ida Bagus', 'Lalu', 'Yohanes', 'Petrus', 'Frans', 'Marius', 'Yosef', 'Lukas', 'Markus', 'Mateus', 'Karel', 'Melkior', 'Obed', 'Yance', 'Beni', 'Darius', 'Edison', 'Ferry', 'Gerson', 'Hengki', 'Isak', 'Jhon', 'Kornelis', 'Lazarus', 'Marten', 'Niko', 'Oskar', 'Paskalis', 'Riki', 'Sam', 'Titus', 'Urbanus', 'Viktor', 'Willem', 'Yulius', 'Zakeus', 'Budi', 'Andi', 'Rizky', 'Fajar', 'Hendra', 'Surya'],
      cewek: ['Ni Putu', 'Ni Made', 'Ni Nyoman', 'Ni Ketut', 'Ni Luh', 'Ni Wayan', 'Desak', 'Gusti Ayu', 'Baiq', 'Maria', 'Yohana', 'Marta', 'Magdalena', 'Elisabet', 'Theresia', 'Veronika', 'Kristina', 'Agnes', 'Lusia', 'Rina', 'Dewi', 'Sari', 'Putri', 'Intan', 'Maya', 'Wulan', 'Ayu', 'Citra', 'Nadia', 'Fitri', 'Lestari', 'Indah', 'Ratna', 'Siska', 'Tari', 'Vina', 'Yanti', 'Yuliana', 'Anastasia', 'Brigita', 'Dina', 'Eka', 'Fani', 'Gita', 'Hana', 'Irene', 'Jessica', 'Klara', 'Lina', 'Mona'],
      belakang: ['Mahendra', 'Wijaya', 'Kusuma', 'Pratama', 'Saputra', 'Darmawan', 'Surya', 'Putra', 'Putri', 'Sari', 'Lestari', 'Ayu', 'Dewi', 'Candra', 'Budiarta', 'Gunawan', 'Hartawan', 'Indrawan', 'Jaya', 'Kartika', 'Laksmana', 'Merta', 'Nugraha', 'Pramana', 'Raharja', 'Santika', 'Suardana', 'Sudarsana', 'Sujana', 'Sukarta', 'Sutama', 'Suweta', 'Wardana', 'Wibawa', 'Yasa', 'Pattimura', 'Latuconsina', 'Pattinama', 'Tuhuteru', 'Soumokil', 'Wattimena', 'Leimena', 'Rumaropen', 'Wenda', 'Kogoya', 'Tabuni', 'Yikwa', 'Pigai', 'Wanggai', 'Mandowen', 'Numberi', 'Suebu', 'Kambu', 'Faidiban', 'Aibekob', 'Rumkorem', 'Sroyer', 'Yoku', 'Bonay', 'Rumbewas']
    },
    sg: {
      cowok: ['Brandon', 'Ethan', 'Ryan', 'Marcus', 'Daniel', 'Justin', 'Bryan', 'Caleb', 'Amirul', 'Danish', 'Harith', 'Syafiq', 'Zulhilmi', 'Vikram', 'Arvind', 'Rohan', 'Benjamin', 'Nicholas', 'Joshua', 'Kenneth', 'Jerald', 'Darren', 'Shawn', 'Terence'],
      cewek: ['Evelyn', 'Chloe', 'Rachel', 'Ashley', 'Clarissa', 'Jolene', 'Siti', 'Nurul', 'Aishah', 'Farah', 'Nabilah', 'Kavitha', 'Priya', 'Divya', 'Michelle', 'Nicole', 'Charmaine', 'Valerie', 'Hannah', 'Sabrina', 'Bernice', 'Audrey', 'Felicia', 'Kimberly'],
      belakang: ['Tan', 'Lim', 'Koh', 'Ng', 'Teo', 'Ong', 'Goh', 'Chua', 'Chan', 'Lee', 'Wong', 'Yeo', 'Chew', 'Sim', 'Ho', 'Loh', 'Kwek', 'Pang', 'Nair', 'Menon', 'Pillai', 'Hakim', 'Rashid', 'Iskandar', 'Firdaus', 'Salleh']
    },
    my: {
      cowok: ['Aiman', 'Hariz', 'Haziq', 'Syafiq', 'Danish', 'Farhan', 'Zulfikar', 'Hakim', 'Luqman', 'Faiz', 'Irfan', 'Firdaus', 'Azlan', 'Khairul', 'Razak', 'Wei', 'Jun', 'Zhi', 'Arjun', 'Dinesh', 'Karthik', 'Nabil', 'Taufik', 'Haikal'],
      cewek: ['Nurul', 'Aina', 'Balqis', 'Farah', 'Zulaikha', 'Aisyah', 'Siti', 'Nabilah', 'Sofea', 'Hana', 'Amira', 'Izzah', 'Syuhada', 'Puteri', 'Mei', 'Xin', 'Jia', 'Priya', 'Anjali', 'Deepa', 'Kavitha', 'Maisarah', 'Liyana', 'Fatin'],
      belakang: ['Zulkifli', 'Abdullah', 'Ismail', 'Hassan', 'Rahman', 'Razali', 'Aziz', 'Rosli', 'Mansor', 'Bakar', 'Hamid', 'Tan', 'Lim', 'Wong', 'Chong', 'Subramaniam', 'Krishnan', 'Ramasamy', 'Nor', 'Nordin', 'Salleh', 'Kamal']
    },
    bn: {
      cowok: ['Awangku', 'Pengiran', 'Hafiz', 'Syazwan', 'Akmal', 'Haziq', 'Fakhri', 'Azim', 'Zulfaqar', 'Nazirul', 'Aiman', 'Danish', 'Izzuddin', 'Faizal', 'Hakimi', 'Rasyid', 'Salman', 'Hamizan'],
      cewek: ['Dayangku', 'Nur', 'Amalina', 'Siti', 'Nabilah', 'Hanisah', 'Farhana', 'Afiqah', 'Syazwani', 'Zafirah', 'Azira', 'Atikah', 'Raihanah', 'Wardina', 'Alia', 'Nadia', 'Izzati', 'Balqis'],
      belakang: ['Hamid', 'Yunus', 'Matassim', 'Japar', 'Hashim', 'Moksin', 'Bakar', 'Salleh', 'Osman', 'Ibrahim', 'Metussin', 'Damit', 'Serudin', 'Husin', 'Latif', 'Chuchu', 'Tajuddin']
    },
    tl: {
      cowok: ['Joao', 'Mateus', 'Jose', 'Carlos', 'Domingos', 'Antonio', 'Francisco', 'Manuel', 'Pedro', 'Abel', 'Agostinho', 'Albino', 'Paulo', 'Luis', 'Fernando', 'Rui', 'Helder', 'Nuno'],
      cewek: ['Maria', 'Domingas', 'Ana', 'Beatriz', 'Helena', 'Rosa', 'Filomena', 'Teresa', 'Lucia', 'Isabel', 'Catarina', 'Paulina', 'Madalena', 'Jacinta', 'Sofia', 'Carla', 'Marta', 'Joana'],
      belakang: ['Guterres', 'Ximenes', 'Gusmao', 'Pereira', 'Soares', 'Belo', 'Araujo', 'da Silva', 'dos Santos', 'Alves', 'Mendonca', 'Freitas', 'Amaral', 'Martins', 'Costa', 'Carvalho', 'Tilman', 'Pires']
    },
    th: {
      cowok: ['Somchai', 'Nattapong', 'Thanawat', 'Kittisak', 'Arthit', 'Preecha', 'Anurak', 'Chaiwat', 'Kriangkrai', 'Noppadol', 'Pisit', 'Somsak', 'Tawan', 'Wichai', 'Yutthaphong', 'Panuwat', 'Sarawut', 'Supachai', 'Woraphat', 'Jakkrapong', 'Adisorn', 'Boonmee', 'Chatchai', 'Decha'],
      cewek: ['Ploy', 'Pimchanok', 'Kanyawee', 'Mintra', 'Nattaya', 'Suthida', 'Siriporn', 'Chompoo', 'Kanokwan', 'Lalita', 'Mali', 'Orathai', 'Patcharin', 'Rattana', 'Sasitorn', 'Supaporn', 'Thida', 'Wanida', 'Waraporn', 'Yanin', 'Nicha', 'Fern', 'Baifern', 'Pattarawadee'],
      belakang: ['Chaiyaphum', 'Srisai', 'Wongsawat', 'Sukhon', 'Wattana', 'Phanit', 'Charoen', 'Rattanakosin', 'Suwan', 'Sae-Lim', 'Promma', 'Sombat', 'Chanthaburi', 'Kittikorn', 'Petchaburi', 'Thongchai', 'Siriwat', 'Vongsa', 'Boonliang', 'Chaisiri']
    },
    mm: {
      cowok: ['Kyaw', 'Aung', 'Min', 'Htet', 'Thura', 'Zayar', 'Phyo', 'Kaung', 'Ye', 'Hlaing', 'Ko', 'Myo', 'Naing', 'Soe', 'Thet', 'Tun', 'Wai', 'Zaw', 'Sithu', 'Yan', 'Nyi', 'Lin'],
      cewek: ['Htet', 'Su', 'Aye', 'May', 'Ei', 'Khin', 'Nang', 'Nwe', 'Phyu', 'Shwe', 'Thin', 'Wint', 'Yoon', 'Zin', 'Chaw', 'Hnin', 'Kay', 'Lwin', 'Moe', 'Thandar', 'Hayman', 'Myat'],
      belakang: ['Zin Htet', 'Thu Ya', 'Khant Zaw', 'Min Tun', 'Ko Oo', 'Wai Yan', 'Myat Noe', 'Chan Myae', 'Thu Tun', 'Sanda Kyaw', 'Yadanar Win', 'Paing Soe', 'Naing Lin', 'Aung Kyaw', 'Hlaing Oo', 'Thura Zaw', 'Khin Maung', 'Lwin Oo']
    },
    bd: {
      cowok: ['Tanvir', 'Farhan', 'Nafis', 'Arif', 'Rakib', 'Mehedi', 'Tariq', 'Imran', 'Sajib', 'Mahmud', 'Shafiq', 'Fahim', 'Ashik', 'Kamrul', 'Naim', 'Rubel', 'Sohag', 'Tasnimul', 'Zayed', 'Adnan'],
      cewek: ['Nusrat', 'Tasnim', 'Mehjabin', 'Samira', 'Farzana', 'Sadia', 'Sumaiya', 'Tanjina', 'Nabila', 'Sabina', 'Raisa', 'Anika', 'Lamia', 'Maliha', 'Nadia', 'Jannat', 'Sharmin', 'Tania', 'Mim', 'Fariha'],
      belakang: ['Rahman', 'Chowdhury', 'Uddin', 'Islam', 'Hossain', 'Ahmed', 'Karim', 'Mahmud', 'Sarker', 'Talukder', 'Bhuiyan', 'Miah', 'Siddiqui', 'Hasan', 'Khatun', 'Begum', 'Akter', 'Sultana', 'Ali', 'Khan']
    },
    'in': {
      cowok: ['Aarav', 'Rohan', 'Vikram', 'Arjun', 'Siddharth', 'Kabir', 'Aditya', 'Karan', 'Rahul', 'Rajesh', 'Sanjay', 'Varun', 'Nikhil', 'Pranav', 'Manish', 'Deepak', 'Suresh', 'Dev', 'Harsh', 'Vihaan', 'Vivaan', 'Ankit'],
      cewek: ['Priya', 'Ananya', 'Neha', 'Kavya', 'Pooja', 'Shreya', 'Aisha', 'Divya', 'Isha', 'Meera', 'Nandini', 'Riya', 'Sanya', 'Tanvi', 'Vidya', 'Kiran', 'Aditi', 'Nisha', 'Sneha', 'Swati', 'Zoya', 'Diya'],
      belakang: ['Sharma', 'Patel', 'Singh', 'Nair', 'Verma', 'Iyer', 'Kapoor', 'Reddy', 'Malhotra', 'Gupta', 'Joshi', 'Kulkarni', 'Chatterjee', 'Banerjee', 'Das', 'Mehta', 'Rao', 'Pillai', 'Desai', 'Agarwal', 'Bose', 'Khanna']
    },
    pk: {
      cowok: ['Bilal', 'Hamza', 'Usman', 'Tariq', 'Faisal', 'Zain', 'Saad', 'Salman', 'Imran', 'Hassan', 'Kamran', 'Shahid'],
      cewek: ['Ayesha', 'Fatima', 'Zainab', 'Hira', 'Sana', 'Mahira', 'Amina', 'Iqra', 'Noor', 'Maryam', 'Sadia', 'Kiran'],
      belakang: ['Khan', 'Malik', 'Qureshi', 'Raza', 'Sheikh', 'Siddiqui', 'Abbasi', 'Butt', 'Jutt', 'Awan', 'Chaudhry', 'Mirza']
    },
    ir: {
      cowok: ['Ali', 'Reza', 'Mohammad', 'Amir', 'Hossein', 'Dariush', 'Kian', 'Mehdi', 'Saeed', 'Navid', 'Peyman', 'Ramin'],
      cewek: ['Fatemeh', 'Maryam', 'Sara', 'Narges', 'Shirin', 'Leila', 'Parisa', 'Roya', 'Taraneh', 'Mina', 'Niloufar', 'Yasaman'],
      belakang: ['Mohammadi', 'Hosseini', 'Rezaei', 'Ahmadi', 'Mousavi', 'Karimi', 'Rahimi', 'Farahani', 'Shirazi', 'Tehrani', 'Ghorbani', 'Mansouri']
    },
    iq: {
      cowok: ['Mustafa', 'Haider', 'Omar', 'Zaid', 'Karrar', 'Yousif', 'Abbas', 'Saif', 'Tariq', 'Samer', 'Waleed', 'Noor'],
      cewek: ['Zainab', 'Noor', 'Huda', 'Mariam', 'Rana', 'Dalia', 'Shahad', 'Aya', 'Fatima', 'Ban', 'Lina', 'Safa'],
      belakang: ['Al-Baghdadi', 'Al-Iraqi', 'Al-Rubaye', 'Al-Dulaimi', 'Al-Mansoor', 'Al-Jubouri', 'Al-Tamimi', 'Haddad', 'Kareem', 'Jassim']
    },
    kw: {
      cowok: ['Bader', 'Ahmad', 'Jassim', 'Mishari', 'Fahad', 'Yousef', 'Nasser', 'Hamad', 'Abdulaziz', 'Khaled', 'Talal', 'Rashed'],
      cewek: ['Dalal', 'Hessa', 'Shaikha', 'Lulwa', 'Maha', 'Noura', 'Rawan', 'Abeer', 'Bibi', 'Latifa', 'Fajer', 'Dana'],
      belakang: ['Al-Sabah', 'Al-Kandari', 'Al-Mutairi', 'Al-Ajmi', 'Al-Rashidi', 'Al-Azmi', 'Al-Ghanim', 'Al-Shatti', 'Al-Salem', 'Al-Khaled']
    },
    jo: {
      cowok: ['Zaid', 'Omar', 'Rami', 'Firas', 'Hamza', 'Laith', 'Kareem', 'Tarek', 'Wael', 'Samer', 'Yazan', 'Khaled'],
      cewek: ['Rania', 'Dina', 'Salma', 'Yara', 'Farah', 'Nour', 'Hala', 'Layan', 'Rama', 'Zeina', 'Mira', 'Dana'],
      belakang: ['Al-Majali', 'Al-Tarawneh', 'Al-Momani', 'Haddad', 'Khoury', 'Al-Zoubi', 'Al-Rawashdeh', 'Al-Khasawneh', 'Al-Nsour', 'Al-Rifai']
    },
    sa: {
      cowok: ['Fahad', 'Salman', 'Khalid', 'Abdullah', 'Sultan', 'Faisal', 'Turki', 'Bandar', 'Nasser', 'Majed', 'Saud', 'Tariq'],
      cewek: ['Noura', 'Lama', 'Reem', 'Sara', 'Maha', 'Aljohara', 'Hessa', 'Abeer', 'Amal', 'Dalal', 'Latifa', 'Shahad'],
      belakang: ['Al-Saud', 'Al-Qahtani', 'Al-Dosari', 'Al-Ghamdi', 'Al-Otaibi', 'Al-Harbi', 'Al-Zahrani', 'Al-Mutairi', 'Al-Shammari', 'Al-Anazi']
    },
    ae: {
      cowok: ['Mohammed', 'Rashid', 'Hamdan', 'Mansour', 'Zayed', 'Khalifa', 'Saeed', 'Sultan', 'Ahmed', 'Omar', 'Tariq', 'Majid'],
      cewek: ['Shamma', 'Latifa', 'Maitha', 'Maryam', 'Moza', 'Alia', 'Reem', 'Hind', 'Noura', 'Salama', 'Hessa', 'Fatima'],
      belakang: ['Al-Maktoum', 'Al-Nahyan', 'Al-Qasimi', 'Al-Nuaimi', 'Al-Suwaidi', 'Al-Mazrouei', 'Al-Dhaheri', 'Al-Ketbi', 'Al-Shamsi', 'Al-Falasi']
    },
    qa: {
      cowok: ['Tamim', 'Hamad', 'Jassim', 'Khalifa', 'Abdulrahman', 'Nasser', 'Ali', 'Mohammed', 'Ghanim', 'Faisal', 'Saad', 'Yousef'],
      cewek: ['Moza', 'Al-Mayassa', 'Hind', 'Lulwa', 'Noora', 'Aisha', 'Kholoud', 'Fatima', 'Dana', 'Amna', 'Haya', 'Mariam'],
      belakang: ['Al-Thani', 'Al-Attiyah', 'Al-Kuwari', 'Al-Marri', 'Al-Sulaiti', 'Al-Mannai', 'Al-Khater', 'Al-Dosari', 'Al-Kaabi', 'Al-Mohannadi']
    },
    bh: {
      cowok: ['Salman', 'Hamad', 'Isa', 'Khalifa', 'Ahmed', 'Ali', 'Hassan', 'Yusuf', 'Ibrahim', 'Rashid', 'Abdulla', 'Naser'],
      cewek: ['Sabika', 'Lulwa', 'Noor', 'Sara', 'Mariam', 'Fatima', 'Dana', 'Amina', 'Haya', 'Zainab', 'Mona', 'Reem'],
      belakang: ['Al-Khalifa', 'Al-Doseri', 'Al-Mannai', 'Al-Zayani', 'Al-Buainain', 'Al-Kooheji', 'Al-Jalahma', 'Al-Fadhel', 'Al-Mahmood', 'Al-Arayedh']
    },
    om: {
      cowok: ['Haitham', 'Qaboos', 'Said', 'Tariq', 'Badr', 'Asaad', 'Salim', 'Nasser', 'Khalfan', 'Majid', 'Hamoud', 'Sulaiman'],
      cewek: ['Ahad', 'Muna', 'Nawal', 'Rawan', 'Badriya', 'Thuraya', 'Shamsa', 'Salma', 'Amira', 'Huda', 'Fatma', 'Wafa'],
      belakang: ['Al-Busaidi', 'Al-Harthy', 'Al-Hinai', 'Al-Balushi', 'Al-Lawati', 'Al-Riyami', 'Al-Kindi', 'Al-Zadjali', 'Al-Maamari', 'Al-Maskari']
    },
    ye: {
      cowok: ['Ali', 'Saleh', 'Yahya', 'Mansoor', 'Ghalib', 'Abduh', 'Saeed', 'Nabil', 'Tawfik', 'Fuad', 'Ameen', 'Hussain'],
      cewek: ['Arwa', 'Bilqis', 'Samira', 'Nadia', 'Asmaa', 'Huda', 'Bushra', 'Amat', 'Intisar', 'Warda', 'Salwa', 'Laila'],
      belakang: ['Al-Haddad', 'Al-Saqqaf', 'Al-Attas', 'Al-Jifri', 'Al-Aidid', 'Al-Ahmar', 'Al-Zubairi', 'Al-Kibsi', 'Al-Shatiri', 'Al-Maqtari']
    },
    cn: {
      cowok: ['Wei', 'Jie', 'Hao', 'Lei', 'Ming', 'Jun', 'Yang', 'Chao', 'Bo', 'Qiang', 'Zhi', 'Yuchen'],
      cewek: ['Mei', 'Lin', 'Jing', 'Yan', 'Xiu', 'Ting', 'Fang', 'Na', 'Li', 'Xin', 'Yu', 'Zihan'],
      belakang: ['Wang', 'Li', 'Zhang', 'Liu', 'Chen', 'Yang', 'Huang', 'Zhao', 'Wu', 'Zhou', 'Xu', 'Sun']
    },
    hk: {
      cowok: ['Anson', 'Kelvin', 'Wing', 'Chi-Keung', 'Ka-Ming', 'Ho-Yin', 'Wai-Man', 'lok', 'Raymond', 'Kenneth'],
      cewek: ['Wing-Yan', 'Ka-Yan', 'Siu-Mei', 'Hiu-Tung', 'Chloe', 'Tiffany', 'Mandy', 'Wai-Ling', 'Pui-Shan', 'lok-Yee'],
      belakang: ['Chan', 'Lee', 'Cheung', 'Wong', 'Lau', 'Leung', 'Ng', 'Ho', 'Lam', 'Tang']
    },
    mo: {
      cowok: ['Marco', 'Carlos', 'Ka-Hou', 'Chi-Wai', 'Pedro', 'Alexandre', 'Wai-Kit', 'Paulo'],
      cewek: ['Ines', 'Sofia', 'Ka-Wai', 'Sio-Ieng', 'Beatriz', 'Mariana', 'Wing-Sze', 'Claudia'],
      belakang: ['Silva', 'Ferreira', 'Lei', 'Chan', 'Wong', 'Pereira', 'Cheang', 'Lao']
    },
    tw: {
      cowok: ['Yu-Chen', 'Po-Han', 'Chia-Hao', 'Wei-Ting', 'Chun-Wei', 'Kuan-Yu', 'Zhi-Hao', 'Min-Che'],
      cewek: ['Yi-Chun', 'Shu-Fen', 'Ya-Ting', 'Pei-Shan', 'Chia-Ling', 'Hsin-Yi', 'Mei-Ling', 'Yu-Ting'],
      belakang: ['Chen', 'Lin', 'Huang', 'Chang', 'Lee', 'Wang', 'Wu', 'Liu', 'Tsai', 'Yang']
    },
    kr: {
      cowok: ['Min-jun', 'Seo-jun', 'Do-yun', 'Ji-ho', 'Hyun-woo', 'Jae-hyun', 'Tae-yang', 'Seung-min', 'Jun-ho', 'Dong-hyuk'],
      cewek: ['Seo-yeon', 'Ji-yeon', 'Ha-eun', 'Min-ji', 'Su-bin', 'Soo-jin', 'Ji-soo', 'Yuna', 'Hye-jin', 'Eun-bi'],
      belakang: ['Kim', 'Lee', 'Park', 'Choi', 'Jung', 'Kang', 'Cho', 'Yoon', 'Jang', 'Lim']
    },
    jp: {
      cowok: ['Haruto', 'Ren', 'Sota', 'Yuto', 'Kaito', 'Takumi', 'Kenji', 'Daiki', 'Riku', 'Shota', 'Kenta', 'Hiroshi'],
      cewek: ['Yui', 'Aoi', 'Hina', 'Sakura', 'Rin', 'Mio', 'Haruka', 'Natsuki', 'Ayaka', 'Yuna', 'Mei', 'Kana'],
      belakang: ['Sato', 'Suzuki', 'Takahashi', 'Tanaka', 'Watanabe', 'Ito', 'Yamamoto', 'Nakamura', 'Kobayashi', 'Kato']
    },
    kz: {
      cowok: ['Nursultan', 'Alikhan', 'Aisultan', 'Damir', 'Arman', 'Timur', 'Dias', 'Ruslan', 'Daniyar', 'Marat'],
      cewek: ['Aigerim', 'Madina', 'Aruzhan', 'Dinara', 'Kamila', 'Amina', 'Zarina', 'Aliya', 'Sabina', 'Assel'],
      belakang: ['Akhmetov', 'Serikov', 'Nurlanov', 'Suleimenov', 'Ospanov', 'Kassymov', 'Omarov', 'Alimov']
    },
    kg: {
      cowok: ['Azamat', 'Bekzat', 'Nurbek', 'Ulan', 'Erbol', 'Kanat', 'Mirbek', 'Eldar', 'Askar', 'Timur'],
      cewek: ['Aizada', 'Aiperi', 'Meerim', 'Janyl', 'Bermet', 'Asel', 'Nurgul', 'Cholpon', 'Aidai', 'Gulzat'],
      belakang: ['Aliev', 'Isakov', 'Osmonov', 'Sadykov', 'Mambetov', 'Toktogulov', 'Kasymov', 'Asanov']
    },
    uz: {
      cowok: ['Aziz', 'Javohir', 'Sardor', 'Bekzod', 'Timur', 'Jasur', 'Sherzod', 'Umid', 'Alisher', 'Dilshod'],
      cewek: ['Madina', 'Dilnoza', 'Malika', 'Sevara', 'Nilufar', 'Shahnoza', 'Kamola', 'Zarina', 'Feruza', 'Nodira'],
      belakang: ['Karimov', 'Rakhimov', 'Tursunov', 'Abdullaev', 'Mirzaev', 'Yusupov', 'Nazarov', 'Sharipov']
    },
    tm: {
      cowok: ['Berdi', 'Gurban', 'Serdar', 'Merdan', 'Dovlet', 'Arslan', 'Batyr', 'Maksat', 'Oraz', 'Begench'],
      cewek: ['Gozel', 'Aygul', 'Mahri', 'Jeren', 'Ogul', 'Selbi', 'Leyli', 'Bahar', 'Maral', 'Gulshat'],
      belakang: ['Berdiyev', 'Annayev', 'Durdiyev', 'Atayev', 'Orazov', 'Saparmuradov', 'Charyyev', 'Niyazov']
    },
    tj: {
      cowok: ['Rustam', 'Farrukh', 'Umed', 'Firuz', 'Parviz', 'Suhrob', 'Behruz', 'Daler', 'Shuhrat', 'Khomid'],
      cewek: ['Madina', 'Zuhro', 'Tahmina', 'Farzona', 'Nigora', 'Shahlo', 'Parvina', 'Malika', 'Dilbar', 'Gulnora'],
      belakang: ['Rahimov', 'Sharipov', 'Mirzoev', 'Saidov', 'Nazarov', 'Kholov', 'Boboev', 'Azimov']
    },
    af: {
      cowok: ['Ahmad', 'Hamid', 'Farhad', 'Omid', 'Tariq', 'Jawad', 'Mustafa', 'Bilal', 'Faisal', 'Zabiullah'],
      cewek: ['Mariam', 'Freshta', 'Laila', 'Soraya', 'Nadia', 'Roya', 'Parwana', 'Mina', 'Zainab', 'Sahar'],
      belakang: ['Ahmadi', 'Karimi', 'Rahimi', 'Stanikzai', 'Wardak', 'Noori', 'Mohammadi', 'Hashimi']
    },
    np: { cowok: ['Aarav', 'Bishal', 'Sujan', 'Ramesh', 'Prakash', 'Dipak'], cewek: ['Sita', 'Puja', 'Anjali', 'Sunita', 'Prativa', 'Nisha'], belakang: ['Shrestha', 'Thapa', 'Gurung', 'Tamang', 'Adhikari', 'Karki'] },
    bt: { cowok: ['Tashi', 'Karma', 'Dorji', 'Pema', 'Sonam', 'Jigme'], cewek: ['Dechen', 'Choden', 'Pema', 'Tshering', 'Yangchen', 'Sonam'], belakang: ['Wangchuk', 'Dorji', 'Thinley', 'Namgyel', 'Gyeltshen'] },
    lk: { cowok: ['Kasun', 'Nuwan', 'Dilshan', 'Chathura', 'Roshan', 'Mohamed'], cewek: ['Dilani', 'Nadeesha', 'Kavindi', 'Hashini', 'Fathima', 'Shalini'], belakang: ['Perera', 'Silva', 'Fernando', 'Jayawardena', 'Bandara', 'Rathnayake'] },
    mv: { cowok: ['Ibrahim', 'Ahmed', 'Mohamed', 'Hassan', 'Ali', 'Hussain'], cewek: ['Aishath', 'Aminath', 'Mariyam', 'Fathimath', 'Hawwa', 'Khadheeja'], belakang: ['Rasheed', 'Didi', 'Manik', 'Shareef', 'Nizar', 'Hameed'] },
    sy: { cowok: ['Omar', 'Basel', 'Tarek', 'Mazen', 'Rami', 'Youssef'], cewek: ['Lina', 'Nour', 'Rama', 'Hala', 'Yara', 'Maya'], belakang: ['Al-Assad', 'Al-Shami', 'Al-Halabi', 'Khoury', 'Haddad', 'Al-Mansour'] },
    lb: { cowok: ['Elie', 'Rami', 'Tarek', 'Karim', 'Jad', 'Wael'], cewek: ['Nour', 'Maya', 'Lea', 'Yasmine', 'Zeina', 'Rania'], belakang: ['Khoury', 'Haddad', 'Saad', 'Nassar', 'Hariri', 'Gemayel'] },
    ps: { cowok: ['Ahmad', 'Mahmoud', 'Yousef', 'Khaled', 'Tareq', 'Bilal'], cewek: ['Rasha', 'Dina', 'Lama', 'Noor', 'Hiba', 'Salma'], belakang: ['Al-Qudsi', 'Al-Khalili', 'Darwish', 'Tamimi', 'Barghouti', 'Nabulsi'] },
    az: { cowok: ['Elvin', 'Rashad', 'Tural', 'Farid', 'Orkhan', 'Kamran'], cewek: ['Aynur', 'Leyla', 'Gunel', 'Nigar', 'Sabina', 'Fidan'], belakang: ['Aliyev', 'Mammadov', 'Huseynov', 'Hasanov', 'Gurbanov', 'Rahimov'] },
    ge: { cowok: ['Giorgi', 'Luka', 'Nika', 'Davit', 'Irakli', 'Levan'], cewek: ['Nino', 'Mariam', 'Tamar', 'Ana', 'Salome', 'Ketevan'], belakang: ['Beridze', 'Kapanadze', 'Gelashvili', 'Maisuradze', 'Tsiklauri'] },
    am: { cowok: ['Armen', 'Hayk', 'Tigran', 'Davit', 'Aram', 'Karen'], cewek: ['Ani', 'Nare', 'Mane', 'Lilit', 'Sona', 'Mariam'], belakang: ['Sargsyan', 'Grigoryan', 'Harutyunyan', 'Hakobyan', 'Petrosyan'] },
    mn: { cowok: ['Bat', 'Temuulen', 'Batzorig', 'Enkhbat', 'Ganbold', 'Tuvshin'], cewek: ['Sarantuya', 'Oyun', 'Nomin', 'Anujin', 'Bolormaa', 'Khulan'], belakang: ['Batbayar', 'Ganbaatar', 'Erdene', 'Munkh', 'Sukhbaatar'] },
    kp: { cowok: ['Chol-min', 'Yong-ho', 'Kwang-il', 'Myong-su', 'Sung-ho', 'Jong-il'], cewek: ['Un-ju', 'Hyon-mi', 'Kum-sun', 'Mi-gyong', 'Ok-ju', 'Hye-ryon'], belakang: ['Kim', 'Ri', 'Pak', 'Choe', 'Kang', 'Jang'] },
    cx: { cowok: ['Hafiz', 'Irfan', 'Liam', 'Jack', 'Wei', 'Azman'], cewek: ['Nur', 'Aisyah', 'Chloe', 'Mei', 'Sarah', 'Siti'], belakang: ['Ismail', 'Smith', 'Tan', 'Rahman', 'Lee', 'Wilson'] },
    cc: { cowok: ['Azman', 'Hafiz', 'Zaki', 'Firdaus', 'Liam', 'Noah'], cewek: ['Siti', 'Amina', 'Farah', 'Nadia', 'Emily', 'Grace'], belakang: ['Cocos', 'Ibrahim', 'Ahmad', 'Smith', 'Hassan'] },
    tr: { cowok: ['Emre', 'Mehmet', 'Ahmet', 'Can', 'Burak', 'Yusuf', 'Kerem', 'Murat'], cewek: ['Elif', 'Zeynep', 'Defne', 'Ece', 'Selin', 'Ayşe', 'Fatma', 'Merve'], belakang: ['Yılmaz', 'Kaya', 'Demir', 'Çelik', 'Şahin', 'Yıldız', 'Aydın', 'Öztürk'] },
    cy: { cowok: ['Andreas', 'Giorgos', 'Nikos', 'Kemal', 'Mustafa'], cewek: ['Maria', 'Elena', 'Sophia', 'Ayşe', 'Fatma'], belakang: ['Georgiou', 'Christodoulou', 'Charalambous', 'Mehmet', 'Ioannou'] },
    gr: { cowok: ['Nikos', 'Giorgos', 'Kostas', 'Dimitris', 'Yiannis', 'Alexandros'], cewek: ['Maria', 'Eleni', 'Katerina', 'Sofia', 'Georgia', 'Anna'], belakang: ['Papadopoulos', 'Georgiou', 'Nikolaidis', 'Vasilakis', 'Pappas'] },
    bg: { cowok: ['Georgi', 'Ivan', 'Dimitar', 'Nikolay', 'Stefan', 'Petar'], cewek: ['Maria', 'Elena', 'Viktoria', 'Gabriela', 'Desislava'], belakang: ['Ivanov', 'Georgiev', 'Dimitrov', 'Petrov', 'Nikolov'] },
    ro: { cowok: ['Andrei', 'Alexandru', 'Stefan', 'Mihai', 'Vlad', 'Ionut'], cewek: ['Maria', 'Elena', 'Ioana', 'Andreea', 'Ana', 'Sofia'], belakang: ['Popescu', 'Ionescu', 'Popa', 'Dumitru', 'Stan', 'Stoica'] },
    rs: { cowok: ['Luka', 'Nikola', 'Stefan', 'Marko', 'Aleksandar', 'Milos'], cewek: ['Milica', 'Jelena', 'Marija', 'Ana', 'Jovana', 'Teodora'], belakang: ['Jovanović', 'Petrović', 'Nikolić', 'Marković', 'Đorđević'] },
    mk: { cowok: ['Aleksandar', 'Nikola', 'Marko', 'Filip', 'Stefan', 'Bojan'], cewek: ['Elena', 'Marija', 'Ana', 'Jovana', 'Sara', 'Tamara'], belakang: ['Stojanovski', 'Nikolovski', 'Petrovski', 'Ivanovski', 'Trajkovski'] },
    al: { cowok: ['Ardit', 'Besnik', 'Dritan', 'Erion', 'Gentian', 'Kledi'], cewek: ['Elona', 'Fjolla', 'Besa', 'Arta', 'Drita', 'Era'], belakang: ['Hoxha', 'Shehu', 'Prifti', 'Kola', 'Basha', 'Berisha'] },
    me: { cowok: ['Luka', 'Marko', 'Nikola', 'Stefan', 'Miloš', 'Vuk'], cewek: ['Jelena', 'Milica', 'Ana', 'Sara', 'Ksenija', 'Marija'], belakang: ['Popović', 'Marković', 'Kovačević', 'Vuković', 'Ivanović'] },
    ba: { cowok: ['Amar', 'Tarik', 'Emir', 'Haris', 'Mirza', 'Kenan'], cewek: ['Amina', 'Lejla', 'Lamija', 'Selma', 'Emina', 'Sara'], belakang: ['Hodžić', 'Kovačević', 'Marković', 'Hadžić', 'Begić'] },
    hr: { cowok: ['Luka', 'Ivan', 'Marko', 'Josip', 'Filip', 'Mateo'], cewek: ['Mia', 'Lucija', 'Sara', 'Ana', 'Petra', 'Ivana'], belakang: ['Horvat', 'Kovačević', 'Babić', 'Marić', 'Novak'] },
    si: { cowok: ['Luka', 'Jan', 'Nik', 'Marko', 'Žan', 'Matej'], cewek: ['Eva', 'Sara', 'Lara', 'Ana', 'Maja', 'Nika'], belakang: ['Novak', 'Horvat', 'Kovačič', 'Krajnc', 'Zupančič'] },
    hu: { cowok: ['Bence', 'Máté', 'Levente', 'Dávid', 'Ádám', 'Péter'], cewek: ['Hanna', 'Anna', 'Léna', 'Zsófia', 'Luca', 'Eszter'], belakang: ['Nagy', 'Kovács', 'Tóth', 'Szabó', 'Horváth', 'Varga'] },
    at: { cowok: ['Lukas', 'Tobias', 'Maximilian', 'Felix', 'Jonas', 'Paul'], cewek: ['Anna', 'Emma', 'Marie', 'Sophia', 'Lena', 'Mia'], belakang: ['Gruber', 'Huber', 'Bauer', 'Wagner', 'Müller', 'Pichler'] },
    cz: { cowok: ['Jakub', 'Jan', 'Tomáš', 'Lukáš', 'Matěj', 'Petr'], cewek: ['Eliška', 'Tereza', 'Anna', 'Adéla', 'Natálie', 'Karolína'], belakang: ['Novák', 'Svoboda', 'Novotný', 'Dvořák', 'Černý', 'Procházka'] },
    sk: { cowok: ['Jakub', 'Samuel', 'Adam', 'Michal', 'Tomáš', 'Lukáš'], cewek: ['Sofia', 'Nina', 'Natália', 'Ema', 'Viktória', 'Eliška'], belakang: ['Horváth', 'Kováč', 'Varga', 'Tóth', 'Nagy', 'Baláž'] },
    pl: { cowok: ['Antoni', 'Jan', 'Jakub', 'Aleksander', 'Franciszek', 'Piotr'], cewek: ['Zuzanna', 'Julia', 'Zofia', 'Hanna', 'Maja', 'Lena'], belakang: ['Nowak', 'Kowalski', 'Wiśniewski', 'Wójcik', 'Kowalczyk', 'Kamiński'] },
    de: { cowok: ['Lukas', 'Leon', 'Finn', 'Noah', 'Paul', 'Jonas', 'Felix', 'Max'], cewek: ['Emma', 'Hannah', 'Mia', 'Sophia', 'Emilia', 'Lina', 'Anna'], belakang: ['Müller', 'Schmidt', 'Schneider', 'Fischer', 'Weber', 'Meyer', 'Wagner'] },
    ch: { cowok: ['Luca', 'Noah', 'Liam', 'Matteo', 'Leon', 'Julian'], cewek: ['Mia', 'Emma', 'Sofia', 'Elena', 'Lina', 'Lea'], belakang: ['Müller', 'Meier', 'Schmid', 'Keller', 'Weber', 'Huber'] },
    li: { cowok: ['Lukas', 'Noah', 'Leon', 'Fabian', 'Jonas'], cewek: ['Emma', 'Mia', 'Sofia', 'Anna', 'Lea'], belakang: ['Büchel', 'Beck', 'Frick', 'Marx', 'Ritter'] },
    it: { cowok: ['Leonardo', 'Francesco', 'Alessandro', 'Lorenzo', 'Mattia', 'Marco', 'Matteo'], cewek: ['Sofia', 'Giulia', 'Aurora', 'Alice', 'Ginevra', 'Chiara', 'Elena'], belakang: ['Rossi', 'Russo', 'Ferrari', 'Esposito', 'Bianchi', 'Romano', 'Colombo'] },
    va: { cowok: ['Francesco', 'Marco', 'Lorenzo', 'Giovanni', 'Pietro'], cewek: ['Maria', 'Chiara', 'Sofia', 'Elena'], belakang: ['Rossi', 'Bianchi', 'Conti', 'Moretti'] },
    sm: { cowok: ['Lorenzo', 'Matteo', 'Federico', 'Andrea', 'Marco'], cewek: ['Sofia', 'Giulia', 'Chiara', 'Sara', 'Elena'], belakang: ['Guidi', 'Michelotti', 'Gasperoni', 'Casali', 'Berti'] },
    mt: { cowok: ['Luca', 'Liam', 'Matthew', 'Jacob', 'Noah', 'Daniel'], cewek: ['Elena', 'Emma', 'Mia', 'Julia', 'Maya', 'Sofia'], belakang: ['Borg', 'Camilleri', 'Vella', 'Farrugia', 'Zammit', 'Galea'] },
    nl: { cowok: ['Daan', 'Sem', 'Lucas', 'Levi', 'Finn', 'Bram', 'Noah'], cewek: ['Emma', 'Julia', 'Sophie', 'Tess', 'Mila', 'Lotte', 'Zoë'], belakang: ['de Jong', 'Jansen', 'de Vries', 'van den Berg', 'Bakker', 'Visser'] },
    be: { cowok: ['Arthur', 'Noah', 'Louis', 'Liam', 'Jules', 'Lucas'], cewek: ['Olivia', 'Emma', 'Louise', 'Mila', 'Alice', 'Camille'], belakang: ['Peeters', 'Janssens', 'Maes', 'Jacobs', 'Mertens', 'Dubois'] },
    lu: { cowok: ['Leo', 'Liam', 'Noah', 'Gabriel', 'Louis', 'Lucas'], cewek: ['Emma', 'Mia', 'Lara', 'Sofia', 'Eva', 'Lena'], belakang: ['Schmit', 'Muller', 'Weber', 'Hoffmann', 'Wagner', 'Klein'] },
    fr: { cowok: ['Léo', 'Gabriel', 'Raphaël', 'Arthur', 'Louis', 'Lucas', 'Hugo'], cewek: ['Jade', 'Louise', 'Emma', 'Ambre', 'Alice', 'Chloé', 'Camille'], belakang: ['Martin', 'Bernard', 'Thomas', 'Petit', 'Robert', 'Richard', 'Durand'] },
    mc: { cowok: ['Louis', 'Pierre', 'Alexandre', 'Andrea', 'Lorenzo'], cewek: ['Charlotte', 'Camille', 'Pauline', 'Beatrice', 'Sofia'], belakang: ['Grimaldi', 'Pastor', 'Bianchi', 'Rossi', 'Rinaldi'] },
    ad: { cowok: ['Marc', 'Pol', 'Àlex', 'Eric', 'Joan'], cewek: ['Laia', 'Carla', 'Paula', 'Martina', 'Júlia'], belakang: ['Martí', 'García', 'López', 'Fernández', 'Solé'] },
    es: { cowok: ['Hugo', 'Mateo', 'Martín', 'Lucas', 'Leo', 'Daniel', 'Pablo'], cewek: ['Lucía', 'Sofía', 'Martina', 'María', 'Julia', 'Paula', 'Valeria'], belakang: ['García', 'Rodríguez', 'González', 'Fernández', 'López', 'Martínez', 'Sánchez'] },
    pt: { cowok: ['Francisco', 'Afonso', 'João', 'Tomás', 'Duarte', 'Rodrigo'], cewek: ['Maria', 'Leonor', 'Matilde', 'Beatriz', 'Carolina', 'Mariana'], belakang: ['Silva', 'Santos', 'Ferreira', 'Pereira', 'Oliveira', 'Costa'] },
    gb: { cowok: ['Oliver', 'George', 'Arthur', 'Noah', 'Muhammad', 'Leo', 'Harry'], cewek: ['Olivia', 'Amelia', 'Isla', 'Ava', 'Mia', 'Ivy', 'Lily'], belakang: ['Smith', 'Jones', 'Williams', 'Taylor', 'Brown', 'Davies', 'Wilson'] },
    ie: { cowok: ['Jack', 'Noah', 'James', 'Conor', 'Rían', 'Liam'], cewek: ['Grace', 'Fiadh', 'Emily', 'Sophie', 'Hannah', 'Aoife'], belakang: ['Murphy', 'Kelly', 'O\'Sullivan', 'Walsh', 'Smith', 'O\'Brien'] },
    dk: { cowok: ['William', 'Oscar', 'Carl', 'Oliver', 'Noah', 'Emil'], cewek: ['Alma', 'Agnes', 'Ella', 'Freja', 'Clara', 'Emma'], belakang: ['Nielsen', 'Jensen', 'Hansen', 'Pedersen', 'Andersen', 'Christensen'] },
    se: { cowok: ['Lucas', 'Liam', 'William', 'Elias', 'Noah', 'Hugo'], cewek: ['Alice', 'Maja', 'Vera', 'Alma', 'Selma', 'Elsa'], belakang: ['Andersson', 'Johansson', 'Karlsson', 'Nilsson', 'Eriksson', 'Larsson'] },
    no: { cowok: ['Jakob', 'Emil', 'Noah', 'Oliver', 'Filip', 'Lucas'], cewek: ['Nora', 'Emma', 'Ella', 'Maja', 'Olivia', 'Sofie'], belakang: ['Hansen', 'Johansen', 'Olsen', 'Larsen', 'Andersen', 'Pedersen'] },
    fi: { cowok: ['Leo', 'Eino', 'Oliver', 'Elias', 'Väinö', 'Onni'], cewek: ['Aino', 'Olivia', 'Aada', 'Lilja', 'Eevi', 'Sofia'], belakang: ['Korhonen', 'Virtanen', 'Mäkinen', 'Nieminen', 'Mäkelä', 'Hämäläinen'] },
    is: { cowok: ['Aron', 'Jón', 'Alexander', 'Emil', 'Kári', 'Viktor'], cewek: ['Embla', 'Katla', 'Sara', 'Hekla', 'Sól', 'Anna'], belakang: ['Jónsson', 'Sigurðsson', 'Guðmundsson', 'Einarsson', 'Gunnarsson'] },
    lt: { cowok: ['Lukas', 'Matas', 'Nojus', 'Benas', 'Markas', 'Jonas'], cewek: ['Emilija', 'Sofija', 'Lėja', 'Amelija', 'Gabija'], belakang: ['Kazlauskas', 'Jankauskas', 'Petrauskas', 'Stankevičius', 'Vasiliauskas'] },
    lv: { cowok: ['Roberts', 'Olivers', 'Markuss', 'Gustavs', 'Jēkabs'], cewek: ['Sofija', 'Alise', 'Marta', 'Emīlija', 'Anna'], belakang: ['Bērziņš', 'Kalniņš', 'Ozoliņš', 'Jansons', 'Ozols'] },
    ee: { cowok: ['Robin', 'Sebastian', 'Rasmus', 'Oliver', 'Hugo', 'Mark'], cewek: ['Sofia', 'Mia', 'Emma', 'Eva', 'Saara'], belakang: ['Tamm', 'Saar', 'Sepp', 'Mägi', 'Kask', 'Kukk'] },
    ua: { cowok: ['Artem', 'Dmytro', 'Maksym', 'Oleksandr', 'Bohdan', 'Taras'], cewek: ['Sofiia', 'Anastasiia', 'Mariia', 'Viktoriia', 'Solomiia'], belakang: ['Melnyk', 'Shevchenko', 'Kovalenko', 'Bondarenko', 'Tkachenko'] },
    md: { cowok: ['Alexandru', 'Ion', 'Andrei', 'Dumitru', 'Maxim', 'Mihai'], cewek: ['Sofia', 'Victoria', 'Anastasia', 'Daria', 'Maria'], belakang: ['Rusu', 'Ceban', 'Ciobanu', 'Lungu', 'Munteanu'] },
    by: { cowok: ['Artem', 'Maksim', 'Mikita', 'Ivan', 'Aliaksandr', 'Dzmitry'], cewek: ['Safiya', 'Darya', 'Maryia', 'Hanna', 'Palina'], belakang: ['Ivanov', 'Kavalenko', 'Novik', 'Moroz', 'Kozlov'] },
    ru: { cowok: ['Alexander', 'Mikhail', 'Maxim', 'Artem', 'Ivan', 'Dmitry', 'Sergey'], cewek: ['Sofia', 'Anna', 'Maria', 'Anastasia', 'Daria', 'Victoria'], belakang: ['Ivanov', 'Smirnov', 'Kuznetsov', 'Popov', 'Sokolov', 'Volkov'] },
    la: {
      cowok: ['Somchai', 'Khamla', 'Bounmy', 'Sengphet', 'Anousone', 'Phouthone', 'Souksavanh', 'Vixay', 'Khamphanh', 'Thongdy', 'Somsak', 'Oudom'],
      cewek: ['Chanthaly', 'Khamla', 'Noy', 'Boua', 'Malaythong', 'Soudaphone', 'Keo', 'Vilayphone', 'Phetsamone', 'Latsamy', 'Dao', 'Thip'],
      belakang: ['Vongsa', 'Phomvihane', 'Keomany', 'Sisoulith', 'Chanthavong', 'Bounma', 'Khamphoui', 'Inthavong', 'Rattanavong', 'Sayavong']
    },
    kh: {
      cowok: ['Sokha', 'Dara', 'Vannak', 'Rithy', 'Borey', 'Kosal', 'Visal', 'Sovann', 'Piseth', 'Narith', 'Chann', 'Pheap'],
      cewek: ['Sophea', 'Bopha', 'Malis', 'Sreymom', 'Chanthou', 'Kanya', 'Leakhena', 'Sovannary', 'Kunthea', 'Rachana', 'Sreyneang', 'Nary'],
      belakang: ['Sok', 'Chan', 'Chea', 'Heng', 'Lim', 'Mao', 'Nhem', 'Ouk', 'Phan', 'Ros', 'Sam', 'Touch']
    },
    vn: {
      cowok: ['Minh', 'Anh', 'Hung', 'Tuan', 'Duc', 'Hoang', 'Long', 'Quang', 'Nam', 'Hai', 'Khoa', 'Dat', 'Khang', 'Phong', 'Trung'],
      cewek: ['Linh', 'Trang', 'Huong', 'Thao', 'Phuong', 'Ngoc', 'Vy', 'Ha', 'Mai', 'Lan', 'Nhi', 'Quynh', 'Han', 'Uyen', 'Chi'],
      belakang: ['Nguyen', 'Tran', 'Le', 'Pham', 'Hoang', 'Huynh', 'Phan', 'Vu', 'Vo', 'Dang', 'Bui', 'Do', 'Ho', 'Ngo', 'Duong']
    },
    ph: {
      cowok: ['Jose', 'Juan', 'Mark', 'Carlo', 'Angelo', 'Miguel', 'Rafael', 'Gabriel', 'Christian', 'Joshua', 'Paolo', 'Marco', 'Andres', 'Lorenzo'],
      cewek: ['Maria', 'Angel', 'Nicole', 'Camille', 'Bea', 'Andrea', 'Jasmine', 'Sofia', 'Bianca', 'Patricia', 'Clarisse', 'Mikaela', 'Tricia', 'Katrina'],
      belakang: ['Santos', 'Reyes', 'Cruz', 'Bautista', 'Ocampo', 'Garcia', 'Mendoza', 'Torres', 'Tomas', 'Andales', 'Gonzales', 'Ramos', 'Aquino', 'Navarro']
    },
    /* P645: Bank nama lengkap 54 negara Afrika agar nama NPC selalu sesuai negara */
    eg: { cowok: ['Omar', 'Youssef', 'Ahmed', 'Karim', 'Tarek', 'Mostafa', 'Mahmoud', 'Khaled'], cewek: ['Nour', 'Mariam', 'Salma', 'Yasmine', 'Farah', 'Hana', 'Aya'], belakang: ['Hassan', 'El-Sayed', 'Mansour', 'Ibrahim', 'Farouk', 'Nabil', 'Kamel'] },
    ma: { cowok: ['Youssef', 'Amine', 'Mehdi', 'Hamza', 'Anas', 'Omar', 'Saad'], cewek: ['Salma', 'Ines', 'Kenza', 'Yasmine', 'Nadia', 'Imane', 'Lina'], belakang: ['Benali', 'El-Amrani', 'Berrada', 'Tazi', 'Fassi', 'Idrissi', 'Chraibi'] },
    dz: { cowok: ['Rayan', 'Adam', 'Yanis', 'Karim', 'Walid', 'Mehdi', 'Sofiane'], cewek: ['Ines', 'Lina', 'Yasmine', 'Amira', 'Sarah', 'Meriem', 'Nour'], belakang: ['Benali', 'Mansouri', 'Boudiaf', 'Haddad', 'Khelifi', 'Rahmani'] },
    tn: { cowok: ['Youssef', 'Aziz', 'Mehdi', 'Rayen', 'Malek', 'Sami', 'Firas'], cewek: ['Yasmine', 'Nour', 'Mariem', 'Ines', 'Sarra', 'Eya', 'Amira'], belakang: ['Trabelsi', 'Ben Amor', 'Gharbi', 'Jaziri', 'Mejri', 'Sassi'] },
    ly: { cowok: ['Tariq', 'Omar', 'Khaled', 'Faisal', 'Nasser', 'Adel'], cewek: ['Amina', 'Nadia', 'Salma', 'Huda', 'Layla', 'Rania'], belakang: ['Al-Mansouri', 'Al-Sharif', 'Al-Maghrabi', 'Al-Gaddafi', 'Al-Zawi'] },
    sd: { cowok: ['Ahmed', 'Omer', 'Tariq', 'Mustafa', 'Khalid', 'Hassan'], cewek: ['Razan', 'Aya', 'Maha', 'Reem', 'Noha', 'Dalia'], belakang: ['Osman', 'Ibrahim', 'Abdallah', 'Babiker', 'El-Amin', 'Siddig'] },
    za: { cowok: ['Liam', 'Pieter', 'Johan', 'Willem', 'Hendrik', 'Stefan', 'Ruan', 'Francois', 'Dylan', 'Luke'], cewek: ['Annelize', 'Chloé', 'Mia', 'Emma', 'Zoe', 'Hannah', 'Clarissa', 'Nadia', 'Bianca', 'Lize'], belakang: ['van der Merwe', 'Botha', 'Pretorius', 'du Plessis', 'Venter', 'Coetzee', 'Richter', 'Nel', 'Steyn', 'Joubert'] },
    na: { cowok: ['Lukas', 'Hendrik', 'Johannes', 'Stefan', 'Markus', 'David', 'Daniel'], cewek: ['Anna', 'Lena', 'Maria', 'Sophia', 'Emma', 'Helena', 'Lina'], belakang: ['Becker', 'Shikongo', 'Kruger', 'Nghipondoka', 'Botha', 'Schmidt'] },
    bw: { cowok: ['Kagiso', 'Thabo', 'Tshepo', 'Neo', 'Kabelo', 'Olebogeng'], cewek: ['Lesego', 'Tshegofatso', 'Kefilwe', 'Mpho', 'Lorato', 'Boitumelo'], belakang: ['Modise', 'Kgosi', 'Molefe', 'Phiri', 'Motsumi', 'Khumalo'] },
    sz: { cowok: ['Sibusiso', 'Sipho', 'Mandla', 'Bongani', 'Thulani', 'Muzi'], cewek: ['Nomcebo', 'Nokuthula', 'Thandi', 'Zanele', 'Lindiwe', 'Nomsa'], belakang: ['Dlamini', 'Nkosi', 'Mamba', 'Zwane', 'Simelane', 'Khumalo'] },
    ls: { cowok: ['Thabo', 'Tshepo', 'Katleho', 'Teboho', 'Lehlohonolo', 'Neo'], cewek: ['Lineo', 'Palesa', 'Rethabile', 'Mpho', 'Refiloe', 'Lerato'], belakang: ['Mokoena', 'Molapo', 'Letsoela', 'Mohale', 'Ntsane', 'Ramoholi'] },
    ng: { cowok: ['Chidi', 'Tunde', 'Emeka', 'Femi', 'Ayo', 'Samuel', 'David', 'Daniel'], cewek: ['Amaka', 'Chioma', 'Tolu', 'Zainab', 'Ada', 'Grace', 'Esther'], belakang: ['Okafor', 'Adebayo', 'Balogun', 'Okonkwo', 'Eze', 'Bello', 'Adeyemi'] },
    gh: { cowok: ['Kwame', 'Kofi', 'Yaw', 'Kojo', 'Samuel', 'Daniel', 'Prince'], cewek: ['Ama', 'Abena', 'Akua', 'Efua', 'Nana', 'Grace', 'Mercy'], belakang: ['Mensah', 'Osei', 'Boateng', 'Appiah', 'Owusu', 'Asante', 'Adjei'] },
    sn: { cowok: ['Mamadou', 'Ibrahima', 'Ousmane', 'Cheikh', 'Moussa', 'Abdoulaye'], cewek: ['Aminata', 'Fatou', 'Awa', 'Mariama', 'Khady', 'Ndeye'], belakang: ['Diop', 'Ndiaye', 'Fall', 'Sow', 'Ba', 'Diallo', 'Gueye'] },
    ci: { cowok: ['Kouassi', 'Yao', 'Jean', 'Franck', 'Serge', 'Didier'], cewek: ['Aya', 'Akissi', 'Marie', 'Christelle', 'Nadège', 'Aminata'], belakang: ['Koné', 'Kouyaté', 'Traoré', 'Bamba', 'Ouattara', 'Diabaté'] },
    ke: { cowok: ['Brian', 'Kevin', 'Dennis', 'David', 'Samuel', 'Peter', 'James'], cewek: ['Faith', 'Grace', 'Mercy', 'Esther', 'Wanjiku', 'Sharon', 'Joy'], belakang: ['Kamau', 'Ochieng', 'Mwangi', 'Njoroge', 'Otieno', 'Mutua', 'Kipchoge'] },
    tz: { cowok: ['Juma', 'Hassan', 'Baraka', 'Kelvin', 'Emmanuel', 'Joseph'], cewek: ['Amina', 'Neema', 'Grace', 'Rehema', 'Halima', 'Upendo'], belakang: ['Mwita', 'Mushi', 'Ngowi', 'Kileo', 'Massawe', 'Juma', 'Bakari'] },
    ug: { cowok: ['Ronald', 'Ivan', 'Brian', 'Denis', 'Samuel', 'Joseph'], cewek: ['Sarah', 'Grace', 'Prossy', 'Brenda', 'Esther', 'Joan'], belakang: ['Mukasa', 'Ssemwogerere', 'Okello', 'Kato', 'Byaruhanga', 'Kiggundu'] },
    et: { cowok: ['Dawit', 'Yonas', 'Samuel', 'Bereket', 'Daniel', 'Abel', 'Natnael'], cewek: ['Selam', 'Hanna', 'Bethlehem', 'Rahel', 'Mekdes', 'Tigist'], belakang: ['Tesfaye', 'Bekele', 'Tadesse', 'Girma', 'Kebede', 'Alemu'] },
    rw: { cowok: ['Jean', 'Eric', 'Patrick', 'Olivier', 'Emmanuel', 'Claude'], cewek: ['Diane', 'Claudine', 'Aline', 'Sandrine', 'Grace', 'Chantal'], belakang: ['Habimana', 'Niyonzima', 'Uwimana', 'Mugisha', 'Nshimiyimana'] },
    bi: { cowok: ['Jean', 'Eric', 'Patrick', 'Thierry', 'Alain', 'Fabrice'], cewek: ['Diane', 'Nadine', 'Chantal', 'Aline', 'Clarisse', 'Carine'], belakang: ['Ndayishimiye', 'Nkurunziza', 'Hakizimana', 'Bizimana', 'Irakoze'] },
    cm: { cowok: ['Jean', 'Samuel', 'Franck', 'Alain', 'Patrick', 'Christian'], cewek: ['Marie', 'Nadine', 'Sandrine', 'Clarisse', 'Mireille', 'Christelle'], belakang: ['Mbarga', 'Ngo', 'Fokou', 'Tchouameni', 'Kamga', 'Nkoulou'] },
    ao: { cowok: ['João', 'Pedro', 'Carlos', 'Manuel', 'Miguel', 'Mateus'], cewek: ['Maria', 'Ana', 'Isabel', 'Beatriz', 'Helena', 'Sofia'], belakang: ['da Silva', 'dos Santos', 'Ferreira', 'Mendes', 'Neto', 'Tavares'] },
    mz: { cowok: ['Carlos', 'João', 'Armando', 'Pedro', 'Miguel', 'Lucas'], cewek: ['Maria', 'Ana', 'Helena', 'Sofia', 'Beatriz', 'Célia'], belakang: ['Machel', 'Chissano', 'Mondlane', 'Sitoe', 'Cossa', 'Tembe'] },
    zm: { cowok: ['Chanda', 'Mwansa', 'Kelvin', 'Joseph', 'David', 'Bwalya'], cewek: ['Mutale', 'Chileshe', 'Grace', 'Mary', 'Esther', 'Natasha'], belakang: ['Phiri', 'Banda', 'Tembo', 'Mulenga', 'Zulu', 'Mumba'] },
    zw: { cowok: ['Tinashe', 'Tendai', 'Tatenda', 'Kudzai', 'Takudzwa', 'Farai'], cewek: ['Rumbidzai', 'Chiedza', 'Nyasha', 'Rutendo', 'Tariro', 'Anesu'], belakang: ['Moyo', 'Ncube', 'Sibanda', 'Dube', 'Ndlovu', 'Mpofu'] },
    mw: { cowok: ['Chisomo', 'Kondwani', 'Yamikani', 'Dalitso', 'Pemphero', 'Blessings'], cewek: ['Thandiwe', 'Tadala', 'Chimwemwe', 'Mercy', 'Grace', 'Memory'], belakang: ['Banda', 'Phiri', 'Mwale', 'Gondwe', 'Kamanga', 'Chirwa'] },
    cd: { cowok: ['Patrick', 'Christian', 'Jonathan', 'Junior', 'Cedric', 'Olivier'], cewek: ['Grace', 'Sarah', 'Deborah', 'Esther', 'Naomi', 'Ruth'], belakang: ['Kabila', 'Mbemba', 'Kasongo', 'Ilunga', 'Mutombo', 'Tshisekedi'] },
    cg: { cowok: ['Jean', 'Brice', 'Arnaud', 'Kevin', 'Serge', 'Gildas'], cewek: ['Nadine', 'Mireille', 'Chantal', 'Sylvie', 'Christelle', 'Carine'], belakang: ['Sassou', 'Mabiala', 'Ngoma', 'Makaya', 'Bikindou', 'Nkouka'] },
    mg: { cowok: ['Hery', 'Tojo', 'Mamy', 'Fidy', 'Rivo', 'Tahina'], cewek: ['Fanja', 'Lanto', 'Nirina', 'Soa', 'Volatiana', 'Mialy'], belakang: ['Rakoto', 'Rabe', 'Andrianina', 'Rasoa', 'Randria', 'Rajaona'] },
    mu: { cowok: ['Rohan', 'Kevin', 'Dylan', 'Yannick', 'Aryan', 'Nicolas'], cewek: ['Priya', 'Chloe', 'Aisha', 'Ananya', 'Emilie', 'Camille'], belakang: ['Ramgoolam', 'Jugnauth', 'Boodhoo', 'Laurent', 'Naidoo', 'Duval'] },
    sc: { cowok: ['Jean', 'Marc', 'Daniel', 'Kevin', 'Ryan', 'Liam'], cewek: ['Marie', 'Chloe', 'Sarah', 'Nadine', 'Emma', 'Celine'], belakang: ['Michel', 'Hoareau', 'Payet', 'Monthy', 'Vidot', 'Labrosse'] },
    km: { cowok: ['Ahmed', 'Mohamed', 'Said', 'Ibrahim', 'Ali', 'Youssouf'], cewek: ['Fatima', 'Amina', 'Halima', 'Mariama', 'Zainab', 'Salima'], belakang: ['Mohamed', 'Said', 'Ali', 'Soilihi', 'Hassani', 'Mbae'] },
    dj: { cowok: ['Hassan', 'Mohamed', 'Abdi', 'Ismail', 'Omar', 'Youssouf'], cewek: ['Amina', 'Fatouma', 'Halima', 'Khadija', 'Nadia', 'Zahra'], belakang: ['Guelleh', 'Farah', 'Warsama', 'Robleh', 'Hassan', 'Ibrahim'] },
    er: { cowok: ['Dawit', 'Yonas', 'Samuel', 'Robel', 'Biniam', 'Amanuel'], cewek: ['Selam', 'Hanna', 'Rahel', 'Helen', 'Senait', 'Meron'], belakang: ['Tesfai', 'Ghebre', 'Berhane', 'Kidane', 'Alem', 'Tekle'] },
    so: { cowok: ['Mohamed', 'Ahmed', 'Abdi', 'Hassan', 'Ali', 'Omar', 'Yusuf'], cewek: ['Halima', 'Amina', 'Fadumo', 'Khadija', 'Hodan', 'Ayan'], belakang: ['Farah', 'Hassan', 'Warsame', 'Abdi', 'Nur', 'Ali', 'Mohamud'] },
    ss: { cowok: ['Deng', 'Garang', 'Bol', 'John', 'Peter', 'Samuel'], cewek: ['Achol', 'Nyan', 'Grace', 'Mary', 'Rebecca', 'Sarah'], belakang: ['Kiir', 'Machar', 'Mayardit', 'Akol', 'Lual', 'Garang'] },
    mr: { cowok: ['Mohamed', 'Sidi', 'Ahmed', 'Oumar', 'Moustapha', 'Cheikh'], cewek: ['Mariem', 'Fatimetou', 'Aichetou', 'Khadija', 'Aminata', 'Zeinab'], belakang: ['Ould Ahmed', 'Ould Mohamed', 'Mint Sidi', 'Diallo', 'Ba', 'Kane'] },
    ml: { cowok: ['Mamadou', 'Ibrahim', 'Moussa', 'Modibo', 'Oumar', 'Sekou'], cewek: ['Aminata', 'Fatoumata', 'Mariam', 'Aissata', 'Kadiatou', 'Oumou'], belakang: ['Traoré', 'Diallo', 'Keïta', 'Coulibaly', 'Touré', 'Sidibé'] },
    ne: { cowok: ['Ibrahim', 'Moussa', 'Abdoulaye', 'Issoufou', 'Mahamadou', 'Oumarou'], cewek: ['Amina', 'Fatima', 'Mariama', 'Zeinabou', 'Hadiza', 'Aissata'], belakang: ['Issoufou', 'Mahamadou', 'Oumarou', 'Moussa', 'Amadou', 'Garba'] },
    bf: { cowok: ['Ibrahim', 'Ousmane', 'Adama', 'Seydou', 'Moussa', 'Boubacar'], cewek: ['Aminata', 'Mariam', 'Fatimata', 'Rasmata', 'Salimata', 'Bintou'], belakang: ['Ouédraogo', 'Sawadogo', 'Kaboré', 'Zongo', 'Compaoré', 'Traoré'] },
    gm: { cowok: ['Lamin', 'Modou', 'Ebrima', 'Ousman', 'Bakary', 'Alieu'], cewek: ['Fatou', 'Isatou', 'Mariama', 'Awa', 'Binta', 'Jainaba'], belakang: ['Jallow', 'Ceesay', 'Camara', 'Sowe', 'Touray', 'Nyang'] },
    gw: { cowok: ['João', 'Carlos', 'Amilcar', 'Malam', 'Bubacar', 'Domingos'], cewek: ['Maria', 'Ana', 'Fatuma', 'Mariama', 'Cadi', 'Helena'], belakang: ['Mendes', 'Vieira', 'Gomes', 'Lopes', 'Pereira', 'Camará'] },
    gn: { cowok: ['Mamadou', 'Ibrahima', 'Alpha', 'Ousmane', 'Sekou', 'Amadou'], cewek: ['Mariama', 'Fatoumata', 'Kadiatou', 'Aissatou', 'Aminata', 'Binta'], belakang: ['Diallo', 'Barry', 'Bah', 'Camara', 'Sylla', 'Condé'] },
    sl: { cowok: ['Mohamed', 'Ibrahim', 'Samuel', 'Abdul', 'Joseph', 'David'], cewek: ['Aminata', 'Mariama', 'Fatmata', 'Isata', 'Kadiatu', 'Hawa'], belakang: ['Kamara', 'Sesay', 'Koroma', 'Bangura', 'Mansaray', 'Conteh'] },
    lr: { cowok: ['George', 'Joseph', 'Samuel', 'Emmanuel', 'Prince', 'Morris'], cewek: ['Grace', 'Mary', 'Esther', 'Comfort', 'Mercy', 'Beatrice'], belakang: ['Weah', 'Johnson', 'Kollie', 'Flomo', 'Cooper', 'Freeman'] },
    tg: { cowok: ['Kossi', 'Komi', 'Yao', 'Kodjo', 'Amevi', 'Koffi'], cewek: ['Afi', 'Akossiwa', 'Ama', 'Adjo', 'Abla', 'Essi'], belakang: ['Mensah', 'Lawson', 'Agbeko', 'Amouzou', 'Gnassingbé', 'Koffi'] },
    bj: { cowok: ['Jean', 'Ulrich', 'Romaric', 'Brice', 'Arnaud', 'Hervé'], cewek: ['Nadine', 'Clarisse', 'Gisèle', 'Carine', 'Estelle', 'Chantal'], belakang: ['Houngbédji', 'Soglo', 'Talon', 'Dossou', 'Kossou', 'Gbaguidi'] },
    cv: { cowok: ['João', 'Carlos', 'Pedro', 'Tiago', 'Bruno', 'Diogo'], cewek: ['Maria', 'Ana', 'Sofia', 'Inês', 'Beatriz', 'Helena'], belakang: ['Lopes', 'Mendes', 'Tavares', 'Semedo', 'Silva', 'Monteiro'] },
    ga: { cowok: ['Jean', 'Brice', 'Kevin', 'Patrick', 'Olivier', 'Franck'], cewek: ['Marie', 'Nadine', 'Sylvie', 'Christelle', 'Sandrine', 'Grace'], belakang: ['Bongo', 'Nkoghe', 'Ndong', 'Ondo', 'Mba', 'Nguema'] },
    gq: { cowok: ['Juan', 'Carlos', 'Pedro', 'Miguel', 'José', 'Luis'], cewek: ['María', 'Ana', 'Carmen', 'Isabel', 'Lucía', 'Elena'], belakang: ['Obiang', 'Nguema', 'Nsue', 'Mba', 'Esono', 'Ondo'] },
    td: { cowok: ['Mahamat', 'Abakar', 'Ibrahim', 'Moussa', 'Hassan', 'Oumar'], cewek: ['Fatime', 'Amina', 'Mariam', 'Khadija', 'Halime', 'Zara'], belakang: ['Déby', 'Mahamat', 'Abakar', 'Oumar', 'Brahim', 'Haroun'] },
    cf: { cowok: ['Jean', 'Eric', 'Patrick', 'Christian', 'Olivier', 'Serge'], cewek: ['Marie', 'Nadine', 'Chantal', 'Grace', 'Sylvie', 'Aline'], belakang: ['Touadéra', 'Bozizé', 'Ndotoloum', 'Koyambounou', 'Samba'] },
    st: { cowok: ['João', 'Carlos', 'Pedro', 'Manuel', 'Tiago', 'Miguel'], cewek: ['Maria', 'Ana', 'Isabel', 'Sofia', 'Beatriz', 'Helena'], belakang: ['Trovoada', 'Pinto', 'Costa', 'Lima', 'Santos', 'Vaz'] },
    /* P685: Bank nama autentik 35 negara Benua Amerika, 21 negara/kepulauan Oseania-Pasifik & 17 negara/teritori dunia (223/223 lengkap!) */
    us: { cowok: ['Liam', 'Noah', 'Oliver', 'James', 'Elijah', 'Lucas', 'Mason', 'Ethan', 'Logan', 'Ryan', 'Daniel', 'Matthew'], cewek: ['Olivia', 'Emma', 'Charlotte', 'Amelia', 'Sophia', 'Mia', 'Harper', 'Evelyn', 'Emily', 'Chloe', 'Madison', 'Grace'], belakang: ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Miller', 'Davis', 'Wilson', 'Anderson', 'Taylor', 'Clark', 'Walker'] },
    ca: { cowok: ['Liam', 'Noah', 'Lucas', 'Benjamin', 'William', 'Olivier', 'Nathan', 'Gabriel', 'Ethan', 'Jack', 'Thomas'], cewek: ['Olivia', 'Emma', 'Charlotte', 'Alice', 'Sophia', 'Chloe', 'Amelia', 'Florence', 'Maya', 'Hannah', 'Claire'], belakang: ['Tremblay', 'Gagnon', 'Roy', 'Smith', 'Brown', 'Wilson', 'MacDonald', 'Campbell', 'Bouchard', 'Martin', 'Taylor'] },
    mx: { cowok: ['Santiago', 'Mateo', 'Sebastián', 'Leonardo', 'Diego', 'Emiliano', 'Alejandro', 'Carlos', 'Miguel', 'Luis'], cewek: ['Sofía', 'Valentina', 'Regina', 'Camila', 'Valeria', 'Ximena', 'María', 'Fernanda', 'Daniela', 'Natalia'], belakang: ['Hernández', 'García', 'Martínez', 'López', 'González', 'Pérez', 'Rodríguez', 'Sánchez', 'Ramírez', 'Flores'] },
    gt: { cowok: ['José', 'Carlos', 'Luis', 'Juan', 'Diego', 'Esteban', 'Alejandro', 'Rodrigo'], cewek: ['María', 'Sofía', 'Andrea', 'Ana', 'Valeria', 'Camila', 'Gabriela', 'Lucía'], belakang: ['López', 'García', 'Morales', 'Hernández', 'Pérez', 'Ramírez', 'Castillo', 'Mendoza'] },
    bz: { cowok: ['Aaron', 'Kevin', 'Carlos', 'Jason', 'Michael', 'Daniel', 'Brandon', 'David'], cewek: ['Ashley', 'Kimberly', 'Tiffany', 'Maria', 'Natalie', 'Stephanie', 'Jessica', 'Chloe'], belakang: ['Castillo', 'Williams', 'Smith', 'Flowers', 'Young', 'Jones', 'Gentle', 'Martinez'] },
    sv: { cowok: ['José', 'Carlos', 'Diego', 'Fernando', 'Rodrigo', 'Mauricio', 'Rafael', 'Óscar'], cewek: ['Sofía', 'Valeria', 'Gabriela', 'Daniela', 'Fátima', 'Alejandra', 'María', 'Camila'], belakang: ['Hernández', 'Martínez', 'López', 'García', 'Rodríguez', 'Flores', 'Ramírez', 'Vásquez'] },
    hn: { cowok: ['Carlos', 'José', 'Luis', 'Jorge', 'Javier', 'Eduardo', 'Marco', 'Roberto'], cewek: ['María', 'Ana', 'Sofía', 'Daniela', 'Paola', 'Gabriela', 'Alejandra', 'Valeria'], belakang: ['Hernández', 'Martínez', 'López', 'Mejía', 'Flores', 'Rodríguez', 'Sánchez', 'Pineda'] },
    ni: { cowok: ['José', 'Carlos', 'Luis', 'Francisco', 'Andrés', 'Miguel', 'Gabriel', 'Ernesto'], cewek: ['María', 'Ana', 'Sofía', 'Camila', 'Valeria', 'Lucía', 'Elena', 'Isabella'], belakang: ['López', 'Martínez', 'González', 'Hernández', 'Pérez', 'García', 'Sánchez', 'Zelaya'] },
    cr: { cowok: ['Santiago', 'Mateo', 'Sebastián', 'Samuel', 'Gabriel', 'Esteban', 'Andrés', 'Felipe'], cewek: ['Valentina', 'Sofía', 'Isabella', 'Camila', 'Lucía', 'Mariana', 'Valeria', 'Elena'], belakang: ['Rodríguez', 'Vargas', 'Jiménez', 'Mora', 'Rojas', 'González', 'Sánchez', 'Araya'] },
    pa: { cowok: ['José', 'Luis', 'Carlos', 'Gabriel', 'Ricardo', 'Alejandro', 'Javier', 'Diego'], cewek: ['Sofía', 'Valentina', 'Isabella', 'Camila', 'Ana', 'Gabriela', 'Mariana', 'Paola'], belakang: ['González', 'Rodríguez', 'Pérez', 'Sánchez', 'Martínez', 'Castillo', 'Morales', 'Quintero'] },
    cu: { cowok: ['Alejandro', 'Carlos', 'Daniel', 'Javier', 'Lázaro', 'Rafael', 'Yosvani', 'Ernesto'], cewek: ['Camila', 'Sofía', 'Laura', 'Claudia', 'Daniela', 'Yanet', 'Gabriela', 'Elena'], belakang: ['Rodríguez', 'Pérez', 'González', 'Hernández', 'García', 'Martínez', 'Díaz', 'Fernández'] },
    jm: { cowok: ['Andre', 'Kemar', 'Jermaine', 'Dwayne', 'Devon', 'Marcus', 'Rohan', 'Shane'], cewek: ['Tashana', 'Shanice', 'Keisha', 'Brianna', 'Simone', 'Nadia', 'Krystal', 'Alicia'], belakang: ['Brown', 'Campbell', 'Williams', 'Smith', 'Grant', 'Clarke', 'Reid', 'Gordon'] },
    ht: { cowok: ['Jean', 'Pierre', 'Marc', 'Widner', 'Peterson', 'Frantz', 'Junior', 'Patrick'], cewek: ['Marie', 'Nadège', 'Fabienne', 'Yasmine', 'Esther', 'Rose', 'Stéphanie', 'Carline'], belakang: ['Jean', 'Pierre', 'Joseph', 'Charles', 'Louis', 'Desir', 'François', 'Baptiste'] },
    do: { cowok: ['Luis', 'Carlos', 'José', 'Miguel', 'Juan', 'Ángel', 'Rafael', 'Pedro'], cewek: ['María', 'Sofía', 'Camila', 'Ana', 'Isabella', 'Valentina', 'Laura', 'Paola'], belakang: ['Rodríguez', 'Pérez', 'Martínez', 'García', 'Reyes', 'Sánchez', 'Díaz', 'Santana'] },
    bs: { cowok: ['Joshua', 'Nathan', 'Ethan', 'Caleb', 'Devon', 'Brandon', 'Liam', 'Jordan'], cewek: ['Brianna', 'Ashley', 'Maya', 'Chloe', 'Gabrielle', 'Lauren', 'Nadia', 'Hannah'], belakang: ['Rolle', 'Smith', 'Johnson', 'Williams', 'Ferguson', 'Knowles', 'Bain', 'Gibson'] },
    tt: { cowok: ['Akeem', 'Kyle', 'Brandon', 'Devon', 'Ravi', 'Kevin', 'Nicholas', 'Ryan'], cewek: ['Priya', 'Ariana', 'Krystal', 'Melissa', 'Alicia', 'Shania', 'Chelsea', 'Nadia'], belakang: ['Mohammed', 'Persad', 'Singh', 'Williams', 'Joseph', 'Thomas', 'Ramoutar', 'Baptiste'] },
    bb: { cowok: ['Liam', 'Nathan', 'Aaron', 'Kyle', 'Brandon', 'Jason', 'Shane', 'Ryan'], cewek: ['Chloe', 'Zara', 'Brianna', 'Lauren', 'Ashley', 'Simone', 'Hannah', 'Maya'], belakang: ['Clarke', 'Brathwaite', 'Holder', 'Alleyne', 'Griffith', 'Gittens', 'Yearwood', 'Springer'] },
    lc: { cowok: ['Devon', 'Aaron', 'Jason', 'Marcus', 'Kyle', 'Ryan', 'Andre', 'Nathan'], cewek: ['Alicia', 'Brianna', 'Chloe', 'Melissa', 'Nadia', 'Simone', 'Rachel', 'Krystal'], belakang: ['Joseph', 'Charles', 'Edward', 'Louis', 'Alexander', 'Hippolyte', 'Jn Baptiste', 'St. Clair'] },
    vc: { cowok: ['Devon', 'Kyle', 'Brandon', 'Jason', 'Andre', 'Kevin', 'Ryan', 'Marcus'], cewek: ['Brianna', 'Ashley', 'Alicia', 'Simone', 'Nadia', 'Krystal', 'Maya', 'Hannah'], belakang: ['Williams', 'John', 'Samuel', 'Thomas', 'Richards', 'King', 'Lewis', 'Charles'] },
    gd: { cowok: ['Devon', 'Aaron', 'Jason', 'Ryan', 'Kevin', 'Brandon', 'Marcus', 'Andre'], cewek: ['Alicia', 'Ashley', 'Chloe', 'Melissa', 'Nadia', 'Simone', 'Brianna', 'Hannah'], belakang: ['Joseph', 'Williams', 'Charles', 'Francis', 'Thomas', 'Noel', 'George', 'Mitchell'] },
    ag: { cowok: ['Kyle', 'Devon', 'Brandon', 'Jason', 'Nathan', 'Ryan', 'Marcus', 'Aaron'], cewek: ['Brianna', 'Ashley', 'Chloe', 'Alicia', 'Nadia', 'Simone', 'Maya', 'Lauren'], belakang: ['Joseph', 'Williams', 'Samuel', 'Thomas', 'James', 'Henry', 'Browne', 'Richards'] },
    dm: { cowok: ['Devon', 'Jason', 'Kevin', 'Marcus', 'Andre', 'Ryan', 'Kyle', 'Aaron'], cewek: ['Alicia', 'Nadia', 'Brianna', 'Chloe', 'Melissa', 'Simone', 'Hannah', 'Maya'], belakang: ['Joseph', 'Charles', 'Williams', 'Thomas', 'George', 'John', 'Shillingford', 'Prevost'] },
    kn: { cowok: ['Devon', 'Kyle', 'Brandon', 'Jason', 'Ryan', 'Marcus', 'Nathan', 'Andre'], cewek: ['Brianna', 'Ashley', 'Alicia', 'Chloe', 'Simone', 'Nadia', 'Maya', 'Lauren'], belakang: ['Williams', 'Browne', 'Pemberton', 'Jeffers', 'Maynard', 'Herbert', 'Liburd', 'Huggins'] },
    co: { cowok: ['Santiago', 'Mateo', 'Sebastián', 'Samuel', 'Alejandro', 'Nicolás', 'Andrés', 'Camilo'], cewek: ['Sofía', 'Valentina', 'Isabella', 'Mariana', 'Camila', 'Salomé', 'Gabriela', 'Daniela'], belakang: ['Rodríguez', 'Gómez', 'González', 'Martínez', 'García', 'López', 'Hernández', 'Sánchez'] },
    ve: { cowok: ['José', 'Luis', 'Carlos', 'Alejandro', 'Gabriel', 'Sebastián', 'Diego', 'Andrés'], cewek: ['Sofía', 'Valentina', 'Camila', 'Isabella', 'Gabriela', 'Mariana', 'Victoria', 'Daniela'], belakang: ['González', 'Rodríguez', 'Pérez', 'Hernández', 'García', 'Martínez', 'Sánchez', 'Mendoza'] },
    gy: { cowok: ['Devon', 'Kevin', 'Ravi', 'Akeem', 'Ryan', 'Brandon', 'Jason', 'Vishal'], cewek: ['Priya', 'Alicia', 'Anjali', 'Brianna', 'Melissa', 'Nadia', 'Simone', 'Krystal'], belakang: ['Persaud', 'Singh', 'Williams', 'Joseph', 'Thomas', 'Mohamed', 'Khan', 'Smith'] },
    sr: { cowok: ['Daan', 'Surya', 'Ravi', 'Kevin', 'Bram', 'Rohan', 'Jeroen', 'Niels'], cewek: ['Anouk', 'Priya', 'Sanne', 'Devi', 'Lotte', 'Fleur', 'Maya', 'Nadia'], belakang: ['Sastro', 'Ramdin', 'Pengel', 'Bouterse', 'Santokhi', 'Kromopawiro', 'de Vries', 'Wongsoredjo'] },
    ec: { cowok: ['Mateo', 'Sebastián', 'Santiago', 'Diego', 'Andrés', 'Carlos', 'Luis', 'Gabriel'], cewek: ['Sofía', 'Valentina', 'Camila', 'Isabella', 'María', 'Doménica', 'Paula', 'Daniela'], belakang: ['Zambrano', 'Sánchez', 'Mendoza', 'Rodríguez', 'García', 'Vera', 'Paredes', 'Morales'] },
    pe: { cowok: ['Mateo', 'Santiago', 'Sebastián', 'Diego', 'Alejandro', 'Carlos', 'Luis', 'Gabriel'], cewek: ['Sofía', 'Valentina', 'Camila', 'Lucía', 'Valeria', 'Mariana', 'Daniela', 'Andrea'], belakang: ['Quispe', 'Flores', 'Sánchez', 'García', 'Rodríguez', 'Rojas', 'Huamán', 'Mendoza'] },
    br: { cowok: ['Miguel', 'Arthur', 'Heitor', 'Bernardo', 'Gabriel', 'Lucas', 'Matheus', 'Rafael', 'Pedro', 'Gustavo'], cewek: ['Helena', 'Alice', 'Laura', 'Manuela', 'Sophia', 'Isabella', 'Valentina', 'Júlia', 'Beatriz', 'Mariana'], belakang: ['Silva', 'Santos', 'Oliveira', 'Souza', 'Rodrigues', 'Ferreira', 'Alves', 'Pereira', 'Costa', 'Ribeiro'] },
    bo: { cowok: ['Santiago', 'Mateo', 'Sebastián', 'Diego', 'Alejandro', 'Carlos', 'Luis', 'Rodrigo'], cewek: ['Sofía', 'Valentina', 'Camila', 'Lucía', 'Valeria', 'Mariana', 'Daniela', 'Andrea'], belakang: ['Mamani', 'Quispe', 'Flores', 'Condori', 'Choque', 'Vargas', 'Rojas', 'Gutiérrez'] },
    py: { cowok: ['Mateo', 'Santiago', 'Thiago', 'Lucas', 'Benjamín', 'Diego', 'Carlos', 'Rodrigo'], cewek: ['Sofía', 'Valentina', 'Isabella', 'Camila', 'Lucía', 'Victoria', 'Martina', 'Paula'], belakang: ['González', 'Benítez', 'Martínez', 'López', 'Giménez', 'Vera', 'Duarte', 'Ramírez'] },
    cl: { cowok: ['Mateo', 'Gaspar', 'Santiago', 'Lucas', 'Benjamín', 'Vicente', 'Martín', 'Tomás'], cewek: ['Emma', 'Isabella', 'Sofía', 'Emilia', 'Julieta', 'Trinidad', 'Isidora', 'Florencia'], belakang: ['González', 'Muñoz', 'Rojas', 'Díaz', 'Pérez', 'Soto', 'Contreras', 'Silva'] },
    ar: { cowok: ['Mateo', 'Bautista', 'Juan', 'Felipe', 'Bruno', 'Noah', 'Benjamín', 'Valentino', 'Lucas', 'Tomás'], cewek: ['Olivia', 'Emilia', 'Isabella', 'Catalina', 'Emma', 'Sofía', 'Martina', 'Valentina', 'Mía', 'Lucía'], belakang: ['González', 'Rodríguez', 'Gómez', 'Fernández', 'López', 'Martínez', 'Díaz', 'Pérez', 'Sánchez', 'Romero'] },
    uy: { cowok: ['Mateo', 'Benjamín', 'Bautista', 'Felipe', 'Santino', 'Lucas', 'Joaquín', 'Martín'], cewek: ['Emma', 'Valentina', 'Isabella', 'Sofía', 'Julieta', 'Olivia', 'Martina', 'Emilia'], belakang: ['Rodríguez', 'González', 'Martínez', 'Fernández', 'Pérez', 'Silva', 'García', 'Pereira'] },
    /* Oseania & Kepulauan Pasifik (21) */
    au: { cowok: ['Oliver', 'Noah', 'Jack', 'Leo', 'Henry', 'Charlie', 'Liam', 'Lucas', 'Thomas', 'Lachlan', 'Cooper', 'Ethan'], cewek: ['Isla', 'Amelia', 'Charlotte', 'Olivia', 'Mia', 'Ava', 'Matilda', 'Chloe', 'Harper', 'Willow', 'Grace', 'Sienna'], belakang: ['Smith', 'Jones', 'Williams', 'Brown', 'Wilson', 'Taylor', 'Anderson', 'White', 'Martin', 'Thompson', 'Kelly', 'Walker'] },
    nz: { cowok: ['Oliver', 'Noah', 'Leo', 'Jack', 'Luca', 'Theodore', 'George', 'Charlie', 'Liam', 'Nikau', 'Koa'], cewek: ['Isla', 'Amelia', 'Charlotte', 'Mila', 'Lily', 'Ava', 'Willow', 'Olivia', 'Harper', 'Maia', 'Aria'], belakang: ['Smith', 'Wilson', 'Williams', 'Brown', 'Taylor', 'Jones', 'Anderson', 'Thompson', 'Parata', 'Tāne', 'Walker'] },
    pg: { cowok: ['Peter', 'John', 'Michael', 'David', 'Paul', 'James', 'Daniel', 'Joseph', 'Samuel', 'Steven'], cewek: ['Mary', 'Grace', 'Sarah', 'Elizabeth', 'Ruth', 'Esther', 'Naomi', 'Lucy', 'Helen', 'Anna'], belakang: ['Kila', 'Wari', 'Koi', 'Poka', 'Natera', 'Guba', 'Somare', 'Marape', 'Mek', 'Kua'] },
    fj: { cowok: ['Jone', 'Semi', 'Ratu', 'Peni', 'Viliame', 'Rohan', 'Rajesh', 'Apenisa', 'Savenaca'], cewek: ['Mere', 'Litia', 'Adi', 'Sera', 'Priya', 'Anjali', 'Salote', 'Elenoa', 'Losalini'], belakang: ['Vunibaka', 'Naiqama', 'Tuisova', 'Bainimarama', 'Rabuka', 'Sharma', 'Kumar', 'Prasad', 'Radradra'] },
    sb: { cowok: ['John', 'David', 'Peter', 'Michael', 'Daniel', 'Samuel', 'Joseph', 'George'], cewek: ['Mary', 'Grace', 'Ruth', 'Sarah', 'Esther', 'Naomi', 'Helen', 'Joy'], belakang: ['Mae', 'Kera', 'Sogavare', 'Lilo', 'Maelanga', 'Wale', 'Talo', 'Ramo'] },
    vu: { cowok: ['Jean', 'Pierre', 'John', 'David', 'Paul', 'Daniel', 'Marc', 'Kal'], cewek: ['Marie', 'Grace', 'Sarah', 'Nadine', 'Ruth', 'Esther', 'Claire', 'Leisale'], belakang: ['Kalsakau', 'Natapei', 'Salwai', 'Lini', 'Napat', 'Kilman', 'Tari', 'Moli'] },
    nc: { cowok: ['Léo', 'Lucas', 'Gabriel', 'Raphaël', 'Hugo', 'Théo', 'Wahyudi', 'Dimas'], cewek: ['Jade', 'Emma', 'Chloé', 'Camille', 'Alice', 'Léa', 'Sari', 'Manon'], belakang: ['Martin', 'Tjibaou', 'Wamytan', 'Bernard', 'Leroy', 'Mapou', 'Karto', 'Moreau'] },
    ws: { cowok: ['Sione', 'Tui', 'Tavita', 'Ioane', 'Pita', 'Mikaele', 'Viliamu', 'Manu'], cewek: ['Sina', 'Leilani', 'Mele', 'Tala', 'Malia', 'Lagi', 'Ana', 'Moana'], belakang: ['Tuilaepa', 'Faleomavaega', 'Vaai', 'Tuala', 'Tafua', 'Pola', 'Sefo', 'Aiono'] },
    to: { cowok: ['Sione', 'Tevita', 'Viliami', 'Semisi', 'Pita', 'Paula', 'Taniela', 'Ma\'afu'], cewek: ['Mele', 'Salote', 'Ana', 'Sela', 'Luseane', 'Faka\'osi', 'Hala', 'Kalo'], belakang: ['Tupou', 'Fifita', 'Latu', 'Vaea', 'Fakahau', 'Taumoepeau', 'Havea', 'Finau'] },
    tv: { cowok: ['Sione', 'Tefo', 'Pita', 'Tavita', 'Kitiona', 'Mika', 'Enele', 'Kausea'], cewek: ['Sina', 'Mele', 'Lusia', 'Ana', 'Tala', 'Fale', 'Malia', 'Niu'], belakang: ['Sopoaga', 'Natano', 'Teo', 'Latasi', 'Panapa', 'Paeniu', 'Toafa', 'Kofe'] },
    pf: { cowok: ['Teva', 'Manarii', 'Hiro', 'Tama', 'Léo', 'Lucas', 'Heirani', 'Ariitea'], cewek: ['Moana', 'Vaea', 'Hina', 'Mareva', 'Chloé', 'Maeva', 'Poerava', 'Tiare'], belakang: ['Teriierooiterai', 'Teura', 'Temaru', 'Flosse', 'Fritch', 'Brotherson', 'Martin', 'Tama'] },
    ck: { cowok: ['Tama', 'Ngametua', 'Teina', 'Maui', 'Liam', 'Noah', 'Rangi', 'Piri'], cewek: ['Moana', 'Tiare', 'Mere', 'Aria', 'Isla', 'Tepaeru', 'Mii', 'Kura'], belakang: ['Brown', 'Henry', 'Puna', 'Maoate', 'Short', 'Nicholas', 'Matapo', 'Tangi'] },
    nu: { cowok: ['Tama', 'Sione', 'Pita', 'Liam', 'Dalton', 'Toke', 'Fisa', 'Vili'], cewek: ['Sina', 'Moana', 'Mele', 'Grace', 'Ana', 'Tala', 'Malia', 'Aria'], belakang: ['Tagelagi', 'Talagi', 'Vivian', 'Rex', 'Pihigia', 'Hekau', 'Sioneholo', 'Makaia'] },
    'as': { cowok: ['Sione', 'Tui', 'Tavita', 'Junior', 'Jordan', 'Brandon', 'Mikaele', 'Ioane'], cewek: ['Leilani', 'Sina', 'Mele', 'Moana', 'Brianna', 'Hannah', 'Grace', 'Tala'], belakang: ['Faleomavaega', 'Mauga', 'Lemanu', 'Togiola', 'Sunia', 'Pula', 'Satele', 'Tuitele'] },
    pw: { cowok: ['Tommy', 'Johnson', 'Surangel', 'Kaleb', 'Noah', 'Daniel', 'Mark', 'Rengul'], cewek: ['Ebil', 'Dirk', 'Chloe', 'Grace', 'Hannah', 'Sarah', 'Maya', 'Nadia'], belakang: ['Remengesau', 'Whipps', 'Toribiong', 'Nakamura', 'Salii', 'Ngiraked', 'Tmetuchl', 'Udui'] },
    fm: { cowok: ['Peter', 'David', 'Wesley', 'John', 'Joseph', 'Daniel', 'Paul', 'James'], cewek: ['Mary', 'Grace', 'Sarah', 'Anna', 'Ruth', 'Esther', 'Naomi', 'Lucy'], belakang: ['Panuelo', 'Simina', 'Christian', 'Mori', 'Urusemal', 'Falcam', 'Nena', 'Sohl'] },
    mh: { cowok: ['David', 'Christopher', 'John', 'Kenneth', 'Daniel', 'Joseph', 'Paul', 'James'], cewek: ['Hilda', 'Mary', 'Grace', 'Sarah', 'Ruth', 'Anna', 'Esther', 'Lucy'], belakang: ['Kabua', 'Heine', 'Loeak', 'Zedkaia', 'Note', 'Silk', 'Muller', 'de Brum'] },
    ki: { cowok: ['Taneti', 'Anote', 'Teburoro', 'Bwebwe', 'Ieremia', 'Teatao', 'Tion', 'Mika'], cewek: ['Teira', 'Nei', 'Tebaa', 'Mere', 'Ana', 'Bina', 'Kura', 'Ria'], belakang: ['Maamau', 'Tong', 'Tito', 'Tabai', 'Teannaki', 'Bauro', 'Kourabi', 'Rimon'] },
    nr: { cowok: ['David', 'Lionel', 'Baron', 'Russ', 'Marcus', 'Sprent', 'Ludwig', 'Bernard'], cewek: ['Charmaine', 'Grace', 'Sarah', 'Anna', 'Mary', 'Ruth', 'Chloe', 'Hannah'], belakang: ['Adeang', 'Aingimea', 'Waqa', 'Kun', 'Stephen', 'Dabwido', 'Scotty', 'Dowiyogo'] },
    gu: { cowok: ['Anthony', 'Joseph', 'Michael', 'Joshua', 'Daniel', 'Brandon', 'Noah', 'Ethan'], cewek: ['Maria', 'Chloe', 'Sophia', 'Isabella', 'Ashley', 'Hannah', 'Maya', 'Grace'], belakang: ['Cruz', 'Santos', 'Camacho', 'Blas', 'Guerrero', 'Leon Guerrero', 'Calvo', 'Tenorio'] },
    mp: { cowok: ['Ralph', 'Arnold', 'Joseph', 'Anthony', 'Daniel', 'Joshua', 'Michael', 'Noah'], cewek: ['Maria', 'Sophia', 'Chloe', 'Hannah', 'Ashley', 'Isabella', 'Grace', 'Maya'], belakang: ['Palacios', 'Torres', 'Camacho', 'Sablan', 'Tenorio', 'Villagomez', 'Cabrera', 'Deleon Guerrero'] },
    /* Pelengkap 195/195 PBB, Kepulauan Dunia & Antartika (17) */
    il: { cowok: ['Noam', 'Ori', 'David', 'Ariel', 'Daniel', 'Itay', 'Yonatan', 'Omer', 'Eitan', 'Yuval'], cewek: ['Maya', 'Noa', 'Tamar', 'Avigail', 'Yael', 'Shira', 'Adele', 'Lior', 'Roni', 'Sarah'], belakang: ['Cohen', 'Levi', 'Mizrahi', 'Peretz', 'Biton', 'Dahan', 'Avraham', 'Friedman', 'Katz', 'Shapiro'] },
    xk: { cowok: ['Ardit', 'Driton', 'Blerim', 'Besart', 'Faton', 'Valon', 'Lirim', 'Albin'], cewek: ['Vjosa', 'Drita', 'Besa', 'Arta', 'Blerta', 'Elona', 'Rina', 'Teuta'], belakang: ['Krasniqi', 'Gashi', 'Berisha', 'Morina', 'Shala', 'Bytyqi', 'Hasani', 'Kastrati'] },
    fo: { cowok: ['Jógvan', 'Rói', 'Hákun', 'Bárður', 'Sjúrður', 'Bjarni', 'Aron', 'Tórður'], cewek: ['Rannvá', 'Sólja', 'Bjørk', 'Katrin', 'Anna', 'Emma', 'Fríða', 'Lív'], belakang: ['Joensen', 'Hansen', 'Jacobsen', 'Olsen', 'Petersen', 'Poulsen', 'Johannesen', 'Nolsøe'] },
    gi: { cowok: ['Liam', 'Oliver', 'Daniel', 'Christian', 'Dylan', 'Jack', 'James', 'Carlos'], cewek: ['Olivia', 'Chloe', 'Sophia', 'Emma', 'Isabella', 'Hannah', 'Grace', 'Elena'], belakang: ['Picardo', 'Bossano', 'Gomez', 'Garcia', 'Montegriffo', 'Sacarello', 'Bagnasco', 'Isola'] },
    sj: { cowok: ['Jakob', 'Emil', 'Henrik', 'Sander', 'Magnus', 'Oliver', 'Lukas', 'Anders'], cewek: ['Nora', 'Emma', 'Ingrid', 'Sofie', 'Astrid', 'Maja', 'Frida', 'Ella'], belakang: ['Hansen', 'Johansen', 'Olsen', 'Larsen', 'Solberg', 'Bakken', 'Nygård', 'Berg'] },
    gl: { cowok: ['Malik', 'Inuk', 'Aputsiaq', 'Nuka', 'Minik', 'Múte', 'Kim', 'Hans'], cewek: ['Ivaana', 'Nivi', 'Pipaluk', 'Paninnguaq', 'Aviaja', 'Naja', 'Aaja', 'Sara'], belakang: ['Olsen', 'Petersen', 'Lynge', 'Kleemann', 'Egede', 'Kielsen', 'Hammond', 'Berthelsen'] },
    bm: { cowok: ['Liam', 'Noah', 'Ethan', 'Dylan', 'Nathan', 'Jack', 'Ryan', 'Caleb'], cewek: ['Olivia', 'Chloe', 'Hannah', 'Maya', 'Sophia', 'Grace', 'Brianna', 'Lauren'], belakang: ['Smith', 'Simons', 'Bean', 'Trott', 'Outerbridge', 'Burgess', 'Burt', 'Dunkley'] },
    pr: { cowok: ['Sebastián', 'Mateo', 'Lucas', 'Dylan', 'Thiago', 'Gabriel', 'Carlos', 'Luis'], cewek: ['Valentina', 'Camila', 'Sofía', 'Victoria', 'Isabella', 'Mía', 'Elena', 'Gabriela'], belakang: ['Rivera', 'Rodríguez', 'Ortiz', 'Torres', 'González', 'Cruz', 'Morales', 'Vázquez'] },
    ky: { cowok: ['Liam', 'Noah', 'Ethan', 'Joshua', 'Brandon', 'Dylan', 'Ryan', 'Nathan'], cewek: ['Olivia', 'Chloe', 'Hannah', 'Maya', 'Brianna', 'Sophia', 'Grace', 'Ashley'], belakang: ['Ebanks', 'Bodden', 'Bush', 'McLaughlin', 'Scott', 'Rankin', 'Watler', 'Tibor'] },
    aw: { cowok: ['Daan', 'Lucas', 'Noah', 'Liam', 'Carlos', 'Diego', 'Jeroen', 'Kevin'], cewek: ['Emma', 'Sofía', 'Isabella', 'Chloe', 'Sanne', 'Maya', 'Valentina', 'Lotte'], belakang: ['Croes', 'Kelly', 'Maduro', 'Geerman', 'Kock', 'Tromp', 'Wever', 'Eman'] },
    cw: { cowok: ['Daan', 'Lucas', 'Kevin', 'Noah', 'Shurandy', 'Jeroen', 'Bram', 'Diego'], cewek: ['Emma', 'Sanne', 'Lotte', 'Chloe', 'Maya', 'Isabella', 'Sofía', 'Nadia'], belakang: ['Martina', 'Pisas', 'Römer', 'Maduro', 'Cijntje', 'Lourens', 'Jansen', 'de Vries'] },
    gp: { cowok: ['Léo', 'Lucas', 'Gabriel', 'Raphaël', 'Yannick', 'Dimitri', 'Hugo', 'Théo'], cewek: ['Jade', 'Chloé', 'Camille', 'Emma', 'Inès', 'Ambre', 'Mélissa', 'Léa'], belakang: ['Lurel', 'Chalono', 'Letchimy', 'Marie-Sainte', 'Deschamps', 'Martin', 'Bernard', 'Moreau'] },
    gf: { cowok: ['Léo', 'Lucas', 'Gabriel', 'Yannick', 'Hugo', 'Théo', 'Dimitri', 'Arthur'], cewek: ['Jade', 'Chloé', 'Camille', 'Emma', 'Inès', 'Léa', 'Alice', 'Manon'], belakang: ['Taubira', 'Alexandre', 'Serville', 'Karam', 'Martin', 'Bernard', 'Durand', 'Moreau'] },
    fk: { cowok: ['Oliver', 'Jack', 'George', 'Harry', 'Charlie', 'Liam', 'James', 'Thomas'], cewek: ['Olivia', 'Amelia', 'Isla', 'Charlotte', 'Emily', 'Grace', 'Chloe', 'Hannah'], belakang: ['Smith', 'Summers', 'Short', 'Barton', 'Luxton', 'Goss', 'Berntsen', 'Watson'] },
    re: { cowok: ['Léo', 'Lucas', 'Gabriel', 'Raphaël', 'Hugo', 'Théo', 'Mathis', 'Yannick'], cewek: ['Jade', 'Chloé', 'Emma', 'Camille', 'Léa', 'Inès', 'Manon', 'Alice'], belakang: ['Payet', 'Hoarau', 'Grondin', 'Rivière', 'Boyer', 'Fontaine', 'Dijoux', 'Maillot'] },
    eh: { cowok: ['Mohamed', 'Brahim', 'Ahmed', 'Sidi', 'Youssef', 'Omar', 'Hamza', 'Mehdi'], cewek: ['Fatimetou', 'Mariem', 'Amina', 'Salma', 'Khadija', 'Nadia', 'Ines', 'Lina'], belakang: ['Ould Sidi', 'El-Amrani', 'Benali', 'Ghali', 'Berrada', 'Idrissi', 'Tazi'] },
    aq: { cowok: ['Liam', 'Oliver', 'Noah', 'Lucas', 'Henrik', 'Mateo', 'Jack', 'Sander'], cewek: ['Emma', 'Isla', 'Olivia', 'Nora', 'Sofia', 'Charlotte', 'Chloe', 'Hannah'], belakang: ['Amundsen', 'Scott', 'Shackleton', 'Byrd', 'Mawson', 'Wilson', 'Hansen', 'Miller'] }
  };

  var RIWAYAT_NAMA = [];
  var MAKS_RIWAYAT = 320;
  var KALBAR_DAYAK_DOM = { landak: 1, sanggau: 1, sekadau: 1, sintang: 1, melawi: 1, kapuashulu: 1, bengkayang: 1 };
  var KALBAR_MELAYU_DOM = { pontianak: 1, kuburaya: 1, mempawah: 1, sambas: 1, ketapang: 1, kayongutara: 1 };
  var KALTENG_DAYAK_DOM = { palangkaraya: 1, katingan: 1, gunungmas: 1, pulangpisau: 1, kapuas: 1, baritoselatan: 1, baritotimur: 1, baritoutara: 1, murungraya: 1, lamandau: 1 };
  var KALTENG_PESISIR_DOM = { kotawaringinbarat: 1, kotawaringintimur: 1, sukamara: 1, seruyan: 1 };

  function pilihProfilWilayah(kotaId, negaraOpt) {
    var k = String(kotaId || 'pontianak').toLowerCase(), r = Math.random();
    if (negaraOpt && negaraOpt !== 'id' && BANK_NAMA[negaraOpt]) return negaraOpt;
    var mNeg = /^([a-z]{2})_/.exec(k);
    if (mNeg && BANK_NAMA[mNeg[1]]) return mNeg[1];
    if (k === 'singkawang') return r < 0.40 ? 'kalbar_tionghoa' : r < 0.76 ? 'kalbar_melayu' : 'kalbar_dayak';
    if (KALBAR_DAYAK_DOM[k]) return r < 0.56 ? 'kalbar_dayak' : r < 0.88 ? 'kalbar_melayu' : 'kalbar_tionghoa';
    if (KALBAR_MELAYU_DOM[k]) return r < 0.58 ? 'kalbar_melayu' : r < 0.80 ? 'kalbar_dayak' : (r < 0.94 ? 'kalbar_tionghoa' : 'jawa');
    if (KALTENG_DAYAK_DOM[k]) return r < 0.56 ? 'kalteng_dayak' : r < 0.86 ? 'kalimantan_lain' : 'jawa';
    if (KALTENG_PESISIR_DOM[k]) return r < 0.48 ? 'kalimantan_lain' : r < 0.78 ? 'kalteng_dayak' : 'jawa';
    if (/jakarta|bandung|semarang|yogyakarta|surabaya|serang|solo|malang|cirebon|merak|banyuwangi/.test(k)) return 'jawa';
    if (/medan|padang|pekanbaru|palembang|jambi|bengkulu|lampung|bandaaceh|tanjungpinang|pangkalpinang|binjai|berastagi|siantar|parapat|bukittinggi|bakauheni/.test(k)) return 'sumatra';
    if (/makassar|manado|palu|gorontalo|mamuju|kendari|parepare/.test(k)) return 'sulawesi';
    if (/denpasar|mataram|kupang|ambon|sofifi|jayapura|sorong|manokwari|nabire|wamena|merauke/.test(k)) return 'timur';
    if (/banjar|samarinda|balikpapan|palangkaraya|tanjungselor|tarakan|bontang|ikn|kukar|kubar|kutim|berau|paser|ppu|kotawaringin|kapuas|barito|tabalong|tanah|malinau|nunukan|sukamara|lamandau|seruyan|katingan|pulangpisau|gunungmas|murungraya|mahakamulu|tanatidung|tapin|hss|hst|hsu|balangan|kotabaru/.test(k)) return 'kalimantan_lain';
    return 'jawa';
  }

  function buatNamaAcak(S, opts) {
    opts = opts || {};
    var LN = g.KK_LN;
    var negAkt = opts.negara || (LN && LN.negaraAktif && S ? LN.negaraAktif(S) : null);
    var kotaTrvAkt = (S && S.travel && S.travel.aktif)
      ? ((S.travel.trip && S.travel.trip.simpul && S.travel.trip.simpul[S.travel.trip.idx]) || S.travel.di)
      : null;
    var kotaId = opts.kotaId || kotaTrvAkt || (S && S.ojek && S.ojek.lokasi && S.ojek.lokasi.kabId) || (S && S.kota) || 'pontianak';
    var negKota = (LN && LN.negaraKab && kotaId) ? LN.negaraKab(kotaId) : null;
    var negPakai = opts.negara || (negKota && negKota !== 'id' ? negKota : null) || (negAkt && negAkt !== 'id' ? negAkt : null);
    var hindari = opts.hindari || [];
    var gender = opts.gender || (Math.random() < 0.5 ? 'cowok' : 'cewek');
    var hasil = '';
    for (var coba = 0; coba < 28; coba++) {
      var pk = pilihProfilWilayah(kotaId, negPakai);
      var bank = BANK_NAMA[pk] || BANK_NAMA.kalbar_melayu;
      var dList = gender === 'cewek' ? bank.cewek : bank.cowok;
      var dpn = dList[Math.floor(Math.random() * dList.length)];
      var blk = bank.belakang[Math.floor(Math.random() * bank.belakang.length)];
      if (dpn === blk) blk = bank.belakang[(Math.floor(Math.random() * bank.belakang.length) + 7) % bank.belakang.length];
      var isAsing = !!(negPakai && negPakai !== 'id' && pk === negPakai);
      var kandidat = isAsing ? (dpn + ' ' + blk) : rapikanNama(dpn + ' ' + blk, gender);
      if (RIWAYAT_NAMA.indexOf(kandidat) < 0 && hindari.indexOf(kandidat) < 0) { hasil = kandidat; break; }
      hasil = kandidat;
    }
    RIWAYAT_NAMA.push(hasil);
    if (RIWAYAT_NAMA.length > MAKS_RIWAYAT) RIWAYAT_NAMA.shift();
    return hasil;
  }

  function totalKombinasi() {
    var tot = 0, ks = Object.keys(BANK_NAMA);
    for (var i = 0; i < ks.length; i++) {
      var b = BANK_NAMA[ks[i]];
      tot += (b.cowok.length + b.cewek.length) * b.belakang.length;
    }
    return tot;
  }

  /* P447: nama selalu sesuai jenis kelamin — nama depan khusus cewek tidak dipakai cowok (dan sebaliknya),
     dan cowok tidak memakai nama belakang khas perempuan (mis. "Arif Zulaikha", "Budi Putri"). */
  var BELAKANG_CEWEK = {};
  ('Azzahra Salsabila Humaira Ramadhani Puspita Anggraini Permata Cahyani Maharani Oktaviani Fitriani Wulandari Safitri Ningsih Handayani Putri Sari Wati Lestari Pratiwi Puspitasari Rahmawati Permatasari Cahyaningrum Kusumawati Mulyani Purwanti Ratnasari Setyowati Sulistyowati Susanti Utami Wahyuni Widyaningsih Yuliani Zulaikha Hasanah Khairani Nabila Oktavia Rahmadani Utari Zahra Syifa Khairunnisa Binti Ayu Dewi Kartika Larasati Amelia Melani Kamilah Maulida Kirani Nurlita Febrianti Rosita Yulianti Damayanti Novita Widya Pramesti Sartika Kusumaningrum Anjani Puspa Melati Ratna Indah Cantika Aulia').split(' ').forEach(function (n) { BELAKANG_CEWEK[n] = 1; });
  var BELAKANG_COWOK_AMAN = ['Pratama', 'Saputra', 'Wijaya', 'Nugroho', 'Setiawan', 'Kurniawan', 'Santoso', 'Gunawan', 'Mahendra', 'Hidayat', 'Ramadhan', 'Permana', 'Hakim', 'Wibowo', 'Firmansyah', 'Prasetyo', 'Nugraha', 'Utomo', 'Darmawan', 'Purnama'];
  var _depanCowok = null, _depanCewek = null;
  function petaDepan() {
    if (_depanCowok) return;
    var L = {}, P = {};
    Object.keys(BANK_NAMA).forEach(function (k) { BANK_NAMA[k].cowok.forEach(function (n) { L[n] = 1; }); BANK_NAMA[k].cewek.forEach(function (n) { P[n] = 1; }); });
    var N = g.KK_NYATA || {};
    (N.namaCowok || []).forEach(function (n) { L[n] = 1; }); (N.namaCewek || []).forEach(function (n) { P[n] = 1; });
    _depanCowok = {}; _depanCewek = {};
    Object.keys(L).forEach(function (n) { if (!P[n]) _depanCowok[n] = 1; });
    Object.keys(P).forEach(function (n) { if (!L[n]) _depanCewek[n] = 1; });
  }
  function hashStr(t) { var h = 2166136261; for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rapikanNama(nama, gender) {
    if (!nama || typeof nama !== 'string' || (gender !== 'cowok' && gender !== 'cewek')) return nama;
    petaDepan();
    var parts = nama.trim().split(/\s+/); if (!parts.length) return nama;
    var h = hashStr(nama + '|' + gender);
    var depan2 = parts.length > 2 ? parts[0] + ' ' + parts[1] : '';
    var salahDepan = gender === 'cowok' ? (_depanCewek[parts[0]] || _depanCewek[depan2]) : (_depanCowok[parts[0]] || _depanCowok[depan2]);
    if (salahDepan) {
      var pool = Object.keys(gender === 'cowok' ? _depanCowok : _depanCewek).filter(function (n) { return n.indexOf(' ') < 0; });
      var ganti = pool[h % pool.length];
      if (depan2 && (gender === 'cowok' ? _depanCewek[depan2] : _depanCowok[depan2])) parts.splice(0, 2, ganti); else parts[0] = ganti;
    }
    if (gender === 'cowok' && parts.length > 1 && BELAKANG_CEWEK[parts[parts.length - 1]]) parts[parts.length - 1] = BELAKANG_COWOK_AMAN[(h >>> 5) % BELAKANG_COWOK_AMAN.length];
    return parts.join(' ');
  }

  g.KK_NAMA = {
    acak: buatNamaAcak,
    rapikan: rapikanNama,
    profilWilayah: pilihProfilWilayah,
    totalKombinasi: totalKombinasi,
    resetRiwayat: function () { RIWAYAT_NAMA.length = 0; }
  };
})(typeof window !== 'undefined' ? window : this);
