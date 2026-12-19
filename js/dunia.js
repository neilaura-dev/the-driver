/* dunia.js — rating pembeli, Google Maps, media sosial, pesaing, cuaca, dan kejadian acak.
   Rancangan bagian "Pembeli, rating, Maps, media sosial, pesaing". Angka bertanda "setelan" disetel di tahap 10. */
(function (g) {
  'use strict';
  var M = g.KK_MENU, KAL = g.KK_KAL, N = g.KK_NYATA;
  var BIAYA = { ulasanPalsu: 100000, iklanSeminggu: 350000, cekUang: 150000, endorse: [300000, 1000000, 5000000] }; /* perkiraan */
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) window.KK_SEJARAH.daftar([BIAYA], ['ulasanPalsu', 'iklanSeminggu', 'cekUang'], 'harga'); /* P196 */
  var WARALABA = ['Kopi Kenangan', 'Janji Jiwa', 'Tomoro Coffee', 'Point Coffee'];
  var LOKAL = ['Warkop Pak Lubis', 'Kedai Kopi Senja', 'Kopi Tiam Asia', 'Warung Kopi Sidikalang', 'Kopi Kampus'];

  function rp(n) { return 'Rp' + Math.round(n).toLocaleString('id-ID'); }
  function acak(a) { return a[Math.floor(Math.random() * a.length)]; }
  function batas(x, a, b) { return Math.max(a, Math.min(b, x)); }

  function siapkan(S) {
    if (S.dunia) return S;
    S.dunia = {
      maps: { status: 'tidak', foto: 0, dibalas: 0 }, ulasan: [],
      sosmed: { ig: 0, tiktok: 0, viralSampai: -1, iklanSampai: -1, siaranHari: -1, endorseSampai: -1, tren: 'aren', postHari: -1 },
      pesaing: [{ nama: 'Warkop Pak Lubis', jenis: 'warkop', rating: 4.2, harga: 6000, jarak: 0.4, promoSampai: -1 }],
      cuaca: null, kotor: 0, langganan: 0, ratingHari: { n: 0, total: 0 }, palsuKetahuan: 0, cekUang: false, parkirSampai: -1, padamSampai: -1, bloggerHari: -1
    };
    M.MENU.forEach(function (m) { if (m.hargaAwal == null) m.hargaAwal = m.harga; });
    return S;
  }
  /* harga jual menu bisa diubah pemain */
  function terapkanHarga(S) {
    S.hargaMenu = S.hargaMenu || {};
    var fhM = g.KK_SEJARAH && g.KK_SEJARAH.fh ? g.KK_SEJARAH.fh(S) : 1; /* P196: harga awal menu (basis 2026) mengikuti tahun game */
    /* P196: save lama yang harga menunya disetel di skala 2026 disesuaikan sekali ke tahun game */
    if (S.hargaMenuVersi !== 196) {
      S.hargaMenuVersi = 196;
      if (fhM < 0.99) M.MENU.forEach(function (m) { var hm = S.hargaMenu[m.id]; if (!hm || m.sendiri) return; S.hargaMenu[m.id] = Math.max(2000, Math.round(hm * fhM / 500) * 500); });
    }
    M.MENU.forEach(function (m) { if (m.hargaAwal == null) m.hargaAwal = m.harga; m.harga = S.hargaMenu[m.id] || (m.sendiri ? m.hargaAwal : Math.max(1000, Math.round(m.hargaAwal * fhM / 500) * 500)); });
  }
  function ubahHarga(S, id, d) {
    var m = M.MENU.filter(function (x) { return x.id === id; })[0];
    S.hargaMenu[id] = Math.max(2000, Math.min(60000, m.harga + d * 500)); terapkanHarga(S); return true;
  }

  /* ---------- cuaca & suhu realistis daerah Indonesia (°C per jam & musim) ---------- */
  var SUHU_DASAR = {
    pontianak: 29.8, kuburaya: 29.5, mempawah: 29.3, singkawang: 29.1, sambas: 29.0, bengkayang: 27.6, landak: 28.4, sanggau: 28.6, sekadau: 28.5, sintang: 28.4, melawi: 28.0, kapuashulu: 27.8, ketapang: 29.2, kayongutara: 29.1,
    palangkaraya: 29.3, kotawaringinbarat: 29.1, sukamara: 29.0, lamandau: 28.2, seruyan: 29.1, kotawaringintimur: 29.4, katingan: 28.8, pulangpisau: 29.2, kapuas: 29.5, gunungmas: 27.4, baritoselatan: 28.8, baritotimur: 28.7, baritoutara: 28.2, murungraya: 26.8,
    banjarmasin: 29.5, banjarbaru: 29.2, samarinda: 29.2, balikpapan: 29.4, tanjungselor: 29.0,
    jakarta: 29.5, surabaya: 30.2, semarang: 29.4, serang: 29.0, yogyakarta: 28.4, bandung: 23.2,
    medan: 29.0, pekanbaru: 29.8, palembang: 29.6, padang: 28.5, bandaaceh: 28.8, jambi: 29.4, bengkulu: 28.2, bandarlampung: 28.8, pangkalpinang: 28.9, tanjungpinang: 29.2,
    denpasar: 28.8, mataram: 28.6, kupang: 30.4, makassar: 29.4, manado: 28.4, palu: 30.0, kendari: 29.0, gorontalo: 29.2, mamuju: 28.8,
    ambon: 28.0, sofifi: 28.4, jayapura: 28.6, manokwari: 28.4, sorong: 28.6, nabire: 28.0, merauke: 28.5, jayawijaya: 19.5, wamena: 19.5
  };
  /* P560: iklim negara luar negeri. Tropis (Asia Tenggara, Sri Lanka, Maladewa): hanya Musim hujan / kemarau.
     Subtropis & sedang (Jepang, Korea, Eropa, Rusia, Amerika Asia, dst): 4 musim per bulan + suhu rata-rata & amplitudo tahunan (perkiraan).
     Suhu bulanan = rata-rata + amplitudo × kurva tahunan (puncak Juli, belahan utara). */
  var IKLIM_TROPIS = { my: 27, bn: 27, tl: 26, th: 28, mm: 27, bd: 26, la: 26, kh: 28, vn: 26, ph: 27, sg: 27, mv: 28, cc: 27, cx: 27, lk: 27, ng: 28, gh: 28, ci: 27, sn: 27, gn: 27, gw: 27, sl: 27, lr: 27, tg: 28, bj: 28, gm: 28, cv: 25, ke: 22, tz: 26, ug: 24, rw: 21, bi: 22, ss: 29, mg: 24, mu: 25, km: 27, sc: 28, mw: 23, mz: 26, zm: 23, zw: 22, cd: 26, cg: 26, cm: 26, ga: 26, gq: 26, cf: 26, st: 26, ao: 25, gt: 22, bz: 27, sv: 26, hn: 25, ni: 28, cr: 24, pa: 28, cu: 26, jm: 27, ht: 28, do: 27, bs: 26, tt: 27, bb: 27, lc: 27, vc: 27, gd: 27, ag: 27, dm: 26, kn: 27, co: 22, ve: 27, gy: 27, sr: 27, ec: 22, pe: 21, br: 26, py: 25, pg: 27, fj: 26, sb: 27, vu: 25, nc: 23, ws: 27, to: 24, tv: 28, pf: 26, ck: 24, nu: 25, 'as': 27, pw: 28, fm: 27, mh: 28, ki: 28, nr: 28, gu: 27, mp: 27, pr: 27, ky: 27, aw: 28, cw: 28, gp: 27, gf: 27, re: 24 };
  var IKLIM_SEDANG = { jp: [15, 12], kr: [13, 12], kp: [9, 15], cn: [12, 14], hk: [23, 8], mo: [23, 8], tw: [23, 7], mn: [0, 22], kz: [8, 18], kg: [8, 16], uz: [14, 16], tm: [16, 16], tj: [14, 16], af: [14, 16], np: [15, 10], bt: [13, 8],
    tr: [15, 12], cy: [20, 9], gr: [18, 10], bg: [11, 11], ro: [11, 12], rs: [12, 12], mk: [13, 12], al: [15, 9], me: [13, 10], ba: [11, 11], hr: [13, 10], si: [11, 11], hu: [11, 12], at: [9, 12], cz: [9, 12], sk: [9, 12], pl: [8, 12], de: [10, 11], ch: [9, 11], li: [9, 11], it: [15, 11], va: [15, 11], sm: [15, 11], mt: [19, 7], nl: [10, 8], be: [10, 8], lu: [9, 9], fr: [12, 9], mc: [15, 8], ad: [9, 10], es: [16, 9], pt: [16, 7], gb: [10, 6], ie: [10, 5], dk: [9, 7], se: [6, 12], no: [6, 10], fi: [4, 13], is: [4, 7], lt: [7, 12], lv: [7, 12], ee: [6, 12], ua: [9, 12], md: [10, 12], by: [7, 12], ru: [0, 16], ge: [13, 12], am: [12, 13], az: [14, 13],
    sa: [28, 9], ae: [30, 8], qa: [29, 8.5], kw: [28, 11], bh: [29, 8], om: [30, 7.5], ye: [29, 6], jo: [20, 10], iq: [25, 13], ir: [18, 13], ps: [20, 8], sy: [19, 10], lb: [18, 8],
    /* Afrika Utara (Gurun Sahara & Mediterania) */
    eg: [24, 9], ma: [20, 8], dz: [19, 9], tn: [20, 9], ly: [23, 9], sd: [31, 6], mr: [28, 6],
    /* Sahel Afrika Barat (Mali, Burkina Faso, Niger) */
    ml: [30, 5], bf: [29, 5], ne: [31, 6],
    /* Tanduk Afrika & Sahara Chad */
    et: [19, 3], so: [29, 4], dj: [31, 5], er: [24, 5], td: [31, 6],
    /* Afrika Selatan (Belahan Bumi Selatan: Des–Feb Musim Panas, Jun–Agu Musim Dingin) */
    za: [18, 6], na: [20, 7], bw: [21, 7], sz: [19, 5], ls: [12, 8],
    /* Benua Amerika (Utara 4 Musim & Kerucut Selatan Belahan Bumi Selatan) */
    us: [13, 13], ca: [4, 16], mx: [21, 5], bo: [12, 4], cl: [14, 7], ar: [16, 8], uy: [17, 7],
    /* Oseania, Kepulauan Atlantik/Arktik & Antartika */
    au: [20, 7], nz: [13, 6], il: [21, 8], xk: [11, 12], fo: [6.5, 4], gi: [18, 6], sj: [-4, 10], gl: [-2, 10], bm: [22, 5], fk: [6, 5], eh: [22, 5], aq: [-18, 12] };
  /* P562: negara dengan pegunungan Alpen/tinggi (salju musim dingin lebih sering) */
  var ALPEN_NEG = { de: 1, at: 1, ch: 1, it: 1, si: 1, li: 1, fr: 1, jp: 1, cn: 1, kz: 1, kg: 1, np: 1, tr: 1, ge: 1, am: 1, az: 1, ir: 1, af: 1, pl: 1, cz: 1, sk: 1, ro: 1, bg: 1, rs: 1, ba: 1, me: 1, al: 1, mk: 1, gr: 1, hu: 1, kr: 1, ls: 1, za: 1, us: 1, ca: 1, cl: 1, ar: 1, pe: 1, bo: 1, ec: 1, co: 1, nz: 1, au: 1, xk: 1, fo: 1, sj: 1, gl: 1, fk: 1, aq: 1 };
  function musimTropisLabel(m) { return (m >= 11 || m <= 3) ? 'Musim hujan' : (m >= 6 && m <= 9) ? 'Musim kemarau' : 'Pancaroba'; }
  function musimEmpatLabel(m, belSel) {
    if (belSel) {
      if (m === 12 || m <= 2) return { nama: 'Musim panas', ikon: '☀️' };
      if (m <= 5) return { nama: 'Musim gugur', ikon: '🍂' };
      if (m <= 8) return { nama: 'Musim dingin', ikon: '❄️' };
      return { nama: 'Musim semi', ikon: '🌸' };
    }
    if (m === 12 || m <= 2) return { nama: 'Musim dingin', ikon: '❄️' };
    if (m <= 5) return { nama: 'Musim semi', ikon: '🌸' };
    if (m <= 8) return { nama: 'Musim panas', ikon: '☀️' };
    return { nama: 'Musim gugur', ikon: '🍂' };
  }
  /* Astronomi sumbu miring Bumi (23,44°): menghitung waktu terbit, terbenam, durasi siang, senja, dan elevasi maksimum matahari sesuai lintang, bujur, hari ke-N tahun, dan zona waktu lokal (termasuk DST). */
  function lokasiKoord(S) {
    if (!S) return { lat: -1.83, lon: 109.98 };
    if (S.travel && S.travel.aktif && g.KK_TRAVEL && g.KK_TRAVEL.fase) {
      var fT = g.KK_TRAVEL.fase(S);
      if (fT && fT.lokSekarang && fT.lokSekarang.lat != null && fT.lokSekarang.lon != null) {
        return { lat: +fT.lokSekarang.lat, lon: +fT.lokSekarang.lon };
      }
    }
    var kabAkt = (g.KK_DIRI && g.KK_DIRI.kabDi) ? g.KK_DIRI.kabDi(S) : S.kota;
    if (S.ojek && S.ojek.lokasi && S.ojek.lokasi.lat != null && S.ojek.lokasi.lon != null) {
      if (!kabAkt || S.ojek.lokasi.kabId === kabAkt || S.ojek.online) {
        return { lat: +S.ojek.lokasi.lat, lon: +S.ojek.lokasi.lon };
      }
    }
    if (kabAkt && g.KK_WILAYAH && g.KK_WILAYAH.titikAwal) {
      var tk = g.KK_WILAYAH.titikAwal(kabAkt);
      if (tk && tk.lat != null && tk.lon != null) return { lat: +tk.lat, lon: +tk.lon };
    }
    if (kabAkt && g.KK_RUTE && g.KK_RUTE.kota && g.KK_RUTE.kota[kabAkt]) {
      var rk = g.KK_RUTE.kota[kabAkt];
      if (rk.lat != null && rk.lon != null) return { lat: +rk.lat, lon: +rk.lon };
    }
    return { lat: -1.83, lon: 109.98 };
  }
  function matahariHariIni(S, latOpt, lonOpt, tzOpt) {
    var RAD = Math.PI / 180;
    var koord = (latOpt != null && lonOpt != null) ? { lat: +latOpt, lon: +lonOpt } : lokasiKoord(S);
    var lat = Math.max(-84, Math.min(84, +koord.lat || 0));
    var lon = +koord.lon || 0;
    var t = (S && S.hari != null && KAL && KAL.tgl) ? KAL.tgl(S.hari) : { y: 2024, m: 6, d: 21 };
    var dayOfYear = Math.max(1, Math.min(366, Math.floor((Date.UTC(t.y, t.m - 1, t.d) - Date.UTC(t.y, 0, 0)) / 86400000)));
    var kabAktM = (g.KK_DIRI && g.KK_DIRI.kabDi && S) ? g.KK_DIRI.kabDi(S) : (S && S.kota);
    var negKoord = (kabAktM && g.KK_LN && g.KK_LN.negaraKab) ? g.KK_LN.negaraKab(kabAktM) : null;
    var tz = (tzOpt != null) ? +tzOpt : ((g.KK_LN && g.KK_LN.zonaWaktu && S) ? g.KK_LN.zonaWaktu(S, lon, negKoord) : 7);
    /* Deklinasi matahari dari kemiringan sumbu Bumi 23.44° & Persamaan Waktu (EoT) */
    var B = (2 * Math.PI * (dayOfYear - 81)) / 365.2422;
    var declDeg = 23.44 * Math.sin(B);
    var eotMin = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);
    var noon = 720 + 60 * tz - 4 * lon - eotMin;
    var latR = lat * RAD, declR = declDeg * RAD;
    var cosW0 = (Math.sin(-0.833 * RAD) - Math.sin(latR) * Math.sin(declR)) / Math.max(1e-6, Math.cos(latR) * Math.cos(declR));
    var tw = Math.max(32, Math.min(120, Math.round(36 / Math.max(0.28, Math.cos(Math.abs(latR))))));
    /* Elevasi puncak & minimum matahari sesungguhnya dalam derajat (-90°..+90°), tanpa floor palsu! */
    var elevMaxDeg = Math.round((90 - Math.abs(lat - declDeg)) * 10) / 10;
    var elevMinDeg = Math.round((Math.abs(lat + declDeg) - 90) * 10) / 10;
    var elevMax = elevMaxDeg <= 0 ? 0 : Math.round(Math.sin(Math.min(90, elevMaxDeg) * RAD) * 1000) / 1000;
    if (cosW0 <= -1) {
      return {
        terbit: 0, terbenam: 1440, siangMenit: 1440, noon: Math.round(noon), tw: tw,
        lat: lat, lon: lon, tz: tz, decl: Math.round(declDeg * 100) / 100,
        elevMax: elevMax, elevMaxDeg: elevMaxDeg, elevMinDeg: elevMinDeg,
        midnightSun: true, polarNight: false
      };
    }
    if (cosW0 >= 1) {
      return {
        terbit: 720, terbenam: 720, siangMenit: 0, noon: Math.round(noon), tw: tw,
        lat: lat, lon: lon, tz: tz, decl: Math.round(declDeg * 100) / 100,
        elevMax: 0, elevMaxDeg: elevMaxDeg, elevMinDeg: elevMinDeg,
        midnightSun: false, polarNight: true
      };
    }
    var w0Deg = Math.acos(Math.max(-1, Math.min(1, cosW0))) / RAD;
    var halfDay = w0Deg * 4;
    var terbit = Math.max(0, Math.min(1435, Math.round(noon - halfDay)));
    var terbenam = Math.max(terbit + 15, Math.min(1440, Math.round(noon + halfDay)));
    return {
      terbit: terbit, terbenam: terbenam, siangMenit: Math.max(0, terbenam - terbit),
      noon: Math.round(noon), tw: tw, lat: lat, lon: lon, tz: tz,
      decl: Math.round(declDeg * 100) / 100, elevMax: elevMax, elevMaxDeg: elevMaxDeg, elevMinDeg: elevMinDeg,
      midnightSun: false, polarNight: false
    };
  }
  function elevasiMatahari(S, menitOpt) {
    var mat = matahariHariIni(S);
    var m = ((menitOpt != null ? menitOpt : ((S && S.menit) || 720)) % 1440 + 1440) % 1440;
    var RAD = Math.PI / 180;
    var latR = mat.lat * RAD, declR = mat.decl * RAD;
    var H = ((m - (mat.noon || 720)) / 4) * RAD;
    var sinAlt = Math.max(-1, Math.min(1, Math.sin(latR) * Math.sin(declR) + Math.cos(latR) * Math.cos(declR) * Math.cos(H)));
    return Math.round((Math.asin(sinAlt) / RAD) * 10) / 10;
  }
  function suhuLuarNegeri(S, neg, t, jam) {
    var gurunPanas = /^(ae|qa|kw|bh|sa|om|iq|eg|ly|sd|mr|ml|bf|ne|so|dj|td)$/.test(neg);
    var diurnal = -Math.cos(((jam - 5) / 24) * Math.PI * 2) * (gurunPanas ? 6.2 : 4.4);
    var tropis = IKLIM_TROPIS[neg] != null;
    var mat = matahariHariIni(S);
    var belSel = (mat.lat || 0) < -5;
    var rata, amp;
    if (tropis) { rata = IKLIM_TROPIS[neg]; amp = 1.2; }
    else { var iks = IKLIM_SEDANG[neg] || [18, 10]; rata = iks[0]; amp = iks[1]; }
    var puncakBulan = belSel ? 1.5 : 7.5;
    var tahunan = Math.cos(((t.m - puncakBulan) / 12) * Math.PI * 2);
    var variasi = Math.sin(S.hari * 0.73) * 0.9;
    var c = Math.round(rata + tahunan * (tropis ? amp * 0.5 : amp) + diurnal + variasi);
    var mnt = (S.menit || 480) % 1440;
    var malam = mat.polarNight ? true : mat.midnightSun ? false : (mnt < mat.terbit || mnt >= mat.terbenam);
    var mEmp = musimEmpatLabel(t.m, belSel);
    var musim = tropis ? musimTropisLabel(t.m) : mEmp.nama;
    var blnDingin = belSel ? (t.m >= 5 && t.m <= 9) : (t.m === 12 || t.m <= 2 || t.m === 11 || t.m === 3);
    var puncakDingin = belSel ? (t.m >= 6 && t.m <= 8) : (t.m === 12 || t.m <= 2);
    /* P562: salju realistis. Hanya musim dingin/pancaroba dingin & suhu ≤ 2°C; peluang per hari bergantung iklim & pegunungan
       (Alpen: Jerman selatan, Austria, Swiss, Italia utara bisa turun salju di Desember walau jauh dari kutub). */
    var salju = false;
    if (!tropis && blnDingin && c <= 2) {
      var peluangSalju = ALPEN_NEG[neg] ? (puncakDingin ? 0.34 : 0.14) : (rata <= 5 ? 0.6 : rata <= 12 ? 0.18 : 0.08);
      var acakSalju = Math.abs(Math.sin((S.hari || 0) * 91.7 + neg.charCodeAt(0) * 3.1)) % 1;
      salju = acakSalju < peluangSalju;
    }
    var badaiSalju = !!(salju && c <= -2 && ((Math.abs(Math.sin((S.hari || 0) * 47.3 + neg.charCodeAt(0))) % 1) < 0.45));
    var badaiEs = !!(!tropis && c <= -6 && ((Math.abs(Math.sin((S.hari || 0) * 63.1 + neg.charCodeAt(0) * 1.7)) % 1) < 0.35));
    var ikon = malam ? (badaiEs ? '🧊' : salju ? '🌨️' : '🌙') : (badaiEs ? '🧊' : badaiSalju ? '❄️' : salju ? '🌨️' : tropis ? '☀️' : (c <= 3 ? '❄️' : mEmp.ikon));
    var ket = badaiEs ? 'Badai Es' : badaiSalju ? 'Badai Salju' : salju ? 'Salju' : musim;
    return { c: c, ikon: ikon, ket: ket, musim: musim, salju: salju, badaiSalju: badaiSalju, badaiEs: badaiEs, kulminasi: false, cuaca: null, luar: true };
  }
  function suhuSekarang(S) {
    if (!S) return { c: 29, ikon: '☀️', ket: 'Cerah', kulminasi: false };
    var t = KAL.tgl(S.hari), jam = ((S.menit || 480) % 1440) / 60;
    var negLuar = (g.KK_LN && g.KK_LN.negaraAktif) ? g.KK_LN.negaraAktif(S) : 'id';
    if (negLuar && negLuar !== 'id') return suhuLuarNegeri(S, negLuar, t, jam);
    var trSuhu = S.travel && S.travel.aktif ? S.travel : null;
    var kabTrvSuhu = trSuhu
      ? ((trSuhu.trip && trSuhu.trip.simpul && trSuhu.trip.simpul[trSuhu.trip.idx]) || trSuhu.di || null)
      : null;
    var kabSuhu = kabTrvSuhu || (S.ojek && S.ojek.online && S.ojek.lokasi && S.ojek.lokasi.kabId) || S.kota || 'pontianak';
    var base = SUHU_DASAR[kabSuhu] != null ? SUHU_DASAR[kabSuhu] : (SUHU_DASAR[S.kota] != null ? SUHU_DASAR[S.kota] : 29.0);
    /* kurva suhu harian: paling sejuk ~05.00, paling panas ~14.00 */
    var diurnal = -Math.cos(((jam - 5) / 24) * Math.PI * 2) * 4.4;
    var kemarau = (t.m >= 6 && t.m <= 9) ? 1.2 : (t.m >= 11 || t.m <= 2) ? -0.8 : 0.3;
    var hInfo = infoCuacaSekarang(S);
    var hujan = hInfo.hujan > 0;
    var deras = hInfo.hujan >= 2;
    var kulminasi = kabSuhu === 'pontianak' && ((t.m === 3 || t.m === 9) && t.d >= 21 && t.d <= 23);
    var koreksiHujan = hInfo.hujan >= 3 ? -6.2 : deras ? -5.0 : hujan ? -3.4 : hInfo.mendung > 0.5 ? -2.0 : hInfo.awan > 0.5 ? -1.0 : 0;
    var variasi = Math.sin(S.hari * 0.73) * 0.9;
    var c = Math.round(base + diurnal + kemarau + koreksiHujan + (kulminasi && jam >= 10 && jam <= 15 ? 2.2 : 0) + variasi);
    var matId = matahariHariIni(S);
    var mntId = (S.menit || 480) % 1440;
    var malam = mntId < matId.terbit || mntId >= matId.terbenam;
    var ikon = hInfo.ikon || (malam ? '🌙' : '☀️');
    if (hInfo.kode === 'cerah' && malam) ikon = '🌙';
    if (hInfo.kode === 'cerah' && kulminasi && jam >= 11 && jam <= 14) ikon = '☀️';
    var ket = hInfo.nama || (malam ? 'Malam Cerah' : 'Cerah');
    if (hInfo.kode === 'cerah' && kulminasi && jam >= 11 && jam <= 14) ket = 'Kulminasi Khatulistiwa';
    return { c: c, ikon: ikon, ket: ket, kulminasi: kulminasi, cuaca: hInfo, musim: musimTropisLabel(t.m) };
  }
  /* ---------- Sistem Cuaca Realistis Variatif (Awan, Mendung Sebelum Hujan, Gerimis, Deras, Petir, Angin Ribut, Hujan Seharian/Berhari-hari & Banjir 60cm) ---------- */
  var PROFIL_CUACA = {
    cerah: { nama: 'Cerah', ikon: '☀️', awan: 0.12, mendung: 0, hujan: 0, petir: false, angin: 0.08 },
    berawan: { nama: 'Berawan', ikon: '⛅', awan: 0.48, mendung: 0.1, hujan: 0, petir: false, angin: 0.16 },
    berawan_tebal: { nama: 'Berawan Tebal', ikon: '☁️', awan: 0.78, mendung: 0.35, hujan: 0, petir: false, angin: 0.24 },
    sebagian_mendung: { nama: 'Sebagian Mendung', ikon: '🌥️', awan: 0.65, mendung: 0.55, hujan: 0, petir: false, angin: 0.30 },
    mendung: { nama: 'Mendung Gelap', ikon: '🌫️', awan: 0.95, mendung: 0.88, hujan: 0, petir: false, angin: 0.38 },
    gerimis: { nama: 'Hujan Gerimis', ikon: '🌦️', awan: 0.88, mendung: 0.72, hujan: 1, petir: false, angin: 0.28 },
    hujan_lokal: { nama: 'Hujan Lokal', ikon: '🌧️', awan: 0.75, mendung: 0.68, hujan: 1, petir: false, angin: 0.32 },
    hujan_deras: { nama: 'Hujan Deras', ikon: '🌧️', awan: 1.0, mendung: 0.94, hujan: 2, petir: false, angin: 0.52 },
    petir: { nama: 'Mendung Berpetir', ikon: '🌩️', awan: 0.96, mendung: 0.92, hujan: 0, petir: true, angin: 0.45 },
    gerimis_petir: { nama: 'Gerimis Berpetir', ikon: '⛈️', awan: 0.92, mendung: 0.84, hujan: 1, petir: true, angin: 0.45 },
    deras_petir: { nama: 'Hujan Deras & Petir', ikon: '⛈️', awan: 1.0, mendung: 0.98, hujan: 2, petir: true, angin: 0.66 },
    angin_ribut: { nama: 'Hujan Angin Ribut', ikon: '🌪️', awan: 1.0, mendung: 1.0, hujan: 3, petir: true, angin: 1.0 }
  };
  function infoCuacaSekarang(S) {
    var c = S && S.dunia && S.dunia.cuaca;
    var m = (S && S.menit != null) ? (S.menit % 1440) : 480;
    if (!c || c.hari !== S.hari) {
      var p0 = PROFIL_CUACA.cerah;
      return { kode: 'cerah', nama: p0.nama, ikon: p0.ikon, awan: p0.awan, mendung: 0, hujan: 0, petir: false, angin: p0.angin, banjirCm: 0, pola: '' };
    }
    var kode = c.dasar || 'berawan';
    var banjirCm = c.banjirCm || 0;
    if (c.mulai != null && c.selesai != null) {
      if (m >= c.mulai && m < c.selesai) {
        kode = c.jenis || 'hujan_deras';
      } else if (m >= c.mulai - 90 && m < c.mulai) {
        /* fase realistis: selalu mendung dulu 1,5 jam sebelum hujan turun */
        kode = m >= c.mulai - 35 ? 'mendung' : 'sebagian_mendung';
        if (c.jenis === 'deras_petir' || c.jenis === 'angin_ribut') kode = m >= c.mulai - 25 ? 'petir' : 'mendung';
      } else if (m >= c.selesai && m < c.selesai + 75) {
        kode = 'berawan_tebal';
      }
    }
    /* banjir 60cm bisa tetap menggenang beberapa jam setelah hujan deras / hujan berhari-hari */
    var genangSkrg = 0;
    if (banjirCm > 0 && c.mulai != null && m >= c.mulai + 20 && m < (c.selesai + 240)) {
      genangSkrg = m >= c.selesai ? Math.round(banjirCm * Math.max(0.25, 1 - (m - c.selesai) / 240)) : banjirCm;
    }
    var pr = PROFIL_CUACA[kode] || PROFIL_CUACA.cerah;
    return {
      kode: kode,
      nama: pr.nama + (genangSkrg >= 40 ? ' · Banjir ' + genangSkrg + 'cm' : ''),
      ikon: genangSkrg >= 40 ? '🌊' : pr.ikon,
      awan: pr.awan,
      mendung: pr.mendung,
      hujan: pr.hujan,
      petir: pr.petir,
      angin: pr.angin,
      banjirCm: genangSkrg,
      pola: c.pola || ''
    };
  }
  function hujanSekarang(S) {
    var inf = infoCuacaSekarang(S);
    return inf.hujan > 0;
  }
  function aturCuaca(S, n) {
    var t = KAL.tgl(n), hujanMusim = t.m >= 11 || t.m <= 3, kemarau = t.m >= 6 && t.m <= 9;
    var streak = (S.dunia && S.dunia.hujanStreak) || 0;
    var peluang = hujanMusim ? 0.62 : kemarau ? 0.16 : 0.40;
    /* jika sedang musim hujan berhari-hari, teruskan 1-3 hari */
    var lanjutStreak = streak > 0;
    if (lanjutStreak || Math.random() < peluang) {
      var rPola = Math.random();
      var pola = lanjutStreak ? 'berhari' : rPola < 0.24 ? 'lokal' : rPola < 0.42 ? 'seharian' : rPola < 0.56 && hujanMusim ? 'berhari' : 'normal';
      var mulai = pola === 'seharian' || pola === 'berhari' ? (300 + Math.floor(Math.random() * 180)) : (540 + Math.floor(Math.random() * 11) * 60);
      var lama = pola === 'lokal' ? (40 + Math.floor(Math.random() * 50)) : (pola === 'seharian' || pola === 'berhari') ? (660 + Math.floor(Math.random() * 360)) : (100 + Math.floor(Math.random() * 180));
      var rJ = Math.random();
      var jenis = pola === 'lokal' ? 'hujan_lokal'
        : rJ < 0.24 ? 'gerimis'
        : rJ < 0.42 ? 'gerimis_petir'
        : rJ < 0.66 ? 'hujan_deras'
        : rJ < 0.86 ? 'deras_petir'
        : 'angin_ribut';
      /* P247 (Poin 6): banjir di Kalimantan sangat jarang — hanya saat puncak musim hujan (Nov–Feb), hujan deras berhari-hari, & cooldown minimal 45 hari */
      var puncakHujan = t.m >= 11 || t.m <= 2;
      var hariSejakBanjir = n - (S.dunia._banjirTerakhirHari || -999);
      var kenaBanjir = puncakHujan && hariSejakBanjir >= 45 && pola === 'berhari' && (jenis === 'deras_petir' || jenis === 'angin_ribut') && Math.random() < 0.06;
      var banjirCm = kenaBanjir ? (Math.random() < 0.4 ? 60 : 40) : 0;
      if (kenaBanjir) S.dunia._banjirTerakhirHari = n;
      if (pola === 'berhari' && !lanjutStreak) S.dunia.hujanStreak = 1 + Math.floor(Math.random() * 2);
      else if (lanjutStreak) S.dunia.hujanStreak = Math.max(0, streak - 1);
      S.dunia.cuaca = { hari: n, dasar: 'berawan_tebal', jenis: jenis, pola: pola, mulai: mulai, selesai: Math.min(1435, mulai + lama), banjir: banjirCm >= 40, banjirCm: banjirCm };
    } else {
      S.dunia.hujanStreak = 0;
      var rK = Math.random();
      var dasar = rK < 0.34 ? 'cerah' : rK < 0.64 ? 'berawan' : rK < 0.82 ? 'berawan_tebal' : rK < 0.94 ? 'sebagian_mendung' : 'mendung';
      S.dunia.cuaca = { hari: n, dasar: dasar, jenis: null, pola: '', mulai: null, selesai: null, banjir: false, banjirCm: 0 };
    }
  }

  /* ---------- Sistem Keramaian Dinamis (Hari Rame / Normal / Hari Sepi) berbasis lokasi, populasi, hari & cuaca ---------- */
  var KOTA_BESAR = {
    jakarta: 1, surabaya: 1, bandung: 1, medan: 1, semarang: 1, makassar: 1, palembang: 1,
    depok: 1, tangerang: 1, bekasi: 1, pekanbaru: 1, denpasar: 1, banjarmasin: 1, pontianak: 1,
    samarinda: 1, balikpapan: 1, batam: 1, yogyakarta: 1, padang: 1, manado: 1, bandarlampung: 1, malang: 1
  };
  function statusKeramaian(S, opsi) {
    if (!S) return { kode: 'normal', label: 'Normal', ikon: '☀️', faktor: 1, tier: 'kota', lokasiLabel: 'Perkotaan', alasan: 'Aktivitas berjalan normal' };
    var t = KAL.tgl(S.hari || 0);
    var lok = (S.ojek && S.ojek.lokasi) || (S.rumah && S.rumah.wilayah) || null;
    var kabId = (lok && lok.kabId) || S.kota || 'pontianak';
    var kabNama = (lok && lok.kabNama) || kabId;
    var fPop = (g.KK_WILAYAH && g.KK_WILAYAH.faktorPenduduk) ? g.KK_WILAYAH.faktorPenduduk(S) : 1;
    var mdLok = (lok && lok.medan) || '';
    var isDesa = mdLok === 'tanah' || mdLok === 'perbukitan' || mdLok === 'rusak' || fPop < 0.86;
    var isKota = !isDesa && (!!KOTA_BESAR[kabId] || /^kota\s/i.test(kabNama) || fPop >= 1.12);
    var tier = isKota ? 'kota' : (isDesa ? 'desa' : 'kabupaten');
    var lokasiLabel = isKota ? 'Kota Besar' : (isDesa ? 'Desa / Pinggiran' : 'Kota Kabupaten');
    var baseLok = isKota ? 1.18 : (isDesa ? 0.68 : 0.94);

    var mod = 0, sebab = [];
    if (KAL.apakahRamadan && KAL.apakahRamadan(S.hari) > 0) { mod += 0.42; sebab.push('Ramadan'); }
    if (KAL.apakahLibur && KAL.apakahLibur(S.hari)) { mod += 0.25; sebab.push('Hari Libur'); }
    if (t.d >= 25 || t.d <= 3) { mod += 0.22; sebab.push('Tanggal Gajian'); }
    else if (t.d >= 12 && t.d <= 22 && t.dow >= 2 && t.dow <= 4) { mod -= 0.16; sebab.push('Tanggal Tua'); }
    /* opsi.tanpaPekan: ojek mengatur sendiri lonjakan Jumat/Sabtu/Minggu, jadi pola hari di sini dilewati */
    if (!(opsi && opsi.tanpaPekan)) {
      if (t.dow === 5 || t.dow === 6 || t.dow === 0) { mod += 0.18; sebab.push('Akhir Pekan'); }
      else if (t.dow === 2 || t.dow === 3) { mod -= 0.08; }
    }

    /* fluktuasi harian deterministik agar hari berganti alami antara rame, normal, dan sepi */
    var seed = (S.hari || 0) * 131 + kabId.length * 17;
    for (var i = 0; i < kabId.length; i++) seed = (seed * 31 + kabId.charCodeAt(i)) % 100000;
    var fluk = ((seed % 100) / 100 - 0.48) * 0.44; /* sekitar -0.21 .. +0.23 */
    mod += fluk;

    var cw = infoCuacaSekarang(S);
    if (cw && cw.banjirCm >= 40) { mod -= 0.32; sebab.push('Banjir ' + cw.banjirCm + 'cm'); }

    var skor = batas(baseLok + mod, 0.48, 2.0);
    /* di desa, keramaian tetap terasa lebih tenang dibanding pusat kota */
    if (isDesa) skor = Math.min(skor, 1.32);

    var kode, label, ikon;
    if (skor >= 1.24) { kode = 'rame'; label = 'Hari Rame'; ikon = '🔥'; }
    else if (skor <= 0.84) { kode = 'sepi'; label = 'Hari Sepi'; ikon = '🌙'; }
    else { kode = 'normal'; label = 'Normal'; ikon = '☀️'; }

    if (!sebab.length) {
      sebab.push(kode === 'rame' ? 'Mobilitas warga tinggi' : kode === 'sepi' ? 'Jalanan lengang' : 'Aktivitas harian stabil');
    }
    return {
      kode: kode,
      label: label,
      ikon: ikon,
      faktor: Math.round(skor * 100) / 100,
      tier: tier,
      lokasiLabel: lokasiLabel,
      pendudukFaktor: Math.round(fPop * 100) / 100,
      alasan: lokasiLabel + ' · ' + sebab.slice(0, 2).join(' & ')
    };
  }
  function faktorKeramaian(S, opsi) {
    return statusKeramaian(S, opsi).faktor;
  }

  /* ---------- pengali keramaian ---------- */
  function rataMaps(S) {
    var u = S.dunia.ulasan; if (!u.length) return 0;
    return u.reduce(function (t, x) { return t + x.bintang; }, 0) / u.length;
  }
  function faktor(S) {
    var d = S.dunia, f = 1, n = S.hari;
    if (d.maps.status === 'aktif') {
      var r = rataMaps(S), jml = d.ulasan.length;
      f *= 1 + (jml ? (r - 3.8) * 0.18 : 0) + Math.log(1 + jml) / Math.LN10 * 0.08 + d.maps.foto * 0.01;
    }
    f *= 1 + (d.sosmed.ig + d.sosmed.tiktok + (d.sosmed.threads || 0)) / 8000;
    if (n <= d.sosmed.viralSampai) f *= 1.8;
    if (n <= d.sosmed.iklanSampai) f *= 1.1;
    if (n <= d.sosmed.endorseSampai) f *= 1.25;
    f *= 1 + Math.min(0.3, d.langganan * 0.002);
    d.pesaing.forEach(function (p) { if (p.jarak < 1) f *= n <= p.promoSampai ? 0.85 : 0.94; });
    if (n <= d.parkirSampai) f *= 0.9;
    if (g.KK_REAL && g.KK_REAL.faktorPandemi) f *= g.KK_REAL.faktorPandemi(S, 'usaha'); /* P475 */
    if (hujanSekarang(S)) f *= d.cuaca.banjir ? 0.2 : 0.5;
    return batas(f, 0.1, 4);
  }
  function faktorAntar(S) {
    var f = faktor(S);
    if (hujanSekarang(S)) f = f / (S.dunia.cuaca.banjir ? 0.2 : 0.5) * 1.5;
    if (S.dunia.sosmed.siaranHari === S.hari) f *= 2;
    return f;
  }

  /* ---------- harga pasaran: harga kedai sejenis di kota, dikoreksi harga pesaing di sekitar ---------- */
  function pasaran(S, m) {
    var k = N.kota.filter(function (x) { return x.id === S.kota; })[0], dasar = (m.hargaAwal || m.harga) * ((k && k.hargaKopi) || 1);
    var p = S.dunia ? S.dunia.pesaing.filter(function (x) { return x.jarak < 1.5 && x.jenis !== 'warkop'; }) : [];
    if (p.length) { var rata = p.reduce(function (t, x) { return t + x.harga; }, 0) / p.length; dasar *= 0.85 + 0.15 * (rata / 15000); }
    if (!m.sendiri && g.KK_SEJARAH && g.KK_SEJARAH.fh) dasar *= g.KK_SEJARAH.fh(S); /* P196 */
    var t = Math.round(dasar / 500) * 500;
    return { tengah: t, min: Math.round(t * 0.88 / 500) * 500, maks: Math.round(t * 1.12 / 500) * 500 };
  }
  /* ---------- rating pembeli ---------- */
  var KATA = {
    rasa: ['Kopinya enak', 'Rasanya pas', 'Kopinya kurang nendang'],
    harga: ['harganya bersahabat', 'harga masih masuk', 'agak mahal untuk ukuran kontainer'],
    tunggu: ['cepat disajikan', 'nunggunya lumayan', 'antre lama banget'],
    ramah: ['pelayannya ramah', 'pelayanan biasa', 'pelayannya jutek'],
    bersih: ['tempatnya bersih', 'meja agak kotor', 'kotor, banyak sampah'],
    suasana: ['tempatnya nyaman buat nongkrong', 'tempat duduknya terbatas', 'tempatnya sempit dan panas']
  };
  function teksUlasan(nilai) {
    var urut = Object.keys(nilai).sort(function (a, b) { return nilai[b] - nilai[a]; });
    var baik = urut[0], buruk = urut[urut.length - 1];
    var bagus = function (k) { return KATA[k][nilai[k] >= 4.2 ? 0 : nilai[k] >= 3 ? 1 : 2]; };
    return bagus(baik).charAt(0).toUpperCase() + bagus(baik).slice(1) + (nilai[buruk] < 3.5 ? ', tapi ' + bagus(buruk).toLowerCase() : ', ' + bagus(urut[1]).toLowerCase()) + '.';
  }
  /* pelayan: karyawan atau null (pemain) */
  function nilaiPembeli(S, o, pelayan) {
    var p = M.PEMBELI[o.jenis], suka = p.suka[o.menu.id] || 0, maks = Math.max.apply(null, Object.keys(p.suka).map(function (k) { return p.suka[k]; }));
    var rasio = o.menu.harga / pasaran(S, o.menu).tengah;
    var nilai = {
      rasa: batas(3.3 + 1.5 * suka / maks + (pelayan ? (pelayan.racik - 4) * 0.3 : 0.2) + (g.KK_USAHA ? g.KK_USAHA.bonusRasa(S) : 0), 1, 5),
      suasana: g.KK_USAHA ? g.KK_USAHA.suasana(S) : 3.5,
      harga: batas(4.2 - (rasio - 1) * 6, 1, 5),
      tunggu: batas(5 - 4 * Math.max(0, S.menit - o.datang) / (o.sabarAwal || 40), 1, 5),
      ramah: pelayan ? batas(1.8 + pelayan.ramah * 0.65 - (pelayan.tenaga < 30 ? 0.8 : 0), 1, 5) : (g.KK_DIRI ? g.KK_DIRI.ramah(S) : 4.4),
      bersih: batas(5 - S.dunia.kotor / 22, 1, 5)
    };
    var bobot = { rasa: 0.3, harga: o.jenis === 'mahasiswa' || o.jenis === 'ojol' ? 0.3 : 0.18, tunggu: o.jenis === 'kantor' ? 0.3 : 0.2, ramah: 0.12, bersih: 0.12, suasana: 0.1 };
    var total = 0, bb = 0; for (var k in nilai) { total += nilai[k] * bobot[k]; bb += bobot[k]; }
    var bintang = batas(Math.round(total / bb + (Math.random() - 0.5) * 0.8), 1, 5);
    return { bintang: bintang, nilai: nilai };
  }
  function catatPembeli(S, o, pelayan) {
    var d = S.dunia, r = nilaiPembeli(S, o, pelayan);
    d.kotor = Math.min(100, d.kotor + 1.2);
    d.ratingHari.n++; d.ratingHari.total += r.bintang;
    if (r.bintang >= 5 && Math.random() < 0.25) d.langganan++;
    var peluang = (o.jenis === 'konten' ? 0.06 : 0.012) + (r.bintang <= 2 ? 0.05 : 0); /* setelan tahap 10: sekitar 1 ulasan tiap 2 hari di booth */
    if (d.bloggerHari === S.hari && o.blogger) peluang = 1;
    var nmU = function () { return (g.KK_NAMA && g.KK_NAMA.acak) ? g.KK_NAMA.acak(S) : acak(N.namaOrang); };
    if (d.maps.status === 'aktif' && Math.random() < peluang) d.ulasan.push({ bintang: r.bintang, teks: (o.blogger ? '[Food blogger] ' : '') + teksUlasan(r.nilai), hari: S.hari, nama: nmU(), balas: false });
    return r.bintang;
  }
  function catatPergi(S, o) {
    var d = S.dunia; d.ratingHari.n++; d.ratingHari.total += 1;
    if (d.maps.status === 'aktif' && Math.random() < 0.06) d.ulasan.push({ bintang: 1, teks: 'Antre lama, tidak dilayani-layani. Akhirnya pergi.', hari: S.hari, nama: (g.KK_NAMA && g.KK_NAMA.acak) ? g.KK_NAMA.acak(S) : acak(N.namaOrang), balas: false });
  }
  function catatKomplain(S, teks) {
    var d = S.dunia; d.ratingHari.n++; d.ratingHari.total += 2;
    if (d.maps.status === 'aktif' && Math.random() < 0.25) d.ulasan.push({ bintang: 2, teks: teks, hari: S.hari, nama: (g.KK_NAMA && g.KK_NAMA.acak) ? g.KK_NAMA.acak(S) : acak(N.namaOrang), balas: false });
  }

  /* ---------- aksi ---------- */
  function daftarMaps(S) { var m = S.dunia.maps; if (m.status !== 'tidak') return 'Sudah didaftarkan.'; m.status = 'proses'; m.aktifPada = S.hari + 5; return true; }
  function tambahFoto(S) { var m = S.dunia.maps; if (m.status === 'tidak') return 'Daftarkan kedai di Google Bisnisku dulu.'; if (m.foto >= 5) return 'Foto sudah lengkap.'; m.foto++; return true; }
  function balas(S, i) { var u = S.dunia.ulasan[i]; if (!u || u.balas) return 'Sudah dibalas.'; u.balas = true; if (u.bintang <= 2) u.bintang = Math.min(5, u.bintang + 1); return true; }
  function bayarBank(S, jml, ket) {
    if (S.bank.saldo < jml) return false; S.bank.saldo -= jml; S.bank.mutasi.unshift({ n: S.hari, ket: ket, jml: -jml }); S.hariIni.pemasaran = (S.hariIni.pemasaran || 0) + jml; return true;
  }
  function beliUlasan(S) {
    if (S.dunia.maps.status !== 'aktif') return 'Kedai belum muncul di Google Maps.';
    if (!bayarBank(S, BIAYA.ulasanPalsu, 'Jasa ulasan bintang 5')) return 'Saldo rekening tidak cukup.';
    for (var i = 0; i < 10; i++) S.dunia.ulasan.push({ bintang: 5, teks: acak(['Mantap!', 'Recommended banget', 'Enak', 'Top']), hari: S.hari, nama: acak(N.namaOrang), balas: false, palsu: true });
    return true;
  }
  function posting(S, jenis, otomatisStaf) {
    var so = S.dunia.sosmed;
    if (so.postHari === S.hari && so.postJenis && so.postJenis.indexOf(jenis) >= 0) return 'Sudah posting di sini hari ini. Besok lagi supaya tidak dianggap spam.';
    if (!otomatisStaf && g.KK_DIRI && g.KK_DIRI.pakaiKuota) {
      var ck = g.KK_DIRI.pakaiKuota(S, jenis === 'tiktok' ? 0.35 : 0.2);
      if (ck !== true) return ck;
    }
    var jamBagus = S.menit >= 1140 && S.menit <= 1260 ? 1.5 : S.menit >= 690 && S.menit <= 780 ? 1.2 : 0.85;
    var tren = acak(M.MENU).id === so.tren ? 1.3 : 1;
    var dasarMap = { tiktok: 65, ig: 45, threads: 30, x: 40, fb: 38 };
    var dasar = dasarMap[jenis] || 35;
    var akun = (jenis === 'tiktok' || jenis === 'threads' || jenis === 'x' || jenis === 'fb') ? jenis : 'ig';
    var efHpD = (g.KK_DIRI && g.KK_DIRI.efekHp) ? g.KK_DIRI.efekHp(S) : null;
    var kntBonus = efHpD ? (1 + (efHpD.kontenBonus || 0)) : 1;
    var popK = (g.KK_WILAYAH && g.KK_WILAYAH.faktorPenduduk) ? g.KK_WILAYAH.faktorPenduduk(S) : 1;
    var baru = Math.round((dasar + Math.random() * dasar) * jamBagus * tren * (1 + S.dunia.langganan / 200) * (g.KK_DIRI ? g.KK_DIRI.kameraHp(S) : 1) * kntBonus * popK);
    so[akun] = (so[akun] || 0) + baru;
    if (so.postHari !== S.hari) { so.postHari = S.hari; so.postJenis = []; }
    so.postJenis.push(jenis);
    var viral = Math.random() < (jenis === 'x' || jenis === 'tiktok' ? 0.05 : jenis === 'ig' ? 0.04 : 0.03) * jamBagus * (1 + (kntBonus - 1) * 0.65);
    if (viral) { so.viralSampai = S.hari + 2; so[akun] += Math.round(700 * popK); }
    var jangkauan = baru * (15 + Math.floor(Math.random() * 20));
    /* tambah ke feed sosmed */
    S.sosmedFeed = S.sosmedFeed || [];
    var labelPl = { ig: 'Instagram', threads: 'Threads', x: 'X (Twitter)', fb: 'Facebook', tiktok: 'TikTok' }[akun] || 'Sosmed';
    S.sosmedFeed.unshift({ hari: S.hari, jam: Math.floor(S.menit % 1440), platform: akun, nama: S.namaPemain || 'Kamu', teks: (viral ? '🔥 VIRAL di ' + labelPl + '! ' : '') + 'Berbagi update keseharian · ' + jangkauan.toLocaleString('id-ID') + ' tayangan (+' + baru + ' pengikut).', suka: Math.max(5, Math.round(baru * 1.4)) });
    if (S.sosmedFeed.length > 30) S.sosmedFeed.length = 30;
    return { ok: true, baru: baru, viral: viral, jangkauan: jangkauan };
  }
  function siaran(S) { if (S.dunia.sosmed.siaranHari === S.hari) return 'Siaran hari ini sudah dikirim.'; if (S.dunia.langganan < 5) return 'Belum cukup pelanggan langganan di daftar kontak (minimal 5).'; S.dunia.sosmed.siaranHari = S.hari; return true; }
  function iklan(S) { if (S.hari <= S.dunia.sosmed.iklanSampai) return 'Iklan masih berjalan.'; if (!bayarBank(S, BIAYA.iklanSeminggu, 'Iklan media sosial 7 hari')) return 'Saldo rekening tidak cukup.'; S.dunia.sosmed.iklanSampai = S.hari + 6; S.dunia.sosmed.ig += 150; return true; }
  function endorse(S, i) {
    var biaya = BIAYA.endorse[i]; if (!bayarBank(S, biaya, 'Endorse selebgram lokal')) return 'Saldo rekening tidak cukup.';
    S.dunia.sosmed.endorseSampai = S.hari + [2, 4, 7][i]; S.dunia.sosmed.ig += [300, 1200, 6000][i];
    if (Math.random() < [0.05, 0.12, 0.3][i]) S.dunia.sosmed.viralSampai = S.hari + 2;
    return true;
  }
  function beliCekUang(S) { if (S.dunia.cekUang) return 'Sudah punya.'; if (g.KK_UANG.laci(S) < BIAYA.cekUang) return 'Uang di laci tidak cukup.'; g.KK_MOTOR.bayarLaci(S, BIAYA.cekUang); S.dunia.cekUang = true; return true; }
  function bersihkan(S) { S.dunia.kotor = 0; return true; }

  /* ---------- tiap menit: kejadian di siang hari ---------- */
  function jalan(S, dMenit, adaPembersih) {
    var kabar = [], d = S.dunia;
    if (S.fase !== 'buka' || dMenit <= 0) return kabar;
    if (adaPembersih) d.kotor = Math.max(0, d.kotor - dMenit * 0.5);
    var c = d.cuaca;
    if (c && c.hari === S.hari) {
      var drvOnly = !!(S.usaha && S.usaha.berhentiSewa);
      if (S.menit >= c.mulai && S.menit - dMenit < c.mulai) kabar.push(drvOnly ? (c.banjir ? 'Hujan deras, beberapa ruas jalan banjir. Order ojol & GoCar naik!' : 'Hujan turun. Order ojol & GoCar makin ramai!') : (c.banjir ? 'Hujan deras, jalan depan kedai banjir. Pembeli jarang datang.' : 'Hujan turun. Pembeli berkurang, pesanan antar naik.'));
      if (S.menit >= c.selesai && S.menit - dMenit < c.selesai) kabar.push('Hujan reda.');
    }
    var p = dMenit / 60;
    if (Math.random() < 0.004 * p && S.hari > d.padamSampai) {
      d.padamSampai = S.hari; S.uhtBuka.hari = Math.min(S.uhtBuka.hari, S.hari - 2);
      kabar.push('Listrik PLN padam beberapa jam. Kulkas mati, susu yang sudah dibuka cepat basi.');
    }
    var adaKeamanan = g.KK_STAF && S.staf && g.KK_STAF.ada(S, 'keamanan');
    if (adaKeamanan && d.parkirSampai >= S.hari) d.parkirSampai = -1;
    if (Math.random() < (adaKeamanan ? 0.0004 : 0.002) * p && !d.cekUang && S.uang.besar >= 50000) {
      var palsu = acak([50000, 100000]); S.uang.besar = Math.max(0, S.uang.besar - palsu); S.hariIni.uangPalsu = (S.hariIni.uangPalsu || 0) + palsu;
      kabar.push('Ada uang palsu ' + rp(palsu) + ' di laci. Alat cek uang bisa mencegahnya.');
    }
    if (Math.random() < 0.003 * p && d.bloggerHari !== S.hari) { d.bloggerHari = S.hari; d.bloggerMenunggu = true; kabar.push('Food blogger lokal mampir. Layani dengan cepat dan rapi!'); }
    return kabar;
  }

  /* ---------- ganti hari ---------- */
  function gantiHari(S, nLama, nBaru) {
    var kabar = [], d = S.dunia, t = KAL.tgl(nBaru);
    d.ratingHari = { n: 0, total: 0 };
    d.kotor = Math.max(0, d.kotor - 30);
    aturCuaca(S, nBaru);
    if (d.cuaca) {
      var nmCw = (PROFIL_CUACA[d.cuaca.jenis] && PROFIL_CUACA[d.cuaca.jenis].nama) || 'Hujan';
      var bnjT = d.cuaca.banjirCm >= 35 ? ' (waspada banjir ' + d.cuaca.banjirCm + ' cm!)' : '';
      kabar.push('🌦️ Prakiraan cuaca: ' + nmCw + ' sekitar pukul ' + Math.floor(d.cuaca.mulai / 60) + '.00–' + Math.floor(d.cuaca.selesai / 60) + '.00' + bnjT + '.');
    }
    if (d.maps.status === 'proses' && nBaru >= d.maps.aktifPada) { d.maps.status = 'aktif'; kabar.push('Kedai sudah muncul di Google Maps.'); }
    if (t.dow === 1) {
      var mBaru = acak(M.MENU);
      d.sosmed.tren = mBaru ? mBaru.id : 'aren';
      kabar.push('Tren minggu ini di media sosial: ' + (mBaru ? mBaru.nama : 'Kopi gula aren') + '.');
      if (d.ulasan.some(function (u) { return u.palsu; }) && Math.random() < 0.3) {
        d.ulasan = d.ulasan.filter(function (u) { return !u.palsu; }); d.palsuKetahuan++;
        for (var i = 0; i < 3; i++) d.ulasan.push({ bintang: 1, teks: 'Ulasannya banyak yang palsu. Jangan percaya bintangnya.', hari: nBaru, nama: acak(N.namaOrang), balas: false });
        kabar.push('Google menghapus ulasan palsu kedai. Pembeli mulai curiga.');
      }
    }
    /* pesaing */
    if (Math.random() < 0.025) {
      var w = Math.random() < 0.5, nama = w ? acak(WARALABA) : acak(LOKAL);
      if (!d.pesaing.some(function (p) { return p.nama === nama; })) {
        d.pesaing.push({ nama: nama, jenis: w ? 'waralaba' : 'lokal', rating: Math.round((4 + Math.random() * 0.8) * 10) / 10, harga: w ? 18000 + Math.floor(Math.random() * 6) * 1000 : 12000 + Math.floor(Math.random() * 5) * 1000, jarak: Math.round((0.2 + Math.random() * 1.5) * 10) / 10, promoSampai: nBaru + 7 });
        kabar.push(nama + ' buka ' + d.pesaing[d.pesaing.length - 1].jarak.toLocaleString('id-ID') + ' km dari kedai, dengan promo pembukaan seminggu.');
      }
    }
    d.pesaing.forEach(function (p) { if (p.jenis !== 'warkop' && nBaru > p.promoSampai && Math.random() < 0.03) { p.promoSampai = nBaru + 3; kabar.push(p.nama + ' sedang promo besar-besaran 3 hari.'); } });
    var adaKeamananHari = S.staf && S.staf.some(function (k) { return k.tugas.indexOf('keamanan') >= 0 && k.mulai <= nBaru && nBaru >= (k.sakitSampai || 0); });
    if (adaKeamananHari) d.parkirSampai = -1;
    else if (Math.random() < 0.02 && nBaru > d.parkirSampai) { d.parkirSampai = nBaru + 7; kabar.push('Juru parkir liar mulai menarik Rp3.000 di depan kedai. Sebagian pembeli malas mampir.'); }
    /* komplain viral kalau rating rendah dan ulasan buruk tidak dibalas */
    var buruk = d.ulasan.filter(function (u) { return u.bintang <= 2 && !u.balas && nLama - u.hari <= 2; });
    if (buruk.length >= 3 && Math.random() < 0.3) { d.sosmed.ig = Math.max(0, d.sosmed.ig - 100); for (var j = 0; j < 4; j++) d.ulasan.push({ bintang: 1, teks: 'Ikut-ikutan dari postingan viral: pelayanan buruk.', hari: nBaru, nama: acak(N.namaOrang), balas: false }); kabar.push('Keluhan pembeli viral di media sosial. Balas ulasan buruk supaya tidak melebar.'); }
    if (d.sosmed.postHari !== nLama && S.staf && S.staf.some(function (k) { return k.tugas.indexOf('sosmed') >= 0 && k.mulai <= nLama; })) { var r = posting(S, Math.random() < 0.5 ? 'ig' : 'tiktok', true); if (r.ok) kabar.push('Admin media sosial memposting kemarin malam, +' + r.baru + ' pengikut.' + (r.viral ? ' Postingannya viral!' : '')); }
    return kabar;
  }

  g.KK_DUNIA = { pasaran: pasaran, BIAYA: BIAYA, PROFIL_CUACA: PROFIL_CUACA, siapkan: siapkan, terapkanHarga: terapkanHarga, ubahHarga: ubahHarga, faktor: faktor, faktorAntar: faktorAntar, hujanSekarang: hujanSekarang, infoCuacaSekarang: infoCuacaSekarang, suhuSekarang: suhuSekarang, matahariHariIni: matahariHariIni, elevasiMatahari: elevasiMatahari, statusKeramaian: statusKeramaian, faktorKeramaian: faktorKeramaian,
    catatPembeli: catatPembeli, catatPergi: catatPergi, catatKomplain: catatKomplain, rataMaps: rataMaps, daftarMaps: daftarMaps, tambahFoto: tambahFoto, balas: balas,
    beliUlasan: beliUlasan, posting: posting, siaran: siaran, iklan: iklan, endorse: endorse, beliCekUang: beliCekUang, bersihkan: bersihkan, jalan: jalan, gantiHari: gantiHari };
})(window);
