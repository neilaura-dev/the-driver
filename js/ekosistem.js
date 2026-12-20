/* ekosistem.js — Engine Ekosistem Kehidupan Realistis Indonesia (P60):
   Modular & ringan (simulasi ekonomi/sosial harian O(1), nol beban frame loop):
   1. Service Konter HP (Overheat, Ganti Baterai Ori/KW, LCD Retak)
   2. SLIK OJK (Kol 1–5) & Debt Collector + Notif Pembayaran Dekat
   3. Pegadaian (Gadai Emas / HP / BPKB & Tebus)
   4. Water Hammer Banjir 60cm (Motor matic mogok vs Trail/SUV kebal)
   5. Reputasi & Jejak Digital (Viral Baik vs Cancel Culture + Klarifikasi)
   6. Koneksi & Rekomendasi Ordal (Teman Hub >= 85%)
   7. Renovasi Rumah Bertahap (Kanopi, Pagar, Panel Surya 60%, Kolam Koi, Lantai 2)
   8. SPT Tahunan (Maret) & Pemutihan Pajak Kendaraan Daerah
   9. Pinjol Ilegal (Bunga 3%/hr + Sebar Data ke Semua Kontak jika telat!)
   10. Kesehatan Mental (Burnout), Gym, Berhenti Merokok (7-hr Sakau), & MCU
   11. Inflasi Tahunan (3–5%), Harga BBM Bulanan, & Macet/Demo Kota
   12. Peliharaan di Rumah + Lomba Burung Kicau Murai Batu
   13. Lelang Sitaan Bank / Pegadaian (Akhir Bulan, Bid vs NPC)
   14. Bisnis Kos-Kosan Pintu & Kontrakan (Passive Income + Drama Anak Kos)
   15. Orang Tua di Kampung, Kirim Uang, & Warisan Maksimal 2x (1x Ayah, 1x Ibu)
   16. Kerja Remote / Kapal Pesiar Gaji USD + Tabungan & Kurs USD Harian
   17. Modifikasi Kendaraan (Shockbreaker, Lampu BILED, Bore-Up, Cat Bodi)
   18. Pemilu Daerah/Nasional & Kenaikan UMK Tahunan
   19. Ganti Provider SIM & Kekuatan Sinyal Nyata (Kota vs Desa Pedalaman)
   20. Dana Pensiun DPLK & Mode Generasi ke-2 (Legacy Lanjut Sebagai Anak) */
(function (g) {
  'use strict';
  var N = g.KK_NYATA, KAL = g.KK_KAL, UANG = g.KK_UANG;
  function rp(n) { return 'Rp' + Math.round(n).toLocaleString('id-ID'); }
  function batas(v, a, b) { return Math.max(a == null ? 0 : a, Math.min(b == null ? 100 : b, v)); }

  /* ---------- Katalog Data Realistis P60 + P84 Kode Prefix Nomor HP Asli Seluruh Provider Indonesia ---------- */
  var PREFIX_PROVIDER = {
    telkomsel: ['0811', '0812', '0813', '0821', '0822', '0823', '0852', '0853'],
    byu: ['0851'],
    indosat: ['0814', '0815', '0816', '0855', '0856', '0857', '0858'],
    xl: ['0817', '0818', '0819', '0859', '0877', '0878'],
    axis: ['0831', '0832', '0833', '0838'],
    tri: ['0895', '0896', '0897', '0898', '0899'],
    smartfren: ['0881', '0882', '0883', '0884', '0885', '0886', '0887', '0888', '0889']
  };
  var PROVIDER_LIST = [
    { id: 'telkomsel', nama: 'Telkomsel (Simpati / Halo)', kode: '0811–0813 / 0821–0823 / 0852–0853', hargaMult: 1.28, kota: 4, kab: 4, desa: 3, ket: 'Sinyal 4G/5G terluas sampai desa pedalaman' },
    { id: 'indosat', nama: 'Indosat Ooredoo (IM3)', kode: '0814–0816 / 0855–0858', hargaMult: 1.0, kota: 4, kab: 3, desa: 2, ket: 'Seimbang, kencang di pusat kota & jalur utama' },
    { id: 'xl', nama: 'XL Axiata', kode: '0817–0819 / 0859 / 0877–0878', hargaMult: 1.05, kota: 4, kab: 3, desa: 2, ket: 'Stabil di kota & kabupaten, lumayan di pinggiran' },
    { id: 'axis', nama: 'AXIS', kode: '0831–0833 / 0838', hargaMult: 0.86, kota: 4, kab: 3, desa: 1, ket: 'Paket kuota ramah anak muda (jaringan XL)' },
    { id: 'tri', nama: 'Tri (3 Indonesia)', kode: '0895–0899', hargaMult: 0.78, kota: 4, kab: 2, desa: 1, ket: 'Kuota super hemat! Di desa kadang turun ke E' },
    { id: 'byu', nama: 'by.U Digital', kode: '0851', hargaMult: 0.92, kota: 4, kab: 3, desa: 2, ket: 'Kartu digital fleksibel (jaringan Telkomsel)' },
    { id: 'smartfren', nama: 'Smartfren', kode: '0881–0889', hargaMult: 0.72, kota: 3, kab: 2, desa: 0, ket: 'Unlimited hemat di kota, di pedalaman rawan 0 bar' }
  ];
  function buatNomorHp(providerId) {
    var pref = PREFIX_PROVIDER[providerId] || PREFIX_PROVIDER.telkomsel;
    var p = pref[Math.floor(Math.random() * pref.length)];
    var a = String(1000 + Math.floor(Math.random() * 9000));
    var b = String(1000 + Math.floor(Math.random() * 9000));
    return p + '-' + a + '-' + b;
  }

  var RENOVASI_LIST = [
    { id: 'kanopi', nama: 'Kanopi Carport Baja Ringan', harga: 8500000, nilaiTambah: 10000000, ket: 'Lindungi motor/mobil dari hujan & panas terik di rumah' },
    { id: 'pagar', nama: 'Pagar Besi Hollow Minimalis', harga: 12000000, nilaiTambah: 14000000, ket: 'Rumah jauh lebih aman & rapi (+keamanan lingkungan)' },
    { id: 'panel_surya', nama: 'Panel Surya Atap 2.200 Wp (PLTS)', harga: 28000000, nilaiTambah: 32000000, ket: 'Hemat pemakaian listrik PLN rumah hingga 60% selamanya!' },
    { id: 'kolam_koi', nama: 'Taman & Kolam Ikan Koi Teras', harga: 15000000, nilaiTambah: 18000000, ket: 'Menurunkan stres −10 setiap pagi & bikin keluarga makin betah' },
    { id: 'lantai2', nama: 'Renovasi Dak & Tambah Lantai 2', harga: 145000000, nilaiTambah: 195000000, ket: 'Nilai rumah melonjak +35%, tidur makin nyenyak & muat semua perabot' }
  ];
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) window.KK_SEJARAH.daftar(RENOVASI_LIST, ['harga', 'nilaiTambah'], 'harga'); /* P196: harga ikut tahun game */

  var HEWAN_LIST = [
    { id: 'kucing_kampung', nama: 'Kucing Kampung (Adopsi)', ikon: '🐱', harga: 50000, pakanMinggu: 45000, stresTurun: 6, bahagia: 4, lomba: false, ket: 'Lucu, manja & ramah kantong, meredakan penat di rumah' },
    { id: 'kucing_persia', nama: 'Kucing Persia Medium', ikon: '🐈', harga: 1800000, pakanMinggu: 120000, stresTurun: 10, bahagia: 8, lomba: false, ket: 'Bulu lebat menggemaskan, disukai pasangan & anak' },
    { id: 'anjing_jaga', nama: 'Anjing Pintar Penjaga Rumah', ikon: '🐕', harga: 2500000, pakanMinggu: 150000, stresTurun: 9, bahagia: 7, lomba: false, ket: 'Setia menemani olahraga pagi & menjaga pekarangan rumah' },
    { id: 'murai_batu', nama: 'Burung Murai Batu Medan Gacor', ikon: '🐦', harga: 3500000, pakanMinggu: 110000, stresTurun: 8, bahagia: 6, lomba: true, ket: 'Kicauan merdu & BISA IKUT Lomba Kicau akhir pekan (hadiah Rp1,5jt–Rp8jt!)' }
  ];
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) window.KK_SEJARAH.daftar(HEWAN_LIST, ['harga', 'pakanMinggu'], 'harga'); /* P196: harga ikut tahun game */

  var KOSAN_PAKET = [
    { id: 'kos5', nama: 'Bangun Kos-Kosan 5 Pintu', pintu: 5, modal: 165000000, sewaPintu: 850000, ket: '5 kamar kos · Passive income ~Rp4,25jt/bln otomatis tgl 1!' },
    { id: 'kos10', nama: 'Bangun Kos-Kosan 10 Pintu', pintu: 10, modal: 310000000, sewaPintu: 950000, ket: '10 kamar kos AC/kipas · Passive income ~Rp9,5jt/bln!' },
    { id: 'kos20', nama: 'Kos Eksklusif 20 Pintu (2 Lantai)', pintu: 20, modal: 680000000, sewaPintu: 1250000, ket: '20 kamar full AC · Passive income sultan ~Rp25jt/bln!' }
  ];
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) window.KK_SEJARAH.daftar(KOSAN_PAKET, ['modal', 'sewaPintu'], 'harga'); /* P196: harga ikut tahun game */

  var MODIF_PART = [
    { id: 'shock_ohlins',    nama: '🛞 Shockbreaker RCB / Öhlins',       hargaMotor: 2400000, hargaMobil: 6800000,  ket: 'Bantingan empuk anti-lubang · −55% aus suspensi & +rating penumpang!' },
    { id: 'lampu_biled',     nama: '💡 Lampu Utama BILED Proyektor',     hargaMotor: 1450000, hargaMobil: 3800000,  ket: 'Sorot terang tembus hujan/malam · umur lampu 2,5× lebih awet!' },
    { id: 'cvt_boreup',      nama: '⚡ Upgrade CVT / Remap ECU Harian',  hargaMotor: 1650000, hargaMobil: 4500000,  ket: 'Akselerasi lebih enteng & kecepatan jelajah lebih responsif +10%!' },
    { id: 'velg_forged',     nama: '⚙️ Velg Forged Racing Ringan',       hargaMotor: 1950000, hargaMobil: 11500000, ket: 'Bobot ringan · +3% lebih irit BBM & −18% aus kaki-kaki/spooring!' },
    { id: 'bbk_brembo',      nama: '🛑 Big Brake Kit (Brembo/AP)',       hargaMotor: 1750000, hargaMobil: 9500000,  ket: 'Rem super pakem · −45% aus kampas rem & −25% risiko insiden jalan!' },
    { id: 'knalpot_racing',  nama: '🔥 Knalpot Stainless Full System',   hargaMotor: 1350000, hargaMobil: 5800000,  ket: 'Tarikan atas lebih plong (+6 km/j top speed) & suara halus berkelas!' },
    { id: 'kaca_film_vkool', nama: '🕶️ Kaca Film V-Kool / 3M Ceramic',  hargaMotor: 0,       hargaMobil: 4200000,  mobilSaja: true, ket: 'Tolak panas UV −30% · kabin cepat sejuk & beban BBM AC lebih ringan!' },
    { id: 'peredam_kabin',   nama: '🔇 Peredam Suara Kabin Full Body',   hargaMotor: 0,       hargaMobil: 4800000,  mobilSaja: true, ket: 'Kabin senyap bebas bising aspal · +0.10 rating kenyamanan penumpang!' },
    { id: 'audio_hifi',      nama: '🔊 Audio Hi-Fi & Subwoofer JBL',     hargaMotor: 0,       hargaMobil: 6500000,  mobilSaja: true, ket: 'Hiburan audio premium · penumpang makin betah, +0.06 rating kenyamanan!' },
    { id: 'jok_kulit_vip',   nama: '🛋️ Jok Kulit Nappa / Captain Seat',  hargaMotor: 750000,  hargaMobil: 12500000, ket: 'Jok empuk anti pegal · +0.12 rating kenyamanan Travel & GoCar!' },
    { id: 'dashcam_adas',    nama: '📹 Dashcam 4K + Sensor ADAS',        hargaMotor: 950000,  hargaMobil: 4600000,  ket: 'Kamera bukti & radar jarak · −35% risiko insiden & tilang keliru!' },
    { id: 'roof_rack_box',   nama: '🧳 Roof Rack & Box Thule Touring',   hargaMotor: 1200000, hargaMobil: 7800000,  ket: '+3 slot ken BBM bagasi ekstra (+60 L) untuk perjalanan jauh lintas negara!' },
    { id: 'radiator_alu',    nama: '🌡️ Radiator Aluminium + Oil Cooler', hargaMotor: 1100000, hargaMobil: 5400000,  ket: 'Pendinginan mesin maksimal · −45% aus radiator, oli & transmisi!' },
    { id: 'filter_kn',       nama: '💨 Air Filter K&N + Busi Iridium',   hargaMotor: 680000,  hargaMobil: 2650000,  ket: 'Pembakaran efisien · +4% irit BBM & −50% aus filter udara/busi!' },
    { id: 'wiper_bosch',     nama: '🌧️ Wiper Frameless Bosch Aerotwin',  hargaMotor: 0,       hargaMobil: 950000,   mobilSaja: true, ket: 'Sapuan hujan jernih tanpa garis · umur karet wiper 2× lebih awet!' },
    { id: 'ppf_body',        nama: '🛡️ Paint Protection Film (PPF)',     hargaMotor: 2200000, hargaMobil: 16500000, ket: 'Pelindung cat anti kerikil & −35% laju kotor debu/hujan/lumpur!' }
  ];
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) window.KK_SEJARAH.daftar(MODIF_PART, ['hargaMotor', 'hargaMobil'], 'harga'); /* P196: harga ikut tahun game */
  var WARNA_CAT = [
    { id: 'standar', nama: 'Cat Pabrikan',   hex: null,      harga: 0 },
    { id: 'merah',   nama: 'Merah Ferrari',  hex: '#d32f2f', harga: 850000 },
    { id: 'biru',    nama: 'Biru Sapphire',  hex: '#1565c0', harga: 850000 },
    { id: 'hitam',   nama: 'Hitam Doft',     hex: '#1e242b', harga: 900000 },
    { id: 'putih',   nama: 'Putih Mutiara',  hex: '#f1f5f9', harga: 900000 },
    { id: 'silver',  nama: 'Silver Metalik', hex: '#cbd5e1', harga: 880000 },
    { id: 'titanium',nama: 'Abu Titanium',   hex: '#475569', harga: 900000 },
    { id: 'hijau',   nama: 'Hijau Emerald',  hex: '#166534', harga: 950000 },
    { id: 'kuning',  nama: 'Kuning Sport',   hex: '#eab308', harga: 950000 },
    { id: 'oranye',  nama: 'Oranye Lambo',   hex: '#ea580c', harga: 980000 },
    { id: 'ungu',    nama: 'Ungu Midnight',  hex: '#6d28d9', harga: 980000 },
    { id: 'bronze',  nama: 'Cokelat Bronze', hex: '#78512a', harga: 920000 }
  ];
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) window.KK_SEJARAH.daftar(WARNA_CAT, ['harga'], 'harga'); /* P196: harga ikut tahun game */

  function siapkan(S) {
    if (!S) return S;
    if (!S.eko) {
      var ortuBerada = Math.random() < 0.45;
      S.eko = {
        provider: 'telkomsel',
        reputasi: 68,
        suspendOjolSampai: -1,
        slikKol: 1,
        gadai: [],
        pinjol: null, /* { pokok, total, tempoHari, sebarData } */
        renovasi: {},
        hewan: [],
        pakanSampai: -1,
        lombaHari: -1,
        kosan: null, /* { pintu, sewaPintu, wifi, rusak, totalHasil } */
        ortu: {
          berada: ortuBerada,
          ayah: { nama: 'Ayah (Kampung)', usia: 57, hidup: true, warisanDiterima: false },
          ibu: { nama: 'Ibu (Kampung)', usia: 54, hidup: true, warisanDiterima: false },
          kirimBulan: -1,
          telpHari: -1
        },
        kursUsd: 16200,
        tabunganUsd: 0,
        usdSgd: 1.3,
        kursSgd: 12460,
        tabunganSgd: 0,
        usdMyr: 4.2,
        kursMyr: 3860,
        tabunganMyr: 0,
        tabunganBnd: 0,
        inflasi: 1.0,
        faktorBbm: 1.0,
        macetHari: -1,
        sptTahun: 0,
        pemiluTahun: 0,
        umkMult: 1.0,
        burnout: false,
        paru: 100,
        sakauSampai: -1,
        gymSampai: -1,
        gymHari: -1,
        pensiun: 0,
        lelang: null,
        ordalBonus: 0,
        ordalNama: ''
      };
    }
    var e = S.eko;
    if (!e.provider) e.provider = 'telkomsel';
    if (typeof e.reputasi !== 'number') e.reputasi = 68;
    if (!Array.isArray(e.gadai)) e.gadai = [];
    if (!e.renovasi) e.renovasi = {};
    if (!Array.isArray(e.hewan)) e.hewan = [];
    if (!e.ortu) e.ortu = { berada: true, ayah: { nama: 'Ayah', usia: 57, hidup: true, warisanDiterima: false }, ibu: { nama: 'Ibu', usia: 54, hidup: true, warisanDiterima: false }, kirimBulan: -1, telpHari: -1 };
    if (typeof e.kursUsd !== 'number') e.kursUsd = 16200;
    if (e.kursVersi !== 196) { e.kursVersi = 196; var uN = g.KK_SEJARAH && g.KK_SEJARAH.pasar ? g.KK_SEJARAH.pasar('usd', S.hari) : null; if (uN != null) { e.kursUsd = Math.round(uN / 10) * 10; e.kursSgd = Math.round(e.kursUsd / (e.usdSgd || 1.3) / 10) * 10; e.kursMyr = Math.round(e.kursUsd / (e.usdMyr || 4.2) / 10) * 10; } }
    if (typeof e.usdSgd !== 'number') e.usdSgd = 1.3;
    if (typeof e.kursSgd !== 'number') e.kursSgd = Math.round(e.kursUsd / e.usdSgd / 10) * 10;
    if (typeof e.tabunganSgd !== 'number') e.tabunganSgd = 0;
    if (typeof e.usdMyr !== 'number') e.usdMyr = 4.2;
    if (typeof e.kursMyr !== 'number') e.kursMyr = Math.round(e.kursUsd / e.usdMyr / 10) * 10;
    if (typeof e.tabunganMyr !== 'number') e.tabunganMyr = 0;
    if (typeof e.tabunganBnd !== 'number') e.tabunganBnd = 0;
    if (typeof e.inflasi !== 'number') e.inflasi = 1.0;
    if (typeof e.paru !== 'number') e.paru = 100;
    if (typeof e.pensiun !== 'number') e.pensiun = 0;
    if (S.hp && typeof S.hp.suhu !== 'number') S.hp.suhu = 34;
    if (typeof S.generasi !== 'number') S.generasi = 1;
    return e;
  }

  /* ---------- 1. Service HP & Overheat ---------- */
  function cekOverheatHp(S, dMenit) {
    var e = siapkan(S);
    if (!S.hp) return null;
    var j = dMenit / 60;
    var cas = !!S.hp.cas, ch = g.KK_DIRI && g.KK_DIRI.chargerAktif ? g.KK_DIRI.chargerAktif(S) : null;
    var narik = S.ojek && S.ojek.online && S.ojek.trip;
    var siangPanas = (S.menit % 1440) >= 660 && (S.menit % 1440) <= 930;
    var targetSuhu = 33 + (cas ? (ch && !ch.asli ? 9 : 5) : 0) + (narik ? (siangPanas ? 10 : 6) : 0) + (S.hp.pbPasang ? 4 : 0);
    S.hp.suhu = Math.round(((S.hp.suhu || 34) + (targetSuhu - (S.hp.suhu || 34)) * Math.min(1, j * 1.5)) * 10) / 10;
    if (S.hp.suhu >= 44 && S.gadget && S.gadget[S.hp.id]) {
      var stG = S.gadget[S.hp.id];
      stG.bh = Math.max(58, (stG.bh == null ? 100 : stG.bh) - 0.12 * j);
    }
    if (!S.hp.lcdRetak && narik && Math.random() < 0.0008 * j) {
      S.hp.lcdRetak = true;
      return '📱 HP sempat terlepas dari holder & LCD retak! Perbaiki di Ekosistem → Service HP.';
    }
    return null;
  }
  function serviceHp(S, jenis) {
    siapkan(S);
    if (!S.hp || !g.KK_DIRI) return 'HP tidak ditemukan.';
    var hm = g.KK_DIRI.hpAktif(S);
    var st = (S.gadget && S.gadget[hm.id]) || null;
    if (jenis === 'dingin') {
      S.hp.suhu = 32;
      return { ok: true, menit: 15, teks: '❄️ HP diistirahatkan 15 menit hingga dingin normal (32°C).' };
    }
    var skala = Math.max(1, Math.min(4, Math.round((hm.harga || 2000000) / 5000000)));
    var biaya = jenis === 'bat_ori' ? (320000 * skala) : jenis === 'bat_kw' ? (140000 * skala) : jenis === 'lcd_ori' ? (750000 * skala) : (350000 * skala);
    var ket = jenis === 'bat_ori' ? 'Ganti Baterai Original' : jenis === 'bat_kw' ? 'Ganti Baterai OEM/KW' : jenis === 'lcd_ori' ? 'Ganti LCD Original' : 'Ganti LCD OEM';
    var by = UANG.bayarPilihan(S, biaya, 'Service HP: ' + ket + ' (' + hm.nama + ')', S._metodeBayar || 'bank');
    if (by !== true) return by;
    if (!st && S.gadget) { S.gadget[hm.id] = { id: hm.id, dibeli: S.hari, pakai: 0, hargaBeli: hm.harga, bh: 100 }; st = S.gadget[hm.id]; }
    if (jenis === 'bat_ori' && st) st.bh = 100;
    else if (jenis === 'bat_kw' && st) st.bh = 91;
    else { S.hp.lcdRetak = false; }
    S.hp.suhu = 33;
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + biaya;
    return { ok: true, menit: 45, teks: '🔧 Service Konter HP selesai: ' + ket + ' (' + rp(biaya) + ')! ' + (jenis.indexOf('bat_') === 0 ? 'Battery Health kini ' + Math.round(st.bh) + '%.' : 'Layar mulus kembali!') };
  }

  /* ---------- 2. SLIK OJK (Kol 1–5) & Daftar Notif Pembayaran Dekat ---------- */
  function hitungSlik(S) {
    var e = siapkan(S), tgk = 0, rincian = [];
    if (S.kk && ((S.kk.denda || 0) > 0 || S.kk.status === 'blokir')) { tgk += (S.kk.tagihan || 0) + (S.kk.denda || 0); rincian.push('Kartu Kredit'); }
    if (S.paylater && (S.paylater.denda || 0) > 0) { tgk += (S.paylater.tagihan || 0) + (S.paylater.denda || 0); rincian.push('PayLater'); }
    if (S.kur && (S.kur.tunggakan || 0) > 0) { tgk += S.kur.tunggakan; rincian.push('KUR'); }
    (S.armadaMotor || (S.motor ? [S.motor] : [])).forEach(function (m) { if (m && m.kredit && m.kredit.tunggakan > 0) { tgk += m.kredit.tunggakan; rincian.push('Leasing Motor'); } });
    (S.armadaMobil || (S.mobil ? [S.mobil] : [])).forEach(function (m) { if (m && m.kredit && m.kredit.tunggakan > 0) { tgk += m.kredit.tunggakan; rincian.push('Leasing Mobil'); } });
    if (e.pinjol && S.hari > e.pinjol.tempoHari) { tgk += e.pinjol.total; rincian.push('Pinjol Ilegal'); }
    var kol = tgk === 0 ? 1 : tgk < 1500000 ? 2 : tgk < 5000000 ? 3 : tgk < 15000000 ? 4 : 5;
    e.slikKol = kol;
    var label = ['', 'Kol 1 · Lancar (Sangat Baik)', 'Kol 2 · Dalam Perhatian Khusus', 'Kol 3 · Kurang Lancar (Kredit Ditolak)', 'Kol 4 · Diragukan (Teror Tagihan)', 'Kol 5 · Macet (Kunjungan DC!)'][kol];
    return { kol: kol, label: label, totalTunggakan: tgk, rincian: rincian };
  }
  function notifBayarDekat(S) {
    var e = siapkan(S), out = [];
    var t = KAL.tgl(S.hari), d = t.d;
    /* PayLater jatuh tempo tgl 5 */
    if (S.paylater && (S.paylater.tagihan || 0) > 0) {
      var hPl = (5 - d + 30) % 30;
      if (hPl <= 4 || (S.paylater.denda || 0) > 0) out.push({ app: 'paylater', kritis: (S.paylater.denda || 0) > 0 || hPl <= 1, teks: '🧾 PayLater ' + rp(S.paylater.tagihan + (S.paylater.denda || 0)) + (hPl === 0 ? ' (Hari ini!)' : ' (H-' + hPl + ')') });
    }
    /* Pinjol Ilegal */
    if (e.pinjol) {
      var sisaPj = e.pinjol.tempoHari - S.hari;
      out.push({ app: 'dunia', kritis: sisaPj <= 1, teks: '☠️ Pinjol ' + rp(e.pinjol.total) + (sisaPj < 0 ? ' (TELAT ' + Math.abs(sisaPj) + 'hr!)' : ' (H-' + sisaPj + ')') });
    }
    /* Pegadaian mendekati jatuh tempo (hindari fungsi ganda: SPT & Pemutihan cukup di menu Ekosistem/Garasi) */
    (e.gadai || []).forEach(function (gd) {
      var sg = gd.tempoHari - S.hari;
      if (sg <= 5) out.push({ app: 'dunia', kritis: sg <= 1, teks: '⚖️ Tebus Gadai ' + gd.nama.split(' ')[0] + ' (' + (sg <= 0 ? 'Jatuh Tempo!' : 'H-' + sg) + ')' });
    });
    return out;
  }

  /* ---------- 3. Pegadaian (Gadai Emas / HP / BPKB) ---------- */
  function gadaiBarang(S, jenis, id) {
    var e = siapkan(S);
    var nama = '', nilaiTaksir = 0;
    if (jenis === 'emas') {
      var inv = S.invest && S.invest.milik && S.invest.milik.emas_antam;
      if (!inv || inv.qty <= 0) return 'Belum memiliki Emas Antam untuk digadaikan.';
      var hEmas = g.KK_HIDUP ? g.KK_HIDUP.hargaInvest(S, 'emas_antam') : 860000;
      nilaiTaksir = hEmas * inv.qty;
      nama = 'Emas Antam (' + inv.qty + '×0,5g)';
      delete S.invest.milik.emas_antam;
    } else if (jenis === 'hp') {
      if (!S.gadget || !S.gadget[id] || S.hp.id === id) return 'Pilih HP cadangan (bukan HP yang sedang dipakai) untuk digadaikan.';
      var gm = g.KK_DIRI && g.KK_DIRI.gadgetModel(id);
      nilaiTaksir = g.KK_DIRI ? g.KK_DIRI.nilaiJualGadget(S, id) : 1500000;
      nama = gm ? gm.nama : id;
      var backup = S.gadget[id];
      delete S.gadget[id];
      e.gadai.push({ jenis: 'hp', id: id, nama: nama, backup: backup, cair: Math.round(nilaiTaksir * 0.8 / 5000) * 5000, mulai: S.hari, tempoHari: S.hari + 30 });
    } else if (jenis === 'bpkb_motor') {
      if (!S.motor || S.motor.kredit) return 'Butuh motor lunas (BPKB di tangan) untuk digadaikan.';
      if (e.gadai.some(function (x) { return x.jenis === 'bpkb_motor'; })) return 'BPKB motor utama sedang digadaikan.';
      nilaiTaksir = Math.round((S.motor.harga || 20000000) * 0.65);
      nama = 'BPKB ' + S.motor.nama;
    } else return 'Jenis gadai tidak dikenal.';
    var cair = Math.round(nilaiTaksir * 0.8 / 5000) * 5000;
    if (jenis !== 'hp') e.gadai.push({ jenis: jenis, id: id || jenis, motorId: jenis === 'bpkb_motor' ? (S.motor && S.motor.id) : null, nama: nama, qtyEmas: jenis === 'emas' ? Math.round(nilaiTaksir / (g.KK_HIDUP ? g.KK_HIDUP.hargaInvest(S, 'emas_antam') : 860000)) : 0, cair: cair, mulai: S.hari, tempoHari: S.hari + 30 });
    S.bank.saldo += cair;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Pegadaian: Gadai ' + nama, jml: cair });
    return { ok: true, cair: cair, teks: '⚖️ ' + nama + ' digadaikan di Pegadaian! Dana cair ' + rp(cair) + ' ke rekening (tebus dlm 30 hari, sewa modal 2,4%).' };
  }
  function nilaiTebusGadai(S, gd) {
    var lama = Math.max(1, S.hari - (gd.mulai || S.hari));
    var blok15 = Math.max(1, Math.ceil(lama / 15));
    return Math.round(gd.cair * (1 + 0.012 * blok15) / 5000) * 5000;
  }
  function tebusGadai(S, idx) {
    var e = siapkan(S), gd = e.gadai[+idx];
    if (!gd) return 'Data gadai tidak ditemukan.';
    var tebus = nilaiTebusGadai(S, gd);
    var by = UANG.bayarPilihan(S, tebus, 'Tebus Pegadaian: ' + gd.nama, S._metodeBayar || 'bank');
    if (by !== true) return by;
    if (gd.jenis === 'hp' && gd.backup) { S.gadget = S.gadget || {}; S.gadget[gd.id] = gd.backup; }
    else if (gd.jenis === 'emas') {
      S.invest = S.invest || { milik: {}, harga: {} };
      var q = Math.max(1, gd.qtyEmas || 1);
      S.invest.milik.emas_antam = { qty: ((S.invest.milik.emas_antam && S.invest.milik.emas_antam.qty) || 0) + q, modal: gd.cair };
    }
    e.gadai.splice(+idx, 1);
    return { ok: true, teks: '✅ ' + gd.nama + ' berhasil ditebus (' + rp(tebus) + ') & kembali ke tanganmu!' };
  }

  /* ---------- 4. Water Hammer Banjir 60cm ---------- */
  function cekBanjirMogok(S, mode) {
    var cw = g.KK_DUNIA && g.KK_DUNIA.infoCuacaSekarang ? g.KK_DUNIA.infoCuacaSekarang(S) : null;
    if (!cw || (cw.banjirCm || 0) < 45) return null;
    if (mode === 'mobil') {
      var mb = S.mobil;
      if (!mb || mb.bentuk === 'suv' || mb.bentuk === 'pikap') return null; /* SUV & Pikap tinggi kebal banjir 60cm! */
      if (Math.random() < 0.08) {
        mb.mogokAir = true;
        return '🌊 WATER HAMMER! Mobil rendah ' + mb.nama + ' mogok terendam banjir ' + cw.banjirCm + ' cm! Kuras mesin di Garasi (SUV/Pikap kebal banjir).';
      }
      return null;
    }
    var mt = S.motor;
    if (!mt) return null;
    var mm = (N.motor || []).filter(function (x) { return x.id === mt.id; })[0];
    if ((mm && mm.kuat) || /klx|crf|wr155/i.test(mt.id || '')) return null; /* Motor Trail kebal banjir 60cm! */
    if (Math.random() < 0.14) {
      mt.mogokAir = true;
      return '🌊 MOTOR MOGOK KENA BANJIR ' + cw.banjirCm + ' cm! Filter & oli kemasukan air (Water Hammer). Kuras mesin di Garasi (Motor Trail KLX/CRF kebal banjir!).';
    }
    return null;
  }
  function kurasMesinAir(S, jenis) {
    var knd = jenis === 'mobil' ? S.mobil : S.motor;
    if (!knd || !knd.mogokAir) return 'Kendaraan tidak sedang mogok banjir.';
    var biaya = jenis === 'mobil' ? 1450000 : 285000;
    var by = UANG.bayarPilihan(S, biaya, 'Bengkel Kuras Mesin Banjir (' + knd.nama + ')', S._metodeBayar || 'bank');
    if (by !== true) return by;
    knd.mogokAir = false;
    S.hariIni.bengkel = (S.hariIni.bengkel || 0) + biaya;
    return { ok: true, menit: 60, teks: '🔧 Mesin ' + knd.nama + ' selesai dikuras & ganti oli baru (' + rp(biaya) + '). Siap jalan lagi!' };
  }

  /* ---------- 5. Reputasi Digital & Klarifikasi ---------- */
  function klarifikasiSosmed(S) {
    var e = siapkan(S);
    if (e.reputasi >= 70 && S.hari > (e.suspendOjolSampai || -1)) return 'Reputasi digitalmu sedang baik (' + e.reputasi + '/100).';
    e.reputasi = Math.min(100, e.reputasi + 18);
    if (e.suspendOjolSampai > S.hari) e.suspendOjolSampai = S.hari;
    S.sosmedFeed = S.sosmedFeed || [];
    S.sosmedFeed.unshift({ hari: S.hari, plat: 'ig', penulis: S.namaPemain || 'Kamu', teks: '🙏 Video klarifikasi & permohonan maaf tulus. Terima kasih dukungannya warga!', suka: 140 });
    return { ok: true, menit: 30, teks: '📹 Video klarifikasi diterima positif! Reputasi naik ke ' + e.reputasi + '/100.' };
  }

  /* ---------- 6. Koneksi & Rekomendasi Ordal (Teman Hub >= 85%) ---------- */
  function infoOrdal(S) {
    var e = siapkan(S);
    var kuat = (S.teman || []).filter(function (t) { return (t.hubungan || 0) >= 85 && /Bank|RS|Kantor|Pengusaha|HRD|Akuntan|Programmer/i.test(t.kerja || ''); });
    return { daftar: kuat, aktif: e.ordalBonus > 0, nama: e.ordalNama || '', bonusPersen: Math.round((e.ordalBonus || 0) * 100) };
  }
  function mintaRekomendasi(S, temanId) {
    var e = siapkan(S);
    var tm = (S.teman || []).filter(function (x) { return x.id === temanId; })[0];
    if (!tm || (tm.hubungan || 0) < 85) return 'Butuh teman dengan hubungan minimal 85% untuk meminta surat rekomendasi / jalur ordal.';
    e.ordalBonus = 0.10;
    e.ordalNama = tm.nama + ' (' + (tm.kerja || 'Relasi') + ')';
    return { ok: true, teks: '🤝 ' + tm.nama + ' memberikan Surat Rekomendasi! Gaji pekerjaan kantoran naik +10% & lebih mudah lolos seleksi.' };
  }

  /* ---------- 7. Renovasi Rumah Bertahap ---------- */
  function beliRenovasi(S, id) {
    var e = siapkan(S);
    if (!S.rumah || S.rumah.jenis !== 'rumah') return 'Renovasi hanya untuk rumah milik sendiri (beli rumah dulu di APK Properti).';
    var rv = RENOVASI_LIST.filter(function (x) { return x.id === id; })[0];
    if (!rv) return 'Renovasi tidak dikenal.';
    if (e.renovasi[id]) return rv.nama + ' sudah terpasang di rumahmu.';
    var by = UANG.bayarPilihan(S, rv.harga, 'Renovasi Rumah: ' + rv.nama, S._metodeBayar || 'bank');
    if (by !== true) return by;
    e.renovasi[id] = { hari: S.hari, harga: rv.harga };
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + rv.harga;
    return { ok: true, menit: 120, teks: '🏡 Renovasi ' + rv.nama + ' selesai (' + rp(rv.harga) + ')! ' + rv.ket };
  }
  function faktorHematPln(S) {
    var e = siapkan(S);
    return (S.rumah && S.rumah.jenis === 'rumah' && e.renovasi && e.renovasi.panel_surya) ? 0.40 : 1.0;
  }

  /* ---------- 8. SPT Tahunan & Pemutihan Pajak ---------- */
  function pemutihanAktif(S) {
    var t = KAL.tgl(S.hari || 0);
    return (t.m === 5 || t.m === 11) && t.d <= 20;
  }
  function laporSpt(S) {
    var e = siapkan(S), t = KAL.tgl(S.hari);
    if (e.sptTahun === t.y) return 'SPT Tahunan ' + t.y + ' sudah dilaporkan.';
    e.sptTahun = t.y;
    e.reputasi = Math.min(100, e.reputasi + 4);
    return { ok: true, menit: 20, teks: '📄 Lapor SPT Tahunan ' + t.y + ' (e-Filing DJP) selesai! Catatan pajak bersih & reputasi naik.' };
  }

  /* ---------- 9. Pinjol Ilegal (Jebakan Realistis) ---------- */
  function pinjamPinjol(S, nominal) {
    var e = siapkan(S);
    if (e.pinjol) return 'Kamu masih punya tanggungan Pinjol Ilegal aktif (' + rp(e.pinjol.total) + '). Lunasi dulu!';
    nominal = Math.max(500000, Math.min(5000000, Math.round(+nominal || 1000000)));
    var cair = Math.round(nominal * 0.85); /* potongan admin gila 15% di awal */
    e.pinjol = { pokok: nominal, total: nominal, mulai: S.hari, tempoHari: S.hari + 7, sebarData: false };
    S.bank.saldo += cair;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Dana Cepat Pinjol Ilegal (potong admin 15%)', jml: cair });
    return { ok: true, teks: '☠️ Pinjol Ilegal cair ' + rp(cair) + ' (tagihan ' + rp(nominal) + ', bunga 3%/hari, jatuh tempo 7 hari!). TELAT 1 HARI = SEBAR DATA KE SEMUA KONTAK!' };
  }
  function lunasPinjol(S) {
    var e = siapkan(S);
    if (!e.pinjol) return 'Tidak ada pinjaman Pinjol Ilegal.';
    var tot = e.pinjol.total;
    var by = UANG.bayarPilihan(S, tot, 'Pelunasan Pinjol Ilegal', S._metodeBayar || 'bank');
    if (by !== true) return by;
    e.pinjol = null;
    if (g.KK_HIDUP) g.KK_HIDUP.ubahStres(S, -20);
    return { ok: true, teks: '✅ Pinjol Ilegal lunas (' + rp(tot) + ')! Teror & bunga mencekik berhenti.' };
  }

  /* ---------- 10. Kesehatan Mental, Gym, Berhenti Merokok, & MCU ---------- */
  var GYM_BAGIAN = ['lengan', 'dada', 'bahu', 'perut', 'paha', 'pinggul'];
  /* P112: sumber tunggal progres gym = S.eko.gymFokus (tidak pernah dibangun ulang); tampilan hanya cermin untuk gambar */
  function fokusGym(S) {
    if (!S || !S.eko) return null;
    var tp = S.profil && S.profil.tampilan;
    if (!S.eko.gymFokus) {
      S.eko.gymFokus = (tp && tp.gymFokus) || {};
    }
    var f = S.eko.gymFokus;
    GYM_BAGIAN.forEach(function (k) { if (typeof f[k] !== 'number') f[k] = 0; });
    if (tp) tp.gymFokus = f;
    return f;
  }
  function staminaMaks(S) {
    var f = fokusGym(S), rata = 0;
    if (f) GYM_BAGIAN.forEach(function (k) { rata += Math.max(0, Math.min(1, f[k] || 0)); });
    return 100 + 200 * (rata / GYM_BAGIAN.length);
  }
  function daftarGym(S) {
    var e = siapkan(S), biaya = 350000;
    var by = UANG.bayarPilihan(S, biaya, 'Membership Gym Bulanan', S._metodeBayar || 'bank');
    if (by !== true) return by;
    e.gymSampai = Math.max(S.hari, e.gymSampai || S.hari) + 30;
    e.gymAuto = true;
    return { ok: true, teks: '🏋️ Member Gym aktif 30 hari (' + rp(biaya) + ')! Perpanjangan otomatis bulanan (autodebit bank) aktif — bisa dibatalkan kapan saja.' };
  }
  function toggleAutoGym(S) {
    var e = siapkan(S);
    if ((e.gymSampai || -1) < S.hari) return 'Membership Gym tidak sedang aktif.';
    if (typeof e.gymAuto !== 'boolean') e.gymAuto = true;
    e.gymAuto = !e.gymAuto;
    return {
      ok: true,
      aktif: e.gymAuto,
      teks: e.gymAuto
        ? '🔄 Perpanjangan otomatis Gym bulanan diaktifkan kembali (autodebit Rp350.000 saat masa habis).'
        : '⏹️ Perpanjangan otomatis Gym dibatalkan. Membership akan berhenti setelah masa aktif habis tanpa memotong saldo bank.'
    };
  }
  function latihanGym(S, bagian) {
    var e = siapkan(S), tp = S.profil && S.profil.tampilan;
    if ((e.gymSampai || -1) < S.hari) return 'Belum daftar membership Gym (Rp350rb/bln).';
    fokusGym(S);
    if (e.gymHari === S.hari) return 'Kamu sudah latihan Gym hari ini.';
    if (GYM_BAGIAN.indexOf(bagian) < 0 || !tp) return 'Pilih bagian tubuh yang mau dilatih dulu.';
    e.gymHari = S.hari;
    e.gymTerakhir = S.hari;
    tp.gymFokus[bagian] = Math.min(1, tp.gymFokus[bagian] + 0.05);
    e.burnout = false;
    e.paru = Math.min(100, e.paru + 5);
    S.diri.stamina = batas((S.diri.stamina || 60) - 12, 0, staminaMaks(S));
    S.diri.kesehatan = batas((S.diri.kesehatan || 80) + 12);
    if (g.KK_HIDUP) g.KK_HIDUP.ubahStres(S, -24);
    return { ok: true, menit: 60, teks: '🏋️ Latihan ' + bagian + ' 1 jam! Otot ' + bagian + ' naik ke ' + Math.round(tp.gymFokus[bagian] * 100) + '%, stamina maks ' + Math.round(staminaMaks(S)) + '%.' };
  }
  function mulaiBerhentiRokok(S) {
    var e = siapkan(S);
    if (e.sakauSampai >= S.hari) return 'Sedang menjalani program Berhenti Merokok (sisa ' + (e.sakauSampai - S.hari + 1) + ' hari).';
    if (S.rokok) { S.rokok.pola = 'off'; S.rokok.autoBeli = false; }
    e.sakauSampai = S.hari + 7;
    return { ok: true, teks: '🚭 Program Berhenti Merokok 7 hari dimulai! Lewati fase sakau seminggu untuk memulihkan paru-paru 100%.' };
  }
  function medicalCheckup(S) {
    var e = siapkan(S), biaya = 650000;
    var by = UANG.bayarPilihan(S, biaya, 'Medical Check-Up Lengkap RS', S._metodeBayar || 'bank');
    if (by !== true) return by;
    e.burnout = false;
    S.diri.kesehatan = 100;
    S.diri.sakit = null;
    e.paru = Math.min(100, e.paru + 15);
    return { ok: true, menit: 90, teks: '🩺 Medical Check-Up selesai (' + rp(biaya) + ')! Kesehatan 100%, paru-paru ' + e.paru + '%, burnout pulih.' };
  }

  /* ---------- 12. Peliharaan & Lomba Burung Kicau ---------- */
  function beliHewan(S, id) {
    var e = siapkan(S), h = HEWAN_LIST.filter(function (x) { return x.id === id; })[0];
    if (!h) return 'Hewan tidak ditemukan.';
    if (e.hewan.some(function (x) { return x.id === id; })) return 'Kamu sudah memelihara ' + h.nama + '.';
    var by = UANG.bayarPilihan(S, h.harga, 'Peliharaan: ' + h.nama, S._metodeBayar || 'bank');
    if (by !== true) return by;
    e.hewan.push({ id: h.id, nama: h.nama, ikon: h.ikon, vaksin: S.hari + 180, lomba: h.lomba });
    if (e.pakanSampai < S.hari) e.pakanSampai = S.hari + 7;
    return { ok: true, teks: h.ikon + ' ' + h.nama + ' kini tinggal di rumahmu! Stres harian berkurang & keluarga makin senang.' };
  }
  function beliPakanHewan(S) {
    var e = siapkan(S);
    if (!e.hewan.length) return 'Belum punya hewan peliharaan.';
    var biaya = e.hewan.reduce(function (t, x) { var m = HEWAN_LIST.filter(function (a) { return a.id === x.id; })[0]; return t + (m ? m.pakanMinggu : 60000); }, 0) * 4;
    var by = UANG.bayarPilihan(S, biaya, 'Pakan & Vaksin Hewan Peliharaan (1 bulan)', S._metodeBayar || 'dompet');
    if (by !== true) return by;
    e.pakanSampai = Math.max(S.hari, e.pakanSampai || S.hari) + 30;
    return { ok: true, teks: '🐾 Stok pakan & vitamin peliharaan aman untuk 30 hari (' + rp(biaya) + ')!' };
  }
  function lombaBurung(S) {
    var e = siapkan(S);
    if (!e.hewan.some(function (x) { return x.id === 'murai_batu'; })) return 'Harus memelihara Burung Murai Batu Medan untuk ikut Lomba Kicau!';
    if (e.lombaHari === S.hari) return 'Sudah ikut Lomba Kicau hari ini.';
    var daftar = 200000;
    var by = UANG.bayarPilihan(S, daftar, 'Tiket Lomba Kicau Murai Batu', S._metodeBayar || 'dompet');
    if (by !== true) return by;
    e.lombaHari = S.hari;
    var r = Math.random();
    if (r < 0.22) {
      var h1 = 6500000; S.uang.dompet = (S.uang.dompet || 0) + h1;
      return { ok: true, menit: 120, teks: '🏆 JUARA 1 LOMBA KICAU MURAI BATU! Trofi + hadiah tunai ' + rp(h1) + '!' };
    }
    if (r < 0.52) {
      var h2 = 2200000; S.uang.dompet = (S.uang.dompet || 0) + h2;
      return { ok: true, menit: 120, teks: '🥈 JUARA 2/3 Lomba Kicau Murai Batu! Dapat hadiah tunai ' + rp(h2) + '!' };
    }
    return { ok: true, menit: 120, teks: '🐦 Murai Batumu tampil gagah di gantangan tapi belum masuk podium 3 besar. Latih lagi minggu depan!' };
  }

  /* ---------- 13. Lelang Sitaan Bank / Pegadaian ---------- */
  function daftarLelang(S) {
    var e = siapkan(S), t = KAL.tgl(S.hari || 0), blnKey = t.y * 12 + t.m;
    if (e.lelang && e.lelang.bln === blnKey) return e.lelang.items;
    var items = [
      { id: 'lel_emas', jenis: 'emas', qty: 5, nama: 'Lelang Emas Antam 2,5 gr (Sitaan Pegadaian)', pasar: 4300000, bid: 2850000, terjual: false },
      { id: 'lel_hp', jenis: 'hp', hpId: 's25ultra', nama: 'Lelang Samsung S25 Ultra (Sitaan Bank)', pasar: 22999000, bid: 14500000, terjual: false },
      { id: 'lel_mtr', jenis: 'motor', motorId: 'nmax', nama: 'Lelang Yamaha NMAX 155 (Tarik Leasing)', pasar: 32175000, bid: 19800000, terjual: false },
      { id: 'lel_mbl', jenis: 'mobil', mobilId: 'avanza', nama: 'Lelang Toyota Avanza (Sitaan Bank)', pasar: 244200000, bid: 148000000, terjual: false }
    ];
    e.lelang = { bln: blnKey, items: items };
    return items;
  }
  function ikutBidLelang(S, idx) {
    var items = daftarLelang(S), it = items[+idx];
    if (!it || it.terjual) return 'Lot lelang sudah terjual.';
    if (Math.random() < 0.35) {
      it.bid = Math.round(it.bid * 1.12 / 50000) * 50000;
      return '🔨 Peserta NPC lain menaikkan tawaran! Harga bid saat ini naik ke ' + rp(it.bid) + '. Coba bid lagi!';
    }
    var by = UANG.bayarPilihan(S, it.bid, 'Menang Lelang Bank: ' + it.nama, S._metodeBayar || 'bank');
    if (by !== true) return by;
    it.terjual = true;
    if (it.jenis === 'emas') {
      S.invest = S.invest || { milik: {}, harga: {} };
      var curE = S.invest.milik.emas_antam || { qty: 0, modal: 0 };
      curE.qty += it.qty; curE.modal += it.bid; S.invest.milik.emas_antam = curE;
    } else if (it.jenis === 'hp') {
      S.gadget = S.gadget || {};
      S.gadget[it.hpId] = { id: it.hpId, dibeli: S.hari, pakai: 0, hargaBeli: it.bid, bh: 94 };
    } else {
      /* nilai aset langsung masuk rekening hasil balik nama / jual cepat atau tambah modal */
      var untung = Math.round((it.pasar * 0.85) - it.bid);
      S.bank.saldo += Math.round(it.pasar * 0.85);
      S.bank.mutasi.unshift({ n: S.hari, ket: 'Flipping Lelang Bank (' + it.nama + ')', jml: Math.round(it.pasar * 0.85) });
      return { ok: true, teks: '🔨 MENANG LELANG ' + it.nama + ' (' + rp(it.bid) + ') & langsung terjual cepat di pasar profit +' + rp(Math.max(0, untung)) + '!' };
    }
    return { ok: true, teks: '🔨 MENANG LELANG! ' + it.nama + ' berhasil dimenangkan seharga ' + rp(it.bid) + ' (hemat ' + rp(it.pasar - it.bid) + ')!' };
  }

  /* ---------- 14. Bisnis Kos-Kosan Pintu & Kontrakan (P246 Poin 7: Manajemen Mendalam + Kas Tertahan + Okupansi Dinamis) ---------- */
  function pastikanKosan(k) {
    if (!k) return null;
    if (typeof k.kas !== 'number' || isNaN(k.kas)) k.kas = 0;
    if (k.terisi == null) k.terisi = Math.max(1, Math.min(k.pintu, Math.round(k.pintu * 0.4)));
    if (!k.fasilitas) k.fasilitas = { wifi: !!k.wifi, ac: false, cctv: false, parkir: false, dapur: false };
    if (k.wifi) k.fasilitas.wifi = true;
    if (k.kebersihan == null) k.kebersihan = 85;
    if (k.penjaga == null) k.penjaga = 0;
    if (k.promoBulan == null) k.promoBulan = 0;
    if (!k.riwayat) k.riwayat = [];
    if (k.hargaWajar == null) k.hargaWajar = k.sewaPintu || 850000;
    return k;
  }
  function hargaWajarKosan(k) {
    pastikanKosan(k);
    var base = k.hargaWajar || 850000;
    var f = k.fasilitas || {};
    var mult = 1 + (f.wifi ? 0.14 : 0) + (f.ac ? 0.35 : 0) + (f.cctv ? 0.08 : 0) + (f.parkir ? 0.1 : 0) + (f.dapur ? 0.1 : 0);
    return Math.round((base * mult) / 25000) * 25000;
  }
  function bangunKosan(S, paketId) {
    var e = siapkan(S), pk = KOSAN_PAKET.filter(function (x) { return x.id === paketId; })[0];
    if (!pk) return 'Paket kos-kosan tidak ditemukan.';
    var by = UANG.bayarPilihan(S, pk.modal, 'Bangun Properti Sewa: ' + pk.nama, S._metodeBayar || 'bank');
    if (by !== true) return by;
    if (!e.kosan) {
      /* Baru dibangun: kamar mulai dari 0–1 terisi dulu! Pemain harus atur harga, pasang fasilitas & promo agar ramai */
      e.kosan = pastikanKosan({
        pintu: pk.pintu, terisi: 0, sewaPintu: pk.sewaPintu, hargaWajar: pk.sewaPintu,
        wifi: false, rusak: false, kas: 0, totalHasil: 0, kebersihan: 100, penjaga: 0, promoBulan: 0,
        fasilitas: { wifi: false, ac: pk.id === 'kos20', cctv: false, parkir: false, dapur: false },
        riwayat: []
      });
    } else {
      pastikanKosan(e.kosan);
      e.kosan.pintu += pk.pintu;
      e.kosan.hargaWajar = Math.max(e.kosan.hargaWajar || 850000, pk.sewaPintu);
    }
    return { ok: true, teks: '🏘️ ' + pk.nama + ' selesai dibangun (' + e.kosan.pintu + ' pintu)! Atur tarif sewa, fasilitas & promosi di menu Kelola Kos untuk mulai menerima penghuni.' };
  }
  function kelolaKosan(S, aksi, val) {
    var e = siapkan(S);
    if (!e.kosan) return 'Belum memiliki usaha Kos-kosan.';
    var k = pastikanKosan(e.kosan);
    if (aksi === 'tarikBank' || aksi === 'tarikDompet') {
      var j = Math.round(k.kas || 0);
      if (j <= 0) return 'Kas Kos-kosan masih Rp0.';
      k.kas = 0;
      if (aksi === 'tarikDompet') {
        S.uang = S.uang || { kecil: 0, besar: 0, dompet: 0 };
        S.uang.dompet = (S.uang.dompet || 0) + j;
        return { ok: true, teks: '💵 Kas Kos-kosan ' + rp(j) + ' diambil ke dompet pribadi.' };
      }
      S.bank.saldo += j;
      S.bank.mutasi.unshift({ n: S.hari, ket: 'Tarik Kas Usaha Kos-kosan', jml: j });
      return { ok: true, teks: '🏦 Kas Kos-kosan ' + rp(j) + ' disetor ke rekening bank.' };
    }
    if (aksi === 'sewa') {
      k.sewaPintu = Math.max(300000, Math.min(4000000, (k.sewaPintu || 850000) + (+val || 0) * 50000));
      return { ok: true, teks: '💰 Tarif sewa diatur ke ' + rp(k.sewaPintu) + '/kamar/bln (Wajar fasilitas: ~' + rp(hargaWajarKosan(k)) + ').' };
    }
    if (aksi === 'wifi' || aksi === 'ac' || aksi === 'cctv' || aksi === 'parkir' || aksi === 'dapur') {
      if (k.fasilitas[aksi]) return 'Fasilitas ini sudah terpasang di kos.';
      var biayaMap = { wifi: 3500000, ac: 3200000 * Math.min(k.pintu, 10), cctv: 2500000, parkir: 6000000, dapur: 4500000 };
      var namaMap = { wifi: 'WiFi Mesh Fiber', ac: 'AC Semua Kamar', cctv: 'CCTV Keamanan 24 Jam', parkir: 'Kanopi Parkir Motor/Mobil', dapur: 'Dapur Bersama & Kulkas' };
      var biayaF = g.KK_HARGA ? g.KK_HARGA(S, biayaMap[aksi]) : biayaMap[aksi];
      var byF = UANG.bayarPilihan(S, biayaF, 'Fasilitas Kos: ' + namaMap[aksi], S._metodeBayar || 'bank');
      if (byF !== true) return byF;
      k.fasilitas[aksi] = true;
      if (aksi === 'wifi') k.wifi = true;
      return { ok: true, teks: '✨ ' + namaMap[aksi] + ' terpasang! Harga sewa wajar kini ' + rp(hargaWajarKosan(k)) + '/kamar & daya tarik penghuni meningkat!' };
    }
    if (aksi === 'promo') {
      var biayaPr = g.KK_HARGA ? g.KK_HARGA(S, 750000) : 750000;
      var byPr = UANG.bayarPilihan(S, biayaPr, 'Iklan Kos (Mamikos & Spanduk)', S._metodeBayar || 'bank');
      if (byPr !== true) return byPr;
      k.promoBulan = (k.promoBulan || 0) + 2;
      /* promo langsung menarik 1-2 calon penghuni baru jika masih ada kamar kosong & harga masuk akal */
      var wajarP = hargaWajarKosan(k);
      if (k.terisi < k.pintu && k.sewaPintu <= wajarP * 1.25) {
        var masuk = Math.min(k.pintu - k.terisi, 1 + Math.floor(Math.random() * 2));
        k.terisi += masuk;
        return { ok: true, teks: '📣 Iklan Kos aktif ' + k.promoBulan + ' bln! ' + masuk + ' penghuni baru langsung survei & masuk (' + k.terisi + '/' + k.pintu + ' terisi).' };
      }
      return { ok: true, teks: '📣 Iklan Kos aktif ' + k.promoBulan + ' bln! ' + (k.sewaPintu > wajarP * 1.25 ? 'Catatan: harga sewa agak kemahalan dibanding fasilitas.' : 'Siap menjaring penyewa baru.') };
    }
    if (aksi === 'bersihkan') {
      var biayaBr = g.KK_HARGA ? g.KK_HARGA(S, 350000) : 350000;
      var byBr = UANG.bayarPilihan(S, biayaBr, 'Jasa Bersih-Bersih Area Kos', S._metodeBayar || 'bank');
      if (byBr !== true) return byBr;
      k.kebersihan = 100;
      return { ok: true, teks: '🧹 Area kos dibersihkan total (100%)! Penghuni makin betah.' };
    }
    if (aksi === 'penjaga') {
      k.penjaga = Math.max(0, Math.min(2, (k.penjaga || 0) + (+val || 0)));
      return { ok: true, teks: '👮 Penjaga Kos: ' + k.penjaga + ' orang (gaji ' + rp(k.penjaga * 1350000) + '/bln, jaga kebersihan & keamanan).' };
    }
    if (aksi === 'perbaiki') {
      if (!k.rusak) return 'Kondisi bangunan kos sedang bagus.';
      var byR = UANG.bayarPilihan(S, g.KK_HARGA(S, 1500000), 'Perbaiki Atap Bocor & Keran Kos', S._metodeBayar || 'bank');
      if (byR !== true) return byR;
      k.rusak = false;
      return { ok: true, teks: '🔧 Genteng bocor & keran kos selesai diperbaiki! Penghuni tenang kembali.' };
    }
    return 'Aksi tidak dikenal.';
  }

  /* ---------- 15. Orang Tua di Kampung & Warisan Maksimal 2x (1x Ayah, 1x Ibu jika Berada) ---------- */
  function kirimOrtu(S, nominal) {
    var e = siapkan(S);
    if (!e.ortu.ayah.hidup && !e.ortu.ibu.hidup) return 'Kedua orang tua sudah tiada. Doakan selalu dari rumah.';
    nominal = Math.max(100000, Math.round(+nominal || 500000));
    var by = UANG.bayarPilihan(S, nominal, 'Kirim uang bulanan untuk Orang Tua di kampung', S._metodeBayar || 'bank');
    if (by !== true) return by;
    var t = KAL.tgl(S.hari);
    e.ortu.kirimBulan = t.y * 12 + t.m;
    if (g.KK_HIDUP) g.KK_HIDUP.ubahStres(S, -14);
    e.reputasi = Math.min(100, e.reputasi + 3);
    return { ok: true, teks: '💝 Kirim ' + rp(nominal) + ' ke Orang Tua di kampung. Orang tua sangat bahagia & mendoakan rezekimu makin lancar!' };
  }
  function teleponOrtu(S) {
    var e = siapkan(S);
    if (!e.ortu.ayah.hidup && !e.ortu.ibu.hidup) return 'Kedua orang tua sudah berpulang.';
    if (e.ortu.telpHari === S.hari) return 'Sudah menelepon orang tua hari ini.';
    e.ortu.telpHari = S.hari;
    if (g.KK_HIDUP) g.KK_HIDUP.ubahStres(S, -10);
    return { ok: true, menit: 15, teks: '📞 Ngobrol hangat 15 menit dengan Orang Tua di kampung. Hati tenang & stres mereda!' };
  }

  /* ---------- 16. Tabungan USD (Beli / Jual Valas) ---------- */
  function transaksiUsd(S, aksi, jmlUsd) {
    var e = siapkan(S), kurs = e.kursUsd || 16200;
    jmlUsd = Math.max(10, Math.round(+jmlUsd || 100));
    if (aksi === 'beli') {
      var biaya = Math.round(jmlUsd * kurs);
      var by = UANG.bayarPilihan(S, biaya, 'Beli Valas $' + jmlUsd + ' USD (kurs ' + rp(kurs) + ')', S._metodeBayar || 'bank', { rp: true });
      if (by !== true) return by;
      e.tabunganUsd = (e.tabunganUsd || 0) + jmlUsd;
      return { ok: true, teks: '💵 Beli $' + jmlUsd + ' USD (' + rp(biaya) + ') berhasil! Total Tabungan USD: $' + e.tabunganUsd.toLocaleString('id-ID') + '.' };
    }
    var jual = Math.min(e.tabunganUsd || 0, jmlUsd);
    if (jual <= 0) return 'Belum punya saldo Tabungan USD.';
    var cair = Math.round(jual * (kurs - 100));
    e.tabunganUsd -= jual;
    S.bank.saldo += cair;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Jual Valas $' + jual + ' USD', jml: cair });
    return { ok: true, teks: '💵 Jual $' + jual + ' USD cair ' + rp(cair) + ' ke rekening!' };
  }

  /* ---------- 16b. Dompet SGD (Tukar lewat Bank, kurs harian, selisih beli/jual 1%) ---------- */
  var SPREAD_SGD = 0.01;
  function transaksiSgd(S, aksi, jmlSgd) {
    var e = siapkan(S), kurs = e.kursSgd || 12460;
    jmlSgd = Math.max(10, Math.round(+jmlSgd || 100));
    if (aksi === 'beli') {
      var biaya = Math.round(jmlSgd * kurs * (1 + SPREAD_SGD));
      var by = UANG.bayarPilihan(S, biaya, 'Tukar ke S$' + jmlSgd + ' (kurs bank ' + rp(Math.round(kurs * (1 + SPREAD_SGD))) + ')', 'bank', { rp: true });
      if (by !== true) return by;
      e.tabunganSgd = (e.tabunganSgd || 0) + jmlSgd;
      return { ok: true, teks: '🇸🇬 Tukar ' + rp(biaya) + ' jadi S$' + jmlSgd + ' berhasil! Dompet SGD: S$' + e.tabunganSgd.toLocaleString('id-ID') + '.' };
    }
    var jual = Math.min(e.tabunganSgd || 0, jmlSgd);
    if (jual <= 0) return 'Dompet SGD masih kosong.';
    var cair = Math.round(jual * kurs * (1 - SPREAD_SGD));
    e.tabunganSgd -= jual;
    S.bank.saldo += cair;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Tukar S$' + jual + ' ke Rupiah', jml: cair });
    return { ok: true, teks: '🇸🇬 S$' + jual + ' ditukar jadi ' + rp(cair) + ' ke rekening bank!' };
  }
  /* Bayar dengan SGD (dipakai fitur Singapura): true bila cukup; jika dompet SGD kurang, otomatis Auto-FX dari bank/mata uang lain */
  function bayarSgd(S, jmlSgd, ket) {
    var e = siapkan(S); jmlSgd = Math.round((+jmlSgd || 0) * 100) / 100;
    if ((e.tabunganSgd || 0) >= jmlSgd) {
      e.tabunganSgd = Math.round(((e.tabunganSgd || 0) - jmlSgd) * 100) / 100;
      return true;
    }
    if (g.KK_LN && g.KK_LN.bayarAutoFxUniversal) {
      var rFxSg = g.KK_LN.bayarAutoFxUniversal(S, 'sg', jmlSgd, ket || 'Transaksi Singapura', 'dompet');
      if (rFxSg && rFxSg.ok) return true;
    }
    return 'Saldo seluruh bank & dompet tidak cukup untuk S$' + jmlSgd.toLocaleString('id-ID') + '.';
  }
  function terimaSgd(S, jmlSgd) { var e = siapkan(S); e.tabunganSgd = Math.round(((e.tabunganSgd || 0) + (+jmlSgd || 0)) * 100) / 100; return e.tabunganSgd; }

  /* ---------- 16c. Dompet MYR & BND (Malaysia / Brunei) — BND dipatok 1:1 dengan SGD, selisih beli/jual 1% ---------- */
  var MATA_LN = {
    SGD: { kunci: 'tabunganSgd', simbol: 'S$', nama: 'Dolar Singapura', kurs: 'kursSgd' },
    MYR: { kunci: 'tabunganMyr', simbol: 'RM', nama: 'Ringgit', kurs: 'kursMyr' },
    BND: { kunci: 'tabunganBnd', simbol: 'B$', nama: 'Dolar Brunei', kurs: 'kursSgd' },
    THB: { kunci: 'tabunganThb', simbol: '฿', nama: 'Baht Thailand', kurs: 'kursThb' },
    MMK: { kunci: 'tabunganMmk', simbol: 'K', nama: 'Kyat Myanmar', kurs: 'kursMmk' },
    BDT: { kunci: 'tabunganBdt', simbol: '৳', nama: 'Taka Bangladesh', kurs: 'kursBdt' },
    INR: { kunci: 'tabunganInr', simbol: '₹', nama: 'Rupee India', kurs: 'kursInr' },
    PKR: { kunci: 'tabunganPkr', simbol: '₨', nama: 'Rupee Pakistan', kurs: 'kursPkr' },
    IRR: { kunci: 'tabunganIrr', simbol: '﷼', nama: 'Rial Iran', kurs: 'kursIrr' },
    IQD: { kunci: 'tabunganIqd', simbol: 'ع.د', nama: 'Dinar Irak', kurs: 'kursIqd' },
    KWD: { kunci: 'tabunganKwd', simbol: 'د.ك', nama: 'Dinar Kuwait', kurs: 'kursKwd', minTukar: 1 },
    JOD: { kunci: 'tabunganJod', simbol: 'د.أ', nama: 'Dinar Yordania', kurs: 'kursJod', minTukar: 1 },
    SAR: { kunci: 'tabunganSar', simbol: '﷼', nama: 'Riyal Arab Saudi', kurs: 'kursSar' },
    AED: { kunci: 'tabunganAed', simbol: 'د.إ', nama: 'Dirham UEA', kurs: 'kursAed' },
    QAR: { kunci: 'tabunganQar', simbol: 'ر.ق', nama: 'Riyal Qatar', kurs: 'kursQar' },
    BHD: { kunci: 'tabunganBhd', simbol: 'د.ب', nama: 'Dinar Bahrain', kurs: 'kursBhd', minTukar: 1 },
    OMR: { kunci: 'tabunganOmr', simbol: 'ر.ع.', nama: 'Rial Oman', kurs: 'kursOmr', minTukar: 1 },
    YER: { kunci: 'tabunganYer', simbol: '﷼', nama: 'Rial Yaman', kurs: 'kursYer', minTukar: 500 },
    CNY: { kunci: 'tabunganCny', simbol: '¥', nama: 'Yuan Tiongkok', kurs: 'kursCny' },
    HKD: { kunci: 'tabunganHkd', simbol: 'HK$', nama: 'Dolar Hong Kong', kurs: 'kursHkd' },
    MOP: { kunci: 'tabunganMop', simbol: 'MOP$', nama: 'Pataca Makau', kurs: 'kursMop' },
    TWD: { kunci: 'tabunganTwd', simbol: 'NT$', nama: 'Dolar Taiwan', kurs: 'kursTwd', minTukar: 100 },
    KRW: { kunci: 'tabunganKrw', simbol: '₩', nama: 'Won Korea', kurs: 'kursKrw', minTukar: 1000 },
    JPY: { kunci: 'tabunganJpy', simbol: '¥', nama: 'Yen Jepang', kurs: 'kursJpy', minTukar: 500 },
    KZT: { kunci: 'tabunganKzt', simbol: '₸', nama: 'Tenge Kazakhstan', kurs: 'kursKzt', minTukar: 500 },
    KGS: { kunci: 'tabunganKgs', simbol: 'с', nama: 'Som Kirgizstan', kurs: 'kursKgs', minTukar: 100 },
    UZS: { kunci: 'tabunganUzs', simbol: 'soʻm', nama: 'Som Uzbekistan', kurs: 'kursUzs', minTukar: 10000 },
    TMT: { kunci: 'tabunganTmt', simbol: 'm', nama: 'Manat Turkmenistan', kurs: 'kursTmt' },
    TJS: { kunci: 'tabunganTjs', simbol: 'ЅМ', nama: 'Somoni Tajikistan', kurs: 'kursTjs' },
    AFN: { kunci: 'tabunganAfn', simbol: '؋', nama: 'Afghani', kurs: 'kursAfn', minTukar: 100 },
    NPR: { kunci: 'tabunganNpr', simbol: 'रू', nama: 'Rupee Nepal', kurs: 'kursNpr', minTukar: 500 },
    BTN: { kunci: 'tabunganBtn', simbol: 'Nu.', nama: 'Ngultrum Bhutan', kurs: 'kursBtn', minTukar: 200 },
    LKR: { kunci: 'tabunganLkr', simbol: 'Rs', nama: 'Rupee Sri Lanka', kurs: 'kursLkr', minTukar: 1000 },
    MVR: { kunci: 'tabunganMvr', simbol: 'Rf', nama: 'Rufiyaa Maladewa', kurs: 'kursMvr' },
    SYP: { kunci: 'tabunganSyp', simbol: '£S', nama: 'Pound Suriah', kurs: 'kursSyp', minTukar: 10000 },
    LBP: { kunci: 'tabunganLbp', simbol: 'ل.ل', nama: 'Pound Lebanon', kurs: 'kursLbp', minTukar: 100000 },
    ILS: { kunci: 'tabunganIls', simbol: '₪', nama: 'Shekel (Palestina)', kurs: 'kursIls' },
    AZN: { kunci: 'tabunganAzn', simbol: '₼', nama: 'Manat Azerbaijan', kurs: 'kursAzn' },
    GEL: { kunci: 'tabunganGel', simbol: '₾', nama: 'Lari Georgia', kurs: 'kursGel' },
    AMD: { kunci: 'tabunganAmd', simbol: '֏', nama: 'Dram Armenia', kurs: 'kursAmd', minTukar: 1000 },
    MNT: { kunci: 'tabunganMnt', simbol: '₮', nama: 'Tugrik Mongolia', kurs: 'kursMnt', minTukar: 10000 },
    KPW: { kunci: 'tabunganKpw', simbol: '₩', nama: 'Won Korea Utara', kurs: 'kursKpw', minTukar: 1000 },
    AUD: { kunci: 'tabunganAud', simbol: 'A$', nama: 'Dolar Australia', kurs: 'kursAud' },
    TRY: { kunci: 'tabunganTry', simbol: '₺', nama: 'Lira Turki', kurs: 'kursTry' },
    EUR: { kunci: 'tabunganEur', simbol: '€', nama: 'Euro', kurs: 'kursEur' },
    BGN: { kunci: 'tabunganBgn', simbol: 'лв', nama: 'Lev Bulgaria', kurs: 'kursBgn' },
    RON: { kunci: 'tabunganRon', simbol: 'lei', nama: 'Leu Rumania', kurs: 'kursRon' },
    RSD: { kunci: 'tabunganRsd', simbol: 'дин', nama: 'Dinar Serbia', kurs: 'kursRsd', minTukar: 500 },
    MKD: { kunci: 'tabunganMkd', simbol: 'ден', nama: 'Denar Makedonia', kurs: 'kursMkd', minTukar: 200 },
    ALL: { kunci: 'tabunganAll', simbol: 'L', nama: 'Lek Albania', kurs: 'kursAll', minTukar: 500 },
    BAM: { kunci: 'tabunganBam', simbol: 'KM', nama: 'Mark Bosnia', kurs: 'kursBam' },
    HUF: { kunci: 'tabunganHuf', simbol: 'Ft', nama: 'Forint Hungaria', kurs: 'kursHuf', minTukar: 2000 },
    CZK: { kunci: 'tabunganCzk', simbol: 'Kč', nama: 'Koruna Ceko', kurs: 'kursCzk', minTukar: 200 },
    PLN: { kunci: 'tabunganPln', simbol: 'zł', nama: 'Złoty Polandia', kurs: 'kursPln' },
    CHF: { kunci: 'tabunganChf', simbol: 'CHF', nama: 'Franc Swiss', kurs: 'kursChf' },
    GBP: { kunci: 'tabunganGbp', simbol: '£', nama: 'Pound Sterling', kurs: 'kursGbp' },
    DKK: { kunci: 'tabunganDkk', simbol: 'kr', nama: 'Krone Denmark', kurs: 'kursDkk' },
    SEK: { kunci: 'tabunganSek', simbol: 'kr', nama: 'Krona Swedia', kurs: 'kursSek' },
    NOK: { kunci: 'tabunganNok', simbol: 'kr', nama: 'Krone Norwegia', kurs: 'kursNok' },
    ISK: { kunci: 'tabunganIsk', simbol: 'kr', nama: 'Króna Islandia', kurs: 'kursIsk', minTukar: 500 },
    UAH: { kunci: 'tabunganUah', simbol: '₴', nama: 'Hryvnia Ukraina', kurs: 'kursUah', minTukar: 200 },
    MDL: { kunci: 'tabunganMdl', simbol: 'L', nama: 'Leu Moldova', kurs: 'kursMdl', minTukar: 100 },
    BYN: { kunci: 'tabunganByn', simbol: 'Br', nama: 'Rubel Belarus', kurs: 'kursByn' },
    RUB: { kunci: 'tabunganRub', simbol: '₽', nama: 'Rubel Rusia', kurs: 'kursRub', minTukar: 500 },
    LAK: { kunci: 'tabunganLak', simbol: '₭', nama: 'Kip Laos', kurs: 'kursLak', minTukar: 10000 },
    KHR: { kunci: 'tabunganKhr', simbol: '៛', nama: 'Riel Kamboja', kurs: 'kursKhr', minTukar: 2000 },
    VND: { kunci: 'tabunganVnd', simbol: '₫', nama: 'Dong Vietnam', kurs: 'kursVnd', minTukar: 10000 },
    PHP: { kunci: 'tabunganPhp', simbol: '₱', nama: 'Peso Filipina', kurs: 'kursPhp' },
    USD: { kunci: 'tabunganUsd', simbol: '$', nama: 'Dolar AS', kurs: 'kursUsd' },
    /* Mata uang Benua Afrika (41 mata uang lokal) */
    EGP: { kunci: 'tabunganEgp', simbol: 'E£', nama: 'Pound Mesir', kurs: 'kursEgp', minTukar: 50 },
    MAD: { kunci: 'tabunganMad', simbol: 'DH ', nama: 'Dirham Maroko', kurs: 'kursMad' },
    DZD: { kunci: 'tabunganDzd', simbol: 'DA ', nama: 'Dinar Aljazair', kurs: 'kursDzd', minTukar: 200 },
    TND: { kunci: 'tabunganTnd', simbol: 'DT ', nama: 'Dinar Tunisia', kurs: 'kursTnd' },
    LYD: { kunci: 'tabunganLyd', simbol: 'LD ', nama: 'Dinar Libya', kurs: 'kursLyd' },
    SDG: { kunci: 'tabunganSdg', simbol: 'SDG ', nama: 'Pound Sudan', kurs: 'kursSdg', minTukar: 1000 },
    MRU: { kunci: 'tabunganMru', simbol: 'UM ', nama: 'Ouguiya Mauritania', kurs: 'kursMru', minTukar: 50 },
    NGN: { kunci: 'tabunganNgn', simbol: '₦', nama: 'Naira Nigeria', kurs: 'kursNgn', minTukar: 2000 },
    GHS: { kunci: 'tabunganGhs', simbol: 'GH₵', nama: 'Cedi Ghana', kurs: 'kursGhs' },
    XOF: { kunci: 'tabunganXof', simbol: 'CFA ', nama: 'Franc CFA Afrika Barat', kurs: 'kursXof', minTukar: 1000 },
    GNF: { kunci: 'tabunganGnf', simbol: 'FG ', nama: 'Franc Guinea', kurs: 'kursGnf', minTukar: 10000 },
    SLE: { kunci: 'tabunganSle', simbol: 'Le ', nama: 'Leone Sierra Leone', kurs: 'kursSle' },
    LRD: { kunci: 'tabunganLrd', simbol: 'L$', nama: 'Dolar Liberia', kurs: 'kursLrd', minTukar: 200 },
    GMD: { kunci: 'tabunganGmd', simbol: 'D ', nama: 'Dalasi Gambia', kurs: 'kursGmd', minTukar: 100 },
    CVE: { kunci: 'tabunganCve', simbol: 'Esc ', nama: 'Escudo Tanjung Verde', kurs: 'kursCve', minTukar: 200 },
    KES: { kunci: 'tabunganKes', simbol: 'KSh ', nama: 'Shilling Kenya', kurs: 'kursKes', minTukar: 200 },
    TZS: { kunci: 'tabunganTzs', simbol: 'TSh ', nama: 'Shilling Tanzania', kurs: 'kursTzs', minTukar: 5000 },
    UGX: { kunci: 'tabunganUgx', simbol: 'USh ', nama: 'Shilling Uganda', kurs: 'kursUgx', minTukar: 5000 },
    ETB: { kunci: 'tabunganEtb', simbol: 'Br ', nama: 'Birr Ethiopia', kurs: 'kursEtb', minTukar: 200 },
    RWF: { kunci: 'tabunganRwf', simbol: 'RF ', nama: 'Franc Rwanda', kurs: 'kursRwf', minTukar: 2000 },
    BIF: { kunci: 'tabunganBif', simbol: 'FBu ', nama: 'Franc Burundi', kurs: 'kursBif', minTukar: 5000 },
    SOS: { kunci: 'tabunganSos', simbol: 'Sh ', nama: 'Shilling Somalia', kurs: 'kursSos', minTukar: 1000 },
    DJF: { kunci: 'tabunganDjf', simbol: 'Fdj ', nama: 'Franc Djibouti', kurs: 'kursDjf', minTukar: 200 },
    ERN: { kunci: 'tabunganErn', simbol: 'Nfk ', nama: 'Nakfa Eritrea', kurs: 'kursErn' },
    SSP: { kunci: 'tabunganSsp', simbol: 'SSP ', nama: 'Pound Sudan Selatan', kurs: 'kursSsp', minTukar: 5000 },
    MGA: { kunci: 'tabunganMga', simbol: 'Ar ', nama: 'Ariary Madagaskar', kurs: 'kursMga', minTukar: 10000 },
    MUR: { kunci: 'tabunganMur', simbol: '₨', nama: 'Rupee Mauritius', kurs: 'kursMur', minTukar: 100 },
    KMF: { kunci: 'tabunganKmf', simbol: 'CF ', nama: 'Franc Komoro', kurs: 'kursKmf', minTukar: 1000 },
    SCR: { kunci: 'tabunganScr', simbol: 'SR ', nama: 'Rupee Seychelles', kurs: 'kursScr' },
    MWK: { kunci: 'tabunganMwk', simbol: 'MK ', nama: 'Kwacha Malawi', kurs: 'kursMwk', minTukar: 5000 },
    MZN: { kunci: 'tabunganMzn', simbol: 'MT ', nama: 'Metical Mozambik', kurs: 'kursMzn', minTukar: 100 },
    ZMW: { kunci: 'tabunganZmw', simbol: 'ZK ', nama: 'Kwacha Zambia', kurs: 'kursZmw' },
    CDF: { kunci: 'tabunganCdf', simbol: 'FC ', nama: 'Franc Kongo', kurs: 'kursCdf', minTukar: 5000 },
    XAF: { kunci: 'tabunganXaf', simbol: 'FCFA ', nama: 'Franc CFA Afrika Tengah', kurs: 'kursXaf', minTukar: 1000 },
    STN: { kunci: 'tabunganStn', simbol: 'Db ', nama: 'Dobra São Tomé', kurs: 'kursStn' },
    AOA: { kunci: 'tabunganAoa', simbol: 'Kz ', nama: 'Kwanza Angola', kurs: 'kursAoa', minTukar: 1000 },
    ZAR: { kunci: 'tabunganZar', simbol: 'R ', nama: 'Rand Afrika Selatan', kurs: 'kursZar' },
    NAD: { kunci: 'tabunganNad', simbol: 'N$', nama: 'Dolar Namibia', kurs: 'kursNad' },
    BWP: { kunci: 'tabunganBwp', simbol: 'P ', nama: 'Pula Botswana', kurs: 'kursBwp' },
    SZL: { kunci: 'tabunganSzl', simbol: 'E ', nama: 'Lilangeni Eswatini', kurs: 'kursSzl' },
    LSL: { kunci: 'tabunganLsl', simbol: 'L ', nama: 'Loti Lesotho', kurs: 'kursLsl' },
    /* Mata uang Benua Amerika (27 mata uang baru; USD sudah terdaftar) */
    CAD: { kunci: 'tabunganCad', simbol: 'C$', nama: 'Dolar Kanada', kurs: 'kursCad' },
    MXN: { kunci: 'tabunganMxn', simbol: 'MX$', nama: 'Peso Meksiko', kurs: 'kursMxn' },
    GTQ: { kunci: 'tabunganGtq', simbol: 'Q', nama: 'Quetzal Guatemala', kurs: 'kursGtq' },
    BZD: { kunci: 'tabunganBzd', simbol: 'BZ$', nama: 'Dolar Belize', kurs: 'kursBzd' },
    HNL: { kunci: 'tabunganHnl', simbol: 'L ', nama: 'Lempira Honduras', kurs: 'kursHnl' },
    NIO: { kunci: 'tabunganNio', simbol: 'C$', nama: 'Córdoba Nikaragua', kurs: 'kursNio' },
    CRC: { kunci: 'tabunganCrc', simbol: '₡', nama: 'Colón Kosta Rika', kurs: 'kursCrc', minTukar: 1000 },
    PAB: { kunci: 'tabunganPab', simbol: 'B/.', nama: 'Balboa Panama', kurs: 'kursPab' },
    CUP: { kunci: 'tabunganCup', simbol: '₱', nama: 'Peso Kuba', kurs: 'kursCup' },
    JMD: { kunci: 'tabunganJmd', simbol: 'J$', nama: 'Dolar Jamaika', kurs: 'kursJmd', minTukar: 200 },
    HTG: { kunci: 'tabunganHtg', simbol: 'G ', nama: 'Gourde Haiti', kurs: 'kursHtg', minTukar: 200 },
    DOP: { kunci: 'tabunganDop', simbol: 'RD$', nama: 'Peso Dominika', kurs: 'kursDop', minTukar: 100 },
    BSD: { kunci: 'tabunganBsd', simbol: 'B$', nama: 'Dolar Bahama', kurs: 'kursBsd' },
    TTD: { kunci: 'tabunganTtd', simbol: 'TT$', nama: 'Dolar Trinidad & Tobago', kurs: 'kursTtd' },
    BBD: { kunci: 'tabunganBbd', simbol: 'Bds$', nama: 'Dolar Barbados', kurs: 'kursBbd' },
    XCD: { kunci: 'tabunganXcd', simbol: 'EC$', nama: 'Dolar Karibia Timur', kurs: 'kursXcd' },
    COP: { kunci: 'tabunganCop', simbol: 'COL$', nama: 'Peso Kolombia', kurs: 'kursCop', minTukar: 5000 },
    VES: { kunci: 'tabunganVes', simbol: 'Bs.', nama: 'Bolívar Venezuela', kurs: 'kursVes' },
    GYD: { kunci: 'tabunganGyd', simbol: 'GY$', nama: 'Dolar Guyana', kurs: 'kursGyd', minTukar: 500 },
    SRD: { kunci: 'tabunganSrd', simbol: 'SR$', nama: 'Dolar Suriname', kurs: 'kursSrd' },
    PEN: { kunci: 'tabunganPen', simbol: 'S/', nama: 'Sol Peru', kurs: 'kursPen' },
    BRL: { kunci: 'tabunganBrl', simbol: 'R$', nama: 'Real Brasil', kurs: 'kursBrl' },
    BOB: { kunci: 'tabunganBob', simbol: 'Bs ', nama: 'Boliviano Bolivia', kurs: 'kursBob' },
    PYG: { kunci: 'tabunganPyg', simbol: '₲', nama: 'Guaraní Paraguay', kurs: 'kursPyg', minTukar: 10000 },
    CLP: { kunci: 'tabunganClp', simbol: 'CLP$', nama: 'Peso Chili', kurs: 'kursClp', minTukar: 1000 },
    ARS: { kunci: 'tabunganArs', simbol: 'AR$', nama: 'Peso Argentina', kurs: 'kursArs', minTukar: 1000 },
    UYU: { kunci: 'tabunganUyu', simbol: '$U', nama: 'Peso Uruguay', kurs: 'kursUyu' },
    /* Mata uang Oseania, Pasifik & Kepulauan Dunia (14 mata uang baru) */
    NZD: { kunci: 'tabunganNzd', simbol: 'NZ$', nama: 'Dolar Selandia Baru', kurs: 'kursNzd' },
    PGK: { kunci: 'tabunganPgk', simbol: 'K ', nama: 'Kina Papua Nugini', kurs: 'kursPgk' },
    FJD: { kunci: 'tabunganFjd', simbol: 'FJ$', nama: 'Dolar Fiji', kurs: 'kursFjd' },
    SBD: { kunci: 'tabunganSbd', simbol: 'SI$', nama: 'Dolar Kepulauan Solomon', kurs: 'kursSbd' },
    VUV: { kunci: 'tabunganVuv', simbol: 'VT ', nama: 'Vatu Vanuatu', kurs: 'kursVuv', minTukar: 500 },
    XPF: { kunci: 'tabunganXpf', simbol: 'CFP ', nama: 'Franc CFP Pasifik', kurs: 'kursXpf', minTukar: 500 },
    WST: { kunci: 'tabunganWst', simbol: 'WS$', nama: 'Tala Samoa', kurs: 'kursWst' },
    TOP: { kunci: 'tabunganTop', simbol: 'T$', nama: 'Paʻanga Tonga', kurs: 'kursTop' },
    GIP: { kunci: 'tabunganGip', simbol: '£', nama: 'Pound Gibraltar', kurs: 'kursGip' },
    BMD: { kunci: 'tabunganBmd', simbol: 'BD$', nama: 'Dolar Bermuda', kurs: 'kursBmd' },
    KYD: { kunci: 'tabunganKyd', simbol: 'CI$', nama: 'Dolar Kepulauan Cayman', kurs: 'kursKyd' },
    AWG: { kunci: 'tabunganAwg', simbol: 'Afl ', nama: 'Florin Aruba', kurs: 'kursAwg' },
    ANG: { kunci: 'tabunganAng', simbol: 'NAƒ ', nama: 'Gulden Curaçao', kurs: 'kursAng' },
    FKP: { kunci: 'tabunganFkp', simbol: 'FK£', nama: 'Pound Kepulauan Falkland', kurs: 'kursFkp' }
  };
  var KURS_LN_DEF = { SGD: 12460, MYR: 3860, THB: 470, MMK: 7.7, BDT: 135, INR: 192, PKR: 58, IRR: 0.25, IQD: 12.4, KWD: 52600, JOD: 22850, SAR: 4320, AED: 4410, QAR: 4450, BHD: 42950, OMR: 42080, YER: 64, CNY: 2240, HKD: 2080, MOP: 2020, TWD: 505, KRW: 11.8, JPY: 108, KZT: 33, KGS: 186, UZS: 1.28, TMT: 4620, TJS: 1520, AFN: 228, NPR: 120, BTN: 192, LKR: 54, MVR: 1050, SYP: 1.2, LBP: 0.18, ILS: 4450, AZN: 9530, GEL: 5850, AMD: 41.5, MNT: 4.7, KPW: 18, AUD: 10500, TRY: 475, EUR: 17500, BGN: 8950, RON: 3520, RSD: 150, MKD: 285, ALL: 175, BAM: 8950, HUF: 43.5, CZK: 695, PLN: 4120, CHF: 18400, GBP: 20650, DKK: 2345, SEK: 1540, NOK: 1480, ISK: 116, UAH: 395, MDL: 910, BYN: 4950, RUB: 168, LAK: 0.75, KHR: 4.0, VND: 0.64, PHP: 278, USD: 16200, EGP: 330, MAD: 1630, DZD: 120, TND: 5250, LYD: 3350, SDG: 27, MRU: 410, NGN: 10.8, GHS: 1050, XOF: 26.7, GNF: 1.88, SLE: 710, LRD: 84, GMD: 235, CVE: 159, KES: 125, TZS: 6.2, UGX: 4.4, ETB: 130, RWF: 11.8, BIF: 5.5, SOS: 28, DJF: 91, ERN: 1080, SSP: 4.5, MGA: 3.5, MUR: 350, KMF: 35.5, SCR: 1160, MWK: 9.3, MZN: 254, ZMW: 615, CDF: 5.7, XAF: 26.7, STN: 714, AOA: 17.8, ZAR: 880, NAD: 880, BWP: 1190, SZL: 880, LSL: 880, CAD: 11800, MXN: 820, GTQ: 2100, BZD: 8100, HNL: 645, NIO: 440, CRC: 31.5, PAB: 16200, CUP: 675, JMD: 104, HTG: 123, DOP: 268, BSD: 16200, TTD: 2390, BBD: 8100, XCD: 6000, COP: 3.85, VES: 350, GYD: 77.5, SRD: 455, PEN: 4320, BRL: 2850, BOB: 2340, PYG: 2.1, CLP: 16.8, ARS: 15.5, UYU: 385, NZD: 9550, PGK: 4120, FJD: 7150, SBD: 1940, VUV: 135, XPF: 146, WST: 5850, TOP: 6850, GIP: 20650, BMD: 16200, KYD: 19450, AWG: 9000, ANG: 9000, FKP: 20650 };
  function kursLn(S, mata) {
    var e = siapkan(S);
    if (S && g.KK_SEJARAH && g.KK_SEJARAH.kursAsing) {
      var kh = g.KK_SEJARAH.kursAsing(mata, S.hari);
      if (kh != null) return kh;
    }
    return (MATA_LN[mata] && e[MATA_LN[mata].kurs]) || KURS_LN_DEF[mata] || 12460;
  }
  function transaksiLn(S, mata, aksi, jml) {
    if (mata === 'SGD') return transaksiSgd(S, aksi, jml);
    if (mata === 'USD') return transaksiUsd(S, aksi, jml);
    var m = MATA_LN[mata]; if (!m) return 'Mata uang tidak dikenal.';
    var e = siapkan(S), kurs = kursLn(S, mata);
    jml = Math.max(m.minTukar || 10, Math.round(+jml || 100));
    if (aksi === 'beli') {
      var biaya = Math.round(jml * kurs * (1 + SPREAD_SGD));
      var by = UANG.bayarPilihan(S, biaya, 'Tukar ke ' + m.simbol + jml + ' (kurs bank ' + rp(Math.round(kurs * (1 + SPREAD_SGD))) + ')', 'bank', { rp: true });
      if (by !== true) return by;
      e[m.kunci] = (e[m.kunci] || 0) + jml;
      return { ok: true, teks: 'Tukar ' + rp(biaya) + ' jadi ' + m.simbol + jml + ' berhasil! Dompet ' + mata + ': ' + m.simbol + e[m.kunci].toLocaleString('id-ID') + '.' };
    }
    var jual = Math.min(e[m.kunci] || 0, jml);
    if (jual <= 0) return 'Dompet ' + mata + ' masih kosong.';
    var cair = Math.round(jual * kurs * (1 - SPREAD_SGD));
    e[m.kunci] -= jual;
    S.bank.saldo += cair;
    S.bank.mutasi.unshift({ n: S.hari, ket: 'Tukar ' + m.simbol + jual + ' ke Rupiah', jml: cair });
    return { ok: true, teks: 'Jual ' + m.simbol + jual + ' jadi ' + rp(cair) + '. Dompet ' + mata + ': ' + m.simbol + e[m.kunci].toLocaleString('id-ID') + '.' };
  }
  function bayarLn(S, mata, jml, ket) {
    if (mata === 'SGD') return bayarSgd(S, jml, ket);
    var m = MATA_LN[mata], e = siapkan(S); jml = Math.round((+jml || 0) * 100) / 100;
    if (!m) return 'Mata uang tidak dikenal.';
    if ((e[m.kunci] || 0) < jml) return 'Saldo dompet ' + mata + ' tidak cukup (butuh ' + m.simbol + jml.toLocaleString('id-ID') + ', ada ' + m.simbol + (Math.round((e[m.kunci] || 0) * 100) / 100).toLocaleString('id-ID') + '). Tukar rupiah dulu di Layanan Warga → Valas.';
    e[m.kunci] = Math.round(((e[m.kunci] || 0) - jml) * 100) / 100;
    return true;
  }
  function terimaLn(S, mata, jml) {
    if (mata === 'SGD') return terimaSgd(S, jml);
    var m = MATA_LN[mata], e = siapkan(S); if (!m) return 0;
    e[m.kunci] = Math.round(((e[m.kunci] || 0) + (+jml || 0)) * 100) / 100; return e[m.kunci];
  }

  /* ---------- 17. Modifikasi Kendaraan (Part & Cat Warna Bodi) ---------- */
  function modifKendaraan(S, jenis, partId) {
    var knd = jenis === 'mobil' ? S.mobil : S.motor;
    if (!knd) return jenis === 'mobil' ? 'Belum punya mobil.' : 'Belum punya motor.';
    knd.modif = knd.modif || {};
    var pt = MODIF_PART.filter(function (x) { return x.id === partId; })[0];
    if (!pt) return 'Part modifikasi tidak dikenal.';
    if (knd.modif[partId]) return pt.nama + ' sudah terpasang di ' + knd.nama + '.';
    var h = jenis === 'mobil' ? pt.hargaMobil : pt.hargaMotor;
    var by = UANG.bayarPilihan(S, h, 'Modif ' + knd.nama + ': ' + pt.nama, S._metodeBayar || 'bank');
    if (by !== true) return by;
    knd.modif[partId] = true;
    if (jenis === 'mobil' && g.KK_MOBIL && g.KK_MOBIL.siapkan) g.KK_MOBIL.siapkan(S);
    if ((partId === 'shock_ohlins' || partId === 'peredam_kabin' || partId === 'jok_kulit_vip') && S.ojek) S.ojek.rating = Math.min(5, Math.round(((S.ojek.rating || 4.85) + 0.06) * 100) / 100);
    S.hariIni.bengkel = (S.hariIni.bengkel || 0) + h;
    return { ok: true, menit: 45, teks: '🔧 ' + pt.nama + ' terpasang di ' + knd.nama + ' (' + rp(h) + ')! ' + pt.ket };
  }
  function catKendaraan(S, jenis, warnaId) {
    var knd = jenis === 'mobil' ? S.mobil : S.motor;
    if (!knd) return jenis === 'mobil' ? 'Belum punya mobil.' : 'Belum punya motor.';
    var isHex = /^#[0-9a-f]{6}$/i.test(String(warnaId || ''));
    var w = isHex
      ? { id: 'custom', nama: 'Cat Custom (' + String(warnaId).toUpperCase() + ')', hex: String(warnaId), harga: 1150000 }
      : WARNA_CAT.filter(function (x) { return x.id === warnaId; })[0];
    if (!w) return 'Warna cat tidak ditemukan.';
    var h = jenis === 'mobil' ? w.harga * 3 : w.harga;
    if (h > 0) {
      var by = UANG.bayarPilihan(S, h, 'Repaint ' + knd.nama + ': ' + w.nama, S._metodeBayar || 'bank');
      if (by !== true) return by;
    }
    knd.warnaCat = w.hex || null;
    knd.warnaNama = w.nama;
    return { ok: true, menit: 60, teks: '🎨 ' + knd.nama + ' selesai dicat ' + w.nama + (h > 0 ? ' (' + rp(h) + ')' : '') + '! Langsung terlihat di jalan.' };
  }

  /* ---------- 19. Provider SIM, Ganti Nomor HP Kode Asli Indonesia & Sinyal Realistis ---------- */
  function gantiProvider(S, id, paksaNomorBaru) {
    var e = siapkan(S), p = PROVIDER_LIST.filter(function (x) { return x.id === id; })[0];
    if (!p) return 'Provider tidak ditemukan.';
    if (e.provider === id && !paksaNomorBaru) {
      /* Tetap izinkan beli kartu perdana baru untuk ganti nomor HP di provider yang sama! */
      paksaNomorBaru = true;
    }
    var biaya = 35000;
    var by = UANG.bayarPilihan(S, biaya, 'Kartu Perdana ' + p.nama, S._metodeBayar || 'dompet');
    if (by !== true) return by;
    e.provider = id;
    var noBaru = buatNomorHp(id);
    if (S.hp) {
      S.hp.nomor = noBaru;
      S.hp.masaAktif = Math.max(S.hp.masaAktif || 0, (S.hari || 0) + 30);
    }
    return { ok: true, nomor: noBaru, provider: id, teks: '📡 Kartu SIM diganti ke ' + p.nama + ' (' + rp(biaya) + ')! Nomor HP barumu: ' + noBaru };
  }
  function infoSinyal(S) {
    var e = siapkan(S);
    var p = PROVIDER_LIST.filter(function (x) { return x.id === e.provider; })[0] || PROVIDER_LIST[0];
    var tier = (g.KK_HIDUP && g.KK_HIDUP.tierWilayah) ? g.KK_HIDUP.tierWilayah(S) : 'kota';
    var bar = tier === 'desa' ? p.desa : tier === 'kabupaten' ? p.kab : p.kota;
    var cw = g.KK_DUNIA && g.KK_DUNIA.infoCuacaSekarang ? g.KK_DUNIA.infoCuacaSekarang(S) : null;
    if (cw && cw.hujan >= 2 && bar > 0) bar = Math.max(0, bar - 1);
    var teks = bar >= 4 ? '5G' : bar === 3 ? '4G+' : bar === 2 ? '4G' : bar === 1 ? 'E' : 'No Svc';
    var faktorOjol = bar >= 3 ? 1.0 : bar === 2 ? 0.90 : bar === 1 ? 0.55 : 0.15;
    return { provider: p, bar: bar, teks: teks, faktorOjol: faktorOjol, hilang: bar === 0 };
  }

  /* ---------- 20. Dana Pensiun & Mode Generasi ke-2 (Legacy) ---------- */
  function setorPensiun(S, nominal) {
    var e = siapkan(S);
    nominal = Math.max(100000, Math.round(+nominal || 500000));
    var by = UANG.bayarPilihan(S, nominal, 'Setor Dana Pensiun DPLK', S._metodeBayar || 'bank');
    if (by !== true) return by;
    e.pensiun = (e.pensiun || 0) + nominal;
    return { ok: true, teks: '🧓 Dana Pensiun DPLK bertambah ' + rp(nominal) + ' (Total: ' + rp(e.pensiun) + ', tumbuh 7,5%/thn & cair bulanan mulai usia 55 thn)!' };
  }
  function lanjutGenerasiAnak(S, anakId) {
    var e = siapkan(S);
    if (g.KK_DIRI && g.KK_DIRI.teruskanKeAnakManual) {
      var resGen = g.KK_DIRI.teruskanKeAnakManual(S, anakId);
      if (resGen && resGen.ok) {
        S.generasi = S.generasiKe || ((S.generasi || 1) + 1);
        e.paru = 100; e.burnout = false;
      }
      return resGen;
    }
    var uPem = KAL.usia(S.hari, S.profil && S.profil.tglLahir);
    var anak = (S.keluarga || []).filter(function (k) { return k.id === anakId && k.peran === 'anak'; })[0];
    if (!anak) return 'Pilih anak kandung yang akan melanjutkan generasi berikutnya.';
    var uAnak = KAL.usia(S.hari, anak.tglLahir);
    if (uPem < 48 && uAnak < 18) return 'Mode Generasi ke-2 terbuka saat usiamu ≥ 48 tahun atau anak sudah dewasa (≥ 18 tahun).';
    var namaLama = S.namaPemain || 'Orang Tua';
    var pasLama = (S.keluarga || []).filter(function (k) { return k && (k.peran === 'istri' || k.peran === 'suami' || k.peran === 'pasangan'); })[0];
    S.namaPemain = anak.nama;
    S.profil.gender = anak.gender || 'cowok';
    S.profil.tglLahir = anak.tglLahir || '2006-05-15';
    S.profil.pendidikan = uAnak >= 22 ? 's1' : 'sma';
    S.profil.kedinasan = {};
    S.profil.dokterTahap = '';
    if (anak.tampilan) { S.profil.tampilan = anak.tampilan; S.tampilan = anak.tampilan; }
    S.keluarga = (S.keluarga || []).filter(function (k) {
      return k && k.id !== anakId && k.peran !== 'istri' && k.peran !== 'suami' && k.peran !== 'pasangan' && k.peran !== 'serumah';
    });
    S.generasiKe = (S.generasiKe || S.generasi || 1) + 1;
    S.generasi = S.generasiKe;
    S.riwayatHb = { total: 0, daftar: [], bo: 0 };
    S.diri.stamina = Math.max(100, g.KK_STAMINA_MAKS(S)); S.diri.kesehatan = 100;
    S.diri.hiv = false; S.diri.sakit = null; S.diri.hamil = null; S.diri.rasaBersalah = 0;
    e.paru = 100; e.burnout = false;
    e.ortu = {
      berada: (S.bank.saldo || 0) >= 100000000,
      ayah: { nama: namaLama + ' (Gen-' + (S.generasi - 1) + ')', usia: uPem, hidup: true, warisanDiterima: false },
      ibu: { nama: (pasLama ? pasLama.nama : 'Ibu') + ' (Gen-' + (S.generasi - 1) + ')', usia: Math.max(40, uPem - 2), hidup: true, warisanDiterima: false },
      kirimBulan: -1, telpHari: -1
    };
    return { ok: true, teks: '👑 GENERASI KE-' + S.generasi + ' DIMULAI! Kini kamu bermain sebagai ' + anak.nama + ' (' + uAnak + ' thn) mewarisi seluruh rumah, kendaraan, bisnis & tabungan keluarga!' };
  }

  /* ---------- Simulasi Harian (Dipanggil 1x/hari — O(1) super ringan!) ---------- */
  function gantiHari(S, nLama, nBaru) {
    var e = siapkan(S), kabar = [], tL = KAL.tgl(nLama), tB = KAL.tgl(nBaru);
    /* 1. Fluktuasi Kurs USD harian (Rp14.800–Rp18.500) */
    var chgUsd = (Math.random() - 0.49) * 180, usdNyata = g.KK_SEJARAH && g.KK_SEJARAH.pasar ? g.KK_SEJARAH.pasar('usd', nBaru) : null;
    if (usdNyata != null) e.kursUsd = Math.round(usdNyata * (1 + (Math.random() - 0.5) * 0.006) / 10) * 10; /* P196: kurs nyata 2020–Nov 2026 */
    else e.kursUsd = Math.round(Math.max(14800, Math.min(18500, (e.kursUsd || 16200) + chgUsd)) / 10) * 10;
    /* 1b. Kurs SGD harian: USD/SGD bergerak 1,27–1,36, rupiah per SGD mengikuti kurs USD */
    e.usdSgd = Math.round(Math.max(1.27, Math.min(1.36, (e.usdSgd || 1.3) + (Math.random() - 0.5) * 0.012)) * 1000) / 1000;
    e.kursSgd = Math.round((e.kursUsd / e.usdSgd) / 10) * 10;
    /* 1c. Kurs MYR, THB, MMK, BDT & INR; BND dipatok 1:1 dengan SGD */
    e.usdMyr = Math.round(Math.max(4.0, Math.min(4.5, (e.usdMyr || 4.2) + (Math.random() - 0.5) * 0.02)) * 1000) / 1000;
    e.kursMyr = Math.round((e.kursUsd / e.usdMyr) / 10) * 10;
    e.usdThb = Math.round(Math.max(33.5, Math.min(36.5, (e.usdThb || 34.5) + (Math.random() - 0.5) * 0.15)) * 100) / 100;
    e.kursThb = Math.round((e.kursUsd / e.usdThb) / 5) * 5;
    e.usdMmk = Math.round(Math.max(2050, Math.min(2200, (e.usdMmk || 2100) + (Math.random() - 0.5) * 15)));
    e.kursMmk = Math.round((e.kursUsd / e.usdMmk) * 10) / 10;
    e.usdBdt = Math.round(Math.max(115, Math.min(125, (e.usdBdt || 119) + (Math.random() - 0.5) * 0.6)) * 10) / 10;
    e.kursBdt = Math.round((e.kursUsd / e.usdBdt) / 5) * 5;
    e.usdInr = Math.round(Math.max(82, Math.min(87, (e.usdInr || 84.5) + (Math.random() - 0.5) * 0.25)) * 100) / 100;
    e.kursInr = Math.round((e.kursUsd / e.usdInr) / 5) * 5;
    /* 1d. Kurs PKR, IRR, IQD, KWD, JOD & SAR (Tahap 3 Timur Tengah -> Arab Saudi) */
    e.usdPkr = Math.round(Math.max(272, Math.min(288, (e.usdPkr || 278.5) + (Math.random() - 0.5) * 0.8)) * 10) / 10;
    e.kursPkr = Math.round((e.kursUsd / e.usdPkr) * 10) / 10;
    e.usdIrr = Math.round(Math.max(61000, Math.min(69000, (e.usdIrr || 64800) + (Math.random() - 0.5) * 600)));
    e.kursIrr = Math.round((e.kursUsd / e.usdIrr) * 1000) / 1000;
    e.usdIqd = Math.round(Math.max(1290, Math.min(1340, (e.usdIqd || 1310) + (Math.random() - 0.5) * 6)));
    e.kursIqd = Math.round((e.kursUsd / e.usdIqd) * 100) / 100;
    e.usdKwd = Math.round(Math.max(0.302, Math.min(0.314, (e.usdKwd || 0.308) + (Math.random() - 0.5) * 0.002)) * 1000) / 1000;
    e.kursKwd = Math.round((e.kursUsd / e.usdKwd) / 50) * 50;
    e.usdJod = 0.709;
    e.kursJod = Math.round((e.kursUsd / e.usdJod) / 10) * 10;
    e.usdSar = 3.75; /* Riyal Saudi dipatok tetap 3,75 SAR per 1 USD */
    e.kursSar = Math.round((e.kursUsd / e.usdSar) / 10) * 10;
    /* 1e. Kurs Southeast Asia (LAK, KHR, VND, PHP) */
    e.usdLak = Math.round(Math.max(20800, Math.min(22600, (e.usdLak || 21600) + (Math.random() - 0.5) * 180)));
    e.kursLak = Math.round((e.kursUsd / e.usdLak) * 1000) / 1000;
    e.usdKhr = Math.round(Math.max(4000, Math.min(4150, (e.usdKhr || 4050) + (Math.random() - 0.5) * 15)));
    e.kursKhr = Math.round((e.kursUsd / e.usdKhr) * 100) / 100;
    e.usdVnd = Math.round(Math.max(24600, Math.min(26200, (e.usdVnd || 25400) + (Math.random() - 0.5) * 140)));
    e.kursVnd = Math.round((e.kursUsd / e.usdVnd) * 1000) / 1000;
    e.usdPhp = Math.round(Math.max(55.5, Math.min(60.5, (e.usdPhp || 58.2) + (Math.random() - 0.5) * 0.25)) * 10) / 10;
    e.kursPhp = Math.round((e.kursUsd / e.usdPhp) / 2) * 2;
    /* 2. Macet / Demo acak kota (~6%/hari di kota) */
    e.macetHari = Math.random() < 0.06 ? nBaru : -1;
    /* Gym: perpanjangan otomatis bulanan via autodebit bank, kecuali dibatalkan atau saldo debit tidak mencukupi */
    if ((e.gymSampai || -1) >= 0 && e.gymSampai < nBaru && e.gymAuto !== false) {
      var biayaGym = 350000;
      var byGym = UANG.bayarPilihan(S, biayaGym, 'Perpanjangan Otomatis Membership Gym Bulanan', 'bank');
      if (byGym === true) {
        e.gymSampai = nBaru + 30;
        e.gymAuto = true;
        kabar.push('🏋️ Membership Gym diperpanjang otomatis ' + rp(biayaGym) + ' (autodebit bank) untuk 30 hari ke depan!');
      } else {
        e.gymAuto = false;
        kabar.push('⚠️ Perpanjangan otomatis Membership Gym gagal karena saldo debit/bank tidak mencukupi (' + rp(biayaGym) + '). Langganan dihentikan.');
      }
    }
    /* P693: hasil gym PERMANEN (tidak perlu berlangganan terus). Baru menyusut jika 5 tahun (1.825 hari) sama sekali tidak latihan */
    var fkGym = fokusGym(S);
    if (fkGym) {
      if (typeof e.gymTerakhir !== 'number') e.gymTerakhir = nBaru; /* save lama: mulai hitung dari sekarang */
      if (nBaru - e.gymTerakhir > 1825) {
        GYM_BAGIAN.forEach(function (k) { fkGym[k] = Math.max(0, (fkGym[k] || 0) * 0.995); });
        if (nBaru - e.gymTerakhir === 1826) kabar.push('💤 Sudah 5 tahun kamu tidak latihan gym sama sekali — massa otot & stamina maksimal mulai menyusut pelan. Latihan lagi untuk menghentikannya!');
      }
    }
    if (S.diri && S.diri.stamina > staminaMaks(S)) S.diri.stamina = staminaMaks(S);
    if (e.macetHari === nBaru) kabar.push('🚧 Info Lalu Lintas: Ada demo/macet padat di jalan utama hari ini, waktu tempuh sedikit lebih lama.');
    /* 3. Kesehatan Mental (Burnout) & Paru-paru & Program Berhenti Merokok */
    if ((S.diri && S.diri.stres || 0) >= 82) { e.burnout = true; kabar.push('🧠 Stres berat memicu Burnout! Istirahat, Gym, atau Medical Check-Up di APK Ekosistem.'); }
    if (S.rokok && (S.rokok.hariIni || 0) >= 24) e.paru = Math.max(45, e.paru - 1);
    if (e.sakauSampai > 0) {
      if (nBaru > e.sakauSampai) {
        e.sakauSampai = -1; e.paru = 100;
        kabar.push('🚭 SELAMAT! Kamu berhasil melewati 7 hari berhenti merokok! Paru-paru pulih 100% & stamina jauh lebih awet!');
      } else {
        kabar.push('🚭 Hari ke-' + (8 - (e.sakauSampai - nBaru)) + '/7 berhenti merokok (fase sakau — tahan godaan!).');
      }
    }
    /* 4. Peliharaan di rumah */
    if (e.hewan.length) {
      if (e.pakanSampai >= nBaru) {
        var totStr = e.hewan.reduce(function (t, x) { var m = HEWAN_LIST.filter(function (a) { return a.id === x.id; })[0]; return t + (m ? m.stresTurun : 5); }, 0);
        if (g.KK_HIDUP) g.KK_HIDUP.ubahStres(S, -Math.min(18, totStr));
      } else {
        kabar.push('🐾 Pakan hewan peliharaan habis! Beli pakan di APK Ekosistem → Peliharaan.');
      }
    }
    /* 5. Kolam Koi mengurangi stres tiap pagi */
    if (e.renovasi && e.renovasi.kolam_koi && g.KK_HIDUP) g.KK_HIDUP.ubahStres(S, -10);
    /* 6. Pinjol Ilegal: bunga harian 3% & sebar data jika telat 1 hari! */
    if (e.pinjol) {
      e.pinjol.total = Math.round(e.pinjol.total * 1.03 / 5000) * 5000;
      if (nBaru > e.pinjol.tempoHari) {
        if (!e.pinjol.sebarData) {
          e.pinjol.sebarData = true;
          (S.teman || []).forEach(function (tm) { tm.hubungan = Math.max(0, (tm.hubungan || 40) - 20); });
          (S.keluarga || []).forEach(function (kl) { if (kl.bahagia != null) kl.bahagia = Math.max(0, kl.bahagia - 18); });
          if (g.KK_HIDUP) g.KK_HIDUP.ubahStres(S, 30);
          kabar.push('☠️ PINJOL ILEGAL SEBAR DATA KE SELURUH KONTAK TEMAN & KELUARGA! Hubungan semua teman anjlok −20%! Segera lunasi (' + rp(e.pinjol.total) + ')!');
        } else {
          kabar.push('☠️ Teror Pinjol Ilegal berlanjut! Total tagihan membengkak jadi ' + rp(e.pinjol.total) + '.');
        }
      }
    }
    /* 7. Pegadaian: lelang otomatis jika lewat 15 hari dari jatuh tempo (P666: sita motor asli jika gadai BPKB gagal tebus!) */
    if (e.gadai.length) {
      e.gadai = e.gadai.filter(function (gd) {
        if (nBaru > gd.tempoHari + 15) {
          if (gd.jenis === 'bpkb_motor') {
            if (Array.isArray(S.armadaMotor) && S.armadaMotor.length) {
              var idxG = -1;
              if (gd.motorId) idxG = S.armadaMotor.findIndex(function (m) { return m && m.id === gd.motorId; });
              if (idxG < 0) idxG = S.motorAktif || 0;
              if (idxG >= 0 && idxG < S.armadaMotor.length) {
                S.armadaMotor.splice(idxG, 1);
                S.motorAktif = Math.min(S.motorAktif || 0, Math.max(0, S.armadaMotor.length - 1));
                S.motor = S.armadaMotor[S.motorAktif] || null;
              }
            } else if (S.motor) {
              S.motor = null;
            }
            if (!S.motor && S.ojek && S.ojek.mode === 'motor') { S.ojek.online = false; S.ojek.tawaran = null; }
            kabar.push('⚖️ ' + gd.nama + ' dilelang Pegadaian & unit motor resmi disita karena melewati batas tebus 15 hari.');
          } else {
            kabar.push('⚖️ Barang gadai ' + gd.nama + ' dilelang Pegadaian karena lewat batas tebus.');
          }
          return false;
        }
        return true;
      });
    }
    /* 8. Kejadian Viral Sosial Media (~2%/hari) */
    if (Math.random() < 0.008 && S.dunia && S.dunia.sosmed) { /* P196: viral jarang (sekitar 3x setahun), apresiasi ikut harga tahun game */
      if (e.reputasi >= 55 && Math.random() < 0.72) {
        var fBaru = 400 + Math.floor(Math.random() * 1400), bonusV = g.KK_HARGA ? g.KK_HARGA(S, 1250000) : 1250000;
        S.dunia.sosmed.ig = (S.dunia.sosmed.ig || 0) + fBaru;
        S.dunia.sosmed.viralSampai = nBaru + 4;
        e.reputasi = Math.min(100, e.reputasi + 12);
        S.bank.saldo += bonusV;
        S.bank.mutasi.unshift({ n: nBaru, ket: 'Apresiasi Viral Baik & Undangan Podcast', jml: bonusV });
        kabar.push('🌟 VIRAL POSITIF! Aksi jujurmu di jalan terekam warga (+' + fBaru + ' pengikut IG & apresiasi ' + rp(bonusV) + ')!');
      } else {
        e.reputasi = Math.max(10, e.reputasi - 22);
        e.suspendOjolSampai = nBaru + 2;
        kabar.push('📉 VIRAL NEGATIF! Video salah paham di jalan ramai di X/Threads. Reputasi turun ke ' + e.reputasi + ' & akun ojol kena suspend 2 hari (buat klarifikasi di Sosmed!).');
      }
    }
    /* 9. Pergantian Bulan: Kos-kosan Passive Income, Harga BBM, Pensiun, SLIK DC, & Pemilu */
    if (tB.m !== tL.m) {
      e.faktorBbm = Math.round((0.94 + Math.random() * 0.14) * 100) / 100;
      if (e.kosan && e.kosan.pintu > 0) {
        var ks = pastikanKosan(e.kosan);
        /* P246 (Poin 7): logika bisnis kos realistis — okupansi naik turun, kebersihan, kerusakan, tunggakan, biaya air/listrik/penjaga, & kas tertahan! */
        ks.kebersihan = Math.max(20, Math.min(100, (ks.kebersihan || 80) + (ks.penjaga > 0 ? 12 : -14)));
        if (!ks.rusak && Math.random() < 0.16) { ks.rusak = true; kabar.push('🏚️ Drama Anak Kos: Ada atap bocor / pompa rusak di Kos-kosan! Segera perbaiki di menu Kos-kosan agar penghuni tidak kabur.'); }
        var wajarK = hargaWajarKosan(ks);
        var rasioHarga = (ks.sewaPintu || wajarK) / Math.max(1, wajarK);
        var keluar = 0, masuk = 0;
        if (ks.terisi > 0) {
          var pKeluar = 0.08 + (rasioHarga > 1.2 ? 0.28 : 0) + (ks.rusak ? 0.18 : 0) + (ks.kebersihan < 50 ? 0.2 : 0);
          for (var ci = 0; ci < ks.terisi; ci++) if (Math.random() < pKeluar) keluar++;
        }
        var kosongK = Math.max(0, ks.pintu - (ks.terisi - keluar));
        if (kosongK > 0) {
          var pMasuk = (rasioHarga <= 0.9 ? 0.55 : rasioHarga <= 1.08 ? 0.35 : rasioHarga <= 1.25 ? 0.16 : 0.04) + (ks.promoBulan > 0 ? 0.28 : 0) + (ks.fasilitas.wifi ? 0.08 : 0) - (ks.rusak ? 0.18 : 0);
          for (var cj = 0; cj < kosongK; cj++) if (Math.random() < Math.max(0.02, pMasuk)) masuk++;
        }
        ks.terisi = Math.max(0, Math.min(ks.pintu, ks.terisi - keluar + masuk));
        if (ks.promoBulan > 0) ks.promoBulan--;
        var tunggak = (ks.terisi >= 2 && Math.random() < 0.25) ? 1 : 0;
        var bayarPintu = Math.max(0, ks.terisi - tunggak);
        var omzetKos = Math.round(bayarPintu * (ks.sewaPintu || 850000) / 10000) * 10000;
        if (g.KK_STAF && g.KK_STAF.bisnis) g.KK_STAF.bisnis.pastikanDaftar(S, ks, 'penjaga', 'gajiPenjaga', null, 'Kos-Kosan');
        var totGajiKos = (g.KK_STAF && g.KK_STAF.bisnis) ? g.KK_STAF.bisnis.totalGajiBulan(ks, 'penjaga', 'gajiPenjaga') : ((ks.penjaga || 0) * 1350000);
        var biayaOpsKos = Math.round((ks.pintu * 85000 + ks.terisi * 65000 + (ks.fasilitas.wifi ? 350000 : 0) + totGajiKos) / 10000) * 10000;
        var hasilKos = omzetKos - biayaOpsKos;
        ks.kas = Math.max(0, (ks.kas || 0) + hasilKos);
        ks.totalHasil = (ks.totalHasil || 0) + hasilKos;
        ks.riwayat.unshift({ n: nBaru, terisi: ks.terisi, pintu: ks.pintu, omzet: omzetKos, biaya: biayaOpsKos, laba: hasilKos, tunggak: tunggak });
        if (ks.riwayat.length > 12) ks.riwayat.length = 12;
        if (hasilKos > 0) S.penghasilanBulanIni = (S.penghasilanBulanIni || 0) + hasilKos;
        kabar.push('🏘️ Laporan Kos-kosan (' + ks.terisi + '/' + ks.pintu + ' kamar terisi' + (tunggak ? ', 1 telat bayar' : '') + '): ' + (hasilKos >= 0 ? 'laba +' : 'rugi ') + rp(hasilKos) + ' (Kas Kos: ' + rp(ks.kas) + ' — ambil di menu Kos-kosan).');
      }
      if (e.pensiun > 0) {
        e.pensiun = Math.round(e.pensiun * (1 + 0.075 / 12));
        var uP = KAL.usia(nBaru, S.profil && S.profil.tglLahir);
        if (uP >= 55) {
          var cairP = Math.round(e.pensiun * 0.012 / 10000) * 10000;
          S.bank.saldo += cairP;
          S.bank.mutasi.unshift({ n: nBaru, ket: 'Pencairan Bulanan Dana Pensiun DPLK', jml: cairP });
          kabar.push('🧓 Dana Pensiun bulanan cair ' + rp(cairP) + ' ke rekening!');
        }
      }
      var slk = hitungSlik(S);
      if (slk.kol >= 5) {
        if (g.KK_HIDUP) g.KK_HIDUP.ubahStres(S, 20);
        kabar.push('🚨 SLIK OJK KOL 5 (MACET): Debt Collector mendatangi rumah menagih tunggakan ' + rp(slk.totalTunggakan) + ' (' + slk.rincian.join(', ') + ')!');
      }
      if (tB.m === 3 && e.sptTahun !== tB.y) kabar.push('📄 Bulan Maret: Jangan lupa lapor SPT Tahunan ' + tB.y + ' di APK Ekosistem!');
      if (pemutihanAktif(S)) kabar.push('🏷️ Pemprov menggelar PEMUTIHAN DENDA PAJAK STNK bulan ini (s/d tgl 20)!');
    }
    /* 10. Pergantian Tahun: Inflasi 3–5%, Pemilu/UMK, & Usia Orang Tua + Warisan MAKS 2x (1x Ayah, 1x Ibu) */
    if (tB.y !== tL.y) {
      var SJ = g.KK_SEJARAH, infNyata = SJ ? SJ.inflasiTahun(tB.y - 1) : null, umpNyata = SJ ? SJ.umpTahun(tB.y) : null;
      var infBaru = infNyata != null ? infNyata : 0.025 + Math.random() * 0.01;
      var naikUmk = umpNyata != null ? umpNyata : 0.04 + Math.random() * 0.03;
      /* P196: sampai Nov 2026 harga dan upah mengikuti data sejarah (KK_SEJARAH.terapkan); indeks game baru berjalan sesudahnya */
      if (!(SJ && nBaru <= SJ.AKHIR_NYATA)) {
        e.inflasi = Math.round((e.inflasi || 1) * (1 + infBaru) * 1000) / 1000;
        e.umkMult = Math.round((e.umkMult || 1) * (1 + naikUmk) * 1000) / 1000;
      }
      kabar.push('📊 Ekonomi ' + tB.y + ': Inflasi tahunan +' + (infBaru * 100).toFixed(1) + '% & UMK resmi naik +' + (naikUmk * 100).toFixed(1) + '%!');
      if (tB.y % 5 === 4 || tB.y % 5 === 0) {
        e.pemiluTahun = tB.y;
        kabar.push('🗳️ Tahun Politik & Pemilu ' + tB.y + '! Suasana kampanye ramai di kota/desa & kebijakan ekonomi baru menanti.');
      }
      /* Usia orang tua bertambah; jika wafat & ortu berada → warisan TEPAT 1x dari Ayah & 1x dari Ibu (maks 2 kali!) */
      ['ayah', 'ibu'].forEach(function (siapa) {
        var ot = e.ortu && e.ortu[siapa];
        if (!ot || !ot.hidup) return;
        ot.usia = (ot.usia || 56) + 1;
        var pelWafat = ot.usia >= 78 ? 0.25 : ot.usia >= 68 ? 0.09 : ot.usia >= 60 ? 0.025 : 0.005;
        if (Math.random() < pelWafat) {
          ot.hidup = false;
          if (e.ortu.berada && !ot.warisanDiterima) {
            ot.warisanDiterima = true;
            var nomW = siapa === 'ayah' ? (120000000 + Math.floor(Math.random() * 180) * 1000000) : (85000000 + Math.floor(Math.random() * 130) * 1000000);
            S.bank.saldo += nomW;
            S.bank.mutasi.unshift({ n: nBaru, ket: 'Warisan sah dari ' + (siapa === 'ayah' ? 'Almarhum Ayah' : 'Almarhumah Ibu'), jml: nomW });
            kabar.push('🕊️ Innalillahi/Turut berduka: ' + (siapa === 'ayah' ? 'Ayah' : 'Ibu') + ' (' + ot.usia + ' thn) berpulang. Kamu menerima warisan sah sebesar ' + rp(nomW) + ' (1/2 jatah warisan orang tua).');
          } else {
            kabar.push('🕊️ Berita duka dari kampung: ' + (siapa === 'ayah' ? 'Ayah' : 'Ibu') + ' (' + ot.usia + ' thn) telah berpulang dengan tenang.');
          }
        }
      });
    }
    return kabar;
  }

  g.KK_STAMINA_MAKS = staminaMaks;
  g.KK_GYM_FOKUS = fokusGym;
  g.KK_EKO = {
    PROVIDER_LIST: PROVIDER_LIST, RENOVASI_LIST: RENOVASI_LIST, HEWAN_LIST: HEWAN_LIST,
    KOSAN_PAKET: KOSAN_PAKET, MODIF_PART: MODIF_PART, WARNA_CAT: WARNA_CAT,
    siapkan: siapkan, cekOverheatHp: cekOverheatHp, serviceHp: serviceHp,
    hitungSlik: hitungSlik, notifBayarDekat: notifBayarDekat,
    gadaiBarang: gadaiBarang, nilaiTebusGadai: nilaiTebusGadai, tebusGadai: tebusGadai,
    cekBanjirMogok: cekBanjirMogok, kurasMesinAir: kurasMesinAir,
    klarifikasiSosmed: klarifikasiSosmed, infoOrdal: infoOrdal, mintaRekomendasi: mintaRekomendasi,
    beliRenovasi: beliRenovasi, faktorHematPln: faktorHematPln,
    pemutihanAktif: pemutihanAktif, laporSpt: laporSpt,
    pinjamPinjol: pinjamPinjol, lunasPinjol: lunasPinjol,
    daftarGym: daftarGym, toggleAutoGym: toggleAutoGym, latihanGym: latihanGym, mulaiBerhentiRokok: mulaiBerhentiRokok, medicalCheckup: medicalCheckup,
    beliHewan: beliHewan, beliPakanHewan: beliPakanHewan, lombaBurung: lombaBurung,
    daftarLelang: daftarLelang, ikutBidLelang: ikutBidLelang,
    bangunKosan: bangunKosan, kelolaKosan: kelolaKosan, pastikanKosan: pastikanKosan, hargaWajarKosan: hargaWajarKosan,
    kirimOrtu: kirimOrtu, teleponOrtu: teleponOrtu,
    transaksiUsd: transaksiUsd, transaksiSgd: transaksiSgd, bayarSgd: bayarSgd, terimaSgd: terimaSgd, transaksiLn: transaksiLn, bayarLn: bayarLn, terimaLn: terimaLn, kursLn: kursLn, MATA_LN: MATA_LN, modifKendaraan: modifKendaraan, catKendaraan: catKendaraan,
    gantiProvider: gantiProvider, buatNomorHp: buatNomorHp, PREFIX_PROVIDER: PREFIX_PROVIDER, infoSinyal: infoSinyal,
    setorPensiun: setorPensiun, lanjutGenerasiAnak: lanjutGenerasiAnak,
    gantiHari: gantiHari
  };
})(window);
