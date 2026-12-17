/* tempat_makan.js — P421: makan & minum harus singgah ke tempatnya (warkop, coffee shop, nasi goreng, bakso & mie ayam,
   RM Padang, warteg, soto, sate, ayam geprek, kuliner khas, minimarket). Satu-satunya beli dari rumah: GoFood.
   Harga dasar = harga 2020 kota acuan (makan Rp15.000), ikut faktor kota & tahun (KK_HARGA).
   Rokok dibeli di warung/minimarket: ecer, bungkus, slop (10 bks), bal (10 slop), dus — harga per tahun ikut kenaikan cukai. */
(function (g) {
  'use strict';
  var N = g.KK_NYATA || {};

  /* jam: [buka, tutup] jam bulat; tutup < buka berarti lewat tengah malam; null = 24 jam */
  var JENIS = [
    { id: 'warkop', nama: 'Warkop', ikon: '☕', jam: null, km: [0.3, 1.4], colokan: true, rokok: 'warung', ket: 'Kopi, gorengan & Indomie',
      menu: [
        { id: 'kopi', nama: 'Kopi hitam', h: 4000, ky: 0, mn: 20, st: 12, minum: true },
        { id: 'kopisusu', nama: 'Kopi susu', h: 6000, ky: 3, mn: 22, st: 14, minum: true },
        { id: 'tehpanas', nama: 'Teh manis panas', h: 3000, ky: 2, mn: 25, st: 4, minum: true },
        { id: 'esteh', nama: 'Es teh manis', h: 4000, ky: 3, mn: 100, st: 3, minum: true },
        { id: 'gorengan', nama: 'Gorengan 5 biji', h: 5000, ky: 18, mn: 0, st: 0, lemak: true },
        { id: 'mierebus', nama: 'Indomie rebus + telur', h: 10000, ky: 45, mn: 15, st: 2, lemak: true },
        { id: 'miegoreng', nama: 'Indomie goreng + telur', h: 10000, ky: 48, mn: 0, st: 2, lemak: true },
        { id: 'rotibakar', nama: 'Roti bakar coklat keju', h: 12000, ky: 30, mn: 0, st: 0 },
        { id: 'air', nama: 'Air mineral 600 ml', h: 4000, ky: 0, mn: 100, st: 0, minum: true }
      ] },
    { id: 'coffeeshop', nama: 'Coffee Shop', ikon: '🧋', jam: [10, 22], km: [0.6, 2.8], colokan: true, ket: 'AC, WiFi & kopi kekinian',
      menu: [
        { id: 'esaren', nama: 'Es kopi susu gula aren', h: 18000, ky: 5, mn: 30, st: 25, minum: true },
        { id: 'americano', nama: 'Americano', h: 22000, ky: 0, mn: 25, st: 28, minum: true },
        { id: 'latte', nama: 'Caffe latte', h: 28000, ky: 5, mn: 28, st: 22, minum: true },
        { id: 'matcha', nama: 'Matcha latte', h: 30000, ky: 8, mn: 30, st: 8, minum: true },
        { id: 'croissant', nama: 'Croissant butter', h: 25000, ky: 25, mn: 0, st: 0 },
        { id: 'air', nama: 'Air mineral', h: 8000, ky: 0, mn: 100, st: 0, minum: true }
      ] },
    { id: 'nasgor', nama: 'Nasi Goreng', ikon: '🍳', jam: [17, 1], km: [0.4, 2.2], ket: 'Nasi goreng, mie & mie tiau (sore–malam)',
      menu: [
        { id: 'nasgor', nama: 'Nasi goreng', h: 15000, ky: 78, mn: 5, st: 3, lemak: true },
        { id: 'nasgorspesial', nama: 'Nasi goreng spesial telur', h: 20000, ky: 85, mn: 5, st: 3, lemak: true },
        { id: 'miegoreng', nama: 'Mie goreng', h: 15000, ky: 72, mn: 5, st: 3, lemak: true },
        { id: 'mierebus', nama: 'Mie rebus', h: 15000, ky: 65, mn: 18, st: 3, lemak: true },
        { id: 'mietiau', nama: 'Mie tiau goreng', h: 17000, ky: 75, mn: 5, st: 3, lemak: true },
        { id: 'kwetiaurebus', nama: 'Kwetiau rebus', h: 17000, ky: 68, mn: 18, st: 3, lemak: true },
        { id: 'capcay', nama: 'Capcay kuah', h: 18000, ky: 55, mn: 15, st: 2, sehat: true },
        { id: 'esteh', nama: 'Es teh manis', h: 4000, ky: 3, mn: 100, st: 3, minum: true }
      ] },
    { id: 'bakso', nama: 'Bakso & Mie Ayam', ikon: '🍜', jam: [10, 21], km: [0.4, 2.4], ket: 'Bakso urat & mie ayam',
      menu: [
        { id: 'bakso', nama: 'Bakso biasa', h: 12000, ky: 55, mn: 20, st: 2, lemak: true },
        { id: 'baksourat', nama: 'Bakso urat', h: 15000, ky: 62, mn: 20, st: 2, lemak: true },
        { id: 'mieayam', nama: 'Mie ayam', h: 12000, ky: 58, mn: 8, st: 2, lemak: true },
        { id: 'mieayambakso', nama: 'Mie ayam bakso', h: 17000, ky: 72, mn: 12, st: 2, lemak: true },
        { id: 'esjeruk', nama: 'Es jeruk', h: 5000, ky: 3, mn: 38, st: 3, minum: true },
        { id: 'esteh', nama: 'Es teh manis', h: 4000, ky: 3, mn: 100, st: 3, minum: true }
      ] },
    { id: 'padang', nama: 'Rumah Makan Padang', ikon: '🍛', jam: [7, 22], km: [0.8, 3.2], sahur: true, ket: 'Enak, porsi kenyang, harga paling mahal',
      menu: [
        { id: 'rendang', nama: 'Nasi rendang', h: 28000, ky: 88, mn: 5, st: 4, lemak: true },
        { id: 'ayampop', nama: 'Nasi ayam pop', h: 25000, ky: 82, mn: 5, st: 4 },
        { id: 'dendeng', nama: 'Nasi dendeng balado', h: 30000, ky: 86, mn: 5, st: 4, lemak: true },
        { id: 'kikil', nama: 'Nasi gulai kikil', h: 22000, ky: 78, mn: 8, st: 3, lemak: true },
        { id: 'ayambakar', nama: 'Nasi ayam bakar', h: 25000, ky: 82, mn: 5, st: 4 },
        { id: 'tehtelur', nama: 'Teh telur', h: 12000, ky: 10, mn: 20, st: 12, minum: true },
        { id: 'esteh', nama: 'Es teh manis', h: 6000, ky: 3, mn: 100, st: 3, minum: true }
      ] },
    { id: 'warteg', nama: 'Warteg', ikon: '🍚', jam: null, km: [0.3, 1.8], rokok: 'warung', sahur: true, ket: 'Paling hemat, buka 24 jam',
      menu: [
        { id: 'nasisayur', nama: 'Nasi sayur + tempe orek', h: 10000, ky: 60, mn: 10, st: 2, sehat: true },
        { id: 'nasitelur', nama: 'Nasi telur balado + sayur', h: 12000, ky: 66, mn: 8, st: 2 },
        { id: 'nasitongkol', nama: 'Nasi ikan tongkol + sayur', h: 14000, ky: 70, mn: 8, st: 3, sehat: true },
        { id: 'nasiayam', nama: 'Nasi ayam goreng + sayur', h: 16000, ky: 75, mn: 8, st: 3, lemak: true },
        { id: 'tehpanas', nama: 'Teh manis panas', h: 3000, ky: 2, mn: 25, st: 4, minum: true },
        { id: 'esteh', nama: 'Es teh manis', h: 4000, ky: 3, mn: 100, st: 3, minum: true }
      ] },
    { id: 'soto', nama: 'Warung Soto', ikon: '🥣', jam: [6, 15], km: [0.5, 2.4], ket: 'Sarapan hangat (pagi–siang)',
      menu: [
        { id: 'sotoayam', nama: 'Soto ayam + nasi', h: 15000, ky: 72, mn: 22, st: 3, sehat: true },
        { id: 'sotodaging', nama: 'Soto daging + nasi', h: 22000, ky: 76, mn: 22, st: 3 },
        { id: 'sotobetawi', nama: 'Soto betawi + nasi', h: 25000, ky: 80, mn: 20, st: 3, lemak: true },
        { id: 'kerupuk', nama: 'Kerupuk', h: 2000, ky: 5, mn: 0, st: 0 },
        { id: 'esteh', nama: 'Es teh manis', h: 4000, ky: 3, mn: 100, st: 3, minum: true }
      ] },
    { id: 'sate', nama: 'Warung Sate', ikon: '🍢', jam: [16, 23], km: [0.6, 2.8], ket: 'Sate ayam & kambing (sore–malam)',
      menu: [
        { id: 'sateayam', nama: 'Sate ayam 10 tusuk + lontong', h: 22000, ky: 76, mn: 5, st: 3, lemak: true },
        { id: 'satepadang', nama: 'Sate padang + ketupat', h: 20000, ky: 72, mn: 8, st: 3, lemak: true },
        { id: 'satekambing', nama: 'Sate kambing 10 tusuk + nasi', h: 35000, ky: 80, mn: 5, st: 4, lemak: true },
        { id: 'esteh', nama: 'Es teh manis', h: 4000, ky: 3, mn: 100, st: 3, minum: true }
      ] },
    { id: 'geprek', nama: 'Ayam Geprek', ikon: '🍗', jam: [10, 22], km: [0.5, 2.6], ket: 'Ayam geprek sambal pedas',
      menu: [
        { id: 'geprek', nama: 'Ayam geprek + nasi', h: 15000, ky: 75, mn: 5, st: 3, lemak: true },
        { id: 'geprekkeju', nama: 'Geprek keju + nasi', h: 20000, ky: 78, mn: 5, st: 3, lemak: true },
        { id: 'geprekmozza', nama: 'Geprek mozzarella + nasi', h: 25000, ky: 80, mn: 5, st: 3, lemak: true },
        { id: 'esjeruk', nama: 'Es jeruk', h: 5000, ky: 3, mn: 38, st: 3, minum: true },
        { id: 'esteh', nama: 'Es teh manis', h: 4000, ky: 3, mn: 100, st: 3, minum: true }
      ] },
    { id: 'khas', nama: 'Kuliner Khas', ikon: '🍲', jam: [9, 21], km: [1.0, 3.8], ket: 'Masakan khas daerah setempat', menu: null },
    { id: 'minimarket', nama: 'Minimarket', ikon: '🏪', jam: null, km: [0.2, 1.2], colokan: true, rokok: 'minimarket', ket: 'Minuman dingin, roti & rokok (24 jam)',
      menu: [
        { id: 'air', nama: 'Air mineral 600 ml', h: 3500, ky: 0, mn: 100, st: 0, minum: true },
        { id: 'tehbotol', nama: 'Teh botol dingin', h: 5000, ky: 4, mn: 100, st: 4, minum: true },
        { id: 'kopibotol', nama: 'Kopi susu botol dingin', h: 8000, ky: 5, mn: 28, st: 22, minum: true },
        { id: 'energi', nama: 'Minuman berenergi', h: 7000, ky: 0, mn: 25, st: 30, minum: true },
        { id: 'susukotak', nama: 'Susu kotak 250 ml', h: 6000, ky: 8, mn: 20, st: 3, minum: true, sehat: true },
        { id: 'roti', nama: 'Roti isi', h: 8000, ky: 25, mn: 0, st: 0 }
      ] }
  ];
  var TAKJIL = [
    { id: 'kolak', nama: 'Kolak pisang (takjil)', h: 8000, ky: 22, mn: 15, st: 6 },
    { id: 'esbuah', nama: 'Es buah (takjil)', h: 10000, ky: 10, mn: 35, st: 6, minum: true }
  ];
  var SAHUR = { id: 'paketsahur', nama: 'Paket sahur (nasi, lauk, teh)', h: 15000, ky: 80, mn: 20, st: 4 };

  /* ---------- rokok: harga 2020 (warung, per bungkus) + kenaikan cukai per tahun ---------- */
  var ROKOK_2020 = { sampoerna_mild16: 23500, surya16: 25000, surya12: 18000, djarum_super16: 24000, djarum_mld: 18500, marlboro_merah: 26500, marlboro_ice: 27000, la_bold: 25000, esse_change: 27500, camel_yellow: 22000, juara_kretek: 12000 };
  var CUKAI = { 2020: 1, 2021: 1.12, 2022: 1.232, 2023: 1.355, 2024: 1.49, 2025: 1.565, 2026: 1.61 };
  var KEMASAN = [
    { id: 'ecer', nama: 'Ecer', bks: 0, diskon: 1 },
    { id: 'bks', nama: 'Bungkus', bks: 1, diskon: 1 },
    { id: 'slop', nama: 'Slop', bks: 10, diskon: 0.95, ket: '10 bks' },
    { id: 'bal', nama: 'Bal', bks: 100, diskon: 0.92, ket: '10 slop' },
    { id: 'dus', nama: 'Dus', bks: 600, diskon: 0.89, ket: '6 bal' }
  ];
  /* P422: isi bal & dus mengikuti isi batang (sesuai distribusi Gudang Garam):
     isi 12 → 1 bal = 20 slop (200 bks), 1 dus = 4 bal (800 bks); isi 16 → 1 bal = 10 slop, 1 dus = 6 bal (600 bks);
     isi 20 (rokok putih) → 1 bal = 10 slop, 1 dus = 5 bal (500 bks) */
  function isiKemasan(isi) {
    if (isi <= 12) return { balSlop: 20, dusBal: 4 };
    if (isi >= 20) return { balSlop: 10, dusBal: 5 };
    return { balSlop: 10, dusBal: 6 };
  }

  function tahun(S) { return (g.KK_KAL && g.KK_KAL.tgl) ? g.KK_KAL.tgl(S.hari).y : 2020; }
  function rp(n) { return 'Rp' + Math.round(n).toLocaleString('id-ID'); }
  function negAktif(S) {
    var id = (g.KK_DIRI && g.KK_DIRI.kabDi) ? g.KK_DIRI.kabDi(S) : ((S && S.travel && S.travel.aktif && S.travel.di) ? S.travel.di : (S && S.ojek && S.ojek.lokasi && S.ojek.lokasi.kabId) || (S && S.kota) || 'pontianak');
    return (g.KK_LN && g.KK_LN.negaraKab) ? g.KK_LN.negaraKab(id) : 'id';
  }
  function faktorNegara(neg) {
    if (!neg || neg === 'id') return 1;
    if (/^(ch|no|is)$/.test(neg)) return 16.0;
    if (/^(gb|dk|se|lu|mc)$/.test(neg)) return 13.5;
    if (/^(de|fr|nl|be|at|fi|ie|it|es|pt|ad|sm|va|mt|cy|gr)$/.test(neg)) return 12.0;
    if (/^(ae|qa|kw|bh|om)$/.test(neg)) return 8.5;
    if (/^(jp|kr|hk|mo)$/.test(neg)) return 7.5;
    if (/^(sg|bn)$/.test(neg)) return 5.5;
    if (/^(sa|tw)$/.test(neg)) return 4.5;
    if (/^(pl|cz|sk|hu|si|hr|ee|lv|lt)$/.test(neg)) return 4.2;
    if (/^(tr|cn|ru|ro|bg|rs|ba|me|mk|al|ua|md|by|ge|az|am)$/.test(neg)) return 3.2;
    if (/^(my|th|mv)$/.test(neg)) return 2.6;
    if (/^(ph|vn|kz|uz|ir|iq|jo|lb|sy|ps|tl)$/.test(neg)) return 2.0;
    return 1.5;
  }
  function kotaRef(S) {
    var id = (g.KK_DIRI && g.KK_DIRI.kabDi) ? g.KK_DIRI.kabDi(S) : ((S && S.travel && S.travel.aktif && S.travel.di) ? S.travel.di : (S && S.ojek && S.ojek.lokasi && S.ojek.lokasi.kabId) || (S && S.kota));
    return (N.kota || []).filter(function (k) { return k.id === id; })[0] || null;
  }
  function rpS(S, n) { return (g.KK_LN && g.KK_LN.formatDariRp) ? g.KK_LN.formatDariRp(S, n) : rp(n); }
  function harga(S, base) {
    var neg = negAktif(S);
    if (neg !== 'id') {
      return Math.max(1000, Math.round(base * faktorNegara(neg) * inflasi(S) / 1000) * 1000);
    }
    var k = kotaRef(S), f = (k && k.makan) ? 1 + (k.makan / 15000 - 1) * 0.6 : 1;
    return Math.max(500, Math.round(base * f * inflasi(S) / 500) * 500);
  }
  function inflasi(S) { return Math.pow(1.045, Math.max(0, tahun(S) - 2020)); } /* harga makanan naik ±4,5%/tahun sejak 2020 */
  function faktorCukai(S) { var y = tahun(S); if (CUKAI[y]) return CUKAI[y]; return y < 2020 ? 1 : CUKAI[2026] * Math.pow(1.04, y - 2026); }
  function bulat(n, s) { return Math.max(s, Math.round(n / s) * s); }
  function hargaRokok(S, item, ilegal) {
    var bks = (ilegal || !ROKOK_2020[item.id]) ? bulat(item.harga || 12000, 500) : bulat(ROKOK_2020[item.id] * faktorCukai(S), 500); /* data game sudah disesuaikan ke tahun berjalan */
    var ecer = Math.max(500, Math.ceil(bks / (item.isi || 16) * 1.25 / 500) * 500); /* ecer selalu lebih mahal per batang */
    return { bks: bks, ecer: ecer };
  }

  function mnt(S) { return ((Math.floor(S.menit) % 1440) + 1440) % 1440; }
  function buka(S, j) {
    if (!j.jam) return true;
    var h = mnt(S) / 60, a = j.jam[0], b = j.jam[1];
    if (j.sahur && ramadan(S) && h >= 2 && h < 4.5) return true;
    return a < b ? (h >= a && h < b) : (h >= a || h < b);
  }
  function ramadan(S) { return !!(g.KK_KAL && g.KK_KAL.apakahRamadan && g.KK_KAL.apakahRamadan(S.hari) > 0); }
  function jamTeks(j) { if (!j.jam) return '24 jam'; function f(x) { return (x < 10 ? '0' : '') + (x % 24) + '.00'; } return f(j.jam[0]) + '–' + f(j.jam[1]); }
  function jenis(id) { return JENIS.filter(function (x) { return x.id === id; })[0] || null; }
  function hash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return ((h >>> 0) % 10000) / 10000; }
  function lokKey(S) { var o = S.ojek, l = (o && o.lokasi) || (S.rumah && S.rumah.wilayah) || {}; return (l.kecId || l.kabId || S.kota || '') + '|' + (l.desa || ''); }

  /* Lokalisasi tempat makan & menu di luar negeri agar tidak memakai istilah Warkop/Warteg/Indomaret */
  var PROFIL_LN = {
    my_sg_bn: {
      mm: ['7-Eleven', 'Cheers Mart'],
      nama: { warkop: 'Kopi Tiam', coffeeshop: 'Specialty Café', nasgor: 'Wok & Char Kway Teow', bakso: 'Laksa & Noodle House', padang: 'Restoran Melayu & Nyonya', warteg: 'Economy Rice', soto: 'Bak Kut Teh & Soto', sate: 'Satay House', geprek: 'Ayam Penyet & Crispy', khas: 'Kuliner Khas Lokal' },
      ket: { warkop: 'Kopi O, Teh Tarik & Kaya Toast', warteg: 'Nasi campur ekonomis 24 jam', padang: 'Hidangan lengkap khas lokal' },
      menu: { kopi: 'Kopi O', kopisusu: 'Kopi Susu / Tarik', tehpanas: 'Teh Tarik Panas', esteh: 'Teh O Ais', gorengan: 'Curry Puff & Pisang Goreng', mierebus: 'Mee Rebus', miegoreng: 'Mee Goreng Mamak', rotibakar: 'Kaya Toast & Telur', nasgor: 'Char Kway Teow', nasgorspesial: 'Nasi Lemak Rendang', rendang: 'Nasi Lemak Ayam Rendang', ayampop: 'Hainanese Chicken Rice', dendeng: 'Assam Laksa Spesial', bakso: 'Curry Laksa', baksourat: 'Fishball Noodle', sotoayam: 'Chicken Herbal Soup', sateayam: 'Satay 10 Tusuk', geprek: 'Ayam Penyet Sambal' }
    },
    th: {
      mm: ['7-Eleven Thailand', 'Lotus\'s Go Fresh'],
      nama: { warkop: 'Thai Street Café', coffeeshop: 'Café Amazon', nasgor: 'Pad Thai & Wok', bakso: 'Boat Noodle House', padang: 'Thai Royal Kitchen', warteg: 'Khao Gaeng Eatery', soto: 'Tom Yum & Broth', sate: 'Moo Ping Grill', geprek: 'Gai Tod Crispy', khas: 'Kuliner Khas Thailand' },
      ket: { warkop: 'Cha Yen, Pad Thai & jajanan malam', warteg: 'Nasi lauk cepat saji 24 jam', padang: 'Restoran masakan Thailand lengkap' },
      menu: { kopi: 'Oliang Thai Coffee', kopisusu: 'Thai Iced Coffee', tehpanas: 'Hot Thai Tea', esteh: 'Cha Yen (Thai Milk Tea)', gorengan: 'Spring Rolls & Tod Man', mierebus: 'Tom Yum Noodle', miegoreng: 'Pad See Ew', rotibakar: 'Mango Sticky Rice', nasgor: 'Khao Pad (Thai Fried Rice)', nasgorspesial: 'Pad Kra Pao Kai Dao', rendang: 'Massaman Curry & Rice', ayampop: 'Green Curry Chicken', dendeng: 'Pad Thai Goong Sod', bakso: 'Boat Noodle Soup', baksourat: 'Tom Yum Goong Noodle', sotoayam: 'Tom Kha Gai + Rice', sateayam: 'Moo Ping Grilled Skewers', geprek: 'Gai Tod Hat Yai + Rice' }
    },
    vn: {
      mm: ['Circle K Vietnam', 'WinMart+'],
      nama: { warkop: 'Quán Cà Phê', coffeeshop: 'Highlands Coffee', nasgor: 'Cơm Tấm & Wok', bakso: 'Phở & Bún House', padang: 'Nhà Hàng Việt', warteg: 'Cơm Bình Dân', soto: 'Cháo & Soup', sate: 'Bún Chả Grill', geprek: 'Gà Rán Crispy', khas: 'Kuliner Khas Vietnam' },
      ket: { warkop: 'Cà Phê Sữa Đá, Bánh Mì & Phở', warteg: 'Nasi rumahan hemat 24 jam', padang: 'Restoran masakan Vietnam lengkap' },
      menu: { kopi: 'Cà Phê Đen', kopisusu: 'Cà Phê Sữa Đá', tehpanas: 'Trà Nóng', esteh: 'Trà Đá Chanh', gorengan: 'Chả Giò (Nem)', mierebus: 'Phở Bò', miegoreng: 'Mì Xào Bò', rotibakar: 'Bánh Mì Thịt', nasgor: 'Cơm Tấm Sườn Nướng', nasgorspesial: 'Bún Bò Huế', rendang: 'Bò Kho & Rice', ayampop: 'Cơm Gà Hội An', bakso: 'Phở Bò Tái', baksourat: 'Bún Chả Hà Nội', sotoayam: 'Cháo Gà', sateayam: 'Nem Nướng Skewers', geprek: 'Cơm Gà Chiên Nước Mắm' }
    },
    jp: {
      mm: ['7-Eleven Japan', 'Lawson'],
      nama: { warkop: 'Kissaten Café', coffeeshop: 'Specialty Coffee', nasgor: 'Donburi & Izakaya', bakso: 'Ramen Shop', padang: 'Washoku Restaurant', warteg: 'Teishoku Diner', soto: 'Udon & Soba', sate: 'Yakitori Grill', geprek: 'Karaage & Katsu', khas: 'Kuliner Khas Jepang' },
      ket: { warkop: 'Kopi sangrai, Onigiri & Ramen cepat', warteg: 'Set menu Teishoku 24 jam', padang: 'Restoran Washoku & Wagyu' },
      menu: { kopi: 'Hot Drip Coffee', kopisusu: 'Iced Café Au Lait', tehpanas: 'Hot Matcha Green Tea', esteh: 'Iced Oolong Tea', gorengan: 'Takoyaki & Korokke', mierebus: 'Shoyu Ramen', miegoreng: 'Yakisoba', rotibakar: 'Ogura Toast / Onigiri', nasgor: 'Gyudon Beef Bowl', nasgorspesial: 'Katsudon Special', rendang: 'Wagyu Curry Rice', ayampop: 'Chicken Teriyaki Set', dendeng: 'Unagi Donburi', bakso: 'Tonkotsu Ramen', baksourat: 'Miso Chashu Ramen', sotoayam: 'Kitsune Udon', sateayam: 'Yakitori 6 Skewers', geprek: 'Chicken Katsu Curry' }
    },
    kr: {
      mm: ['CU Mart', 'GS25'],
      nama: { warkop: 'Bunsik & Café', coffeeshop: 'Mega / Ediya Coffee', nasgor: 'Bibimbap & Wok', bakso: 'Ramyeon & Noodle', padang: 'Korean BBQ House', warteg: 'Baekban Diner', soto: 'Jjigae & Soup', sate: 'Dakkochi Grill', geprek: 'Korean Fried Chicken', khas: 'Kuliner Khas Korea' },
      ket: { warkop: 'Iced Americano, Tteokbokki & Ramyeon', warteg: 'Nasi lauk rumahan 24 jam', padang: 'Restoran BBQ & masakan Korea' },
      menu: { kopi: 'Iced Americano', kopisusu: 'Vanilla Latte', tehpanas: 'Yuja Tea', esteh: 'Barley Iced Tea', gorengan: 'Tteokbokki & Mandu', mierebus: 'Shin Ramyeon + Egg', miegoreng: 'Japchae', rotibakar: 'Isaac Toast / Gimbap', nasgor: 'Kimchi Bokkeumbap', nasgorspesial: 'Dolsot Bibimbap', rendang: 'Bulgogi Beef Set', ayampop: 'Samgyetang', bakso: 'Kalguksu Noodle', baksourat: 'Jjamppong Seafood', sotoayam: 'Kimchi Jjigae + Rice', sateayam: 'Dakkochi Skewers', geprek: 'Yangnyeom Fried Chicken' }
    },
    cn_tw_hk: {
      mm: ['7-Eleven', 'FamilyMart'],
      nama: { warkop: 'Cha Chaan Teng', coffeeshop: 'Tea & Coffee Bar', nasgor: 'Wok & Fried Rice', bakso: 'Beef Noodle House', padang: 'Cantonese Restaurant', warteg: 'Bento Express', soto: 'Congee & Broth', sate: 'Chuanr BBQ', geprek: 'Crispy Chicken Chop', khas: 'Kuliner Khas Lokal' },
      ket: { warkop: 'Milk Tea, Dim Sum & Mi cepat saji', warteg: 'Kotak nasi cepat saji 24 jam', padang: 'Restoran Dim Sum & Panggang' },
      menu: { kopi: 'Yuan Yang Coffee', kopisusu: 'HK Milk Tea', tehpanas: 'Oolong Tea', esteh: 'Iced Lemon Tea', gorengan: 'Dim Sum & Dumplings', mierebus: 'Wonton Noodle Soup', miegoreng: 'Chow Mein', rotibakar: 'Pineapple Bun (Bolo Bao)', nasgor: 'Yangzhou Fried Rice', nasgorspesial: 'Char Siu Rice', rendang: 'Roast Duck & Rice', ayampop: 'Hainan Chicken Bento', bakso: 'Braised Beef Noodle', baksourat: 'Dan Dan Noodle', sotoayam: 'Century Egg Congee', sateayam: 'Lamb Chuanr Skewers', geprek: 'Taiwanese Crispy Chicken' }
    },
    timteng_tr: {
      mm: ['Carrefour Express', 'Local Mart'],
      nama: { warkop: 'Kahvehane & Tea', coffeeshop: 'Arabica Roastery', nasgor: 'Shawarma & Rice', bakso: 'Soup & Noodle', padang: 'Arabic / Turkish Grill', warteg: 'Falafel & Diner', soto: 'Shorba & Broth', sate: 'Kebab & Kofta', geprek: 'Broasted Chicken', khas: 'Kuliner Khas Timur Tengah' },
      ket: { warkop: 'Turkish Tea, Karak Chai & Shawarma', warteg: 'Falafel, Hummus & Roti pita 24 jam', padang: 'Restoran Kebab, Mandi & Mezze' },
      menu: { kopi: 'Turkish Coffee', kopisusu: 'Karak Chai / Qahwa', tehpanas: 'Turkish Black Tea', esteh: 'Mint Lemonade', gorengan: 'Falafel & Sambosa', mierebus: 'Mercimek Çorbası', miegoreng: 'Spiced Vermicelli Rice', rotibakar: 'Baklava & Kunafa', nasgor: 'Chicken Shawarma Plate', nasgorspesial: 'Lamb Mandi Rice', rendang: 'Lamb Kabsa Spesial', ayampop: 'Chicken Machboos', bakso: 'Harira / Lentil Soup', baksourat: 'Manti Dumplings', sotoayam: 'Shorbat Adas + Bread', sateayam: 'Adana Kebab + Rice', geprek: 'Al-Baik Style Broasted' }
    },
    asia_selatan: {
      mm: ['24Seven Mart', 'Local Grocery'],
      nama: { warkop: 'Chai Stall', coffeeshop: 'Third Wave Coffee', nasgor: 'Biryani & Pulao', bakso: 'Noodle & Momo', padang: 'Mughlai Restaurant', warteg: 'Thali Dhaba', soto: 'Dal & Curry Soup', sate: 'Tandoori Tikka', geprek: 'Masala Crispy Chicken', khas: 'Kuliner Khas Asia Selatan' },
      ket: { warkop: 'Masala Chai, Samosa & Maggi', warteg: 'Thali hemat 24 jam', padang: 'Restoran Biryani & Tandoori' },
      menu: { kopi: 'Filter Coffee', kopisusu: 'Masala Chai', tehpanas: 'Hot Darjeeling Tea', esteh: 'Sweet Lassi / Nimbu Pani', gorengan: 'Samosa & Pakora', mierebus: 'Thukpa Noodle Soup', miegoreng: 'Hakka Noodles', rotibakar: 'Butter Naan & Jam', nasgor: 'Veg Pulao', nasgorspesial: 'Hyderabadi Chicken Biryani', rendang: 'Mutton Rogan Josh + Naan', ayampop: 'Butter Chicken + Rice', bakso: 'Steamed Momo Soup', baksourat: 'Chole Bhature', sotoayam: 'Dal Makhani + Rice', sateayam: 'Chicken Tikka Skewers', geprek: 'Chicken 65 + Rice' }
    },
    eropa_barat_en: {
      mm: ['Tesco Express', 'Spar'],
      nama: { warkop: 'British Café & Tea', coffeeshop: 'Costa / Artisan Café', nasgor: 'Fish & Chips Shop', bakso: 'Pie & Mash', padang: 'British Gastropub', warteg: 'Sandwich & Deli', soto: 'Breakfast & Broth', sate: 'Roast & Grill', geprek: 'Crispy Chicken Shop', khas: 'Kuliner Khas Inggris/Irlandia' },
      ket: { warkop: 'English Tea, Sandwich & Pastry', warteg: 'Deli & Wrap siap saji 24 jam', padang: 'Gastropub & Steak klasik' },
      menu: { kopi: 'Filter Coffee', kopisusu: 'Flat White', tehpanas: 'English Breakfast Tea', esteh: 'Iced Peach Tea', gorengan: 'Sausage Roll & Crisps', mierebus: 'Tomato Basil Soup', miegoreng: 'Jacket Potato & Beans', rotibakar: 'Scone & Jam', nasgor: 'Fish & Chips', nasgorspesial: 'Full English Breakfast', rendang: 'Beef Wellington / Roast', ayampop: 'Shepherd\'s Pie', bakso: 'Steak & Ale Pie', baksourat: 'Bangers & Mash', sotoayam: 'Chicken & Leek Soup', sateayam: 'Mixed Grill Platter', geprek: 'Crispy Chicken & Fries' }
    },
    eropa_fr: {
      mm: ['Carrefour Express', 'Monop\''],
      nama: { warkop: 'Bistrot & Boulangerie', coffeeshop: 'Salon de Thé', nasgor: 'Brasserie Classique', bakso: 'Soupe & Pâtes', padang: 'Restaurant Gastronomique', warteg: 'Crêperie & Sandwich', soto: 'Soupe à l\'Oignon', sate: 'Rôtisserie Grill', geprek: 'Poulet Croustillant', khas: 'Kuliner Khas Prancis/Swiss' },
      ket: { warkop: 'Café Crème, Croissant & Baguette', warteg: 'Baguette & Crêpe cepat saji', padang: 'Restoran Prancis klasik' },
      menu: { kopi: 'Café Allongé', kopisusu: 'Café Crème', tehpanas: 'Thé Noir', esteh: 'Citron Pressé', gorengan: 'Croissant & Pain au Chocolat', mierebus: 'Soupe à l\'Oignon', miegoreng: 'Quiche Lorraine', rotibakar: 'Crêpe Nutella', nasgor: 'Steak Frites', nasgorspesial: 'Boeuf Bourguignon', rendang: 'Confit de Canard', ayampop: 'Coq au Vin', bakso: 'Gratin Dauphinois', baksourat: 'Moules Frites', sotoayam: 'Pot-au-Feu', sateayam: 'Brochette Grillée', geprek: 'Poulet Rôti & Frites' }
    },
    eropa_de: {
      mm: ['REWE To Go', 'Aldi Express'],
      nama: { warkop: 'Bäckerei & Imbiss', coffeeshop: 'Kaffeerösterei', nasgor: 'Currywurst & Imbiss', bakso: 'Spätzle & Suppe', padang: 'Deutsches Gasthaus', warteg: 'Döner & Brötchen', soto: 'Gulaschsuppe', sate: 'Bratwurst Grill', geprek: 'Schnitzel House', khas: 'Kuliner Khas Jerman/Austria' },
      ket: { warkop: 'Kaffee, Brezel & Imbiss cepat', warteg: 'Döner Kebab & Brötchen 24 jam', padang: 'Gasthaus Schnitzel & Schweinshaxe' },
      menu: { kopi: 'Filterkaffee', kopisusu: 'Milchkaffee', tehpanas: 'Kräutertee', esteh: 'Apfelschorle', gorengan: 'Brezel & Kartoffelpuffer', mierebus: 'Kartoffelsuppe', miegoreng: 'Käsespätzle', rotibakar: 'Apfelstrudel', nasgor: 'Currywurst & Pommes', nasgorspesial: 'Wiener Schnitzel', rendang: 'Sauerbraten & Knödel', ayampop: 'Rinderroulade', bakso: 'Eintopf & Wurst', baksourat: 'Maultaschen', sotoayam: 'Gulaschsuppe', sateayam: 'Thüringer Bratwurst', geprek: 'Hähnchenschnitzel' }
    },
    eropa_it: {
      mm: ['Carrefour Express', 'Conad City'],
      nama: { warkop: 'Bar Espresso', coffeeshop: 'Torrefazione Café', nasgor: 'Pizzeria Napoletana', bakso: 'Trattoria Pasta', padang: 'Ristorante Italiano', warteg: 'Paninoteca', soto: 'Minestrone & Brodo', sate: 'Griglieria', geprek: 'Pollo Croccante', khas: 'Kuliner Khas Italia' },
      ket: { warkop: 'Espresso, Cornetto & Panini', warteg: 'Panini & Focaccia cepat saji', padang: 'Ristorante autentik Italia' },
      menu: { kopi: 'Espresso', kopisusu: 'Cappuccino', tehpanas: 'Tè Caldo', esteh: 'Tè Freddo al Limone', gorengan: 'Arancini & Bruschetta', mierebus: 'Minestrone', miegoreng: 'Spaghetti Aglio Olio', rotibakar: 'Tiramisu / Cornetto', nasgor: 'Pizza Margherita', nasgorspesial: 'Pasta Carbonara', rendang: 'Ossobuco & Risotto', ayampop: 'Lasagna alla Bolognese', bakso: 'Tagliatelle al Ragù', baksourat: 'Ravioli Ricotta', sotoayam: 'Zuppa Toscana', sateayam: 'Arrosticini Grill', geprek: 'Cotoletta alla Milanese' }
    },
    eropa_es_pt: {
      mm: ['Dia Express', 'Pingo Doce'],
      nama: { warkop: 'Cafetería & Churros', coffeeshop: 'Café de Especialidad', nasgor: 'Tapas & Paella', bakso: 'Caldo & Sopa', padang: 'Restaurante Asador', warteg: 'Bocadillo & Tasca', soto: 'Gazpacho & Cocido', sate: 'Parrilla & Pinchos', geprek: 'Pollo Asado', khas: 'Kuliner Khas Iberia' },
      ket: { warkop: 'Café con Leche, Churros & Tapas', warteg: 'Bocadillo & Pastel de Nata 24 jam', padang: 'Restoran Paella & Steak Iberia' },
      menu: { kopi: 'Café Solo', kopisusu: 'Café con Leche', tehpanas: 'Infusión', esteh: 'Zumo de Naranja', gorengan: 'Churros & Croquetas', mierebus: 'Caldo Verde', miegoreng: 'Tortilla Española', rotibakar: 'Pastel de Nata', nasgor: 'Paella Valenciana', nasgorspesial: 'Bacalhau à Brás', rendang: 'Chuletón & Patatas', ayampop: 'Arroz con Pollo', bakso: 'Fabada Asturiana', baksourat: 'Cocido Madrileño', sotoayam: 'Gazpacho Andaluz', sateayam: 'Pinchos Morunos', geprek: 'Pollo al Ajillo' }
    },
    eropa_nl: {
      mm: ['Albert Heijn To Go', 'Jumbo City'],
      nama: { warkop: 'Eetcafé & Koffie', coffeeshop: 'Espressobar', nasgor: 'Snackbar & Friet', bakso: 'Soep & Brood', padang: 'Hollands Restaurant', warteg: 'Bakkerij & Kapsalon', soto: 'Erwtensoep', sate: 'Grillroom', geprek: 'Kip & Friet', khas: 'Kuliner Khas Belanda' },
      ket: { warkop: 'Koffie, Stroopwafel & Bitterballen', warteg: 'Kapsalon & Broodje 24 jam', padang: 'Restoran Belanda & Rijsttafel' },
      menu: { kopi: 'Zwarte Koffie', kopisusu: 'Koffie Verkeerd', tehpanas: 'Warme Thee', esteh: 'IJsthee', gorengan: 'Bitterballen & Kroket', mierebus: 'Tomatensoep', miegoreng: 'Patat Speciaal', rotibakar: 'Stroopwafel', nasgor: 'Kapsalon Döner', nasgorspesial: 'Stamppot Rookworst', rendang: 'Indische Rijsttafel', ayampop: 'Kip Saté & Frites', bakso: 'Erwtensoep (Snert)', baksourat: 'Hachee & Aardappelen', sotoayam: 'Kippensoep & Brood', sateayam: 'Kipsaté met Stokbrood', geprek: 'Krokante Kip & Friet' }
    },
    nordik: {
      mm: ['Circle K', '7-Eleven Nordic'],
      nama: { warkop: 'Fika Kaffebar', coffeeshop: 'Nordic Roastery', nasgor: 'Smørrebrød & Bistro', bakso: 'Salmon Soup & Noodle', padang: 'Nordic Restaurant', warteg: 'Pølse & Kebab', soto: 'Warm Nordic Broth', sate: 'Köttbullar & Grill', geprek: 'Crispy Chicken', khas: 'Kuliner Khas Nordik' },
      ket: { warkop: 'Bryggkaffe, Kanelbulle & Roti lapis', warteg: 'Hot dog Pølse & Kebab 24 jam', padang: 'Restoran Salmon & Nordic klasik' },
      menu: { kopi: 'Bryggkaffe', kopisusu: 'Kaffe Latte', tehpanas: 'Hot Berry Tea', esteh: 'Sparkling Lingonberry', gorengan: 'Kanelbulle (Cinnamon Bun)', mierebus: 'Lohikeitto (Salmon Soup)', miegoreng: 'Pyttipanna', rotibakar: 'Waffle & Jam', nasgor: 'Smørrebrød Platter', nasgorspesial: 'Köttbullar (Meatballs)', rendang: 'Grilled Arctic Salmon', ayampop: 'Frikadeller & Potatoes', bakso: 'Fiskesuppe', baksourat: 'Lapskaus Stew', sotoayam: 'Kjøttsuppe', sateayam: 'Reindeer / Lamb Skewer', geprek: 'Nordic Crispy Chicken' }
    },
    eropa_timur: {
      mm: ['Żabka / Magnit', 'Spar Express'],
      nama: { warkop: 'Kafe & Pirozhki', coffeeshop: 'Urban Coffee', nasgor: 'Bistro & Pierogi', bakso: 'Borscht & Pelmeni', padang: 'Traditional Tavern', warteg: 'Stolovaya / Milk Bar', soto: 'Goulash & Soup', sate: 'Shashlik Grill', geprek: 'Crispy Chicken', khas: 'Kuliner Khas Eropa Timur' },
      ket: { warkop: 'Kopi, Teh, Pirozhki & Kue lokal', warteg: 'Kantin cepat saji hemat 24 jam', padang: 'Restoran tradisional & grill' },
      menu: { kopi: 'Black Coffee', kopisusu: 'Raf / Cappuccino', tehpanas: 'Hot Tea & Lemon', esteh: 'Kompot Berry', gorengan: 'Pirozhki & Syrniki', mierebus: 'Borscht Soup', miegoreng: 'Pierogi Ruskie', rotibakar: 'Blini & Honey', nasgor: 'Svíčková / Goulash', nasgorspesial: 'Beef Stroganoff', rendang: 'Chicken Kiev & Mash', ayampop: 'Sarmale / Stuffed Cabbage', bakso: 'Pelmeni Dumplings', baksourat: 'Solyanka Soup', sotoayam: 'Chicken Broth & Noodles', sateayam: 'Shashlik / Ćevapi Grill', geprek: 'Crispy Schnitzel' }
    },
    afrika_utara_eg: {
      mm: ['Carrefour Market', 'Kazyon / Local Mart'],
      nama: { warkop: 'Ahwa Baladi & Tea', coffeeshop: 'Nile Roastery Café', nasgor: 'Koshari & Ful House', bakso: 'Molokhia & Shorba', padang: 'Masry & Nubian Grill', warteg: 'Ful & Taameya Stall', soto: 'Lentil Shorba', sate: 'Kofta & Kebab Grill', geprek: 'Hawawshi & Crispy Chicken', khas: 'Kuliner Khas Mesir & Sudan' },
      ket: { warkop: 'Ahwa, Teh Koshari, Karkadeh & Taameya', warteg: 'Ful Medames & Koshari hemat 24 jam', padang: 'Restoran Kebab, Fatta & Molokhia' },
      menu: { kopi: 'Qahwa Sada (Kopi Mesir)', kopisusu: 'Sahlab Susu Hangat', tehpanas: 'Shai Bil Na\'na (Teh Mint)', esteh: 'Iced Karkadeh (Hibiscus)', gorengan: 'Taameya (Falafel Fava) & Sambosa', mierebus: 'Shorbat Adas (Sup Lentil)', miegoreng: 'Koshari Komplet', rotibakar: 'Feteer Meshaltet & Madu', nasgor: 'Ful Medames & Baladi Bread', nasgorspesial: 'Egyptian Fatta Lamb', rendang: 'Molokhia & Roast Chicken', ayampop: 'Kisra & Mullah Sharmout', bakso: 'Bamya (Okra Lamb Stew)', baksourat: 'Mahshi (Dolma Mesir)', sotoayam: 'Orzo Soup (Lisan Asfour)', sateayam: 'Kofta & Shish Tawook', geprek: 'Hawawshi Daging Rempah' }
    },
    afrika_utara_maghreb: {
      mm: ['Marjane Express', 'Carrefour Maghreb'],
      nama: { warkop: 'Café Maure & Mint Tea', coffeeshop: 'Atlas Coffee House', nasgor: 'Couscous & Tagine', bakso: 'Harira & Lablabi', padang: 'Riad & Maghreb Grill', warteg: 'Msemen & Brik Stall', soto: 'Chorba Frik', sate: 'Brochette & Merguez', geprek: 'Spiced Roast Chicken', khas: 'Kuliner Khas Maghreb' },
      ket: { warkop: 'Atay (Teh Mint Maroko), Msemen & Brik', warteg: 'Lablabi, Shakshuka & Roti Khobz', padang: 'Restoran Tagine, Couscous & Pastilla' },
      menu: { kopi: 'Nous-Nous (Half Coffee Milk)', kopisusu: 'Café Mazagran', tehpanas: 'Atay (Moroccan Mint Tea)', esteh: 'Jus Jeruk Segar Maghreb', gorengan: 'Brik Telur & Briouat', mierebus: 'Harira (Sup Ramadhan)', miegoreng: 'Shakshuka & Khobz', rotibakar: 'Msemen & Madu', nasgor: 'Couscous Royal 7 Sayur', nasgorspesial: 'Lamb Tagine Prune & Almond', rendang: 'Pastilla Ayam & Kayu Manis', ayampop: 'Chicken Tagine Lemon Zaitun', bakso: 'Libyan Bazin & Kuah Domba', baksourat: 'Tunisian Lablabi', sotoayam: 'Chorba Frik Aljazair', sateayam: 'Merguez & Lamb Brochette', geprek: 'Thieboudienne / Ayam Chermoula' }
    },
    afrika_barat: {
      mm: ['Shoprite Express', 'Auchan / Supermart'],
      nama: { warkop: 'Maquis & Café Touba', coffeeshop: 'West African Roastery', nasgor: 'Jollof & Waakye House', bakso: 'Pepper Soup & Fufu', padang: 'Buka & Chop Bar', warteg: 'Mama Put / Street Grill', soto: 'Egusi & Groundnut Soup', sate: 'Suya & Dibiterie Grill', geprek: 'Yassa & Alloco Spot', khas: 'Kuliner Khas Afrika Barat' },
      ket: { warkop: 'Café Touba, Bissap, Puff-Puff & Akara', warteg: 'Jollof Rice, Waakye & Alloco 24 jam', padang: 'Chop Bar & Maquis autentik Afrika Barat' },
      menu: { kopi: 'Café Touba (Kopi Rempah Senegal)', kopisusu: 'Spiced Palm Latte', tehpanas: 'Ataya (Teh Hijau Afrika Barat)', esteh: 'Iced Bissap / Zobo (Hibiscus)', gorengan: 'Puff-Puff, Akara & Kelewele', mierebus: 'Nigerian Pepper Soup', miegoreng: 'Indomie Suya & Telur', rotibakar: 'Agege Bread & Ewa Agoyin', nasgor: 'Smoky Party Jollof Rice', nasgorspesial: 'Thieboudienne (Nasi Ikan Senegal)', rendang: 'Pounded Yam & Egusi Soup', ayampop: 'Poulet Yassa (Ayam Lemon Bawang)', bakso: 'Banku & Grilled Tilapia', baksourat: 'Fufu & Light Goat Soup', sotoayam: 'Mafé (Sup Kacang Daging)', sateayam: 'Beef Suya Skewers & Bawang', geprek: 'Attiéké, Alloco & Ayam Bakar' }
    },
    afrika_timur: {
      mm: ['Naivas / Carrefour', 'Quickmart / Shoprite'],
      nama: { warkop: 'Chai & Mandazi Café', coffeeshop: 'Ethiopian Buna Roastery', nasgor: 'Pilau & Biryani House', bakso: 'Ugali & Stew Kitchen', padang: 'Nyama Choma & Injera', warteg: 'Kibanda & Rolex Stall', soto: 'Mtori & Lentil Soup', sate: 'Mishkaki & Nyama Choma', geprek: 'Peri-Peri Chicken Grill', khas: 'Kuliner Khas Afrika Timur' },
      ket: { warkop: 'Ethiopian Buna, Kenyan Chai & Mandazi', warteg: 'Ugali, Chapati, Rolex & Pilau hemat', padang: 'Nyama Choma, Injera Doro Wat & Peri-Peri' },
      menu: { kopi: 'Ethiopian Buna (Kopi Yirgacheffe)', kopisusu: 'Spiced Kenyan Chai Latte', tehpanas: 'Tangawizi Tea (Teh Jahe)', esteh: 'Iced Tamarind / Passion Juice', gorengan: 'Mandazi & Beef Samosa', mierebus: 'Zanzibar Urojo Soup', miegoreng: 'Ugandan Rolex (Chapati Telur)', rotibakar: 'Chapati & Mahamri', nasgor: 'Swahili Beef Pilau', nasgorspesial: 'Zanzibar Spiced Biryani', rendang: 'Injera & Doro Wat (Ethiopia)', ayampop: 'Mozambican Peri-Peri Chicken', bakso: 'Ugali, Sukuma Wiki & Beef Stew', baksourat: 'Nshima & Grilled Bream', sotoayam: 'Romazava (Sup Daging Madagaskar)', sateayam: 'Nyama Choma & Mishkaki Grill', geprek: 'Sadza & Flame-Grilled Chicken' }
    },
    afrika_tengah: {
      mm: ['Casino / Super U', 'Kero / Local Mart'],
      nama: { warkop: 'Nganda & Café Kongo', coffeeshop: 'Cameroon Highlands Coffee', nasgor: 'Funge & Plantain Grill', bakso: 'Moambe & Saka-Saka', padang: 'Maquis & Ndolé House', warteg: 'Braise & Beignet Stall', soto: 'Mbongo & Pepper Broth', sate: 'Soya & Poisson Braisé', geprek: 'Poulet DG & Alloco', khas: 'Kuliner Khas Afrika Tengah' },
      ket: { warkop: 'Kopi Kamerun, Beignet, Haricots & Jus Jahe', warteg: 'Ikan bakar, Chikwangue & Plantain 24 jam', padang: 'Restoran Ndolé, Poulet Moambe & Funge' },
      menu: { kopi: 'Cameroon Arabica Black', kopisusu: 'Spiced Café au Lait', tehpanas: 'Thé Citronnelle (Serai)', esteh: 'Jus Gingembre (Jahe Dingin)', gorengan: 'Beignets Haricots & Makala', mierebus: 'Mbongo Tchobi (Sup Rempah Hitam)', miegoreng: 'Plantain Goreng & Saus Pedas', rotibakar: 'Chikwangue & Ikan Asap', nasgor: 'Poulet DG (Ayam Plantain Kamerun)', nasgorspesial: 'Ndolé Udang & Daging Sapi', rendang: 'Poulet Moambe / Nyembwe', ayampop: 'Funge & Muamba de Galinha Angola', bakso: 'Saka-Saka / Pondu & Ikan', baksourat: 'Calulu Ikan São Tomé', sotoayam: 'Bouillon de Carpe Kongo', sateayam: 'Soya Beef & Poisson Braisé', geprek: 'Liboke Ikan & Ayam Bakar' }
    },
    afrika_selatan: {
      mm: ['Shoprite / Checkers', 'Pick n Pay / Spar'],
      nama: { warkop: 'Rooibos & Rusks Café', coffeeshop: 'Cape Town Espresso Roastery', nasgor: 'Cape Malay Curry House', bakso: 'Potjiekos & Pap Kitchen', padang: 'Braai & Shisa Nyama', warteg: 'Bunny Chow & Gatsby Corner', soto: 'Oxtail & Chakalaka Bowl', sate: 'Boerewors & Kapana Grill', geprek: 'Peri-Peri & Shisa Nyama', khas: 'Kuliner Khas Afrika Selatan' },
      ket: { warkop: 'Teh Rooibos, Flat White, Rusks & Vetkoek hangat', warteg: 'Bunny Chow Durban, Gatsby & Pap Chakalaka', padang: 'Braai Shisa Nyama, Bobotie Cape Malay & Seswaa' },
      menu: { kopi: 'Cape Town Flat White', kopisusu: 'Red Espresso Rooibos Latte', tehpanas: 'South African Rooibos Tea', esteh: 'Iced Rooibos Peach Tea', gorengan: 'Vetkoek & Biltong Chips', mierebus: 'Potjiekos (Semur Panci Besi)', miegoreng: 'Gatsby Sandwich Cape Town', rotibakar: 'Boerewors Roll & Chakalaka', nasgor: 'Durban Bunny Chow (Kari Roti)', nasgorspesial: 'Cape Malay Bobotie & Nasi Kuning', rendang: 'Seswaa (Daging Sapi Suwir Botswana)', ayampop: 'Peri-Peri Flame-Grilled Chicken', bakso: 'Pap & Braai Beef Stew', baksourat: 'Maluti Lamb Potjie (Lesotho)', sotoayam: 'Cape Malay Bredie Soup', sateayam: 'Shisa Nyama & Kapana Grill Namibia', geprek: 'Braai Lamb Chops & Sosaties' }
    },
    amerika_utara: {
      mm: ['7-Eleven / Walmart Express', 'Circle K / Costco Market'],
      nama: { warkop: 'Classic American Diner 24H', coffeeshop: 'Third-Wave Espresso & Tims', nasgor: 'Cajun Jambalaya & Grill', bakso: 'Clam Chowder & Chili Bowl', padang: 'Texas Smokehouse BBQ', warteg: 'Deli & Burger Joint', soto: 'Chicken Noodle & Gumbo', sate: 'Ribeye Steakhouse & Ribs', geprek: 'Nashville Hot Chicken', khas: 'Kuliner Khas Amerika Utara' },
      ket: { warkop: 'Drip Coffee, Pancakes, Bagel & Maple Bacon 24 jam', warteg: 'Smash Burger, Philly Cheesesteak & Canadian Poutine', padang: 'Brisket Asap Texas, Ribeye Steak & Cajun Jambalaya' },
      menu: { kopi: 'Americano / Diner Drip Coffee', kopisusu: 'Iced Caramel Macchiato', tehpanas: 'Earl Grey & Honey Lemon Tea', esteh: 'Southern Sweet Iced Tea', gorengan: 'Onion Rings & Buffalo Wings', mierebus: 'New England Clam Chowder', miegoreng: 'Mac & Cheese Truffle Bake', rotibakar: 'Philly Cheesesteak & Montreal Bagel', nasgor: 'New Orleans Cajun Jambalaya', nasgorspesial: 'Canadian Poutine & Smoked Meat', rendang: 'Texas Smoked Beef Brisket', ayampop: 'Southern Buttermilk Fried Chicken', bakso: 'Chili Con Carne & Cornbread', baksourat: 'Slow-Braised Short Ribs', sotoayam: 'Louisiana Seafood Gumbo', sateayam: 'Prime Ribeye Steak & BBQ Ribs', geprek: 'Nashville Hot Crispy Chicken' }
    },
    amerika_latin: {
      mm: ['OXXO / 7-Eleven', 'Supermercados Express'],
      nama: { warkop: 'Café de Olla & Panadería', coffeeshop: 'Antigua & Tarrazú Coffee Bar', nasgor: 'Taquería & Gallo Pinto', bakso: 'Pozole & Sopa Azteca', padang: 'Asador & Cocina Latina', warteg: 'Antojitos & Pupusería', soto: 'Caldo Tlalpeño & Tortilla Soup', sate: 'Carne Asada & Tacos al Pastor', geprek: 'Pollo Campero & Mole Poblano', khas: 'Kuliner Khas Meksiko & Amerika Tengah' },
      ket: { warkop: 'Café de Olla kayu manis, Churros & Tamales hangat', warteg: 'Tacos al Pastor, Pupusas, Burrito & Gallo Pinto', padang: 'Carne Asada, Mole Poblano & Quesabirria autentik' },
      menu: { kopi: 'Café de Olla / Kosta Rika Tarrazú', kopisusu: 'Horchata Espresso Latte', tehpanas: 'Té de Manzanilla & Hibiscus', esteh: 'Agua Fresca de Jamaica', gorengan: 'Nachos Guacamole & Empanadas', mierebus: 'Pozole Rojo Tradisional', miegoreng: 'Chilaquiles Verdes & Telur', rotibakar: 'Torta Cubana & Quesadilla', nasgor: 'Gallo Pinto & Plátanos Maduros', nasgorspesial: 'Tacos al Pastor & Quesabirria', rendang: 'Mole Poblano & Birria de Res', ayampop: 'Pollo Asado Jeruk Nipis', bakso: 'Sopa de Tortilla Azteca', baksourat: 'Sancocho Panameño', sotoayam: 'Caldo Tlalpeño Pedas', sateayam: 'Carne Asada & Fajitas Sapi', geprek: 'Pupusas El Salvador & Salsa Roja' }
    },
    karibia: {
      mm: ['Hi-Lo / Massy Stores', 'SuperValu Island Market'],
      nama: { warkop: 'Blue Mountain Coffee Shack', coffeeshop: 'Havana Cortadito Café', nasgor: 'Rice & Peas Island Kitchen', bakso: 'Callaloo & Pepperpot Bowl', padang: 'Jerk Pit & Creole Grill', warteg: 'Roti Shop & Island Street Food', soto: 'Conch Chowder & Fish Broth', sate: 'Jamaican Jerk & Rum Glaze Grill', geprek: 'Crispy Conch & Spicy Jerk', khas: 'Kuliner Khas Kepulauan Karibia' },
      ket: { warkop: 'Kopi Blue Mountain Jamaika, Cortadito Kuba & Patty hangat', warteg: 'Trinidad Doubles, Roti Kari, Mofongo & Rice and Peas', padang: 'Jerk Chicken Asap Pimento, Ropa Vieja Kuba & Flying Fish' },
      menu: { kopi: 'Jamaica Blue Mountain Coffee', kopisusu: 'Havana Cortadito Susu Kental', tehpanas: 'Sorrel & Ginger Spiced Tea', esteh: 'Fresh Coconut Water & Limeade', gorengan: 'Jamaican Beef Patty & Doubles', mierebus: 'Caribbean Callaloo Soup', miegoreng: 'Mofongo Bawang Putih & Udang', rotibakar: 'Cuban Sandwich (Cubano) Panggang', nasgor: 'Ackee & Saltfish + Rice & Peas', nasgorspesial: 'Ropa Vieja Kuba & Congrí', rendang: 'Oxtail Stew & Butter Beans', ayampop: 'Barbados Flying Fish & Cou-Cou', bakso: 'Trinidad Roti Kari Kambing', baksourat: 'Haitian Griot & Pikliz', sotoayam: 'Bahamian Conch Chowder', sateayam: 'Smoked Jamaican Jerk Chicken', geprek: 'Spicy Creole Snapper Grill' }
    },
    amerika_selatan: {
      mm: ['OXXO / Carrefour Express', 'Lojas Americanas / Día'],
      nama: { warkop: 'Café Colombiano & Panadería', coffeeshop: 'Andes Specialty Coffee', nasgor: 'Cevichería & Lomo Saltado', bakso: 'Feijoada & Locro Kitchen', padang: 'Churrascaria & Parrilla Asado', warteg: 'Empanadas & Arepas Corner', soto: 'Ajiaco Bogotá & Chupe', sate: 'Picanha Brasil & Asado Argentina', geprek: 'Milanesa & Pollo a la Brasa', khas: 'Kuliner Khas Amerika Selatan' },
      ket: { warkop: 'Kopi Arabika Kolombia, Yerba Mate, Pão de Queijo & Alfajores', warteg: 'Arepas, Empanadas Argentina, Coxinha & Ceviche segar', padang: 'Picanha Churrascaria Brasil, Steak Asado & Feijoada' },
      menu: { kopi: 'Colombian Supremo Espresso', kopisusu: 'Café con Leche & Dulce de Leche', tehpanas: 'Yerba Mate Argentina / Uruguay', esteh: 'Chicha Morada & Guaraná', gorengan: 'Pão de Queijo & Empanadas Sapi', mierebus: 'Ajiaco Santafereño Bogotá', miegoreng: 'Lomo Saltado Peru', rotibakar: 'Chivito Uruguay & Arepa Reina', nasgor: 'Bandeja Paisa Kolombia', nasgorspesial: 'Ceviche Clásico Lima Peru', rendang: 'Feijoada Completa Brasil', ayampop: 'Pollo a la Brasa Peru', bakso: 'Locro Criollo Andes', baksourat: 'Moqueca Ikan Bahia', sotoayam: 'Chupe de Camarones Arequipa', sateayam: 'Churrasco Picanha & Asado Parrilla', geprek: 'Milanesa Napolitana & Chimichurri' }
    },
    oseania_anz: {
      mm: ['Woolworths Metro / Coles', '7-Eleven / Countdown NZ'],
      nama: { warkop: 'Aussie Espresso & Bakery', coffeeshop: 'Melbourne Specialty Flat White', nasgor: 'Fish & Chips Wharf', bakso: 'Meat Pie & Mash Corner', padang: 'Outback Grill & Steakhouse', warteg: 'Brunch & Avocado Toast Café', soto: 'Seafood Chowder & Laksa', sate: 'Aussie Barbie & Lamb Rack', geprek: 'Chicken Parmigiana Pub', khas: 'Kuliner Khas Australia & Selandia Baru' },
      ket: { warkop: 'Flat White Melbourne, Meat Pie hangat, Tim Tam & Lamington', warteg: 'Smashed Avo Toast, Fish & Chips & Vegemite Sourdough', padang: 'Aussie BBQ Lamb Chops, Barramundi Panggang & Māori Hāngī' },
      menu: { kopi: 'Melbourne Long Black', kopisusu: 'Aussie Flat White / Magic Coffee', tehpanas: 'Billy Tea & Manuka Honey Lemon', esteh: 'Iced Bundaberg Ginger Beer', gorengan: 'Aussie Meat Pie & Sausage Roll', mierebus: 'NZ Green-Lipped Mussel Chowder', miegoreng: 'Smashed Avocado Sourdough & Poached Egg', rotibakar: 'Vegemite Toast & Pavlova', nasgor: 'Crispy Barramundi Fish & Chips', nasgorspesial: 'Māori Hāngī (Panggang Batu Panas NZ)', rendang: 'Slow-Roasted Tasmanian Lamb Shank', ayampop: 'Aussie Chicken Parmigiana (Parmi)', bakso: 'Wagyu Burger & Beetroot', baksourat: 'Kangaroo / Beef Pie Gravy', sotoayam: 'Darwin Laksa Seafood', sateayam: 'Outback Barbie Steak & Prawns', geprek: 'Crispy Salt & Pepper Calamari' }
    },
    pasifik: {
      mm: ['Island General Store', 'Pacific Fresh Market'],
      nama: { warkop: 'Coconut & Island Café', coffeeshop: 'PNG Highlands Coffee Bar', nasgor: 'Kokoda & Poisson Cru Shack', bakso: 'Palusami & Taro Kitchen', padang: 'Lovo & Umu Island Feast', warteg: 'Lagoon Grill & Bento', soto: 'Island Fish Broth & Coconut', sate: 'Grilled Mahi-Mahi & Tuna', geprek: 'Crispy Reef Fish & Breadfruit', khas: 'Kuliner Khas Kepulauan Pasifik' },
      ket: { warkop: 'Kopi Dataran Tinggi PNG, Kelapa Muda & Kue Pisang', warteg: 'Poisson Cru Tahiti, Kokoda Fiji & Ubi Taro Santan', padang: 'Lovo Fiji, Umu Samoa & Tuna Bakar Segar Pasifik' },
      menu: { kopi: 'PNG Highlands Arabica Coffee', kopisusu: 'Tahitian Vanilla Coconut Latte', tehpanas: 'Fijian Lemongrass Ginger Tea', esteh: 'Fresh Pacific Young Coconut', gorengan: 'Breadfruit Chips & Cassava Fries', mierebus: 'Fijian Kokoda (Ikan Santan Jeruk)', miegoreng: 'Tahitian Poisson Cru au Lait de Coco', rotibakar: 'Samoan Pani Popo (Roti Santan)', nasgor: 'Guam Red Rice & Kelaguen Ayam', nasgorspesial: 'Fijian Lovo / Samoan Umu Feast', rendang: 'Palusami Daun Talas Santan', ayampop: 'Tahitian Poulet Fafa', bakso: 'Vanuatu Laplap Singkong Panggang', baksourat: 'New Caledonia Bougna Tradisional', sotoayam: 'Tongan Ota Ika Segar', sateayam: 'Chargrilled Yellowfin Tuna & Mahi-Mahi', geprek: 'Crispy Reef Snapper & Sambal Jeruk' }
    }
  };
  function profilKuliner(neg) {
    if (!neg || neg === 'id') return null;
    if (/^(my|sg|bn)$/.test(neg)) return PROFIL_LN.my_sg_bn;
    if (neg === 'th') return PROFIL_LN.th;
    if (neg === 'vn') return PROFIL_LN.vn;
    if (neg === 'jp') return PROFIL_LN.jp;
    if (neg === 'kr') return PROFIL_LN.kr;
    if (/^(cn|tw|hk|mo)$/.test(neg)) return PROFIL_LN.cn_tw_hk;
    if (/^(sa|ae|qa|kw|bh|om|ye|ir|iq|jo|sy|lb|ps|tr|az)$/.test(neg)) return PROFIL_LN.timteng_tr;
    if (/^(in|pk|bd|lk|np|bt|mv|af)$/.test(neg)) return PROFIL_LN.asia_selatan;
    if (/^(gb|ie)$/.test(neg)) return PROFIL_LN.eropa_barat_en;
    if (/^(fr|be|lu|mc|ch)$/.test(neg)) return PROFIL_LN.eropa_fr;
    if (/^(de|at|li)$/.test(neg)) return PROFIL_LN.eropa_de;
    if (/^(it|sm|va|mt)$/.test(neg)) return PROFIL_LN.eropa_it;
    if (/^(es|pt|ad)$/.test(neg)) return PROFIL_LN.eropa_es_pt;
    if (neg === 'nl') return PROFIL_LN.eropa_nl;
    if (/^(dk|se|no|fi|is)$/.test(neg)) return PROFIL_LN.nordik;
    if (/^(eg|sd)$/.test(neg)) return PROFIL_LN.afrika_utara_eg;
    if (/^(ma|dz|tn|ly|mr)$/.test(neg)) return PROFIL_LN.afrika_utara_maghreb;
    if (/^(ng|gh|ci|sn|ml|bf|ne|gn|gw|sl|lr|tg|bj|gm|cv)$/.test(neg)) return PROFIL_LN.afrika_barat;
    if (/^(ke|tz|ug|et|rw|bi|so|dj|er|ss|mg|mu|km|sc|mw|mz|zm|zw)$/.test(neg)) return PROFIL_LN.afrika_timur;
    if (/^(cd|cg|cm|ga|gq|td|cf|st|ao)$/.test(neg)) return PROFIL_LN.afrika_tengah;
    if (/^(za|na|bw|sz|ls)$/.test(neg)) return PROFIL_LN.afrika_selatan;
    if (/^(us|ca|bm)$/.test(neg)) return PROFIL_LN.amerika_utara;
    if (/^(mx|gt|bz|sv|hn|ni|cr|pa)$/.test(neg)) return PROFIL_LN.amerika_latin;
    if (/^(cu|jm|ht|do|bs|tt|bb|lc|vc|gd|ag|dm|kn|pr|ky|aw|cw|gp)$/.test(neg)) return PROFIL_LN.karibia;
    if (/^(co|ve|gy|sr|ec|pe|br|bo|py|cl|ar|uy|gf)$/.test(neg)) return PROFIL_LN.amerika_selatan;
    if (/^(au|nz|fk|aq)$/.test(neg)) return PROFIL_LN.oseania_anz;
    if (/^(pg|fj|sb|vu|nc|ws|to|tv|pf|ck|nu|as|pw|fm|mh|ki|nr|gu|mp)$/.test(neg)) return PROFIL_LN.pasifik;
    if (neg === 'il') return PROFIL_LN.timteng_tr;
    if (/^(fo|sj|gl)$/.test(neg)) return PROFIL_LN.nordik;
    if (neg === 'gi') return PROFIL_LN.eropa_barat_en;
    if (neg === 're') return PROFIL_LN.eropa_fr;
    if (neg === 'eh') return PROFIL_LN.afrika_utara_maghreb;
    return PROFIL_LN.eropa_timur;
  }

  function menu(S, j) {
    var neg = negAktif(S);
    var pk = profilKuliner(neg);
    var list;
    if (j.id === 'khas') {
      if (pk) {
        list = [
          { id: 'khas_1', nama: (pk.menu && pk.menu.nasgorspesial) || 'Signature Dish', h: 22000, ky: 84, mn: 5, st: 4 },
          { id: 'khas_2', nama: (pk.menu && pk.menu.rendang) || 'Chef Special', h: 28000, ky: 88, mn: 5, st: 4 },
          { id: 'khas_3', nama: (pk.menu && pk.menu.sotoayam) || 'Local Soup', h: 16000, ky: 72, mn: 20, st: 3, sehat: true },
          { id: 'khas_4', nama: (pk.menu && pk.menu.kopisusu) || 'Local Drink', h: 6000, ky: 3, mn: 30, st: 12, minum: true }
        ];
      } else {
        var kd = (g.KK_REAL && g.KK_REAL.kulinerDaerah) ? g.KK_REAL.kulinerDaerah(S) : { daftar: [] };
        list = kd.daftar.map(function (k) { return { id: k.id, nama: k.nama, h: k.harga || 20000, ky: k.kenyang || 0, mn: k.minum || 0, st: k.stamina || 0, minum: !k.kenyang && !!k.minum, sehat: !!k.sehat, mentah: true }; });
      }
    } else list = j.menu.slice();
    var h = mnt(S) / 60;
    if (neg === 'id' && ramadan(S)) {
      if (h >= 16 && h < 19.5 && j.id !== 'minimarket') list = TAKJIL.concat(list);
      if (j.sahur && h >= 2 && h < 4.5) list = [SAHUR].concat(list);
    }
    var pasTrvM = (g.KK_DIRI && g.KK_DIRI.pasanganIkutTravel) ? g.KK_DIRI.pasanganIkutTravel(S) : null;
    return list.map(function (x) {
      var c = {}; for (var k in x) c[k] = x[k];
      if (pk && pk.menu && pk.menu[c.id]) c.nama = pk.menu[c.id];
      if (!c.minum && (c.ky || 0) > 0) c.mn = Math.max(c.mn || 0, (c.ky || 0) >= 50 ? 75 : 45);
      c.harga = ((x.mentah && neg === 'id') ? Math.round(x.h * inflasi(S) / 500) * 500 : harga(S, x.h)) * (pasTrvM ? 2 : 1);
      if (pasTrvM) c.porsiBerdua = pasTrvM.nama;
      return c;
    });
  }
  function daftar(S) {
    var key = lokKey(S) + '|' + S.hari;
    var neg = negAktif(S);
    var pk = profilKuliner(neg);
    var nmNeg = (neg !== 'id' && g.KK_NEGARA_LABEL) ? g.KK_NEGARA_LABEL(neg).replace(/^[^\w\s]+\s*/, '') : '';
    return JENIS.map(function (j) {
      var u = hash(key + '|' + j.id), km = Math.round((j.km[0] + u * (j.km[1] - j.km[0])) * 10) / 10;
      var mn = menu(S, j), hs = mn.filter(function (x) { return !x.minum && (x.ky || 0) >= 40; }).map(function (x) { return x.harga; });
      if (!hs.length) hs = mn.filter(function (x) { return (x.ky || 0) >= 20 || x.minum; }).map(function (x) { return x.harga; });
      var nm = (pk && pk.nama && pk.nama[j.id]) ? pk.nama[j.id] : j.nama;
      var ket = (pk && pk.ket && pk.ket[j.id]) ? pk.ket[j.id] : j.ket;
      if (j.id === 'khas') {
        if (pk && nmNeg) nm = 'Kuliner Khas ' + nmNeg;
        else if (g.KK_REAL && g.KK_REAL.kulinerDaerah) nm = 'Kuliner Khas ' + g.KK_REAL.kulinerDaerah(S).label.split(' ')[0];
      }
      if (j.id === 'minimarket') {
        var mmPair = (pk && pk.mm) ? pk.mm : ['Indomaret', 'Alfamart'];
        nm = hash(key + '|mm') < 0.5 ? mmPair[0] : mmPair[1]; /* P423 */
      }
      return { id: j.id, nama: nm, ikon: j.ikon, ket: ket, km: km, buka: buka(S, j), jam: jamTeks(j), murah: hs.length ? Math.min.apply(null, hs) : 0, mahal: hs.length ? Math.max.apply(null, hs) : 0, colokan: !!j.colokan, rokok: j.rokok || null };
    });
  }
  function info(S, id) { return daftar(S).filter(function (x) { return x.id === id; })[0] || null; }

  function batas(v) { return Math.max(0, Math.min(100, v)); }
  function terapkan(S, x) {
    var d = S.diri;
    d.kenyang = batas((d.kenyang || 0) + (x.ky || 0));
    var mnEf = (!x.minum && (x.ky || 0) > 0) ? Math.max(x.mn || 0, (x.ky || 0) >= 50 ? 75 : 45) : (x.mn || 0);
    d.minum = batas((d.minum || 0) + mnEf);
    if (x.st) d.stamina = Math.min(g.KK_STAMINA_MAKS ? g.KK_STAMINA_MAKS(S) : 100, (d.stamina || 0) + x.st);
    if (x.lemak) { d.kolesterol = Math.min(100, (d.kolesterol || 20) + 2); d.asamLambung = Math.min(100, (d.asamLambung || 15) + 1.5); }
    if (x.sehat) { d.asamLambung = Math.max(0, (d.asamLambung || 15) - 5); d.imun = Math.min(100, (d.imun == null ? 75 : d.imun) + 2); }
    if (!x.minum && g.KK_REAL && g.KK_REAL.catatMakan) g.KK_REAL.catatMakan(S, x.nama);
  }
  function catatBelanja(S, n) { S.hariIni = S.hariIni || {}; S.hariIni.pribadi = (S.hariIni.pribadi || 0) + n; }

  /* makan/minum di tempat, atau dibungkus (bekal) */
  function pesan(S, itemId, bungkus) {
    var t = S.diri.diTempat; if (!t) return 'Kamu tidak sedang di tempat makan.';
    var j = jenis(t.id); if (!j) return 'Tempat tidak dikenal.';
    if (!buka(S, j)) return j.nama + ' sudah tutup (buka ' + jamTeks(j) + ').';
    var x = menu(S, j).filter(function (m) { return m.id === itemId; })[0]; if (!x) return 'Menu tidak ada.';
    var pasTrvP = (g.KK_DIRI && g.KK_DIRI.pasanganIkutTravel) ? g.KK_DIRI.pasanganIkutTravel(S) : null;
    var by = g.KK_UANG.bayarPilihan(S, x.harga, t.nama + ': ' + x.nama + (pasTrvP ? ' (2× berdua ' + pasTrvP.nama + ')' : '') + (bungkus ? ' (bungkus)' : ''), S._metodeBayar || 'dompet', { tanpaIndeks: true });
    if (by !== true) return by;
    catatBelanja(S, x.harga);
    if (pasTrvP) pasTrvP.bahagia = Math.min(100, (pasTrvP.bahagia || 75) + 2);
    if (bungkus) {
      S.diri.bekal = (S.diri.bekal || []).filter(function (b) { return b.basi > S.hari * 1440 + S.menit; });
      if (S.diri.bekal.length >= 6) S.diri.bekal.shift();
      S.diri.bekal.push({ nama: x.nama, ky: x.ky, mn: x.mn, st: x.st || 0, lemak: !!x.lemak, sehat: !!x.sehat, minum: !!x.minum, basi: S.hari * 1440 + S.menit + (x.minum ? 1440 : 720) });
      return { ok: true, teks: '🛍️ ' + x.nama + (pasTrvP ? ' (2× berdua ' + pasTrvP.nama + ')' : '') + ' dibungkus (' + rpS(S, x.harga) + '). Makan kapan saja dari menu Aksi → Bekal.' };
    }
    terapkan(S, x);
    var lama = x.minum ? 6 : 15;
    t.piring = { nama: x.nama, minum: !!x.minum, sampai: S.hari * 1440 + S.menit + lama };
    return { ok: true, teks: (x.minum ? '🥤 Menikmati ' : '🍽️ Menyantap ') + x.nama + (pasTrvP ? ' (2× berdua ' + pasTrvP.nama + ')' : '') + ' (' + rpS(S, x.harga) + ') · kenyang ' + Math.round(S.diri.kenyang) + '% · minum ' + Math.round(S.diri.minum) + '%.' };
  }
  function makanBekal(S, idx) {
    var b = S.diri.bekal || [], now = S.hari * 1440 + S.menit;
    var x = b[+idx]; if (!x) return 'Bekal tidak ada.';
    b.splice(+idx, 1);
    if (x.basi <= now) return { ok: true, teks: '🤢 ' + x.nama + ' sudah basi, terpaksa dibuang.' };
    terapkan(S, x);
    return { ok: true, teks: (x.minum ? '🥤 Minum ' : '🍽️ Makan bekal ') + x.nama + ' · kenyang ' + Math.round(S.diri.kenyang) + '%.' };
  }

  /* GoFood / Pesan Antar Lokal: harga +12%, ongkir sesuai negara, tunggu ±35 menit */
  function hargaGofood(S, x) {
    var neg = negAktif(S);
    var mo = N.makanOjol || { tambahHarga: 1.12, ongkir: 8000 };
    var fOng = neg === 'id' ? 1 : Math.max(1, faktorNegara(neg) * 0.65);
    var step = neg === 'id' ? 500 : 1000;
    return Math.round(x.harga * mo.tambahHarga / step) * step + Math.round((mo.ongkir || 8000) * fOng * inflasi(S) / step) * step;
  }
  function pesanGofood(S, jenisId, itemId) {
    var j = jenis(jenisId); if (!j) return 'Restoran tidak ditemukan.';
    if (!buka(S, j)) return j.nama + ' sedang tutup (buka ' + jamTeks(j) + ').';
    var x = menu(S, j).filter(function (m) { return m.id === itemId; })[0]; if (!x) return 'Menu tidak ada.';
    var biaya = hargaGofood(S, x), mo = N.makanOjol || { tunggu: 35 };
    var by = g.KK_UANG.bayarPilihan(S, biaya, 'Pesan Antar ' + x.nama, S._metodeBayar || 'bank', { tanpaIndeks: true });
    if (by !== true) return by;
    catatBelanja(S, biaya);
    var d = S.diri; d.kiriman = d.kiriman || [];
    d.kiriman.push({ tiba: S.hari * 1440 + S.menit + (mo.tunggu || 35), kenyang: x.ky, minum: x.mn, nama: x.nama });
    return { ok: true, teks: '🛵 ' + x.nama + ' dipesan (' + rpS(S, biaya) + ' termasuk ongkir). Sampai ±' + (mo.tunggu || 35) + ' menit lagi.' };
  }

  /* rokok di warung / minimarket */
  function daftarRokok(S) {
    var t = S.diri.diTempat, j = t && jenis(t.id); if (!j || !j.rokok) return null;
    var dr = (g.KK_DIRI && g.KK_DIRI.daftarRokok) ? g.KK_DIRI.daftarRokok(S) : { legal: [], ilegal: [] };
    var kms = j.rokok === 'minimarket' ? ['bks', 'slop'] : ['ecer', 'bks', 'slop', 'bal', 'dus'];
    function isi(item, il) {
      var hr = hargaRokok(S, item, il);
      return { item: item, ilegal: il, ecer: hr.ecer, bks: hr.bks, kemasan: KEMASAN.filter(function (k) { return kms.indexOf(k.id) >= 0; }).map(function (k) {
        var ik = isiKemasan(item.isi || 16), nBks = k.id === 'bal' ? ik.balSlop * 10 : k.id === 'dus' ? ik.balSlop * 10 * ik.dusBal : k.bks;
        var ket = k.id === 'bal' ? ik.balSlop + ' slop' : k.id === 'dus' ? ik.dusBal + ' bal' : (k.ket || '');
        var hk = k.id === 'ecer' ? hr.ecer : nBks === 1 ? hr.bks : bulat(hr.bks * nBks * k.diskon, 1000);
        return { id: k.id, nama: k.nama, ket: ket, harga: hk, bks: nBks, batang: k.id === 'ecer' ? 1 : nBks * (item.isi || 16) };
      }) };
    }
    return { legal: dr.legal.map(function (x) { return isi(x, false); }), ilegal: j.rokok === 'warung' ? dr.ilegal.map(function (x) { return isi(x, true); }) : [] };
  }
  function beliRokok(S, id, kms) {
    var dr = daftarRokok(S); if (!dr) return 'Rokok hanya dijual di warung atau minimarket.';
    var r = dr.legal.concat(dr.ilegal).filter(function (x) { return x.item.id === id; })[0]; if (!r) return 'Rokok tidak dijual di sini.';
    var k = r.kemasan.filter(function (x) { return x.id === kms; })[0]; if (!k) return 'Kemasan tidak tersedia di sini.';
    var by = g.KK_UANG.bayarPilihan(S, k.harga, 'Rokok ' + r.item.nama + ' (' + k.nama + ')', S._metodeBayar || 'dompet');
    if (by !== true) return by;
    catatBelanja(S, k.harga);
    S.rokok = S.rokok || { stok: {}, hariIni: 0, efekSampai: 0, pola: 'off', tetapId: null, autoBeli: false, akumBatang: 0 };
    S.rokok.stok[id] = (S.rokok.stok[id] || 0) + k.batang;
    if (!S.rokok.tetapId) S.rokok.tetapId = id;
    var tot = Object.keys(S.rokok.stok).reduce(function (a, b) { return a + Math.max(0, S.rokok.stok[b] || 0); }, 0);
    return { ok: true, teks: '🚬 Beli ' + r.item.nama + ' 1 ' + k.nama.toLowerCase() + ' (' + rpS(S, k.harga) + ', +' + k.batang + ' btg). Stok: ' + tot + ' btg.' };
  }

  /* data untuk adegan */
  function infoAdegan(S) {
    var t = S && S.diri && S.diri.diTempat; if (!t) return null;
    var now = S.hari * 1440 + S.menit;
    return { jenis: t.id, nama: t.nama, kend: t.kend || null, parkirMulai: t.parkirMulai || 0, piring: (t.piring && t.piring.sampai > now) ? t.piring : null };
  }

  g.KK_TEMPAT = { JENIS: JENIS, KEMASAN: KEMASAN, jenis: jenis, daftar: daftar, info: info, menu: menu, buka: buka, jamTeks: jamTeks, pesan: pesan, makanBekal: makanBekal,
    hargaGofood: hargaGofood, pesanGofood: pesanGofood, daftarRokok: daftarRokok, beliRokok: beliRokok, infoAdegan: infoAdegan, ramadan: ramadan };
})(typeof window !== 'undefined' ? window : globalThis);
