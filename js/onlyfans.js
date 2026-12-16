/* js/onlyfans.js — P261: Platform Mandiri Konten Kreator OnlyFans & Production House Singapore
   - APK Mandiri di HP (dikeluarkan dari menu Karir agar tidak pernah mengunci navigasi)
   - Akun baru / buka ulang mulai dari 0 Subscriber; video awal 10–50 views ($10–$45) kecuali pasang Iklan Situs Porn atau Collab Artis Ternama
   - Bisa hapus video satuan, tutup akun, dan buka akun baru kapan saja (kembali 0 subscriber)
   - Potongan pencairan saldo 35% setiap tarik ke rekening bank
   - 100 Pornstar Dunia & Indonesia (HB Skill = 100, tampilan cerah bersih, bisa jatuh suka & cinta / jadi pacar!)
   - Bisa ajak Teman, Pasangan, atau Collab hingga 7 orang sekaligus (bayar fee per artis pornstar)
   - Jika video bocor / viral di Indonesia: waktu 7 hari untuk bayar Hacker $10.000 hapus jejak digital sebelum kena sanksi sosial & pidana
   - Kontrak kerja Production House (PH) Pornstar di Singapore (syarat E-Paspor RI, risiko bocor & cibiran di Indonesia tetap nyata)
   - Scene syuting memakai animasi HB penuh dengan perlengkapan Kamera Studio 4K & Ring Light */
(function (g) {
  'use strict';

  var KURS_USD = 15500;
  var POTONGAN_TARIK = 0.35; /* P261 (Poin 8): potongan 35% setiap narik saldo */
  var BIAYA_HACKER_USD = 10000; /* P261 (Poin 9): $10.000 untuk membatalkan viral dalam 7 hari */

  var PRIVASI = [
    { id: 'tutup_wajah', nama: 'Tutup Wajah (Blur)', ikon: '🌫️', multSub: 0.88, multViral: 0.90, risikoTangkap: 0.25, ket: 'Wajah diblur sensor mozaik — privasi terjaga rapi di depan kamera.' },
    { id: 'topeng', nama: 'Pakai Topeng Estetik', ikon: '🎭', multSub: 1.06, multViral: 1.05, risikoTangkap: 0.30, ket: 'Topeng renda/neon misterius — disukai penonton internasional.' },
    { id: 'tanpa_wajah', nama: 'Tidak Menampakkan Wajah', ikon: '🎥', multSub: 0.92, multViral: 0.95, risikoTangkap: 0.18, ket: 'Angle kamera studio fokus dari leher ke bawah.' },
    { id: 'full_face', nama: 'Bodoamat Tampil Full Wajah', ikon: '✨', multSub: 1.38, multViral: 1.25, risikoTangkap: 0.90, ket: 'Tampil ekspresi penuh! Penonton & bayaran naik, tapi paling berbahaya jika bocor di Indonesia.' }
  ];

  var TEMA_VIDEO = [
    { id: 'glamour', nama: ' Bedroom Studio Ring Light 4K', varianHb: 'kamar', ikon: '💡', dur: '14:20', warna: ['#4c1d95', '#db2777'], kualitas: 1.0, stamina: 14 },
    { id: 'cosplay', nama: 'Cosplay Neon Cyber Studio', varianHb: 'kamar', ikon: '🎀', dur: '19:45', warna: ['#1e1b4b', '#ec4899'], kualitas: 1.15, stamina: 16 },
    { id: 'hotel_vip', nama: 'Penthouse Suite Multi-Cam 4K', varianHb: 'hotel', ikon: '🥂', dur: '26:30', warna: ['#0f172a', '#be123c'], kualitas: 1.30, stamina: 18 },
    { id: 'sofa_lounge', nama: 'VIP Sofa Lounge & Mirror Cam', varianHb: 'sofa', ikon: '🛋️', dur: '22:15', warna: ['#134e4a', '#0284c7'], kualitas: 1.22, stamina: 16 },
    { id: 'shower_steam', nama: 'Glass Shower & Bathtub Cam', varianHb: 'mandi', ikon: '🚿', dur: '17:50', warna: ['#0c4a6e', '#06b6d4'], kualitas: 1.18, stamina: 15 },
    { id: 'party_collab', nama: 'Mega Group Party Studio (1–7 Partner)', varianHb: 'hotel', ikon: '🔥', dur: '34:10', warna: ['#450a0a', '#e11d48'], kualitas: 1.45, stamina: 24, perluPartner: true }
  ];

  /* P261 (Poin 4): Paket Iklan berbayar agar akun baru (0 subscriber) tampil di situs porn internasional */
  var PAKET_IKLAN = [
    { id: 'ads_starter', nama: 'Banner Sidebar Situs Porn', hari: 3, biayaUsd: 20, bonusViews: [22, 55], bonusSub: [2, 6], ikon: '📢', ket: 'Tampil 3 hari di sidebar situs tube dewasa agar akun 0 sub mulai dilirik.' },
    { id: 'ads_preroll', nama: 'Pre-Roll Teaser Video Tube', hari: 7, biayaUsd: 65, bonusViews: [85, 240], bonusSub: [8, 20], ikon: '🎞️', ket: 'Cuplikan 5 detik diputar sebelum video populer selama 7 hari.' },
    { id: 'ads_spotlight', nama: 'Featured Creator Spotlight', hari: 14, biayaUsd: 180, bonusViews: [320, 950], bonusSub: [25, 65], ikon: '🌟', ket: 'Masuk rekomendasi halaman depan situs porn global selama 14 hari!' },
    { id: 'ads_global', nama: 'Global Porn Network Mega Ads', hari: 30, biayaUsd: 480, bonusViews: [1200, 3800], bonusSub: [75, 190], ikon: '🚀', ket: 'Kampanye iklan penuh 30 hari di seluruh jaringan situs dewasa dunia!' }
  ];

  /* P261 + P490: Kontrak Production House (PH) Pornstar Seluruh Dunia (Asia, Eropa, Timur Tengah, Amerika, Oseania, Afrika) */
  var PH_SINGAPORE = [
    {
      id: 'ph_orchard',
      nama: 'Lion City Velvet PH · Singapura',
      negara: 'Singapura',
      ikon: '🇸🇬',
      bayaranUsd: 950,
      jmlLawan: 1,
      stamina: 22,
      risikoViralId: 0.08,
      subBonus: [18, 45],
      ket: 'Syuting 1 hari di studio butik Orchard Road, Singapura bersama 1 pornstar Asia. Tiket & hotel ditanggung PH.'
    },
    {
      id: 'ph_marina',
      nama: 'Marina Adult Cinema Studio · Singapura',
      negara: 'Singapura',
      ikon: '🇸🇬',
      bayaranUsd: 2600,
      jmlLawan: 3,
      stamina: 28,
      risikoViralId: 0.12,
      subBonus: [55, 130],
      ket: 'Produksi film dewasa sinematik 4K di Marina Bay, Singapura bersama 3 pornstar internasional sekaligus!'
    },
    {
      id: 'ph_sentosa',
      nama: 'AsiaPrime All-Star PH · Singapura',
      negara: 'Singapura',
      ikon: '🇸🇬',
      bayaranUsd: 6400,
      jmlLawan: 7,
      stamina: 35,
      risikoViralId: 0.17,
      subBonus: [140, 340],
      ket: 'Mega produksi eksklusif villa Sentosa, Singapura bersama 7 pornstar ternama dunia!'
    },
    {
      id: 'ph_bangkok',
      nama: 'Bangkok Siam Studio · Thailand',
      negara: 'Thailand',
      ikon: '🇹🇭',
      bayaranUsd: 1150,
      jmlLawan: 2,
      stamina: 24,
      risikoViralId: 0.08,
      subBonus: [24, 58],
      ket: 'Kontrak syuting resor privat Bangkok, Thailand bersama 2 pornstar Asia Tenggara.'
    },
    {
      id: 'ph_seoul',
      nama: 'Seoul Hanbit Adult PH · Korea Selatan',
      negara: 'Korea Selatan',
      ikon: '🇰🇷',
      bayaranUsd: 2200,
      jmlLawan: 2,
      stamina: 25,
      risikoViralId: 0.09,
      subBonus: [48, 115],
      ket: 'Syuting apartemen mewah Gangnam, Seoul bersama 2 bintang Korea Selatan.'
    },
    {
      id: 'ph_tokyo',
      nama: 'Tokyo Sakura AV Studio · Jepang',
      negara: 'Jepang',
      ikon: '🇯🇵',
      bayaranUsd: 3400,
      jmlLawan: 4,
      stamina: 29,
      risikoViralId: 0.11,
      subBonus: [75, 180],
      ket: 'Produksi AV resmi skala besar di Shibuya, Tokyo bersama 4 bintang top Jepang!'
    },
    {
      id: 'ph_dubai',
      nama: 'Dubai Oasis Penthouse PH · UEA',
      negara: 'Uni Emirat Arab',
      ikon: '🇦🇪',
      bayaranUsd: 4200,
      jmlLawan: 3,
      stamina: 28,
      risikoViralId: 0.09,
      subBonus: [90, 210],
      ket: 'Produksi privat VIP penthouse Dubai Marina bersama 3 bintang internasional!'
    },
    {
      id: 'ph_prague',
      nama: 'Prague Gold Cinema · Ceko',
      negara: 'Ceko',
      ikon: '🇨🇿',
      bayaranUsd: 3100,
      jmlLawan: 4,
      stamina: 29,
      risikoViralId: 0.08,
      subBonus: [70, 175],
      ket: 'Studio legendaris Eropa Timur di Praha dengan cast 4 pornstar Eropa sekaligus!'
    },
    {
      id: 'ph_amsterdam',
      nama: 'Amsterdam Redlight PH · Belanda',
      negara: 'Belanda',
      ikon: '🇳🇱',
      bayaranUsd: 3300,
      jmlLawan: 3,
      stamina: 27,
      risikoViralId: 0.08,
      subBonus: [72, 170],
      ket: 'Produksi studio legal penuh gaya di kanal Amsterdam bersama 3 pornstar Eropa.'
    },
    {
      id: 'ph_paris',
      nama: 'Paris Lumiere Cinema · Prancis',
      negara: 'Prancis',
      ikon: '🇫🇷',
      bayaranUsd: 3800,
      jmlLawan: 3,
      stamina: 28,
      risikoViralId: 0.09,
      subBonus: [85, 195],
      ket: 'Film erotis sinematik Paris dengan tata cahaya artistik bersama 3 pornstar Eropa.'
    },
    {
      id: 'ph_london',
      nama: 'London Crown Soho PH · Inggris',
      negara: 'Inggris',
      ikon: '🇬🇧',
      bayaranUsd: 4100,
      jmlLawan: 4,
      stamina: 30,
      risikoViralId: 0.10,
      subBonus: [95, 220],
      ket: 'Kontrak eksklusif studio London Soho bersama 4 pornstar Inggris & Eropa.'
    },
    {
      id: 'ph_sydney',
      nama: 'Sydney Harbour Studio · Australia',
      negara: 'Australia',
      ikon: '🇦🇺',
      bayaranUsd: 3600,
      jmlLawan: 3,
      stamina: 27,
      risikoViralId: 0.09,
      subBonus: [80, 190],
      ket: 'Syuting yacht & vila tepi pantai Sydney bersama 3 pornstar Oseania.'
    },
    {
      id: 'ph_la',
      nama: 'LA Vivid Hollywood PH · Amerika Serikat',
      negara: 'Amerika Serikat',
      ikon: '🇺🇸',
      bayaranUsd: 7800,
      jmlLawan: 7,
      stamina: 36,
      risikoViralId: 0.16,
      subBonus: [180, 420],
      ket: 'Blockbuster terbesar industri dewasa Hollywood di Los Angeles bersama 7 megabintang dunia!'
    },
    {
      id: 'ph_rio',
      nama: 'Rio Carnaval Studio · Brasil',
      negara: 'Brasil',
      ikon: '🇧🇷',
      bayaranUsd: 4400,
      jmlLawan: 5,
      stamina: 31,
      risikoViralId: 0.10,
      subBonus: [105, 250],
      ket: 'Syuting pesta mansion tropis Rio de Janeiro bersama 5 bintang Amerika Latin!'
    },
    {
      id: 'ph_capetown',
      nama: 'Cape Town Sunset PH · Afrika Selatan',
      negara: 'Afrika Selatan',
      ikon: '🇿🇦',
      bayaranUsd: 3200,
      jmlLawan: 3,
      stamina: 27,
      risikoViralId: 0.07,
      subBonus: [70, 165],
      ket: 'Produksi vila tebing samudra di Cape Town bersama 3 bintang internasional.'
    }
  ];

  var CHAT_PENONTON = [
    { user: 'alex_uk99', msg: 'OMG camera angle & lighting-nya gila keren banget!! 😍🔥', tip: 0 },
    { user: 'tokyo_vip', msg: 'Subscribed! Worth every dollar 💖', tip: 10 },
    { user: 'lucas_de', msg: 'Greetings from Berlin! Setup studionya niat parah 🎭', tip: 15 },
    { user: 'mike_nyc', msg: 'saw your ad on tube site, instant sub!! 🔥🔥', tip: 20 },
    { user: 'sakura_jp', msg: '4K 60fps jernih banget kameranya!!', tip: 0 },
    { user: 'sultan_sg', msg: 'Mantap kolaborasinya, ini tip buat upgrade lensa kamera 💎', tip: 50 },
    { user: 'david_au', msg: 'Top tier SEA creator right now!! 🙌', tip: 15 },
    { user: 'chloe_fr', msg: 'Magnifique!! Chemistry kalian dapet banget ✨', tip: 0 },
    { user: 'marco_it', msg: 'Bellissima! Ditunggu konten collab berikutnya 👏', tip: 10 },
    { user: 'jason_us', msg: 'Sending love from Los Angeles! ❤️', tip: 25 }
  ];

  var KOMEN_VIDEO = [
    'Angle kamera 4K-nya dapet banget, puas langganan di sini 🔥',
    'Chemistry-nya gila sih, apalagi pas close-up ring light!',
    'Baru nemu dari iklan situs sebelah, langsung subscribe!',
    'Best collab this month! 100/10 ❤️',
    'Kualitas studio profesional, lanjut part 2 dong 😍',
    'Langsung nyalain auto-renew bulan depan!'
  ];

  function hashStr(s) {
    var h = 0;
    for (var i = 0; i < s.length; i++) h = ((h * 31) + s.charCodeAt(i)) >>> 0;
    return h;
  }

  function buatTampilanPornstar(nama, gender, idx) {
    var ED = g.KK_KARAKTER_ED;
    var h = hashStr('ps100_' + nama + '_' + idx);
    var kulitArr = (ED && ED.KULIT && ED.KULIT.length) ? ED.KULIT : [{ id: 'putih_susu', mid: '#fde4d2' }, { id: 'putih_cerah', mid: '#fae0cc' }];
    var kl = kulitArr[h % kulitArr.length];
    var wrArr = (ED && ED.WARNA_RAMBUT && ED.WARNA_RAMBUT.length) ? ED.WARNA_RAMBUT : [{ id: 'hitam', hex: '#1e1b18' }, { id: 'pirang', hex: '#d4a359' }, { id: 'coklat_muda', hex: '#6e4730' }];
    var wr = wrArr[(h >>> 3) % wrArr.length];
    var wmArr = (ED && ED.WARNA_MATA && ED.WARNA_MATA.length) ? ED.WARNA_MATA : [{ id: 'coklat_tua' }, { id: 'biru' }];
    var wm = wmArr[(h >>> 5) % wmArr.length];
    var rMax = gender === 'cowok' ? 38 : 45; /* tanpa hijab untuk katalog pornstar, rambut glamor/rapi */
    return {
      kulit: kl.id,
      kulitHex: kl.mid || '#fde4d2',
      bentukWajah: ['oval', 'tirus', 'hati', 'diamond'][(h >>> 2) % 4],
      detailWajah: (h % 5 === 0) ? 'tahi_lalat_pipi' : 'polos',
      tubuh: gender === 'cewek' ? ['ideal', 'berisi', 'langsing'][(h >>> 4) % 3] : 'ideal',
      rambut: (h >>> 6) % rMax,
      warnaRambut: wr.id,
      mata: (h >>> 8) % 10,
      warnaMata: wm.id,
      alis: (h >>> 10) % 8,
      hidung: (h >>> 12) % 6,
      mulut: (h >>> 14) % 8,
      atasan: gender === 'cewek' ? 'tanktop' : 'kaos',
      warnaBaju: gender === 'cewek' ? ['#ec4899', '#e11d48', '#9333ea', '#0284c7'][idx % 4] : ['#1e293b', '#0f766e', '#1d4ed8'][idx % 3]
    };
  }

  /* P261 (Poin 3 & 5): 100 Pornstar Dunia & Indonesia (70 Cewek + 30 Cowok = tepat 100!)
     Setiap pornstar punya HB Skill = 100, tier popularitas, fee collab USD, dan bisa suka/cinta dengan pemain! */
  var RAW_PS_CEWEK = [
    /* Indonesia (11) */
    ['Siska Kirana', '🇮🇩 Indonesia', 23, 'ternama', 1350],
    ['Vania Aurel', '🇮🇩 Indonesia', 22, 'pro', 480],
    ['Clara Maharani', '🇮🇩 Indonesia', 25, 'ternama', 1500],
    ['Nadya Velvet', '🇮🇩 Indonesia', 24, 'pro', 520],
    ['Karin Permata', '🇮🇩 Indonesia', 21, 'rising', 160],
    ['Tasya Belluci', '🇮🇩 Indonesia', 26, 'ternama', 1650],
    ['Rania Kusuma', '🇮🇩 Indonesia', 23, 'rising', 180],
    ['Bella Anandita', '🇮🇩 Indonesia', 24, 'pro', 450],
    ['Dita Anggraini', '🇮🇩 Indonesia', 22, 'rising', 150],
    ['Maya Safira', '🇮🇩 Indonesia', 27, 'pro', 590],
    ['Keisya Putri', '🇮🇩 Indonesia', 21, 'rising', 140],
    /* Jepang (12) */
    ['Yua Mikami', '🇯🇵 Jepang', 27, 'ternama', 3200],
    ['Aoi Sora', '🇯🇵 Jepang', 29, 'ternama', 3400],
    ['Eimi Fukada', '🇯🇵 Jepang', 25, 'ternama', 2800],
    ['Remu Suzumori', '🇯🇵 Jepang', 24, 'ternama', 2500],
    ['Kana Momonogi', '🇯🇵 Jepang', 26, 'ternama', 2600],
    ['Minami Aizawa', '🇯🇵 Jepang', 25, 'ternama', 2400],
    ['Saika Kawakita', '🇯🇵 Jepang', 23, 'ternama', 2900],
    ['Arina Hashimoto', '🇯🇵 Jepang', 25, 'pro', 820],
    ['Rara Anzai', '🇯🇵 Jepang', 26, 'pro', 780],
    ['Moe Amatsuka', '🇯🇵 Jepang', 24, 'pro', 680],
    ['Karen Kaede', '🇯🇵 Jepang', 23, 'pro', 720],
    ['Mei Washio', '🇯🇵 Jepang', 22, 'rising', 260],
    /* Amerika Serikat (13) */
    ['Lana Rhoades', '🇺🇸 Amerika Serikat', 26, 'ternama', 3800],
    ['Mia Malkova', '🇺🇸 Amerika Serikat', 28, 'ternama', 3300],
    ['Riley Reid', '🇺🇸 Amerika Serikat', 29, 'ternama', 3500],
    ['Angela White', '🇦🇺 Australia / AS', 31, 'ternama', 3400],
    ['Abella Danger', '🇺🇸 Amerika Serikat', 27, 'ternama', 3100],
    ['Emily Willis', '🇺🇸 Amerika Serikat', 24, 'ternama', 2600],
    ['Autumn Falls', '🇺🇸 Amerika Serikat', 23, 'ternama', 2500],
    ['Gabbie Carter', '🇺🇸 Amerika Serikat', 23, 'ternama', 2450],
    ['Violet Myers', '🇺🇸 Amerika Serikat', 25, 'pro', 880],
    ['Adriana Chechik', '🇺🇸 Amerika Serikat', 29, 'pro', 840],
    ['Skylar Vox', '🇺🇸 Amerika Serikat', 23, 'pro', 690],
    ['Kendra Sunderland', '🇺🇸 Amerika Serikat', 26, 'pro', 760],
    ['Blake Blossom', '🇺🇸 Amerika Serikat', 22, 'rising', 290],
    /* Rusia & Eropa Timur (10) */
    ['Eva Elfie', '🇷🇺 Rusia', 23, 'ternama', 3600],
    ['Sweetie Fox', '🇷🇺 Rusia', 22, 'ternama', 2950],
    ['Jia Lissa', '🇷🇺 Rusia', 25, 'ternama', 2400],
    ['Liya Silver', '🇷🇺 Rusia', 23, 'ternama', 2350],
    ['Sybil Kailena', '🇺🇦 Ukraina', 26, 'pro', 740],
    ['Little Caprice', '🇨🇿 Ceko', 29, 'ternama', 2700],
    ['Nancy Ace', '🇺🇦 Ukraina', 26, 'pro', 680],
    ['Gina Gerson', '🇷🇺 Rusia', 28, 'pro', 650],
    ['Stacy Cruz', '🇨🇿 Ceko', 24, 'rising', 240],
    ['Anya Olsen', '🇵🇱 Polandia', 25, 'rising', 230],
    /* Eropa Barat (9) */
    ['Valentina Nappi', '🇮🇹 Italia', 29, 'ternama', 2800],
    ['Clea Gaultier', '🇫🇷 Prancis', 28, 'pro', 760],
    ['Apolonia Lapiedra', '🇪🇸 Spanyol', 27, 'ternama', 2300],
    ['Lena Nitro', '🇩🇪 Jerman', 26, 'pro', 620],
    ['Sophie Dee', '🇬🇧 Inggris', 31, 'ternama', 2500],
    ['Ella Hughes', '🇬🇧 Inggris', 27, 'pro', 670],
    ['Anissa Kate', '🇫🇷 Prancis', 30, 'pro', 710],
    ['Martina Smeraldi', '🇮🇹 Italia', 24, 'rising', 250],
    ['Nekane Sweet', '🇪🇸 Spanyol', 25, 'rising', 220],
    /* Korea & Taiwan (6) */
    ['Clara Seo', '🇰🇷 Korea Selatan', 24, 'ternama', 2100],
    ['Yuna Kang', '🇰🇷 Korea Selatan', 23, 'pro', 640],
    ['Jiwoo Han', '🇰🇷 Korea Selatan', 22, 'rising', 210],
    ['Mina Choi', '🇰🇷 Korea Selatan', 25, 'pro', 580],
    ['Amber Lin', '🇹🇼 Taiwan', 24, 'pro', 560],
    ['Chloe Wu', '🇹🇼 Taiwan', 22, 'rising', 195],
    /* Amerika Latin (5) */
    ['Esperanza Gomez', '🇨🇴 Kolombia', 31, 'ternama', 2650],
    ['Elisa Sanches', '🇧🇷 Brasil', 28, 'pro', 690],
    ['Agatha Vega', '🇻🇪 Venezuela', 25, 'pro', 720],
    ['Franceska Jaimes', '🇨🇴 Kolombia', 29, 'pro', 660],
    ['Luna Star', '🇨🇺 Kuba', 28, 'ternama', 2350],
    /* Asia Tenggara (4) */
    ['Cheryl Tan', '🇸🇬 Singapura', 24, 'pro', 620],
    ['Rae Lil Black', '🇹🇭 Thailand / JP', 26, 'ternama', 2750],
    ['Ivana Alawiya', '🇵🇭 Filipina', 23, 'pro', 540],
    ['Natacha Lim', '🇸🇬 Singapura', 22, 'rising', 210]
  ];

  var RAW_PS_COWOK = [
    /* Indonesia (5) */
    ['Reza Valen', '🇮🇩 Indonesia', 26, 'ternama', 1200],
    ['Dion Mahendra', '🇮🇩 Indonesia', 25, 'pro', 420],
    ['Vino Pratama', '🇮🇩 Indonesia', 24, 'rising', 150],
    ['Arya Bima', '🇮🇩 Indonesia', 28, 'pro', 490],
    ['Galang Wijaya', '🇮🇩 Indonesia', 23, 'rising', 140],
    /* Jepang (4) */
    ['Ken Shimizu', '🇯🇵 Jepang', 32, 'ternama', 2600],
    ['Ittetsu Suzuki', '🇯🇵 Jepang', 29, 'ternama', 2200],
    ['Tetsuya Kuroda', '🇯🇵 Jepang', 27, 'pro', 620],
    ['Renji Sato', '🇯🇵 Jepang', 24, 'rising', 210],
    /* AS (5) */
    ['Johnny Sins', '🇺🇸 Amerika Serikat', 33, 'ternama', 3600],
    ['Jordi ENP', '🇪🇸 Spanyol / AS', 25, 'ternama', 2900],
    ['Damon Dice', '🇺🇸 Amerika Serikat', 29, 'pro', 750],
    ['Alex Adams', '🇺🇸 Amerika Serikat', 26, 'ternama', 2300],
    ['Owen Gray', '🇺🇸 Amerika Serikat', 28, 'pro', 680],
    /* Rusia & Eropa Timur (2) */
    ['Markus Dupree', '🇷🇺 Rusia', 30, 'ternama', 2400],
    ['Lutro Prague', '🇨🇿 Ceko', 27, 'pro', 590],
    /* Eropa Barat (3) */
    ['Rocco Siffredi', '🇮🇹 Italia', 35, 'ternama', 3100],
    ['Danny D', '🇬🇧 Inggris', 31, 'ternama', 2350],
    ['Emilio Ardana', '🇪🇸 Spanyol', 26, 'pro', 580],
    /* Korea & Taiwan (2) */
    ['Minho Park', '🇰🇷 Korea Selatan', 26, 'pro', 610],
    ['Jayden Chen', '🇹🇼 Taiwan', 25, 'rising', 200],
    /* Amerika Latin (5) */
    ['Bruno Dickemz', '🇧🇷 Brasil', 28, 'pro', 640],
    ['Rafael Alencar', '🇧🇷 Brasil', 31, 'ternama', 2150],
    ['Juan El Caballo', '🇨🇴 Kolombia', 24, 'pro', 580],
    ['Diego Reyes', '🇲🇽 Meksiko', 27, 'rising', 220],
    ['Mateo Cruz', '🇦🇷 Argentina', 25, 'rising', 190],
    /* Asia Tenggara (4) */
    ['Marcus Lee', '🇸🇬 Singapura', 27, 'pro', 650],
    ['Ethan Ong', '🇸🇬 Singapura', 25, 'rising', 230],
    ['Liam Tan', '🇹🇭 Thailand', 24, 'rising', 185],
    ['Marco Santos', '🇵🇭 Filipina', 26, 'pro', 480]
  ];

  function _detikKarirNpcAwal(nama, tier, usia, feeUsd, idx) {
    var h = hashStr(nama + '|' + tier + '|' + idx);
    var mExtra = ((h % 59) + 1) * 60 + (((h >>> 6) % 58) + 1);
    var j = 42;
    if (tier === 'ternama') {
      /* Top veteran legend menembus 100.001+ jam (Master Pornstar), sisanya 10.500 - 89.000 jam (Superstar Global) */
      if (feeUsd >= 2600 || (usia >= 30 && feeUsd >= 2300)) {
        j = 100050 + (h % 18500);
      } else {
        j = 11200 + (h % 74000) + Math.max(0, (usia - 23) * 1450);
      }
    } else if (tier === 'pro') {
      /* Bintang Profesional (1.001 - 10.000 jam) & sebagian muda Bintang Naik Daun (450 - 980 jam) */
      if (usia <= 23 && feeUsd < 600) j = 480 + (h % 480);
      else j = 1150 + (h % 7600) + Math.max(0, (usia - 24) * 240);
    } else {
      /* Rising: mayoritas Amatir (18 - 96 jam) dan sebagian Bintang Naik Daun (112 - 380 jam) */
      if (feeUsd >= 225 || usia >= 26) j = 112 + (h % 260);
      else j = 18 + (h % 78);
    }
    return j * 3600 + mExtra;
  }

  function formatDetikJt(detik, pendek) {
    if (g.KK_DIRI && g.KK_DIRI.formatJamTerbang) return g.KK_DIRI.formatJamTerbang(detik, pendek);
    var dTot = Math.max(0, Math.floor(Number(detik) || 0));
    var jam = Math.floor(dTot / 3600), men = Math.floor((dTot % 3600) / 60), dtk = dTot % 60;
    return pendek ? (jam.toLocaleString('id-ID') + 'j ' + men + 'm ' + dtk + 'd') : (jam.toLocaleString('id-ID') + ' jam ' + men + ' menit ' + dtk + ' detik');
  }

  function infoGelarJt(detik) {
    if (g.KK_DIRI && g.KK_DIRI.gelarJamTerbang) return g.KK_DIRI.gelarJamTerbang(detik);
    var dTot = Math.max(0, Math.floor(Number(detik) || 0));
    var tr = dTot <= 100 * 3600 ? { level: 1, gelar: 'Amatir', ikon: '🌱', warna: '#64748b' }
      : dTot <= 1000 * 3600 ? { level: 2, gelar: 'Bintang Naik Daun', ikon: '✨', warna: '#0284c7' }
      : dTot <= 10000 * 3600 ? { level: 3, gelar: 'Bintang Profesional', ikon: '🔥', warna: '#9333ea' }
      : dTot <= 100000 * 3600 ? { level: 4, gelar: 'Superstar Global', ikon: '⭐', warna: '#ea580c' }
      : { level: 5, gelar: 'Master Pornstar', ikon: '👑', warna: '#be123c' };
    return { level: tr.level, gelar: tr.gelar, ikon: tr.ikon, warna: tr.warna, totalDetik: dTot };
  }

  var DAFTAR_PORNSTAR = (function () {
    var list = [];
    RAW_PS_CEWEK.forEach(function (r, idx) {
      var dHb = _detikKarirNpcAwal(r[0], r[3], r[2], r[4], idx);
      list.push({
        id: 'ps_f_' + (idx + 1),
        nama: r[0],
        negara: r[1],
        gender: 'cewek',
        usia: r[2],
        tier: r[3],
        feeUsd: r[4],
        hbSkill: 100, /* P261 (Poin 3): Skill HB artis pornstar wajib 100! */
        detikHb: dHb,
        dayaTarik: r[3] === 'ternama' ? 3.8 : r[3] === 'pro' ? 2.1 : 1.4,
        tampilan: buatTampilanPornstar(r[0], 'cewek', idx)
      });
    });
    RAW_PS_COWOK.forEach(function (r, idx) {
      var dHbM = _detikKarirNpcAwal(r[0], r[3], r[2], r[4], 100 + idx);
      list.push({
        id: 'ps_m_' + (idx + 1),
        nama: r[0],
        negara: r[1],
        gender: 'cowok',
        usia: r[2],
        tier: r[3],
        feeUsd: r[4],
        hbSkill: 100,
        detikHb: dHbM,
        dayaTarik: r[3] === 'ternama' ? 3.8 : r[3] === 'pro' ? 2.1 : 1.4,
        tampilan: buatTampilanPornstar(r[0], 'cowok', 100 + idx)
      });
    });
    return list;
  })();

  function cariPornstarByNama(nama) {
    var q = String(nama || '').toLowerCase();
    if (!q) return null;
    for (var i = 0; i < DAFTAR_PORNSTAR.length; i++) {
      if (String(DAFTAR_PORNSTAR[i].nama || '').toLowerCase() === q) return DAFTAR_PORNSTAR[i];
    }
    return null;
  }

  function jamTerbangNpc(S, psOrId) {
    var master = typeof psOrId === 'string'
      ? (cariPornstar(psOrId) || cariPornstarByNama(psOrId))
      : (psOrId ? (cariPornstar(psOrId.npcId || psOrId.id) || cariPornstarByNama(psOrId.nama) || psOrId) : null);
    var src = (psOrId && typeof psOrId === 'object') ? psOrId : master;
    if (!master && !src) return { totalDetik: 0, info: infoGelarJt(0), teks: '0 jam 0 menit 0 detik', singkat: '0j 0m 0d' };
    var baseMaster = (master && master.detikHb) || 0;
    var refId = (master && master.id) || (src && (src.npcId || src.id)) || '';
    var extra = (S && S.onlyfans && S.onlyfans.npcDetikHb && S.onlyfans.npcDetikHb[refId]) || 0;
    var tot = Math.max(0, Math.floor(Math.max(baseMaster + extra, (src && src.detikHb) || 0, (src && src.pornstarDetikHB) || 0)));
    return {
      totalDetik: tot,
      info: infoGelarJt(tot),
      teks: formatDetikJt(tot, false),
      singkat: formatDetikJt(tot, true)
    };
  }

  function rp(n) { return 'Rp' + Math.round(n || 0).toLocaleString('id-ID'); }
  function usd(n) { return '$' + (Math.round((n || 0) * 100) / 100).toFixed(2); }
  function acak(a) { return a[Math.floor(Math.random() * a.length)]; }
  function randInt(min, max) { return min + Math.floor(Math.random() * (max - min + 1)); }

  function cariPrivasi(id) {
    for (var i = 0; i < PRIVASI.length; i++) if (PRIVASI[i].id === id) return PRIVASI[i];
    return PRIVASI[1];
  }
  function cariTema(id) {
    for (var i = 0; i < TEMA_VIDEO.length; i++) if (TEMA_VIDEO[i].id === id) return TEMA_VIDEO[i];
    return TEMA_VIDEO[0];
  }
  function cariPornstar(id) {
    for (var i = 0; i < DAFTAR_PORNSTAR.length; i++) if (DAFTAR_PORNSTAR[i].id === id) return DAFTAR_PORNSTAR[i];
    return null;
  }
  function cariPaketIklan(id) {
    for (var i = 0; i < PAKET_IKLAN.length; i++) if (PAKET_IKLAN[i].id === id) return PAKET_IKLAN[i];
    return PAKET_IKLAN[0];
  }
  function cariPhSg(id) {
    for (var i = 0; i < PH_SINGAPORE.length; i++) if (PH_SINGAPORE[i].id === id) return PH_SINGAPORE[i];
    return PH_SINGAPORE[0];
  }

  function siapkan(S) {
    if (!S.onlyfans) {
      S.onlyfans = {
        aktif: false,
        username: '',
        hargaSubUsd: 10,
        privasi: 'topeng',
        subscribers: 0,
        saldoUsd: 0,
        totalPendapatanRp: 0,
        totalViews: 0,
        viralGlobalCount: 0,
        viralIndoCount: 0,
        cibiranIndo: 0,
        hariBayarSubTerakhir: 0,
        akunKe: 0,
        video: [],
        izinPasangan: {},
        relasiPornstar: {},   /* { [psId]: { suka: 0..100, cinta: 0..100, status: 'kenalan'|'suka'|'pacar', jmlCollab: 0 } } */
        iklanAktif: null,     /* { id, nama, mulaiHari, sampaiHari, bonusViews, bonusSub } */
        ancamanViral: null,   /* { aktif, judul, sumber, mulaiHari, batasHari, biayaUsd: 10000 } */
        riwayatPhSg: [],
        live: null
      };
    }
    var of = S.onlyfans;
    if (!of.video) of.video = [];
    if (!of.izinPasangan) of.izinPasangan = {};
    if (!of.relasiPornstar) of.relasiPornstar = {};
    if (!of.npcDetikHb) of.npcDetikHb = {};
    if (!of.riwayatPhSg) of.riwayatPhSg = [];
    if (of.iklanAktif && (S.hari || 0) > of.iklanAktif.sampaiHari) of.iklanAktif = null;
    return of;
  }

  function relasiPs(S, psId) {
    var of = siapkan(S);
    if (!of.relasiPornstar[psId]) {
      of.relasiPornstar[psId] = { suka: 0, cinta: 0, status: 'kenalan', jmlCollab: 0 };
    }
    return of.relasiPornstar[psId];
  }

  function feeEfektifPornstar(S, ps) {
    var rel = relasiPs(S, ps.id);
    if (rel.status === 'pacar' || rel.cinta >= 85) return 0; /* Jatuh cinta penuh = mau collab gratis! */
    if (rel.suka >= 60 || rel.cinta >= 50) return Math.round(ps.feeUsd * 0.5);
    return ps.feeUsd;
  }

  function pasanganPemain(S) {
    var list = [], seen = {};
    var gPem = (S.profil && S.profil.gender) || 'cowok';
    function pushItem(id, nama, gender, status, tampilan, usia) {
      if (gender && gender === gPem) return; /* Sesama jenis bukan pasangan asmara */
      var k = String(nama || id).toLowerCase();
      if (seen[k]) return;
      seen[k] = 1;
      list.push({ id: id, nama: nama, gender: gender || (gPem === 'cowok' ? 'cewek' : 'cowok'), status: status, tampilan: tampilan || null, usia: usia || 24 });
    }
    (S.keluarga || []).forEach(function (kl) {
      if (!kl || kl.peran === 'anak' || kl.peran === 'teman_rumah') return;
      var isPasSah = kl.peran === 'istri' || kl.peran === 'suami' || kl.peran === 'pasangan';
      var isSerumahLawan = (kl.peran === 'serumah' || kl.livingTogether) && kl.gender !== gPem;
      if (isPasSah || isSerumahLawan) {
        pushItem(kl.temanId || kl.id, kl.nama, kl.gender, isPasSah ? 'Pasangan Sah' : 'Living Together', kl.tampilan, kl.usia);
      }
    });
    (S.teman || []).forEach(function (tm) {
      if (!tm || tm.gender === gPem) return;
      /* P271: Hanya pacar pemain atau livingTogether lawan jenis (BUKAN tm.menikah karena itu teman yang menikah dgn NPC lain!) */
      if (tm.peran === 'pacar' || tm.livingTogether) {
        pushItem(tm.id, tm.nama, tm.gender, tm.livingTogether ? 'Living Together' : 'Pacar', tm.tampilan, tm.usia);
      }
    });
    return list;
  }

  function statusIzin(S, partnerId) {
    var of = siapkan(S);
    var tmPs = (S.teman || []).filter(function (t) { return (t.id === partnerId || t.npcId === partnerId) && t.adalahPornstar; })[0];
    if (tmPs || cariPornstar(partnerId)) {
      of.izinPasangan[partnerId] = { progres: 100, setuju: true, partnerProgres: 100, partnerSetuju: true, langsungIzin: true, langsungPartner: true };
      return of.izinPasangan[partnerId];
    }
    if (!of.izinPasangan[partnerId]) {
      var h = hashStr(String(partnerId || 'p'));
      of.izinPasangan[partnerId] = {
        progres: 0,
        setuju: false,
        partnerProgres: 0,
        partnerSetuju: false,
        langsungIzin: (h % 100) < 28,
        langsungPartner: ((h >>> 3) % 100) < 25
      };
    }
    return of.izinPasangan[partnerId];
  }

  function semuaPasanganSetuju(S) {
    var ps = pasanganPemain(S);
    if (!ps.length) return true;
    for (var i = 0; i < ps.length; i++) {
      if (!statusIzin(S, ps[i].id).setuju) return false;
    }
    return true;
  }

  function nilaiPesonaPemain(S) {
    if (g.KK_DIRI && g.KK_DIRI.skorPenampilan) return g.KK_DIRI.skorPenampilan(S);
    if (g.KK_DIRI && g.KK_DIRI.skorKecantikan) {
      var s = g.KK_DIRI.skorKecantikan(S);
      return s > 0 ? s : 62;
    }
    return 62;
  }

  /* P261 (Poin 4): Buka akun baru selalu mulai dari 0 subscriber! */
  function daftarAkun(S, username) {
    var of = siapkan(S);
    if (of.aktif) return 'Akun kreator OnlyFans kamu sudah aktif (@' + of.username + ').';
    var skorP = nilaiPesonaPemain(S);
    var nm = String(username || S.namaPemain || 'creator').toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 18) || 'creator_id';
    of.akunKe = (of.akunKe || 0) + 1;
    if (of.akunKe > 1 && nm === of.username) nm = (nm.slice(0, 14) + '_' + of.akunKe);
    of.aktif = true;
    of.username = nm;
    of.subscribers = 0; /* P261: Wajib 0 subscriber di awal maupun saat buka akun baru lagi! */
    of.iklanAktif = null;
    of.live = null;
    of.hariBayarSubTerakhir = S.hari || 0;
    var noteCantik = skorP < 58
      ? (' ⚠️ Persaingan sangat ketat & kecantikan wajah jadi nilai jual utama (Skor Pesonamu: ' + skorP + '/100 — perlu perawatan di Salon/Klinik agar video mudah ramai & lolos casting PH!).')
      : (' 🌟 Skor Pesonamu ' + skorP + '/100 siap bersaing di dunia kreator.');
    return {
      ok: true,
      teks: '💙 Akun Kreator OnlyFans @' + nm + ' resmi dibuka dengan 0 Subscriber!' + noteCantik
    };
  }

  /* P261 (Poin 4): Hapus video satuan & Tutup akun (bisa buka akun baru lagi dari 0 subscriber) */
  function hapusVideo(S, vidId) {
    var of = siapkan(S);
    var idx = -1;
    for (var i = 0; i < of.video.length; i++) {
      if (of.video[i].id === vidId) { idx = i; break; }
    }
    if (idx < 0) return 'Video tidak ditemukan di koleksimu.';
    var v = of.video.splice(idx, 1)[0];
    return { ok: true, teks: '🗑️ Video "' + v.judul + '" telah dihapus permanen dari akun OnlyFans-mu.' };
  }

  function tutupAkun(S) {
    var of = siapkan(S);
    if (!of.aktif) return 'Akun OnlyFans kamu memang sedang tidak aktif.';
    var cairInfo = '';
    if ((of.saldoUsd || 0) >= 1) {
      var resT = tarikSaldo(S);
      if (resT && resT.ok) cairInfo = ' Sisa saldo otomatis dicairkan ke bank (dipotong 35%).';
    } else {
      of.saldoUsd = 0;
    }
    var oldUser = of.username;
    of.aktif = false;
    of.subscribers = 0;
    of.video = [];
    of.iklanAktif = null;
    of.live = null;
    return {
      ok: true,
      teks: '🔒 Akun OnlyFans @' + oldUser + ' dan seluruh koleksi videonya telah ditutup permanen.' + cairInfo + ' Kamu bisa membuat akun baru lagi kapan saja (mulai dari 0 subscriber).'
    };
  }

  /* P270: Helper pembayaran OnlyFans (bank -> fallback dompet) */
  function bayarOf(S, nom, ket) {
    if (!g.KK_UANG || !g.KK_UANG.bayarPilihan) return 'Saldo tidak cukup.';
    var b = g.KK_UANG.bayarPilihan(S, nom, ket, S._metodeBayar || 'bank');
    if (b !== true && !S._metodeBayar) b = g.KK_UANG.bayarPilihan(S, nom, ket, 'dompet');
    return b;
  }

  /* P261 (Poin 4): Bayar Iklan di Situs Porn agar akun tampil dan dapat subscriber */
  function pasangIklan(S, paketId) {
    var of = siapkan(S);
    if (!of.aktif) return 'Buka akun OnlyFans terlebih dahulu sebelum memasang iklan.';
    var pk = cariPaketIklan(paketId);
    var biayaRp = Math.round(pk.biayaUsd * KURS_USD);
    if ((of.saldoUsd || 0) >= pk.biayaUsd) {
      of.saldoUsd = Math.round((of.saldoUsd - pk.biayaUsd) * 100) / 100;
    } else {
      var by = bayarOf(S, biayaRp, 'Iklan Situs Porn: ' + pk.nama + ' (' + usd(pk.biayaUsd) + ')');
      if (by !== true) return by;
    }
    var subAwal = randInt(Math.max(1, Math.floor(pk.bonusSub[0] * 0.5)), pk.bonusSub[0]);
    of.subscribers = (of.subscribers || 0) + subAwal;
    of.iklanAktif = {
      id: pk.id,
      nama: pk.nama,
      mulaiHari: S.hari || 0,
      sampaiHari: (S.hari || 0) + pk.hari,
      bonusViews: pk.bonusViews,
      bonusSub: pk.bonusSub
    };
    return {
      ok: true,
      teks: pk.ikon + ' Iklan "' + pk.nama + '" aktif selama ' + pk.hari + ' hari di jaringan situs porn internasional! Profilmu langsung dikunjungi & mendapat +' + subAwal + ' subscriber awal.'
    };
  }

  function aturHargaSub(S, hargaUsd) {
    var of = siapkan(S);
    var h = Math.max(5, Math.min(50, Math.round(Number(hargaUsd) || 10)));
    of.hargaSubUsd = h;
    return { ok: true, teks: '💵 Tarif langganan bulanan diatur ke ' + usd(h) + '/bulan (' + rp(h * KURS_USD) + ').' };
  }

  function aturPrivasi(S, privId) {
    var of = siapkan(S);
    var p = cariPrivasi(privId);
    of.privasi = p.id;
    return { ok: true, teks: p.ikon + ' Mode tampil kamera diatur ke: ' + p.nama + '.' };
  }

  function bicarakanIzinPasangan(S, partnerId) {
    var ps = pasanganPemain(S).filter(function (x) { return x.id === partnerId; })[0];
    if (!ps) return 'Pasangan tidak ditemukan.';
    var st = statusIzin(S, partnerId);
    if (st.setuju) return ps.nama + ' sudah menyetujui kariermu di OnlyFans.';
    if (st.diskusiHari === (S.hari || 0)) return 'Kamu sudah mendiskusikan izin dengan ' + ps.nama + ' hari ini. Beri waktu & bicarakan lagi besok.';
    st.diskusiHari = S.hari || 0;
    if (st.langsungIzin && st.progres === 0) {
      st.progres = 100; st.setuju = true;
      return { ok: true, teks: '💬 ' + ps.nama + ' langsung setuju dengan tenang! "Asal profesional & jaga keamanan, aku dukung!" (Izin 100% ✅)' };
    }
    st.progres = Math.min(100, (st.progres || 0) + randInt(24, 38));
    if (st.progres >= 100) {
      st.setuju = true;
      return { ok: true, teks: '✅ Setelah diskusi terbuka, ' + ps.nama + ' 100% setuju mendukung karier OnlyFans-mu!' };
    }
    return { ok: true, teks: '💬 Diskusi tenang dengan ' + ps.nama + ' berjalan hangat tanpa marah (Progres Izin: ' + st.progres + '%).' };
  }

  function ajakPasanganPartner(S, partnerId) {
    var ps = pasanganPemain(S).filter(function (x) { return x.id === partnerId; })[0];
    if (!ps) return 'Pasangan tidak ditemukan.';
    var st = statusIzin(S, partnerId);
    if (!st.setuju) return 'Minta izin ' + ps.nama + ' sampai 100% dulu sebelum mengajaknya tampil bareng.';
    if (st.partnerSetuju) return ps.nama + ' sudah siap jadi partner kontenmu!';
    if (st.ajakHari === (S.hari || 0)) return 'Kamu sudah membujuk ' + ps.nama + ' hari ini. Lanjutkan obrolan besok agar lebih alami.';
    st.ajakHari = S.hari || 0;
    if (st.langsungPartner && st.partnerProgres === 0) {
      st.partnerProgres = 100; st.partnerSetuju = true;
      return { ok: true, teks: '🔥 ' + ps.nama + ' langsung antusias setuju jadi partner syutingmu!' };
    }
    st.partnerProgres = Math.min(100, (st.partnerProgres || 0) + randInt(26, 42));
    if (st.partnerProgres >= 100) {
      st.partnerSetuju = true;
      return { ok: true, teks: '💖 ' + ps.nama + ' resmi 100% bersedia tampil sebagai Partner Konten OnlyFans bersamamu!' };
    }
    return { ok: true, teks: '💬 ' + ps.nama + ' mulai tertarik tampil bareng di studio (Progres Partner: ' + st.partnerProgres + '%).' };
  }

  /* P261 (Poin 3): Interaksi perasaan Suka & Cinta dengan Artis Pornstar (HB Skill 100, lawan jenis) */
  function interaksiPornstar(S, psId, aksi) {
    var ps = cariPornstar(psId);
    if (!ps) return 'Artis tidak ditemukan.';
    var gPem = (S.profil && S.profil.gender) || 'cowok';
    if (ps.gender === gPem) return 'Hubungan asmara / perasaan cinta hanya berlaku dengan lawan jenis.';
    var rel = relasiPs(S, ps.id);
    if (aksi === 'chat') {
      if (rel.chatHari === (S.hari || 0)) return 'Kamu sudah mengirim DM/rayuan ke ' + ps.nama + ' hari ini. Tunggu besok agar tidak dianggap spam!';
      rel.chatHari = S.hari || 0;
      rel.suka = Math.min(100, rel.suka + randInt(10, 18));
      rel.cinta = Math.min(100, rel.cinta + randInt(6, 12));
      if (rel.suka >= 50 && rel.status === 'kenalan') rel.status = 'suka';
      sinkronPornstarKeTeman(S, ps, rel, false);
      return { ok: true, teks: '💬 Kamu mengobrol hangat & merayu ' + ps.nama + ' (' + ps.negara + '). Rasa Suka: ' + rel.suka + '% · Cinta: ' + rel.cinta + '%!' };
    }
    if (aksi === 'hadiah') {
      if (rel.hadiahHari === (S.hari || 0)) return 'Kamu sudah mengirim hadiah ke ' + ps.nama + ' hari ini.';
      var hrgGift = Math.round(150 * KURS_USD);
      var bg = bayarOf(S, hrgGift, 'Hadiah Luxury untuk ' + ps.nama);
      if (bg !== true) return bg;
      rel.hadiahHari = S.hari || 0;
      rel.suka = Math.min(100, rel.suka + randInt(18, 28));
      rel.cinta = Math.min(100, rel.cinta + randInt(16, 26));
      if (rel.suka >= 50 && rel.status === 'kenalan') rel.status = 'suka';
      sinkronPornstarKeTeman(S, ps, rel, false);
      return { ok: true, teks: '🎁 ' + ps.nama + ' sangat tersentuh menerima hadiah mewahmu ($150)! Rasa Suka ' + rel.suka + '% · Cinta ' + rel.cinta + '%.' };
    }
    if (aksi === 'kencan') {
      if (rel.kencanHari === (S.hari || 0)) return 'Kamu sudah berkencan dengan ' + ps.nama + ' hari ini.';
      var isIndo = String(ps.negara || '').indexOf('Indonesia') >= 0;
      if (!isIndo) {
        var Rps = g.KK_REAL && g.KK_REAL.siapkan ? g.KK_REAL.siapkan(S) : null;
        if (!Rps || !Rps.paspor || !Rps.paspor.punya) return '🛂 ' + ps.nama + ' berdomisili di ' + ps.negara + '. Urus E-Paspor RI dulu di tab PH SG / Layanan Warga untuk terbang kencan internasional!';
      }
      var hrgDate = Math.round((isIndo ? 350 : 650) * KURS_USD);
      var bd = bayarOf(S, hrgDate, (isIndo ? 'Fine Dining bersama ' : 'Tiket & Fine Dining Internasional bersama ') + ps.nama);
      if (bd !== true) return bd;
      rel.kencanHari = S.hari || 0;
      rel.suka = Math.min(100, rel.suka + 25);
      rel.cinta = Math.min(100, rel.cinta + randInt(24, 34));
      if (rel.suka >= 50 && rel.status === 'kenalan') rel.status = 'suka';
      sinkronPornstarKeTeman(S, ps, rel, true);
      return { ok: true, teks: '🍷 Malam romantis bersama ' + ps.nama + ' (' + (isIndo ? '$350' : '$650 incl. flight') + ')! Ia mulai jatuh hati padamu (Suka ' + rel.suka + '% · Cinta ' + rel.cinta + '% · HB Skill 100/100).' };
    }
    if (aksi === 'pacar') {
      if (rel.suka < 70 || rel.cinta < 65) {
        return ps.nama + ' belum cukup jatuh cinta (butuh Suka ≥70% & Cinta ≥65%, saat ini Suka ' + rel.suka + '% / Cinta ' + rel.cinta + '%). Ajak chat, beri hadiah, atau kencan dulu!';
      }
      rel.status = 'pacar';
      rel.suka = 100;
      rel.cinta = Math.max(88, rel.cinta);
      var tm = sinkronPornstarKeTeman(S, ps, rel, true);
      if (tm) tm.peran = 'pacar';
      return {
        ok: true,
        teks: '💖 ' + ps.nama + ' (' + ps.negara + ' · HB Skill 100) resmi menerima cintamu dan menjadi PACARMU! Ia masuk daftar Teman/Pasangan (bisa diajak HB, Living Together, Menikah, & Collab GRATIS!).'
      };
    }
    return 'Aksi tidak dikenal.';
  }

  function sinkronPornstarKeTeman(S, ps, rel, paksaMasuk) {
    S.teman = S.teman || [];
    var ex = S.teman.filter(function (t) { return t.id === ps.id || t.npcId === ps.id || t.nama.toLowerCase() === ps.nama.toLowerCase(); })[0];
    if (!ex && !paksaMasuk && rel.suka < 40) return null;
    var jtPs = jamTerbangNpc(S, ps);
    var thnLahir = (g.KK_KAL ? g.KK_KAL.tgl(S.hari || 0).y : 2020) - (ps.usia || 24);
    if (!ex) {
      ex = {
        id: ps.id,
        npcId: ps.id,
        nama: ps.nama,
        gender: ps.gender,
        tglLahir: thnLahir + '-04-12',
        peran: rel.status === 'pacar' ? 'pacar' : 'teman',
        kerja: 'Artis Internasional (' + ps.negara + ')',
        hubungan: Math.max(55, rel.cinta),
        perasaan: Math.max(50, rel.suka),
        hb: 85,
        hbSkill: 100, /* Wajib 100! */
        pernahHb: 12,
        pornstarDetikHB: jtPs.totalDetik,
        kabId: String(ps.negara || '').indexOf('Indonesia') >= 0 ? 'jaksel' : 'singapura',
        tampilan: JSON.parse(JSON.stringify(ps.tampilan)),
        _wajahEditUser: true,
        adalahPornstar: true
      };
      S.teman.unshift(ex);
    } else {
      ex.hbSkill = 100;
      ex.pornstarDetikHB = Math.max(ex.pornstarDetikHB || 0, jtPs.totalDetik);
      if (typeof ex.pernahHb !== 'number') ex.pernahHb = 12;
      ex.hubungan = Math.max(ex.hubungan || 0, rel.cinta);
      ex.perasaan = Math.max(ex.perasaan || 0, rel.suka);
      if (rel.status === 'pacar') ex.peran = 'pacar';
    }
    return ex;
  }

  /* P261 (Poin 6 & 10): Daftar SEMUA calon kolaborasi (Pasangan, Teman/Siapapun di kontak, & 100 Pornstar), bisa pilih s/d 7 orang sekaligus! */
  function daftarPartnerTersedia(S) {
    var gPem = (S.profil && S.profil.gender) || 'cowok';
    var out = [], seenNama = {};
    /* 1. Pasangan yang sudah setuju jadi partner */
    pasanganPemain(S).forEach(function (ps) {
      seenNama[String(ps.nama || '').toLowerCase()] = 1;
      var st = statusIzin(S, ps.id);
      if (st.setuju && st.partnerSetuju) {
        out.push({
          id: 'pasangan:' + ps.id,
          rawId: ps.id,
          nama: ps.nama,
          label: ps.nama + ' (' + ps.status + ')',
          kategori: 'pasangan',
          tipe: 'pasangan',
          feeRp: 0,
          feeUsd: 0,
          dayaTarik: 1.35,
          ternama: false,
          hbSkill: 85,
          gender: ps.gender,
          tampilan: ps.tampilan,
          usia: ps.usia || 24
        });
      }
    });
    /* 2. Teman / Kenalan dewasa lawan jenis yang dekat (≥60% / pacar / serumah), tidak bersuami/istri orang lain, & berada di kota yang sama/sedang bertamu! */
    (S.teman || []).forEach(function (tm) {
      if (!tm || tm.gender === gPem) return;
      if (tm.menikah && tm.menikahDenganId) return;
      var usiaT = g.KK_KAL ? g.KK_KAL.usia(S.hari || 0, tm.tglLahir) : 24;
      if (usiaT < 18) return;
      if (!tm.adalahPornstar && tm.peran !== 'pacar' && !tm.livingTogether && (tm.hubungan || 0) < 60) return;
      if (!tm.adalahPornstar && g.KK_TEMAN && g.KK_TEMAN.bisaKetemuFisik && !g.KK_TEMAN.bisaKetemuFisik(S, tm).ok) return;
      var kn = String(tm.nama || '').toLowerCase();
      if (seenNama[kn]) return;
      seenNama[kn] = 1;
      var bagiHasilRp = (tm.peran === 'pacar' || (tm.hubungan || 0) >= 80) ? 0 : 350000;
      out.push({
        id: 'teman:' + tm.id,
        rawId: tm.id,
        temanId: tm.id,
        nama: tm.nama,
        label: tm.nama + ' (Teman' + (tm.adalahPornstar ? ' · Star' : '') + ')',
        kategori: 'teman',
        tipe: 'teman',
        feeRp: tm.adalahPornstar ? 0 : bagiHasilRp,
        feeUsd: 0,
        dayaTarik: tm.adalahPornstar ? 3.2 : 1.25,
        ternama: !!tm.adalahPornstar,
        hbSkill: tm.hbSkill || 65,
        gender: tm.gender,
        tampilan: tm.tampilan || null,
        usia: usiaT
      });
    });
    (S.keluarga || []).forEach(function (kl) {
      if (!kl || kl.peran === 'anak' || kl.gender === gPem) return;
      var usiaK = g.KK_KAL ? g.KK_KAL.usia(S.hari || 0, kl.tglLahir) : 24;
      if (usiaK < 18) return;
      var kn2 = String(kl.nama || '').toLowerCase();
      if (seenNama[kn2]) return;
      seenNama[kn2] = 1;
      out.push({
        id: 'kel:' + kl.id,
        rawId: kl.id,
        nama: kl.nama,
        label: kl.nama + ' (Serumah)',
        kategori: 'teman',
        tipe: 'teman',
        feeRp: 0,
        feeUsd: 0,
        dayaTarik: 1.25,
        ternama: false,
        hbSkill: kl.hbSkill || 60,
        gender: kl.gender,
        tampilan: kl.tampilan || null,
        usia: usiaK
      });
    });
    /* 3. 100 Pornstar Dunia & Indonesia (lawan jenis agar konsisten dengan adegan HB) */
    DAFTAR_PORNSTAR.forEach(function (ps) {
      if (ps.gender === gPem) return;
      var feeU = feeEfektifPornstar(S, ps);
      out.push({
        id: 'ps:' + ps.id,
        rawId: ps.id,
        psObj: ps,
        nama: ps.nama,
        negara: ps.negara,
        tier: ps.tier,
        label: ps.nama + ' (' + ps.negara.split(' ')[0] + ' · ' + (ps.tier === 'ternama' ? '⭐ Ternama' : ps.tier === 'pro' ? 'Pro' : 'Rising') + ')',
        kategori: 'pornstar',
        tipe: 'pornstar',
        feeUsd: feeU,
        feeRp: Math.round(feeU * KURS_USD),
        dayaTarik: ps.dayaTarik,
        ternama: ps.tier === 'ternama',
        hbSkill: 100,
        gender: ps.gender,
        tampilan: ps.tampilan,
        usia: ps.usia
      });
    });
    return out;
  }

  /* HB & produksi konten legal diakui normal di dunia & meningkatkan ketenaran/citra positif (tidak memicu cibiran/aib) */
  function picuAncamanViralIndo(S, judulKonten, dariPhSg) {
    var of = siapkan(S);
    of.cibiranIndo = 0;
    if (of.ancamanViral) of.ancamanViral = null;
    S.citraPornstar = Math.min(100, (S.citraPornstar || 0) + (dariPhSg ? 4 : 2));
    return ' 🌟 Karya legal "' + judulKonten + '" makin dikenal & menaikkan popularitasmu secara positif!';
  }

  /* P261 (Poin 9): Bayar Hacker $10.000 dalam 7 hari untuk menghapus jejak digital & membatalkan viral! */
  function bayarHacker(S) {
    var of = siapkan(S);
    var av = of.ancamanViral;
    if (!av || !av.aktif) return 'Tidak ada kebocoran video viral aktif yang perlu dihapus hacker saat ini.';
    if ((S.hari || 0) > av.batasHari) return 'Batas waktu 7 hari sudah lewat! Jejak digital sudah telanjur menyebar luas.';
    var butuhUsd = av.biayaUsd || BIAYA_HACKER_USD;
    var butuhRp = Math.round(butuhUsd * KURS_USD);
    if ((of.saldoUsd || 0) >= butuhUsd) {
      of.saldoUsd = Math.round((of.saldoUsd - butuhUsd) * 100) / 100;
    } else {
      var potongSaldoUsd = Math.max(0, of.saldoUsd || 0);
      var sisaRp = Math.round((butuhUsd - potongSaldoUsd) * KURS_USD);
      var by = g.KK_UANG && g.KK_UANG.bayarPilihan ? g.KK_UANG.bayarPilihan(S, sisaRp, 'Tim Cyber Hacker: Takedown & Hapus Jejak Digital Viral ($10,000)', S._metodeBayar || 'bank') : 'Dana tidak cukup.';
      if (by !== true) {
        /* Coba dompet tunai jika bank kurang */
        if (S.uang && (S.uang.dompet || 0) >= sisaRp) {
          S.uang.dompet -= sisaRp;
        } else {
          return 'Dana tidak cukup untuk membayar Hacker ' + usd(butuhUsd) + ' (' + rp(butuhRp) + '). Kumpulkan dana sebelum hari ke-' + (av.batasHari - (S.hari || 0)) + ' berakhir!';
        }
      }
      of.saldoUsd = 0;
    }
    var jdl = av.judul;
    of.ancamanViral = null;
    of.cibiranIndo = Math.max(0, (of.cibiranIndo || 0) - 5);
    return {
      ok: true,
      teks: '🕵️‍♂️💻 SUKSES! Tim Hacker bayaran ($10,000) berhasil meretas server mirror, menghapus seluruh link bocoran "' + jdl + '", dan membersihkan jejak digitalmu! Ancaman viral & pidana resmi DIBATALKAN.'
    };
  }

  /* P261 (Poin 2, 3, 4, 6, 9, 10): Produksi Video OnlyFans (Solo atau 1–7 Partner sekaligus!) */
  function buatKontenVideo(S, temaId, partnerSelInput, privasiId) {
    var of = siapkan(S);
    if (!of.aktif) return 'Aktifkan akun Kreator OnlyFans terlebih dahulu.';
    if (S.diri && S.diri.sakit) return 'Kamu sedang sakit! Obati dulu di Apotek K-24 sebelum syuting.';
    if (S.penjara && S.penjara.aktif) return 'Tidak bisa syuting saat sedang menjalani masa tahanan.';
    if (S.ojek && S.ojek.online) return 'Berhenti narik ojol dulu sebelum syuting di studio rumah.';
    if (S.travel && S.travel.aktif) return 'Selesaikan perjalanan Travel dulu sebelum syuting.';
    if (S.diri && S.diri.posisi !== 'kos') return 'Pulang dulu ke rumah/kos (studio 4K) sebelum merekam video.';
    if (of.live && of.live.aktif) return 'Akhiri sesi Live Streaming dulu sebelum merekam video baru.';
    if (!semuaPasanganSetuju(S)) {
      return '💬 Kamu punya pasangan — diskusikan & minta izin pasanganmu dulu di tab Pasangan sampai 100% setuju!';
    }
    var tema = cariTema(temaId);
    var priv = cariPrivasi(privasiId || of.privasi);
    of.privasi = priv.id;

    var allPartners = daftarPartnerTersedia(S);
    var rawIds = Array.isArray(partnerSelInput)
      ? partnerSelInput
      : String(partnerSelInput || '').split(',').map(function (x) { return x.trim(); }).filter(function (x) { return x && x !== 'solo'; });
    /* Maksimal 7 partner sekaligus! Cocokkan id langsung maupun rawId lintas pasangan/teman/pornstar */
    var chosen = [];
    var seenRaw = {};
    rawIds.forEach(function (pid) {
      if (chosen.length >= 7) return;
      var bare = String(pid).replace(/^(pasangan|teman|kel|ps):/, '');
      var found = allPartners.filter(function (x) { return x.id === pid || x.rawId === bare; })[0];
      if (found && !seenRaw[found.rawId || found.id]) {
        seenRaw[found.rawId || found.id] = 1;
        chosen.push(found);
      }
    });

    if (tema.perluPartner && !chosen.length) {
      return 'Konsep "' + tema.nama + '" membutuhkan minimal 1 partner (bisa pilih 1 sampai 7 orang sekaligus)!';
    }
    var stamCost = tema.stamina + Math.max(0, chosen.length - 1) * 3;
    if (S.diri && (S.diri.stamina || 0) < stamCost) {
      return 'Stamina kurang untuk syuting ini (butuh minimal ' + stamCost + '%). Makan atau istirahat dulu.';
    }

    /* Hitung total fee seluruh partner / pornstar yang diajak (bayar per artis!) */
    var totalFeeRp = chosen.reduce(function (acc, p) { return acc + (p.feeRp || 0); }, 0);
    if (totalFeeRp > 0) {
      var byr = bayarOf(S, totalFeeRp, 'Fee Collab OnlyFans (' + chosen.length + ' Partner)');
      if (byr !== true) return byr;
    }
    if (S.diri) S.diri.stamina = Math.max(0, (S.diri.stamina || 50) - stamCost);

    /* Naikkan kedekatan/perasaan pornstar yang diajak syuting bareng! */
    var adaTernama = false, adaPro = false, sumDayaTarik = 1.0;
    chosen.forEach(function (cp, idx) {
      if (cp.ternama) adaTernama = true;
      else if (cp.psObj && cp.psObj.tier === 'pro') adaPro = true;
      sumDayaTarik += (cp.dayaTarik - 0.75) * (idx === 0 ? 1 : 0.45);
      if (cp.psObj) {
        var rel = relasiPs(S, cp.psObj.id);
        rel.jmlCollab = (rel.jmlCollab || 0) + 1;
        rel.suka = Math.min(100, rel.suka + randInt(8, 15));
        rel.cinta = Math.min(100, rel.cinta + randInt(5, 11));
        if (rel.suka >= 50 && rel.status === 'kenalan') rel.status = 'suka';
        sinkronPornstarKeTeman(S, cp.psObj, rel, false);
      }
    });

    var subSkrg = of.subscribers || 0;
    var iklan = (of.iklanAktif && (S.hari || 0) <= of.iklanAktif.sampaiHari) ? of.iklanAktif : null;

    /* P261 (Poin 3 & 4): Realisme Akun Baru!
       - Akun baru (sub < 30) TANPA collab artis ternama: 1 video hanya 10–50 views & penghasilan belasan–puluhan dollar ($11–$45)!
       - Jika 0 sub & belum bayar iklan situs porn & tanpa pornstar: penonton sangat sepi (10–24 views, +0–1 sub).
       - KECUALI Collab sama Artis Ternama: langsung meledak puluhan ribu views & ratusan subscriber! */
    var views = 0, subBaru = 0, pemasukanUsd = 0, viralLuar = false;
    var skorP = nilaiPesonaPemain(S);
    var faktorPesona = skorP < 50 ? 0.42 : skorP < 58 ? 0.68 : skorP < 70 ? 0.95 : (1.0 + (skorP - 70) * 0.022);
    var viralIndo = Math.random() < (adaTernama ? 0.008 : 0.0035); /* 0,35% standar, sedikit naik jika bintang besar */

    if (adaTernama) {
      var peluangViralStar = Math.min(0.72, 0.42 * priv.multViral + chosen.length * 0.03);
      viralLuar = Math.random() < peluangViralStar;
      views = Math.round((9500 + randInt(4000, 18000) + subSkrg * 18) * sumDayaTarik * priv.multSub * faktorPesona);
      if (viralLuar) views = Math.round(views * (2.4 + Math.random() * 2.5));
      subBaru = Math.round((85 + randInt(40, 160)) * Math.min(2.6, sumDayaTarik * 0.55) * priv.multSub * Math.max(0.5, faktorPesona));
      if (viralLuar) subBaru += randInt(110, 290);
      pemasukanUsd = Math.round((subBaru * of.hargaSubUsd + views * 0.018) * 100) / 100;
    } else if (subSkrg < 35 && !adaPro) {
      /* Fase Akun Baru Merintis: 10–50 views, penghasilan belasan hingga puluhan dollar ($11–$46)! */
      if (!iklan && subSkrg === 0) {
        views = Math.max(6, Math.round(randInt(10, 25) * Math.min(1.4, faktorPesona)));
        subBaru = Math.random() < (0.35 * Math.min(1.3, faktorPesona)) ? 1 : 0;
        pemasukanUsd = Math.round((10.5 + Math.random() * 8.5 + subBaru * of.hargaSubUsd * 0.5) * 100) / 100; /* $10.50 - $24 */
      } else {
        views = Math.max(8, Math.min(60, Math.round((randInt(15, 36) + Math.min(14, Math.floor(subSkrg * 0.4)) + (iklan ? randInt(4, 12) : 0)) * faktorPesona)));
        subBaru = iklan ? Math.max(1, Math.round(randInt(2, Math.min(5, iklan.bonusSub[1])) * Math.min(1.3, faktorPesona))) : randInt(1, 2);
        var ppvTip = 11 + Math.random() * 16;
        pemasukanUsd = Math.min(48, Math.max(12, Math.round((subBaru * Math.min(12, of.hargaSubUsd) + ppvTip) * 100) / 100)); /* $12 - $48 */
      }
    } else {
      /* Akun berkembang / pakai Iklan besar / Pro Star */
      var pelViral = Math.min(0.50, Math.max(0.25, 0.32 * priv.multViral * (iklan ? 1.15 : 0.85)));
      viralLuar = subSkrg >= 60 && Math.random() < pelViral;
      var extraAdViews = iklan ? randInt(iklan.bonusViews[0], iklan.bonusViews[1]) : 0;
      views = Math.round((65 + subSkrg * randInt(6, 12) + extraAdViews) * tema.kualitas * Math.min(2.4, sumDayaTarik) * priv.multSub * faktorPesona);
      if (viralLuar) views = Math.round(views * (2.8 + Math.random() * 3.2) + randInt(3500, 14000));
      var extraAdSub = iklan ? randInt(iklan.bonusSub[0], iklan.bonusSub[1]) : randInt(2, 9);
      subBaru = Math.max(1, Math.round((extraAdSub + (viralLuar ? randInt(45, 130) : Math.floor(subSkrg * 0.06))) * priv.multSub * Math.max(0.5, faktorPesona)));
      pemasukanUsd = Math.round((subBaru * of.hargaSubUsd + views * 0.012) * 100) / 100;
    }

    var likes = Math.max(2, Math.round(views * (0.12 + Math.random() * 0.10)));
    var comments = Math.max(1, Math.round(likes * (0.10 + Math.random() * 0.08)));

    of.subscribers = (of.subscribers || 0) + subBaru;
    of.totalViews = (of.totalViews || 0) + views;
    if (viralLuar) of.viralGlobalCount = (of.viralGlobalCount || 0) + 1;
    of.saldoUsd = Math.round(((of.saldoUsd || 0) + pemasukanUsd) * 100) / 100;

    var labelPartner = !chosen.length
      ? 'Solo'
      : chosen.length === 1
        ? chosen[0].nama
        : (chosen[0].nama + ' +' + (chosen.length - 1) + ' lainnya (' + chosen.length + ' Partner)');

    var mDur = String(tema.dur || '20:00').match(/^(\d+):(\d+)$/);
    var durMenitOf = mDur ? (parseInt(mDur[1], 10) + parseInt(mDur[2], 10) / 60) : 25;
    var penVid = (g.KK_DIRI && g.KK_DIRI.hitungPenetrasiSesi)
      ? g.KK_DIRI.hitungPenetrasiSesi(durMenitOf, chosen.length ? Math.max(2, chosen.length + 1) : 2, true)
      : { totalDetik: Math.round(durMenitOf * 60), penetrasiDetik: Math.round(durMenitOf * 36), foreplayDetik: Math.round(durMenitOf * 15), jedaDetik: Math.round(durMenitOf * 9), jumlahJeda: 1, penetrasiHms: '00:15:00', penetrasiTeks: '0j 15m 0d' };
    if (chosen.length) {
      of.npcDetikHb = of.npcDetikHb || {};
      chosen.forEach(function (cp) {
        if (cp && cp.psObj) {
          of.npcDetikHb[cp.psObj.id] = (of.npcDetikHb[cp.psObj.id] || 0) + (penVid.penetrasiDetik || 0);
          sinkronPornstarKeTeman(S, cp.psObj, relasiPs(S, cp.psObj.id), false);
        }
      });
    }

    var vid = {
      id: 'vid_' + Date.now() + '_' + randInt(100, 999),
      judul: tema.nama.trim() + (!chosen.length ? ' (Solo)' : (' ft. ' + labelPartner)),
      temaId: tema.id,
      ikon: tema.ikon,
      warna: tema.warna,
      durasi: tema.dur,
      totalDetik: penVid.totalDetik,
      penetrasiDetik: penVid.penetrasiDetik,
      foreplayDetik: penVid.foreplayDetik,
      jedaDetik: penVid.jedaDetik,
      jumlahJeda: penVid.jumlahJeda,
      penetrasiHms: penVid.penetrasiHms,
      penetrasiTeks: penVid.penetrasiTeks,
      privasi: priv.id,
      privasiLabel: priv.nama,
      partnerNama: labelPartner,
      jmlPartner: chosen.length,
      hari: S.hari || 0,
      views: views,
      likes: likes,
      comments: comments,
      earnUsd: pemasukanUsd,
      komentarTop: [acak(KOMEN_VIDEO), acak(KOMEN_VIDEO)],
      viralLuar: viralLuar,
      viralIndo: viralIndo
    };
    of.video.unshift(vid);
    if (of.video.length > 50) of.video.length = 50;
    if (chosen.length && g.KK_DIRI && g.KK_DIRI.catatLivePenetrasiPemain) {
      g.KK_DIRI.catatLivePenetrasiPemain(S, penVid, vid);
    } else if (!chosen.length) {
      vid.penetrasiDetik = 0; vid.penetrasiHms = '00:00:00'; vid.penetrasiTeks = '0j 0m 0d (Solo)'; vid._hbSynced = true;
    }

    var infoViralId = viralIndo ? picuAncamanViralIndo(S, vid.judul, false) : '';
    var hintIklan = (!iklan && subSkrg === 0 && !adaTernama) ? ' 💡 Tip: Pasang Iklan di Situs Porn agar akun 0 sub-mu cepat dikenal!' : '';

    return {
      ok: true,
      video: vid,
      partners: chosen,
      privasi: priv,
      tema: tema,
      penetrasi: penVid,
      viralLuar: viralLuar,
      viralIndo: viralIndo,
      teks: '🎬 "' + vid.judul + '" selesai diproduksi! 👁️ ' + views.toLocaleString('id-ID') + ' views · ❤️ ' + likes.toLocaleString('id-ID') + ' · +' + subBaru + ' sub · +' + usd(pemasukanUsd) + ' (' + rp(pemasukanUsd * KURS_USD) + ').' +
        (chosen.length ? (' ⏱️ Penetrasi Aktif: ' + penVid.penetrasiTeks + ' (foreplay & jeda variasi tidak dihitung).') : ' (Solo non-penetrasi · +0 detik jam terbang).') +
        (viralLuar ? ' 🌍🔥 VIRAL INTERNASIONAL!' : '') + hintIklan + infoViralId
    };
  }

  /* P261 (Poin 11): Kontrak Kerja Production House (PH) Pornstar di Singapore */
  function kerjaPhSingapore(S, phId, privasiId) {
    var of = siapkan(S);
    var ph = cariPhSg(phId);
    var negPh = ph.negara || 'Luar Negeri';
    if (S.diri && S.diri.sakit) return 'Kamu sedang sakit! Obati dulu sebelum terbang syuting ke ' + negPh + '.';
    if (S.penjara && S.penjara.aktif) return 'Tidak bisa terbang ke luar negeri saat sedang menjalani masa tahanan.';
    if (S.ojek && S.ojek.online) return 'Berhenti narik ojol dulu sebelum terbang ke ' + negPh + '.';
    if (S.travel && S.travel.aktif) return 'Selesaikan perjalanan Travel dulu sebelum terbang ke ' + negPh + '.';
    var R = g.KK_REAL && g.KK_REAL.siapkan ? g.KK_REAL.siapkan(S) : null;
    if (!R || !R.paspor || !R.paspor.punya) {
      return '🛂 Wajib memiliki E-Paspor RI aktif untuk terbang & bekerja di Production House luar negeri! Klik tombol "Urus E-Paspor RI" terlebih dahulu.';
    }
    if (!semuaPasanganSetuju(S)) {
      return '💬 Diskusikan & minta izin pasanganmu dulu sampai 100% setuju sebelum mengambil kontrak PH ' + negPh + '!';
    }
    var skorPh = nilaiPesonaPemain(S);
    if (skorPh < 58) {
      return '💄 Audisi PH Ditolak! Persaingan menjadi bintang film dewasa sangat ketat dan kecantikan/penampilan wajah jadi nilai jual utama (Skor Pesonamu: ' + skorPh + '/100, minimal 58/100). Rawat wajah di Klinik Kecantikan / Salon dulu!';
    }
    var priv = cariPrivasi(privasiId || of.privasi || 'full_face');
    if (S.diri && (S.diri.stamina || 0) < ph.stamina) {
      return 'Stamina kurang untuk terbang & syuting di PH ' + negPh + ' (butuh minimal ' + ph.stamina + '%).';
    }
    if (S.diri) S.diri.stamina = Math.max(0, (S.diri.stamina || 60) - ph.stamina);

    var gPem = (S.profil && S.profil.gender) || 'cowok';
    var poolLawan = DAFTAR_PORNSTAR.filter(function (p) { return p.gender !== gPem && (ph.jmlLawan >= 3 ? p.tier !== 'rising' : true); });
    var negL = String(negPh || '').toLowerCase();
    var poolNeg = poolLawan.filter(function (p) { return String(p.negara || '').toLowerCase().indexOf(negL.slice(0, 5)) >= 0; });
    var cast = [];
    var copyPool = poolNeg.concat(poolLawan.filter(function (p) { return poolNeg.indexOf(p) < 0; }));
    for (var i = 0; i < ph.jmlLawan && copyPool.length; i++) {
      var pickIdx = i < poolNeg.length ? 0 : Math.floor(Math.random() * copyPool.length);
      var ps = copyPool.splice(pickIdx, 1)[0];
      var rel = relasiPs(S, ps.id);
      rel.jmlCollab = (rel.jmlCollab || 0) + 1;
      rel.suka = Math.min(100, rel.suka + 10);
      rel.cinta = Math.min(100, rel.cinta + 7);
      sinkronPornstarKeTeman(S, ps, rel, false);
      cast.push({
        id: ps.id,
        temanId: ps.id,
        nama: ps.nama,
        gender: ps.gender,
        tampilan: ps.tampilan,
        usia: ps.usia,
        hbSkill: 100
      });
    }

    var bayaranUsd = Math.round(ph.bayaranUsd * (priv.id === 'full_face' ? 1.25 : 1.0));
    var bayaranRp = Math.round(bayaranUsd * KURS_USD);
    if (g.KK_UANG && g.KK_UANG.tambahBank) {
      g.KK_UANG.tambahBank(S, bayaranRp, 'Honor Kontrak PH ' + negPh + ': ' + ph.nama + ' (' + usd(bayaranUsd) + ')');
    } else if (S.bank) {
      S.bank.saldo = (S.bank.saldo || 0) + bayaranRp;
    }
    of.totalPendapatanRp = (of.totalPendapatanRp || 0) + bayaranRp;

    var bonusSub = of.aktif ? randInt(ph.subBonus[0], ph.subBonus[1]) : 0;
    if (of.aktif) of.subscribers = (of.subscribers || 0) + bonusSub;

    /* Produksi PH legal diakui secara normal di dunia & menaikkan citra profesional */
    var bocorIndo = Math.random() < (ph.risikoViralId * (priv.id === 'full_face' ? 1.35 : 0.85));
    var pesanBocor = '';
    if (bocorIndo) {
      pesanBocor = picuAncamanViralIndo(S, ph.nama + ' ft. ' + (cast[0] ? cast[0].nama : 'Star'), true);
    } else {
      of.cibiranIndo = 0;
      S.citraPornstar = Math.min(100, (S.citraPornstar || 0) + 2);
      pesanBocor = ' 🌟 Rilis studio legal menaikkan popularitas & citra profesional!';
    }

    var penSg = (g.KK_DIRI && g.KK_DIRI.hitungPenetrasiSesi)
      ? g.KK_DIRI.hitungPenetrasiSesi(360, Math.max(3, (ph.jmlLawan || 1) + 2), true)
      : { totalDetik: 21600, penetrasiDetik: 12420, foreplayDetik: 5400, jedaDetik: 3780, jumlahJeda: 3, penetrasiHms: '03:27:00', penetrasiTeks: '3j 27m 0d' };
    of.npcDetikHb = of.npcDetikHb || {};
    cast.forEach(function (c) {
      if (c && c.id) {
        of.npcDetikHb[c.id] = (of.npcDetikHb[c.id] || 0) + (penSg.penetrasiDetik || 0);
        var psC = cariPornstar(c.id);
        if (psC) sinkronPornstarKeTeman(S, psC, relasiPs(S, psC.id), false);
      }
    });
    var rwSgObj = {
      hari: S.hari || 0,
      phNama: ph.nama,
      castNama: cast.map(function (c) { return c.nama; }).join(', '),
      bayaranUsd: bayaranUsd,
      totalDetik: penSg.totalDetik,
      penetrasiDetik: penSg.penetrasiDetik,
      foreplayDetik: penSg.foreplayDetik,
      jedaDetik: penSg.jedaDetik,
      jumlahJeda: penSg.jumlahJeda,
      penetrasiHms: penSg.penetrasiHms,
      penetrasiTeks: penSg.penetrasiTeks,
      bocorIndo: bocorIndo
    };
    of.riwayatPhSg.unshift(rwSgObj);
    if (of.riwayatPhSg.length > 20) of.riwayatPhSg.length = 20;
    if (g.KK_DIRI && g.KK_DIRI.catatLivePenetrasiPemain) {
      g.KK_DIRI.catatLivePenetrasiPemain(S, penSg, rwSgObj);
    }

    return {
      ok: true,
      ph: ph,
      cast: cast,
      privasi: priv,
      bayaranUsd: bayaranUsd,
      bayaranRp: bayaranRp,
      bocorIndo: bocorIndo,
      rwRef: rwSgObj,
      penetrasi: penSg,
      teks: '🇸🇬🎬 Syuting kontrak "' + ph.nama + '" bersama ' + cast.length + ' pornstar (' + cast.slice(0, 3).map(function (c) { return c.nama; }).join(', ') + (cast.length > 3 ? ' dkk' : '') + ') selesai! Honor ' + usd(bayaranUsd) + ' (' + rp(bayaranRp) + ') cair ke Bank · ⏱️ Penetrasi Aktif: ' + penSg.penetrasiTeks + (bonusSub > 0 ? (' + ' + bonusSub + ' sub OnlyFans!') : '!') + pesanBocor
    };
  }

  /* ---------- LIVE VIDEO STREAMING & LIVE CHAT PENONTON ---------- */
  function mulaiLive(S) {
    var of = siapkan(S);
    if (!of.aktif) return 'Aktifkan akun OnlyFans terlebih dahulu.';
    if (S.diri && S.diri.sakit) return 'Kamu sedang sakit! Istirahat & berobat dulu sebelum Live Video.';
    if (S.penjara && S.penjara.aktif) return 'Tidak bisa Live Video saat sedang menjalani tahanan.';
    if (S.ojek && S.ojek.online) return 'Berhenti narik ojol dulu sebelum Live Video.';
    if (S.travel && S.travel.aktif) return 'Selesaikan Travel dulu sebelum Live Video.';
    if (S.diri && S.diri.posisi !== 'kos') return 'Pulang dulu ke rumah/kos sebelum mulai Live Video Studio.';
    if (!semuaPasanganSetuju(S)) return 'Dapatkan izin pasanganmu dulu sampai 100% setuju sebelum Live Video.';
    if (of.live && of.live.aktif) return 'Kamu sedang Live Video sekarang!';
    var iklan = (of.iklanAktif && (S.hari || 0) <= of.iklanAktif.sampaiHari) ? of.iklanAktif : null;
    var awalView = Math.max(2, Math.round((of.subscribers || 0) * 0.35 + (iklan ? randInt(8, 22) : randInt(2, 7))));
    of.live = {
      aktif: true,
      viewers: awalView,
      peakViewers: awalView,
      likes: Math.max(3, Math.round(awalView * 1.8)),
      tipUsd: 0,
      subBaru: 0,
      ronde: 0,
      chat: [
        { user: 'system', msg: '🔴 LIVE Studio 4K dimulai! (' + awalView + ' penonton bergabung)', tip: 0 },
        acak(CHAT_PENONTON)
      ]
    };
    return { ok: true, teks: '🔴 LIVE Video dimulai! ' + awalView + ' penonton masuk ke ruang live.' };
  }

  function interaksiLive(S, aksi) {
    var of = siapkan(S), lv = of.live;
    if (!lv || !lv.aktif) return 'Tidak sedang Live Video.';
    var priv = cariPrivasi(of.privasi);
    var iklan = (of.iklanAktif && (S.hari || 0) <= of.iklanAktif.sampaiHari) ? of.iklanAktif : null;
    lv.ronde = (lv.ronde || 0) + 1;
    var kecil = (of.subscribers || 0) < 30 && !iklan;
    var multAksi = aksi === 'pose' ? 1.35 : aksi === 'vip' ? 1.55 : 1.1;
    var deltaV = kecil ? randInt(1, 6) : Math.round(randInt(5, 24) * multAksi * priv.multSub);
    lv.viewers = Math.max(3, lv.viewers + deltaV);
    lv.peakViewers = Math.max(lv.peakViewers || 0, lv.viewers);
    lv.likes += Math.round(lv.viewers * 0.9);
    var subAdd = kecil ? (Math.random() < 0.45 ? 1 : 0) : Math.max(1, Math.round((deltaV / 10) * priv.multSub));
    lv.subBaru += subAdd;
    of.subscribers = (of.subscribers || 0) + subAdd;

    var pesanBaru = [], tipRonde = 0;
    var nMsg = 2;
    for (var i = 0; i < nMsg; i++) {
      var c = Object.assign({}, acak(CHAT_PENONTON));
      if (kecil && c.tip > 15) c.tip = 5;
      if (aksi === 'vip' && c.tip === 0 && Math.random() < 0.55) c.tip = kecil ? 5 : [10, 15, 25][randInt(0, 2)];
      if (c.tip > 0) tipRonde += c.tip;
      pesanBaru.push(c);
    }
    var hostMsg = aksi === 'pose' ? '✨ Pose spesial di depan kamera 4K & ring light!' : aksi === 'vip' ? '💎 Mengabulkan request VIP penonton!' : '👋 Menyapa hangat penonton di live chat!';
    lv.chat.push({ user: '@' + (of.username || 'host'), msg: hostMsg, tip: 0, isHost: true });
    pesanBaru.forEach(function (m) { lv.chat.push(m); });
    if (lv.chat.length > 24) lv.chat = lv.chat.slice(lv.chat.length - 24);

    var grossSub = Math.round(subAdd * of.hargaSubUsd * 100) / 100;
    lv.tipUsd = Math.round(((lv.tipUsd || 0) + tipRonde) * 100) / 100;
    of.saldoUsd = Math.round(((of.saldoUsd || 0) + tipRonde + grossSub) * 100) / 100;
    if (S.diri) S.diri.stamina = Math.max(0, (S.diri.stamina || 50) - 4);
    return { ok: true, teks: '🔴 Live (' + lv.viewers + ' penonton)! +' + subAdd + ' sub' + (tipRonde > 0 ? (' + Tip ' + usd(tipRonde)) : '') + '.' };
  }

  function akhiriLive(S) {
    var of = siapkan(S), lv = of.live;
    if (!lv || !lv.aktif) return 'Tidak sedang Live Video.';
    var ringkas = { peak: lv.peakViewers || lv.viewers, likes: lv.likes, tipUsd: lv.tipUsd || 0, subBaru: lv.subBaru || 0 };
    of.video.unshift({
      id: 'live_' + Date.now(),
      judul: '🔴 Replay Live Stream (' + ringkas.peak + ' Viewers)',
      temaId: 'glamour',
      ikon: '🔴',
      warna: ['#991b1b', '#ec4899'],
      durasi: (Math.max(10, (lv.ronde || 1) * 12)) + ':00',
      privasi: of.privasi,
      privasiLabel: cariPrivasi(of.privasi).nama,
      partnerNama: 'Live Solo',
      jmlPartner: 0,
      hari: S.hari || 0,
      views: Math.max(10, ringkas.peak * 2),
      likes: ringkas.likes,
      comments: lv.chat.length * 2,
      earnUsd: ringkas.tipUsd,
      komentarTop: lv.chat.filter(function (c) { return !c.isHost && c.user !== 'system'; }).slice(-2).map(function (c) { return c.user + ': ' + c.msg; }),
      viralLuar: ringkas.peak >= 220,
      viralIndo: false
    });
    if (of.video.length > 50) of.video.length = 50;
    of.live = null;
    return { ok: true, teks: '🏁 Live selesai! Puncak ' + ringkas.peak + ' penonton · +' + ringkas.subBaru + ' sub · Total Tip ' + usd(ringkas.tipUsd) + ' masuk Saldo OnlyFans.' };
  }

  /* P261 (Poin 8): Potongan penghasilan OnlyFans adalah TEPAT 35% setiap narik saldo! */
  function tarikSaldo(S) {
    var of = siapkan(S);
    if ((of.saldoUsd || 0) < 1) return 'Saldo kreator minimal $1.00 untuk ditarik.';
    var kotorUsd = Math.round(of.saldoUsd * 100) / 100;
    var potonganUsd = Math.round(kotorUsd * POTONGAN_TARIK * 100) / 100;
    var bersihUsd = Math.round((kotorUsd - potonganUsd) * 100) / 100;
    var idrBersih = Math.round(bersihUsd * KURS_USD);
    of.saldoUsd = 0;
    of.totalPendapatanRp = (of.totalPendapatanRp || 0) + idrBersih;
    if (g.KK_UANG && g.KK_UANG.tambahBank) g.KK_UANG.tambahBank(S, idrBersih, 'Pencairan OnlyFans ' + usd(bersihUsd) + ' (Kotor ' + usd(kotorUsd) + ' − Potongan 35%)');
    else if (S.bank) S.bank.saldo = (S.bank.saldo || 0) + idrBersih;
    return {
      ok: true,
      kotorUsd: kotorUsd,
      potonganUsd: potonganUsd,
      bersihUsd: bersihUsd,
      idrBersih: idrBersih,
      teks: '💸 Saldo ditarik! Kotor ' + usd(kotorUsd) + ' − Potongan Platform 35% (' + usd(potonganUsd) + ') = Bersih ' + usd(bersihUsd) + ' (' + rp(idrBersih) + ') masuk Rekening Bank!'
    };
  }

  /* HB & produksi konten legal diakui normal di seluruh dunia (tidak menimbulkan aib/penjara) */
  function cekAncamanViralHarian(S) {
    if (!S || !S.onlyfans) return null;
    var of = S.onlyfans;
    if (of.ancamanViral) of.ancamanViral = null;
    of.cibiranIndo = 0;
    return null;
  }

  function cekLanggananHarian(S) {
    if (!S || !S.onlyfans) return null;
    var of = siapkan(S);
    if (of.hariBayarSubTerakhir === S.hari) return null;
    of.hariBayarSubTerakhir = S.hari || 0;

    var msgViral = cekAncamanViralHarian(S);
    var msgSub = null;

    if (of.aktif) {
      /* Efek harian iklan situs porn yang sedang berjalan */
      if (of.iklanAktif && (S.hari || 0) <= of.iklanAktif.sampaiHari) {
        var addAds = Math.max(1, Math.round(of.iklanAktif.bonusSub[0] * 0.4));
        of.subscribers = (of.subscribers || 0) + addAds;
      } else if (of.iklanAktif && (S.hari || 0) > of.iklanAktif.sampaiHari) {
        of.iklanAktif = null;
      }
      if ((of.subscribers || 0) > 0) {
        var churn = Math.floor(of.subscribers * 0.015);
        if (of.video.length && ((S.hari || 0) - of.video[0].hari) > 7) {
          of.subscribers = Math.max(0, of.subscribers - Math.max(1, churn));
        }
        var earnUsd = Math.round(((of.subscribers || 0) * (of.hargaSubUsd || 10) / 30) * 100) / 100;
        if (earnUsd >= 0.05) {
          of.saldoUsd = Math.round(((of.saldoUsd || 0) + earnUsd) * 100) / 100;
          if (earnUsd >= 5) msgSub = '💙 Perpanjangan subscriber OnlyFans: +' + usd(earnUsd) + ' dari ' + of.subscribers.toLocaleString('id-ID') + ' sub aktif.';
        }
      }
    }
    return msgViral || msgSub;
  }

  function gantiHari(S) {
    var m = cekLanggananHarian(S);
    return m ? [m] : [];
  }

  /* ==========================================================================
     P289 (Poin 9 & 10): PORNHUB SIDE-INCOME (Maks $399.78/video, TIDAK PERNAH VIRAL!)
     - Rekam saat HB biasa (Stand/Tripod sendiri, Kameramen, Istri sbg Kameramen, atau Suami merekam Istri + Partner Pria dgn izin)
     - Disimpan di Arsip dulu, bisa di-upload ke Pornhub kapan saja!
     ========================================================================== */
  var PH_MAKS_USD = 399.78;
  var PH_MODE_KAMERA = {
    stand: { id: 'stand', nama: '📷 Tripod / Stand Sendiri', ket: 'Rekam mandiri tanpa bantuan orang lain' },
    kameramen: { id: 'kameramen', nama: '🎥 Dibantu Kameramen', ket: 'Angle stabil dibantu teman/kru kameramen' },
    istri_cam: { id: 'istri_cam', nama: '🎥 Pasangan / Istri jadi Kameramen', ket: 'Pasangan membantu merekam sudut terbaik' },
    suami_rekam_istri: { id: 'suami_rekam_istri', nama: '🎥 Suami Merekam Istri + Partner Pria', ket: 'Konten khusus istri dgn partner pria (wajib sepakat semua pihak)' }
  };

  function siapkanPh(S) {
    if (!S) return null;
    if (!S.pornhub) {
      S.pornhub = { arsip: [], upload: [], saldoUsd: 0, totalUsd: 0, totalViews: 0 };
    }
    S.pornhub.arsip = S.pornhub.arsip || [];
    S.pornhub.upload = S.pornhub.upload || [];
    return S.pornhub;
  }

  function simpanRekamanPh(S, opts) {
    var ph = siapkanPh(S); if (!ph) return null;
    var o = opts || {};
    var mKam = PH_MODE_KAMERA[o.modeKamera] || PH_MODE_KAMERA.stand;
    var idV = 'ph_' + (S.hari || 0) + '_' + Math.floor(Math.random() * 99999);
    var durM = o.durasiMenit || 90;
    var penPh = (g.KK_DIRI && g.KK_DIRI.hitungPenetrasiSesi)
      ? g.KK_DIRI.hitungPenetrasiSesi(durM, o.jmlVariasi || 3, o.adaForeplay !== false)
      : { totalDetik: durM * 60, penetrasiDetik: Math.round(durM * 34), foreplayDetik: Math.round(durM * 16), jedaDetik: Math.round(durM * 10), jumlahJeda: 2, penetrasiHms: '00:50:00', penetrasiTeks: '0j 50m 0d' };
    var rec = {
      id: idV,
      judul: o.judul || ('Rekaman ' + (o.partnerNama || 'Berdua') + ' (' + mKam.nama.replace(/^[^\s]+\s/, '') + ')'),
      partnerNama: o.partnerNama || 'Pasangan',
      modeKamera: mKam.id,
      modeNama: mKam.nama,
      kameramenNama: o.kameramenNama || '',
      lokasi: o.lokasi || 'Kamar',
      hariRekam: S.hari || 0,
      totalDetik: penPh.totalDetik,
      penetrasiDetik: penPh.penetrasiDetik,
      foreplayDetik: penPh.foreplayDetik,
      jedaDetik: penPh.jedaDetik,
      jumlahJeda: penPh.jumlahJeda,
      penetrasiHms: penPh.penetrasiHms,
      penetrasiTeks: penPh.penetrasiTeks,
      views: 0,
      usdDiraih: 0,
      maksUsd: Math.round((85 + Math.random() * (PH_MAKS_USD - 85)) * 100) / 100 /* Selalu <= $399.78! */
    };
    ph.arsip.unshift(rec);
    if (ph.arsip.length > 40) ph.arsip.length = 40;
    if (g.KK_DIRI && g.KK_DIRI.catatLivePenetrasiPemain) {
      g.KK_DIRI.catatLivePenetrasiPemain(S, penPh, rec);
    }
    return rec;
  }

  function uploadVideoPh(S, arsipId) {
    var ph = siapkanPh(S); if (!ph) return 'Data tidak siap.';
    var idx = -1;
    for (var i = 0; i < ph.arsip.length; i++) { if (ph.arsip[i].id === arsipId) { idx = i; break; } }
    if (idx < 0) return 'Rekaman tidak ditemukan di arsip.';
    var v = ph.arsip.splice(idx, 1)[0];
    v.hariUpload = S.hari || 0;
    /* Tidak pernah viral! Pendapatan awal kecil realistis ($3 - $18), total maksimal $399.78 */
    var awalUsd = Math.min(v.maksUsd, Math.round((3.2 + Math.random() * 14.5) * 100) / 100);
    var awalViews = Math.round(awalUsd * 1200);
    v.usdDiraih = awalUsd;
    v.views = awalViews;
    ph.upload.unshift(v);
    ph.saldoUsd = Math.round(((ph.saldoUsd || 0) + awalUsd) * 100) / 100;
    ph.totalUsd = Math.round(((ph.totalUsd || 0) + awalUsd) * 100) / 100;
    ph.totalViews = (ph.totalViews || 0) + awalViews;
    return { ok: true, teks: '🟠 Video "' + v.judul + '" berhasil di-upload ke Pornhub! (Aman, tidak viral · Pendapatan awal $' + awalUsd.toFixed(2) + ', batas maks $' + v.maksUsd.toFixed(2) + ').' };
  }

  function gantiHariPh(S) {
    var ph = S && S.pornhub;
    if (!ph || !ph.upload || !ph.upload.length) return [];
    var totTambah = 0;
    ph.upload.forEach(function (v) {
      var batasV = Math.min(PH_MAKS_USD, v.maksUsd || PH_MAKS_USD);
      if ((v.usdDiraih || 0) >= batasV) return;
      var sisa = batasV - (v.usdDiraih || 0);
      var harian = Math.min(sisa, Math.round((0.85 + Math.random() * 6.4) * 100) / 100);
      if (harian > 0) {
        v.usdDiraih = Math.min(batasV, Math.round(((v.usdDiraih || 0) + harian) * 100) / 100);
        var vAdd = Math.round(harian * 1150);
        v.views = (v.views || 0) + vAdd;
        ph.totalViews = (ph.totalViews || 0) + vAdd;
        totTambah = Math.round((totTambah + harian) * 100) / 100;
      }
    });
    if (totTambah > 0) {
      ph.saldoUsd = Math.round(((ph.saldoUsd || 0) + totTambah) * 100) / 100;
      ph.totalUsd = Math.round(((ph.totalUsd || 0) + totTambah) * 100) / 100;
    }
    return [];
  }

  function tarikSaldoPh(S) {
    var ph = siapkanPh(S); if (!ph) return 'Data tidak siap.';
    var usd = Math.round((ph.saldoUsd || 0) * 100) / 100;
    if (usd < 1) return 'Saldo Pornhub belum cukup untuk ditarik (minimal $1.00).';
    if (!S.bank) return 'Rekening bank belum siap.';
    var rpCair = Math.round(usd * KURS_USD);
    if (g.KK_UANG && g.KK_UANG.tambahBank) {
      g.KK_UANG.tambahBank(S, rpCair, 'Pencairan Pornhub $' + usd.toFixed(2), { rp: true });
    } else {
      S.bank.saldo = (S.bank.saldo || 0) + rpCair;
    }
    ph.saldoUsd = 0;
    return { ok: true, teks: '💸 Saldo Pornhub $' + usd.toFixed(2) + ' cair ke rekening bank: +Rp' + rpCair.toLocaleString('id-ID') + '!' };
  }

  g.KK_PH = {
    MAKS_USD: PH_MAKS_USD,
    MODE_KAMERA: PH_MODE_KAMERA,
    siapkan: siapkanPh,
    simpanRekaman: simpanRekamanPh,
    uploadVideo: uploadVideoPh,
    gantiHari: gantiHariPh,
    tarikSaldo: tarikSaldoPh
  };

  g.KK_ONLYFANS = {
    KURS_USD: KURS_USD,
    POTONGAN_TARIK: POTONGAN_TARIK,
    BIAYA_HACKER_USD: BIAYA_HACKER_USD,
    PRIVASI: PRIVASI,
    TEMA_VIDEO: TEMA_VIDEO,
    PAKET_IKLAN: PAKET_IKLAN,
    PH_SINGAPORE: PH_SINGAPORE,
    DAFTAR_PORNSTAR: DAFTAR_PORNSTAR,
    PARTNER_FREELANCE: DAFTAR_PORNSTAR.slice(0, 8),
    siapkan: siapkan,
    relasiPs: relasiPs,
    feeEfektifPornstar: feeEfektifPornstar,
    pasanganPemain: pasanganPemain,
    statusIzin: statusIzin,
    semuaPasanganSetuju: semuaPasanganSetuju,
    daftarAkun: daftarAkun,
    hapusVideo: hapusVideo,
    tutupAkun: tutupAkun,
    pasangIklan: pasangIklan,
    aturHargaSub: aturHargaSub,
    aturPrivasi: aturPrivasi,
    bicarakanIzinPasangan: bicarakanIzinPasangan,
    ajakPasanganPartner: ajakPasanganPartner,
    interaksiPornstar: interaksiPornstar,
    daftarPartnerTersedia: daftarPartnerTersedia,
    buatKontenVideo: buatKontenVideo,
    kerjaPhSingapore: kerjaPhSingapore,
    bayarHacker: bayarHacker,
    mulaiLive: mulaiLive,
    interaksiLive: interaksiLive,
    akhiriLive: akhiriLive,
    tarikSaldo: tarikSaldo,
    cekLanggananHarian: cekLanggananHarian,
    cekAncamanViralHarian: cekAncamanViralHarian,
    gantiHari: gantiHari,
    cariPrivasi: cariPrivasi,
    cariTema: cariTema,
    cariPornstar: cariPornstar,
    sinkronPornstarKeTeman: sinkronPornstarKeTeman,
    jamTerbangNpc: jamTerbangNpc,
    cariPaketIklan: cariPaketIklan,
    cariPhSg: cariPhSg
  };
})(window);
