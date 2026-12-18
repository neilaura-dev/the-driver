/* kendaraan_jp_kr.js — P692 (Tahap 1/10): Katalog Kendaraan Per Negara — JEPANG & KOREA SELATAN
   Mobil + motor + kendaraan listrik (EV) rilis 2019 s.d. 2026, ditambahkan ke N.mobil / N.motor.
   Model yang sudah dijual di game sejak Januari 2020 muncul langsung; sisanya muncul sesuai tanggal rilis aslinya.
   Harga ditulis dalam mata uang lokal (JPY: 万円 / KRW: 만원) lalu dikonversi ke baseline OTR game supaya setelah
   faktor harga lokal (pasar_kendaraan.js) harga di negara asalnya mendekati harga asli.
   Sprite gambar menyusul (tahap sprite) — sementara memakai ilustrasi bentuk bawaan. */
(function (g) {
  'use strict';
  var N = g.KK_NYATA;
  if (!N) return;
  N.mobil = N.mobil || [];
  N.motor = N.motor || [];

  var KURS = { jp: 105, kr: 11.5 };       /* Rp per 1 JPY / 1 KRW */
  var FAKTOR = { jp: 0.84, kr: 0.85 };           /* sama dengan faktorHargaLokal() utk negara asal */

  /* kunci pasar → daftar wilayah/negara yang menjual model tersebut */
  var PASAR = {
    jp:  ['jp'],
    jpa: ['jp', 'kr', 'asean', 'tw', 'me'],
    jpe: ['jp', 'eu', 'gb', 'kr', 'us'],
    jpg: ['jp', 'kr', 'asean', 'eu', 'gb', 'us', 'me', 'cn', 'tw', 'ca', 'sa'],
    jpm: ['jp', 'kr', 'asean', 'eu', 'gb', 'us', 'tw', 'me'],
    kr:  ['kr'],
    kra: ['kr', 'asean', 'me'],
    krg: ['kr', 'eu', 'gb', 'us', 'me', 'asean', 'jp', 'ca', 'cn'],
    kru: ['kr', 'us', 'eu', 'gb', 'me']
  };

  function harga(neg, man, step) {
    var idr = man * 10000 * KURS[neg] / FAKTOR[neg];
    return Math.round(idr / step) * step;
  }

  var ada = {};
  N.mobil.forEach(function (x) { ada[x.id] = 1; });
  N.motor.forEach(function (x) { ada[x.id] = 1; });

  /* [id, tahun, bulan, kelas, bentuk, pasar, nama, harga(man), km/l (EV: km/kWh), bbm, tangki(L / kWh), kursi, muat, kelebihan, akhir?] */
  function tambahMobil(neg, baris) {
    baris.forEach(function (r) {
      if (ada[r[0]]) return;
      ada[r[0]] = 1;
      var o = {
        id: r[0], tahun: r[1], bulanRilis: r[2], kelas: r[3], bentuk: r[4], asal: neg, pasar: PASAR[r[5]],
        nama: r[6] + (neg === 'jp' ? ' (Jepang)' : ' (Korea)'), harga: harga(neg, r[7], 500000),
        kml: r[8], bbm: r[9], tangki: r[10], kursi: r[11], muat: r[12], kelebihan: r[13]
      };
      if (r[14]) o.akhir = r[14];
      N.mobil.push(o);
    });
  }
  /* [id, tahun, bulan, kelas, pasar, nama, harga(man), km/l, bbm, tangki, muat, kelebihan, akhir?]  EV: kml=0, tangki=jarakPenuh, extra kwh pada r[12] */
  function tambahMotor(neg, baris) {
    baris.forEach(function (r) {
      if (ada[r[0]]) return;
      ada[r[0]] = 1;
      var ev = r[8] === 'listrik';
      var o = {
        id: r[0], tahun: r[1], bulanRilis: r[2], asal: neg, pasar: PASAR[r[4]],
        nama: r[5] + (neg === 'jp' ? ' (Jepang)' : ' (Korea)'), harga: harga(neg, r[6], 50000),
        kml: ev ? 0 : r[7], bbm: r[8], muat: r[10], kelebihan: r[11]
      };
      if (r[3]) o.kelas = r[3];
      if (ev) { o.jarakPenuh = r[9]; o.kwh = r[13]; } else { o.tangki = r[9]; }
      if (!ev && r[12]) o.akhir = r[12];
      N.motor.push(o);
    });
  }

  /* ================== MOBIL JEPANG ================== */
  tambahMobil('jp', [
    /* — Kei car & city car — */
    ['jp_hustler', 2020, 1, 'keluarga', 'hatch', 'jp', 'Suzuki Hustler Hybrid X', 148, 24, 'pertalite', 27, 4, 55, 'Kei crossover atap tinggi, mild-hybrid, pajak murah (3 pnp)'],
    ['jp_spacia', 2019, 1, 'keluarga', 'mpv', 'jp', 'Suzuki Spacia Hybrid XS', 162, 22, 'pertalite', 27, 4, 70, 'Kei super-height wagon, pintu geser & kabin lega (3 pnp)'],
    ['jp_alto', 2021, 12, 'keluarga', 'hatch', 'jp', 'Suzuki Alto Hybrid S', 100, 27, 'pertalite', 27, 4, 40, 'Kei car paling hemat & murah, ringan di kota (3 pnp)'],
    ['jp_wagonrsmile', 2021, 9, 'keluarga', 'mpv', 'jp', 'Suzuki Wagon R Smile Hybrid', 138, 23, 'pertalite', 27, 4, 60, 'Kei wagon pintu geser bergaya retro (3 pnp)'],
    ['jp_xbee', 2019, 1, 'keluarga', 'suv', 'jp', 'Suzuki XBEE Hybrid MZ', 214, 22, 'pertalite', 32, 5, 65, 'Crossover mungil gaul, mild-hybrid (4 pnp)'],
    ['jp_solio', 2020, 12, 'keluarga', 'mpv', 'jp', 'Suzuki Solio Hybrid MZ', 200, 22, 'pertalite', 32, 5, 70, 'Compact wagon pintu geser, kabin lega (4 pnp)'],
    ['jp_swiftsport', 2019, 1, 'mewah', 'hatch', 'jpg', 'Suzuki Swift Sport (ZC33S)', 183, 14, 'pertamax', 37, 5, 55, 'Hot hatch 1.4 Turbo lincah & murah (4 pnp)'],
    ['jp_swift24', 2023, 12, 'keluarga', 'hatch', 'jpg', 'Suzuki Swift Hybrid MZ Gen-4', 197, 23, 'pertamax', 37, 5, 55, 'Hatchback hybrid generasi baru, irit & lincah (4 pnp)'],
    ['jp_jimnysierra', 2019, 1, 'mewah', 'suv', 'jpg', 'Suzuki Jimny Sierra JC', 179, 13, 'pertamax', 40, 4, 40, 'SUV 4×4 mini ikonik, ladder frame tangguh (3 pnp)'],
    ['jp_jimnykei', 2019, 1, 'mewah', 'suv', 'jp', 'Suzuki Jimny XC Kei', 148, 14, 'pertamax', 40, 4, 35, 'Jimny kei 660 cc, 4×4 kecil penakluk gunung (3 pnp)'],
    ['jp_fronx', 2023, 11, 'keluarga', 'suv', 'jpg', 'Suzuki Fronx Hybrid', 254, 20, 'pertamax', 37, 5, 60, 'Crossover coupe kompak mild-hybrid (4 pnp)'],
    ['jp_every', 2019, 1, 'keluarga', 'van', 'jp', 'Suzuki Every Wagon PZ Turbo', 160, 14, 'pertalite', 37, 4, 120, 'Minivan kei bagasi raksasa, favorit usaha kecil (3 pnp)'],
    ['jp_carrytruck', 2019, 1, 'pikap', 'pikap', 'jp', 'Suzuki Carry Truck KC', 100, 15, 'pertalite', 37, 2, 350, 'Truk kei 350 kg, gesit di gang sawah & kota'],
    ['jp_tanto', 2019, 7, 'keluarga', 'mpv', 'jp', 'Daihatsu Tanto Custom RS', 160, 21, 'pertalite', 30, 4, 70, 'Kei super-height pintu "Miracle Open Door" (3 pnp)'],
    ['jp_taft', 2020, 6, 'keluarga', 'suv', 'jp', 'Daihatsu Taft G Turbo', 135, 18, 'pertalite', 30, 4, 70, 'Kei SUV atap kaca "Sky Fun" gagah (3 pnp)'],
    ['jp_copen', 2019, 10, 'mewah', 'sport', 'jp', 'Daihatsu Copen GR Sport', 255, 17, 'pertamax', 30, 2, 12, 'Roadster kei atap lipat otomatis, tuning GR (1 pnp)'],
    ['jp_hijet', 2019, 1, 'pikap', 'pikap', 'jp', 'Daihatsu Hijet Truck Jumbo', 105, 16, 'pertalite', 36, 2, 350, 'Truk kei legendaris petani & pedagang Jepang'],
    ['jp_hijetcargo', 2021, 12, 'keluarga', 'van', 'jp', 'Daihatsu Hijet Cargo Deckvan', 132, 15, 'pertalite', 36, 2, 280, 'Van kei kargo muat 350 kg, andalan kurir'],
    ['jp_roomy', 2019, 1, 'keluarga', 'mpv', 'jp', 'Toyota Roomy Custom G', 189, 18, 'pertalite', 36, 5, 85, 'Compact tall wagon pintu geser dua sisi (4 pnp)'],
    ['jp_dayz', 2019, 3, 'keluarga', 'hatch', 'jp', 'Nissan Dayz Highway Star', 143, 20, 'pertalite', 27, 4, 55, 'Kei hatch dengan ProPILOT semi-otonom (3 pnp)'],
    ['jp_roox', 2020, 3, 'keluarga', 'mpv', 'jp', 'Nissan Roox Highway Star', 156, 21, 'pertalite', 27, 4, 70, 'Kei super-height ProPILOT, kabin lapang (3 pnp)'],
    ['jp_ekx', 2019, 3, 'keluarga', 'hatch', 'jp', 'Mitsubishi eK X Turbo', 160, 19, 'pertalite', 27, 4, 55, 'Kei crossover SUV-look kembaran Dayz (3 pnp)'],
    ['jp_nwgn', 2019, 8, 'keluarga', 'hatch', 'jp', 'Honda N-WGN Custom L Turbo', 142, 20, 'pertalite', 27, 4, 60, 'Kei wagon Honda Sensing standar (3 pnp)'],
    ['jp_none', 2020, 11, 'keluarga', 'hatch', 'jp', 'Honda N-ONE RS 6MT', 213, 18, 'pertalite', 27, 4, 45, 'Kei retro dengan transmisi manual 6 percepatan (3 pnp)'],
    ['jp_nvan', 2019, 1, 'keluarga', 'van', 'jp', 'Honda N-VAN +STYLE FUN', 150, 18, 'pertalite', 27, 2, 280, 'Van kei pintu tengah tanpa tiang, bagasi rata'],
    ['jp_nbox23', 2023, 10, 'keluarga', 'mpv', 'jp', 'Honda N-BOX Custom Gen-3', 175, 20, 'pertalite', 27, 4, 70, 'Kei car terlaris Jepang generasi ketiga (3 pnp)'],
    ['jp_s660', 2019, 1, 'mewah', 'sport', 'jp', 'Honda S660 Alpha', 232, 20, 'pertamax', 25, 2, 15, 'Roadster kei mesin tengah 660 cc Turbo (1 pnp)', [2022, 3]],
    /* — Toyota — */
    ['jp_yaris20', 2020, 2, 'keluarga', 'hatch', 'jpg', 'Toyota Yaris Hybrid Z Gen-4', 249, 25, 'pertamax', 36, 5, 55, 'Hatchback hybrid TNGA-B, Car of the Year Eropa 2021 (4 pnp)'],
    ['jp_gryaris', 2020, 9, 'mewah', 'sport', 'jpg', 'Toyota GR Yaris RZ High Performance', 456, 12, 'turbo', 50, 4, 35, 'Hot hatch 1.6 Turbo 3-silinder 272 HP AWD hasil reli WRC (3 pnp)'],
    ['jp_corolla', 2019, 9, 'keluarga', 'sedan', 'jpg', 'Toyota Corolla Hybrid G', 202, 22, 'pertamax', 43, 5, 65, 'Sedan hybrid TNGA nyaman & irit (4 pnp)'],
    ['jp_corollatouring', 2019, 9, 'keluarga', 'hatch', 'jp', 'Toyota Corolla Touring Hybrid', 211, 22, 'pertamax', 43, 5, 110, 'Station wagon hybrid bagasi luas (4 pnp)'],
    ['jp_prius', 2019, 1, 'keluarga', 'hatch', 'jpg', 'Toyota Prius A Premium Gen-4', 275, 28, 'pertamax', 43, 5, 60, 'Hybrid legendaris dunia, sangat irit (4 pnp)', [2023, 1]],
    ['jp_prius23', 2023, 1, 'mewah', 'hatch', 'jpg', 'Toyota Prius Z Gen-5', 370, 26, 'pertamax', 40, 5, 60, 'Prius generasi baru desain low & sleek 196 HP (4 pnp)'],
    ['jp_aqua', 2019, 1, 'keluarga', 'hatch', 'jp', 'Toyota Aqua G Gen-1', 207, 27, 'pertamax', 36, 5, 50, 'Hybrid kompak terlaris di Jepang (4 pnp)', [2021, 7]],
    ['jp_aqua21', 2021, 7, 'keluarga', 'hatch', 'jp', 'Toyota Aqua Z Gen-2', 220, 28, 'pertamax', 36, 5, 50, 'Aqua generasi baru baterai bipolar Ni-MH (4 pnp)'],
    ['jp_chr', 2019, 1, 'keluarga', 'suv', 'jpg', 'Toyota C-HR Hybrid G', 267, 20, 'pertamax', 43, 5, 65, 'Crossover coupe berani dengan suspensi TNGA (4 pnp)'],
    ['jp_rav4', 2019, 4, 'mewah', 'suv', 'jpg', 'Toyota RAV4 Hybrid G E-Four', 381, 20, 'pertamax', 55, 5, 90, 'SUV hybrid AWD-i bertenaga & irit (4 pnp)'],
    ['jp_rav4phv', 2020, 6, 'mewah', 'suv', 'jpg', 'Toyota RAV4 PHV Blade', 539, 17, 'pertamax', 55, 5, 85, 'SUV plug-in hybrid 306 HP, jelajah listrik 95 km (4 pnp)'],
    ['jp_harrier', 2020, 6, 'mewah', 'suv', 'jpg', 'Toyota Harrier Hybrid Z', 394, 18, 'pertamax', 55, 5, 80, 'SUV mewah senyap dengan kaca dimming elektronik (4 pnp)'],
    ['jp_prado', 2019, 1, 'mewah', 'suv', 'jpg', 'Toyota Land Cruiser Prado TX-L', 485, 11, 'solar', 87, 7, 115, 'SUV off-road diesel 7 kursi legendaris (6 pnp)', [2024, 4]],
    ['jp_lc300', 2021, 8, 'sultan', 'suv', 'jpg', 'Toyota Land Cruiser 300 ZX', 800, 8, 'solar', 110, 7, 130, 'Raja off-road generasi 300, diesel V6 Twin-Turbo (6 pnp)'],
    ['jp_lc70', 2023, 11, 'mewah', 'suv', 'jp', 'Toyota Land Cruiser 70 (Edisi Kembali 2023)', 480, 9, 'solar', 90, 5, 110, 'Ikon 4×4 klasik hidup lagi, as kaku kokoh (4 pnp)'],
    ['jp_lc250', 2024, 4, 'sultan', 'suv', 'jpg', 'Toyota Land Cruiser 250 VX', 520, 10, 'solar', 80, 5, 110, 'Land Cruiser "kembali ke akar", kombinasi tangguh & modern (4 pnp)'],
    ['jp_noah', 2022, 1, 'keluarga', 'van', 'jp', 'Toyota Noah Hybrid S-Z', 360, 20, 'pertamax', 55, 7, 120, 'MPV keluarga pintu geser hybrid terlaris (6 pnp)'],
    ['jp_sienta22', 2022, 8, 'keluarga', 'mpv', 'jp', 'Toyota Sienta Hybrid Z Gen-3', 310, 24, 'pertamax', 36, 7, 90, 'MPV kompak hybrid pintu geser elektrik (6 pnp)'],
    ['jp_alphard23', 2023, 6, 'sultan', 'van', 'jpg', 'Toyota Alphard Hybrid Z Gen-4', 540, 15, 'pertamax', 60, 7, 125, 'MPV mewah generasi 4 TNGA, kabin VIP (6 pnp)'],
    ['jp_probox', 2019, 1, 'keluarga', 'van', 'jp', 'Toyota Probox Wagon', 175, 16, 'pertalite', 50, 5, 150, 'Van niaga serbaguna andalan salesman Jepang (4 pnp)'],
    ['jp_dyna', 2019, 1, 'pikap', 'pikap', 'jp', 'Toyota Dyna 2-Ton Truck', 280, 7, 'solar', 70, 2, 800, 'Truk ringan 2 ton niaga kota-antarkota'],
    ['jp_hilux', 2020, 8, 'mewah', 'suv', 'jp', 'Toyota Hilux Z 4WD Diesel', 407, 10, 'solar', 80, 5, 150, 'Pikap double cabin 4×4 tangguh, kembali ke Jepang (4 pnp)'],
    ['jp_supra', 2019, 5, 'mewah', 'sport', 'jpg', 'Toyota GR Supra RZ (A90)', 731, 10, 'turbo', 52, 2, 25, 'Sport 3.0 Turbo 6-silinder 387 HP, kembalinya legenda (1 pnp)'],
    ['jp_century', 2019, 1, 'sultan', 'sedan', 'jp', 'Toyota Century Gen-3 V8 Hybrid', 1960, 9, 'pertamax', 80, 4, 65, 'Limusin kerajaan Jepang, jok belakang kualitas kelas satu (3 pnp)'],
    ['jp_centurysuv', 2023, 9, 'sultan', 'suv', 'jp', 'Toyota Century SUV PHEV', 2500, 10, 'pertamax', 80, 5, 110, 'Century gaya SUV V6 plug-in hybrid, kemewahan tertinggi Jepang (4 pnp)'],
    ['jp_crownrs', 2019, 1, 'mewah', 'sedan', 'jp', 'Toyota Crown Hybrid RS Advance (S220)', 540, 18, 'pertamax', 70, 5, 65, 'Sedan Crown generasi 15 hybrid mewah (4 pnp)', [2022, 7]],
    ['jp_crownsport', 2023, 11, 'mewah', 'suv', 'jpg', 'Toyota Crown Sport PHEV', 765, 16, 'pertamax', 55, 5, 80, 'Crown Sport plug-in hybrid 306 HP (4 pnp)'],
    ['jp_bz4x', 2022, 10, 'mewah', 'suv', 'jpg', 'Toyota bZ4X Z AWD', 600, 6.5, 'listrik', 71.4, 5, 95, 'SUV listrik pertama Toyota ~ 460 km/cas (4 pnp)'],
    /* — Honda — */
    ['jp_fit', 2020, 2, 'keluarga', 'hatch', 'jpg', 'Honda Fit e:HEV Home', 207, 24, 'pertamax', 40, 5, 65, 'Hatchback hybrid dua motor, jok ajaib "Magic Seat" (4 pnp)'],
    ['jp_hondae', 2020, 10, 'mewah', 'hatch', 'jpe', 'Honda e Advance', 495, 6, 'listrik', 35.5, 4, 45, 'EV kota retro dengan 5 layar & kamera sebagai spion (3 pnp)'],
    ['jp_civichybrid', 2022, 7, 'mewah', 'hatch', 'jpg', 'Honda Civic e:HEV (FL4)', 394, 21, 'pertamax', 40, 5, 60, 'Civic hatchback generasi 11 hybrid e:HEV (4 pnp)'],
    ['jp_civictyper', 2019, 1, 'mewah', 'sport', 'jpg', 'Honda Civic Type R (FK8)', 450, 11, 'turbo', 47, 4, 55, 'Hot hatch FWD tercepat 320 HP, rekor Nürburgring (3 pnp)', [2022, 7]],
    ['jp_civictyper23', 2022, 9, 'mewah', 'sport', 'jpg', 'Honda Civic Type R (FL5)', 499, 11, 'turbo', 47, 4, 55, 'Type R generasi terbaru 330 HP, aero fungsional (3 pnp)'],
    ['jp_freed', 2019, 1, 'keluarga', 'mpv', 'jp', 'Honda Freed Hybrid G', 273, 20, 'pertamax', 36, 6, 90, 'MPV kompak pintu geser, pas untuk keluarga Jepang (5 pnp)', [2024, 6]],
    ['jp_freed24', 2024, 6, 'keluarga', 'mpv', 'jp', 'Honda Freed e:HEV Air Gen-3', 290, 21, 'pertamax', 36, 6, 90, 'Freed generasi ketiga desain lembut hybrid (5 pnp)'],
    ['jp_vezel', 2021, 4, 'keluarga', 'suv', 'jpg', 'Honda Vezel e:HEV Z', 330, 22, 'pertamax', 40, 5, 75, 'SUV kompak hybrid desain halus (4 pnp)'],
    ['jp_stepwgn', 2022, 5, 'keluarga', 'van', 'jp', 'Honda Step WGN e:HEV Air', 390, 17, 'pertamax', 52, 7, 120, 'MPV tall wagon pintu bagasi samping unik (6 pnp)'],
    ['jp_zrv', 2023, 4, 'mewah', 'suv', 'jpg', 'Honda ZR-V e:HEV Z', 389, 19, 'pertamax', 57, 5, 90, 'SUV coupe hybrid dua motor responsif (4 pnp)'],
    ['jp_odyssey', 2020, 11, 'keluarga', 'van', 'jp', 'Honda Odyssey e:HEV Absolute', 489, 15, 'pertamax', 55, 7, 120, 'Minivan hybrid pintu geser mewah (6 pnp)'],
    ['jp_accord', 2020, 2, 'mewah', 'sedan', 'jpa', 'Honda Accord EX', 465, 18, 'pertamax', 56, 5, 70, 'Sedan hybrid i-MMD kelas atas, Honda Sensing Elite (4 pnp)'],
    ['jp_nsx', 2019, 1, 'sultan', 'sport', 'jpg', 'Honda NSX Hybrid SH-AWD', 2420, 8, 'turbo', 59, 2, 20, 'Supercar hybrid 3 motor listrik + V6 Twin-Turbo 573 HP (1 pnp)'],
    /* — Nissan — */
    ['jp_note', 2020, 12, 'keluarga', 'hatch', 'jp', 'Nissan Note e-POWER X Gen-3', 202, 25, 'pertamax', 36, 5, 55, 'Hatchback e-POWER digerakkan motor listrik (4 pnp)'],
    ['jp_aura', 2021, 6, 'mewah', 'hatch', 'jp', 'Nissan Aura e-POWER G', 262, 24, 'pertamax', 36, 5, 55, 'Note premium interior mewah & suspensi halus (4 pnp)'],
    ['jp_leaf', 2019, 1, 'keluarga', 'hatch', 'jpg', 'Nissan Leaf e+ G (62 kWh)', 416, 7.5, 'listrik', 62, 5, 65, 'EV massal pionir dunia ~ 458 km/cas (4 pnp)'],
    ['jp_sakura', 2022, 6, 'keluarga', 'hatch', 'jp', 'Nissan Sakura X (Kei EV)', 233, 8, 'listrik', 20, 4, 45, 'Kei listrik terlaris, mulus & senyap ~ 180 km/cas (3 pnp)'],
    ['jp_ariya', 2022, 3, 'mewah', 'suv', 'jpg', 'Nissan Ariya B6 (66 kWh)', 539, 6.5, 'listrik', 66, 5, 90, 'SUV listrik coupe e-4ORCE AWD ~ 470 km/cas (4 pnp)'],
    ['jp_serena', 2022, 12, 'keluarga', 'van', 'jp', 'Nissan Serena e-POWER Luxion', 420, 17, 'pertamax', 55, 7, 120, 'Minivan ProPILOT 2.0 tanpa tangan di tol (6 pnp)'],
    ['jp_gtr', 2019, 1, 'sultan', 'sport', 'jpg', 'Nissan GT-R Premium Edition', 1082, 7, 'turbo', 74, 4, 25, 'Godzilla V6 Twin-Turbo 570 HP AWD (3 pnp)'],
    ['jp_fairladyz', 2022, 6, 'mewah', 'sport', 'jpg', 'Nissan Fairlady Z (RZ34)', 524, 9, 'turbo', 62, 2, 25, 'Sport legendaris V6 3.0 Twin-Turbo 405 HP (1 pnp)'],
    ['jp_skyline400r', 2019, 9, 'mewah', 'sedan', 'jp', 'Nissan Skyline 400R', 548, 9, 'turbo', 80, 5, 60, 'Sedan sport 400 HP VR30 Twin-Turbo (4 pnp)'],
    ['jp_xtrail22', 2022, 7, 'mewah', 'suv', 'jpg', 'Nissan X-Trail e-POWER G', 399, 17, 'pertamax', 55, 5, 100, 'SUV e-POWER VC-Turbo e-4ORCE halus & bertenaga (4 pnp)'],
    /* — Mazda — */
    ['jp_mazda2', 2019, 1, 'keluarga', 'hatch', 'jpg', 'Mazda2 15S Touring', 168, 18, 'pertamax', 44, 5, 55, 'Hatchback KODO elegan & irit (4 pnp)'],
    ['jp_cx30', 2019, 10, 'keluarga', 'suv', 'jpg', 'Mazda CX-30 20S Proactive', 239, 16, 'pertamax', 51, 5, 75, 'Crossover kompak KODO halus (4 pnp)'],
    ['jp_mx30', 2020, 10, 'mewah', 'suv', 'jpg', 'Mazda MX-30 Mild Hybrid', 242, 15, 'pertamax', 51, 5, 70, 'Crossover freestyle pintu "Freestyle" suicide (4 pnp)'],
    ['jp_mx30ev', 2021, 1, 'mewah', 'suv', 'jpe', 'Mazda MX-30 EV Model', 451, 6, 'listrik', 35.5, 5, 60, 'Crossover listrik baterai kecil, kokpit gabus (4 pnp)'],
    ['jp_mx5', 2019, 1, 'mewah', 'sport', 'jpg', 'Mazda MX-5 RS (ND)', 330, 13, 'pertamax', 40, 2, 25, 'Roadster ringan penggerak belakang paling laris sedunia (1 pnp)'],
    ['jp_cx60', 2022, 9, 'mewah', 'suv', 'jpg', 'Mazda CX-60 XD-Hybrid', 505, 13, 'solar', 58, 5, 95, 'SUV mewah platform baru mesin diesel 6-silinder (4 pnp)'],
    ['jp_cx8', 2019, 1, 'mewah', 'suv', 'jpa', 'Mazda CX-8 XD L Package', 396, 13, 'solar', 74, 7, 115, 'SUV 3-baris diesel mewah (6 pnp)'],
    /* — Subaru — */
    ['jp_impreza', 2019, 1, 'keluarga', 'hatch', 'jpg', 'Subaru Impreza Sport 2.0i-S EyeSight', 260, 14, 'pertamax', 50, 5, 60, 'Hatchback AWD simetris handal segala cuaca (4 pnp)'],
    ['jp_crosstrek', 2019, 1, 'keluarga', 'suv', 'jpg', 'Subaru XV Advance Hybrid', 282, 16, 'pertamax', 48, 5, 80, 'Crossover AWD e-BOXER setinggi SUV (4 pnp)'],
    ['jp_levorg', 2020, 10, 'mewah', 'hatch', 'jp', 'Subaru Levorg STI Sport EX', 400, 14, 'turbo', 63, 5, 110, 'Station wagon turbo 1.8T AWD sport touring (4 pnp)'],
    ['jp_brz', 2021, 8, 'mewah', 'sport', 'jpg', 'Subaru BRZ S (ZD8)', 342, 12, 'pertamax', 50, 4, 30, 'Coupe boxer 2.4 penggerak belakang murni (3 pnp)'],
    ['jp_wrx', 2021, 11, 'mewah', 'sedan', 'jpg', 'Subaru WRX S4 GT-H', 430, 11, 'turbo', 63, 5, 60, 'Sedan sport turbo 275 HP AWD (4 pnp)'],
    ['jp_outback', 2021, 10, 'mewah', 'suv', 'jpg', 'Subaru Outback X-Break EX', 414, 13, 'turbo', 63, 5, 120, 'Wagon off-road turbo siap kemah & salju (4 pnp)'],
    ['jp_solterra', 2022, 5, 'mewah', 'suv', 'jpg', 'Subaru Solterra ET-SS', 594, 6.3, 'listrik', 71.4, 5, 95, 'SUV listrik kembaran bZ4X dengan X-MODE (4 pnp)'],
    /* — Mitsubishi & Lexus — */
    ['jp_delica', 2019, 2, 'mewah', 'van', 'jpa', 'Mitsubishi Delica D:5 Diesel', 405, 11, 'solar', 65, 7, 125, 'Minivan 4×4 diesel tangguh bak SUV (6 pnp)'],
    ['jp_eclipsephev', 2020, 12, 'mewah', 'suv', 'jp', 'Mitsubishi Eclipse Cross PHEV', 440, 15, 'pertamax', 43, 5, 85, 'SUV coupe plug-in hybrid S-AWC (4 pnp)'],
    ['jp_outlanderphev', 2021, 12, 'mewah', 'suv', 'jpg', 'Mitsubishi Outlander PHEV P', 532, 14, 'pertamax', 56, 7, 110, 'SUV PHEV 7 kursi jarak listrik 83 km (6 pnp)'],
    ['jp_ekxev', 2022, 5, 'keluarga', 'hatch', 'jp', 'Mitsubishi eK X EV', 254, 7.5, 'listrik', 20, 4, 45, 'Kei listrik SUV-look kembaran Sakura (3 pnp)'],
    ['jp_ls500', 2019, 1, 'sultan', 'sedan', 'jpg', 'Lexus LS 500h Version L', 1070, 12, 'pertamax', 82, 5, 70, 'Sedan flagship hybrid V6 Multi Stage (4 pnp)'],
    ['jp_lc500', 2019, 1, 'sultan', 'sport', 'jpg', 'Lexus LC 500 S Package', 1350, 8, 'turbo', 82, 4, 35, 'Grand tourer V8 5.0 N/A 477 HP bersuara merdu (3 pnp)'],
    ['jp_rcf', 2019, 1, 'sultan', 'sport', 'jpg', 'Lexus RC F Performance Package', 1000, 8, 'turbo', 66, 4, 30, 'Coupe V8 5.0 477 HP bergaya agresif (3 pnp)'],
    ['jp_is', 2020, 11, 'mewah', 'sedan', 'jpg', 'Lexus IS 300h F Sport', 560, 16, 'pertamax', 66, 5, 60, 'Sedan sport hybrid penggerak belakang (4 pnp)'],
    ['jp_es', 2018, 10, 'mewah', 'sedan', 'jpg', 'Lexus ES 300h Version L', 600, 17, 'pertamax', 50, 5, 70, 'Sedan mewah FWD hybrid senyap (4 pnp)'],
    ['jp_nx21', 2021, 11, 'mewah', 'suv', 'jpg', 'Lexus NX 350h F Sport', 538, 17, 'pertamax', 55, 5, 90, 'SUV mewah hybrid generasi kedua (4 pnp)'],
    ['jp_rx22', 2022, 11, 'sultan', 'suv', 'jpg', 'Lexus RX 500h F Sport Performance', 898, 13, 'turbo', 65, 5, 100, 'SUV flagship hybrid-turbo DIRECT4 (4 pnp)'],
    ['jp_lbx', 2023, 11, 'mewah', 'suv', 'jpg', 'Lexus LBX Cool', 460, 21, 'pertamax', 42, 5, 65, 'Compact luxury SUV hybrid "small yang bermewah-mewah" (4 pnp)'],
    ['jp_ux300e', 2020, 10, 'mewah', 'suv', 'jpg', 'Lexus UX 300e', 580, 6.3, 'listrik', 54.3, 5, 70, 'Crossover listrik Lexus pertama ~ 367 km/cas (4 pnp)'],
    ['jp_rz450e', 2023, 3, 'sultan', 'suv', 'jpg', 'Lexus RZ 450e Version L', 880, 6, 'listrik', 71.4, 5, 90, 'SUV listrik Lexus AWD DIRECT4, kokpit steer-by-wire (4 pnp)'],
    ['jp_lx600', 2022, 1, 'sultan', 'suv', 'jpg', 'Lexus LX 600 Executive', 1250, 7, 'turbo', 80, 4, 130, 'SUV off-road paling mewah V6 Twin-Turbo (3 pnp)']
  ]);

  /* ================== MOBIL KOREA SELATAN ================== */
  tambahMobil('kr', [
    /* — Hyundai — */
    ['kr_casper', 2021, 9, 'keluarga', 'hatch', 'kr', 'Hyundai Casper Inspiration', 1960, 14, 'pertalite', 35, 5, 50, 'Micro-SUV kei Korea gaya gaul, pilihan pemula (4 pnp)'],
    ['kr_venue', 2019, 8, 'keluarga', 'suv', 'kra', 'Hyundai Venue 1.6', 2062, 12, 'pertalite', 45, 5, 65, 'SUV subkompak gesit & irit (4 pnp)'],
    ['kr_avante', 2020, 4, 'keluarga', 'sedan', 'krg', 'Hyundai Avante CN7 1.6 Smart', 1947, 14, 'pertamax', 47, 5, 60, 'Sedan kompak desain Parametric Dynamics (4 pnp)'],
    ['kr_avanten', 2022, 3, 'mewah', 'sedan', 'krg', 'Hyundai Avante N (CN7 N)', 3326, 10, 'turbo', 47, 5, 60, 'Sedan performa 2.0 Turbo 280 HP & 8-speed N-DCT (4 pnp)'],
    ['kr_sonata', 2019, 3, 'mewah', 'sedan', 'krg', 'Hyundai Sonata DN8 2.0', 2751, 13, 'pertamax', 60, 5, 70, 'Sedan menengah desain "Sensuous Sportiness" (4 pnp)'],
    ['kr_sonatahev', 2019, 3, 'mewah', 'sedan', 'krg', 'Hyundai Sonata Hybrid (DN8)', 3102, 19, 'pertamax', 50, 5, 70, 'Sonata hybrid dengan atap panel surya (4 pnp)'],
    ['kr_grandeur', 2019, 1, 'mewah', 'sedan', 'kra', 'Hyundai Grandeur IG 3.0 Calligraphy', 3995, 10, 'pertamax', 70, 5, 70, 'Sedan flagship Hyundai V6 mewah (4 pnp)', [2022, 11]],
    ['kr_grandeur22', 2022, 11, 'mewah', 'sedan', 'kra', 'Hyundai Grandeur GN7 Hybrid', 4294, 16, 'pertamax', 60, 5, 70, 'Grandeur generasi baru desain "Aeroback" futuristik (4 pnp)'],
    ['kr_tucson20', 2020, 9, 'keluarga', 'suv', 'krg', 'Hyundai Tucson NX4 Hybrid', 3124, 16, 'pertamax', 54, 5, 90, 'SUV kompak desain Parametric Hidden Lights (4 pnp)'],
    ['kr_santafe', 2019, 1, 'mewah', 'suv', 'krg', 'Hyundai Santa Fe TM 2.2 Diesel', 3453, 12, 'solar', 71, 7, 115, 'SUV diesel 7 kursi keluarga Korea (6 pnp)', [2023, 8]],
    ['kr_santafe23', 2023, 8, 'mewah', 'suv', 'krg', 'Hyundai Santa Fe MX5 Hybrid', 4106, 15, 'pertamax', 67, 7, 120, 'Santa Fe generasi baru desain kotak H-light (6 pnp)'],
    ['kr_kona23', 2023, 1, 'keluarga', 'suv', 'krg', 'Hyundai Kona SX2 Hybrid', 3260, 18, 'pertamax', 38, 5, 70, 'SUV subkompak hybrid desain lampu pixel tunggal (4 pnp)'],
    ['kr_ioniqev', 2019, 1, 'keluarga', 'hatch', 'krg', 'Hyundai Ioniq Electric (38 kWh)', 4000, 7.3, 'listrik', 38.3, 5, 55, 'Hatchback listrik efisien pionir Hyundai (4 pnp)', [2022, 3]],
    ['kr_ioniq6', 2022, 7, 'mewah', 'sedan', 'krg', 'Hyundai IONIQ 6 Long Range AWD', 5200, 7, 'listrik', 77.4, 5, 55, 'Sedan listrik streamliner Cd 0.21 ~ 524 km/cas (4 pnp)'],
    ['kr_ioniq9', 2024, 11, 'sultan', 'suv', 'krg', 'Hyundai IONIQ 9 Calligraphy', 7000, 5, 'listrik', 110.3, 7, 130, 'SUV listrik 3-baris terbesar Hyundai ~ 620 km/cas (6 pnp)'],
    ['kr_porter', 2019, 3, 'pikap', 'pikap', 'kr', 'Hyundai Porter II Electric', 4060, 3.8, 'listrik', 58.8, 3, 600, 'Pikap listrik 1 ton laris Korea ~ 211 km/cas (2 pnp)'],
    ['kr_porter2', 2019, 1, 'pikap', 'pikap', 'kr', 'Hyundai Porter II Diesel', 2300, 9, 'solar', 65, 3, 650, 'Pikap 1 ton diesel andalan pedagang Korea (2 pnp)'],
    ['kr_starex', 2019, 1, 'keluarga', 'van', 'kra', 'Hyundai Grand Starex Urban 11', 3600, 9, 'solar', 75, 11, 165, 'Van 11 kursi diesel favorit shuttle & rombongan (10 pnp)', [2021, 4]],
    /* — Genesis — */
    ['kr_g70', 2019, 1, 'mewah', 'sedan', 'krg', 'Genesis G70 2.0T Sport', 4200, 11, 'turbo', 60, 5, 60, 'Sedan sport penggerak belakang rival BMW 3 (4 pnp)'],
    ['kr_g80', 2020, 3, 'mewah', 'sedan', 'krg', 'Genesis G80 RG3 2.5T', 5800, 11, 'turbo', 66, 5, 70, 'Sedan eksekutif desain Two Lines (4 pnp)'],
    ['kr_g80e', 2021, 3, 'mewah', 'sedan', 'krg', 'Genesis Electrified G80', 8200, 5.5, 'listrik', 87.2, 5, 65, 'Sedan mewah listrik ~ 427 km/cas (4 pnp)'],
    ['kr_g90', 2022, 3, 'sultan', 'sedan', 'krg', 'Genesis G90 3.5T Long Wheelbase', 12380, 8, 'turbo', 80, 5, 80, 'Limusin flagship V6 Twin-Turbo mewah (4 pnp)'],
    ['kr_gv70', 2020, 10, 'mewah', 'suv', 'krg', 'Genesis GV70 2.5T AWD', 5600, 10, 'turbo', 66, 5, 95, 'SUV mewah kompak desain lincah (4 pnp)'],
    ['kr_gv70e', 2022, 3, 'mewah', 'suv', 'krg', 'Genesis Electrified GV70', 7000, 5, 'listrik', 77.4, 5, 90, 'SUV listrik mewah AWD ~ 400 km/cas (4 pnp)'],
    ['kr_gv80', 2020, 1, 'sultan', 'suv', 'krg', 'Genesis GV80 3.5T AWD', 7200, 8, 'turbo', 80, 7, 120, 'SUV flagship pertama Genesis V6 380 HP (6 pnp)'],
    ['kr_gv60', 2021, 9, 'mewah', 'suv', 'krg', 'Genesis GV60 Performance AWD', 6900, 6, 'listrik', 77.4, 5, 85, 'Crossover listrik mewah, Crystal Sphere & Face Connection (4 pnp)'],
    /* — Kia — */
    ['kr_morning', 2020, 1, 'keluarga', 'hatch', 'kr', 'Kia Morning (Picanto) JA Facelift', 1225, 17, 'pertalite', 35, 5, 40, 'City car paling murah Korea (4 pnp)'],
    ['kr_ray', 2019, 1, 'keluarga', 'mpv', 'kr', 'Kia Ray 1.0 Prestige', 1590, 14, 'pertalite', 35, 5, 65, 'Kei box pintu geser, kabin lega (4 pnp)'],
    ['kr_rayev', 2024, 4, 'keluarga', 'hatch', 'kr', 'Kia Ray EV (Gen-2)', 2755, 7, 'listrik', 35.2, 5, 65, 'Kei listrik box ~ 205 km/cas (4 pnp)'],
    ['kr_k3', 2019, 1, 'keluarga', 'sedan', 'kra', 'Kia K3 1.6 Prestige', 1860, 14, 'pertamax', 50, 5, 60, 'Sedan kompak (Cerato) hemat (4 pnp)'],
    ['kr_k5', 2019, 12, 'mewah', 'sedan', 'krg', 'Kia K5 DL3 1.6T Signature', 3081, 12, 'turbo', 51, 5, 65, 'Sedan sport desain Tiger Nose baru (4 pnp)'],
    ['kr_k8', 2021, 4, 'mewah', 'sedan', 'kra', 'Kia K8 Hybrid Signature', 4200, 15, 'pertamax', 56, 5, 70, 'Sedan eksekutif hybrid desain lampu Star Map (4 pnp)'],
    ['kr_k9', 2019, 1, 'sultan', 'sedan', 'kra', 'Kia K9 3.8 Platinum', 6000, 8, 'pertamax', 76, 5, 75, 'Limusin flagship Kia V6 3.8 (4 pnp)', [2021, 6]],
    ['kr_stinger', 2019, 1, 'mewah', 'sedan', 'krg', 'Kia Stinger 3.3T GT', 5100, 9, 'turbo', 60, 5, 60, 'Grand-tourer fastback V6 Twin-Turbo 370 HP (4 pnp)', [2023, 1]],
    ['kr_sportage', 2021, 6, 'keluarga', 'suv', 'krg', 'Kia Sportage NQ5 Hybrid', 3200, 16, 'pertamax', 54, 5, 90, 'SUV kompak layar lengkung 12,3 inci (4 pnp)'],
    ['kr_sorento', 2020, 3, 'mewah', 'suv', 'krg', 'Kia Sorento MQ4 Hybrid', 3980, 15, 'pertamax', 67, 7, 115, 'SUV 7 kursi hybrid keluarga mewah (6 pnp)'],
    ['kr_mohave', 2019, 3, 'mewah', 'suv', 'kra', 'Kia Mohave The Master 3.0 Diesel', 4800, 10, 'solar', 82, 7, 125, 'SUV body-on-frame diesel V6 tangguh (6 pnp)'],
    ['kr_niroev', 2019, 1, 'keluarga', 'suv', 'krg', 'Kia Niro EV (64 kWh)', 4600, 6.5, 'listrik', 64, 5, 85, 'Crossover listrik ~ 385 km/cas generasi pertama (4 pnp)', [2022, 11]],
    ['kr_niro22', 2022, 11, 'keluarga', 'suv', 'krg', 'Kia Niro Hybrid Gen-2', 2960, 20, 'pertamax', 42, 5, 80, 'Crossover hybrid desain Air Aerodynamics (4 pnp)'],
    ['kr_ev6', 2021, 7, 'mewah', 'suv', 'krg', 'Kia EV6 Long Range AWD', 5800, 6, 'listrik', 77.4, 5, 90, 'Crossover listrik E-GMP cas 800 V cepat (4 pnp)'],
    ['kr_ev9', 2023, 6, 'sultan', 'suv', 'krg', 'Kia EV9 GT-Line AWD', 7700, 4.8, 'listrik', 99.8, 7, 130, 'SUV listrik 3-baris ~ 500 km/cas (6 pnp)'],
    ['kr_ev3', 2024, 7, 'keluarga', 'suv', 'krg', 'Kia EV3 Long Range', 4200, 7, 'listrik', 81.4, 5, 80, 'SUV listrik kompak ~ 600 km/cas (4 pnp)'],
    ['kr_bongo', 2019, 1, 'pikap', 'pikap', 'kr', 'Kia Bongo III 1 Ton Diesel', 2250, 9, 'solar', 65, 3, 650, 'Pikap 1 ton paling laris Korea (2 pnp)'],
    ['kr_bongoev', 2019, 8, 'pikap', 'pikap', 'kr', 'Kia Bongo III EV', 4100, 3.8, 'listrik', 58.8, 3, 650, 'Pikap listrik 1 ton senyap ~ 211 km/cas (2 pnp)'],
    /* — Chevrolet / Renault / KGM Korea — */
    ['kr_spark', 2019, 1, 'keluarga', 'hatch', 'kr', 'Chevrolet Spark LT', 1190, 17, 'pertalite', 35, 5, 40, 'City car GM Korea murah (4 pnp)', [2022, 12]],
    ['kr_boltev', 2019, 1, 'keluarga', 'hatch', 'kr', 'Chevrolet Bolt EV Premier (Korea)', 4800, 7.2, 'listrik', 60, 5, 60, 'Hatchback listrik buatan Changwon ~ 414 km/cas (4 pnp)'],
    ['kr_trailblazer', 2020, 2, 'keluarga', 'suv', 'kra', 'Chevrolet Trailblazer RS 1.35T', 2650, 13, 'pertamax', 44, 5, 70, 'SUV subkompak Turbo buatan Korea (4 pnp)'],
    ['kr_trax', 2023, 1, 'keluarga', 'suv', 'krg', 'Chevrolet Trax Crossover RS', 2300, 14, 'pertamax', 48, 5, 70, 'Crossover kompak desain baru GM Korea (4 pnp)'],
    ['kr_qm6', 2019, 1, 'keluarga', 'suv', 'kr', 'Renault Samsung QM6 GDe', 2700, 11, 'pertamax', 60, 5, 100, 'SUV keluarga Korea basis Rogue/Kadjar (4 pnp)'],
    ['kr_xm3', 2020, 7, 'keluarga', 'suv', 'krg', 'Renault Samsung XM3 TCe 260', 2400, 14, 'pertamax', 45, 5, 70, 'SUV coupe Turbo gaya Prancis rakitan Busan (4 pnp)'],
    ['kr_sm6', 2019, 1, 'mewah', 'sedan', 'kr', 'Renault Samsung SM6 TCe 260', 2800, 13, 'turbo', 60, 5, 70, 'Sedan menengah Turbo nyaman (4 pnp)', [2024, 1]],
    ['kr_rexton', 2019, 1, 'mewah', 'suv', 'kra', 'SsangYong G4 Rexton 2.2 Diesel', 3900, 10, 'solar', 78, 7, 120, 'SUV body-on-frame diesel tangguh (6 pnp)'],
    ['kr_korando', 2019, 3, 'keluarga', 'suv', 'kra', 'SsangYong Korando C300 1.6 Diesel', 2850, 13, 'solar', 47, 5, 90, 'SUV kompak diesel interior digital (4 pnp)'],
    ['kr_tivoli', 2019, 1, 'keluarga', 'suv', 'kra', 'SsangYong Tivoli Air 1.5T', 2380, 12, 'pertamax', 47, 5, 75, 'SUV subkompak Turbo bagasi lega (4 pnp)'],
    ['kr_musskhan', 2020, 1, 'mewah', 'suv', 'kra', 'SsangYong Rexton Sports Khan 2.2 Diesel', 3420, 10, 'solar', 75, 5, 220, 'Pikap double cabin Korea 4×4 (4 pnp)'],
    ['kr_torres', 2022, 7, 'mewah', 'suv', 'kra', 'KG Mobility Torres 1.5T', 3300, 12, 'pertamax', 60, 5, 105, 'SUV boxy dua gaya rugged modern (4 pnp)'],
    ['kr_torresevx', 2023, 10, 'mewah', 'suv', 'kra', 'KG Mobility Torres EVX', 4900, 6, 'listrik', 73.4, 5, 100, 'SUV listrik baterai LFP BYD ~ 462 km/cas (4 pnp)']
  ]);

  /* ================== MOTOR JEPANG (termasuk listrik) ================== */
  tambahMotor('jp', [
    /* [id, tahun, bulan, kelas, pasar, nama, harga(man), km/l, bbm, tangki(L)/jarak(km), muat, kelebihan, akhir | kwh] */
    ['jp_supercub110', 2019, 1, '', 'jpa', 'Honda Super Cub 110', 30, 60, 'pertamax', 4.3, 4, 'Bebek legendaris 100 juta unit terjual, kopling sentrifugal'],
    ['jp_supercub50', 2019, 1, '', 'jp', 'Honda Super Cub 50', 27, 90, 'pertamax', 4.3, 4, 'Bebek 50 cc paling irit untuk SIM kecil Jepang', [2022, 12]],
    ['jp_crosscub110', 2019, 1, '', 'jpa', 'Honda Cross Cub 110', 33, 62, 'pertamax', 4.1, 4, 'Super Cub petualang dengan ban semi-trail & pelindung mesin'],
    ['jp_dax125', 2022, 8, '', 'jpa', 'Honda Dax 125', 44, 55, 'pertamax', 3.8, 2, 'Monkey keluarga kecil retro berbodi pressed-steel'],
    ['jp_grom', 2021, 1, '', 'jpm', 'Honda Grom 125', 38, 60, 'pertamax', 6, 2, 'Mini-moto 125 cc gesit populer di komunitas street'],
    ['jp_lead125', 2019, 1, '', 'jpa', 'Honda Lead 125', 29, 48, 'pertamax', 6, 6, 'Skutik bagasi raksasa 37 L andalan ibu belanja'],
    ['jp_cb125r', 2019, 1, 'sport', 'jpg', 'Honda CB125R Neo Sports Café', 54, 40, 'pertamax', 10, 2, 'Naked 125 cc desain neo sports café premium'],
    ['jp_cb250r', 2019, 1, 'sport', 'jpg', 'Honda CB250R', 59, 32, 'pertamax', 10, 2, 'Naked 250 cc ringan lincah dengan USD fork'],
    ['jp_cl250', 2023, 10, 'sport', 'jpa', 'Honda CL250 Scrambler', 63, 31, 'pertamax', 12, 2, 'Scrambler 250 cc 2-silinder retro modern'],
    ['jp_rebel250', 2019, 1, 'sport', 'jpm', 'Honda Rebel 250', 60, 30, 'pertamax', 11, 2, 'Cruiser bobber rendah ramah pemula'],
    ['jp_cbr250rr', 2019, 1, 'sport', 'jpa', 'Honda CBR250RR (Jepang)', 83, 28, 'pertamax', 14.5, 2, 'Supersport 250 cc 4-tak 2-silinder ride-by-wire'],
    ['jp_cb400sf', 2019, 1, 'moge', 'jp', 'Honda CB400 Super Four', 82, 22, 'pertamax', 18, 2, 'Naked 400 cc 4-silinder paling ikonik di Jepang', [2022, 10]],
    ['jp_cb650r', 2019, 1, 'moge', 'jpg', 'Honda CB650R Neo Sports Café', 98, 20, 'turbo', 15.4, 2, 'Naked 650 cc 4-silinder merdu'],
    ['jp_cb1000r', 2019, 1, 'moge', 'jpg', 'Honda CB1000R+', 155, 16, 'turbo', 16.2, 2, 'Naked liter 145 HP Neo Sports Café'],
    ['jp_xadv', 2019, 1, 'moge', 'jpg', 'Honda X-ADV 750 DCT', 143, 22, 'turbo', 13, 8, 'Skutik adventure 745 cc DCT tangguh segala medan'],
    ['jp_forza350', 2021, 1, 'moge', 'jpm', 'Honda Forza 350', 69, 28, 'pertamax', 11.7, 8, 'Maxi skutik 330 cc, windshield elektrik & bagasi 48 L'],
    ['jp_rebel1100', 2021, 3, 'moge', 'jpg', 'Honda Rebel 1100 DCT', 129, 17, 'turbo', 11.2, 2, 'Cruiser 1.100 cc DCT Africa Twin engine'],
    ['jp_pcxelectric', 2019, 1, 'listrik', 'jp', 'Honda PCX Electric', 55, 0, 'listrik', 41, 4, 'Skutik listrik PCX rental/leasing 41 km/cas', null, 1.3],
    ['jp_benlye', 2022, 4, 'listrik', 'jp', 'Honda Benly e: I', 56, 0, 'listrik', 87, 6, 'Motor listrik niaga baterai MPP lepas-pasang jasa antar', null, 2.6],
    /* Yamaha */
    ['jp_cygnusx', 2019, 1, '', 'jpa', 'Yamaha Cygnus X 125', 27, 50, 'pertamax', 6, 6, 'Skutik 125 cc Blue Core favorit harian Taiwan-Jepang'],
    ['jp_r3', 2019, 1, 'sport', 'jpg', 'Yamaha YZF-R3', 63, 28, 'pertamax', 14, 2, 'Supersport 321 cc dengan fairing R-series'],
    ['jp_mt07', 2019, 1, 'moge', 'jpg', 'Yamaha MT-07', 80, 22, 'turbo', 14, 2, 'Hyper naked CP2 689 cc torsi melimpah'],
    ['jp_mt10', 2019, 1, 'moge', 'jpg', 'Yamaha MT-10', 150, 15, 'turbo', 17, 2, 'Hyper naked 998 cc Crossplane R1 untuk jalan raya'],
    ['jp_tenere700', 2019, 12, 'moge', 'jpg', 'Yamaha Ténéré 700', 109, 21, 'turbo', 16, 4, 'Adventure CP2 689 cc penakluk reli Dakar', null],
    ['jp_tracer9', 2021, 3, 'moge', 'jpg', 'Yamaha Tracer 9 GT', 138, 18, 'turbo', 18, 6, 'Sport tourer 890 cc 3-silinder + radar cruise'],
    ['jp_r7', 2022, 3, 'moge', 'jpg', 'Yamaha YZF-R7', 99, 20, 'turbo', 13, 2, 'Supersport 689 cc CP2 desain YZF-R1', null],
    ['jp_sr400', 2019, 1, 'sport', 'jpm', 'Yamaha SR400 Final Edition', 68, 25, 'pertamax', 12, 2, 'Single silinder 399 cc legendaris — kick starter!', [2021, 4]],
    ['jp_tmax560', 2020, 7, 'moge', 'jpg', 'Yamaha TMAX 560 Tech MAX', 159, 20, 'turbo', 15, 8, 'Skutik moge 562 cc cruise control & TFT'],
    ['jp_evino', 2019, 1, 'listrik', 'jp', 'Yamaha E-Vino', 29, 0, 'listrik', 36, 4, 'Skutik listrik retro untuk kota, cas rumahan', null, 0.6],
    /* Kawasaki */
    ['jp_ninja400', 2019, 1, 'sport', 'jpg', 'Kawasaki Ninja 400', 66, 25, 'pertamax', 14, 2, 'Supersport 399 cc 2-silinder gaya Ninja ZX'],
    ['jp_z400', 2019, 1, 'sport', 'jpg', 'Kawasaki Z400', 62, 25, 'pertamax', 14, 2, 'Naked 399 cc agresif ringan'],
    ['jp_z650', 2019, 1, 'moge', 'jpg', 'Kawasaki Z650', 80, 23, 'turbo', 15, 2, 'Naked 649 cc parallel-twin ringan, tinggi jok rendah'],
    ['jp_versys650', 2019, 1, 'moge', 'jpg', 'Kawasaki Versys 650 Tourer', 98, 22, 'turbo', 21, 6, 'Adventure touring 649 cc nyaman jarak jauh'],
    ['jp_w800', 2019, 1, 'moge', 'jpm', 'Kawasaki W800', 117, 19, 'turbo', 15, 2, 'Retro klasik 773 cc vertical-twin gaya W1 1966'],
    ['jp_zh2', 2020, 1, 'moge', 'jpg', 'Kawasaki Z H2', 185, 14, 'turbo', 19, 2, 'Naked supercharged 998 cc 200 HP'],
    ['jp_ninjae1', 2024, 4, 'listrik', 'jpm', 'Kawasaki Ninja e-1', 110, 0, 'listrik', 71, 2, 'Sport listrik baterai ganda lepas-pasang, mode Eco/Sport', null, 1.5],
    /* Suzuki */
    ['jp_address110', 2019, 1, '', 'jpa', 'Suzuki Address 110', 22, 55, 'pertamax', 5.2, 6, 'Skutik ringkas irit untuk komuter kota'],
    ['jp_gsx250r', 2019, 1, 'sport', 'jpa', 'Suzuki GSX250R', 65, 28, 'pertamax', 15, 2, 'Sport 248 cc 2-silinder murah & enteng'],
    ['jp_burgman400', 2019, 1, 'moge', 'jpg', 'Suzuki Burgman 400', 93, 25, 'turbo', 13.5, 8, 'Maxi skutik 399 cc nyaman touring'],
    ['jp_katana', 2019, 11, 'moge', 'jpg', 'Suzuki Katana 1000', 150, 14, 'turbo', 12, 2, 'Naked retro-futuristik 999 cc GSX-S1000 berlambang samurai'],
    ['jp_gsxs1000', 2021, 3, 'moge', 'jpg', 'Suzuki GSX-S1000', 129, 15, 'turbo', 19, 2, 'Naked liter 152 HP traction control 5 level'],
    ['jp_hayabusa', 2021, 4, 'moge', 'jpg', 'Suzuki Hayabusa (Gen-3)', 190, 13, 'turbo', 20, 2, 'Hyperbike 1.340 cc 190 HP, top speed 299 km/jam!']
  ]);

  /* ================== MOTOR KOREA SELATAN ================== */
  tambahMotor('kr', [
    ['kr_hyosung_gt250r', 2019, 1, 'sport', 'kr', 'Hyosung GT250R', 560, 24, 'pertamax', 18, 2, 'Sport 249 cc V-twin fairing legendaris Korea'],
    ['kr_hyosung_gd250n', 2019, 1, 'sport', 'kr', 'Hyosung GD250N', 520, 26, 'pertamax', 14, 2, 'Naked 249 cc V-twin murah kencang'],
    ['kr_hyosung_aquila', 2019, 1, 'sport', 'kr', 'Hyosung Aquila 250', 500, 28, 'pertamax', 14, 2, 'Cruiser 249 cc V-twin rendah ramah pemula'],
    ['kr_hyosung_gv300s', 2019, 1, 'sport', 'kr', 'Hyosung GV300S Bobber', 520, 27, 'pertamax', 14, 2, 'Bobber 296 cc V-twin ber-ban gemuk'],
    ['kr_daelim_roadwin', 2019, 1, 'sport', 'kr', 'Daelim Roadwin 250R', 560, 27, 'pertamax', 14, 2, 'Naked 249 cc V-twin lincah'],
    ['kr_daelim_citi', 2019, 1, '', 'kr', 'Daelim Citi Ace 125', 270, 45, 'pertamax', 5, 4, 'Motor bebek cub 125 cc andalan kurir & jasa antar Korea'],
    ['kr_daelim_q3', 2019, 1, '', 'kr', 'Daelim Q3 Advance 125', 320, 40, 'pertamax', 6, 6, 'Skutik 125 cc urban dengan bagasi luas'],
    ['kr_daelim_s3', 2019, 1, '', 'kr', 'Daelim S3 125', 340, 38, 'pertamax', 7, 6, 'Skutik retro 125 cc elegan pilihan wanita kota']
  ]);

  /* ================== INDEKS KENDARAAN PER NEGARA ================== */
  var BLOK = { jp: 'jp', kr: 'kr' };
  function dalamPasar(item, neg) {
    var p = item.pasar || [];
    return item.asal === neg || p.indexOf(neg) >= 0 || (g.KK_PASAR_KEND && p.indexOf(g.KK_PASAR_KEND.wilayahNegara(neg)) >= 0);
  }
  g.KK_KEND_NEGARA = {
    /* semua kendaraan yang diproduksi (asal) di negara tsb */
    produksi: function (neg) {
      return { mobil: N.mobil.filter(function (x) { return x.asal === neg; }), motor: N.motor.filter(function (x) { return x.asal === neg; }) };
    },
    /* semua kendaraan yang dijual resmi di negara tsb (stok lokal) */
    dijual: function (neg) {
      return { mobil: N.mobil.filter(function (x) { return dalamPasar(x, neg); }), motor: N.motor.filter(function (x) { return dalamPasar(x, neg); }) };
    },
    ringkas: function (neg) {
      var p = this.produksi(neg), d = this.dijual(neg);
      function ev(a) { return a.filter(function (x) { return x.bbm === 'listrik'; }).length; }
      return { negara: neg, produksiMobil: p.mobil.length, produksiMotor: p.motor.length, produksiEV: ev(p.mobil) + ev(p.motor), dijualMobil: d.mobil.length, dijualMotor: d.motor.length };
    }
  };
})(window);
